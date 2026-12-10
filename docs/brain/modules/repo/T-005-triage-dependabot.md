---
id: repo/T-005
title: Triage the open Dependabot pull requests
type: task
status: todo
depends_on: [repo/T-002]
links:
    - brain/modules/repo/README.md
graph: []
branch: null
pr: null
created: 2026-12-10
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🧹 Triage the Dependabot Pull Requests 🧹</h1>

<h3 align="center">Each open Dependabot pull request is either folded into the reshaped lockfile or reported as obsolete, so none lingers against files that no longer exist.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--005-0d9488?style=for-the-badge&labelColor=353535" alt="T-005" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 5 of the [repo module](./README.md). Found by this migration, not by the old tickets: three Dependabot pull requests were open on 2026-12-10 against the starter.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - [#3](https://github.com/sgx4u/ui/pull/3): a security update for the `npm_and_yarn` group across two directories (`apps/docs` among them).
    - [#4](https://github.com/sgx4u/ui/pull/4): `nanoid` 3.3.17 to 3.3.20.
    - [#5](https://github.com/sgx4u/ui/pull/5): `flatted` 3.3.3 to 3.6.1.
    - For each one, check whether the package is still in the lockfile after [repo/T-002](./T-002-reshape-the-starter.md). If yes, upgrade it in this task's pull request. If no, report the pull request as obsolete; the Owner closes it.
    - Pull request #2 (`next` 16.3.8 to 16.4.5 in `apps/web`) was closed without merging. Whether to move the apps to a newer Next.js is not decided here; raise it as an open question if the upgrade matters.
- **Out:** Merging or closing any Dependabot pull request: only the Owner merges, and closing is reported, not done.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `pnpm-lock.yaml`
- `package.json` files that pin the bumped packages

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] Every package named in #3, #4 and #5 is either at its patched version in the lockfile or reported as no longer present.
- [ ] The full checks pass.
- [ ] The pull request lists which Dependabot pull requests are now obsolete.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] No manual chapter changes expected

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
