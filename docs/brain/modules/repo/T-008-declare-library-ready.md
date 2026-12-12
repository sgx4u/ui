---
id: repo/T-008
title: Declare the library ready
type: task
status: todo
depends_on: [repo/T-004, ui-react/T-004]
links:
    - brain/modules/repo/README.md
    - brain/product.md
graph: []
branch: task/repo-T-008
pr: https://github.com/sgx4u/ui/pull/31
created: 2026-12-06
updated: 2026-12-12
---

<div align="center">
<h1 align="center">🏁 Declare the Library Ready 🏁</h1>

<h3 align="center">A review proves the first milestone's buildable stories work end to end and the manuals tell the truth, so the deferred tests and the Eval may start.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/T--008-0d9488?style=for-the-badge&labelColor=353535" alt="T-008" />
    <img src="https://img.shields.io/badge/REPO-ea580c?style=for-the-badge&labelColor=353535" alt="Module repo" />
    <img src="https://img.shields.io/badge/STATUS_-_TODO-6b7280?style=for-the-badge&labelColor=353535" alt="Status: todo" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

Goal 7 of the [repo module](./README.md). The old plan deferred the public-entry tests and the Eval until "the UI library is ready" without saying who declares it; this gate does.

<br />

<h2 id="scope">📦 Scope</h2>

