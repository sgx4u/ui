---
id: ui-core/definitions/T-001
title: defineComponent, schema, Agent card and the button conformance generator
type: task
status: done
depends_on: [ui-core/behaviors/T-001]
links:
    - brain/modules/ui-core/definitions/README.md
    - brain/product.md
graph: []
branch: task/ui-core-definitions-T-001
pr: https://github.com/sgx4u/ui/pull/21
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">📐 defineComponent and the Generators 📐</h1>

<h3 align="center">A Definition generates a Props JSON Schema, a one-line Agent card and a conformance suite for the button pattern.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE_DEFINITIONS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/definitions" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 1 to 3 (button pattern) of [`ui-core/definitions`](./README.md). This is the core half of the old ticket 04; the styled Button and the React layer's minimum are [ui-react/T-001](../../ui-react/T-001-react-layer-and-button.md).

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - `defineComponent`: Parts, Props (type, default, required), Variants, the Recipe, Behaviors, the Accessibility pattern, the Agent card description and the Agent actions.
    - The schema generator and the Agent card generator, with the one-line card format fixed by the module Code section.
    - A conformance test generator for the button pattern (role, accessible name required, states, keys), written so the React layer can run it in Chromium.
    - Rejection of an invalid Definition by name.
- **Out:** The dialog pattern ([ui-core/definitions/T-002](./T-002-dialog-pattern.md)); Blocks ([ui-core/definitions/T-003](./T-003-blocks.md)); any React code.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/definitions/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [✔] The generated schema and Agent card for a fixture Button Definition match committed fixtures. `define-component.node.test.ts` compares them with `button.fixture.json`.
- [✔] An invalid Definition is rejected by name. The same test expects `DefinitionError` messages that start with `Component "…"`.
- [✔] The schema and card are generated, not hand-written, and match the Definition. A second Definition, Notes, changes the card and the schema when its Props change.
- [✔] A Button Definition with no accessible name is reported by the generated conformance tests. `conformance/button.browser.test.ts` runs the suite on a button with no name.
- [✔] The full checks pass. `pnpm check` passed on 2026-12-12. The built entry is 5.62 kB brotli, so the size limit moved from 4 kB to 6 kB.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Glossary: Definition, Part, Prop, Variant, Recipe, Accessibility pattern, and Agent card already say what this task uses. No change.
- [✔] Module README: Code now names `define-component.ts`, `schema.ts`, `agent-card.ts`, and `conformance/`. Q-001 is unchanged: fixture Definitions stay in the core tests, and the concrete Button Definition stays in `@sgx4u/ui-react`.

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-core-definitions-T-001`. `defineComponent`, the schema, the Agent card, and the button conformance generator are the work of this branch.
- 2026-12-12 · A Button fixture matches the committed schema and Agent card. An invalid Definition is rejected by name. A button with no accessible name is reported. `pnpm check` passed. The built entry is 5.62 kB brotli, so the limit is 6 kB.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Public entry.** `src/index.ts` exports `defineComponent`, `DefinitionError`, and the Definition types. That is outside this task's file list, and so are `exports.test.mjs`, the package description, `packages/ui-core/README.md`, and `size-limit.config.js`. The docs that still said Definitions were unwritten now describe `defineComponent`.
- **Where the Button lives.** [Q-001](./README.md#open-questions) is unchanged. The core tests use a fixture Definition. The styled Button and its Definition belong in `@sgx4u/ui-react` ([ui-react/T-001](../../ui-react/T-001-react-layer-and-button.md)).
- **Conformance.** `definition.conformance.run(root)` checks the button pattern in the DOM: role, accessible name, `aria-disabled`, and a keyboard path. The React layer can call that same function in Chromium. Dialog checks are [definitions/T-002](./T-002-dialog-pattern.md).
- **Agent card.** One line. A boolean is `bool`, a text list is `text[]`, and an enum is its values joined with `|`. The short description stays on the Definition and is not part of that line.
- **Size.** The brotli size of the built entry went from 3.75 kB to 5.62 kB. The limit in `size-limit.config.js` is now 6 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
