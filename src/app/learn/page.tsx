import { learnClusters, learnPageList } from "@/app/data/learnPages";
import Eyebrow from "@/components/ui/Eyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = createPageMetadata({
    path: "/learn",
    title: "Learn JSON — Tutorials, Guides & AEO Answers | BracketView",
    description:
        "Developer learning hub for JSON, JSONPath, jq, validation, diffs, and API debugging — answer-first guides optimized for search and AI retrieval.",
});

export default function LearnHubPage() {
    return (
        <main className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
            <section className="border-b border-border-subtle pb-12">
                <SectionHeading
                    as="h1"
                    eyebrowLabel="Developer learning center"
                    title="Learn JSON tooling the answer-first"
                    accentWord="way."
                    description="Direct answers, step-by-step workflows, examples, and FAQs built for developers working with APIs every day."
                />
            </section>

            <div className="mt-14 space-y-14">
                {learnClusters.map((cluster, idx) => {
                    const pages = learnPageList.filter(
                        (page) => page.cluster === cluster.id,
                    );
                    if (!pages.length) return null;

                    return (
                        <section
                            key={cluster.id}
                            aria-labelledby={`cluster-${cluster.id}`}
                        >
                            <Eyebrow
                                number={String(idx + 1).padStart(2, "0")}
                                label={cluster.title}
                            />
                            <h2
                                id={`cluster-${cluster.id}`}
                                className="mt-2 font-display text-2xl font-semibold text-primary"
                            >
                                {cluster.title}
                            </h2>
                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary">
                                {cluster.description}
                            </p>

                            <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                                {pages.map((page) => (
                                    <li key={page.slug}>
                                        <Link
                                            href={`/learn/${page.slug}`}
                                            className="group flex h-full flex-col justify-between rounded-xl border border-border-subtle bg-surface p-5 transition-colors hover:border-accent-border hover:bg-accent-soft/40"
                                        >
                                            <div>
                                                <div className="flex items-start justify-between gap-3">
                                                    <p className="font-display text-base font-semibold text-primary group-hover:text-accent">
                                                        {page.title}
                                                    </p>
                                                    <span
                                                        aria-hidden="true"
                                                        className="font-mono text-xs text-muted group-hover:text-accent"
                                                    >
                                                        ↗
                                                    </span>
                                                </div>
                                                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-secondary">
                                                    {page.answerFirst}
                                                </p>
                                            </div>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    );
                })}
            </div>
        </main>
    );
}
