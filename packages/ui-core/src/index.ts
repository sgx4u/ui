/**
 * Public entry for `@sgx4u/ui`.
 *
 * `compileTokens` turns a DTCG Token file into CSS. `defineBehavior`,
 * `press`, `dismiss`, and `focusTrap` bind interaction to a Part.
 * `defineComponent` generates a Props schema, an Agent card, and
 * conformance checks for the button and dialog patterns.
 * A Block is a Definition whose markup expands into Nodes.
 * `createPageDocument` and `applyBatch` change a Page document through
 * add, update, remove, move, and setStyle. `createPageHistory`,
 * `undoBatch`, and `redoBatch` undo and redo those Batches.
 * `outlinePage`, `readAgentCards`, and `callAgentTool` are the three
 * Agent tools. `countTokens` measures their text.
 * Importing this module does no work.
 */
export { TokenCompileError, compileTokens } from "./tokens/compile-tokens.js";
export { createChangePipeline } from "./behaviors/change-pipeline.js";
export type {
    Change,
    ChangePipeline,
    Origin,
} from "./behaviors/change-pipeline.js";
export { defineBehavior } from "./behaviors/define-behavior.js";
export type { Behavior, PartBindings } from "./behaviors/define-behavior.js";
export { createLayerStack } from "./behaviors/layer-stack.js";
export type { LayerStack } from "./behaviors/layer-stack.js";
export { dismiss } from "./behaviors/dismiss.js";
export type { DismissInput } from "./behaviors/dismiss.js";
export { focusTrap } from "./behaviors/focus-trap.js";
export type { FocusTrapInput } from "./behaviors/focus-trap.js";
export { press } from "./behaviors/press.js";
export type { PressInput } from "./behaviors/press.js";
export { DefinitionError } from "./definitions/definition-error.js";
export { defineComponent } from "./definitions/define-component.js";
export { changeBlock } from "./definitions/blocks/change-block.js";
export type {
    BlockChange,
    BlockEdit,
} from "./definitions/blocks/change-block.js";
export { expandBlock } from "./definitions/blocks/expand-block.js";
export type { ExpandedNode } from "./definitions/blocks/expand-block.js";
export type {
    BlockMarkup,
    BlockPropSource,
} from "./definitions/blocks/block-markup.js";
export type {
    ComponentDefinition,
    ComponentInput,
    ConformanceFinding,
    ConformanceSuite,
    DialogRun,
    JsonSchema,
} from "./definitions/definition-types.js";
export { PageError, createPageDocument } from "./page/page-document.js";
export type {
    CreatePageInput,
    PageCatalog,
    PageComponent,
    PageDocument,
    PageNode,
} from "./page/page-document.js";
export { applyBatch } from "./page/batch.js";
export type {
    ApplyBatchInput,
    AppliedBatch,
    BatchOutcome,
    RejectedBatch,
} from "./page/batch.js";
export { createPageHistory, redoBatch, undoBatch } from "./page/history.js";
export type {
    HistoryEntry,
    HistoryOutcome,
    PageHistory,
} from "./page/history.js";
export type {
    AddOperation,
    MoveOperation,
    Operation,
    RemoveOperation,
    SetStyleOperation,
    UpdateOperation,
} from "./page/operations.js";
export { readAgentCards } from "./agent/cards.js";
export { countTokens } from "./agent/count-tokens.js";
export { outlinePage } from "./agent/outline.js";
export { agentTools, callAgentTool } from "./agent/tools.js";
export type {
    AgentSession,
    AgentTool,
    AgentToolResult,
    ToolSchema,
    ToolSchemaProperty,
} from "./agent/tools.js";
