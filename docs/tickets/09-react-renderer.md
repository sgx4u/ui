# 09: Rendering a Page document in React

**What to build:** A developer can render a **Page document** with the React layer and get the same markup as the equivalent hand-written JSX, using the same Button and Dialog Components.

Scope:
- A renderer from a Page document and its Definitions to React elements, supporting server rendering.
- Each Node's id is available to the host as a data attribute, so an editor can map clicks to Nodes.
- An unknown type renders a visible placeholder and reports it, instead of throwing.
- A rerender after a Batch updates only the changed Nodes.

Out of scope: an editor interface, Blocks (ticket 10).

**Blocked by:** [05: Dismiss, Focus trap, and Dialog](./05-dismiss-focus-trap-and-dialog.md), [07: move, setStyle, and undo and redo](./07-move-set-style-and-undo.md)

**Tests:** Focused unit tests, including in Chromium: fixed Page documents render the same markup as the hand-written JSX fixtures, Dialog still passes its conformance tests when rendered from a document, and an unknown type shows the placeholder. Tests through the `@sgx4u/ui-react` public entry wait until the UI library is ready.

- [ ] Rendered and hand-written markup match for the fixture pages.
- [ ] Node ids are exposed as data attributes.
- [ ] Undo after a Batch rerenders the earlier page.
- [ ] Server rendering of a document works.
