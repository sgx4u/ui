/**
 * Publishes the registry of the version in this checkout: builds it from the
 * sources, and uploads `registry/<version>/` to the R2 bucket behind the
 * registry address. A version that is already there is never replaced.
 *
 * The release workflow runs it after npm publish:
 * `node scripts/upload-registry.mjs`. `--dry-run` lists what it would send
 * and sends nothing. It reads `CLOUDFLARE_ACCOUNT_ID` and
 * `CLOUDFLARE_API_TOKEN` from the environment, and prints neither.
 *
 * Nothing is uploaded while `@sgx4u/ui` is private, or while
 * `packages/ui-cli` has no registry build (`scripts/build-registry.mjs`).
 */

import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const registryAddress = "https://ui-registry.sgx4u.com";
const registryBucket = "sgx4u-ui";

/** A version's files never change, so anyone may keep them for a year. */
const versionedCache = "public, max-age=31536000, immutable";
/** The schemas at the root are written again by each release. */
const rootCache = "public, max-age=300";

if (
    process.argv[1] &&
    path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
    await main();
}

/** Builds the registry of this checkout's version and uploads it, or lists it with `--dry-run`. */
async function main() {
    const repositoryRoot = path.join(import.meta.dirname, "..");
    const version = readPublicVersion(repositoryRoot);
    if (version === undefined) {
        console.log("No public @sgx4u/ui package here. Nothing uploaded.");
        return;
    }

    const registryBuild = path.join(
        repositoryRoot,
        "packages",
        "ui-cli",
        "scripts",
        "build-registry.mjs",
    );
    if (!existsSync(registryBuild)) {
        console.log("No registry build in packages/ui-cli. Nothing uploaded.");
        return;
    }

    const built = spawnSync(process.execPath, [registryBuild], {
        stdio: "inherit",
    });
    if (built.status !== 0) {
        console.error("The registry could not be built.");
        process.exitCode = 1;
        return;
    }

    try {
        await publishRegistry({
            repositoryRoot,
            version,
            distributionTag: distributionTagForBranch(
                process.env.GITHUB_REF_NAME,
            ),
            dryRun: process.argv.includes("--dry-run"),
            environment: process.env,
            fetcher: fetch,
            log: console.log,
        });
    } catch (error) {
        console.error(error instanceof Error ? error.message : error);
        process.exitCode = 1;
    }
}

/**
 * The version of `@sgx4u/ui` in this checkout.
 *
 * @param {string} repositoryRoot
 * @returns {string | undefined} `undefined` when the package is missing or private, so there is nothing to publish.
 */
export function readPublicVersion(repositoryRoot) {
    const manifestPath = path.join(
        repositoryRoot,
        "packages",
        "ui-core",
        "package.json",
    );
    if (!existsSync(manifestPath)) return undefined;

    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    return manifest.private === true ? undefined : manifest.version;
}

/**
 * The npm dist-tag that the branch publishes under.
 *
 * @param {string | undefined} branchName
 * @returns {string | undefined} `undefined` for any other branch.
 */
function distributionTagForBranch(branchName = "") {
    if (branchName === "production") return "latest";
    if (branchName === "beta") return "beta";
    if (branchName.startsWith("release/")) return "previous";
    return undefined;
}

/**
 * What a release uploads: the version's JSON files and, for the newest
 * stable release only, the two JSON Schemas at the root. A built registry
 * always holds `index.json`, and it is the last upload, so a version is seen
 * only when it is complete.
 *
 * @param {string} repositoryRoot
 * @param {string} version
 * @param {string | undefined} distributionTag The npm dist-tag of this release.
 * @returns {{ key: string, file: string, cacheControl: string }[]} Empty when the registry folder is not built.
 * @example
 * plannedUploads(process.cwd(), "1.4.2", "latest")
 */
