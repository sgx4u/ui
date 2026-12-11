import { expect, test } from "vitest";
import { focusTrap } from "./focus-trap.js";
import { createLayerStack } from "./layer-stack.js";

test("Focus trap returns modal attributes and no listeners on the server", () => {
    const stack = createLayerStack();
    const layer = {} as HTMLElement;
    const opener = {} as HTMLElement;

    expect(focusTrap.reads).toEqual([]);
    expect(focusTrap.changes).toEqual([]);

    const opened = focusTrap({ stack, layer, opener, open: true });
    expect(opened.attributes).toEqual({
        tabindex: "-1",
        "aria-modal": "true",
        "data-scroll-lock": "true",
    });
    expect(opened.listeners).toEqual({});
    expect(stack.isTop(layer)).toBe(false);

    const closed = focusTrap({ stack, layer, opener, open: false });
    expect(closed.attributes).toEqual({});
    expect(closed.listeners).toEqual({});
});
