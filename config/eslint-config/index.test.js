import assert from "node:assert/strict";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { ESLint } from "eslint";
import { definePackageConfig, defineRootConfig } from "./index.js";

/** @typedef {import("./types.d.ts").PackageLayerType} LayerType */

const packageDirectory = path.dirname(fileURLToPath(import.meta.url));
const repositoryRoot = path.resolve(packageDirectory, "../..");

/**
 * Lints `sourceText` as if it were `fileName` in a package of `layer`.
 *
 * @param {LayerType} layer
 * @param {string} sourceText
 * @param {string} [fileName] Path inside the package. Defaults to a file in `src`.
 */
async function lintMessages(layer, sourceText, fileName = "src/probe.ts") {
    const eslint = new ESLint({
        cwd: packageDirectory,
        overrideConfigFile: true,
        overrideConfig: definePackageConfig({ layer }),
    });

    const [result] = await eslint.lintText(sourceText, {
        filePath: path.join(packageDirectory, fileName),
    });

    assert.ok(result);

    return result.messages;
}

/**
 * @param {LayerType} layer
 * @param {string} sourceText
 * @param {string} [fileName]
 */
async function restrictedImportMessages(layer, sourceText, fileName) {
    return (await lintMessages(layer, sourceText, fileName)).filter(
        (message) =>
            message.ruleId === "no-restricted-imports" ||
            message.ruleId === "no-restricted-syntax",
    );
}

test("the core rejects every framework import, including subpaths", async () => {
    for (const specifier of [
        "react",
        "react/jsx-runtime",
        "react-dom",
        "react-dom/client",
        "next",
        "next/link",
        "@sgx4u/ui-react",
    ]) {
        const messages = await restrictedImportMessages(
            "core",
            `import "${specifier}";\n`,
        );

        assert.equal(messages.length, 1, `${specifier} should be rejected`);
        assert.match(messages[0]?.message ?? "", /framework-free \(I-1\)/);
    }
});

test("the core allows a package whose name only starts like a framework", async () => {
    for (const specifier of ["reactive-store", "next-tick", "@sgx4u/ui"]) {
        const messages = await restrictedImportMessages(
            "core",
            `import "${specifier}";\n`,
        );

        assert.equal(messages.length, 0, `${specifier} should be allowed`);
    }
});

test("both library layers reject Node built-ins, including subpaths", async () => {
    for (const layer of /** @type {LayerType[]} */ (["core", "react"])) {
        for (const specifier of [
            "node:fs",
            "node:fs/promises",
            "fs",
            "fs/promises",
            "buffer",
        ]) {
            const messages = await restrictedImportMessages(
                layer,
                `import "${specifier}";\n`,
            );

            assert.equal(
                messages.length,
                1,
                `${specifier} should be rejected for ${layer}`,
            );
        }
    }
});

test("the React layer may import React", async () => {
    for (const specifier of ["react", "react-dom/client", "@sgx4u/ui"]) {
        const messages = await restrictedImportMessages(
            "react",
            `import "${specifier}";\n`,
        );

        assert.equal(messages.length, 0, `${specifier} should be allowed`);
    }
});

test("the node layer allows Node built-ins", async () => {
    for (const specifier of ["node:fs", "node:child_process", "fs/promises"]) {
        const messages = await restrictedImportMessages(
            "node",
            `import "${specifier}";\n`,
        );

        assert.equal(messages.length, 0, `${specifier} should be allowed`);
    }
});

test("every layer rejects deep imports", async () => {
    for (const layer of /** @type {LayerType[]} */ ([
        "core",
        "react",
        "node",
    ])) {
        for (const specifier of [
            "@sgx4u/ui/src/page.ts",
            "@sgx4u/ui/dist/index.js",
        ]) {
            const messages = await restrictedImportMessages(
                layer,
                `import "${specifier}";\n`,
            );

            assert.equal(
                messages.length,
                1,
                `${specifier} should be rejected for ${layer}`,
            );
            assert.match(messages[0]?.message ?? "", /exports map/);
        }
    }
});

test("require and dynamic import are checked like a static import", async () => {
    for (const sourceText of [
        'require("react");\n',
        'await import("react-dom/client");\n',
        "await import(`next/link`);\n",
        "require(`node:fs`);\n",
    ]) {
        const messages = await restrictedImportMessages("core", sourceText);
        assert.equal(messages.length, 1, sourceText);
    }
});

test("a specifier built at run time is not a known module name", async () => {
    // No selector can know the value of `${}`, so this stays unchecked. The
    // README says so.
    for (const sourceText of [
        'const name = "react";\nawait import(`${name}`);\n',
        'await import("re" + "act");\n',
    ]) {
        const messages = await restrictedImportMessages("core", sourceText);
        assert.equal(messages.length, 0, sourceText);
    }
});

test("files outside src use the node layer, whatever the package layer", async () => {
    const messages = await restrictedImportMessages(
        "core",
        'import { readFileSync } from "node:fs";\nexport { readFileSync };\n',
        "tsdown.config.ts",
    );

    assert.equal(messages.length, 0);
});

