import { builtinModules } from "node:module";
import babelParser from "@babel/eslint-parser";
import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import reactHooksPlugin from "eslint-plugin-react-hooks";
import turboPlugin from "eslint-plugin-turbo";
import globals from "globals";

const deepImportMessage =
    "Import @sgx4u packages through their exports map. Deep imports into src/ or dist/ are not supported.";

const browserBuiltinMessage =
    "Library code runs in the browser and on the server, so Node built-ins are not allowed. Use web-standard APIs.";

const frameworkImportMessage =
    "@sgx4u/ui is framework-free (I-1): it imports no React, React DOM, Next.js or Framework layer. Put framework code in @sgx4u/ui-react.";

const interfaceDeclarationBan = {
    selector: "TSInterfaceDeclaration",
    message: "Use a type alias, not an interface.",
};

/**
 * Framework packages the core layer may not import, with or without a
 * subpath. The React layer and any later Framework layer depend on the
 * core, never the other way round.
 *
 * @type {readonly string[]}
 */
const frameworkPackageNames = ["react", "react-dom", "next", "@sgx4u/ui-react"];

const packageLayers = ["core", "react", "node"];

const bareBuiltinModuleNames = builtinModules.filter(
    (builtinModuleName) => !builtinModuleName.startsWith("node:"),
);

// `node:*` does not match across `/`, so `node:fs/promises` needs `node:.+`.
// `node:.+` covers every prefixed builtin, including ones Node adds later.
// Bare names come from the Node that runs ESLint.
const builtinImportPattern = `^(?:node:.+|${bareBuiltinModuleNames
    .map((builtinModuleName) => escapeRegularExpression(builtinModuleName))
    .join("|")})(?:/.+)?$`;

const frameworkImportPattern = `^(?:${frameworkPackageNames
    .map((packageName) => escapeRegularExpression(packageName))
    .join("|")})(?:/.+)?$`;

const deepImportPattern = "^@sgx4u/[^/]+/(?:src|dist)(?:/.+)?$";

/**
 * Language options that parse TypeScript with Babel.
 *
 * TypeScript 7 has no JavaScript compiler API, so typescript-eslint cannot
 * load it. Babel parses the syntax without reading a tsconfig, so `tsc`
 * stays the type checker. The Babel 8 ESLint parser ignores presets when it
 * parses, so the parser plugins are named directly. Only `.tsx` adds
 * `jsx`: in a `.ts` file `<T>value` is a type assertion, not JSX.
 *
 * @param {{ jsx: boolean }} options
 * @returns {import("eslint").Linter.LanguageOptions}
 */
function typeScriptLanguageOptions({ jsx }) {
    return {
        parser: babelParser,
        parserOptions: {
            requireConfigFile: false,
            babelOptions: {
                babelrc: false,
                configFile: false,
                parserOpts: {
                    plugins: jsx ? ["typescript", "jsx"] : ["typescript"],
                },
            },
        },
    };
}

/**
 * Returns a flat ESLint config for the repository root.
 *
 * Use this as the default export of the repository `eslint.config.js`.
 * Uses the node layer, then adds `apps`, `packages` and `config` to the
 * ignore list so each workspace lints itself.
 *
 * @returns {import("eslint").Linter.Config[]} A new array of config objects.
 * @example
 * defineRootConfig()
 */
export function defineRootConfig() {
    return definePackageConfig({ layer: "node" }).map((config) => {
        // The global ignore entry is the one whose only key is `ignores`.
        // Matching it by shape keeps working if the objects are reordered.
        const keys = Object.keys(config).filter((key) => key !== "name");
        if (keys.length !== 1 || keys[0] !== "ignores") return config;

        return {
            ...config,
            ignores: [
                ...(config.ignores ?? []),
                "apps/**",
                "packages/**",
                "config/**",
            ],
        };
    });
}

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
 * @param {import("./types.d.ts").PackageLintOptionsType} options - `layer` selects the globals, import bans and React rules.
 * @returns {import("eslint").Linter.Config[]} A new array of config objects.
 * @throws {TypeError} When `layer` is not `"core"`, `"react"`, or `"node"`.
 * @example
 * definePackageConfig({ layer: "core" })
 */
