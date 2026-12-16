<div align="center">
<h1 align="center">🌿 SGX4U UI Docs 🌿</h1>

<h3 align="center">The home of the project's knowledge: a manual for people, and the standard every doc follows.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/MANUAL-2563eb?style=for-the-badge&labelColor=353535" alt="Manual" />
    <img src="https://img.shields.io/badge/SHELL-16a34a?style=for-the-badge&labelColor=353535" alt="Shell" />
</p>
</div>

<br />

> [!IMPORTANT]
> **Scope.** This folder follows the SGX4U docs standard in its monorepo layout: one root `docs/` for the whole workspace. The repository is a shell for now: the workspace, its tooling, and the two packages [`ui-core`](../packages/ui-core/README.md) (`@sgx4u/ui`) and [`ui-react`](../packages/ui-react/README.md) (`@sgx4u/ui-react`) with their setup and an empty public entry.

<br />

<h2 id="table-of-contents">📑 Table of contents</h2>

- [Public-safe docs](#public-safe-docs)
- [Where to start](#where-to-start)
- [Core structure](#core-structure)
- [Structure](#structure)

<br />

<h2 id="public-safe-docs">🛡️ Public-safe docs</h2>

`docs/` and the agent files (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`) are always committed, and this repository is public. No doc may contain secrets or sensitive information. The [Guide](./GUIDE.md#public-safe-docs) lists what that means.

<br />

<h2 id="where-to-start">🚪 Where to start</h2>

- 🧑‍💻 **You are a person** who wants to understand the project: open [`project/README.md`](./project/README.md).
- ✍️ **You are writing or changing a doc**: follow the [Guide](./GUIDE.md). It holds the naming, frontmatter, statuses, colours and badges every file uses.

<br />

<h2 id="core-structure">📦 Core structure</h2>

The library is two packages. The core comes first, and the React layer is built on top of it.

| Package           | Folder              | Role                                                                   |
| ----------------- | ------------------- | ---------------------------------------------------------------------- |
| `@sgx4u/ui`       | `packages/ui-core`  | The framework-free core. It never imports React.                       |
| `@sgx4u/ui-react` | `packages/ui-react` | The React layer. It depends on `@sgx4u/ui`, with React as a peer only. |

Both packages are private until the first publish.

<br />

<h2 id="structure">🎍 Structure</h2>

```text
docs/
├── README.md                     you are here
├── GUIDE.md                      how every doc is named, shaped and styled
└── project/                      the manual, read in order
    ├── README.md                 reading order
    └── 01-how-the-repository-is-laid-out.md
```
