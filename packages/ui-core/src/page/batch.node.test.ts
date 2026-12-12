import { expect, test } from "vitest";
import { defineComponent } from "../definitions/define-component.js";
import type { JsonSchema } from "../definitions/definition-types.js";
import { applyBatch } from "./batch.js";
import { createPageDocument } from "./page-document.js";
import type {
    PageCatalog,
    PageComponent,
    PageDocument,
} from "./page-document.js";

const empty: JsonSchema = {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    type: "object",
    properties: {},
    required: [],
    additionalProperties: false,
};

function component(
    name: string,
    pattern: string,
    schema: JsonSchema,
    nameRequired = false,
): PageComponent {
    return {
        name,
        pattern,
        parts: [{ nameRequired }],
        schema,
    };
}

function catalog(): PageCatalog {
    const button = defineComponent({
        name: "Button",
        description: "Starts an action.",
        pattern: "button",
        parts: [
            {
                name: "root",
                element: "button",
                role: "button",
                nameRequired: true,
            },
        ],
        props: [
            { name: "label", type: "text", required: true },
            { name: "disabled", type: "boolean", default: false },
            {
                name: "variant",
                type: "enum",
                values: ["primary", "outline"],
                default: "primary",
            },
            { name: "tags", type: "text-list" },
        ],
        variants: [{ name: "variant", values: ["primary", "outline"] }],
        recipe: {
            variants: { variant: { primary: ["a"], outline: ["b"] } },
        },
        behaviors: ["press"],
    });
    const dialog = defineComponent({
        name: "Dialog",
        description: "Asks for a decision.",
        pattern: "dialog",
        parts: [
            {
                name: "root",
                element: "div",
                role: "dialog",
                nameRequired: true,
            },
        ],
        props: [{ name: "title", type: "text", required: true }],
        variants: [],
        recipe: { variants: {} },
        behaviors: ["dismiss", "focus-trap"],
    });
    return {
        components: {
            Stack: component("Stack", "group", empty),
            Button: button,
            Dialog: dialog,
            PricingTier: component("PricingTier", "group", {
                ...empty,
                properties: { highlighted: { type: "boolean" } },
            }),
            Heading: component(
                "Heading",
                "group",
                {
                    ...empty,
                    properties: {
                        tone: { type: "string", enum: ["calm"] },
                        text: { type: "string" },
                    },
                    required: ["tone", "text"],
                },
                true,
            ),
            Gap: component(
                "Gap",
                "group",
                { ...empty, required: ["missing"] },
                true,
            ),
            Note: component("Note", "group", {
                ...empty,
                properties: { body: { type: "string" } },
            }),
            Frame: component("Frame", "group", empty),
        },
        children: {
            Stack: [
                "Button",
                "Dialog",
                "PricingTier",
                "Heading",
                "Gap",
                "Stack",
                "Frame",
            ],
            Dialog: ["Button", "PricingTier"],
            Button: ["Button", "Dialog"],
        },
    };
}

function page(): PageDocument {
    return createPageDocument({ type: "Stack", catalog: catalog() });
}

test("add, update and remove report the Nodes and Props they changed", () => {
    const source = page();
    const before = structuredClone(source);
    const definitions = catalog();
    const added = applyBatch(
        source,
        [
            {
                op: "add",
                parent: "n1",
                index: 0,
                type: "Button",
                props: { label: "Save", tags: ["a"] },
            },
            {
                op: "add",
                parent: "n1",
                index: 0,
                type: "Dialog",
                props: { title: "Confirm" },
                id: "dialog",
            },
            {
                op: "add",
                parent: "dialog",
                index: 0,
                type: "PricingTier",
                props: {},
                id: "tier",
            },
            {
                op: "update",
                id: "n2",
                props: { label: "Next", tags: ["b"] },
            },
            { op: "update", id: "tier", props: { highlighted: true } },
        ],
        { catalog: definitions },
    );
    expect(source).toEqual(before);
    expect(added.result).toEqual({
        ok: true,
        changed: {
            n2: ["label", "tags", "disabled", "variant"],
            dialog: ["title"],
            tier: ["highlighted"],
        },
        warnings: [],
    });
    const document = added.document;
    expect(document.nodes["n1"]?.children).toEqual(["dialog", "n2"]);
    expect(document.nodes["n2"]?.props).toEqual({
        label: "Next",
        disabled: false,
        variant: "primary",
        tags: ["b"],
    });
    expect(document.nodes["dialog"]?.children).toEqual(["tier"]);
    const removed = applyBatch(document, [{ op: "remove", id: "dialog" }], {
        catalog: definitions,
    });
    expect(removed.result).toEqual({
        ok: true,
        changed: { dialog: ["title"], tier: ["highlighted"] },
        warnings: [],
    });
    expect(removed.document.nodes["n1"]?.children).toEqual(["n2"]);
    expect(removed.document.nodes["dialog"]).toBeUndefined();
    expect(removed.document.nodes["tier"]).toBeUndefined();
    expect(JSON.parse(JSON.stringify(removed.document))).toEqual(
        removed.document,
    );
    expect(JSON.parse(JSON.stringify(removed.result))).toEqual(removed.result);
});

