<div align="center">
<h1 align="center">🌿 SGX4U UI Docs 🌿</h1>

<h3 align="center">The permanent home of the project's knowledge: a manual for people, a map for agents, and a graph of the code.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/MANUAL-2563eb?style=for-the-badge&labelColor=353535" alt="Manual" />
    <img src="https://img.shields.io/badge/2ND_BRAIN-16a34a?style=for-the-badge&labelColor=353535" alt="2nd Brain" />
    <img src="https://img.shields.io/badge/CODE_GRAPH-ea580c?style=for-the-badge&labelColor=353535" alt="Code Graph" />
</p>
</div>

<br />

> [!IMPORTANT]
> **Scope.** This folder follows the permanent docs standard from the [templates repository](https://github.com/sgx4u/templates/tree/develop/docs), in its monorepo layout: one root `docs/`, with every package a top-level module of the brain and its own manual under `project/<pkg>/`. The packages are [`ui-core`](./brain/modules/ui-core/README.md) (`@sgx4u/ui`) and [`ui-react`](./brain/modules/ui-react/README.md) (`@sgx4u/ui-react`), plus the module [`repo`](./brain/modules/repo/README.md) for the workspace around them. None of the library code exists yet: the repository holds a Turborepo starter, and the docs describe the plan to turn it into the library. The `graph/` folder does not exist yet; [repo/T-007](./brain/modules/repo/T-007-adopt-codemap.md) creates it once the codemap tool is published.

<br />

<h2 id="table-of-contents">📑 Table of contents</h2>

- [Public-safe docs](#public-safe-docs)
- [Where to start](#where-to-start)
- [Folders](#folders)
- [How the parts fit together](#how-the-parts-fit-together)
- [Checks](#checks)
- [Structure](#structure)

<br />

<h2 id="public-safe-docs">🛡️ Public-safe docs</h2>

`docs/` and the agent files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) are always committed, in this private repository too, because a private repository can become public. No doc may contain secrets or sensitive information. The [Guide](./GUIDE.md#public-safe-docs) lists what that means. The layout choice (monorepo, with each package a top-level module) is explained in [Which layout?](./GUIDE.md#which-layout).

<br />

<h2 id="where-to-start">🚪 Where to start</h2>

- 🧑‍💻 **You are a person** who wants to understand the project: open [`project/README.md`](./project/README.md). It has two chapters about the whole repository, and the manuals of the two packages, which have no chapters yet because the packages are not built.
- 🤖 **You are an AI agent** (Claude Code, Codex, Gemini, Cursor or anything else): read [`AGENTS.md`](../AGENTS.md) at the repo root, then [`brain/README.md`](./brain/README.md). It lists the next task. Do not read the whole codebase.
- ✍️ **You are writing or changing a doc**: follow the [Guide](./GUIDE.md). It holds the naming, frontmatter, statuses, colours and badges every file uses.

<br />

<h2 id="folders">📁 Folders</h2>

Folder — Reader — What lives there

- 📘 [`project/`](./project/README.md) — People — The manuals, as numbered chapters read in order. Chapters about the whole repository sit directly in `project/`; each package's manual is a series in `project/<pkg>/`. Explains what the project is, how it works and why, and links to code instead of copying it.
- 🧠 [`brain/`](./brain/README.md) — Agents — The second brain, in three parts:
    - [`brain/README.md`](./brain/README.md) is the agent guide: where everything is, the reading order, the rules, and the generated **Next up** list.
    - [`brain/product.md`](./brain/product.md) is the product in one place: what it is, the invariants, the main flows, the first milestone and the repo-wide decisions and questions.
    - [`brain/modules/`](./brain/modules/repo/README.md) holds one folder per module, each with a README (goal, code, rules, decisions, open questions, a generated task table) and one small task file per piece of work. Modules nest into sub-modules.
- 🕸️ `graph/` — Both — The drill-down code graph: generated facts, agent-written notes and the static page that draws them. Created by [repo/T-007](./brain/modules/repo/T-007-adopt-codemap.md).
- 📖 [`glossary.md`](./glossary.md) — Both — The project's words and exactly what they mean.

There are no separate folders for plans, decisions or tasks. A module's task list is its plan, its README holds its decisions, and a task is one file in the module's folder. The earlier folders of decision notes, specs and tickets and the root `GLOSSARY.md` were rewritten into these files on 2026-12-10; see the [old ticket map](./brain/product.md#old-ticket-map).

<br />

<h2 id="how-the-parts-fit-together">🔗 How the parts fit together</h2>

A fact lives in exactly one place and every other file links to it.

```text
brain/product.md        what the product is, invariants, repo-wide decisions ─┐
brain/modules/<m>/      goal, rules, decisions of one module                  ├─► linked from tasks
brain/modules/<m>/T-…   one task: goal, files, dependencies, acceptance ──────┘
                                │
                                └──► code ──► graph/ notes
brain/README.md         reading order, rules, and the generated Next up list
project/                the human story of the finished result, linking to the same files
glossary                the words every file above uses
```

- A **module's** Goal says what to build and why; its **tasks** are the slices, each sized for one session of a medium agent. A task lists its dependencies and the decisions it relies on.
- When an agent finishes a task, it sets the task to `done`, updates the module README if its goal, rules or decisions changed, refreshes the generated blocks, updates the graph notes, and updates the manual chapter that changed. The rules are in [`AGENTS.md`](../AGENTS.md).
- The manual explains the project as it is today. The task files keep the history of how it got there.

<br />

<h2 id="checks">🧪 Checks</h2>

No docs tooling is installed here yet. The docs checks are built by the codemap tool in the toolkit and wired in by [repo/T-007](./brain/modules/repo/T-007-adopt-codemap.md). Until then the check is Prettier (`pnpm exec prettier --check --tab-width 4 docs AGENTS.md CLAUDE.md GEMINI.md`) and a careful read of every link and id you touch. Once codemap is adopted, its docs check fails when:

- a task or module has missing or invalid frontmatter, or a status outside the lists in the [Guide](./GUIDE.md);
- two files share an `id`, or a task's `id` does not match its module path and file name;
- a `depends_on` or `links` entry points at something that does not exist, or the dependencies form a cycle;
- a decision section has no status badge, or its badge differs from its status line;
- a generated block (the **Next up** list or a module's task table) differs from what the task files say;
- a module folder is missing from **Modules** in [`brain/README.md`](./brain/README.md), or a sub-module from its parent's README;
- a header status badge does not match the frontmatter `status`;
- the numbered chapters in [`project/`](./project/README.md) skip a number or are missing from its reading list;
- a relative link anywhere in `docs/` is broken.

<br />

<h2 id="structure">🎍 Structure</h2>

```text
docs/
├── README.md                     you are here
├── GUIDE.md                      how every doc is named, shaped and styled
├── glossary.md
├── project/                      the manuals, read in order
│   ├── README.md                 reading order, then the list of package manuals
│   ├── 01-what-sgx4u-ui-is.md
│   ├── 02-how-the-repository-is-laid-out.md
│   ├── ui-core/README.md         the @sgx4u/ui manual (no chapters yet)
│   └── ui-react/README.md        the @sgx4u/ui-react manual (no chapters yet)
├── brain/                        the agent guide and second brain
│   ├── README.md                 reading order, rules, generated Next up
│   ├── product.md                product, invariants, flows, milestone, repo-wide decisions
│   └── modules/
│       ├── _template/            README.md and T-000 task, to copy
│       ├── repo/                 the workspace; sub-module eval/
│       ├── ui-core/              a package is a top-level module
│       │   ├── README.md
│       │   ├── T-001-….md
│       │   └── tokens/ · behaviors/ · definitions/ · page/ · agent/    sub-modules
│       └── ui-react/
│           ├── README.md
│           ├── T-001-….md … T-005-….md
│           └── export/           a sub-module
└── graph/                        created by repo/T-007
    ├── README.md
    ├── codemap.config.json
    ├── facts/                    generated, one JSON per source file
    ├── notes/                    agent-written, one YAML per source file
    └── view/                     generated page: index.html + graph.json
```
