---
id: ui-core
type: module
code: [packages/ui-core/]
graph: [dir:packages/ui-core]
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🧱 UI Core 🧱</h1>

<h3 align="center">`@sgx4u/ui`, the framework-free core: Tokens, Behaviors, Definitions, the Page document, Operations, the Outline and the Agent tools.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/MODULE-2563eb?style=for-the-badge&labelColor=353535" alt="Module" />
    <img src="https://img.shields.io/badge/FRAMEWORK--FREE-16a34a?style=for-the-badge&labelColor=353535" alt="Framework-free" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

1. A developer or tool can compile Tokens, define Behaviors and Components, build and change Page documents through Operations, and give an AI agent the Outline and tools to do so, all without a UI framework ([`ui-core/tokens`](./tokens/README.md), [`ui-core/behaviors`](./behaviors/README.md), [`ui-core/definitions`](./definitions/README.md), [`ui-core/page`](./page/README.md), [`ui-core/agent`](./agent/README.md)).
2. The package never imports React, never touches the DOM when a module loads, never imports a Framework layer, and has no third-party runtime dependency ([D-002](../../product.md#d-002), [D-003](../../product.md#d-003)).
3. Everything a Component's agent-facing side needs (schema, Agent card, Agent actions, conformance tests) is generated from its Definition, never written by hand ([D-001](../../product.md#d-001)).
4. Once the library is ready, tests that use only the package's public entry prove the four behaviours in the first milestone's seam 1 (see [ui-core/T-001](./T-001-public-entry-tests.md)).

**Out of scope:** anything that needs React or the DOM at load; styled markup (that is [`ui-react`](../ui-react/README.md)); Framework layers other than React; theme editing through Operations; collaboration.
**Done when:** every sub-module is finished (its tasks are `done` or `cancelled`) and the public-entry tests of [ui-core/T-001](./T-001-public-entry-tests.md) pass.

<br />

<h2 id="sub-modules">📦 Sub-modules</h2>

In this order, after the module's own tasks:

- [`ui-core/tokens`](./tokens/README.md) — DTCG Token files compiled to CSS variables and a Tailwind CSS 4 `@theme inline` block.
- [`ui-core/behaviors`](./behaviors/README.md) — `defineBehavior`, the change pipeline, Press, Dismiss and Focus trap.
- [`ui-core/definitions`](./definitions/README.md) — `defineComponent`, the generated schema, Agent card and conformance tests, and Blocks.
- [`ui-core/page`](./page/README.md) — The Page document and the five Operations, with Batches, Result reports, undo and redo.
- [`ui-core/agent`](./agent/README.md) — The Outline and the three Agent tools.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-core/        @sgx4u/ui exists (repo/T-002). The public entry exports compileTokens, defineBehavior, press, dismiss, focusTrap, defineComponent, expandBlock, changeBlock, createPageDocument, applyBatch, createPageHistory, undoBatch, and redoBatch.
├── src/index.ts   the one public entry
├── package.json   private, MIT, types-first exports, no React dependency
├── tsconfig.json  library.json then browser.json
├── tsdown.config.ts
└── eslint.config.js   layer core

Later tasks add these under src/:
├── tokens/        DTCG Token files to CSS             ui-core/tokens
├── behaviors/     defineBehavior, change pipeline, Press, Dismiss, Focus trap   ui-core/behaviors
├── definitions/   defineComponent, schema, Agent card, conformance generator, Blocks   ui-core/definitions
├── page/          Page document, Operations, Batches, history   ui-core/page
└── agent/         Outline and the Agent tools         ui-core/agent
```

<br />

<h2 id="rules">📏 Rules</h2>

- The public entry is the contract. The Operation set is part of it: adding an Operation is a caller-visible change, and renaming or removing one is breaking ([page D-001](./page/README.md#d-001)).
- No module does work at import. Token compilation, Behaviors and Definitions run only when called, and the same input always gives the same output.
- Focused unit tests are written with each task. The tests that go only through the public entry wait for [repo/T-008](../repo/T-008-declare-library-ready.md) ([D-008](../../product.md#d-008)).
- Invariants that apply here: I-1 · I-2 · I-3 · I-4 · I-5 · I-9 · I-10 · I-11 · I-12 → [product](../../product.md#invariants).

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm codemap` -->

> 🤖 Generated from the task files by `pnpm codemap`. Do not edit by hand.

| ID                                             | Task                                                     | Depends on | Status  |
| ---------------------------------------------- | -------------------------------------------------------- | ---------- | ------- |
| [ui-core/T-001](./T-001-public-entry-tests.md) | Public-entry tests for @sgx4u/ui (waits for the library) | repo/T-008 | ⬜ todo |

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../README.md) · [product](../../product.md)
- Manual: [`ui-core` manual](../../../project/ui-core/README.md)
- Graph: the `dir:` node of this module's folder in `docs/graph/`, once [repo/T-007](../repo/T-007-adopt-codemap.md) creates the graph
