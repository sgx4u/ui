import { expect, test } from "vitest";
import { defineComponent } from "../define-component.js";
import { DefinitionError } from "../definition-error.js";
import type { ComponentInput } from "../definition-types.js";
import { changeBlock } from "./change-block.js";
import { expandBlock } from "./expand-block.js";

function noticeInput(patch?: Partial<ComponentInput>): ComponentInput {
    return {
        name: "Notice",
        description: "A short notice.",
        pattern: "block",
        parts: [{ name: "root", element: "section" }],
        props: [
            { name: "title", type: "text", required: true },
            { name: "loud", type: "boolean", default: false },
            {
                name: "tone",
                type: "enum",
                values: ["calm", "loud"],
                default: "calm",
            },
            { name: "tags", type: "text-list" },
        ],
        variants: [],
        recipe: { variants: {} },
        behaviors: [],
        markup: {
            id: "stack",
            type: "Stack",
            props: {},
            children: [
                {
                    id: "heading",
                    type: "Heading",
                    exposed: true,
                    props: {
                        text: { from: "title" },
                        badge: { fixed: "New" },
                    },
                    children: [],
                },
                {
                    id: "note",
                    type: "Text",
                    props: {
                        text: { fixed: "Always" },
                        flag: { fixed: true },
                        tags: { fixed: ["a"] },
                    },
                    children: [],
                },
            ],
        },
        ...patch,
    };
}

function notice() {
    return defineComponent(noticeInput());
}

test("a Block expands its Props into inner Nodes and generates the card", () => {
    const defined = notice();
    expect(defined.pattern).toBe("block");
    expect(defined.actions).toEqual([]);
    expect(defined.conformance.pattern).toBe("block");
    expect(defined.conformance.run(documentStub())).toEqual([]);
    expect(defined.agentCard).toBe(
        "Notice: props title:text loud:bool tone:calm|loud tags:text[]",
    );
    expect(defined.schema).toEqual({
        $schema: "https://json-schema.org/draft/2020-12/schema",
        type: "object",
        additionalProperties: false,
        required: ["title"],
        properties: {
            title: { type: "string" },
            loud: { type: "boolean", default: false },
            tone: { type: "string", enum: ["calm", "loud"], default: "calm" },
            tags: { type: "array", items: { type: "string" } },
        },
    });
    expect(expandBlock(defined, { title: "Hello" })).toEqual({
        id: "stack",
        type: "Stack",
        props: {},
        children: [
            {
                id: "heading",
                type: "Heading",
                props: { text: "Hello", badge: "New" },
                children: [],
            },
            {
                id: "note",
                type: "Text",
                props: { text: "Always", flag: true, tags: ["a"] },
                children: [],
            },
        ],
    });
    const filled = expandBlock(defined, {
        title: "Hello",
        loud: true,
        tone: "loud",
        tags: ["one"],
    });
    expect(filled.children[0]?.props["text"]).toBe("Hello");
});

test("inner Nodes change only through Props the Block exposes", () => {
    const defined = notice();
    const props = { title: "Hello" };
    const renamed = changeBlock(defined, props, {
        op: "set",
        prop: "title",
        value: "Next",
    });
    expect(renamed.ok).toBe(true);
    if (!renamed.ok) return;
    expect(renamed.props["title"]).toBe("Next");
    expect(renamed.nodes.children[0]?.props["text"]).toBe("Next");
    expect(props).toEqual({ title: "Hello" });

    const throughNode = changeBlock(defined, props, {
        op: "set-node",
        id: "heading",
        prop: "text",
        value: "Via node",
    });
    expect(throughNode.ok).toBe(true);
    if (!throughNode.ok) return;
    expect(throughNode.nodes.children[0]?.props["text"]).toBe("Via node");

    const rejected = [
        {
            edit: { op: "set-node", id: "note", prop: "text", value: "No" },
            reason: 'the Block does not expose Node "note"',
        },
        {
            edit: {
                op: "set-node",
                id: "heading",
                prop: "badge",
                value: "Old",
            },
            reason: 'Node "heading" does not expose "badge"',
        },
        {
            edit: { op: "remove", id: "heading" },
            reason: "an inner Node cannot be removed",
        },
        {
            edit: { op: "add", parent: "stack" },
            reason: "an inner Node cannot be added",
        },
        {
            edit: { op: "set", prop: "extra", value: "x" },
            reason: 'Prop "extra" is not declared.',
        },
        {
            edit: { op: "set", prop: "title", value: 1 },
            reason: 'Component "Notice" Prop "title" expects text, received 1.',
        },
        {
            edit: { op: "set-node", id: "missing", prop: "text", value: "x" },
            reason: 'Node "missing" was not found',
        },
    ];
    for (const item of rejected) {
        const outcome = changeBlock(defined, props, item.edit);
        expect(outcome).toEqual({ ok: false, reason: item.reason });
    }
});

