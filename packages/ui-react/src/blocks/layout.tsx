/**
 * The layout markup the Pricing Block renders. Recipes only: the
 * Definitions live beside this file.
 */

import { createElement, type ReactElement, type ReactNode } from "react";
import {
    badgeClassName,
    cardClassName,
    gridClassName,
    headingClassName,
    listClassName,
    sectionClassName,
    textClassName,
} from "./layout-definition.js";

export type SectionProps = {
    readonly children?: ReactNode;
};

export type HeadingProps = {
    readonly level: string;
    readonly text: string;
};

export type TextProps = {
    readonly text: string;
    readonly badge?: boolean;
};

export type ListProps = {
    readonly items: readonly string[];
};

export type CardProps = {
    readonly highlighted: boolean;
    readonly children?: ReactNode;
};

export type GridProps = {
    readonly columns: string;
    readonly children?: ReactNode;
};

/** A page region. */
export function Section({ children }: SectionProps): ReactElement {
    return createElement(
        "section",
        { className: sectionClassName() },
        children,
    );
}

/**
 * A heading. Level 1 is the section title. Any other level this Block
 * uses is an h2, so the page does not skip a level.
 */
export function Heading({ level, text }: HeadingProps): ReactElement {
    const tag = level === "1" ? "h1" : "h2";
    return createElement(tag, { className: headingClassName() }, text);
}

/** A paragraph. `badge` uses the highlighted-tier Recipe. */
export function Text({ text, badge = false }: TextProps): ReactElement {
    return createElement(
        "p",
        { className: badge ? badgeClassName() : textClassName() },
        text,
    );
}

/** One line per feature. */
export function List({ items }: ListProps): ReactElement {
    return createElement(
        "ul",
        { className: listClassName() },
        items.map((item, index) =>
            createElement("li", { key: `${index}:${item}` }, item),
        ),
    );
}

/** A tier card. The border follows the highlighted Recipe. */
export function Card({ highlighted, children }: CardProps): ReactElement {
    return createElement(
        "article",
        { className: cardClassName(highlighted) },
        children,
    );
}

/** The row of tiers. `columns` is the section Prop the Outline prints. */
export function Grid({ columns, children }: GridProps): ReactElement {
    return createElement(
        "div",
        { className: gridClassName(), "data-columns": columns },
        children,
    );
}
