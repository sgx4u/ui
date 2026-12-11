/**
 * Compiles a DTCG 2025.10 Token file into CSS.
 *
 * The file must contain a `light` group and a `dark` group. Those are the
 * Themes. Other groups are shared Tokens: they can be alias targets, and
 * they are not written into the CSS. Calling this function is the only
 * way a file is compiled. Importing this module does not read or compile
 * anything. `:root` and `.dark` use the theme's short names, such as
 * `--background`. `@theme inline` maps Tailwind names onto them.
 */

const groupProperties = new Set([
    "$type",
    "$description",
    "$deprecated",
    "$extensions",
]);

const tokenProperties = new Set([
    "$value",
    "$ref",
    "$type",
    "$description",
    "$deprecated",
    "$extensions",
]);

const genericFonts = new Set([
    "serif",
    "sans-serif",
    "monospace",
    "cursive",
    "fantasy",
    "system-ui",
    "ui-serif",
    "ui-sans-serif",
    "ui-monospace",
    "ui-rounded",
    "emoji",
    "math",
    "fangsong",
]);

type TokenRecord = Record<string, unknown>;

type CollectedToken = {
    path: string;
    typeName: string;
    value: unknown;
};

type ResolvedToken = {
    typeName: "color" | "dimension" | "fontFamily";
    css: string;
};

/**
 * Thrown when a Token file cannot be compiled.
 *
 * `tokenName` is the DTCG path, such as `light.color.background`. The
 * message includes that path.
 */
export class TokenCompileError extends Error {
    readonly tokenName: string;

    constructor(tokenName: string, detail: string) {
        super(`Token "${tokenName}" ${detail}`);
        this.name = "TokenCompileError";
        this.tokenName = tokenName;
    }
}

/**
 * Compiles `document` to `:root`, `.dark`, and an `@theme inline` block.
 *
 * The same document always produces the same CSS. Property order follows
 * the Token path, not the order of keys in the file.
 *
 * @throws {@link TokenCompileError} When the file is not a DTCG object, a Theme is missing, or a Token's type, value, or alias is invalid.
 */
export function compileTokens(document: unknown): string {
    if (!isRecord(document)) {
        throw new TokenCompileError("(root)", "must be a JSON object.");
    }
    requireGroup(document, "light");
    requireGroup(document, "dark");

    const tokens: CollectedToken[] = [];
    collect(document, "", undefined, tokens);
    const byPath = new Map(tokens.map((token) => [token.path, token]));
    const resolved = new Map<string, ResolvedToken>();
    for (const token of tokens) {
        resolveToken(token.path, byPath, resolved, []);
    }

    const lightPaths = themePaths("light", byPath);
    const darkPaths = themePaths("dark", byPath);
    const darkSet = new Set(darkPaths);
    for (const themePath of lightPaths) {
        if (!darkSet.has(themePath)) {
            throw new TokenCompileError(`dark.${themePath}`, "is missing.");
        }
    }
    const lightSet = new Set(lightPaths);
    for (const themePath of darkPaths) {
        if (!lightSet.has(themePath)) {
            throw new TokenCompileError(`light.${themePath}`, "is missing.");
        }
    }

    const lines = lightPaths.map((themePath) => {
        const light = resolved.get(`light.${themePath}`) as ResolvedToken;
        const dark = resolved.get(`dark.${themePath}`) as ResolvedToken;
        if (light.typeName !== dark.typeName) {
            throw new TokenCompileError(
                `dark.${themePath}`,
                `is a ${dark.typeName} token, while light.${themePath} is a ${light.typeName} token.`,
            );
        }
        const runtime = runtimeName(themePath, light.typeName);
        return {
            runtime,
            theme: themeDeclarations(themePath, light.typeName, runtime),
            light: light.css,
            dark: dark.css,
        };
    });

    return [
        block(
            ":root",
            lines.map((line) => `${line.runtime}: ${line.light};`),
        ),
        block(
            ".dark",
            lines.map((line) => `${line.runtime}: ${line.dark};`),
        ),
        block(
            "@theme inline",
            lines.flatMap((line) => line.theme),
        ),
    ]
        .join("\n\n")
        .concat("\n");
}

function requireGroup(document: TokenRecord, name: string): void {
    const group = document[name];
    if (!isRecord(group) || "$value" in group || "$ref" in group) {
        throw new TokenCompileError(name, "must be a group.");
    }
}

function collect(
    node: TokenRecord,
    path: string,
    inheritedType: string | undefined,
    into: CollectedToken[],
): void {
    rejectUnknownProperties(node, path, groupProperties);
    const groupType =
        typeof node.$type === "string" ? node.$type : inheritedType;
    if ("$type" in node && typeof node.$type !== "string") {
        throw new TokenCompileError(
            path === "" ? "(root)" : path,
            "has a $type that is not a string.",
        );
    }

    const names = Object.keys(node)
        .filter((key) => !key.startsWith("$"))
        .sort();
    for (const name of names) {
        const childPath = path === "" ? name : `${path}.${name}`;
        if (/[.{}]/.test(name)) {
            throw new TokenCompileError(
                childPath,
                "has a name that cannot be a path.",
            );
        }
        const child = node[name];
        if (!isRecord(child)) {
            throw new TokenCompileError(childPath, "must be an object.");
        }
        if ("$value" in child || "$ref" in child) {
            into.push(readToken(child, childPath, groupType));
            continue;
        }
        collect(child, childPath, groupType, into);
    }
}

