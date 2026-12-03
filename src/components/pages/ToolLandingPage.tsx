import { toolPageList, type ToolPage } from "@/app/data/toolPages";
import AdPlacement from "@/components/ads/AdPlacement";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import {
    buildBreadcrumbListSchema,
    buildFaqPageSchema,
    buildHowToSchema,
    buildItemListSchema,
    buildToolSoftwareApplicationSchema,
    SITE_URL,
} from "@/lib/seo";
import { Check } from "lucide-react";
import Link from "next/link";

type ToolLandingPageProps = {
    page: ToolPage;
};

export default function ToolLandingPage({ page }: ToolLandingPageProps) {
    const pageUrl = `${SITE_URL}/${page.slug}`;
    const breadcrumbItems = [
        { name: "Home", path: "/" },
        { name: "Tools", path: "/features" },
        { name: page.h1, path: `/${page.slug}` },
    ];

    const schemas = [
        buildToolSoftwareApplicationSchema(page.h1, page.intro, pageUrl),
        buildHowToSchema(page.howToName, page.howToDescription, page.howToSteps),
        buildFaqPageSchema(page.faqs),
        buildItemListSchema(
            `${page.h1} Features`,
            page.features.map((feature) => ({ name: feature })),
        ),
        buildBreadcrumbListSchema(breadcrumbItems),
    ];

    const relatedTools = toolPageList
        .filter((tool) => tool.slug !== page.slug)
        .slice(0, 6);

    return (
        <main className="mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
            <JsonLd data={schemas} />

            <Breadcrumbs items={breadcrumbItems} className="mb-8" />

            {/* Hero */}
            <section className="border-b border-border-subtle pb-12">
                <Eyebrow label={page.badge} />
                <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-primary sm:text-5xl">
                    {page.h1}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-secondary sm:text-lg">
                    {page.metaDescription}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Button
                        href={page.appUrl}
                        external
                        variant="primary"
                        size="lg"
                        arrow
                    >
                        {page.ctaLabel}
                    </Button>
                    <Button
                        href="/downloads"
                        variant="secondary"
                        size="lg"
                        arrow
                    >
                        Desktop app
                    </Button>
                </div>
            </section>

            {/* Overview + Video */}
            <Reveal className="mt-12">
                <section className="grid grid-cols-1 gap-8 rounded-xl border border-border-subtle bg-surface p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-6">
                        <Eyebrow number="01" label="Overview" />
                        <p className="mt-4 text-base leading-relaxed text-secondary">
                            {page.intro}
                        </p>
                        {page.problem ? (
                            <p className="mt-4 text-sm leading-relaxed text-secondary">
                                {page.problem}
                            </p>
                        ) : null}
                        <div className="mt-6">
                            <Button
                                href={page.appUrl}
                                external
                                variant="primary"
                                size="md"
                                arrow
                            >
                                {page.ctaLabel}
                            </Button>
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        {page.demoVideo?.src ? (
                            <div className="overflow-hidden rounded-xl border border-border-subtle bg-subtle">
                                <video
                                    src={page.demoVideo.src}
                                    poster={page.demoVideo.poster}
                                    controls
                                    playsInline
                                    preload="metadata"
                                    aria-label={
                                        page.demoVideo.label ??
                                        `${page.badge} walkthrough`
                                    }
                                    className="aspect-video w-full object-cover"
                                />
                            </div>
                        ) : (
                            <div className="rounded-xl border border-border-subtle bg-subtle p-6 font-mono text-xs leading-6 text-secondary">
                                <p className="text-accent">
                                    {"// "}
                                    {page.badge}
                                </p>
                                <p className="mt-2 text-primary">
                                    Open directly in the ad-free BracketView
                                    workspace at{" "}
                                    <span className="text-accent">
                                        app.bracketview.in
                                    </span>
                                    .
                                </p>
                            </div>
                        )}
                    </div>
                </section>
            </Reveal>

            {/* Use cases */}
            {page.useCases && page.useCases.length > 0 ? (
                <Reveal className="mt-16">
                    <section aria-labelledby={`${page.slug}-usecases`}>
                        <Eyebrow number="02" label="Use cases" />
                        <h2
                            id={`${page.slug}-usecases`}
                            className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl"
                        >
                            When teams reach for{" "}
                            <span className="italic font-medium text-accent">
                                {page.badge}.
                            </span>
                        </h2>
                        <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                            {page.useCases.map((useCase) => (
                                <Card
                                    key={useCase.title}
                                    as="li"
                                    padding="lg"
                                >
                                    <h3 className="font-display text-base font-semibold text-primary">
                                        {useCase.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-secondary">
                                        {useCase.description}
                                    </p>
                                </Card>
                            ))}
                        </ul>
                    </section>
                </Reveal>
            ) : null}

            {/* Code examples */}
            {page.codeExamples && page.codeExamples.length > 0 ? (
                <Reveal className="mt-16">
                    <section aria-labelledby={`${page.slug}-examples`}>
                        <Eyebrow label="Examples" />
                        <h2
                            id={`${page.slug}-examples`}
                            className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl"
                        >
                            Code examples
                        </h2>
                        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
                            {page.codeExamples.map((example) => (
                                <Card key={example.title} padding="md">
                                    <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-secondary">
                                        {example.title}
                                    </h3>
                                    <pre className="mt-3 overflow-x-auto rounded-lg border border-border-subtle bg-subtle p-4 font-mono text-xs leading-6 text-primary">
                                        <code>{example.code}</code>
                                    </pre>
                                </Card>
                            ))}
                        </div>
                    </section>
                </Reveal>
            ) : null}

            {/* Key features */}
            <Reveal className="mt-16">
                <section aria-labelledby={`${page.slug}-features`}>
                    <Eyebrow label="Capabilities" />
                    <h2
                        id={`${page.slug}-features`}
                        className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl"
                    >
                        Key features
                    </h2>
                    <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {page.features.map((feature) => (
                            <li
                                key={feature}
                                className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface p-4"
                            >
                                <Check
                                    className="mt-0.5 size-4 shrink-0 text-accent"
                                    aria-hidden="true"
                                />
                                <span className="text-sm leading-relaxed text-secondary">
                                    {feature}
                                </span>
                            </li>
                        ))}
                    </ul>
                </section>
            </Reveal>

            {/* How-to steps */}
            <Reveal className="mt-16">
                <section aria-labelledby={`${page.slug}-howto`}>
                    <Eyebrow label="How to" />
                    <h2
                        id={`${page.slug}-howto`}
                        className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl"
                    >
                        {page.howToName}
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary sm:text-base">
                        {page.howToDescription}
                    </p>
                    <ol className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                        {page.howToSteps.map((step) => (
                            <li
                                key={step.position}
                                className="rounded-xl border border-border-subtle bg-surface p-6"
                            >
                                <span className="font-mono text-xs font-medium text-accent">
                                    {String(step.position).padStart(2, "0")}
                                </span>
                                <h3 className="mt-2 font-display text-base font-semibold text-primary">
                                    {step.name}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-secondary">
                                    {step.text}
                                </p>
                            </li>
                        ))}
                    </ol>
                </section>
            </Reveal>

            {/* FAQ */}
            <Reveal className="mt-16">
                <section
                    aria-labelledby={`${page.slug}-faq`}
                    className="max-w-4xl"
                >
                    <Eyebrow label="FAQ" />
                    <h2
                        id={`${page.slug}-faq`}
                        className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl"
                    >
                        Frequently asked questions
                    </h2>
                    <Accordion
                        items={page.faqs}
                        defaultOpenIndex={0}
                        className="mt-6"
                    />
                </section>
            </Reveal>

            {/* Privacy note */}
            <Reveal className="mt-16">
                <Card variant="subtle" padding="lg">
                    <h2 className="font-display text-xl font-semibold text-primary">
                        Privacy and security
                    </h2>
                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-secondary sm:text-base">
                        Core viewing, formatting, validation, JSONPath, and jq
                        run in your browser. Optional AI features, encrypted
                        snapshots, and Webhook Tester send or store data when
                        you use them. Review our{" "}
                        <Link
                            href="/privacy"
                            className="text-primary underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent"
                        >
                            privacy policy
                        </Link>{" "}
                        before pasting sensitive payloads into optional cloud
                        features.
                    </p>
                </Card>
            </Reveal>

            <AdPlacement variant="content" className="mt-14" />

            {/* Related tools */}
            <section
                aria-labelledby={`${page.slug}-related`}
                className="mt-16 border-t border-border-subtle pt-12"
            >
                <Eyebrow label="Explore more" />
                <h2
                    id={`${page.slug}-related`}
                    className="mt-2 font-display text-2xl font-semibold text-primary"
                >
                    Related JSON tools
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {relatedTools.map((tool) => (
                        <Link
                            key={tool.slug}
                            href={`/${tool.slug}`}
                            className="group flex items-center justify-between rounded-xl border border-border-subtle bg-surface px-5 py-4 transition-colors hover:border-accent-border hover:bg-accent-soft/40"
                        >
                            <span className="font-display text-sm font-semibold text-primary group-hover:text-accent">
                                {tool.badge}
                            </span>
                            <span
                                aria-hidden="true"
                                className="font-mono text-xs text-muted group-hover:text-accent"
                            >
                                ↗
                            </span>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
