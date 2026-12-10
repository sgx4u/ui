---
id: ui-core/page/T-002
title: move, setStyle, and undo and redo
type: task
status: todo
depends_on: [ui-core/page/T-001]
links:
    - brain/modules/ui-core/page/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">↩️ move, setStyle and History ↩️</h1>

<h3 align="center">A caller can move and style Nodes with Token names, and undo and redo whole Batches, with the Origin kept on each entry.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/UI--CORE_PAGE-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/page" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 3 and 4 of [`ui-core/page`](./README.md). This is the old ticket 07, completing the five Operations.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - `move` to a parent and an index, keeping the Node id; moving a Node into its own subtree is rejected.
    - `setStyle` with the style keys a Definition allows (such as spacing, radius and colour roles), whose values must be Token names. Raw colours and class names are rejected.
    - Undo and redo by applying the stored inverse JSON Patch of each Batch, with a history limit, a cleared redo stack after a new Batch, and an undo limited to the chosen Origin.
    - A warning for a skipped heading level.
- **Out:** Collaboration, merging histories.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/page/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] move keeps Node ids and rejects cycles; Node ids survive any sequence of moves (property test).
- [ ] setStyle accepts only allowed keys with Token names.
- [ ] For any generated valid Batch, applying it and then undoing it gives an equal Page document, and redo gives back the result (property test).
- [ ] Undo can be limited to one Origin, and history entries report their Origin.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Glossary: Origin if the history sharpened it
- [ ] Module README: Code

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
