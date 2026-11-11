import type { Metadata } from "next";
import {
    formatCount,
    PLAN_LIMITS,
    PRICING,
    PRO_PRICING_FAQ_DETAIL,
    PRO_SNAPSHOT_EXPIRY_LABEL,
} from "@/app/data/planLimits";

const SITE_URL =
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://bracketview.in";

const APP_URL = "https://app.bracketview.in";

const META_TITLE =
    "Online JSON Viewer, Formatter & Validator | BracketView";

/** Keep meta descriptions between 100–130 characters for SERP display. */
const META_DESCRIPTION =
    "Free online JSON viewer, formatter & validator. Beautify, validate & edit JSON in your browser — privacy-first, no install.";

/** Homepage-only title — distinct from META_TITLE (the sitewide fallback used in layout.tsx). */
const HOME_TITLE =
    "Free Online JSON Viewer & JSON Formatter | BracketView";

/** Homepage-only description. Keep ~120–155 chars for SERP display. */
const HOME_DESCRIPTION =
    "Free online JSON viewer and formatter. Open JSON as text, tree, graph, node, or table. Format, validate, and query in the browser, Windows, or Linux.";

const OG_IMAGE = "/og-image.webp";

const OG_IMAGE_ALT =
    "BracketView — Online JSON Viewer, Formatter & Validator";

const TWITTER_SITE = "@bracket_view";

const HOME_KEYWORDS = [
    "free online JSON viewer",
    "JSON viewer",
    "JSON formatter",
    "JSON validator",
    "JSON diff",
    "JSONPath",
    "jq",
    "JSON node view",
    "JSON table view",
    "BracketView",
] as const;

type FaqItem = {
    question: string;
    answer: string;
};

