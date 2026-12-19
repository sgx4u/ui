<div align="center">
    <a href="./README.md">
        <img src="../logo.svg" width="75" alt="SGX4U UI Docs" />
    </a>

<h1 align="center">🌿 SGX4U UI Docs 🌿</h1>

<h3 align="center">The permanent home of the project's knowledge: a manual for people and a map for agents.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/MANUAL-2563eb?style=for-the-badge&labelColor=353535" alt="Manual" />
    <img src="https://img.shields.io/badge/2ND_BRAIN-16a34a?style=for-the-badge&labelColor=353535" alt="2nd Brain" />
</p>
</div>

<br />

> [!IMPORTANT]
> **Scope.** One root `docs/` for the whole monorepo. Every folder under `packages/` is a top-level module of the brain, with its own manual under `project/<pkg>/`. Contributor rules are in [CONTRIBUTING.md](../CONTRIBUTING.md).

<br />

<h2 id="table-of-contents">📑 Table of contents</h2>

- [Public-safe docs](#public-safe-docs)
- [Where to start](#where-to-start)
- [Folders](#folders)
- [Checks](#checks)
- [Structure](#structure)

<br />

<h2 id="public-safe-docs">🛡️ Public-safe docs</h2>

`docs/` and the agent files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) are always committed, and this repository is public, so no doc may contain secrets or sensitive information. The [Guide](./GUIDE.md#public-safe-docs) lists what that means.

<br />

<h2 id="where-to-start">🚪 Where to start</h2>

- 🧑‍💻 **You are a person** who wants to understand the project: open [`project/README.md`](./project/README.md) and follow it.
- 🤖 **You are an AI agent**: read [`AGENTS.md`](../AGENTS.md) at the repo root, then [`brain/README.md`](./brain/README.md). It lists the next task. Do not read the whole codebase.
- ✍️ **You are writing or changing a doc**: follow the [Guide](./GUIDE.md).

<br />

<h2 id="folders">📁 Folders</h2>

- 📘 [`project/`](./project/README.md) — for people. The manuals, as numbered chapters read in order: the repository first, then one series per package folder in `project/<pkg>/`.
- 🧠 [`brain/`](./brain/README.md) — for agents:
    - [`brain/README.md`](./brain/README.md): reading order, rules and the generated **Next up** list.
    - [`brain/product.md`](./brain/product.md): what the product is, the invariants, the main flows and the repo-wide decisions.
    - [`brain/modules/`](./brain/README.md#modules): one folder per module, with a README (goal, code, rules, decisions, a generated task table) and one small file per task.
- 📖 [`glossary.md`](./glossary.md) — the project's words and exactly what they mean.

A fact lives in exactly one place and every other file links to it. A module's task list is its plan, and its README holds its decisions.

<br />

<h2 id="checks">🧪 Checks</h2>

`pnpm tasks` (`scripts/task-board.mjs`) writes the generated blocks from the task files. `pnpm tasks --check` writes nothing and runs inside `pnpm lint:repo`, so in `pnpm check` and in CI. It fails when:

- a task has no title, or a status other than `todo`, `done` or `cancelled`;
- a task's `id` does not match its module path and file number;
- a `depends_on` entry names a task that does not exist;
- a generated block differs from what the task files say, or its markers are missing.

Prettier with the root preset checks the formatting of every doc.

<br />

<h2 id="structure">🎍 Structure</h2>

```text
docs/
├── README.md                     you are here
├── GUIDE.md                      how every doc is named, shaped and styled
├── glossary.md
├── project/                      the manuals, read in order
│   ├── README.md                 the repository chapter and the list of package manuals
│   ├── 01-the-repository.md      the layout, the checks, CI and releases
│   └── <pkg>/                    a package folder's manual
└── brain/                        the agent guide and second brain
    ├── README.md                 reading order, rules, generated Next up
    ├── product.md                product, invariants, flows, repo-wide decisions
    └── modules/
        ├── _template/            README.md and T-000 task, to copy
        └── <pkg>/                a package folder is a top-level module
            ├── README.md
            └── T-001-….md …
```
