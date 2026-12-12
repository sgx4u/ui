import { expect, test } from "vitest";
import type { JsonSchema } from "../definitions/definition-types.js";
import { applyBatch } from "./batch.js";
import { createPageHistory, redoBatch, undoBatch } from "./history.js";
import type { PageHistory } from "./history.js";
import { PageError, createPageDocument } from "./page-document.js";
import type { PageCatalog, PageDocument } from "./page-document.js";

const empty: JsonSchema = {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    type: "object",
    properties: {},
    required: [],
    additionalProperties: false,
};

const text = (name: string, required: boolean): JsonSchema => ({
    $schema: "https://json-schema.org/draft/2020-12/schema",
    type: "object",
    properties: { [name]: { type: "string" } },
    required: required ? [name] : [],
    additionalProperties: false,
});

const catalog: PageCatalog = {
    components: {
        Stack: {
            name: "Stack",
            pattern: "group",
            parts: [{}],
            schema: empty,
            styles: ["gap", "color"],
        },
        Button: {
            name: "Button",
            pattern: "button",
            parts: [{ nameRequired: true }],
            schema: text("label", true),
        },
        Heading: {
            name: "Heading",
            pattern: "heading",
            parts: [{}],
            schema: text("level", false),
        },
        Note: {
            name: "Note",
            pattern: "group",
            parts: [{}],
            schema: empty,
        },
        Frame: {
            name: "Frame",
            pattern: "group",
            parts: [{}],
            schema: empty,
        },
    },
    children: {
        Stack: ["Stack", "Button", "Heading", "Frame"],
        Button: ["Button"],
        Frame: ["Button"],
    },
};

function historyOf(outcome: { readonly history?: PageHistory }): PageHistory {
    if (outcome.history === undefined) throw new Error("missing history");
    return outcome.history;
}

function stack(): PageDocument {
    return createPageDocument({ type: "Stack", catalog });
}

function withChildren(): PageDocument {
    const root = stack();
    const added = applyBatch(
        root,
        [
            { op: "add", parent: "n1", index: 0, type: "Stack", id: "a" },
            { op: "add", parent: "n1", index: 1, type: "Stack", id: "b" },
            { op: "add", parent: "a", index: 0, type: "Stack", id: "c" },
        ],
        { catalog },
    );
    return added.document;
}

test("move keeps ids, rejects a cycle, and uses the index after removal", () => {
    const source = withChildren();
    const ids = Object.keys(source.nodes).sort();
    const sequence = [
        { op: "move", id: "c", parent: "n1", index: 2 },
        { op: "move", id: "a", parent: "n1", index: 2 },
        { op: "move", id: "b", parent: "a", index: 0 },
    ];
    let current = source;
    for (const operation of sequence) {
        const moved = applyBatch(current, [operation], { catalog });
        expect(moved.result.ok).toBe(true);
        current = moved.document;
        expect(Object.keys(current.nodes).sort()).toEqual(ids);
        expect(JSON.parse(JSON.stringify(current))).toEqual(current);
    }
    expect(current.nodes["n1"]?.children).toEqual(["c", "a"]);
    expect(current.nodes["a"]?.children).toEqual(["b"]);

    const start = withChildren();
    const parents = ["n1", "a", "b", "c"];
    const contains = (id: string, parent: string): boolean => {
        if (id === parent) return true;
        const node = start.nodes[id];
        if (node === undefined) return false;
        return node.children.some((child) => contains(child, parent));
    };
    for (const id of ["a", "b", "c"] as const) {
        for (const parent of parents) {
            const host = start.nodes[parent];
            if (host === undefined) throw new Error("missing");
            const same = host.children.includes(id);
            const room = host.children.length - (same ? 1 : 0);
            for (let index = 0; index <= room; index += 1) {
                const moved = applyBatch(
                    start,
                    [{ op: "move", id, parent, index }],
                    { catalog },
                );
                if (contains(id, parent)) {
                    expect(moved.result).toMatchObject({
                        ok: false,
                        reason: "a Node cannot move into its own subtree",
                    });
                    expect(moved.document).toBe(start);
                } else {
                    expect(moved.result.ok).toBe(true);
                    expect(Object.keys(moved.document.nodes).sort()).toEqual(
                        ids,
                    );
                }
            }
        }
    }

    const ordered = applyBatch(
        start,
        [{ op: "move", id: "a", parent: "n1", index: 1 }],
        { catalog },
    );
    expect(ordered.document.nodes["n1"]?.children).toEqual(["b", "a"]);
    const front = applyBatch(
        start,
        [{ op: "move", id: "b", parent: "n1", index: 0 }],
        { catalog },
    );
    expect(front.document.nodes["n1"]?.children).toEqual(["b", "a"]);
    expect(front.document.nodes["a"]?.children).toEqual(["c"]);
});

