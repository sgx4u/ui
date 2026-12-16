import type { Linter } from "eslint";

/**
 * Library layer whose globals, import bans and rules a package config
 * applies to files under `src`.
 *
 * `"core"` is `@sgx4u/ui`: browser globals, and it rejects Node built-ins
 * and every framework import (React, React DOM, Next.js, `@sgx4u/ui-react`).
 * `"react"` is `@sgx4u/ui-react`: browser globals, Node built-ins rejected,
 * and the React Hooks rules. `"node"` is workspace tooling: Node globals and
 * Node built-ins allowed. The value does not change which files are linted.
 */
export type PackageLayerType = "core" | "react" | "node";

export type PackageLintOptionsType = {
    /**
     * Selects the globals, the import bans and the React rules. See
     * {@link PackageLayerType}.
     */
    layer: PackageLayerType;
};

/**
 * Returns a flat ESLint config for one package.
 *
 * Use this as the default export of a package `eslint.config.js`.
 * Ignores `dist`, `coverage`, and `node_modules`. Does not ignore
 * `packages`. Does not modify `options`.
 *
 * Files under `src` use the globals and import bans for `options.layer`.
 * Other `js`, `mjs`, `cjs`, and `ts` files, plus `scripts`, use the node
 * layer. The bans cover a static `import` or `export`, `import()`, and
 * `require()`. A dynamic specifier is checked when it is a string or a
 * template literal with no `${}`. One built at run time cannot be checked.
 *
 * @throws {@link TypeError} When `layer` is not `"core"`, `"react"`, or `"node"`.
 * @example
 * definePackageConfig({ layer: "core" })
 */
export function definePackageConfig(
    options: PackageLintOptionsType,
): Linter.Config[];

/**
 * Returns a flat ESLint config for the repository root.
 *
 * Use this as the default export of the repository `eslint.config.js`.
 * Uses the node layer, then adds `apps`, `packages` and `config` to the
 * ignore list so each workspace lints itself.
 *
 * @example
 * defineRootConfig()
 */
export function defineRootConfig(): Linter.Config[];
