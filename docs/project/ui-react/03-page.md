<div align="center">
<h1 align="center">🖼️ A Page 🖼️</h1>

<h3 align="center">The same Button and Dialog, drawn from a Page document, including on the server.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_3-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 3" />
    <img src="https://img.shields.io/badge/UI--REACT-db2777?style=for-the-badge&labelColor=353535" alt="React" />
</p>
</div>

<br />

<h2 id="one-render">🖼️ One render</h2>

`renderPage` takes a Page document and a registry. The registry maps each Node type to the Component you would have written by hand:

```tsx
const registry = {
    Button(props) {
        return <Button {...props} />;
    },
    Dialog(props) {
        return <Dialog {...props} />;
    },
};

const { element, unknown } = renderPage(document, registry);
```

The markup matches that hand-written JSX. Each Node is wrapped so its id is available as `data-ui-node`. An editor can map a click to a Node from that attribute. On the server, `renderToStaticMarkup(element)` is the same tree: the Recipe classes, the title, and, when a Dialog is open and modal, `aria-modal` and `data-scroll-lock`.

<br />

<h2 id="after-a-batch">📦 After a Batch</h2>

Render again with the document `applyBatch` returned. React keeps the Nodes whose ids did not change, and updates the ones the Result report names. `undoBatch` returns the earlier document. Rendering that document puts the earlier markup back.

A type that is not in the registry does not throw. Its place shows `Unknown component:` and the type name, and `unknown` lists that type. A child id that is not in the document is reported the same way.

A Dialog rendered from a document still passes the dialog conformance check: Escape closes it with the user Origin and focus returns to its trigger.

<br />

<p align="center"><b><a href="./02-dialog.md">Dialog</a> · <a href="./README.md">The React manual</a> · <a href="./04-pricing.md">The Pricing Block</a></b></p>
