# Contributing

## Setup

1. Install Node 22.22.1 or newer (`^22.22.1 || ^24.11.0 || >=26`). `.nvmrc` names Node 24, the version for development; `engineStrict` is on, so another Node fails the install.
2. Enable Corepack, or install pnpm 12.28.0. The `packageManager` field is the pin.
3. Run `pnpm install`.
4. Run `pnpm test`.

`pnpm install` runs Lefthook through the `prepare` script. When `core.hooksPath` is already set, that hook path stays. Commits go through commitlint (Conventional Commits) and lint-staged. The development commands are in the [README](./README.md#development).

The project's docs are in [docs/](./docs/README.md). Read [docs/project](./docs/project/README.md) first; it explains how the repository is laid out.

## Branches

Open a pull request from a fork.

| Target             | When                                                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| `develop`          | The change is ready for the stable line. Default branch.                                                                  |
| `beta`             | The change is an experiment.                                                                                              |
| `release/v<major>` | A patch or minor fix for that older major. The branch of the newest major follows `production` and takes no pull request. |

Pull requests are squash-merged. Promote `develop` into `production` with a rebase merge when a stable release is ready. Publishing runs from `beta`, `production`, and `release/**`. Merge settings are in [Releases](./README.md#releases).

Graduate an experiment from its feature branch:

1. Squash-merge the feature branch into `beta` so the snapshot publish includes it.
2. Rebase that branch onto `develop` and open the pull request into `develop`.
3. After it lands, merge `develop` into `beta` with a merge commit so the experimental line picks up the stable copy. Commands are in [Keeping beta in sync](./README.md#keeping-beta-in-sync).

## Pull requests

Every pull request that changes library behavior includes:

- tests for the behavior you changed
- a README update when the public API changes
- an update to the chapter in [`docs/project`](./docs/project/README.md) that describes what you changed, when a reader of it would now be misled

Changesets start with the first public release. Do not add one on a pull request until then. The format is in [.changeset/README.md](./.changeset/README.md).

A security fix follows [SECURITY.md](./SECURITY.md).

## The library's rules

This rule holds the library together. A pull request that breaks it is not merged.

- `@sgx4u/ui` (folder `packages/ui-core`) is framework-free: the core source imports no React, does no DOM work at module load, never imports `@sgx4u/ui/react` or the folder `packages/ui-react`, and has no third-party runtime dependency. React is an optional peer dependency of `@sgx4u/ui`, used only by the `@sgx4u/ui/react` entry.

## Code documentation

A function's or component's JSDoc is its only documentation. There is no Markdown file beside it. Write it to this standard.

- Every function has a JSDoc block, exported or internal. The block of a function or component that a package exports follows the parts below. An internal function, and a function in `scripts/` that is exported only so its test can call it, has a block of one sentence on what it does, plus only what its name and types do not show.
- The block sits on the function. With overloads, it sits on the first overload only and covers every form, because editors show it for all overloads.
- The parts, in order: a summary, a body, `@returns`, `@throws`, `@decision`, `@example` and `@see`.
- The summary is the first sentence.
- The body says what a caller can observe: order, empty input, what is copied, and the natural result for a value the function cannot use.
- Add `@returns` only when the result has a shape worth describing. Add `@throws` whenever the function can throw. Add at least one `@example` always. Add `@see {@link otherName}` for related exports.
- Each field of an arguments or props type has a description of its meaning and allowed values, and `@defaultValue` when it is optional with a default. Everything about one field lives on that field and is not repeated on the function.
- Do not use `@param`, `@typeParam`, `@remarks` or `@since` in TypeScript. In `.mjs` scripts, `@param {type}` and `@returns {type}` carry the types, so they stay there.
- There is no length limit. Every sentence states something a caller can observe, and nothing repeats what the types say.
- Comments inside a function body explain why the code is written that way, for whoever edits it. They do not reach callers and are never the contract.
- The built package keeps the JSDoc, so editors show it on hover.

A `@decision` line records a deliberate choice that a careful reviewer would otherwise question: a case the function does not handle on purpose, a check it has or lacks on purpose, a difference from a sibling, a limit and what it counts, or a natural result left as it is. It sits in the JSDoc block of the function it is about, after `@throws` and before `@example`. It is one sentence that states the choice as behaviour in the present tense, plus a short reason only when the reason is not obvious:

```ts
/**
 * @decision An unknown token name is passed through, because themes may add their own.
 */
```

A `@decision` line is true of the code as it is. It never mentions a review, an agent or a finding. Most functions have none. A choice that covers a whole package is written once as a Rule in its module README and is not repeated on functions. A `@decision` line and a module Rule are decided: only the Owner changes or removes one, and anyone who edits the code keeps both and the behaviour they state. Each one gives its reason, so a reviewer can weigh it. Code that does not do what the line says is a finding, and so is a reason that does not hold for a caller in ordinary use, shown with the input.

## Keep code small

The types are the contract. A function takes what its types say, does the work and returns the plain result.

- Do not write runtime type checks on typed arguments, handling for input nobody passes, a check whose only effect is to throw where the plain code gives a natural harmless result, validation done twice, or a wrapper that only forwards.
- Keep a check only when a value an ordinary caller can pass by mistake would hang, exhaust memory or give a silently wrong result.
- Data that enters from outside the program has no types to trust and is always checked: a request, a form, a file, an environment variable, command-line arguments.
- The size of the published package is not limited. What a consumer's build includes is: importing two exports must cost only those two, so packages stay free of side effects at module load and the size checks measure single imports.

## Checks

Pull requests into `develop`, `beta`, `production`, and `release/**` run [`.github/workflows/ci.yml`](./.github/workflows/ci.yml). It runs again on every push to `production` and to a `release/**` branch, so the commit that publishes carries its own results.

| Check                           | What it runs                                                                                                                                             |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `ci / lint-and-typecheck`       | Affected package lint, then `pnpm lint:repo` (root ESLint, Prettier, `turbo boundaries`, sherif, the task-board check), then affected package typecheck. |
| `ci / test`                     | `pnpm test`.                                                                                                                                             |
| `ci / build-and-check-packages` | Affected `check:package` (the task depends on `build`) and `scripts/check-pack.mjs`.                                                                     |

Keep package names and imports on the public `@sgx4u` scope.

### Protected core files

Pull requests into `develop` and `production` also run [`protected-files`](./.github/workflows/protected-files.yml). You can freely change package source, package `README.md` files, and the docs to fix bugs or add features. The files that hold the system together are protected, and a pull request from an outside contributor that changes one of them fails this check until the owner reviews it:

- root build and workspace setup: `turbo.json`, `pnpm-workspace.yaml`, `package.json`, `eslint.config.js`, and `.vscode/`
- automation, dependencies, and releases: `.github/`, `pnpm-lock.yaml`, `.npmrc`, `.nvmrc`, and `.changeset/config.json`
- hooks, commit rules, and formatting: `lefthook.yml`, `commitlint.config.js`, `.editorconfig`, `.prettierignore`, `.gitattributes`, and `scripts/`
- agent rules, the product definition and legal files: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `docs/brain/product.md`, `LICENSE`, and `SECURITY.md`
- the shared presets in `config/`, and the build and setup files of every package

The full list, with the exempt authors, is in [`.github/protected-files.txt`](./.github/protected-files.txt). If your change needs one of these files, say why in the pull request description.

Optional checks: `ci / review-dependencies`, `ci / preview-packages`, `security / codeql`, `security / secrets-scan`. The `security` workflow is CodeQL and gitleaks, including a weekly run.

## Dependencies

Third-party versions live in the pnpm catalog in `pnpm-workspace.yaml`, and packages use `catalog:`. The one exception is the peer range of `react` and `react-dom` in `packages/ui-core/package.json`, written out as `^19.0.0`: it is published, and says which React a consumer may have. A dependency on another workspace package uses `workspace:*`. The core has no third-party runtime dependency. `packages/ui-react` and `packages/ui-cli` are private source folders, never published on their own, and the command uses Node built-ins only.

## Questions

Where to ask is in [SUPPORT.md](./SUPPORT.md).
