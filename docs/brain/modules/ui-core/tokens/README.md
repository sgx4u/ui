---
id: ui-core/tokens
type: module
code: [packages/ui-core/src/tokens/]
graph: [dir:packages/ui-core/src/tokens]
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🎨 Tokens and Themes 🎨</h1>

<h3 align="center">Design values stored as DTCG data and compiled to CSS variables per Theme and to a Tailwind CSS 4 `@theme inline` block.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/SUB--MODULE-16a34a?style=for-the-badge&labelColor=353535" alt="Sub-module" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

1. A developer can write a DTCG 2025.10 Token file with a light and a dark Theme, and compile it to CSS variables under `:root` and `.dark` plus a Tailwind CSS 4 `@theme inline` block.
2. Colour, dimension, font family and alias Tokens are read and validated, plus the groups the Recipes need. An alias cycle or a missing alias is rejected by name.
3. Compiling does nothing at import time, and the same input always gives the same output.
4. A Theme whose declared foreground and background pair fails WCAG 2.2 AA (4.5:1 for normal text) is rejected with the pair, the ratio and a passing suggestion. This goal waits for the toolkit ([ui-core/tokens/T-002](./T-002-contrast-gate.md)).

**Out of scope:** theme editing through Operations; brand themes beyond light and dark.
**Done when:** goals 1 to 3 have passing tests, and goal 4 is either done or still waiting for the toolkit.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-core/src/tokens/compile-tokens.ts           compileTokens and TokenCompileError
packages/ui-core/src/tokens/compile-tokens.node.test.ts
packages/ui-core/src/tokens/default.tokens.json         the default light and dark Token file
```

<br />

<h2 id="rules">📏 Rules</h2>

- Token files are DTCG Design Tokens Format Module 2025.10 JSON, with a light and a dark Theme.
- The default Token file takes its colour roles, tone ramps, radius, and fonts from [`packages/ui-core/styles/globals.css`](../../../../../packages/ui-core/styles/globals.css). Those numbers are starting values. The compiler does not import that stylesheet.
- Every foreground and background pair declared in the Token file must pass WCAG 2.2 AA. The check uses `@sgx4u/contrast`, which is not installed and not replaced by a stand-in until the toolkit is published ([D-007](../../../product.md#d-007)).
- Invariants that apply here: I-10 · I-11 → [product](../../../product.md#invariants).

<br />

<h2 id="decisions">⚖️ Decisions</h2>

Decisions only this module is affected by. A repo-wide decision goes in [`product.md`](../../../product.md#decisions). A decision the Owner already agreed to is written `accepted`, with the date and a short quote or source; only an undecided choice is written `proposed`. Only the Owner accepts.

<h3 id="d-001">🎨 D-001 · Tokens in the DTCG format, styles in Tailwind CSS 4</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-06, accepted by the Owner: "decided by the owner on 6 December 2026" (old D-0006)

**Context.** Tools and agents must be able to edit and validate design values as data, and developers know Tailwind.

**Decision.** Tokens are stored in the Design Tokens Format Module 2025.10 (DTCG) JSON format and turned into CSS variables per Theme (light and dark first), exposed to Tailwind CSS 4 with `@theme inline`. Recipes, and the code Export writes, use Tailwind 4 classes that refer to those variables. Every foreground and background Token pair a Theme defines must pass WCAG 2.2 AA, checked with `@sgx4u/contrast`, or the Theme is rejected; that check is the deferred [ui-core/tokens/T-002](./T-002-contrast-gate.md).

**Options.**

- **DTCG data plus Tailwind 4** — chosen.
- **CSS variables written by hand, as in the earlier library** — rejected. Familiar, but tools and agents cannot edit or validate the values as data.
- **Our own atomic class names instead of Tailwind** — rejected. One dependency fewer, but developers know Tailwind and the class names are what exported code shows them.

**Consequences.**

- Changing a brand look is a Token edit, not a code edit.
- Exported apps depend on Tailwind CSS 4 at build time.

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm codemap` -->

> 🤖 Generated from the task files by `pnpm codemap`. Do not edit by hand.

| ID                                                | Task                                                       | Depends on                       | Status  |
| ------------------------------------------------- | ---------------------------------------------------------- | -------------------------------- | ------- |
| [ui-core/tokens/T-001](./T-001-compile-tokens.md) | Compile DTCG Tokens to CSS                                 | repo/T-003                       | ⬜ todo |
| [ui-core/tokens/T-002](./T-002-contrast-gate.md)  | Contrast gate with @sgx4u/contrast (waits for the toolkit) | ui-core/tokens/T-001, repo/T-006 | ⬜ todo |

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../../README.md) · [product](../../../product.md)
- Parent module: [`ui-core`](../README.md)
- Manual: [Tokens](../../../../project/ui-core/01-tokens.md)
- Graph: the `dir:` node of this module's folder in `docs/graph/`, once [repo/T-007](../../repo/T-007-adopt-codemap.md) creates the graph
