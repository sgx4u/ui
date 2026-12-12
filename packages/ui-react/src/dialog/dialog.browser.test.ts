import { createElement, createRef, useState } from "react";
import type { ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { createChangePipeline } from "@sgx4u/ui";
import { expect, test } from "vitest";
import { connectDialog, Dialog } from "./dialog.js";
import type { DialogHandle } from "./dialog.js";
import { dialogDefinition } from "./dialog-definition.js";

function mount(node: ReactElement): {
    host: HTMLElement;
    unmount: () => void;
} {
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    flushSync(() => {
        root.render(node);
    });
    return {
        host,
        unmount() {
            root.unmount();
            host.remove();
        },
    };
}

test("wiring waits until the layer and the trigger both exist", () => {
    const pipeline = createChangePipeline({ open: false });
    const stop = connectDialog({
        layer: null,
        opener: null,
        open: false,
        modal: true,
        controlled: false,
        pipeline,
        onOpenChange: undefined,
        setUncontrolled() {
            return undefined;
        },
    });
    stop();
    const layer = document.createElement("dialog");
    const stopLayer = connectDialog({
        layer,
        opener: null,
        open: true,
        modal: false,
        controlled: true,
        pipeline,
        onOpenChange: undefined,
        setUncontrolled() {
            return undefined;
        },
    });
    stopLayer();
    expect(layer.open).toBe(false);
});

test("a titled dialog passes conformance, and a missing title is reported", () => {
    const handle = createRef<DialogHandle>();
    const named = mount(
        createElement(Dialog, {
            ref: handle,
            title: "Confirm",
            description: "Details",
            defaultOpen: true,
        }),
    );
    try {
        const opener = handle.current?.opener ?? null;
        expect(opener).not.toBeNull();
        opener?.focus();
        expect(
            dialogDefinition.conformance.run(named.host, {
                pipeline: handle.current?.pipeline ?? missingPipeline(),
                opener: opener ?? document.body,
            }),
        ).toEqual([]);
    } finally {
        named.unmount();
    }

    const untitled = mount(
        createElement(Dialog, { title: " ", defaultOpen: true }),
    );
    try {
        expect(dialogDefinition.conformance.run(untitled.host)).toEqual([
            {
                code: "missing-title",
                message: "Dialog: a title is required.",
            },
        ]);
    } finally {
        untitled.unmount();
    }
});

test("Escape uses the user Origin, a cancelled close stays open, and focus returns", () => {
    const handle = createRef<DialogHandle>();
    const view = mount(
        createElement(Dialog, {
            ref: handle,
            title: "Confirm",
            defaultOpen: true,
        }),
    );
    try {
        const pipeline = handle.current?.pipeline;
        const opener = handle.current?.opener ?? null;
        const dialog = view.host.querySelector("dialog");
        expect(pipeline).toBeDefined();
        expect(opener).not.toBeNull();
        expect(dialog?.open).toBe(true);
        expect(dialog?.getAttribute("data-scroll-lock")).toBe("true");
        const stop = pipeline?.subscribe(() => false);
        document.dispatchEvent(escapeKey());
        const cancelled = pipeline?.records().at(-1);
        expect(cancelled?.origin).toBe("user");
        expect(cancelled?.cancelled).toBe(true);
        expect(dialog?.open).toBe(true);
        stop?.();
        document.dispatchEvent(escapeKey());
        expect(dialog?.open).toBe(false);
        expect(document.activeElement).toBe(opener);
    } finally {
        view.unmount();
    }
});

test("nested dialogs close one at a time, top first", () => {
    const outer = createRef<DialogHandle>();
    const inner = createRef<DialogHandle>();
    const view = mount(
        createElement(
            Dialog,
            { ref: outer, title: "Outer", defaultOpen: true },
            createElement(Dialog, {
                ref: inner,
                title: "Inner",
                defaultOpen: true,
            }),
        ),
    );
    try {
        const dialogs = () => [...view.host.querySelectorAll("dialog")];
        expect(dialogs().map((dialog) => dialog.open)).toEqual([true, true]);
        document.dispatchEvent(escapeKey());
        expect(dialogs().map((dialog) => dialog.open)).toEqual([true, false]);
        expect(inner.current?.pipeline.records().at(-1)?.value).toBe(false);
        expect(outer.current?.pipeline.records().length).toBe(0);
        document.dispatchEvent(escapeKey());
        expect(dialogs().map((dialog) => dialog.open)).toEqual([false, false]);
        expect(document.activeElement).toBe(outer.current?.opener);
    } finally {
        view.unmount();
    }
});

function Controlled(props: { readonly modal: boolean }): ReactElement {
    const [open, setOpen] = useState(false);
    return createElement(Dialog, {
        title: "Controlled",
        open,
        modal: props.modal,
        onOpenChange: setOpen,
    });
}

function HeldOpen(): ReactElement {
    const [open, setOpen] = useState(true);
    return createElement(Dialog, {
        title: "Held",
        open,
        modal: false,
        onOpenChange: setOpen,
    });
}

test("the trigger opens a dialog, and a controlled close reports the change", () => {
    const view = mount(createElement(Dialog, { title: "Later" }));
    try {
        const dialog = view.host.querySelector("dialog");
        expect(dialog?.open).toBe(false);
        flushSync(() => {
            view.host.querySelector("button")?.click();
        });
        expect(dialog?.open).toBe(true);
        flushSync(() => {
            view.host.querySelectorAll("button")[1]?.click();
        });
        expect(dialog?.open).toBe(false);
    } finally {
        view.unmount();
    }

    const controlled = mount(createElement(Controlled, { modal: false }));
    try {
        expect(controlled.host.querySelector("dialog")?.open).toBe(false);
        flushSync(() => {
            controlled.host.querySelector("button")?.click();
        });
        expect(controlled.host.querySelector("dialog")?.open).toBe(true);
        flushSync(() => {
            controlled.host.querySelectorAll("button")[1]?.click();
        });
        expect(controlled.host.querySelector("dialog")?.open).toBe(false);
    } finally {
        controlled.unmount();
    }

    const held = mount(createElement(HeldOpen));
    try {
        expect(held.host.querySelector("dialog")?.open).toBe(true);
    } finally {
        held.unmount();
    }
});

test("an open dialog can render again without leaving the stack stuck", () => {
    const view = mount(createElement(Controlled, { modal: true }));
    try {
        flushSync(() => {
            view.host.querySelector("button")?.click();
        });
        expect(view.host.querySelector("dialog")?.open).toBe(true);
    } finally {
        view.unmount();
    }
    expect(document.querySelector("dialog")).toBeNull();
});

test("a nested marker that is not a Dialog is left unwired", () => {
    const view = mount(
        createElement(
            Dialog,
            { title: "Mark", defaultOpen: true },
            createElement("div", { "data-ui-dialog": "true" }),
        ),
    );
    try {
        expect(view.host.querySelector("dialog")?.open).toBe(true);
    } finally {
        view.unmount();
    }
});

function escapeKey(): KeyboardEvent {
    return new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
        cancelable: true,
    });
}

function missingPipeline(): DialogHandle["pipeline"] {
    throw new Error("the dialog pipeline was missing");
}
