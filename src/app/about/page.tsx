import {
    founderName,
    founderStoryParagraphs,
    founderStoryTitle,
    founderTitle
} from "@/app/data/founder";
import PageHeader from "@/components/motion/PageHeader";
import Reveal from "@/components/motion/Reveal";
import StaggerGroup from "@/components/motion/StaggerGroup";
import { createPageMetadata } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export const metadata = createPageMetadata({
    path: "/about",
    title: "About BracketView — Who We Are & Why We Built It",
    description:
        "Learn who built BracketView, why we created a privacy-first JSON viewer and formatter, and how our browser-based tools help developers work with API data.",
});

const aboutHighlights = [
    {
        title: "Privacy-first",
        description:
            "Core tools — formatter, validator, tree, graph, node, table, JSONPath, JQ, and diff — run locally in your browser whenever possible.",
    },
    {
        title: "Freemium model",
        description:
            "Core tools stay free — including Node, Table, and nine UI languages. Pro is for larger uploads, Performance Mode, longer snapshot links, and AI without a monthly cap.",
    },
    {
        title: "Built for builders",
        description:
            "Designed for developers, API engineers, analysts, and students who inspect JSON responses every day.",
    },
];

const AboutPage = () => {
    return (
        <main className="w-full px-4 pb-24 pt-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <PageHeader
                    badge="About"
                    title="About BracketView"
                    description="A privacy-first JSON workspace for developers who need to format, validate, query, and compare API data in the browser — as text, tree, graph, node, or table — or as a local Windows and Linux app."
                />

                <div className="mx-auto mt-12 max-w-6xl space-y-8">
                    <Reveal variant="fadeUp">
                        <section className="p-8 sm:p-12 rounded-2xl border border-line bg-surface transition-colors">
                            <h2 className="text-2xl font-semibold">What problem we solve</h2>
                            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                                Developers spend hours debugging API responses, webhook
                                payloads, and config files. Most JSON tools either
                                require a desktop install, upload your data to a
                                server by default, or bury useful features behind
                                cluttered interfaces.
                            </p>
                            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                                BracketView is a freemium online JSON viewer and
                                formatter that runs in your browser. Paste raw JSON,
                                catch syntax errors in real time, beautify or minify
                                output, run JSONPath or JQ queries, diff two versions,
                                and validate against JSON Schema — without leaving
                                your tab.
                            </p>
                            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                                The marketing site at bracketview.in explains the
                                product and publishes JSON tooling guides. The
                                workspace lives at{" "}
                                <a
                                    href="https://app.bracketview.in"
                                    className="font-medium link"
                                >
                                    app.bracketview.in
                                </a>
                                .
                            </p>
                            <a
                                href="https://app.bracketview.in"
                                className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/85 transition-colors"
                            >
                                Open the workspace
                                <ArrowUpRight size={16} aria-hidden />
                            </a>
                        </section>
                    </Reveal>

                    <StaggerGroup className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {aboutHighlights.map((item) => (
                            <div
                                key={item.title}
                                className="p-6 rounded-2xl border border-line bg-surface hover-lift"
                            >
                                <h3 className="text-lg font-semibold">{item.title}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </StaggerGroup>

                    <Reveal variant="fadeUp">
                        <section
                            itemScope
                            itemType="https://schema.org/Person"
                            className="p-8 sm:p-12 rounded-2xl border border-line bg-surface transition-colors"
                        >
                            <h2 className="text-2xl font-semibold">Who built BracketView</h2>
                            <div className="mt-6">
                                <span
                                    itemProp="name"
                                    className="text-lg font-semibold"
                                >
                                    {founderName}
                                </span>
                                <span
                                    itemProp="jobTitle"
                                    className="mt-1 block text-sm text-muted-foreground"
                                >
                                    {founderTitle}
                                </span>

                                <h3 className="mt-8 text-lg font-semibold">
                                    {founderStoryTitle}
                                </h3>
                                <div itemProp="description">
                                    {founderStoryParagraphs.map((paragraph, index) => (
                                        <p
                                            key={index}
                                            className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base"
                                        >
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                                <a
                                    href="https://app.bracketview.in"
                                    className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/85 transition-colors"
                                >
                                    Try BracketView
                                    <ArrowUpRight size={16} aria-hidden />
                                </a>
                                <div className="mt-6 flex flex-wrap gap-4 border-t border-line pt-6 text-sm">
                                    <a
                                        itemProp="sameAs"
                                        href="https://www.linkedin.com/in/dev-jameel"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-medium link"
                                    >
                                        LinkedIn
                                    </a>
                                    <a
                                        itemProp="sameAs"
                                        href="https://medium.com/@dev-jameel"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="font-medium link"
                                    >
                                        Medium
                                    </a>
                                </div>
                            </div>
                        </section>
                    </Reveal>

                    <Reveal variant="fadeUp">
                        <section className="p-8 sm:p-12 rounded-2xl border border-line bg-surface transition-colors">
                            <h2 className="text-2xl font-semibold">Get in touch</h2>
                            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                                Questions about the product, billing, or privacy?
                                Visit our{" "}
                                <Link
                                    href="/contact"
                                    className="font-medium link"
                                >
                                    contact page
                                </Link>{" "}
                                or read the{" "}
                                <Link
                                    href="/privacy"
                                    className="font-medium link"
                                >
                                    privacy policy
                                </Link>
                                .
                            </p>
                        </section>
                    </Reveal>
                </div>
            </div>
        </main>
    );
};

export default AboutPage;
