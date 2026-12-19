---
id: ui-core
type: module
code: [packages/ui-core/]
updated: 2026-12-19
---

<div align="center">
<h1 align="center">📦 UI Core 📦</h1>

<h3 align="center">The framework-free core of @sgx4u/ui, and the build of the whole package.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/MODULE-2563eb?style=for-the-badge&labelColor=353535" alt="Module" />
</p>
</div>

<br />

> [!NOTE]
> **A Shell, version 1.0.0, private.** The entry `src/index.ts` is empty, so `@sgx4u/ui` exports nothing. The reader's version is the manual in [`project/ui-core`](../../../project/ui-core/README.md).

<br />

<h2 id="table-of-contents">📑 Table of contents</h2>

- [Goal](#goal)
- [Code](#code)
- [Rules](#rules)
- [Decisions](#decisions)
- [Tasks](#tasks)
- [Zoom](#zoom)

<br />

<h2 id="goal">🎯 Goal</h2>

The folder `packages/ui-core` is the package `@sgx4u/ui`. It holds the Core, and it builds every entry of the package, the React entry included.

1. `@sgx4u/ui` resolves in ESM and CommonJS, with types first in both conditions.
2. The Core is built for the neutral platform, so the same files load in the browser and on the server.
3. The package has one `dist/`, built by this folder from its own entry and from the entry of `packages/ui-react`.

**Done when:** the package passes `pnpm check` and its docs match the code.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-core/package.json          name @sgx4u/ui, exports "." and "./react", scripts, React as an optional peer
packages/ui-core/src/index.ts          the entry of the Core
packages/ui-core/src/index-node.test.ts   the entry exports nothing; runs in Node
packages/ui-core/tsdown.config.ts      one build entry per public path: index, and react from packages/ui-react
packages/ui-core/vitest.config.ts      the Node and Chromium projects, coverage thresholds at 100
packages/ui-core/exports.test.mjs      the built entries resolve, carry types and export exactly the expected names
packages/ui-core/size-limit.config.js  one size limit per entry of the Core
packages/ui-core/README.md             what the package is and how to install it
```

<br />

<h2 id="rules">📏 Rules</h2>

- The Core imports no React, no `@sgx4u/ui/react` and nothing from `packages/ui-react`, does no DOM work at module load, and has no third-party runtime dependency ([I-2](../../product.md#invariants)). The `core` ESLint layer rejects those imports, and `turbo boundaries` denies a dependency from `layer:core` on `layer:react`.
- A Page document changes only through the five named Operations, in atomic Batches ([I-3](../../product.md#invariants)).
- React and React DOM are optional peer dependencies. Their range in `package.json` is written out as `^19.0.0`, because it is published and says which React a consumer may have.
- A name added to an entry is added to `expectedNames` in `exports.test.mjs` in the same change.
- A test file named `*-node.test.ts` runs in Node, and one named `*-browser.test.ts` runs in Chromium. Only a Node test exists, so the Chromium project runs nothing.
- Code follows [Code documentation](../../../../CONTRIBUTING.md#code-documentation) and [Keep code small](../../../../CONTRIBUTING.md#keep-code-small). Every change writes focused unit tests, and no coverage threshold is lowered.
- Do not add a changeset, bump the version, remove `"private": true` or edit `release.yml`.

<br />

<h2 id="decisions">⚖️ Decisions</h2>

None recorded.

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm tasks` -->

> 🤖 Generated from the task files by `pnpm tasks`. Do not edit by hand.

No tasks yet.

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../README.md) · [product](../../product.md)
- Manual: [`project/ui-core`](../../../project/ui-core/README.md)
