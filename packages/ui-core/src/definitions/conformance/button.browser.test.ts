import { expect, test } from "vitest";
import { defineComponent } from "../define-component.js";
import type { ComponentInput } from "../definition-types.js";

function buttonInput(): ComponentInput {
    return {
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
    };
}

function run(root: ParentNode) {
    return defineComponent(buttonInput()).conformance.run(root);
}

test("a Button with no accessible name is reported", () => {
    const unnamed = document.createElement("button");
    const labelled = document.createElement("button");
    labelled.setAttribute("aria-label", "  Save  ");
    labelled.textContent = "Ignored";
    const named = document.createElement("button");
    named.textContent = "  Save  ";
    const byId = document.createElement("button");
    byId.setAttribute("aria-labelledby", "missing title");
    const title = document.createElement("span");
    title.id = "title";
    title.textContent = "Title";
    document.body.append(unnamed, labelled, named, byId, title);
    try {
        const nameless = document.createElement("button");
        Object.defineProperty(nameless, "textContent", { get: () => null });
        document.body.append(nameless);
        expect(run(nameless)).toEqual([
            {
                code: "missing-name",
                message: "Button: an accessible name is required.",
            },
        ]);
        nameless.remove();
        expect(run(unnamed)).toEqual([
            {
                code: "missing-name",
                message: "Button: an accessible name is required.",
            },
        ]);
        expect(run(labelled)).toEqual([]);
        expect(run(named)).toEqual([]);
        expect(run(byId)).toEqual([]);
        const spaced = document.createElement("button");
        spaced.setAttribute("aria-label", "   ");
        spaced.textContent = "Save";
        const blankIds = document.createElement("button");
        blankIds.setAttribute("aria-labelledby", "  ");
        blankIds.textContent = "Save";
        document.body.append(spaced, blankIds);
        expect(run(spaced)).toEqual([]);
        expect(run(blankIds)).toEqual([]);
        spaced.remove();
        blankIds.remove();
    } finally {
        unnamed.remove();
        labelled.remove();
        named.remove();
        byId.remove();
        title.remove();
    }
});

test("role, disabled state, and keyboard reach are checked", () => {
    const host = document.createElement("div");
    const link = document.createElement("div");
    link.setAttribute("role", "link");
    const emptyRole = document.createElement("div");
    emptyRole.setAttribute("role", "");
    const blank = document.createElement("div");
    const custom = document.createElement("span");
    custom.setAttribute("role", "button");
    custom.textContent = "Go";
    custom.tabIndex = 0;
    const hidden = document.createElement("input");
    hidden.type = "hidden";
    hidden.setAttribute("role", "button");
    hidden.setAttribute("aria-label", "Hidden");
    const field = document.createElement("input");
    field.type = "button";
    field.setAttribute("role", "button");
    field.setAttribute("aria-label", "Go");
    const disabled = document.createElement("button");
    disabled.textContent = "Wait";
    disabled.disabled = true;
    const busy = document.createElement("button");
    busy.textContent = "Wait";
    busy.setAttribute("aria-disabled", "true");
    const off = document.createElement("button");
    off.textContent = "Wait";
    off.setAttribute("aria-disabled", "false");
    const bad = document.createElement("button");
    bad.textContent = "Wait";
    bad.setAttribute("aria-disabled", "yes");
    const skipped = document.createElement("span");
    skipped.setAttribute("role", "button");
    skipped.textContent = "Go";
    skipped.tabIndex = -1;
    const reached = document.createElement("span");
    reached.setAttribute("role", "button");
    reached.textContent = "Go";
    reached.tabIndex = 0;
    host.append(link);
    document.body.append(
        host,
        emptyRole,
        blank,
        custom,
        hidden,
        field,
        disabled,
        busy,
        off,
        bad,
        skipped,
        reached,
    );
    try {
        expect(run(host)[0]?.code).toBe("wrong-role");
        expect(run(emptyRole)[0]?.code).toBe("missing-control");
        expect(run(blank)[0]?.code).toBe("missing-control");
        expect(run(custom)).toEqual([]);
        expect(run(hidden)[0]?.code).toBe("not-keyboard");
        expect(run(field)).toEqual([]);
        expect(run(disabled)).toEqual([]);
        expect(run(busy)).toEqual([]);
        expect(run(off)).toEqual([]);
        expect(run(bad)[0]?.code).toBe("bad-state");
        expect(run(skipped)[0]?.code).toBe("not-keyboard");
        expect(run(reached)).toEqual([]);
        const fragment = document.createDocumentFragment();
        const inside = document.createElement("button");
        inside.textContent = "Save";
        fragment.append(inside);
        expect(run(fragment)).toEqual([]);
        expect(run(document.createDocumentFragment())[0]?.code).toBe(
            "missing-control",
        );
    } finally {
        host.remove();
        emptyRole.remove();
        blank.remove();
        custom.remove();
        hidden.remove();
        field.remove();
        disabled.remove();
        busy.remove();
        off.remove();
        bad.remove();
        skipped.remove();
        reached.remove();
    }
});

test("a control can miss its name and its keyboard path together", () => {
    const control = document.createElement("span");
    control.setAttribute("role", "button");
    control.setAttribute("aria-disabled", "yes");
    const findings = run(control).map((finding) => finding.code);
    expect(findings).toEqual(["missing-name", "bad-state", "not-keyboard"]);
});
