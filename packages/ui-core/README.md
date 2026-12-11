# @sgx4u/ui

Framework-free core of the SGX4U UI library. `compileTokens` turns a DTCG Token file into CSS for a light Theme and a dark Theme. `defineBehavior`, `press`, `dismiss`, and `focusTrap` bind interaction to a Part. `defineComponent` generates a Props schema, an Agent card, and conformance checks for the button and dialog patterns. `createPageDocument` and `applyBatch` change a Page document through add, update, and remove. The Agent tools arrive in a later task.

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

```ts
import { applyBatch, createPageDocument } from "@sgx4u/ui";

const page = createPageDocument({ type: "Stack", catalog });
const { document, result } = applyBatch(
    page,
    [{ op: "update", id: page.root, props: { gap: "md" } }],
    { catalog },
);
```

`catalog` is the caller's Components: each generated Props schema, and which types may contain which. `result.ok` is false when the whole Batch is rejected. `import` loads `dist/index.js`. `require` loads `dist/index.cjs`. Types are listed first in both conditions.
