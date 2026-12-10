---
id: repo/T-008
title: Declare the library ready
type: task
status: todo
depends_on: [repo/T-004, ui-react/T-004]
links:
    - brain/modules/repo/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🏁 Declare the Library Ready 🏁</h1>

<h3 align="center">A review proves the first milestone's buildable stories work end to end and the manuals tell the truth, so the deferred tests and the Eval may start.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--008-0d9488?style=for-the-badge&labelColor=353535" alt="T-008" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 7 of the [repo module](./README.md). The old plan deferred the public-entry tests and the Eval until "the UI library is ready" without saying who declares it; this gate does.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Trace stories 1 to 4 and 6 to 15 of the first milestone (listed in [product.md](../../product.md#first-milestone)) to the tests that prove them. Stories 5, 16 and 17 wait for the toolkit and the Eval.
    - Run the full checks on a clean checkout, including Chromium.
    - Make sure the manual chapters of both packages describe what shipped, and the glossary matches the code.
    - List every `todo` task of the packages and say why it is not needed for "ready".
    - The Owner reads the report in the pull request and says "ready". Record the quote on the Progress line.
- **Out:** Fixing gaps it finds: each becomes a new task in the right module.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `docs/` only, plus any test that the trace shows missing is a new task

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] Every buildable story maps to a named passing test.
- [ ] The full checks pass on a clean checkout.
- [ ] The Owner has said the library is ready, quoted in Progress.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Manuals of both packages
- [ ] Module READMEs: **Done when**

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
