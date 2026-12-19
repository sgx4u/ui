import { definePackageConfig } from "@repo/eslint-config";

/** Lint config for the command of `@sgx4u/ui`. It runs on Node, so it uses the node layer. */
export default definePackageConfig({ layer: "node" });
