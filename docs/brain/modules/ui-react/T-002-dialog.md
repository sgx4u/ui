---
id: ui-react/T-002
title: The styled Dialog
type: task
status: done
depends_on: [ui-react/T-001, ui-core/behaviors/T-002, ui-core/definitions/T-002]
links:
    - brain/modules/ui-react/README.md
    - brain/modules/ui-core/behaviors/README.md
    - brain/product.md
graph: []
branch: task/ui-react-T-002
pr: https://github.com/sgx4u/ui/pull/28
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🪟 The Dialog 🪟</h1>

<h3 align="center">A developer can use Dialog (trigger, content, title, description, close) that traps focus, closes on Escape or an outside press, returns focus to the trigger and is named by its title.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/UI--REACT-2563eb?style=for-the-badge&labelColor=353535" alt="Module ui-react" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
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

- [✔] The generated dialog conformance tests pass in Chromium, and a Dialog without a title is reported.
- [✔] Two nested Dialogs close one at a time, top first.
- [✔] Focus returns to the trigger after close.
- [✔] Escape closes it with the `user` Origin, and a cancelled close keeps it open.
- [✔] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Manual chapter for `@sgx4u/ui-react`: Dialog

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-react-T-002`. The styled Dialog, its Definition, and the Chromium conformance suite are the work of this branch.
- 2026-12-12 · `Dialog` renders a native `<dialog>` through Dismiss and Focus trap. A title of only space is reported as `missing-title`. Nested dialogs share one stack and close top first. Escape records the `user` Origin, a cancelled close stays open, and focus returns to the trigger. `pnpm check` passed. The built entry is 6.56 kB brotli, including the `@sgx4u/ui` code it imports, so the limit is 7 kB.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Outside the file list.** `packages/ui-react/package.json` describes Dialog. `exports.test.mjs` expects `Dialog` and `dialogDefinition` beside Button. `size-limit.config.js` and `packages/ui-react/README.md` changed with that. The manual gained [chapter 2](../../../project/ui-react/02-dialog.md). The React manual index, the Button chapter, and the project reading list point at it. The module code tree lists `src/dialog/`.
- **What Dialog is.** The Definition lives beside the component, in `@sgx4u/ui-react`, which is the default in definitions Q-001. `title` names the dialog. `open` with `onOpenChange` is controlled. `defaultOpen` starts it open. `modal` defaults to true and then sets `aria-modal` and scroll lock. Recipe classes use the theme tokens `background`, `foreground`, and `border`.
- **Stack.** Every Dialog shares one layer stack. A parent places itself under dialogs nested inside it, and re-binds those listeners so the deepest one hears Escape last. Closing calls `close()` on the native dialog and then returns focus. The focus move from `close()` is swallowed so it does not dismiss the dialog underneath.
- **Pipeline.** The pipeline starts from the first open value. Opening later commits `open` to true, so a following Escape is a real change and Dismiss can record the `user` Origin.
- **Size.** The brotli size of the built entry, with the `@sgx4u/ui` code it imports, was 5.53 kB against a 6 kB limit. It is now 6.56 kB. The limit is 7 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
