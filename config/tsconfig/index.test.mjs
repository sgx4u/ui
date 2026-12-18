import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

// TypeScript 7 ships no JavaScript compiler API, so the tests run `tsc`.
const presetDirectory = path.dirname(fileURLToPath(import.meta.url));
const tscPath = path.join(
    path.dirname(fileURLToPath(import.meta.resolve("typescript/package.json"))),
    "bin",
    "tsc",
);

/**
 * Type checks `sourceText` in a throwaway project that extends `presets`.
 *
 * @param {string[]} presets Preset files in this directory, in `extends` order.
 * @param {string} sourceText
 */
function typecheck(presets, sourceText) {
    const directory = mkdtempSync(path.join(tmpdir(), "ui-tsconfig-"));

    try {
        writeFileSync(
            path.join(directory, "tsconfig.json"),
            JSON.stringify({
                extends: presets.map((preset) =>
                    path.join(presetDirectory, preset),
                ),
                compilerOptions: { noEmit: true },
                files: ["index.ts"],
            }),
        );
        writeFileSync(
            path.join(directory, "package.json"),
            JSON.stringify({ type: "module" }),
        );
        writeFileSync(path.join(directory, "index.ts"), sourceText);

        const result = spawnSync(
            process.execPath,
            [tscPath, "-p", directory, "--pretty", "false"],
            { encoding: "utf8" },
        );

        return { status: result.status, output: result.stdout + result.stderr };
    } finally {
        rmSync(directory, { recursive: true, force: true });
    }
}

test("the base preset and both library combinations compile", () => {
    for (const presets of [
        ["base.json"],
        ["library.json", "browser.json"],
        ["library.json", "react.json"],
    ]) {
        const { status, output } = typecheck(
            presets,
            "export const value: number = 1;\n",
        );
        assert.equal(status, 0, `${presets.join(" + ")}\n${output}`);
    }
});

test("the DOM is typed only where a preset adds it", () => {
    const source = "export const title: string = document.title;\n";

    assert.notEqual(typecheck(["library.json"], source).status, 0);
    assert.equal(typecheck(["library.json", "browser.json"], source).status, 0);
});
