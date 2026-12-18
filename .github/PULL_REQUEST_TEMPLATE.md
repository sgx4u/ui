## What changed

<!-- One short paragraph. Include why this changed. Name the task id (such as repo/T-004) in the first sentence when there is one. -->

## Checklist

- Changesets start with the first public release. Do not add or update a changeset on this pull request.
- [ ] Tests cover the behavior
- [ ] README and the docs that travel with the task are updated
- [ ] `@sgx4u/ui` stays framework-free: no React, no DOM work at module load, no import of the React layer (`@sgx4u/ui/react`)
- [ ] Targets `develop` for stable work, or `beta` for an experiment. A breaking change uses the `Breaking` category and a migration snippet. A patch or minor fix for an older major targets `release/**`
- [ ] Package names and imports use the public `@sgx4u` scope
- [ ] Every `link:` or `file:` dependency resolves inside this repository

## Breaking changes

<!-- None, or the migration steps. -->
