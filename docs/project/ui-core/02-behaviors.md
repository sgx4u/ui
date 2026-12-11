<div align="center">
<h1 align="center">🕹️ Behaviors 🕹️</h1>

<h3 align="center">Interaction is written once. Press, Dismiss, and Focus trap share one change pipeline.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_2-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 2" />
    <img src="https://img.shields.io/badge/UI--CORE-db2777?style=for-the-badge&labelColor=353535" alt="Core" />
</p>
</div>

<br />

<h2 id="one-pipeline">🔁 One pipeline</h2>

A [Change](../../glossary.md#product-words) is one update to Behavior state. It goes through `createChangePipeline`, and it carries an [Origin](../../glossary.md#product-words): `user`, `agent`, or `editor`. A callback can cancel it. Cancelling leaves the state as it was and still records who asked. Setting a value that is already the current one does not create a Change.

<br />

<h2 id="defining-a-behavior">🕹️ Defining a Behavior</h2>

`defineBehavior` names the state a [Behavior](../../glossary.md#product-words) reads and the Changes it may make. Calling it returns the attributes and listeners for one [Part](../../glossary.md#product-words). Importing `@sgx4u/ui` does not run a Behavior. On the server, where there is no document, the binding has attributes only.

<br />

<h2 id="press">👆 Press</h2>

[Press](../../glossary.md#product-words) turns a click, a touch, Enter, and Space into one activation.

- Enter activates on keydown. Space activates on keyup.
- A native button listens for click only, because the browser already turns those keys into a click. A non-button element handles the keys itself.
- Disabled blocks activation. The Part can stay focusable.
- While an async handler is still running, a second press does nothing. After one second, a polite live region announces the busy text you passed in.

```ts
import { createChangePipeline, press } from "@sgx4u/ui";

const pipeline = createChangePipeline({ pending: false });
const bindings = press({
    pipeline,
    busyAnnouncement: "Saving",
    onPress() {
        return save();
    },
});
```

<br />

<h2 id="dismiss">🚪 Dismiss</h2>

[Dismiss](../../glossary.md#product-words) closes the top layer on Escape, an outside press, or focus leaving that layer. Layers share one stack from `createLayerStack`. The top layer is the last one opened. A layer underneath waits.

Attach the listeners to `document`. An outside press does not happen on the layer itself. Closing commits `open` to false through the change pipeline, so a callback can cancel it and the layer stays open.

```ts
import { createChangePipeline, createLayerStack, dismiss } from "@sgx4u/ui";

const stack = createLayerStack();
const pipeline = createChangePipeline({ open: true });
const bindings = dismiss({
    stack,
    pipeline,
    layer,
    open: true,
    onDismiss() {
        closeLayer();
    },
});
```

<br />

<h2 id="focus-trap">🪤 Focus trap</h2>

[Focus trap](../../glossary.md#product-words) keeps Tab and Shift+Tab inside the top layer. On open it focuses the first focusable element, or the element you pass as `initial`. On close it focuses the opener element, even when that opener has moved elsewhere in the page.

While the layer is open, the page behind it is inert. The layer carries `data-scroll-lock="true"`. When the reader has asked for reduced motion, it also carries `data-reduced-motion="true"`. The Behavior does not write page styles and does not animate. Attach the Tab listener to `document`.

```ts
import { createLayerStack, focusTrap } from "@sgx4u/ui";

const stack = createLayerStack();
const bindings = focusTrap({
    stack,
    layer,
    opener,
    open: true,
});
```

<br />

<p align="center"><b><a href="./01-tokens.md">← Chapter 1: Tokens</a> · <a href="./03-definitions.md">Chapter 3: Definitions →</a></b></p>
