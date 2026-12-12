/**
 * Defines a Component once. The schema, the Agent card, the Agent
 * actions, and the conformance suite are generated from that
 * Definition. Importing this module does not define anything.
 */

import { agentCard } from "./agent-card.js";
import { validateMarkup } from "./blocks/block-markup.js";
import { blockConformance } from "./blocks/block-conformance.js";
import { buttonConformance } from "./conformance/button.js";
import { dialogConformance } from "./conformance/dialog.js";
import { DefinitionError } from "./definition-error.js";
import type {
    AgentAction,
    ComponentDefinition,
    ComponentInput,
    PartInput,
    PropInput,
    RecipeInput,
    ValidProp,
    VariantInput,
} from "./definition-types.js";
import { propsSchema } from "./schema.js";

const propTypes = new Set(["text", "boolean", "enum", "text-list"]);
const behaviors = new Set(["press", "dismiss", "focus-trap"]);
const namePattern = /^[A-Z][A-Za-z0-9]*$/;
const tokenPattern = /^[a-z][A-Za-z0-9]*$/;
const valuePattern = /^[A-Za-z0-9_-]+$/;

/**
 * Validates `input` and returns the Definition with everything that
 * is generated from it.
 *
 * @throws {DefinitionError} When a name, Part, Prop, Variant, Recipe, Behavior, or pattern is invalid. The error names the Component.
 */
export function defineComponent(input: ComponentInput): ComponentDefinition {
    const componentName = input.name === "" ? "(unnamed)" : input.name;
    if (!namePattern.test(input.name)) {
        throw new DefinitionError(
            componentName,
            "name must start with a capital letter and use only letters and digits.",
        );
    }
    if (input.description.trim() === "") {
        throw new DefinitionError(
            componentName,
            "description must not be empty.",
        );
    }
    const pattern = componentPattern(input.pattern);
    if (pattern === undefined) {
        throw new DefinitionError(
            componentName,
            `Accessibility pattern "${input.pattern}" is not supported.`,
        );
    }
    const parts = validateParts(componentName, input.parts, pattern);
    const props = validateProps(componentName, input.props);
    const variants = validateVariants(componentName, props, input.variants);
    const recipe = validateRecipe(componentName, variants, input.recipe);
    const behaviorNames = validateBehaviors(
        componentName,
        input.behaviors,
        pattern,
    );
    if (pattern !== "block" && input.markup !== undefined) {
        throw new DefinitionError(componentName, "markup is only for a Block.");
    }
    const defined = {
        name: input.name,
        description: input.description,
        pattern,
        parts,
        props,
        variants,
        recipe,
        behaviors: behaviorNames,
        actions: actionsFor(input.name, pattern),
        schema: propsSchema(props),
        agentCard: agentCard(input.name, props),
        conformance:
            pattern === "dialog"
                ? dialogConformance(input.name)
                : pattern === "block"
                  ? blockConformance()
                  : buttonConformance(input.name),
    };
    if (pattern !== "block") return defined;
    if (input.markup === undefined) {
        throw new DefinitionError(componentName, "a Block needs markup.");
    }
    return {
        ...defined,
        markup: validateMarkup(
            componentName,
            new Set(props.map((prop) => prop.name)),
            input.markup,
        ),
    };
}

function componentPattern(
    pattern: string,
): "button" | "dialog" | "block" | undefined {
    if (pattern === "button" || pattern === "dialog" || pattern === "block") {
        return pattern;
    }
    return undefined;
}

function actionsFor(
    componentName: string,
    pattern: "button" | "dialog" | "block",
): readonly AgentAction[] {
    if (pattern === "block") return [];
    if (pattern === "dialog") {
        return [
            {
                name: "open",
                description: `Open the ${componentName}.`,
            },
            {
                name: "close",
                description: `Close the ${componentName}.`,
            },
        ];
    }
    return [
        {
            name: "press",
            description: `Activate the ${componentName}.`,
        },
    ];
}

