import { defineConfig } from "tsdown";

/**
 * This preset is loaded through `import` only, so the build is ESM.
 * `platform` is `"node"` because Vitest runs in the repository toolchain.
 */
export default defineConfig({
    entry: ["src/index.ts"],
    format: ["esm"],
    dts: true,
    sourcemap: true,
    clean: true,
    platform: "node",
    fixedExtension: false,
});
