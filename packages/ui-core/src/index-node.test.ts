import { expect, test } from "vitest";

import * as entry from "./index.js";

test("the public entry exports nothing", () => {
    expect(Object.keys(entry)).toEqual([]);
});
