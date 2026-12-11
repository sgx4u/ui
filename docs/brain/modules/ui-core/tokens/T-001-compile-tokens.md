---
id: ui-core/tokens/T-001
title: Compile DTCG Tokens to CSS
type: task
status: done
depends_on: [repo/T-003]
links:
    - brain/modules/ui-core/tokens/README.md
    - brain/product.md
graph: []
branch: task/ui-core-tokens-T-001
pr: https://github.com/sgx4u/ui/pull/18
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🎨 Compile Tokens to CSS 🎨</h1>

<h3 align="center">A DTCG Token file with a light and a dark Theme compiles to CSS variables and a Tailwind CSS 4 `@theme inline` block.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE_TOKENS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/tokens" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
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

- [✔] The default Token file compiles to light and dark CSS variables and an `@theme inline` block. `compile-tokens.node.test.ts` compiles `default.tokens.json` and checks `:root`, `.dark`, and `@theme inline`.
- [✔] Aliases resolve, and a cycle or a missing alias is rejected by name. The same test resolves `{shared.color.ink}` and a `$ref`, and rejects a cycle and a missing alias with the Token's path.
- [✔] Compiling does nothing at import time, and the output is the same for the same input. The compiler module does not call `compileTokens` at load, and two compiles of the same file, including one with its keys reordered, return the same string.
- [✔] Each invalid shape is rejected with a message that names the Token. `TokenCompileError` carries `tokenName`, and the test covers each rejected shape.
- [✔] The full checks pass. `pnpm check` passed on 2026-12-12.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Glossary: Token and Theme already say what this task uses. No change.
- [✔] Manual chapter for `@sgx4u/ui`: [Tokens](../../../../project/ui-core/01-tokens.md).

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-core-tokens-T-001`. The compiler, the default Token file, and the CSS for light and dark are the work of this branch.
- 2026-12-12 · `compileTokens` reads a DTCG object and returns `:root`, `.dark`, and `@theme inline`. The default file uses the earlier library's colours, radius, and fonts as data. `pnpm check` passed.
- 2026-12-12 · The CSS names follow `packages/ui-core/styles/globals.css`: short names such as `--background` on `:root` and `.dark`, and Tailwind names in `@theme inline`. The default file includes that theme's colour roles, tone ramps, one radius, and four fonts. The colour numbers are the starting values.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Public entry.** `packages/ui-core/src/index.ts` exports `compileTokens` and `TokenCompileError`. That is outside this task's file list, and so are `exports.test.mjs`, the package description, `packages/ui-core/README.md`, and `size-limit.config.js`. The empty entry was 0 B. The compiler measures 1.91 kB brotli, so the limit moved from 1 kB to 3 kB.
- **The default file stays in source.** `package.json` `files` is still `dist` and `README.md`. The compiler does not import the JSON, so loading the package does not compile it. Callers pass a document in.
- **CSS format.** `:root` and `.dark` use the short names from `packages/ui-core/styles/globals.css`, such as `--background` and `--font-inter`. `@theme inline` points Tailwind names at them, such as `--color-background: var(--background)`. One `radius` Token of `0.5rem` becomes `--radius-sm`, `--radius-md`, `--radius-lg`, and `--radius-xl` with the same `calc()` steps as that file. The stylesheet is the reference; the compiler does not import it. Keyframes and component rules in it are not Tokens.
- **Shapes this compiler accepts.** Colour is `srgb` only. Dimension units are `px` and `rem`. A `$ref` must point at a Token `$value`. `$extends` and `$root` are rejected by name. Contrast is not checked; that is [ui-core/tokens/T-002](./T-002-contrast-gate.md).
- **Starting values.** The default file includes the colour roles and the tone ramps. The hex numbers are the stylesheet's starting values, and they can be changed in the Token file.
- **Docs that said the entry was empty.** The root README, the repo module's code block, and the manual chapters that described an empty core entry now say Tokens compile. The glossary did not change.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
