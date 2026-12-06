# SGX4U UI

A UI library for people and AI agents. Each Component is defined once and used two ways. Developers write ordinary React JSX. Agents and visual editors change a typed page document through a few named operations, and Next.js code is exported from it.

The core package is `@sgx4u/ui`. It is framework-free. The first framework layer is `@sgx4u/ui-react`. The packages are private and unlicensed for now.

## Planning docs

Start with:

- [GLOSSARY.md](./GLOSSARY.md): the words the project uses.
- [docs/adr](./docs/adr/README.md): the decisions that are hard to undo.
- [docs/specs/0001](./docs/specs/0001-first-milestone-one-definition-two-ways.md): the first milestone.
- [docs/tickets](./docs/tickets/README.md): the work, in order.
- [docs/pending-decisions.md](./docs/pending-decisions.md): work that is decided but deferred, and what unblocks it.

## Repository

The default branch is `develop`. It was initialized as a pnpm and Turborepo monorepo, with two Next.js apps (`apps/docs` and `apps/web`) and starter packages under `packages/` (`@repo/ui`, `@repo/eslint-config`, `@repo/typescript-config`). Ticket 01 reshapes that starter into the `@sgx4u/ui` and `@sgx4u/ui-react` packages and the quality tooling the later tickets need.

To install and run the starter as it stands:

```sh
pnpm install
pnpm dev
```

See [Turborepo's documentation](https://turborepo.dev/docs) for task running, filtering and caching.
