---
id: ui-core/tokens/T-002
title: Contrast gate with @sgx4u/contrast (waits for the toolkit)
type: task
status: todo
depends_on: [ui-core/tokens/T-001, repo/T-006]
links:
    - brain/modules/ui-core/tokens/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🌗 The Contrast Gate 🌗</h1>

<h3 align="center">A Theme whose declared text and background pair fails WCAG 2.2 AA is rejected with the pair, the ratio and a passing colour.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/UI--CORE_TOKENS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/tokens" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

> [!WARNING]
> **Waits for the toolkit.** `@sgx4u/contrast` is not installed, and no stand-in contrast library is written, until the toolkit is published ([D-007](../../../product.md#d-007)). Do not start this task until the Owner says it is.

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 4 of [`ui-core/tokens`](./README.md). This is the deferred sub-step of the old ticket 02.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Install `@sgx4u/contrast`.
    - Let a Token file declare foreground and background pairs, and check each with `@sgx4u/contrast`.
    - Reject a failing Theme with the pair, the ratio and a suggested passing colour. Test the exact 4.5:1 boundary and a failing pair.
- **Out:** Writing a contrast library of our own.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/tokens/` (the pair declaration and the check)
- `packages/ui-core/package.json` (the dependency)

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] A pair below 4.5:1 is rejected with the pair, the ratio and a suggested passing colour.
- [ ] A pair at exactly 4.5:1 passes.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Module README: Rules and Goal 4
- [ ] Manual chapter: Tokens

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
