import {
    founderName,
    founderStoryParagraphs,
    founderStoryTitle,
    founderTitle,
} from "@/app/data/founder";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { APP_URL, createPageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = createPageMetadata({
    path: "/about",
    title: "About BracketView — Who We Are & Why We Built It",
    description:
        "Learn who built BracketView, why we created a privacy-first JSON viewer and formatter, and how our browser-based tools help developers work with API data.",
});

const ABOUT_HIGHLIGHTS = [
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
] as const;

export default function AboutPage() {
    return (
        <main className="page-container pb-24 pt-12 lg:pb-28 lg:pt-16">
            <section className="border-b border-border-subtle pb-12">
                <SectionHeading
                    as="h1"
                    eyebrowLabel="About"
                    title="Why we built"
                    accentWord="BracketView."
                    description="A privacy-first JSON workspace for developers who need to format, validate, query, and compare API data in the browser — as text, tree, graph, node, or table — or as a local Windows and Linux app."
                />
            </section>

            <div className="mt-14 space-y-12">
                <Reveal>
                    <Card padding="lg">
                        <Eyebrow number="01" label="The problem" />
                        <h2 className="mt-2 font-display text-2xl font-semibold text-primary">
                            What problem we solve
                        </h2>
                        <div className="mt-4 space-y-4 text-sm leading-relaxed text-secondary sm:text-base">
                            <p>
                                Developers spend hours debugging API responses,
                                webhook payloads, and config files. Most JSON
                                tools either require a desktop install, upload
                                your data to a server by default, or bury useful
                                features behind cluttered interfaces.
                            </p>
                            <p>
                                BracketView is a freemium online JSON viewer and
                                formatter that runs in your browser. Paste raw
                                JSON, catch syntax errors in real time, beautify
                                or minify output, run JSONPath or JQ queries,
                                diff two versions, and validate against JSON
                                Schema — without leaving your tab.
                            </p>
                            <p>
                                The marketing site at bracketview.in explains
                                the product and publishes JSON tooling guides.
                                The workspace lives at{" "}
                                <a
                                    href={APP_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-mono text-primary underline decoration-border-strong underline-offset-2 hover:text-accent-ink"
                                >
                                    app.bracketview.in
                                </a>
                                .
                            </p>
                        </div>
                        <div className="mt-6">
                            <Button
                                href={APP_URL}
                                external
                                variant="primary"
                                arrow
                            >
                                Open the workspace
                            </Button>
                        </div>
                    </Card>
                </Reveal>

                <Reveal>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        {ABOUT_HIGHLIGHTS.map((item) => (
                            <Card key={item.title} padding="md" hoverable>
                                <h3 className="font-display text-lg font-semibold text-primary">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-secondary">
                                    {item.description}
                                </p>
                            </Card>
                        ))}
                    </div>
                </Reveal>

                <Reveal>
                    <section
                        itemScope
                        itemType="https://schema.org/Person"
                        className="rounded-card border border-border-subtle bg-surface p-6 sm:p-10"
                    >
                        <Eyebrow number="02" label="Founder" />
                        <h2 className="mt-2 font-display text-2xl font-semibold text-primary">
                            Who built BracketView
                        </h2>
                        <div className="mt-5">
                            <p
                                itemProp="name"
                                className="font-display text-lg font-semibold text-primary"
                            >
                                {founderName}
                            </p>
                            <p
                                itemProp="jobTitle"
                                className="mt-0.5 font-mono text-xs text-secondary"
                            >
                                {founderTitle}
                            </p>

                            <h3 className="mt-6 font-display text-base font-semibold text-primary">
                                {founderStoryTitle}
                            </h3>
                            <div
                                itemProp="description"
                                className="mt-3 space-y-4 text-sm leading-relaxed text-secondary sm:text-base"
                            >
                                {founderStoryParagraphs.map(
                                    (paragraph, idx) => (
                                        <p key={idx}>{paragraph}</p>
                                    ),
                                )}
                            </div>

                            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-border-subtle pt-6">
                                <a
                                    itemProp="sameAs"
                                    href="https://www.linkedin.com/in/dev-jameel"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-mono text-xs text-primary underline decoration-border-strong underline-offset-4 hover:text-accent-ink hover:decoration-accent"
                                >
                                    LinkedIn ↗
                                </a>
                                <a
                                    itemProp="sameAs"
                                    href="https://medium.com/@dev-jameel"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="font-mono text-xs text-primary underline decoration-border-strong underline-offset-4 hover:text-accent-ink hover:decoration-accent"
                                >
                                    Medium ↗
                                </a>
                            </div>
                        </div>
                    </section>
                </Reveal>

                <Reveal>
                    <Card variant="subtle" padding="lg">
                        <h2 className="font-display text-xl font-semibold text-primary">
                            Get in touch
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                            Questions about the product, billing, or privacy?
                            Visit our{" "}
                            <Link
                                href="/contact"
                                className="text-primary underline decoration-border-strong underline-offset-2 hover:text-accent-ink"
                            >
                                contact page
                            </Link>{" "}
                            or read the{" "}
                            <Link
                                href="/privacy"
                                className="text-primary underline decoration-border-strong underline-offset-2 hover:text-accent-ink"
                            >
                                privacy policy
                            </Link>
                            .
                        </p>
                    </Card>
                </Reveal>
            </div>
        </main>
    );
}
