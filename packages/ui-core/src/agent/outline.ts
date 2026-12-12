/**
 * One line per Node: id, type, and key Prop values. A child is
 * indented one space per depth. Markup and styles are never printed.
 */

import type { ComponentDefinition } from "../definitions/definition-types.js";
import type { PageDocument, PageNode } from "../page/page-document.js";

/**
 * Writes the Outline of `document`, or of the subtree at `rootId`.
 * The root of that subtree is not indented. A missing id is reported
 * as text.
 */
export function outlinePage(
    document: PageDocument,
    components: readonly ComponentDefinition[],
    rootId?: string,
): string {
    const id = rootId ?? document.root;
    const text = writeNode(document, index(components), id, 0);
    if (text === undefined) return `Node "${id}" was not found`;
    return text;
}

function index(
    components: readonly ComponentDefinition[],
): ReadonlyMap<string, ComponentDefinition> {
    return new Map(components.map((component) => [component.name, component]));
}

function writeNode(
    document: PageDocument,
    components: ReadonlyMap<string, ComponentDefinition>,
    id: string,
    depth: number,
): string | undefined {
    const node = document.nodes[id];
    if (node === undefined) return undefined;
    const head = `${" ".repeat(depth)}${line(node, components.get(node.type))}`;
    const below: string[] = [];
    for (const child of node.children) {
        const childLine = writeNode(document, components, child, depth + 1);
        if (childLine !== undefined) below.push(childLine);
    }
    return [head, ...below].join("\n");
}

function line(
    node: PageNode,
    component: ComponentDefinition | undefined,
): string {
    return [node.id, node.type, ...fields(node, component)].join(" ");
}

function fields(
    node: PageNode,
    component: ComponentDefinition | undefined,
): string[] {
    if (component === undefined) {
        return Object.entries(node.props).flatMap(([key, value]) => {
            const field = formatField(key, value);
            return field === undefined ? [] : [field];
        });
    }
    return component.props.flatMap((prop) => {
        const field = formatField(prop.name, node.props[prop.name]);
        return field === undefined ? [] : [field];
    });
}

function formatField(name: string, value: unknown): string | undefined {
    if (typeof value === "boolean") return value ? name : undefined;
    if (Array.isArray(value)) return `${name}=${value.length}`;
    if (typeof value === "string") return `${name}=${formatString(value)}`;
    if (typeof value === "number" && Number.isFinite(value)) {
        return `${name}=${value}`;
    }
    return undefined;
}

function formatString(value: string): string {
    if (value === "" || /[\s"\\=]/.test(value)) return JSON.stringify(value);
    return value;
}
