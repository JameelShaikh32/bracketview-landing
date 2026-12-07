import { howItWorksSteps, pricingPlans, useCases } from "@/app/data/constant";
import { DESKTOP_VERSION } from "@/app/data/desktop";
import ComparisonTable from "@/components/home/ComparisonTable";
import CoreBenefitsGrid from "@/components/home/CoreBenefitsGrid";
import FiveViewsShowcase from "@/components/home/FiveViewsShowcase";
import HomepageViewTracker from "@/components/home/HomepageViewTracker";
import JsonPreview from "@/components/home/JsonPreview";
import HeroIntro from "@/components/motion/HeroIntro";
import Parallax from "@/components/motion/Parallax";
import PricingCard from "@/components/home/PricingCard";
import JsonLd from "@/components/seo/JsonLd";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Eyebrow from "@/components/ui/Eyebrow";
import Marquee from "@/components/ui/Marquee";
import Reveal, { StaggerGrid, StaggerItem } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import {
    APP_URL,
    buildFaqPageSchema,
    buildHomepageHowToSchema,
    buildSoftwareApplicationSchema,
    buildSpeakableSchema,
    buildWebSiteSchema,
    createPageMetadata,
    HOME_DESCRIPTION,
    HOME_KEYWORDS,
    HOME_TITLE,
    SEO_FAQ_ITEMS,
} from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";

export const metadata = createPageMetadata({
    path: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    keywords: HOME_KEYWORDS,
});

const TOOL_DIRECTORY = [
    {
        title: "JSON Viewer",
        href: "/json-viewer",
        summary: "Explore payloads as tree, graph, node cards, table, or raw text.",
    },
    {
        title: "JSON Formatter",
        href: "/json-formatter",
        summary: "Beautify or minify JSON with instant indentation control.",
    },
    {
        title: "JSON Validator",
        href: "/json-validator",
        summary: "Catch syntax errors with exact line and column indicators.",
    },
    {
        title: "JSON Diff",
        href: "/json-diff",
        summary: "Compare two JSON payloads side by side for structural changes.",
    },
    {
        title: "JSONPath Query",
        href: "/jsonpath-query",
        summary: "Filter and extract nested values with JSONPath expressions.",
    },
    {
        title: "JQ Playground",
        href: "/jq-playground",
        summary: "Run full jq transformations in your browser via WebAssembly.",
    },
    {
        title: "JSON Schema Validator",
        href: "/json-schema-validator",
        summary: "Validate JSON payloads against custom or OpenAPI schemas.",
    },
    {
        title: "JSON Type Generator",
        href: "/json-type-generator",
        summary: "Generate TypeScript interfaces and types from any JSON sample.",
    },
    {
        title: "AI JSON Fixer",
        href: "/ai-json-fixer",
        summary: "Repair trailing commas, unquoted keys, and truncated payloads.",
    },
    {
        title: "JWT Decoder",
        href: "/jwt-decoder",
        summary: "Inspect JWT headers, payloads, and exp/iat/nbf claims locally.",
    },
    {
        title: "Webhook Tester",
        href: "/webhook-tester",
        summary: "Capture live HTTP webhooks and hand off to Viewer, Diff, or Schema.",
    },
] as const;

const WHATS_NEW_ITEMS = [
    {
        title: "JWT Decoder",
        detail:
            "Decode header, payload, and signature segments in the browser. Inspect iat, exp, and nbf. Decode-only — the signature is not verified. Unlimited on Free and Pro.",
    },
    {
        title: "YAML import",
        detail:
            "Viewer, Diff, Schema, Types, and desktop Open accept .yaml/.yml and convert to JSON locally. Not a full YAML editor.",
    },
    {
        title: "Webhook → Viewer, Diff, Schema",
        detail:
            "From a captured JSON or form body, open Viewer, Diff (left), or Schema in one click. Types now lives under More in the app nav.",
    },
] as const;