export function definePackageConfig(options) {
    const layer = options?.layer;
    assertPackageLayer(layer);

    /** @type {import("eslint").Linter.Config[]} */
    const configs = [
        {
            ignores: ["dist/**", "coverage/**", "node_modules/**"],
        },
        eslint.configs.recommended,
        {
            plugins: {
                turbo: turboPlugin,
            },
            rules: {
                "turbo/no-undeclared-env-vars": "error",
                "no-unused-vars": [
                    "error",
                    {
                        argsIgnorePattern: "^_",
                        varsIgnorePattern: "^_",
                    },
                ],
            },
        },
        {
            files: ["**/*.{ts,mts,cts}"],
            languageOptions: typeScriptLanguageOptions({ jsx: false }),
        },
        {
            files: ["**/*.tsx"],
            languageOptions: typeScriptLanguageOptions({ jsx: true }),
        },
        {
            files: ["**/*.{ts,tsx,mts,cts}"],
            rules: {
                // Babel's scope analysis does not count a name used only in a
                // parameter, return or variable annotation, so both rules
                // would report false errors. TypeScript reports undefined
                // names, and @repo/tsconfig turns on noUnusedLocals and
                // noUnusedParameters, so tsc reports unused names instead.
                "no-undef": "off",
                "no-unused-vars": "off",
            },
        },
        {
            files: ["src/**/*.{ts,tsx,js,mjs,cjs}"],
            languageOptions: {
                globals: globalsForLayer(layer),
            },
            rules: {
                "no-restricted-imports": restrictedImportsForLayer(layer),
                "no-restricted-syntax": restrictedSyntaxForLayer(layer),
            },
        },
        {
            files: ["*.{js,mjs,cjs,ts}", "scripts/**/*.{js,mjs,ts}"],
            ignores: ["src/**"],
            languageOptions: {
                globals: globals.node,
            },
            rules: {
                "no-restricted-imports": restrictedImportsForLayer("node"),
                "no-restricted-syntax": restrictedSyntaxForLayer("node"),
            },
        },
    ];

    if (layer === "react") {
        configs.push({
            files: ["src/**/*.{ts,tsx,js,mjs,cjs}"],
            plugins: {
                // The plugin types its legacy `configs.flat` entry in a shape
                // ESLint's Plugin type does not allow. ESLint loads the
                // plugin the same way at run time, so only the types disagree.
                "react-hooks": /** @type {import("eslint").ESLint.Plugin} */ (
                    /** @type {unknown} */ (reactHooksPlugin)
                ),
            },
            rules: {
                ...reactHooksPlugin.configs.flat.recommended.rules,
            },
        });
    }

    configs.push(eslintConfigPrettier);

    return configs;
}

/**
 * @param {unknown} layer
 * @returns {asserts layer is import("./types.d.ts").PackageLayerType}
 */
function assertPackageLayer(layer) {
    if (typeof layer !== "string" || !packageLayers.includes(layer)) {
        throw new TypeError(
            `layer must be "core", "react", or "node". Received ${JSON.stringify(layer)}.`,
        );
    }
}

/**
 * Library layers run in the browser and on the server, so they get the
 * browser globals; the core touches the DOM only when a function runs
 * (I-9), which lint cannot tell apart from module load. Node keeps the
 * full Node global set.
 *
 * @param {import("./types.d.ts").PackageLayerType} layer
 */
function globalsForLayer(layer) {
    if (layer === "node") return globals.node;
    return globals.browser;
}

/**
 * `no-restricted-imports` entry for static `import` and `export`
 * declarations.
 *
 * @param {import("./types.d.ts").PackageLayerType} layer
 * @returns {import("eslint").Linter.RuleEntry}
 */
function restrictedImportsForLayer(layer) {
    return [
        "error",
        {
            patterns: importBansForLayer(layer).map(({ pattern, message }) => ({
                regex: pattern,
                message,
            })),
        },
    ];
}

/**
 * `no-restricted-syntax` entry for `import()` and `require()`.
 *
 * `no-restricted-imports` only sees static `import` and `export`
 * declarations. Dynamic import and `require()` are a different AST, so the
 * same patterns are applied here. The specifier may be a string or a
 * template literal with no substitutions. A specifier built with `${}` or
 * concatenation is not known until run time, so no selector can match it.
 * Slashes in the pattern are escaped because the selector stores the
 * expression between `/` delimiters.
 *
 * @param {import("./types.d.ts").PackageLayerType} layer
 * @returns {import("eslint").Linter.RuleEntry}
 */
function restrictedSyntaxForLayer(layer) {
    const selectors = importBansForLayer(layer).flatMap(
        ({ pattern, message }) => {
            const expression = pattern.replaceAll("/", "\\/");

            /** @param {string} specifier */
            const templateLiteralWithoutSubstitutions = (specifier) =>
                `[${specifier}.type='TemplateLiteral'][${specifier}.expressions.length=0][${specifier}.quasis.0.value.cooked=/${expression}/]`;

            return [
                {
                    selector: `ImportExpression[source.value=/${expression}/]`,
                    message,
                },
                {
                    selector: `ImportExpression${templateLiteralWithoutSubstitutions("source")}`,
                    message,
                },
                {
                    selector: `CallExpression[callee.name='require'][arguments.0.value=/${expression}/]`,
                    message,
                },
                {
                    selector: `CallExpression[callee.name='require']${templateLiteralWithoutSubstitutions("arguments.0")}`,
                    message,
                },
            ];
        },
    );

    return ["error", ...selectors, interfaceDeclarationBan];
}

/**
 * Import patterns rejected for `layer`, each with the message ESLint shows.
 *
 * Every layer rejects a deep `@sgx4u` import. Both library layers also
 * reject Node built-ins. The core also rejects React, React DOM, Next.js
 * and the React layer.
 *
 * @param {import("./types.d.ts").PackageLayerType} layer
 * @returns {{ pattern: string, message: string }[]}
 */
function importBansForLayer(layer) {
    const bans = [{ pattern: deepImportPattern, message: deepImportMessage }];

    if (layer === "core" || layer === "react") {
        bans.push({
            pattern: builtinImportPattern,
            message: browserBuiltinMessage,
        });
    }

    if (layer === "core") {
        bans.push({
            pattern: frameworkImportPattern,
            message: frameworkImportMessage,
        });
    }

    return bans;
}

/**
 * Escapes a module name so it is literal text inside a regular expression.
 *
 * @param {string} value
 * @returns {string}
 */
function escapeRegularExpression(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
