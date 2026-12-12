/**
 * The Pricing Block as React markup. A section is one region. Each
 * tier is a card. The highlighted tier shows the badge the markup
 * fixes as "Popular". The call to action is a Button, so its words
 * are the accessible name.
 */

import { createElement, type ReactElement, type ReactNode } from "react";
import { Button } from "../button/button.js";
import { Card, Grid, Heading, List, Section, Text } from "./layout.js";

export type PricingSectionProps = {
    readonly heading: string;
    readonly subheading?: string;
    readonly columns: string;
    readonly children?: ReactNode;
};

export type PricingTierProps = {
    readonly name: string;
    readonly price: string;
    readonly period: string;
    readonly cta: string;
    readonly features: readonly string[];
    readonly highlighted?: boolean;
};

/**
 * Renders a pricing section. The title is an h1. An optional
 * subheading sits under it. Tiers are the children, in a grid.
 */
export function PricingSection({
    heading,
    subheading,
    columns,
    children,
}: PricingSectionProps): ReactElement {
    return createElement(
        Section,
        null,
        createElement(Heading, { level: "1", text: heading }),
        subheading ? createElement(Text, { text: subheading }) : null,
        createElement(Grid, { columns }, children),
    );
}

/**
 * Renders one tier. A highlighted tier shows the badge and the
 * primary border. The button label is `cta`.
 */
export function PricingTier({
    name,
    price,
    period,
    cta,
    features,
    highlighted,
}: PricingTierProps): ReactElement {
    const marked = highlighted === true;
    return createElement(
        Card,
        { highlighted: marked },
        marked ? createElement(Text, { text: "Popular", badge: true }) : null,
        createElement(Heading, { level: "2", text: name }),
        createElement(Text, { text: price }),
        createElement(Text, { text: period }),
        createElement(List, { items: features }),
        createElement(Button, { label: cta }),
    );
}