test("move rejects a bad target before it changes the document", () => {
    const source = withChildren();
    const orphan: PageDocument = {
        root: "n1",
        nodes: {
            n1: { id: "n1", type: "Stack", props: {}, children: [] },
            n2: { id: "n2", type: "Stack", props: {}, children: [] },
        },
    };
    const cases: { readonly batch: unknown[]; readonly reason: string }[] = [
        { batch: [{ op: "move" }], reason: "move needs a Node id" },
        {
            batch: [{ op: "move", id: "n1", parent: "a", index: 0 }],
            reason: "the root Node cannot be moved",
        },
        {
            batch: [{ op: "move", id: "gone", parent: "n1", index: 0 }],
            reason: 'Node "gone" was not found',
        },
        {
            batch: [{ op: "move", id: "a" }],
            reason: "move needs a parent Node id",
        },
        {
            batch: [{ op: "move", id: "a", parent: "gone", index: 0 }],
            reason: 'Node "gone" was not found',
        },
        {
            batch: [{ op: "move", id: "n2", parent: "n1", index: 0 }],
            reason: 'Node "n2" is not in the tree',
        },
        {
            batch: [{ op: "move", id: "a", parent: "n1", index: 1.5 }],
            reason: "index must be a whole number from 0",
        },
        {
            batch: [{ op: "move", id: "a", parent: "n1", index: -1 }],
            reason: "index must be a whole number from 0",
        },
        {
            batch: [{ op: "move", id: "a", parent: "c", index: 0 }],
            reason: "a Node cannot move into its own subtree",
        },
        {
            batch: [{ op: "move", id: "a", parent: "n1", index: 3 }],
            reason: "index 3 is outside 0..1",
        },
        {
            batch: [{ op: "move", id: "a", parent: "b", index: 1 }],
            reason: "index 1 is outside 0..0",
        },
    ];
    for (const [index, item] of cases.entries()) {
        const target = item.reason.includes("not in the tree")
            ? orphan
            : source;
        const moved = applyBatch(target, item.batch, { catalog });
        expect(moved.result, String(index)).toEqual({
            ok: false,
            operation: 0,
            reason: item.reason,
        });
        expect(moved.document).toBe(target);
    }

    const nested = applyBatch(
        source,
        [
            {
                op: "add",
                parent: "n1",
                index: 2,
                type: "Button",
                id: "save",
                props: { label: "Save" },
            },
            {
                op: "add",
                parent: "n1",
                index: 3,
                type: "Button",
                id: "next",
                props: { label: "Next" },
            },
        ],
        { catalog },
    );
    expect(
        applyBatch(
            nested.document,
            [{ op: "move", id: "next", parent: "save", index: 0 }],
            { catalog },
        ).result,
    ).toMatchObject({ reason: "interactive Nodes cannot be nested" });

    const root = source.nodes["n1"];
    if (root === undefined) throw new Error("missing root");
    const noted: PageDocument = {
        ...source,
        nodes: {
            ...source.nodes,
            note: { id: "note", type: "Note", props: {}, children: [] },
            n1: { ...root, children: ["note", ...root.children] },
        },
    };
    expect(
        applyBatch(noted, [{ op: "move", id: "note", parent: "a", index: 0 }], {
            catalog,
        }).result,
    ).toMatchObject({ reason: "Stack cannot contain Note" });

    const ghost: PageDocument = {
        root: "n1",
        nodes: {
            n1: { id: "n1", type: "Stack", props: {}, children: ["g", "save"] },
            g: { id: "g", type: "Ghost", props: {}, children: [] },
            save: {
                id: "save",
                type: "Button",
                props: { label: "Save" },
                children: [],
            },
        },
    };
    expect(
        applyBatch(ghost, [{ op: "move", id: "g", parent: "save", index: 0 }], {
            catalog,
        }).result,
    ).toMatchObject({ reason: 'Component "Ghost" is not defined' });
    const host: PageDocument = {
        root: "g",
        nodes: {
            g: { id: "g", type: "Ghost", props: {}, children: ["hold"] },
            hold: { id: "hold", type: "Stack", props: {}, children: ["save"] },
            save: {
                id: "save",
                type: "Button",
                props: { label: "Save" },
                children: [],
            },
        },
    };
    expect(
        applyBatch(host, [{ op: "move", id: "save", parent: "g", index: 0 }], {
            catalog,
        }).result,
    ).toMatchObject({ reason: 'Component "Ghost" is not defined' });

    const loose = applyBatch(
        source,
        [
            {
                op: "add",
                parent: "n1",
                index: 2,
                type: "Button",
                id: "save",
                props: { label: "Save" },
            },
        ],
        { catalog },
    );
    const framed: PageCatalog = {
        components: catalog.components,
        children: {
            Stack: catalog.children["Stack"] ?? [],
            Button: ["Button"],
        },
    };
    const page: PageDocument = {
        ...loose.document,
        nodes: {
            ...loose.document.nodes,
            frame: { id: "frame", type: "Frame", props: {}, children: [] },
            n1: {
                id: "n1",
                type: "Stack",
                props: {},
                children: [
                    "frame",
                    ...(loose.document.nodes["n1"]?.children ?? []),
                ],
            },
        },
    };
    expect(
        applyBatch(
            page,
            [{ op: "move", id: "save", parent: "frame", index: 0 }],
            { catalog: framed as PageCatalog },
        ).result,
    ).toMatchObject({ reason: "Frame cannot contain Button" });
});

