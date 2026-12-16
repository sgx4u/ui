<div align="center">
<h1 align="center">🌟 @sgx4u/ui-react 🌟</h1>

<h3 align="center">The React layer of SGX4U UI.</h3>

<p align="center">
    <a href="../../.github/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/sgx4u/ui/ci.yml?branch=develop&style=for-the-badge&label=ci&labelColor=353535" alt="ci" /></a>
    <a href="../../LICENSE"><img src="https://img.shields.io/github/license/sgx4u/ui?style=for-the-badge&labelColor=353535&color=4f46e5" alt="License: MIT" /></a>
    <a href="./package.json"><img src="https://img.shields.io/badge/node-22.22%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white&labelColor=353535" alt="Node 22.22 or newer" /></a>
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React" />
</p>

<p align="center">Part of the <a href="../../README.md">SGX4U UI</a> repository.</p>
</div>

<br />

<h2 id="about">💫 About</h2>

`@sgx4u/ui-react` is the React layer of the SGX4U UI library. It depends on React and on `@sgx4u/ui`. The package is private until the first publish.

Versions follow [semantic versioning](https://semver.org): a breaking change needs a new major version.

<br />

<h2 id="installation">📥 Installation</h2>

Not published yet. `"private": true` stays until the first publish.

Inside this repository, depend on it with `workspace:*`. It also needs `@sgx4u/ui`, React, and React DOM.

```sh
pnpm add @sgx4u/ui-react       # pnpm, after the first publish
npm install @sgx4u/ui-react    # npm, after the first publish
yarn add @sgx4u/ui-react       # yarn, after the first publish
```

Requires Node `^22.22.1 || ^24.11.0 || >=26`. The build is ESM (`import`) and CommonJS (`require`). Types are listed first in both conditions. `import` loads `dist/index.js`. `require` loads `dist/index.cjs`.

<br />

<h2 id="status">🚧 Status</h2>

This package is a bare shell: the build, lint, type, test and size setup, with an empty public entry in `src/index.ts`. It exports nothing yet.

<br />

<h2 id="contributing">🤝 Contributing</h2>

Repository rules are in [CONTRIBUTING.md](../../CONTRIBUTING.md).

Owner: `@sgx4u`

<br />

<h2 id="license">📄 License</h2>

[MIT](../../LICENSE) © 2026 Subhajit Ghosh
