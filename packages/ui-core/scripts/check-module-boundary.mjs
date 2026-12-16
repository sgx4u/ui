/**
 * Fails when `@sgx4u/ui` source imports React or touches the DOM while the
 * module is loading.
 *
 * Run from the package root: `node scripts/check-module-boundary.mjs`.
 * The argument is the directory to scan. It defaults to this package's
 * `src`. Tests and `node_modules` are skipped. A function body is not
 * module-load code, so a DOM call inside a function is allowed.
 */

import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "@babel/parser";

const frameworkSource = /^(?:react|react-dom|next|@sgx4u\/ui-react)(?:\/.*)?$/;

const domNames = new Set([
    "document",
    "window",
    "localStorage",
    "sessionStorage",
    "navigator",
]);

const functionTypes = new Set([
    "FunctionDeclaration",
    "FunctionExpression",
    "ArrowFunctionExpression",
    "ClassMethod",
    "ClassPrivateMethod",
    "ObjectMethod",
]);

// These TypeScript nodes wrap a value that still runs at module load.
// Every other TS* node is a type position and is ignored.
const typeWrappers = new Set([
    "TSAsExpression",
    "TSTypeAssertion",
    "TSNonNullExpression",
    "TSSatisfiesExpression",
    "TSInstantiationExpression",
]);

/**
 * @typedef {{ fileName: string, line: number, message: string }} BoundaryViolation
 */

/**
 * @param {string} sourceText
 * @param {string} fileName
 * @returns {BoundaryViolation[]}
 */
export function findBoundaryViolations(sourceText, fileName) {
    const ast = parse(sourceText, {
        sourceType: "module",
        plugins: fileName.endsWith(".tsx")
            ? ["typescript", "jsx"]
            : ["typescript"],
    });

    /** @type {BoundaryViolation[]} */
    const violations = [];
    walk(ast.program, null, violations, fileName);

    return violations;
}

/**
 * @param {string} directory
 * @returns {BoundaryViolation[]}
 */
export function checkDirectory(directory) {
    /** @type {BoundaryViolation[]} */
    const violations = [];

    for (const fileName of listSourceFiles(directory)) {
        violations.push(
            ...findBoundaryViolations(readFileSync(fileName, "utf8"), fileName),
        );
    }

    return violations;
}

/**
 * @param {unknown} node
 * @param {unknown} parent
 * @param {BoundaryViolation[]} violations
 * @param {string} fileName
 */
function walk(node, parent, violations, fileName) {
    if (!node || typeof node !== "object" || !("type" in node)) return;
    if (typeof node.type !== "string") return;
    if (node.type.startsWith("TS") && !typeWrappers.has(node.type)) return;
    if (functionTypes.has(node.type)) return;
    if (
        (node.type === "ClassProperty" ||
            node.type === "ClassPrivateProperty") &&
        node.static !== true
    ) {
        return;
    }

    const source = importedSource(node);
    if (source !== null && frameworkSource.test(source)) {
        violations.push({
            fileName,
            line: lineOf(node),
            message: `imports ${source}`,
        });
    }

    if (
        node.type === "Identifier" &&
        typeof node.name === "string" &&
        domNames.has(node.name) &&
        !isPropertyName(node, parent)
    ) {
        violations.push({
            fileName,
            line: lineOf(node),
            message: `touches ${node.name} while the module is loading`,
        });
    }

    for (const [key, value] of Object.entries(node)) {
        if (
            key === "loc" ||
            key === "range" ||
            key === "leadingComments" ||
            key === "trailingComments" ||
            key === "innerComments"
        ) {
            continue;
        }

        if (Array.isArray(value)) {
            for (const item of value) {
                walk(item, node, violations, fileName);
            }
        } else if (value && typeof value === "object" && "type" in value) {
            walk(value, node, violations, fileName);
        }
    }
}

/**
 * @param {Record<string, unknown>} node
 * @returns {string | null}
 */
function importedSource(node) {
    if (
        (node.type === "ImportDeclaration" ||
            node.type === "ExportAllDeclaration" ||
            node.type === "ExportNamedDeclaration") &&
        node.source &&
        typeof node.source === "object" &&
        "value" in node.source &&
        typeof node.source.value === "string"
    ) {
        return node.source.value;
    }

    if (
        node.type === "ImportExpression" &&
        node.source &&
        typeof node.source === "object" &&
        "type" in node.source &&
        node.source.type === "StringLiteral" &&
        "value" in node.source &&
        typeof node.source.value === "string"
    ) {
        return node.source.value;
    }

    if (
        node.type === "CallExpression" &&
        node.callee &&
        typeof node.callee === "object" &&
        "type" in node.callee &&
        node.callee.type === "Identifier" &&
        "name" in node.callee &&
        node.callee.name === "require" &&
        Array.isArray(node.arguments) &&
        node.arguments[0] &&
        typeof node.arguments[0] === "object" &&
        "type" in node.arguments[0] &&
        node.arguments[0].type === "StringLiteral" &&
        "value" in node.arguments[0] &&
        typeof node.arguments[0].value === "string"
    ) {
        return node.arguments[0].value;
    }

    return null;
}

/**
 * @param {unknown} node
 * @param {unknown} parent
 */
function isPropertyName(node, parent) {
    if (!parent || typeof parent !== "object") return false;
    if (
        "type" in parent &&
        parent.type === "MemberExpression" &&
        "computed" in parent &&
        parent.computed === false &&
        "property" in parent &&
        parent.property === node
    ) {
        return true;
    }

    if (
        "type" in parent &&
        (parent.type === "ObjectProperty" || parent.type === "ClassProperty") &&
        "computed" in parent &&
        parent.computed !== true &&
        "key" in parent &&
        parent.key === node
    ) {
        return true;
    }

    return false;
}

/**
 * @param {unknown} node
 */
function lineOf(node) {
    if (
        node &&
        typeof node === "object" &&
        "loc" in node &&
        node.loc &&
        typeof node.loc === "object" &&
        "start" in node.loc &&
        node.loc.start &&
        typeof node.loc.start === "object" &&
        "line" in node.loc.start &&
        typeof node.loc.start.line === "number"
    ) {
        return node.loc.start.line;
    }

    return 1;
}

/**
 * @param {string} directory
 * @returns {string[]}
 */
function listSourceFiles(directory) {
    /** @type {string[]} */
    const files = [];

    for (const entry of readdirSync(directory, { withFileTypes: true })) {
        if (entry.name === "node_modules") continue;
        const absolutePath = path.join(directory, entry.name);

        if (entry.isDirectory()) {
            files.push(...listSourceFiles(absolutePath));
            continue;
        }

        if (!entry.isFile()) continue;
        if (!/\.(?:ts|tsx)$/.test(entry.name)) continue;
        if (/\.test\.tsx?$/.test(entry.name)) continue;
        files.push(absolutePath);
    }

    return files.sort();
}

const scriptPath = fileURLToPath(import.meta.url);

if (process.argv[1] && path.resolve(process.argv[1]) === scriptPath) {
    const directory =
        process.argv[2] ?? path.resolve(scriptPath, "..", "..", "src");

    const violations = checkDirectory(directory);

    if (violations.length > 0) {
        for (const violation of violations) {
            console.error(
                `${violation.fileName}:${violation.line} ${violation.message}`,
            );
        }

        process.exitCode = 1;
    }
}