export default function HomePage() {
    const schemas = [
        buildSoftwareApplicationSchema(),
        buildWebSiteSchema(),
        buildFaqPageSchema(),
        buildHomepageHowToSchema(),
        buildSpeakableSchema(),
    ];

    const homePlans = pricingPlans.filter((plan) =>
        ["Free", "Monthly", "Yearly"].includes(plan.name),
    );

    return (
        <main>
            <HomepageViewTracker />
            <JsonLd data={schemas} />

            {/* 2. Hero — GSAP: HeroIntro (load sequence) + Parallax (scrub); Motion: Button hover/tap */}
            <section className="relative isolate overflow-hidden">
                <Parallax
                    amount={10}
                    className="pointer-events-none absolute -right-24 top-10 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl"
                >
                    <span aria-hidden="true" className="block h-full w-full" />
                </Parallax>
                <HeroIntro className="page-container pb-16 pt-14 sm:pb-20 sm:pt-20 lg:pb-24 lg:pt-24">
                    <div data-hero="eyebrow">
                        <Eyebrow label="JSON workspace" />
                    </div>
                    <h1 className="mt-5 max-w-5xl font-display text-hero text-primary">
                        <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                            <span data-hero-line className="block">
                                Understand APIs.
                            </span>
                        </span>
                        <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                            <span
                                data-hero-line
                                className="block text-accent-ink"
                            >
                                Instantly.
                            </span>
                        </span>
                    </h1>

                    <div className="mt-10 grid grid-cols-1 items-center gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-5">
                            <p
                                data-hero="lead"
                                className="max-w-xl text-lead text-secondary"
                            >
                                Paste. Format. Done. A privacy-first JSON
                                workspace with five views and nine UI languages
                                — right in your browser, or as a Windows and
                                Linux app.
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-3">
                                <div data-hero="cta">
                                    <Button
                                        href={APP_URL}
                                        external
                                        variant="primary"
                                        size="lg"
                                        arrow
                                    >
                                        Open the workspace
                                    </Button>
                                </div>
                                <div data-hero="cta">
                                    <Button
                                        href="/downloads"
                                        variant="secondary"
                                        size="lg"
                                        arrow
                                    >
                                        Download
                                    </Button>
                                </div>
                            </div>

                            <p
                                data-hero="meta"
                                className="mt-6 font-mono text-xs text-secondary"
                            >
                                No install · Core tools run locally · Ad-free
                                app workspace
                            </p>
                        </div>

                        <div data-hero="preview" className="lg:col-span-7">
                            <JsonPreview />
                        </div>
                    </div>
                </HeroIntro>
            </section>
            {/* 3. Trust Strip */}
            <Marquee />

            {/* 4. 01 / What is BracketView */}
            <section
                id="what-is-bracketview"
                aria-labelledby="what-is-heading"
                className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8 lg:py-20"
            >
                <Reveal>
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
                        <div className="lg:col-span-5">
                            <SectionHeading
                                id="what-is-heading"
                                eyebrowNumber="01"
                                eyebrowLabel="What is BracketView"
                                title="One workspace, built for"
                                accentWord="clarity."
                            />
                            <p className="mt-4 text-overline uppercase text-secondary">
                                Privacy-first · Local by default · Zero clutter
                            </p>
                        </div>
                        <div className="lg:col-span-7">
                            <p className="text-lead text-secondary">
                                BracketView is a privacy-first JSON workspace:
                                view, format, validate, query (JSONPath + jq),
                                diff, schema, and types in the browser. See JSON
                                as text, tree, graph, node cards, or a nested
                                table — seven tabs in all, with Stats and JQ
                                beside those views. Dual mode, in Workspace
                                settings, keeps the text editor on the left and
                                Tree, Graph, Node, or Table on the right. The UI
                                is in nine languages (Workspace settings in the
                                header gear). Optional server features: AI,
                                encrypted snapshots, webhook tester, signed-in
                                history. A Windows and Linux desktop app (
                                {DESKTOP_VERSION}) runs the same core tools
                                locally, with no sign-in, AI, or cloud.
                            </p>
                            <div className="mt-6 flex flex-wrap items-center gap-6">
                                <Link
                                    href={APP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 text-sm font-medium text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent"
                                >
                                    Open the workspace{" "}
                                    <span aria-hidden="true">↗</span>
                                </Link>
                                <Link
                                    href="/downloads"
                                    className="inline-flex items-center gap-1 text-sm font-medium text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent"
                                >
                                    Desktop app ({DESKTOP_VERSION}){" "}
                                    <span aria-hidden="true">↗</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* 5. 02 / Five ways to see JSON */}
            <section
                id="five-views"
                aria-labelledby="five-views-heading"
                className="border-y border-border-subtle bg-surface/50 section-y"
            >
                <div className="page-container">
                    <Reveal>
                        <SectionHeading
                            id="five-views-heading"
                            eyebrowNumber="02"
                            eyebrowLabel="Five ways to see JSON"
                            title="Switch views without losing"
                            accentWord="context."
                            description="Move between Node cards, nested Tables, collapsible Trees, Graph maps, and raw Text — or fix malformed JSON on demand."
                        />
                        <div className="mt-10">
                            <FiveViewsShowcase />
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 6. 03 / Core benefits */}
            <section
                id="benefits"
                aria-labelledby="benefits-heading"
                className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
            >
                <Reveal>
                    <SectionHeading
                        id="benefits-heading"
                        eyebrowNumber="03"
                        eyebrowLabel="Core benefits"
                        title="Format, validate,"
                        accentWord="explore."
                        description="Built for everyday API debugging, configs, and deeply nested payloads — without turning a fast utility into a bloated suite."
                    />
                </Reveal>
                <CoreBenefitsGrid />
            </section>

            {/* 7. 04 / How it works */}
            <section
                id="how-it-works"
                aria-labelledby="how-it-works-heading"
                className="border-y border-border-subtle bg-surface/50 section-y"
            >
                <div className="page-container">
                    <Reveal>
                        <SectionHeading
                            id="how-it-works-heading"
                            eyebrowNumber="04"
                            eyebrowLabel="How it works"
                            title="Three steps from raw payload to"
                            accentWord="answer."
                        />
                    </Reveal>

                    <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {howItWorksSteps.map((step) => (
                            <StaggerItem
                                key={step.step}
                                hoverLift
                                className="h-full"
                            >
                                <div className="h-full rounded-card border border-border-subtle bg-surface p-6 transition-colors hover:border-accent-border">
                                    <span className="font-mono text-xs font-medium text-accent-ink">
                                        {step.step}
                                    </span>
                                    <h3 className="mt-3 font-display text-xl font-semibold text-primary">
                                        {step.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                                        {step.description}
                                    </p>
                                </div>
                            </StaggerItem>
                        ))}
                    </StaggerGrid>
                </div>
            </section>

            {/* 8. 05 / Tools */}
            <section
                id="tools"
                aria-labelledby="tools-heading"
                className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
            >
                <Reveal>
                    <SectionHeading
                        id="tools-heading"
                        eyebrowNumber="05"
                        eyebrowLabel="Tools"
                        title="Dedicated tools, one"
                        accentWord="workspace."
                        description="Jump straight to the workflow you need — each tool opens directly into the ad-free BracketView workspace."
                    />
                </Reveal>

                <StaggerGrid className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {TOOL_DIRECTORY.map((tool) => (
                        <StaggerItem key={tool.href} hoverLift className="h-full">
                            <Link
                                href={tool.href}
                                className="group flex h-full flex-col justify-between rounded-card border border-border-subtle bg-surface p-5 transition-[border-color,box-shadow,background-color] duration-300 hover:border-accent-border hover:bg-accent-soft/40 hover:shadow-glow"
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="font-display text-base font-semibold text-primary transition-colors group-hover:text-accent-ink">
                                        {tool.title}
                                    </h3>
                                    <span
                                        aria-hidden="true"
                                        className="font-mono text-sm text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
                                    >
                                        ↗
                                    </span>
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-secondary">
                                    {tool.summary}
                                </p>
                            </Link>
                        </StaggerItem>
                    ))}
                </StaggerGrid>
            </section>

            {/* 9. 06 / Privacy */}
            <section
                id="privacy"
                aria-labelledby="privacy-heading"
                className="border-y border-border-subtle bg-surface/50 section-y"
            >
                <div className="page-container">
                    <Reveal>
                        <SectionHeading
                            id="privacy-heading"
                            eyebrowNumber="06"
                            eyebrowLabel="Privacy"
                            title="Local by default. Server only when you"
                            accentWord="choose."
                            description="No silent background uploads. Core parsing, formatting, and querying execute inside your browser."
                        />

                        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
                            <Card padding="lg" variant="surface">
                                <p className="text-overline uppercase text-accent-ink">
                                    In your browser
                                </p>
                                <p className="mt-4 font-mono text-sm leading-7 text-primary sm:text-base">
                                    View · Format · Validate · JSONPath · jq
                                </p>
                                <p className="mt-3 text-sm leading-relaxed text-secondary">
                                    Your JSON never leaves the tab for core
                                    inspection, formatting, validation, or local
                                    WebAssembly jq queries.
                                </p>
                            </Card>

                            <Card padding="lg" variant="subtle">
                                <p className="text-overline uppercase text-secondary">
                                    Only when you choose
                                </p>
                                <p className="mt-4 font-mono text-sm leading-7 text-primary sm:text-base">
                                    AI repair · Snapshots · Webhooks · History
                                </p>
                                <p className="mt-3 text-sm leading-relaxed text-secondary">
                                    Explicit opt-in workflows that require a
                                    server or AI provider. Read our{" "}
                                    <Link
                                        href="/privacy"
                                        className="text-primary underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-ink"
                                    >
                                        privacy policy
                                    </Link>{" "}
                                    before using them with sensitive payloads.
                                </p>
                            </Card>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 10. 07 / Use cases */}
            <section
                id="use-cases"
                aria-labelledby="use-cases-heading"
                className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
            >
                <Reveal>
                    <SectionHeading
                        id="use-cases-heading"
                        eyebrowNumber="07"
                        eyebrowLabel="Use cases"
                        title="Built for the payloads teams inspect"
                        accentWord="daily."
                    />

                    <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {useCases.map((item) => (
                            <Card
                                key={item.title}
                                as="article"
                                padding="lg"
                                className="flex flex-col justify-between"
                            >
                                <div>
                                    <h3 className="font-display text-lg font-semibold text-primary">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                                        {item.description}
                                    </p>
                                </div>
                                {item.relatedLinks &&
                                item.relatedLinks.length > 0 ? (
                                    <div className="mt-5 flex flex-wrap gap-3 border-t border-border-subtle pt-4">
                                        {item.relatedLinks.map((link) => (
                                            <Link
                                                key={link.href}
                                                href={link.href}
                                                className="inline-flex items-center gap-1 font-mono text-xs text-primary transition-colors hover:text-accent-ink"
                                            >
                                                <span>{link.label}</span>
                                                <span aria-hidden="true">↗</span>
                                            </Link>
                                        ))}
                                    </div>
                                ) : null}
                            </Card>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* 11. What's new */}
            <section
                id="whats-new"
                aria-labelledby="whats-new-heading"
                className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
            >
                <Reveal>
                    <div className="rounded-card border border-border-subtle bg-surface p-6 sm:p-10">
                        <div className="flex flex-col gap-4 border-b border-border-subtle pb-6 sm:flex-row sm:items-end sm:justify-between">
                            <div>
                                <Eyebrow label={`What's new · ${DESKTOP_VERSION}`} />
                                <h2
                                    id="whats-new-heading"
                                    className="mt-2 font-display text-title text-primary"
                                >
                                    Latest release{" "}
                                    <span className="font-medium text-accent-ink">
                                        highlights.
                                    </span>
                                </h2>
                            </div>
                            <Button
                                href="/changelog"
                                variant="secondary"
                                size="sm"
                                arrow
                            >
                                Full changelog
                            </Button>
                        </div>

                        <ul className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                            {WHATS_NEW_ITEMS.map((item) => (
                                <li key={item.title}>
                                    <h3 className="font-display text-base font-semibold text-primary">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-secondary">
                                        {item.detail}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Reveal>
            </section>

            {/* 12. Comparison */}
            <section
                id="comparison"
                aria-labelledby="comparison-heading"
                className="border-y border-border-subtle bg-surface/50 section-y"
            >
                <div className="page-container">
                    <Reveal>
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                            <SectionHeading
                                id="comparison-heading"
                                eyebrowLabel="Comparison"
                                title="How BracketView"
                                accentWord="compares."
                                description="BracketView vs JSONLint, JSON Editor Online, and JSONCrack — keeping view, query, diff, and schema in one ad-free workspace."
                            />
                            <Link
                                href="/learn/best-json-viewer"
                                className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent"
                            >
                                Read the full guide{" "}
                                <span aria-hidden="true">↗</span>
                            </Link>
                        </div>

                        <div className="mt-10">
                            <ComparisonTable />
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 13. Pricing */}
            <section
                id="pricing"
                aria-labelledby="pricing-heading"
                className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
            >
                <Reveal>
                    <SectionHeading
                        id="pricing-heading"
                        eyebrowLabel="Pricing"
                        title="Start free, upgrade when you need"
                        accentWord="more."
                        description="Free to inspect JSON. Pro when the file is huge, the snapshot link has to last, or AI shouldn't run out. Node, Table, and languages stay free."
                    />

                    <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
                        {homePlans.map((plan) => (
                            <PricingCard key={plan.name} {...plan} />
                        ))}
                    </div>

                    <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border-subtle pt-6 sm:flex-row sm:items-center">
                        <p className="max-w-2xl text-xs leading-relaxed text-secondary">
                            Payments are processed securely with Razorpay. Pro
                            includes a fair use policy for unlimited AI — normal
                            personal or team usage is always welcome.
                        </p>
                        <Link
                            href="/pricing"
                            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent"
                        >
                            Compare Free and Pro{" "}
                            <span aria-hidden="true">↗</span>
                        </Link>
                    </div>
                </Reveal>
            </section>

            {/* 14. FAQ */}
            <section
                id="faq"
                aria-labelledby="faq-heading"
                className="border-t border-border-subtle bg-surface/50 section-y"
            >
                <div className="page-container">
                    <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
                        <Reveal className="lg:sticky lg:top-24 lg:col-span-5">
                            <SectionHeading
                                id="faq-heading"
                                eyebrowLabel="FAQ"
                                title="Frequently asked"
                                accentWord="questions."
                                description="Quick answers on privacy, free vs Pro limits, desktop builds, and how BracketView handles your JSON."
                            />
                            <div className="mt-8 flex justify-center lg:justify-start">
                                <Image
                                    src="/images/faq-image.webp"
                                    alt="Illustration of BracketView FAQ topics including free core tools, privacy-first browser processing, and JSON views"
                                    width={800}
                                    height={800}
                                    sizes="(max-width: 1024px) 100vw, 460px"
                                    className="h-auto w-full max-w-md object-contain"
                                />
                            </div>
                        </Reveal>

                        <Reveal delayMs={80} className="lg:col-span-7">
                            <Accordion
                                items={SEO_FAQ_ITEMS}
                                defaultOpenIndex={0}
                            />
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* 15. Closing CTA */}
            <section className="border-t border-border-subtle section-y">
                <div className="mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-10">
                    <Reveal>
                        <h2 className="font-display text-h2 text-primary">
                            Start working with JSON{" "}
                            <span className="font-medium text-accent-ink">
                                faster.
                            </span>
                        </h2>
                        <p className="mx-auto mt-5 max-w-xl text-lead text-secondary">
                            Open the browser workspace with zero setup, or grab
                            the desktop app for offline 200 MB files.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            <Button
                                href={APP_URL}
                                external
                                variant="primary"
                                size="lg"
                                arrow
                            >
                                Open the workspace
                            </Button>
                            <Button
                                href="/downloads"
                                variant="secondary"
                                size="lg"
                                arrow
                            >
                                Download desktop app
                            </Button>
                        </div>

                        <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-full border border-border-subtle bg-surface px-6 py-2.5 font-mono text-xs text-secondary">
                            <span>
                                <strong className="font-semibold text-primary">
                                    8.1k
                                </strong>{" "}
                                nodes
                            </span>
                            <span aria-hidden="true" className="text-muted">
                                ·
                            </span>
                            <span>
                                <strong className="font-semibold text-primary">
                                    2.6ms
                                </strong>{" "}
                                parse
                            </span>
                            <span aria-hidden="true" className="text-muted">
                                ·
                            </span>
                            <span>
                                <strong className="font-semibold text-primary">
                                    99.9%
                                </strong>{" "}
                                uptime
                            </span>
                        </div>
                    </Reveal>
                </div>
            </section>
        </main>
    );
}
