/**
 * add, update and remove, compiled to RFC 6902 JSON Patch. The patch
 * is the internal form. Callers send named Operations.
 */

import type { MutableDocument, MutableNode } from "./page-document.js";

export type AddOperation = {
    readonly op: "add";
    readonly parent: string;
    readonly index: number;
    readonly type: string;
    readonly props?: Readonly<Record<string, unknown>>;
    readonly id?: string;
};

export type UpdateOperation = {
    readonly op: "update";
    readonly id: string;
    readonly props: Readonly<Record<string, unknown>>;
};

export type RemoveOperation = {
    readonly op: "remove";
    readonly id: string;
};

export type MoveOperation = {
    readonly op: "move";
    readonly id: string;
    readonly parent: string;
    readonly index: number;
};

export type SetStyleOperation = {
    readonly op: "setStyle";
    readonly id: string;
    readonly styles: Readonly<Record<string, string>>;
};

export type Operation =
    | AddOperation
    | UpdateOperation
    | RemoveOperation
    | MoveOperation
    | SetStyleOperation;

export type JsonPatch =
    | { readonly op: "add"; readonly path: string; readonly value: unknown }
    | { readonly op: "replace"; readonly path: string; readonly value: unknown }
    | { readonly op: "remove"; readonly path: string };

export function compileAdd(
    id: string,
    parent: string,
    index: number,
    type: string,
    props: Readonly<Record<string, unknown>>,
): readonly JsonPatch[] {
    return [
        {
            op: "add",
            path: `/nodes/${id}`,
            value: { id, type, props, children: [] },
        },
        {
            op: "add",
            path: `/nodes/${parent}/children/${index}`,
            value: id,
        },
    ];
}

export function compileUpdate(
    document: MutableDocument,
    id: string,
    props: Readonly<Record<string, unknown>>,
): readonly JsonPatch[] {
    const node = document.nodes[id];
    if (node === undefined) return [];
    return Object.entries(props).map(([key, value]) => ({
        op: Object.hasOwn(node.props, key) ? "replace" : "add",
        path: `/nodes/${id}/props/${key}`,
        value,
    }));
}

export function compileRemove(
    document: MutableDocument,
    id: string,
): readonly JsonPatch[] {
    const parentId = parentOf(document, id);
    const patches: JsonPatch[] = [];
    if (parentId !== undefined) {
        const parent = document.nodes[parentId] as MutableNode;
        const index = parent.children.indexOf(id);
        patches.push({
            op: "remove",
            path: `/nodes/${parentId}/children/${index}`,
        });
    }
    for (const removed of subtree(document, id, new Set())) {
        patches.push({ op: "remove", path: `/nodes/${removed}` });
    }
    return patches;
}

/**
 * Removes `id` from its current parent and inserts it under `parentId`.
 * `index` is the position after the Node has left its old parent.
 * The same parent and the same index produce no patches.
 */
export function compileMove(
    document: MutableDocument,
    id: string,
    parentId: string,
    index: number,
): readonly JsonPatch[] {
    const oldParent = parentOf(document, id) as string;
    const parent = document.nodes[oldParent] as MutableNode;
    const oldIndex = parent.children.indexOf(id);
    if (oldParent === parentId && oldIndex === index) return [];
    return [
        {
            op: "remove",
            path: `/nodes/${oldParent}/children/${oldIndex}`,
        },
        {
            op: "add",
            path: `/nodes/${parentId}/children/${index}`,
            value: id,
        },
    ];
}

/**
 * Writes Token names onto `style`. The first write adds the object.
 * A later write replaces it, so undo can put the old object back.
 */
export function compileSetStyle(
    document: MutableDocument,
    id: string,
    styles: Readonly<Record<string, string>>,
): readonly JsonPatch[] {
    const node = document.nodes[id] as MutableNode;
    const next = { ...node.style, ...styles };
    if (node.style === undefined) {
        return [{ op: "add", path: `/nodes/${id}/style`, value: next }];
    }
    return [{ op: "replace", path: `/nodes/${id}/style`, value: next }];
}

/**
 * The inverse of `patches`, to be applied in order to the document
 * those patches produced. Each step is read from the document as it
 * stood before that patch.
 */
export function inversePatches(
    document: MutableDocument,
    patches: readonly JsonPatch[],
): JsonPatch[] {
    const copy = structuredClone(document) as MutableDocument;
    const inverse: JsonPatch[] = [];
    for (const patch of patches) {
        inverse.push(invertOne(copy, patch));
        applyOne(copy, patch);
    }
    return inverse.reverse();
}

