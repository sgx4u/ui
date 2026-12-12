/**
 * The Pricing Block. A section is one Node. Its tiers are child Nodes.
 * The markup maps the Props onto inner Nodes and leaves the badge fixed,
 * so a caller cannot rewrite it.
 */

import { defineComponent } from "@sgx4u/ui";
import type { ComponentDefinition } from "@sgx4u/ui";

const emptyRecipe = { variants: {} };

export const pricingSectionDefinition: ComponentDefinition = defineComponent({
    name: "PricingSection",
    description: "A pricing section.",
    pattern: "block",
    parts: [],
    props: [
        { name: "heading", type: "text", required: true },
        { name: "subheading", type: "text" },
        { name: "columns", type: "text", required: true },
    ],
    variants: [],
    recipe: emptyRecipe,
    behaviors: [],
    markup: {
        id: "section",
        type: "Section",
        props: {},
        exposed: false,
        children: [
            {
                id: "title",
                type: "Heading",
                props: {
                    level: { fixed: "1" },
                    text: { from: "heading" },
                },
                exposed: true,
                children: [],
            },
            {
                id: "note",
                type: "Text",
                props: { text: { from: "subheading" } },
                exposed: true,
                children: [],
            },
            {
                id: "plans",
                type: "Grid",
                props: { columns: { from: "columns" } },
                exposed: true,
                children: [],
            },
        ],
    },
});

export const pricingTierDefinition: ComponentDefinition = defineComponent({
    name: "PricingTier",
    description: "One price.",
    pattern: "block",
    parts: [],
    props: [
        { name: "name", type: "text", required: true },
        { name: "price", type: "text", required: true },
        { name: "period", type: "text", required: true },
        { name: "cta", type: "text", required: true },
        { name: "features", type: "text-list", required: true },
        { name: "highlighted", type: "boolean", default: false },
    ],
    variants: [],
    recipe: emptyRecipe,
    behaviors: [],
    markup: {
        id: "card",
        type: "Card",
        props: { highlighted: { from: "highlighted" } },
        exposed: true,
        children: [
            {
                id: "badge",
                type: "Text",
                props: { text: { fixed: "Popular" } },
                exposed: false,
                children: [],
            },
            {
                id: "tierName",
                type: "Heading",
                props: {
                    level: { fixed: "2" },
                    text: { from: "name" },
                },
                exposed: true,
                children: [],
            },
            {
                id: "amount",
                type: "Text",
                props: { text: { from: "price" } },
                exposed: true,
                children: [],
            },
            {
                id: "cadence",
                type: "Text",
                props: { text: { from: "period" } },
                exposed: true,
                children: [],
            },
            {
                id: "featureList",
                type: "List",
                props: { items: { from: "features" } },
                exposed: true,
                children: [],
            },
            {
                id: "action",
                type: "Button",
                props: { label: { from: "cta" } },
                exposed: true,
                children: [],
            },
        ],
    },
});
