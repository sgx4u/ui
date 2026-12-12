<div align="center">
<h1 align="center">📄 Page Document 📄</h1>

<h3 align="center">A page is plain JSON. It changes only through a Batch of add, update, and remove.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_4-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 4" />
    <img src="https://img.shields.io/badge/UI--CORE-db2777?style=for-the-badge&labelColor=353535" alt="Core" />
</p>
</div>

<br />

<h2 id="one-tree">🌳 One tree</h2>

A [Page document](../../glossary.md#product-words) is a root [Node id](../../glossary.md#product-words) and a map of [Nodes](../../glossary.md#product-words). Each Node has an id, a type, Prop values, and the ids of its children. The id stays with the Node. `createPageDocument` makes a document with only the root. Pass a `generateId` function when you want to choose the ids. Otherwise they are `n1`, `n2`, and so on.

You also pass a catalog: the Components a page may use, and which type may contain which. Button and Dialog come from `defineComponent`, so the page checks the generated Props schema. A container such as Stack is yours to describe the same way.

<br />

<h2 id="one-batch">📦 One Batch</h2>

`applyBatch` takes a list of [Operations](../../glossary.md#product-words). This chapter has three: `add` (a Node under a parent, at an index), `update` (Prop values on a Node id), and `remove` (a Node and the Nodes inside it). The other two, `move` and `setStyle`, are not in this chapter.

A valid [Batch](../../glossary.md#product-words) changes the document and returns a [Result report](../../glossary.md#product-words):

```text
{ "ok": true, "changed": { "n2": ["label"] }, "warnings": [] }
```

`changed` names the Nodes and the Props that were written. An invalid Batch changes nothing. The report names the Operation by its index and says why:

```text
{ "ok": false, "operation": 0, "reason": "PricingTier.highlighted expects boolean, received \"yes\"" }
```

A Button with no label is rejected, and so is a Button inside a Button. A Dialog with no title is rejected. An unknown Node id, an unknown Prop, or a value of the wrong type rejects the whole Batch, even when the bad Operation is not the first one.

Inside, each Operation becomes a JSON Patch. You do not write those patches. Move, styling, and undo come next.

<br />

<p align="center"><b><a href="./03-definitions.md">← Chapter 3: Definitions</a> · <a href="./README.md">The core manual</a></b></p>
