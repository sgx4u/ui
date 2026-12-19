<div align="center">
    <a href="https://github.com/sgx4u/ui">
        <img src="./logo.svg" width="75" alt="SGX4U" />
    </a>

<h1 align="center">🍁 @sgx4u/ui 🍁</h1>

<h3 align="center">A UI library for people and AI agents. Each Component is defined once and used two ways: as ordinary React JSX, and as a typed Page document that agents change through a few named Operations.</h3>

<p align="center">
    <a href="./.github/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/sgx4u/ui/ci.yml?branch=production&style=for-the-badge&label=ci&labelColor=353535" alt="ci" /></a>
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
> **Under construction.** Nothing is published yet. The repository holds the workspace, its tooling, its docs, and the library `@sgx4u/ui` as three package folders. Each folder is a shell with no library code: `packages/ui-core` and `packages/ui-react` have their lint, type, test and size setup and an empty entry, `packages/ui-core` also has the build, and `packages/ui-cli` has its manifest and lint setup and no source. The package stays private until the first publish. npm already holds an unrelated `@sgx4u/ui` 1.1.1, which the Owner deletes before the first publish.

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

`@sgx4u/ui` is a UI library for people and AI agents. Each Component is defined once and used two ways: by developers as ordinary React JSX, and by AI agents through a typed Page document changed by a few named Operations.

The library is one npm package, `@sgx4u/ui`. Its core is framework-free and has no third-party runtime dependency. The React layer is the entry `@sgx4u/ui/react`, and React and React DOM are optional peer dependencies used only by that entry.

<br />

<h2 id="packages">📦 Packages</h2>

One npm package, `@sgx4u/ui`, built from three folders. Each folder is a shell and has its own README.

- [`packages/ui-core`](./packages/ui-core/README.md) is `@sgx4u/ui`: the framework-free core, and the build of the whole package.
- [`packages/ui-react`](./packages/ui-react/README.md) is the source of the React entry, `@sgx4u/ui/react`. Private, never published on its own.
- [`packages/ui-cli`](./packages/ui-cli/README.md) is the home of the command, `sgx4u-ui`. Private, with no source, so `@sgx4u/ui` has no `bin`.

Five private presets under `config/` hold the shared tooling: `eslint-config`, `prettier-config`, `tsconfig`, `tsdown-config` and `vitest-config`. `scripts/` holds the repository's checks and the registry upload, each with `node:test` tests.

<br />

<h2 id="docs">📚 Docs</h2>

Everything about the project lives in [docs/](./docs/README.md):

- [docs/project](./docs/project/README.md): the manual, for people.
- [docs/brain](./docs/brain/README.md): the modules, rules and tasks that work is planned from.
- [docs/GUIDE.md](./docs/GUIDE.md): how every doc is named, shaped and styled.

Agents start at [AGENTS.md](./AGENTS.md).

<br />

<h2 id="development">🛠️ Development</h2>

Install Node 22.22.1 or newer (Node 24 is in `.nvmrc`) and pnpm 12.28.0 (the `packageManager` field in `package.json`). `engineStrict` is on, so an older Node fails the install.

```sh
pnpm install
pnpm check
```

| Command          | What it runs                                                                                                                                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `pnpm dev`       | `turbo run dev`: each package's watch task.                                                                                                                                                                        |
| `pnpm lint`      | Package lint tasks, then `pnpm lint:repo`: root ESLint, Prettier, `turbo boundaries`, sherif, and the task-board check. The root ESLint config ignores `packages/**` and `config/**`, so each file is linted once. |
| `pnpm typecheck` | `turbo run typecheck`.                                                                                                                                                                                             |
| `pnpm test`      | Package tests, then `node --test` on `scripts/*.test.mjs`.                                                                                                                                                         |
| `pnpm build`     | `turbo run build`.                                                                                                                                                                                                 |
| `pnpm check`     | Everything CI runs: `pnpm lint`, `pnpm typecheck`, `pnpm test`, then `turbo run check:package` (publint, attw, size limits) and `scripts/check-pack.mjs`.                                                          |
| `pnpm tasks`     | Writes the **Next up** list and every module's task table in `docs/brain/` from the task files.                                                                                                                    |
| `pnpm format`    | Prettier write. `pnpm lint` runs the Prettier check.                                                                                                                                                               |

