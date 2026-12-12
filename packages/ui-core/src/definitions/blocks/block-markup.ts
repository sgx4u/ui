/**
 * A Block's markup is a saved tree. A Prop source is either a fixed
 * value or the name of one of the Block's own Props.
 */

import { DefinitionError } from "../definition-error.js";

export type BlockPropSource =
    | { readonly from: string }
    | { readonly fixed: string | boolean | readonly string[] };

export type BlockMarkup = {
    readonly id: string;
    readonly type: string;
    readonly props: Readonly<Record<string, BlockPropSource>>;
    readonly children: readonly BlockMarkup[];
    readonly exposed: boolean;
};

const nodeId = /^[a-z][A-Za-z0-9]*$/;
const nodeType = /^[A-Z][A-Za-z0-9]*$/;

/**
 * Copies `markup` and checks ids, types, and Prop sources.
 *
 * @throws {DefinitionError} When the tree is not markup this module can expand.
 */
export function validateMarkup(
    componentName: string,
    propNames: ReadonlySet<string>,
    markup: unknown,
): BlockMarkup {
    const seen = new Set<string>();
    return copyNode(componentName, propNames, markup, seen);
}

function copyNode(
    componentName: string,
    propNames: ReadonlySet<string>,
    value: unknown,
    seen: Set<string>,
): BlockMarkup {
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
        throw new DefinitionError(
            componentName,
            "markup must be a tree of Nodes.",
        );
    }
    const record = value as Record<string, unknown>;
    if (typeof record["id"] !== "string" || !nodeId.test(record["id"])) {
        throw new DefinitionError(
            componentName,
            "a markup Node id must start with a lower-case letter.",
        );
    }
    if (seen.has(record["id"])) {
        throw new DefinitionError(
            componentName,
            `markup Node id "${record["id"]}" is repeated.`,
        );
    }
    seen.add(record["id"]);
    if (typeof record["type"] !== "string" || !nodeType.test(record["type"])) {
        throw new DefinitionError(
            componentName,
            `markup Node "${record["id"]}" needs a type that starts with a capital letter.`,
        );
    }
    const props = copyProps(
        componentName,
        propNames,
        record["id"],
        record["props"],
    );
    const exposed = record["exposed"] === true;
    if (exposed && !Object.values(props).some((source) => "from" in source)) {
        throw new DefinitionError(
            componentName,
            `markup Node "${record["id"]}" is exposed and has no Prop mapping.`,
        );
    }
    const children = record["children"] ?? [];
    if (!Array.isArray(children)) {
        throw new DefinitionError(
            componentName,
            `markup Node "${record["id"]}" children must be a list.`,
        );
    }
    return {
        id: record["id"],
        type: record["type"],
        props,
        exposed,
        children: children.map((child) =>
            copyNode(componentName, propNames, child, seen),
        ),
    };
}

function copyProps(
    componentName: string,
    propNames: ReadonlySet<string>,
    id: string,
    value: unknown,
): Record<string, BlockPropSource> {
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
        throw new DefinitionError(
            componentName,
            `markup Node "${id}" props must be an object.`,
        );
    }
    const props: Record<string, BlockPropSource> = {};
    for (const [key, source] of Object.entries(value)) {
        props[key] = copySource(componentName, propNames, id, key, source);
    }
    return props;
}

function copySource(
    componentName: string,
    propNames: ReadonlySet<string>,
    id: string,
    key: string,
    source: unknown,
): BlockPropSource {
    if (
        source === null ||
        typeof source !== "object" ||
        Array.isArray(source)
    ) {
        throw new DefinitionError(
            componentName,
            `markup Node "${id}" prop "${key}" needs a fixed value or a Prop name.`,
        );
    }
    const record = source as Record<string, unknown>;
    const hasFrom = Object.hasOwn(record, "from");
    const hasFixed = Object.hasOwn(record, "fixed");
    if (hasFrom === hasFixed) {
        throw new DefinitionError(
            componentName,
            `markup Node "${id}" prop "${key}" needs a fixed value or a Prop name.`,
        );
    }
    if (hasFrom) {
        if (
            typeof record["from"] !== "string" ||
            !propNames.has(record["from"])
        ) {
            throw new DefinitionError(
                componentName,
                `markup Node "${id}" maps "${key}" from "${String(record["from"])}", which is not a Prop.`,
            );
        }
        return { from: record["from"] };
    }
    if (!isFixed(record["fixed"])) {
        throw new DefinitionError(
            componentName,
            `markup Node "${id}" prop "${key}" has a fixed value that is not text, a boolean, or a list of text.`,
        );
    }
    return { fixed: record["fixed"] };
}

function isFixed(
    value: unknown,
): value is string | boolean | readonly string[] {
    if (typeof value === "string" || typeof value === "boolean") return true;
    return (
        Array.isArray(value) && value.every((item) => typeof item === "string")
    );
}
