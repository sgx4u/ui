# @repo/eslint-config

ESLint flat config for the `@sgx4u/ui` workspace. It turns on the ESLint recommended rules, Prettier compatibility, and the Turborepo undeclared-env check. Pass `layer`. The globals, import bans and React rules then match that layer of the library.

Its design follows the toolkit's `@sgx4u/eslint-config`, with layers in place of runtimes. This preset is a workspace dev dependency. It is not published. The peer is `eslint` at `^10.0.0`.

## Usage

A package `eslint.config.js`:

```js
import { definePackageConfig } from "@repo/eslint-config";

export default definePackageConfig({ layer: "core" });
```

The repository root `eslint.config.js`:

```js
import { defineRootConfig } from "@repo/eslint-config";

export default defineRootConfig();
```

## API

| Export                   | Kind                                                   |
| ------------------------ | ------------------------------------------------------ |
| `definePackageConfig`    | `(options: PackageLintOptionsType) => Linter.Config[]` |
| `defineRootConfig`       | `() => Linter.Config[]`                                |
| `PackageLayerType`       | `"core" \| "react" \| "node"`                          |
| `PackageLintOptionsType` | `{ layer: PackageLayerType }`                          |

`import` loads `index.js` with the declarations in `types.d.ts`. `index.js` is typechecked against them (`pnpm typecheck`).

### `definePackageConfig`

#### `layer`

- **Required:** yes
- **Meaning:** `core`, `react`, or `node`. Any other value throws `TypeError`. The message names `layer` and the received value.

The ignore list is `dist`, `coverage`, and `node_modules`. Files under `src` use the rules for `layer`. Other `js`, `mjs`, `cjs`, and `ts` files, such as `tsdown.config.ts`, plus `scripts`, use the `node` layer. `options` is left unchanged.

### `defineRootConfig`

Uses the `node` layer and ignores `apps/**`, `packages/**` and `config/**`, so each workspace lints itself.

## Layers

| Layer   | For                      | Imports                                                                                                                                 | Globals |
| ------- | ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ------- |
| `core`  | `@sgx4u/ui`              | Rejects every Node built-in, and `react`, `react-dom`, `next` and `@sgx4u/ui-react` with any subpath. The core is framework-free (I-1). | Browser |
| `react` | `@sgx4u/ui-react`        | Rejects every Node built-in. Adds the React Hooks recommended rules.                                                                    | Browser |
| `node`  | presets, scripts, config | Allows Node built-ins.                                                                                                                  | Node    |

Every layer rejects a deep import into `src/` or `dist/`. Import `@sgx4u` packages through their exports map.

The bans cover a static `import` or `export`, `import()`, and `require()`. A dynamic specifier is checked when it is a string or a template literal with no `${}`. One built at run time cannot be checked. Which packages may depend on each other is checked separately by `turbo boundaries`.

Every layer also rejects a TypeScript `interface`. A `type` alias is the form the repository uses. Babel can see the declaration, so this does not need `typescript-eslint`.

The library layers get browser globals because the core uses the DOM when a function runs. Lint cannot tell that apart from module load, so I-9 (no DOM work at module load) is left to tests.

## TypeScript

TypeScript 7 ships no JavaScript compiler API, so `typescript-eslint` cannot run on it. `.ts`, `.mts` and `.cts` files are parsed by `@babel/eslint-parser` with the `typescript` parser plugin, and `.tsx` files with `typescript` and `jsx`. Babel parses the syntax only; `tsc` stays the type checker.

Babel's scope analysis does not count a name used only in a parameter, return or variable annotation. So `no-undef` and `no-unused-vars` are off for TypeScript files, and `@repo/tsconfig` turns on `noUnusedLocals` and `noUnusedParameters`, so `pnpm typecheck` reports unused names. In JavaScript files `no-unused-vars` stays on. In both, a name that starts with `_` may stay unused.
