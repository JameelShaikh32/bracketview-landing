import type { BreadcrumbItem } from "@/lib/seo";
import Link from "next/link";

type BreadcrumbsProps = {
    items: BreadcrumbItem[];
    className?: string;
};

export default function Breadcrumbs({
    items,
    className = "",
}: BreadcrumbsProps) {
    return (
        <nav
            aria-label="Breadcrumb"
            className={`font-mono text-xs text-secondary ${className}`.trim()}
        >
            <ol className="flex flex-wrap items-center gap-1.5">
                {items.map((item, idx) => {
                    const isLast = idx === items.length - 1;
                    return (
                        <li
                            key={item.path}
                            className="inline-flex items-center gap-1.5"
                        >
                            {idx > 0 ? (
                                <span
                                    className="text-muted"
                                    aria-hidden="true"
                                >
                                    /
                                </span>
                            ) : null}
                            {isLast ? (
                                <span
                                    className="text-primary"
                                    aria-current="page"
                                >
                                    {item.name}
                                </span>
                            ) : (
                                <Link
                                    href={item.path}
                                    className="transition-colors hover:text-accent-ink"
                                >
                                    {item.name}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
