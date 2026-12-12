/**
 * A Block changes through its own Props. An inner Node can be written
 * only when the markup exposes it and the Prop is mapped from the Block.
 */

import type { ComponentDefinition } from "../definition-types.js";
import type { BlockMarkup } from "./block-markup.js";
import {
    blockMarkup,
    expandBlock,
    readBlockProps,
    type ExpandedNode,
} from "./expand-block.js";

export type BlockEdit =
    | { readonly op: "set"; readonly prop: string; readonly value: unknown }
    | {
          readonly op: "set-node";
          readonly id: string;
          readonly prop: string;
          readonly value: unknown;
      }
    | { readonly op: "remove"; readonly id: string }
    | { readonly op: "add"; readonly parent: string };

export type BlockChange =
    | {
          readonly ok: true;
          readonly props: Readonly<Record<string, unknown>>;
          readonly nodes: ExpandedNode;
      }
    | { readonly ok: false; readonly reason: string };

/**
 * Applies one edit. A rejected edit leaves the Props unchanged.
 */
export function changeBlock(
    definition: ComponentDefinition,
    props: unknown,
    edit: unknown,
): BlockChange {
    const markup = blockMarkup(definition);
    if (typeof markup === "string") {
        return {
            ok: false,
            reason: `Component "${definition.name}" ${markup}`,
        };
    }
    const current = readBlockProps(definition, props);
    if (typeof current === "string") {
        return {
            ok: false,
            reason: `Component "${definition.name}" ${current}`,
        };
    }
    const reason = editProps(definition, markup, current, edit);
    if (reason !== undefined) return { ok: false, reason };
    return {
        ok: true,
        props: current,
        nodes: expandBlock(definition, current),
    };
}

function editProps(
    definition: ComponentDefinition,
    markup: BlockMarkup,
    props: Record<string, unknown>,
    edit: unknown,
): string | undefined {
    if (edit === null || typeof edit !== "object" || Array.isArray(edit)) {
        return "a Block edit must be an object";
    }
    const record = edit as Record<string, unknown>;
    if (record["op"] === "remove") {
        return "an inner Node cannot be removed";
    }
    if (record["op"] === "add") return "an inner Node cannot be added";
    if (record["op"] === "set") return setProp(definition, props, record);
    if (record["op"] === "set-node") {
        return setNode(definition, markup, props, record);
    }
    return "a Block edit must set a Prop, set an exposed Node, add, or remove";
}

function setProp(
    definition: ComponentDefinition,
    props: Record<string, unknown>,
    record: Record<string, unknown>,
): string | undefined {
    if (typeof record["prop"] !== "string") return "set needs a Prop name";
    if (!definition.props.some((prop) => prop.name === record["prop"])) {
        return `Prop "${record["prop"]}" is not declared.`;
    }
    props[record["prop"]] = record["value"];
    return check(definition, props);
}

function setNode(
    definition: ComponentDefinition,
    markup: BlockMarkup,
    props: Record<string, unknown>,
    record: Record<string, unknown>,
): string | undefined {
    if (typeof record["id"] !== "string") return "set-node needs a Node id";
    if (typeof record["prop"] !== "string") return "set-node needs a Prop name";
    const node = findNode(markup, record["id"]);
    if (node === undefined) return `Node "${record["id"]}" was not found`;
    if (!node.exposed) {
        return `the Block does not expose Node "${node.id}"`;
    }
    const source = node.props[record["prop"]];
    if (source === undefined || !("from" in source)) {
        return `Node "${node.id}" does not expose "${record["prop"]}"`;
    }
    props[source.from] = record["value"];
    return check(definition, props);
}

function check(
    definition: ComponentDefinition,
    props: Record<string, unknown>,
): string | undefined {
    const reason = readBlockProps(definition, props);
    if (typeof reason === "string") {
        return `Component "${definition.name}" ${reason}`;
    }
    return undefined;
}

function findNode(node: BlockMarkup, id: string): BlockMarkup | undefined {
    if (node.id === id) return node;
    for (const child of node.children) {
        const found = findNode(child, id);
        if (found !== undefined) return found;
    }
    return undefined;
}
