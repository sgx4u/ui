/**
 * Focus trap keeps focus inside the top modal layer. Tab and Shift+Tab
 * wrap. On close, focus returns to the opener element itself, so the
 * opener can have moved in the page and still receive focus.
 *
 * The page behind the layer is marked `inert`. Scroll lock and reduced
 * motion are attributes on the layer. The Behavior does not write page
 * styles and does not animate, so reduced motion is a signal for the
 * caller. Attach the Tab listener to `document`.
 */

import {
    defineBehavior,
    type Behavior,
    type PartBindings,
} from "./define-behavior.js";
import type { LayerStack } from "./layer-stack.js";

export type FocusTrapInput = {
    readonly stack: LayerStack;
    readonly layer: HTMLElement;
    readonly opener: HTMLElement;
    readonly open: boolean;
    readonly initial?: HTMLElement;
};

const attributeNames = [
    "tabindex",
    "aria-modal",
    "data-scroll-lock",
    "data-reduced-motion",
] as const;

const inertMarks = new WeakMap<HTMLElement, Element[]>();

/**
 * Binds Focus trap to a layer. On the server the result is attributes
 * only: nothing is focused and nothing is marked inert.
 */
export const focusTrap: Behavior<FocusTrapInput> =
    defineBehavior<FocusTrapInput>({
        reads: [],
        changes: [],
        connect(input): PartBindings {
            if (!input.open) {
                input.stack.remove(input.layer);
                if (!input.server) {
                    release(input.layer);
                    if (input.opener.isConnected) input.opener.focus();
                }
                return { attributes: {}, listeners: {} };
            }
            const attributes = trapAttributes(
                input.server ? false : prefersReducedMotion(),
            );
            if (input.server) return { attributes, listeners: {} };
            engage(input, attributes);
            return { attributes, listeners: trapListeners(input) };
        },
    });

function trapAttributes(
    reducedMotion: boolean,
): Readonly<Record<string, string>> {
    const attributes: Record<string, string> = {
        tabindex: "-1",
        "aria-modal": "true",
        "data-scroll-lock": "true",
    };
    if (reducedMotion) attributes["data-reduced-motion"] = "true";
    return attributes;
}

function engage(
    input: FocusTrapInput,
    attributes: Readonly<Record<string, string>>,
): void {
    for (const name of attributeNames) input.layer.removeAttribute(name);
    for (const [name, value] of Object.entries(attributes)) {
        input.layer.setAttribute(name, value);
    }
    const added = input.stack.add(input.layer);
    markInert(input.layer);
    if (!added) return;
    focusInitial(input);
}

function release(layer: HTMLElement): void {
    for (const name of attributeNames) layer.removeAttribute(name);
    const marked = inertMarks.get(layer);
    if (marked === undefined) return;
    for (const element of marked) element.removeAttribute("inert");
    inertMarks.delete(layer);
}

function markInert(layer: HTMLElement): void {
    if (inertMarks.has(layer)) return;
    const marked: Element[] = [];
    let current: Element = layer;
    for (;;) {
        const parent = current.parentElement;
        if (parent === null) break;
        for (const sibling of parent.children) {
            if (sibling === current || sibling.hasAttribute("inert")) continue;
            sibling.setAttribute("inert", "");
            marked.push(sibling);
        }
        if (parent === document.body) break;
        current = parent;
    }
    inertMarks.set(layer, marked);
}

function focusInitial(input: FocusTrapInput): void {
    const chosen = input.initial;
    if (chosen !== undefined && input.layer.contains(chosen)) {
        chosen.focus();
        return;
    }
    const items = tabbables(input.layer);
    const first = items[0];
    if (first === undefined) {
        input.layer.focus();
        return;
    }
    first.focus();
}

function trapListeners(
    input: FocusTrapInput,
): Readonly<Record<string, (event: Event) => void>> {
    return {
        keydown(event: Event): void {
            if (!isKeyboardEvent(event) || event.key !== "Tab") return;
            if (!input.stack.isTop(input.layer)) return;
            const items = tabbables(input.layer);
            event.preventDefault();
            if (items.length === 0) {
                input.layer.focus();
                return;
            }
            const index = items.indexOf(document.activeElement as HTMLElement);
            const next = event.shiftKey
                ? shiftTarget(items, index)
                : tabTarget(items, index);
            next.focus();
        },
    };
}

function shiftTarget(items: HTMLElement[], index: number): HTMLElement {
    if (index <= 0) return items[items.length - 1] as HTMLElement;
    return items[index - 1] as HTMLElement;
}

function tabTarget(items: HTMLElement[], index: number): HTMLElement {
    if (index === -1 || index === items.length - 1)
        return items[0] as HTMLElement;
    return items[index + 1] as HTMLElement;
}

function tabbables(layer: HTMLElement): HTMLElement[] {
    const found: HTMLElement[] = [];
    for (const node of layer.querySelectorAll("*")) {
        if (!(node instanceof HTMLElement)) continue;
        if (!isTabbable(node)) continue;
        found.push(node);
    }
    return found;
}

function isTabbable(element: HTMLElement): boolean {
    if (element.closest("[hidden]") !== null) return false;
    if (element.hasAttribute("disabled")) return false;
    if (element.getAttribute("type") === "hidden") return false;
    if (element.getAttribute("tabindex") === "-1") return false;
    const tag = element.tagName;
    if (tag === "A") return element.hasAttribute("href");
    if (
        tag === "BUTTON" ||
        tag === "INPUT" ||
        tag === "SELECT" ||
        tag === "TEXTAREA"
    ) {
        return true;
    }
    return element.hasAttribute("tabindex");
}

function prefersReducedMotion(): boolean {
    return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isKeyboardEvent(event: Event): event is KeyboardEvent {
    return "key" in event;
}
