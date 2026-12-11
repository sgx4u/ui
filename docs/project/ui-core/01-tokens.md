<div align="center">
<h1 align="center">🎨 Tokens 🎨</h1>

<h3 align="center">Design values live in a file. The core turns that file into CSS for light and dark.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_1-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 1" />
    <img src="https://img.shields.io/badge/UI--CORE-db2777?style=for-the-badge&labelColor=353535" alt="Core" />
</p>
</div>

<br />

<h2 id="a-token-is-data">🎨 A Token is data</h2>

A [Token](../../glossary.md#product-words) is a named design value: a colour, a radius, a space, or a font. The values live in a JSON file that follows the Design Tokens Format (DTCG) 2025.10. They are not written as CSS by hand, so a person or an agent can read and change the values as data.

A [Theme](../../glossary.md#product-words) is one look. This package uses two, `light` and `dark`. Each is a group at the top of the file. Other groups may hold shared values that a Theme points at. Those shared values are not written into the CSS.

<br />

<h2 id="compiling">⚙️ Compiling</h2>

`compileTokens` reads one file and returns a string of CSS. Importing `@sgx4u/ui` does not compile anything. You call the function when you want the CSS.

```ts
import { compileTokens } from "@sgx4u/ui";

const css = compileTokens(document);
```

`document` is the JSON object. The same object always produces the same CSS.

The result has three parts:

- `:root` holds the light Theme under short names, such as `--background`, `--tone-1`, `--radius`, and `--font-inter`.
- `.dark` holds the dark Theme under the same names.
- `@theme inline` maps those names into Tailwind CSS 4. `--background` becomes `--color-background: var(--background)`. The fonts are `--font-inter`, `--font-engine`, `--font-playfair`, and `--font-samarkan`. One `--radius` becomes `--radius-sm`, `--radius-md`, `--radius-lg`, and `--radius-xl`.

A colour is written as a 6-digit hex when it is fully opaque and the file includes a hex. Otherwise it is written as `color(srgb …)`. A dimension is a number of `px` or `rem`. A font family is a CSS font list, with names quoted when they need it.

An alias such as `{light.color.background}` is replaced with the value it names. A JSON pointer `$ref` is accepted when it points at a Token's `$value`.

<br />

<h2 id="what-is-rejected">🚫 What is rejected</h2>

A file that is not a light Theme and a dark Theme, with the same Token paths in both, does not compile. Neither does a Token whose type, colour, dimension, or font is not one of the shapes above.

The error is a `TokenCompileError`. Its message names the Token, for example `Token "light.color.background" has a color space other than srgb.` A cycle, or an alias that names nothing, is rejected the same way.

Colour spaces other than `srgb`, dimension units other than `px` and `rem`, and group features such as `$extends` are rejected by name. Checking that a foreground and a background are readable together is a later step. It waits for the contrast toolkit.

<br />

<h2 id="the-default-file">📁 The default file</h2>

`packages/ui-core/src/tokens/default.tokens.json` is the starting theme. Its names follow [`packages/ui-core/styles/globals.css`](../../../packages/ui-core/styles/globals.css): the colour roles, the tone ramps, the `0.5rem` radius, and the four fonts. The colour numbers are that file's starting values, and they can be changed in the Token file. The compiler does not load either file for you. Pass the Token file, or one of your own, to `compileTokens`.

<br />

<p align="center"><b><a href="./README.md">← The core manual</a> · <a href="./02-behaviors.md">Chapter 2: Behaviors →</a></b></p>
