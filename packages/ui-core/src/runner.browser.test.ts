import { expect, test } from "vitest";

test("the Chromium runner has a document", () => {
    expect(typeof document).toBe("object");
});
