# The core is a package, and styled Components are copied in

`@sgx4u/ui` and each **Framework layer** are versioned packages that hold the tested parts: **Behaviors**, the change pipeline, **Definitions**, the **Page document** and **Operations**. A developer's styled **Components** (markup and **Recipe**) are added to their project by **Copy-in**, through a command-line tool, so they own and can edit the look. **Export** writes the same copied-in source into the app it produces.

**Status**: decided by the owner on 6 December 2026. The command-line tool comes after the first milestone, and its name is chosen when its spec is written.

## Considered options

- **Everything as a package.** Updates are simple, but every style change needs a wrapper or an override, and exported apps would hide their own look behind a dependency. Rejected.
- **Everything copied in, as in shadcn.** Developers own all of it, but behavior and accessibility fixes would never reach code that was already copied. Rejected.

## Consequences

- A behavior or accessibility fix reaches every app through a package update. A look change stays the developer's.
- Copied-in source must stay thin: markup, Recipe and wiring only, with no behavior logic of its own.
