# @sgx4u/ui-react

React layer of the SGX4U UI library. `Button` renders a styled button through Press. `buttonDefinition` is that Button's Definition: the generated Props schema, Agent card, and conformance suite. Dialog, the Page document renderer, and Next.js Export arrive in later tasks.

React and React DOM are peer dependencies. `@sgx4u/ui` is the only runtime dependency. The package is private and MIT until the first publish.

## Usage

```tsx
import { Button } from "@sgx4u/ui-react";

<Button variant="outline" size="lg" onPress={save}>
    Save
</Button>;
```

`variant` is `primary`, `outline`, or `ghost`. `size` is `sm`, `md`, or `lg`. A different value is a type error. `asChild` puts Press on the child element. On the server the markup has the Recipe classes and the Press attributes, and the listeners attach in the browser. `import` loads `dist/index.js`. `require` loads `dist/index.cjs`. Types are listed first in both conditions.
