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
    assert.equal(manifest.name, "@sgx4u/ui-react");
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

test("takes React only as a peer dependency", () => {
    assert.deepEqual(Object.keys(manifest.peerDependencies).sort(), [
        "react",
        "react-dom",
    ]);
    assert.deepEqual(manifest.dependencies, { "@sgx4u/ui": "workspace:*" });
    assert.equal(Object.hasOwn(manifest.devDependencies, "react"), false);
    assert.equal(Object.hasOwn(manifest.devDependencies, "react-dom"), false);
});

test("built exports resolve types and code", async () => {
    const resolvedImport = import.meta.resolve("@sgx4u/ui-react");
    assert.match(resolvedImport, /\/dist\/index\.js$/);
    const imported = await import(resolvedImport);
    assert.deepEqual(Object.keys(imported).sort(), [
        "Button",
        "Dialog",
        "PricingSection",
        "PricingTier",
        "buttonDefinition",
        "dialogDefinition",
        "pricingSectionDefinition",
        "pricingTierDefinition",
        "renderPage",
    ]);

    const resolvedRequire = require.resolve("@sgx4u/ui-react");
    assert.match(resolvedRequire, /[/\\]dist[/\\]index\.cjs$/);
    require("@sgx4u/ui-react");

    assert.equal(
        existsSync(path.join(packageDirectory, "dist", "index.d.ts")),
        true,
    );
    assert.equal(
        existsSync(path.join(packageDirectory, "dist", "index.d.cts")),
        true,
    );
});
