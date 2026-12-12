/**
 * Public entry for `@sgx4u/ui-react`.
 *
 * `Button` is the styled button. `Dialog` is the styled dialog.
 * `buttonDefinition` and `dialogDefinition` are their Definitions.
 * The Page document renderer is a later task.
 * Importing this module does not touch the DOM.
 */
export { Button } from "./button/button.js";
export type { ButtonProps } from "./button/button.js";
export { buttonDefinition } from "./button/button-definition.js";
export type { ButtonSize, ButtonVariant } from "./button/button-definition.js";
export { Dialog } from "./dialog/dialog.js";
export type { DialogHandle, DialogProps } from "./dialog/dialog.js";
export { dialogDefinition } from "./dialog/dialog-definition.js";
