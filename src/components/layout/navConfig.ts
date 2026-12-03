export type NavDropdownItem = {
    label: string;
    href: string;
    description?: string;
};

export type NavGroup = {
    id: string;
    label: string;
    items: NavDropdownItem[];
};

export const NAV_GROUPS: NavGroup[] = [
    {
        id: "product",
        label: "Product",
        items: [
            {
                label: "Features",
                href: "/features",
                description: "Five views, query tools, diff, and AI repair",
            },
            {
                label: "Pricing",
                href: "/pricing",
                description: "Free core workspace or Pro for heavy workloads",
            },
            {
                label: "Changelog",
                href: "/changelog",
                description: "Latest releases and desktop builds",
            },
            {
                label: "Downloads",
                href: "/downloads",
                description: "Windows and Linux desktop apps (up to 200 MB)",
            },
        ],
    },
    {
        id: "tools",
        label: "Tools",
        items: [
            { label: "JSON Viewer", href: "/json-viewer" },
            { label: "JSON Formatter", href: "/json-formatter" },
            { label: "JSON Validator", href: "/json-validator" },
            { label: "JSON Diff", href: "/json-diff" },
            { label: "JSONPath Query", href: "/jsonpath-query" },
            { label: "JQ Playground", href: "/jq-playground" },
            { label: "JSON Schema Validator", href: "/json-schema-validator" },
            { label: "JSON Type Generator", href: "/json-type-generator" },
            { label: "AI JSON Fixer", href: "/ai-json-fixer" },
            { label: "JWT Decoder", href: "/jwt-decoder" },
            { label: "Webhook Tester", href: "/webhook-tester" },
        ],
    },
    {
        id: "company",
        label: "Company",
        items: [
            {
                label: "About",
                href: "/about",
                description: "Why BracketView exists and how it is built",
            },
            {
                label: "Blog",
                href: "/blog",
                description: "Guides on JSON, APIs, diffing, and schemas",
            },
            {
                label: "Learn",
                href: "/learn",
                description: "Tool comparisons and deep-dive tutorials",
            },
            {
                label: "Glossary",
                href: "/glossary",
                description: "Concise definitions for JSON and API terms",
            },
            {
                label: "Contact",
                href: "/contact",
                description: "Questions, feedback, and support",
            },
        ],
    },
];
