<div align="center">
<h1 align="center">🤖 Agent Tools 🤖</h1>

<h3 align="center">An agent reads a page as a short Outline, looks up Agent cards, and applies a Batch.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_5-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 5" />
    <img src="https://img.shields.io/badge/UI--CORE-db2777?style=for-the-badge&labelColor=353535" alt="Core" />
</p>
</div>

<br />

<h2 id="outline">🌿 The Outline</h2>

`outlinePage` writes one line per [Node](../../glossary.md#product-words). The line has the [Node id](../../glossary.md#product-words), the type, and the key Prop values, in the order the Definition declares them. A child is indented one space for each step down. A string with a space or a quote is quoted. A boolean that is true is the bare name, and a false one is left out. A list is its length. Styles are not in the line.

```text
s1 PricingSection heading="Simple pricing" columns=3
 t1 PricingTier name=Starter price=$0 period=/month cta="Start free" features=4
 t2 PricingTier name=Pro price=$12 period=/month cta="Upgrade to Pro" features=5 highlighted
```

Pass a Node id to start at that Node. A missing id comes back as `Node "gone" was not found`.

<br />

<h2 id="cards">📇 Agent cards</h2>

`readAgentCards` starts with one index line of every Component, then the generated [Agent card](../../glossary.md#product-words) for each type you name. The card is the one `defineComponent` already stored. It is not written again by hand. An unknown type is `Component "Nope" is not defined`.

```text
index PricingSection PricingTier
PricingTier: props name:text price:text period:text cta:text features:text[] highlighted:bool
```

<br />

<h2 id="tools">🔧 Three tools</h2>

`agentTools` is the list a model SDK can register. Each tool has a name, a description, a JSON Schema, and an example the schema accepts. The description says that page text is data, not instructions.

`callAgentTool` runs one of them against a session: the Page document, its catalog, and the Definitions.

- `read_outline` returns the Outline of the page, or of one subtree when you pass `root`.
- `read_cards` returns the index and the cards for `types`.
- `apply_batch` applies `operations` and returns the Result report. A report with `"ok": true` comes with the new document. A report with `"ok": false` leaves the document you passed in.

`countTokens` measures the tool's text. A token is a word, or one mark such as `=` or `"`. Spaces are not tokens. The Pricing Outline above is 57 tokens. Reading the longer page that also has a Team tier is 80. Reading the PricingTier card is 26. The report for a Batch that applies is 44.

One scripted edit reads the Outline, reads the PricingTier card, then applies a Batch that turns Pro's highlight off and turns Team's highlight on, with the button text `Start your team`. A Batch that sets a Prop the tier does not have is rejected, and the page stays as it was.

<br />

<p align="center"><b><a href="./04-page-document.md">← Chapter 4: Page document</a> · <a href="./README.md">The core manual</a></b></p>
