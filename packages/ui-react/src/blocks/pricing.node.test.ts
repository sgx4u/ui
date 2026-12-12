import { createElement, type ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
    agentTools,
    applyBatch,
    callAgentTool,
    changeBlock,
    expandBlock,
    outlinePage,
} from "@sgx4u/ui";
import type {
    AgentSession,
    ExpandedNode,
    PageCatalog,
    PageDocument,
    PageNode,
} from "@sgx4u/ui";
import { expect, test } from "vitest";
import {
    cardDefinition,
    gridDefinition,
    headingDefinition,
    listDefinition,
    sectionDefinition,
    textDefinition,
} from "./layout-definition.js";
import {
    pricingSectionDefinition,
    pricingTierDefinition,
} from "./pricing-definition.js";
import {
    PricingSection,
    PricingTier,
    type PricingSectionProps,
    type PricingTierProps,
} from "./pricing.js";
import { renderPage } from "../renderer/render-page.js";
import type { PageRegistry } from "../renderer/render-page.js";

const documented = [
    's1 PricingSection heading="Simple pricing" columns=3',
    ' t1 PricingTier name=Starter price=$0 period=/month cta="Start free" features=4',
    ' t2 PricingTier name=Pro price=$12 period=/month cta="Upgrade to Pro" features=5 highlighted',
].join("\n");

const editedOutline = [
    's1 PricingSection heading="Simple pricing" columns=3',
    ' t1 PricingTier name=Starter price=$0 period=/month cta="Start free" features=4',
    ' t2 PricingTier name=Pro price=$12 period=/month cta="Upgrade to Pro" features=5',
    ' t3 PricingTier name=Team price=$49 period=/month cta="Start your team" features=3 highlighted',
].join("\n");

const registry: PageRegistry = {
    PricingSection(props) {
        return createElement(PricingSection, props as PricingSectionProps);
    },
    PricingTier(props) {
        return createElement(PricingTier, props as PricingTierProps);
    },
};

const catalog: PageCatalog = {
    components: {
        PricingSection: pricingSectionDefinition,
        PricingTier: pricingTierDefinition,
    },
    children: {
        PricingSection: ["PricingTier"],
        PricingTier: [],
    },
};

function words(length: number): string[] {
    return Array.from({ length }, (_, index) => `item-${index}`);
}

function pricingDocument(withTeam: boolean): PageDocument {
    const nodes: Record<string, PageNode> = {
        s1: {
            id: "s1",
            type: "PricingSection",
            props: { columns: "3", heading: "Simple pricing" },
            children: withTeam ? ["t1", "t2", "t3"] : ["t1", "t2"],
        },
        t1: {
            id: "t1",
            type: "PricingTier",
            props: {
                name: "Starter",
                price: "$0",
                period: "/month",
                cta: "Start free",
                features: words(4),
                highlighted: false,
            },
            children: [],
        },
        t2: {
            id: "t2",
            type: "PricingTier",
            props: {
                name: "Pro",
                price: "$12",
                period: "/month",
                cta: "Upgrade to Pro",
                features: words(5),
                highlighted: true,
            },
            children: [],
        },
    };
    if (withTeam) {
        nodes["t3"] = {
            id: "t3",
            type: "PricingTier",
            props: {
                name: "Team",
                price: "$49",
                period: "/month",
                cta: "Talk to sales",
                features: words(3),
                highlighted: false,
            },
            children: [],
        };
    }
    return { root: "s1", nodes };
}

function session(withTeam: boolean): AgentSession {
    return {
        document: pricingDocument(withTeam),
        catalog,
        components: [pricingSectionDefinition, pricingTierDefinition],
    };
}

function markup(node: ReactElement): string {
    return renderToStaticMarkup(node);
}

