# 06: Page document with add, update and remove

**What to build:** A caller can create a **Page document**, and change it only through a **Batch** of `add`, `update` and `remove` **Operations** addressed by **Node id**. A valid Batch returns a **Result report** of what changed. An invalid one changes nothing and names the failing Operation and the reason ([ADR 0004](../adr/0004-page-document-is-the-source-and-export-is-one-way.md), [ADR 0005](../adr/0005-named-operations-over-json-patch.md)).

Scope:
- The Page document shape (a root and Nodes with id, type, Prop values and children), and Node id generation with an injectable generator.
- `add` (under a parent at an index), `update` (Prop values) and `remove` (with the subtree), each compiled to RFC 6902 JSON Patch inside.
- Validation against the generated Prop schemas (ticket 04), and allowed children.
- The accessibility rules that are errors: an interactive Node without an accessible name, and nested interactive Nodes.
- The Result report shape from the spec.

Out of scope: `move`, `setStyle`, undo (ticket 07), rendering.

**Blocked by:** [04: Button, from Definition to JSX](./04-button-end-to-end.md)

**Tests:** Focused property tests: an invalid Batch at any position leaves the Page document equal to before, and a Page document survives a JSON round trip. Example tests for each Operation, an unknown Node id, an unknown Prop, a wrong type, a Button with no label, and a Button nested in a Button. Tests through the `@sgx4u/ui` public entry wait until the UI library is ready.

- [ ] add, update and remove apply and report exactly the Nodes and Props they changed.
- [ ] Any invalid Operation rejects the whole Batch and names its index and reason.
- [ ] Missing accessible names and nested interactive Nodes are rejected.
- [ ] Page documents and Batches are plain JSON and round-trip unchanged.
