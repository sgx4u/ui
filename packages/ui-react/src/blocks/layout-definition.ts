/**
 * Layout Components the Pricing Block expands into. Each one is a
 * Block Definition with a Recipe. The classes are theme tokens from
 * `packages/ui-core/styles/globals.css`, so the light and dark Theme
 * both change them.
 */

import { defineComponent } from "@sgx4u/ui";
import type {
    BlockMarkup,
    ComponentDefinition,
    ComponentInput,
} from "@sgx4u/ui";

const sectionClasses = ["bg-background", "text-foreground"];
const headingClasses = ["text-foreground"];
const textClasses = ["text-foreground"];
const badgeClasses = [
    "bg-primary",
    "text-primary-foreground",
    "rounded-md",
    "px-2",
    "text-sm",
];
const listClasses = ["text-foreground", "list-disc", "pl-5"];
const gridClasses = ["grid", "gap-4"];
const cardBase = ["bg-background", "text-foreground", "border", "rounded-md"];
const cardEdges = {
    yes: ["border-primary"],
    no: ["border-border"],
} as const;

export const sectionDefinition: ComponentDefinition = layoutBlock(
    "Section",
    "A region of a page.",
    [],
    { base: sectionClasses, variants: {} },
    [],
    { id: "root", type: "Section", props: {}, exposed: false, children: [] },
);

export const headingDefinition: ComponentDefinition = layoutBlock(
    "Heading",
    "A heading in the page.",
    [
        { name: "level", type: "text", required: true },
        { name: "text", type: "text", required: true },
    ],
    { base: headingClasses, variants: {} },
    [],
    {
        id: "root",
        type: "Heading",
        props: {
            level: { from: "level" },
            text: { from: "text" },
        },
        exposed: true,
        children: [],
    },
);

export const textDefinition: ComponentDefinition = layoutBlock(
    "Text",
    "A paragraph.",
    [{ name: "text", type: "text", required: true }],
    { base: textClasses, variants: {} },
    [],
    {
        id: "root",
        type: "Text",
        props: { text: { from: "text" } },
        exposed: true,
        children: [],
    },
);

export const listDefinition: ComponentDefinition = layoutBlock(
    "List",
    "A list of short lines.",
    [{ name: "items", type: "text-list", required: true }],
    { base: listClasses, variants: {} },
    [],
    {
        id: "root",
        type: "List",
        props: { items: { from: "items" } },
        exposed: true,
        children: [],
    },
);

export const cardDefinition: ComponentDefinition = layoutBlock(
    "Card",
    "A bordered region.",
    [{ name: "highlighted", type: "boolean", default: false }],
    { base: [...cardBase, ...cardEdges.no], variants: {} },
    [],
    {
        id: "root",
        type: "Card",
        props: { highlighted: { from: "highlighted" } },
        exposed: true,
        children: [],
    },
);

export const gridDefinition: ComponentDefinition = layoutBlock(
    "Grid",
    "A row of equal columns.",
    [{ name: "columns", type: "text" }],
    { base: gridClasses, variants: {} },
    [],
    {
        id: "root",
        type: "Grid",
        props: { columns: { from: "columns" } },
        exposed: true,
        children: [],
    },
);

/** Recipe classes for a section. */
export function sectionClassName(): string {
    return sectionClasses.join(" ");
}

/** Recipe classes for a heading. */
export function headingClassName(): string {
    return headingClasses.join(" ");
}

/** Recipe classes for a paragraph. */
export function textClassName(): string {
    return textClasses.join(" ");
}

/** Recipe classes for the highlighted tier's badge. */
export function badgeClassName(): string {
    return badgeClasses.join(" ");
}

/** Recipe classes for a feature list. */
export function listClassName(): string {
    return listClasses.join(" ");
}

/** Recipe classes for the tier row. */
export function gridClassName(): string {
    return gridClasses.join(" ");
}

/**
 * Recipe classes for a card. A highlighted card uses the primary
 * border token. A plain card uses the border token.
 */
export function cardClassName(highlighted: boolean): string {
    const edge = highlighted ? cardEdges.yes : cardEdges.no;
    return [...cardBase, ...edge].join(" ");
}

function layoutBlock(
    name: string,
    description: string,
    props: ComponentInput["props"],
    recipe: ComponentInput["recipe"],
    variants: ComponentInput["variants"],
    markup: BlockMarkup,
): ComponentDefinition {
    return defineComponent({
        name,
        description,
        pattern: "block",
        parts: [],
        props,
        variants,
        recipe,
        behaviors: [],
        markup,
    });
}
