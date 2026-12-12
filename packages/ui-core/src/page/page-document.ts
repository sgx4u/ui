/**
 * A Page document is plain JSON: one root Node id and a map of Nodes.
 * Node ids come from the caller’s generator, or from `n1`, `n2`, …
 * when the caller does not pass one. Creating a document does no work
 * until `createPageDocument` is called.
 */

import type { JsonSchema } from "../definitions/definition-types.js";

export class PageError extends Error {
    constructor(detail: string) {
        super(detail);
        this.name = "PageError";
    }
}

export type PageNode = {
    readonly id: string;
    readonly type: string;
    readonly props: Readonly<Record<string, unknown>>;
    readonly children: readonly string[];
    readonly style?: Readonly<Record<string, string>>;
};

export type PageDocument = {
    readonly root: string;
    readonly nodes: Readonly<Record<string, PageNode>>;
};

/**
 * The slice of a Definition the Page document checks: its name, its
 * pattern, whether a Part requires an accessible name, and the
 * generated Props schema.
 */
export type PageComponent = {
    readonly name: string;
    readonly pattern: string;
    readonly parts: readonly { readonly nameRequired?: boolean }[];
    readonly schema: JsonSchema;
    readonly styles?: readonly string[];
};

export type PageCatalog = {
    readonly components: Readonly<Record<string, PageComponent>>;
    readonly children: Readonly<Record<string, readonly string[]>>;
};

export type CreatePageInput = {
    readonly type: string;
    readonly props?: Readonly<Record<string, unknown>>;
    readonly catalog: PageCatalog;
    readonly generateId?: () => string;
};

const idPattern = /^[A-Za-z][A-Za-z0-9]*$/;

export function validNodeId(id: unknown): id is string {
    return typeof id === "string" && idPattern.test(id);
}

/**
 * Creates a Page document whose only Node is the root.
 *
 * @throws {PageError} When the type is not in the catalog, the Props are invalid, or the id generator does not return a new id.
 */
export function createPageDocument(input: CreatePageInput): PageDocument {
    const component = input.catalog.components[input.type];
    if (component === undefined) {
        throw new PageError(`Component "${input.type}" is not defined`);
    }
    const props = copyProps(withDefaults(component.schema, input.props ?? {}));
    const reason = propsProblem(component, props);
    if (reason !== undefined) throw new PageError(reason);
    const document: MutableDocument = { root: "", nodes: {} };
    const id = takeId(document, input.generateId ?? continuingIds(document));
    if (id === undefined) {
        throw new PageError("the id generator did not return a new Node id");
    }
    document.root = id;
    document.nodes[id] = {
        id,
        type: input.type,
        props,
        children: [],
    };
    return document;
}

/**
 * `undefined` when `document` is a tree of Nodes this module can change.
 * A stored document is untrusted, so apply checks this before a Batch.
 */
export function pageDocumentProblem(
    document: PageDocument,
): string | undefined {
    if (typeof document.root !== "string") {
        return "the Page document is not valid";
    }
    const nodes = document.nodes;
    if (nodes === null || typeof nodes !== "object" || Array.isArray(nodes)) {
        return "the Page document is not valid";
    }
    if (!Object.hasOwn(nodes, document.root)) {
        return "the Page document is not valid";
    }
    for (const [id, node] of Object.entries(nodes)) {
        if (node === null || typeof node !== "object" || Array.isArray(node)) {
            return "the Page document is not valid";
        }
        if (node.id !== id || typeof node.type !== "string") {
            return "the Page document is not valid";
        }
        if (
            node.props === null ||
            typeof node.props !== "object" ||
            Array.isArray(node.props)
        ) {
            return "the Page document is not valid";
        }
        if (!Array.isArray(node.children)) {
            return "the Page document is not valid";
        }
        if (Object.hasOwn(node, "style") && !stringMap(node.style)) {
            return "the Page document is not valid";
        }
        for (const child of node.children) {
            if (typeof child !== "string" || !Object.hasOwn(nodes, child)) {
                return "the Page document is not valid";
            }
        }
    }
    return undefined;
}

