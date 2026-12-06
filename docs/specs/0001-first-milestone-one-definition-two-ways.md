# 0001: First milestone: one Definition, used two ways

This spec covers the smallest slice that proves the library's approach ([ADR 0001](../adr/0001-one-definition-used-two-ways.md)). It covers **Tokens**, three **Behaviors**, Button, Dialog, one Pricing **Block**, a **Page document** with five **Operations** and undo, a React renderer, Next.js **Export** with golden tests, and an **Eval** against a **Code baseline**. Export, the Eval, contrast checks that need `@sgx4u/contrast`, provider-specific tool formats that need `@sgx4u/tool-schema`, and tests through the public entry-point seams are part of this milestone but are deferred, as listed in [pending-decisions.md](../pending-decisions.md). The words are defined in [GLOSSARY.md](../../GLOSSARY.md). The tickets that build it are in [docs/tickets](../tickets/README.md).

## Problem

A UI library built only for developers makes an AI agent expensive and unreliable. To change one thing, the agent must be told what each Component looks like and what it can do. It must then read the current page source and the Component source, and write code back. That costs thousands of tokens per edit, and the result can only be checked by building and looking at it.

Libraries that put behavior inside each Component also behave unevenly. Every Component re-implements keyboard handling, focus and dismissal in its own way, so a bug has to be fixed many times and is hard to find.

## Outcome

When this is done:

- A developer can render Button and Dialog in a React app as ordinary JSX, with full types, and both behave and announce correctly with a keyboard and a screen reader.
- An agent can build and change a page through the **Agent tools**. It reads a compact **Outline** and short **Agent cards**, never Component source, and sends a **Batch** of **Operations**. It gets a **Result report** that says exactly what changed or why nothing did. Undo returns the page to its earlier state.
- The same Page document renders in React as the equivalent hand-written JSX.
- After the toolkit is published, the same Page document exports to a Next.js app that builds and passes the accessibility checks. This is deferred with ticket 11.
- After the UI library is ready, an Eval run through Claude Max measures whether this is cheaper and more reliable than editing code. The targets are at least 90% of edits valid on the first try, and median input tokens at most 20% and output tokens at most 25% of the Code baseline. This is deferred with ticket 12.

## Stories

1. As a developer, I want to write `<Button variant="outline" size="lg" onPress={save}>Save</Button>` with typed **Props**, so that the library feels like any React library.
2. As a developer, I want Button activated by a click, a touch, Enter and Space, and to report disabled and pending states, so that it behaves like a native button.
3. As a developer, I want a Dialog that traps focus while open, closes on Escape or an outside press, returns focus to its trigger, and is named by its title, so that it is accessible without extra work.
4. As a developer, I want to change the whole look by editing **Token** values for a light and a dark **Theme**, so that branding never means editing Component code.
5. As a developer, I want a Theme whose text and background colours fail WCAG 2.2 AA contrast to be rejected with the failing pair named, so that I cannot ship unreadable colours. **Deferred** until the toolkit is published, because the check uses `@sgx4u/contrast`.
6. As a Component author, I want to define a Component once, with its **Parts**, Props, **Recipe**, **Accessibility pattern**, Behaviors, Agent card and **Agent actions**, so that its schema, card, conformance tests and Export are generated rather than written by hand.
7. As a Component author, I want each **Behavior** written once and reused, so that a keyboard or focus fix lands everywhere at once.
8. As an agent, I want an Outline of a page with each **Node**'s id, type and key Prop values, so that I can see the page in a few hundred tokens.
9. As an agent, I want an Agent card for each Component type I am about to use, so that I know its Props and allowed children without reading its source.
10. As an agent, I want to `add`, `update`, `move`, `remove` and `setStyle` Nodes by **Node id** in one Batch, so that a multi-part edit happens as one step.
11. As an agent, I want a Batch with any invalid Operation to change nothing and tell me which Operation failed and why, so that I can correct it without re-reading the page.
12. As an agent, I want a page that breaks an accessibility rule, such as a Button with no name, to be rejected, so that I cannot make the page inaccessible.
13. As an editor integrator, I want undo and redo of whole Batches, with the **Origin** of each, so that people and agents share one history.
14. As an editor integrator, I want to place a Pricing **Block** as one Node with its own Props (heading, tiers, which tier is highlighted), so that a whole section is one decision.
15. As a developer, I want to render a Page document with the same React Components I would write by hand, so that previews match real code.
16. As a developer, I want to export a Page document to a Next.js app with its Components, Theme CSS and pages, that installs, builds and passes the accessibility checks, so that the output is a normal app I own. **Deferred** until the toolkit is published (ticket 11).
17. As the owner, I want an Eval of 20 edit prompts that compares the Agent tools against the Code baseline on validity and tokens, so that the approach is proven by numbers, not by argument. **Deferred** until the UI library is ready, then run through Claude Max once it is set up (ticket 12).

