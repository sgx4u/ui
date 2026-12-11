/**
 * Conformance checks for the dialog pattern. The React layer runs
 * `suite.run` on a rendered Part in Chromium. Pass the pipeline and
 * the opener when Dismiss and Focus trap are already wired, and the
 * suite sends Escape. This module does not render anything.
 */

import type {
    ConformanceFinding,
    ConformanceSuite,
    DialogRun,
} from "../definition-types.js";
import { accessibleName } from "./accessible-name.js";

const keys = ["Escape"] as const;

export function dialogConformance(componentName: string): ConformanceSuite {
    return {
        pattern: "dialog",
        keys,
        run(
            root: ParentNode,
            dialog?: DialogRun,
        ): readonly ConformanceFinding[] {
            return checkDialog(componentName, root, dialog);
        },
    };
}

function checkDialog(
    componentName: string,
    root: ParentNode,
    dialog: DialogRun | undefined,
): readonly ConformanceFinding[] {
    const control = dialogIn(root);
    if (control === null) return [missingDialog(componentName, root)];
    const findings: ConformanceFinding[] = [];
    if (accessibleName(control) === "") {
        findings.push({
            code: "missing-title",
            message: `${componentName}: a title is required.`,
        });
    }
    if (control.getAttribute("aria-modal") !== "true") {
        findings.push({
            code: "not-modal",
            message: `${componentName}: a modal dialog sets aria-modal to true.`,
        });
    }
    if (dialog !== undefined) {
        findings.push(...checkClose(componentName, dialog));
    }
    return findings;
}

function checkClose(
    componentName: string,
    dialog: DialogRun,
): readonly ConformanceFinding[] {
    const before = dialog.pipeline.records().length;
    document.dispatchEvent(
        new KeyboardEvent("keydown", {
            key: "Escape",
            bubbles: true,
            cancelable: true,
        }),
    );
    const records = dialog.pipeline.records();
    const record =
        records.length === before ? undefined : records[records.length - 1];
    if (record === undefined) {
        return [
            {
                code: "close-not-recorded",
                message: `${componentName}: Escape did not record a close.`,
            },
        ];
    }
    if (record.origin !== "user") {
        return [
            {
                code: "wrong-origin",
                message: `${componentName}: Escape must carry the user Origin.`,
            },
        ];
    }
    if (record.cancelled) return [];
    if (document.activeElement !== dialog.opener) {
        return [
            {
                code: "focus-not-returned",
                message: `${componentName}: focus must return to the opener.`,
            },
        ];
    }
    return [];
}

function dialogIn(root: ParentNode): Element | null {
    if (root instanceof Element && isDialog(root)) return root;
    return root.querySelector("[role='dialog'], [role='alertdialog'], dialog");
}

function isDialog(element: Element): boolean {
    const role = element.getAttribute("role");
    if (role === "dialog" || role === "alertdialog") return true;
    return element.tagName === "DIALOG";
}

function missingDialog(
    componentName: string,
    root: ParentNode,
): ConformanceFinding {
    const role = firstRole(root);
    if (role !== null) {
        return {
            code: "wrong-role",
            message: `${componentName}: role is "${role}", not "dialog".`,
        };
    }
    return {
        code: "missing-control",
        message: `${componentName}: no dialog Part was found.`,
    };
}

function firstRole(root: ParentNode): string | null {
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
