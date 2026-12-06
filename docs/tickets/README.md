# Tickets for spec 0001

These tickets build [spec 0001](../specs/0001-first-milestone-one-definition-two-ways.md), the first milestone. They are numbered in dependency order, and each names the tickets that block it. A ticket with no blockers can start now, unless it is marked deferred. Each is sized for one fresh session, under about 150,000 tokens, and ends with its tests and every repository check green. The words are defined in [GLOSSARY.md](../../GLOSSARY.md).

Tickets 02 and 03 can run side by side after 01. Do not raise or lower a coverage threshold outside ticket 01.

While a ticket is being built, write focused unit tests for the behavior it adds. Tests through the four public entry-point seams in the spec wait until the UI library is ready; they are not part of tickets 01 to 10.

| #   | Ticket | Blocked by | Notes |
| --- | --- | --- | --- |
| 01  | [Repository and quality tooling](./01-repository-and-quality-tooling.md) | None | Starts from the Turborepo starter already on `develop`. |
| 02  | [Tokens and Themes](./02-tokens-and-themes.md) | 01 | Contrast checks with `@sgx4u/contrast` are a deferred sub-step, unblocked when the toolkit is published. |
| 03  | [Behaviors, the change pipeline, and Press](./03-behaviors-and-press.md) | 01 | |
| 04  | [Button, from Definition to JSX](./04-button-end-to-end.md) | 02, 03 | |
| 05  | [Dismiss, Focus trap, and Dialog](./05-dismiss-focus-trap-and-dialog.md) | 04 | |
| 06  | [Page document with add, update and remove](./06-page-document-add-update-remove.md) | 04 | |
| 07  | [move, setStyle, and undo and redo](./07-move-set-style-and-undo.md) | 06 | |
| 08  | [Outline and Agent tools](./08-outline-and-agent-tools.md) | 07 | Provider-specific tool formats with `@sgx4u/tool-schema` are a deferred sub-step, unblocked when the toolkit is published. |
| 09  | [Rendering a Page document in React](./09-react-renderer.md) | 05, 07 | |
| 10  | [The Pricing Block](./10-pricing-block.md) | 08, 09 | Last ticket that can be built before the deferred work. |
| 11  | [Next.js Export with golden tests](./11-nextjs-export.md) | 10, and the toolkit published | Deferred until the toolkit is published. |
| 12  | [Eval against the Code baseline](./12-eval-against-code-editing.md) | 08, 11, the UI library ready, and Claude Max set up | Deferred until the UI library is ready. Runs through Claude Max, not an API key. |