## Decisions

The ADRs record why. This section records what was chosen.

**Packages** ([ADR 0002](../adr/0002-monorepo-with-a-framework-free-core.md), [ADR 0003](../adr/0003-zero-runtime-dependencies.md), [ADR 0007](../adr/0007-private-and-unlicensed-but-public-ready.md)):

- `@sgx4u/ui` is framework-free. It holds Tokens, Behaviors and the change pipeline, `defineBehavior` and `defineComponent`, the generated schemas and Agent cards, the Page document, Operations, the Outline and the Agent tools.
- `@sgx4u/ui-react` holds the React layer, the styled Button and Dialog, the Pricing Block, the Page document renderer and Next.js Export.
- Both packages are private, `UNLICENSED` and unpublished. They have zero third-party runtime dependencies, and React is a peer dependency of the React layer. The earlier public `@sgx4u/ui` 1.1.1 will be deleted by the owner before the new core is published; this repository does not unpublish it.
- `@sgx4u/contrast` will be used for contrast checks once the toolkit is published. It is not installed until then, and ticket 02's contrast gate is deferred.
- The repository follows the `@sgx4u` toolkit conventions: pnpm workspaces, Turborepo, TypeScript with `verbatimModuleSyntax`, tsdown builds, Vitest (Node and Chromium browser mode), ESLint with `type` over `interface`, Prettier, and conventional commits. The tree already on `develop` is a Turborepo starter; ticket 01 reshapes it. Unpublished toolkit packages are not installed until the toolkit is published. Coverage thresholds are set in ticket 01 without depending on those packages. Changesets are configured but not required while nothing publishes. The default branch is `develop`.

**Tokens** ([ADR 0006](../adr/0006-tokens-in-dtcg-styles-in-tailwind-4.md)):

- Token files are DTCG 2025.10 JSON with a light and a dark Theme.
- Compiling them gives CSS variables under `:root` and `.dark`, plus a Tailwind CSS 4 `@theme inline` block.
- Every foreground/background pair declared in the Token file must pass WCAG 2.2 AA (4.5:1 for normal text). Otherwise compiling fails with the pair, the ratio and a passing suggestion. The `@sgx4u/contrast` check that enforces this is deferred until the toolkit is published. Ticket 02 still ships the Token file, the compiler and the CSS output without that gate.
- The earlier SGX4U UI library's colour ramps, radii and fonts are the starting values. They are a reference only, and none of its code is reused as is.

**Behaviors**:

- Three for this milestone: **Press**, **Dismiss** and **Focus trap**.
- A Behavior is defined with `defineBehavior`. It declares what state it reads and which **Changes** it may make, and returns the attributes and listeners a Part needs.
- All state goes through one change pipeline. Each Change carries its Origin (`user`, `agent` or `editor`), and a callback can cancel it.
- Behaviors never touch the DOM while a module loads, and they work during server rendering by returning attributes only.

**Definitions**:

- `defineComponent` declares the name, Parts (element, role, required name), Props (type, default, required), the Variants used by the Recipe, the Behaviors used, the Accessibility pattern, the Agent card's short description and the Agent actions.
- From a Definition the library generates a JSON Schema for its Props, an Agent card in a fixed one-line format, and conformance tests for its Accessibility pattern.
- A Block is a Definition whose markup is a saved tree of Nodes, with its own Props mapped onto inner Nodes.

**Page document and Operations** ([ADR 0004](../adr/0004-page-document-is-the-source-and-export-is-one-way.md), [ADR 0005](../adr/0005-named-operations-over-json-patch.md)):

- A Page document is plain JSON: a root and Nodes, each with a Node id, a type, Prop values and children. Node ids are unique, stable, and survive `move`.
- The five Operations are:
  - `add`: a Node under a parent, at an index.
  - `update`: Prop values.
  - `move`: to a parent and an index.
  - `remove`: a Node and its subtree.
  - `setStyle`: Token-referenced style values from the Component's allowed style keys. Raw colours or classes are not accepted.
- A Batch applies whole or not at all, and is validated against the generated schemas and the accessibility rules before anything changes. Internally each Operation compiles to RFC 6902 JSON Patch. Undo and redo apply the stored inverse.
- The Result report says `ok`, which Nodes and Props changed, the warnings, and on rejection the index of the failing Operation and a reason that names the Prop and the expected type or rule.
- Accessibility rules enforced as errors: every interactive Node has an accessible name, interactive Nodes are not nested, and a Dialog has a title. A skipped heading level is a warning.

**Agent tools**:

- Three tools: read the Outline (of a page or a subtree), read Agent cards for given types, and apply a Batch.
- Each is described by a name, a description and a JSON Schema, so any model SDK can register them. Provider-specific formats through `@sgx4u/tool-schema` are deferred until the toolkit is published.
- An Outline line holds a Node id, a type and key Prop values only.

**React renderer and Export**:

- The renderer turns a Page document into the same React Components a developer imports.
- Export is a pure function from a Page document, Definitions and a Token file to a set of files. Those are Next.js App Router pages, the copied-in Component source the page uses, the Theme CSS, and `package.json`. The same input always gives the same bytes.
- Export writes the code a developer would write by hand: typed data arrays and `.map()` for repeated items, and no runtime document interpreter.

**Eval**:

- 20 fixed prompts on one fixed starting page, run once through the Agent tools and once as plain code editing of the exported page, on the same model.
- It records first-try validity, correctness against an expected Page document or expected file, and input and output tokens per edit, and writes a report.
- The Eval is deferred until the UI library is ready. It runs through Claude Max, using the official `claude` CLI on the development box, once that is set up. It does not use an API key. Secrets are never committed.

### Examples

These sketches show the shape of the interface. Exact names inside them are settled by the tickets.

A Behavior, defined once:

```ts
const press = defineBehavior({
  name: "press",
  reads: ["disabled", "pending"],
  changes: ["pending"],
  attributes: (state) => ({ "aria-disabled": state.disabled || undefined, "aria-busy": state.pending || undefined }),
  listeners: { keydown: activateOnEnterOrSpace, click: activate },
})
```

A Component Definition:

```ts
const button = defineComponent({
  name: "Button",
  parts: { root: { element: "button", role: "button", name: "required" } },
  props: {
    label: { type: "text", required: true },
    variant: { type: "enum", values: ["primary", "outline", "ghost"], default: "primary" },
    size: { type: "enum", values: ["sm", "md", "lg"], default: "md" },
    disabled: { type: "boolean", default: false },
  },
  behaviors: [press],
  accessibility: { pattern: "button" },
  agent: { description: "A button that runs an action or follows a link", actions: ["press"] },
})
```

A Block (Pricing tier) is a Definition whose markup is Nodes:

