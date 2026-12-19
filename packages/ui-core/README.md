<div align="center">
<h1 align="center">🌟 @sgx4u/ui 🌟</h1>

<h3 align="center">A UI library for people and AI agents: a framework-free core, and a React entry at @sgx4u/ui/react.</h3>

<p align="center">
    <a href="https://github.com/sgx4u/ui/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/sgx4u/ui/ci.yml?branch=production&style=for-the-badge&label=ci&labelColor=353535" alt="ci" /></a>
    <a href="https://github.com/sgx4u/ui/blob/develop/LICENSE"><img src="https://img.shields.io/github/license/sgx4u/ui?style=for-the-badge&labelColor=353535&color=4f46e5" alt="License: MIT" /></a>
</p>

<p align="center">Part of the <a href="https://github.com/sgx4u/ui#readme">SGX4U UI</a> repository.</p>
</div>

<br />

<h2 id="about">💫 About</h2>

`@sgx4u/ui` is the one npm package of the SGX4U UI library. This folder holds its core, which is framework-free, and builds the whole package, including the React entry `@sgx4u/ui/react`.

The package is a shell: both entries are empty and export nothing. It is private and is not on npm.

<br />

<h2 id="entries">🚪 Entries</h2>

- `@sgx4u/ui` — the core. It runs in the browser and on the server and never imports React.
- `@sgx4u/ui/react` — the React layer. React and React DOM are optional peer dependencies, needed only for this entry.

Both entries are ESM (`import`) and CommonJS (`require`), with types first in both conditions. Node `^22.22.1 || ^24.11.0 || >=26`.

<br />

<h2 id="development">🛠️ Development</h2>

```sh
pnpm --filter @sgx4u/ui build
pnpm --filter @sgx4u/ui test
pnpm --filter @sgx4u/ui check:package
```

The rules for changing this folder are in [CONTRIBUTING.md](https://github.com/sgx4u/ui/blob/develop/CONTRIBUTING.md).

<br />

<h2 id="license">📄 License</h2>

[MIT](https://github.com/sgx4u/ui/blob/develop/LICENSE) © 2026 Subhajit Ghosh
