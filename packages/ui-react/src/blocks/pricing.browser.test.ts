import { createElement, type ReactElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import { expect, test } from "vitest";
import { buttonDefinition } from "../button/button-definition.js";
import { PricingSection, PricingTier } from "./pricing.js";

function render(node: ReactElement): {
    host: HTMLElement;
    unmount: () => void;
} {
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    flushSync(() => {
        root.render(node);
    });
    return {
        host,
        unmount() {
            root.unmount();
            host.remove();
        },
    };
}

test("every call to action has an accessible name", () => {
    const view = render(
        createElement(
            PricingSection,
            { heading: "Simple pricing", columns: "3" },
            createElement(PricingTier, {
                name: "Starter",
                price: "$0",
                period: "/month",
                cta: "Start free",
                features: ["Email support"],
                highlighted: false,
            }),
            createElement(PricingTier, {
                name: "Pro",
                price: "$12",
                period: "/month",
                cta: "Upgrade to Pro",
                features: ["Priority support"],
                highlighted: true,
            }),
            createElement(PricingTier, {
                name: "Team",
                price: "$49",
                period: "/month",
                cta: "Talk to sales",
                features: ["Shared workspace"],
            }),
        ),
    );
    try {
        const buttons = view.host.querySelectorAll("button");
        expect(buttons).toHaveLength(3);
        for (const button of buttons) {
            expect(buttonDefinition.conformance.run(button)).toEqual([]);
            expect(button.textContent?.trim()).not.toBe("");
        }
        expect(view.host.textContent).toContain("Popular");
    } finally {
        view.unmount();
    }
});
