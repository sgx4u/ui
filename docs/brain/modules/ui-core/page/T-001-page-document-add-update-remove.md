---
id: ui-core/page/T-001
title: Page document with add, update and remove
type: task
status: todo
depends_on: [ui-core/definitions/T-001]
links:
    - brain/modules/ui-core/page/README.md
    - brain/modules/ui-core/definitions/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">📄 Page Document with add, update and remove 📄</h1>

<h3 align="center">A caller can create a Page document and change it through a Batch of add, update and remove Operations, with a Result report and all-or-nothing rejection.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE_PAGE-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/page" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 1, 2 and 5 of [`ui-core/page`](./README.md). This is the old ticket 06.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - The Page document shape and Node id generation with an injectable generator.
    - `add`, `update` and `remove`, each compiled to RFC 6902 JSON Patch inside.
    - Validation against the generated Prop schemas and allowed children (fixture Definitions in tests; see definitions Q-001).
    - The accessibility rules that are errors: an interactive Node without an accessible name, and nested interactive Nodes.
    - The Result report shape.
- **Out:** `move`, `setStyle` and undo ([ui-core/page/T-002](./T-002-move-set-style-and-history.md)); rendering.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/page/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] add, update and remove apply and report exactly the Nodes and Props they changed.
- [ ] Any invalid Operation rejects the whole Batch and names its index and reason: an unknown Node id, an unknown Prop, a wrong type.
- [ ] A Button with no label and a Button nested in a Button are rejected.
- [ ] Page documents and Batches are plain JSON and round-trip unchanged; property tests show an invalid Batch at any position leaves the document equal to before.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Glossary: Page document, Node, Node id, Operation, Batch, Result report
- [ ] Module README: Code

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
