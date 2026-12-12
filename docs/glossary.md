<div align="center">
<h1 align="center">📝 Glossary 📝</h1>

<h3 align="center">The words this project uses, and exactly what each one means.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/WORDS-0891b2?style=for-the-badge&labelColor=353535" alt="Words" />
    <img src="https://img.shields.io/badge/MEANINGS-db2777?style=for-the-badge&labelColor=353535" alt="Meanings" />
</p>
</div>

<br />

> [!NOTE]
> **How to use this file:** list every word that has a precise meaning in the project, alphabetically, in one or two sentences each. Use the words exactly as written here in code, docs, tasks and pull requests; where a line says "Not:", those words are avoided. When a task introduces a new word, it adds the word here in the same pull request.

<br />

<h2 id="product-words">📦 Product words</h2>

- **Accessibility pattern** — The WAI-ARIA Authoring Practices pattern a Component follows, with the roles, names, states and keys it requires. Not: a11y config, ARIA spec.
- **Agent action** — Something an agent may ask a running Component to do on a live page, such as `press` or `open`, declared in its Definition. The live-page bridge that calls it is a later spec. Not: method, command.
- **Agent card** — A short, generated one-line text description of one Component's Props and children, given to an AI agent instead of the Component's source. Props are listed in the same order as the Outline. For example `PricingTier: props name:text price:text period:text cta:text features:text[] highlighted:bool`. Not: manifest, docs, schema (for the text form).
- **Agent tools** — The three tools an AI agent uses to work on a Page document: `read_outline`, `read_cards`, and `apply_batch`. Not: API, functions, MCP server.
- **Batch** — A list of Operations applied together, either all or none. Not: transaction, step list, changeset.
- **Behavior** — A framework-free unit of interaction, such as Press, Dismiss or Focus trap, written once and shared by every Component that needs it. See [ui-core/behaviors](./brain/modules/ui-core/behaviors/README.md). Not: hook, engine, controller, machine.
- **Block** — A Component made of other Components, defined as a saved tree of Nodes that exposes its own Props, such as the Pricing section. Inner Nodes change only through the Props the Block exposes. Not: section, module, template, composite.
- **Change** — One state update that goes through the single change pipeline, carrying its Origin, which callbacks can see and cancel. A value identical to the current one is not a Change. Not: event, mutation, update (for state).
- **Code baseline** — The plain code-editing side of the Eval: the agent reads and edits the exported page source. Not: control, old way.
- **Component** — A reusable piece of interface, such as a Button or a Dialog, that has one Definition. Not: element, widget, primitive.
- **Conformance test** — A test generated from a Definition's Accessibility pattern that checks roles, names, states, keys, focus return and server render.
- **Copy-in** — Adding a Component's styled source to a developer's project as files they own, instead of importing it from a package. The command-line tool for it comes after the first milestone and has no name yet. Not: install (for source), vendor, eject.
- **Core** — `@sgx4u/ui`: the framework-free package, in the folder `packages/ui-core` and the module [`ui-core`](./brain/modules/ui-core/README.md). Not the old public `@sgx4u/ui` 1.1.1 on npm, which the Owner will delete. See [Q-003](./brain/product.md#open-questions).
- **Definition** — The single, framework-free description of a Component: its Parts, Props, Recipe, Accessibility pattern, Behaviors and Agent card. Everything else about the Component is generated from it. Not: spec, config, contract, manifest.
- **Dismiss** — The Behavior that closes a layer on Escape, an outside press or focus leaving it, with only the topmost layer reacting. Not: close-on-escape, click-away.
- **Eval** — A fixed set of 20 edit prompts run against the Agent tools and against plain code editing of the same page, scored on first-try validity and tokens per edit. See [repo/eval](./brain/modules/repo/eval/README.md). Not: benchmark, test suite (for this).
- **Export** — Turning a Page document into a runnable Next.js app: pages, the Components they use, and the Theme CSS. Export goes one way; a Page document is never rebuilt from exported code. Not: compile, codegen, eject.
- **Focus trap** — The Behavior that keeps focus inside a modal layer while it is open, and returns focus to the opener when it closes. Not: focus lock.
- **Framework layer** — The package that renders Definitions in one UI framework. It puts each Part on the page with the Behavior's attributes and listeners. React (`@sgx4u/ui-react`) is the first, and it includes the styled Button, Dialog, and Pricing Block, plus `renderPage`. Not: adapter (in user-facing text), binding, wrapper.
- **Golden test** — A test that compares generated files with committed files byte for byte. Export uses them.
- **Library ready** — The state declared by [repo/T-008](./brain/modules/repo/T-008-declare-library-ready.md): the first milestone's buildable stories pass, the manuals tell the truth, and the Owner has said "ready". It unlocks the public-entry tests and the Eval.
- **Node** — One placed Component in a Page document, with a Node id, a type, Prop values and children. Not: element, instance, item.
- **Node id** — The stable identifier of a Node. It never changes while the Node exists, including when it moves. Not: key, ref, path.
- **Operation** — One named change to a Page document: `add`, `update`, `move`, `remove` or `setStyle`. Operations are plain data. Not: command, action, patch, edit.
- **Origin** — Who caused a Change, an Operation, or a recorded Batch: `user`, `agent` or `editor`. A history entry keeps that Origin. Not: source, actor, author.
- **Outline** — A compact text view of a Page document. Each Node is one line, indented one space per depth, with its id, type and key Prop values, and never markup or styles. Not: snapshot, summary, tree dump.
- **Page document** — A tree of Nodes that describes one page as data. Pages built by agents or visual editors are stored as Page documents, and code is generated from them. Not: spec, page JSON, layout, tree (alone).
- **Part** — A named piece of a Component's markup, such as a Dialog's trigger, content and close button, with its element and role. Not: slot (when meaning markup), anatomy item, subcomponent.
- **Press** — The Behavior that turns a pointer press, a click, Enter or Space into one activation, and handles disabled and pending states. Not: click handler, activation.
- **Prop** — One input of a Component, with a type, a default and whether it is required, as declared in its Definition. Not: option, input, property control, attribute.
- **Public entry** — The one module a package exports from (`index.ts`). Tests that go only through it are the seam tests of the first milestone.
- **Recipe** — The part of a Definition that maps Variants and state to class names that use Tokens. It decides how a Component looks and nothing else. Not: styles, theme, cva.
- **Result report** — What applying a Batch returns: whether it applied, which Nodes and Props changed, any warnings, and the reason for a rejection. Not: receipt, response, log.
- **Starter** — The Turborepo project the repository began as: two Next.js apps and the packages `@repo/ui`, `@repo/eslint-config` and `@repo/typescript-config`. The Owner removed its apps and packages on 2026-12-11; the presets in `packages/config` were rebuilt for this library.
- **Theme** — A set of Token values for one look, such as light or dark. Not: mode, skin, palette.
- **Token** — A named design value, such as a colour, a radius or a space, stored in the DTCG format and turned into a CSS variable. Not: variable (for the design value), design constant.
- **Toolkit** — The `@sgx4u` toolkit repository of small typed packages, including `@sgx4u/contrast`, `@sgx4u/tool-schema` and `@sgx4u/codemap`. Its packages are not installed here until it is published.
- **Variant** — A Prop whose value picks one of a fixed set of looks, such as `outline` or `lg`. Not: preset, style, flavour.
- **Waiting task** — A task whose title says "waits for …" and whose file opens with a warning: it depends on something outside the repository, such as the published toolkit, the ready library or an Owner decision. The next-task rule skips it until the Owner lifts the wait.

<br />

<h2 id="docs-words">🧭 Docs and workflow words</h2>

- **Owner** — the person who makes product decisions and merges pull requests. Agents never decide for the Owner.
- **Module** — one area of the product, as a folder under `brain/modules/` with a README and its task files. In a single-package repo, modules are the app's own areas; in a monorepo, each package is a top-level module. See [Which layout?](./GUIDE.md#which-layout).
- **Sub-module** — a module nested inside another module's folder, listed in the parent's README. It has the same shape as a module.
- **Module path** — a module's id: its folder names under `brain/modules/` joined with `/`, such as `bookmarks/tags`.
- **Task** — one small piece of work, sized for one session of a medium agent, as a `T-nnn-<slug>.md` file in its module's folder. Its id is `<module path>/T-nnn`. A module's task list is its plan.
- **Ready task** — a task with status `todo` whose `depends_on` tasks are all `done`.
- **Next task** — the Ready task with the lowest number in the first module, in the order the guide lists them, that has one, unless the Owner names a different one. See [the next-task rule](./brain/README.md#next-task-rule).
- **In flight** — a task that has a `task/<module>-T-nnn` branch or an open pull request. In progress means the branch exists with no pull request yet; in review means the pull request is open. See [`AGENTS.md`](../AGENTS.md).
- **Generated block** — the **Next up** list or a module's task table, written by `pnpm codemap` (once repo/T-007 adopts it) between `BEGIN GENERATED` and `END GENERATED` markers. Never edited by hand. See [Generated blocks](./GUIDE.md#generated-blocks).
- **Invariant** — a rule no change may break, listed in [`product.md`](./brain/product.md#invariants) with the decision or module that owns it.
- **Public-safe** — safe to publish: free of secrets and of anything sensitive. Every doc must be, because docs are committed in public repos too. See [Public-safe docs](./GUIDE.md#public-safe-docs).
- **Graph node** — one project, package, folder, file, function or component in the code graph (`docs/graph/`), named by a stable id such as `src/bookmarks/bookmarks.service.ts#BookmarksService.create`.
- **Full checks** — `pnpm check`, which chains `pnpm lint` (with the Prettier check), `pnpm typecheck`, `pnpm test` and the package checks, plus `pnpm codemap` from [repo/T-007](./brain/modules/repo/T-007-adopt-codemap.md). A task's acceptance line "the full checks pass" means all of those that exist. See [`AGENTS.md`](../AGENTS.md#commands).
