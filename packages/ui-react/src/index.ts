/**
 * Public entry for `@sgx4u/ui-react`.
 *
 * `Button` is the styled button. `buttonDefinition` is its Definition.
 * Dialog and the Page document renderer are later tasks.
 * Importing this module does not touch the DOM.
 */
export { Button } from "./button/button.js";
export type { ButtonProps } from "./button/button.js";
export { buttonDefinition } from "./button/button-definition.js";
export type { ButtonSize, ButtonVariant } from "./button/button-definition.js";
