import { config as baseConfig } from "@repo/eslint-config/base";
import globals from "globals";

// Root lint covers the repository scripts and root config files. Apps and
// packages lint themselves through `turbo run lint`, so they are ignored here
// and each file is linted once.
export default [
    {
        ignores: ["apps/**", "packages/**"],
    },
    ...baseConfig,
    {
        languageOptions: {
            globals: globals.node,
        },
        rules: {
            // Same as the toolkit preset: a leading underscore marks a
            // parameter a callback signature requires but the body ignores.
            "no-unused-vars": [
                "error",
                { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
            ],
        },
    },
    {
        files: [
            "scripts/publish-packages.mjs",
            "scripts/publish-beta-snapshot.mjs",
            "scripts/pnpm-process.mjs",
        ],
        rules: {
            // These scripts are `node scripts/...` from release.yml. They are
            // not turbo tasks, so their variables stay out of
            // globalPassThroughEnv. Putting them there would hand the values
            // to every task without affecting the cache.
            "turbo/no-undeclared-env-vars": [
                "error",
                {
                    allowList: [
                        "^GITHUB_REF_NAME$",
                        "^CHANGESETS_OUTPUT$",
                        "^npm_execpath$",
                    ],
                },
            ],
        },
    },
];
