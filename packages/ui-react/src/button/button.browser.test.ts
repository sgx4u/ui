import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { expect, test } from "vitest";
import { Button } from "./button.js";
import { buttonDefinition } from "./button-definition.js";

function render(node: ReturnType<typeof createElement>): HTMLElement {
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    flushSync(() => {
        root.render(node);
    });
    return host;
}

test("the button conformance suite passes, and a nameless Button is reported", () => {
    const named = render(createElement(Button, { children: "Save" }));
    const unnamed = render(createElement(Button, { children: " " }));
    try {
        expect(buttonDefinition.conformance.run(named)).toEqual([]);
        expect(buttonDefinition.conformance.run(unnamed)).toEqual([
            {
                code: "missing-name",
                message: "Button: an accessible name is required.",
            },
        ]);
    } finally {
        named.remove();
        unnamed.remove();
    }
});

test("Press runs from a click, and asChild keeps it on the child", () => {
    let pressed = 0;
    const host = render(
        createElement(Button, {
            onPress: () => {
                pressed += 1;
            },
            children: "Save",
        }),
    );
    const button = host.querySelector("button");
    expect(button).not.toBeNull();
    button?.click();
    expect(pressed).toBe(1);

    const quiet = render(createElement(Button, { children: "Quiet" }));
    quiet.querySelector("button")?.click();

    let childPressed = 0;
    const slotted = render(
        createElement(
            Button,
            {
                asChild: true,
                onPress: () => {
                    childPressed += 1;
                },
            },
            createElement("a", { href: "/save" }, "Save"),
        ),
    );
    const link = slotted.querySelector("a");
    expect(link).not.toBeNull();
    link?.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", bubbles: true }),
    );
    link?.dispatchEvent(
        new KeyboardEvent("keyup", { key: "Enter", bubbles: true }),
    );
    link?.dispatchEvent(
        new PointerEvent("pointerup", { pointerType: "mouse", bubbles: true }),
    );
    expect(childPressed).toBe(1);
    host.remove();
    quiet.remove();
    slotted.remove();
});
