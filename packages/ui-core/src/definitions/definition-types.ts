/**
 * The shape `defineComponent` accepts and the generated result.
 * Prop types are `text`, `boolean`, `enum`, and `text-list`.
 */

import type { ChangePipeline } from "../behaviors/change-pipeline.js";
import type { BlockMarkup } from "./blocks/block-markup.js";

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
    readonly markup?: unknown;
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
    readonly name: "press" | "open" | "close";
    readonly description: string;
};

export type ConformanceFinding = {
    readonly code:
        | "missing-control"
        | "wrong-role"
        | "missing-name"
        | "bad-state"
        | "not-keyboard"
        | "missing-title"
        | "not-modal"
        | "close-not-recorded"
        | "wrong-origin"
        | "focus-not-returned";
    readonly message: string;
};

/**
 * What the dialog suite needs once Dismiss and Focus trap are wired.
 * The suite sends Escape and reads the pipeline and the opener.
 */
export type DialogRun = {
    readonly pipeline: ChangePipeline;
    readonly opener: HTMLElement;
};

export type ConformanceSuite = {
    readonly pattern: "button" | "dialog" | "block";
    readonly keys: readonly string[];
    run(root: ParentNode, dialog?: DialogRun): readonly ConformanceFinding[];
};

export type ComponentDefinition = {
    readonly name: string;
    readonly description: string;
    readonly pattern: "button" | "dialog" | "block";
    readonly parts: readonly PartInput[];
    readonly props: readonly ValidProp[];
    readonly variants: readonly VariantInput[];
    readonly recipe: RecipeInput;
    readonly behaviors: readonly string[];
    readonly markup?: BlockMarkup;
    readonly actions: readonly AgentAction[];
    readonly schema: JsonSchema;
    readonly agentCard: string;
    readonly conformance: ConformanceSuite;
};
