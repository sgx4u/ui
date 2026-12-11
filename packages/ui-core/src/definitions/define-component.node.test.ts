import { expect, test } from "vitest";
import { defineComponent } from "./define-component.js";
import type { ComponentInput } from "./definition-types.js";
import fixture from "./button.fixture.json" with { type: "json" };

function buttonInput(): ComponentInput {
    return {
        name: "Button",
        description: "Starts an action.",
        pattern: "button",
        parts: [
            {
                name: "root",
                element: "button",
                role: "button",
                nameRequired: true,
            },
        ],
        props: [
            { name: "label", type: "text", required: true },
            { name: "disabled", type: "boolean", default: false },
            {
                name: "variant",
                type: "enum",
                values: ["primary", "outline", "ghost"],
                default: "primary",
            },
            {
                name: "size",
                type: "enum",
                values: ["sm", "md", "lg"],
                default: "md",
            },
        ],
        variants: [
            { name: "variant", values: ["primary", "outline", "ghost"] },
            { name: "size", values: ["sm", "md", "lg"] },
        ],
        recipe: {
            base: ["inline-flex"],
            variants: {
                variant: {
                    primary: ["bg-primary"],
                    outline: ["border"],
                    ghost: ["bg-transparent"],
                },
                size: { sm: ["h-8"], md: ["h-10"], lg: ["h-12"] },
            },
        },
        behaviors: ["press"],
    };
}

test("a Button Definition matches the committed schema and Agent card", () => {
    const defined = defineComponent(buttonInput());
    expect(defined.schema).toEqual(fixture.schema);
    expect(defined.agentCard).toBe(fixture.agentCard);
    expect(defined.actions).toEqual([
        { name: "press", description: "Activate the Button." },
    ]);
    expect(defined.conformance.pattern).toBe("button");
    expect(defined.conformance.keys).toEqual(["Enter", " "]);
    expect(defineComponent(buttonInput()).agentCard).toBe(defined.agentCard);
});

test("the schema and card follow the Definition, including a text list", () => {
    const input = buttonInput();
    const defined = defineComponent({
        ...input,
        name: "Notes",
        description: "A note.",
        props: [
            { name: "title", type: "text", default: "Untitled" },
            { name: "featured", type: "boolean" },
            { name: "tone", type: "enum", values: ["calm", "bold"] },
            { name: "tags", type: "text-list", default: ["a"] },
            { name: "notes", type: "text-list" },
        ],
        variants: [{ name: "tone", values: ["calm", "bold"] }],
        recipe: {
            variants: { tone: { calm: ["tone-calm"], bold: ["tone-bold"] } },
        },
        behaviors: ["dismiss", "press", "focus-trap"],
        parts: [...input.parts, { name: "icon", element: "span" }],
    });
    expect(defined.agentCard).toBe(
        "Notes: props title:text featured:bool tone:calm|bold tags:text[] notes:text[]",
    );
    expect(defined.schema.properties["title"]).toEqual({
        type: "string",
        default: "Untitled",
    });
    expect(defined.schema.properties["featured"]).toEqual({ type: "boolean" });
    expect(defined.schema.properties["tone"]).toEqual({
        type: "string",
        enum: ["calm", "bold"],
    });
    expect(defined.schema.properties["tags"]).toEqual({
        type: "array",
        items: { type: "string" },
        default: ["a"],
    });
    expect(defined.schema.properties["notes"]).toEqual({
        type: "array",
        items: { type: "string" },
    });
    expect(defined.schema.required).toEqual([]);
    expect(defined.recipe.base).toEqual([]);
    expect(defined.behaviors).toEqual(["dismiss", "press", "focus-trap"]);
});

test("defining a Component does not change the input", () => {
    const input = buttonInput();
    const props = input.props;
    defineComponent(input);
    expect(input.props).toBe(props);
    expect(input.props).toHaveLength(4);
});

