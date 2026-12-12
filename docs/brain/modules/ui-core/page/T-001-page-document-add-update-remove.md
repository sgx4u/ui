---
id: ui-core/page/T-001
title: Page document with add, update and remove
type: task
status: done
depends_on: [ui-core/definitions/T-001]
links:
    - brain/modules/ui-core/page/README.md
    - brain/modules/ui-core/definitions/README.md
    - brain/product.md
graph: []
branch: task/ui-core-page-T-001
pr: https://github.com/sgx4u/ui/pull/23
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">📄 Page Document with add, update and remove 📄</h1>

<h3 align="center">A caller can create a Page document and change it through a Batch of add, update and remove Operations, with a Result report and all-or-nothing rejection.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE_PAGE-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/page" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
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

- [✔] add, update and remove apply and report exactly the Nodes and Props they changed.
- [✔] Any invalid Operation rejects the whole Batch and names its index and reason: an unknown Node id, an unknown Prop, a wrong type.
- [✔] A Button with no label and a Button nested in a Button are rejected.
- [✔] Page documents and Batches are plain JSON and round-trip unchanged; property tests show an invalid Batch at any position leaves the document equal to before.
- [✔] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Glossary: Page document, Node, Node id, Operation, Batch, Result report. No change; the entries already match.
- [✔] Module README: Code now lists `page-document.ts`, `operations.ts` and `batch.ts`. `history` stays planned for page/T-002.

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-core-page-T-001`. The Page document, add, update, remove, and the Result report are the work of this branch.
- 2026-12-12 · `createPageDocument` and `applyBatch` apply add, update and remove, or return the same document with the failing index and reason. `pnpm check` passed. The built entry is 8.26 kB brotli, so the limit is 9 kB.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Outside the file list.** `src/index.ts` exports `createPageDocument`, `applyBatch` and `PageError`, plus the Page document types. `exports.test.mjs`, `package.json`, `packages/ui-core/README.md`, `size-limit.config.js`, the ui-core manual (`04-page-document.md` and the reading lists), and `docs/brain/modules/ui-core/README.md` changed with that.
- **Catalog.** A Page catalog is a structural `PageComponent` list, not only `defineComponent` results. Button and Dialog in the tests come from `defineComponent`. Stack and the other containers are fixtures, because `defineComponent` only has the button and dialog patterns ([Q-001](../definitions/README.md#open-questions) is unchanged).
- **Interactive nesting.** The nesting error is a button pattern inside a button pattern. A Dialog may contain a Button, and a Button may contain a Dialog. A Dialog without a title is rejected. Heading-level warnings stay in [page/T-002](./T-002-move-set-style-and-history.md), so `warnings` is always empty here.
- **Size.** The brotli size of the built entry went from 6.14 kB to 8.26 kB. The limit in `size-limit.config.js` is now 9 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
