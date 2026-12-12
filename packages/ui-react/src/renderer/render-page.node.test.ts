import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
    applyBatch,
    createPageDocument,
    createPageHistory,
    undoBatch,
} from "@sgx4u/ui";
import type { PageCatalog, PageComponent, PageDocument } from "@sgx4u/ui";
import { expect, test } from "vitest";
import { Button } from "../button/button.js";
import type { ButtonProps } from "../button/button.js";
import { buttonDefinition } from "../button/button-definition.js";
import { Dialog } from "../dialog/dialog.js";
import type { DialogProps } from "../dialog/dialog.js";
import { dialogDefinition } from "../dialog/dialog-definition.js";
import { renderPage } from "./render-page.js";
import type { PageRegistry } from "./render-page.js";

const registry: PageRegistry = {
    Button(props) {
        return createElement(Button, props as ButtonProps);
    },
    Dialog(props) {
        return createElement(Dialog, props as DialogProps);
    },
};

const catalog: PageCatalog = {
    components: {
        Button: pageComponent(buttonDefinition),
        Dialog: pageComponent(dialogDefinition),
    },
    children: {
        Button: [],
        Dialog: ["Button", "Dialog"],
    },
};

test("a page matches the hand-written Button and Dialog", () => {
    const page = documentWithButton();
    const rendered = renderToStaticMarkup(renderPage(page, registry).element);
    const root = page.nodes[page.root];
    const child = page.nodes["n2"];
    expect(root).toBeDefined();
    expect(child).toBeDefined();
    const written = renderToStaticMarkup(
        createElement(
            "div",
            { "data-ui-node": page.root },
            createElement(
                Dialog,
                root?.props as DialogProps,
                createElement(
                    "div",
                    { "data-ui-node": "n2" },
                    createElement(Button, child?.props as ButtonProps),
                ),
            ),
        ),
    );
    expect(rendered).toBe(written);
    expect(rendered).toContain('data-ui-node="n1"');
    expect(rendered).toContain('data-ui-node="n2"');
    expect(rendered).toContain(">Save</button>");
    expect(page).toEqual(documentWithButton());
});

test("undo after a Batch renders the earlier page", () => {
    const page = documentWithButton();
    const history = createPageHistory(4);
    const edited = applyBatch(
        page,
        [{ op: "update", id: "n2", props: { label: "Later" } }],
        { catalog, history, origin: "user" },
    );
    expect(edited.result.ok).toBe(true);
    expect(markup(edited.document)).toContain(">Later</button>");
    const restored = undoBatch(edited.document, edited.history ?? history);
    expect(restored.result.ok).toBe(true);
    expect(markup(restored.document)).toBe(markup(page));
});

test("an unknown type and a missing child are placeholders", () => {
    const page: PageDocument = {
        root: "n1",
        nodes: {
            n1: {
                id: "n1",
                type: "Widget",
                props: {},
                children: ["n9"],
            },
        },
    };
    const result = renderPage(page, registry);
    const html = renderToStaticMarkup(result.element);
    expect(html).toContain("Unknown component: Widget");
    expect(html).toContain("Unknown component: n9");
    expect(html).toContain('data-ui-node="n1"');
    expect(html).toContain('data-ui-node="n9"');
    expect(result.unknown).toEqual(["Widget", "n9"]);
});

function documentWithButton(): PageDocument {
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
                props: { label: "Save", variant: "outline", size: "lg" },
                id: "n2",
            },
        ],
        { catalog },
    );
    expect(added.result.ok).toBe(true);
    return added.document;
}

function markup(document: PageDocument): string {
    return renderToStaticMarkup(renderPage(document, registry).element);
}

function pageComponent(definition: {
    readonly name: string;
    readonly pattern: string;
    readonly schema: PageComponent["schema"];
    readonly parts: readonly { readonly nameRequired?: boolean }[];
}): PageComponent {
    return {
        name: definition.name,
        pattern: definition.pattern,
        parts: definition.parts.map((part) =>
            part.nameRequired === true ? { nameRequired: true } : {},
        ),
        schema: definition.schema,
    };
}
