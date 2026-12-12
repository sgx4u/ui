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
import type { Origin } from "../behaviors/change-pipeline.js";
import { historyProblem, originProblem, type PageHistory } from "./history.js";
import {
    applyJsonPatch,
    compileAdd,
    compileMove,
    compileRemove,
    compileSetStyle,
    compileUpdate,
    inversePatches,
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
    readonly history?: PageHistory;
};

export type ApplyBatchInput = {
    readonly catalog: PageCatalog;
    readonly generateId?: () => string;
    readonly history?: PageHistory;
    readonly origin?: Origin;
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
    const recorded = recordedHistory(input.history, input.origin);
    if (typeof recorded === "string") return rejected(document, 0, recorded);
    const working = structuredClone(document) as MutableDocument;
    const changed: Record<string, string[]> = {};
    const patches: JsonPatch[] = [];
    const generateId = input.generateId ?? continuingIds(working);
    for (let index = 0; index < batch.length; index += 1) {
        const reason = applyOperation(
            working,
            batch[index],
            input.catalog,
            generateId,
            changed,
            patches,
        );
        if (reason !== undefined) {
            return rejected(document, index, reason, recorded?.history);
        }
    }
    return {
        document: working,
        result: {
            ok: true,
            changed,
            warnings: headingWarnings(working, input.catalog),
        },
        ...(recorded === undefined
            ? {}
            : { history: remember(document, recorded, patches) }),
    };
}

function recordedHistory(
    history: PageHistory | undefined,
    origin: Origin | undefined,
):
    | { readonly history: PageHistory; readonly origin: Origin }
    | string
    | undefined {
    if (history === undefined && origin === undefined) return undefined;
    if (history === undefined || origin === undefined) {
        return "recording a Batch needs a history and an Origin";
    }
    const broken = historyProblem(history);
    if (broken !== undefined) return broken;
    const originReason = originProblem(origin);
    if (originReason !== undefined) return originReason;
    return { history, origin };
}

function remember(
    before: PageDocument,
    recorded: { readonly history: PageHistory; readonly origin: Origin },
    patches: readonly JsonPatch[],
): PageHistory {
    const undo = [...recorded.history.undo];
    if (patches.length > 0) {
        undo.push({
            origin: recorded.origin,
            forward: patches,
            inverse: inversePatches(
                structuredClone(before) as MutableDocument,
                patches,
            ),
        });
        while (undo.length > recorded.history.limit) undo.shift();
    }
    return { limit: recorded.history.limit, undo, redo: [] };
}

function rejected(
    document: PageDocument,
    operation: number,
    reason: string,
    history?: PageHistory,
): BatchOutcome {
    return {
        document,
        result: { ok: false, operation, reason },
        ...(history === undefined ? {} : { history }),
    };
}

function applyOperation(
    document: MutableDocument,
    value: unknown,
    catalog: PageCatalog,
    generateId: () => string,
    changed: Record<string, string[]>,
    patches: JsonPatch[],
): string | undefined {
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
        return "operation is not add, update, remove, move, or setStyle";
    }
    const record = value as Record<string, unknown>;
    if (record["op"] === "add") {
        return applyAdd(
            document,
            record,
            catalog,
            generateId,
            changed,
            patches,
        );
    }
    if (record["op"] === "update") {
        return applyUpdate(document, record, catalog, changed, patches);
    }
    if (record["op"] === "remove") {
        return applyRemove(document, record, changed, patches);
    }
    if (record["op"] === "move") {
        return applyMove(document, record, catalog, changed, patches);
    }
    if (record["op"] === "setStyle") {
        return applySetStyle(document, record, catalog, changed, patches);
    }
    return "operation is not add, update, remove, move, or setStyle";
}

function applyAdd(
    document: MutableDocument,
    record: Record<string, unknown>,
    catalog: PageCatalog,
    generateId: () => string,
    changed: Record<string, string[]>,
    patches: JsonPatch[],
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
    const written = compileAdd(id.id, parent.id, index, component.name, stored);
    patches.push(...written);
    applyJsonPatch(document, written);
    note(changed, id.id, Object.keys(stored));
    return undefined;
}

function applyUpdate(
    document: MutableDocument,
    record: Record<string, unknown>,
    catalog: PageCatalog,
    changed: Record<string, string[]>,
    patches: JsonPatch[],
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
    const written = compileUpdate(document, node.id, props);
    patches.push(...written);
    applyJsonPatch(document, written);
    note(changed, node.id, Object.keys(props));
    return undefined;
}

function applyRemove(
    document: MutableDocument,
    record: Record<string, unknown>,
    changed: Record<string, string[]>,
    patches: JsonPatch[],
): string | undefined {
    if (typeof record["id"] !== "string") return "remove needs a Node id";
    if (record["id"] === document.root)
        return "the root Node cannot be removed";
    const node = document.nodes[record["id"]];
    if (node === undefined) return `Node "${record["id"]}" was not found`;
    const written = compileRemove(document, node.id);
    for (const removed of removedIds(written)) {
        const stored = document.nodes[removed] as MutableNode;
        note(changed, removed, Object.keys(stored.props));
    }
    patches.push(...written);
    applyJsonPatch(document, written);
    return undefined;
}

