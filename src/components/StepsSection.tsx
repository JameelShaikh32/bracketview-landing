import Reveal from "@/components/motion/Reveal";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

type StepItem = {
    step: string;
    title: string;
    description: string;
};

type StepsSectionProps = {
    id?: string;
    ariaLabel?: string;
    badge?: string;
    title: string;
    description?: ReactNode;
    steps: StepItem[];
    cta?: {
        label: string;
        href: string;
        external?: boolean;
    };
    className?: string;
};

const StepCard = ({ step, title, description }: StepItem) => {
    return (
        <article className="hover-lift flex h-full flex-col rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <span className="mb-8 inline-flex size-9 items-center justify-center rounded-full border border-line bg-subtle font-mono text-xs font-medium text-foreground">
                {step}
            </span>

            <h3 className="text-lg font-semibold leading-snug sm:text-xl">
                {title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {description}
            </p>
        </article>
    );
};

const columnClass: Record<number, string> = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
};

const StepsSection = ({
    id,
    ariaLabel,
    badge = "How to",
    title,
    description,
    steps,
    cta,
    className = "",
}: StepsSectionProps) => {
    return (
        <section
            id={id}
            aria-label={ariaLabel ?? title}
            className={`relative w-full ${className}`}
        >
            <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
                <span className="eyebrow">{badge}</span>

                <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl">
                    {title}
                </h2>

                {description ? (
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                        {description}
                    </p>
                ) : null}
            </Reveal>

            <div
                className={`mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-4 sm:mt-14 lg:gap-5 ${columnClass[steps.length] ?? "md:grid-cols-3"}`}
            >
                {steps.map((item) => (
                    <Reveal key={item.step} className="h-full">
                        <StepCard {...item} />
                    </Reveal>
                ))}
            </div>

            {cta ? (
                <Reveal className="mt-12 flex justify-center">
                    <Link
                        href={cta.href}
                        {...(cta.external
                            ? { target: "_blank", rel: "noopener noreferrer" }
                            : {})}
                        className="press inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
                    >
                        {cta.label}
                        <ArrowUpRight size={16} aria-hidden />
                    </Link>
                </Reveal>
            ) : null}
        </section>
    );
};

export default StepsSection;
export type { StepItem, StepsSectionProps };
