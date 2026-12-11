import { expect, test } from "vitest";
import { createChangePipeline } from "./change-pipeline.js";
import type { ChangePipeline } from "./change-pipeline.js";
import type { PartBindings } from "./define-behavior.js";
import { dismiss } from "./dismiss.js";
import { createLayerStack } from "./layer-stack.js";
import type { LayerStack } from "./layer-stack.js";

function listen(bindings: PartBindings): () => void {
    for (const [type, listener] of Object.entries(bindings.listeners)) {
        document.addEventListener(type, listener);
    }
    return () => {
        for (const [type, listener] of Object.entries(bindings.listeners)) {
            document.removeEventListener(type, listener);
        }
    };
}

function mount(
    stack: LayerStack,
    layer: HTMLElement,
): {
    readonly pipeline: ChangePipeline;
    readonly bindings: PartBindings;
    closed: boolean;
    stop: () => void;
} {
    const pipeline = createChangePipeline({ open: true });
    const state = { closed: false };
    const bindings = dismiss({
        stack,
        pipeline,
        layer,
        open: true,
        onDismiss() {
            state.closed = true;
        },
    });
    const stop = listen(bindings);
    return {
        pipeline,
        bindings,
        get closed() {
            return state.closed;
        },
        stop,
    };
}

function escape(): void {
    document.dispatchEvent(
        new KeyboardEvent("keydown", {
            key: "Escape",
            bubbles: true,
            cancelable: true,
        }),
    );
}

test("only the top layer closes, one Escape at a time", () => {
    const stack = createLayerStack();
    const outer = document.createElement("div");
    const inner = document.createElement("div");
    document.body.append(outer, inner);
    const outerLayer = mount(stack, outer);
    const innerLayer = mount(stack, inner);
    try {
        document.dispatchEvent(
            new KeyboardEvent("keydown", { key: "a", bubbles: true }),
        );
        document.dispatchEvent(new Event("keydown"));
        expect(innerLayer.closed).toBe(false);

        escape();
        expect(innerLayer.closed).toBe(true);
        expect(outerLayer.closed).toBe(false);
        expect(stack.isTop(outer)).toBe(true);
        expect(innerLayer.pipeline.records()[0]).toMatchObject({
            origin: "user",
            name: "open",
            previous: true,
            value: false,
            cancelled: false,
        });

        escape();
        expect(outerLayer.closed).toBe(true);
        expect(stack.isTop(outer)).toBe(false);
    } finally {
        innerLayer.stop();
        outerLayer.stop();
        outer.remove();
        inner.remove();
    }
});

test("an outside press or focus leaving closes only the top layer", () => {
    const stack = createLayerStack();
    const outer = document.createElement("div");
    const inner = document.createElement("div");
    const inside = document.createElement("button");
    const alsoInside = document.createElement("button");
    const outside = document.createElement("button");
    inner.append(inside, alsoInside);
    document.body.append(outer, inner, outside);
    const outerLayer = mount(stack, outer);
    const innerLayer = mount(stack, inner);
    try {
        inside.dispatchEvent(
            new PointerEvent("pointerdown", { bubbles: true }),
        );
        inside.dispatchEvent(
            new FocusEvent("focusout", {
                bubbles: true,
                relatedTarget: alsoInside,
            }),
        );
        document.dispatchEvent(new Event("focusout"));
        expect(innerLayer.closed).toBe(false);

        outside.dispatchEvent(
            new PointerEvent("pointerdown", { bubbles: true }),
        );
        expect(innerLayer.closed).toBe(true);
        expect(outerLayer.closed).toBe(false);
        expect(stack.isTop(outer)).toBe(true);
    } finally {
        innerLayer.stop();
        outerLayer.stop();
        outer.remove();
        inner.remove();
        outside.remove();
    }
});

test("focus moving to a node outside the top layer closes it", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    const inside = document.createElement("button");
    const outside = document.createElement("button");
    layer.append(inside);
    document.body.append(layer, outside);
    const open = mount(stack, layer);
    try {
        inside.dispatchEvent(
            new FocusEvent("focusout", {
                bubbles: true,
                relatedTarget: outside,
            }),
        );
        expect(open.closed).toBe(true);
        expect(stack.isTop(layer)).toBe(false);
    } finally {
        open.stop();
        layer.remove();
        outside.remove();
    }
});

test("focus leaving the document closes the top layer", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    const inside = document.createElement("button");
    const outside = document.createElement("button");
    layer.append(inside);
    document.body.append(layer, outside);
    const open = mount(stack, layer);
    try {
        inside.dispatchEvent(
            new FocusEvent("focusout", {
                bubbles: true,
                relatedTarget: null,
            }),
        );
        expect(open.closed).toBe(true);
        expect(stack.isTop(layer)).toBe(false);
    } finally {
        open.stop();
        layer.remove();
        outside.remove();
    }
});

test("a press whose target is not a node still closes the top layer", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    document.body.append(layer);
    const open = mount(stack, layer);
    try {
        open.bindings.listeners["pointerdown"]?.({
            target: null,
        } as unknown as Event);
        expect(open.closed).toBe(true);
    } finally {
        open.stop();
        layer.remove();
    }
});

test("a cancelled close leaves the layer open and records the Origin", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    document.body.append(layer);
    const pipeline = createChangePipeline({ open: true });
    pipeline.subscribe(() => false);
    let closed = false;
    const stop = listen(
        dismiss({
            stack,
            pipeline,
            layer,
            open: true,
            origin: "editor",
            onDismiss() {
                closed = true;
            },
        }),
    );
    try {
        escape();
        expect(closed).toBe(false);
        expect(pipeline.get("open")).toBe(true);
        expect(stack.isTop(layer)).toBe(true);
        expect(pipeline.records()[0]).toMatchObject({
            origin: "editor",
            cancelled: true,
            value: false,
        });
    } finally {
        stop();
        layer.remove();
    }
});

test("an identical open value is not a Change and does not close", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    document.body.append(layer);
    const pipeline = createChangePipeline({ open: false });
    let closed = false;
    const stop = listen(
        dismiss({
            stack,
            pipeline,
            layer,
            open: true,
            onDismiss() {
                closed = true;
            },
        }),
    );
    try {
        escape();
        expect(closed).toBe(false);
        expect(pipeline.records()).toEqual([]);
        expect(stack.isTop(layer)).toBe(true);
    } finally {
        stop();
        layer.remove();
    }
});

test("a thrown dismiss handler still clears the layer", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    document.body.append(layer);
    const pipeline = createChangePipeline({ open: true });
    let threw = false;
    const stop = listen(
        dismiss({
            stack,
            pipeline,
            layer,
            open: true,
            onDismiss() {
                threw = true;
                throw new Error("nope");
            },
        }),
    );
    try {
        escape();
        expect(threw).toBe(true);
        expect(stack.isTop(layer)).toBe(false);
        expect(pipeline.get("open")).toBe(false);
    } finally {
        stop();
        layer.remove();
    }
});

test("closing without an event drops the layer and returns no listeners", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    const pipeline = createChangePipeline({ open: true });
    dismiss({
        stack,
        pipeline,
        layer,
        open: true,
        onDismiss() {
            return undefined;
        },
    });
    const closed = dismiss({
        stack,
        pipeline,
        layer,
        open: false,
        onDismiss() {
            return undefined;
        },
    });
    expect(stack.isTop(layer)).toBe(false);
    expect(closed.listeners).toEqual({});
});
