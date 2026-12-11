import { expect, test } from "vitest";
import type { PartBindings } from "./define-behavior.js";
import { focusTrap } from "./focus-trap.js";
import { createLayerStack } from "./layer-stack.js";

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

function tab(shiftKey = false): void {
    document.dispatchEvent(
        new KeyboardEvent("keydown", {
            key: "Tab",
            shiftKey,
            bubbles: true,
            cancelable: true,
        }),
    );
}

function withMotion(matches: boolean, run: () => void): void {
    const previous = window.matchMedia;
    window.matchMedia = ((query: string) => ({
        matches,
        media: query,
        onchange: null,
        addListener() {
            return undefined;
        },
        removeListener() {
            return undefined;
        },
        addEventListener() {
            return undefined;
        },
        removeEventListener() {
            return undefined;
        },
        dispatchEvent() {
            return false;
        },
    })) as typeof window.matchMedia;
    try {
        run();
    } finally {
        window.matchMedia = previous;
    }
}

test("Tab wraps inside the top layer and skips what cannot be tabbed to", () => {
    const stack = createLayerStack();
    const page = document.createElement("p");
    const layer = document.createElement("div");
    const skippedAnchor = document.createElement("a");
    const link = document.createElement("a");
    link.href = "#one";
    const disabled = document.createElement("button");
    disabled.disabled = true;
    const button = document.createElement("button");
    button.textContent = "Ok";
    const hiddenInput = document.createElement("input");
    hiddenInput.type = "hidden";
    const field = document.createElement("input");
    const select = document.createElement("select");
    const textarea = document.createElement("textarea");
    const skipped = document.createElement("span");
    skipped.tabIndex = -1;
    const extra = document.createElement("span");
    extra.tabIndex = 0;
    const hiddenWrap = document.createElement("div");
    hiddenWrap.hidden = true;
    hiddenWrap.append(document.createElement("button"));
    const plain = document.createElement("div");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    layer.append(
        skippedAnchor,
        link,
        disabled,
        button,
        hiddenInput,
        field,
        select,
        textarea,
        skipped,
        extra,
        hiddenWrap,
        plain,
        svg,
    );
    const opener = document.createElement("button");
    document.body.append(page, opener, layer);
    const bindings = focusTrap({ stack, layer, opener, open: true });
    const stop = listen(bindings);
    try {
        const order = [link, button, field, select, textarea, extra];
        expect(document.activeElement).toBe(link);
        expect(layer.getAttribute("data-scroll-lock")).toBe("true");
        expect(document.body.style.overflow).toBe("");
        expect(page.hasAttribute("inert")).toBe(true);
        expect(opener.hasAttribute("inert")).toBe(true);

        for (const element of order.slice(1)) {
            tab();
            expect(document.activeElement).toBe(element);
        }
        tab();
        expect(document.activeElement).toBe(link);
        tab(true);
        expect(document.activeElement).toBe(extra);
        button.focus();
        tab(true);
        expect(document.activeElement).toBe(link);

        layer.focus();
        tab();
        expect(document.activeElement).toBe(link);
        layer.focus();
        tab(true);
        expect(document.activeElement).toBe(extra);

        extra.focus();
        tab();
        expect(document.activeElement).toBe(link);

        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        document.dispatchEvent(new Event("keydown"));
        expect(document.activeElement).toBe(link);
    } finally {
        stop();
        focusTrap({ stack, layer, opener, open: false });
        page.remove();
        opener.remove();
        layer.remove();
    }
});

test("a chosen element is focused, including after the opener moved", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    const first = document.createElement("button");
    const chosen = document.createElement("button");
    const outside = document.createElement("button");
    layer.append(first, chosen);
    const opener = document.createElement("button");
    const pocket = document.createElement("div");
    document.body.append(opener, layer, outside);
    const bindings = focusTrap({
        stack,
        layer,
        opener,
        open: true,
        initial: chosen,
    });
    const stop = listen(bindings);
    try {
        expect(document.activeElement).toBe(chosen);
        first.focus();
        focusTrap({
            stack,
            layer,
            opener,
            open: true,
            initial: chosen,
        });
        expect(document.activeElement).toBe(first);

        pocket.append(opener);
        document.body.append(pocket);
        const closed = focusTrap({ stack, layer, opener, open: false });
        expect(document.activeElement).toBe(opener);
        expect(closed.attributes).toEqual({});
        expect(layer.hasAttribute("aria-modal")).toBe(false);
        expect(layer.hasAttribute("data-scroll-lock")).toBe(false);
        expect(outside.hasAttribute("inert")).toBe(false);
    } finally {
        stop();
        opener.remove();
        layer.remove();
        outside.remove();
        pocket.remove();
    }
});