/**
 * Applies RFC 6902 add, remove and replace. Paths use `~0` and `~1`
 * escapes. The target is the working copy, never the caller’s document.
 *
 * @throws {Error} When a path does not exist or an array index is not a JSON Patch index.
 */
export function applyJsonPatch(
    target: MutableDocument,
    patches: readonly JsonPatch[],
): void {
    for (const patch of patches) applyOne(target, patch);
}

function parentOf(document: MutableDocument, id: string): string | undefined {
    for (const [parentId, node] of Object.entries(document.nodes)) {
        if (node.children.includes(id)) return parentId;
    }
    return undefined;
}

function subtree(
    document: MutableDocument,
    id: string,
    seen: Set<string>,
): string[] {
    if (seen.has(id)) return [];
    seen.add(id);
    const node = document.nodes[id];
    const ids = [id];
    if (node === undefined) return ids;
    for (const child of node.children) {
        ids.push(...subtree(document, child, seen));
    }
    return ids;
}

function invertOne(target: MutableDocument, patch: JsonPatch): JsonPatch {
    if (patch.op === "add") return { op: "remove", path: patch.path };
    const tokens = pointer(patch.path);
    let parent: unknown = target;
    for (let index = 0; index < tokens.length - 1; index += 1) {
        parent = step(parent, tokens[index] as string, false, patch.path);
    }
    const key = tokens[tokens.length - 1] as string;
    const current = Array.isArray(parent)
        ? parent[Number(key)]
        : (parent as Record<string, unknown>)[key];
    if (patch.op === "remove") {
        return { op: "add", path: patch.path, value: structuredClone(current) };
    }
    return { op: "replace", path: patch.path, value: structuredClone(current) };
}

function applyOne(target: MutableDocument, patch: JsonPatch): void {
    const tokens = pointer(patch.path);
    let parent: unknown = target;
    for (let index = 0; index < tokens.length - 1; index += 1) {
        parent = step(parent, tokens[index] as string, false, patch.path);
    }
    const key = tokens[tokens.length - 1] as string;
    if (Array.isArray(parent)) {
        applyArray(parent, key, patch);
        return;
    }
    if (parent === null || typeof parent !== "object") {
        throw new Error(`JSON Patch path "${patch.path}" does not exist.`);
    }
    const record = parent as Record<string, unknown>;
    if (patch.op === "remove") {
        if (!Object.hasOwn(record, key)) {
            throw new Error(`JSON Patch path "${patch.path}" does not exist.`);
        }
        delete record[key];
        return;
    }
    if (patch.op === "replace" && !Object.hasOwn(record, key)) {
        throw new Error(`JSON Patch path "${patch.path}" does not exist.`);
    }
    Object.defineProperty(record, key, {
        value: structuredClone(patch.value),
        enumerable: true,
        writable: true,
        configurable: true,
    });
}

function applyArray(array: unknown[], token: string, patch: JsonPatch): void {
    if (patch.op === "add" && token === "-") {
        array.push(structuredClone(patch.value));
        return;
    }
    if (!arrayIndex(token, array.length, patch.op === "add")) {
        throw new Error(`JSON Patch path "${patch.path}" does not exist.`);
    }
    const index = Number(token);
    if (patch.op === "add") {
        array.splice(index, 0, structuredClone(patch.value));
        return;
    }
    if (patch.op === "replace") {
        array[index] = structuredClone(patch.value);
        return;
    }
    array.splice(index, 1);
}

function step(
    parent: unknown,
    token: string,
    insert: boolean,
    path: string,
): unknown {
    if (Array.isArray(parent)) {
        if (!arrayIndex(token, parent.length, insert)) {
            throw new Error(`JSON Patch path "${path}" does not exist.`);
        }
        return parent[Number(token)];
    }
    if (parent === null || typeof parent !== "object") {
        throw new Error(`JSON Patch path "${path}" does not exist.`);
    }
    const record = parent as Record<string, unknown>;
    if (!Object.hasOwn(record, token)) {
        throw new Error(`JSON Patch path "${path}" does not exist.`);
    }
    return record[token];
}

function pointer(path: string): string[] {
    if (!path.startsWith("/")) {
        throw new Error(`JSON Patch path "${path}" must start with /.`);
    }
    return path
        .slice(1)
        .split("/")
        .map((token) => token.replace(/~1/g, "/").replace(/~0/g, "~"));
}

function arrayIndex(token: string, length: number, insert: boolean): boolean {
    if (!/^(0|[1-9][0-9]*)$/.test(token)) return false;
    const index = Number(token);
    return insert ? index <= length : index < length;
}
