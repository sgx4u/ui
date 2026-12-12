/**
 * The styled Button's Definition. The schema, Agent card, and
 * conformance suite come from `defineComponent`. The Recipe classes
 * follow the theme tokens in `packages/ui-core/styles/globals.css`:
 * `primary` and `border` change with the light and dark Theme.
 */

import { defineComponent } from "@sgx4u/ui";
import type { ComponentDefinition } from "@sgx4u/ui";

export type ButtonVariant = "primary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const baseClasses = [
    "inline-flex",
    "items-center",
    "justify-center",
    "rounded-md",
];

const variantClasses: Record<ButtonVariant, readonly string[]> = {
    primary: ["bg-primary", "text-primary-foreground"],
    outline: ["border", "border-border", "bg-transparent"],
    ghost: ["bg-transparent"],
};

const sizeClasses: Record<ButtonSize, readonly string[]> = {
    sm: ["h-8", "px-3", "text-sm"],
    md: ["h-10", "px-4", "text-sm"],
    lg: ["h-12", "px-6", "text-base"],
};

const buttonRecipe = {
    base: baseClasses,
    variants: { variant: variantClasses, size: sizeClasses },
};

export const buttonDefinition: ComponentDefinition = defineComponent({
    name: "Button",
    description: "Starts an action.",
    pattern: "button",
    parts: [
        {
            name: "root",
            element: "button",
            role: "button",
            nameRequired: true,
        },
    ],
    props: [
        { name: "label", type: "text", required: true },
        { name: "disabled", type: "boolean", default: false },
        {
            name: "variant",
            type: "enum",
            values: ["primary", "outline", "ghost"],
            default: "primary",
        },
        {
            name: "size",
            type: "enum",
            values: ["sm", "md", "lg"],
            default: "md",
        },
    ],
    variants: [
        { name: "variant", values: ["primary", "outline", "ghost"] },
        { name: "size", values: ["sm", "md", "lg"] },
    ],
    recipe: buttonRecipe,
    behaviors: ["press"],
});

/**
 * The Recipe classes for one Variant and one size, in Definition order.
 */
export function buttonClassName(
    variant: ButtonVariant,
    size: ButtonSize,
): string {
    return [
        ...baseClasses,
        ...variantClasses[variant],
        ...sizeClasses[size],
    ].join(" ");
}
