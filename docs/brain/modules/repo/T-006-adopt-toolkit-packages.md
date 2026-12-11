---
id: repo/T-006
title: Adopt the published toolkit packages (waits for the toolkit)
type: task
status: todo
depends_on: [repo/T-003]
links:
    - brain/modules/repo/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-11
---

<div align="center">
<h1 align="center">🧰 Adopt the Published Toolkit Packages 🧰</h1>

<h3 align="center">The hand-copied lint, format and TypeScript settings are replaced by the toolkit's config packages once the toolkit is published.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--006-0d9488?style=for-the-badge&labelColor=353535" alt="T-006" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

> [!WARNING]
> **Waits for the toolkit.** The `@sgx4u` toolkit must be finished and published first ([D-007](../../product.md#d-007)). Do not start this task until the Owner says it is.

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 6 of the [repo module](./README.md). The first milestone copied the toolkit's conventions by hand because its packages are not installable yet; this task removes the copies.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Install the toolkit's config packages (such as `@sgx4u/prettier-config` and `@sgx4u/eslint-config`) and delete the settings copied by hand, using the list in the Handoff of [repo/T-002](./T-002-reshape-the-starter.md) and [repo/T-003](./T-003-checks-and-boundary.md).
    - Switch the private `@repo/*` config packages to the toolkit's where an equivalent exists. ⚠️ The toolkit's ESLint preset is built on `typescript-eslint`, which cannot run on this repository's TypeScript 7, so `@repo/eslint-config` (Babel parser, library layers) stays until one of the two changes.
    - `@sgx4u/contrast` and `@sgx4u/tool-schema` are installed by the tasks that use them ([ui-core/tokens/T-002](../ui-core/tokens/T-002-contrast-gate.md), [ui-core/agent/T-002](../ui-core/agent/T-002-tool-schema-formats.md)), not here.
- **Out:** Adopting `@sgx4u/codemap` ([repo/T-007](./T-007-adopt-codemap.md)).

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `package.json` files
- `pnpm-workspace.yaml` (the catalog)
- config files that were copied by hand

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] No setting copied by hand from the toolkit remains where a toolkit package replaces it.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] AGENTS.md **Project rules** and **Commands**
- [ ] GUIDE.md **Formatting**

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
