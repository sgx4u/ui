---
id: ui-core/tokens/T-001
title: Compile DTCG Tokens to CSS
type: task
status: todo
depends_on: [repo/T-003]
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
<h1 align="center">🎨 Compile Tokens to CSS 🎨</h1>

<h3 align="center">A DTCG Token file with a light and a dark Theme compiles to CSS variables and a Tailwind CSS 4 `@theme inline` block.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE_TOKENS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/tokens" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 1 to 3 of [`ui-core/tokens`](./README.md). This is the old ticket 02, without its deferred sub-step.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Read and validate DTCG colour, dimension, font family and alias Tokens, plus the groups the Recipes need.
    - Emit CSS for `:root` and `.dark`, plus the `@theme inline` block.
    - Ship a default Token file with values taken from the earlier SGX4U UI library's colours, radii and fonts, as reference only.
- **Out:** The contrast gate ([ui-core/tokens/T-002](./T-002-contrast-gate.md)); Theme editing through Operations; brand themes beyond light and dark.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/tokens/`
- `packages/ui-core/src/tokens/default.tokens.json` (the default Token file)

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] The default Token file compiles to light and dark CSS variables and an `@theme inline` block.
- [ ] Aliases resolve, and a cycle or a missing alias is rejected by name.
- [ ] Compiling does nothing at import time, and the output is the same for the same input.
- [ ] Each invalid shape is rejected with a message that names the Token.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Glossary: Token, Theme if their meaning sharpened
- [ ] Manual chapter for `@sgx4u/ui`: Tokens

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
