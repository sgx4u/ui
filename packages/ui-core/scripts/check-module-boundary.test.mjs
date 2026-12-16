import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import {
    checkDirectory,
    findBoundaryViolations,
} from "./check-module-boundary.mjs";

test("a framework import fails, including a dynamic import", () => {
    for (const sourceText of [
        'import "react";\n',
        'import { useState } from "react-dom/client";\n',
        'export { Button } from "@sgx4u/ui-react";\n',
        'const react = import("next/link");\n',
        'const react = require("react");\n',
    ]) {
        const violations = findBoundaryViolations(sourceText, "probe.ts");
        assert.equal(violations.length, 1, sourceText);
        assert.match(violations[0]?.message ?? "", /^imports /);
    }
});

test("touching the DOM at module load fails", () => {
    const violations = findBoundaryViolations(
        "const title = document.title;\n",
        "probe.ts",
    );
    assert.equal(violations.length, 1);
    assert.match(violations[0]?.message ?? "", /touches document/);
});

test("a DOM call inside a function is not module load", () => {
    const violations = findBoundaryViolations(
        "function readTitle() {\n  return document.title;\n}\n",
        "probe.ts",
    );
    assert.deepEqual(violations, []);
});

test("a type assertion still touches the DOM at module load", () => {
    for (const sourceText of [
        "const title = document as unknown;\n",
        "const title = <Document>document;\n",
        "const title = document!;\n",
        "const title = document satisfies object;\n",
    ]) {
        const violations = findBoundaryViolations(sourceText, "probe.ts");
        assert.equal(violations.length, 1, sourceText);
        assert.match(violations[0]?.message ?? "", /touches document/);
    }
});

test("a type-only name is not a DOM touch", () => {
    const violations = findBoundaryViolations(
        "export type Title = typeof document;\n",
        "probe.ts",
    );
    assert.deepEqual(violations, []);
});

test("the core source passes, and a temporary forbidden import fails", () => {
    const packageDirectory = path.resolve(import.meta.dirname, "..");
    assert.deepEqual(checkDirectory(path.join(packageDirectory, "src")), []);

    const directory = mkdtempSync(path.join(tmpdir(), "ui-boundary-"));
    mkdirSync(path.join(directory, "nested"), { recursive: true });
    writeFileSync(
        path.join(directory, "nested", "probe.ts"),
        'import "@sgx4u/ui-react";\n',
    );

    writeFileSync(
        path.join(directory, "runner.browser.test.ts"),
        "document.title;\n",
    );

    const violations = checkDirectory(directory);
    assert.equal(violations.length, 1);
    assert.match(violations[0]?.message ?? "", /imports @sgx4u\/ui-react/);
});
