---
id: repo
type: module
code:
    [package.json, pnpm-workspace.yaml, turbo.json, packages/config/, .github/]
graph: [dir:packages]
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🏗️ Repository 🏗️</h1>

<h3 align="center">The workspace around the two packages: reshaping the starter, checks, CI, community files, dependency upkeep, and the gates that wait for the toolkit and for a ready library.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/MODULE-2563eb?style=for-the-badge&labelColor=353535" alt="Module" />
    <img src="https://img.shields.io/badge/WORKSPACE-ea580c?style=for-the-badge&labelColor=353535" alt="Workspace" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

1. One `pnpm install`, then build, lint, typecheck, test (Node and Chromium browser mode), format check and the package checks all pass locally and in CI, on both packages.
2. The repository holds exactly two library packages, the framework-free core `@sgx4u/ui` (folder `packages/ui-core`, module [`ui-core`](../ui-core/README.md)) and the React layer `@sgx4u/ui-react` (module [`ui-react`](../ui-react/README.md)), each `"private": true` until the first publish, `"license": "MIT"`, `"sideEffects": false`, with types-first `exports`.
3. A check fails when the core imports React, touches the DOM at module load, or imports `@sgx4u/ui-react`.
4. The repository is public and set up like the toolkit: CI, security scans, the release workflow, standard community files, no secrets, no private links, no personal or business details ([D-009](../../product.md#d-009)).
5. Open Dependabot pull requests are triaged against the reshaped lockfile, and nothing outdated lingers.
6. Once the toolkit is published, the hand-copied settings give way to the toolkit's config packages and to `@sgx4u/codemap`.
7. A gate task declares the first milestone's library ready, which unlocks the public-entry tests and the Eval.

**Out of scope:** any library code (the package modules own it); installing `@sgx4u/contrast`, `@sgx4u/tool-schema` or other unpublished toolkit packages before the toolkit is published ([D-007](../../product.md#d-007)); publishing anything to npm before [repo/T-009](./T-009-prepare-first-publish.md).
**Done when:** tasks T-002 to T-004 and T-008 are `done`, CI runs every check on pull requests, and the waiting tasks T-006, T-007 and T-009 are either done or still waiting for their stated trigger.

<br />

<h2 id="sub-modules">📦 Sub-modules</h2>

In this order, after the module's own tasks:

- [`repo/eval`](./eval/README.md) — The Eval: 20 edit prompts run through the Agent tools and through plain code editing, scored on first-try validity and tokens.

<br />

<h2 id="code">🧩 Code</h2>

```text
Today (as seen in the code on 2026-12-12)
package.json                  root: pnpm 12.28.0, Node 22.22.1+ (^22.22.1 || ^24.11.0 || >=26), Turborepo ^2.11, TypeScript 7.0.2, Prettier 3.10.2
                              scripts: build, dev, lint, lint:repo, typecheck, test, check, format
pnpm-workspace.yaml           apps/*, packages/* and packages/config/*; the catalog of every third-party version;
                              minimumReleaseAgeExclude lists the Turborepo 2.11.14 binaries
turbo.json                    build, lint, typecheck, test, check:package, dev
apps/                         empty: the Owner removed the starter apps on 2026-12-11 (Q-001)
packages/config/              private presets built for this library on the toolkit's model:
                              `@repo/eslint-config` (layers core, react, node; Babel parses TypeScript),
                              `@repo/prettier-config` (the toolkit's values), `@repo/tsconfig`
                              (base, library, browser, react, node), `@repo/tsdown-config`
                              (ESM and CommonJS library builds)   repo/T-002, `@repo/vitest-config`
                              (Node Vitest preset)   repo/T-003
packages/ui-core              `@sgx4u/ui`, private, MIT, Vitest in Node and Chromium,
                              publint, attw, size-limit, and the module-load boundary check   repo/T-003
                              compileTokens                                                 ui-core/tokens/T-001
packages/ui-react             `@sgx4u/ui-react`, private, MIT, React as a peer only,
                              Button, Dialog, the Pricing Block, and renderPage,
                              the same runners and package checks   repo/T-003
.github/                      ci, security, release and protected-files workflows; templates  repo/T-004
                              Chromium is installed in the test jobs   repo/T-003
scripts/                      the toolkit's check and release scripts, with node:test tests   repo/T-004
turbo.json                    `layer:core` may not depend on `layer:react`   repo/T-003
```

<br />

<h2 id="rules">📏 Rules</h2>

- Build on the workspace that is already on `develop`; never start a second monorepo. The starter's apps and packages are gone, and its Turborepo and TypeScript versions stay unless a later convention requires a change.
- Do not install unpublished toolkit packages. The private presets in `packages/config/` follow the toolkit's; note every setting copied by hand in the task's Handoff, so [repo/T-006](./T-006-adopt-toolkit-packages.md) can swap them out.
- ⚠️ `pnpm-workspace.yaml` lists the pinned Turborepo 2.11.14 binaries under `minimumReleaseAgeExclude`, so pnpm's minimum release age does not hold them back. Keep those lines when reshaping.
- ⚠️ Until the Owner adds a ruleset on GitHub, "pull request only" and "CI must pass" are conventions, not enforced. The required check names are listed at the top of `.github/workflows/ci.yml`.
- Every third-party version lives in the pnpm catalog in `pnpm-workspace.yaml`; packages use `catalog:`. `pnpm check` runs sherif, which fails on a version mismatch.
- Coverage thresholds are set once, in [repo/T-003](./T-003-checks-and-boundary.md), and nowhere else. Do not raise or lower one outside that task.
- Changesets are configured but the per-pull-request changeset check stays off while nothing publishes; [repo/T-009](./T-009-prepare-first-publish.md) switches it on.
- Invariants that apply here: I-1 · I-2 · I-7 · I-8 · I-14 · I-15 → [product](../../product.md#invariants).

<br />

<h2 id="open-questions">❓ Open questions</h2>

- ✅ **Q-001 — What happens to the two starter Next.js apps, `apps/docs` and `apps/web`?** Raised by this migration on 2026-12-10. Answered by the Owner on 2026-12-11: removed, together with the starter's `packages/ui` and presets. A playground or docs app, if one is wanted, is planned as new work.

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm codemap` -->

> 🤖 Generated from the task files by `pnpm codemap`. Do not edit by hand.

| ID                                              | Task                                                                                 | Depends on                 | Status                                             |
| ----------------------------------------------- | ------------------------------------------------------------------------------------ | -------------------------- | -------------------------------------------------- |
| [repo/T-001](./T-001-plan-and-initialise.md)    | Initialise the starter and plan the first milestone                                  | —                          | ✅ done · [#1](https://github.com/sgx4u/ui/pull/1) |
| [repo/T-002](./T-002-reshape-the-starter.md)    | Reshape the starter into the two packages                                            | repo/T-001                 | 🟢 ready                                           |
| [repo/T-003](./T-003-checks-and-boundary.md)    | Test runners, lint, format, hooks and the import-boundary check                      | repo/T-002                 | ⬜ todo                                            |
| [repo/T-004](./T-004-ci-and-community-files.md) | CI, changesets and the public-ready files                                            | repo/T-003                 | ⬜ todo                                            |
| [repo/T-005](./T-005-triage-dependabot.md)      | Triage the open Dependabot pull requests                                             | repo/T-002                 | ⬜ todo                                            |
| [repo/T-006](./T-006-adopt-toolkit-packages.md) | Adopt the published toolkit packages (waits for the toolkit)                         | repo/T-003                 | ⬜ todo                                            |
| [repo/T-007](./T-007-adopt-codemap.md)          | Adopt @sgx4u/codemap: graph, generated blocks and docs check (waits for the toolkit) | repo/T-004, repo/T-006     | ⬜ todo                                            |
| [repo/T-008](./T-008-declare-library-ready.md)  | Declare the library ready                                                            | repo/T-004, ui-react/T-004 | ⬜ todo                                            |
| [repo/T-009](./T-009-prepare-first-publish.md)  | Prepare the first npm publish (waits for the Owner)                                  | repo/T-006, repo/T-008     | ⬜ todo                                            |

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../README.md) · [product](../../product.md)
- Manual: [the manuals](../../../project/README.md)
- Graph: the `dir:` node of this module's folder in `docs/graph/`, once [repo/T-007](./T-007-adopt-codemap.md) creates the graph
