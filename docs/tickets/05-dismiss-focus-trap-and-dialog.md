# 05: Dismiss, Focus trap, and Dialog

**What to build:** A developer can use Dialog (trigger, content, title, description, close) that traps focus while open, closes on Escape or an outside press, returns focus to the trigger, and is named by its title. **Dismiss** and **Focus trap** are shared Behaviors that any later layered Component can reuse.

Scope:
- Dismiss: Escape, outside press and focus leaving, with a layer stack so only the topmost layer reacts.
- Focus trap: first focusable on open (or a chosen one), Tab and Shift+Tab wrap, focus returns on close (even if the opener moved), and the page behind is inert while modal.
- The Dialog Definition with its Parts, Props (open, default open, modal), the dialog Accessibility pattern (a title is required), and the Agent actions open and close.
- The styled Dialog, using the native dialog element when the platform has it, with Recipe classes from the earlier library as reference.
- Scroll lock while modal, and reduced motion respected.

Out of scope: popovers, menus, non-modal layers beyond what Dismiss needs for nesting.

**Blocked by:** [04: Button, from Definition to JSX](./04-button-end-to-end.md)

**Tests:** Focused unit tests, including in Chromium: Dismiss with nested layers (only the top closes), and the Focus trap cycle and focus return. Also the generated dialog conformance tests, a Dialog without a title reported, Escape closing it with the user Origin, and a cancelled close keeping it open. Tests through the `@sgx4u/ui` and `@sgx4u/ui-react` public entries wait until the UI library is ready.

- [ ] Dismiss and Focus trap are Behaviors defined once, with no Dialog-specific code inside them.
- [ ] Two nested Dialogs close one at a time, top first.
- [ ] Focus returns to the trigger after close.
- [ ] The generated dialog conformance tests pass, and a missing title is reported.
