---
id: ui-core/behaviors/T-001
title: defineBehavior, the change pipeline and Press
type: task
status: done
depends_on: [repo/T-003]
links:
    - brain/modules/ui-core/behaviors/README.md
    - brain/product.md
graph: []
branch: task/ui-core-behaviors-T-001
pr: https://github.com/sgx4u/ui/pull/19
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">👆 Behaviors, the Pipeline and Press 👆</h1>

<h3 align="center">`defineBehavior` and one change pipeline exist, and Press turns every input path into exactly one activation.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE_BEHAVIORS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/behaviors" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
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

- [✔] `defineBehavior` returns attributes and listeners, and does no work at import. The Node tests call it after import and, with no document, get attributes and empty listeners.
- [✔] Every Change carries its Origin, and a callback can cancel it; a cancelled Change leaves state unchanged and records the Origin. `change-pipeline.node.test.ts` covers a normal Change, an identical value, and a cancelled Change.
- [✔] Press activates exactly once for click, touch, Enter and Space, on a native button and on a non-button element (Chromium browser mode, plain elements). `press.browser.test.ts` dispatches those events on a `button` and a `div`.
- [✔] Disabled, focusable-when-disabled and pending behave as described, with the busy announcement; pending blocks a second press. The browser test checks a focusable disabled Part, a second press while a Promise is pending, and the polite live text after one second.
- [✔] The full checks pass. `pnpm check` passed on 2026-12-12.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Glossary: Behavior, Press, Change, and Origin already say what this task uses. No change.
- [✔] Module README: Code now names `change-pipeline.ts`, `define-behavior.ts`, and `press.ts`.

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-core-behaviors-T-001`. `defineBehavior`, the change pipeline, and Press are the work of this branch.
- 2026-12-12 · Press activates once per click, touch, Enter, and Space. A cancelled Change keeps its Origin and does not change state. `pnpm check` passed. The built entry is 2.83 kB brotli, inside the 3 kB limit.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Public entry.** `src/index.ts` exports `createChangePipeline`, `defineBehavior`, `press`, and their types, beside `compileTokens`. That is outside this task's file list, and so are `exports.test.mjs`, the package description, and `packages/ui-core/README.md`. The docs that still said Behaviors were unwritten now name Press.
- **Server rendering.** With no `document`, `defineBehavior` returns attributes and an empty listener map. The caller attaches listeners in the browser.
- **Busy text.** The polite announcement is the `busyAnnouncement` string the caller passes. There is no built-in phrase.
- **A thrown handler.** Press settles `pending` and does not rethrow from the DOM listener. A browser does not reliably return that exception from `dispatchEvent`.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
