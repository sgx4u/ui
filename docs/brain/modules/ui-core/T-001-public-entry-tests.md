---
id: ui-core/T-001
title: Public-entry tests for @sgx4u/ui (waits for the library)
type: task
status: todo
depends_on: [repo/T-008]
links:
    - brain/modules/ui-core/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🔬 Public-entry Tests for the Core 🔬</h1>

<h3 align="center">Tests that use only the package's public entry prove Tokens, Behaviors, Definitions, Page documents and the Agent tools, once the library is ready.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

> [!WARNING]
> **Waits for the library.** Starts only after [repo/T-008](../repo/T-008-declare-library-ready.md) declares the UI library ready ([D-008](../../product.md#d-008)). The Owner decided on 2026-12-06 that the entry-point tests wait. Do not start it before the Owner says so.

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 4 of the [ui-core module](./README.md). This is seam 1 of the first milestone's four seams.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Tokens compile to the expected CSS, through the public entry only (the failing-contrast case joins when [ui-core/tokens/T-002](./tokens/T-002-contrast-gate.md) is done).
    - Behaviors give the right attributes and Changes for each input, and run in Chromium browser mode for keyboard and focus.
    - Definitions generate the expected schema and Agent card.
    - Operations, Batches, undo and redo are covered by property tests: applying a Batch and then undoing it gives back an equal Page document; an invalid Batch changes nothing and names the failing Operation; Node ids survive `move`; Page documents survive a JSON round trip.
    - The Agent tools return the documented shapes.
- **Out:** Tests for `@sgx4u/ui-react` ([ui-react/T-005](../ui-react/T-005-public-entry-tests.md)); unit tests, which each task already wrote.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/test/` (public-entry tests)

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
