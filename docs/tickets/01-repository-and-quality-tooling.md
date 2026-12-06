# 01: Repository and quality tooling

**What to build:** A contributor can clone the repository, run one install, and run build, lint, typecheck, test (Node and Chromium browser mode), format check and the package checks green on two packages, `@sgx4u/ui` and `@sgx4u/ui-react`. The repository is ready to go public one day ([ADR 0007](../adr/0007-private-and-unlicensed-but-public-ready.md)).

Scope:
- Reshape the existing pnpm and Turborepo starter already on `develop` (the `apps/docs` and `apps/web` Next.js apps, and the `@repo/ui`, `@repo/eslint-config` and `@repo/typescript-config` packages). Do not start a second monorepo. Keep the starter's pnpm, Turborepo, TypeScript and Node versions unless a later convention requires a change.
- Add `@sgx4u/ui` as the framework-free core and `@sgx4u/ui-react` as the React layer. The starter `@repo/ui` package depends on React and is not the core; replace or rename it as part of the reshape so the core never depends on React.
- TypeScript with `verbatimModuleSyntax`, tsdown builds, Vitest (Node and Chromium browser mode), ESLint with `type` over `interface`, Prettier, conventional commits and git hooks, matching the `@sgx4u` toolkit conventions. Do not install unpublished toolkit packages. Keep or adapt the starter's private config packages, and note any settings copied by hand. Switch to the toolkit's config packages once the toolkit is published.
- Both packages are `"private": true`, `"license": "UNLICENSED"`, `"sideEffects": false`, with `exports` types-first.
- A check fails if `@sgx4u/ui` imports React, the DOM at module load, or `@sgx4u/ui-react`.
- CI runs every check on pull requests. Changesets are configured, and the per-PR changeset check is off while nothing publishes.
- README, CONTRIBUTING, SECURITY, CODE_OF_CONDUCT, issue and PR templates, written without secrets, private links, or personal or business details. The project README already points at the planning docs; keep that.
- Coverage thresholds are set here and nowhere else, without depending on unpublished toolkit packages.

Out of scope: any library code. Installing `@sgx4u/contrast`, `@sgx4u/tool-schema`, or other unpublished toolkit packages.

**Blocked by:** None.

**Tests:** Focused unit tests: one trivial test per package in each runner, to prove the runners work. The import-boundary check is proven by a temporary forbidden import that fails, then is removed. Tests through the public package entry points wait until the UI library is ready.

- [ ] One install, then every check passes locally and in CI.
- [ ] Both packages build, and their `exports` resolve types and code.
- [ ] A forbidden import from the core into React or the DOM fails the boundary check.
- [ ] Browser-mode tests run in Chromium in CI.
- [ ] No file contains a secret, a private repository link, or a personal or business detail.
