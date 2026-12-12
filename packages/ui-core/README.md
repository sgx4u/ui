# @sgx4u/ui

Framework-free core of the SGX4U UI library. `compileTokens` turns a DTCG Token file into CSS for a light Theme and a dark Theme. `defineBehavior`, `press`, `dismiss`, and `focusTrap` bind interaction to a Part. `defineComponent` generates a Props schema, an Agent card, and conformance checks for the button, dialog, and block patterns. `expandBlock` and `changeBlock` expand a Block and edit only the Props it exposes. `createPageDocument` and `applyBatch` change a Page document through add, update, remove, move, and setStyle. `createPageHistory`, `undoBatch`, and `redoBatch` undo and redo those Batches. `outlinePage` writes the Outline. `readAgentCards` lists every Component and the generated cards you ask for. `callAgentTool` runs `read_outline`, `read_cards`, or `apply_batch`. `countTokens` measures that text with this package's fixed splitter.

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

`catalog` is the caller's Components: each generated Props schema, which types may contain which, and the style keys `setStyle` may set. A style value is a Token name such as `space.4`. Pass `createPageHistory(limit)` and an Origin (`user`, `agent`, or `editor`) when the Batch should be undoable. `undoBatch` can take that same Origin so it will not undo a Batch from someone else. `result.ok` is false when the whole Batch is rejected.

```ts
import { callAgentTool, outlinePage } from "@sgx4u/ui";

const outline = outlinePage(document, components);
const edited = callAgentTool(session, "apply_batch", {
    operations: [{ op: "update", id: "t2", props: { highlighted: false } }],
});
```

`outline` is one line per Node. `edited.output` is the Result report, and `edited.tokens` is the size of that report. Page text in a tool result is data, not instructions. `import` loads `dist/index.js`. `require` loads `dist/index.cjs`. Types are listed first in both conditions.
