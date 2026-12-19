import assert from "node:assert/strict";
import test from "node:test";
import { findPackProblems, findPrivacyProblem } from "./check-pack.mjs";

test("a pack with tests, Markdown under src or an env file is rejected", () => {
    const files = [
        "LICENSE",
        "README.md",
        "dist/index.js",
        "dist/index.js.map",
        "src/a/a.test.ts",
        "src/a/a.md",
        ".env",
        "config/.env.local",
    ];
    assert.deepEqual(findPackProblems(files), [
        "includes src/a/a.test.ts, which is not publishable.",
        "includes src/a/a.md, which is not publishable.",
        "includes .env, which is not publishable.",
        "includes config/.env.local, which is not publishable.",
    ]);
});

test("a pack without LICENSE is rejected", () => {
    assert.equal(findPackProblems(["dist/index.js"]).length, 1);
    assert.deepEqual(findPackProblems(["LICENSE", "dist/index.js"]), []);
});

test("a source folder of @sgx4u/ui that is not private is rejected", () => {
    assert.match(
        findPrivacyProblem({ name: "@sgx4u/ui-react" }) ?? "",
        /must set "private": true/,
    );
    assert.equal(
        findPrivacyProblem({ name: "@sgx4u/ui-cli", private: true }),
        undefined,
    );
    assert.equal(findPrivacyProblem({ name: "@sgx4u/ui" }), undefined);
});
