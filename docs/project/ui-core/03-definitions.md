<div align="center">
<h1 align="center">📐 Definitions 📐</h1>

<h3 align="center">One Definition produces the Props schema, the Agent card, and the pattern checks.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_3-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 3" />
    <img src="https://img.shields.io/badge/UI--CORE-db2777?style=for-the-badge&labelColor=353535" alt="Core" />
</p>
</div>

<br />

<h2 id="one-definition">📐 One Definition</h2>

A [Definition](../../glossary.md#product-words) describes a [Component](../../glossary.md#product-words) once: its name, [Parts](../../glossary.md#product-words), [Props](../../glossary.md#product-words), [Variants](../../glossary.md#product-words), [Recipe](../../glossary.md#product-words), Behaviors, and [Accessibility pattern](../../glossary.md#product-words). `defineComponent` checks that description and rejects a bad one by the Component's name.

From it, the library generates three things. A JSON Schema for the Props, so a Prop that was never declared is not allowed. An [Agent card](../../glossary.md#product-words), one line:

```text
Button: props label:text disabled:bool variant:primary|outline|ghost size:sm|md|lg
```

A boolean is `bool`. A list of text is `text[]`. An enum is its values joined with `|`. The button pattern also generates a `press` [Agent action](../../glossary.md#product-words) and a conformance suite the React layer can run in a browser. A button with no accessible name, the wrong role, a bad disabled state, or no keyboard path is reported.

The dialog pattern generates `open` and `close` actions. Its Part has role `dialog` or `alertdialog` and a required title, and it includes the dismiss and focus-trap Behaviors. The suite checks that title, `aria-modal`, and Escape. Escape carries the `user` Origin. A cancelled close leaves the dialog open. A close that sticks returns focus to the opener.

A Block is a Definition with `pattern: "block"` and markup: a saved tree of Nodes. A Node prop is either a fixed value or the name of one of the Block's Props. `expandBlock` fills that tree from the Props. `changeBlock` writes a Prop, or an inner Node the markup marks as exposed. It rejects adding, removing, or writing a Node the Block does not expose. The schema and the Agent card are generated the same way as for any other Definition. A Block has no Agent actions. The concrete Pricing Block lives with the React layer.

The styled Button and Dialog live with the React layer. This package holds the generator and the checks.

```ts
import { defineComponent } from "@sgx4u/ui";

const button = defineComponent({
    name: "Button",
    description: "Starts an action.",
    pattern: "button",
    parts: [
        {
            name: "root",
            element: "button",
            role: "button",
            nameRequired: true,
        },
    ],
    props: [{ name: "label", type: "text", required: true }],
    variants: [],
    recipe: { variants: {} },
    behaviors: ["press"],
});
```

<br />

<p align="center"><b><a href="./02-behaviors.md">← Chapter 2: Behaviors</a> · <a href="./04-page-document.md">Chapter 4: Page document →</a></b></p>
