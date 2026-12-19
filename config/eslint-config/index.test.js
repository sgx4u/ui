import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ESLint } from "eslint";
import { definePackageConfig, defineRootConfig } from "./index.js";

const packageDirectory = path.dirname(fileURLToPath(import.meta.url));

/**
 * Lints one source text with a config and returns the ids of the rules it broke.
 *
 * @param {import("eslint").Linter.Config[]} config
 * @param {string} fileName Path inside the package that the text stands for.
 * @param {string} sourceText
 */
async function lintRuleIds(config, fileName, sourceText) {
    const eslint = new ESLint({
        cwd: packageDirectory,
        overrideConfigFile: true,
        overrideConfig: config,
    });
    const [result] = await eslint.lintText(sourceText, {
        filePath: path.join(packageDirectory, fileName),
    });

    return result?.messages.map((message) => message.ruleId) ?? [];
}

/**
 * Lints one source text with the config of a package layer.
 *
 * @param {import("./types.d.ts").PackageLayerType} layer
 * @param {string} sourceText
 * @param {string} [fileName]
 */
function lintLayer(layer, sourceText, fileName = "src/probe.ts") {
    return lintRuleIds(definePackageConfig({ layer }), fileName, sourceText);
}

test("the core rejects React and Next.js, the React layer allows React", async () => {
    for (const specifier of [
        "react",
        "react-dom/client",
        "next/link",
        "@sgx4u/ui-react",
        "@sgx4u/ui/react",
    ]) {
        assert.deepEqual(
            await lintLayer("core", `import "${specifier}";\n`),
            ["no-restricted-imports"],
            specifier,
        );
    }
    assert.deepEqual(await lintLayer("react", 'import "react";\n'), []);
});

test("both library layers reject Node built-ins, the node layer allows them", async () => {
    for (const layer of /** @type {const} */ (["core", "react"])) {
        for (const specifier of ["node:fs/promises", "fs"]) {
            assert.deepEqual(
                await lintLayer(layer, `import "${specifier}";\n`),
                ["no-restricted-imports"],
                `${layer} ${specifier}`,
            );
        }
    }
    assert.deepEqual(await lintLayer("node", 'import "node:fs";\n'), []);
});

test("every layer rejects a relative import into a sibling package folder", async () => {
    assert.deepEqual(
        await lintLayer("core", 'import "../../ui-react/src/index.ts";\n'),
        ["no-restricted-imports"],
    );
    assert.deepEqual(
        await lintLayer(
            "react",
            'await import("../../ui-core/src/index.ts");\n',
        ),
        ["no-restricted-syntax"],
    );
    assert.deepEqual(
        await lintLayer("core", 'import "../tokens/index.js";\n'),
        [],
    );
});

test("every layer rejects deep imports into another package", async () => {
    assert.deepEqual(
        await lintLayer("node", 'import "@sgx4u/ui/src/page.ts";\n'),
        ["no-restricted-imports"],
    );
});

test("import() is checked like a static import", async () => {
    assert.deepEqual(
        await lintLayer("core", 'export const load = () => import("react");\n'),
        ["no-restricted-syntax"],
    );
});

test("files outside src get the node bans, even in a library layer", async () => {
    assert.deepEqual(
        await lintLayer("core", 'import "node:fs";\n', "tsdown.config.ts"),
        [],
    );
});

test("an interface is rejected, a type alias and an unused _name are allowed", async () => {
    assert.deepEqual(
        await lintLayer("core", "export interface Shape { size: number }\n"),
        ["no-restricted-syntax"],
    );
    assert.deepEqual(
        await lintLayer("core", "export type Shape = { size: number };\n"),
        [],
    );
    assert.deepEqual(
        await lintLayer("core", "const _name = 1;\nexport {};\n", "probe.js"),
        [],
    );
});

test("the Rules of Hooks apply to .tsx in the React layer only", async () => {
    const conditionalHook = [
        'import { useState } from "react";',
        "export function Counter(props: { on: boolean }) {",
        "    if (props.on) {",
        "        const [count] = useState(0);",
        "        return <p>{count}</p>;",
        "    }",
        "    return null;",
        "}",
        "",
    ].join("\n");

    assert.deepEqual(await lintLayer("react", conditionalHook, "src/a.tsx"), [
        "react-hooks/rules-of-hooks",
    ]);
    assert.deepEqual(await lintLayer("node", conditionalHook, "src/a.tsx"), []);
});

test("the root config lints a root file and ignores package folders", async () => {
    const config = defineRootConfig();

    assert.deepEqual(
        await lintRuleIds(config, "probe.ts", "export const value = 1;\n"),
        [],
    );
    assert.deepEqual(
        await lintRuleIds(
            config,
            "config/probe.ts",
            "export interface A { size: number }\n",
        ),
        [null],
    );
});
