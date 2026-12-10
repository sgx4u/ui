---
id: ui-react/export
type: module
code: [packages/ui-react/src/export/]
graph: [dir:packages/ui-react/src/export]
updated: 2026-12-10
---

<div align="center">
<h1 align="center">📤 Next.js Export 📤</h1>

<h3 align="center">A Page document becomes a runnable Next.js App Router app that reads like hand-written code, and the same input always gives the same bytes.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/SUB--MODULE-16a34a?style=for-the-badge&labelColor=353535" alt="Sub-module" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

1. A caller can export a Page document to a Next.js App Router app: pages, the copied-in source of the Components it uses, the Theme CSS and a `package.json`.
2. Export is a pure function from a Page document, Definitions and a Token file to files, and the same input always gives the same bytes. Golden tests compare committed files byte for byte.
3. The exported app installs, passes `next build`, and has no axe violations at WCAG 2.2 AA in a headless browser.
4. The exported code reads like hand-written code: typed data arrays and `.map()` for repeated items, imports of copied-in Components, no runtime document interpreter and no generated ids in the markup.

**Out of scope:** hosting; the copy-in command-line tool (it comes after the first milestone, its name is not chosen yet, [D-006](../../../product.md#d-006)); importing code back into a Page document.
**Done when:** the golden tests are committed and pass, and the CI job that builds and checks an exported app is green.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-react/src/export/    planned; waits for the toolkit (D-007)
```

<br />

<h2 id="rules">📏 Rules</h2>

- Export goes one way. A developer who edits exported code owns that code from then on ([D-004](../../../product.md#d-004)).
- Copied-in Components are thin: markup, Recipe and wiring, importing their Behaviors from `@sgx4u/ui-react` and `@sgx4u/ui`. Behavior fixes reach apps through package updates, look changes stay the developer's ([D-006](../../../product.md#d-006)).
- Exported apps depend on Tailwind CSS 4 at build time ([tokens D-001](../../ui-core/tokens/README.md#d-001)).
- Invariants that apply here: I-6 · I-13 → [product](../../../product.md#invariants).

<br />

<h2 id="open-questions">❓ Open questions</h2>

- 🟠 **Q-001 — How does an exported app install `@sgx4u/ui` and `@sgx4u/ui-react`?** Raised by the old ticket 11, which says it is decided when the ticket starts, after the packages can be published with the toolkit. Default applied: nothing is decided early; [ui-react/export/T-001](./T-001-nextjs-export-golden-tests.md) asks the Owner when it starts.

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm codemap` -->

> 🤖 Generated from the task files by `pnpm codemap`. Do not edit by hand.

| ID                                                             | Task                                                     | Depends on                 | Status  |
| -------------------------------------------------------------- | -------------------------------------------------------- | -------------------------- | ------- |
| [ui-react/export/T-001](./T-001-nextjs-export-golden-tests.md) | Next.js Export with golden tests (waits for the toolkit) | ui-react/T-004, repo/T-006 | ⬜ todo |

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../../README.md) · [product](../../../product.md)
- Parent module: [`ui-react`](../README.md)
- Manual: [`ui-react` manual](../../../../project/ui-react/README.md) (no chapters yet)
- Graph: the `dir:` node of this module's folder in `docs/graph/`, once [repo/T-007](../../repo/T-007-adopt-codemap.md) creates the graph