function readToken(
    node: TokenRecord,
    path: string,
    inheritedType: string | undefined,
): CollectedToken {
    if ("$value" in node && "$ref" in node) {
        throw new TokenCompileError(path, "cannot have both $value and $ref.");
    }
    rejectUnknownProperties(node, path, tokenProperties);
    for (const key of Object.keys(node)) {
        if (!key.startsWith("$")) {
            throw new TokenCompileError(
                path,
                `cannot contain "${key}" beside its value.`,
            );
        }
    }
    if ("$type" in node && typeof node.$type !== "string") {
        throw new TokenCompileError(path, "has a $type that is not a string.");
    }
    const typeName =
        typeof node.$type === "string" ? node.$type : inheritedType;
    if (typeName === undefined) {
        throw new TokenCompileError(path, "has no $type.");
    }
    return {
        path,
        typeName,
        value: "$ref" in node ? { $ref: node.$ref } : node.$value,
    };
}

function rejectUnknownProperties(
    node: TokenRecord,
    path: string,
    allowed: Set<string>,
): void {
    for (const key of Object.keys(node)) {
        if (key.startsWith("$") && !allowed.has(key)) {
            throw new TokenCompileError(
                path === "" ? "(root)" : path,
                `has unsupported property ${key}.`,
            );
        }
    }
}

function resolveToken(
    path: string,
    byPath: Map<string, CollectedToken>,
    resolved: Map<string, ResolvedToken>,
    stack: string[],
): ResolvedToken {
    const cached = resolved.get(path);
    if (cached) return cached;
    const token = byPath.get(path) as CollectedToken;
    if (stack.includes(path)) {
        throw new TokenCompileError(
            path,
            `is part of an alias cycle: ${[...stack, path].join(" -> ")}.`,
        );
    }
    const target = aliasTarget(token.value, path);
    if (target !== undefined) {
        if (!byPath.has(target)) {
            throw new TokenCompileError(
                path,
                `aliases "${target}", which is not a token.`,
            );
        }
        const concrete = resolveToken(target, byPath, resolved, [
            ...stack,
            path,
        ]);
        if (concrete.typeName !== token.typeName) {
            throw new TokenCompileError(
                path,
                `is a ${token.typeName} alias of ${concrete.typeName} token "${target}".`,
            );
        }
        resolved.set(path, concrete);
        return concrete;
    }
    const concrete = parseConcrete(token);
    resolved.set(path, concrete);
    return concrete;
}

function aliasTarget(value: unknown, path: string): string | undefined {
    if (typeof value === "string") {
        const match = /^\{([^{}]+)\}$/.exec(value);
        const target = match?.[1];
        if (target === undefined) return undefined;
        return target;
    }
    if (!isRecord(value) || !("$ref" in value)) return undefined;
    if (typeof value.$ref !== "string" || !value.$ref.startsWith("#/")) {
        throw new TokenCompileError(
            path,
            "has a $ref that is not a JSON pointer.",
        );
    }
    if (!value.$ref.endsWith("/$value")) {
        throw new TokenCompileError(
            path,
            "has a $ref that does not point at a token value.",
        );
    }
    const body = value.$ref.slice(2, -"/$value".length);
    if (body === "") {
        throw new TokenCompileError(
            path,
            "has a $ref that does not point at a token value.",
        );
    }
    return body
        .split("/")
        .map((part) => part.replaceAll("~1", "/").replaceAll("~0", "~"))
        .join(".");
}

function parseConcrete(token: CollectedToken): ResolvedToken {
    if (token.typeName === "color") {
        return { typeName: "color", css: colorCss(token.value, token.path) };
    }
    if (token.typeName === "dimension") {
        return {
            typeName: "dimension",
            css: dimensionCss(token.value, token.path),
        };
    }
    if (token.typeName === "fontFamily") {
        return {
            typeName: "fontFamily",
            css: fontFamilyCss(token.value, token.path),
        };
    }
    throw new TokenCompileError(
        token.path,
        `has unsupported type ${token.typeName}.`,
    );
}

