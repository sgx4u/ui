<div align="center">
<h1 align="center">🏗️ The Repository 🏗️</h1>

<h3 align="center">How the monorepo is laid out, how three folders make one package, and what checks a change.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_1/1-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 1 of 1" />
    <img src="https://img.shields.io/badge/REPOSITORY-16a34a?style=for-the-badge&labelColor=353535" alt="Repository" />
</p>
</div>

<br />

<h2 id="table-of-contents">📑 Table of contents</h2>

- [Layout](#layout)
- [One package from three folders](#one-package)
- [Presets](#presets)
- [Checks](#checks)
- [CI](#ci)
- [Releases](#releases)

<br />

<h2 id="layout">📁 Layout</h2>

```text
packages/ui-core     @sgx4u/ui: the core, and the build of the whole package
packages/ui-react    the source of the entry @sgx4u/ui/react (private)
packages/ui-cli      the source of the command sgx4u-ui (private)
config/<name>        private tooling presets (eslint, prettier, tsconfig, tsdown, vitest)
scripts              repository checks and the registry upload, with node:test tests
docs                 this manual, and the brain agents plan work from
.github              CI, the security scans, the protected-files check, the release workflow
```

`pnpm-workspace.yaml` lists `packages/*` and `config/*`, so every folder a glob matches is a package. Every third-party version lives in the catalog in that file, and packages use `catalog:`.

<br />

<h2 id="one-package">📦 One package from three folders</h2>

Only `@sgx4u/ui` is published. The three folders exist so that each part can have its own rules:

- `packages/ui-core` is the folder of the core, which is framework-free. Its ESLint layer rejects React and Node built-ins.
- `packages/ui-react` is the folder of the React layer. Keeping it apart from the core lets a check prove that the core never imports React.
- `packages/ui-cli` is the folder of the command, which runs on Node and uses Node built-ins only.

`packages/ui-core` builds the package. Its `tsdown.config.ts` has one entry per public path: `index` from its own `src/index.ts`, and `react` from `packages/ui-react/src/index.ts`. The result is one `dist/` with `index` and `react` files in ESM and CommonJS, each with its types.

Each of the three folders is a shell: it has its tooling and no library code. `@sgx4u/ui` and `@sgx4u/ui/react` export nothing. `packages/ui-cli` has a manifest and lint setup and no source, so `@sgx4u/ui` has no `bin`.

<br />

<h2 id="presets">🧰 Presets</h2>

Five private packages under `config/` hold the shared tooling. Each has its own README.

- `@repo/eslint-config` — the layers `core`, `react` and `node`, and the root config.
- `@repo/prettier-config` — width 80, double quotes, trailing commas, tab width 4.
- `@repo/tsconfig` — the TypeScript bases a package extends.
- `@repo/tsdown-config` — the library build: ESM and CommonJS with types.
- `@repo/vitest-config` — the Node test project.

<br />

<h2 id="checks">🧪 Checks</h2>

`pnpm check` runs everything CI runs, in this order:

1. `pnpm lint` — each package's ESLint, then `pnpm lint:repo`: root ESLint, Prettier over every file, `turbo boundaries`, sherif and `pnpm tasks --check`.
2. `pnpm typecheck` — `tsc --noEmit` in each package.
3. `pnpm test` — each package's tests, then the `node:test` tests of `scripts/`. A test file named `*-node.test.ts` runs in Node, and one named `*-browser.test.ts` runs in Chromium; only Node tests exist.
4. `turbo run check:package` — after a build: publint, attw and the size limit of each entry.
5. `node scripts/check-pack.mjs` — what `@sgx4u/ui` would pack: a `LICENSE`, no tests, no env file, and the two source folders still private.

`turbo boundaries` reads the tag in each package's `turbo.json`. A package tagged `layer:core` may not depend on one tagged `layer:react`, and a preset may depend on neither.

<br />

<h2 id="ci">🤖 CI</h2>

A pull request into `develop`, `beta`, `production` or `release/**` runs `.github/workflows/ci.yml`, and so does every push to `production` and to a `release/**` branch, the branches a release publishes from. A push checks every package and skips the two optional jobs. Three jobs are required: `lint-and-typecheck`, `test` and `build-and-check-packages`. The `test` job installs Chromium before it runs the tests. Two jobs are optional: `review-dependencies` and `preview-packages`, which publishes a preview tarball of each public package.

The `security` workflow runs CodeQL and gitleaks. The `protected-files` workflow fails a pull request from an outside contributor that changes a core file; the list is in `.github/protected-files.txt`.

<br />

<h2 id="releases">🚀 Releases</h2>

`@sgx4u/ui` is private, so the release workflow publishes nothing. `@sgx4u/ui-react` and `@sgx4u/ui-cli` are never published: Changesets ignores them, and the pack check fails when one of them is not private.

The branches, the dist-tags and the steps of a release are in the [root README](../../README.md#releases).

<br />

<h2 id="next">🎋 Next</h2>

- Back to [the manuals](./README.md).
