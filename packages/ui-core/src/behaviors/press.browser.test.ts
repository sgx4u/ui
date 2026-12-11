import { expect, test, vi } from "vitest";
import { createChangePipeline } from "./change-pipeline.js";
import { press } from "./press.js";
import type { PressInput } from "./press.js";

function bind(element: HTMLElement, input: PressInput): void {
    const bindings = press(input);
    for (const [name, value] of Object.entries(bindings.attributes)) {
        element.setAttribute(name, value);
    }
    for (const [type, listener] of Object.entries(bindings.listeners)) {
        element.addEventListener(type, listener);
    }
}

function pointerUp(element: HTMLElement, pointerType: string): void {
    element.dispatchEvent(
        new PointerEvent("pointerup", { bubbles: true, pointerType }),
    );
}

function key(
    element: HTMLElement,
    type: "keydown" | "keyup",
    keyName: string,
    repeat = false,
): void {
    const event = new KeyboardEvent(type, {
        bubbles: true,
        cancelable: true,
        key: keyName,
        repeat,
    });
    element.dispatchEvent(event);
}

test("Press activates once for click, touch, Enter, and Space", () => {
    const buttonPresses: string[] = [];
    const button = document.createElement("button");
    bind(button, {
        pipeline: createChangePipeline({ pending: false }),
        nativeButton: true,
        busyAnnouncement: "Busy",
        onPress(): void {
            buttonPresses.push("press");
        },
    });
    key(button, "keydown", "Enter");
    key(button, "keyup", " ");
    button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(buttonPresses).toEqual(["press"]);

    const plainPresses: string[] = [];
    const plain = document.createElement("div");
    bind(plain, {
        pipeline: createChangePipeline({ pending: false }),
        busyAnnouncement: "Busy",
        onPress(): void {
            plainPresses.push("press");
        },
    });
    expect(plain.getAttribute("role")).toBe("button");
    plain.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    key(plain, "keydown", "Enter");
    key(plain, "keydown", "Enter", true);
    key(plain, "keydown", "a");
    key(plain, "keydown", " ");
    key(plain, "keyup", " ");
    key(plain, "keyup", " ");
    key(plain, "keyup", "Enter");
    pointerUp(plain, "mouse");
    pointerUp(plain, "touch");
    plain.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(plainPresses).toEqual(["press", "press", "press", "press"]);
});

test("disabled blocks activation, including when the Part stays focusable", () => {
    let presses = 0;
    const element = document.createElement("div");
    bind(element, {
        pipeline: createChangePipeline({ pending: false }),
        disabled: true,
        focusableWhenDisabled: true,
        busyAnnouncement: "Busy",
        onPress(): void {
            presses += 1;
        },
    });
    expect(element.getAttribute("tabindex")).toBe("0");
    expect(element.getAttribute("aria-disabled")).toBe("true");
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    key(element, "keydown", "Enter");
    expect(presses).toBe(0);
});

test("pending blocks a second press and announces after one second", async () => {
    vi.useFakeTimers();
    let release: (() => void) | undefined;
    let presses = 0;
    const element = document.createElement("div");
    document.body.append(element);
    const pipeline = createChangePipeline({ pending: false });
    bind(element, {
        pipeline,
        busyAnnouncement: "Saving",
        onPress(): Promise<void> {
            presses += 1;
            return new Promise((resolve) => {
                release = resolve;
            });
        },
    });
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(presses).toBe(1);
    expect(element.getAttribute("aria-busy")).toBe("true");
    expect(pipeline.get("pending")).toBe(true);
    await vi.advanceTimersByTimeAsync(1000);
    const live = element.querySelector("[aria-live='polite']");
    expect(live?.textContent).toBe("Saving");
    release?.();
    await Promise.resolve();
    expect(pipeline.get("pending")).toBe(false);
    expect(element.querySelector("[aria-live='polite']")).toBeNull();
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(presses).toBe(2);
    element.remove();
    vi.useRealTimers();
});

test("a cancelled pending Change does not activate, and a thrown handler settles", () => {
    const pipeline = createChangePipeline({ pending: false });
    pipeline.subscribe(() => false);
    let presses = 0;
    const blocked = document.createElement("div");
    bind(blocked, {
        pipeline,
        busyAnnouncement: "Busy",
        onPress(): void {
            presses += 1;
        },
    });
    blocked.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(presses).toBe(0);
    expect(pipeline.get("pending")).toBe(false);
    expect(pipeline.records()[0]).toMatchObject({
        origin: "user",
        cancelled: true,
    });

    let threw = false;
    const failing = createChangePipeline({ pending: false });
    const element = document.createElement("div");
    bind(element, {
        pipeline: failing,
        origin: "editor",
        busyAnnouncement: "Busy",
        onPress(): void {
            threw = true;
            throw new Error("nope");
        },
    });
    element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    expect(threw).toBe(true);
    expect(failing.get("pending")).toBe(false);
    expect(failing.records()[0]?.origin).toBe("editor");
    expect(element.hasAttribute("aria-busy")).toBe(false);
});
