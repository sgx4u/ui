---
id: ui-react/T-003
title: Rendering a Page document in React
type: task
status: done
depends_on: [ui-react/T-002, ui-core/page/T-002]
links:
    - brain/modules/ui-react/README.md
    - brain/modules/ui-core/page/README.md
    - brain/product.md
graph: []
branch: task/ui-react-T-003
pr: https://github.com/sgx4u/ui/pull/29
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🖼️ The Page Document Renderer 🖼️</h1>

<h3 align="center">A developer can render a Page document and get the same markup as the equivalent hand-written JSX, using the same Button and Dialog.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--003-0d9488?style=for-the-badge&labelColor=353535" alt="T-003" />
    <img src="https://img.shields.io/badge/UI--REACT-2563eb?style=for-the-badge&labelColor=353535" alt="Module ui-react" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 2 of [`ui-react`](./README.md). This is the old ticket 09.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - A renderer from a Page document and its Definitions to React elements, supporting server rendering.
    - Each Node's id available to the host as a data attribute, so an editor can map clicks to Nodes.
    - An unknown type renders a visible placeholder and reports it, instead of throwing.
    - A rerender after a Batch updates only the changed Nodes.
- **Out:** An editor interface; Blocks ([ui-react/T-004](./T-004-pricing-block.md)).

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-react/src/renderer/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [✔] Rendered and hand-written markup match for the fixture pages.
- [✔] Node ids are exposed as data attributes.
- [✔] Undo after a Batch rerenders the earlier page.
- [✔] Server rendering of a document works, and Dialog still passes its conformance tests when rendered from a document.
- [✔] An unknown type shows the placeholder.
- [✔] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Manual chapter for `@sgx4u/ui-react`: rendering a page

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-react-T-003`. The Page document renderer is the work of this branch.
- 2026-12-12 · `renderPage` draws a document with the same Button and Dialog a developer writes by hand, including on the server. Each Node id is `data-ui-node`. A Batch updates the changed Node and leaves the others in place. Undo renders the earlier page. An unknown type shows a placeholder and is reported. A Dialog from a document passes conformance. `pnpm check` passed. The built entry is 6.74 kB brotli, under the 7 kB limit.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Outside the file list.** `packages/ui-react/src/index.ts` exports `renderPage`. `exports.test.mjs` expects that name. `package.json` and `packages/ui-react/README.md` describe it. The manual gained [chapter 3](../../../project/ui-react/03-page.md). The React manual index, the Dialog chapter, and the project reading list point at it. The module code tree lists `src/renderer/`.
- **What the renderer is.** It does not apply Batches. The host passes the document `applyBatch` or `undoBatch` returned. The registry maps a type name to a function. That function receives the Node's props. Children are the rendered child Nodes, and a Node with no children does not pass `children`, so a Button still shows its `label`.
- **Unknown types.** A type missing from the registry, and a child id missing from the document, both render `Unknown component:` plus that name. `unknown` lists them in tree order, parent before children. The document is not changed.
- **Style.** `setStyle` values stay on the Node and are not written into the markup. The Pricing Block is the next task that places styled Nodes.
- **Size.** The brotli size of the built entry was 6.56 kB against a 7 kB limit. It is now 6.74 kB. The limit stays 7 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
