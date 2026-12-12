import { expect, test } from "vitest";
import {
    applyJsonPatch,
    compileRemove,
    compileUpdate,
    inversePatches,
} from "./operations.js";
import type { MutableDocument } from "./page-document.js";

function document(): MutableDocument {
    return {
        root: "n1",
        nodes: {
            n1: { id: "n1", type: "Stack", props: {}, children: ["n2"] },
            n2: {
                id: "n2",
                type: "Stack",
                props: { label: "Save" },
                children: ["n2"],
            },
        },
    };
}

test("JSON Patch escapes, appends, and replaces", () => {
    const page = document();
    applyJsonPatch(page, [
        {
            op: "add",
            path: "/nodes/a~1b",
            value: { id: "a/b", type: "Stack", props: {}, children: [] },
        },
        {
            op: "add",
            path: "/nodes/a~0b",
            value: { id: "a~b", type: "Stack", props: {}, children: [] },
        },
        { op: "add", path: "/nodes/n1/children/-", value: "a/b" },
        { op: "replace", path: "/nodes/n2/props/label", value: "Next" },
        { op: "replace", path: "/nodes/n1/children/0", value: "a~b" },
        { op: "remove", path: "/nodes/n1/children/1" },
    ]);
    expect(page.nodes["a/b"]?.id).toBe("a/b");
    expect(page.nodes["a~b"]?.id).toBe("a~b");
    expect(page.nodes["n1"]?.children).toEqual(["a~b"]);
    expect(page.nodes["n2"]?.props["label"]).toBe("Next");
});

test("a JSON Patch path that is not in the document throws", () => {
    const page = document();
    expect(() =>
        applyJsonPatch(page, [{ op: "add", path: "nodes/n1", value: 1 }]),
    ).toThrow('JSON Patch path "nodes/n1" must start with /.');
    expect(() =>
        applyJsonPatch(page, [
            { op: "replace", path: "/nodes/n2/props/missing", value: 1 },
        ]),
    ).toThrow("does not exist");
    expect(() =>
        applyJsonPatch(page, [{ op: "remove", path: "/missing" }]),
    ).toThrow("does not exist");
    expect(() =>
        applyJsonPatch(page, [
            { op: "add", path: "/nodes/n1/children/01", value: "x" },
        ]),
    ).toThrow("does not exist");
    expect(() =>
        applyJsonPatch(page, [{ op: "remove", path: "/nodes/n1/children/9" }]),
    ).toThrow("does not exist");
    expect(() =>
        applyJsonPatch(page, [
            { op: "add", path: "/nodes/n1/missing/0", value: 1 },
        ]),
    ).toThrow("does not exist");
    expect(() =>
        applyJsonPatch(page, [
            { op: "remove", path: "/nodes/n2/props/label/extra" },
        ]),
    ).toThrow("does not exist");
    expect(() =>
        applyJsonPatch(page, [
            { op: "remove", path: "/nodes/n2/props/label/extra/more" },
        ]),
    ).toThrow("does not exist");
    expect(() =>
        applyJsonPatch(page, [
            { op: "remove", path: "/nodes/n1/children/9/extra" },
        ]),
    ).toThrow("does not exist");
    applyJsonPatch(page, [
        { op: "add", path: "/nodes/n1/children/0", value: { name: "x" } },
    ]);
    applyJsonPatch(page, [
        { op: "replace", path: "/nodes/n1/children/0/name", value: "y" },
    ]);
    expect(page.nodes["n1"]?.children[0]).toEqual({ name: "y" });
});

test("compile helpers tolerate a missing Node", () => {
    const page = document();
    expect(compileUpdate(page, "gone", { label: "Save" })).toEqual([]);
    expect(compileRemove(page, "gone")).toEqual([
        { op: "remove", path: "/nodes/gone" },
    ]);
    expect(compileRemove(page, "n2")[0]).toEqual({
        op: "remove",
        path: "/nodes/n1/children/0",
    });
});

test("the inverse of an array replace restores the old slot", () => {
    const page = document();
    const before = structuredClone(page);
    const patches = [
        { op: "replace" as const, path: "/nodes/n1/children/0", value: "n9" },
    ];
    const inverse = inversePatches(page, patches);
    applyJsonPatch(page, patches);
    applyJsonPatch(page, inverse);
    expect(page).toEqual(before);
});
