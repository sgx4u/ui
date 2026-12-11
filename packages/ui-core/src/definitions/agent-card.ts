/**
 * One line per Component. An enum Prop lists its values. A text list
 * is `text[]` and a boolean is `bool`, matching the documented card.
 */

import type { ValidProp } from "./definition-types.js";

export function agentCard(name: string, props: readonly ValidProp[]): string {
    const fields = props.map((prop) => `${prop.name}:${cardType(prop)}`);
    return `${name}: props ${fields.join(" ")}`.trimEnd();
}

function cardType(prop: ValidProp): string {
    if (prop.type === "boolean") return "bool";
    if (prop.type === "text-list") return "text[]";
    if (prop.type === "enum") return prop.values.join("|");
    return "text";
}
