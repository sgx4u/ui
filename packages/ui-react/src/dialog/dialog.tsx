/**
 * The styled Dialog. Markup, Recipe classes, and wiring for Dismiss
 * and Focus trap. The Behaviors live in `@sgx4u/ui`.
 */

import {
    useCallback,
    useId,
    useImperativeHandle,
    useLayoutEffect,
    useRef,
    useState,
    type ReactElement,
    type ReactNode,
    type Ref,
} from "react";
import { createChangePipeline, dismiss, focusTrap } from "@sgx4u/ui";
import type { ChangePipeline, PartBindings } from "@sgx4u/ui";
import { dialogClassName } from "./dialog-definition.js";
import { dialogStack, nestedDialogs, placeDialog } from "./place-dialog.js";

export type DialogHandle = {
    readonly pipeline: ChangePipeline;
    readonly opener: HTMLElement | null;
};

export type DialogProps = {
    readonly title: string;
    readonly description?: string;
    readonly open?: boolean;
    readonly defaultOpen?: boolean;
    readonly modal?: boolean;
    readonly onOpenChange?: (open: boolean) => void;
    readonly children?: ReactNode;
    readonly ref?: Ref<DialogHandle | null>;
};

type DialogNodes = {
    readonly layer: HTMLDialogElement | null;
    readonly opener: HTMLButtonElement | null;
};

type ConnectInput = {
    readonly layer: HTMLDialogElement | null;
    readonly opener: HTMLButtonElement | null;
    readonly open: boolean;
    readonly modal: boolean;
    readonly controlled: boolean;
    readonly pipeline: ChangePipeline;
    readonly onOpenChange: ((open: boolean) => void) | undefined;
    readonly setUncontrolled: (open: boolean) => void;
};

/**
 * Renders a trigger, a title, an optional description, the children,
 * and a close button. Escape closes the top Dialog and returns focus
 * to its trigger.
 */
export function Dialog({
    title,
    description,
    open: openProp,
    defaultOpen,
    modal: modalProp,
    onOpenChange,
    children,
    ref,
}: DialogProps): ReactElement {
    const modal = modalProp !== false;
    const [uncontrolled, setUncontrolled] = useState(defaultOpen === true);
    const open = openProp ?? uncontrolled;
    const [pipeline] = useState(() => createChangePipeline({ open }));
    const nodes = useRef<DialogNodes>({ layer: null, opener: null });
    const titleId = useId();
    const descriptionId = useId();
    const controlled = openProp !== undefined;

    useImperativeHandle(
        ref ?? null,
        () => ({
            pipeline,
            get opener() {
                return nodes.current.opener;
            },
        }),
        [pipeline],
    );

    useLayoutEffect(() => {
        if (open) pipeline.commit("open", true, "user");
        return connectDialog({
            layer: nodes.current.layer,
            opener: nodes.current.opener,
            open,
            modal,
            controlled,
            pipeline,
            onOpenChange,
            setUncontrolled,
        });
    }, [controlled, modal, onOpenChange, open, pipeline]);

    const rememberLayer = useCallback((node: HTMLDialogElement | null) => {
        nodes.current = { ...nodes.current, layer: node };
    }, []);
    const rememberOpener = useCallback((node: HTMLButtonElement | null) => {
        nodes.current = { ...nodes.current, opener: node };
    }, []);

    function openFromTrigger(): void {
        if (!controlled) setUncontrolled(true);
        onOpenChange?.(true);
    }

    return (
        <>
            <button
                type="button"
                ref={rememberOpener}
                onClick={openFromTrigger}
            >
                Open
            </button>
            <dialog
                ref={rememberLayer}
                className={dialogClassName()}
                data-ui-dialog="true"
                aria-labelledby={titleId}
                {...described(description, descriptionId)}
                {...(open && modal
                    ? { "aria-modal": "true", "data-scroll-lock": "true" }
                    : {})}
            >
                <h2 id={titleId}>{title}</h2>
                {description === undefined ? null : (
                    <p id={descriptionId}>{description}</p>
                )}
                {children}
                <button
                    type="button"
                    aria-label="Close"
                    onClick={closeFromButton}
                />
            </dialog>
        </>
    );
}

/**
 * Wires one Dialog to the shared stack. Returns a no-op until both
 * the layer and the trigger exist.
 */
export function connectDialog(input: ConnectInput): () => void {
    const layer = input.layer;
    const opener = input.opener;
    if (layer === null || opener === null) return noop;
    const element: HTMLDialogElement = layer;
    const trigger: HTMLButtonElement = opener;
    function finish(): void {
        if (!input.controlled) input.setUncontrolled(false);
        withoutFocusDismiss(() => {
            element.close();
            if (input.modal) {
                focusTrap({
                    stack: dialogStack,
                    layer: element,
                    opener: trigger,
                    open: false,
                });
            }
        });
        input.onOpenChange?.(false);
    }
    present(element, input.open, input.modal);
    let release = noop;
    const replay = (): void => {
        release();
        release = listenToDialog(input, element, trigger, finish);
    };
    replays.set(element, replay);
    replay();
    if (input.open) placeDialog(element);
    for (const item of nestedDialogs(element)) replayDialog(item);
    return () => {
        release();
        replays.delete(element);
        dialogStack.remove(element);
        for (const item of nestedDialogs(element)) dialogStack.remove(item);
        if (element.open)
            withoutFocusDismiss(() => {
                element.close();
            });
    };
}

const replays = new WeakMap<HTMLElement, () => void>();

function replayDialog(element: HTMLElement): void {
    const replay = replays.get(element);
    if (replay === undefined) return;
    replay();
}

function withoutFocusDismiss(close: () => void): void {
    document.addEventListener("focusout", swallowFocusMove, true);
    close();
    document.removeEventListener("focusout", swallowFocusMove, true);
}

function swallowFocusMove(event: Event): void {
    event.stopImmediatePropagation();
}

function listenToDialog(
    input: ConnectInput,
    element: HTMLDialogElement,
    trigger: HTMLButtonElement,
    finish: () => void,
): () => void {
    let stopTrap: () => void = noop;
    if (input.open && input.modal) {
        stopTrap = listen(
            focusTrap({
                stack: dialogStack,
                layer: element,
                opener: trigger,
                open: true,
            }),
        );
    }
    const stopDismiss = listen(
        dismiss({
            stack: dialogStack,
            pipeline: input.pipeline,
            layer: element,
            open: input.open,
            onDismiss: finish,
        }),
    );
    return () => {
        stopTrap();
        stopDismiss();
    };
}

function closeFromButton(): void {
    document.dispatchEvent(
        new KeyboardEvent("keydown", {
            key: "Escape",
            bubbles: true,
            cancelable: true,
        }),
    );
}

function present(
    layer: HTMLDialogElement,
    open: boolean,
    modal: boolean,
): void {
    if (!open) return;
    if (modal) layer.showModal();
    else layer.show();
}

function listen(bindings: PartBindings): () => void {
    const entries = Object.entries(bindings.listeners);
    for (const [type, listener] of entries) {
        document.addEventListener(type, listener);
    }
    return () => {
        for (const [type, listener] of entries) {
            document.removeEventListener(type, listener);
        }
    };
}

function noop(): void {
    return undefined;
}

function described(
    description: string | undefined,
    id: string,
): { "aria-describedby": string } | Record<string, never> {
    if (description === undefined) return {};
    return { "aria-describedby": id };
}
