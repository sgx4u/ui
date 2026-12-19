import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const packageDirectory = import.meta.dirname;
const manifest = JSON.parse(
    readFileSync(path.join(packageDirectory, "package.json"), "utf8"),
);

// The names each built entry exports. Both entries are empty for now.
const expectedNames = { "@sgx4u/ui": [], "@sgx4u/ui/react": [] };

test("is the one package that can be published, with React as an optional peer", () => {
    assert.equal(manifest.name, "@sgx4u/ui");
    assert.equal(manifest.license, "MIT");
    assert.equal(Object.hasOwn(manifest, "dependencies"), false);
    assert.deepEqual(manifest.peerDependenciesMeta, {
        react: { optional: true },
        "react-dom": { optional: true },
    });
});

for (const [specifier, names] of Object.entries(expectedNames)) {
    test(`${specifier} resolves in ESM and CommonJS with types`, () => {
        const importedPath = fileURLToPath(import.meta.resolve(specifier));
        const requiredPath = require.resolve(specifier);

        assert.equal(path.extname(importedPath), ".js");
        assert.equal(path.extname(requiredPath), ".cjs");
        assert.equal(existsSync(importedPath.replace(/\.js$/, ".d.ts")), true);
        assert.equal(
            existsSync(requiredPath.replace(/\.cjs$/, ".d.cts")),
            true,
        );
    });

    test(`${specifier} exports exactly the expected names`, async () => {
        const imported = await import(specifier);
        const required = require(specifier);

        assert.deepEqual(Object.keys(imported).sort(), names);
        assert.deepEqual(Object.keys(required).sort(), names);
    });
}
