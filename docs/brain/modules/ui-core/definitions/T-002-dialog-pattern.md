---
id: ui-core/definitions/T-002
title: The dialog pattern in the conformance generator
type: task
status: todo
depends_on: [ui-core/definitions/T-001, ui-core/behaviors/T-002]
links:
    - brain/modules/ui-core/definitions/README.md
    - brain/modules/ui-core/behaviors/README.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🪟 The Dialog Pattern 🪟</h1>

<h3 align="center">The conformance generator knows the dialog Accessibility pattern, and a Dialog Definition without a title is reported.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/UI--CORE_DEFINITIONS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/definitions" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 3 (dialog pattern) of [`ui-core/definitions`](./README.md). This is a slice the old ticket 05 bundled into one; the styled Dialog is [ui-react/T-002](../../ui-react/T-002-dialog.md).

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - The dialog pattern: a title is required, the roles and states of a modal, focus return, and the open and close Agent actions.
    - Generated conformance tests for it, runnable in Chromium by the React layer.
- **Out:** The Dialog markup and Recipe ([ui-react/T-002](../../ui-react/T-002-dialog.md)).

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/definitions/conformance/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] A fixture Dialog Definition passes the generated dialog conformance tests, and one without a title is reported.
- [ ] Escape closing it carries the `user` Origin, and a cancelled close keeps it open (in the generated suite).
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Module README: Code

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