test("TypeScript parses, including a type assertion in a .ts file", async () => {
    const messages = await lintMessages(
        "core",
        [
            'import type { Shape } from "./shape";',
            "type Box<Value> = { value: Value };",
            "type Size = { width: number };",
            "export enum Side { Start, End }",
            "export function wrap<Value>(value: Value, shape: Shape, size: Size): Box<Value> {",
            "    const cast = <Shape>shape;",
            "    return { value: cast ? value : value, ...size } as Box<Value>;",
            "}",
            "",
        ].join("\n"),
    );

    assert.deepEqual(messages, []);
});

test("TSX parses JSX in the React layer", async () => {
    const messages = await lintMessages(
        "react",
        [
            'import type { ReactNode } from "react";',
            "export function Title(props: { text: string }): ReactNode {",
            "    return <h1>{props.text}</h1>;",
            "}",
            "",
        ].join("\n"),
        "src/title.tsx",
    );

    assert.deepEqual(messages, []);
});

test("unused names are reported in JavaScript and left to tsc in TypeScript", async () => {
    const javaScript = await lintMessages(
        "node",
        "const unused = 1;\nexport function pick(_index, value) { return value; }\n",
        "probe.js",
    );

    assert.deepEqual(
        javaScript.map((message) => message.ruleId),
        ["no-unused-vars"],
    );

    // Babel would report `Shape` here although the annotation uses it.
    const typeScript = await lintMessages(
        "core",
        'import type { Shape } from "./shape";\nexport function area(shape: Shape): Shape { return shape; }\n',
    );

    assert.deepEqual(typeScript, []);
});

test("the React layer applies the Rules of Hooks, the core does not load them", async () => {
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

    const messages = await lintMessages(
        "react",
        conditionalHook,
        "src/counter.tsx",
    );

    assert.deepEqual(
        messages.map((message) => message.ruleId),
        ["react-hooks/rules-of-hooks"],
    );

    const corePlugins = definePackageConfig({ layer: "core" }).flatMap(
        (config) => Object.keys(config.plugins ?? {}),
    );

    assert.equal(corePlugins.includes("react-hooks"), false);
});

test("globals follow the layer", () => {
    /**
     * @param {LayerType} layer
     */
    function sourceGlobals(layer) {
        const config = definePackageConfig({ layer }).find(
            (entry) =>
                entry.files?.includes("src/**/*.{ts,tsx,js,mjs,cjs}") &&
                entry.languageOptions?.globals,
        );

        assert.ok(config?.languageOptions?.globals);

        return /** @type {Record<string, boolean | string | undefined>} */ (
            config.languageOptions.globals
        );
    }

    // The globals package uses false for a read-only global. undefined means
    // the name is not declared, so no-undef would report it.
    for (const layer of /** @type {LayerType[]} */ (["core", "react"])) {
        assert.equal(sourceGlobals(layer).document, false, layer);
        assert.equal(sourceGlobals(layer).process, undefined, layer);
    }

    assert.equal(sourceGlobals("node").process, false);
    assert.equal(sourceGlobals("node").document, undefined);
});

test("an unknown layer throws instead of using the node rules", () => {
    assert.throws(
        () =>
            definePackageConfig({
                // @ts-expect-error The test passes a layer the type rejects.
                layer: "vue",
            }),
        (error) => {
            assert.ok(error instanceof TypeError);
            assert.match(
                error.message,
                /layer must be "core", "react", or "node"\. Received "vue"\./,
            );

            return true;
        },
    );

    assert.throws(
        // @ts-expect-error The test omits the required options.
        () => definePackageConfig(),
        /Received undefined\./,
    );
});

test("a TypeScript interface is rejected and a type alias is allowed", async () => {
    for (const layer of /** @type {LayerType[]} */ ([
        "core",
        "react",
        "node",
    ])) {
        const messages = await lintMessages(
            layer,
            "export interface Probe { name: string }\n",
        );

        assert.equal(messages.length, 1, `${layer} should reject an interface`);
        assert.match(messages[0]?.message ?? "", /type alias/);
    }

    const allowed = await lintMessages(
        "core",
        "export type Probe = { name: string };\n",
    );
    assert.equal(allowed.length, 0);
});

test("the root config ignores workspaces and a package config does not", () => {
    const rootIgnores = defineRootConfig().flatMap(
        (config) => config.ignores ?? [],
    );

    assert.ok(rootIgnores.includes("packages/**"));
    assert.ok(rootIgnores.includes("apps/**"));
    assert.ok(rootIgnores.includes("config/**"));

    const packageIgnores = definePackageConfig({ layer: "core" }).flatMap(
        (config) => config.ignores ?? [],
    );
    assert.equal(packageIgnores.includes("packages/**"), false);
});

test("the repository lints with no parsing error", async () => {
    // Each workspace lints itself, so the root run plus the presets' own
    // configs cover every lintable file. A parsing error in any of them would
    // mean the Babel setup does not cover a syntax the repository uses.
    for (const directory of [
        repositoryRoot,
        packageDirectory,
        path.join(repositoryRoot, "config/prettier-config"),
        path.join(repositoryRoot, "config/tsconfig"),
    ]) {
        const eslint = new ESLint({ cwd: directory });
        const results = await eslint.lintFiles(["."]);

        const fatal = results.flatMap((result) =>
            result.messages
                .filter((message) => message.fatal === true)
                .map((message) => `${result.filePath}\n${message.message}`),
        );

        assert.deepEqual(fatal, [], directory);
        assert.ok(results.length > 0, directory);
    }
});
