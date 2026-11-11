import Link from "next/link";
import type { ComponentProps } from "react";

const mdxComponents = {
    h1: (props: ComponentProps<"h1">) => (
        <h1
            className="mt-10 text-2xl font-semibold first:mt-0 sm:text-3xl"
            {...props}
        />
    ),
    h2: (props: ComponentProps<"h2">) => (
        <h2
            className="mt-10 text-xl font-semibold first:mt-0 sm:text-2xl"
            {...props}
        />
    ),
    h3: (props: ComponentProps<"h3">) => (
        <h3 className="mt-6 text-lg font-semibold" {...props} />
    ),
    p: (props: ComponentProps<"p">) => (
        <p
            className="mt-4 text-base leading-relaxed text-muted-foreground"
            {...props}
        />
    ),
    ul: (props: ComponentProps<"ul">) => (
        <ul
            className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-muted-foreground"
            {...props}
        />
    ),
    ol: (props: ComponentProps<"ol">) => (
        <ol
            className="mt-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-muted-foreground"
            {...props}
        />
    ),
    li: (props: ComponentProps<"li">) => <li className="pl-1" {...props} />,
    code: (props: ComponentProps<"code">) => (
        <code
            className="rounded bg-subtle px-1.5 py-0.5 font-mono text-[0.9em]"
            {...props}
        />
    ),
    pre: (props: ComponentProps<"pre">) => (
        <pre
            className="mt-4 overflow-x-auto rounded-xl border border-line bg-subtle p-4 font-mono text-sm"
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
                    className="font-medium link"
                    {...props}
                >
                    {children}
                </a>
            );
        }
        return (
            <Link
                href={href ?? "#"}
                className="font-medium link"
                {...props}
            >
                {children}
            </Link>
        );
    },
};

export default mdxComponents;
