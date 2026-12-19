---
id: ui-react
type: module
code: [packages/ui-react/]
updated: 2026-12-19
---

<div align="center">
<h1 align="center">📦 UI React 📦</h1>

<h3 align="center">The React layer of @sgx4u/ui, built as the entry @sgx4u/ui/react.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/MODULE-2563eb?style=for-the-badge&labelColor=353535" alt="Module" />
</p>
</div>

<br />

> [!NOTE]
> **A Shell, private, never published on its own.** The entry `src/index.ts` is empty, so `@sgx4u/ui/react` exports nothing. The reader's version is the manual in [`project/ui-react`](../../../project/ui-react/README.md).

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

The folder `packages/ui-react` is the home of the React layer. It has no build of its own: `packages/ui-core` builds its entry into `@sgx4u/ui/react`.

1. `@sgx4u/ui/react` resolves in ESM and CommonJS, with types first in both conditions.
2. The folder stays separate from the Core, so a check can prove that the Core never imports React.

**Done when:** the package passes `pnpm check` and its docs match the code.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-react/package.json          name @sgx4u/ui-react, private, no exports, no build; depends on @sgx4u/ui
packages/ui-react/src/index.ts          the entry of the React layer
packages/ui-react/src/index-node.test.ts   the entry exports nothing; runs in Node
packages/ui-react/vitest.config.ts      the Node and Chromium projects, coverage thresholds at 100
packages/ui-react/size-limit.config.js  the size limit of the built entry, packages/ui-core/dist/react.js
packages/ui-react/README.md             what the folder is
```

<br />

<h2 id="rules">📏 Rules</h2>

- The package stays private, with no `main`, `exports`, `files` or build ([I-5](../../product.md#invariants)). `scripts/check-pack.mjs` fails when it is not private.
- Code here that needs the Core imports it by its package name, `@sgx4u/ui`, never by a relative path into `packages/ui-core`. The entry is empty, so nothing imports the Core.
- React and React DOM are peer dependencies here and are never bundled.
- The `react` ESLint layer applies: browser globals, no Node built-ins under `src`, and the React Hooks rules.
- A name added to the entry is added to `expectedNames` in `packages/ui-core/exports.test.mjs` in the same change.
- A test file named `*-node.test.ts` runs in Node, and one named `*-browser.test.ts` runs in Chromium. Only a Node test exists, so the Chromium project runs nothing.
- Code follows [Code documentation](../../../../CONTRIBUTING.md#code-documentation) and [Keep code small](../../../../CONTRIBUTING.md#keep-code-small). Every change writes focused unit tests, and no coverage threshold is lowered.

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
- Manual: [`project/ui-react`](../../../project/ui-react/README.md)
