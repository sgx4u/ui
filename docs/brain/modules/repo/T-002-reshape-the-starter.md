---
id: repo/T-002
title: Reshape the starter into the two packages
type: task
status: todo
depends_on: [repo/T-001]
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
<h1 align="center">🏗️ Reshape the Starter into Two Packages 🏗️</h1>

<h3 align="center">`@sgx4u/ui` and `@sgx4u/ui-react` exist next to the starter apps, build, and expose types-first exports, and the React-dependent starter package is gone.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 2 and 3 of the [repo module](./README.md). The starter package `@repo/ui` depends on React and is not the core, so it is replaced; the core must never depend on React.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Create `packages/ui-core` (npm name `@sgx4u/ui`) and `packages/ui-react` (`@sgx4u/ui-react`), each with TypeScript `verbatimModuleSyntax`, a tsdown build, `"private": true`, `"license": "MIT"`, `"sideEffects": false`, and `exports` that list types first. React is a peer dependency of the React layer only.
    - Remove or rename the starter `@repo/ui`, and rewire `apps/docs` and `apps/web` to the new packages so both apps still build ([repo Q-001](./README.md)).
    - Keep `"private": true` on every package until [repo/T-009](./T-009-prepare-first-publish.md) ([D-009](../../product.md#d-009)). [repo/T-004](./T-004-ci-and-community-files.md) already dropped `publishConfig` from the TypeScript preset.
    - Keep or adapt the presets in `packages/config/` (`@repo/eslint-config`, `@repo/prettier-config`, `@repo/typescript-config`), which [repo/T-004](./T-004-ci-and-community-files.md) moved there; list every setting copied by hand from the toolkit in the Handoff. New third-party versions go in the pnpm catalog.
    - Keep the starter's pnpm, Turborepo, TypeScript and Node versions, and the `minimumReleaseAgeExclude` lines in `pnpm-workspace.yaml`.
- **Out:** Runners, lint rules and the boundary check ([repo/T-003](./T-003-checks-and-boundary.md)); CI and community files ([repo/T-004](./T-004-ci-and-community-files.md)); any library code.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `package.json`, `pnpm-workspace.yaml`, `turbo.json`
- `packages/ui-core/` (from packages/ui)
- `packages/ui-react/`
- `packages/typescript-config/`
- `apps/docs/` and apps/web/ (imports only)
- `README.md` (package names and commands)

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [ ] One `pnpm install`, then `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm check` pass.
- [ ] Both packages build, and their `exports` resolve types and code.
- [ ] No package depends on `@repo/ui`, and `@sgx4u/ui` has no `react` or `react-dom` dependency or peer dependency.
- [ ] Both packages say `"private": true` and `"license": "MIT"`, and none has `publishConfig`.
- [ ] Both Next.js apps still build.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Manual chapter 2 (the repository layout) and the root README
- [ ] Module README of [`ui-core`](../ui-core/README.md) and [`ui-react`](../ui-react/README.md): confirm the folder names under **Code**
- [ ] AGENTS.md **Commands**, if scripts changed

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
