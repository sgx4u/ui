<div align="center">
<h1 align="center">📘 The UI CLI Manual 📘</h1>

<h3 align="center">What packages/ui-cli is, and what is in it.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/START_HERE-2563eb?style=for-the-badge&labelColor=353535" alt="Start here" />
    <img src="https://img.shields.io/badge/SHELL-16a34a?style=for-the-badge&labelColor=353535" alt="Shell" />
</p>
</div>

<br />

> [!NOTE]
> **How to use this folder:** add a numbered chapter when the folder gains something a reader needs explained, and list it here. The manual describes the folder **as it is**; the rules an editor must follow are in the module [`ui-cli`](../../brain/modules/ui-cli/README.md).

<br />

<h2 id="what-it-is">💫 What it is</h2>

`packages/ui-cli` is the home of the command of the library, `sgx4u-ui`. The command is not a package of its own on npm: it belongs to `@sgx4u/ui`. The command cannot be run: npm holds an unrelated `@sgx4u/ui` 1.1.1, so `npx @sgx4u/ui` would run that package.

<br />

<h2 id="what-is-in-it">🧩 What is in it</h2>

The folder is a shell: a private manifest, the `node` ESLint layer and a `turbo.json` with the tag `layer:cli`. It has no source, and `@sgx4u/ui` has no `bin`.

<br />

<h2 id="after-the-manual">🔭 After the manual</h2>

- Back to [the manuals](../README.md).
- The folder's own [README](../../../packages/ui-cli/README.md).
- The [glossary](../../glossary.md) defines every word with a special meaning.
