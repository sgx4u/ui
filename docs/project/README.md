<div align="center">
<h1 align="center">📘 The SGX4U UI Manuals 📘</h1>

<h3 align="center">One manual for the whole repository and one per package, each read in order.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/START_HERE-2563eb?style=for-the-badge&labelColor=353535" alt="Start here" />
    <img src="https://img.shields.io/badge/TWO_CHAPTERS-16a34a?style=for-the-badge&labelColor=353535" alt="Two chapters" />
</p>
</div>

<br />

> [!NOTE]
> **How to use this folder:** keep the reading list and the package manuals list in step with the files. The manual describes the project **as it is today**; the task files in [`brain/modules/`](../brain/README.md) keep the history. Chapters about the whole repository sit directly here; each package gets its own numbered series in `project/<pkg>/`, with its own `README.md` like this one. See [Which layout?](../GUIDE.md#which-layout).

<br />

<h2 id="welcome">👋 Welcome</h2>

This manual is written for someone who has never seen SGX4U UI. Read the chapters from top to bottom. Each one ends with a link to the next, so you never have to decide where to go.

You do not need to read any code to follow it. The core compiles Tokens, ships Press, Dismiss, and Focus trap, and holds the Page document and the Agent tools. The React layer renders Button, Dialog, the Pricing Block, and a Page document. Contrast, Next.js export, and the Eval are still ahead, and the chapters say plainly what exists and what is planned.

<br />

<h2 id="reading-order">🧭 Reading order</h2>

| #   | Chapter                                                                  | You will learn                                                             | Time  |
| --- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------- | ----- |
| 1   | [What SGX4U UI is](./01-what-sgx4u-ui-is.md)                             | The problem, the idea of one Definition used two ways, and where it stands | 5 min |
| 2   | [How the repository is laid out](./02-how-the-repository-is-laid-out.md) | The starter as it is, the two packages it will become, and how work flows  | 4 min |

<br />

<h2 id="package-manuals">📦 Package manuals</h2>

- [`@sgx4u/ui`](./ui-core/README.md) — the framework-free core. Start with [Tokens](./ui-core/01-tokens.md), then [Behaviors](./ui-core/02-behaviors.md), then [Definitions](./ui-core/03-definitions.md), then [Page document](./ui-core/04-page-document.md), then [Agent tools](./ui-core/05-agent-tools.md).
- [`@sgx4u/ui-react`](./ui-react/README.md) — the React layer. Start with [Button](./ui-react/01-button.md), then [Dialog](./ui-react/02-dialog.md), then [a page](./ui-react/03-page.md), then [the Pricing Block](./ui-react/04-pricing.md).

<br />

<h2 id="after-the-manual">🔭 After the manual</h2>

- The [glossary](../glossary.md) defines every word with a special meaning.
- The [brain](../brain/README.md#next-up) shows what is being built now and what comes next, module by module.

<br />

<p align="center"><b>Start with <a href="./01-what-sgx4u-ui-is.md">Chapter 1: What SGX4U UI is →</a></b></p>
