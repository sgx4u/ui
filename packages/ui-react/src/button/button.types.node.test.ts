import { createElement } from "react";
import { expect, test } from "vitest";
import { Button } from "./button.js";

test("outline is a Button variant", () => {
    const element = createElement(Button, {
        variant: "outline",
        size: "lg",
        children: "Save",
    });
    expect(element.props.variant).toBe("outline");
    createElement(Button, {
        // @ts-expect-error "link" is not a Button variant
        variant: "link",
        children: "Save",
    });
});
