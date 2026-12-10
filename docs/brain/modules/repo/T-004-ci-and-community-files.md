---
id: repo/T-004
title: CI, changesets and the public-ready files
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
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🚦 CI, Changesets and Public-ready Files 🚦</h1>

<h3 align="center">Every check runs on pull requests, Changesets is configured but quiet, and the repository carries its standard community files without a secret in sight.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--004-0d9488?style=for-the-badge&labelColor=353535" alt="T-004" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 1 and 4 of the [repo module](./README.md).

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - A GitHub Actions workflow that runs every check on pull requests, including the Chromium browser-mode tests.
    - Changesets configured, with the per-pull-request changeset check switched off while nothing publishes.
    - README, CONTRIBUTING, SECURITY, CODE_OF_CONDUCT, issue templates and a pull request template. The root README already points at the docs; keep that.
    - A sweep that proves no file holds a secret, a private repository link, or a personal or business detail ([D-005](../../product.md#d-005)).
- **Out:** Required-check enforcement: the plan has no rulesets (see the module Rules). Publishing ([repo/T-009](./T-009-prepare-first-publish.md)).

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `.github/workflows/`
- `.github/` (templates)
- `.changeset/`
- `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CODE_OF_CONDUCT.md`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] A pull request runs every check in CI and they pass.
- [ ] Browser-mode tests run in Chromium in CI.
- [ ] Changesets is configured and its per-PR check is off.
- [ ] No file contains a secret, a private repository link, or a personal or business detail.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] AGENTS.md **Commands** if CI added scripts
- [ ] Manual chapter 2

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
