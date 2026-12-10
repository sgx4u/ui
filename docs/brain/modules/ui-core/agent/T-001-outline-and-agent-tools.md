---
id: ui-core/agent/T-001
title: Outline and Agent tools
type: task
status: todo
depends_on: [ui-core/page/T-002]
links:
    - brain/modules/ui-core/agent/README.md
    - brain/modules/ui-core/page/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🤖 Outline and Agent Tools 🤖</h1>

<h3 align="center">An agent with three tools can read the Outline, read Agent cards and apply a Batch, without seeing Component source.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--CORE_AGENT-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/agent" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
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

- [ ] The Outline for the Pricing example matches the documented format (fixtures).
- [ ] Agent cards are generated from Definitions, never written by hand.
- [ ] The three tools have JSON Schemas that validate their own examples, and a scripted call sequence performs the example edit "highlight Team instead of Pro, and make its button say Start your team" and its rejection case.
- [ ] Tool output sizes are measured and recorded.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Glossary: Outline, Agent card, Agent tools
- [ ] Module README: Code

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
