/**
 * One limit for the React entry of `@sgx4u/ui`, measured minified and
 * brotlied with the core chunks it loads. The entry is built by
 * `packages/ui-core`. React and React DOM are peer dependencies and are
 * not counted.
 *
 * @type {import("size-limit").SizeLimitConfig}
 */
const sizeLimitConfig = [
    {
        name: "react",
        path: "../ui-core/dist/react.js",
        limit: "0.1 kB",
        brotli: true,
        ignore: ["react", "react-dom"],
    },
];

export default sizeLimitConfig;
