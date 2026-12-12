<div align="center">
<h1 align="center">🪟 Dialog 🪟</h1>

<h3 align="center">A dialog you write as ordinary JSX. Escape closes the top one and returns focus to its trigger.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/CHAPTER_2-2563eb?style=for-the-badge&labelColor=353535" alt="Chapter 2" />
    <img src="https://img.shields.io/badge/UI--REACT-db2777?style=for-the-badge&labelColor=353535" alt="React" />
</p>
</div>

<br />

<h2 id="one-dialog">🪟 One Dialog</h2>

`Dialog` asks for a decision. You pass the title, and any words that belong inside:

```tsx
<Dialog title="Confirm" description="Save these changes?">
    The note stays on this device.
</Dialog>
```

The title is required. It names the dialog. A title that is only space is reported as `missing-title`. `description` is optional. The children render inside the dialog, so a Dialog inside a Dialog is nested.

`defaultOpen` starts it open. Leave it off and the person opens it with the Open trigger. `open` with `onOpenChange` makes it controlled. `modal` defaults to true. Set `modal={false}` when the page behind it should stay usable. A modal dialog sets `aria-modal` and locks scroll.

The look is a short list of classes from the Dialog's Recipe. `bg-background`, `text-foreground`, and `border-border` follow the theme tokens, so the same dialog is light or dark with the theme.

<br />

<h2 id="dismiss-and-focus">⌨️ Dismiss and focus</h2>

Escape closes the top dialog and returns focus to the trigger that opened it. An outside press does the same. A cancelled close leaves it open. Those behaviors come from `@sgx4u/ui`, not from code inside the Dialog. Reduced motion is read there too.

Two nested dialogs share one stack. Escape closes the inner one first. The outer one stays open until the next Escape.

On the server the dialog is ordinary HTML: the classes, the title, and, when it is open and modal, `aria-modal` and `data-scroll-lock`. The listeners attach in the browser. The browser uses the native `<dialog>` element.

The Props schema and the Agent card are generated from the Dialog's Definition. The card is `Dialog: props title:text open:bool defaultOpen:bool modal:bool`. The Agent actions are open and close.

<br />

<p align="center"><b><a href="./01-button.md">Button</a> · <a href="./README.md">The React manual</a> · <a href="./03-page.md">A page</a></b></p>
