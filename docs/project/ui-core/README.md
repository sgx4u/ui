<div align="center">
<h1 align="center">📘 The UI Core Manual 📘</h1>

<h3 align="center">What packages/ui-core is, and what is in it.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/START_HERE-2563eb?style=for-the-badge&labelColor=353535" alt="Start here" />
    <img src="https://img.shields.io/badge/SHELL-16a34a?style=for-the-badge&labelColor=353535" alt="Shell" />
</p>
</div>

<br />

> [!NOTE]
> **How to use this folder:** add a numbered chapter when the folder gains something a reader needs explained, and list it here. The manual describes the folder **as it is**; the rules an editor must follow are in the module [`ui-core`](../../brain/modules/ui-core/README.md).

<br />

<h2 id="what-it-is">💫 What it is</h2>

`packages/ui-core` is the package `@sgx4u/ui`. It has two jobs. It holds the core of the library, which is framework-free: it runs in the browser and on the server and never imports React. And it builds the whole package, including the React entry whose source lives in `packages/ui-react`.

<br />

<h2 id="what-is-in-it">🧩 What is in it</h2>

The folder is a shell. `src/index.ts` is the entry of the core and it is empty, so `import {} from "@sgx4u/ui"` works and gives nothing.

Around that entry, everything a library needs is set up:

- **Build.** `pnpm build` runs tsdown and writes `dist/index` and `dist/react` in ESM and CommonJS, with types.
- **Tests.** Vitest runs `src/**/*-node.test.ts` in Node and `src/**/*-browser.test.ts` in Chromium, with coverage thresholds at 100. One Node test exists, and no Chromium test. `exports.test.mjs` then checks the built entries.
- **Package checks.** `pnpm check:package` runs publint, attw and the size limit of the root entry.
- **Lint and types.** The `core` ESLint layer and the library and browser TypeScript bases.

<br />

<h2 id="after-the-manual">🔭 After the manual</h2>

- Back to [the manuals](../README.md).
- The folder's own [README](../../../packages/ui-core/README.md).
- The [glossary](../../glossary.md) defines every word with a special meaning.
