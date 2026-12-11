/**
 * Applies a Batch of add, update and remove. Validation runs against
 * the document as each earlier Operation would have left it. Any
 * failure returns the caller’s document unchanged.
 */

import type {
    PageCatalog,
    PageComponent,
    PageDocument,
} from "./page-document.js";
import {
    continuingIds,
    pageDocumentProblem,
    propsProblem,
    takeId,
    validNodeId,
    withDefaults,
    type MutableDocument,
    type MutableNode,
} from "./page-document.js";
import {
    applyJsonPatch,
    compileAdd,
    compileRemove,
    compileUpdate,
    type JsonPatch,
} from "./operations.js";

export type AppliedBatch = {
    readonly ok: true;
    readonly changed: Readonly<Record<string, readonly string[]>>;
    readonly warnings: readonly string[];
};

export type RejectedBatch = {
    readonly ok: false;
    readonly operation: number;
    readonly reason: string;
};

export type BatchOutcome = {
    readonly document: PageDocument;
    readonly result: AppliedBatch | RejectedBatch;
};

export type ApplyBatchInput = {
    readonly catalog: PageCatalog;
    readonly generateId?: () => string;
};

/**
 * Applies `batch` to a copy of `document`. `batch` is untrusted JSON.
 */
export function applyBatch(
    document: PageDocument,
    batch: unknown,
    input: ApplyBatchInput,
): BatchOutcome {
    const invalid = pageDocumentProblem(document);
    if (invalid !== undefined) return rejected(document, 0, invalid);
    if (!Array.isArray(batch)) {
        return rejected(document, 0, "a Batch must be a list of Operations");
    }
    const working = structuredClone(document) as MutableDocument;
    const changed: Record<string, string[]> = {};
    const generateId = input.generateId ?? continuingIds(working);
    for (let index = 0; index < batch.length; index += 1) {
        const reason = applyOperation(
            working,
            batch[index],
            input.catalog,
            generateId,
            changed,
        );
        if (reason !== undefined) return rejected(document, index, reason);
    }
    return {
        document: working,
        result: { ok: true, changed, warnings: [] },
    };
}

function rejected(
    document: PageDocument,
    operation: number,
    reason: string,
): BatchOutcome {
    return { document, result: { ok: false, operation, reason } };
}

function applyOperation(
    document: MutableDocument,
    value: unknown,
    catalog: PageCatalog,
    generateId: () => string,
    changed: Record<string, string[]>,
): string | undefined {
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
        return "operation is not add, update, or remove";
    }
    const record = value as Record<string, unknown>;
    if (record["op"] === "add")
        return applyAdd(document, record, catalog, generateId, changed);
    if (record["op"] === "update")
        return applyUpdate(document, record, catalog, changed);
    if (record["op"] === "remove")
        return applyRemove(document, record, changed);
    return "operation is not add, update, or remove";
}

function applyAdd(
    document: MutableDocument,
    record: Record<string, unknown>,
    catalog: PageCatalog,
    generateId: () => string,
    changed: Record<string, string[]>,
): string | undefined {
    if (typeof record["parent"] !== "string") {
        return "add needs a parent Node id";
    }
    const parent = document.nodes[record["parent"]];
    if (parent === undefined) return `Node "${record["parent"]}" was not found`;
    if (typeof record["type"] !== "string") return "add needs a Component type";
    const component = catalog.components[record["type"]];
    if (component === undefined) {
        return `Component "${record["type"]}" is not defined`;
    }
    const index = record["index"];
    if (typeof index !== "number" || !Number.isInteger(index) || index < 0) {
        return "index must be a whole number from 0";
    }
    if (index > parent.children.length) {
        return `index ${index} is outside 0..${parent.children.length}`;
    }
    const props = readProps(record["props"], true);
    if (typeof props === "string") return props;
    const stored = copyValues(withDefaults(component.schema, props));
    const propsReason = propsProblem(component, stored);
    if (propsReason !== undefined) return propsReason;
    const place = placeReason(catalog, parent, component);
    if (place !== undefined) return place;
    const id = chooseId(document, record["id"], generateId);
    if (id.ok === false) return id.reason;
    const patches = compileAdd(id.id, parent.id, index, component.name, stored);
    applyJsonPatch(document, patches);
    note(changed, id.id, Object.keys(stored));
    return undefined;
}

