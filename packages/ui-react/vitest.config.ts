import { definePackageVitestConfig } from "@repo/vitest-config";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig, type ViteUserConfig } from "vitest/config";

const coverage = {
    provider: "v8" as const,
    reporter: ["text"],
    include: ["src/**/*.ts", "src/**/*.tsx"],
    exclude: ["src/**/*.test.ts", "src/**/*.test.tsx"],
    thresholds: {
        lines: 100,
        branches: 100,
        functions: 100,
        statements: 100,
    },
};

/**
 * Node and Chromium projects for `@sgx4u/ui-react`.
 *
 * A test named `*-node.test.ts` runs in Node, and one named
 * `*-browser.test.ts` runs in Chromium. Coverage thresholds live only in
 * the two library configs. The binding is annotated so
 * `isolatedDeclarations` can type the default export.
 */
const vitestConfig: ViteUserConfig = defineConfig({
    test: {
        coverage,
        projects: [
            definePackageVitestConfig({
                test: {
                    name: "node",
                    include: ["src/**/*-node.test.ts"],
                },
            }),
            {
                test: {
                    name: "chromium",
                    include: ["src/**/*-browser.test.ts"],
                    browser: {
                        enabled: true,
                        headless: true,
                        provider: playwright(),
                        instances: [{ browser: "chromium" }],
                    },
                },
            },
        ],
    },
});

export default vitestConfig;
