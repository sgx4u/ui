<div align="center">
    <a href="https://github.com/sgx4u/ui">
        <img src="./logo.svg" width="75" alt="SGX4U" />
    </a>

<h1 align="center">🍁 @sgx4u/ui 🍁</h1>

<h3 align="center">A UI library for people and AI agents. Each Component is defined once and used two ways: as ordinary React JSX, and as a typed Page document that agents change through a few named Operations.</h3>

<p align="center">
    <a href="./.github/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/sgx4u/ui/ci.yml?branch=develop&style=for-the-badge&label=ci&labelColor=353535" alt="ci" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/github/license/sgx4u/ui?style=for-the-badge&labelColor=353535&color=4f46e5" alt="License: MIT" /></a>
    <a href="./package.json"><img src="https://img.shields.io/badge/node-22.22%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white&labelColor=353535" alt="Node 22.22 or newer" /></a>
</p>

<p align="center">
    <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/React-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React" />
    <img src="https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white" alt="pnpm" />
    <img src="https://img.shields.io/badge/Turborepo-EF4444?style=for-the-badge&logo=turborepo&logoColor=white" alt="Turborepo" />
    <img src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint" />
    <img src="https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=white" alt="Prettier" />
</p>

<p align="center">
    <a href="./CONTRIBUTING.md">Contributing</a>
    &middot;
    <a href="./CHANGELOG.md">Changelog</a>
    &middot;
    <a href="./docs/README.md">Docs</a>
    &middot;
    <a href="./.github/ISSUE_TEMPLATE/bug-report.yml">Report a bug</a>
    &middot;
    <a href="./.github/ISSUE_TEMPLATE/feature.yml">Request a feature</a>
</p>
</div>

<br />

> [!NOTE]
> **Under construction.** Nothing is published yet. The repository is a shell: the workspace, its tooling, and the two packages with their setup and an empty public entry. Both stay private until the first publish. npm already holds an unrelated `@sgx4u/ui` 1.1.1, which the Owner deletes before the first publish.

<br />

<h2 id="table-of-contents">📑 Table of contents</h2>

