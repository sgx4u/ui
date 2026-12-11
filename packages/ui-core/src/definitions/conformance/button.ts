/**
 * Conformance checks for the button pattern. The React layer runs
 * `suite.run` on a rendered Part in Chromium. This module does not
 * render anything.
 */

import type {
    ConformanceFinding,
    ConformanceSuite,
} from "../definition-types.js";
import { accessibleName } from "./accessible-name.js";

const keys = ["Enter", " "] as const;

export function buttonConformance(componentName: string): ConformanceSuite {
    return {
        pattern: "button",
        keys,
        run(root: ParentNode): readonly ConformanceFinding[] {
            return checkButton(componentName, root);
        },
    };
}

function checkButton(
    componentName: string,
    root: ParentNode,
): readonly ConformanceFinding[] {
    const control = controlIn(root);
    if (control === null) return [missingControl(componentName, root)];
    const findings: ConformanceFinding[] = [];
    if (accessibleName(control) === "") {
        findings.push({
            code: "missing-name",
            message: `${componentName}: an accessible name is required.`,
        });
    }
    const ariaDisabled = control.getAttribute("aria-disabled");
    if (
        ariaDisabled !== null &&
        ariaDisabled !== "true" &&
        ariaDisabled !== "false"
    ) {
        findings.push({
            code: "bad-state",
            message: `${componentName}: aria-disabled is "${ariaDisabled}", not true or false.`,
        });
    }
    if (!isDisabled(control, ariaDisabled) && !isKeyboardReachable(control)) {
        findings.push({
            code: "not-keyboard",
            message: `${componentName}: an enabled button must be reachable with the keyboard.`,
        });
    }
    return findings;
}

function missingControl(
    componentName: string,
    root: ParentNode,
): ConformanceFinding {
    const role = foreignRole(root);
    if (role !== null) {
        return {
            code: "wrong-role",
            message: `${componentName}: role is "${role}", not "button".`,
        };
    }
    return {
        code: "missing-control",
        message: `${componentName}: no button Part was found.`,
    };
}

function controlIn(root: ParentNode): Element | null {
    if (root instanceof Element && isButtonControl(root)) return root;
    return root.querySelector("button, [role='button']");
}

function isButtonControl(element: Element): boolean {
    return (
        element.tagName === "BUTTON" ||
        element.getAttribute("role") === "button"
    );
}

function foreignRole(root: ParentNode): string | null {
    const elements: Element[] = [];
    if (root instanceof Element) elements.push(root);
    for (const element of root.querySelectorAll("[role]")) {
        elements.push(element);
    }
    for (const element of elements) {
        const role = element.getAttribute("role");
        if (role !== null && role !== "") return role;
    }
    return null;
}

function isDisabled(element: Element, ariaDisabled: string | null): boolean {
    return element.hasAttribute("disabled") || ariaDisabled === "true";
}

function isKeyboardReachable(element: Element): boolean {
    if (element.tagName === "BUTTON") return true;
    if (
        element.tagName === "INPUT" &&
        element.getAttribute("type") !== "hidden"
    ) {
        return true;
    }
    const tabIndex = element.getAttribute("tabindex");
    return tabIndex !== null && tabIndex !== "-1";
}
