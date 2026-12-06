# The Page document is the source of authored pages, and Export goes one way

A page built through **Agent tools** or an editor is stored as a **Page document**: a tree of **Nodes** with stable **Node ids**. Code is produced from it by **Export**. Export goes one way, so exported code is never parsed back into a Page document. Custom code inside a page is a later capability, an opaque Node that exports as written.

**Status**: decided by the owner on 6 December 2026.

## Considered options

- **Code as the source, with id attributes and codemods.** This keeps one artifact, but only works for a restricted shape of JSX, and still needs a parser to stay in step with hand edits. Rejected.
- **Two-way sync between the Page document and exported code.** Arbitrary JSX cannot be mapped back reliably. Rejected for now. Importing code would be its own later project.

## Consequences

- An agent's edit costs tokens in proportion to what it touches (an **Outline** plus **Agent cards**), not to the size of the page source.
- A developer who edits exported code owns that code from then on.
