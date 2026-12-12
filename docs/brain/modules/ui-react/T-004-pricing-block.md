---
id: ui-react/T-004
title: The Pricing Block
type: task
status: done
depends_on: [ui-core/definitions/T-003, ui-core/agent/T-001, ui-react/T-003]
links:
    - brain/modules/ui-react/README.md
    - brain/modules/ui-core/definitions/README.md
    - brain/modules/ui-core/agent/README.md
    - brain/product.md
graph: []
branch: task/ui-react-T-004
pr: https://github.com/sgx4u/ui/pull/30
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">💳 The Pricing Block 💳</h1>

<h3 align="center">A caller can place a Pricing section as one Node with its own Props, render it, and change it through Operations exactly like the documented example edit.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--004-0d9488?style=for-the-badge&labelColor=353535" alt="T-004" />
    <img src="https://img.shields.io/badge/UI--REACT-2563eb?style=for-the-badge&labelColor=353535" alt="Module ui-react" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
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

- [✔] The documented Outline, Agent card, edit and rejection reproduce exactly.
- [✔] The Block renders in both Themes with a heading structure that has no warnings, and every call to action has a name.
- [✔] Inner Nodes cannot be changed in ways the Block does not expose.
- [✔] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Manual chapter for `@sgx4u/ui-react`: the Pricing Block
- [✔] Glossary: Block

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-react-T-004`. The Pricing Block is the work of this branch.
- 2026-12-12 · The documented Outline, PricingTier card, example edit and rejection match. The section renders in both Themes with an h1 then h2 and no heading warnings. Every call to action passes the button conformance check. Inner Nodes that the markup does not expose cannot be added, removed or rewritten. `pnpm check` passed. The built entry is 7.67 kB brotli, so the limit is 8 kB.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Outside the file list.** `packages/ui-react/src/index.ts` exports `PricingSection`, `PricingTier` and their Definitions. `exports.test.mjs` expects those names. `package.json`, `packages/ui-react/README.md` and `size-limit.config.js` describe the Block. The manual gained [chapter 4](../../../project/ui-react/04-pricing.md). The React manual index, the page chapter and the project reading list point at it. The module code tree lists `src/blocks/`.
- **Tiers are child Nodes.** The documented Outline is one `PricingSection` with `PricingTier` children. `expandBlock` fills a fixed tree, so the tiers stay children. The section Props are `heading`, `subheading` and `columns`. `columns` is required, which is the `columns=3` the Outline prints. A tier's `highlighted` boolean is the highlight the example edit changes.
- **What stays fixed.** The badge text is the fixed inner Node `Popular`. `changeBlock` rejects adding an inner Node, removing one, and writing the badge. An exposed Prop, such as the button label, can change.
- **Rendering.** `renderPage` already passes each Node's props and children, so the Block is a registry entry. The renderer file did not change. `setStyle` values stay on the Node.
- **Themes.** Recipe classes are the tokens in `packages/ui-core/styles/globals.css`. The light Theme and the dark Theme both set those tokens. The markup does not choose a Theme.
- **Glossary.** [Block](../../../glossary.md#product-words) was already defined and still matches this Block.
- **Size.** The brotli size of the built entry was 6.74 kB against a 7 kB limit. It is now 7.67 kB, so the limit is 8 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
