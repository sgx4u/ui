# Tokens in the DTCG format, styles in Tailwind CSS 4

**Tokens** are stored in the Design Tokens Format Module 2025.10 (DTCG) JSON format. They are turned into CSS variables per **Theme** (light and dark first) and exposed to Tailwind CSS 4 with `@theme inline`. **Recipes**, and the code that Export writes, use Tailwind 4 classes that refer to those variables. Every foreground and background Token pair a Theme defines must pass WCAG 2.2 AA contrast, checked with `@sgx4u/contrast`, or the Theme is rejected. That check is a deferred sub-step of ticket 02: `@sgx4u/contrast` is not installed, and the gate is not built, until the toolkit is published.

**Status**: decided by the owner on 6 December 2026.

## Considered options

- **CSS variables written by hand, as in the earlier library.** This is familiar, but tools and agents cannot edit or validate the values as data. Rejected.
- **Our own atomic class names instead of Tailwind.** This would be one dependency fewer, but developers know Tailwind, and the class names are what exported code shows them. Rejected.

## Consequences

- Changing a brand look is a Token edit, not a code edit.
- Exported apps depend on Tailwind CSS 4 at build time.