function applyUpdate(
    document: MutableDocument,
    record: Record<string, unknown>,
    catalog: PageCatalog,
    changed: Record<string, string[]>,
): string | undefined {
    if (typeof record["id"] !== "string") return "update needs a Node id";
    const node = document.nodes[record["id"]];
    if (node === undefined) return `Node "${record["id"]}" was not found`;
    const component = catalog.components[node.type];
    if (component === undefined) {
        return `Component "${node.type}" is not defined`;
    }
    const props = readProps(record["props"], false);
    if (typeof props === "string") return props;
    if (Object.keys(props).length === 0)
        return "update needs at least one Prop";
    const merged = { ...node.props, ...props };
    const propsReason = propsProblem(component, merged);
    if (propsReason !== undefined) return propsReason;
    const patches = compileUpdate(document, node.id, props);
    applyJsonPatch(document, patches);
    note(changed, node.id, Object.keys(props));
    return undefined;
}

function applyRemove(
    document: MutableDocument,
    record: Record<string, unknown>,
    changed: Record<string, string[]>,
): string | undefined {
    if (typeof record["id"] !== "string") return "remove needs a Node id";
    if (record["id"] === document.root)
        return "the root Node cannot be removed";
    const node = document.nodes[record["id"]];
    if (node === undefined) return `Node "${record["id"]}" was not found`;
    const patches = compileRemove(document, node.id);
    for (const removed of removedIds(patches)) {
        const stored = document.nodes[removed] as MutableNode;
        note(changed, removed, Object.keys(stored.props));
    }
    applyJsonPatch(document, patches);
    return undefined;
}

function placeReason(
    catalog: PageCatalog,
    parent: MutableNode,
    child: PageComponent,
): string | undefined {
    const parentComponent = catalog.components[parent.type];
    if (parentComponent === undefined) {
        return `Component "${parent.type}" is not defined`;
    }
    if (parentComponent.pattern === "button" && child.pattern === "button") {
        return "interactive Nodes cannot be nested";
    }
    const allowed = catalog.children[parent.type] ?? [];
    if (!allowed.includes(child.name)) {
        return `${parent.type} cannot contain ${child.name}`;
    }
    return undefined;
}

function chooseId(
    document: MutableDocument,
    explicit: unknown,
    generateId: () => string,
):
    | { readonly ok: true; readonly id: string }
    | { readonly ok: false; readonly reason: string } {
    if (explicit !== undefined) {
        if (!validNodeId(explicit)) {
            return {
                ok: false,
                reason: `Node id ${received(explicit)} is not allowed`,
            };
        }
        if (Object.hasOwn(document.nodes, explicit)) {
            return {
                ok: false,
                reason: `Node id "${explicit}" already exists`,
            };
        }
        return { ok: true, id: explicit };
    }
    const id = takeId(document, generateId);
    if (id === undefined) {
        return {
            ok: false,
            reason: "the id generator did not return a new Node id",
        };
    }
    return { ok: true, id };
}

function readProps(
    value: unknown,
    optional: boolean,
): Record<string, unknown> | string {
    if (value === undefined && optional) return {};
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
        return "props must be an object";
    }
    return value as Record<string, unknown>;
}

function copyValues(
    props: Readonly<Record<string, unknown>>,
): Record<string, unknown> {
    const copy: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(props)) {
        copy[key] = structuredClone(value);
    }
    return copy;
}

function note(
    changed: Record<string, string[]>,
    id: string,
    props: readonly string[],
): void {
    const next = changed[id] ?? [];
    for (const prop of props) {
        if (!next.includes(prop)) next.push(prop);
    }
    changed[id] = next;
}

function removedIds(patches: readonly JsonPatch[]): string[] {
    const ids: string[] = [];
    for (const patch of patches) {
        if (patch.path.includes("/children/")) continue;
        ids.push(patch.path.slice("/nodes/".length));
    }
    return ids;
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
