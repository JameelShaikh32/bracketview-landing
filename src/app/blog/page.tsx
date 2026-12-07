import AdPlacement from "@/components/ads/AdPlacement";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import { formatBlogDate, getAllPosts } from "@/lib/blog-content";
import {
    APP_URL,
    buildBlogSchema,
    buildItemListSchema,
    createPageMetadata,
    SITE_URL,
} from "@/lib/seo";
import { Clock3 } from "lucide-react";
import Link from "next/link";

export const metadata = createPageMetadata({
    path: "/blog",
    title: "JSON Guides & Developer Articles | BracketView Blog",
    description:
        "In-depth JSON tooling guides — syntax errors, JSONPath vs jq, schema validation, diff strategies, security, and API debugging workflows for developers.",
});

export default function BlogPage() {
    const blogPosts = getAllPosts();

    const schemas = [
        buildBlogSchema(blogPosts),
        buildItemListSchema(
            "BracketView Blog Posts",
            blogPosts.map((post) => ({
                name: post.title,
                description: post.excerpt,
                url: `${SITE_URL}/blog/${post.slug}`,
            })),
        ),
    ];

    return (
        <main className="page-container pb-24 pt-12 lg:pb-28 lg:pt-16">
            <JsonLd data={schemas} />

            <section className="border-b border-border-subtle pb-12">
                <SectionHeading
                    as="h1"
                    eyebrowLabel="Blog"
                    title="JSON guides for"
                    accentWord="developers."
                    description="Practical articles on validating, querying, comparing, and securing JSON — written for API engineers and daily debugging workflows."
                />
                <div className="mt-7">
                    <Button
                        href={APP_URL}
                        external
                        variant="primary"
                        size="md"
                        arrow
                    >
                        Open JSON workspace
                    </Button>
                </div>
            </section>

            <AdPlacement variant="blog" className="mt-12" />

            <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {blogPosts.map((post) => (
                    <article
                        key={post.slug}
                        className="group flex flex-col justify-between rounded-card border border-border-subtle bg-surface p-6 transition-colors hover:border-accent-border"
                    >
                        <div>
                            <div className="flex flex-wrap gap-1.5">
                                {post.tags.slice(0, 3).map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full border border-border-subtle bg-subtle px-2.5 py-0.5 font-mono text-[11px] text-secondary"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <h2 className="mt-4 font-display text-lg font-semibold leading-snug text-primary transition-colors group-hover:text-accent-ink">
                                <Link href={`/blog/${post.slug}`}>
                                    {post.title}
                                </Link>
                            </h2>
                            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-secondary">
                                {post.excerpt}
                            </p>
                        </div>

                        <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4 font-mono text-xs text-secondary">
                            <time dateTime={post.publishedAt}>
                                {formatBlogDate(post.publishedAt)}
                            </time>
                            <span className="inline-flex items-center gap-1">
                                <Clock3 className="size-3.5" aria-hidden="true" />
                                {post.readTime}
                            </span>
                        </div>
                    </article>
                ))}
            </div>
        </main>
    );
}
