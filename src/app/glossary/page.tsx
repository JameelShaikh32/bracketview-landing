import { glossaryTerms, GLOSSARY_LAST_UPDATED } from "@/app/data/glossary";
import AdPlacement from "@/components/ads/AdPlacement";
import JsonLd from "@/components/seo/JsonLd";
import Card from "@/components/ui/Card";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import {
    buildDefinedTermSetSchema,
    buildWebPageSchema,
    createPageMetadata,
} from "@/lib/seo";
import Link from "next/link";

export const metadata = createPageMetadata({
    path: "/glossary",
    title: "JSON Developer Glossary | BracketView",
    description:
        "Definitions for JSON, JSONPath, JQ, JSON Schema, JSON formatter, validator, diff, and more — the JSON developer glossary by BracketView.",
});

export default function GlossaryPage() {
    const schemas = [
        buildDefinedTermSetSchema(glossaryTerms),
        buildWebPageSchema(
            "/glossary",
            "JSON Developer Glossary",
            "Comprehensive glossary of JSON terms for developers.",
        ),
    ];

    return (
        <main className="page-container pb-24 pt-12 lg:pb-28 lg:pt-16">
            <JsonLd data={schemas} />

            <section className="border-b border-border-subtle pb-10">
                <SectionHeading
                    as="h1"
                    eyebrowLabel="Glossary"
                    title="JSON Developer"
                    accentWord="Glossary."
                    description="Clear definitions for JSON tooling terms — JSONPath, JQ, schema validation, formatters, diffs, and more."
                />
                <p className="mt-4 font-mono text-xs text-secondary">
                    <time dateTime={GLOSSARY_LAST_UPDATED}>
                        Updated{" "}
                        {new Date(GLOSSARY_LAST_UPDATED).toLocaleDateString(
                            "en-US",
                            {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                            },
                        )}
                    </time>
                </p>
            </section>

            <AdPlacement variant="content" className="mt-10" />

            <div className="mt-12 space-y-5">
                {glossaryTerms.map((term, idx) => (
                    <Reveal key={term.slug}>
                        <Card
                            as="section"
                            padding="lg"
                            className="scroll-mt-24"
                        >
                            <div id={term.slug}>
                                <p className="font-mono text-xs text-accent-ink">
                                    {String(idx + 1).padStart(2, "0")}
                                </p>
                                <h2 className="mt-1 font-display text-xl font-semibold text-primary sm:text-2xl">
                                    {term.name}
                                </h2>
                                <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                                    {term.description}
                                </p>
                                <div className="mt-4 flex flex-wrap gap-5">
                                    {term.relatedLink ? (
                                        <Link
                                            href={term.relatedLink.href}
                                            className="font-mono text-xs text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent"
                                        >
                                            {term.relatedLink.label} ↗
                                        </Link>
                                    ) : null}
                                    {term.relatedBlogLink ? (
                                        <Link
                                            href={term.relatedBlogLink.href}
                                            className="font-mono text-xs text-secondary underline decoration-border-subtle underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent"
                                        >
                                            {term.relatedBlogLink.label} ↗
                                        </Link>
                                    ) : null}
                                </div>
                            </div>
                        </Card>
                    </Reveal>
                ))}
            </div>
        </main>
    );
}
