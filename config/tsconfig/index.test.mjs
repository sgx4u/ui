import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
    existsSync,
    mkdtempSync,
    readFileSync,
    rmSync,
    writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

// TypeScript 7 ships no JavaScript compiler API, so these tests drive the
// installed `tsc` the way a package build does.
const presetDirectory = path.dirname(fileURLToPath(import.meta.url));

const tscPath = path.join(
    path.dirname(fileURLToPath(import.meta.resolve("typescript/package.json"))),
    "bin",
    "tsc",
);

/**
 * @param {string} fileName
 */
function readPreset(fileName) {
    return JSON.parse(readFileSync(new URL(fileName, import.meta.url), "utf8"));
}

/**
 * Writes a throwaway project that extends `presets`, holds `files`, and runs
 * `tsc -p` on it with no emit. Returns the exit status and the diagnostics.
 *
 * @param {string[]} presets Preset file names in this directory, in `extends` order.
 * @param {Record<string, string>} files Source files by name.
 * @param {string[]} [extraArguments] More `tsc` arguments, such as `--showConfig`.
 */
function compile(presets, files, extraArguments = []) {
    const directory = mkdtempSync(path.join(tmpdir(), "ui-tsconfig-"));

    try {
        writeFileSync(
            path.join(directory, "tsconfig.json"),
            JSON.stringify({
                extends: presets.map((preset) =>
                    path.join(presetDirectory, preset),
                ),
                compilerOptions: { noEmit: true },
                files: Object.keys(files),
            }),
        );

        // Library packages are ES modules. Without this, NodeNext reads the
        // probe as CommonJS.
        writeFileSync(
            path.join(directory, "package.json"),
            JSON.stringify({ type: "module" }),
        );

        for (const [fileName, sourceText] of Object.entries(files)) {
            writeFileSync(path.join(directory, fileName), sourceText);
        }

        const result = spawnSync(
            process.execPath,
            [tscPath, "-p", directory, "--pretty", "false", ...extraArguments],
            { encoding: "utf8" },
        );

        return { status: result.status, output: result.stdout + result.stderr };
    } finally {
        rmSync(directory, { recursive: true, force: true });
    }
}

/**
 * @param {string[]} presets
 */
function resolvedOptions(presets) {
    const { status, output } = compile(
        presets,
        { "index.ts": "export {};\n" },
        ["--showConfig"],
    );

    assert.equal(status, 0, output);

    return JSON.parse(output).compilerOptions;
}

test("base.json is the strict ESM baseline", () => {
    const base = readPreset("./base.json");
    assert.deepEqual(base.compilerOptions.lib, ["ES2022"]);
    assert.deepEqual(base.compilerOptions.types, []);
    assert.deepEqual(base.compilerOptions.customConditions, ["@sgx4u/source"]);
    assert.equal(base.compilerOptions.strict, true);
    assert.equal(base.compilerOptions.module, "NodeNext");
    assert.equal(base.compilerOptions.noUnusedLocals, true);
    assert.equal(base.compilerOptions.noUnusedParameters, true);
});

test("library.json adds declaration settings and leaves lib and types alone", () => {
    const library = readPreset("./library.json");
    assert.equal(library.extends, "./base.json");
    assert.equal(library.compilerOptions.isolatedDeclarations, true);
    assert.equal(library.compilerOptions.declaration, true);
    assert.equal("lib" in library.compilerOptions, false);
    assert.equal("types" in library.compilerOptions, false);
});

test("browser.json adds the DOM libraries, react.json adds JSX on top", () => {
    const browser = readPreset("./browser.json");
    assert.equal(browser.extends, "./base.json");
    assert.deepEqual(browser.compilerOptions.lib, [
        "ES2022",
        "DOM",
        "DOM.Iterable",
    ]);

    const react = readPreset("./react.json");
    assert.equal(react.extends, "./browser.json");
    assert.equal(react.compilerOptions.jsx, "react-jsx");
    assert.equal("lib" in react.compilerOptions, false);
});

test("node.json selects Node types and inherits lib from the baseline", () => {
    const node = readPreset("./node.json");
    assert.equal(node.extends, "./base.json");
    assert.deepEqual(node.compilerOptions.types, ["node"]);
    assert.equal("lib" in node.compilerOptions, false);
});

test("preset paths resolve through the package exports", () => {
    for (const specifier of [
        "@repo/tsconfig/base.json",
        "@repo/tsconfig/library.json",
        "@repo/tsconfig/browser.json",
        "@repo/tsconfig/react.json",
        "@repo/tsconfig/node.json",
    ]) {
        const resolved = import.meta.resolve(specifier);
        assert.equal(resolved.startsWith("file:"), true, specifier);
        assert.equal(existsSync(new URL(resolved)), true, specifier);
    }
});

test("every preset compiles with the installed TypeScript", () => {
    for (const presets of [
        ["base.json"],
        ["library.json"],
        ["browser.json"],
        ["react.json"],
        ["library.json", "browser.json"],
        ["library.json", "react.json"],
    ]) {
        const { status, output } = compile(presets, {
            "index.ts": "export const value: number = 1;\n",
        });
        assert.equal(status, 0, `${presets.join(" + ")}\n${output}`);
    }
});

test("the core library resolves to declarations plus the DOM", () => {
    const options = resolvedOptions(["library.json", "browser.json"]);
    assert.deepEqual(options.lib, ["es2022", "dom", "dom.iterable"]);
    assert.deepEqual(options.types, []);

    for (const flag of [
        "strict",
        "declaration",
        "isolatedDeclarations",
        "exactOptionalPropertyTypes",
        "verbatimModuleSyntax",
        "noUncheckedIndexedAccess",
        "noUnusedLocals",
        "noUnusedParameters",
    ]) {
        assert.equal(options[flag], true, flag);
    }

    assert.equal(options.jsx, undefined);
});

test("the React library resolves to the core settings plus react-jsx", () => {
    const options = resolvedOptions(["library.json", "react.json"]);
    assert.deepEqual(options.lib, ["es2022", "dom", "dom.iterable"]);
    assert.equal(options.jsx, "react-jsx");
    assert.equal(options.isolatedDeclarations, true);
});

test("the DOM is typed only where a preset adds it", () => {
    const usesDocument = {
        "index.ts": "export const title: string = document.title;\n",
    };

    assert.notEqual(compile(["library.json"], usesDocument).status, 0);
    assert.equal(
        compile(["library.json", "browser.json"], usesDocument).status,
        0,
    );
});

test("unused names fail the typecheck, and a leading underscore opts a parameter out", () => {
    const unusedLocal = compile(["base.json"], {
        "index.ts": "const unused = 1;\nexport {};\n",
    });

    assert.notEqual(unusedLocal.status, 0);
    assert.match(unusedLocal.output, /TS6133/);

    const ignoredParameter = compile(["base.json"], {
        "index.ts":
            "export function pick(_index: number, value: string): string {\n    return value;\n}\n",
    });

    assert.equal(ignoredParameter.status, 0, ignoredParameter.output);
});

test("a type used only in an annotation counts as used", () => {
    // ESLint's Babel parser misses these uses, which is why the lint preset
    // leaves unused names in TypeScript files to tsc.
    const { status, output } = compile(["base.json"], {
        "shape.ts": "export type Shape = { width: number };\n",
        "index.ts":
            'import type { Shape } from "./shape.js";\nexport function area(shape: Shape): Shape {\n    return shape;\n}\n',
    });

    assert.equal(status, 0, output);
});
