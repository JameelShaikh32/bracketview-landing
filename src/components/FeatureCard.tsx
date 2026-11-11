import type { FeaturePageItem } from "@/app/data/featuresPage";
import HoverArticle from "@/components/motion/HoverArticle";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const FeatureCard = ({
    icon: Icon,
    title,
    description,
    href,
    cta,
}: FeaturePageItem) => {
    return (
        <HoverArticle className="group flex h-full min-h-64 flex-col p-6 sm:min-h-72 sm:p-8 rounded-2xl border border-line bg-surface">
            <div className="mb-6 flex size-12 items-center justify-center rounded-xl border border-line bg-subtle text-foreground transition-all duration-300 group-hover:-rotate-3 group-hover:scale-110 group-hover:border-accent/50 group-hover:bg-accent/10 group-hover:text-accent-dark dark:group-hover:text-accent sm:mb-8 sm:size-14">
                <Icon size={22} strokeWidth={1.75} aria-hidden />
            </div>

            <h3 className="text-lg font-semibold leading-snug sm:text-xl">{title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {description}
            </p>

            <Link
                href={href}
                {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                className="mt-8 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-foreground"
            >
                {cta}
                <ArrowUpRight
                    size={16}
                    aria-hidden
                    className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
            </Link>
        </HoverArticle>
    );
};

export default FeatureCard;
