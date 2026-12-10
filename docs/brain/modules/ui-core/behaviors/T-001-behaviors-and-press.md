---
id: ui-core/behaviors/T-001
title: defineBehavior, the change pipeline and Press
type: task
status: todo
depends_on: [repo/T-003]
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
<h1 align="center">👆 Behaviors, the Pipeline and Press 👆</h1>

<h3 align="center">`defineBehavior` and one change pipeline exist, and Press turns every input path into exactly one activation.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE_BEHAVIORS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/behaviors" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 1 to 3 of [`ui-core/behaviors`](./README.md). This is the old ticket 03.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - `defineBehavior`, declaring what state it reads and which Changes it makes, returning attributes and listeners for a Part.
    - The change pipeline: Origin, cancelling callbacks, and an identical value is not a Change.
    - Press with every rule listed under the module Rules.
    - Attributes only during server rendering.
- **Out:** Dismiss and Focus trap ([ui-core/behaviors/T-002](./T-002-dismiss-and-focus-trap.md)); any Component.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/behaviors/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] `defineBehavior` returns attributes and listeners, and does no work at import.
- [ ] Every Change carries its Origin, and a callback can cancel it; a cancelled Change leaves state unchanged and records the Origin.
- [ ] Press activates exactly once for click, touch, Enter and Space, on a native button and on a non-button element (Chromium browser mode, plain elements).
- [ ] Disabled, focusable-when-disabled and pending behave as described, with the busy announcement; pending blocks a second press.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Glossary: Behavior, Press, Change, Origin
- [ ] Module README: Code

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
