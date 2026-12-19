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
- **I-7** The release branch of the package's newest major follows `production`: it takes no pull request and no changeset. → [D-001](#d-001)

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

<h3 id="d-001">⚖️ D-001 · Each major has a release branch, `release/v<major>`, that follows production</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-19, accepted by the Owner: "Now apply the same release setup to the ui repo" and "it should be like release/v1"

**Source.** The Owner chose this release setup for the `@sgx4u` toolkit and asked for the same one here, with the branch named `release/v1`, because here "all the modules are connected instead of separate releases".

**Context.** npm takes any unused version at any time, so an older major can still get fixes after a newer one is out. Those fixes need a branch that starts at the last release of that major.

**Decision.** The repository publishes one package, `@sgx4u/ui`, so it has one branch per major, `release/v<major>`, with no package name in it. While that major is the newest, `production` publishes it, and after each publish `release.yml` moves the branch to the published commit; a first version of a new major creates its branch. Once a newer major is out, the branch stops following and takes fixes for its own major, published with the dist-tag `latest-v<major>`. CI runs on every pull request, and on every push to `production` and to a release branch. `scripts/release-line.mjs` holds the names.

**Options.**

- **A release branch from the first release, synced by the workflow** — chosen. The branch is at the right commit the day an older major needs a fix.
- **Create the release branch by hand when a newer major ships** — rejected: a step to remember at the moment a major ships.
- **One `previous` dist-tag for every older major** — rejected: two older majors would share one tag.
- **A package name in the branch, `release/ui/v1`** — rejected: the repository publishes one package.

**Consequences.**

- A release branch that follows `production` never versions or publishes; the `select-mode` job of `release.yml` fails a push that brings it a changeset ([I-7](#invariants)).
- The release GitHub App is a bypass actor of the `protect-releases` ruleset and has the Workflows permission, so the sync can push without a pull request.
- The first release branch is pushed by the Owner with the `1.0.0` tag.

<br />

<h2 id="open-questions">❓ Open questions</h2>

Repo-wide choices only the Owner can make, each with the default applied meanwhile. Agents never decide a product question: add it here or in the module README with the next `Q-` id, apply the safest default, say so in the pull request, and keep going.

None open right now.
