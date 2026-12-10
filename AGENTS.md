<div align="center">
<h1 align="center">🤖 Agent Rules 🤖</h1>

<h3 align="center">Binding rules for every AI agent in this repo: where to start, how to work a task, and how to hand it back.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/BINDING-dc2626?style=for-the-badge&labelColor=353535" alt="Binding" />
    <img src="https://img.shields.io/badge/ONE_TASK_PER_PR-2563eb?style=for-the-badge&labelColor=353535" alt="One task per PR" />
</p>
</div>

<br />

> [!NOTE]
> **Scope.** These rules apply to every task under [`docs/brain/modules/`](docs/brain/modules/repo/README.md): the modules `repo`, `ui-core` and `ui-react`. Nothing of the library is built yet; the repository is a Turborepo starter, so some commands below arrive with the tasks named next to them.

<br />

<h2 id="table-of-contents">📑 Table of contents</h2>

- [Docs layout and public-safe docs](#docs-layout-and-public-safe-docs)
- [Start here](#start-here)
- [Doing the next task](#doing-the-next-task)
- [Skills](#skills)
- [Task status](#task-status)
- [Docs that travel with every task](#docs-that-travel-with-every-task)
- [When you are unsure](#when-you-are-unsure)
- [Git and pull requests](#git-and-pull-requests)
- [Project rules](#project-rules)
- [Commands](#commands)

<br />

<h2 id="docs-layout-and-public-safe-docs">🧭 Docs layout and public-safe docs</h2>

Two rules from the [Guide](./docs/GUIDE.md) decide how `docs/` is shaped and what it may contain:

- 🧭 [**Which layout?**](./docs/GUIDE.md#which-layout) — single-package or monorepo. Run its quick check when you set up docs or are unsure.
- 🛡️ [**Public-safe docs**](./docs/GUIDE.md#public-safe-docs) — `docs/` and this file with `CLAUDE.md` and `GEMINI.md` are always committed, in public repos too. No doc may contain secrets or sensitive information.

**Finding work in a monorepo:** there is one `docs/` and one list of work. Each package is a top-level module under `docs/brain/modules/<pkg>/`, with its own tasks and manual (`docs/project/<pkg>/`). The **Next up** list in [`docs/brain/README.md`](./docs/brain/README.md#next-up) covers every module. When the Owner names a package, search only that module and its sub-modules. If the work touches no module, or several, ask the Owner before picking.

<br />

<h2 id="start-here">🚪 Start here</h2>

0. **Check the decisions are accepted.** A linked decision whose status is `accepted` is final: build on it right away, and do not ask about it again. Ask the Owner only about a linked decision that is still `proposed` (listed in the task's `links`, and in [`product.md`](./docs/brain/product.md#decisions) and the module READMEs). Start a task only after the Owner has said to, naming the task or asking for the next one; never accept a decision yourself. "Do this task" is not acceptance. If a linked decision is still `proposed`, stop before you create the branch, list the decision ids, and ask the Owner to accept them. Change a decision's status only when the Owner names it, or says to accept every decision of that task, and record it in its own commit that quotes the Owner's words; all other `proposed` decisions stay `proposed`.
1. Read [`docs/brain/README.md`](./docs/brain/README.md): the reading order, the rules, and the **Next up** list.
2. Read [`docs/brain/product.md`](./docs/brain/product.md): what the product is, its invariants, the main flows and the repo-wide decisions.
3. Do not read the whole codebase or the human manual in `docs/project/`. Zoom in only through the links the brain, the module README, the task and the graph notes give you.
4. Use the words in [`docs/glossary.md`](./docs/glossary.md) exactly.
5. Never break an [invariant](./docs/brain/product.md#invariants).

<br />

<h2 id="doing-the-next-task">🎯 Doing the next task</h2>

When the Owner says "do the next task", "continue", "pick up the next ticket" or similar:

1. **Check what is in flight.** Run `git fetch`, then look for open pull requests (`gh pr list --state open`) and remote `task/*` branches. A task named by one of them belongs to someone else.
2. **Pick.** Follow [the next-task rule](./docs/brain/README.md#next-task-rule): the lowest-numbered `todo` task whose `depends_on` tasks are all `done` on `develop`, searching modules in the order [`docs/brain/README.md`](./docs/brain/README.md#modules) lists them, and skipping any task with an open pull request or an existing branch. If the Owner named a module, search only it; if the Owner named a task, take it only if it is ready. If nothing is ready, stop and report what blocks each task. A task whose linked decisions are still `proposed` is not ready until the Owner accepts them.
3. **Branch.** Create `task/<module path with - for />-T-nnn` from `develop`, such as `task/bookmarks-tags-T-001`.
4. **Mark it started** on the task branch: `branch`, `updated` and the first progress line. Leave `status: todo`; the branch itself shows that work is in progress.
5. **Load context** the brain's way: the module README, the task, its `links`, its `graph` notes, then only the source files those point at.
6. **Build** exactly the task's scope and files. Write the tests first where you can. Anything outside scope becomes a new `todo` task file in the right module (the next free number), not extra code. A task that turns out bigger than one session is split into tasks of its own.
7. **Prove it.** Tick each acceptance box only when a test or check proves it, as `- [✔]` (U+2714), never `- [x]`. Add a progress line per meaningful step.
8. **Update the docs** listed in the next sections.
9. **Check.** The full checks must pass (see [Commands](#commands)). Also run `pnpm exec prettier --check --tab-width 4 docs AGENTS.md CLAUDE.md GEMINI.md` (without the flag once [repo/T-003](./docs/brain/modules/repo/T-003-checks-and-boundary.md) adds the Prettier setup) and read every link and id you touched. From [repo/T-007](./docs/brain/modules/repo/T-007-adopt-codemap.md) on, `pnpm codemap` also runs the notes and docs checks.
10. **Hand back.** Before you open the pull request, set `status: done` and tick every proven acceptance box, fill `pr`, update the module README if its goal, rules or decisions changed, refresh the generated blocks with `pnpm codemap` (from repo/T-007 on; before then leave them and say so in the pull request), and push. Then open a ready-for-review pull request, so the task is `done` on `develop` exactly when it merges. Then stop and report: the task id, the PR link, and whether checks passed.

Work one task per session unless the Owner asks for more.

<br />

<h2 id="skills">🧰 Skills</h2>

You have many skills; check them before each step and use every one that fits. Always use implementing-a-spec to work a brain task, and run reviewing-code before opening the PR. If a skill named here is not available in your session, tell the Owner before you start, and say in the pull request which steps you did by hand.

<br />

<h2 id="task-status">🚦 Task status</h2>

You own the status of your task. Nobody else updates it.

On `develop`, a task is `todo`, `done` or `cancelled`. `in-progress` and `in-review` are not statuses in a task file; they describe work in flight, which shows from the `task/<module>-T-nnn` branch and the open pull request.

| Status      | Set when                                                            | Set by                              |
| ----------- | ------------------------------------------------------------------- | ----------------------------------- |
| `todo`      | The task is written, or its pull request was closed without merging | Whoever writes it                   |
| `done`      | In the task's own pull request, before it is opened                 | The agent doing the task            |
| `cancelled` | The Owner drops the task                                            | Any agent, on the Owner's word only |

| In flight   | Shows from                                              |
| ----------- | ------------------------------------------------------- |
| in progress | A `task/<module>-T-nnn` branch with no pull request yet |
| in review   | The task's open pull request                            |

The task file's frontmatter is the source of truth. The **Next up** list and every module's task table are generated from it by `pnpm codemap`, between `BEGIN GENERATED` and `END GENERATED` markers. **Never edit a generated block by hand, and never keep a board by hand.** A project that has no generator yet leaves the blocks alone; say so in the pull request.

<br />

<h2 id="docs-that-travel-with-every-task">📝 Docs that travel with every task</h2>

Every task's pull request carries its own doc updates. Skip an item only when the task did not touch it.

- **Task file:** status, `pr`, ticked acceptance boxes, progress lines, a **Handoff** note for anything surprising, and `graph` ids for the nodes it created or changed.
- **Module README:** **Goal**, **Code** and **Rules**, if what you built changed them.
- **Generated blocks:** run `pnpm codemap` (from repo/T-007 on). Commit what it writes; never edit it. Before then the **Next up** list can be stale; the task files are the truth, so apply the next-task rule to them.
- **Graph notes (from repo/T-007 on; skip before then):** run `pnpm codemap`, write or fix only the notes it lists at the end, then run `pnpm codemap` again until it is green. Never edit `docs/graph/facts/` or `docs/graph/view/`. The rules are in `docs/graph/README.md` once repo/T-007 creates it.
- **Manual:** if a reader of `docs/project/` would now be misled (a flow, a rule, a command, a config value, the architecture), update that chapter in its friendly voice.
- **Glossary:** add any new term.
- **Decisions:** a new decision is a section of the module README (or `product.md` when repo-wide). Write it `proposed`, unless the Owner already agreed to it in the conversation: then write it `accepted`, with the date and a short quote of the Owner's words on its status line. Never edit an accepted decision; supersede it.
- **Goal changes:** never change a module's Goal behaviour on your own. If building shows it is wrong, raise an open question.
- **Who accepts:** only the Owner moves a decision out of `proposed`. Never accept or mark one approved yourself; if the Owner's words are unclear, ask.
- **Invariants:** add a line to [`product.md`](./docs/brain/product.md#invariants) when an accepted decision creates a hard rule.
- **Public-safe:** before every commit that touches docs, check the changed lines against the [Guide's list](./docs/GUIDE.md#public-safe-docs). No secrets, no sensitive information.

All markdown follows [`docs/GUIDE.md`](./docs/GUIDE.md): the centred header with icons, badges, `h2` ids, generous spacing.

<br />

<h2 id="when-you-are-unsure">❓ When you are unsure</h2>

- Do not make product decisions. Add a question to the **Open questions** of the module README (or of `product.md` when repo-wide) with the next `Q-` id, apply the safest default, say so in the pull request and the task's **Handoff**, and keep going.
- If the task cannot be finished without the answer, leave it `todo`, push the branch, and report the blocker instead of guessing.

<br />

<h2 id="git-and-pull-requests">🌿 Git and pull requests</h2>

- Branch from `develop` as `task/<module path with - for />-T-nnn`. One task per branch and per pull request.
- **Never push to `develop` or any shared branch.** Everything arrives through a pull request.
- **Never force-push**, never rewrite pushed history, never merge your own pull request.
- Open pull requests **ready for review, never as drafts.**
- Title: what changed for the project, in plain words. The body names the task id in its first sentence, explains the constraint, the mechanism and the rejected alternative in prose, and lists the commands that ran with their results.
- Commit messages: imperative Conventional Commit subject, then a short prose body. Footer `Refs: <module path>/T-nnn`.
- Never commit secrets, env files, real keys or connection strings.
- Once [repo/T-004](./docs/brain/modules/repo/T-004-ci-and-community-files.md) adds `.github/PULL_REQUEST_TEMPLATE.md`, fill it in for every pull request.
- This repository is private on a plan without rulesets or branch protection, so "pull requests only" and "CI must pass" are rules you keep, not rules GitHub enforces.
- `docs/` and the root `AGENTS.md`, `CLAUDE.md` and `GEMINI.md` are committed in every repo, public ones included. Before every commit that touches them, check the changed lines against [Public-safe docs](./docs/GUIDE.md#public-safe-docs).

<br />

<h2 id="project-rules">📏 Project rules</h2>

**Docs standard**

- Docs follow [`docs/GUIDE.md`](docs/GUIDE.md). Every file is formatted with Prettier at width 80, double quotes, trailing commas and tab width 4 (the toolkit's `@sgx4u/prettier-config` values). The repository has no Prettier config yet, so pass `--tab-width 4` until [repo/T-003](docs/brain/modules/repo/T-003-checks-and-boundary.md) adds it. Do **not** run the root `pnpm format` on docs: it uses Prettier's default tab width of 2 and would reformat them. `docs/` has no Prettier or EditorConfig file of its own.
- A monorepo keeps one root `docs/`. Repo-wide parts (README home, Guide, glossary, `brain/README.md`, `brain/product.md`, `graph/`) live at the root of `docs/`; each package is a top-level module under `docs/brain/modules/<pkg>/` with its own sub-modules, tasks and decisions, and its manual in `docs/project/<pkg>/`. Ids are scoped to the module path, such as `ui-core/tokens/T-001`. The workspace itself is the module `repo`.
- Decisions are `proposed` until the Owner accepts them, except those already agreed, which are written `accepted` with a quote. Start no task before the Owner has accepted the decisions it relies on, as under [Start here](#start-here).
- A **waiting task** (its title says "waits for …" and its file opens with a warning) is never started on "do the next task". It starts only when the Owner says its condition is met.

**The library**

- One Definition per Component, used two ways ([D-001](docs/brain/product.md#d-001)). Never hand-write a schema, an Agent card, an Agent action or a conformance test: they are generated from the Definition. Never add a Prop outside a Definition.
- `@sgx4u/ui` (folder `packages/ui-core`) is framework-free: no React, no DOM work at module load, no import of `@sgx4u/ui-react`, and no third-party runtime dependency. React is a peer dependency of `@sgx4u/ui-react` only ([I-1, I-2](docs/brain/product.md#invariants)).
- A Page document changes only through the five named Operations, in atomic Batches. Raw colours and class names never reach `setStyle` ([ui-core/page](docs/brain/modules/ui-core/page/README.md)).
- Do not install unpublished toolkit packages (`@sgx4u/contrast`, `@sgx4u/tool-schema`, `@sgx4u/codemap`, the config packages), and do not copy or imitate their code. Work that needs them waits ([D-007](docs/brain/product.md#d-007)). Copy the toolkit's conventions by hand and list each copied setting in the task's Handoff.
- Every task writes focused unit tests. The public-entry suites and the Eval wait for [repo/T-008](docs/brain/modules/repo/T-008-declare-library-ready.md) ([D-008](docs/brain/product.md#d-008)).
- Set coverage thresholds only in repo/T-003; never raise or lower one elsewhere.
- **Do not publish, tag, add a release workflow or remove `"private": true`** until [repo/T-009](docs/brain/modules/repo/T-009-prepare-first-publish.md) is started by the Owner. Both packages stay `UNLICENSED` ([D-005](docs/brain/product.md#d-005)). Never delete or unpublish anything on npm; the Owner deletes the old `@sgx4u/ui` 1.1.1 himself.
- The Eval runs through Claude Max with the official `claude` CLI, never with an API key. Never use `--bare`, and keep `ANTHROPIC_API_KEY` unset.
- Do not touch another module's package in a task. A change outside the task's files and `docs/` belongs in its own task.

<br />

<h2 id="commands">⌨️ Commands</h2>

Run from the repository root. They work in PowerShell, cmd and bash.

| Command                                                                       | Use                                                                                         |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `pnpm install`                                                                | Install dependencies                                                                        |
| `pnpm dev`                                                                    | Run the starter apps (Turborepo `dev`)                                                      |
| `pnpm build`                                                                  | Build everything                                                                            |
| `pnpm lint`                                                                   | Lint every workspace                                                                        |
| `pnpm check-types`                                                            | Type-check every workspace                                                                  |
| `pnpm exec prettier --check --tab-width 4 docs AGENTS.md CLAUDE.md GEMINI.md` | Docs format check; drop `--tab-width 4` after repo/T-003                                    |
| `pnpm test`, `pnpm check` _(from repo/T-003)_                                 | Tests in Node and Chromium; everything CI runs                                              |
| `pnpm codemap`, `pnpm codemap:ci` _(from repo/T-007)_                         | Local, writes: refreshes generated blocks and runs the notes and docs checks; CI, read-only |

**The full checks** are `pnpm build`, `pnpm lint` and `pnpm check-types` today, plus `pnpm test` and `pnpm check` from repo/T-003 and `pnpm codemap` from repo/T-007. A task's acceptance line "the full checks pass" means all that exist when it is worked.

<br />

<!-- The block below is written and re-added by `turbo`; keep it committed. -->

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": true` in the root `turbo.json` or `turbo.jsonc` to opt in; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->
