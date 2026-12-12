import { expect, test } from "vitest";
import type { JsonSchema } from "../definitions/definition-types.js";
import { createPageDocument, pageDocumentProblem } from "./page-document.js";
import type { PageCatalog, PageDocument, PageNode } from "./page-document.js";

const schema: JsonSchema = {
    $schema: "https://json-schema.org/draft/2020-12/schema",
    type: "object",
    properties: {},
    required: [],
    additionalProperties: false,
};

const catalog: PageCatalog = {
    components: {
        Stack: {
            name: "Stack",
            pattern: "group",
            parts: [{}],
            schema,
        },
    },
    children: { Stack: ["Stack"] },
};

function node(id: string, patch?: Partial<PageNode>): PageNode {
    return {
        id,
        type: "Stack",
        props: {},
        children: [],
        ...patch,
    };
}

test("the default id generator counts n ids already in the document", () => {
    const page = createPageDocument({ type: "Stack", catalog });
    expect(page).toEqual({
        root: "n1",
        nodes: {
            n1: { id: "n1", type: "Stack", props: {}, children: [] },
        },
    });
    expect(JSON.parse(JSON.stringify(page))).toEqual(page);
});

test("an unknown Component or a bad id generator is rejected", () => {
    expect(() => createPageDocument({ type: "Missing", catalog })).toThrow(
        'Component "Missing" is not defined',
    );
    expect(() =>
        createPageDocument({
            type: "Stack",
            catalog,
            generateId: () => "n1 n2",
        }),
    ).toThrow("the id generator did not return a new Node id");
});

test.each([
    { name: "a root that is not an id", document: { root: 1, nodes: {} } },
    { name: "nodes that are null", document: { root: "n1", nodes: null } },
    { name: "nodes that are a number", document: { root: "n1", nodes: 1 } },
    { name: "nodes that are a list", document: { root: "n1", nodes: [] } },
    { name: "a missing root", document: { root: "n1", nodes: {} } },
    {
        name: "a null Node",
        document: { root: "n1", nodes: { n1: null } },
    },
    {
        name: "a Node that is a number",
        document: { root: "n1", nodes: { n1: 1 } },
    },
    {
        name: "a Node that is a list",
        document: { root: "n1", nodes: { n1: [] } },
    },
    {
        name: "a Node id that does not match its key",
        document: { root: "n1", nodes: { n1: node("other") } },
    },
    {
        name: "a Node type that is not text",
        document: {
            root: "n1",
            nodes: { n1: { ...node("n1"), type: 1 } },
        },
    },
    {
        name: "props that are null",
        document: {
            root: "n1",
            nodes: { n1: { ...node("n1"), props: null } },
        },
    },
    {
        name: "props that are a number",
        document: {
            root: "n1",
            nodes: { n1: { ...node("n1"), props: 1 } },
        },
    },
    {
        name: "props that are a list",
        document: {
            root: "n1",
            nodes: { n1: { ...node("n1"), props: [] } },
        },
    },
    {
        name: "children that are not a list",
        document: {
            root: "n1",
            nodes: { n1: { ...node("n1"), children: "n2" } },
        },
    },
    {
        name: "a child that is not an id",
        document: {
            root: "n1",
            nodes: { n1: { ...node("n1"), children: [1] } },
        },
    },
    {
        name: "a child that is not in the document",
        document: {
            root: "n1",
            nodes: { n1: { ...node("n1"), children: ["n2"] } },
        },
    },
    {
        name: "a style that is not an object",
        document: {
            root: "n1",
            nodes: { n1: { ...node("n1"), style: null } },
        },
    },
    {
        name: "a style that is a list",
        document: {
            root: "n1",
            nodes: { n1: { ...node("n1"), style: [] } },
        },
    },
    {
        name: "a style value that is not a string",
        document: {
            root: "n1",
            nodes: { n1: { ...node("n1"), style: { gap: 1 } } },
        },
    },
])("$name is not a Page document", ({ document }) => {
    expect(pageDocumentProblem(document as PageDocument)).toBe(
        "the Page document is not valid",
    );
});

test("a tree of Nodes is a Page document", () => {
    const page: PageDocument = {
        root: "n1",
        nodes: {
            n1: { ...node("n1"), children: ["n2"] },
            n2: { ...node("n2"), style: { gap: "space.4" } },
        },
    };
    expect(pageDocumentProblem(page)).toBeUndefined();
});
