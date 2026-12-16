import { definePackageConfig } from "./index.js";

/**
 * Lint config for this preset. Preset source runs on Node, so it uses the
 * node layer.
 */
export default definePackageConfig({ layer: "node" });
