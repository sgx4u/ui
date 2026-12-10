---
id: ui-react/T-001
title: The React layer minimum and the styled Button
type: task
status: todo
depends_on: [ui-core/definitions/T-001, ui-core/tokens/T-001]
links:
    - brain/modules/ui-react/README.md
    - brain/modules/ui-core/definitions/README.md
    - brain/product.md
graph: []
branch: null
pr: null
created: 2026-12-06
updated: 2026-12-10
---

<div align="center">
<h1 align="center">🔘 The React Layer and the Button 🔘</h1>

<h3 align="center">A developer can write `<Button variant="outline" size="lg" onPress={save}>Save</Button>` with typed Props, and it behaves through Press and looks right in both Themes.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--001-0d9488?style=for-the-badge&labelColor=353535" alt="T-001" />
    <img src="https://img.shields.io/badge/UI--REACT-2563eb?style=for-the-badge&labelColor=353535" alt="Module ui-react" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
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

- [ ] Button's Props are typed in JSX, and a wrong Variant value fails typecheck.
- [ ] The generated button conformance tests pass in Chromium, and a Button with no accessible name is reported.
- [ ] `asChild` keeps Press, and the server render has the right attributes.
- [ ] The generated schema and Agent card for Button match the Definition.
- [ ] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [ ] Manual chapter for `@sgx4u/ui-react`: first steps
- [ ] Glossary: Framework layer

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

Not started yet.
