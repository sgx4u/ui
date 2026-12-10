---
id: repo/T-007
title: "Adopt @sgx4u/codemap: graph, generated blocks and docs check (waits for the toolkit)"
type: task
status: todo
depends_on: [repo/T-004, repo/T-006]
links:
    - brain/modules/repo/README.md
    - brain/README.md
graph: []
branch: null
pr: null
created: 2026-12-10
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🕸️ Adopt Codemap 🕸️</h1>

<h3 align="center">`pnpm codemap` and `pnpm codemap:ci` run in this repository, the code graph exists, and the Next up list and task tables come from the generator.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--007-0d9488?style=for-the-badge&labelColor=353535" alt="T-007" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

> [!WARNING]
> **Waits for the toolkit.** `@sgx4u/codemap` is built in the toolkit repository and is not published yet ([D-007](../../product.md#d-007)). Do not start this task until the Owner says it is.

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 6 of the [repo module](./README.md). Until then, the generated blocks in these docs were written by a throwaway script that copies the template's format, and the graph folder does not exist.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Install `@sgx4u/codemap`, run its `init`, and create `docs/graph/` with its config, facts, notes and view.
    - Add the two scripts `pnpm codemap` (local, writes) and `pnpm codemap:ci` (read-only) and run the second in CI.
    - Run `pnpm codemap` so every generated block is rewritten by the generator, and check that it agrees with the task files.
    - Write the graph notes it lists. Fill in the `graph` ids of the module READMEs and done tasks where they are now known.
    - Update AGENTS.md: the Skills-and-Commands lines that say "leave the generated blocks" become the normal `pnpm codemap` flow.
- **Out:** Library code; changing the docs layout.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `docs/graph/`
- `package.json` (scripts)
- `.github/workflows/`
- `AGENTS.md`
- docs/README.md, docs/brain/README.md (graph lines)

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] `pnpm codemap` and `pnpm codemap:ci` pass.
- [ ] CI runs `pnpm codemap:ci`.
- [ ] Every generated block is unchanged by a second `pnpm codemap` run.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] AGENTS.md **Doing the next task**, **Task status**, **Docs that travel with every task**, **Commands**
- [ ] docs/README.md **Checks** and **Structure**

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