export type MutableNode = {
    id: string;
    type: string;
    props: Record<string, unknown>;
    children: string[];
    style?: Record<string, string>;
};

export type MutableDocument = {
    root: string;
    nodes: Record<string, MutableNode>;
};

/**
 * The next `n` id after the highest `n` + number already in the
 * document. A caller’s generator replaces this.
 */
export function continuingIds(document: {
    readonly nodes: Readonly<Record<string, unknown>>;
}): () => string {
    let max = 0;
    for (const id of Object.keys(document.nodes)) {
        const match = /^n(\d+)$/.exec(id);
        if (match === null) continue;
        max = Math.max(max, Number(match[1]));
    }
    return () => {
        max += 1;
        return `n${max}`;
    };
}

/**
 * A new id, or `undefined` when the generator repeats an existing id
 * or returns one this document does not allow.
 */
export function takeId(
    document: MutableDocument,
    generateId: () => string,
): string | undefined {
    const limit = Object.keys(document.nodes).length + 1;
    for (let attempt = 0; attempt < limit; attempt += 1) {
        const id = generateId();
        if (!validNodeId(id)) return undefined;
        if (!Object.hasOwn(document.nodes, id)) return id;
    }
    return undefined;
}

export function propsProblem(
    component: PageComponent,
    props: Readonly<Record<string, unknown>>,
): string | undefined {
    for (const [key, value] of Object.entries(props)) {
        const property = component.schema.properties[key];
        if (property === undefined) {
            return `${component.name}.${key} is not a Prop`;
        }
        const typed = typeProblem(component.name, key, property, value);
        if (typed !== undefined) return typed;
    }
    const named = nameKey(component);
    if (named !== undefined) {
        const value = props[named];
        if (typeof value !== "string" || value.trim() === "") {
            if (component.pattern === "dialog") {
                return `${component.name} needs a title`;
            }
            return `${component.name} needs an accessible name`;
        }
    }
    for (const key of component.schema.required) {
        if (key === named) continue;
        if (!Object.hasOwn(props, key)) {
            return `${component.name}.${key} is required`;
        }
    }
    return undefined;
}

export function withDefaults(
    schema: JsonSchema,
    props: Readonly<Record<string, unknown>>,
): Record<string, unknown> {
    const next: Record<string, unknown> = { ...props };
    for (const [key, property] of Object.entries(schema.properties)) {
        if (Object.hasOwn(next, key) || property.default === undefined) {
            continue;
        }
        next[key] = structuredClone(property.default);
    }
    return next;
}

function stringMap(value: unknown): value is Record<string, string> {
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
        return false;
    }
    return Object.values(value).every((item) => typeof item === "string");
}

function copyProps(
    props: Readonly<Record<string, unknown>>,
): Record<string, unknown> {
    const copy: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(props)) {
        copy[key] = structuredClone(value);
    }
    return copy;
}

function nameKey(component: PageComponent): string | undefined {
    const named = component.parts.some((part) => part.nameRequired === true);
    if (!named) return undefined;
    if (component.pattern === "dialog") return "title";
    if (component.pattern === "button") return "label";
    return component.schema.required.find((key) => {
        const property = component.schema.properties[key];
        return (
            property !== undefined &&
            property.type === "string" &&
            property.enum === undefined
        );
    });
}

function typeProblem(
    componentName: string,
    key: string,
    property: JsonSchema["properties"][string],
    value: unknown,
): string | undefined {
    if (property.type === "array") {
        if (
            !Array.isArray(value) ||
            value.some((item) => typeof item !== "string")
        ) {
            return `${componentName}.${key} expects string[], received ${received(value)}`;
        }
        return undefined;
    }
    if (property.type === "boolean") {
        if (typeof value !== "boolean") {
            return `${componentName}.${key} expects boolean, received ${received(value)}`;
        }
        return undefined;
    }
    if (typeof value !== "string") {
        return `${componentName}.${key} expects string, received ${received(value)}`;
    }
    if (property.enum !== undefined && !property.enum.includes(value)) {
        return `${componentName}.${key} expects ${property.enum.join("|")}, received ${received(value)}`;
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
