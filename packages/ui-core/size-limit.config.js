/**
 * One limit per public entry of the core, measured minified and brotlied
 * with every shared chunk it loads. The React entry has its own limit in
 * `packages/ui-react`.
 *
 * @type {import("size-limit").SizeLimitConfig}
 */
const sizeLimitConfig = [
    { name: "root", path: "dist/index.js", limit: "0.1 kB", brotli: true },
];

export default sizeLimitConfig;
