---
id: ui-core/behaviors
type: module
code: [packages/ui-core/src/behaviors/]
graph: [dir:packages/ui-core/src/behaviors]
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🕹️ Behaviors 🕹️</h1>

<h3 align="center">Framework-free units of interaction, written once and shared: Press, Dismiss and Focus trap, all through one change pipeline.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/SUB--MODULE-16a34a?style=for-the-badge&labelColor=353535" alt="Sub-module" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

1. A Component author can define a Behavior with `defineBehavior`, declaring the state it reads and the Changes it may make, and returning the attributes and listeners a Part needs.
2. Every state update goes through one change pipeline. Each Change carries its Origin (`user`, `agent` or `editor`), a callback can cancel it, and a value identical to the current one is not a Change.
3. **Press** turns a click, a touch, Enter and Space into one activation, with disabled and pending (async) states.
4. **Dismiss** closes a layer on Escape, an outside press or focus leaving it, and only the topmost layer reacts.
5. **Focus trap** keeps focus inside a modal layer while it is open and returns focus to the opener when it closes.

**Out of scope:** any Component; popovers, menus and non-modal layers beyond what Dismiss needs for nesting.
**Done when:** every goal has passing unit tests, including Chromium browser-mode tests on plain elements for the keyboard and focus paths.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-core/src/behaviors/
├── change-pipeline.ts   createChangePipeline          behaviors/T-001
├── define-behavior.ts   defineBehavior                behaviors/T-001
├── press.ts             Press                         behaviors/T-001
├── layer-stack.ts       createLayerStack              behaviors/T-002
├── dismiss.ts           Dismiss                       behaviors/T-002
└── focus-trap.ts        Focus trap                    behaviors/T-002
```

<br />

<h2 id="rules">📏 Rules</h2>

- Behaviors never touch the DOM while a module loads, and they work during server rendering by returning attributes only.
- **Press:** Enter activates on keydown and Space on keyup; no double activation for a native button; keyboard activation for a non-button element; disabled is blocked but may stay focusable; pending blocks a second press while an async handler runs, with a polite busy announcement after one second.
- **Dismiss:** a layer stack, so with nested layers only the top one closes.
- **Focus trap:** focus the first focusable on open (or a chosen one); Tab and Shift+Tab wrap; focus returns on close even if the opener moved; the page behind is inert while modal. Scroll lock and reduced motion are attributes on the layer. The Behavior does not write page styles.
- Dismiss and Focus trap hold no Dialog-specific code, so any later layered Component can reuse them.
- Invariants that apply here: I-3 · I-9 → [product](../../../product.md#invariants).

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm codemap` -->

> 🤖 Generated from the task files by `pnpm codemap`. Do not edit by hand.

| ID                                                           | Task                                          | Depends on              | Status  |
| ------------------------------------------------------------ | --------------------------------------------- | ----------------------- | ------- |
| [ui-core/behaviors/T-001](./T-001-behaviors-and-press.md)    | defineBehavior, the change pipeline and Press | repo/T-003              | ⬜ todo |
| [ui-core/behaviors/T-002](./T-002-dismiss-and-focus-trap.md) | Dismiss and Focus trap                        | ui-core/behaviors/T-001 | ⬜ todo |

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../../README.md) · [product](../../../product.md)
- Parent module: [`ui-core`](../README.md)
- Manual: [Behaviors](../../../../project/ui-core/02-behaviors.md)
- Graph: the `dir:` node of this module's folder in `docs/graph/`, once [repo/T-007](../../repo/T-007-adopt-codemap.md) creates the graph
