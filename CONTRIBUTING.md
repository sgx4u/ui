# Contributing

## Setup

1. Install Node 22.22.1 or newer (`^22.22.1 || ^24.11.0 || >=26`). `.nvmrc` names Node 24, the version for development; `engineStrict` is on, so another Node fails the install. CI also installs, tests and builds on Node 22.
2. Enable Corepack, or install pnpm 12.28.0. The `packageManager` field is the pin.
3. Run `pnpm install`.
4. Run `pnpm test`.

`pnpm install` runs Lefthook through the `prepare` script. When `core.hooksPath` is already set, that hook path stays. Commits go through commitlint (Conventional Commits) and lint-staged. The development commands are in the [README](./README.md#development).

The project's docs, including the task list and the decisions, are in [docs/](./docs/README.md). Read [docs/project](./docs/project/README.md) first; it explains what the library is and how work flows.

## Branches

Open a pull request from a fork.

| Target                       | When                                                     |
| ---------------------------- | -------------------------------------------------------- |
| `develop`                    | The change is ready for the stable line. Default branch. |
| `beta`                       | The change is an experiment.                             |
| `release/<package>/v<major>` | A patch or minor fix for that older major.               |

Pull requests are squash-merged. Promote `develop` into `production` with a rebase merge when a stable release is ready. Publishing runs from `beta`, `production`, and `release/**`. Merge settings are in [Releases](./README.md#releases).

Graduate an experiment from its feature branch:

1. Squash-merge the feature branch into `beta` so the snapshot publish includes it.
2. Rebase that branch onto `develop` and open the pull request into `develop`.
3. After it lands, merge `develop` into `beta` with a merge commit so the experimental line picks up the stable copy. Commands are in [Keeping beta in sync](./README.md#keeping-beta-in-sync).

## Pull requests

Every pull request that changes library behavior includes:

- tests for the behavior you changed
- a README update when the public API changes

Changesets start with the first public release. Do not add one on a pull request until then. The format is in [.changeset/README.md](./.changeset/README.md).

A security fix follows [SECURITY.md](./SECURITY.md).

## The library's rules

These hold the library together. A pull request that breaks one is not merged.

- One Definition per Component. Schemas, Agent cards, Agent actions and conformance tests are generated from the Definition; never write one by hand, and never add a Prop outside a Definition.
- `@sgx4u/ui` (folder `packages/ui-core`) is framework-free: no React, no DOM work at module load, no import of `@sgx4u/ui-react`, and no third-party runtime dependency. React is a peer dependency of `@sgx4u/ui-react` only.
- A Page document changes only through its named Operations, in atomic Batches.

The full list is under Invariants in [docs/brain/product.md](./docs/brain/product.md#invariants).

## Checks

Pull requests into `develop`, `beta`, `production`, and `release/**` run [`.github/workflows/ci.yml`](./.github/workflows/ci.yml).

| Check                 | What it runs                                                                                                                                       |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ci / lint`           | Affected package lint, root ESLint, Prettier, `turbo boundaries`, sherif, and `scripts/check-links.mjs`.                                           |
| `ci / typecheck`      | Affected package typecheck.                                                                                                                        |
| `ci / test`           | `pnpm test`.                                                                                                                                       |
| `ci / build`          | Affected `turbo run build`.                                                                                                                        |
| `ci / package-checks` | Affected `check:package` (the task depends on `build`) and `scripts/check-pack.mjs`. The changeset check is paused until the first public release. |

`scripts/check-links.mjs` requires every `link:` and `file:` dependency to resolve inside this repository. Keep package names and imports on the public `@sgx4u` scope.

### Protected core files

Pull requests into `develop` and `production` also run [`protected-files`](./.github/workflows/protected-files.yml). You can freely change package source, package `README.md` files, and the docs to fix bugs or add features. The files that hold the system together are protected, and a pull request from an outside contributor that changes one of them fails this check until the owner reviews it:

- root build and workspace setup: `turbo.json`, `tsconfig.json`, `pnpm-workspace.yaml`, `package.json`, `eslint.config.js`, and `.vscode/`
- automation, dependencies, and releases: `.github/`, `pnpm-lock.yaml`, `.npmrc`, `.nvmrc`, and `.changeset/config.json`
- hooks, commit rules, and formatting: `lefthook.yml`, `commitlint.config.js`, `.editorconfig`, `.prettierignore`, `.gitattributes`, and `scripts/`
- agent rules, the product definition, and legal files: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `docs/brain/product.md`, `LICENSE`, and `SECURITY.md`
- the shared presets in `packages/config/`, and the build and setup files of every package and app

The full list, with the exempt authors, is in [`.github/protected-files.txt`](./.github/protected-files.txt). If your change needs one of these files, say why in the pull request description.

Optional checks: `ci / dependency-review`, `ci / pkg-pr-new`, `security / analyze`, `security / secrets`. The `security` workflow is CodeQL and gitleaks, including a weekly run.

## Dependencies

Third-party versions live in the pnpm catalog in `pnpm-workspace.yaml`, and packages use `catalog:`. A dependency on another workspace package uses `workspace:*`. The core has no third-party runtime dependency; React is a peer dependency of the React layer.

## Questions

Where to ask is in [SUPPORT.md](./SUPPORT.md).