- **In:**
    - Trace stories 1 to 4 and 6 to 15 of the first milestone (listed in [product.md](../../product.md#first-milestone)) to the tests that prove them. Stories 5, 16 and 17 wait for the toolkit and the Eval.
    - Run the full checks on a clean checkout, including Chromium.
    - Make sure the manual chapters of both packages describe what shipped, and the glossary matches the code.
    - List every `todo` task of the packages and say why it is not needed for "ready".
    - The Owner reads the report in the pull request and says "ready". Record the quote on the Progress line.
- **Out:** Fixing gaps it finds: each becomes a new task in the right module.

<br />

<h2 id="files">📁 Files</h2>

Paths this task is expected to create or change (planned; the folders do not exist yet unless noted). Anything outside this list needs a line in **Handoff**.

- `docs/` only, plus any test that the trace shows missing is a new task

<br />

<h2 id="acceptance">☑️ Acceptance</h2>

Tick each box only when a test or check proves it.

Tick a done item as `- [✔]` (U+2714, a heavy check mark), and leave an open one as `- [ ]`. Never write `- [x]` or `- [X]`.

- [✔] Every buildable story maps to a named passing test.
- [✔] The full checks pass on a clean checkout.
- [ ] The Owner has said the library is ready, quoted in Progress.

<br />

<h2 id="docs-to-update">📝 Docs to update</h2>

- [✔] Manuals of both packages
- [✔] Module READMEs: **Done when**

<br />

<h2 id="progress">📈 Progress</h2>

Newest last.

- 2026-12-12 · Started on `task/repo-T-008`. This gate traces the buildable stories and corrects the manuals that still described an empty library.
- 2026-12-12 · Stories 1 to 4 and 6 to 15 each map to a named test, listed in the Handoff. `pnpm check` passed on this branch. The Owner has not yet said the library is ready, so that acceptance stays open.

<br />

<h2 id="handoff">🤝 Handoff</h2>

- **Story 1.** `button.types.node.test.ts` “outline is a Button variant” builds `<Button variant="outline" size="lg">Save</Button>` and rejects a variant the type does not allow. `button.browser.test.ts` “Press runs from a click, and asChild keeps it on the child” passes `onPress`.
- **Story 2.** `press.browser.test.ts` “Press activates once for click, touch, Enter, and Space”, “disabled blocks activation, including when the Part stays focusable”, and “pending blocks a second press and announces after one second”.
- **Story 3.** `packages/ui-core/src/behaviors/focus-trap.browser.test.ts` “Tab wraps inside the top layer and skips what cannot be tabbed to”. `dismiss.browser.test.ts` “an outside press or focus leaving closes only the top layer” and “only the top layer closes, one Escape at a time”. `packages/ui-react/src/dialog/dialog.browser.test.ts` “Escape uses the user Origin, a cancelled close stays open, and focus returns” and “a titled dialog passes conformance, and a missing title is reported”.
- **Story 4.** `compile-tokens.node.test.ts` “the default Token file compiles to light, dark, and @theme inline”.
- **Story 6.** `define-component.node.test.ts` “a Button Definition matches the committed schema and Agent card”. Conformance is `packages/ui-core/src/definitions/conformance/button.browser.test.ts` “a Button with no accessible name is reported” and `conformance/dialog.browser.test.ts` “a titled modal dialog passes, including one inside a wrapper”. Export is story 16, which still waits.
- **Story 7.** `define-behavior.node.test.ts` “defineBehavior declares reads and changes and returns attributes only on the server”. Button reuses Press in the story 2 browser test. Dialog reuses Dismiss and Focus trap in the story 3 tests.
- **Story 8.** `agent.node.test.ts` “the Pricing Outline matches the documented lines”. That Outline is 57 tokens. The longer page in “a scripted call highlights Team instead of Pro” is 80.
- **Story 9.** `agent.node.test.ts` “Agent cards are the generated card, plus an index”. The PricingTier card is the documented line.
- **Story 10.** `batch.node.test.ts` “add, update and remove report the Nodes and Props they changed” applies those three in one Batch. `history.node.test.ts` “move keeps ids, rejects a cycle, and uses the index after removal” and “setStyle accepts Token names on allowed keys and rejects the rest”.
- **Story 11.** `batch.node.test.ts` “an invalid Operation at any index leaves the document unchanged”.
- **Story 12.** `batch.node.test.ts` “a Button with no label and a nested Button are rejected”.
- **Story 13.** `history.node.test.ts` “undo and redo restore every Batch, keep Origin, and drop redo” and “undo can be limited to one Origin”.
- **Story 14.** `pricing.node.test.ts` “the documented Outline, Agent card, edit and rejection match” and “inner Nodes cannot be changed except through exposed Props”.
- **Story 15.** `render-page.node.test.ts` “a page matches the hand-written Button and Dialog”. The Pricing Block uses the same renderer in “the Block renders through the page renderer in both Themes”.
- **Stories left waiting.** 5 is [ui-core/tokens/T-002](../ui-core/tokens/T-002-contrast-gate.md) (toolkit). 16 is [ui-react/export/T-001](../ui-react/export/T-001-nextjs-export-golden-tests.md) (toolkit). 17 is [repo/eval/T-001](./eval/T-001-eval-against-code-baseline.md) (this declaration, and Export).
- **Other todo tasks, and why ready does not need them.** [repo/T-006](./T-006-adopt-toolkit-packages.md) and [repo/T-007](./T-007-adopt-codemap.md) swap in published toolkit packages. [repo/T-009](./T-009-prepare-first-publish.md) is the first npm publish and waits for the Owner. [ui-core/agent/T-002](../ui-core/agent/T-002-tool-schema-formats.md) adds provider tool formats after the toolkit. [ui-core/T-001](../ui-core/T-001-public-entry-tests.md) and [ui-react/T-005](../ui-react/T-005-public-entry-tests.md) are the public-entry tests this gate unlocks.
- **Manuals.** The core manual’s five chapters and the React manual’s four chapters already describe what shipped. The repository manual, `product.md` “Where it stands”, the glossary’s Framework layer line, and the `ui-core` and `repo` code trees still said the packages were empty. Those lines now match the code. Each module’s **Done when** already names the work that is still waiting, so those lines were left as written.
- **Generated blocks.** `pnpm codemap` does not exist yet ([repo/T-007](./T-007-adopt-codemap.md)). The **Next up** list and the task tables were left as they are.
- **Still open.** The Owner reads this report and says the library is ready. That sentence is quoted on the Progress line, and only then is this task `done`.
