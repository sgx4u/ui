import assert from "node:assert/strict";
import { test } from "node:test";
// Node loads this test by its `.ts` path and does not map a `.js` specifier
// back to `.ts`, so the import names the implementation file.
import { defineLibraryConfig } from "./define-library-config.ts";

test("builds ESM and CommonJS with a neutral platform", () => {
    const config = defineLibraryConfig();
    assert.deepEqual(config.entry, ["src/index.ts"]);
    assert.deepEqual(config.format, ["esm", "cjs"]);
    assert.equal(config.platform, "neutral");
});

test("a caller option overrides a preset field", () => {
    const config = defineLibraryConfig({ platform: "node" });
    assert.equal(config.platform, "node");
    assert.deepEqual(config.format, ["esm", "cjs"]);
});
