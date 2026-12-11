---
id: repo/T-003
title: Test runners, lint, format, hooks and the import-boundary check
type: task
status: done
depends_on: [repo/T-002]
links:
    - brain/modules/repo/README.md
    - brain/product.md
graph: []
branch: task/repo-T-003
pr: https://github.com/sgx4u/ui/pull/16
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🧪 Runners, Lint, Format and the Boundary Check 🧪</h1>

<h3 align="center">Vitest runs in Node and in Chromium, lint and format are enforced, conventional commits and hooks are on, and a forbidden import into the core fails a check.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--003-0d9488?style=for-the-badge&labelColor=353535" alt="T-003" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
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

- [✔] One install, then every check passes locally. `pnpm check` passed on 2026-12-12.
- [✔] Browser-mode tests run in Chromium locally. Each library's `src/runner.browser.test.ts` passed under Vitest's Playwright Chromium project.
- [✔] A forbidden import from the core into React or the DOM fails the boundary check, and the check passes again after the import is removed. A temporary `@sgx4u/ui-react` dependency failed `turbo boundaries`, and a temporary `document.title` in `@sgx4u/ui` source failed `scripts/check-module-boundary.mjs`. Both were removed, and both checks passed again. The same cases stay in `scripts/check-module-boundary.test.mjs`.
- [✔] Coverage thresholds exist for both packages and for no other place. Both library `vitest.config.ts` files set 100 for lines, branches, functions and statements. A search of the repository finds `thresholds` only there.
- [✔] Browser-mode tests run in Chromium in CI. The `test` and `test-node-22` jobs install Playwright's Chromium before `pnpm test`. Both jobs passed on [pull request 16](https://github.com/sgx4u/ui/pull/16).

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] AGENTS.md **Commands** and the docs-check line in **Doing the next task**
- [✔] Manual chapter 2

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/repo-T-003`. Vitest, the package checks, and the core boundary check are the work of this branch.
- 2026-12-12 · Each library runs one Node test and one Chromium test. Coverage thresholds are 100 on those two configs only. `pnpm check` passed.
- 2026-12-12 · A temporary `@sgx4u/ui-react` dependency failed `turbo boundaries`, and a temporary `document.title` in core source failed the boundary script. Both were removed and the checks passed again.
- 2026-12-12 · Pull request 16: `ci / test` and `ci / test-node-22` passed, so the Chromium install in CI is proven.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](./T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are. The task files are the truth.
- **Copied by hand from the toolkit** (its config packages are private, [D-007](../../product.md#d-007)):
    - `packages/config/vitest-config/` — `definePackageVitestConfig` from `@sgx4u/vitest-config`. It sets `test.environment` to `"node"` and includes `src/**/*.test.ts`. A caller's `test` fields replace those one at a time, including a field set to `undefined`. `options` is not mutated. `null`, an array, a function, or a promise throws `TypeError`. The preset sets no coverage thresholds.
    - Browser mode is not in the preset. Each library `vitest.config.ts` adds a Chromium project with `@vitest/browser-playwright` and the 100 percent thresholds.
    - `check:package` is the toolkit boolean package's command: `publint && attw --pack . --profile node16 && size-limit`. Each library's `size-limit.config.js` limits `dist/index.js` to 1 kB, brotli. The empty entry measures 0 B.
- **CI.** The task names the `test` job. `test-node-22` also runs `pnpm test`, so it installs Chromium too. The command is `pnpm --filter @sgx4u/ui exec playwright install --with-deps chromium`, because Playwright is a dependency of the libraries, not of the workspace root.
- **Boundary check.** `packages/ui-core/scripts/check-module-boundary.mjs` parses with `@babel/parser` (named `parse`; Babel 8 has no default export). It flags `react`, `react-dom`, `next` and `@sgx4u/ui-react`, including subpaths, `import()` and `require()`. It flags `document`, `window`, `localStorage`, `sessionStorage` and `navigator` at module load. Function bodies and type positions are skipped. A type assertion, non-null assertion, or `satisfies` around a DOM name still fails. `turbo.json` denies `layer:react` to `layer:core`, and denies both library layers to `layout:config`. Only deny rules are used, so an untagged npm package is not blocked.
- **ESLint.** Every layer bans `TSInterfaceDeclaration` with `no-restricted-syntax`. The existing parse fixture used an interface to prove TypeScript parsed; it now uses a type alias, and a separate test covers the ban.
- **Sherif** still warns that `apps/*` matches no package. That warning predates this task and does not fail `pnpm check`.
