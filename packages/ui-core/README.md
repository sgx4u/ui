# @sgx4u/ui

Framework-free core of the SGX4U UI library. `compileTokens` turns a DTCG Token file into CSS for a light Theme and a dark Theme. `defineBehavior`, `press`, `dismiss`, and `focusTrap` bind interaction to a Part. `defineComponent` generates a Props schema, an Agent card, and conformance checks for the button and dialog patterns. The Page document and the Agent tools arrive in later tasks.

It does not depend on React. The package is private and MIT until the first publish.

## Usage

```ts
import { compileTokens } from "@sgx4u/ui";

// `document` is a DTCG 2025.10 object with `light` and `dark` groups.
const css = compileTokens(document);
```

```ts
import { createChangePipeline, press } from "@sgx4u/ui";

const pipeline = createChangePipeline({ pending: false });
const bindings = press({
    pipeline,
    busyAnnouncement: "Busy",
    onPress() {
        return undefined;
    },
});
```

`import` loads `dist/index.js`. `require` loads `dist/index.cjs`. Types are listed first in both conditions.
