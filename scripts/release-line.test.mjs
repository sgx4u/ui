/**
 * Checks the branch and dist-tag names of a release line, and when a release
 * branch may publish.
 */

import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import test from "node:test";
import {
    findPackageVersion,
    findReleaseBranchProblem,
    followsProduction,
    listReleaseBranches,
    parseReleaseBranch,
    toDistTag,
    toReleaseBranch,
} from "./release-line.mjs";

const script = fileURLToPath(new URL("release-line.mjs", import.meta.url));

/**
 * Runs the script.
 *
 * @param {string[]} commandArguments
 * @returns {{ status: number | null, stdout: string, stderr: string }}
 */
function run(commandArguments) {
    const result = spawnSync(process.execPath, [script, ...commandArguments], {
        encoding: "utf8",
    });
    return {
        status: result.status,
        stdout: result.stdout.replaceAll("\r\n", "\n"),
        stderr: result.stderr,
    };
}

test("a release branch name gives its major", () => {
    assert.equal(parseReleaseBranch("release/v1"), 1);
    assert.equal(parseReleaseBranch("release/v12"), 12);
    for (const branch of [
        "production",
        "release",
        "release/1",
        "release/v1/extra",
        "release/ui/v1",
        "release/V1",
        "released/v1",
    ]) {
        assert.equal(parseReleaseBranch(branch), undefined, branch);
    }
});

test("a version names its release branch", () => {
    assert.equal(toReleaseBranch("1.4.2"), "release/v1");
    assert.equal(toReleaseBranch("12.0.0"), "release/v12");
    assert.throws(() => toReleaseBranch(""));
    assert.throws(() => toReleaseBranch("next"));
});

test("published versions of the package give one branch per major", () => {
    assert.deepEqual(
        listReleaseBranches(
            JSON.stringify([
                { name: "@sgx4u/ui", version: "1.4.2" },
                { name: "@sgx4u/other", version: "3.0.0" },
                { name: "@sgx4u/ui", version: "1.4.3" },
            ]),
        ),
        ["release/v1"],
    );
    assert.deepEqual(listReleaseBranches("[]"), []);
});

test("production publishes latest and a release branch publishes latest-v<major>", () => {
    assert.equal(toDistTag("production"), "latest");
    assert.equal(toDistTag("release/v1"), "latest-v1");
    assert.throws(() => toDistTag("develop"));
});

test("a release branch may not publish while production holds its major", () => {
    const branch = "release/v1";
    assert.match(
        findReleaseBranchProblem({
            branch,
            productionVersion: "1.4.2",
            changesetCount: 1,
        }) ?? "",
        /^release\/v1 follows production while 1\.x is the newest major\./,
    );
    for (const state of [
        { branch, productionVersion: "1.4.2", changesetCount: 0 },
        { branch, productionVersion: "2.0.0", changesetCount: 1 },
        { branch, productionVersion: undefined, changesetCount: 1 },
    ]) {
        assert.equal(findReleaseBranchProblem(state), undefined);
    }
    assert.match(
        findReleaseBranchProblem({
            branch: "release/ui/v1",
            productionVersion: "1.0.0",
            changesetCount: 0,
        }) ?? "",
        /is not named release/,
    );
});

test("a release branch follows production while production holds its major", () => {
    const branch = "release/v1";
    assert.equal(
        followsProduction({ branch, productionVersion: "1.4.2" }),
        true,
    );
    assert.equal(
        followsProduction({ branch, productionVersion: "2.0.0" }),
        false,
    );
    assert.equal(
        followsProduction({ branch, productionVersion: undefined }),
        false,
    );
    assert.equal(
        followsProduction({ branch: "production", productionVersion: "1.0.0" }),
        false,
    );
});

test("the package version is found by name, whatever its folder is called", () => {
    const manifests = [
        { name: "@sgx4u/ui-react", version: "1.0.0" },
        { name: "@sgx4u/ui", version: "1.4.2" },
        { version: "9.9.9" },
    ];
    assert.equal(findPackageVersion(manifests), "1.4.2");
    assert.equal(findPackageVersion([manifests[0]]), undefined);
    assert.equal(findPackageVersion([]), undefined);
});

test("the commands print the dist-tag and the branches", () => {
    assert.deepEqual(run(["dist-tag", "release/v1"]), {
        status: 0,
        stdout: "latest-v1\n",
        stderr: "",
    });
    assert.deepEqual(
        run(["branches", '[{"name":"@sgx4u/ui","version":"1.0.1"}]']),
        { status: 0, stdout: "release/v1\n", stderr: "" },
    );
    assert.equal(run(["dist-tag", "develop"]).status, 1);
    assert.equal(run(["unknown"]).status, 1);
});