test("a Block rejects markup and Props it cannot expand", () => {
    const defined = notice();
    const badProps: { readonly props: unknown; readonly detail: string }[] = [
        { props: null, detail: "Props must be an object." },
        { props: [], detail: "Props must be an object." },
        { props: {}, detail: 'Prop "title" is required.' },
        {
            props: { title: "Hello", extra: true },
            detail: 'Prop "extra" is not declared.',
        },
        {
            props: { title: 1 },
            detail: 'Prop "title" expects text, received 1.',
        },
        {
            props: { title: "Hello", loud: "yes" },
            detail: 'Prop "loud" expects a boolean, received "yes".',
        },
        {
            props: { title: "Hello", tone: "other" },
            detail: 'Prop "tone" expects calm|loud, received "other".',
        },
        {
            props: { title: "Hello", tags: "one" },
            detail: 'Prop "tags" expects a list of text, received "one".',
        },
        {
            props: { title: "Hello", tags: ["one", 2] },
            detail: 'Prop "tags" expects a list of text, received ["one",2].',
        },
    ];
    for (const item of badProps) {
        expect(() => expandBlock(defined, item.props)).toThrow(
            `Component "Notice" ${item.detail}`,
        );
    }
    const circular: { self?: unknown } = {};
    circular.self = circular;
    expect(() => expandBlock(defined, { title: circular })).toThrow(
        "an unsupported value",
    );
    expect(() => expandBlock(defined, { title: () => "x" })).toThrow(
        "an unsupported value",
    );

    const button = defineComponent({
        ...noticeInput(),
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
        props: [{ name: "label", type: "text", required: true }],
        variants: [],
        recipe: { variants: {} },
        behaviors: ["press"],
        markup: undefined,
    });
    expect(() => expandBlock(button, { label: "Save" })).toThrow(
        'Component "Button" is not a Block.',
    );
    expect(
        changeBlock(
            button,
            { label: "Save" },
            { op: "set", prop: "label", value: "Next" },
        ),
    ).toEqual({
        ok: false,
        reason: 'Component "Button" is not a Block.',
    });
});

