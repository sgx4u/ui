---
id: repo/T-001
title: Initialise the starter and plan the first milestone
type: task
status: done
depends_on: []
links:
    - brain/modules/repo/README.md
    - brain/product.md
graph: []
branch: null
pr: https://github.com/sgx4u/ui/pull/1
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🌱 Initialise the Starter and Plan the Milestone 🌱</h1>

<h3 align="center">The Turborepo starter exists, the first milestone is planned and merged, and the repository is private. Nothing here needs doing again.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

A record of the work that is already finished, so no agent redoes it. It covers the starter scaffold, the planning pull request and the privacy switch.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - The pnpm and Turborepo starter with two Next.js apps and three starter packages, committed as `Project initialization`.
    - The planning pull request [#1](https://github.com/sgx4u/ui/pull/1): the spec for the first milestone, eight architecture decisions, twelve tickets, the deferred-work list and the glossary. Their content now lives in [product.md](../../product.md), the module READMEs, the tasks and the [glossary](../../../glossary.md).
    - The GitHub repository switched to private on 2026-12-06, before the planning docs were pushed. Checked again on 2026-12-10: still private, default branch `develop`.
- **Out:** Any tooling or library code: see [repo/T-002](./T-002-reshape-the-starter.md) onward.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- (history only)

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [✔] The starter builds from `develop`: two Next.js apps and the packages `@repo/ui`, `@repo/eslint-config` and `@repo/typescript-config`.
- [✔] The first-milestone plan is merged in pull request #1.
- [✔] The repository is private.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] This task records finished work, so it carries no other doc updates.

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-06 — Starter committed as `Project initialization` (`de6355f`).
- 2026-12-06 — Planning merged as [#1](https://github.com/sgx4u/ui/pull/1) (`bd8819a`); the repository was made private the same day.
- 2026-12-10 — Docs moved to the brain layout. The old decision notes, `docs/specs`, `docs/tickets`, `docs/pending-decisions.md` and root `GLOSSARY.md` were rewritten into the new files; git history keeps the originals.

<br />

<h2 id="handoff">🤝 Handoff</h2>

The twelve old tickets became the tasks of the package modules, not one-to-one: four were split: ticket 01 into three tasks, and tickets 04, 05 and 10 by package, so every task changes one package. The mapping is in [the ticket map in product.md](../../product.md#old-ticket-map).
