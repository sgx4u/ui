<div align="center">
<h1 align="center">🌟 @sgx4u/ui/react 🌟</h1>

<h3 align="center">The React entry of @sgx4u/ui. This folder is its source.</h3>

<p align="center">
    <a href="https://github.com/sgx4u/ui/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/sgx4u/ui/ci.yml?branch=production&style=for-the-badge&label=ci&labelColor=353535" alt="ci" /></a>
    <a href="https://github.com/sgx4u/ui/blob/develop/LICENSE"><img src="https://img.shields.io/github/license/sgx4u/ui?style=for-the-badge&labelColor=353535&color=4f46e5" alt="License: MIT" /></a>
</p>

<p align="center">Part of the <a href="https://github.com/sgx4u/ui#readme">SGX4U UI</a> repository.</p>
</div>

<br />

<h2 id="about">💫 About</h2>

This folder is the home of the React layer of the SGX4U UI library. It is a private workspace package and is never published on its own: it has no build, `exports` or `files`. The build is in [`packages/ui-core`](../ui-core/README.md), which reads `src/index.ts` of this folder as one more entry and ships it as `@sgx4u/ui/react`.

The folder is a shell: `src/index.ts` is empty, so `@sgx4u/ui/react` exports nothing.

<br />

<h2 id="development">🛠️ Development</h2>

```sh
pnpm --filter @sgx4u/ui-react test
pnpm --filter @sgx4u/ui-react check:package
```

`check:package` measures the built entry, `packages/ui-core/dist/react.js`. The rules for changing this folder are in [CONTRIBUTING.md](../../CONTRIBUTING.md).

<br />

<h2 id="license">📄 License</h2>

[MIT](https://github.com/sgx4u/ui/blob/develop/LICENSE) © 2026 Subhajit Ghosh