test("an empty Batch changes nothing", () => {
    const source = page();
    const outcome = applyBatch(source, [], { catalog: catalog() });
    expect(outcome.result).toEqual({ ok: true, changed: {}, warnings: [] });
    expect(outcome.document).toEqual(source);
    expect(outcome.document).not.toBe(source);
});

test("a Button with no label and a nested Button are rejected", () => {
    const source = page();
    const definitions = catalog();
    const blank = applyBatch(
        source,
        [
            {
                op: "add",
                parent: "n1",
                index: 0,
                type: "Button",
                props: { label: "  " },
            },
        ],
        { catalog: definitions },
    );
    expect(blank.document).toBe(source);
    expect(blank.result).toEqual({
        ok: false,
        operation: 0,
        reason: "Button needs an accessible name",
    });
    const nested = applyBatch(
        source,
        [
            {
                op: "add",
                parent: "n1",
                index: 0,
                type: "Button",
                props: { label: "Save" },
                id: "outer",
            },
            {
                op: "add",
                parent: "outer",
                index: 0,
                type: "Button",
                props: { label: "Inner" },
            },
        ],
        { catalog: definitions },
    );
    expect(nested.document).toBe(source);
    expect(nested.result).toEqual({
        ok: false,
        operation: 1,
        reason: "interactive Nodes cannot be nested",
    });
    const untitled = applyBatch(
        source,
        [
            {
                op: "add",
                parent: "n1",
                index: 0,
                type: "Dialog",
                props: { title: "" },
            },
        ],
        { catalog: definitions },
    );
    expect(untitled.result).toEqual({
        ok: false,
        operation: 0,
        reason: "Dialog needs a title",
    });
});

test("an invalid Operation at any index leaves the document unchanged", () => {
    const source = page();
    const definitions = catalog();
    const valid = [
        {
            op: "add",
            parent: "n1",
            index: 0,
            type: "Button",
            props: { label: "A" },
            id: "a",
        },
        {
            op: "add",
            parent: "n1",
            index: 1,
            type: "Button",
            props: { label: "B" },
            id: "b",
        },
        { op: "update", id: "a", props: { label: "A2" } },
    ];
    const bad = { op: "update", id: "missing", props: { label: "Z" } };
    for (let index = 0; index <= valid.length; index += 1) {
        const batch = [...valid.slice(0, index), bad, ...valid.slice(index)];
        const outcome = applyBatch(source, batch, { catalog: definitions });
        expect(outcome.document).toBe(source);
        expect(outcome.result).toEqual({
            ok: false,
            operation: index,
            reason: 'Node "missing" was not found',
        });
    }
    expect(JSON.parse(JSON.stringify(valid))).toEqual(valid);
});

test("unknown Props, wrong types, and a bad Batch are named", () => {
    const source = page();
    const definitions = catalog();
    const withTier = applyBatch(
        source,
        [
            {
                op: "add",
                parent: "n1",
                index: 0,
                type: "PricingTier",
                id: "tier",
            },
            {
                op: "add",
                parent: "n1",
                index: 1,
                type: "Button",
                props: { label: "Save" },
                id: "button",
            },
            {
                op: "add",
                parent: "n1",
                index: 2,
                type: "Heading",
                props: { tone: "calm", text: "Hello" },
                id: "heading",
            },
        ],
        { catalog: definitions },
    );
    expect(withTier.result.ok).toBe(true);
    const document = withTier.document;
    expect(
        applyBatch(
            document,
            [{ op: "update", id: "tier", props: { highlighted: "yes" } }],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: 'PricingTier.highlighted expects boolean, received "yes"',
    });
    expect(
        applyBatch(
            document,
            [{ op: "update", id: "button", props: { extra: true } }],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: "Button.extra is not a Prop",
    });
    expect(
        applyBatch(
            document,
            [{ op: "update", id: "button", props: { variant: "huge" } }],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: 'Button.variant expects primary|outline, received "huge"',
    });
    expect(
        applyBatch(
            document,
            [{ op: "update", id: "button", props: { label: 1 } }],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: "Button.label expects string, received 1",
    });
    expect(
        applyBatch(
            document,
            [{ op: "update", id: "button", props: { tags: "no" } }],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: 'Button.tags expects string[], received "no"',
    });
    expect(
        applyBatch(
            document,
            [{ op: "update", id: "button", props: { tags: [1] } }],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: "Button.tags expects string[], received [1]",
    });
    const circular: Record<string, unknown> = {};
    circular["self"] = circular;
    expect(
        applyBatch(
            document,
            [{ op: "update", id: "button", props: { label: circular } }],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: "Button.label expects string, received an unsupported value",
    });
    expect(
        applyBatch(
            document,
            [
                {
                    op: "update",
                    id: "button",
                    props: { label: () => undefined },
                },
            ],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: "Button.label expects string, received an unsupported value",
    });
    expect(
        applyBatch(
            document,
            [{ op: "update", id: "heading", props: { text: "" } }],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: "Heading needs an accessible name",
    });
    expect(
        applyBatch(
            document,
            [{ op: "update", id: "heading", props: { tone: "other" } }],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: 'Heading.tone expects calm, received "other"',
    });
    expect(
        applyBatch(document, { op: "add" }, { catalog: definitions }).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: "a Batch must be a list of Operations",
    });
});

