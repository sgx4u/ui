<div align="center">
<h1 align="center">🗂️ How the Repository Is Laid Out 🗂️</h1>

<h3 align="center">The workspace as it is today, the two packages it holds, and how a piece of work flows.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_2-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 2" />
    <img src="https://img.shields.io/badge/AS_OF_TODAY-16a34a?style=for-the-badge&labelColor=353535" alt="As of today" />
</p>
</div>

<br />

<h2 id="today">📍 Today</h2>

The repository is a pnpm workspace run by Turborepo. It began as a starter whose apps and example package are now removed. It needs Node 22.22.1 or newer; Node 24 is the version for development. Its default branch is `develop`, and all changes arrive through pull requests.

```text
packages/ui-core          @sgx4u/ui, the framework-free core: Tokens, Behaviors, Definitions, the Page document, and the Agent tools
packages/ui-react         @sgx4u/ui-react, the React layer: Button, Dialog, the Pricing Block, and renderPage
packages/config           shared lint, format, TypeScript, tsdown and Vitest settings
scripts/                  the checks and the release scripts, copied from the toolkit
.github/                  CI, security scans, the release workflow and the issue templates
docs/                     these docs
```

The two library packages build, and Vitest runs in Node and in Chromium. `@sgx4u/ui` compiles Tokens, ships Press, Dismiss, and Focus trap, and `defineComponent` generates a schema, an Agent card, and the button, dialog, and block checks. A Page document and the Agent tools live there too. It fails its boundary check when source imports React or touches the DOM while a module is loading. `@sgx4u/ui-react` renders Button, Dialog, and the Pricing Block, and turns a Page document into those Components. The repository is set up like the public `@sgx4u` toolkit ([D-009](../brain/product.md#d-009)): every pull request runs lint, type checks, tests, builds and package checks, commits follow Conventional Commits, and Prettier keeps every file in one format. The README's **Releases** section explains the `develop`, `beta`, `production` and `release/**` branches.

<br />

<h2 id="tomorrow">🔭 The two packages</h2>

The two packages ([repo/T-002](../brain/modules/repo/T-002-reshape-the-starter.md)) are:

- **`@sgx4u/ui`** (folder `packages/ui-core`): the framework-free core. Tokens, behaviours, Definitions, Page documents, Operations, and the tools for agents. It never imports React ([D-002](../brain/product.md#d-002)).
- **`@sgx4u/ui-react`** (folder `packages/ui-react`): the React layer. It draws Definitions in React, holds the styled Button, Dialog and Pricing section, renders Page documents, and will export Next.js apps.

Both are open source under MIT ([D-009](../brain/product.md#d-009)), and neither is on npm until the first release.

<br />

<h2 id="how-work-flows">🌿 How work flows</h2>

Work is cut into small **tasks**, one file each, grouped into **modules** under [`docs/brain/modules/`](../brain/README.md): `repo` for the workspace, `ui-core` and `ui-react` for the two packages, each with sub-modules. A task has a status (`todo` or `done`), says what it depends on, and lists what must be proven before it counts as done. An agent takes one task, works it on its own branch, and opens one pull request that also updates the docs. The owner reviews and merges.

Some tasks are marked as waiting. They depend on something outside the repository, such as the toolkit being published, and nobody starts them until the owner says so.

<br />

<p align="center"><b><a href="./01-what-sgx4u-ui-is.md">← Chapter 1</a> · <a href="./README.md">Back to the manuals →</a></b></p>
