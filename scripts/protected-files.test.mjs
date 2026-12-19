import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import {
    evaluatePullRequest,
    formatSummary,
    matchingPattern,
    parseFilesJson,
    parseRules,
} from "./protected-files.mjs";

const repositoryRoot = path.resolve(import.meta.dirname, "..");

const rules = parseRules(
    readFileSync(
        path.join(repositoryRoot, ".github", "protected-files.txt"),
        "utf8",
    ),
);

const protectedPaths = [
    "turbo.json",
    "pnpm-workspace.yaml",
    "package.json",
    "eslint.config.js",
    ".vscode/settings.json",
    ".github/workflows/protected-files.yml",
    ".github/protected-files.txt",
    ".github/CODEOWNERS",
    "pnpm-lock.yaml",
    ".npmrc",
    ".nvmrc",
    ".changeset/config.json",
    "lefthook.yml",
    "commitlint.config.js",
    ".editorconfig",
    ".prettierignore",
    ".gitattributes",
    "scripts/protected-files.mjs",
    "AGENTS.md",
    "CLAUDE.md",
    "GEMINI.md",
    "docs/brain/product.md",
    "LICENSE",
    "SECURITY.md",
    "config/eslint-config/index.js",
    "config/tsconfig/base.json",
    "config/prettier-config/index.js",
    "packages/ui-core/package.json",
    "packages/ui-core/tsconfig.json",
    "packages/ui-core/tsdown.config.ts",
    "packages/ui-core/turbo.json",
    "packages/ui-core/eslint.config.js",
    "packages/ui-core/vitest.config.ts",
    "packages/ui-core/eslint.config.mjs",
];

const openPaths = [
    "packages/ui-core/src/index.ts",
    "packages/ui-core/src/chunk/chunk.ts",
    "packages/ui-core/src/chunk/chunk.test.ts",
    "packages/ui-core/README.md",
    "packages/ui-core/CHANGELOG.md",
    "README.md",
    "CONTRIBUTING.md",
    "CHANGELOG.md",
    ".changeset/brave-lions-dance.md",
    ".changeset/README.md",
    "docs/brain/README.md",
    "docs/brain/modules/ui-core/README.md",
    "docs/project/README.md",
    "docs/brain/product.md.bak",
    "turbo.json.md",
    "packages/ui-core/nested/package.json",
    "packages/ui-core/src/package.json",
];

test("every listed protected path matches a pattern", () => {
    for (const filePath of protectedPaths) {
        assert.notEqual(
            matchingPattern(filePath, rules.protectedPatterns),
            undefined,
            `${filePath} should be protected`,
        );
    }
});

test("package source, READMEs, and other open paths match nothing", () => {
    for (const filePath of openPaths) {
        assert.equal(
            matchingPattern(filePath, rules.protectedPatterns),
            undefined,
            `${filePath} should be open`,
        );
    }
});

test("a folder pattern does not match a sibling with the same prefix", () => {
    assert.equal(
        matchingPattern("turbo-extra/file.ts", ["turbo/**"]),
        undefined,
    );
    assert.equal(
        matchingPattern("scripts-old/a.mjs", ["scripts/**"]),
        undefined,
    );
});

test("the owner and Dependabot are exempt authors", () => {
    assert.deepEqual(
        rules.exemptAuthors.map((author) => author.toLowerCase()),
        ["sgx4u", "dependabot[bot]"],
    );

    for (const author of ["sgx4u", "SGX4U", "dependabot[bot]"]) {
        const result = evaluatePullRequest({
            author,
            files: [{ filename: "turbo.json" }],
            rules,
        });

        assert.equal(result.status, "exempt", `${author} should be exempt`);
    }
});

test("an outside pull request that changes a protected file fails", () => {
    const result = evaluatePullRequest({
        author: "outside-contributor",
        files: [
            { filename: "packages/ui-core/src/chunk/chunk.ts" },
            { filename: ".github/workflows/release.yml" },
            { filename: "packages/ui-react/package.json" },
        ],
        rules,
    });

    assert.equal(result.status, "failed");
    assert.deepEqual(
        result.touched.map((entry) => entry.path),
        [".github/workflows/release.yml", "packages/ui-react/package.json"],
    );
});

test("an outside pull request that changes only package source passes", () => {
    const result = evaluatePullRequest({
        author: "outside-contributor",
        files: [
            { filename: "packages/ui-core/src/chunk/chunk.ts" },
            { filename: "packages/ui-core/README.md" },
        ],
        rules,
    });

    assert.equal(result.status, "passed");
});

test("a rename away from a protected path still fails", () => {
    const result = evaluatePullRequest({
        author: "outside-contributor",
        files: [
            {
                filename: "docs/old-product.md",
                previous_filename: "docs/brain/product.md",
                status: "renamed",
            },
        ],
        rules,
    });

    assert.equal(result.status, "failed");
    assert.deepEqual(result.touched, [
        {
            path: "docs/brain/product.md",
            pattern: "docs/brain/product.md",
            renamedTo: "docs/old-product.md",
        },
    ]);
});

test("a rename into a protected path fails", () => {
    const result = evaluatePullRequest({
        author: "outside-contributor",
        files: [
            {
                filename: "scripts/new-release.mjs",
                previous_filename: "tools/new-release.mjs",
                status: "renamed",
            },
        ],
        rules,
    });

    assert.equal(result.status, "failed");
    assert.equal(result.touched[0]?.path, "scripts/new-release.mjs");
});

test("the files JSON may be flat or split into pages", () => {
    const flat = [{ filename: "a.ts" }, { filename: "b.ts" }];
    const paged = [[{ filename: "a.ts" }], [{ filename: "b.ts" }]];

    assert.deepEqual(parseFilesJson(JSON.stringify(flat)), flat);
    assert.deepEqual(parseFilesJson(JSON.stringify(paged)), flat);
    assert.throws(
        () => parseFilesJson(JSON.stringify([{ name: "turbo.json" }])),
        /string filename/,
    );
});

test("a rules file with an unknown section or no patterns is rejected", () => {
    assert.throws(
        () => parseRules("[protectd]\nturbo.json\n"),
        /Unknown section/,
    );
    assert.throws(() => parseRules("turbo.json\n"), /outside a section/);
    assert.throws(
        () => parseRules("[exempt-authors]\nsgx4u\n"),
        /no protected/,
    );
});

test("the failure summary lists each protected file", () => {
    const result = evaluatePullRequest({
        author: "outside-contributor",
        files: [{ filename: "pnpm-lock.yaml" }],
        rules,
    });
    const summary = formatSummary(result, "outside-contributor");

    assert.match(summary, /owner must review these core changes/);
    assert.match(summary, /\| `pnpm-lock\.yaml` \| `pnpm-lock\.yaml` \|/);
});
