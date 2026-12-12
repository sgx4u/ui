---
id: product
type: product
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🧩 Product 🧩</h1>

<h3 align="center">The product in one place: what it is, who it is for, the rules that must hold, the main flows, and the repo-wide decisions and questions.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/PRODUCT-2563eb?style=for-the-badge&labelColor=353535" alt="Product" />
    <img src="https://img.shields.io/badge/MUST_HOLD-dc2626?style=for-the-badge&labelColor=353535" alt="Must hold" />
</p>
</div>

<br />

> [!NOTE]
> **How to use this file:** the one file an agent reads after [`README.md`](./README.md). Add an invariant when an accepted decision creates a hard rule; never delete one without a decision that supersedes it, and never reuse an id. Decisions and questions that affect only one module live in that module's README.

<br />

<h2 id="table-of-contents">📑 Table of contents</h2>

- [What it is](#what-it-is)
- [Facts at a glance](#facts-at-a-glance)
- [Invariants](#invariants)
- [Main flows](#main-flows)
- [First milestone](#first-milestone)
- [Old ticket map](#old-ticket-map)
- [Decisions](#decisions)
- [Open questions](#open-questions)

<br />

<h2 id="what-it-is">🎯 What it is</h2>

SGX4U UI is a UI library for people and AI agents. Each Component is defined once, in a framework-free Definition, and that one Definition is used two ways. Developers write ordinary React JSX. Agents and visual editors change a typed Page document through a few named Operations, and Next.js code is exported from it. It is open source under MIT, for everybody, and is used first in Subhajit's own apps and sites.

It exists because a UI library built only for developers makes an agent expensive and unreliable: to change one thing it must read the page source and the Component source and write code back, thousands of tokens per edit, checked only by building. Libraries that put behavior inside each Component also behave unevenly, because every Component re-implements keyboard handling, focus and dismissal. Here a Behavior is written once and shared, and the agent only ever sees an Outline and short Agent cards.

Where it stands (2026-12-12): stories 1 to 4 and 6 to 15 of the [first milestone](#first-milestone) are built, and each one has a passing test. Stories 5, 16 and 17 wait for the toolkit or for the Owner to declare the library ready. The public-entry tests wait for that declaration. Nothing is published to npm.

The human version of this story is the [manual](../project/README.md). The words used here are defined in the [glossary](../glossary.md).

<br />

<h2 id="facts-at-a-glance">📦 Facts at a glance</h2>

```text
name        SGX4U UI: Components defined once, used as JSX and as a Page document
today       a pnpm 12 + Turborepo 2 workspace: Node 22.22.1+ · TypeScript 7 · Vitest in Node and Chromium · @sgx4u/ui and @sgx4u/ui-react, private packages under MIT · Tokens, Behaviors, Definitions, the Page document, Agent tools, Button, Dialog, the Pricing Block and renderPage
tooling     Prettier · commitlint · Lefthook · lint-staged · sherif · Changesets · tsdown · CI, release and security workflows (toolkit conventions, copied by hand, repo/T-004 and repo/T-002)
planned     contrast gate, provider tool formats and Next.js Export after the toolkit is published · public-entry tests and the Eval after the Owner says the library is ready · the first npm publish in repo/T-009
packages    @sgx4u/ui (packages/ui-core, framework-free) · @sgx4u/ui-react (packages/ui-react, React layer)   → repo/T-002
modules     repo (eval) · ui-core (tokens · behaviors · definitions · page · agent) · ui-react (export)   → README.md#modules
branches    develop (default, PR only) · beta · production · release/** (README Releases) · work on task/<module path with - for />-T-nnn
commands    pnpm install · dev · build · lint · typecheck · test · check · format; codemap from repo/T-007
status      public under MIT, nothing published yet; the old public @sgx4u/ui 1.1.1 on npm is to be deleted by the Owner first
```

<br />

<h2 id="invariants">🛡️ Invariants</h2>

Rules no change may break. Each links the decision or module that owns it.

- **I-1** `@sgx4u/ui` imports no React, no Framework layer, and touches no DOM at module load. → [D-002](#d-002)
- **I-2** No third-party runtime dependency. React is a peer dependency of `@sgx4u/ui-react` only; build-time tools are allowed. → [D-003](#d-003)
- **I-3** Schemas, Agent cards, Agent actions, conformance tests and Export input are generated from the Definition, never written by hand. A Prop not in a Definition does not exist for an agent or an editor. → [D-001](#d-001)
- **I-4** A Page document changes only through the five named Operations, in atomic Batches: an invalid Batch changes nothing and names the failing Operation. → [ui-core/page D-001](./modules/ui-core/page/README.md#d-001)
- **I-5** Node ids are unique and stable, and survive `move`. → [ui-core/page Goal 1](./modules/ui-core/page/README.md#goal)
- **I-6** Export goes one way, is a pure function, and gives the same bytes for the same input. Exported code is never parsed back. → [D-004](#d-004)
- **I-7** Every package is licensed MIT and keeps `"private": true`, so nothing publishes until [repo/T-009](./modules/repo/T-009-prepare-first-publish.md) makes the first publish on purpose. → [D-009](#d-009)
- **I-8** Unpublished toolkit packages are not installed and their code is not copied; work that needs them waits. → [D-007](#d-007)
- **I-9** Behaviors do no DOM work at module load, and on the server return attributes only. → [ui-core/behaviors](./modules/ui-core/behaviors/README.md#rules)
- **I-10** `setStyle` accepts only allowed style keys with Token names; raw colours and class names are rejected. → [ui-core/page](./modules/ui-core/page/README.md#rules)
- **I-11** Every foreground and background Token pair a Theme declares passes WCAG 2.2 AA. Enforced once the contrast gate exists. → [ui-core/tokens D-001](./modules/ui-core/tokens/README.md#d-001)
- **I-12** Accessibility errors reject a Batch: an interactive Node without an accessible name, nested interactive Nodes, a Dialog without a title. → [ui-core/definitions](./modules/ui-core/definitions/README.md#rules)
- **I-13** Copied-in source stays thin: markup, Recipe and wiring only. Behavior logic comes from the packages. → [D-006](#d-006)
- **I-14** No secret, key or private link in the repository, docs, tests or logs. The Eval uses no API key. → [D-009](#d-009), [repo/eval D-001](./modules/repo/eval/README.md#d-001)
- **I-15** Coverage thresholds are set once, in repo/T-003, and nowhere else. → [repo Rules](./modules/repo/README.md#rules)

<br />

<h2 id="main-flows">🌊 Main flows</h2>

Terse on purpose; the story with pictures goes in the manual once the packages exist.

```text
as code    developer writes JSX → React layer renders the Definition's Parts with Behavior attributes and listeners (server rendering: attributes only)
as data    agent reads the Outline + Agent cards → sends a Batch of Operations → schema and accessibility checks → apply whole or reject whole → Result report
undo       apply the stored inverse JSON Patch of a Batch; history entries keep their Origin
export     Page document + Definitions + Token file → pure function → Next.js App Router files (same input, same bytes)   [waits for the toolkit]
eval       20 prompts × (Agent tools | Code baseline) → first-try validity and tokens per edit → report vs targets   [waits for the library]
```

<br />

<h2 id="first-milestone">🏁 First milestone</h2>

The smallest slice that proves the approach: Tokens, three Behaviors (Press, Dismiss, Focus trap), Button, Dialog, one Pricing Block, a Page document with five Operations and undo, a React renderer, Next.js Export with golden tests, and an Eval against a Code baseline. Its stories, and the task that builds each:

| #   | Story, as the Owner would say it                                                                                               | Built by                                                                                                                                                   |
| --- | ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | A developer writes `<Button variant="outline" size="lg" onPress={save}>Save</Button>` with typed Props.                        | [ui-react/T-001](./modules/ui-react/T-001-react-layer-and-button.md)                                                                                       |
| 2   | Button activates by click, touch, Enter and Space, and reports disabled and pending states.                                    | [ui-core/behaviors/T-001](./modules/ui-core/behaviors/T-001-behaviors-and-press.md)                                                                        |
| 3   | Dialog traps focus, closes on Escape or an outside press, returns focus and is named by its title.                             | [ui-react/T-002](./modules/ui-react/T-002-dialog.md)                                                                                                       |
| 4   | Changing the whole look is a Token edit for a light and a dark Theme.                                                          | [ui-core/tokens/T-001](./modules/ui-core/tokens/T-001-compile-tokens.md)                                                                                   |
| 5   | A Theme whose pair fails WCAG 2.2 AA is rejected with the pair. **Waits for the toolkit.**                                     | [ui-core/tokens/T-002](./modules/ui-core/tokens/T-002-contrast-gate.md)                                                                                    |
| 6   | A Component author defines a Component once and gets its schema, card, conformance tests and Export from it.                   | [ui-core/definitions/T-001](./modules/ui-core/definitions/T-001-define-component.md)                                                                       |
| 7   | Each Behavior is written once and reused.                                                                                      | [ui-core/behaviors/T-001](./modules/ui-core/behaviors/T-001-behaviors-and-press.md), [T-002](./modules/ui-core/behaviors/T-002-dismiss-and-focus-trap.md)  |
| 8   | An agent reads an Outline of a page in a few hundred tokens.                                                                   | [ui-core/agent/T-001](./modules/ui-core/agent/T-001-outline-and-agent-tools.md)                                                                            |
| 9   | An agent reads an Agent card for each Component type it is about to use.                                                       | [ui-core/agent/T-001](./modules/ui-core/agent/T-001-outline-and-agent-tools.md)                                                                            |
| 10  | An agent adds, updates, moves, removes and styles Nodes by Node id in one Batch.                                               | [ui-core/page/T-001](./modules/ui-core/page/T-001-page-document-add-update-remove.md), [T-002](./modules/ui-core/page/T-002-move-set-style-and-history.md) |
| 11  | A Batch with an invalid Operation changes nothing and says which Operation failed and why.                                     | [ui-core/page/T-001](./modules/ui-core/page/T-001-page-document-add-update-remove.md)                                                                      |
| 12  | A page that breaks an accessibility rule, such as a Button with no name, is rejected.                                          | [ui-core/page/T-001](./modules/ui-core/page/T-001-page-document-add-update-remove.md)                                                                      |
| 13  | An editor integrator gets undo and redo of whole Batches, with the Origin of each.                                             | [ui-core/page/T-002](./modules/ui-core/page/T-002-move-set-style-and-history.md)                                                                           |
| 14  | A Pricing Block is placed as one Node with its own Props.                                                                      | [ui-react/T-004](./modules/ui-react/T-004-pricing-block.md)                                                                                                |
| 15  | A Page document renders with the same React Components a developer writes by hand.                                             | [ui-react/T-003](./modules/ui-react/T-003-page-document-renderer.md)                                                                                       |
| 16  | A Page document exports to a Next.js app that installs, builds and passes the accessibility checks. **Waits for the toolkit.** | [ui-react/export/T-001](./modules/ui-react/export/T-001-nextjs-export-golden-tests.md)                                                                     |
| 17  | An Eval of 20 edit prompts proves the approach by numbers. **Waits for the library.**                                          | [repo/eval/T-001](./modules/repo/eval/T-001-eval-against-code-baseline.md)                                                                                 |

**Targets for the Eval** ([repo/eval](./modules/repo/eval/README.md)): at least 90% of edits valid on the first try, median input tokens at most 20% and output tokens at most 25% of the Code baseline, and the exported app building.

**Out of scope of the milestone:** any product built on the library and any editor interface; the copy-in command-line tool; Framework layers other than React; Components beyond Button, Dialog and the Pricing Block, and Behaviors beyond Press, Dismiss and Focus trap; importing code back into a Page document and custom-code Nodes; the live-page agent bridge that reads a running page and calls Agent actions (Agent actions are declared in Definitions now, the bridge is a later spec); Theme editing through Operations, collaboration, and publishing to npm.

<br />

<h2 id="old-ticket-map">🗺️ Old ticket map</h2>

The first milestone began as twelve tickets, one spec and eight decision notes (pull request [#1](https://github.com/sgx4u/ui/pull/1)). They were rewritten into modules and tasks on 2026-12-10, and four tickets were split so that every task is one session and changes one package (ticket 01 into three tasks; 04, 05 and 10 by package). Git history keeps the originals.

| Old ticket | Title                                     | Now                                                                                                                                                                                                                                                    |
| ---------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 01         | Repository and quality tooling            | [repo/T-002](./modules/repo/T-002-reshape-the-starter.md), [T-003](./modules/repo/T-003-checks-and-boundary.md), [T-004](./modules/repo/T-004-ci-and-community-files.md) (split in three)                                                              |
| 02         | Tokens and Themes                         | [ui-core/tokens/T-001](./modules/ui-core/tokens/T-001-compile-tokens.md); deferred part [T-002](./modules/ui-core/tokens/T-002-contrast-gate.md)                                                                                                       |
| 03         | Behaviors, the change pipeline, and Press | [ui-core/behaviors/T-001](./modules/ui-core/behaviors/T-001-behaviors-and-press.md)                                                                                                                                                                    |
| 04         | Button, from Definition to JSX            | [ui-core/definitions/T-001](./modules/ui-core/definitions/T-001-define-component.md) and [ui-react/T-001](./modules/ui-react/T-001-react-layer-and-button.md) (split by package)                                                                       |
| 05         | Dismiss, Focus trap, and Dialog           | [ui-core/behaviors/T-002](./modules/ui-core/behaviors/T-002-dismiss-and-focus-trap.md), [ui-core/definitions/T-002](./modules/ui-core/definitions/T-002-dialog-pattern.md) and [ui-react/T-002](./modules/ui-react/T-002-dialog.md) (split by package) |
| 06         | Page document with add, update and remove | [ui-core/page/T-001](./modules/ui-core/page/T-001-page-document-add-update-remove.md)                                                                                                                                                                  |
| 07         | move, setStyle, and undo and redo         | [ui-core/page/T-002](./modules/ui-core/page/T-002-move-set-style-and-history.md)                                                                                                                                                                       |
| 08         | Outline and Agent tools                   | [ui-core/agent/T-001](./modules/ui-core/agent/T-001-outline-and-agent-tools.md); deferred part [T-002](./modules/ui-core/agent/T-002-tool-schema-formats.md)                                                                                           |
| 09         | Rendering a Page document in React        | [ui-react/T-003](./modules/ui-react/T-003-page-document-renderer.md)                                                                                                                                                                                   |
| 10         | The Pricing Block                         | [ui-core/definitions/T-003](./modules/ui-core/definitions/T-003-blocks.md) and [ui-react/T-004](./modules/ui-react/T-004-pricing-block.md) (split by package)                                                                                          |
| 11         | Next.js Export with golden tests          | [ui-react/export/T-001](./modules/ui-react/export/T-001-nextjs-export-golden-tests.md)                                                                                                                                                                 |
| 12         | Eval against the Code baseline            | [repo/eval/T-001](./modules/repo/eval/T-001-eval-against-code-baseline.md)                                                                                                                                                                             |

New tasks that had no ticket: [repo/T-001](./modules/repo/T-001-plan-and-initialise.md) (done, the record of the planning), [repo/T-005](./modules/repo/T-005-triage-dependabot.md), [repo/T-007](./modules/repo/T-007-adopt-codemap.md), [repo/T-008](./modules/repo/T-008-declare-library-ready.md), [repo/T-009](./modules/repo/T-009-prepare-first-publish.md), [ui-core/T-001](./modules/ui-core/T-001-public-entry-tests.md), [ui-react/T-005](./modules/ui-react/T-005-public-entry-tests.md), [ui-core/definitions/T-002](./modules/ui-core/definitions/T-002-dialog-pattern.md).

<br />

<h2 id="decisions">⚖️ Decisions</h2>

Repo-wide decisions. A decision only one module cares about lives in that module's README. A decision the Owner already agreed to is written `accepted`, with the date and a short quote of the Owner's words or the source; only an undecided choice is written `proposed`. Only the Owner accepts it. D-001 to D-008 were decided by the Owner on 2026-12-06 and recorded in the old decision notes and pending-decisions file; the docs migration only moved them. D-009 was decided on 2026-12-11 and supersedes D-005.

<h3 id="d-001">🔀 D-001 · One Definition per Component, used two ways</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-06, accepted by the Owner: "decided by the owner on 6 December 2026" (old D-0001)

**Context.** A UI library built only for developers makes an AI agent expensive and unreliable: to change one thing it must read page source and Component source and write code back, which costs thousands of tokens and can only be checked by building. An earlier attempt that wrote changes back into JSX rewrote every tag with the same name, because tags have no stable identity.

**Decision.** Each Component is described once, in a framework-free Definition (its Parts, Props, Recipe, Accessibility pattern, Behaviors and Agent card). Developers use it as ordinary JSX. AI agents and visual editors use it through a Page document and Operations. Schemas, Agent cards, Agent actions, conformance tests and Export are generated from the Definition, so the two uses cannot drift apart.

**Options.**

- **One Definition, used two ways** — chosen. Normal JSX for developers, and typed, validated, id-addressed edits for agents, from one source.
- **Layered Components plus a hand-written manifest, with code as the only source of truth** — rejected. Friendliest for developers, but agents then edit unbounded JSX (loops, conditionals, spread props), so "the second card's button" stays ambiguous.
- **The Page document as the only surface, with code only as output** — rejected. Cheapest for agents, but not a library a developer can use in a normal app.

**Consequences.**

- A Prop that is not in a Definition does not exist for an agent or an editor.
- Adding a Component means writing its Definition, markup and Recipe. The rest is generated, so generators and their tests are core work, not tooling.

<h3 id="d-002">🏘️ D-002 · A monorepo with a framework-free core and one package per framework</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-06, accepted by the Owner: "decided by the owner on 6 December 2026. The package names were confirmed the same day" (old D-0002)

**Context.** Behaviors and Definitions would grow React assumptions that are expensive to remove if everything starts as one React package.

**Decision.** The repository is a pnpm monorepo. `@sgx4u/ui` holds everything that does not depend on a UI framework: Tokens, Behaviors, Definitions, generated schemas, the Page document, Operations, Agent tools and the framework-free parts of Export. Each Framework layer is its own package, and React (`@sgx4u/ui-react`) is the only one built now. The core reuses the name of the earlier public package, once the Owner has deleted it. In these docs the core's module and folder are called `ui-core` ([Q-003](#open-questions)).

**Options.**

- **Core plus one package per framework** — chosen.
- **One React package** — rejected. Simpler to start with, but React assumptions leak into the shared parts.
- **Several framework layers from the start** — rejected for now. A layer per framework costs before the core is proven.
- **`@sgx4u/ui-core` as the npm name, leaving `@sgx4u/ui` to the earlier public package** — rejected. The Owner will delete the old package and wants the new core at `@sgx4u/ui`.

**Consequences.**

- `@sgx4u/ui` must not import React or touch the DOM at module load. A check enforces that the core imports no Framework layer ([repo/T-003](./modules/repo/T-003-checks-and-boundary.md)).
- Next.js Export lives in the React layer, because it writes React code.
- No agent unpublishes or deletes the earlier `@sgx4u/ui` 1.1.1. The Owner does that before the new package is published ([repo/T-009](./modules/repo/T-009-prepare-first-publish.md)).

<h3 id="d-003">🪶 D-003 · Our own runtime, with zero third-party runtime dependencies</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-06, accepted by the Owner: "decided by the owner on 6 December 2026" (old D-0003)

**Context.** Behavior, accessibility and agent support must not sit in someone else's release cycle, and Agent actions need a model of Components we control.

**Decision.** The library ships its own Behaviors, Components and Page document code. It does not depend at runtime on Radix, Base UI, React Aria, Zag, shadcn, Vercel UI SDK or any other UI library. Their public designs are studied for patterns and edge cases, and none of their code is copied in. React is a peer dependency of the React layer. Build-time tools (TypeScript, Tailwind CSS, Vitest) are allowed. Other `@sgx4u` packages may be used when they already own the behavior, such as `@sgx4u/contrast`, subject to [D-007](#d-007).

**Options.**

- **Our own runtime** — chosen.
- **Style a headless library (Radix, Base UI, React Aria or UI SDK) the way shadcn does** — rejected. Faster to ship, but puts behavior, accessibility and agent support in another release cycle.

**Consequences.**

- Keyboard, focus and ARIA edge cases are ours to find and fix. That is why Behaviors are few, shared, and tested against their Accessibility patterns.

<h3 id="d-004">➡️ D-004 · The Page document is the source of authored pages, and Export goes one way</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-06, accepted by the Owner: "decided by the owner on 6 December 2026" (old D-0004)

**Context.** An agent's edit should cost tokens in proportion to what it touches, and edits must address Nodes by stable identity.

**Decision.** A page built through the Agent tools or an editor is stored as a Page document: a tree of Nodes with stable Node ids. Code is produced from it by Export. Export goes one way, so exported code is never parsed back into a Page document. Custom code inside a page is a later capability, an opaque Node that exports as written.

**Options.**

- **Page document as the source, Export one way** — chosen.
- **Code as the source, with id attributes and codemods** — rejected. One artifact, but only for a restricted shape of JSX, and it still needs a parser to stay in step with hand edits.
- **Two-way sync between the Page document and exported code** — rejected for now. Arbitrary JSX cannot be mapped back reliably. Importing code would be its own later project.

**Consequences.**

- An agent's edit costs tokens in proportion to what it touches (an Outline plus Agent cards), not to the size of the page source.
- A developer who edits exported code owns that code from then on.

<h3 id="d-005">🔒 D-005 · Private and UNLICENSED for now, kept ready to go public</h3>

<img src="https://img.shields.io/badge/STATUS_-_SUPERSEDED-7c3aed?style=for-the-badge&labelColor=353535" alt="Status: superseded" /> decided 2026-12-06, accepted by the Owner: "decided by the owner on 6 December 2026. The GitHub repository was switched to private the same day" (old D-0007) · superseded by [D-009](#d-009)

**Context.** A public release cannot be taken back once people depend on it, so the Owner chose to wait, although public under MIT was recommended for reach and trust.

**Decision.** The repository and its packages are private, and every `package.json` says `"private": true` and `"license": "UNLICENSED"`. No license is chosen yet, and there is no date for that decision. The repository is still kept as if it will be public one day: no secrets, no links to private repositories or private products, no personal or business details in docs or code, and the standard community files ready to fill in.

**Options.**

- **Private and UNLICENSED, kept public-ready** — chosen.
- **Public under MIT from the start** — not chosen for now. It was the recommendation, for reach and trust.

**Consequences.**

- Nothing publishes to npm. Release tooling may exist, but stays switched off.
- Going public later is a visibility change plus a license file, with no clean-up of history needed, as long as this record is followed.
- Today `packages/typescript-config` still declares MIT and a public publish; [repo/T-002](./modules/repo/T-002-reshape-the-starter.md) fixes it.

<h3 id="d-006">📋 D-006 · The core is a package, and styled Components are copied in</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-06, accepted by the Owner: "decided by the owner on 6 December 2026" (old D-0008)

**Context.** A look should stay the developer's to change, but a behavior or accessibility fix must still reach code that already exists.

**Decision.** `@sgx4u/ui` and each Framework layer are versioned packages that hold the tested parts: Behaviors, the change pipeline, Definitions, the Page document and Operations. A developer's styled Components (markup and Recipe) are added to their project by Copy-in, through a command-line tool, so they own and can edit the look. Export writes the same copied-in source into the app it produces. The command-line tool comes after the first milestone, and its name is chosen when its spec is written ([Q-001](#open-questions)).

**Options.**

- **Core as a package, styled Components copied in** — chosen.
- **Everything as a package** — rejected. Updates are simple, but every style change needs a wrapper or an override, and exported apps would hide their own look behind a dependency.
- **Everything copied in, as in shadcn** — rejected. Developers own all of it, but behavior and accessibility fixes would never reach code already copied.

**Consequences.**

- A behavior or accessibility fix reaches every app through a package update. A look change stays the developer's.
- Copied-in source must stay thin: markup, Recipe and wiring only, with no behavior logic of its own.

<h3 id="d-007">⏳ D-007 · Work that needs unpublished toolkit packages waits for the toolkit</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-06, accepted by the Owner: "`@sgx4u/contrast` and `@sgx4u/tool-schema` are not installed until the `@sgx4u` toolkit is published. Steps that depend on them are deferred, not replaced with a copy of their code." (old pending-decisions.md, merged in PR #1)

**Context.** The toolkit is being finished and has not been published. Installing unpublished packages, or copying their code, would create a second source of truth.

**Decision.** Nothing that uses an unpublished toolkit package is built, installed or imitated. The steps wait, as tasks: the contrast gate ([ui-core/tokens/T-002](./modules/ui-core/tokens/T-002-contrast-gate.md)), provider tool formats ([ui-core/agent/T-002](./modules/ui-core/agent/T-002-tool-schema-formats.md)), Next.js Export ([ui-react/export/T-001](./modules/ui-react/export/T-001-nextjs-export-golden-tests.md)), the swap to the toolkit's config packages ([repo/T-006](./modules/repo/T-006-adopt-toolkit-packages.md)) and codemap ([repo/T-007](./modules/repo/T-007-adopt-codemap.md)). Until then the toolkit's conventions are copied by hand and listed in each task's Handoff.

**Options.**

- **Wait for the toolkit** — chosen.
- **Write stand-ins for the missing packages** — rejected. Two sources of truth, and the stand-in would outlive its purpose.

**Consequences.**

- The first milestone is buildable up to the Pricing Block without the toolkit; Export waits.
- Each waiting task starts only after the Owner says the toolkit is published.

<h3 id="d-008">🧪 D-008 · Focused unit tests now, public-entry tests when the library is ready</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-06, accepted by the Owner: "Tests through the four public entry-point seams wait until the UI library is ready. Focused unit tests while building a ticket are still required." (old pending-decisions.md, merged in PR #1)

**Context.** Tests written only through the public entries would be rewritten while the interfaces still move, but skipping tests until then would leave early work unproven.

**Decision.** Every task writes focused unit tests for the behavior it adds, and does not skip them. The suites that go only through the four public seams wait for [repo/T-008](./modules/repo/T-008-declare-library-ready.md): `@sgx4u/ui` entry ([ui-core/T-001](./modules/ui-core/T-001-public-entry-tests.md)), `@sgx4u/ui-react` entry ([ui-react/T-005](./modules/ui-react/T-005-public-entry-tests.md)), Export (golden tests inside its own task) and the Eval ([repo/eval/T-001](./modules/repo/eval/T-001-eval-against-code-baseline.md)).

**Options.**

- **Unit tests now, seam tests later** — chosen.
- **Seam tests from the start** — not chosen. Rewrites while interfaces move.

**Consequences.**

- Coverage thresholds are set once, in [repo/T-003](./modules/repo/T-003-checks-and-boundary.md).
- The seam suites are waiting tasks.

<h3 id="d-009">🌍 D-009 · A public repository under MIT, set up like the toolkit</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-11, accepted by the Owner: "The toolkit project is already a public package, so everybody will use it. We are going to do the same with the UI package as well." · supersedes [D-005](#d-005)

**Context.** The `@sgx4u` toolkit is a public repository under MIT, with CI, a release pipeline, security scans and community files. The UI library is meant for everybody in the same way, and the private and UNLICENSED state of D-005 kept it from that.

**Decision.** The repository goes public under the MIT license, the toolkit's license, and is set up the way the toolkit is: the same CI jobs, security scans, release workflow and branches (`develop`, `beta`, `production`, `release/**`), Changesets with the toolkit's changelog format, Dependabot, commit hooks, Prettier, and the same community files. The packages keep `"private": true` until [repo/T-009](./modules/repo/T-009-prepare-first-publish.md) makes the first publish on purpose, so the release workflow publishes nothing before then.

**Options.**

- **Public under MIT, set up like the toolkit** — chosen.
- **Stay private and UNLICENSED (D-005)** — superseded. It kept the library from the people it is for.

**Consequences.**

- Every `package.json` that declares a license says `"license": "MIT"`; `UNLICENSED` is gone.
- The rules D-005 set for a public-ready repository still hold: no secrets, no links to private repositories or private products, and no personal or business details beyond the author's name in the license.
- Changing the GitHub visibility, creating the `release` environment and the release GitHub App, and adding rulesets are the Owner's steps on GitHub; the files only prepare them.
- The toolkit's config packages are private and not published, so their settings stay copied by hand in `packages/config/` ([D-007](#d-007)).

<br />

<h2 id="open-questions">❓ Open questions</h2>

Repo-wide choices only the Owner can make, each with the default applied meanwhile. Agents never decide a product question: add it here or in the module README with the next `Q-` id, apply the safest default, say so in the pull request, and keep going.

- 🟠 **Q-001 — What is the copy-in command-line tool called?** Raised by [D-006](#d-006) on 2026-12-06. Default applied: it has no name and nothing is built; the name is chosen when its spec is written, after the first milestone.
- ✅ **Q-002 — Which license, and when does the repository go public?** Raised by [D-005](#d-005) on 2026-12-06. Answered by the Owner on 2026-12-11: public now, like the toolkit, under MIT; recorded in [D-009](#d-009). The first npm publish still waits for [repo/T-009](./modules/repo/T-009-prepare-first-publish.md).
- 🟠 **Q-003 — Is the core's folder `packages/ui-core` while its npm name is `@sgx4u/ui`?** Raised by this docs migration on 2026-12-10. The accepted [D-002](#d-002) says the core is `@sgx4u/ui` and rejects `@sgx4u/ui-core` as the npm name, but the request for this migration called the core `@sgx4u/ui-core`. Default applied: npm name `@sgx4u/ui` (D-002), folder and module `ui-core`, so ids and branches read `ui-core/…` and cannot be confused with the repository or the old public package. If the Owner wants `@sgx4u/ui-core` as the npm name, that supersedes D-002.
