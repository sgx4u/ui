---
id: repo/eval/T-001
title: Eval against the Code baseline (waits for the library)
type: task
status: todo
depends_on: [ui-core/agent/T-001, ui-react/export/T-001, repo/T-008]
links:
    - brain/modules/repo/eval/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">📏 Eval Against the Code Baseline 📏</h1>

<h3 align="center">One command runs 20 edit prompts both ways and writes a report that says whether the milestone targets are met.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/REPO_EVAL-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo/eval" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

> [!WARNING]
> **Waits for the library and for Export.** It starts only after the UI library is declared ready ([repo/T-008](../T-008-declare-library-ready.md)) and Next.js Export exists ([ui-react/export/T-001](../../ui-react/export/T-001-nextjs-export-golden-tests.md), which waits for the toolkit). It runs through Claude Max. Do not start it before the Owner says so.

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 1 to 3 of [`repo/eval`](./README.md). This is the old ticket 12.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - A starting Page document (the Pricing Block plus Buttons and a Dialog) and its exported code.
    - 20 prompts with an expected Page document and an expected file each, including two that should be refused.
    - A runner that sends each prompt through the Agent tools and through plain code editing of the exported file, with the same model and settings, using the `claude` CLI.
    - A scorer for first-try validity and correctness, and a token count per edit; a report with per-prompt rows and medians that states each target and whether it is met.
- **Out:** Running in CI; any API key.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- evals/ (see [Q-001](./README.md))
- the scorer and its offline fixtures

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] One command runs both sides and writes the report.
- [ ] The scorer is tested offline with recorded responses: a correct edit, a wrong edit and a refusal.
- [ ] The report states each target and whether it is met.
- [ ] No key or secret appears in logs, reports or the repository.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Manual chapter on the Eval
- [ ] Module README: record the first run's result

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