const SEO_FAQ_ITEMS: FaqItem[] = [
    {
        question: "Does BracketView show ads?",
        answer:
            "The BracketView JSON workspace at app.bracketview.in is ad-free — including the free tier. This marketing website (bracketview.in) may display third-party advertisements to help support free core tools.",
    },
    {
        question: "Is BracketView free to use?",
        answer:
            `BracketView is freemium. Core workspace tools — viewer, formatter, validator, tree, graph, node, table, JSONPath, diff, schema, JWT Decoder, and Webhook Tester — are free with no signup required. JWT Decoder is unlimited on Free and Pro. The UI is in nine languages. Free accounts include ${PLAN_LIMITS.free.uploadMb} MB uploads, ${PLAN_LIMITS.free.snapshotsPerMonth} snapshot links per month, ${PLAN_LIMITS.free.aiActionsPerMonth} AI actions per month, and Webhook Tester with ${PLAN_LIMITS.free.webhookEndpoints} endpoints, ${formatCount(PLAN_LIMITS.free.webhookRequestsPerEndpoint)} requests each, and ${PLAN_LIMITS.free.webhookMaxRetentionDays}-day retention. Pro unlocks AI without a monthly cap, ${PLAN_LIMITS.pro.uploadMb} MB uploads plus Performance Mode, unlimited encrypted snapshot links (up to 2 hours), and higher webhook caps. Node, Table, and languages stay free.`,
    },
    {
        question: "Does my JSON data leave the browser?",
        answer:
            "Core tools — viewing, formatting, validation, JSONPath, and jq — run locally in your browser. Optional features (encrypted snapshot links, AI-assisted repair and conversion, Webhook Tester, and signed-in history previews) send or store data on BracketView servers or AI providers when you use them. Review the privacy policy before pasting sensitive data into those features.",
    },
    {
        question: "What does BracketView Pro include?",
        answer:
            `Pro is ${PRO_PRICING_FAQ_DETAIL}. It includes ${PLAN_LIMITS.pro.uploadMb} MB uploads plus Performance Mode for large payloads; unlimited snapshot links up to 2 hours; AI without a monthly cap (Fix, Explain, Types); and Webhook Tester with ${PLAN_LIMITS.pro.webhookEndpoints} endpoints, ${formatCount(PLAN_LIMITS.pro.webhookRequestsPerEndpoint)} captures each, and ${PLAN_LIMITS.pro.webhookMaxRetentionDays}-day history. Viewer tabs — including Node and Table — stay free.`,
    },
    {
        question: "What is Performance Mode in BracketView?",
        answer:
            `Performance Mode is a Pro-only setting that optimizes parsing and rendering for large JSON files (up to ${PLAN_LIMITS.pro.uploadMb} MB). It keeps tree, graph, node, table, and editor views responsive on heavy payloads. Node and Table stay available on Free — upgrade to Pro when the file is huge.`,
    },
    {
        question: "How large can uploaded JSON files be?",
        answer:
            `Free accounts can upload documents up to ${PLAN_LIMITS.free.uploadMb} MB on the web. Pro raises the web limit to ${PLAN_LIMITS.pro.uploadMb} MB. The desktop app opens local files up to 200 MB — the web Free cap does not apply there.`,
    },
    {
        question: "What is the best free online JSON viewer?",
        answer:
            "The best free online JSON viewer depends on the job: JSONLint for a one-shot validate-and-format pass, JSON Editor Online for a classic tree-and-code editor, JSONCrack for a graph of nested data, and BracketView when you want a free browser workspace with text, tree, graph, node, and table views, JSONPath, jq, diff, schema tools, nine UI languages, and an ad-free app. Core viewing in BracketView runs in the browser with no install.",
    },
    {
        question: "How do I validate JSON online?",
        answer:
            "Paste your JSON into BracketView at app.bracketview.in. The real-time validator instantly highlights bracket mismatches, trailing commas, and unquoted keys as you type. For schema validation, use the Schema Validator tool to confirm data against OpenAPI definitions or custom JSON Schema rules.",
    },
    {
        question: "How do I format or beautify JSON online?",
        answer:
            "Open BracketView, paste your raw JSON, and click Format. The formatter beautifies JSON with readable indentation and consistent spacing in one click. You can also minify JSON for production payloads.",
    },
    {
        question: "Can I query JSON without writing code?",
        answer:
            "Yes. BracketView supports JSONPath expressions (like $.store.book[*].author) and a full JQ filter playground powered by WebAssembly. The AI Query Assistant lets you describe what you need in plain English and generates a valid jq filter instantly.",
    },
    {
        question: "Is my JSON data sent to a server?",
        answer:
            "Not for core tools. Viewing, formatting, validating, and querying with JSONPath or jq run locally in your browser. AI-assisted features, snapshot links, Webhook Tester, and signed-in history previews do send or store data when you use them — review the privacy policy before using those with sensitive data.",
    },
    {
        question: "How does the AI fix broken JSON?",
        answer:
            "BracketView's AI JSON Fixer analyzes malformed JSON — missing brackets, trailing commas, unquoted keys, unescaped characters, and truncated payloads — and reconstructs valid, well-formed JSON while preserving your original data and structure as closely as possible. It's designed for messy API responses, hand-edited configs, and copy-pasted payloads that fail standard parsers.",
    },
    {
        question: "What is Webhook Tester in BracketView?",
        answer:
            `Webhook Tester gives you a disposable public webhook URL so you can capture and inspect live HTTP requests from Stripe, GitHub, Shopify, or any service that POSTs events. Free: ${PLAN_LIMITS.free.webhookEndpoints} endpoints, ${formatCount(PLAN_LIMITS.free.webhookRequestsPerEndpoint)} requests each, ${PLAN_LIMITS.free.webhookMaxRetentionDays}-day retention. Pro: ${PLAN_LIMITS.pro.webhookEndpoints} endpoints, ${formatCount(PLAN_LIMITS.pro.webhookRequestsPerEndpoint)} captures each, ${PLAN_LIMITS.pro.webhookMaxRetentionDays}-day history. From a captured JSON or form body, open Viewer, Diff (left), or Schema in one click. Endpoints are public and history is short-lived by design. Open it at app.bracketview.in/webhooks.`,
    },
    {
        question: "What is JWT Decoder in BracketView?",
        answer:
            "JWT Decoder decodes header, payload, and signature segments client-side in your browser and shows claims such as iat, exp, and nbf when present. It is decode-only — the signature is not verified. Decoding is unlimited on Free and Pro with no usage quota. Open it at app.bracketview.in/jwt-decoder.",
    },
];