test("layout Components are Blocks with theme-token Recipes", () => {
    const layouts = [
        sectionDefinition,
        headingDefinition,
        textDefinition,
        listDefinition,
        cardDefinition,
        gridDefinition,
    ];
    for (const definition of layouts) {
        expect(definition.pattern).toBe("block");
        expect(definition.actions).toEqual([]);
        const classes = [
            ...(definition.recipe.base ?? []),
            ...Object.values(definition.recipe.variants).flatMap((group) =>
                Object.values(group).flat(),
            ),
        ];
        expect(classes.join(" ")).not.toMatch(/#[0-9a-fA-F]{3,8}|oklch|rgb\(/);
    }
    expect(cardDefinition.recipe.base).toEqual([
        "bg-background",
        "text-foreground",
        "border",
        "rounded-md",
        "border-border",
    ]);
});

test("the documented Outline, Agent card, edit and rejection match", () => {
    const components = [pricingSectionDefinition, pricingTierDefinition];
    expect(outlinePage(pricingDocument(false), components)).toBe(documented);
    expect(pricingTierDefinition.agentCard).toBe(
        "PricingTier: props name:text price:text period:text cta:text features:text[] highlighted:bool",
    );
    expect(pricingTierDefinition.actions).toEqual([]);

    const start = session(true);
    const outline = callAgentTool(start, "read_outline", {});
    const cards = callAgentTool(start, "read_cards", agentTools[1]!.example);
    const applied = callAgentTool(start, "apply_batch", agentTools[2]!.example);
    expect([outline.tokens, cards.tokens, applied.tokens]).toEqual([
        80, 26, 44,
    ]);
    expect(applied.output).toContain('"ok":true');
    expect(outlinePage(applied.session.document, components)).toBe(
        editedOutline,
    );

    const rejected = callAgentTool(start, "apply_batch", {
        operations: [
            { op: "update", id: "t3", props: { badge: "x" } },
            { op: "update", id: "t2", props: { highlighted: false } },
        ],
    });
    expect(rejected.session.document).toBe(start.document);
    expect(rejected.output).toContain('"ok":false');
    expect(rejected.output).toContain("is not a Prop");
});

test("the Block renders through the page renderer in both Themes", () => {
    const page = pricingDocument(false);
    const rendered = markup(renderPage(page, registry).element);
    const root = page.nodes["s1"];
    const starter = page.nodes["t1"];
    const pro = page.nodes["t2"];
    expect(root).toBeDefined();
    expect(starter).toBeDefined();
    expect(pro).toBeDefined();
    const written = markup(
        createElement(
            "div",
            { "data-ui-node": "s1" },
            createElement(
                PricingSection,
                root?.props as PricingSectionProps,
                createElement(
                    "div",
                    { "data-ui-node": "t1" },
                    createElement(
                        PricingTier,
                        starter?.props as PricingTierProps,
                    ),
                ),
                createElement(
                    "div",
                    { "data-ui-node": "t2" },
                    createElement(PricingTier, pro?.props as PricingTierProps),
                ),
            ),
        ),
    );
    expect(rendered).toBe(written);
    expect(rendered).toContain(
        '<section class="bg-background text-foreground">',
    );
    expect(rendered).toContain('data-columns="3"');
    expect(rendered).toContain(
        'class="bg-background text-foreground border rounded-md border-border"',
    );
    expect(rendered).toContain(
        'class="bg-background text-foreground border rounded-md border-primary"',
    );
    expect(rendered).toContain(
        'class="bg-primary text-primary-foreground rounded-md px-2 text-sm"',
    );
    expect(rendered.indexOf("<h1")).toBeLessThan(rendered.indexOf("<h2"));
    expect(rendered).not.toContain("<h3");
    expect(rendered).toContain(">Start free</button>");
    expect(rendered).toContain(">Upgrade to Pro</button>");
    expect(rendered.split(">Popular</p>")).toHaveLength(2);

    const withSubheading = markup(
        createElement(PricingSection, {
            heading: "Simple pricing",
            subheading: "For teams",
            columns: "3",
        }),
    );
    expect(withSubheading).toContain(">For teams</p>");
    expect(withSubheading).toContain('data-columns="3"');
});

test("expanded headings do not skip a level", () => {
    const section = expandBlock(pricingSectionDefinition, {
        heading: "Simple pricing",
        subheading: "For teams",
        columns: "3",
    });
    const tier = expandBlock(pricingTierDefinition, {
        name: "Pro",
        price: "$12",
        period: "/month",
        cta: "Upgrade to Pro",
        features: ["Priority support"],
        highlighted: true,
    });
    expect(prop(section, "title", "level")).toBe("1");
    expect(prop(tier, "tierName", "level")).toBe("2");
    expect(prop(tier, "badge", "text")).toBe("Popular");

    const document = pageFrom([section, tier]);
    const outcome = applyBatch(document, [], {
        catalog: {
            components: {
                Heading: {
                    name: "Heading",
                    pattern: "heading",
                    parts: [],
                    schema: headingDefinition.schema,
                },
            },
            children: { Heading: [] },
        },
    });
    expect(outcome.result).toMatchObject({ ok: true, warnings: [] });
});

test("inner Nodes cannot be changed except through exposed Props", () => {
    const sectionProps = { heading: "Simple pricing", columns: "3" };
    expect(
        changeBlock(pricingSectionDefinition, sectionProps, {
            op: "add",
            parent: "section",
        }),
    ).toEqual({ ok: false, reason: "an inner Node cannot be added" });
    expect(
        changeBlock(pricingSectionDefinition, sectionProps, {
            op: "set-node",
            id: "title",
            prop: "level",
            value: "4",
        }),
    ).toEqual({
        ok: false,
        reason: 'Node "title" does not expose "level"',
    });
    expect(sectionProps).toEqual({
        heading: "Simple pricing",
        columns: "3",
    });

    const tierProps = {
        name: "Pro",
        price: "$12",
        period: "/month",
        cta: "Upgrade to Pro",
        features: ["Priority support"],
        highlighted: true,
    };
    expect(
        changeBlock(pricingTierDefinition, tierProps, {
            op: "remove",
            id: "badge",
        }),
    ).toEqual({ ok: false, reason: "an inner Node cannot be removed" });
    expect(
        changeBlock(pricingTierDefinition, tierProps, {
            op: "set-node",
            id: "badge",
            prop: "text",
            value: "Sale",
        }),
    ).toEqual({
        ok: false,
        reason: 'the Block does not expose Node "badge"',
    });
    const changed = changeBlock(pricingTierDefinition, tierProps, {
        op: "set-node",
        id: "action",
        prop: "label",
        value: "Start your team",
    });
    expect(changed.ok).toBe(true);
    if (changed.ok) expect(changed.props["cta"]).toBe("Start your team");
    expect(tierProps.cta).toBe("Upgrade to Pro");
});

function prop(node: ExpandedNode, id: string, key: string): unknown {
    const found = findNode(node, id);
    return found?.props[key];
}

function findNode(node: ExpandedNode, id: string): ExpandedNode | undefined {
    if (node.id === id) return node;
    for (const child of node.children) {
        const found = findNode(child, id);
        if (found !== undefined) return found;
    }
    return undefined;
}

function pageFrom(roots: readonly ExpandedNode[]): PageDocument {
    const nodes: Record<string, PageNode> = {};
    for (const root of roots) visit(root);
    nodes["page"] = {
        id: "page",
        type: "Section",
        props: {},
        children: roots.map((root) => root.id),
    };
    return { root: "page", nodes };

    function visit(node: ExpandedNode): void {
        nodes[node.id] = {
            id: node.id,
            type: node.type,
            props: { ...node.props },
            children: node.children.map((child) => child.id),
        };
        for (const child of node.children) visit(child);
    }
}
