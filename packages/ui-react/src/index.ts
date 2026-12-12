/**
 * Public entry for `@sgx4u/ui-react`.
 *
 * `Button` is the styled button. `Dialog` is the styled dialog.
 * `PricingSection` and `PricingTier` are the Pricing Block.
 * `buttonDefinition`, `dialogDefinition`, `pricingSectionDefinition`
 * and `pricingTierDefinition` are their Definitions.
 * `renderPage` turns a Page document into those Components.
 * Importing this module does not touch the DOM.
 */
export { Button } from "./button/button.js";
export type { ButtonProps } from "./button/button.js";
export { buttonDefinition } from "./button/button-definition.js";
export type { ButtonSize, ButtonVariant } from "./button/button-definition.js";
export { Dialog } from "./dialog/dialog.js";
export type { DialogHandle, DialogProps } from "./dialog/dialog.js";
export { dialogDefinition } from "./dialog/dialog-definition.js";
export { PricingSection, PricingTier } from "./blocks/pricing.js";
export type {
    PricingSectionProps,
    PricingTierProps,
} from "./blocks/pricing.js";
export {
    pricingSectionDefinition,
    pricingTierDefinition,
} from "./blocks/pricing-definition.js";
export { renderPage } from "./renderer/render-page.js";
export type {
    PageRegistry,
    PageRender,
    PageView,
} from "./renderer/render-page.js";
