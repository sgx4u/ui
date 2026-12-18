/**
 * Fails when a package under `packages/` would pack a file that must not be
 * published, leave out `LICENSE`, or grow past the size cap, or when a source
 * folder that is built into `@sgx4u/ui` is not private.
 *
 * `pnpm check` and the release workflow run `node scripts/check-pack.mjs`
 * after the packages are built. The preview is `pnpm pack --dry-run`, so
 * nothing is uploaded. With no `packages/` folder there is nothing to check.
 */

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runPnpmSync } from "./pnpm-process.mjs";

// The one npm package. It is packed even while it is still private, so the
// tarball is checked before the first publish.
const publishedPackageName = "@sgx4u/ui";

// Source folders built into `@sgx4u/ui` (its `react` entry and its command).
const neverPublishedPackageNames = ["@sgx4u/ui-react", "@sgx4u/ui-cli"];

// Tests, the command's test helper, and per-function guides under `src`
// (the package README is the published prose).
const deniedFileExpressions = [
    /(^|\/)\.env(\.|$)/,
    /\.test\.[cm]?[jt]sx?$/,
    /(^|\/)testing\.mjs$/,
    /(^|\/)src\/.*\.md$/,
];

// pnpm packs the workspace root `LICENSE` into a package that has none.
const requiredFile = "LICENSE";

// `pnpm pack --dry-run` reports no size, so this caps the files' bytes on
// disk. It is set far above the built size, to catch a folder packed by mistake.
const maximumPackBytes = 5_000_000;

function main() {
    const repositoryRoot = path.resolve(
        path.dirname(fileURLToPath(import.meta.url)),
        "..",
    );
    const packages = listPackages(repositoryRoot);
    if (packages.length === 0) {
        console.log("No packages under packages/, nothing to pack.");
        return;
    }

    let failed = false;
    for (const { directory, manifest } of packages) {
        const label = path
            .relative(repositoryRoot, directory)
            .split(path.sep)
            .join("/");
        if (
            neverPublishedPackageNames.includes(manifest.name) &&
            manifest.private !== true
        ) {
            console.error(
                `${label} must set "private": true. ${manifest.name} is built into ${publishedPackageName} and is never published on its own.`,
            );
            failed = true;
        }
        if (
            manifest.name !== publishedPackageName &&
            manifest.private === true
        ) {
            continue;
        }
        const files = readPackedFiles(directory);
        // pnpm adds the workspace root LICENSE, which is not in the package folder.
        const sizeBytes = files
            .map((file) => path.join(directory, file))
            .filter((file) => existsSync(file))
            .reduce((total, file) => total + statSync(file).size, 0);
        for (const problem of findPackProblems(files, sizeBytes)) {
            console.error(`${label} pack ${problem}`);
            failed = true;
        }
    }
    process.exitCode = failed ? 1 : 0;
}

/**
 * Every package directly under `packages/`.
 *
 * @param {string} repositoryRoot
 * @returns {{ directory: string, manifest: { name?: string, private?: boolean } }[]} Sorted by folder. Empty when `packages/` is missing.
 */
function listPackages(repositoryRoot) {
    const packagesDirectory = path.join(repositoryRoot, "packages");
    if (!existsSync(packagesDirectory)) {
        return [];
    }
    return readdirSync(packagesDirectory, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => path.join(packagesDirectory, entry.name))
        .filter((directory) => existsSync(path.join(directory, "package.json")))
        .sort()
        .map((directory) => ({
            directory,
            manifest: JSON.parse(
                readFileSync(path.join(directory, "package.json"), "utf8"),
            ),
        }));
}

/**
 * What is wrong with one pack preview.
 *
 * @param {string[]} files Paths as `pnpm pack` reports them, using `/`.
 * @param {number} sizeBytes Total size of those files.
 * @returns {string[]} One message per problem; empty when the pack is fine.
 * @example
 * findPackProblems(["dist/index.js"], 10) // ["has no LICENSE; ..."]
 */
export function findPackProblems(files, sizeBytes) {
    const problems = files
        .filter((file) =>
            deniedFileExpressions.some((expression) => expression.test(file)),
        )
        .map((file) => `includes ${file}, which is not publishable.`);
    if (!files.includes(requiredFile)) {
        problems.push(
            `has no ${requiredFile}; pack it with pnpm from the workspace, which adds the root ${requiredFile}.`,
        );
    }
    if (sizeBytes > maximumPackBytes) {
        problems.push(
            `is ${sizeBytes} bytes, above the ${maximumPackBytes} byte cap.`,
        );
    }
    return problems;
}

/**
 * @param {string} packageDirectory Built package directory.
 * @returns {string[]} File paths `pnpm pack` would put in the tarball.
 */
function readPackedFiles(packageDirectory) {
    const result = runPnpmSync(["pack", "--dry-run", "--json"], {
        cwd: packageDirectory,
        encoding: "utf8",
    });
    if (result.status !== 0) {
        throw new Error(
            `pnpm pack failed in ${packageDirectory}: ${result.error?.message ?? result.stderr}`,
        );
    }
    return JSON.parse(String(result.stdout)).files.map(
        (/** @type {{ path: string }} */ file) => file.path,
    );
}

if (path.resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) {
    main();
}