test.each([
    {
        scenario: "an empty name",
        detail: 'Component "(unnamed)" name must start with a capital letter and use only letters and digits.',
        patch: (input: ComponentInput) => ({ ...input, name: "" }),
    },
    {
        scenario: "a lower-case name",
        detail: 'Component "button" name must start with a capital letter and use only letters and digits.',
        patch: (input: ComponentInput) => ({ ...input, name: "button" }),
    },
    {
        scenario: "an empty description",
        detail: 'Component "Button" description must not be empty.',
        patch: (input: ComponentInput) => ({ ...input, description: "  " }),
    },
    {
        scenario: "an unsupported pattern",
        detail: 'Component "Widget" Accessibility pattern "menu" is not supported.',
        patch: (input: ComponentInput) => ({
            ...input,
            name: "Widget",
            pattern: "menu",
        }),
    },
    {
        scenario: "no Parts",
        detail: 'Component "Button" needs at least one Part.',
        patch: (input: ComponentInput) => ({ ...input, parts: [] }),
    },
    {
        scenario: "a repeated Part",
        detail: 'Component "Button" Part names must be unique. "root" is repeated.',
        patch: (input: ComponentInput) => ({
            ...input,
            parts: [...input.parts, ...input.parts],
        }),
    },
    {
        scenario: "a Part name that is not a token",
        detail: 'Component "Button" Part "Root" needs a name that starts with a lower-case letter.',
        patch: (input: ComponentInput) => ({
            ...input,
            parts: [
                {
                    name: "Root",
                    element: "button",
                    role: "button",
                    nameRequired: true,
                },
            ],
        }),
    },
    {
        scenario: "a Part without an element",
        detail: 'Component "Button" Part "root" needs an element.',
        patch: (input: ComponentInput) => ({
            ...input,
            parts: [
                {
                    name: "root",
                    element: "  ",
                    role: "button",
                    nameRequired: true,
                },
            ],
        }),
    },
    {
        scenario: "a button Part whose name is not required",
        detail: 'Component "Button" the button pattern needs a Part with element "button", role "button", and a required accessible name.',
        patch: (input: ComponentInput) => ({
            ...input,
            parts: [{ name: "root", element: "button", role: "button" }],
        }),
    },
    {
        scenario: "a button pattern without the button Part",
        detail: 'Component "Button" the button pattern needs a Part with element "button", role "button", and a required accessible name.',
        patch: (input: ComponentInput) => ({
            ...input,
            parts: [
                {
                    name: "root",
                    element: "div",
                    role: "button",
                    nameRequired: true,
                },
            ],
        }),
    },
    {
        scenario: "a repeated Prop",
        detail: 'Component "Button" Prop names must be unique. "label" is repeated.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [input.props[0], input.props[0]].filter(
                (prop) => prop !== undefined,
            ),
        }),
    },
    {
        scenario: "a Prop name that is not a token",
        detail: 'Component "Button" Prop "Label" needs a name that starts with a lower-case letter.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [{ name: "Label", type: "text" }],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "an unknown Prop type",
        detail: 'Component "Button" Prop "count" has type "number", which is not text, boolean, enum, or text-list.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [{ name: "count", type: "number" }],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "a required Prop with a default",
        detail: 'Component "Button" Prop "label" is required and also has a default.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [
                {
                    name: "label",
                    type: "text",
                    required: true,
                    default: "Save",
                },
            ],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "an enum with values omitted",
        detail: 'Component "Button" Prop "variant" is an enum and needs at least one value.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [{ name: "variant", type: "enum" }],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "an enum with no values",
        detail: 'Component "Button" Prop "variant" is an enum and needs at least one value.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [{ name: "variant", type: "enum", values: [] }],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "a repeated enum value",
        detail: 'Component "Button" Prop "variant" repeats the value "primary".',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [
                {
                    name: "variant",
                    type: "enum",
                    values: ["primary", "primary"],
                },
            ],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "an enum value the card cannot show",
        detail: 'Component "Button" Prop "variant" has a value "a b" that the Agent card cannot show.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [{ name: "variant", type: "enum", values: ["a b"] }],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "an enum default outside its values",
        detail: 'Component "Button" Prop "variant" default must be one of its values.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [
                {
                    name: "variant",
                    type: "enum",
                    values: ["primary"],
                    default: "link",
                },
            ],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "an enum default that is not a string",
        detail: 'Component "Button" Prop "variant" default must be one of its values.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [
                {
                    name: "variant",
                    type: "enum",
                    values: ["primary"],
                    default: 1,
                },
            ],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "a boolean default that is not a boolean",
        detail: 'Component "Button" Prop "disabled" default must be a boolean.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [{ name: "disabled", type: "boolean", default: "no" }],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "a text-list default that is not a list",
        detail: 'Component "Button" Prop "tags" default must be a list of strings.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [{ name: "tags", type: "text-list", default: "no" }],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "a text-list default that is not a list of strings",
        detail: 'Component "Button" Prop "tags" default must be a list of strings.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [{ name: "tags", type: "text-list", default: ["a", 1] }],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "a text default that is not a string",
        detail: 'Component "Button" Prop "label" default must be a string.',
        patch: (input: ComponentInput) => ({
            ...input,
            props: [{ name: "label", type: "text", default: 1 }],
            variants: [],
            recipe: { variants: {} },
        }),
    },
    {
        scenario: "a repeated Variant",
        detail: 'Component "Button" Variant "variant" is repeated.',
        patch: (input: ComponentInput) => ({
            ...input,
            variants: [...input.variants, input.variants[0]].filter(
                (variant) => variant !== undefined,
            ),
        }),
    },
    {
        scenario: "a Variant that is not an enum Prop",
        detail: 'Component "Button" Variant "label" is not an enum Prop.',
        patch: (input: ComponentInput) => ({
            ...input,
            variants: [{ name: "label", values: ["Save"] }],
            recipe: { variants: { label: { Save: ["x"] } } },
        }),
    },
    {
        scenario: "Variant values that differ from the Prop",
        detail: 'Component "Button" Variant "variant" values differ from Prop "variant".',
        patch: (input: ComponentInput) => ({
            ...input,
            variants: [{ name: "variant", values: ["primary"] }],
            recipe: { variants: { variant: { primary: ["x"] } } },
        }),
    },
    {
        scenario: "a Recipe variant that was not declared",
        detail: 'Component "Button" Recipe uses variant "weight", which is not declared.',
        patch: (input: ComponentInput) => ({
            ...input,
            variants: [],
            recipe: { variants: { weight: { bold: ["x"] } } },
        }),
    },
    {
        scenario: "a Recipe that omits a Variant",
        detail: 'Component "Button" Recipe is missing variant "size".',
        patch: (input: ComponentInput) => ({
            ...input,
            recipe: {
                variants: {
                    variant: {
                        primary: ["bg-primary"],
                        outline: ["border"],
                        ghost: ["bg-transparent"],
                    },
                },
            },
        }),
    },
    {
        scenario: "a Recipe that omits a Variant value",
        detail: 'Component "Button" Recipe variant "variant" is missing the value "ghost".',
        patch: (input: ComponentInput) => ({
            ...input,
            variants: [
                { name: "variant", values: ["primary", "outline", "ghost"] },
            ],
            recipe: {
                variants: {
                    variant: { primary: ["bg-primary"], outline: ["border"] },
                },
            },
        }),
    },
    {
        scenario: "a Recipe value that is not a Variant value",
        detail: 'Component "Button" Recipe variant "variant" has the value "link", which is not a Variant value.',
        patch: (input: ComponentInput) => ({
            ...input,
            variants: [{ name: "variant", values: ["primary"] }],
            props: [
                {
                    name: "variant",
                    type: "enum",
                    values: ["primary"],
                },
            ],
            recipe: {
                variants: { variant: { primary: ["bg-primary"], link: ["x"] } },
            },
        }),
    },
    {
        scenario: "an empty Recipe class",
        detail: 'Component "Button" Recipe class for "variant" "primary" must be a non-empty string.',
        patch: (input: ComponentInput) => ({
            ...input,
            variants: [{ name: "variant", values: ["primary"] }],
            props: [{ name: "variant", type: "enum", values: ["primary"] }],
            recipe: { variants: { variant: { primary: [" "] } } },
        }),
    },
    {
        scenario: "a repeated Behavior",
        detail: 'Component "Button" Behavior "press" is repeated.',
        patch: (input: ComponentInput) => ({
            ...input,
            behaviors: ["press", "press"],
        }),
    },
    {
        scenario: "an unknown Behavior",
        detail: 'Component "Button" Behavior "drag" is not press, dismiss, or focus-trap.',
        patch: (input: ComponentInput) => ({
            ...input,
            behaviors: ["drag"],
        }),
    },
    {
        scenario: "a button pattern without press",
        detail: 'Component "Button" the button pattern includes the press Behavior.',
        patch: (input: ComponentInput) => ({
            ...input,
            behaviors: ["dismiss"],
        }),
    },
])("$scenario is rejected by name", ({ detail, patch }) => {
    expect(() => defineComponent(patch(buttonInput()))).toThrow(detail);
});

