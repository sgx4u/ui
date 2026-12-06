# 12: Eval against the Code baseline

**Deferred** until the UI library is ready, and Claude Max is set up. Do not start this ticket before then. It still depends on [08: Outline and Agent tools](./08-outline-and-agent-tools.md) and [11: Next.js Export with golden tests](./11-nextjs-export.md).

**What to build:** The owner can run one command that sends 20 fixed edit prompts to a model, once through the **Agent tools** and once as plain code editing of the exported page (the **Code baseline**). It writes a report of first-try validity, correctness and tokens per edit, and states whether the milestone targets are met.

Scope:
- A starting Page document (the Pricing Block plus Buttons and a Dialog) and its exported code.
- 20 prompts covering text edits, Variant and highlight changes, add, remove, move, setStyle, a multi-part edit, and two prompts that should be refused (an inaccessible change, an unknown Prop). Each has an expected Page document and an expected file.
- Both sides use the same model and settings, run through Claude Max with the official `claude` CLI on the development box, once that is set up. It does not use an API key. Nothing secret is logged or committed.
- A report with per-prompt rows and medians. The targets are: at least 90% valid on the first try, median input tokens at most 20% and output tokens at most 25% of the Code baseline, and the exported app building.

Out of scope: running the Eval in CI on every pull request (it is run on demand).

**Blocked by:** [08: Outline and Agent tools](./08-outline-and-agent-tools.md), [11: Next.js Export with golden tests](./11-nextjs-export.md), the UI library ready, and Claude Max set up.

**Tests:** The scorer is unit-tested with recorded model responses (no network), including a correct edit, a wrong edit and a refusal.

- [ ] One command runs both sides and writes the report.
- [ ] The scorer is tested offline with recorded responses.
- [ ] The report states each target and whether it is met.
- [ ] No key or secret appears in logs, reports or the repository.