test("setStyle accepts Token names on allowed keys and rejects the rest", () => {
    const source = stack();
    const styled = applyBatch(
        source,
        [{ op: "setStyle", id: "n1", styles: { gap: "space.4" } }],
        { catalog },
    );
    expect(styled.result).toEqual({
        ok: true,
        changed: { n1: ["gap"] },
        warnings: [],
    });
    expect(styled.document.nodes["n1"]?.style).toEqual({ gap: "space.4" });
    const again = applyBatch(
        styled.document,
        [
            {
                op: "setStyle",
                id: "n1",
                styles: { gap: "space.2", color: "color.background" },
            },
        ],
        { catalog },
    );
    expect(again.document.nodes["n1"]?.style).toEqual({
        gap: "space.2",
        color: "color.background",
    });
    expect(again.result).toMatchObject({
        changed: { n1: ["gap", "color"] },
    });

    const bad: { readonly styles: unknown; readonly reason: string }[] = [
        { styles: null, reason: "styles must be an object" },
        { styles: [], reason: "styles must be an object" },
        { styles: {}, reason: "setStyle needs at least one style key" },
        {
            styles: { margin: "space.4" },
            reason: "Stack.margin is not a style key",
        },
        {
            styles: { gap: "#fff" },
            reason: 'Stack.gap expects a Token name, received "#fff"',
        },
        {
            styles: { gap: "rgb(0, 0, 0)" },
            reason: 'Stack.gap expects a Token name, received "rgb(0, 0, 0)"',
        },
        {
            styles: { gap: "bg-red-500" },
            reason: 'Stack.gap expects a Token name, received "bg-red-500"',
        },
        {
            styles: { gap: "red" },
            reason: 'Stack.gap expects a Token name, received "red"',
        },
        {
            styles: { gap: 4 },
            reason: "Stack.gap expects a Token name, received 4",
        },
    ];
    for (const item of bad) {
        const outcome = applyBatch(
            source,
            [{ op: "setStyle", id: "n1", styles: item.styles }],
            { catalog },
        );
        expect(outcome.result).toMatchObject({
            ok: false,
            reason: item.reason,
        });
        expect(outcome.document).toBe(source);
    }
    expect(
        applyBatch(source, [{ op: "setStyle" }], { catalog }).result,
    ).toMatchObject({ reason: "setStyle needs a Node id" });
    expect(
        applyBatch(
            source,
            [{ op: "setStyle", id: "gone", styles: { gap: "space.4" } }],
            { catalog },
        ).result,
    ).toMatchObject({ reason: 'Node "gone" was not found' });
    const added = applyBatch(
        source,
        [
            {
                op: "add",
                parent: "n1",
                index: 0,
                type: "Button",
                props: { label: "Save" },
            },
        ],
        { catalog },
    );
    expect(
        applyBatch(
            added.document,
            [{ op: "setStyle", id: "n2", styles: { gap: "space.4" } }],
            { catalog },
        ).result,
    ).toMatchObject({ reason: "Button.gap is not a style key" });
    const unnamed: PageDocument = {
        root: "n1",
        nodes: { n1: { id: "n1", type: "Ghost", props: {}, children: [] } },
    };
    expect(
        applyBatch(
            unnamed,
            [{ op: "setStyle", id: "n1", styles: { gap: "space.4" } }],
            { catalog },
        ).result,
    ).toMatchObject({ reason: 'Component "Ghost" is not defined' });
});