function colorCss(value: unknown, path: string): string {
    if (!isRecord(value)) {
        throw new TokenCompileError(
            path,
            "has a color value that is not an object.",
        );
    }
    if (value.colorSpace !== "srgb") {
        throw new TokenCompileError(path, "has a color space other than srgb.");
    }
    if (!Array.isArray(value.components) || value.components.length !== 3) {
        throw new TokenCompileError(
            path,
            "has a color value without 3 components.",
        );
    }
    const components = value.components.map((component) => {
        if (component === "none") return "none";
        if (typeof component !== "number" || !withinUnit(component)) {
            throw new TokenCompileError(
                path,
                "has a color component outside 0 to 1.",
            );
        }
        return String(component);
    });
    const alpha = value.alpha === undefined ? 1 : value.alpha;
    if (typeof alpha !== "number" || !withinUnit(alpha)) {
        throw new TokenCompileError(path, "has an alpha outside 0 to 1.");
    }
    let hex: string | undefined;
    if (value.hex !== undefined) {
        if (
            typeof value.hex !== "string" ||
            !/^#[0-9a-fA-F]{6}$/.test(value.hex)
        ) {
            throw new TokenCompileError(
                path,
                "has a hex value that is not 6 digits.",
            );
        }
        hex = value.hex.toLowerCase();
    }
    const opaque = alpha === 1 && components.every((part) => part !== "none");
    if (opaque && hex !== undefined) return hex;
    return `color(srgb ${components.join(" ")} / ${String(alpha)})`;
}

function dimensionCss(value: unknown, path: string): string {
    if (!isRecord(value)) {
        throw new TokenCompileError(
            path,
            "has a dimension value that is not an object.",
        );
    }
    if (typeof value.value !== "number" || !Number.isFinite(value.value)) {
        throw new TokenCompileError(
            path,
            "has a dimension value that is not a number.",
        );
    }
    if (value.unit !== "px" && value.unit !== "rem") {
        throw new TokenCompileError(
            path,
            "has a dimension unit other than px or rem.",
        );
    }
    return `${String(value.value)}${value.unit}`;
}

function fontFamilyCss(value: unknown, path: string): string {
    const names = typeof value === "string" ? [value] : value;
    if (!Array.isArray(names) || names.length === 0) {
        throw new TokenCompileError(path, "has a font family that is empty.");
    }
    return names
        .map((name) => {
            if (typeof name !== "string" || name === "") {
                throw new TokenCompileError(
                    path,
                    "has a font family that is empty.",
                );
            }
            if (genericFonts.has(name)) return name;
            return `"${name.replaceAll("\\", "\\\\").replaceAll('"', '\\"')}"`;
        })
        .join(", ");
}

function themePaths(
    theme: string,
    byPath: Map<string, CollectedToken>,
): string[] {
    const prefix = `${theme}.`;
    return [...byPath.keys()]
        .filter((path) => path.startsWith(prefix))
        .map((path) => path.slice(prefix.length))
        .sort();
}

function runtimeName(
    themePath: string,
    typeName: ResolvedToken["typeName"],
): string {
    if (typeName === "color") {
        const rest = themePath.startsWith("color.")
            ? themePath.slice("color.".length)
            : themePath;
        return `--${rest.replaceAll(".", "-")}`;
    }
    if (typeName === "fontFamily") {
        const rest = themePath.startsWith("font.")
            ? themePath.slice("font.".length)
            : themePath;
        return `--font-${rest.replaceAll(".", "-")}`;
    }
    if (themePath === "radius") return "--radius";
    if (themePath.startsWith("radius.")) {
        return `--radius-${themePath.slice("radius.".length).replaceAll(".", "-")}`;
    }
    if (themePath.startsWith("spacing.")) {
        return `--spacing-${themePath.slice("spacing.".length).replaceAll(".", "-")}`;
    }
    return `--${themePath.replaceAll(".", "-")}`;
}

function themeDeclarations(
    themePath: string,
    typeName: ResolvedToken["typeName"],
    runtime: string,
): string[] {
    if (themePath === "radius") {
        return [
            `--radius-sm: calc(var(${runtime}) - 4px);`,
            `--radius-md: calc(var(${runtime}) - 2px);`,
            `--radius-lg: var(${runtime});`,
            `--radius-xl: calc(var(${runtime}) + 4px);`,
        ];
    }
    return [`${themeVariable(themePath, typeName)}: var(${runtime});`];
}

function themeVariable(
    themePath: string,
    typeName: ResolvedToken["typeName"],
): string {
    if (typeName === "color") {
        const rest = themePath.startsWith("color.")
            ? themePath.slice("color.".length)
            : themePath;
        return `--color-${rest.replaceAll(".", "-")}`;
    }
    if (typeName === "fontFamily") {
        const rest = themePath.startsWith("font.")
            ? themePath.slice("font.".length)
            : themePath;
        return `--font-${rest.replaceAll(".", "-")}`;
    }
    if (themePath.startsWith("radius.")) {
        return `--radius-${themePath.slice("radius.".length).replaceAll(".", "-")}`;
    }
    if (themePath.startsWith("spacing.")) {
        return `--spacing-${themePath.slice("spacing.".length).replaceAll(".", "-")}`;
    }
    return `--${themePath.replaceAll(".", "-")}`;
}

function block(selector: string, lines: string[]): string {
    return `${selector} {\n${lines.map((line) => `    ${line}`).join("\n")}\n}`;
}

function withinUnit(value: number): boolean {
    return Number.isFinite(value) && value >= 0 && value <= 1;
}

function isRecord(value: unknown): value is TokenRecord {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
