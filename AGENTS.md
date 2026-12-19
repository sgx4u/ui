<div align="center">
<h1 align="center">🤖 Agent Rules 🤖</h1>

<h3 align="center">Binding rules for every AI agent in this repo: where to start, how to work, and how to hand a change back.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/BINDING-dc2626?style=for-the-badge&labelColor=353535" alt="Binding" />
    <img src="https://img.shields.io/badge/ONE_CHANGE_PER_PR-2563eb?style=for-the-badge&labelColor=353535" alt="One change per PR" />
</p>
</div>

<br />

> [!NOTE]
> **Scope.** These rules apply to every change in this repository. The repository holds the workspace, its tooling, its docs, and the library `@sgx4u/ui`, which is the only npm package. The folder `packages/ui-core` holds the framework-free core and builds the package. The folder `packages/ui-react` holds the React entry `@sgx4u/ui/react`, and the folder `packages/ui-cli` holds the command; both are private and never published on their own. Each of the three folders is a shell: it has its tooling and no library code.

<br />

<h2 id="table-of-contents">📑 Table of contents</h2>

- [Start here](#start-here)
- [Public-safe docs](#public-safe-docs)
- [Doing a change](#doing-a-change)
- [Skills](#skills)
- [When you are unsure](#when-you-are-unsure)
- [Git and pull requests](#git-and-pull-requests)
- [Project rules](#project-rules)
- [Commands](#commands)

<br />

<h2 id="start-here">🚪 Start here</h2>

1. Read [`docs/README.md`](./docs/README.md) for the structure of the docs, then [`docs/brain/README.md`](./docs/brain/README.md) for the modules, the rules and the **Next up** list, and [`docs/brain/product.md`](./docs/brain/product.md) for the product and its invariants. The [glossary](./docs/glossary.md) defines the project's words.
2. Do not read the whole codebase. Zoom in only on the files the change needs.
3. Start a change only after the Owner has asked for it.

<br />

<h2 id="public-safe-docs">🛡️ Public-safe docs</h2>

- 🧭 [**Which layout?**](./docs/GUIDE.md#which-layout): this repo uses the monorepo layout, with one root `docs/`. Each folder under `packages/` is a top-level module under `docs/brain/modules/<pkg>/`, with its manual in `docs/project/<pkg>/`.
- 🛡️ [**Public-safe docs**](./docs/GUIDE.md#public-safe-docs): `docs/` and this file with `CLAUDE.md` and `GEMINI.md` are always committed, and the repository is public. No doc may contain secrets or sensitive information.

Every file under `docs/`, the root `README.md` and this file follow [`docs/GUIDE.md`](./docs/GUIDE.md): the centred header with icons, badges, `h2` ids, generous spacing.

<br />

<h2 id="doing-a-change">🎯 Doing a change</h2>

1. **Check what is in flight.** Run `git fetch`, then look for open pull requests (`gh pr list --state open`). Work another pull request already covers belongs to someone else.
2. **Branch** from `develop`, one change per branch.
3. **Build** exactly the scope the Owner asked for. Write the tests first where you can. Anything outside scope is raised with the Owner, not added as extra code.
4. **Update the docs** a reader would otherwise be misled by: the package README, the chapter in `docs/project/` that describes what changed, and the module README and task file in `docs/brain/modules/`. Run `pnpm tasks` after changing a task file; it writes the generated blocks, which are never edited by hand.
5. **Check.** `pnpm check` must pass (see [Commands](#commands)).
6. **Hand back.** Push the branch, open a ready-for-review pull request, then stop and report the PR link and whether checks passed.

<br />

<h2 id="skills">🧰 Skills</h2>

You have many skills; check them before each step and use every one that fits. Run reviewing-code before opening the PR. If a skill named here is not available in your session, tell the Owner before you start, and say in the pull request which steps you did by hand.

<br />

<h2 id="when-you-are-unsure">❓ When you are unsure</h2>

- Do not make product decisions. Ask the Owner, apply the safest default meanwhile, and say so in the pull request.
- If the change cannot be finished without the answer, push the branch and report the blocker instead of guessing.

<br />

<h2 id="git-and-pull-requests">🌿 Git and pull requests</h2>

- Branch from `develop`. One change per branch and per pull request.
- **Never push to `develop` or any shared branch.** Everything arrives through a pull request.
- **Never force-push**, never rewrite pushed history, never merge your own pull request.
- Open pull requests **ready for review, never as drafts.**
- Title: what changed for the project, in plain words. The body explains the constraint, the mechanism and the rejected alternative in prose, and lists the commands that ran with their results.
- Commit messages: imperative Conventional Commit subject, then a short prose body.
- Never commit secrets, env files, real keys or connection strings.
- Fill in `.github/PULL_REQUEST_TEMPLATE.md` for every pull request.
- The commit hooks run lint-staged and commitlint. Never skip them with `--no-verify`.
- Until the Owner adds a ruleset on GitHub, "pull requests only" and "CI must pass" are rules you keep, not rules GitHub enforces.
- Before every commit that touches `docs/` or the root `AGENTS.md`, `CLAUDE.md` and `GEMINI.md`, check the changed lines against [Public-safe docs](./docs/GUIDE.md#public-safe-docs).

<br />

<h2 id="project-rules">📏 Project rules</h2>

**Docs standard**

- Docs follow [`docs/GUIDE.md`](docs/GUIDE.md). Every file is formatted with Prettier at width 80, double quotes, trailing commas and tab width 4, from `@repo/prettier-config`. `pnpm format` writes it and `pnpm lint` checks it.
- In any Markdown file, data that needs more than three columns is not a table. Use a list with one item per row, a heading per item, or two smaller tables. Wide tables are hard to read on the website and in the editor.
- Docs describe the project as it is. They hold no history: no "no longer", "previously" or "updated", and no record of a past review.

**The code**

- A function's or component's JSDoc is its only documentation, written to the standard in [Code documentation](CONTRIBUTING.md#code-documentation). Every function has a JSDoc block, exported or internal, and there is no Markdown file beside it.
- A `@decision` line on a function and a Rule in a module README are decided. Keep them and the behaviour they state; never change or remove one without the Owner. If you think one is wrong, say so to the Owner in one line and change nothing. Add a `@decision` line only when the Owner decides something about a function in the conversation, in the same change as the code.
- The types are the contract: no runtime type checks on typed arguments and no handling for input nobody passes, as in [Keep code small](CONTRIBUTING.md#keep-code-small).

**The library**

- `@sgx4u/ui` (folder `packages/ui-core`) is framework-free: the core source imports no React, does no DOM work at module load, never imports `@sgx4u/ui/react` or the folder `packages/ui-react`, and has no third-party runtime dependency. React is an optional peer dependency of `@sgx4u/ui`, used only by the `@sgx4u/ui/react` entry.
- A Page document changes only through the five named Operations (add, update, remove, move and setStyle), in atomic Batches. Raw colours and class names never reach `setStyle`.
- The command in `packages/ui-cli` uses Node built-ins only and has no third-party dependency, and no library entry imports it.
- Do not install unpublished toolkit packages (`@sgx4u/contrast`, `@sgx4u/tool-schema`, the config packages), and do not copy or imitate their code. Copy the toolkit's conventions by hand into `config/`.
- Every third-party version goes in the pnpm catalog in `pnpm-workspace.yaml`, and packages use `catalog:`. One exception: the peer range of `react` and `react-dom` in `packages/ui-core/package.json` is written out as `^19.0.0`, because it is published and says which React a consumer may have, not which one the workspace installs.
- Every change writes focused unit tests. Never lower a coverage threshold.
- The repository is public under MIT. **Do not publish, tag, push to `beta`, `production` or `release/**`, or remove `"private": true`** until the Owner says so: those branches run the release workflow. Never delete or unpublish anything on npm; the Owner deletes the unrelated `@sgx4u/ui` 1.1.1 already on npm.

<br />

<h2 id="commands">⌨️ Commands</h2>

Run from the repository root. They work in PowerShell, cmd and bash.

| Command          | Use                                                                                                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm install`   | Install dependencies and the Lefthook commit hooks                                                                                                                              |
| `pnpm dev`       | Run each package's watch task (Turborepo `dev`)                                                                                                                                 |
| `pnpm build`     | Build everything                                                                                                                                                                |
| `pnpm lint`      | Package lint tasks, then `pnpm lint:repo` (root ESLint, Prettier over every file, boundaries, sherif, the task-board check)                                                     |
| `pnpm typecheck` | Type-check every workspace                                                                                                                                                      |
| `pnpm test`      | Vitest in Node and Chromium for the two library folders, then the `node:test` tests of the packages and of `scripts/`                                                           |
| `pnpm check`     | Everything CI runs: lint, typecheck, test, then `check:package` (publint, attw, size limits) and the pack check                                                                 |
| `pnpm tasks`     | Writes the **Next up** list and every module's task table from the task files. `--check` writes nothing and fails on a stale block or a bad task file; `pnpm lint:repo` runs it |
| `pnpm format`    | Write the Prettier format of every file, docs included; `pnpm lint` checks it                                                                                                   |

**The full checks** are `pnpm check`, which chains lint, typecheck, test and the package checks. CI runs the same on every pull request.

<br />

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": true` in the root `turbo.json` or `turbo.jsonc` to opt in; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->