```ts
const pricingTier = defineComponent({
  name: "PricingTier",
  props: {
    name: { type: "text", required: true },
    price: { type: "text", required: true },
    period: { type: "text" },
    features: { type: "text-list" },
    cta: { type: "text", required: true },
    highlighted: { type: "boolean", default: false },
  },
  nodes: (props) => card({ highlighted: props.highlighted }, [heading(props.name), price(props.price, props.period), list(props.features), button({ label: props.cta })]),
})
```

What a developer writes:

```tsx
<Dialog>
  <DialogTrigger asChild><Button variant="outline">Compare plans</Button></DialogTrigger>
  <DialogContent>
    <DialogTitle>Compare plans</DialogTitle>
    <PricingSection heading="Simple pricing" tiers={tiers} />
  </DialogContent>
</Dialog>
```

What an agent reads, as an Outline:

```
s1 PricingSection heading="Simple pricing" columns=3
 t1 PricingTier name=Starter price=$0 period=/month cta="Start free" features=4
 t2 PricingTier name=Pro price=$12 period=/month cta="Upgrade to Pro" features=5 highlighted
 t3 PricingTier name=Team price=$20 period=/seat/month cta="Start a team" features=5
```

And as an Agent card:

```
PricingTier: props name:text price:text period:text features:text[] cta:text highlighted:bool
```

An agent edit, "highlight Team instead of Pro, and make its button say Start your team":

```json
[{ "op": "update", "id": "t2", "props": { "highlighted": false } },
 { "op": "update", "id": "t3", "props": { "highlighted": true, "cta": "Start your team" } }]
```

The Result report:

```json
{ "ok": true, "changed": { "t2": ["highlighted"], "t3": ["highlighted", "cta"] }, "warnings": [] }
```

A rejected Batch changes nothing:

```json
{ "ok": false, "operation": 0, "reason": "PricingTier.highlighted expects boolean, received \"yes\"" }
```

## Tests

Four seams. They are the public entries callers use, and once the UI library is ready, tests use only those entries. That seam suite is deferred until then. Until then, each ticket still writes focused unit tests that prove the same behavior; it does not wait for the seam suite, and it does not skip tests.

1. **`@sgx4u/ui` public entry.**
   - Tokens compile to the expected CSS, and a failing contrast pair is rejected.
   - Behaviors give the right attributes and Changes for each input, and run in Chromium browser mode for keyboard and focus.
   - Definitions generate the expected schema and Agent card.
   - Operations, Batches, undo and redo are covered by property tests. Applying a Batch and then undoing it gives back an equal Page document. An invalid Batch changes nothing and names the failing Operation. Node ids survive `move`. Page documents survive a JSON round trip.
   - The Agent tools return the documented shapes.
2. **`@sgx4u/ui-react` public entry, in Chromium browser mode.**
   - Button and Dialog pass the conformance tests generated from their Accessibility patterns: roles, names, states, keys, focus return, server render.
   - Rendering a Page document gives the same markup as the equivalent hand-written JSX.
3. **Export.**
   - The files for fixed Page documents match committed golden files byte for byte.
   - The exported app installs, passes `next build`, and has no axe violations at WCAG 2.2 AA in a headless browser.
4. **Eval.**
   - A command runs the 20 prompts and writes the report. The milestone is accepted when the report meets the targets in Outcome.

Coverage follows the toolkit's thresholds, set once in the tooling ticket.

## Out of scope

- Any product built on the library, and any editor interface.
- The copy-in command-line tool (it comes after this milestone; [ADR 0008](../adr/0008-core-as-a-package-styled-components-copied-in.md)).
- Framework layers other than React.
- Components beyond Button, Dialog and the Pricing Block, and Behaviors beyond Press, Dismiss and Focus trap.
- Importing code back into a Page document, and custom-code Nodes.
- The live-page agent bridge that reads a running page and calls Agent actions. Agent actions are declared in Definitions now, and the bridge is a later spec.
- Theme editing through Operations, collaboration, and publishing to npm.
