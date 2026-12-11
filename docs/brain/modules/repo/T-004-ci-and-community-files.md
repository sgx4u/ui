---
id: repo/T-004
title: CI, changesets and the public-ready files
type: task
status: done
depends_on: [repo/T-001]
links:
    - brain/modules/repo/README.md
    - brain/product.md
graph: []
branch: task/repo-T-004
pr: https://github.com/sgx4u/ui/pull/11
created: 2026-12-06
updated: 2026-12-11
---

<div align="center">
<h1 align="center">🚦 CI, Changesets and Public-ready Files 🚦</h1>

<h3 align="center">Every check runs on pull requests, the release and security workflows match the toolkit's, Changesets is configured but quiet, and the repository carries its standard community files without a secret in sight.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--004-0d9488?style=for-the-badge&labelColor=353535" alt="T-004" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goals 1 and 4 of the [repo module](./README.md), widened by [D-009](../../product.md#d-009): the repository is set up the way the public `@sgx4u` toolkit is, so it can go public.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - GitHub Actions copied from the toolkit and adapted: `ci.yml` (lint, typecheck, test, build, package-checks, dependency-review, pkg-pr-new at the time; now lint-and-typecheck, test, build-and-check-packages, review-dependencies, preview-packages), `security.yml` (CodeQL and gitleaks), `release.yml` (beta snapshots, Version Packages on `production`, `previous` on `release/**`), `protected-files.yml`, and the shared setup action.
    - Changesets configured with the toolkit's changelog format and scripts, with the per-pull-request changeset check switched off while nothing publishes.
    - README, CONTRIBUTING, SECURITY, SUPPORT, CODE_OF_CONDUCT, LICENSE (MIT), CHANGELOG, CODEOWNERS, FUNDING, Dependabot, issue templates and a pull request template.
    - The toolkit's formatting and commit hygiene, pulled forward from [repo/T-003](./T-003-checks-and-boundary.md): Prettier, EditorConfig, `.gitattributes`, commitlint, Lefthook, lint-staged and sherif, and the root scripts `typecheck`, `test`, `check` and `format:check`.
    - The starter's presets moved to `packages/config/`, the toolkit's layout, so the copied scripts tell tooling from libraries unchanged.
    - A sweep that proves no file holds a secret, a private repository link, or a personal or business detail ([D-009](../../product.md#d-009)).
- **Out:** Chromium browser-mode tests in CI, which need the runners of [repo/T-003](./T-003-checks-and-boundary.md); the GitHub settings only the Owner can change (visibility, rulesets, the `release` environment, the release GitHub App); publishing ([repo/T-009](./T-009-prepare-first-publish.md)).

<br />

<h2 id="files">📁 Files</h2>

- `.github/` (workflows, setup action, templates, CODEOWNERS, FUNDING, Dependabot, protected files)
- `.changeset/`, `scripts/`
- `README.md`, `CONTRIBUTING.md`, `SECURITY.md`, `SUPPORT.md`, `CODE_OF_CONDUCT.md`, `LICENSE`, `CHANGELOG.md`, `logo.svg`
- root `package.json`, `pnpm-workspace.yaml`, `turbo.json`, `eslint.config.js`, `commitlint.config.js`, `lefthook.yml`, `.editorconfig`, `.gitattributes`, `.gitignore`, `.prettierignore`, `.npmrc`, `.nvmrc`, `.vscode/`
- outside the planned list, see **Handoff**: `packages/config/*`, the `package.json` files of the apps and the starter package, and the Prettier pass over the starter code

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [✔] A pull request runs every check in CI and they pass. Proven by this task's own pull request, [#11](https://github.com/sgx4u/ui/pull/11).
- [✔] Every check passes locally: `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` and `pnpm check`.
- [✔] Changesets is configured and its per-PR check is off.
- [✔] No file contains a secret, a private repository link, or a personal or business detail.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] AGENTS.md **Commands**, and the rules that D-005 set
- [✔] Manual chapter 2
- [✔] `product.md`: D-009 supersedes D-005, I-7 and I-14, the facts, Q-002
- [✔] The repo module README, and the scope of [repo/T-002](./T-002-reshape-the-starter.md) and [repo/T-003](./T-003-checks-and-boundary.md)

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-11 · The Owner asked for the repository to be set up like the public toolkit, so it can go public too. Started out of dependency order, before repo/T-002 and repo/T-003, on that instruction.
- 2026-12-11 · Copied the toolkit's workflows, setup action, templates, Changesets config and scripts with their `node:test` tests, and adapted them: repository name, no Node 22 or time-zone jobs, no generator typecheck, previews only for public packages.
- 2026-12-11 · Moved the presets to `packages/config/`, added `@repo/prettier-config`, moved every third-party version into the pnpm catalog, and renamed `check-types` to `typecheck`.
- 2026-12-11 · Formatted the repository with the toolkit's Prettier settings (the docs were already in that format), wrote the community files, and recorded D-009.
- 2026-12-11 · Swept the repository: no secrets, and the one private repository link, in `docs/README.md`, removed. All local checks pass.
- 2026-12-11 · The Owner removed the starter's apps, `packages/ui` and its presets (answering repo Q-001), and asked for presets made for this library on the toolkit's model. Built `@repo/eslint-config`, `@repo/prettier-config` and `@repo/tsconfig` in `packages/config/`, each with its own README and `node:test` tests. All local checks pass on Node 22.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Out of order.** This task was done before repo/T-002 and repo/T-003 on the Owner's word, so `depends_on` is now repo/T-001. The generated **Next up** list and task tables are stale until repo/T-007 adds `pnpm codemap`; the task files are the truth.
- **Copied by hand from the toolkit** (its config packages are private, so repo/T-006 can only swap them if the toolkit publishes them):
    - `packages/config/prettier-config/` — the whole `@sgx4u/prettier-config` object and its tests.
    - `packages/config/eslint-config/` — the toolkit preset's shape (`definePackageConfig`, `defineRootConfig`, the `import()` and `require()` bans, the deep-import ban, the `_` rule, Turborepo env check, Prettier compatibility). Changed: `layer` (`core`, `react`, `node`) replaces `runtime`; `core` also bans React, React DOM, Next.js and `@sgx4u/ui-react`; `react` adds the React Hooks rules; Babel's parser replaces `typescript-eslint`, which cannot run on TypeScript 7, so there is no `rootDir` option, and `no-undef` and `no-unused-vars` are off for TypeScript files.
    - `packages/config/tsconfig/` — the toolkit's `base.json` and `library.json`, plus `noUnusedLocals` and `noUnusedParameters` (so `tsc` reports what lint cannot), `browser.json` and `react.json` in place of `edge.json`. Its tests run `tsc` on probe projects, because TypeScript 7 has no compiler API.
    - The toolkit's tsdown and Vitest presets are not copied: they arrive with the packages in repo/T-002 and the runners in repo/T-003.
    - `.editorconfig`, `.gitattributes`, `.npmrc`, `.nvmrc`, `commitlint.config.js`, `lefthook.yml`, `.vscode/` — verbatim.
    - `.changeset/config.json` and `.changeset/README.md` — repository name changed.
    - `scripts/` — every script and test except the toolkit's generator test; the repository name, a `.next` skip in `check-links.mjs`, and the JSON-only preset name `typescript-config` in one test changed, and a test that guards a scope only the toolkit ever had was removed.
    - Root `eslint.config.js` — `defineRootConfig()` and the toolkit's release-script env allow list.
    - `pnpm-workspace.yaml` install settings (`engineStrict`, peers, workspace linking, `allowBuilds`) and `turbo.json` (`stream` UI, signed remote cache, `CI` pass-through, `check:package`).
- **Workflows that need the Owner on GitHub:** `release.yml` needs the `release` environment, the `RELEASE_APP_ID` variable and `RELEASE_APP_PRIVATE_KEY` secret; the Turborepo remote cache needs `TURBO_TOKEN`, `TURBO_TEAM` and `TURBO_REMOTE_CACHE_SIGNATURE_KEY`, and is simply off without them. Required checks need a ruleset, which a public repository can have.
- **Prettier** moved from 3.9.6 to 3.10.2 to match the toolkit; the docs came out unchanged.
- **Node:** at the Owner's request the workspace accepts Node 22, with the toolkit's range `^22.22.1 || ^24.11.0 || >=26`; `.nvmrc` stays on 24. CI's `test-node-22` job installs, tests and builds on Node 22. The Node range the published packages declare is still decided with the packages in repo/T-002.
- **Catalog:** the deleted apps' entries (`next`, `react`, `react-dom`, their types, `@next/eslint-plugin-next`, `eslint-plugin-only-warn`) and `@babel/preset-typescript` (the Babel 8 ESLint parser ignores presets) are gone; repo/T-002 adds React back with the React layer.
- **pnpm** moved from 11.25.0 to 12.28.0 at the Owner's request, to match their global pnpm. The toolkit is still on 11.25.0.