test("an initial element outside the layer is ignored", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    const first = document.createElement("button");
    const outside = document.createElement("button");
    layer.append(first);
    const opener = document.createElement("button");
    document.body.append(opener, layer, outside);
    const stop = listen(
        focusTrap({
            stack,
            layer,
            opener,
            open: true,
            initial: outside,
        }),
    );
    try {
        expect(document.activeElement).toBe(first);
    } finally {
        stop();
        focusTrap({ stack, layer, opener, open: false });
        opener.remove();
        layer.remove();
        outside.remove();
    }
});

test("an empty layer keeps focus on itself", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    const opener = document.createElement("button");
    document.body.append(opener, layer);
    const stop = listen(focusTrap({ stack, layer, opener, open: true }));
    try {
        expect(document.activeElement).toBe(layer);
        tab();
        expect(document.activeElement).toBe(layer);
        tab(true);
        expect(document.activeElement).toBe(layer);
    } finally {
        stop();
        focusTrap({ stack, layer, opener, open: false });
        opener.remove();
        layer.remove();
    }
});

test("nested layers trap the top one, and inert restores one layer at a time", () => {
    const stack = createLayerStack();
    const page = document.createElement("p");
    page.setAttribute("inert", "");
    const side = document.createElement("p");
    const outer = document.createElement("div");
    const outerButton = document.createElement("button");
    const inner = document.createElement("div");
    const innerButton = document.createElement("button");
    outer.append(outerButton, inner);
    inner.append(innerButton);
    const opener = document.createElement("button");
    document.body.append(page, side, outer, opener);

    const outerBindings = focusTrap({
        stack,
        layer: outer,
        opener,
        open: true,
    });
    const stopOuter = listen(outerBindings);
    const innerBindings = focusTrap({
        stack,
        layer: inner,
        opener: outerButton,
        open: true,
    });
    const stopInner = listen(innerBindings);
    try {
        expect(document.activeElement).toBe(innerButton);
        expect(side.hasAttribute("inert")).toBe(true);
        expect(outerButton.hasAttribute("inert")).toBe(true);
        expect(page.hasAttribute("inert")).toBe(true);

        tab();
        expect(document.activeElement).toBe(innerButton);

        focusTrap({ stack, layer: inner, opener: outerButton, open: false });
        expect(document.activeElement).toBe(outerButton);
        expect(outerButton.hasAttribute("inert")).toBe(false);
        expect(side.hasAttribute("inert")).toBe(true);
        expect(page.hasAttribute("inert")).toBe(true);
        expect(stack.isTop(outer)).toBe(true);

        tab();
        expect(document.activeElement).toBe(innerButton);
        tab();
        expect(document.activeElement).toBe(outerButton);
    } finally {
        stopInner();
        stopOuter();
        focusTrap({ stack, layer: outer, opener, open: false });
        expect(page.hasAttribute("inert")).toBe(true);
        expect(side.hasAttribute("inert")).toBe(false);
        page.remove();
        side.remove();
        outer.remove();
        opener.remove();
    }
});

test("a disconnected opener is not focused on close", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    const opener = document.createElement("button");
    document.body.append(layer);
    const stop = listen(focusTrap({ stack, layer, opener, open: true }));
    try {
        expect(document.activeElement).toBe(layer);
        focusTrap({ stack, layer, opener, open: false });
        expect(document.activeElement).not.toBe(opener);
    } finally {
        stop();
        layer.remove();
    }
});

test("reduced motion is an attribute, and a second close is a no-op", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    const opener = document.createElement("button");
    document.body.append(layer, opener);
    try {
        withMotion(true, () => {
            const bindings = focusTrap({ stack, layer, opener, open: true });
            expect(bindings.attributes["data-reduced-motion"]).toBe("true");
            expect(layer.getAttribute("data-reduced-motion")).toBe("true");
        });
        withMotion(false, () => {
            const bindings = focusTrap({ stack, layer, opener, open: true });
            expect(bindings.attributes["data-reduced-motion"]).toBe(undefined);
            expect(layer.hasAttribute("data-reduced-motion")).toBe(false);
        });
        focusTrap({ stack, layer, opener, open: false });
        focusTrap({ stack, layer, opener, open: false });
        expect(layer.hasAttribute("aria-modal")).toBe(false);
    } finally {
        layer.remove();
        opener.remove();
    }
});

test("a layer that is not in the page is not given siblings to mark", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    const opener = document.createElement("button");
    const bindings = focusTrap({ stack, layer, opener, open: true });
    expect(bindings.attributes["aria-modal"]).toBe("true");
    expect(stack.isTop(layer)).toBe(true);
    focusTrap({ stack, layer, opener, open: false });
    expect(stack.isTop(layer)).toBe(false);
});

test("closing a layer that was never trapped does nothing", () => {
    const stack = createLayerStack();
    const layer = document.createElement("div");
    const opener = document.createElement("button");
    const closed = focusTrap({ stack, layer, opener, open: false });
    expect(closed.listeners).toEqual({});
    expect(stack.isTop(layer)).toBe(false);
});
