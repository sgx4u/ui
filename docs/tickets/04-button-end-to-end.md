# 04: Button, from Definition to JSX

**What to build:** A developer can write `<Button variant="outline" size="lg" onPress={save}>Save</Button>` with typed **Props**, and it behaves through Press and looks right in both Themes. The same Button **Definition** produces a JSON Schema for its Props, an **Agent card**, and passing conformance tests for the button **Accessibility pattern** ([ADR 0001](../adr/0001-one-definition-used-two-ways.md)).

Scope:
- `defineComponent`: Parts, Props (type, default, required), Variants, the **Recipe**, Behaviors, the Accessibility pattern, and the Agent card description and **Agent actions**.
- The schema and Agent card generators, with the one-line card format fixed by the spec.
- A conformance test generator for the button pattern (role, accessible name required, states, keys).
- The React layer's minimum: render a Definition's Parts with the Behavior attributes and listeners, `asChild`, and server rendering.
- The styled Button: primary, outline, ghost and sizes, with Recipe classes taken from the earlier library's Button as reference.

Out of scope: Dialog, Page documents, Export.

**Blocked by:** [02: Tokens and Themes](./02-tokens-and-themes.md), [03: Behaviors, the change pipeline, and Press](./03-behaviors-and-press.md)

**Tests:** Focused unit tests: the generated schema and card for Button match fixtures, and an invalid Definition is rejected by name. In Chromium, the generated conformance tests pass, `asChild` keeps Press, and the server render has the right attributes. Tests through the `@sgx4u/ui` and `@sgx4u/ui-react` public entries wait until the UI library is ready.

- [ ] Button's Props are typed in JSX, and wrong Variant values fail typecheck.
- [ ] The schema and Agent card are generated, not hand-written, and match the Definition.
- [ ] The generated button conformance tests pass in Chromium.
- [ ] A Button with no accessible name is reported by the conformance tests.
