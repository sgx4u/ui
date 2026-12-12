---
id: ui-core/agent
type: module
code: [packages/ui-core/src/agent/]
graph: [dir:packages/ui-core/src/agent]
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🤖 Outline and Agent Tools 🤖</h1>

<h3 align="center">What an AI agent sees and can do: a compact Outline of the page, short Agent cards, and three tools, without ever reading Component source.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/SUB--MODULE-16a34a?style=for-the-badge&labelColor=353535" alt="Sub-module" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

1. An agent can read the Outline of a page or a subtree: one line per Node with its id, type and key Prop values, in a stable order and a token-friendly size.
2. An agent can read Agent cards for a list of types, plus a one-line index of every available type.
3. An agent can apply a Batch and get the Result report.
4. Each of the three tools is described by a name, a description and a JSON Schema that any model SDK can register, and the descriptions tell the model to treat page text as data, not instructions.
5. The size of each tool's output is measured with a fixed tokenizer and reported in tests.
6. Provider-specific tool formats come from `@sgx4u/tool-schema`, once the toolkit is published ([ui-core/agent/T-002](./T-002-tool-schema-formats.md)).

**Out of scope:** running a model ([`repo/eval`](../../repo/eval/README.md)); live-page Agent actions (a later spec).
**Done when:** goals 1 to 5 have passing tests, and goal 6 is either done or still waiting for the toolkit.

<br />

<h2 id="code">🧩 Code</h2>

```text
packages/ui-core/src/agent/
├── outline.ts       one line per Node, indented by depth
├── cards.ts         the type index and generated Agent cards
├── tools.ts         read_outline, read_cards, and apply_batch
└── count-tokens.ts  the fixed tokenizer

An Outline, as in the Pricing example:
s1 PricingSection heading="Simple pricing" columns=3
 t1 PricingTier name=Starter price=$0 period=/month cta="Start free" features=4
 t2 PricingTier name=Pro price=$12 period=/month cta="Upgrade to Pro" features=5 highlighted
```

<br />

<h2 id="rules">📏 Rules</h2>

- An Outline line holds a Node id, a type and key Prop values only, never markup or styles.
- An agent's edit costs tokens in proportion to what it touches (an Outline plus Agent cards), not to the size of the page source ([D-004](../../../product.md#d-004)).
- Agent cards are generated from Definitions, never written by hand.
- Invariants that apply here: I-3 · I-4 → [product](../../../product.md#invariants).

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm codemap` -->

> 🤖 Generated from the task files by `pnpm codemap`. Do not edit by hand.

| ID                                                        | Task                                                                           | Depends on                      | Status  |
| --------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------- | ------- |
| [ui-core/agent/T-001](./T-001-outline-and-agent-tools.md) | Outline and Agent tools                                                        | ui-core/page/T-002              | ⬜ todo |
| [ui-core/agent/T-002](./T-002-tool-schema-formats.md)     | Provider-specific tool formats with @sgx4u/tool-schema (waits for the toolkit) | ui-core/agent/T-001, repo/T-006 | ⬜ todo |

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../../README.md) · [product](../../../product.md)
- Parent module: [`ui-core`](../README.md)
- Manual: [`ui-core` manual](../../../../project/ui-core/README.md), [Agent tools](../../../../project/ui-core/05-agent-tools.md)
- Graph: the `dir:` node of this module's folder in `docs/graph/`, once [repo/T-007](../../repo/T-007-adopt-codemap.md) creates the graph