test("indexes, ids, parents, and containers are checked before anything changes", () => {
    const source = page();
    const definitions = catalog();
    const cases = [
        {
            batch: [null],
            reason: "operation is not add, update, remove, move, or setStyle",
        },
        {
            batch: [{ op: "paint", id: "n1" }],
            reason: "operation is not add, update, remove, move, or setStyle",
        },
        {
            batch: [{ op: "add", index: 0, type: "Button" }],
            reason: "add needs a parent Node id",
        },
        {
            batch: [{ op: "add", parent: "missing", index: 0, type: "Button" }],
            reason: 'Node "missing" was not found',
        },
        {
            batch: [{ op: "add", parent: "n1", index: 0 }],
            reason: "add needs a Component type",
        },
        {
            batch: [{ op: "add", parent: "n1", index: 0, type: "Nope" }],
            reason: 'Component "Nope" is not defined',
        },
        {
            batch: [{ op: "add", parent: "n1", index: 1.5, type: "Stack" }],
            reason: "index must be a whole number from 0",
        },
        {
            batch: [{ op: "add", parent: "n1", index: 4, type: "Stack" }],
            reason: "index 4 is outside 0..0",
        },
        {
            batch: [{ op: "add", parent: "n1", index: 0, type: "Note" }],
            reason: "Stack cannot contain Note",
        },
        {
            batch: [
                {
                    op: "add",
                    parent: "n1",
                    index: 0,
                    type: "Button",
                    props: [],
                },
            ],
            reason: "props must be an object",
        },
        {
            batch: [{ op: "add", parent: "n1", index: 0, type: "Gap" }],
            reason: "Gap.missing is required",
        },
        {
            batch: [
                {
                    op: "add",
                    parent: "n1",
                    index: 0,
                    type: "Heading",
                    props: { text: "Hello" },
                },
            ],
            reason: "Heading.tone is required",
        },
        {
            batch: [
                {
                    op: "add",
                    parent: "n1",
                    index: 0,
                    type: "Button",
                    id: "n1",
                    props: { label: "Save" },
                },
            ],
            reason: 'Node id "n1" already exists',
        },
        {
            batch: [
                {
                    op: "add",
                    parent: "n1",
                    index: 0,
                    type: "Button",
                    id: "bad id",
                    props: { label: "Save" },
                },
            ],
            reason: 'Node id "bad id" is not allowed',
        },
        {
            batch: [
                {
                    op: "add",
                    parent: "n1",
                    index: 0,
                    type: "Stack",
                    id: () => undefined,
                },
            ],
            reason: "Node id an unsupported value is not allowed",
        },
        {
            batch: [{ op: "update", props: { label: "Save" } }],
            reason: "update needs a Node id",
        },
        {
            batch: [{ op: "update", id: "n1", props: [] }],
            reason: "props must be an object",
        },
        {
            batch: [{ op: "update", id: "n1", props: {} }],
            reason: "update needs at least one Prop",
        },
        {
            batch: [{ op: "remove" }],
            reason: "remove needs a Node id",
        },
        {
            batch: [{ op: "remove", id: "n1" }],
            reason: "the root Node cannot be removed",
        },
        {
            batch: [{ op: "remove", id: "missing" }],
            reason: 'Node "missing" was not found',
        },
    ];
    for (const entry of cases) {
        const outcome = applyBatch(source, entry.batch, {
            catalog: definitions,
        });
        expect(outcome.document).toBe(source);
        expect(outcome.result).toEqual({
            ok: false,
            operation: 0,
            reason: entry.reason,
        });
    }
    const generated = applyBatch(
        source,
        [{ op: "add", parent: "n1", index: 0, type: "Stack" }],
        { catalog: definitions, generateId: () => "n1" },
    );
    expect(generated.result).toEqual({
        ok: false,
        operation: 0,
        reason: "the id generator did not return a new Node id",
    });
    const circled: Record<string, unknown> = {};
    circled["self"] = circled;
    expect(
        applyBatch(
            source,
            [
                {
                    op: "add",
                    parent: "n1",
                    index: 0,
                    type: "Stack",
                    id: circled,
                },
            ],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: "Node id an unsupported value is not allowed",
    });
});

