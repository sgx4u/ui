import { defineConfig, type ViteUserConfig } from "vitest/config";

/**
 * Returns a Vitest config for package tests run on Node: `test.environment` is
 * `"node"` and `test.include` is every `.test.ts` file under `src`. A `test`
 * object on `options` replaces those fields one at a time. Other top-level
 * fields are copied onto the result. Browser projects and coverage thresholds
 * stay in the library's own config.
 *
 * @example
 * definePackageVitestConfig({ test: { include: ["other.test.ts"] } })
 */
export function definePackageVitestConfig(
    options: ViteUserConfig = {},
): ViteUserConfig {
    const { test: callerTestOptions, ...optionsWithoutTest } = options;

    return defineConfig({
        ...optionsWithoutTest,
        test: {
            environment: "node",
            include: ["src/**/*.test.ts"],
            ...callerTestOptions,
        },
    });
}