function dialogInput(): ComponentInput {
    return {
        name: "Dialog",
        description: "Asks for a decision.",
        pattern: "dialog",
        parts: [
            {
                name: "root",
                element: "div",
                role: "dialog",
                nameRequired: true,
            },
        ],
        props: [{ name: "title", type: "text", required: true }],
        variants: [],
        recipe: { variants: {} },
        behaviors: ["dismiss", "focus-trap"],
    };
}

test("a Dialog Definition generates open and close actions", () => {
    const defined = defineComponent(dialogInput());
    expect(defined.pattern).toBe("dialog");
    expect(defined.actions).toEqual([
        { name: "open", description: "Open the Dialog." },
        { name: "close", description: "Close the Dialog." },
    ]);
    expect(defined.conformance.pattern).toBe("dialog");
    expect(defined.conformance.keys).toEqual(["Escape"]);
    expect(defined.behaviors).toEqual(["dismiss", "focus-trap"]);
    const alert = defineComponent({
        ...dialogInput(),
        name: "AlertDialog",
        parts: [
            {
                name: "root",
                element: "div",
                role: "alertdialog",
                nameRequired: true,
            },
        ],
    });
    expect(alert.actions[0]?.name).toBe("open");
});

test.each([
    {
        scenario: "a dialog without a title Part",
        detail: 'Component "Dialog" the dialog pattern needs a Part with role "dialog" or "alertdialog" and a required title.',
        patch: (input: ComponentInput) => ({
            ...input,
            parts: [{ name: "root", element: "div", role: "dialog" }],
        }),
    },
    {
        scenario: "a dialog Part with another role",
        detail: 'Component "Dialog" the dialog pattern needs a Part with role "dialog" or "alertdialog" and a required title.',
        patch: (input: ComponentInput) => ({
            ...input,
            parts: [
                {
                    name: "root",
                    element: "div",
                    role: "button",
                    nameRequired: true,
                },
            ],
        }),
    },
    {
        scenario: "a dialog pattern without dismiss",
        detail: 'Component "Dialog" the dialog pattern includes the dismiss Behavior.',
        patch: (input: ComponentInput) => ({
            ...input,
            behaviors: ["focus-trap"],
        }),
    },
    {
        scenario: "a dialog pattern without focus-trap",
        detail: 'Component "Dialog" the dialog pattern includes the focus-trap Behavior.',
        patch: (input: ComponentInput) => ({
            ...input,
            behaviors: ["dismiss"],
        }),
    },
])("$scenario is rejected by name", ({ detail, patch }) => {
    expect(() => defineComponent(patch(dialogInput()))).toThrow(detail);
});
