import { definePackageConfig } from "@repo/eslint-config";

/** Lint config for `@sgx4u/ui`. The core layer rejects React and Node built-ins. */
export default definePackageConfig({ layer: "core" });
