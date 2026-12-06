# 10: The Pricing Block

**What to build:** A caller can place a Pricing section as one **Node** with its own **Props** (heading, subheading, tiers, and which tier is highlighted), render it, and change it through **Operations**, exactly like the spec's example edit. It is the first **Block**: a Definition whose markup is a tree of Nodes.

Scope:
- Block support in `defineComponent`: markup as Nodes, with Block Props mapped onto inner Nodes, and inner Nodes not separately addressable unless the Block exposes them.
- Minimal layout and content Components the Block needs (section, heading, text, list, card, grid), each with a Definition and a Recipe, kept as small as the Block requires.
- The PricingSection and PricingTier Definitions and Agent cards, with a highlighted tier and a badge.

Out of scope: other Blocks, a Block library browser.

**Blocked by:** [08: Outline and Agent tools](./08-outline-and-agent-tools.md), [09: Rendering a Page document in React](./09-react-renderer.md)

**Tests:** Focused unit tests: the spec's Outline and Agent card are produced exactly, and the spec's example Batch and rejection behave as documented. The Block renders with a heading structure that has no warnings, and every call to action has a name. Tests through the `@sgx4u/ui` and `@sgx4u/ui-react` public entries wait until the UI library is ready.

- [ ] The spec's Outline, Agent card, edit and rejection reproduce exactly.
- [ ] The Block renders in both Themes and passes the accessibility rules.
- [ ] Inner Nodes cannot be changed in ways the Block does not expose.
