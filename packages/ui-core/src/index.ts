/**
 * Public entry for `@sgx4u/ui`.
 *
 * `compileTokens` turns a DTCG Token file into CSS. `defineBehavior`,
 * `press`, `dismiss`, and `focusTrap` bind interaction to a Part.
 * Definitions and the Page document are later tasks. Importing this
 * module does no work.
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
