import { expect, test } from "vitest";
import { createChangePipeline } from "./change-pipeline.js";
import { press } from "./press.js";

test("importing Press does no work, and the server binding has attributes only", () => {
    expect(press.reads).toEqual(["pending"]);
    expect(press.changes).toEqual(["pending"]);
    const bindings = press({
        pipeline: createChangePipeline({ pending: false }),
        onPress(): void {
            return undefined;
        },
        busyAnnouncement: "Busy",
    });
    expect(bindings.listeners).toEqual({});
    expect(bindings.attributes).toEqual({ role: "button", tabindex: "0" });
});

test("disabled and focusable-when-disabled set the server attributes", () => {
    const base = {
        pipeline: createChangePipeline({ pending: false }),
        onPress(): void {
            return undefined;
        },
        busyAnnouncement: "Busy",
    };
    expect(press({ ...base, disabled: true }).attributes).toEqual({
        role: "button",
        tabindex: "-1",
        "aria-disabled": "true",
    });
    expect(
        press({ ...base, disabled: true, focusableWhenDisabled: true })
            .attributes,
    ).toEqual({
        role: "button",
        tabindex: "0",
        "aria-disabled": "true",
    });
    expect(
        press({ ...base, nativeButton: true, disabled: true }).attributes,
    ).toEqual({
        "aria-disabled": "true",
        disabled: "true",
    });
    expect(
        press({
            ...base,
            nativeButton: true,
            disabled: true,
            focusableWhenDisabled: true,
        }).attributes,
    ).toEqual({ "aria-disabled": "true" });
    expect(press({ ...base, nativeButton: true }).attributes).toEqual({});
});
