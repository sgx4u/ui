# SGX4U UI

SGX4U UI is a UI library that people and AI agents both use. Each **Component** is defined once, and that one **Definition** is used two ways: developers write ordinary JSX, and agents and visual editors change a **Page document** through **Operations**. These are the words the docs, the code and the tickets use.

## The library

**Definition**:
The single, framework-free description of a **Component**: its **Parts**, **Props**, **Recipe**, **Accessibility pattern**, **Behaviors** and **Agent card**. Everything else about the Component is generated from it.
_Avoid_: spec, config, contract, manifest

**Component**:
A reusable piece of interface, such as a Button or a Dialog, that has one **Definition**.
_Avoid_: element, widget, primitive

**Block**:
A **Component** made of other Components, defined as a saved tree of **Nodes** that exposes its own **Props**, such as a Pricing section.
_Avoid_: section, module, template, composite

**Part**:
A named piece of a **Component**'s markup, such as a Dialog's trigger, content and close button, with its element and role.
_Avoid_: slot (when meaning markup), anatomy item, subcomponent

**Prop**:
One input of a **Component**, with a type, a default and whether it is required, as declared in its **Definition**.
_Avoid_: option, input, property control, attribute

**Variant**:
A **Prop** whose value picks one of a fixed set of looks, such as `outline` or `lg`.
_Avoid_: preset, style, flavour

**Recipe**:
The part of a **Definition** that maps **Variants** and state to class names that use **Tokens**. It decides how a Component looks and nothing else.
_Avoid_: styles, theme, cva

**Accessibility pattern**:
The WAI-ARIA Authoring Practices pattern a **Component** follows, with the roles, names, states and keys it requires.
_Avoid_: a11y config, ARIA spec

## Behavior

**Behavior**:
A framework-free unit of interaction, such as **Press**, **Dismiss** or **Focus trap**, written once and shared by every **Component** that needs it.
_Avoid_: hook, engine, controller, machine

**Press**:
The **Behavior** that turns a pointer press, a click, Enter or Space into one activation, and handles disabled and pending states.
_Avoid_: click handler, activation

**Dismiss**:
The **Behavior** that closes a layer on Escape, an outside press or focus leaving it, with only the topmost layer reacting.
_Avoid_: close-on-escape, click-away

**Focus trap**:
The **Behavior** that keeps focus inside a modal layer while it is open, and returns focus to the opener when it closes.
_Avoid_: focus lock

**Change**:
One state update that goes through the single change pipeline, carrying its **Origin**, which callbacks can see and cancel.
_Avoid_: event, mutation, update (for state)

**Origin**:
Who caused a **Change** or an **Operation**: `user`, `agent` or `editor`.
_Avoid_: source, actor, author

## Tokens and themes

**Token**:
A named design value, such as a colour, a radius or a space, stored in the DTCG format and turned into a CSS variable.
_Avoid_: variable (for the design value), design constant

**Theme**:
A set of **Token** values for one look, such as light or dark.
_Avoid_: mode, skin, palette

## Pages and operations

**Page document**:
A tree of **Nodes** that describes one page as data. Pages built by agents or visual editors are stored as Page documents, and code is generated from them.
_Avoid_: spec, page JSON, layout, tree (alone)

**Node**:
One placed **Component** in a **Page document**, with a **Node id**, a type, **Prop** values and children.
_Avoid_: element, instance, item

**Node id**:
The stable identifier of a **Node**. It never changes while the Node exists, including when it moves.
_Avoid_: key, ref, path

**Operation**:
One named change to a **Page document**: `add`, `update`, `move`, `remove` or `setStyle`. Operations are plain data.
_Avoid_: command, action, patch, edit

**Batch**:
A list of **Operations** applied together, either all or none.
_Avoid_: transaction, step list, changeset

**Result report**:
What applying a **Batch** returns: whether it applied, which **Nodes** and **Props** changed, any warnings, and the reason for a rejection.
_Avoid_: receipt, response, log

**Outline**:
A compact text view of a **Page document**: each **Node**'s id, type and key **Prop** values, without markup or styles.
_Avoid_: snapshot, summary, tree dump

**Agent card**:
A short, generated text description of one **Component**'s **Props** and children, given to an AI agent instead of the Component's source.
_Avoid_: manifest, docs, schema (for the text form)

**Agent tools**:
The tools an AI agent uses to work on a **Page document**: read the **Outline**, read **Agent cards** and apply a **Batch**.
_Avoid_: API, functions, MCP server

**Agent action**:
Something an agent may ask a running **Component** to do on a live page, such as `press` or `open`, declared in its **Definition**.
_Avoid_: method, command

## Outputs

**Framework layer**:
The package that renders **Definitions** in one UI framework. React is the first.
_Avoid_: adapter (in user-facing text), binding, wrapper

**Export**:
Turning a **Page document** into a runnable Next.js app: pages, the **Components** they use, and the **Theme** CSS. Export goes one way; a Page document is never rebuilt from exported code.
_Avoid_: compile, codegen, eject

**Copy-in**:
Adding a **Component**'s styled source to a developer's project as files they own, instead of importing it from a package.
_Avoid_: install (for source), vendor, eject

## Measuring

**Eval**:
A fixed set of edit prompts run against the **Agent tools** and against plain code editing of the same page, scored on first-try validity and tokens per edit.
_Avoid_: benchmark, test suite (for this)

**Code baseline**:
The plain code-editing side of an **Eval**: the agent reads and edits the exported page source.
_Avoid_: control, old way
