---
id: ui-react
type: module
code: [packages/ui-react/]
graph: [dir:packages/ui-react]
updated: 2026-12-12
---

<div align="center">
<h1 align="center">⚛️ UI React ⚛️</h1>

<h3 align="center">`@sgx4u/ui-react`, the first Framework layer: the React renderer for Definitions, the styled Button, Dialog and Pricing Block, the Page document renderer, and Next.js Export.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/MODULE-2563eb?style=for-the-badge&labelColor=353535" alt="Module" />
    <img src="https://img.shields.io/badge/FRAMEWORK_LAYER-0d9488?style=for-the-badge&labelColor=353535" alt="Framework layer" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

1. A developer can render Button and Dialog in a React app as ordinary JSX with full types, and both behave and announce correctly with a keyboard and a screen reader (`<Button variant="outline" size="lg" onPress={save}>Save</Button>`).
2. A developer can render a Page document and get the same markup as the equivalent hand-written JSX, including on the server.
3. A caller can place the Pricing Block as one Node and change it through Operations.
4. After the toolkit is published, a Page document exports to a Next.js app that builds and passes the accessibility checks ([`ui-react/export`](./export/README.md)).
5. Once the library is ready, tests that use only the package's public entry prove goals 1 and 2 ([ui-react/T-005](./T-005-public-entry-tests.md)).

**Out of scope:** Framework layers other than React; Components beyond Button, Dialog and the Pricing Block (with the layout Components the Block needs); any editor interface; importing code back into a Page document.
**Done when:** tasks T-001 to T-005 are `done`, the export sub-module is finished or still waiting for the toolkit, and the manual describes what shipped.

<br />

<h2 id="sub-modules">📦 Sub-modules</h2>

In this order, after the module's own tasks:

- [`ui-react/export`](./export/README.md) — Next.js Export: a pure function from a Page document, Definitions and a Token file to files, checked by golden tests.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-react/       @sgx4u/ui-react. React is a peer dependency. `@sgx4u/ui` is the runtime dependency.
├── src/index.ts                 Button, Dialog, renderPage, the Pricing Block, and the Definitions
├── src/layer/render-part.ts     one Part, with Behavior attributes, listeners, and asChild
├── src/button/                  the styled Button, its Definition, and its Recipe
├── src/dialog/                  the styled Dialog, its Definition, and its Recipe
├── src/renderer/                Page document to React elements
└── src/blocks/                  PricingSection, PricingTier, and the layout Components

Later tasks add these under src/:
└── export/       Next.js Export                                      ui-react/export

Copied-in source stays thin: markup, Recipe and wiring only.
```

<br />

<h2 id="rules">📏 Rules</h2>

- The package imports `@sgx4u/ui` and React; nothing imports it back ([D-002](../../product.md#d-002)). React is a peer dependency and there is no other third-party runtime dependency.
- Styled Components are markup, Recipe and wiring only, with no behavior logic of their own, so a copy-in or an exported app can hold them ([D-006](../../product.md#d-006)).
- Server rendering works: Behaviors return attributes only, and nothing touches the DOM at module load.
- Concrete Definitions live here by default ([definitions Q-001](../ui-core/definitions/README.md)).
- Invariants that apply here: I-1 · I-2 · I-9 · I-12 · I-13 → [product](../../product.md#invariants).

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm codemap` -->

> 🤖 Generated from the task files by `pnpm codemap`. Do not edit by hand.

| ID                                                  | Task                                                           | Depends on                                                         | Status  |
| --------------------------------------------------- | -------------------------------------------------------------- | ------------------------------------------------------------------ | ------- |
| [ui-react/T-001](./T-001-react-layer-and-button.md) | The React layer minimum and the styled Button                  | ui-core/definitions/T-001, ui-core/tokens/T-001                    | ⬜ todo |
| [ui-react/T-002](./T-002-dialog.md)                 | The styled Dialog                                              | ui-react/T-001, ui-core/behaviors/T-002, ui-core/definitions/T-002 | ⬜ todo |
| [ui-react/T-003](./T-003-page-document-renderer.md) | Rendering a Page document in React                             | ui-react/T-002, ui-core/page/T-002                                 | ⬜ todo |
| [ui-react/T-004](./T-004-pricing-block.md)          | The Pricing Block                                              | ui-core/definitions/T-003, ui-core/agent/T-001, ui-react/T-003     | ⬜ todo |
| [ui-react/T-005](./T-005-public-entry-tests.md)     | Public-entry tests for @sgx4u/ui-react (waits for the library) | repo/T-008                                                         | ⬜ todo |

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../README.md) · [product](../../product.md)
- Manual: [`ui-react` manual](../../../project/ui-react/README.md), [Button](../../../project/ui-react/01-button.md), [Dialog](../../../project/ui-react/02-dialog.md), [a page](../../../project/ui-react/03-page.md), [the Pricing Block](../../../project/ui-react/04-pricing.md)
- Graph: the `dir:` node of this module's folder in `docs/graph/`, once [repo/T-007](../repo/T-007-adopt-codemap.md) creates the graph
