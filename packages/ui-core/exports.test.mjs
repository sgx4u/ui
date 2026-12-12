import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import test from "node:test";

const require = createRequire(import.meta.url);
const packageDirectory = import.meta.dirname;
const manifest = JSON.parse(
    readFileSync(path.join(packageDirectory, "package.json"), "utf8"),
);

test("stays private and MIT, with types-first exports and no publish config", () => {
    assert.equal(manifest.name, "@sgx4u/ui");
    assert.equal(manifest.private, true);
    assert.equal(manifest.license, "MIT");
    assert.equal(manifest.sideEffects, false);
    assert.equal(Object.hasOwn(manifest, "publishConfig"), false);
    assert.deepEqual(Object.keys(manifest.exports["."].import), [
        "types",
        "default",
    ]);
    assert.deepEqual(Object.keys(manifest.exports["."].require), [
        "types",
        "default",
    ]);
});

test("does not depend on React", () => {
    const dependencyNames = [
        ...Object.keys(manifest.dependencies ?? {}),
        ...Object.keys(manifest.peerDependencies ?? {}),
        ...Object.keys(manifest.devDependencies ?? {}),
    ];
    assert.equal(dependencyNames.includes("react"), false);
    assert.equal(dependencyNames.includes("react-dom"), false);
});

test("built exports resolve types and code", async () => {
    const resolvedImport = import.meta.resolve("@sgx4u/ui");
    assert.match(resolvedImport, /\/dist\/index\.js$/);
    const imported = await import(resolvedImport);
    assert.deepEqual(Object.keys(imported).sort(), [
        "DefinitionError",
        "PageError",
        "TokenCompileError",
        "agentTools",
        "applyBatch",
        "callAgentTool",
        "changeBlock",
        "compileTokens",
        "countTokens",
        "createChangePipeline",
        "createLayerStack",
        "createPageDocument",
        "createPageHistory",
        "defineBehavior",
        "defineComponent",
        "dismiss",
        "expandBlock",
        "focusTrap",
        "outlinePage",
        "press",
        "readAgentCards",
        "redoBatch",
        "undoBatch",
    ]);

    const resolvedRequire = require.resolve("@sgx4u/ui");
    assert.match(resolvedRequire, /[/\\]dist[/\\]index\.cjs$/);
    require("@sgx4u/ui");

    assert.equal(
        existsSync(path.join(packageDirectory, "dist", "index.d.ts")),
        true,
    );
    assert.equal(
        existsSync(path.join(packageDirectory, "dist", "index.d.cts")),
        true,
    );
});