test("a container that is not in the catalog cannot take a child", () => {
    const source = page();
    const definitions = catalog();
    const framed = applyBatch(
        source,
        [
            {
                op: "add",
                parent: "n1",
                index: 0,
                type: "Frame",
                id: "frame",
            },
            {
                op: "add",
                parent: "frame",
                index: 0,
                type: "Button",
                props: { label: "Save" },
            },
        ],
        { catalog: definitions },
    );
    expect(framed.result).toEqual({
        ok: false,
        operation: 1,
        reason: "Frame cannot contain Button",
    });
    const root = source.nodes["n1"];
    if (root === undefined) throw new Error("missing root");
    const ghost: PageDocument = {
        root: source.root,
        nodes: { n1: { ...root, type: "Ghost" } },
    };
    expect(
        applyBatch(
            ghost,
            [{ op: "add", parent: "n1", index: 0, type: "Stack" }],
            { catalog: definitions },
        ).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: 'Component "Ghost" is not defined',
    });
    expect(
        applyBatch(source, [], { catalog: definitions }).document.nodes["n1"]
            ?.type,
    ).toBe("Stack");
    expect(
        applyBatch({ root: "missing", nodes: {} } as PageDocument, [], {
            catalog: definitions,
        }).result,
    ).toEqual({
        ok: false,
        operation: 0,
        reason: "the Page document is not valid",
    });
});

test("creating a Button copies Props and fills defaults", () => {
    const props = { label: "Save" };
    const button = createPageDocument({
        type: "Button",
        props,
        catalog: catalog(),
        generateId: () => "root",
    });
    props.label = "Changed";
    expect(button.nodes["root"]?.props).toEqual({
        label: "Save",
        disabled: false,
        variant: "primary",
    });
    expect(() =>
        createPageDocument({
            type: "Button",
            props: { label: "" },
            catalog: catalog(),
        }),
    ).toThrow("Button needs an accessible name");
});

test("the default id generator skips ids that are not n numbers", () => {
    const source = createPageDocument({
        type: "Stack",
        catalog: catalog(),
        generateId: () => "root",
    });
    const seeded = applyBatch(
        source,
        [{ op: "add", parent: "root", index: 0, type: "Stack", id: "n3" }],
        { catalog: catalog() },
    );
    const outcome = applyBatch(
        seeded.document,
        [{ op: "add", parent: "root", index: 1, type: "Stack" }],
        { catalog: catalog() },
    );
    expect(outcome.result.ok).toBe(true);
    expect(outcome.document.nodes["n4"]?.type).toBe("Stack");
});

test("a repeated Prop is listed once, and a Button may contain a Dialog", () => {
    const source = page();
    const definitions = catalog();
    const outcome = applyBatch(
        source,
        [
            {
                op: "add",
                parent: "n1",
                index: 0,
                type: "Button",
                props: { label: "Open" },
                id: "open",
            },
            {
                op: "add",
                parent: "open",
                index: 0,
                type: "Dialog",
                props: { title: "Confirm" },
                id: "ask",
            },
            { op: "update", id: "open", props: { label: "Opened" } },
            {
                op: "update",
                id: "open",
                props: { label: "Again", disabled: true },
            },
        ],
        { catalog: definitions },
    );
    expect(outcome.result).toEqual({
        ok: true,
        changed: {
            open: ["label", "disabled", "variant"],
            ask: ["title"],
        },
        warnings: [],
    });
    const stack = definitions.components["Stack"];
    if (stack === undefined) throw new Error("missing Stack");
    const lost = applyBatch(
        outcome.document,
        [{ op: "update", id: "ask", props: { title: "x" } }],
        { catalog: { components: { Stack: stack }, children: {} } },
    );
    expect(lost.result).toEqual({
        ok: false,
        operation: 0,
        reason: 'Component "Dialog" is not defined',
    });
});
