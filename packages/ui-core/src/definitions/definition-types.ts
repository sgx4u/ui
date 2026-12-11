/**
 * The shape `defineComponent` accepts and the generated result.
 * Prop types are `text`, `boolean`, `enum`, and `text-list`.
 */

export type PartInput = {
    readonly name: string;
    readonly element: string;
    readonly role?: string;
    readonly nameRequired?: boolean;
};

export type PropInput = {
    readonly name: string;
    readonly type: string;
    readonly values?: readonly string[];
    readonly required?: boolean;
    readonly default?: unknown;
};

export type VariantInput = {
    readonly name: string;
    readonly values: readonly string[];
};

export type RecipeInput = {
    readonly base?: readonly string[];
    readonly variants: Readonly<
        Record<string, Readonly<Record<string, readonly string[]>>>
    >;
};

export type ComponentInput = {
    readonly name: string;
    readonly description: string;
    readonly pattern: string;
    readonly parts: readonly PartInput[];
    readonly props: readonly PropInput[];
    readonly variants: readonly VariantInput[];
    readonly recipe: RecipeInput;
    readonly behaviors: readonly string[];
};

export type ValidProp =
    | {
          readonly name: string;
          readonly type: "text";
          readonly required: boolean;
          readonly default?: string;
      }
    | {
          readonly name: string;
          readonly type: "boolean";
          readonly required: boolean;
          readonly default?: boolean;
      }
    | {
          readonly name: string;
          readonly type: "enum";
          readonly values: readonly string[];
          readonly required: boolean;
          readonly default?: string;
      }
    | {
          readonly name: string;
          readonly type: "text-list";
          readonly required: boolean;
          readonly default?: readonly string[];
      };

export type JsonSchemaProperty = {
    readonly type: "string" | "boolean" | "array";
    readonly enum?: readonly string[];
    readonly items?: { readonly type: "string" };
    readonly default?: string | boolean | readonly string[];
};

export type JsonSchema = {
    readonly $schema: "https://json-schema.org/draft/2020-12/schema";
    readonly type: "object";
    readonly properties: Readonly<Record<string, JsonSchemaProperty>>;
    readonly required: readonly string[];
    readonly additionalProperties: false;
};

export type AgentAction = {
    readonly name: "press";
    readonly description: string;
};

export type ConformanceFinding = {
    readonly code:
        | "missing-control"
        | "wrong-role"
        | "missing-name"
        | "bad-state"
        | "not-keyboard";
    readonly message: string;
};

export type ConformanceSuite = {
    readonly pattern: "button";
    readonly keys: readonly ["Enter", " "];
    run(root: ParentNode): readonly ConformanceFinding[];
};

export type ComponentDefinition = {
    readonly name: string;
    readonly description: string;
    readonly pattern: "button";
    readonly parts: readonly PartInput[];
    readonly props: readonly ValidProp[];
    readonly variants: readonly VariantInput[];
    readonly recipe: RecipeInput;
    readonly behaviors: readonly string[];
    readonly actions: readonly AgentAction[];
    readonly schema: JsonSchema;
    readonly agentCard: string;
    readonly conformance: ConformanceSuite;
};
