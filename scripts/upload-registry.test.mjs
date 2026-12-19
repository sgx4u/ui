import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import {
    plannedUploads,
    publishRegistry,
    readPublicVersion,
} from "./upload-registry.mjs";

const environment = {
    CLOUDFLARE_ACCOUNT_ID: "account-id",
    CLOUDFLARE_API_TOKEN: "secret-token-value",
};

/**
 * A repository folder with a built registry of version 1.4.2.
 *
 * @returns {string}
 */
function repositoryWithRegistry() {
    const root = mkdtempSync(path.join(tmpdir(), "sgx4u-upload-"));
    const folder = path.join(root, "registry", "1.4.2");
    mkdirSync(folder, { recursive: true });
    mkdirSync(path.join(root, "packages", "ui-cli"), { recursive: true });
    writeFileSync(path.join(folder, "index.json"), "{}");
    writeFileSync(path.join(folder, "button.json"), "{}");
    writeFileSync(path.join(folder, "notes.txt"), "not uploaded");
    for (const name of ["registry.schema.json", "sgx4u.schema.json"]) {
        writeFileSync(path.join(root, "packages", "ui-cli", name), "{}");
    }

    return root;
}

/**
 * A fake `fetch`: the registry answers `registryStatus` to the index check,
 * and every Cloudflare upload answers `uploadStatus`.
 *
 * @param {number} registryStatus
 * @param {number} [uploadStatus]
 */
function fakeFetch(registryStatus, uploadStatus = 200) {
    /** @type {string[]} */
    const uploaded = [];
    let requests = 0;
    const fetcher = /** @type {typeof fetch} */ (
        async (url) => {
            requests += 1;
            const isUpload =
                new URL(String(url)).hostname === "api.cloudflare.com";
            if (isUpload) uploaded.push(String(url));
            const status = isUpload ? uploadStatus : registryStatus;

            return /** @type {Response} */ ({ status, ok: status < 300 });
        }
    );

    return { fetcher, uploaded, requests: () => requests };
}

/**
 * Runs `publishRegistry` for version 1.4.2 against the fake bucket.
 *
 * @param {string} root
 * @param {ReturnType<typeof fakeFetch>} fake
 * @param {boolean} [dryRun]
 */
function publish(root, fake, dryRun = false) {
    return publishRegistry({
        repositoryRoot: root,
        version: "1.4.2",
        distributionTag: "latest",
        dryRun,
        environment,
        fetcher: fake.fetcher,
        log: () => undefined,
    });
}

test("a latest stable release uploads the two schemas, then index.json last", () => {
    const root = repositoryWithRegistry();
    const keys = plannedUploads(root, "1.4.2", "latest").map(
        (upload) => upload.key,
    );
    rmSync(root, { recursive: true });

    assert.deepEqual(keys, [
        "1.4.2/button.json",
        "registry.schema.json",
        "sgx4u.schema.json",
        "1.4.2/index.json",
    ]);
});

test("a beta, previous or untagged release uploads no root schemas", () => {
    const root = repositoryWithRegistry();
    for (const tag of ["beta", "previous", undefined]) {
        const keys = plannedUploads(root, "1.4.2", tag).map(
            (upload) => upload.key,
        );
        assert.deepEqual(keys, ["1.4.2/button.json", "1.4.2/index.json"]);
    }
    rmSync(root, { recursive: true });
});

test("a version already in the bucket uploads nothing", async () => {
    const root = repositoryWithRegistry();
    const fake = fakeFetch(200);
    await publish(root, fake);
    rmSync(root, { recursive: true });

    assert.deepEqual(fake.uploaded, []);
});

test("--dry-run sends nothing and needs no credentials", async () => {
    const root = repositoryWithRegistry();
    const fake = fakeFetch(404);
    await publish(root, fake, true);
    rmSync(root, { recursive: true });

    assert.deepEqual(fake.uploaded, []);
});

test("a private or missing package has no version to upload", () => {
    const root = mkdtempSync(path.join(tmpdir(), "sgx4u-upload-"));
    assert.equal(readPublicVersion(root), undefined);

    const folder = path.join(root, "packages", "ui-core");
    mkdirSync(folder, { recursive: true });
    writeFileSync(
        path.join(folder, "package.json"),
        '{"version":"1.0.0","private":true}',
    );
    assert.equal(readPublicVersion(root), undefined);

    writeFileSync(path.join(folder, "package.json"), '{"version":"1.0.0"}');
    assert.equal(readPublicVersion(root), "1.0.0");
    rmSync(root, { recursive: true });
});

test("an upload that fails with a 5xx answer or a network error is tried once more", async () => {
    for (const firstAnswer of ["status 500", "network error"]) {
        const root = repositoryWithRegistry();
        const fake = fakeFetch(404);
        let failed = false;
        const fetcher = /** @type {typeof fetch} */ (
            async (url, options) => {
                const isUpload =
                    new URL(String(url)).hostname === "api.cloudflare.com";
                if (isUpload && !failed) {
                    failed = true;
                    if (firstAnswer === "network error") {
                        throw new TypeError("fetch failed");
                    }
                    return /** @type {Response} */ ({ status: 500, ok: false });
                }
                return fake.fetcher(url, options);
            }
        );

        await publish(root, { ...fake, fetcher });
        assert.equal(fake.uploaded.length, 4, firstAnswer);
        rmSync(root, { recursive: true });
    }
});

test("a new version is uploaded, and a failed upload fails the run", async () => {
    const root = repositoryWithRegistry();
    const good = fakeFetch(404);
    await publish(root, good);
    assert.equal(good.uploaded.length, 4);

    await assert.rejects(publish(root, fakeFetch(404, 403)), /403 for/);
    await assert.rejects(
        publishRegistry({
            repositoryRoot: root,
            version: "1.4.2",
            distributionTag: "latest",
            dryRun: false,
            environment: {},
            fetcher: fakeFetch(404).fetcher,
            log: () => undefined,
        }),
        /must be set/,
    );
    rmSync(root, { recursive: true });
});
