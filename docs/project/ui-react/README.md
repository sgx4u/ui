<div align="center">
<h1 align="center">📘 The React Manual 📘</h1>

<h3 align="center">Everything a newcomer needs to understand and use `@sgx4u/ui-react`, in the order to read it.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/START_HERE-2563eb?style=for-the-badge&labelColor=353535" alt="Start here" />
    <img src="https://img.shields.io/badge/FOUR_CHAPTERS-16a34a?style=for-the-badge&labelColor=353535" alt="Four chapters" />
</p>
</div>

<br />

> [!NOTE]
> **Four chapters so far.** `Button` is ordinary JSX, with Press behind it. `Dialog` is a native dialog with Dismiss and Focus trap behind it. `renderPage` turns a Page document into those same Components. The Pricing Block is one section Node whose tiers are child Nodes. Number the chapters `01-….md`, `02-….md` without gaps and list each one below, in reading order.
> The agent-facing description of the same package is the module [`ui-react`](../../brain/modules/ui-react/README.md).

<br />

<h2 id="reading-order">🎋 Reading order</h2>

1. [Button](./01-button.md) — `<Button variant="outline" size="lg" onPress={save}>Save</Button>`, including `asChild` and the server render.
2. [Dialog](./02-dialog.md) — `<Dialog title="Confirm">`, including nested dialogs, Escape, and the server render.
3. [A page](./03-page.md) — `renderPage(document, registry)`, including undo, an unknown type, and the server render.
4. [The Pricing Block](./04-pricing.md) — one `PricingSection` and its `PricingTier` children, including the documented Outline, the example edit, and both Themes.

<br />

<h2 id="after-the-manual">🔭 After the manual</h2>

- Back to [the manuals](../README.md).
- The [glossary](../../glossary.md) defines every word with a special meaning.
- The [brain](../../brain/README.md#next-up) shows what is being built now and what comes next.
