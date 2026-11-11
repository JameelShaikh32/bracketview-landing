import { formatBlogDate, type BlogPostMeta } from "@/lib/blog-content";
import HoverArticle from "@/components/motion/HoverArticle";
import { ArrowRight, Clock3 } from "lucide-react";
import Link from "next/link";

const BlogCard = ({
    slug,
    title,
    excerpt,
    publishedAt,
    readTime,
    tags,
}: BlogPostMeta) => {
    return (
        <HoverArticle className="group flex min-h-full flex-col p-6 sm:p-8 rounded-2xl border border-line bg-surface">
            <div className="mb-5 flex flex-wrap items-center gap-2">
                {tags.map((tag) => (
                    <span
                        key={tag}
                        className="rounded-full border border-line px-3 py-1 text-xs font-medium transition-colors text-muted-foreground"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <h2 className="text-lg font-semibold leading-snug sm:text-xl">
                <Link href={`/blog/${slug}`} className="hover:underline">
                    {title}
                </Link>
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {excerpt}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs opacity-70">
                <time dateTime={publishedAt}>
                    {formatBlogDate(publishedAt)}
                </time>
                <span className="inline-flex items-center gap-1.5">
                    <Clock3 size={14} aria-hidden />
                    {readTime}
                </span>
            </div>

            <Link
                href={`/blog/${slug}`}
                className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground"
            >
                Read article
                <ArrowRight
                    size={16}
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
            </Link>
        </HoverArticle>
    );
};

export default BlogCard;
