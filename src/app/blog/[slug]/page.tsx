import AuthorBio from "@/components/AuthorBio";
import BlogAppCta from "@/components/BlogAppCta";
import RelatedArticles from "@/components/RelatedArticles";
import ShareButtons from "@/components/ShareButtons";
import AdPlacement from "@/components/ads/AdPlacement";
import JsonLd from "@/components/seo/JsonLd";
import {
    formatBlogDate,
    getAllPosts,
    getPostBySlug,
    getRelatedAppToolLinks,
    getRelatedMarketingToolLinks,
} from "@/lib/blog-content";
import { buildBlogPostingSchema, buildBreadcrumbListSchema, createPageMetadata, SITE_URL } from "@/lib/seo";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import mdxComponents from "@/mdx-components";
import { ArrowLeft, Clock3 } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";

type BlogPostPageProps = {
    params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
    return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) return {};

    return createPageMetadata({
        path: `/blog/${post.slug}`,
        title: `${post.title} | BracketView Blog`,
        description: post.excerpt,
        type: "article",
        publishedTime: post.publishedAt,
        tags: post.tags,
    });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) notFound();

    const relatedAppTools = getRelatedAppToolLinks(post.relatedAppTools);
    const relatedMarketingTools = getRelatedMarketingToolLinks(
        post.relatedTools,
    );
    const allPosts = getAllPosts();
    const breadcrumbItems = [
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
    ];

    return (
        <main className="w-full px-4 pb-24 pt-8 sm:px-6 lg:px-8">
            <JsonLd
                data={[
                    buildBlogPostingSchema(post),
                    buildBreadcrumbListSchema(breadcrumbItems),
                ]}
            />
            <div className="mx-auto max-w-6xl">
                <Breadcrumbs items={breadcrumbItems} className="mb-6" />
                <Link
                    href="/blog"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-opacity hover:opacity-100"
                >
                    <ArrowLeft size={16} aria-hidden />
                    Back to blog
                </Link>

                <article className="p-8 sm:p-12 rounded-2xl border border-line bg-surface transition-colors">
                    <div className="mb-5 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full border border-line px-3 py-1 text-xs font-medium"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <h1 className="text-3xl font-semibold sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.03em]">
                        {post.title}
                    </h1>

                    <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span>{post.author}</span>
                        <time dateTime={post.publishedAt}>
                            {formatBlogDate(post.publishedAt)}
                        </time>
                        {post.updatedAt !== post.publishedAt ? (
                            <time dateTime={post.updatedAt}>
                                Updated {formatBlogDate(post.updatedAt)}
                            </time>
                        ) : null}
                        <span className="inline-flex items-center gap-1.5">
                            <Clock3 size={14} aria-hidden />
                            {post.readTime}
                        </span>
                    </div>

                    <p className="mt-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {post.excerpt}
                    </p>

                    <AdPlacement variant="blog" className="mt-10" />

                    <div className="prose-blog mt-10 max-w-none">
                        <MDXRemote
                            source={post.content}
                            components={mdxComponents}
                        />
                    </div>

                    <ShareButtons
                        url={`${SITE_URL}/blog/${post.slug}`}
                        title={post.title}
                    />

                    {relatedAppTools.length > 0 ? (
                        <BlogAppCta tools={relatedAppTools} />
                    ) : null}

                    <AuthorBio authorName={post.author} />

                    {relatedMarketingTools.length > 0 ? (
                        <section
                            aria-label="Related tools"
                            className="mt-12 border-t border-line pt-8"
                        >
                            <h2 className="text-lg font-semibold">
                                Related BracketView tools
                            </h2>
                            <ul className="mt-4 space-y-2">
                                {relatedMarketingTools.map((tool) => (
                                    <li key={tool.href}>
                                        <Link
                                            href={tool.href}
                                            className="text-sm font-medium link"
                                        >
                                            {tool.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    ) : null}

                    <RelatedArticles
                        currentSlug={post.slug}
                        posts={allPosts}
                        tags={post.tags}
                    />
                </article>
            </div>
        </main>
    );
}
