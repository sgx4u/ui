import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Button } from "./button.js";
import { buttonClassName, buttonDefinition } from "./button-definition.js";
import fixture from "./button.fixture.json" with { type: "json" };

test("the generated schema and Agent card match the Definition", () => {
    expect(buttonDefinition.schema).toEqual(fixture.schema);
    expect(buttonDefinition.agentCard).toBe(fixture.agentCard);
    expect(buttonDefinition.actions).toEqual([
        { name: "press", description: "Activate the Button." },
    ]);
    expect(buttonClassName("outline", "lg")).toBe(
        "inline-flex items-center justify-center rounded-md border border-border bg-transparent h-12 px-6 text-base",
    );
});

test("the server render has the Recipe classes and Press attributes", () => {
    const html = renderToStaticMarkup(
        createElement(Button, {
            variant: "outline",
            size: "lg",
            children: "Save",
        }),
    );
    expect(html).toBe(
        `<button class="${buttonClassName("outline", "lg")}" type="button">Save</button>`,
    );
    const disabled = renderToStaticMarkup(
        createElement(Button, { disabled: true, label: "Save" }),
    );
    expect(disabled).toContain('aria-disabled="true"');
    expect(disabled).toContain("disabled");
    expect(disabled).toContain(">Save</button>");
    expect(disabled).toContain(buttonClassName("primary", "md"));
});

test("asChild on the server keeps Press attributes on the child", () => {
    const linked = renderToStaticMarkup(
        createElement(
            Button,
            { asChild: true, variant: "ghost", size: "sm" },
            createElement("a", { href: "/save", className: "ready" }, "Save"),
        ),
    );
    expect(linked).toContain('href="/save"');
    expect(linked).toContain('role="button"');
    expect(linked).toContain('tabindex="0"');
    expect(linked).toContain(`class="ready ${buttonClassName("ghost", "sm")}"`);
    expect(linked).not.toContain("<button");

    const plain = renderToStaticMarkup(
        createElement(Button, { asChild: true, label: "Save" }, "Save"),
    );
    expect(plain.startsWith("<button")).toBe(true);

    const blankClass = renderToStaticMarkup(
        createElement(
            Button,
            { asChild: true },
            createElement("a", { href: "/save", className: "" }, "Save"),
        ),
    );
    expect(blankClass).toContain(`class="${buttonClassName("primary", "md")}"`);

    const grouped = renderToStaticMarkup(
        createElement(
            Button,
            { asChild: true },
            createElement(Fragment, null, "Save"),
        ),
    );
    expect(grouped.startsWith("<button")).toBe(true);

    const stopped = renderToStaticMarkup(
        createElement(
            Button,
            { asChild: true, disabled: true },
            createElement("a", { href: "/save" }, "Save"),
        ),
    );
    expect(stopped).toContain('aria-disabled="true"');
    expect(stopped).toContain('tabindex="-1"');
});
