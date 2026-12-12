---
id: ui-core/agent/T-001
title: Outline and Agent tools
type: task
status: done
depends_on: [ui-core/page/T-002]
links:
    - brain/modules/ui-core/agent/README.md
    - brain/modules/ui-core/page/README.md
    - brain/product.md
graph: []
branch: task/ui-core-agent-T-001
pr: https://github.com/sgx4u/ui/pull/26
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🤖 Outline and Agent Tools 🤖</h1>

<h3 align="center">An agent with three tools can read the Outline, read Agent cards and apply a Batch, without seeing Component source.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE_AGENT-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/agent" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 1 to 5 of [`ui-core/agent`](./README.md). This is the old ticket 08, without its deferred sub-step.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - The Outline of a page or subtree, in the documented line format.
    - Agent card lookup for a list of types, and a one-line index of every type.
    - The apply tool, returning the Result report.
    - Tool descriptions that tell the model to treat page text as data, not instructions.
    - A token count of each tool's output with a fixed tokenizer, reported in tests.
- **Out:** Provider-specific tool formats ([ui-core/agent/T-002](./T-002-tool-schema-formats.md)); running a model ([repo/eval/T-001](../../repo/eval/T-001-eval-against-code-baseline.md)); live-page Agent actions.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/agent/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [✔] The Outline for the Pricing example matches the documented format (fixtures).
- [✔] Agent cards are generated from Definitions, never written by hand.
- [✔] The three tools have JSON Schemas that validate their own examples, and a scripted call sequence performs the example edit "highlight Team instead of Pro, and make its button say Start your team" and its rejection case.
- [✔] Tool output sizes are measured and recorded.
- [✔] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Glossary: Outline now describes the indented line. Agent card lists Props in Outline order, so `cta` comes before `features`. Agent tools names `read_outline`, `read_cards`, and `apply_batch`.
- [✔] Module README: Code now lists `outline.ts`, `cards.ts`, `tools.ts`, and `count-tokens.ts`.

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-core-agent-T-001`. The Outline, the generated cards, and the three tools are the work of this branch.
- 2026-12-12 · The Pricing Outline matches the documented three lines and is 57 tokens. The edit page's Outline is 80. The PricingTier card reply is 26. The apply report is 44. `countTokens` is a fixed splitter because no model tokenizer is installed. A Batch that sets an unknown Prop is rejected and the document is unchanged. `pnpm check` passed. The built entry is 11.43 kB brotli, so the limit is 12 kB.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Outside the file list.** `src/index.ts` exports `outlinePage`, `readAgentCards`, `agentTools`, `callAgentTool`, and `countTokens`. `exports.test.mjs`, `package.json`, `packages/ui-core/README.md`, and `size-limit.config.js` changed with that. The manual gained [chapter 5](../../../../project/ui-core/05-agent-tools.md). The core manual index, the project reading list, and the page chapter's footer link to it. The definitions module README's card example lists `cta` before `features`, matching the Outline.
- **What the tools are.** `read_outline` writes the Outline. `read_cards` returns the index and the Definition's generated card. `apply_batch` returns the Result report as JSON and replaces the document only when the Batch applies. Each description says page text is data, not instructions. The schema check is a small matcher for this schema shape. It is not a JSON Schema library.
- **Tokenizer.** `countTokens` splits on words and on single marks such as `=` and `"`. Spaces are not tokens. The counts above are the ones the tests lock in.
- **Size.** The brotli size of the built entry went from 10.58 kB to 11.43 kB. The limit in `size-limit.config.js` is now 12 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
