/**
 * A Block has no keyboard suite. The pattern is recorded so a caller
 * can tell it from a button or a dialog.
 */

import type { ConformanceSuite } from "../definition-types.js";

export function blockConformance(): ConformanceSuite {
    return {
        pattern: "block",
        keys: [],
        run: () => [],
    };
}
