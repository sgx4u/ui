# SGX4U UI

A UI library for people and AI agents. Each Component is defined once and used two ways. Developers write ordinary React JSX. Agents and visual editors change a typed page document through a few named operations, and Next.js code is exported from it.

The core package is `@sgx4u/ui` (folder `packages/ui-core`). It is framework-free. The first framework layer is `@sgx4u/ui-react` (folder `packages/ui-react`). Neither exists yet: the repository is a Turborepo starter that the first tasks reshape into the two packages. The packages are private and unlicensed for now.

## Docs

Everything about the project lives in [docs/](./docs/README.md):

- [docs/project](./docs/project/README.md): the manual, for people.
- [docs/brain](./docs/brain/README.md): the map for agents, with the list of the next tasks. Agents start at [AGENTS.md](./AGENTS.md).
- [docs/brain/product.md](./docs/brain/product.md): what the product is, its invariants and its decisions.
- [docs/glossary.md](./docs/glossary.md): the words the project uses.

## Repository

The default branch is `develop`. It is a pnpm and Turborepo monorepo, with two Next.js apps (`apps/docs` and `apps/web`) and starter packages under `packages/` (`@repo/ui`, `@repo/eslint-config`, `@repo/typescript-config`). The first tasks reshape that starter into the `@sgx4u/ui` and `@sgx4u/ui-react` packages and add the quality tooling the later tasks need.

To install and run the starter as it stands:

```sh
pnpm install
pnpm dev
```

See [Turborepo's documentation](https://turborepo.dev/docs) for task running, filtering and caching.
