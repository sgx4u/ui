---
id: repo/eval
type: module
code: [evals/]
graph: []
updated: 2026-12-10
---

<div align="center">
<h1 align="center">📏 Eval 📏</h1>

<h3 align="center">One command that measures whether editing a page through the Agent tools beats editing its exported code.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/SUB--MODULE-16a34a?style=for-the-badge&labelColor=353535" alt="Sub-module" />
</p>
</div>

<br />

<h2 id="goal">🎯 Goal</h2>

1. The Owner can run one command that sends 20 fixed edit prompts to a model, once through the Agent tools and once as plain code editing of the exported page (the Code baseline).
2. It writes a report with per-prompt rows and medians: first-try validity, correctness against an expected Page document or file, and input and output tokens per edit.
3. The report states each target and whether it is met: at least 90% of edits valid on the first try, median input tokens at most 20% and output tokens at most 25% of the Code baseline, and the exported app building.

**Out of scope:** running the Eval in CI on every pull request (it runs on demand); any model API key.
**Done when:** the report meets the targets, or says plainly which target failed, and the scorer is tested offline with recorded responses.

<br />

<h2 id="code">🧩 Code</h2>

```text
evals/    planned; see Q-001. A private workspace folder, never published
```

<br />

<h2 id="rules">📏 Rules</h2>

- Both sides use the same model and settings. They run through Claude Max with the official `claude` CLI on the development box, never with an API key ([D-001](./README.md#d-001)). Never use `--bare`, and keep `ANTHROPIC_API_KEY` unset when running it.
- Nothing secret is logged, reported or committed.
- The starting page is the Pricing Block plus Buttons and a Dialog, and its exported code. The 20 prompts cover text edits, Variant and highlight changes, add, remove, move, setStyle, a multi-part edit, and two prompts that should be refused (an inaccessible change, an unknown Prop). Each has an expected Page document and an expected file.
- Invariants that apply here: I-14 → [product](../../../product.md#invariants).

<br />

<h2 id="decisions">⚖️ Decisions</h2>

Decisions only this module is affected by. A repo-wide decision goes in [`product.md`](../../../product.md#decisions). A decision the Owner already agreed to is written `accepted`, with the date and a short quote or source; only an undecided choice is written `proposed`. Only the Owner accepts.

<h3 id="d-001">🔐 D-001 · The Eval runs through Claude Max, not an API key</h3>

<img src="https://img.shields.io/badge/STATUS_-_ACCEPTED-16a34a?style=for-the-badge&labelColor=353535" alt="Status: accepted" /> decided 2026-12-06, accepted by the Owner: "It runs through Claude Max, using the official `claude` CLI on the development box. It does not use an API key." (old pending-decisions.md, merged in PR #1)

**Context.** The Eval needs a model. The Owner has a Claude Max subscription and does not want an API key in the project.

**Decision.** The Eval drives the official `claude` CLI through the Owner's Claude Max session. No API key is used, stored or logged.

**Options.**

- **Claude Max through the `claude` CLI** — chosen. No key to leak, and the cost is the subscription.
- **A provider API key** — rejected. A secret to protect, and metered cost.

**Consequences.**

- The Eval is run on demand by the Owner or by an agent on a box where `claude` is signed in; it cannot run in CI.
- The weekly usage limit of the subscription bounds how often it can run.

<br />

<h2 id="open-questions">❓ Open questions</h2>

- 🟠 **Q-001 — Where does the Eval code live?** Raised by this migration on 2026-12-10; the old ticket does not say. Default applied: a private workspace folder `evals/` that is never published, decided finally when [repo/eval/T-001](./T-001-eval-against-code-baseline.md) starts.

<br />

<h2 id="tasks">✅ Tasks</h2>

<!-- BEGIN GENERATED tasks: do not edit by hand, run `pnpm codemap` -->

> 🤖 Generated from the task files by `pnpm codemap`. Do not edit by hand.

| ID                                                       | Task                                                   | Depends on                                             | Status  |
| -------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------ | ------- |
| [repo/eval/T-001](./T-001-eval-against-code-baseline.md) | Eval against the Code baseline (waits for the library) | ui-core/agent/T-001, ui-react/export/T-001, repo/T-008 | ⬜ todo |

<!-- END GENERATED tasks -->

<br />

<h2 id="zoom">🔭 Zoom</h2>

- Up: [brain](../../../README.md) · [product](../../../product.md)
- Parent module: [`repo`](../README.md)
- Manual: [the manuals](../../../../project/README.md)
- Graph: the `dir:` node of this module's folder in `docs/graph/`, once [repo/T-007](../T-007-adopt-codemap.md) creates the graph
