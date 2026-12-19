/**
 * Release lines: which branch and npm dist-tag belong to a major version of
 * `@sgx4u/ui`. `release.yml` runs it.
 *
 * The repository publishes one package, so it has one branch per major,
 * `release/v<major>`.
 *
 * - While a major is the newest, `production` publishes it and the branch
 *   follows: after each publish, `release.yml` moves the branch to the
 *   published commit.
 * - Once a newer major is out, the branch stops following and takes fixes
 *   for its own major, published with the dist-tag `latest-v<major>`.
 *
 * Commands:
 *
 * - `dist-tag <branch>`: prints the dist-tag the branch publishes with.
 * - `branches <json>`: prints the release branch of each version of the
 *   package in the JSON list Changesets reports after a publish.
 * - `guard <branch>`: on a release branch, prints `follows` when the branch
 *   still follows `production` and `fixes` when it takes fixes for an older
 *   major. It fails when a branch that follows holds a changeset, which would
 *   publish the newest major from the wrong branch.
 */

import { spawnSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const publishedPackageName = "@sgx4u/ui";

const releaseBranchPattern = /^release\/v(\d+)$/;

/**
 * Reads the major version out of a release branch name.
 *
 * @param {string} branch A branch name without `refs/heads/`.
 * @returns {number | undefined} `undefined` when `branch` is not `release/v<major>`.
 * @example
 * parseReleaseBranch("release/v1") // 1
 * parseReleaseBranch("production") // undefined
 */
export function parseReleaseBranch(branch) {
    const match = releaseBranchPattern.exec(branch);
    return match === null ? undefined : Number(match[1]);
}

/**
 * Names the release branch of a version.
 *
 * @param {string} version
 * @returns {string} `release/v<major>`.
 * @throws {Error} When the version has no major.
 * @example
 * toReleaseBranch("1.4.2") // "release/v1"
 */
export function toReleaseBranch(version) {
    const major = readMajor(version);
    if (major === undefined) {
        throw new Error(`${version} has no release branch name.`);
    }
    return `release/v${major}`;
}

/**
 * Lists the release branches of the package versions one publish reported.
 *
 * @param {string} publishedPackages The JSON list Changesets reports: `[{ "name": "@sgx4u/ui", "version": "1.4.2" }]`.
 * @returns {string[]} One branch per major of `@sgx4u/ui`, without repeats. Another package gives no branch.
 * @example
 * listReleaseBranches('[{"name":"@sgx4u/ui","version":"1.4.2"}]') // ["release/v1"]
 */
export function listReleaseBranches(publishedPackages) {
    return [
        ...new Set(
            JSON.parse(publishedPackages)
                .filter(({ name }) => name === publishedPackageName)
                .map(({ version }) => toReleaseBranch(version)),
        ),
    ];
}

/**
 * Picks the npm dist-tag a branch publishes with.
 *
 * A dist-tag cannot be a version range, and `v1` is one, so the tag of an
 * older major is `latest-v<major>`.
 *
 * @param {string} branch A branch name without `refs/heads/`.
 * @returns {string} `latest` for `production`, `latest-v<major>` for a release branch.
 * @throws {Error} When `branch` is neither.
 * @example
 * toDistTag("production") // "latest"
 * toDistTag("release/v1") // "latest-v1"
 */
export function toDistTag(branch) {
    if (branch === "production") return "latest";
    const major = parseReleaseBranch(branch);
    if (major === undefined) {
        throw new Error(`${branch} does not publish a dist-tag.`);
    }
    return `latest-v${major}`;
}

/**
 * Tells whether a release branch still follows `production`: its major is
 * the one `production` holds.
 *
 * @param {{ branch: string, productionVersion: string | undefined }} state The release branch, and the package's version on `production` (`undefined` when it is not there).
 * @returns {boolean}
 * @example
 * followsProduction({ branch: "release/v1", productionVersion: "1.4.2" }) // true
 * followsProduction({ branch: "release/v1", productionVersion: "2.0.0" }) // false
 */
export function followsProduction({ branch, productionVersion }) {
    const major = parseReleaseBranch(branch);
    if (major === undefined || productionVersion === undefined) return false;
    return readMajor(productionVersion) === major;
}

/**
 * Says what is wrong with publishing from a release branch.
 *
 * A branch whose major is still the one `production` holds follows
 * `production`. A changeset there would publish the newest major from the
 * wrong branch and split the two.
 *
 * @param {{ branch: string, productionVersion: string | undefined, changesetCount: number }} state The release branch, the package's version on `production` (`undefined` when it is not there), and how many changesets the branch holds.
 * @returns {string | undefined} The problem, or `undefined` when the branch may publish.
 * @example
 * findReleaseBranchProblem({ branch: "release/v1", productionVersion: "1.4.2", changesetCount: 1 })
 * // "release/v1 follows production while 1.x is the newest major. ..."
 * findReleaseBranchProblem({ branch: "release/v1", productionVersion: "2.0.0", changesetCount: 1 }) // undefined
 */
export function findReleaseBranchProblem({
    branch,
    productionVersion,
    changesetCount,
}) {
    const major = parseReleaseBranch(branch);
    if (major === undefined) {
        return `${branch} is not named release/v<major>.`;
    }
    if (
        changesetCount === 0 ||
        !followsProduction({ branch, productionVersion })
    ) {
        return undefined;
    }
    return `${branch} follows production while ${major}.x is the newest major. Land the change on develop and release it from production.`;
}

/**
 * Finds the version of `@sgx4u/ui` among manifests.
 *
 * The package is found by its name, because its folder under `packages/` has
 * another name: `packages/ui-core`.
 *
 * @param {{ name?: unknown, version?: unknown }[]} manifests The `package.json` of each folder under `packages/`.
 * @returns {string | undefined} `undefined` when no manifest has that name.
 * @example
 * findPackageVersion([{ name: "@sgx4u/ui", version: "1.4.2" }]) // "1.4.2"
 */
export function findPackageVersion(manifests) {
    const manifest = manifests.find(
        ({ name }) => name === publishedPackageName,
    );
    return typeof manifest?.version === "string" ? manifest.version : undefined;
}

/**
 * Reads the major of a version.
 *
 * @param {string} version
 * @returns {number | undefined} `undefined` when `version` does not start with a number and a dot.
 * @example
 * readMajor("1.4.2") // 1
 */
function readMajor(version) {
    const major = /^(\d+)\./.exec(version)?.[1];
    return major === undefined ? undefined : Number(major);
}

/**
 * Counts the changesets in a repository.
 *
 * @param {string} root Repository root.
 * @returns {number}
 */
function countChangesets(root) {
    const directory = path.join(root, ".changeset");
    if (!existsSync(directory)) return 0;
    return readdirSync(directory).filter(
        (file) => file.endsWith(".md") && file !== "README.md",
    ).length;
}

/**
 * Reads the manifest of each folder under `packages/` on `origin/production`.
 *
 * @param {string} root Repository root.
 * @returns {{ name?: unknown, version?: unknown }[]} Empty when `production` is not fetched or has no packages.
 */
function readProductionManifests(root) {
    const folders = runGit(root, [
        "ls-tree",
        "--name-only",
        "origin/production",
        "packages/",
    ]);
    return (folders ?? "")
        .split("\n")
        .filter(Boolean)
        .map((folder) =>
            runGit(root, ["show", `origin/production:${folder}/package.json`]),
        )
        .filter((text) => text !== undefined)
        .map((text) => JSON.parse(text));
}

/**
 * Runs a git command and returns what it printed.
 *
 * @param {string} root Repository root.
 * @param {string[]} gitArguments
 * @returns {string | undefined} `undefined` when git fails.
 */
function runGit(root, gitArguments) {
    const result = spawnSync("git", gitArguments, {
        cwd: root,
        encoding: "utf8",
    });
    return result.status === 0 ? result.stdout : undefined;
}

/** Runs the command named by the first argument. */
function main() {
    const root = path.resolve(
        path.dirname(fileURLToPath(import.meta.url)),
        "..",
    );
    const [command, value = ""] = process.argv.slice(2);
    const branch = value;
    if (command === "dist-tag") {
        console.log(toDistTag(branch));
        return;
    }
    if (command === "branches") {
        const branches = listReleaseBranches(value || "[]");
        if (branches.length > 0) console.log(branches.join("\n"));
        return;
    }
    if (command === "guard") {
        const productionVersion = findPackageVersion(
            readProductionManifests(root),
        );
        const problem = findReleaseBranchProblem({
            branch,
            productionVersion,
            changesetCount: countChangesets(root),
        });
        if (problem !== undefined) {
            console.error(problem);
            process.exitCode = 1;
            return;
        }
        console.log(
            followsProduction({ branch, productionVersion })
                ? "follows"
                : "fixes",
        );
        return;
    }
    console.error(
        "Usage: release-line.mjs <dist-tag <branch> | branches <json> | guard <branch>>",
    );
    process.exitCode = 1;
}

if (
    process.argv[1] &&
    path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
    main();
}
