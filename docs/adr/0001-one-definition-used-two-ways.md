# One Definition per Component, used two ways

Each **Component** is described once, in a framework-free **Definition** (its **Parts**, **Props**, **Recipe**, **Accessibility pattern**, **Behaviors** and **Agent card**). Developers use it as ordinary JSX. AI agents and visual editors use it through a **Page document** and **Operations**. Schemas, Agent cards, Agent actions, conformance tests and Export are generated from the Definition, so the two uses cannot drift apart.

**Status**: decided by the owner on 6 December 2026.

## Considered options

- **Layered Components plus a hand-written manifest, with code as the only source of truth.** This is the friendliest for developers. But agents then edit JSX, which is unbounded (loops, conditionals, spread props), so an edit such as "the second card's button" stays ambiguous. An earlier attempt that wrote changes back into JSX rewrote every tag with the same name, because tags have no stable identity. Rejected.
- **The Page document as the only surface, with code only as output.** This is the cheapest and most predictable for agents, but it is not a library a developer can use in a normal app. Rejected.
- **One Definition, used two ways.** Chosen. It keeps normal JSX for developers, and typed, validated, id-addressed edits for agents, from one source.

## Consequences

- A **Prop** that is not in a Definition does not exist for an agent or an editor.
- Adding a Component means writing its Definition, markup and Recipe. The rest is generated, so generators and their tests are core work, not tooling.
