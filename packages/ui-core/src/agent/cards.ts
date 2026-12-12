/**
 * The one-line index of every Component, then the generated Agent
 * card for each requested type. Cards come from the Definition.
 */

import type { ComponentDefinition } from "../definitions/definition-types.js";

/**
 * Lists every Component, then one generated card per requested type.
 * An unknown type is named and not invented.
 */
export function readAgentCards(
    components: readonly ComponentDefinition[],
    types: readonly string[],
): string {
    const names = components.map((component) => component.name);
    const lines = [["index", ...names].join(" ").trimEnd()];
    for (const type of types) {
        const found = components.find((component) => component.name === type);
        lines.push(
            found === undefined
                ? `Component "${type}" is not defined`
                : found.agentCard,
        );
    }
    return lines.join("\n");
}
