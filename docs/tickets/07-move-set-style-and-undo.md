# 07: move, setStyle, and undo and redo

**What to build:** A caller can `move` a Node and `setStyle` it with **Token**-referenced values, and undo and redo whole **Batches**. Each history entry keeps its **Origin**. This completes the five **Operations**.

Scope:
- `move` to a parent and an index, keeping the **Node id**. Moving a Node into its own subtree is rejected.
- `setStyle` with the style keys a Definition allows (such as spacing, radius and colour roles), whose values must be Token names. Raw colours and class names are rejected.
- Undo and redo by applying the stored inverse JSON Patch of each Batch, with a history limit, a cleared redo stack after a new Batch, and an undo of only the chosen Origin.
- A warning for a skipped heading level.

Out of scope: collaboration, merging histories.

**Blocked by:** [06: Page document with add, update and remove](./06-page-document-add-update-remove.md)

**Tests:** Focused property tests: for any generated valid Batch, applying it and then undoing it gives back an equal Page document, and redo gives back the result. Node ids survive any sequence of moves. Examples for each rejection. Tests through the `@sgx4u/ui` public entry wait until the UI library is ready.

- [ ] move keeps Node ids and rejects cycles.
- [ ] setStyle accepts only allowed keys with Token names.
- [ ] Undo then redo of any Batch returns the exact earlier and later Page documents.
- [ ] Undo can be limited to one Origin, and history entries report their Origin.
