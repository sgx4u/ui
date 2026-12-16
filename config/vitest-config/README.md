# @repo/vitest-config

Vitest preset for the `@sgx4u/ui` workspace. `definePackageVitestConfig` runs package tests on Node and includes `src/**/*.test.ts`.

Its design follows the toolkit's `@sgx4u/vitest-config`. Chromium browser mode is configured by each library, not here, so coverage thresholds stay in those two packages. This preset is a workspace dev dependency. It is not published. The peer is `vitest` at the catalog range.

## Usage

```ts
import { definePackageVitestConfig } from "@repo/vitest-config";
import type { ViteUserConfig } from "vitest/config";

const vitestConfig: ViteUserConfig = definePackageVitestConfig();

export default vitestConfig;
```

## API

| Export                      | Kind                                           |
| --------------------------- | ---------------------------------------------- |
| `definePackageVitestConfig` | `(options?: ViteUserConfig) => ViteUserConfig` |

`import` loads `dist/index.js`. `@sgx4u/source` points at `src/index.ts`.

### `definePackageVitestConfig`

#### `options`

- **Required:** no
- **Default:** `{}`
- **Meaning:** fields copied onto the result. A `test` object replaces preset test fields one at a time. `null`, an array, a function, or a promise throws `TypeError`.

The preset sets `environment` to `"node"` and `include` to `["src/**/*.test.ts"]`. `options` is left unchanged.
