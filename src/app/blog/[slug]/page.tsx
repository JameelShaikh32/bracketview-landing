import { founderName, founderTitle } from "@/app/data/founder";
import AdPlacement from "@/components/ads/AdPlacement";
import ShareButtons from "@/components/pages/ShareButtons";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import {
  formatBlogDate,
  getAllPosts,
  getPostBySlug,
  getRelatedAppToolLinks,
  getRelatedMarketingToolLinks,
} from "@/lib/blog-content";
import {
  buildBlogPostingSchema,
  buildBreadcrumbListSchema,
  createPageMetadata,
  SITE_URL,
} from "@/lib/seo";
import mdxComponents from "@/mdx-components";
import { Clock3 } from "lucide-react";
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
  const relatedMarketingTools = getRelatedMarketingToolLinks(post.relatedTools);
  const allPosts = getAllPosts();
  const relatedPosts = allPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      <JsonLd
        data={[
          buildBlogPostingSchema(post),
          buildBreadcrumbListSchema(breadcrumbItems),
        ]}
      />
      <Breadcrumbs items={breadcrumbItems} className="mb-6" />

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 font-mono text-xs text-secondary transition-colors hover:text-accent"
      >
        <span aria-hidden="true">←</span>
        <span>Back to blog</span>
      </Link>

      <article className="mt-6 rounded-xl border border-border-subtle bg-surface p-6 sm:p-10 lg:p-12">
        <div className="flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border-subtle bg-subtle px-2.5 py-0.5 font-mono text-[11px] text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-primary sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-4 font-mono text-xs text-secondary">
          <span>{post.author}</span>
          <time dateTime={post.publishedAt}>
            {formatBlogDate(post.publishedAt)}
          </time>
          {post.updatedAt !== post.publishedAt ? (
            <time dateTime={post.updatedAt}>
              Updated {formatBlogDate(post.updatedAt)}
            </time>
          ) : null}
          <span className="inline-flex items-center gap-1">
            <Clock3 className="size-3.5" aria-hidden="true" />
            {post.readTime}
          </span>
        </div>

        <p className="mt-6 border-l-2 border-accent pl-4 text-base leading-relaxed text-secondary">
          {post.excerpt}
        </p>

        <AdPlacement variant="blog" className="mt-8" />

        <div className="mt-10 max-w-none">
          <MDXRemote source={post.content} components={mdxComponents} />
        </div>

        <ShareButtons
          url={`${SITE_URL}/blog/${post.slug}`}
          title={post.title}
        />

        {relatedAppTools.length > 0 ? (
          <Card variant="accent" padding="md" className="mt-10">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Try in the workspace
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {relatedAppTools.map((tool) => (
                <Button
                  key={tool.url}
                  href={tool.url}
                  external
                  variant="primary"
                  size="sm"
                  arrow
                >
                  {tool.label}
                </Button>
              ))}
            </div>
          </Card>
        ) : null}

        {/* Author */}
        <div className="mt-10 border-t border-border-subtle pt-6">
          <p className="font-mono text-xs uppercase tracking-wider text-secondary">
            Written by
          </p>
          <p className="mt-1 font-display text-base font-semibold text-primary">
            {post.author || founderName}
          </p>
          <p className="text-sm text-secondary">{founderTitle}</p>
        </div>

        {relatedMarketingTools.length > 0 ? (
          <section
            aria-label="Related tools"
            className="mt-10 border-t border-border-subtle pt-8"
          >
            <h2 className="font-display text-lg font-semibold text-primary">
              Related BracketView tools
            </h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {relatedMarketingTools.map((tool) => (
                <li key={tool.href}>
                  <Link
                    href={tool.href}
                    className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-canvas px-3.5 py-1.5 font-mono text-xs text-primary transition-colors hover:border-accent hover:text-accent"
                  >
                    <span>{tool.label}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {relatedPosts.length > 0 ? (
          <section
            aria-label="Related articles"
            className="mt-10 border-t border-border-subtle pt-8"
          >
            <h2 className="font-display text-lg font-semibold text-primary">
              More articles
            </h2>
            <ul className="mt-4 space-y-2.5">
              {relatedPosts.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    <span>{item.title}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
    </main>
  );
}
