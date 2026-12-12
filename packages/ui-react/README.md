# @sgx4u/ui-react

React layer of the SGX4U UI library. `Button` renders a styled button through Press. `Dialog` renders a styled dialog through Dismiss and Focus trap. `renderPage` turns a Page document into those same Components. `PricingSection` and `PricingTier` are the Pricing Block: one section Node whose tiers are child Nodes. `buttonDefinition`, `dialogDefinition`, `pricingSectionDefinition` and `pricingTierDefinition` are their Definitions: the generated Props schema, Agent card, and conformance suite. Next.js Export arrives in a later task.

React and React DOM are peer dependencies. `@sgx4u/ui` is the only runtime dependency. The package is private and MIT until the first publish.

## Usage

```tsx
import { Button, Dialog } from "@sgx4u/ui-react";

<Button variant="outline" size="lg" onPress={save}>
    Save
</Button>;

<Dialog title="Confirm" description="Save these changes?">
    The note stays on this device.
</Dialog>;
```

`variant` is `primary`, `outline`, or `ghost`. `size` is `sm`, `md`, or `lg`. A different value is a type error. `asChild` puts Press on the child element. On the server the markup has the Recipe classes and the Press attributes, and the listeners attach in the browser.

`Dialog` renders an Open trigger and a native `<dialog>`. `title` is required. `defaultOpen` starts it open. `modal` defaults to true, which locks scroll and traps focus. Escape closes the top dialog and returns focus to its trigger.

`renderPage(document, registry)` walks the Page document. The registry maps a Node type to a function that renders that Component. Each Node id is on a host element as `data-ui-node`. A type with no Component renders `Unknown component: …` and is listed on `unknown`.

`PricingSection` renders an `h1` and a row of `PricingTier` children. A tier's `cta` is the button name. Set `highlighted` to show the badge `Popular` and the primary border. `columns` is the section Prop the Outline prints, as in `columns=3`. The Recipe classes are theme tokens, so the light and dark Theme both apply. `import` loads `dist/index.js`. `require` loads `dist/index.cjs`. Types are listed first in both conditions.