function validateParts(
    componentName: string,
    parts: readonly PartInput[],
    pattern: "button" | "dialog" | "block",
): readonly PartInput[] {
    if (parts.length === 0) {
        if (pattern === "block") return [];
        throw new DefinitionError(componentName, "needs at least one Part.");
    }
    const names = new Set<string>();
    let matchesPattern = false;
    for (const part of parts) {
        if (names.has(part.name)) {
            throw new DefinitionError(
                componentName,
                `Part names must be unique. "${part.name}" is repeated.`,
            );
        }
        names.add(part.name);
        if (!tokenPattern.test(part.name)) {
            throw new DefinitionError(
                componentName,
                `Part "${part.name}" needs a name that starts with a lower-case letter.`,
            );
        }
        if (part.element.trim() === "") {
            throw new DefinitionError(
                componentName,
                `Part "${part.name}" needs an element.`,
            );
        }
        if (pattern === "button" && isButtonPart(part)) matchesPattern = true;
        if (pattern === "dialog" && isDialogPart(part)) matchesPattern = true;
    }
    if (pattern !== "block" && !matchesPattern) {
        throw new DefinitionError(componentName, patternPartMessage(pattern));
    }
    return parts.map((part) => ({ ...part }));
}

function isButtonPart(part: PartInput): boolean {
    return (
        part.role === "button" &&
        part.nameRequired === true &&
        part.element === "button"
    );
}

function isDialogPart(part: PartInput): boolean {
    return (
        (part.role === "dialog" || part.role === "alertdialog") &&
        part.nameRequired === true
    );
}

function patternPartMessage(pattern: "button" | "dialog"): string {
    if (pattern === "dialog") {
        return 'the dialog pattern needs a Part with role "dialog" or "alertdialog" and a required title.';
    }
    return 'the button pattern needs a Part with element "button", role "button", and a required accessible name.';
}

function validateProps(
    componentName: string,
    props: readonly PropInput[],
): readonly ValidProp[] {
    const names = new Set<string>();
    const valid: ValidProp[] = [];
    for (const prop of props) {
        if (names.has(prop.name)) {
            throw new DefinitionError(
                componentName,
                `Prop names must be unique. "${prop.name}" is repeated.`,
            );
        }
        names.add(prop.name);
        if (!tokenPattern.test(prop.name)) {
            throw new DefinitionError(
                componentName,
                `Prop "${prop.name}" needs a name that starts with a lower-case letter.`,
            );
        }
        if (!propTypes.has(prop.type)) {
            throw new DefinitionError(
                componentName,
                `Prop "${prop.name}" has type "${prop.type}", which is not text, boolean, enum, or text-list.`,
            );
        }
        if (prop.required === true && prop.default !== undefined) {
            throw new DefinitionError(
                componentName,
                `Prop "${prop.name}" is required and also has a default.`,
            );
        }
        valid.push(validProp(componentName, prop));
    }
    return valid;
}

function validProp(componentName: string, prop: PropInput): ValidProp {
    const required = prop.required === true;
    if (prop.type === "enum") return enumProp(componentName, prop, required);
    if (prop.type === "boolean")
        return booleanProp(componentName, prop, required);
    if (prop.type === "text-list")
        return listProp(componentName, prop, required);
    return textProp(componentName, prop, required);
}

function enumProp(
    componentName: string,
    prop: PropInput,
    required: boolean,
): ValidProp {
    const values = prop.values ?? [];
    if (values.length === 0) {
        throw new DefinitionError(
            componentName,
            `Prop "${prop.name}" is an enum and needs at least one value.`,
        );
    }
    const seen = new Set<string>();
    for (const value of values) {
        if (seen.has(value)) {
            throw new DefinitionError(
                componentName,
                `Prop "${prop.name}" repeats the value "${value}".`,
            );
        }
        seen.add(value);
        if (!valuePattern.test(value)) {
            throw new DefinitionError(
                componentName,
                `Prop "${prop.name}" has a value "${value}" that the Agent card cannot show.`,
            );
        }
    }
    if (prop.default === undefined) {
        return { name: prop.name, type: "enum", values, required };
    }
    if (typeof prop.default !== "string" || !seen.has(prop.default)) {
        throw new DefinitionError(
            componentName,
            `Prop "${prop.name}" default must be one of its values.`,
        );
    }
    return {
        name: prop.name,
        type: "enum",
        values,
        required,
        default: prop.default,
    };
}

function booleanProp(
    componentName: string,
    prop: PropInput,
    required: boolean,
): ValidProp {
    if (prop.default === undefined) {
        return { name: prop.name, type: "boolean", required };
    }
    if (typeof prop.default !== "boolean") {
        throw new DefinitionError(
            componentName,
            `Prop "${prop.name}" default must be a boolean.`,
        );
    }
    return {
        name: prop.name,
        type: "boolean",
        required,
        default: prop.default,
    };
}

