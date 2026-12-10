---
id: repo/T-009
title: Prepare the first npm publish (waits for the Owner)
type: task
status: todo
depends_on: [repo/T-006, repo/T-008]
links:
    - brain/modules/repo/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-10
updated: 2026-12-10
---

<div align="center">
<h1 align="center">📣 Prepare the First Publish 📣</h1>

<h3 align="center">The Owner has deleted the old `@sgx4u/ui` 1.1.1, chosen a license, and the two packages are ready to publish under their new names.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--009-0d9488?style=for-the-badge&labelColor=353535" alt="T-009" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

> [!WARNING]
> **Waits for the Owner.** The repository is private and UNLICENSED, with no date for changing that ([D-005](../../product.md#d-005)). The earlier public `@sgx4u/ui` 1.1.1 on npm is to be deleted by the Owner before the new core is published; no agent unpublishes anything. Do not start this task until the Owner says so.

<br />

<h2 id="goal">🎯 Goal</h2>

Not part of the first milestone, which says "nothing publishes". It records what stands between the finished library and a first release, so nobody improvises it.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - The Owner deletes the old public `@sgx4u/ui` 1.1.1 from npm. Agents do not.
    - The Owner picks a license ([Q-002](../../product.md#open-questions)); add its file and set the field in both packages.
    - Remove `"private": true` from the two packages on purpose, add the first changeset, and enable the release workflow.
    - Check the package contents with a pack check and a dry run. The Owner publishes.
- **Out:** Publishing: only the Owner does that. Making the repository public.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/package.json`
- `packages/ui-react/package.json`
- LICENSE
- `.changeset/`
- `.github/workflows/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] The Owner confirms the old 1.1.1 is deleted.
- [ ] A license is chosen and recorded as an accepted decision.
- [ ] A pack check and a dry run pass for both packages.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Decision D-005 is superseded by a new accepted decision
- [ ] Invariant I-7 is updated through that decision
- [ ] Manuals: install instructions

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
