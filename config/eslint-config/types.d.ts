import type { Linter } from "eslint";

/**
 * Library layer of a package. `"core"` is `@sgx4u/ui`: browser globals, no
 * Node built-ins, no React or Next.js. `"react"` is `packages/ui-react`:
 * browser globals, no Node built-ins, and the React Hooks rules. `"node"` is
 * workspace tooling: Node globals and built-ins.
 */
export type PackageLayerType = "core" | "react" | "node";

export type PackageLintOptionsType = {
    layer: PackageLayerType;
};

/** Returns the flat ESLint config for one package. */
export function definePackageConfig(
    options: PackageLintOptionsType,
): Linter.Config[];

/** Returns the flat ESLint config for the repository root. */
export function defineRootConfig(): Linter.Config[];
