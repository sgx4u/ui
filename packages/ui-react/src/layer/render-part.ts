/**
 * Renders one Part with the attributes and listeners a Behavior
 * returned. `asChild` puts those on the child element instead of the
 * Part's own element. Nothing here touches the DOM at import.
 */

import {
    cloneElement,
    createElement,
    isValidElement,
    type KeyboardEvent,
    type MouseEvent,
    type PointerEvent,
    type ReactElement,
    type ReactNode,
} from "react";
import type { PartBindings } from "@sgx4u/ui";

export type RenderPartInput = {
    readonly element: string;
    readonly bindings: PartBindings;
    readonly className: string;
    readonly children?: ReactNode;
    readonly asChild?: boolean;
    readonly type: string;
};

type PartElementProps = {
    className?: string;
    disabled?: boolean;
    tabIndex?: number;
    role?: string;
    "aria-disabled"?: string;
    type?: string;
    onClick?: (event: MouseEvent<Element>) => void;
    onKeyDown?: (event: KeyboardEvent<Element>) => void;
    onKeyUp?: (event: KeyboardEvent<Element>) => void;
    onPointerUp?: (event: PointerEvent<Element>) => void;
};

/**
 * Returns the Part element, or the child when `asChild` is a single
 * element. A fragment or plain text stays on the Part's own element.
 */
export function renderPart(input: RenderPartInput): ReactElement {
    const child = slotChild(input.children);
    if (input.asChild === true && child !== undefined) {
        const className = joinClass(child.props.className, input.className);
        return cloneElement(child, partProps(input.bindings, className));
    }
    return createElement(
        input.element,
        { ...partProps(input.bindings, input.className), type: input.type },
        input.children,
    );
}

function slotChild(
    children: ReactNode,
): ReactElement<PartElementProps> | undefined {
    if (!isValidElement(children)) return undefined;
    if (typeof children.type === "symbol") return undefined;
    return children as ReactElement<PartElementProps>;
}

function joinClass(existing: string | undefined, recipe: string): string {
    if (existing === undefined || existing === "") return recipe;
    return `${existing} ${recipe}`;
}

function partProps(
    bindings: PartBindings,
    className: string,
): PartElementProps {
    const props: PartElementProps = { className };
    if (bindings.attributes["disabled"] !== undefined) props.disabled = true;
    const tabIndex = bindings.attributes["tabindex"];
    if (tabIndex !== undefined) props.tabIndex = Number(tabIndex);
    const role = bindings.attributes["role"];
    if (role !== undefined) props.role = role;
    const ariaDisabled = bindings.attributes["aria-disabled"];
    if (ariaDisabled !== undefined) props["aria-disabled"] = ariaDisabled;
    const click = bindings.listeners["click"];
    if (click !== undefined) {
        props.onClick = (event) => {
            click(event.nativeEvent);
        };
    }
    const keyDown = bindings.listeners["keydown"];
    if (keyDown !== undefined) {
        props.onKeyDown = (event) => {
            keyDown(event.nativeEvent);
        };
    }
    const keyUp = bindings.listeners["keyup"];
    if (keyUp !== undefined) {
        props.onKeyUp = (event) => {
            keyUp(event.nativeEvent);
        };
    }
    const pointerUp = bindings.listeners["pointerup"];
    if (pointerUp !== undefined) {
        props.onPointerUp = (event) => {
            pointerUp(event.nativeEvent);
        };
    }
    return props;
}
