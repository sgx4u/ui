# @repo/eslint-config

ESLint flat config for the `@sgx4u/ui` workspace: ESLint recommended, Prettier compatibility, the Turborepo undeclared-env check, and an import boundary per library layer. A `type` alias is required instead of an `interface`. Unused names that start with `_` are allowed. This preset is a private workspace dev dependency.

## Usage

```js
import { definePackageConfig } from "@repo/eslint-config";

export default definePackageConfig({ layer: "core" });
```

The repository root uses `defineRootConfig()`. It is the `node` layer and ignores `packages/**` and `config/**`, so each package lints itself.

## Layers

| Layer   | For                                         | Imports under `src`                                                                                     | Globals |
| ------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------- |
| `core`  | `@sgx4u/ui`                                 | Rejects Node built-ins, and `react`, `react-dom`, `next`, `@sgx4u/ui-react` and `@sgx4u/ui/react` (I-1) | Browser |
| `react` | `packages/ui-react`                         | Rejects Node built-ins. Adds the React Hooks rules                                                      | Browser |
| `node`  | presets, scripts, config, `packages/ui-cli` | Allows Node built-ins                                                                                   | Node    |

Every layer rejects a deep import of another `@sgx4u` package's `src/` or `dist/`. Root files and `scripts` always use the `node` layer. A static `import` and `import()` with a string specifier are checked. Which package may depend on which is checked by `turbo boundaries`.

## TypeScript

TypeScript 7 has no JavaScript compiler API, so typescript-eslint cannot load it. `@babel/eslint-parser` parses `.ts` files, and `.tsx` files with `jsx`. Babel misses a name used only in a type annotation, so `no-undef` and `no-unused-vars` are off for TypeScript files. `@repo/tsconfig` turns on `noUnusedLocals` and `noUnusedParameters`, so `tsc` reports them. The `interface` ban is a `TSInterfaceDeclaration` selector, which does not need typescript-eslint.
