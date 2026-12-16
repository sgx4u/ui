# @repo/tsdown-config

tsdown preset for the `@sgx4u/ui` workspace. `defineLibraryConfig` builds a library as ESM and CommonJS, with declaration files and sourcemaps, and leaves dependencies external.

Its design follows the toolkit's `@sgx4u/tsdown-config`. This preset is a workspace dev dependency. It is not published. The peer is `tsdown` at the catalog range.

## Usage

A library `tsdown.config.ts`:

```ts
import { defineLibraryConfig } from "@repo/tsdown-config";
import type { UserConfig } from "tsdown";

const libraryConfig: UserConfig = defineLibraryConfig();

export default libraryConfig;
```

## API

| Export                | Kind                                   |
| --------------------- | -------------------------------------- |
| `defineLibraryConfig` | `(options?: UserConfig) => UserConfig` |

`import` loads `dist/index.js` with the declarations in `dist/index.d.ts`. `@sgx4u/source` points at `src/index.ts`.

### `defineLibraryConfig`

#### `options`

- **Required:** no
- **Default:** `{}`
- **Meaning:** fields that replace the preset. Arrays and nested objects are replaced, not merged. `null`, an array, a function, or a promise throws `TypeError`.

The preset sets `entry` to `["src/index.ts"]`, `format` to `["esm", "cjs"]`, `dts`, `sourcemap`, and `clean` to true, `platform` to `"neutral"`, and `fixedExtension` to false. `deps` stays unset, so `dependencies`, `peerDependencies`, and `optionalDependencies` stay external. The caller writes the package `exports` map. `options` is left unchanged.
