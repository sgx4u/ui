import { expect, test } from "vitest";
import { defineBehavior } from "./define-behavior.js";

test("defineBehavior declares reads and changes and returns attributes only on the server", () => {
    const behavior = defineBehavior({
        reads: ["open"],
        changes: ["open"],
        connect(input: { readonly label: string }) {
            return {
                attributes: { "aria-label": input.label },
                listeners: {
                    click(): void {
                        return undefined;
                    },
                },
            };
        },
    });
    expect(behavior.reads).toEqual(["open"]);
    expect(behavior.changes).toEqual(["open"]);
    expect(typeof document).toBe("undefined");
    const bindings = behavior({ label: "Save" });
    expect(bindings.attributes).toEqual({ "aria-label": "Save" });
    expect(bindings.listeners).toEqual({});
});
