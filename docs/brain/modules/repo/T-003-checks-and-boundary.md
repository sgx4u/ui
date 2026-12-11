---
id: repo/T-003
title: Test runners, lint, format, hooks and the import-boundary check
type: task
status: todo
depends_on: [repo/T-002]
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
<h1 align="center">🧪 Runners, Lint, Format and the Boundary Check 🧪</h1>

<h3 align="center">Vitest runs in Node and in Chromium, lint and format are enforced, conventional commits and hooks are on, and a forbidden import into the core fails a check.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--003-0d9488?style=for-the-badge&labelColor=353535" alt="T-003" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 1 and 3 of the [repo module](./README.md). Every later task ends with these checks green, so they must exist and be trustworthy first.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Vitest for both packages, in Node and in Chromium browser mode, with one trivial test per package in each runner to prove the runners work.
    - ESLint with `type` preferred over `interface` in `packages/config/eslint-config`. ESLint parses TypeScript with Babel there (TypeScript 7 has no compiler API for `typescript-eslint`), so the rule is a `no-restricted-syntax` ban on `TSInterfaceDeclaration`, not `@typescript-eslint/consistent-type-definitions`. Prettier, EditorConfig, commitlint, the Lefthook hooks and the presets already came with [repo/T-004](./T-004-ci-and-community-files.md).
    - The import-boundary check: it fails if `@sgx4u/ui` imports React, touches the DOM at module load, or imports `@sgx4u/ui-react`. The `core` lint layer already rejects the React, React DOM, Next.js and `@sgx4u/ui-react` imports; add the `turbo boundaries` rules and the module-load DOM test. Prove it with a temporary forbidden import that fails, then remove the import.
    - Coverage thresholds, set here and nowhere else, without depending on unpublished toolkit packages.
    - Package `test` and `check:package` scripts (publint, attw, size-limit) so the root `pnpm test` and `pnpm check` from [repo/T-004](./T-004-ci-and-community-files.md) reach them, and the Chromium browser-mode tests in the `ci / test` job (install Playwright's Chromium in `.github/workflows/ci.yml`).
- **Out:** The rest of CI and the community files, done in [repo/T-004](./T-004-ci-and-community-files.md); any library code. Tests through the public entries wait for [repo/T-008](./T-008-declare-library-ready.md) ([D-008](../../product.md#d-008)).

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- the two package.json files (scripts)
- `.github/workflows/ci.yml` (the Chromium install in the test job)
- vitest config files
- eslint config
- the boundary-check script and its test

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] One install, then every check passes locally.
- [ ] Browser-mode tests run in Chromium locally.
- [ ] A forbidden import from the core into React or the DOM fails the boundary check, and the check passes again after the import is removed.
- [ ] Coverage thresholds exist for both packages and for no other place.
- [ ] Browser-mode tests run in Chromium in CI.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] AGENTS.md **Commands** and the docs-check line in **Doing the next task**
- [ ] Manual chapter 2

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
