---
id: ui-core/agent/T-002
title: Provider-specific tool formats with @sgx4u/tool-schema (waits for the toolkit)
type: task
status: todo
depends_on: [ui-core/agent/T-001, repo/T-006]
links:
    - brain/modules/ui-core/agent/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🔌 Provider Tool Formats 🔌</h1>

<h3 align="center">The three tools can also be described in each model provider's own format, through `@sgx4u/tool-schema`, if it fits.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/UI--CORE_AGENT-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/agent" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

> [!WARNING]
> **Waits for the toolkit.** `@sgx4u/tool-schema` is not installed until the toolkit is published ([D-007](../../../product.md#d-007)). Do not start this task until the Owner says it is.

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 6 of [`ui-core/agent`](./README.md). This is the deferred sub-step of the old ticket 08.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:** Install `@sgx4u/tool-schema` and use it to produce provider-specific forms of the three tool descriptions, if it fits. If it does not fit, raise an open question instead of copying its code.
- **Out:** Copying or re-implementing the package.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/agent/tools/`
- `packages/ui-core/package.json`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] Each tool converts to the provider formats the package supports, with tests.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Module README: Goal 6 and Code

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
