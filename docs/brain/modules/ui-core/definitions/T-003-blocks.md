---
id: ui-core/definitions/T-003
title: Block support in defineComponent
type: task
status: todo
depends_on: [ui-core/page/T-002]
links:
    - brain/modules/ui-core/definitions/README.md
    - brain/modules/ui-core/page/README.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🧱 Blocks 🧱</h1>

<h3 align="center">A Definition may declare its markup as a tree of Nodes with its own Props mapped onto inner Nodes, so a whole section is one decision.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--003-0d9488?style=for-the-badge&labelColor=353535" alt="T-003" />
    <img src="https://img.shields.io/badge/UI--CORE_DEFINITIONS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/definitions" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 4 of [`ui-core/definitions`](./README.md). This is the core half of the old ticket 10; the Pricing Block itself is [ui-react/T-004](../../ui-react/T-004-pricing-block.md).

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Block support in `defineComponent`: markup as Nodes, with Block Props mapped onto inner Nodes.
    - Inner Nodes are not separately addressable unless the Block exposes them.
    - Agent cards and schemas for a Block come from its Definition like any other.
- **Out:** Concrete Blocks and the layout Components they need ([ui-react/T-004](../../ui-react/T-004-pricing-block.md)).

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/definitions/blocks/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] A fixture Block renders its inner Nodes from its own Props.
- [ ] Inner Nodes cannot be changed in ways the Block does not expose.
- [ ] Its schema and Agent card are generated and match fixtures.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Glossary: Block
- [ ] Module README: Code

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
