---
id: product
type: product
updated: 2026-12-19
---

<div align="center">
<h1 align="center">🧩 Product 🧩</h1>

<h3 align="center">The product in one place: what it is, the rules that must hold, the main flows, and the repo-wide decisions and questions.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/PRODUCT-2563eb?style=for-the-badge&labelColor=353535" alt="Product" />
    <img src="https://img.shields.io/badge/MUST_HOLD-dc2626?style=for-the-badge&labelColor=353535" alt="Must hold" />
</p>
</div>

<br />

> [!NOTE]
> **How to use this file:** the one file an agent reads after [`README.md`](./README.md). Add an invariant when an accepted decision creates a hard rule; never delete one without a decision that supersedes it, and never reuse an id. A decision or question that affects only one module lives in that module's README.

<br />

<h2 id="table-of-contents">📑 Table of contents</h2>

- [What it is](#what-it-is)
- [Facts at a glance](#facts-at-a-glance)
- [Invariants](#invariants)
- [Main flows](#main-flows)
- [Decisions](#decisions)
- [Open questions](#open-questions)

<br />

<h2 id="what-it-is">🎯 What it is</h2>

SGX4U UI is a UI library for people and AI agents. Each Component is defined once, in a framework-free Definition, and that one Definition is used two ways: developers write ordinary React JSX, and agents and visual editors change a typed Page document through a few named Operations. It is open source under MIT.

The library is one npm package, `@sgx4u/ui`, built from three folders under `packages/`. Each folder is a Shell: it has its tooling and no library code. The two library folders have an empty entry, and `packages/ui-cli` has no source. Each folder is a module of these docs, with a manual in `project/<pkg>/`. The private presets under `config/` are tooling and are described in [the repository chapter](../project/01-the-repository.md).

The human version of this story is the [manual](../project/README.md). The words used here are in the [glossary](../glossary.md).

<br />

<h2 id="facts-at-a-glance">📦 Facts at a glance</h2>

```text
name        SGX4U UI: Components defined once, used as JSX and as a Page document
stack       Node · TypeScript strict, ESM · pnpm + Turborepo · Vitest in Node and Chromium · tsdown · Prettier · ESLint · lefthook
package     @sgx4u/ui, the one npm package, private until the Owner publishes it
layout      packages/ui-core (the core, and the build) · packages/ui-react (the entry @sgx4u/ui/react) · packages/ui-cli (the command) · private presets under config/<name> · one docs/ for the repo
modules     ui-core · ui-react · ui-cli        → README.md#modules
branches    develop (default, PR only) → beta and production · work on task/<module path with - for />-T-nnn
commands    pnpm check (what CI runs) · pnpm tasks (task board) · full list in AGENTS.md
```

<br />

<h2 id="invariants">🛡️ Invariants</h2>

Rules no change may break. Each links the module or file that owns it.

- **I-1** Only the Owner accepts a decision, answers a question or cancels a task. An agent writes a new decision `proposed`, or `accepted` only when the Owner already agreed to it in the conversation, with the date and a short quote of the Owner's words. → [Brain rules](./README.md#who-decides)
- **I-2** The Core imports no React and no Framework layer, does no DOM work at module load, and has no third-party runtime dependency. React is an optional peer dependency of `@sgx4u/ui`, used only by the `@sgx4u/ui/react` entry. → [ui-core](./modules/ui-core/README.md#rules)
- **I-3** A Page document changes only through the five named Operations (`add`, `update`, `remove`, `move` and `setStyle`), in atomic Batches. Raw colours and class names never reach `setStyle`. → [ui-core](./modules/ui-core/README.md#rules)
- **I-4** The Command uses Node built-ins only, has no third-party dependency, and no library entry imports it. → [ui-cli](./modules/ui-cli/README.md#rules)
- **I-5** Only `@sgx4u/ui` is published. `@sgx4u/ui-react` and `@sgx4u/ui-cli` stay private, and `scripts/check-pack.mjs` fails when one is not. → [the repository chapter](../project/01-the-repository.md#releases)
- **I-6** No doc holds a secret or anything sensitive; every doc is safe to make public. → [Public-safe docs](../GUIDE.md#public-safe-docs)

<br />

<h2 id="main-flows">🌊 Main flows</h2>

```text
agent loop   edit code and the task file → pnpm tasks → pnpm check → pull request
build        packages/ui-core runs tsdown over its own entry and the entry of packages/ui-react → one dist/ for @sgx4u/ui
ci           lint (with pnpm tasks --check), typecheck, test, then the package checks and the pack check
docs         task files → pnpm tasks → Next up list and module task tables between the markers → pnpm tasks --check proves they are current
```

<br />

<h2 id="decisions">⚖️ Decisions</h2>

Repo-wide decisions. A decision only one module cares about lives in that module's README. Only the Owner accepts a decision; one the Owner already agreed to is written `accepted`, with the date and a short quote.

None recorded.

<br />

<h2 id="open-questions">❓ Open questions</h2>

Repo-wide choices only the Owner can make, each with the default applied meanwhile. Agents never decide a product question: add it here or in the module README with the next `Q-` id, apply the safest default, say so in the pull request, and keep going.

None open right now.
