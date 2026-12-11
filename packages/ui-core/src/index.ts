/**
 * Public entry for `@sgx4u/ui`.
 *
 * `compileTokens` turns a DTCG Token file into CSS. `defineBehavior`
 * and `press` bind interaction to a Part. Definitions and the Page
 * document are later tasks. Importing this module does no work.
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
export { press } from "./behaviors/press.js";
export type { PressInput } from "./behaviors/press.js";
