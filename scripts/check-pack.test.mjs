import assert from "node:assert/strict";
import test from "node:test";
import { findPackProblems } from "./check-pack.mjs";

test("a pack with tests, the test helper or guides is rejected", () => {
    const files = [
        "LICENSE",
        "README.md",
        "dist/index.js",
        "dist/index.js.map",
        "dist/cli/testing.mjs",
        "src/a/a.test.ts",
        "src/a/a.md",
    ];
    assert.deepEqual(findPackProblems(files, 10), [
        "includes dist/cli/testing.mjs, which is not publishable.",
        "includes src/a/a.test.ts, which is not publishable.",
        "includes src/a/a.md, which is not publishable.",
    ]);
});

test("a pack without LICENSE or over the cap is rejected", () => {
    assert.equal(findPackProblems(["dist/index.js"], 10).length, 1);
    assert.equal(findPackProblems(["LICENSE"], 6_000_000).length, 1);
    assert.deepEqual(findPackProblems(["LICENSE", "dist/index.js"], 10), []);
});
