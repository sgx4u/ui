<div align="center">
<h1 align="center">🗂️ How the Repository Is Laid Out 🗂️</h1>

<h3 align="center">The workspace as it is today, and the two packages it holds.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_1-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 1" />
    <img src="https://img.shields.io/badge/AS_OF_TODAY-16a34a?style=for-the-badge&labelColor=353535" alt="As of today" />
</p>
</div>

<br />

<h2 id="today">📍 Today</h2>

The repository is a pnpm workspace run by Turborepo. It needs Node 22.22.1 or newer; Node 24 is the version for development. Its default branch is `develop`, and all changes arrive through pull requests.

```text
packages/ui-core          @sgx4u/ui, the framework-free core
packages/ui-react         @sgx4u/ui-react, the React layer
config/<name>             shared lint, format, TypeScript, tsdown and Vitest settings
scripts/                  the checks and the release scripts
.github/                  CI, security scans, the release workflow and the issue templates
docs/                     these docs
```

Every pull request runs lint, type checks, tests, builds and package checks. Commits follow Conventional Commits, and Prettier keeps every file in one format.

<br />

<h2 id="the-two-packages">📦 The two packages</h2>

- **`@sgx4u/ui`** (folder `packages/ui-core`): the framework-free core. It never imports React, and importing it does no DOM work.
- **`@sgx4u/ui-react`** (folder `packages/ui-react`): the React layer, built on the core. React and React DOM are peer dependencies.

Today each package holds only its setup (build, lint, types, tests and size limit) and an empty public entry in `src/index.ts`. Both are open source under MIT, and neither is on npm until the first release.

<br />

<p align="center"><b><a href="./README.md">Back to the manual →</a></b></p>
