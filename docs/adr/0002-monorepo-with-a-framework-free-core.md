# A monorepo with a framework-free core and one package per framework

The repository is a pnpm monorepo. `@sgx4u/ui` holds everything that does not depend on a UI framework: **Tokens**, **Behaviors**, **Definitions**, generated schemas, the **Page document**, **Operations**, **Agent tools** and the parts of **Export** that are not framework-specific. Each **Framework layer** is its own package, and React (`@sgx4u/ui-react`) is the only one built now.

**Status**: decided by the owner on 6 December 2026. The package names were confirmed the same day: the core is `@sgx4u/ui`, reusing the name of the earlier public package once the owner has deleted it, and the React layer is `@sgx4u/ui-react`.

## Considered options

- **One React package.** It is simpler to start with, but Behaviors and Definitions would grow React assumptions that are expensive to remove later. Rejected.
- **Several framework layers from the start.** This keeps more doors open, but costs a layer per framework before the core is proven. Rejected for now.
- **`@sgx4u/ui-core` for the core, leaving `@sgx4u/ui` to the earlier public package.** This avoids colliding with the existing npm name, but the owner will delete that package and wants the new core to live at `@sgx4u/ui`. Rejected.

## Consequences

- `@sgx4u/ui` must not import React or touch the DOM at module load. A check enforces that the core imports no Framework layer.
- Next.js Export lives in the React layer, because it writes React code.
- This work does not unpublish or delete the earlier `@sgx4u/ui` 1.1.1 package. The owner does that before the new package is published.