test("a skipped heading level is a warning and a step of one is not", () => {
    const source = stack();
    const levels = (values: string[]) =>
        applyBatch(
            source,
            values.map((level, index) => ({
                op: "add",
                parent: "n1",
                index,
                type: "Heading",
                props: { level },
            })),
            { catalog },
        ).result;
    expect(levels(["1", "2"])).toMatchObject({ ok: true, warnings: [] });
    expect(levels(["2"])).toMatchObject({
        warnings: ["the first heading is level 2"],
    });
    expect(levels(["1", "3"])).toMatchObject({
        warnings: ["heading level skips from 1 to 3"],
    });
    expect(
        applyBatch(
            source,
            [{ op: "add", parent: "n1", index: 0, type: "Heading", props: {} }],
            { catalog },
        ).result,
    ).toMatchObject({ warnings: [] });
    expect(applyBatch(source, [], { catalog }).result).toMatchObject({
        warnings: [],
    });

    const cycle: PageDocument = {
        root: "n1",
        nodes: {
            n1: { id: "n1", type: "Stack", props: {}, children: ["n2"] },
            n2: { id: "n2", type: "Missing", props: {}, children: ["n1"] },
        },
    };
    expect(applyBatch(cycle, [], { catalog }).result).toEqual({
        ok: true,
        changed: {},
        warnings: [],
    });
});

test("undo and redo restore every Batch, keep Origin, and drop redo", () => {
    const history = createPageHistory(10);
    const start = stack();
    const steps = [
        [
            {
                op: "add",
                parent: "n1",
                index: 0,
                type: "Button",
                id: "save",
                props: { label: "Save" },
            },
        ],
        [{ op: "update", id: "save", props: { label: "Next" } }],
        [{ op: "setStyle", id: "n1", styles: { gap: "space.4" } }],
        [{ op: "add", parent: "n1", index: 0, type: "Stack", id: "box" }],
        [{ op: "move", id: "save", parent: "box", index: 0 }],
        [{ op: "remove", id: "box" }],
    ];
    const snapshots = [start];
    let document = start;
    let recorded = history;
    for (const [index, batch] of steps.entries()) {
        const outcome = applyBatch(document, batch, {
            catalog,
            history: recorded,
            origin: index % 2 === 0 ? "user" : "agent",
        });
        expect(outcome.result.ok).toBe(true);
        if (outcome.history === undefined) throw new Error("missing history");
        document = outcome.document;
        recorded = outcome.history;
        snapshots.push(document);
        expect(recorded.redo).toEqual([]);
        expect(recorded.undo.at(-1)?.origin).toBe(
            index % 2 === 0 ? "user" : "agent",
        );
    }
    expect(recorded.undo).toHaveLength(steps.length);
    const forwards = [...snapshots];
    while (recorded.undo.length > 0) {
        const undone = undoBatch(document, recorded);
        expect(undone.result).toEqual({
            ok: true,
            origin: recorded.undo.at(-1)?.origin,
        });
        document = undone.document;
        recorded = undone.history;
        snapshots.pop();
        expect(document).toEqual(snapshots.at(-1));
    }
    expect(undoBatch(document, recorded).result).toEqual({
        ok: false,
        reason: "there is nothing to undo",
    });
    while (recorded.redo.length > 0) {
        const redone = redoBatch(document, recorded);
        expect(redone.result.ok).toBe(true);
        document = redone.document;
        recorded = redone.history;
    }
    expect(document).toEqual(forwards.at(-1));
    expect(redoBatch(document, recorded).result).toEqual({
        ok: false,
        reason: "there is nothing to redo",
    });

    const limited = createPageHistory(1);
    const first = applyBatch(
        start,
        [{ op: "setStyle", id: "n1", styles: { gap: "space.4" } }],
        { catalog, history: limited, origin: "editor" },
    );
    const second = applyBatch(
        first.document,
        [{ op: "setStyle", id: "n1", styles: { color: "color.foreground" } }],
        { catalog, history: historyOf(first), origin: "editor" },
    );
    expect(second.history?.undo).toHaveLength(1);
    const back = undoBatch(second.document, historyOf(second));
    expect(back.document).toEqual(first.document);
    expect(undoBatch(back.document, back.history).result).toMatchObject({
        reason: "there is nothing to undo",
    });

    const kept = undoBatch(first.document, historyOf(first));
    const failed = applyBatch(
        kept.document,
        [{ op: "update", id: "n1", props: { extra: true } }],
        { catalog, history: kept.history, origin: "user" },
    );
    expect(failed.document).toBe(kept.document);
    expect(failed.history).toBe(kept.history);
    expect(
        redoBatch(failed.document, historyOf(failed)).document.nodes["n1"]
            ?.style,
    ).toEqual({
        gap: "space.4",
    });

    const stayed = applyBatch(
        first.document,
        [{ op: "move", id: "n1", parent: "n1", index: 0 }],
        { catalog, history: kept.history, origin: "user" },
    );
    expect(stayed.result).toMatchObject({
        ok: false,
        reason: "the root Node cannot be moved",
    });

    expect(kept.history.redo).toHaveLength(1);
    const noop = applyBatch(
        withChildren(),
        [{ op: "move", id: "a", parent: "n1", index: 0 }],
        { catalog, history: kept.history, origin: "agent" },
    );
    expect(noop.result).toMatchObject({ ok: true, changed: {} });
    expect(noop.history?.undo).toEqual([]);
    expect(noop.history?.redo).toEqual([]);
});

