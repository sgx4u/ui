import { expect, test } from "vitest";
import { TokenCompileError, compileTokens } from "./compile-tokens.js";
import defaultTokens from "./default.tokens.json" with { type: "json" };

const red = {
    colorSpace: "srgb",
    components: [1, 0, 0],
    hex: "#ff0000",
};

const painted = {
    color: {
        $type: "color",
        bg: { $value: red },
    },
};

function themes(
    light: unknown,
    dark: unknown = light,
): { light: unknown; dark: unknown } {
    return { light, dark };
}

/** A valid dark Theme, so a broken light Theme is the one named in the error. */
function broken(light: unknown): { light: unknown; dark: unknown } {
    return { light, dark: painted };
}

function expectFailure(
    document: unknown,
    tokenName: string,
    detail: string,
): void {
    let caught: unknown;
    try {
        compileTokens(document);
    } catch (error) {
        caught = error;
    }
    expect(caught).toBeInstanceOf(TokenCompileError);
    const error = caught as TokenCompileError;
    expect(error.name).toBe("TokenCompileError");
    expect(error.tokenName).toBe(tokenName);
    expect(error.message).toBe(`Token "${tokenName}" ${detail}`);
}

test("importing the compiler does not compile a Token file", () => {
    expect(typeof compileTokens).toBe("function");
    expect(defaultTokens).toMatchObject({ light: {}, dark: {} });
});

