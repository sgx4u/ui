import { defineConfig, type UserConfig } from "tsdown";

/**
 * Returns a tsdown config for a library that publishes ESM and CommonJS, with
 * declarations and sourcemaps. Each field on `options` replaces that preset
 * field as a whole.
 *
 * @example
 * defineLibraryConfig({ platform: "node" })
 */
export function defineLibraryConfig(options: UserConfig = {}): UserConfig {
    return defineConfig({
        entry: ["src/index.ts"],
        format: ["esm", "cjs"],
        dts: true,
        sourcemap: true,
        clean: true,
        platform: "neutral",
        fixedExtension: false,
        ...options,
    });
}
