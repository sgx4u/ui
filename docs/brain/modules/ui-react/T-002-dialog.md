---
id: ui-react/T-002
title: The styled Dialog
type: task
status: todo
depends_on: [ui-react/T-001, ui-core/behaviors/T-002, ui-core/definitions/T-002]
links:
    - brain/modules/ui-react/README.md
    - brain/modules/ui-core/behaviors/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🪟 The Dialog 🪟</h1>

<h3 align="center">A developer can use Dialog (trigger, content, title, description, close) that traps focus, closes on Escape or an outside press, returns focus to the trigger and is named by its title.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/UI--REACT-2563eb?style=for-the-badge&labelColor=353535" alt="Module ui-react" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 1 of [`ui-react`](./README.md). This is the React half of the old ticket 05.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - The Dialog Definition with its Parts, Props (open, default open, modal), the dialog Accessibility pattern (a title is required), and the Agent actions open and close.
    - The styled Dialog, using the native dialog element when the platform has it, with Recipe classes from the earlier library as reference.
    - Scroll lock while modal, and reduced motion respected, through the shared Behaviors.
- **Out:** Popovers, menus, non-modal layers beyond what Dismiss needs for nesting.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-react/src/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] The generated dialog conformance tests pass in Chromium, and a Dialog without a title is reported.
- [ ] Two nested Dialogs close one at a time, top first.
- [ ] Focus returns to the trigger after close.
- [ ] Escape closes it with the `user` Origin, and a cancelled close keeps it open.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Manual chapter for `@sgx4u/ui-react`: Dialog

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
