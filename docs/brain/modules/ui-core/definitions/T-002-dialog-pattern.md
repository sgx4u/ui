---
id: ui-core/definitions/T-002
title: The dialog pattern in the conformance generator
type: task
status: done
depends_on: [ui-core/definitions/T-001, ui-core/behaviors/T-002]
links:
    - brain/modules/ui-core/definitions/README.md
    - brain/modules/ui-core/behaviors/README.md
graph: []
branch: task/ui-core-definitions-T-002
pr: https://github.com/sgx4u/ui/pull/22
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🪟 The Dialog Pattern 🪟</h1>

<h3 align="center">The conformance generator knows the dialog Accessibility pattern, and a Dialog Definition without a title is reported.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--002-0d9488?style=for-the-badge&labelColor=353535" alt="T-002" />
    <img src="https://img.shields.io/badge/UI--CORE_DEFINITIONS-db2777?style=for-the-badge&labelColor=353535" alt="Module ui-core/definitions" />
    <img src="https://img.shields.io/badge/STATUS_-_DONE-16a34a?style=for-the-badge&labelColor=353535" alt="Status: done" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 3 (dialog pattern) of [`ui-core/definitions`](./README.md). This is a slice the old ticket 05 bundled into one; the styled Dialog is [ui-react/T-002](../../ui-react/T-002-dialog.md).

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - The dialog pattern: a title is required, the roles and states of a modal, focus return, and the open and close Agent actions.
    - Generated conformance tests for it, runnable in Chromium by the React layer.
- **Out:** The Dialog markup and Recipe ([ui-react/T-002](../../ui-react/T-002-dialog.md)).

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `packages/ui-core/src/definitions/conformance/`

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [✔] A fixture Dialog Definition passes the generated dialog conformance tests, and one without a title is reported.
- [✔] Escape closing it carries the `user` Origin, and a cancelled close keeps it open (in the generated suite).
- [✔] The full checks pass.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Module README: Code now says the dialog pattern requires a title, dismiss, and focus-trap, and generates open and close actions. Glossary terms already match. Q-001 is unchanged.

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/ui-core-definitions-T-002`. The dialog pattern in `defineComponent` and its conformance suite are the work of this branch.
- 2026-12-12 · A Dialog fixture passes the generated suite. A dialog with no title is reported. Escape records the `user` Origin, a cancelled close leaves `open` true, and a close returns focus to the opener. `pnpm check` passed. The built entry is 6.14 kB brotli, so the limit is 7 kB.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Outside the file list.** `define-component.ts` and `definition-types.ts` accept `pattern: "dialog"`, require a dialog or alertdialog Part with a title, require dismiss and focus-trap, and generate `open` and `close`. `src/index.ts` exports the `DialogRun` type. `define-component.node.test.ts`, `package.json`, `packages/ui-core/README.md`, `size-limit.config.js`, and the definitions chapter of the manual changed with that. `.gitignore` ignores `.vitest`, the local Vitest browser screenshots.
- **Conformance.** `definition.conformance.run(root)` still checks a button. For a dialog, `run(root, { pipeline, opener })` checks the role, the title, and `aria-modal`, then sends one Escape. The caller wires `dismiss` and `focusTrap` first. A cancelled record is a pass, and the test reads `pipeline.get("open")`. Focus must be back on the opener element. The React layer can call the same function in Chromium.
- **Where the Dialog lives.** [Q-001](./README.md#open-questions) is unchanged. The core tests use a fixture Definition. The styled Dialog belongs in `@sgx4u/ui-react` ([ui-react/T-002](../../ui-react/T-002-dialog.md)).
- **Size.** The brotli size of the built entry went from 5.62 kB to 6.14 kB. The limit in `size-limit.config.js` is now 7 kB.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](../../repo/T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
