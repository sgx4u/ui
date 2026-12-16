import { definePackageConfig } from "@repo/eslint-config";

/**
 * Lint config for this preset. Preset source runs on Node, so it uses the
 * node layer.
 */
export default definePackageConfig({ layer: "node" });
