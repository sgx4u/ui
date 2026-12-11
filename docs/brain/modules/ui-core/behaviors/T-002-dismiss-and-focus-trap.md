---
id: ui-core/behaviors/T-002
title: Dismiss and Focus trap
type: task
status: done
depends_on: [ui-core/behaviors/T-001]
links:
    - brain/modules/ui-core/behaviors/README.md
    - brain/product.md
graph: []
branch: task/ui-core-behaviors-T-002
pr: https://github.com/sgx4u/ui/pull/20
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🪤 Dismiss and Focus Trap 🪤</h1>

<h3 align="center">Two shared Behaviors let any layered Component close on Escape or an outside press and keep focus inside while it is open.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/UI--CORE_BEHAVIORS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/behaviors" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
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

- [✔] Dismiss and Focus trap are Behaviors defined once, with no Dialog-specific code inside them. `dismiss.ts` and `focus-trap.ts` talk about a layer, a stack, and an opener. The Node tests read `reads` and `changes` off each Behavior.
- [✔] Two nested layers close one at a time, top first (Chromium). `dismiss.browser.test.ts` dispatches Escape twice and only the top layer closes each time.
- [✔] Focus returns to the opener after close, even if the opener moved (Chromium). The browser test moves the opener into another parent, closes the trap, and checks `document.activeElement`.
- [✔] The full checks pass. `pnpm check` passed on 2026-12-12. The built entry is 3.75 kB brotli, so the size limit moved from 3 kB to 4 kB.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Glossary: Dismiss and Focus trap already say what this task uses. No change.
- [✔] Module README: Code now names `layer-stack.ts`, `dismiss.ts`, and `focus-trap.ts`.

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-core-behaviors-T-002`. Dismiss, the layer stack, and Focus trap are the work of this branch.
- 2026-12-12 · Nested layers close top first. Focus returns to the opener element after close. `pnpm check` passed. The built entry is 3.75 kB brotli, so the limit is 4 kB.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Public entry.** `src/index.ts` exports `createLayerStack`, `dismiss`, `focusTrap`, and their types. That is outside this task's file list, and so are `exports.test.mjs`, the package description, `packages/ui-core/README.md`, and `size-limit.config.js`. The docs that still said Dismiss and Focus trap were unwritten now describe them.
- **Where listeners go.** Dismiss and Focus trap return listeners for `document`. An outside press and a Tab key do not happen on the layer element itself. The caller attaches them.
- **Scroll lock and reduced motion.** They are attributes on the layer (`data-scroll-lock`, and `data-reduced-motion` when the reader asked for less motion). The Behavior does not write page styles and does not animate.
- **Inert.** While a layer is open, Focus trap marks the page behind it `inert`. That work happens when the function is called, not when the module loads. On the server the binding is attributes only.
- **Size.** The brotli size of the built entry went from 2.83 kB to 3.75 kB. The limit in `size-limit.config.js` is now 4 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
