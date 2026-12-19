---
id: ui-cli
type: module
code: [packages/ui-cli/]
updated: 2026-12-19
---

<div align="center">
<h1 align="center">📦 UI CLI 📦</h1>

<h3 align="center">The home of the command of @sgx4u/ui.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/MODULE-2563eb?style=for-the-badge&labelColor=353535" alt="Module" />
</p>
</div>

<br />

> [!NOTE]
> **A Shell, private, never published on its own.** The folder holds its manifest and lint setup, and no source. The reader's version is the manual in [`project/ui-cli`](../../../project/ui-cli/README.md).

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

The folder `packages/ui-cli` is the home of the Command, `sgx4u-ui`. The Command belongs to `@sgx4u/ui` and is never a package of its own. The folder has no source, so `@sgx4u/ui` has no `bin`.

1. Code added here is plain `.mjs` modules that run on Node without a build step.
2. It uses Node built-ins only.

**Done when:** the package passes `pnpm check` and its docs match the code.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-cli/package.json       name @sgx4u/ui-cli, private, the lint script
packages/ui-cli/eslint.config.js   the node ESLint layer
packages/ui-cli/turbo.json         the tag layer:cli
packages/ui-cli/README.md          what the folder is
```

<br />

<h2 id="rules">📏 Rules</h2>

- The Command uses Node built-ins only, has no third-party dependency, and no library entry imports it ([I-4](../../product.md#invariants)).
- The package stays private ([I-5](../../product.md#invariants)). `scripts/check-pack.mjs` fails when it is not.
- `scripts/upload-registry.mjs` looks in this folder at release time for a registry build, `scripts/build-registry.mjs`. The folder has none, so a release uploads nothing. It also uploads nothing while `@sgx4u/ui` is private.
- Code follows [Code documentation](../../../../CONTRIBUTING.md#code-documentation) and [Keep code small](../../../../CONTRIBUTING.md#keep-code-small).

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
- Manual: [`project/ui-cli`](../../../project/ui-cli/README.md)
