import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Dialog } from "./dialog.js";
import { dialogClassName, dialogDefinition } from "./dialog-definition.js";
import fixture from "./dialog.fixture.json" with { type: "json" };

test("the generated schema, card, and actions match the Definition", () => {
    expect(dialogDefinition.schema).toEqual(fixture.schema);
    expect(dialogDefinition.agentCard).toBe(fixture.agentCard);
    expect(dialogDefinition.actions).toEqual([
        { name: "open", description: "Open the Dialog." },
        { name: "close", description: "Close the Dialog." },
    ]);
    expect(dialogClassName()).toBe(
        "bg-background text-foreground border border-border rounded-md",
    );
});

test("the server render names the dialog and locks scroll only while modal", () => {
    const html = renderToStaticMarkup(
        createElement(Dialog, {
            title: "Confirm",
            description: "Details",
            defaultOpen: true,
            children: "Body",
        }),
    );
    expect(html).toContain("<dialog");
    expect(html).toContain('aria-modal="true"');
    expect(html).toContain('data-scroll-lock="true"');
    expect(html).toContain("Confirm");
    expect(html).toContain("Details");
    expect(html).toContain("Body");
    expect(html).toContain(dialogClassName());
    expect(html).toContain(">Open</button>");
    expect(html).toContain('aria-label="Close"');

    const closed = renderToStaticMarkup(
        createElement(Dialog, { title: "Confirm" }),
    );
    expect(closed).not.toContain("aria-modal");
    expect(closed).not.toContain("data-scroll-lock");

    const plain = renderToStaticMarkup(
        createElement(Dialog, {
            title: "Confirm",
            defaultOpen: true,
            modal: false,
        }),
    );
    expect(plain).not.toContain("aria-modal");
    expect(plain).not.toContain("data-scroll-lock");
});
