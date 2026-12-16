# @repo/tsconfig

Shared TypeScript presets for the `@sgx4u/ui` workspace. Each preset is a JSON file on the export map. The layout follows the toolkit's `@sgx4u/tsconfig`: a strict baseline, a library preset, and environment presets that a package combines with it.

This preset is a workspace dev dependency. It is not published.

## Usage

The core, `@sgx4u/ui`:

```json
{
    "extends": ["@repo/tsconfig/library.json", "@repo/tsconfig/browser.json"],
    "compilerOptions": {
        "rootDir": "src",
        "outDir": "dist"
    },
    "include": ["src/**/*.ts"]
}
```

The React layer, `@sgx4u/ui-react`, extends `library.json` then `react.json`, and includes `src/**/*.tsx` as well.

## API

| Export                        | Use                                                                                                                                   |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `@repo/tsconfig/base.json`    | Strict ESM baseline. `ES2022`, `NodeNext`, `strict`, `types` set to `[]`, and `customConditions` set to `@sgx4u/source`.              |
| `@repo/tsconfig/library.json` | Every published library. Adds `declaration`, `declarationMap`, `sourceMap`, `isolatedDeclarations`, and `exactOptionalPropertyTypes`. |
| `@repo/tsconfig/browser.json` | Browser code. `lib` is `ES2022`, `DOM`, and `DOM.Iterable`.                                                                           |
| `@repo/tsconfig/react.json`   | React code. `browser.json` plus `"jsx": "react-jsx"`.                                                                                 |
| `@repo/tsconfig/node.json`    | Workspace tooling. `types` is `["node"]`. Add `@types/node` in the package that extends it.                                           |

Besides `strict`, `base.json` turns on `noUncheckedIndexedAccess`, `noImplicitOverride`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`, and `isolatedModules`.

`noUnusedLocals` and `noUnusedParameters` are on here, unlike the toolkit, because ESLint parses TypeScript with Babel in this repository and cannot tell when a name is used only in a type annotation. `tsc` reports unused names instead. A parameter that starts with `_` may stay unused.

`library.json`, `browser.json`, and `node.json` each extend `base.json`, and `react.json` extends `browser.json`. A library extends both, library first, so the environment preset sets `lib` and `jsx`.

`customConditions` includes `@sgx4u/source`, so workspace builds can resolve TypeScript source through that export condition.

The tests compile small probe projects with the installed `tsc`, because TypeScript 7 has no JavaScript compiler API.
