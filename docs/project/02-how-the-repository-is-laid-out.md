<div align="center">
<h1 align="center">🗂️ How the Repository Is Laid Out 🗂️</h1>

<h3 align="center">The starter as it is today, the two packages it will become, and how a piece of work flows.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_2-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 2" />
    <img src="https://img.shields.io/badge/AS_OF_TODAY-16a34a?style=for-the-badge&labelColor=353535" alt="As of today" />
</p>
</div>

<br />

<h2 id="today">📍 Today</h2>

The repository is a pnpm workspace run by Turborepo, created from a starter. It needs Node 22.22.1 or newer; Node 24 is the version for development. Its default branch is `develop`, and all changes arrive through pull requests.

```text
apps/docs, apps/web       two small Next.js apps from the starter
packages/ui               the starter's example package (Button, Card, Code). It depends on React.
packages/config           shared lint, format and TypeScript settings
scripts/                  the checks and the release scripts, copied from the toolkit
.github/                  CI, security scans, the release workflow and the issue templates
docs/                     these docs
```

You can install and run the starter with `pnpm install` and `pnpm dev`. The repository is set up like the public `@sgx4u` toolkit ([D-009](../brain/product.md#d-009)): every pull request runs lint, type checks, tests, builds and package checks, commits follow Conventional Commits, and Prettier keeps every file in one format. The README's **Releases** section explains the `develop`, `beta`, `production` and `release/**` branches. The library's own tests arrive with the next tasks.

<br />

<h2 id="tomorrow">🔭 What it becomes</h2>

The starter's example package is replaced by two real packages ([repo/T-002](../brain/modules/repo/T-002-reshape-the-starter.md)):

- **`@sgx4u/ui`** (folder `packages/ui-core`): the framework-free core. Tokens, behaviours, Definitions, Page documents, Operations, and the tools for agents. It never imports React ([D-002](../brain/product.md#d-002)).
- **`@sgx4u/ui-react`** (folder `packages/ui-react`): the React layer. It draws Definitions in React, holds the styled Button, Dialog and Pricing section, renders Page documents, and will export Next.js apps.

Both are open source under MIT ([D-009](../brain/product.md#d-009)), and neither is on npm until the first release. The two starter apps stay as playgrounds that use the new packages.

<br />

<h2 id="how-work-flows">🌿 How work flows</h2>

Work is cut into small **tasks**, one file each, grouped into **modules** under [`docs/brain/modules/`](../brain/README.md): `repo` for the workspace, `ui-core` and `ui-react` for the two packages, each with sub-modules. A task has a status (`todo` or `done`), says what it depends on, and lists what must be proven before it counts as done. An agent takes one task, works it on its own branch, and opens one pull request that also updates the docs. The owner reviews and merges.

Some tasks are marked as waiting. They depend on something outside the repository, such as the toolkit being published, and nobody starts them until the owner says so.

<br />

<p align="center"><b><a href="./01-what-sgx4u-ui-is.md">← Chapter 1</a> · <a href="./README.md">Back to the manuals →</a></b></p>
