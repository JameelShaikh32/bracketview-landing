import { learnPages, type LearnPage } from "@/app/data/learnPages";
import { toolPages } from "@/app/data/toolPages";
import ComparisonTable from "@/components/home/ComparisonTable";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import Accordion from "@/components/ui/Accordion";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Eyebrow from "@/components/ui/Eyebrow";
import {
    buildBreadcrumbListSchema,
    buildFaqPageSchema,
    buildHowToSchema,
    buildItemListSchema,
    SITE_URL,
} from "@/lib/seo";
import Link from "next/link";

type LearnArticleProps = {
    page: LearnPage;
};

export default function LearnArticle({ page }: LearnArticleProps) {
    const pageUrl = `${SITE_URL}/learn/${page.slug}`;
    const breadcrumbItems = [
        { name: "Home", path: "/" },
        { name: "Learn", path: "/learn" },
        { name: page.title, path: `/learn/${page.slug}` },
    ];

    const schemas = [
        {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: page.title,
            description: page.metaDescription,
            url: pageUrl,
            author: { "@type": "Organization", name: "BracketView" },
        },
        buildFaqPageSchema(page.faqs),
        buildBreadcrumbListSchema(breadcrumbItems),
        ...(page.steps
            ? [
                  buildHowToSchema(
                      page.title,
                      page.answerFirst,
                      page.steps.map((step, index) => ({
                          position: index + 1,
                          name: step.name,
                          text: step.text,
                      })),
                  ),
              ]
            : []),
        ...(page.listedTools?.length
            ? [
                  buildItemListSchema(
                      page.title,
                      page.listedTools.map((tool) => ({
                          name: tool.name,
                          description: tool.description,
                          url: tool.url,
                      })),
                  ),
              ]
            : []),
    ];

    return (
        <main className="mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
            <JsonLd data={schemas} />
            <Breadcrumbs items={breadcrumbItems} className="mb-8" />

            <article>
                <Eyebrow label="Learn guide" />
                <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-primary sm:text-5xl">
                    {page.title}
                </h1>

                <Card variant="accent" padding="lg" className="mt-8">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">
                        Direct answer
                    </p>
                    <p className="mt-2 text-base leading-relaxed text-primary">
                        {page.answerFirst}
                    </p>
                </Card>

                {page.sections?.length ? (
                    <div className="mt-12 space-y-10">
                        {page.sections.map((section) => {
                            const headingId = `section-${section.heading
                                .toLowerCase()
                                .replace(/[^a-z0-9]+/g, "-")
                                .replace(/^-|-$/g, "")}`;
                            return (
                                <section
                                    key={section.heading}
                                    aria-labelledby={headingId}
                                >
                                    <h2
                                        id={headingId}
                                        className="font-display text-2xl font-semibold text-primary"
                                    >
                                        {section.heading}
                                    </h2>
                                    <p className="mt-3 text-base leading-relaxed text-secondary">
                                        {section.body}
                                    </p>
                                </section>
                            );
                        })}
                    </div>
                ) : null}

                {page.comparison ? (
                    <section
                        className="mt-14"
                        aria-labelledby="comparison-heading"
                    >
                        <h2
                            id="comparison-heading"
                            className="font-display text-2xl font-semibold text-primary"
                        >
                            Feature comparison
                        </h2>
                        <div className="mt-6">
                            <ComparisonTable
                                columns={page.comparison.columns}
                                rows={page.comparison.rows}
                                caption={page.comparison.caption}
                            />
                        </div>
                    </section>
                ) : null}

                {page.steps?.length ? (
                    <section className="mt-14" aria-labelledby="steps-heading">
                        <h2
                            id="steps-heading"
                            className="font-display text-2xl font-semibold text-primary"
                        >
                            Step-by-step
                        </h2>
                        <ol className="mt-6 space-y-4">
                            {page.steps.map((step, index) => (
                                <Card key={step.name} as="li" padding="md">
                                    <p className="font-mono text-xs text-accent">
                                        Step {String(index + 1).padStart(2, "0")}
                                    </p>
                                    <h3 className="mt-1 font-display text-base font-semibold text-primary">
                                        {step.name}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-secondary">
                                        {step.text}
                                    </p>
                                </Card>
                            ))}
                        </ol>
                    </section>
                ) : null}

                {page.examples?.length ? (
                    <section
                        className="mt-14"
                        aria-labelledby="examples-heading"
                    >
                        <h2
                            id="examples-heading"
                            className="font-display text-2xl font-semibold text-primary"
                        >
                            Examples
                        </h2>
                        <div className="mt-6 space-y-4">
                            {page.examples.map((example) => (
                                <Card key={example.title} padding="md">
                                    <h3 className="font-mono text-xs uppercase tracking-wider text-secondary">
                                        {example.title}
                                    </h3>
                                    <pre className="mt-3 overflow-x-auto rounded-lg border border-border-subtle bg-subtle p-4 font-mono text-xs leading-6 text-primary">
                                        <code>{example.code}</code>
                                    </pre>
                                </Card>
                            ))}
                        </div>
                    </section>
                ) : null}

                <section className="mt-14" aria-labelledby="faq-heading">
                    <h2
                        id="faq-heading"
                        className="font-display text-2xl font-semibold text-primary"
                    >
                        FAQ
                    </h2>
                    <Accordion
                        items={page.faqs}
                        defaultOpenIndex={0}
                        className="mt-6"
                    />
                </section>

                <section
                    className="mt-14 rounded-xl border border-border-subtle bg-surface p-6 sm:p-8"
                    aria-labelledby="tools-heading"
                >
                    <h2
                        id="tools-heading"
                        className="font-display text-xl font-semibold text-primary"
                    >
                        Try it in BracketView
                    </h2>
                    <ul className="mt-4 flex flex-wrap gap-2">
                        {page.relatedTools.map((slug) => {
                            const tool = toolPages[slug];
                            if (!tool) return null;
                            return (
                                <li key={slug}>
                                    <Link
                                        href={`/${slug}`}
                                        className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-canvas px-4 py-1.5 text-sm font-medium text-primary transition-colors hover:border-accent hover:text-accent"
                                    >
                                        <span>{tool.badge}</span>
                                        <span aria-hidden="true">↗</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                    <div className="mt-6">
                        <Button
                            href="https://app.bracketview.in/?sample=api-error"
                            external
                            variant="primary"
                            arrow
                        >
                            Open Playground
                        </Button>
                    </div>
                </section>

                {page.relatedLearn.length > 0 ? (
                    <section
                        className="mt-12 border-t border-border-subtle pt-10"
                        aria-labelledby="related-heading"
                    >
                        <h2
                            id="related-heading"
                            className="font-display text-xl font-semibold text-primary"
                        >
                            Related guides
                        </h2>
                        <ul className="mt-4 space-y-2.5">
                            {page.relatedLearn.map((slug) => {
                                const related = learnPages[slug];
                                if (!related) return null;
                                return (
                                    <li key={slug}>
                                        <Link
                                            href={`/learn/${slug}`}
                                            className="inline-flex items-center gap-1 text-sm font-medium text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                                        >
                                            <span>{related.title}</span>
                                            <span aria-hidden="true">↗</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>
                ) : null}
            </article>
        </main>
    );
}
