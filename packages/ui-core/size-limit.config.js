/** @type {import("size-limit").SizeLimitConfig} */
const sizeLimitConfig = [
    {
        name: "root",
        path: "dist/index.js",
        limit: "4 kB",
        brotli: true,
    },
];

export default sizeLimitConfig;
