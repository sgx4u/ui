/**
 * Props become a JSON Schema. A Prop that is not in the Definition is
 * rejected by `additionalProperties: false`.
 */

import type {
    JsonSchema,
    JsonSchemaProperty,
    ValidProp,
} from "./definition-types.js";

export function propsSchema(props: readonly ValidProp[]): JsonSchema {
    const properties: Record<string, JsonSchemaProperty> = {};
    const required: string[] = [];
    for (const prop of props) {
        properties[prop.name] = propertySchema(prop);
        if (prop.required) required.push(prop.name);
    }
    return {
        $schema: "https://json-schema.org/draft/2020-12/schema",
        type: "object",
        properties,
        required,
        additionalProperties: false,
    };
}

function propertySchema(prop: ValidProp): JsonSchemaProperty {
    if (prop.type === "boolean") {
        if (prop.default === undefined) return { type: "boolean" };
        return { type: "boolean", default: prop.default };
    }
    if (prop.type === "text-list") {
        if (prop.default === undefined) {
            return { type: "array", items: { type: "string" } };
        }
        return {
            type: "array",
            items: { type: "string" },
            default: prop.default,
        };
    }
    if (prop.type === "enum") {
        if (prop.default === undefined) {
            return { type: "string", enum: prop.values };
        }
        return { type: "string", enum: prop.values, default: prop.default };
    }
    if (prop.default === undefined) return { type: "string" };
    return { type: "string", default: prop.default };
}
