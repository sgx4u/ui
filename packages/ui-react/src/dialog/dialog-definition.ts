/**
 * The styled Dialog's Definition. The schema, Agent card, actions,
 * and conformance suite come from `defineComponent`.
 */

import { defineComponent } from "@sgx4u/ui";
import type { ComponentDefinition } from "@sgx4u/ui";

const contentClasses = [
    "bg-background",
    "text-foreground",
    "border",
    "border-border",
    "rounded-md",
];

export const dialogDefinition: ComponentDefinition = defineComponent({
    name: "Dialog",
    description: "Asks for a decision.",
    pattern: "dialog",
    parts: [
        { name: "trigger", element: "button" },
        {
            name: "content",
            element: "dialog",
            role: "dialog",
            nameRequired: true,
        },
        { name: "title", element: "h2" },
        { name: "description", element: "p" },
        { name: "close", element: "button" },
    ],
    props: [
        { name: "title", type: "text", required: true },
        { name: "open", type: "boolean" },
        { name: "defaultOpen", type: "boolean", default: false },
        { name: "modal", type: "boolean", default: true },
    ],
    variants: [],
    recipe: { base: contentClasses, variants: {} },
    behaviors: ["dismiss", "focus-trap"],
});

/**
 * Recipe classes for the dialog content. They follow the theme tokens,
 * so the light and dark Themes both apply.
 */
export function dialogClassName(): string {
    return contentClasses.join(" ");
}