const FEATURE_LIST = [
    "JSON Tree View",
    "JSON Graph View",
    "JSON Node View",
    "JSON Table View",
    "JSON Formatter & Beautifier",
    "JSON Minifier",
    "JSON Validator",
    "JSONPath Query",
    "WebAssembly JQ Playground",
    "Nine UI languages",
    "AI-Powered JSON Syntax Repair",
    "AI Mock Data Generator",
    "JSON Diff & Compare",
    "JSON Schema Validator",
    "JSON Schema Generator",
    "JSON to TypeScript/Python/Go/Rust Converter",
    "Encrypted Snapshot Links",
    "Webhook Tester",
    "JWT Decoder",
    "Performance Mode (Pro)",
    "WebRTC Nearby Share",
    "JSON Annotations",
    "Encoder/Decoder",
    "Windows and Linux desktop app",
];

const SAME_AS = [
    APP_URL,
    "https://github.com/JameelShaikh32/bracketview-landing",
    "https://www.producthunt.com/products/bracketview",
    "https://www.linkedin.com/company/bracketview",
    "https://x.com/bracket_view",
    "https://www.facebook.com/bracketview",
    "https://launchkiwi.com/p/bracketview",
    "https://www.instagram.com/bracketview",
    "https://www.youtube.com/@bracketview",
    "https://medium.com/@dev-jameel",
];

type PageMetadataOptions = {
    path: string;
    title: string;
    description: string;
    type?: "website" | "article";
    publishedTime?: string;
    modifiedTime?: string;
    tags?: string[];
    keywords?: readonly string[];
    noIndex?: boolean;
};

function createPageMetadata({
    path,
    title,
    description,
    type = "website",
    publishedTime,
    modifiedTime,
    tags,
    keywords,
    noIndex = false,
}: PageMetadataOptions): Metadata {
    const canonicalPath = path === "/" ? "" : path;
    const url = `${SITE_URL}${canonicalPath}`;

    return {
        title,
        description,
        ...(keywords ? { keywords: [...keywords] } : {}),
        ...(noIndex
            ? {
                  robots: {
                      index: false,
                      follow: true,
                  },
              }
            : {}),
        alternates: {
            canonical: url,
            languages: {
                en: url,
                "x-default": url,
            },
        },
        openGraph: {
            title,
            description,
            url,
            siteName: "BracketView",
            type,
            ...(publishedTime ? { publishedTime } : {}),
            ...(modifiedTime ? { modifiedTime } : {}),
            ...(tags ? { tags } : {}),
            images: [
                {
                    url: OG_IMAGE,
                    width: 1200,
                    height: 630,
                    alt: OG_IMAGE_ALT,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            site: TWITTER_SITE,
            creator: TWITTER_SITE,
            title,
            description,
            images: [OG_IMAGE],
        },
    };
}

function buildSoftwareApplicationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "BracketView",
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web Browser",
        url: SITE_URL,
        sameAs: SAME_AS,
        description:
            "BracketView is a freemium, privacy-first JSON workspace. See JSON as text, tree, graph, node cards, or a nested table — in nine languages, in the browser or as a Windows and Linux app. Core tools run client-side; optional AI, encrypted snapshots, and Webhook Tester use the server when you choose them. The app workspace is ad-free.",
        featureList: FEATURE_LIST,
        offers: {
            "@type": "Offer",
            name: "Free",
            price: "0",
            priceCurrency: "USD",
            description:
                `Core JSON workspace — ${PLAN_LIMITS.free.uploadMb} MB uploads, ${PLAN_LIMITS.free.snapshotsPerMonth} snapshots/month, ${PLAN_LIMITS.free.aiActionsPerMonth} AI actions/month`,
        },
        author: {
            "@type": "Person",
            name: "Jameel Shaikh",
            url: "https://medium.com/@dev-jameel",
        },
    };
}

function buildProductSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Product",
        name: "BracketView Pro",
        description:
            `Unlimited AI, ${PLAN_LIMITS.pro.uploadMb} MB uploads, unlimited encrypted snapshot links, and ${PRO_SNAPSHOT_EXPIRY_LABEL.toLowerCase()} for BracketView.`,
        brand: {
            "@type": "Brand",
            name: "BracketView",
        },
        offers: [
            {
                "@type": "Offer",
                name: "Pro Monthly",
                price: String(PRICING.monthlyUsd),
                priceCurrency: "USD",
                priceSpecification: {
                    "@type": "PriceSpecification",
                    price: String(PRICING.monthlyUsd),
                    priceCurrency: "USD",
                    billingDuration: "P1M",
                },
            },
            {
                "@type": "Offer",
                name: "Pro Yearly",
                price: String(PRICING.yearlyUsd),
                priceCurrency: "USD",
                priceSpecification: {
                    "@type": "PriceSpecification",
                    price: String(PRICING.yearlyUsd),
                    priceCurrency: "USD",
                    billingDuration: "P1Y",
                },
            },
        ],
    };
}

function buildOrganizationSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "BracketView",
        url: SITE_URL,
        logo: `${SITE_URL}/logo.webp`,
        foundingDate: "2025",
        founder: {
            "@type": "Person",
            name: "Jameel Shaikh",
        },
        contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            url: `${SITE_URL}/contact`,
        },
        memberOf: [
            {
                "@type": "Organization",
                name: "Product Hunt",
                url: "https://www.producthunt.com",
            },
            {
                "@type": "Organization",
                name: "SaaSHub",
                url: "https://www.saashub.com",
            },
            {
                "@type": "Organization",
                name: "G2",
                url: "https://www.g2.com",
            },
            {
                "@type": "Organization",
                name: "Capterra",
                url: "https://www.capterra.com",
            },
            {
                "@type": "Organization",
                name: "Software Advice",
                url: "https://www.softwareadvice.com",
            },
            {
                "@type": "Organization",
                name: "GetApp",
                url: "https://www.getapp.com",
            },
        ],
        sameAs: [
            "https://github.com/JameelShaikh32/bracketview-landing",
            "https://www.linkedin.com/company/bracketview",
            "https://x.com/bracket_view",
            "https://www.facebook.com/bracketview",
            "https://launchkiwi.com/p/bracketview",
            "https://www.instagram.com/bracketview",
            "https://www.youtube.com/@bracketview",
            "https://medium.com/@dev-jameel",
            "https://www.producthunt.com/products/bracketview",
            "https://www.saashub.com/bracketview",
            "https://www.g2.com/products/bracketview",
            "https://www.capterra.com/p/10053145/BracketView/",
            "https://www.softwareadvice.com/product/560735-BracketView/",
            "https://www.getapp.com/all-software/a/bracketview/",
        ],
        knowsAbout: [
            "free online JSON viewer",
            "JSON viewer",
            "JSON formatting",
            "JSON validation",
            "JSON Schema",
            "JQ filter",
            "Developer tools",
            "JSON diff",
        ],
    };
}

function buildWebSiteSchema() {
    return {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "BracketView",
        url: SITE_URL,
        description: "Online JSON Viewer, Formatter & Validator",
        potentialAction: {
            "@type": "SearchAction",
            target: {
                "@type": "EntryPoint",
                urlTemplate: `${APP_URL}?q={search_term_string}`,
            },
            "query-input": "required name=search_term_string",
        },
    };
}

function buildFaqPageSchema(items: FaqItem[] = SEO_FAQ_ITEMS) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };
}

type HowToStep = {
    position: number;
    name: string;
    text: string;
    url?: string;
};

function buildHowToSchema(
    name: string,
    description: string,
    steps: HowToStep[],
) {
    return {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name,
        description,
        step: steps.map((step) => ({
            "@type": "HowToStep",
            position: step.position,
            name: step.name,
            text: step.text,
            ...(step.url ? { url: step.url } : {}),
        })),
        tool: {
            "@type": "HowToTool",
            name: "BracketView",
            url: APP_URL,
        },
    };
}

function buildHomepageHowToSchema() {
    return buildHowToSchema(
        "How to Format and Validate JSON Online with BracketView",
        "Format, validate, and explore JSON in your browser in three steps using BracketView — no install required.",
        [
            {
                position: 1,
                name: "Open BracketView",
                text: "Go to app.bracketview.in in any browser. No login or installation required.",
                url: APP_URL,
            },
            {
                position: 2,
                name: "Paste or upload your JSON",
                text: `Paste raw JSON into the editor or upload a .json file up to ${PLAN_LIMITS.free.uploadMb} MB (${PLAN_LIMITS.pro.uploadMb} MB on Pro). The real-time validator highlights syntax errors instantly.`,
            },
            {
                position: 3,
                name: "Format, explore, or query",
                text: "Click Format to beautify, then switch among Text, Tree, Graph, Node, or Table. Stats and JQ sit beside those views. Run JSONPath or JQ to filter data, or use Diff to compare two versions.",
            },
        ],
    );
}

