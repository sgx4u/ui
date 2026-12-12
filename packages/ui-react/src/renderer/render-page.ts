/**
 * Renders a Page document with the same Components a developer writes
 * by hand. Each Node id is on a host element. An unknown type becomes
 * a visible placeholder and is reported. Nothing here touches the DOM
 * at load.
 */

import { createElement, type ReactElement, type ReactNode } from "react";
import type { PageDocument } from "@sgx4u/ui";

export type PageView = (props: Record<string, unknown>) => ReactElement;

export type PageRegistry = Readonly<Record<string, PageView>>;

export type PageRender = {
    readonly element: ReactElement;
    readonly unknown: readonly string[];
};

/**
 * Builds a React element for `document`. `registry` maps a Node type
 * to the Component that renders it. `unknown` lists types that had no
 * Component, in tree order, including a child id that is not in the
 * document.
 */
export function renderPage(
    document: PageDocument,
    registry: PageRegistry,
): PageRender {
    const unknown: string[] = [];
    return {
        element: renderNode(document, registry, document.root, unknown),
        unknown,
    };
}

function renderNode(
    document: PageDocument,
    registry: PageRegistry,
    id: string,
    unknown: string[],
): ReactElement {
    const node = document.nodes[id];
    if (node === undefined) {
        unknown.push(id);
        return createElement(
            NodeFrame,
            { key: id, nodeId: id },
            createElement(UnknownView, { type: id }),
        );
    }
    const View = registry[node.type];
    if (View === undefined) unknown.push(node.type);
    const children = node.children.map((child) =>
        renderNode(document, registry, child, unknown),
    );
    if (View === undefined) {
        return createElement(
            NodeFrame,
            { key: node.id, nodeId: node.id },
            createElement(UnknownView, { type: node.type }, ...children),
        );
    }
    const view =
        children.length === 0
            ? createElement(View, node.props)
            : createElement(View, node.props, ...children);
    return createElement(NodeFrame, { key: node.id, nodeId: node.id }, view);
}

function NodeFrame(props: {
    readonly nodeId: string;
    readonly children?: ReactNode;
}): ReactElement {
    return createElement(
        "div",
        { "data-ui-node": props.nodeId },
        props.children,
    );
}

function UnknownView(props: {
    readonly type: string;
    readonly children?: ReactNode;
}): ReactElement {
    return createElement(
        "div",
        null,
        `Unknown component: ${props.type}`,
        props.children,
    );
}
