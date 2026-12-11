---
id: ui-core/definitions
type: module
code: [packages/ui-core/src/definitions/]
graph: [dir:packages/ui-core/src/definitions]
updated: 2026-12-12
---

<div align="center">
<h1 align="center">📐 Definitions 📐</h1>

<h3 align="center">`defineComponent` and the generators: from one Definition come the Props schema, the Agent card and the conformance tests.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/SUB--MODULE-16a34a?style=for-the-badge&labelColor=353535" alt="Sub-module" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

1. A Component author can define a Component once with `defineComponent`: its name, Parts (element, role, required name), Props (type, default, required), the Variants the Recipe uses, the Behaviors used, the Accessibility pattern, the Agent card's short description and the Agent actions.
2. From a Definition the library generates a JSON Schema for its Props, an Agent card in a fixed one-line format, and conformance tests for its Accessibility pattern. An invalid Definition is rejected by name.
3. The button pattern and then the dialog pattern each have a generated conformance suite: roles, names, states, keys, focus return and server render.
4. A Block is a Definition whose markup is a saved tree of Nodes, with its own Props mapped onto inner Nodes. Inner Nodes cannot be changed in ways the Block does not expose.

**Out of scope:** concrete styled Components (see [`ui-react`](../../ui-react/README.md) and Q-001); the live-page bridge that calls Agent actions (a later spec).
**Done when:** goals 1 to 4 have passing tests and the generated Agent card for the Pricing example matches the documented format exactly.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-core/src/definitions/
├── define-component.ts   defineComponent, validation       definitions/T-001
├── schema.ts             Props to JSON Schema              definitions/T-001
├── agent-card.ts         the one-line card generator       definitions/T-001
├── conformance/          generated checks per pattern      definitions/T-001 (button), definitions/T-002 (dialog)
└── blocks                Blocks: markup as a tree of Nodes definitions/T-003

The Agent card format is one line per type, for example
PricingTier: props name:text price:text period:text features:text[] cta:text highlighted:bool
An enum Prop is its values joined with `|`, such as `variant:primary|outline|ghost`.
The dialog pattern requires a title, dismiss, and focus-trap, and it generates open and close actions.
```

<br />

<h2 id="rules">📏 Rules</h2>

- A Prop that is not in a Definition does not exist for an agent or an editor. Schemas, Agent cards, Agent actions and conformance tests are generated, never written by hand ([D-001](../../../product.md#d-001)).
- Adding a Component means writing its Definition, markup and Recipe; the rest is generated, so the generators and their tests are core work, not tooling.
- Accessibility errors a Definition must let the Page document enforce: an interactive Node needs an accessible name, interactive Nodes are not nested, a Dialog needs a title. A skipped heading level is a warning.
- Prop types seen so far: `text`, `boolean`, `enum` with values, `text-list`. New types are added by the task that needs them.
- Invariants that apply here: I-1 · I-3 · I-12 · I-13 → [product](../../../product.md#invariants).

<br />

<h2 id="open-questions">❓ Open questions</h2>

- 🟠 **Q-001 — Where do the concrete Definitions of Button, Dialog and the Pricing Block live: in `@sgx4u/ui` or in `@sgx4u/ui-react`?** Raised by this migration on 2026-12-10. The old spec lists "the styled Button and Dialog" under the React layer but "Definitions" under the core, and the Recipe is both part of a Definition and part of the copied-in source ([D-006](../../../product.md#d-006)). Default applied: the core holds `defineComponent`, the registry and the generators, with fixture Definitions in its own tests; the concrete Definitions live in `@sgx4u/ui-react` beside their markup and Recipes. Tasks are written that way; change it by superseding this default.

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm codemap` -->

> 🤖 Generated from the task files by `pnpm codemap`. Do not edit by hand.

| ID                                                       | Task                                                                     | Depends on                                         | Status  |
| -------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------- | ------- |
| [ui-core/definitions/T-001](./T-001-define-component.md) | defineComponent, schema, Agent card and the button conformance generator | ui-core/behaviors/T-001                            | ⬜ todo |
| [ui-core/definitions/T-002](./T-002-dialog-pattern.md)   | The dialog pattern in the conformance generator                          | ui-core/definitions/T-001, ui-core/behaviors/T-002 | ⬜ todo |
| [ui-core/definitions/T-003](./T-003-blocks.md)           | Block support in defineComponent                                         | ui-core/page/T-002                                 | ⬜ todo |

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../../README.md) · [product](../../../product.md)
- Parent module: [`ui-core`](../README.md)
- Manual: [Definitions](../../../../project/ui-core/03-definitions.md)
- Graph: the `dir:` node of this module's folder in `docs/graph/`, once [repo/T-007](../../repo/T-007-adopt-codemap.md) creates the graph
