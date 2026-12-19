<div align="center">
<h1 align="center">🌟 sgx4u-ui 🌟</h1>

<h3 align="center">The command of @sgx4u/ui. This folder is its source.</h3>

<p align="center">
    <a href="https://github.com/sgx4u/ui/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/sgx4u/ui/ci.yml?branch=production&style=for-the-badge&label=ci&labelColor=353535" alt="ci" /></a>
    <a href="https://github.com/sgx4u/ui/blob/develop/LICENSE"><img src="https://img.shields.io/github/license/sgx4u/ui?style=for-the-badge&labelColor=353535&color=4f46e5" alt="License: MIT" /></a>
</p>

<p align="center">Part of the <a href="https://github.com/sgx4u/ui#readme">SGX4U UI</a> repository.</p>
</div>

<br />

<h2 id="about">💫 About</h2>

This folder is the home of the command of the SGX4U UI library, `sgx4u-ui`. It is a private workspace package and is never published on its own: the command belongs to `@sgx4u/ui`.

The folder is a shell: it holds its manifest and lint setup, and no source. The command cannot be run: npm holds an unrelated `@sgx4u/ui` 1.1.1, so `npx @sgx4u/ui` would run that package.

<br />

<h2 id="development">🛠️ Development</h2>

```sh
pnpm --filter @sgx4u/ui-cli lint
```

The command uses Node built-ins only. The rules for changing this folder are in [CONTRIBUTING.md](../../CONTRIBUTING.md).

<br />

<h2 id="license">📄 License</h2>

[MIT](https://github.com/sgx4u/ui/blob/develop/LICENSE) © 2026 Subhajit Ghosh
