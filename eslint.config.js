import { defineRootConfig } from "@repo/eslint-config";

export default [
    ...defineRootConfig(),
    {
        files: ["scripts/pnpm-process.mjs", "scripts/upload-registry.mjs"],
        rules: {
            // These scripts read variables that pnpm or release.yml sets.
            // They are not turbo tasks, so the variables stay out of
            // globalPassThroughEnv.
            "turbo/no-undeclared-env-vars": [
                "error",
                {
                    allowList: ["^GITHUB_REF_NAME$", "^npm_execpath$"],
                },
            ],
        },
    },
];
