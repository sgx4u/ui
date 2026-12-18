import { describe, expect, it } from "vitest";
import { definePackageVitestConfig } from "./define-package-vitest-config.ts";

describe("definePackageVitestConfig", () => {
    it("uses the Node environment and the source test glob", () => {
        const config = definePackageVitestConfig();
        expect(config.test?.environment).toBe("node");
        expect(config.test?.include).toEqual(["src/**/*.test.ts"]);
    });

    it("lets a caller test field replace one default", () => {
        const config = definePackageVitestConfig({
            logLevel: "silent",
            test: { include: ["other.test.ts"] },
        });
        expect(config.logLevel).toBe("silent");
        expect(config.test?.environment).toBe("node");
        expect(config.test?.include).toEqual(["other.test.ts"]);
    });
});
