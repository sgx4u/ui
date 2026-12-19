import { defineLibraryConfig } from "@repo/tsdown-config";
import type { UserConfig } from "tsdown";

/**
 * tsdown config for `@sgx4u/ui`.
 *
 * One entry per public path. `index` is the core. `react` is the React
 * layer, whose source lives in the sibling folder `packages/ui-react`, so
 * a check can prove that the core never imports a framework. The binding
 * is annotated so `isolatedDeclarations` can type the default export. The
 * preset's neutral platform stays: the core runs in the browser and on the
 * server.
 */
const libraryConfig: UserConfig = defineLibraryConfig({
    entry: {
        index: "src/index.ts",
        react: "../ui-react/src/index.ts",
    },
});

export default libraryConfig;