- [About](#about)
- [Packages](#packages)
- [Docs](#docs)
- [Development](#development)
- [Releases](#releases)
- [Repository](#repository)
- [Contributing](#contributing)
- [License](#license)

<br />

<h2 id="about">💫 About</h2>

Each Component is defined once and used two ways: by developers as ordinary React JSX, and by AI agents through a typed Page document changed by a few named Operations.

The core is framework-free and has no third-party runtime dependency. React is a peer dependency of the React layer only.

<br />

<h2 id="packages">📦 Packages</h2>

| Package           | Folder              | What it holds                                                  |
| ----------------- | ------------------- | -------------------------------------------------------------- |
| `@sgx4u/ui`       | `packages/ui-core`  | The framework-free core. It never imports React.               |
| `@sgx4u/ui-react` | `packages/ui-react` | The React layer, built on the core, with React as a peer only. |

Both packages build and run their tests, and export nothing yet. Each has its own README: [`@sgx4u/ui`](./packages/ui-core/README.md) and [`@sgx4u/ui-react`](./packages/ui-react/README.md).

<br />

<h2 id="docs">📚 Docs</h2>

Everything about the project lives in [docs/](./docs/README.md):

- [docs/project](./docs/project/README.md): the manual, for people.
- [docs/GUIDE.md](./docs/GUIDE.md): how every doc is named, shaped and styled.

Agents start at [AGENTS.md](./AGENTS.md).

<br />

<h2 id="development">🛠️ Development</h2>

Install Node 22.22.1 or newer (Node 24 is in `.nvmrc`) and pnpm 12.28.0 (the `packageManager` field in `package.json`). `engineStrict` is on, so an older Node fails the install.

```sh
pnpm install
pnpm check
```

| Command          | What it runs                                                                                                                                                                                                                      |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm dev`       | `turbo run dev`: each package's watch task.                                                                                                                                                                                       |
| `pnpm lint`      | Package lint tasks, then `pnpm lint:repo`: root ESLint, Prettier, `turbo boundaries`, sherif and `scripts/check-links.mjs`. The root ESLint config ignores `packages/**`, `apps/**` and `config/**`, so each file is linted once. |
| `pnpm typecheck` | `turbo run typecheck`.                                                                                                                                                                                                            |
| `pnpm test`      | Package tests, then `node --test` on `scripts/*.test.mjs`.                                                                                                                                                                        |
| `pnpm build`     | `turbo run build`.                                                                                                                                                                                                                |
| `pnpm check`     | Everything CI runs: `pnpm lint`, `pnpm typecheck`, `pnpm test`, then `turbo run check:package` (publint, attw, size limits) and `scripts/check-pack.mjs`.                                                                         |
| `pnpm format`    | Prettier write. `pnpm lint` runs the Prettier check.                                                                                                                                                                              |

Changesets start with the first public release. Until then, pull requests do not add a release note. The format is in [.changeset/README.md](./.changeset/README.md).

<br />

<h2 id="releases">🚀 Releases</h2>

| Branch                       | Role                                                                 | npm dist-tag                                       |
| ---------------------------- | -------------------------------------------------------------------- | -------------------------------------------------- |
| `develop`                    | Default branch. Stable integration. Pull requests squash-merge here. | Integration only.                                  |
| `beta`                       | Experimental line. It can move ahead of `develop`.                   | `beta`, snapshots `1.0.0-beta-<timestamp>`.        |
| `production`                 | Stable releases. Promote `develop` with a rebase merge.              | `latest`, after the Version Packages pull request. |
| `release/<package>/v<major>` | Patch and minor fixes for an older major.                            | `previous`.                                        |

Pushes to `beta`, `production`, and `release/**` run [`.github/workflows/release.yml`](./.github/workflows/release.yml). Only packages under `packages/<name>` without `"private": true` publish, so the workflow publishes nothing until a package is made public on purpose.

- `beta` publishes with `changeset version --snapshot beta`, then replaces that version with the committed package version, `beta`, and the publish time in milliseconds since 1970. A package at `1.0.0` published on 12 December 2026 at midnight UTC is `1.0.0-beta-1797033600000`. The version stays uncommitted. `scripts/publish-beta-snapshot.mjs` builds after it writes the snapshot versions, then restores the checkout, so a prerelease version never reaches `develop` or `production`.
- `production` opens a **Version Packages** pull request through the release GitHub App. Merging it publishes `latest` from the `release` environment with npm trusted publishing and provenance, and creates GitHub releases. The workflow then opens `sync/consumed-changesets-*` into `develop`. Squash-merge that pull request before the next promotion.
- `release/**` publishes the `previous` dist-tag.

The first `1.0.0` of a package is published once from a laptop, with npm CLI 11.5.1 or newer, so npm can attach a trusted publisher: `npm trust github --repo sgx4u/ui --file release.yml --env release --allow-publish`. Later versions come from `release.yml`. Leave `registry-url` unset on `actions/setup-node`, and add no `NPM_TOKEN` secret. Either one writes an empty `_authToken`, and npm then skips the trusted publisher.

<h3 id="keeping-beta-in-sync">Keeping beta in sync</h3>

Merge `develop` into `beta` with a merge commit after a security fix, and on a regular cadence:

```sh
git fetch origin
git checkout -b sync/develop-into-beta origin/beta
git merge origin/develop
```

Open a pull request into `beta` and merge it with a merge commit. A squash would drop `develop` from the ancestry of `beta`, and the next sync would replay the same commits. Feature pull requests are still squash-merged.

What shipped is in [CHANGELOG.md](./CHANGELOG.md). Each published package keeps its own changelog beside it. Security fixes are in [SECURITY.md](./SECURITY.md). Pull requests run the `preview-packages` job, which publishes preview tarballs of the public packages; those previews are separate from npm releases.

<br />

<h2 id="repository">📁 Repository</h2>

```text
packages/ui-core     @sgx4u/ui, the framework-free core
packages/ui-react    @sgx4u/ui-react, the React layer
config/<name>        private tooling presets: ESLint, Prettier, TypeScript, tsdown, Vitest
scripts              checks and publish scripts, with node:test tests
docs                 the manual and the docs Guide
```

<br />

<h2 id="contributing">🤝 Contributing</h2>

Contribution rules, the pull request checklist, and the checks are in [CONTRIBUTING.md](./CONTRIBUTING.md). Where to ask is in [SUPPORT.md](./SUPPORT.md). Everyone taking part follows the [Code of Conduct](./CODE_OF_CONDUCT.md).

<br />

<h2 id="license">📄 License</h2>

[MIT](./LICENSE) © 2026 Subhajit Ghosh
