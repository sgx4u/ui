<div align="center">
<h1 align="center">📝 Glossary 📝</h1>

<h3 align="center">The words this project uses, and exactly what each one means.</h3>

<p align="center">
    <img src="https://img.shields.io/badge/WORDS-0891b2?style=for-the-badge&labelColor=353535" alt="Words" />
    <img src="https://img.shields.io/badge/MEANINGS-db2777?style=for-the-badge&labelColor=353535" alt="Meanings" />
</p>
</div>

<br />

> [!NOTE]
> **How to use this file:** list every word with a precise meaning, alphabetically within each group, in one or two sentences. Use the words exactly as written. When a task introduces a word, it adds it here in the same pull request.

<br />

<h2 id="product-words">🍁 Product words</h2>

- **Batch** — a list of Operations applied together, either all or none.
- **Command** — the program `sgx4u-ui` of the package `@sgx4u/ui`. Its home is the folder `packages/ui-cli`, which has no source, so `@sgx4u/ui` has no `bin`. The Command belongs to `@sgx4u/ui` and is never a package of its own. The command cannot be run: npm holds an unrelated `@sgx4u/ui` 1.1.1, so `npx @sgx4u/ui` would run that package.
- **Component** — a reusable piece of interface, such as a Button or a Dialog, that has one Definition.
- **Core** — the framework-free part of `@sgx4u/ui`, in the folder `packages/ui-core`. It never imports React. The folder also builds the whole package, React entry included.
- **Definition** — the single, framework-free description of a Component. Everything else about the Component is made from it.
- **Framework layer** — the part of `@sgx4u/ui` that renders Definitions in one UI framework, as one entry of the package. React is the first: the entry `@sgx4u/ui/react`, with its source in the folder `packages/ui-react`.
- **Operation** — one named change to a Page document: `add`, `update`, `move`, `remove` or `setStyle`. Operations are plain data.
- **Page document** — a tree that describes one page as data. Pages built by agents or visual editors are stored as Page documents.
- **Shell** — a package folder that has its tooling and no library code. `packages/ui-core` and `packages/ui-react` have lint, type, test and size setup and an empty entry, and `packages/ui-core` also has the build. `packages/ui-cli` has a manifest and lint setup, and no source.

<br />

<h2 id="docs-words">🧭 Docs and workflow words</h2>

- **Full checks** — `pnpm tasks`, then `pnpm check`. A task's acceptance line "full checks pass" means both. See [`AGENTS.md`](../AGENTS.md#commands).
- **Generated block** — the **Next up** list or a module's task table, written by `pnpm tasks` (`scripts/task-board.mjs`) between `BEGIN GENERATED` and `END GENERATED` markers. Never edited by hand. See [Generated blocks](./GUIDE.md#generated-blocks).
- **In flight** — a task that has a `task/<module>-T-nnn` branch or an open pull request. In progress means the branch exists with no pull request yet; in review means the pull request is open.
- **Invariant** — a rule no change may break, listed in [`product.md`](./brain/product.md#invariants).
- **Module** — one area of the product, as a folder under `brain/modules/` with a README and its task files. Each folder under `packages/` is a top-level module. See [Which layout?](./GUIDE.md#which-layout).
- **Module path** — a module's id: its folder names under `brain/modules/` joined with `/`, such as `ui-core`.
- **Next task** — the Ready task with the lowest number in the first module, in the order the brain lists them, that has one, unless the Owner names a different one. See [the next-task rule](./brain/README.md#next-task-rule).
- **Owner** — the person who makes product decisions and merges pull requests. Agents never decide for the Owner.
- **Public-safe** — free of secrets and of anything sensitive, so safe to publish. Every doc must be. See [Public-safe docs](./GUIDE.md#public-safe-docs).
- **Ready task** — a task with status `todo` whose `depends_on` tasks are all `done`.
- **Sub-module** — a module nested inside another module's folder, listed in the parent's README.
- **Task** — one small piece of work, sized for one session, as a `T-nnn-<slug>.md` file in its module's folder. Its id is `<module path>/T-nnn`. A module's task list is its plan.
