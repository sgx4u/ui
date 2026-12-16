import { defineLibraryConfig } from "@repo/tsdown-config";
import type { UserConfig } from "tsdown";

/**
 * tsdown config for `@sgx4u/ui-react`.
 *
 * The binding is annotated so `isolatedDeclarations` can type the default
 * export. React stays external because it is a peer dependency, which the
 * preset leaves unbundled. The platform stays neutral.
 */
const libraryConfig: UserConfig = defineLibraryConfig();

export default libraryConfig;
