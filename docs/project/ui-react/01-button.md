<div align="center">
<h1 align="center">🔘 Button 🔘</h1>

<h3 align="center">The first styled Component: a Button you write as ordinary JSX, with Press behind it.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_1-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 1" />
    <img src="https://img.shields.io/badge/UI--REACT-db2777?style=for-the-badge&labelColor=353535" alt="React" />
</p>
</div>

<br />

<h2 id="one-button">🔘 One Button</h2>

`Button` is the styled button. You pass a Variant, a size, and the words the person sees:

```tsx
<Button variant="outline" size="lg" onPress={save}>
    Save
</Button>
```

`variant` is `primary`, `outline`, or `ghost`. `size` is `sm`, `md`, or `lg`. Anything else is a type error. Leave them off and you get `primary` and `md`. `disabled` blocks the press. The text inside the Button is its accessible name. `label` is the same name when you do not pass children.

The look is a short list of classes from the Button's Recipe. `bg-primary` and `text-primary-foreground` follow the theme tokens, so the same Button is light or dark with the theme. `outline` uses the border token. `ghost` is transparent.

<br />

<h2 id="press">👆 Press</h2>

A click, Enter, or Space becomes one `onPress`. That behavior comes from `@sgx4u/ui`, not from code inside the Button. On the server the Button is ordinary HTML: the classes, `type="button"`, and, when it is disabled, `disabled` and `aria-disabled`. The listeners attach in the browser.

`asChild` puts those same attributes and listeners on the element you pass, instead of drawing a `<button>`:

```tsx
<Button asChild onPress={save}>
    <a href="/save">Save</a>
</Button>
```

The link keeps `href`, gains `role="button"`, and still runs Press.

A Button with no accessible name does not pass the button conformance check. The check reports `missing-name`.

The Props schema and the Agent card are generated from the Button's Definition. The card is `Button: props label:text disabled:bool variant:primary|outline|ghost size:sm|md|lg`.

<br />

<p align="center"><b><a href="./02-dialog.md">Dialog</a> · <a href="./README.md">The React manual</a></b></p>
