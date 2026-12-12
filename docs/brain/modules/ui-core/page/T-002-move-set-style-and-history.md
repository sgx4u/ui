---
id: ui-core/page/T-002
title: move, setStyle, and undo and redo
type: task
status: done
depends_on: [ui-core/page/T-001]
links:
    - brain/modules/ui-core/page/README.md
    - brain/product.md
graph: []
branch: task/ui-core-page-T-002
pr: https://github.com/sgx4u/ui/pull/24
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">↩️ move, setStyle and History ↩️</h1>

<h3 align="center">A caller can move and style Nodes with Token names, and undo and redo whole Batches, with the Origin kept on each entry.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/UI--CORE_PAGE-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/page" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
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

- [✔] move keeps Node ids and rejects cycles; Node ids survive any sequence of moves (property test).
- [✔] setStyle accepts only allowed keys with Token names.
- [✔] For any generated valid Batch, applying it and then undoing it gives an equal Page document, and redo gives back the result (property test).
- [✔] Undo can be limited to one Origin, and history entries report their Origin.
- [✔] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Glossary: Origin now includes a recorded Batch, and a history entry keeps it.
- [✔] Module README: Code now lists `history.ts` beside the Operation files.

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-core-page-T-002`. Move, setStyle, undo and redo, and the skipped-heading warning are the work of this branch.
- 2026-12-12 · `move` keeps Node ids and rejects a move into a Node's own subtree. `setStyle` accepts Token names on the Component's style keys. `undoBatch` and `redoBatch` apply the stored inverse and forward JSON Patch, and undo can require one Origin. `pnpm check` passed. The built entry is 9.47 kB brotli, so the limit is 10 kB.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Outside the file list.** `src/index.ts` exports `createPageHistory`, `undoBatch`, and `redoBatch`, plus the history and move and setStyle types. `exports.test.mjs`, `package.json`, `packages/ui-core/README.md`, `size-limit.config.js`, the page chapter of the manual, the glossary Origin entry, and `docs/brain/modules/ui-core/README.md` changed with that.
- **History.** The caller passes the limit to `createPageHistory`. The smallest limit is 1. There is no hidden default. A Batch is recorded only when both a history and an Origin are passed. A rejected Batch does not clear redo. A move that leaves the Node where it was records nothing and still clears redo.
- **Style and headings.** A Token name is a dotted path such as `space.4` or `color.background`. A hex colour, a function colour, a single word, and a hyphenated class name are rejected. Style is stored on the Node, not in Props. `defineComponent` still has no style keys; the catalog's `styles` list is the allow-list (definitions Q-001 is unchanged). A heading is a Component whose pattern is `heading`, and its `level` Prop is the string `"1"` through `"6"`. A skip is a warning, not a rejection.
- **Index.** A move index is the position after the Node has left its old parent.
- **Size.** The brotli size of the built entry went from 8.26 kB to 9.47 kB. The limit in `size-limit.config.js` is now 10 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
