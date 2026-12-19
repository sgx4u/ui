<div align="center">
<h1 align="center">📘 The UI React Manual 📘</h1>

<h3 align="center">What packages/ui-react is, and what is in it.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/START_HERE-2563eb?style=for-the-badge&labelColor=353535" alt="Start here" />
    <img src="https://img.shields.io/badge/SHELL-16a34a?style=for-the-badge&labelColor=353535" alt="Shell" />
</p>
</div>

<br />

> [!NOTE]
> **How to use this folder:** add a numbered chapter when the folder gains something a reader needs explained, and list it here. The manual describes the folder **as it is**; the rules an editor must follow are in the module [`ui-react`](../../brain/modules/ui-react/README.md).

<br />

<h2 id="what-it-is">💫 What it is</h2>

`packages/ui-react` is the folder of the React layer of the library. It is a private workspace package with no build of its own. `packages/ui-core` reads its `src/index.ts` as one more build entry and ships the result as `@sgx4u/ui/react`.

It is a separate folder so that the core cannot import React by accident: the core and the React layer are different packages, and a check forbids the core from depending on this one.

<br />

<h2 id="what-is-in-it">🧩 What is in it</h2>

The folder is a shell. `src/index.ts` is empty, so `@sgx4u/ui/react` exports nothing.

- **Tests.** Vitest runs `src/**/*-node.test.ts` in Node and `src/**/*-browser.test.ts` in Chromium, with coverage thresholds at 100. One Node test exists, and no Chromium test.
- **Size.** `pnpm check:package` measures the built entry, `packages/ui-core/dist/react.js`, without React and React DOM.
- **Lint and types.** The `react` ESLint layer, with the React Hooks rules, and the library and React TypeScript bases.

<br />

<h2 id="after-the-manual">🔭 After the manual</h2>

- Back to [the manuals](../README.md).
- The folder's own [README](../../../packages/ui-react/README.md).
- The [glossary](../../glossary.md) defines every word with a special meaning.