function listProp(
    componentName: string,
    prop: PropInput,
    required: boolean,
): ValidProp {
    if (prop.default === undefined) {
        return { name: prop.name, type: "text-list", required };
    }
    if (!isStringList(prop.default)) {
        throw new DefinitionError(
            componentName,
            `Prop "${prop.name}" default must be a list of strings.`,
        );
    }
    return {
        name: prop.name,
        type: "text-list",
        required,
        default: prop.default,
    };
}

function textProp(
    componentName: string,
    prop: PropInput,
    required: boolean,
): ValidProp {
    if (prop.default === undefined) {
        return { name: prop.name, type: "text", required };
    }
    if (typeof prop.default !== "string") {
        throw new DefinitionError(
            componentName,
            `Prop "${prop.name}" default must be a string.`,
        );
    }
    return { name: prop.name, type: "text", required, default: prop.default };
}

function isStringList(value: unknown): value is readonly string[] {
    return (
        Array.isArray(value) && value.every((item) => typeof item === "string")
    );
}

function validateVariants(
    componentName: string,
    props: readonly ValidProp[],
    variants: readonly VariantInput[],
): readonly VariantInput[] {
    const byName = new Map(props.map((prop) => [prop.name, prop]));
    const seen = new Set<string>();
    for (const variant of variants) {
        if (seen.has(variant.name)) {
            throw new DefinitionError(
                componentName,
                `Variant "${variant.name}" is repeated.`,
            );
        }
        seen.add(variant.name);
        const prop = byName.get(variant.name);
        if (prop === undefined || prop.type !== "enum") {
            throw new DefinitionError(
                componentName,
                `Variant "${variant.name}" is not an enum Prop.`,
            );
        }
        if (prop.values.join("|") !== variant.values.join("|")) {
            throw new DefinitionError(
                componentName,
                `Variant "${variant.name}" values differ from Prop "${variant.name}".`,
            );
        }
    }
    return variants.map((variant) => ({
        name: variant.name,
        values: [...variant.values],
    }));
}

function validateRecipe(
    componentName: string,
    variants: readonly VariantInput[],
    recipe: RecipeInput,
): RecipeInput {
    const declared = new Map(
        variants.map((variant) => [variant.name, variant]),
    );
    const used = Object.keys(recipe.variants);
    for (const name of used) {
        if (!declared.has(name)) {
            throw new DefinitionError(
                componentName,
                `Recipe uses variant "${name}", which is not declared.`,
            );
        }
    }
    for (const variant of variants) {
        const classes = recipe.variants[variant.name];
        if (classes === undefined) {
            throw new DefinitionError(
                componentName,
                `Recipe is missing variant "${variant.name}".`,
            );
        }
        const classNames = Object.keys(classes);
        for (const value of variant.values) {
            if (!classNames.includes(value)) {
                throw new DefinitionError(
                    componentName,
                    `Recipe variant "${variant.name}" is missing the value "${value}".`,
                );
            }
        }
        for (const value of classNames) {
            if (!variant.values.includes(value)) {
                throw new DefinitionError(
                    componentName,
                    `Recipe variant "${variant.name}" has the value "${value}", which is not a Variant value.`,
                );
            }
            const listed = classes[value] as readonly string[];
            for (const className of listed) {
                if (className.trim() === "") {
                    throw new DefinitionError(
                        componentName,
                        `Recipe class for "${variant.name}" "${value}" must be a non-empty string.`,
                    );
                }
            }
        }
    }
    return {
        base: [...(recipe.base ?? [])],
        variants: recipe.variants,
    };
}

function validateBehaviors(
    componentName: string,
    names: readonly string[],
    pattern: "button" | "dialog" | "block",
): readonly string[] {
    const seen = new Set<string>();
    for (const name of names) {
        if (seen.has(name)) {
            throw new DefinitionError(
                componentName,
                `Behavior "${name}" is repeated.`,
            );
        }
        seen.add(name);
        if (!behaviors.has(name)) {
            throw new DefinitionError(
                componentName,
                `Behavior "${name}" is not press, dismiss, or focus-trap.`,
            );
        }
    }
    if (pattern === "button" && !seen.has("press")) {
        throw new DefinitionError(
            componentName,
            "the button pattern includes the press Behavior.",
        );
    }
    if (pattern === "dialog" && !seen.has("dismiss")) {
        throw new DefinitionError(
            componentName,
            "the dialog pattern includes the dismiss Behavior.",
        );
    }
    if (pattern === "dialog" && !seen.has("focus-trap")) {
        throw new DefinitionError(
            componentName,
            "the dialog pattern includes the focus-trap Behavior.",
        );
    }
    return [...names];
}