test("the default Token file compiles to light, dark, and @theme inline", () => {
    const css = compileTokens(defaultTokens);
    expect(css).toBe(compileTokens(structuredClone(defaultTokens)));
    expect(css.startsWith(":root {\n")).toBe(true);
    expect(css).toContain("\n.dark {\n");
    expect(css).toContain("\n@theme inline {\n");
    expect(css.endsWith("}\n")).toBe(true);
    expect(css).toContain("    --background: #ffffff;");
    expect(css).toContain("    --background: #171717;");
    expect(css).toContain("    --primary-foreground: #ffffff;");
    expect(css).toContain("    --color-background: var(--background);");
    expect(css).toContain("    --tone-1: #06b6d4;");
    expect(css).toContain("    --tone-1: #22d3ee;");
    expect(css).toContain("    --color-tone-1: var(--tone-1);");
    expect(css).toContain("    --radius: 0.5rem;");
    expect(css).toContain("    --radius-sm: calc(var(--radius) - 4px);");
    expect(css).toContain("    --radius-md: calc(var(--radius) - 2px);");
    expect(css).toContain("    --radius-lg: var(--radius);");
    expect(css).toContain("    --radius-xl: calc(var(--radius) + 4px);");
    expect(css).toContain('    --font-inter: "Inter", sans-serif;');
    expect(css).toContain('    --font-playfair: "Playfair Display", serif;');
    expect(css).toContain("    --font-inter: var(--font-inter);");
    expect(css).toContain("    --border: #e5e5e5;");
    expect(css).toContain("    --border: #737373;");
    expect(css).not.toContain("{light.");
    expect(css).not.toContain("{dark.");
    expect(css.match(/\{/g)?.length).toBe(3);
});

test("the same Tokens compile to the same CSS when the keys are reordered", () => {
    const forward = themes({
        color: {
            $type: "color",
            b: { $value: red },
            a: { $value: red },
        },
    });
    const backward = {
        dark: {
            color: {
                a: { $value: red },
                $type: "color",
                b: { $value: red },
            },
        },
        light: {
            color: {
                a: { $value: red },
                $type: "color",
                b: { $value: red },
            },
        },
    };
    const css = compileTokens(forward);
    expect(css).toBe(compileTokens(backward));
    expect(css.indexOf("--a:")).toBeLessThan(css.indexOf("--b:"));
});

test("aliases, references, and Tailwind namespaces resolve", () => {
    const shared = {
        color: { $type: "color", ink: { $value: red } },
    };
    const theme = {
        color: {
            $type: "color",
            text: { $value: "{shared.color.ink}" },
            ref: { $ref: "#/shared/color/ink/$value" },
        },
        paint: {
            $type: "color",
            bg: {
                $description: "A colour outside the color group.",
                $value: {
                    colorSpace: "srgb",
                    components: [0, 1, 0],
                },
            },
        },
        font: {
            $type: "fontFamily",
            sans: { $value: ["Inter", "sans-serif"] },
        },
        family: {
            sans: { $type: "fontFamily", $value: "Inter" },
        },
        radius: {
            $type: "dimension",
            md: { $value: { value: 0.5, unit: "rem" } },
        },
        spacing: {
            $type: "dimension",
            sm: { $value: { value: 4, unit: "px" } },
        },
        measure: {
            $type: "dimension",
            md: { $value: { value: 0, unit: "px" } },
        },
    };
    const css = compileTokens({ shared, ...themes(theme) });
    expect(css).toContain("    --text: #ff0000;");
    expect(css).toContain("    --ref: #ff0000;");
    expect(css).toContain("    --color-paint-bg: var(--paint-bg);");
    expect(css).toContain("    --paint-bg: color(srgb 0 1 0 / 1);");
    expect(css).toContain('    --font-sans: "Inter", sans-serif;');
    expect(css).toContain("    --font-sans: var(--font-sans);");
    expect(css).toContain('    --font-family-sans: "Inter";');
    expect(css).toContain("    --font-family-sans: var(--font-family-sans);");
    expect(css).toContain("    --radius-md: var(--radius-md);");
    expect(css).toContain("    --spacing-sm: var(--spacing-sm);");
    expect(css).toContain("    --measure-md: var(--measure-md);");
    expect(css).toContain("    --measure-md: 0px;");
    expect(css).toContain("    --spacing-sm: 4px;");
    expect(css).toContain("    --radius-md: 0.5rem;");
    expect(css).not.toContain("shared");
});

test("a cycle or a missing alias is rejected by name", () => {
    expectFailure(
        broken({
            color: {
                $type: "color",
                a: { $value: "{light.color.b}" },
                b: { $value: "{light.color.a}" },
            },
        }),
        "light.color.a",
        "is part of an alias cycle: light.color.a -> light.color.b -> light.color.a.",
    );
    expectFailure(
        broken({
            color: {
                $type: "color",
                text: { $value: "{light.color.missing}" },
            },
        }),
        "light.color.text",
        'aliases "light.color.missing", which is not a token.',
    );
    expectFailure(
        broken({
            color: {
                $type: "color",
                text: { $value: "{light.size.md}" },
            },
            size: {
                $type: "dimension",
                md: { $value: { value: 1, unit: "px" } },
            },
        }),
        "light.color.text",
        'is a color alias of dimension token "light.size.md".',
    );
});

test("each invalid shape is rejected with a message that names the Token", () => {
    const cases: Array<[unknown, string, string]> = [
        [null, "(root)", "must be a JSON object."],
        [[], "(root)", "must be a JSON object."],
        ["no", "(root)", "must be a JSON object."],
        [{ dark: painted }, "light", "must be a group."],
        [{ light: painted }, "dark", "must be a group."],
        [broken([]), "light", "must be a group."],
        [broken({ $value: red }), "light", "must be a group."],
        [broken({ $ref: "#/x/$value" }), "light", "must be a group."],
        [
            { $type: 1, ...broken(painted) },
            "(root)",
            "has a $type that is not a string.",
        ],
        [
            broken({ $type: 1, color: painted.color }),
            "light",
            "has a $type that is not a string.",
        ],
        [
            { $value: red, ...broken(painted) },
            "(root)",
            "has unsupported property $value.",
        ],
        [
            broken({ $extends: {}, ...painted }),
            "light",
            "has unsupported property $extends.",
        ],
        [
            broken({ $root: { $value: red }, ...painted }),
            "light",
            "has unsupported property $root.",
        ],
        [
            broken({ "a.b": { $type: "color", $value: red } }),
            "light.a.b",
            "has a name that cannot be a path.",
        ],
        [
            broken({ color: { $type: "color", bg: 1 } }),
            "light.color.bg",
            "must be an object.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    bg: { $value: red, $ref: "#/x/$value" },
                },
            }),
            "light.color.bg",
            "cannot have both $value and $ref.",
        ],
        [
            broken({ color: { bg: { $value: red } } }),
            "light.color.bg",
            "has no $type.",
        ],
        [
            broken({
                color: { $type: "color", bg: { $type: 1, $value: red } },
            }),
            "light.color.bg",
            "has a $type that is not a string.",
        ],
        [
            broken({
                color: { $type: "color", bg: { $value: red, note: true } },
            }),
            "light.color.bg",
            'cannot contain "note" beside its value.',
        ],
        [
            broken({ color: { $type: "shadow", bg: { $value: {} } } }),
            "light.color.bg",
            "has unsupported type shadow.",
        ],
        [
            broken({ color: { $type: "color", bg: { $value: null } } }),
            "light.color.bg",
            "has a color value that is not an object.",
        ],
        [
            broken({ color: { $type: "color", bg: { $value: [] } } }),
            "light.color.bg",
            "has a color value that is not an object.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    bg: { $value: { ...red, colorSpace: "display-p3" } },
                },
            }),
            "light.color.bg",
            "has a color space other than srgb.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    bg: { $value: { colorSpace: "srgb", hex: "#ff0000" } },
                },
            }),
            "light.color.bg",
            "has a color value without 3 components.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    bg: {
                        $value: {
                            colorSpace: "srgb",
                            components: [1, 0],
                            hex: "#ff0000",
                        },
                    },
                },
            }),
            "light.color.bg",
            "has a color value without 3 components.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    bg: {
                        $value: {
                            colorSpace: "srgb",
                            components: [1.2, 0, 0],
                        },
                    },
                },
            }),
            "light.color.bg",
            "has a color component outside 0 to 1.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    bg: {
                        $value: {
                            colorSpace: "srgb",
                            components: ["bad", 0, 0],
                        },
                    },
                },
            }),
            "light.color.bg",
            "has a color component outside 0 to 1.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    bg: { $value: { ...red, alpha: 2 } },
                },
            }),
            "light.color.bg",
            "has an alpha outside 0 to 1.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    bg: { $value: { ...red, alpha: "half" } },
                },
            }),
            "light.color.bg",
            "has an alpha outside 0 to 1.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    bg: { $value: { ...red, hex: "#fff" } },
                },
            }),
            "light.color.bg",
            "has a hex value that is not 6 digits.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    bg: { $value: { ...red, hex: 12 } },
                },
            }),
            "light.color.bg",
            "has a hex value that is not 6 digits.",
        ],
        [
            broken({ size: { $type: "dimension", md: { $value: "4px" } } }),
            "light.size.md",
            "has a dimension value that is not an object.",
        ],
        [
            broken({
                size: {
                    $type: "dimension",
                    md: { $value: { value: "4", unit: "px" } },
                },
            }),
            "light.size.md",
            "has a dimension value that is not a number.",
        ],
        [
            broken({
                size: {
                    $type: "dimension",
                    md: {
                        $value: { value: Number.POSITIVE_INFINITY, unit: "px" },
                    },
                },
            }),
            "light.size.md",
            "has a dimension value that is not a number.",
        ],
        [
            broken({
                size: {
                    $type: "dimension",
                    md: { $value: { value: 4, unit: "em" } },
                },
            }),
            "light.size.md",
            "has a dimension unit other than px or rem.",
        ],
        [
            broken({ font: { $type: "fontFamily", sans: { $value: [] } } }),
            "light.font.sans",
            "has a font family that is empty.",
        ],
        [
            broken({ font: { $type: "fontFamily", sans: { $value: 1 } } }),
            "light.font.sans",
            "has a font family that is empty.",
        ],
        [
            broken({ font: { $type: "fontFamily", sans: { $value: [""] } } }),
            "light.font.sans",
            "has a font family that is empty.",
        ],
        [
            broken({ font: { $type: "fontFamily", sans: { $value: [1] } } }),
            "light.font.sans",
            "has a font family that is empty.",
        ],
        [
            broken({
                color: { $type: "color", text: { $ref: 1 } },
            }),
            "light.color.text",
            "has a $ref that is not a JSON pointer.",
        ],
        [
            broken({
                color: {
                    $type: "color",
                    text: { $ref: "https://example.com" },
                },
            }),
            "light.color.text",
            "has a $ref that is not a JSON pointer.",
        ],
        [
            broken({
                color: { $type: "color", text: { $ref: "#/shared/color/ink" } },
            }),
            "light.color.text",
            "has a $ref that does not point at a token value.",
        ],
        [
            broken({
                color: { $type: "color", text: { $ref: "#/$value" } },
            }),
            "light.color.text",
            "has a $ref that does not point at a token value.",
        ],
        [
            themes(painted, { color: { $type: "color", fg: { $value: red } } }),
            "dark.color.bg",
            "is missing.",
        ],
        [
            themes(
                { color: { $type: "color", bg: { $value: red } } },
                {
                    color: {
                        $type: "color",
                        bg: { $value: red },
                        fg: { $value: red },
                    },
                },
            ),
            "light.color.fg",
            "is missing.",
        ],
        [
            themes(painted, {
                color: {
                    $type: "dimension",
                    bg: { $value: { value: 1, unit: "px" } },
                },
            }),
            "dark.color.bg",
            "is a dimension token, while light.color.bg is a color token.",
        ],
    ];

    for (const [document, tokenName, detail] of cases) {
        expectFailure(document, tokenName, detail);
    }
});

