/**
 * Turns a Block's Props into the inner Node tree its markup describes.
 * A mapped Prop is copied from the Block. A fixed value stays as written.
 */

import { DefinitionError } from "../definition-error.js";
import type { ComponentDefinition, ValidProp } from "../definition-types.js";
import type { BlockMarkup, BlockPropSource } from "./block-markup.js";

export type ExpandedNode = {
    readonly id: string;
    readonly type: string;
    readonly props: Readonly<Record<string, unknown>>;
    readonly children: readonly ExpandedNode[];
};

/**
 * Expands `definition` with `props`.
 *
 * @throws {DefinitionError} When `definition` is not a Block or `props` do not match it.
 */
export function expandBlock(
    definition: ComponentDefinition,
    props: unknown,
): ExpandedNode {
    const markup = blockMarkup(definition);
    if (typeof markup === "string") {
        throw new DefinitionError(definition.name, markup);
    }
    const values = readBlockProps(definition, props);
    if (typeof values === "string") {
        throw new DefinitionError(definition.name, values);
    }
    return expandNode(markup, values);
}

export function readBlockProps(
    definition: ComponentDefinition,
    props: unknown,
): Record<string, unknown> | string {
    if (props === null || typeof props !== "object" || Array.isArray(props)) {
        return "Props must be an object.";
    }
    const record = props as Record<string, unknown>;
    for (const [key, value] of Object.entries(record)) {
        const prop = definition.props.find((item) => item.name === key);
        if (prop === undefined) return `Prop "${key}" is not declared.`;
        const problem = valueProblem(prop, value);
        if (problem !== undefined) return problem;
    }
    for (const prop of definition.props) {
        if (prop.required && !Object.hasOwn(record, prop.name)) {
            return `Prop "${prop.name}" is required.`;
        }
    }
    const next: Record<string, unknown> = { ...record };
    for (const prop of definition.props) {
        if (Object.hasOwn(next, prop.name) || prop.default === undefined) {
            continue;
        }
        next[prop.name] = structuredClone(prop.default);
    }
    return next;
}

export function blockMarkup(
    definition: ComponentDefinition,
): BlockMarkup | string {
    if (definition.markup === undefined) return "is not a Block.";
    return definition.markup;
}

function expandNode(
    node: BlockMarkup,
    values: Readonly<Record<string, unknown>>,
): ExpandedNode {
    const props: Record<string, unknown> = {};
    for (const [key, source] of Object.entries(node.props)) {
        props[key] = resolve(source, values);
    }
    return {
        id: node.id,
        type: node.type,
        props,
        children: node.children.map((child) => expandNode(child, values)),
    };
}

function resolve(
    source: BlockPropSource,
    values: Readonly<Record<string, unknown>>,
): unknown {
    if ("fixed" in source) return structuredClone(source.fixed);
    return values[source.from];
}

function valueProblem(prop: ValidProp, value: unknown): string | undefined {
    if (prop.type === "boolean") {
        if (typeof value !== "boolean") {
            return `Prop "${prop.name}" expects a boolean, received ${received(value)}.`;
        }
        return undefined;
    }
    if (prop.type === "text-list") {
        if (
            !Array.isArray(value) ||
            value.some((item) => typeof item !== "string")
        ) {
            return `Prop "${prop.name}" expects a list of text, received ${received(value)}.`;
        }
        return undefined;
    }
    if (typeof value !== "string") {
        return `Prop "${prop.name}" expects text, received ${received(value)}.`;
    }
    if (prop.type === "enum" && !prop.values.includes(value)) {
        return `Prop "${prop.name}" expects ${prop.values.join("|")}, received ${received(value)}.`;
    }
    return undefined;
}

function received(value: unknown): string {
    try {
        const text = JSON.stringify(value);
        if (typeof text !== "string") return "an unsupported value";
        return text;
    } catch {
        return "an unsupported value";
    }
}