test("undo can be limited to one Origin", () => {
    const history = createPageHistory(5);
    const start = stack();
    const user = applyBatch(
        start,
        [{ op: "setStyle", id: "n1", styles: { gap: "space.4" } }],
        { catalog, history, origin: "user" },
    );
    const agent = applyBatch(
        user.document,
        [{ op: "setStyle", id: "n1", styles: { color: "color.background" } }],
        { catalog, history: historyOf(user), origin: "agent" },
    );
    const blocked = undoBatch(agent.document, historyOf(agent), {
        origin: "user",
    });
    expect(blocked.document).toBe(agent.document);
    expect(blocked.history).toBe(agent.history);
    expect(blocked.result).toEqual({
        ok: false,
        reason: 'the latest Batch is from "agent"',
    });
    const undone = undoBatch(agent.document, historyOf(agent), {
        origin: "agent",
    });
    expect(undone.result).toEqual({ ok: true, origin: "agent" });
    expect(undone.document.nodes["n1"]?.style).toEqual({ gap: "space.4" });
    expect(
        undoBatch(undone.document, undone.history, { origin: "nope" as "user" })
            .result,
    ).toEqual({ ok: false, reason: "origin must be user, agent, or editor" });
});

test("history rejects a limit, a shape, or an Origin it cannot record", () => {
    expect(() => createPageHistory(0)).toThrow(PageError);
    expect(() => createPageHistory(1.5)).toThrow(
        "history limit must be a whole number from 1",
    );
    const source = stack();
    const history = createPageHistory(2);
    expect(applyBatch(source, [], { catalog, history }).result).toMatchObject({
        reason: "recording a Batch needs a history and an Origin",
    });
    expect(
        applyBatch(source, [], { catalog, origin: "user" }).result,
    ).toMatchObject({
        reason: "recording a Batch needs a history and an Origin",
    });
    expect(
        applyBatch(source, [], { catalog, history, origin: "nope" as "user" })
            .result,
    ).toMatchObject({ reason: "origin must be user, agent, or editor" });
    expect(
        applyBatch(source, [], {
            catalog,
            history: { limit: 0, undo: [], redo: [] },
            origin: "user",
        }).result,
    ).toMatchObject({ reason: "the history is not valid" });
    expect(
        undoBatch(source, { limit: 2, undo: "no" as unknown as [], redo: [] })
            .result,
    ).toMatchObject({ reason: "the history is not valid" });
    expect(
        undoBatch(source, { limit: 2, undo: [], redo: "no" as unknown as [] })
            .result,
    ).toMatchObject({ reason: "the history is not valid" });
    const broken = {
        limit: 2,
        undo: [{ origin: "user", forward: {}, inverse: [] }],
        redo: [],
    };
    expect(
        undoBatch(source, broken as unknown as typeof history).result,
    ).toMatchObject({
        reason: "the history is not valid",
    });
    expect(
        undoBatch(source, {
            limit: 2,
            undo: [null] as unknown as typeof history.undo,
            redo: [],
        }).result,
    ).toMatchObject({ reason: "the history is not valid" });
    expect(
        redoBatch(source, {
            limit: 2,
            undo: [],
            redo: [
                { origin: "nope", forward: [], inverse: [] },
            ] as unknown as typeof history.redo,
        }).result,
    ).toMatchObject({ reason: "the history is not valid" });
    const styled = {
        root: "n1",
        nodes: {
            n1: {
                id: "n1",
                type: "Stack",
                props: {},
                children: [],
                style: null,
            },
        },
    } as unknown as PageDocument;
    expect(undoBatch(styled, history).result).toMatchObject({
        reason: "the Page document is not valid",
    });
});
