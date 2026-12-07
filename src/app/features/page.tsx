import { featureCategories } from "@/app/data/featuresPage";
import AdPlacement from "@/components/ads/AdPlacement";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import {
    APP_URL,
    buildItemListSchema,
    buildWebPageSchema,
    createPageMetadata,
    SITE_URL,
} from "@/lib/seo";
import Link from "next/link";

export const metadata = createPageMetadata({
    path: "/features",
    title: "Features | BracketView",
    description:
        "JSON workspace: text, tree, graph, node, and table views, Dual mode, nine UI languages, jq, schema, and diff. Node and Table are free.",
});

export default function FeaturesPage() {
    const featureItems = featureCategories.flatMap((category) =>
        category.features.map((feature) => ({
            name: feature.title,
            description: feature.description,
            url: feature.href.startsWith("http")
                ? feature.href
                : `${SITE_URL}${feature.href}`,
        })),
    );

    const schemas = [
        buildWebPageSchema(
            "/features",
            "BracketView Features",
            "Explore every BracketView feature — JSON viewer (text, tree, graph, node, table), Dual mode, formatter, validator, JQ, JSONPath, AI fixer, diff, schema tools, nine UI languages, and more.",
        ),
        buildItemListSchema("BracketView Features", featureItems),
    ];

    return (
        <main className="page-container pb-24 pt-12 lg:pb-28 lg:pt-16">
            <JsonLd data={schemas} />

            <section className="border-b border-border-subtle pb-12">
                <SectionHeading
                    as="h1"
                    eyebrowLabel="Features"
                    title="Everything in one JSON"
                    accentWord="workspace."
                    description="See JSON as text, tree, graph, node cards, or a nested table — or side by side in Dual mode — in nine languages, in the browser or as a Windows and Linux app. Optional AI, snapshots, and Webhook Tester use the server only when you choose them."
                />
                <div className="mt-8 flex flex-wrap items-center gap-3">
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
            </section>

            <AdPlacement variant="content" className="mt-12" />

            <div className="mt-16 space-y-20">
                {featureCategories.map((category, idx) => {
                    const categoryId = category.title
                        .toLowerCase()
                        .replace(/\s+/g, "-")
                        .replace(/[^a-z0-9-]/g, "");

                    return (
                        <section
                            key={category.title}
                            aria-labelledby={categoryId}
                        >
                            <Reveal>
                                <div className="max-w-3xl">
                                    <Eyebrow
                                        number={String(idx + 1).padStart(
                                            2,
                                            "0",
                                        )}
                                        label={category.title}
                                    />
                                    <h2
                                        id={categoryId}
                                        className="mt-2 font-display text-title text-primary"
                                    >
                                        {category.title}
                                    </h2>
                                    <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                                        {category.description}
                                    </p>
                                </div>

                                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                    {category.features.map((feature) => {
                                        const isExternal =
                                            feature.href.startsWith("http");
                                        return (
                                            <Card
                                                key={feature.title}
                                                as="article"
                                                padding="lg"
                                                hoverable
                                                className="flex flex-col justify-between"
                                            >
                                                <div>
                                                    <h3 className="font-display text-lg font-semibold text-primary">
                                                        {feature.title}
                                                    </h3>
                                                    <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                                                        {feature.description}
                                                    </p>
                                                </div>
                                                <div className="mt-5 border-t border-border-subtle pt-4">
                                                    {isExternal ? (
                                                        <a
                                                            href={feature.href}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="inline-flex items-center gap-1 font-mono text-xs text-primary transition-colors hover:text-accent-ink"
                                                        >
                                                            <span>
                                                                {feature.cta}
                                                            </span>
                                                            <span aria-hidden="true">
                                                                ↗
                                                            </span>
                                                        </a>
                                                    ) : (
                                                        <Link
                                                            href={feature.href}
                                                            className="inline-flex items-center gap-1 font-mono text-xs text-primary transition-colors hover:text-accent-ink"
                                                        >
                                                            <span>
                                                                {feature.cta}
                                                            </span>
                                                            <span aria-hidden="true">
                                                                ↗
                                                            </span>
                                                        </Link>
                                                    )}
                                                </div>
                                            </Card>
                                        );
                                    })}
                                </div>
                            </Reveal>
                        </section>
                    );
                })}
            </div>
        </main>
    );
}