test("colour components of none, a translucent alpha, and quoted fonts compile", () => {
    const css = compileTokens(
        themes({
            color: {
                $type: "color",
                wash: {
                    $value: {
                        colorSpace: "srgb",
                        components: ["none", 0, 1],
                        alpha: 0.5,
                        hex: "#FF0000",
                    },
                },
                solid: {
                    $value: {
                        colorSpace: "srgb",
                        components: [0, 0, 1],
                        alpha: 1,
                        hex: "#0000FF",
                    },
                },
            },
            font: {
                $type: "fontFamily",
                display: {
                    $value: [
                        "sans-serif",
                        "Inter",
                        "Playfair Display",
                        'A"B',
                        "A\\B",
                    ],
                },
            },
        }),
    );
    expect(css).toContain("    --wash: color(srgb none 0 1 / 0.5);");
    expect(css).toContain("    --solid: #0000ff;");
    expect(css).toContain(
        '    --font-display: sans-serif, "Inter", "Playfair Display", "A\\"B", "A\\\\B";',
    );
});

test("a plain string that is not an alias is not resolved as one", () => {
    expectFailure(
        broken({
            color: { $type: "color", bg: { $value: "{not.closed" } },
        }),
        "light.color.bg",
        "has a color value that is not an object.",
    );
});
