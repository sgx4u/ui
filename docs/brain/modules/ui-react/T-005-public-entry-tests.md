---
id: ui-react/T-005
title: Public-entry tests for @sgx4u/ui-react (waits for the library)
type: task
status: todo
depends_on: [repo/T-008]
links:
    - brain/modules/ui-react/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🔬 Public-entry Tests for the React Layer 🔬</h1>

<h3 align="center">Tests that use only the package's public entry prove Button, Dialog and the renderer, once the library is ready.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--005-0d9488?style=for-the-badge&labelColor=353535" alt="T-005" />
    <img src="https://img.shields.io/badge/UI--REACT-2563eb?style=for-the-badge&labelColor=353535" alt="Module ui-react" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

> [!WARNING]
> **Waits for the library.** Starts only after [repo/T-008](../repo/T-008-declare-library-ready.md) declares the UI library ready ([D-008](../../product.md#d-008)). Do not start it before the Owner says so.

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 5 of [`ui-react`](./README.md). This is seam 2 of the first milestone's four seams.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Button and Dialog pass the conformance tests generated from their Accessibility patterns: roles, names, states, keys, focus return, server render, in Chromium.
    - Rendering a Page document gives the same markup as the equivalent hand-written JSX.
- **Out:** Tests for `@sgx4u/ui` ([ui-core/T-001](../ui-core/T-001-public-entry-tests.md)); Export golden tests ([ui-react/export/T-001](./export/T-001-nextjs-export-golden-tests.md)).

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-react/test/` (public-entry tests)

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] Every bullet in Scope has a test that imports only the package's public entry.
- [ ] The full checks pass, including Chromium.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Module README: **Done when**

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