function buildSpeakableSchema(pageUrl: string = SITE_URL) {
    return {
        "@context": "https://schema.org",
        "@type": "WebPage",
        speakable: {
            "@type": "SpeakableSpecification",
            cssSelector: ["#what-is-bracketview", ".hero-description", "#faq"],
        },
        url: pageUrl,
    };
}

function buildItemListSchema(
    name: string,
    items: { name: string; description?: string; url?: string }[],
) {
    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        name,
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            ...(item.description ? { description: item.description } : {}),
            ...(item.url ? { url: item.url } : {}),
        })),
    };
}

function buildWebPageSchema(path: string, name: string, description: string) {
    const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
    return {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name,
        description,
        url,
        isPartOf: {
            "@type": "WebSite",
            name: "BracketView",
            url: SITE_URL,
        },
    };
}

type BlogPostInput = {
    slug: string;
    title: string;
    excerpt: string;
    publishedAt: string;
    updatedAt?: string;
    author?: string;
    tags: string[];
    wordCount?: number;
};

function buildBlogSchema(posts: BlogPostInput[]) {
    return {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "BracketView Blog",
        url: `${SITE_URL}/blog`,
        description:
            "Practical JSON tooling guides for developers — validation, querying, schema, diff, and API debugging.",
        blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt,
            url: `${SITE_URL}/blog/${post.slug}`,
        })),
    };
}

function buildBlogPostingSchema(post: BlogPostInput) {
    const articleUrl = `${SITE_URL}/blog/${post.slug}`;
  return {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        author: {
            "@type": "Person",
            name: post.author ?? "Jameel Shaikh",
            url: `${SITE_URL}/about`,
        },
        publisher: {
            "@type": "Organization",
            name: "BracketView",
            logo: {
                "@type": "ImageObject",
                url: `${SITE_URL}/logo.webp`,
            },
        },
        datePublished: post.publishedAt,
        dateModified: post.updatedAt ?? post.publishedAt,
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": articleUrl,
        },
        url: articleUrl,
        image: `${SITE_URL}/og-image.webp`,
        keywords: post.tags.join(", "),
        ...(post.wordCount ? { wordCount: post.wordCount } : {}),
    };
}

type DefinedTerm = {
    name: string;
    description: string;
    slug: string;
};

function buildDefinedTermSetSchema(terms: DefinedTerm[]) {
    return {
        "@context": "https://schema.org",
        "@type": "DefinedTermSet",
        name: "JSON Developer Glossary",
        url: `${SITE_URL}/glossary`,
        hasDefinedTerm: terms.map((term) => ({
            "@type": "DefinedTerm",
            name: term.name,
            description: term.description,
            url: `${SITE_URL}/glossary#${term.slug}`,
        })),
    };
}

function buildToolSoftwareApplicationSchema(
    name: string,
    description: string,
    url: string,
) {
    return {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Web Browser",
        url,
        description,
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
            description: "Free core tools with optional Pro subscription",
        },
    };
}

type BreadcrumbItem = {
    name: string;
    path: string;
};

function buildBreadcrumbListSchema(items: BreadcrumbItem[]) {
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
        })),
    };
}

export {
    APP_URL,
    buildBlogPostingSchema,
    buildBlogSchema,
    buildBreadcrumbListSchema,
    buildDefinedTermSetSchema,
    buildFaqPageSchema,
    buildHomepageHowToSchema,
    buildHowToSchema,
    buildItemListSchema,
    buildOrganizationSchema,
    buildProductSchema,
    buildSoftwareApplicationSchema,
    buildSpeakableSchema,
    buildToolSoftwareApplicationSchema,
    buildWebPageSchema,
    buildWebSiteSchema,
    createPageMetadata,
    FEATURE_LIST,
    HOME_DESCRIPTION,
    HOME_KEYWORDS,
    HOME_TITLE,
    META_DESCRIPTION,
    META_TITLE,
    OG_IMAGE,
    OG_IMAGE_ALT,
    SEO_FAQ_ITEMS,
    SITE_URL,
    TWITTER_SITE
};
export type { BlogPostInput, BreadcrumbItem, DefinedTerm, FaqItem, HowToStep, PageMetadataOptions };

