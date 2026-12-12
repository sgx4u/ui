/**
 * The styled Button. Markup, Recipe classes, and Press wiring only.
 * The Behavior lives in `@sgx4u/ui`.
 */

import { useState, type ReactElement, type ReactNode } from "react";
import { createChangePipeline, press } from "@sgx4u/ui";
import { renderPart } from "../layer/render-part.js";
import {
    buttonClassName,
    type ButtonSize,
    type ButtonVariant,
} from "./button-definition.js";

export type ButtonProps = {
    readonly variant?: ButtonVariant;
    readonly size?: ButtonSize;
    readonly disabled?: boolean;
    readonly label?: string;
    readonly onPress?: () => void | Promise<void>;
    readonly asChild?: boolean;
    readonly children?: ReactNode;
};

function noop(): undefined {
    return undefined;
}

/**
 * Renders a Button. Children are the accessible name. `label` is used
 * when there are no children. `asChild` keeps Press on the child.
 */
export function Button(props: ButtonProps): ReactElement {
    const [pipeline] = useState(() => createChangePipeline({ pending: false }));
    const variant = props.variant ?? "primary";
    const size = props.size ?? "md";
    const bindings = press({
        pipeline,
        onPress: props.onPress ?? noop,
        busyAnnouncement: "Busy",
        nativeButton: props.asChild !== true,
        ...(props.disabled === true ? { disabled: true } : {}),
    });
    return renderPart({
        element: "button",
        bindings,
        className: buttonClassName(variant, size),
        asChild: props.asChild === true,
        type: "button",
        children: props.children ?? props.label,
    });
}
