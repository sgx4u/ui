---
id: ui-react/export/T-001
title: Next.js Export with golden tests (waits for the toolkit)
type: task
status: todo
depends_on: [ui-react/T-004, repo/T-006]
links:
    - brain/modules/ui-react/export/README.md
    - brain/modules/ui-react/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">📤 Next.js Export with Golden Tests 📤</h1>

<h3 align="center">A Page document exports to a Next.js app that installs, builds and passes the accessibility checks, and the same input always gives the same files.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--REACT_EXPORT-2563eb?style=for-the-badge&labelColor=353535" alt="Module ui-react/export" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

> [!WARNING]
> **Waits for the toolkit.** The Owner decided to defer Export until the `@sgx4u` toolkit is published ([D-007](../../../product.md#d-007)). Do not start this task before the Owner says so.

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 1 to 4 of [`ui-react/export`](./README.md). This is the old ticket 11.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Export as a pure function from a Page document, Definitions and a Token file to files.
    - Readable output: typed data arrays and `.map()` for repeated items, imports of copied-in Components, and no runtime document interpreter.
    - Copied-in Components that are thin, importing their Behaviors from `@sgx4u/ui-react` and `@sgx4u/ui`.
    - How the exported app installs the two packages is decided when this task starts ([Q-001](./README.md)).
    - One CI job that installs and builds an exported app with `next build`, serves it, and runs axe at WCAG 2.2 AA in a headless browser.
- **Out:** Hosting; the copy-in command-line tool; importing code back.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-react/src/export/`
- golden files for the fixed Page documents
- `.github/workflows/` (the export job)

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] Export is byte-identical for the same input, and golden files are committed.
- [ ] The exported app builds with `next build`.
- [ ] axe reports no WCAG 2.2 AA violations on the exported pages.
- [ ] Exported code reads like hand-written code: no document interpreter, no generated ids in the markup.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Manual chapter for `@sgx4u/ui-react`: exporting
- [ ] Glossary: Export, Copy-in

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
