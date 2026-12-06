# 11: Next.js Export with golden tests

**Deferred** until the `@sgx4u` toolkit is published. Do not start this ticket before then. It still depends on [10: The Pricing Block](./10-pricing-block.md).

**What to build:** A caller can export a **Page document** to a Next.js App Router app (pages, the copied-in source of the Components it uses, Theme CSS and `package.json`) that installs, builds and passes the accessibility checks. The same input always gives the same files ([ADR 0004](../adr/0004-page-document-is-the-source-and-export-is-one-way.md), [ADR 0008](../adr/0008-core-as-a-package-styled-components-copied-in.md)).

Scope:
- Export as a pure function from a Page document, Definitions and a Token file to files.
- Readable output: typed data arrays and `.map()` for repeated items, imports of copied-in Components, and no runtime document interpreter.
- Copied-in Components that are thin: markup, Recipe and wiring, importing their Behaviors from `@sgx4u/ui-react` and `@sgx4u/ui`.
- How the exported app installs `@sgx4u/ui` and `@sgx4u/ui-react` is decided when this ticket starts, after those packages can be published with the toolkit.

Out of scope: hosting, the copy-in command-line tool, importing code back.

**Blocked by:** [10: The Pricing Block](./10-pricing-block.md), and the toolkit published.

**Tests:** Golden tests: fixed Page documents export to committed files byte for byte. One CI job installs and builds an exported app with `next build`, serves it, and runs axe at WCAG 2.2 AA in a headless browser with no violations.

- [ ] Export is byte-identical for the same input, and golden files are committed.
- [ ] The exported app builds with `next build`.
- [ ] axe reports no WCAG 2.2 AA violations on the exported pages.
- [ ] Exported code reads like hand-written code: no document interpreter, no generated ids in the markup.
