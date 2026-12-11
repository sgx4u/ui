---
id: repo/T-002
title: Reshape the starter into the two packages
type: task
status: done
depends_on: [repo/T-001]
links:
    - brain/modules/repo/README.md
    - brain/product.md
graph: []
branch: task/repo-T-002
pr: https://github.com/sgx4u/ui/pull/15
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🏗️ Reshape the Starter into Two Packages 🏗️</h1>

<h3 align="center">`@sgx4u/ui` and `@sgx4u/ui-react` exist, build, and expose types-first exports.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 2 and 3 of the [repo module](./README.md). The Owner removed the starter's apps and its React-dependent `@repo/ui` on 2026-12-11, so the two packages start from an empty `packages/`; the core must never depend on React.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Create `packages/ui-core` (npm name `@sgx4u/ui`) and `packages/ui-react` (`@sgx4u/ui-react`), each with TypeScript `verbatimModuleSyntax`, a tsdown build, `"private": true`, `"license": "MIT"`, `"sideEffects": false`, and `exports` that list types first. React is a peer dependency of the React layer only.
    - Keep `"private": true` on every package until [repo/T-009](./T-009-prepare-first-publish.md) ([D-009](../../product.md#d-009)). [repo/T-004](./T-004-ci-and-community-files.md) already dropped `publishConfig` from the TypeScript preset.
    - Use the presets in `packages/config/` that [repo/T-004](./T-004-ci-and-community-files.md) built: `definePackageConfig({ layer: "core" })` and `{ layer: "react" }` from `@repo/eslint-config`, and `@repo/tsconfig/library.json` with `browser.json` or `react.json`. Add the tsdown preset with the build. New third-party versions, React and tsdown among them, go in the pnpm catalog.
    - Keep the Turborepo and TypeScript versions, and the `minimumReleaseAgeExclude` lines in `pnpm-workspace.yaml`.
- **Out:** Runners, lint rules and the boundary check ([repo/T-003](./T-003-checks-and-boundary.md)); CI and community files ([repo/T-004](./T-004-ci-and-community-files.md)); any library code.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `package.json`, `pnpm-workspace.yaml`, `turbo.json`
- `packages/ui-core/` (from packages/ui)
- `packages/ui-react/`
- `packages/config/` (a tsdown preset)
- `README.md` (package names and commands)

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [✔] One `pnpm install`, then `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm check` pass.
- [✔] Both packages build, and their `exports` resolve types and code.
- [✔] `@sgx4u/ui` has no `react` or `react-dom` dependency or peer dependency.
- [✔] Both packages say `"private": true` and `"license": "MIT"`, and none has `publishConfig`.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Manual chapter 2 (the repository layout) and the root README
- [✔] Module README of [`ui-core`](../ui-core/README.md) and [`ui-react`](../ui-react/README.md): confirm the folder names under **Code**
- [✔] AGENTS.md **Commands**, if scripts changed

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/repo-T-002`. The two packages and the tsdown preset are the work of this branch.
- 2026-12-12 · `@sgx4u/ui` and `@sgx4u/ui-react` build with the copied tsdown preset. `pnpm check` passes. The export tests resolve ESM, CommonJS and the declaration files.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Copied by hand from the toolkit's `@sgx4u/tsdown-config`:** `defineLibraryConfig` (entry `src/index.ts`, formats `esm` and `cjs`, `dts`, `sourcemap`, `clean`, platform `neutral`, `fixedExtension` false, and `TypeError` when `options` is null, an array, a function, or a promise). The local package is `@repo/tsdown-config`. Its tests are the toolkit's `node:test` cases. Its `tsconfig` extends `@repo/tsconfig/node.json` only, as the toolkit preset does. Extending `library.json` as well turned on `isolatedDeclarations`, and the preset's own default export then failed `tsc`.
- **Engines.** Both libraries declare the workspace Node range, `^22.22.1 || ^24.11.0 || >=26`.
- **Catalog.** `react` and `react-dom` at `^19.3.1`, and `tsdown` at `^0.23.10`. Peer dependencies use `catalog:`.
- **Dual format kept.** tsdown 0.23.10 warns that CommonJS is not recommended, and that the `tsgo` declaration generator on TypeScript 7.0 is deprecated. ESM and CommonJS both stay, so `require` resolves `dist/index.cjs`. An ESM-only build would drop that condition.
- **Tests and the build.** Each library's `test` script builds, then runs `exports.test.mjs`. Its `turbo.json` also makes `test` depend on that package's `build`, so Turborepo does not run the two writes to `dist` at once.
- **pnpm 12** reported tsdown's bundled skill as awaiting approval. The install still finished. The skill was not approved.
- **Left for later tasks.** No `check:package` script (publint, attw, size-limit) and no `turbo boundaries` rules: those are [repo/T-003](./T-003-checks-and-boundary.md). The generated **Next up** list and task tables were not edited; this repository has no `pnpm codemap` yet.
- **Extra files.** Each library has a short README and `exports.test.mjs`. The preset has a README. `turbo.json` at the root did not need a change.
- **AGENTS.md** commands did not change.
