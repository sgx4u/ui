/**
 * Dismiss closes the top layer on Escape, an outside press, or focus
 * leaving that layer. A layer underneath does not react until it is
 * top. Attach the listeners to `document`: an outside press does not
 * happen on the layer itself.
 */

import type { ChangePipeline, Origin } from "./change-pipeline.js";
import {
    defineBehavior,
    type Behavior,
    type PartBindings,
} from "./define-behavior.js";
import type { LayerStack } from "./layer-stack.js";

export type DismissInput = {
    readonly stack: LayerStack;
    readonly pipeline: ChangePipeline;
    readonly layer: HTMLElement;
    readonly open: boolean;
    readonly onDismiss: () => void;
    readonly origin?: Origin;
};

/**
 * Binds Dismiss to a layer. On the server the result has no listeners,
 * and the stack is left unchanged.
 */
export const dismiss: Behavior<DismissInput> = defineBehavior<DismissInput>({
    reads: ["open"],
    changes: ["open"],
    connect(input): PartBindings {
        if (!input.open) {
            input.stack.remove(input.layer);
            return { attributes: {}, listeners: {} };
        }
        if (input.server) return { attributes: {}, listeners: {} };
        input.stack.add(input.layer);
        return { attributes: {}, listeners: dismissListeners(input) };
    },
});

function dismissListeners(
    input: DismissInput,
): Readonly<Record<string, (event: Event) => void>> {
    return {
        keydown(event: Event): void {
            if (!isKeyboardEvent(event) || event.key !== "Escape") return;
            if (!input.stack.isTop(input.layer)) return;
            event.preventDefault();
            requestClose(input);
        },
        pointerdown(event: Event): void {
            if (!input.stack.isTop(input.layer)) return;
            const target = event.target;
            if (target instanceof Node && input.layer.contains(target)) return;
            requestClose(input);
        },
        focusout(event: Event): void {
            if (!input.stack.isTop(input.layer)) return;
            if (!isFocusEvent(event)) return;
            const next = event.relatedTarget;
            if (next instanceof Node && input.layer.contains(next)) return;
            requestClose(input);
        },
    };
}

function requestClose(input: DismissInput): void {
    const origin = input.origin ?? "user";
    const change = input.pipeline.commit("open", false, origin);
    if (change === undefined || change.cancelled) return;
    input.stack.remove(input.layer);
    try {
        input.onDismiss();
    } catch {
        return;
    }
}

function isKeyboardEvent(event: Event): event is KeyboardEvent {
    return "key" in event;
}

function isFocusEvent(event: Event): event is FocusEvent {
    return "relatedTarget" in event;
}
