---
id: ui-core/behaviors/T-002
title: Dismiss and Focus trap
type: task
status: todo
depends_on: [ui-core/behaviors/T-001]
links:
    - brain/modules/ui-core/behaviors/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🪤 Dismiss and Focus Trap 🪤</h1>

<h3 align="center">Two shared Behaviors let any layered Component close on Escape or an outside press and keep focus inside while it is open.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/UI--CORE_BEHAVIORS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/behaviors" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 4 and 5 of [`ui-core/behaviors`](./README.md). This is the core half of the old ticket 05; the Dialog itself is [ui-react/T-002](../../ui-react/T-002-dialog.md).

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Dismiss: Escape, outside press and focus leaving, with a layer stack so only the topmost layer reacts.
    - Focus trap: first focusable on open (or a chosen one), Tab and Shift+Tab wrap, focus returns on close, the page behind is inert while modal.
    - Scroll lock while modal, and reduced motion respected, as Behavior attributes.
- **Out:** The Dialog Definition and markup ([ui-core/definitions/T-002](../definitions/T-002-dialog-pattern.md), [ui-react/T-002](../../ui-react/T-002-dialog.md)).

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/behaviors/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] Dismiss and Focus trap are Behaviors defined once, with no Dialog-specific code inside them.
- [ ] Two nested layers close one at a time, top first (Chromium).
- [ ] Focus returns to the opener after close, even if the opener moved (Chromium).
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Glossary: Dismiss, Focus trap
- [ ] Module README: Code

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
