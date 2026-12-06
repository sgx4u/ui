# Named Operations, applied as JSON Patch inside

A **Page document** changes only through five named **Operations**: `add`, `update`, `move`, `remove` and `setStyle`. They address **Nodes** by **Node id** and are validated against the generated schemas. They are applied in atomic **Batches** that return a **Result report**. Inside, each Operation compiles to RFC 6902 JSON Patch operations, which give exact inverses for undo and a plain wire format.

**Status**: decided by the owner on 6 December 2026.

## Considered options

- **Raw JSON Patch for agents and editors.** It is a standard, but its paths are array indexes that break when a Node moves, and a model writes them unreliably. Rejected as the public vocabulary, kept as the internal form.
- **Regenerating the whole document per edit.** It is simple, but costs the most tokens and loses Node identity. Rejected.

## Consequences

- The Operation set is part of the public interface. Adding an Operation is a caller-visible change, and renaming or removing one is breaking.
- Undo and redo are the inverse patches of a Batch. There is no second history mechanism.
