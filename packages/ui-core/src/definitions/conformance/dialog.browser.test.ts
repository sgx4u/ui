import { expect, test } from "vitest";
import { createChangePipeline } from "../../behaviors/change-pipeline.js";
import type { ChangePipeline } from "../../behaviors/change-pipeline.js";
import type { PartBindings } from "../../behaviors/define-behavior.js";
import { dismiss } from "../../behaviors/dismiss.js";
import { focusTrap } from "../../behaviors/focus-trap.js";
import { createLayerStack } from "../../behaviors/layer-stack.js";
import type { LayerStack } from "../../behaviors/layer-stack.js";
import { defineComponent } from "../define-component.js";
import type { ComponentInput, DialogRun } from "../definition-types.js";

function dialogInput(): ComponentInput {
    return {
        name: "Dialog",
        description: "Asks for a decision.",
        pattern: "dialog",
        parts: [
            {
                name: "root",
                element: "div",
                role: "dialog",
                nameRequired: true,
            },
        ],
        props: [{ name: "title", type: "text", required: true }],
        variants: [],
        recipe: { variants: {} },
        behaviors: ["dismiss", "focus-trap"],
    };
}

function run(root: ParentNode, dialog?: DialogRun) {
    return defineComponent(dialogInput()).conformance.run(root, dialog);
}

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

function wire(options: {
    readonly origin?: "editor";
    readonly cancel?: boolean;
    readonly restore?: boolean;
}): {
    readonly opener: HTMLButtonElement;
    readonly layer: HTMLDivElement;
    readonly pipeline: ChangePipeline;
    readonly stack: LayerStack;
    readonly stop: () => void;
} {
    const opener = document.createElement("button");
    opener.textContent = "Open";
    const layer = document.createElement("div");
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-label", "Confirm");
    const stack = createLayerStack();
    const pipeline = createChangePipeline({ open: true });
    if (options.cancel === true) pipeline.subscribe(() => false);
    document.body.append(opener, layer);
    focusTrap({ stack, layer, opener, open: true });
    const bindings = dismiss({
        stack,
        pipeline,
        layer,
        open: true,
        ...(options.origin === undefined ? {} : { origin: options.origin }),
        onDismiss() {
            if (options.restore === false) return;
            focusTrap({ stack, layer, opener, open: false });
        },
    });
    return { opener, layer, pipeline, stack, stop: listen(bindings) };
}

function release(wired: {
    readonly opener: HTMLElement;
    readonly layer: HTMLElement;
    readonly stack: LayerStack;
    readonly stop: () => void;
}): void {
    wired.stop();
    focusTrap({
        stack: wired.stack,
        layer: wired.layer,
        opener: wired.opener,
        open: false,
    });
    wired.opener.remove();
    wired.layer.remove();
}

test("a titled modal dialog passes, including one inside a wrapper", () => {
    const dialog = document.createElement("div");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-label", "Confirm");
    const alert = document.createElement("div");
    alert.setAttribute("role", "alertdialog");
    alert.setAttribute("aria-modal", "true");
    alert.setAttribute("aria-label", "Delete");
    const native = document.createElement("dialog");
    native.setAttribute("aria-modal", "true");
    native.setAttribute("aria-label", "Notice");
    const wrapper = document.createElement("section");
    const inner = document.createElement("div");
    inner.setAttribute("role", "dialog");
    inner.setAttribute("aria-modal", "true");
    const title = document.createElement("h2");
    title.id = "dialog-title";
    title.textContent = "Confirm";
    inner.setAttribute("aria-labelledby", "dialog-title");
    inner.append(title);
    wrapper.append(inner);
    document.body.append(dialog, alert, native, wrapper);
    try {
        expect(run(dialog)).toEqual([]);
        expect(run(alert)).toEqual([]);
        expect(run(native)).toEqual([]);
        expect(run(wrapper)).toEqual([]);
    } finally {
        dialog.remove();
        alert.remove();
        native.remove();
        wrapper.remove();
    }
});

test("a dialog without a title is reported", () => {
    const dialog = document.createElement("div");
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    const untitled = document.createElement("div");
    untitled.setAttribute("role", "dialog");
    document.body.append(dialog, untitled);
    try {
        expect(run(dialog)).toEqual([
            {
                code: "missing-title",
                message: "Dialog: a title is required.",
            },
        ]);
        expect(run(untitled).map((finding) => finding.code)).toEqual([
            "missing-title",
            "not-modal",
        ]);
    } finally {
        dialog.remove();
        untitled.remove();
    }
});

test("a missing dialog is reported", () => {
    const menu = document.createElement("div");
    menu.setAttribute("role", "menu");
    const blank = document.createElement("div");
    blank.setAttribute("role", "");
    const host = document.createElement("div");
    const item = document.createElement("span");
    item.setAttribute("role", "menuitem");
    host.append(item);
    const fragment = document.createDocumentFragment();
    expect(run(menu)[0]?.code).toBe("wrong-role");
    expect(run(blank)[0]?.code).toBe("missing-control");
    expect(run(host)[0]?.code).toBe("wrong-role");
    expect(run(fragment)[0]?.code).toBe("missing-control");
});

test("Escape closing a dialog carries the user Origin and returns focus", () => {
    const wired = wire({});
    const pocket = document.createElement("div");
    document.body.append(pocket);
    pocket.append(wired.opener);
    try {
        expect(run(wired.layer, wired)).toEqual([]);
        expect(wired.pipeline.records().at(-1)).toMatchObject({
            name: "open",
            value: false,
            origin: "user",
            cancelled: false,
        });
        expect(document.activeElement).toBe(wired.opener);
    } finally {
        release(wired);
        pocket.remove();
    }
});

test("a cancelled Escape keeps the dialog open", () => {
    const wired = wire({ cancel: true });
    try {
        expect(run(wired.layer, wired)).toEqual([]);
        expect(wired.pipeline.get("open")).toBe(true);
        expect(wired.pipeline.records().at(-1)).toMatchObject({
            origin: "user",
            cancelled: true,
        });
    } finally {
        release(wired);
    }
});

test("Escape with another Origin is reported", () => {
    const editor = wire({ origin: "editor" });
    try {
        expect(run(editor.layer, editor)[0]?.code).toBe("wrong-origin");
    } finally {
        release(editor);
    }
});

test("a close that does not return focus is reported", () => {
    const missed = wire({ restore: false });
    try {
        expect(run(missed.layer, missed)[0]?.code).toBe("focus-not-returned");
    } finally {
        release(missed);
    }
});

test("Escape with no Dismiss listener is reported", () => {
    const opener = document.createElement("button");
    const layer = document.createElement("div");
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-modal", "true");
    layer.setAttribute("aria-label", "Confirm");
    const pipeline = createChangePipeline({ open: true });
    document.body.append(opener, layer);
    try {
        expect(run(layer, { pipeline, opener })[0]?.code).toBe(
            "close-not-recorded",
        );
    } finally {
        opener.remove();
        layer.remove();
    }
});
