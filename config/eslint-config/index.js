import { builtinModules } from "node:module";
import babelParser from "@babel/eslint-parser";
import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import turboPlugin from "eslint-plugin-turbo";
import globals from "globals";

const sourceFiles = "src/**/*.{ts,tsx,js,mjs,cjs}";

const deepImportBan = {
    regex: "^@sgx4u/[^/]+/(?:src|dist)(?:/.+)?$",
    message:
        "Import @sgx4u packages through their exports map. Deep imports into src/ or dist/ are not supported.",
};

// `node:.+` also covers builtins that Node adds later.
const nodeBuiltinBan = {
    regex: `^(?:node:.+|${builtinModules
        .filter((name) => !name.startsWith("node:"))
        .join("|")})(?:/.+)?$`,
    message:
        "Library code runs in the browser and on the server, so Node built-ins are not allowed. Use web-standard APIs.",
};

// The core is framework-free. The React layer depends on it, never the
// other way round.
const frameworkBan = {
    regex: "^(?:react|react-dom|next|@sgx4u/ui-react|@sgx4u/ui/react)(?:/.+)?$",
    message:
        "@sgx4u/ui is framework-free: it imports no React, React DOM, Next.js or Framework layer. Put framework code in packages/ui-react, which is built as @sgx4u/ui/react.",
};

// A relative path into a sibling package folder would let the core reach the
// React layer, or the React layer reach the core's files, past the bans above.
const siblingFolderBan = {
    regex: "^(?:\\.\\./)+(?:ui-core|ui-react|ui-cli)(?:/|$)",
    message:
        "Import another package by its name, not by a relative path into its folder.",
};

const interfaceBan = {
    selector: "TSInterfaceDeclaration",
    message: "Use a type alias, not an interface.",
};

/**
 * Returns the flat ESLint config for one package.
 *
 * Files under `src` get the globals and import bans of `layer`: `"core"` and
 * `"react"` are browser-and-server library code (no Node built-ins), `"core"`
 * also rejects React and Next.js, and `"react"` adds the React Hooks rules.
 * `"node"` is tooling. Other root files and `scripts` always use the node
 * layer.
 *
 * @param {import("./types.d.ts").PackageLintOptionsType} options
 * @returns {import("eslint").Linter.Config[]}
 * @example
 * definePackageConfig({ layer: "core" })
 */
export function definePackageConfig({ layer }) {
    return [
        { ignores: ["dist/**", "coverage/**", "node_modules/**"] },
        eslint.configs.recommended,
        {
            plugins: { turbo: turboPlugin },
            rules: {
                "turbo/no-undeclared-env-vars": "error",
                "no-unused-vars": [
                    "error",
                    { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
                ],
            },
        },
        {
            files: ["**/*.{ts,mts,cts}"],
            languageOptions: babelLanguageOptions(["typescript"]),
        },
        {
            files: ["**/*.tsx"],
            languageOptions: babelLanguageOptions(["typescript", "jsx"]),
        },
        {
            // Babel's scope analysis misses a name used only in a type
            // annotation. tsc reports undefined and unused names instead.
            files: ["**/*.{ts,tsx,mts,cts}"],
            rules: { "no-undef": "off", "no-unused-vars": "off" },
        },
        {
            files: [sourceFiles],
            languageOptions: {
                globals: layer === "node" ? globals.node : globals.browser,
            },
            rules: layerRules(layer),
        },
        {
            files: ["*.{js,mjs,cjs,ts}", "scripts/**/*.{js,mjs,ts}"],
            ignores: ["src/**"],
            languageOptions: { globals: globals.node },
            rules: layerRules("node"),
        },
        ...(layer === "react" ? [reactHooksConfig()] : []),
        eslintConfigPrettier,
    ];
}

/**
 * Returns the flat ESLint config for the repository root. Each package under
 * `packages` and `config` lints itself.
 *
 * @returns {import("eslint").Linter.Config[]}
 * @example
 * defineRootConfig()
 */
export function defineRootConfig() {
    return [
        ...definePackageConfig({ layer: "node" }),
        { ignores: ["packages/**", "config/**"] },
    ];
}

/**
 * `no-restricted-imports` sees static imports only, so `import()` gets a
 * `no-restricted-syntax` selector with the same pattern.
 *
 * @param {import("./types.d.ts").PackageLayerType} layer
 * @returns {import("eslint").Linter.RulesRecord}
 */
function layerRules(layer) {
    const bans = [deepImportBan, siblingFolderBan];
    if (layer !== "node") bans.push(nodeBuiltinBan);
    if (layer === "core") bans.push(frameworkBan);

    return {
        "no-restricted-imports": ["error", { patterns: bans }],
        "no-restricted-syntax": [
            "error",
            ...bans.map(({ regex, message }) => ({
                // A selector regex is closed by "/", so escape the slashes.
                selector: `ImportExpression[source.value=/${regex.replaceAll("/", "\\/")}/]`,
                message,
            })),
            interfaceBan,
        ],
    };
}

/**
 * TypeScript 7 has no JavaScript compiler API, so typescript-eslint cannot
 * load it. Babel parses the syntax without a tsconfig, and `tsc` stays the
 * type checker. Only `.tsx` adds `jsx`: in a `.ts` file `<T>value` is a type
 * assertion.
 *
 * @param {string[]} plugins
 * @returns {import("eslint").Linter.LanguageOptions}
 */
function babelLanguageOptions(plugins) {
    return {
        parser: babelParser,
        parserOptions: {
            requireConfigFile: false,
            babelOptions: {
                babelrc: false,
                configFile: false,
                parserOpts: { plugins },
            },
        },
    };
}

/**
 * The React Hooks rules for the source files of the React layer.
 *
 * @returns {import("eslint").Linter.Config}
 */
function reactHooksConfig() {
    return {
        files: [sourceFiles],
        plugins: {
            // The plugin types `configs.flat` in a shape ESLint's Plugin type
            // does not allow. ESLint loads it fine at run time.
            "react-hooks": /** @type {import("eslint").ESLint.Plugin} */ (
                /** @type {unknown} */ (reactHooksPlugin)
            ),
        },
        rules: { ...reactHooksPlugin.configs.flat.recommended.rules },
    };
}
