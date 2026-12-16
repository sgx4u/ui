import { expect, test } from "vitest";

import * as entry from "./index.js";

test("the public entry exports nothing yet", () => {
    expect(Object.keys(entry)).toEqual([]);
});
