---
id: ui-react/T-004
title: The Pricing Block
type: task
status: todo
depends_on: [ui-core/definitions/T-003, ui-core/agent/T-001, ui-react/T-003]
links:
    - brain/modules/ui-react/README.md
    - brain/modules/ui-core/definitions/README.md
    - brain/modules/ui-core/agent/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">💳 The Pricing Block 💳</h1>

<h3 align="center">A caller can place a Pricing section as one Node with its own Props, render it, and change it through Operations exactly like the documented example edit.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--004-0d9488?style=for-the-badge&labelColor=353535" alt="T-004" />
    <img src="https://img.shields.io/badge/UI--REACT-2563eb?style=for-the-badge&labelColor=353535" alt="Module ui-react" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 3 of [`ui-react`](./README.md). This is the React half of the old ticket 10: the first Block.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Minimal layout and content Components the Block needs (section, heading, text, list, card, grid), each with a Definition and a Recipe, kept as small as the Block requires.
    - The PricingSection and PricingTier Definitions and Agent cards, with a highlighted tier and a badge. Props: heading, subheading, tiers, and which tier is highlighted; a tier has name, price, period, features, cta and highlighted.
    - Renderer support for Blocks.
- **Out:** Other Blocks; a Block library browser.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-react/src/blocks/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] The documented Outline, Agent card, edit and rejection reproduce exactly.
- [ ] The Block renders in both Themes with a heading structure that has no warnings, and every call to action has a name.
- [ ] Inner Nodes cannot be changed in ways the Block does not expose.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Manual chapter for `@sgx4u/ui-react`: the Pricing Block
- [ ] Glossary: Block

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
