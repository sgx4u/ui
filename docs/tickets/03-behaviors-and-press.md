# 03: Behaviors, the change pipeline, and Press

**What to build:** A Component author can define a **Behavior** with `defineBehavior`, and every state update goes through one change pipeline that carries its **Origin** and can be cancelled. **Press** is the first Behavior: a click, a touch, Enter and Space become one activation, with disabled and pending (async) states.

Scope:
- `defineBehavior`, declaring what state it reads and which Changes it makes, and returning attributes and listeners for a Part.
- The change pipeline: `user`, `agent` or `editor` Origin, callbacks that can cancel, and an identical value that is not a Change.
- Press: Enter on keydown, Space on keyup, no double activation for a native button, keyboard activation for a non-button element, disabled and focusable-when-disabled, pending while an async handler runs, and a polite busy announcement after one second.
- Attributes only during server rendering.

Out of scope: Dismiss and Focus trap (ticket 05), any Component.

**Blocked by:** [01: Repository and quality tooling](./01-repository-and-quality-tooling.md)

**Tests:** Focused unit tests, including in Chromium browser mode on plain elements: each input path activates once, disabled blocks activation, pending blocks a second press, and a cancelled Change leaves state unchanged and records the Origin. Tests through the `@sgx4u/ui` public entry wait until the UI library is ready.

- [ ] `defineBehavior` returns attributes and listeners, and does no work at import.
- [ ] Every Change carries its Origin, and a callback can cancel it.
- [ ] Press activates exactly once for click, touch, Enter and Space, on a native button and on a non-button element.
- [ ] Disabled, focusable-when-disabled and pending behave as described, with the busy announcement.
