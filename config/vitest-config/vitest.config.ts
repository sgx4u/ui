import { defineConfig } from "vitest/config";

/** Node-only config. This preset does not set coverage thresholds. */
export default defineConfig({
    test: {
        environment: "node",
        include: ["src/**/*.test.ts"],
    },
});
