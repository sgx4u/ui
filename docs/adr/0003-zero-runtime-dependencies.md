# Our own runtime, with zero third-party runtime dependencies

The library ships its own **Behaviors**, **Components** and **Page document** code. It does not depend at runtime on Radix, Base UI, React Aria, Zag, shadcn, Vercel UI SDK or any other UI library. Their public designs are studied for patterns and edge cases, and none of their code is copied in. React is a peer dependency of the React layer. Build-time tools (TypeScript, Tailwind CSS, Vitest) are allowed. Other `@sgx4u` packages may be used when they already own the behavior, such as `@sgx4u/contrast` for contrast checks. Those packages are not installed until the toolkit is published; until then, the steps that depend on them are deferred, and their code is not copied in.

**Status**: decided by the owner on 6 December 2026.

## Considered options

- **Style a headless library (Radix, Base UI, React Aria or UI SDK) the way shadcn does.** It is faster to ship. But it puts behavior, accessibility and agent support in someone else's release cycle, and Agent actions would have to be bolted onto a model we do not control. Rejected.

## Consequences

- Keyboard, focus and ARIA edge cases are ours to find and fix. That is why Behaviors are few, shared, and tested against their Accessibility patterns.
