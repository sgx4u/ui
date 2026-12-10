---
id: ui-core/page
type: module
code: [packages/ui-core/src/page/]
graph: [dir:packages/ui-core/src/page]
updated: 2026-12-10
---

<div align="center">
<h1 align="center">📄 Page Document and Operations 📄</h1>

<h3 align="center">A page as plain JSON that changes only through five named Operations, applied in atomic Batches with undo and redo.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/SUB--MODULE-16a34a?style=for-the-badge&labelColor=353535" alt="Sub-module" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

1. A caller can create a Page document, plain JSON with a root and Nodes, each with a Node id, a type, Prop values and children. Node ids are unique, stable, and survive `move`. Node id generation takes an injectable generator.
2. A caller can change a Page document only through a Batch of `add`, `update` and `remove` Operations addressed by Node id. A valid Batch returns a Result report; an invalid one changes nothing and names the failing Operation and why.
3. A caller can `move` a Node (keeping its id, rejecting a move into its own subtree) and `setStyle` it with Token-referenced values from the Component's allowed style keys.
4. A caller can undo and redo whole Batches, each history entry keeping its Origin.
5. The accessibility rules that are errors are enforced before anything changes, and a skipped heading level is a warning.

**Out of scope:** collaboration and merging histories; rendering ([`ui-react`](../../ui-react/README.md)); the Outline and the tools ([`ui-core/agent`](../agent/README.md)).
**Done when:** goals 1 to 5 have passing unit and property tests, and the public-entry property tests of [ui-core/T-001](../T-001-public-entry-tests.md) pass.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-core/src/page/    planned
├── page-document   the shape, Node id generation          page/T-001
├── operations      add, update, remove; JSON Patch inside page/T-001; move, setStyle page/T-002
├── batch           validation, atomic apply, Result report page/T-001
└── history         undo, redo, history limit, Origin      page/T-002

Result report, applied:   { "ok": true, "changed": { "t2": ["highlighted"] }, "warnings": [] }
Result report, rejected:  { "ok": false, "operation": 0, "reason": "PricingTier.highlighted expects boolean, received \"yes\"" }
An update Operation:      { "op": "update", "id": "t3", "props": { "highlighted": true } }
```

<br />

<h2 id="rules">📏 Rules</h2>

- The five Operations are `add` (a Node under a parent at an index), `update` (Prop values), `move` (to a parent and an index), `remove` (a Node and its subtree) and `setStyle` (Token names from the allowed style keys). Raw colours and class names are rejected.
- A Batch applies whole or not at all, and is validated against the generated Prop schemas, the allowed children and the accessibility rules before anything changes.
- Internally each Operation compiles to RFC 6902 JSON Patch. Undo and redo apply the stored inverse; there is no second history mechanism ([D-001](./README.md#d-001)).
- The Result report says `ok`, which Nodes and Props changed, the warnings, and on rejection the index of the failing Operation and a reason that names the Prop and the expected type or rule.
- History has a limit, a new Batch clears the redo stack, and undo can be limited to one Origin.
- Invariants that apply here: I-4 · I-5 · I-10 · I-12 → [product](../../../product.md#invariants).

<br />

<h2 id="decisions">⚖️ Decisions</h2>

Decisions only this module is affected by. A repo-wide decision goes in [`product.md`](../../../product.md#decisions). A decision the Owner already agreed to is written `accepted`, with the date and a short quote or source; only an undecided choice is written `proposed`. Only the Owner accepts.

<h3 id="d-001">🧾 D-001 · Named Operations, applied as JSON Patch inside</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-06, accepted by the Owner: "decided by the owner on 6 December 2026" (old ADR 0005)

**Context.** Agents and editors need a small, safe vocabulary for changing a page, and undo needs exact inverses.

**Decision.** A Page document changes only through five named Operations: `add`, `update`, `move`, `remove` and `setStyle`. They address Nodes by Node id and are validated against the generated schemas. They are applied in atomic Batches that return a Result report. Inside, each Operation compiles to RFC 6902 JSON Patch operations, which give exact inverses for undo and a plain wire format.

**Options.**

- **Named Operations over JSON Patch** — chosen.
- **Raw JSON Patch for agents and editors** — rejected as the public vocabulary, kept as the internal form. Its paths are array indexes that break when a Node moves, and a model writes them unreliably.
- **Regenerating the whole document per edit** — rejected. Simple, but costs the most tokens and loses Node identity.

**Consequences.**

- The Operation set is part of the public interface: adding an Operation is a caller-visible change, and renaming or removing one is breaking.
- Undo and redo are the inverse patches of a Batch.

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm codemap` -->

> 🤖 Generated from the task files by `pnpm codemap`. Do not edit by hand.

| ID                                                               | Task                                      | Depends on                | Status  |
| ---------------------------------------------------------------- | ----------------------------------------- | ------------------------- | ------- |
| [ui-core/page/T-001](./T-001-page-document-add-update-remove.md) | Page document with add, update and remove | ui-core/definitions/T-001 | ⬜ todo |
| [ui-core/page/T-002](./T-002-move-set-style-and-history.md)      | move, setStyle, and undo and redo         | ui-core/page/T-001        | ⬜ todo |

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../../README.md) · [product](../../../product.md)
- Parent module: [`ui-core`](../README.md)
- Manual: [`ui-core` manual](../../../../project/ui-core/README.md) (no chapters yet)
- Graph: the `dir:` node of this module's folder in `docs/graph/`, once [repo/T-007](../../repo/T-007-adopt-codemap.md) creates the graph
