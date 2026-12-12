import { createElement, createRef } from "react";
import type { ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { applyBatch, createPageDocument } from "@sgx4u/ui";
import type { PageCatalog, PageDocument } from "@sgx4u/ui";
import { expect, test } from "vitest";
import { Button } from "../button/button.js";
import type { ButtonProps } from "../button/button.js";
import { buttonDefinition } from "../button/button-definition.js";
import { Dialog } from "../dialog/dialog.js";
import type { DialogHandle, DialogProps } from "../dialog/dialog.js";
import { dialogDefinition } from "../dialog/dialog-definition.js";
import { renderPage } from "./render-page.js";
import type { PageRegistry } from "./render-page.js";

const catalog: PageCatalog = {
    components: {
        Button: {
            name: "Button",
            pattern: buttonDefinition.pattern,
            parts: [{ nameRequired: true }],
            schema: buttonDefinition.schema,
        },
        Dialog: {
            name: "Dialog",
            pattern: dialogDefinition.pattern,
            parts: [{ nameRequired: true }],
            schema: dialogDefinition.schema,
        },
    },
    children: {
        Button: [],
        Dialog: ["Button", "Dialog"],
    },
};

test("a Batch updates the changed Node and leaves the other in place", () => {
    const page = pageWithButtons();
    const handle = createRef<DialogHandle>();
    const registry = registryWith(handle);
    const view = mount(renderPage(page, registry).element);
    try {
        const kept = view.host.querySelector("[data-ui-node='n2'] button");
        expect(kept?.textContent).toBe("Stay");
        const edited = applyBatch(
            page,
            [{ op: "update", id: "n3", props: { label: "Next" } }],
            { catalog },
        );
        expect(edited.result.ok).toBe(true);
        flushSync(() => {
            view.root.render(renderPage(edited.document, registry).element);
        });
        expect(view.host.querySelector("[data-ui-node='n2'] button")).toBe(
            kept,
        );
        expect(
            view.host.querySelector("[data-ui-node='n3'] button")?.textContent,
        ).toBe("Next");
        const opener = handle.current?.opener ?? null;
        expect(opener).not.toBeNull();
        expect(
            dialogDefinition.conformance.run(view.host, {
                pipeline: handle.current?.pipeline ?? missingPipeline(),
                opener: opener ?? document.body,
            }),
        ).toEqual([]);
    } finally {
        view.unmount();
    }
});

function pageWithButtons(): PageDocument {
    const page = createPageDocument({
        type: "Dialog",
        props: { title: "Confirm", defaultOpen: true },
        catalog,
    });
    const added = applyBatch(
        page,
        [
            {
                op: "add",
                parent: page.root,
                index: 0,
                type: "Button",
                props: { label: "Stay" },
                id: "n2",
            },
            {
                op: "add",
                parent: page.root,
                index: 1,
                type: "Button",
                props: { label: "Go" },
                id: "n3",
            },
        ],
        { catalog },
    );
    expect(added.result.ok).toBe(true);
    return added.document;
}

function registryWith(handle: { current: DialogHandle | null }): PageRegistry {
    return {
        Button(props) {
            return createElement(Button, props as ButtonProps);
        },
        Dialog(props) {
            return createElement(Dialog, {
                ...(props as DialogProps),
                ref: handle,
            });
        },
    };
}

function mount(node: ReactElement): {
    host: HTMLElement;
    root: ReturnType<typeof createRoot>;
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
        root,
        unmount() {
            root.unmount();
            host.remove();
        },
    };
}

function missingPipeline(): DialogHandle["pipeline"] {
    throw new Error("the dialog pipeline was missing");
}
