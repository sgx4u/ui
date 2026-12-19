/**
 * Fails when a package under `packages/` would pack a file that must not be
 * published or leave out `LICENSE`, or when a source folder that is built
 * into `@sgx4u/ui` is not private. The size of a package is not limited.
 *
 * `pnpm check` and the release workflow run `node scripts/check-pack.mjs`
 * after the packages are built. The preview is `pnpm pack --dry-run`, so
 * nothing is uploaded. With no `packages/` folder there is nothing to check.
 */

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runPnpmSync } from "./pnpm-process.mjs";

// The one npm package. It is packed even while it is still private, so the
// tarball is checked before the first publish.
const publishedPackageName = "@sgx4u/ui";

// Source folders built into `@sgx4u/ui` (its `react` entry and its command).
const neverPublishedPackageNames = ["@sgx4u/ui-react", "@sgx4u/ui-cli"];

// Env files, tests, and Markdown under `src` (the package README is the
// published prose).
const deniedFileExpressions = [
    /(^|\/)\.env(\.|$)/,
    /\.test\.[cm]?[jt]sx?$/,
    /(^|\/)src\/.*\.md$/,
];

// pnpm packs the workspace root `LICENSE` into a package that has none.
const requiredFile = "LICENSE";

/** Checks every package's manifest and pack preview and sets the exit code. */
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
        const privacyProblem = findPrivacyProblem(manifest);
        if (privacyProblem !== undefined) {
            console.error(`${label} ${privacyProblem}`);
            failed = true;
        }
        if (
            manifest.name !== publishedPackageName &&
            manifest.private === true
        ) {
            continue;
        }
        const files = readPackedFiles(directory);
        for (const problem of findPackProblems(files)) {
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
 * What is wrong with a manifest that must stay private.
 *
 * @param {{ name?: string, private?: boolean }} manifest
 * @returns {string | undefined} The message, or `undefined` when the manifest is fine.
 */
export function findPrivacyProblem(manifest) {
    if (
        !neverPublishedPackageNames.includes(manifest.name ?? "") ||
        manifest.private === true
    ) {
        return undefined;
    }
    return `must set "private": true. ${manifest.name} is built into ${publishedPackageName} and is never published on its own.`;
}

/**
 * What is wrong with one pack preview.
 *
 * @param {string[]} files Paths as `pnpm pack` reports them, using `/`.
 * @returns {string[]} One message per problem; empty when the pack is fine.
 * @example
 * findPackProblems(["dist/index.js"]) // ["has no LICENSE; ..."]
 */
export function findPackProblems(files) {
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
    return problems;
}

/**
 * Lists what one package would publish, from `pnpm pack --dry-run`.
 *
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