function applyMove(
    document: MutableDocument,
    record: Record<string, unknown>,
    catalog: PageCatalog,
    changed: Record<string, string[]>,
    patches: JsonPatch[],
): string | undefined {
    if (typeof record["id"] !== "string") return "move needs a Node id";
    if (record["id"] === document.root) {
        return "the root Node cannot be moved";
    }
    const node = document.nodes[record["id"]];
    if (node === undefined) return `Node "${record["id"]}" was not found`;
    if (typeof record["parent"] !== "string") {
        return "move needs a parent Node id";
    }
    const parent = document.nodes[record["parent"]];
    if (parent === undefined) return `Node "${record["parent"]}" was not found`;
    const oldParent = parentOf(document, node.id);
    if (oldParent === undefined) return `Node "${node.id}" is not in the tree`;
    const index = record["index"];
    if (typeof index !== "number" || !Number.isInteger(index) || index < 0) {
        return "index must be a whole number from 0";
    }
    if (insideSubtree(document, node.id, parent.id)) {
        return "a Node cannot move into its own subtree";
    }
    const room = parent.children.length - (oldParent === parent.id ? 1 : 0);
    if (index > room) return `index ${index} is outside 0..${room}`;
    if (oldParent !== parent.id) {
        const child = catalog.components[node.type];
        if (child === undefined) {
            return `Component "${node.type}" is not defined`;
        }
        const place = placeReason(catalog, parent, child);
        if (place !== undefined) return place;
    }
    const written = compileMove(document, node.id, parent.id, index);
    patches.push(...written);
    applyJsonPatch(document, written);
    if (written.length > 0) note(changed, node.id, []);
    return undefined;
}

function applySetStyle(
    document: MutableDocument,
    record: Record<string, unknown>,
    catalog: PageCatalog,
    changed: Record<string, string[]>,
    patches: JsonPatch[],
): string | undefined {
    if (typeof record["id"] !== "string") return "setStyle needs a Node id";
    const node = document.nodes[record["id"]];
    if (node === undefined) return `Node "${record["id"]}" was not found`;
    const component = catalog.components[node.type];
    if (component === undefined) {
        return `Component "${node.type}" is not defined`;
    }
    const styles = readStyles(record["styles"]);
    if (typeof styles === "string") return styles;
    const allowed = component.styles ?? [];
    const names: string[] = [];
    const clean: Record<string, string> = {};
    for (const [key, value] of Object.entries(styles)) {
        if (!allowed.includes(key)) {
            return `${component.name}.${key} is not a style key`;
        }
        if (typeof value !== "string" || !tokenName.test(value)) {
            return `${component.name}.${key} expects a Token name, received ${received(value)}`;
        }
        names.push(key);
        clean[key] = value;
    }
    const written = compileSetStyle(document, node.id, clean);
    patches.push(...written);
    applyJsonPatch(document, written);
    note(changed, node.id, names);
    return undefined;
}

function parentOf(document: MutableDocument, id: string): string | undefined {
    for (const [parentId, node] of Object.entries(document.nodes)) {
        if (node.children.includes(id)) return parentId;
    }
    return undefined;
}

function insideSubtree(
    document: MutableDocument,
    id: string,
    parentId: string,
): boolean {
    if (parentId === id) return true;
    const node = document.nodes[id] as MutableNode;
    return node.children.some((child) =>
        insideSubtree(document, child, parentId),
    );
}

function headingWarnings(
    document: MutableDocument,
    catalog: PageCatalog,
): string[] {
    const warnings: string[] = [];
    let previous = 0;
    const seen = new Set<string>();
    walk(document.root);
    return warnings;

    function walk(id: string): void {
        if (seen.has(id)) return;
        seen.add(id);
        const node = document.nodes[id] as MutableNode;
        const component = catalog.components[node.type];
        if (component !== undefined && component.pattern === "heading") {
            const level = headingLevel(node.props["level"]);
            if (level !== undefined && level > previous + 1) {
                warnings.push(
                    previous === 0
                        ? `the first heading is level ${level}`
                        : `heading level skips from ${previous} to ${level}`,
                );
            }
            if (level !== undefined) previous = level;
        }
        for (const child of node.children) walk(child);
    }
}

function headingLevel(value: unknown): number | undefined {
    if (typeof value === "string" && /^[1-6]$/.test(value)) {
        return Number(value);
    }
    return undefined;
}

const tokenName = /^[a-z][A-Za-z0-9]*(\.[A-Za-z0-9]+)+$/;

function readStyles(value: unknown): Record<string, unknown> | string {
    if (value === null || typeof value !== "object" || Array.isArray(value)) {
        return "styles must be an object";
    }
    if (Object.keys(value).length === 0) {
        return "setStyle needs at least one style key";
    }
    return value as Record<string, unknown>;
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
