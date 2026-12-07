import Link from "next/link";
import type { ComponentProps } from "react";

const mdxComponents = {
    h1: (props: ComponentProps<"h1">) => (
        <h1
            className="mt-10 font-display text-2xl font-semibold tracking-tight text-primary first:mt-0 sm:text-3xl"
            {...props}
        />
    ),
    h2: (props: ComponentProps<"h2">) => (
        <h2
            className="mt-10 font-display text-xl font-semibold tracking-tight text-primary first:mt-0 sm:text-2xl"
            {...props}
        />
    ),
    h3: (props: ComponentProps<"h3">) => (
        <h3
            className="mt-6 font-display text-lg font-semibold text-primary"
            {...props}
        />
    ),
    p: (props: ComponentProps<"p">) => (
        <p
            className="mt-4 text-base leading-relaxed text-secondary"
            {...props}
        />
    ),
    ul: (props: ComponentProps<"ul">) => (
        <ul
            className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-secondary"
            {...props}
        />
    ),
    ol: (props: ComponentProps<"ol">) => (
        <ol
            className="mt-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-secondary"
            {...props}
        />
    ),
    li: (props: ComponentProps<"li">) => <li className="pl-1" {...props} />,
    code: (props: ComponentProps<"code">) => (
        <code
            className="rounded-md border border-border-subtle bg-subtle px-1.5 py-0.5 font-mono text-[0.875em] text-primary"
            {...props}
        />
    ),
    pre: (props: ComponentProps<"pre">) => (
        <pre
            className="mt-4 overflow-x-auto rounded-card border border-border-subtle bg-subtle p-4 font-mono text-sm text-primary"
            {...props}
        />
    ),
    blockquote: (props: ComponentProps<"blockquote">) => (
        <blockquote
            className="mt-4 border-l-2 border-accent pl-4 italic text-secondary"
            {...props}
        />
    ),
    a: ({ href, children, ...props }: ComponentProps<"a">) => {
        const isExternal = href?.startsWith("http");
        if (isExternal) {
            return (
                <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-accent-ink underline decoration-accent-border underline-offset-2 transition-colors hover:text-accent-hover"
                    {...props}
                >
                    {children}
                </a>
            );
        }
        return (
            <Link
                href={href ?? "#"}
                className="font-medium text-accent-ink underline decoration-accent-border underline-offset-2 transition-colors hover:text-accent-hover"
                {...props}
            >
                {children}
            </Link>
        );
    },
};

export default mdxComponents;
