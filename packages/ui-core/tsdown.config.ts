import { defineLibraryConfig } from "@repo/tsdown-config";
import type { UserConfig } from "tsdown";

/**
 * tsdown config for `@sgx4u/ui`.
 *
 * The binding is annotated so `isolatedDeclarations` can type the default
 * export. The preset's neutral platform stays: the core runs in the browser
 * and on the server, and it has no runtime dependency to bundle.
 */
const libraryConfig: UserConfig = defineLibraryConfig();

export default libraryConfig;
