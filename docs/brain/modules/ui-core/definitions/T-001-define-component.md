---
id: ui-core/definitions/T-001
title: defineComponent, schema, Agent card and the button conformance generator
type: task
status: todo
depends_on: [ui-core/behaviors/T-001]
links:
    - brain/modules/ui-core/definitions/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">📐 defineComponent and the Generators 📐</h1>

<h3 align="center">A Definition generates a Props JSON Schema, a one-line Agent card and a conformance suite for the button pattern.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE_DEFINITIONS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/definitions" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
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

- [ ] The generated schema and Agent card for a fixture Button Definition match committed fixtures.
- [ ] An invalid Definition is rejected by name.
- [ ] The schema and card are generated, not hand-written, and match the Definition.
- [ ] A Button Definition with no accessible name is reported by the generated conformance tests.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Glossary: Definition, Part, Prop, Variant, Recipe, Accessibility pattern, Agent card
- [ ] Module README: Code and Q-001 if the answer changed

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
