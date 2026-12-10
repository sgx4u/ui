---
id: ui-react/T-003
title: Rendering a Page document in React
type: task
status: todo
depends_on: [ui-react/T-002, ui-core/page/T-002]
links:
    - brain/modules/ui-react/README.md
    - brain/modules/ui-core/page/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🖼️ The Page Document Renderer 🖼️</h1>

<h3 align="center">A developer can render a Page document and get the same markup as the equivalent hand-written JSX, using the same Button and Dialog.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--003-0d9488?style=for-the-badge&labelColor=353535" alt="T-003" />
    <img src="https://img.shields.io/badge/UI--REACT-2563eb?style=for-the-badge&labelColor=353535" alt="Module ui-react" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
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

- [ ] Rendered and hand-written markup match for the fixture pages.
- [ ] Node ids are exposed as data attributes.
- [ ] Undo after a Batch rerenders the earlier page.
- [ ] Server rendering of a document works, and Dialog still passes its conformance tests when rendered from a document.
- [ ] An unknown type shows the placeholder.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Manual chapter for `@sgx4u/ui-react`: rendering a page

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
