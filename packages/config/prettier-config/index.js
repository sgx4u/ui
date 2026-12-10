/**
 * Prettier options for this repository.
 *
 * Copied by hand from the toolkit's private `@sgx4u/prettier-config`, which
 * is not published. Keep the two objects identical. `tabWidth` is 4,
 * matching `.editorconfig`. The other fields are Prettier 3 defaults,
 * written here so a later Prettier release keeps the same format.
 *
 * @type {import("prettier").Config}
 */
const prettierConfig = {
    semi: true,
    singleQuote: false,
    trailingComma: "all",
    printWidth: 80,
    arrowParens: "always",
    tabWidth: 4,
};

export default prettierConfig;
