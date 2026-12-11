import { expect, test } from "vitest";
import { createChangePipeline } from "./change-pipeline.js";
import { dismiss } from "./dismiss.js";
import { createLayerStack } from "./layer-stack.js";

test("Dismiss declares open and does no stack work on the server", () => {
    const stack = createLayerStack();
    const layer = {} as HTMLElement;
    const pipeline = createChangePipeline({ open: true });

    expect(dismiss.reads).toEqual(["open"]);
    expect(dismiss.changes).toEqual(["open"]);

    const opened = dismiss({
        stack,
        pipeline,
        layer,
        open: true,
        onDismiss() {
            return undefined;
        },
    });
    expect(opened.attributes).toEqual({});
    expect(opened.listeners).toEqual({});
    expect(stack.isTop(layer)).toBe(false);

    const closed = dismiss({
        stack,
        pipeline,
        layer,
        open: false,
        onDismiss() {
            return undefined;
        },
    });
    expect(closed.listeners).toEqual({});
    expect(stack.isTop(layer)).toBe(false);
});
