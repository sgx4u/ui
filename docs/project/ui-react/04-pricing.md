<div align="center">
<h1 align="center">💳 The Pricing Block 💳</h1>

<h3 align="center">One section Node, a tier for each price, changed through Operations.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_4-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 4" />
    <img src="https://img.shields.io/badge/UI--REACT-db2777?style=for-the-badge&labelColor=353535" alt="React" />
</p>
</div>

<br />

<h2 id="one-section">💳 One section</h2>

`PricingSection` is one Node. Each price is a `PricingTier` child. The section Props are `heading`, an optional `subheading`, and `columns`. A tier's Props are `name`, `price`, `period`, `cta`, `features` and `highlighted`.

```tsx
<PricingSection heading="Simple pricing" columns="3">
    <PricingTier
        name="Pro"
        price="$12"
        period="/month"
        cta="Upgrade to Pro"
        features={["Priority support"]}
        highlighted
    />
</PricingSection>
```

`columns` is the number the Outline prints. Leave `subheading` unset and the section line stays `heading="Simple pricing" columns=3`. The same tree is a Page document. `renderPage` draws it when the registry maps `PricingSection` and `PricingTier`. The markup matches the hand-written JSX, and each Node id is `data-ui-node`.

<br />

<h2 id="outline">🌿 The Outline and the card</h2>

`outlinePage` writes the documented lines. A true `highlighted` is the bare word. A list is its length.

```text
s1 PricingSection heading="Simple pricing" columns=3
 t1 PricingTier name=Starter price=$0 period=/month cta="Start free" features=4
 t2 PricingTier name=Pro price=$12 period=/month cta="Upgrade to Pro" features=5 highlighted
```

The Agent card is the one `defineComponent` stored:

```text
PricingTier: props name:text price:text period:text cta:text features:text[] highlighted:bool
```

<br />

<h2 id="edit">✏️ The example edit</h2>

Read the Outline, read the PricingTier card, then apply a Batch that turns Pro's highlight off and turns Team's highlight on, with the button text `Start your team`. A Batch that sets a Prop the tier does not have, such as `badge`, is rejected, and the page stays as it was.

The section title is an `h1`. Each tier name is an `h2`, so the heading levels do not skip and the page reports no heading warnings. The highlighted tier shows the badge `Popular` and a primary border. That badge is a fixed inner Node. A caller cannot add an inner Node, remove one, or rewrite the badge. A caller can change an exposed Prop, such as the button text.

Every call to action is a `Button`. The `cta` Prop is its accessible name.

<br />

<h2 id="themes">🎨 Both Themes</h2>

The Recipe classes are theme tokens: `bg-background`, `text-foreground`, `border-border` and `border-primary`. The light Theme and the dark Theme both set those tokens, in `packages/ui-core/styles/globals.css`. The markup does not choose a Theme.

<br />

<p align="center"><b><a href="./03-page.md">← Chapter 3: A page</a> · <a href="./README.md">The React manual</a></b></p>