Changesets start with the first public release. Until then, pull requests do not add a release note. The format is in [.changeset/README.md](./.changeset/README.md).

<br />

<h2 id="releases">🚀 Releases</h2>

| Branch             | Role                                                                                                                       | npm dist-tag                                       |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `develop`          | Default branch. Stable integration. Pull requests squash-merge here.                                                       | Integration only.                                  |
| `beta`             | Experimental line. It can move ahead of `develop`.                                                                         | `beta`, snapshots `1.1.0-beta-<timestamp>`.        |
| `production`       | Stable releases. Promote `develop` with a rebase merge.                                                                    | `latest`, after the Version Packages pull request. |
| `release/v<major>` | One major of `@sgx4u/ui`, such as `release/v1`. Follows `production` while that major is the newest, then takes its fixes. | `latest-v<major>`, for fixes to an older major.    |

Pushes to `beta`, `production`, and `release/**` run [`.github/workflows/release.yml`](./.github/workflows/release.yml). Only `@sgx4u/ui` can publish, and only once `"private": true` is removed from it, so the workflow publishes nothing until then. `@sgx4u/ui-react` and `@sgx4u/ui-cli` are private source folders: Changesets ignores them, and the pack check fails if one of them stops being private. Once changesets start, a change in their sources needs a changeset for `@sgx4u/ui`.

- `beta` runs `changeset version --snapshot beta`, builds, runs `changeset publish --tag beta`, and uploads the registry of that version. The snapshot version is the next version the pending changesets would produce, then `beta` and a timestamp, such as `1.1.0-beta-1797033600000`. The version stays uncommitted: the publish-snapshot job has `contents: read`, so a prerelease version never reaches `develop` or `production`.
- `production` opens a **Version Packages** pull request through the release GitHub App, written by `changeset version`. Merging it runs `changeset publish`, which publishes `latest` from the `release` environment with npm trusted publishing and provenance, and creates GitHub releases. The workflow then opens `sync/consumed-changesets-*` into `develop`. Squash-merge that pull request before the next promotion. The `sync-release-branches` job then moves `release/v<major>` to the published commit with a fast-forward push by the release GitHub App, and creates the branch of a new major.
- `release/v<major>` of an older major works like `production`: a pull request with a changeset lands, the Version Packages pull request follows, and merging it publishes with the dist-tag `latest-v<major>`, such as `latest-v1`. npm allows any unused version at any time, so a `1.x` fix can ship after `2.0.0`. A dist-tag cannot be a version range, and `v1` is one. The release branch of the newest major follows `production`: it never versions or publishes, and the `select-mode` job fails a push that brings it a changeset. `scripts/release-line.mjs` holds the branch and tag names.
- After each publish, `scripts/upload-registry.mjs` runs. It uploads the registry of that version when `packages/ui-cli` has a registry build, and never replaces a version that is already there. The folder has no registry build, so it uploads nothing.

The first `1.0.0` of a package is published once from a laptop, with npm CLI 11.5.1 or newer, so npm can attach a trusted publisher: `npm trust github --repo sgx4u/ui --file release.yml --env release --allow-publish`. The owner then pushes its tag, `@sgx4u/ui@1.0.0`, and creates `production` and `release/v1` at the published commit. Later versions come from `release.yml`. Leave `registry-url` unset on `actions/setup-node`, and add no `NPM_TOKEN` secret. Either one writes an empty `_authToken`, and npm then skips the trusted publisher.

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
packages/ui-core     @sgx4u/ui: the core, and the build of the whole package
packages/ui-react    the source of the entry @sgx4u/ui/react (private)
packages/ui-cli      the source of the command sgx4u-ui (private)
config/<name>        private tooling presets: ESLint, Prettier, TypeScript, tsdown, Vitest
scripts              checks and publish scripts, with node:test tests
.github              CI, security scans, the protected-files check, the release workflow
docs                 the manual and the brain
```

<br />

<h2 id="contributing">🤝 Contributing</h2>

Contribution rules, the pull request checklist, and the checks are in [CONTRIBUTING.md](./CONTRIBUTING.md). Where to ask is in [SUPPORT.md](./SUPPORT.md). Everyone taking part follows the [Code of Conduct](./CODE_OF_CONDUCT.md).

<br />

<h2 id="license">📄 License</h2>

[MIT](./LICENSE) © 2026 Subhajit Ghosh
