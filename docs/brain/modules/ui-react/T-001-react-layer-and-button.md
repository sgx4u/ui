---
id: ui-react/T-001
title: The React layer minimum and the styled Button
type: task
status: done
depends_on: [ui-core/definitions/T-001, ui-core/tokens/T-001]
links:
    - brain/modules/ui-react/README.md
    - brain/modules/ui-core/definitions/README.md
    - brain/product.md
graph: []
branch: task/ui-react-T-001
pr: https://github.com/sgx4u/ui/pull/27
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🔘 The React Layer and the Button 🔘</h1>

<h3 align="center">A developer can write `<Button variant="outline" size="lg" onPress={save}>Save</Button>` with typed Props, and it behaves through Press and looks right in both Themes.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--REACT-2563eb?style=for-the-badge&labelColor=353535" alt="Module ui-react" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 1 of [`ui-react`](./README.md). This is the React half of the old ticket 04.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - The React layer's minimum: render a Definition's Parts with the Behavior attributes and listeners, `asChild`, and server rendering.
    - The styled Button: primary, outline, ghost and sizes, with Recipe classes taken from the earlier library's Button as reference, and its Definition (see definitions Q-001).
    - Run the generated button conformance suite in Chromium.
- **Out:** Dialog ([ui-react/T-002](./T-002-dialog.md)); Page documents; Export.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-react/src/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [✔] Button's Props are typed in JSX, and a wrong Variant value fails typecheck.
- [✔] The generated button conformance tests pass in Chromium, and a Button with no accessible name is reported.
- [✔] `asChild` keeps Press, and the server render has the right attributes.
- [✔] The generated schema and Agent card for Button match the Definition.
- [✔] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Manual chapter for `@sgx4u/ui-react`: first steps, [Button](../../../project/ui-react/01-button.md).
- [✔] Glossary: Framework layer now says it renders Parts with Behavior attributes and listeners, and that the React layer includes the styled Button.

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-react-T-001`. The React layer's minimum and the styled Button are the work of this branch.
- 2026-12-12 · `Button` renders through Press. `asChild` keeps Press on the child. The server markup has the Recipe classes and the Press attributes. The generated schema and Agent card match the committed fixture. A Variant of `"link"` fails typecheck. The button conformance suite passes in Chromium, and a nameless Button is reported. `pnpm check` passed. The built entry is 5.53 kB brotli, including the `@sgx4u/ui` code it imports, so the limit is 6 kB.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Outside the file list.** `package.json` depends on `@sgx4u/ui` and on `@types/react` and `@types/react-dom` for typecheck. Those type packages are in the pnpm catalog. `exports.test.mjs` expects `Button` and `buttonDefinition`, and `@sgx4u/ui` as the only runtime dependency. React stays a peer. `vitest.config.ts` covers `tsx` as well as `ts`. `size-limit.config.js`, `packages/ui-react/README.md`, `pnpm-lock.yaml`, and `pnpm-workspace.yaml` changed with that. The manual gained [chapter 1](../../../project/ui-react/01-button.md). The React manual index and the project reading list point at it.
- **What Button is.** The Definition lives beside the component, in `@sgx4u/ui-react`, which is the default in definitions Q-001. Children are the accessible name. `label` is that name when there are no children. Recipe classes use the theme tokens `primary`, `primary-foreground`, and `border`, so light and dark follow `packages/ui-core/styles/globals.css`.
- **Layer.** `renderPart` maps a Behavior's attributes and listeners onto an element. `asChild` clones one child element. A text child or a fragment stays on the `<button>`.
- **Size.** The brotli size of the built entry, with the `@sgx4u/ui` code it imports, is 5.53 kB. The previous limit was 1 kB, for an empty entry. The limit is now 6 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
