<div align="center">
<h1 align="center">💡 What SGX4U UI Is 💡</h1>

<h3 align="center">The problem it solves, the one idea behind it, and what is built so far.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_1-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 1" />
    <img src="https://img.shields.io/badge/BUILT_SO_FAR-16a34a?style=for-the-badge&labelColor=353535" alt="Built so far" />
</p>
</div>

<br />

<h2 id="the-problem">🧭 The problem</h2>

Most UI libraries are made for developers. That is fine until an AI agent has to change a page. To move one button, the agent must read the page's source, read the source of the Components it uses, work out what each one can do, and write code back. That costs thousands of tokens for a small edit, and the only way to know it worked is to build the page and look.

There is a second, quieter problem. When every Component carries its own keyboard handling, focus handling and "close when I press Escape" logic, each one does it a little differently. A bug has to be fixed many times, and it is hard to find.

<br />

<h2 id="the-idea">💡 The idea</h2>

Each [Component](../glossary.md#product-words), such as a Button or a Dialog, is described **once**, in a plain, framework-free [Definition](../glossary.md#product-words): its parts, its inputs (Props), how it looks, which accessibility pattern it follows, which behaviours it uses, and a short description for agents. Everything else is generated from that one description. That is the **one Definition, used two ways** idea ([D-001](../brain/product.md#d-001)).

- **Used as code.** A developer writes ordinary React, for example a Button with a variant and a size. It feels like any React library, and it is fully typed.
- **Used as data.** An agent or a visual editor works on a **Page document**: the page described as plain data, a tree of Nodes that each have a stable id. The agent reads a compact **Outline** and a few short **Agent cards**, never the Component's source, and sends a **Batch** of named **Operations** such as `update` or `move`. If any Operation is wrong, nothing changes, and the answer says which one failed and why. Undo is built in. Next.js code can then be exported from the Page document.

Behaviours such as pressing, dismissing and trapping focus are written once, in one place, and shared. A keyboard fix lands everywhere at once.

<br />

<h2 id="what-it-is-for">🎯 What it is for</h2>

SGX4U UI is the owner's own library, for his apps and sites. The first milestone is the smallest slice that proves the idea: design values (Tokens) with a light and a dark theme, three behaviours, a Button, a Dialog, one Pricing section, a Page document with five Operations and undo, a React renderer, Next.js export, and a measurement (the **Eval**) of whether editing through the Agent tools really is cheaper and more reliable than editing code. The measurable targets are in the [first milestone](../brain/product.md#first-milestone).

<br />

<h2 id="where-it-stands">📍 Where it stands</h2>

As of 2026-12-12 the two packages hold the buildable part of the first milestone. `@sgx4u/ui` compiles a Token file into CSS for a light and a dark Theme. Press, Dismiss, and Focus trap share one change pipeline. `defineComponent` generates a Props schema, an Agent card, and the button, dialog, and block checks. A Page document changes through add, update, remove, move, and setStyle, and those Batches can be undone. An agent reads an Outline and Agent cards and applies a Batch. `@sgx4u/ui-react` renders Button, Dialog, and the Pricing Block, and `renderPage` draws a Page document with those same Components. The repository is public under MIT ([D-009](../brain/product.md#d-009)). The packages stay private until the first publish, and the earlier public npm package of the same name will be deleted by the owner before that. Contrast, Next.js export, the public-entry tests, and the Eval are still waiting, as the [brain](../brain/README.md#next-up) lists.

<br />

<p align="center"><b><a href="./README.md">← The manuals</a> · <a href="./02-how-the-repository-is-laid-out.md">Chapter 2: How the repository is laid out →</a></b></p>
