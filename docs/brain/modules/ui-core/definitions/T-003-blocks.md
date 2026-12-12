---
id: ui-core/definitions/T-003
title: Block support in defineComponent
type: task
status: done
depends_on: [ui-core/page/T-002]
links:
    - brain/modules/ui-core/definitions/README.md
    - brain/modules/ui-core/page/README.md
graph: []
branch: task/ui-core-definitions-T-003
pr: https://github.com/sgx4u/ui/pull/25
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🧱 Blocks 🧱</h1>

<h3 align="center">A Definition may declare its markup as a tree of Nodes with its own Props mapped onto inner Nodes, so a whole section is one decision.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--003-0d9488?style=for-the-badge&labelColor=353535" alt="T-003" />
    <img src="https://img.shields.io/badge/UI--CORE_DEFINITIONS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/definitions" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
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

- [✔] A fixture Block renders its inner Nodes from its own Props.
- [✔] Inner Nodes cannot be changed in ways the Block does not expose.
- [✔] Its schema and Agent card are generated and match fixtures.
- [✔] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Glossary: Block now says inner Nodes change only through the Props the Block exposes.
- [✔] Module README: Code now lists `blocks/` for markup, expand, and edits.

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-core-definitions-T-003`. Block markup in `defineComponent`, expanding it into Nodes, and refusing edits the Block does not expose are the work of this branch.
- 2026-12-12 · A fixture Notice Block expands its Props into inner Nodes. `changeBlock` writes an exposed mapping and rejects a hidden Node, an add, and a remove. The schema and Agent card match the fixture. `pnpm check` passed. The built entry is 10.58 kB brotli, so the limit is 11 kB.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Outside the file list.** `define-component.ts` accepts `pattern: "block"`, requires markup, and does not require Parts or Behaviors. `definition-types.ts` records the markup and widens the pattern. `src/index.ts` exports `expandBlock` and `changeBlock`. `exports.test.mjs`, `package.json`, `packages/ui-core/README.md`, `size-limit.config.js`, the definitions chapter of the manual, and `docs/brain/modules/ui-core/README.md` changed with that.
- **What a Block is.** Markup is a tree. A Node prop is `{ from: "title" }` or `{ fixed: ... }`. `exposed: true` lets `changeBlock` write a mapped Prop by Node id. Add, remove, and a Node that is not exposed are rejected. The fixture is Notice, not the Pricing Block. [Q-001](./README.md#open-questions) is unchanged. The styled Pricing Block belongs in `@sgx4u/ui-react` ([ui-react/T-004](../../ui-react/T-004-pricing-block.md)).
- **Page document.** This task does not place a Block on a Page document. `expandBlock` returns the inner tree. Wiring that tree into `applyBatch` belongs with the React Block.
- **Size.** The brotli size of the built entry went from 9.47 kB to 10.58 kB. The limit in `size-limit.config.js` is now 11 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
