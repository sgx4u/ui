# Changesets

`@sgx4u/ui` is versioned with plain [Changesets](https://github.com/changesets/changesets). `baseBranch` is `develop`, `access` is `public`, and `updateInternalDependencies` is `minor`.

The presets under `config/` are private workspace tooling. They are not published, get no changelog, and keep a fixed `version` of `1.0.0`. `privatePackages.version` and `privatePackages.tag` are both false, so Changesets leaves them alone.

Two private source folders, `@sgx4u/ui-react` and `@sgx4u/ui-cli`, are listed under `ignore` in `.changeset/config.json`, because their sources ship inside `@sgx4u/ui`. A change in them needs a changeset for `@sgx4u/ui`, not for the folder itself.

Changesets start with the first public release. Until then, pull requests do not add one.

## When a changeset is required

Add one when the published package changes in a way a caller can notice: behavior, exports, types, runtime or peer dependencies, or `engines`. Docs, comments, tests, internal refactors, CI and repository scripts need none.

## How to write one

`pnpm changeset` creates the file. Pick the bump: `patch`, `minor`, or `major`. Write one or two sentences that say what the caller sees, starting with the Component or export in backticks.

```md
---
"@sgx4u/ui": minor
---

Add `Button`, a pressable Component with three sizes.
```

For a breaking change, add the migration below the first line.

`changeset version` moves each note into the package's `CHANGELOG.md`, under Major, Minor or Patch Changes. The repository root `CHANGELOG.md` is only an index that links to it.

## Release branches

`beta` publishes a snapshot and leaves the changeset in git. `production` and the `release/**` branch of an older major consume the changeset when they version the package. The release branch of the newest major follows `production` and takes no changeset. After `production` publishes, squash-merge the `sync/consumed-changesets-*` pull request into `develop` before the next promotion, so the same changeset is released once. The steps are in [Releases](../README.md#releases).