test("defineComponent rejects a Block that is not a tree of mapped Nodes", () => {
    const cases: { readonly markup: unknown; readonly detail: string }[] = [
        { markup: undefined, detail: "a Block needs markup." },
        { markup: null, detail: "markup must be a tree of Nodes." },
        { markup: [], detail: "markup must be a tree of Nodes." },
        {
            markup: { id: "Bad", type: "Stack", props: {} },
            detail: "a markup Node id must start with a lower-case letter.",
        },
        {
            markup: {
                id: "stack",
                type: "Stack",
                props: {},
                children: [{ id: "stack", type: "Stack", props: {} }],
            },
            detail: 'markup Node id "stack" is repeated.',
        },
        {
            markup: { id: "stack", type: "stack", props: {} },
            detail: 'markup Node "stack" needs a type that starts with a capital letter.',
        },
        {
            markup: { id: "stack", type: "Stack", props: [] },
            detail: 'markup Node "stack" props must be an object.',
        },
        {
            markup: { id: "stack", type: "Stack", props: { text: null } },
            detail: 'markup Node "stack" prop "text" needs a fixed value or a Prop name.',
        },
        {
            markup: {
                id: "stack",
                type: "Stack",
                props: { text: { from: "title", fixed: "x" } },
            },
            detail: 'markup Node "stack" prop "text" needs a fixed value or a Prop name.',
        },
        {
            markup: {
                id: "stack",
                type: "Stack",
                props: { text: { from: "missing" } },
            },
            detail: 'markup Node "stack" maps "text" from "missing", which is not a Prop.',
        },
        {
            markup: {
                id: "stack",
                type: "Stack",
                props: { text: { from: 1 } },
            },
            detail: 'markup Node "stack" maps "text" from "1", which is not a Prop.',
        },
        {
            markup: {
                id: "stack",
                type: "Stack",
                props: { text: { fixed: 1 } },
            },
            detail: 'markup Node "stack" prop "text" has a fixed value that is not text, a boolean, or a list of text.',
        },
        {
            markup: {
                id: "stack",
                type: "Stack",
                props: { text: { fixed: ["a", 1] } },
            },
            detail: 'markup Node "stack" prop "text" has a fixed value that is not text, a boolean, or a list of text.',
        },
        {
            markup: {
                id: "stack",
                type: "Stack",
                props: { text: { fixed: {} } },
            },
            detail: 'markup Node "stack" prop "text" has a fixed value that is not text, a boolean, or a list of text.',
        },
        {
            markup: {
                id: "stack",
                type: "Stack",
                exposed: true,
                props: { text: { fixed: "Always" } },
            },
            detail: 'markup Node "stack" is exposed and has no Prop mapping.',
        },
        {
            markup: { id: "stack", type: "Stack", props: {}, children: {} },
            detail: 'markup Node "stack" children must be a list.',
        },
    ];
    for (const item of cases) {
        expect(() =>
            defineComponent(noticeInput({ markup: item.markup as never })),
        ).toThrow(`Component "Notice" ${item.detail}`);
    }

    const noChildren = defineComponent(
        noticeInput({
            markup: {
                id: "stack",
                type: "Stack",
                props: { text: { from: "title" } },
            },
        }),
    );
    expect(noChildren.markup?.children).toEqual([]);

    const emptyParts = defineComponent(noticeInput({ parts: [] }));
    expect(emptyParts.parts).toEqual([]);

    expect(() =>
        defineComponent(
            noticeInput({
                pattern: "button",
                parts: [
                    {
                        name: "root",
                        element: "button",
                        role: "button",
                        nameRequired: true,
                    },
                ],
                props: [{ name: "label", type: "text", required: true }],
                behaviors: ["press"],
            }),
        ),
    ).toThrow(DefinitionError);
    expect(() =>
        defineComponent(
            noticeInput({
                pattern: "button",
                parts: [
                    {
                        name: "root",
                        element: "button",
                        role: "button",
                        nameRequired: true,
                    },
                ],
                props: [{ name: "label", type: "text", required: true }],
                behaviors: ["press"],
            }),
        ),
    ).toThrow("markup is only for a Block.");
});

test("a Block edit names what it was given", () => {
    const defined = notice();
    expect(changeBlock(defined, { title: "Hello" }, null)).toEqual({
        ok: false,
        reason: "a Block edit must be an object",
    });
    expect(changeBlock(defined, { title: "Hello" }, [])).toEqual({
        ok: false,
        reason: "a Block edit must be an object",
    });
    expect(changeBlock(defined, { title: "Hello" }, { op: "paint" })).toEqual({
        ok: false,
        reason: "a Block edit must set a Prop, set an exposed Node, add, or remove",
    });
    expect(changeBlock(defined, { title: "Hello" }, { op: "set" })).toEqual({
        ok: false,
        reason: "set needs a Prop name",
    });
    expect(
        changeBlock(
            defined,
            { title: "Hello" },
            { op: "set-node", prop: "text" },
        ),
    ).toEqual({ ok: false, reason: "set-node needs a Node id" });
    expect(
        changeBlock(
            defined,
            { title: "Hello" },
            { op: "set-node", id: "heading" },
        ),
    ).toEqual({ ok: false, reason: "set-node needs a Prop name" });
    expect(
        changeBlock(defined, null, { op: "set", prop: "title", value: "x" }),
    ).toEqual({
        ok: false,
        reason: 'Component "Notice" Props must be an object.',
    });
});

function documentStub(): ParentNode {
    return { querySelector: () => null } as unknown as ParentNode;
}
