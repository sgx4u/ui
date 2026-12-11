/**
 * Public entry for `@sgx4u/ui`.
 *
 * `compileTokens` turns a DTCG Token file into CSS. Behaviors,
 * Definitions, and the Page document are later tasks. Importing this
 * module does not compile a Token file.
 */
export { TokenCompileError, compileTokens } from "./tokens/compile-tokens.js";