export function plannedUploads(repositoryRoot, version, distributionTag) {
    const folder = path.join(repositoryRoot, "registry", version);
    if (!existsSync(folder)) return [];

    const names = readdirSync(folder)
        .filter((name) => name.endsWith(".json"))
        .sort(
            (one, other) =>
                Number(one === "index.json") - Number(other === "index.json") ||
                (one < other ? -1 : 1),
        );
    const schemas =
        distributionTag === "latest" && !version.includes("-")
            ? ["registry.schema.json", "sgx4u.schema.json"]
            : [];

    const versionFiles = names.map((name) => ({
        key: `${version}/${name}`,
        file: path.join(folder, name),
        cacheControl: versionedCache,
    }));
    const rootSchemas = schemas.map((name) => ({
        key: name,
        file: path.join(repositoryRoot, "packages", "ui-cli", name),
        cacheControl: rootCache,
    }));

    // index.json goes last, after the schemas: a run that stops early leaves
    // no index.json, so the next run sends everything again.
    return [
        ...versionFiles.slice(0, -1),
        ...rootSchemas,
        ...versionFiles.slice(-1),
    ];
}

/**
 * Uploads the registry of one version, unless the bucket already has it.
 *
 * @param {object} input
 * @param {string} input.repositoryRoot
 * @param {string} input.version
 * @param {string | undefined} input.distributionTag Only `latest` uploads the root schemas.
 * @param {boolean} input.dryRun
 * @param {Record<string, string | undefined>} input.environment Holds `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN`.
 * @param {typeof fetch} input.fetcher
 * @param {(message: string) => void} input.log
 * @returns {Promise<void>}
 * @throws {Error} When the registry is not built, the credentials are missing, or a request fails.
 */
export async function publishRegistry(input) {
    const { repositoryRoot, version, dryRun, environment, fetcher, log } =
        input;
    const uploads = plannedUploads(
        repositoryRoot,
        version,
        input.distributionTag,
    );
    if (uploads.length === 0) {
        throw new Error(`registry/${version} is not built.`);
    }

    const address = `${registryAddress}/${version}/index.json`;
    const status = (await fetcher(address)).status;
    if (status === 200) {
        log(`The registry already has ${version}. Nothing uploaded.`);
        return;
    }
    if (status !== 404) {
        throw new Error(`The registry answered ${status} for ${address}.`);
    }

    if (dryRun) {
        for (const upload of uploads) log(`Would upload ${upload.key}`);
        return;
    }

    const accountId = environment.CLOUDFLARE_ACCOUNT_ID;
    const token = environment.CLOUDFLARE_API_TOKEN;
    if (!accountId || !token) {
        throw new Error(
            "CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN must be set to upload the registry.",
        );
    }

    for (const upload of uploads) {
        await uploadFile(upload, accountId, token, fetcher);
        log(`Uploaded ${upload.key}`);
    }
}

/**
 * Sends one file to the bucket through the Cloudflare API. A network error
 * or a 5xx answer is tried once more.
 *
 * @param {{ key: string, file: string, cacheControl: string }} upload
 * @param {string} accountId
 * @param {string} token
 * @param {typeof fetch} fetcher
 * @returns {Promise<void>}
 */
async function uploadFile(upload, accountId, token, fetcher) {
    const objectPath = upload.key.split("/").map(encodeURIComponent).join("/");
    const request = [
        `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/r2/buckets/${registryBucket}/objects/${objectPath}`,
        {
            method: "PUT",
            headers: {
                authorization: `Bearer ${token}`,
                "content-type": "application/json",
                "cache-control": upload.cacheControl,
            },
            body: readFileSync(upload.file),
        },
    ];

    let response = await fetcher(...request).catch(() => undefined);
    if (response === undefined || response.status >= 500) {
        response = await fetcher(...request);
    }

    if (!response.ok) {
        throw new Error(
            `Cloudflare answered ${response.status} for ${upload.key}.`,
        );
    }
}
