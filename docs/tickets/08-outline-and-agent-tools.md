# 08: Outline and Agent tools

**What to build:** An AI agent, given three tools, can read a page's **Outline**, read **Agent cards** for the types it needs, and apply a **Batch**, without ever seeing Component source. Each tool is described by a name, a description and a JSON Schema that any model SDK can register.

Scope:
- The Outline of a page or a subtree in the spec's line format (Node id, type, key Prop values), with a stable order and a token-friendly size.
- The Agent card lookup for a list of types, plus a one-line index of every available type.
- The apply tool, returning the Result report.
- Tool descriptions that tell the model to treat page text as data, not instructions.
- A token count of each tool output, measured with a fixed tokenizer and reported in tests.

**Deferred sub-step** (unblocked when the toolkit is published): provider-specific tool formats through `@sgx4u/tool-schema`, if it fits. Do not install that package in this ticket.

Out of scope: running a model (ticket 12), live-page Agent actions, and the `@sgx4u/tool-schema` integration until the toolkit is published.

**Blocked by:** [07: move, setStyle, and undo and redo](./07-move-set-style-and-undo.md)

**Tests:** Focused unit tests: the Outline for fixed Page documents matches fixtures, the tool schemas validate their own examples, and a scripted run of the three tools performs the spec's example edit and its rejection case. Tests through the `@sgx4u/ui` public entry wait until the UI library is ready.

- [ ] The Outline for the spec's Pricing example matches the documented format.
- [ ] Agent cards are generated from Definitions, never written by hand.
- [ ] The three tools have JSON Schemas, and a scripted call sequence edits a page correctly.
- [ ] Tool output sizes are measured and recorded.
