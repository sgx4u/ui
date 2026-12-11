# @sgx4u/ui

Framework-free core of the SGX4U UI library. `compileTokens` turns a DTCG Token file into CSS for a light Theme and a dark Theme. `defineBehavior` and `press` bind interaction to a Part. Definitions, the Page document, and the Agent tools arrive in later tasks.

It does not depend on React. The package is private and MIT until the first publish.

## Usage

```ts
import { compileTokens } from "@sgx4u/ui";

// `document` is a DTCG 2025.10 object with `light` and `dark` groups.
const css = compileTokens(document);
```

```ts
import { press, createChangePipeline } from "@sgx4u/ui";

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
