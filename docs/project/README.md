<div align="center">
<h1 align="center">📘 The SGX4U UI Manuals 📘</h1>

<h3 align="center">The repository first, then one manual per package folder.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/START_HERE-2563eb?style=for-the-badge&labelColor=353535" alt="Start here" />
    <img src="https://img.shields.io/badge/3_PACKAGE_MANUALS-16a34a?style=for-the-badge&labelColor=353535" alt="3 package manuals" />
</p>
</div>

<br />

> [!NOTE]
> **How to use this folder:** keep the list of package manuals in step with the folders. The manual describes each package **as it is**; the task files in [`brain/modules/`](../brain/README.md) hold each module's plan.

<br />

<h2 id="welcome">👋 Welcome</h2>

SGX4U UI is a UI library for people and AI agents, published as one npm package, `@sgx4u/ui`. The package is built from three folders under `packages/`, and each folder has its own manual here, written for a newcomer in plain words. [CONTRIBUTING.md](../../CONTRIBUTING.md) has the rules for contributors.

<br />

<h2 id="repository">🏗️ The repository</h2>

Read this first if you will change or release anything; it covers what no single package owns.

1. [The repository](./01-the-repository.md) — the layout, how three folders make one package, the presets, the checks, CI and releases.

<br />

<h2 id="package-manuals">📦 Package manuals</h2>

- [`ui-core`](./ui-core/README.md) — the core of `@sgx4u/ui`, and the build of the whole package.
- [`ui-react`](./ui-react/README.md) — the React layer, built as the entry `@sgx4u/ui/react`.
- [`ui-cli`](./ui-cli/README.md) — the home of the command, `sgx4u-ui`.

<br />

<h2 id="after-the-manual">🔭 After the manual</h2>

- The [glossary](../glossary.md) defines every word with a special meaning.
- The [brain](../brain/README.md#next-up) shows what is being built now and what comes next.
