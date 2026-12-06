# Pending decisions

There are no open questions from the first-milestone plan. The answers given on 6 December 2026 are recorded in the spec, the ADRs and the tickets, as follows:

- The GitHub repository is private, as [ADR 0007](./adr/0007-private-and-unlicensed-but-public-ready.md) requires.
- `@sgx4u/contrast` and `@sgx4u/tool-schema` are not installed until the `@sgx4u` toolkit is published. Steps that depend on them are deferred, not replaced with a copy of their code.
- Next.js Export (ticket 11) waits until the toolkit is published.
- The Eval (ticket 12) waits until the UI library is ready. It runs through Claude Max, using the official `claude` CLI on the development box, once that is set up. It does not use an API key.
- Tests through the four public entry-point seams wait until the UI library is ready. Focused unit tests while building a ticket are still required.
- The core package is `@sgx4u/ui`, and the React layer is `@sgx4u/ui-react`. The earlier public `@sgx4u/ui` 1.1.1 on npm will be deleted by the owner before the new package is published. This work does not unpublish it.

The copy-in command-line tool still has no name. That is chosen when its spec is written, after this milestone ([ADR 0008](./adr/0008-core-as-a-package-styled-components-copied-in.md)).

## Deferred work

| Work | Recorded in | Unblocked by |
| --- | --- | --- |
| Contrast checks with `@sgx4u/contrast` | [ADR 0006](./adr/0006-tokens-in-dtcg-styles-in-tailwind-4.md), [ticket 02](./tickets/02-tokens-and-themes.md) | Toolkit published |
| Provider-specific tool formats with `@sgx4u/tool-schema` | [ticket 08](./tickets/08-outline-and-agent-tools.md) | Toolkit published |
| Next.js Export | [ticket 11](./tickets/11-nextjs-export.md) | Toolkit published |
| Tests through the four public entry-point seams | [spec 0001, Tests](./specs/0001-first-milestone-one-definition-two-ways.md) | UI library ready |
| Eval against the Code baseline, run through Claude Max | [ticket 12](./tickets/12-eval-against-code-editing.md) | UI library ready, and Claude Max set up |
