/**
 * Press turns a click, a touch, Enter, and Space into one activation.
 * A native button uses click only, because the browser already turns
 * Enter and Space into a click. A non-button element handles the keys
 * itself. Disabled blocks activation. Pending blocks a second press
 * until the handler settles, and a polite announcement appears after
 * one second.
 */

import type { ChangePipeline, Origin } from "./change-pipeline.js";
import {
    defineBehavior,
    type Behavior,
    type PartBindings,
} from "./define-behavior.js";

export type PressInput = {
    readonly pipeline: ChangePipeline;
    readonly onPress: () => void | Promise<void>;
    readonly busyAnnouncement: string;
    readonly disabled?: boolean;
    readonly focusableWhenDisabled?: boolean;
    readonly nativeButton?: boolean;
    readonly origin?: Origin;
};

const busyDelayMs = 1000;

/**
 * Binds Press to a Part. On the server the result has attributes only.
 */
export const press: Behavior<PressInput> = defineBehavior<PressInput>({
    reads: ["pending"],
    changes: ["pending"],
    connect(input): PartBindings {
        const origin = input.origin ?? "user";
        const attributes = pressAttributes(input);
        if (input.server) return { attributes, listeners: {} };
        return {
            attributes,
            listeners: pressListeners(input, origin),
        };
    },
});

function pressAttributes(input: PressInput): Readonly<Record<string, string>> {
    const attributes: Record<string, string> = {};
    if (input.disabled === true) attributes["aria-disabled"] = "true";
    if (input.nativeButton === true) {
        if (input.disabled === true && input.focusableWhenDisabled !== true) {
            attributes.disabled = "true";
        }
        return attributes;
    }
    attributes.role = "button";
    attributes.tabindex =
        input.disabled === true && input.focusableWhenDisabled !== true
            ? "-1"
            : "0";
    return attributes;
}

function pressListeners(
    input: PressInput,
    origin: Origin,
): Readonly<Record<string, (event: Event) => void>> {
    let suppressClick = false;
    let spaceArmed = false;

    function activate(element: HTMLElement): void {
        if (input.disabled === true) return;
        const started = input.pipeline.commit("pending", true, origin);
        if (started === undefined || started.cancelled) return;
        element.setAttribute("aria-busy", "true");
        const timer = setTimeout(() => {
            const live = document.createElement("span");
            live.setAttribute("aria-live", "polite");
            live.dataset["pressBusy"] = "true";
            live.textContent = input.busyAnnouncement;
            element.append(live);
        }, busyDelayMs);
        const settle = (): void => {
            clearTimeout(timer);
            element.querySelector("[data-press-busy]")?.remove();
            element.removeAttribute("aria-busy");
            input.pipeline.commit("pending", false, origin);
        };
        let result: void | Promise<void>;
        try {
            result = input.onPress();
        } catch {
            settle();
            return;
        }
        if (
            typeof result === "object" &&
            result !== null &&
            "then" in result &&
            typeof result.then === "function"
        ) {
            void result.finally(settle);
            return;
        }
        settle();
    }

    const listeners: Record<string, (event: Event) => void> = {
        click(event: Event): void {
            if (suppressClick) {
                suppressClick = false;
                return;
            }
            activate(event.currentTarget as HTMLElement);
        },
    };
    if (input.nativeButton === true) return listeners;

    listeners["pointerup"] = (event: Event): void => {
        if (!isPointerEvent(event) || event.pointerType !== "touch") return;
        suppressClick = true;
        activate(event.currentTarget as HTMLElement);
    };
    listeners["keydown"] = (event: Event): void => {
        if (!isKeyboardEvent(event) || event.repeat) return;
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        if (event.key === "Enter") {
            activate(event.currentTarget as HTMLElement);
            return;
        }
        spaceArmed = true;
    };
    listeners["keyup"] = (event: Event): void => {
        if (!isKeyboardEvent(event) || event.key !== " ") return;
        if (!spaceArmed) return;
        spaceArmed = false;
        activate(event.currentTarget as HTMLElement);
    };
    return listeners;
}

function isKeyboardEvent(event: Event): event is KeyboardEvent {
    return "key" in event;
}

function isPointerEvent(event: Event): event is PointerEvent {
    return "pointerType" in event;
}
