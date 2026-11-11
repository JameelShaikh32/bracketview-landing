"use client";

import type { UseCaseItem } from "@/app/data/constant";
import { useCases } from "@/app/data/constant";
import Reveal from "@/components/motion/Reveal";
import StaggerGroup from "@/components/motion/StaggerGroup";
import Link from "next/link";

const UseCaseCard = ({
    icon: Icon,
    title,
    description,
    relatedLinks,
}: UseCaseItem) => {
    return (
        <article className="surface-card hover-lift group flex h-full min-h-56 flex-col p-6 sm:min-h-64 sm:p-8">
            <div className="mb-6 flex size-12 shrink-0 items-center justify-center rounded-xl border border-line bg-subtle text-foreground sm:mb-8 sm:size-14">
                <Icon size={22} strokeWidth={1.75} aria-hidden />
            </div>

            <h3 className="text-lg font-semibold leading-snug sm:text-xl">{title}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {description}
            </p>
            {relatedLinks && relatedLinks.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-3">
                    {relatedLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-xs font-medium link"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            ) : null}
        </article>
    );
};

const UseCases = () => {
    return (
        <section
            id="use-cases"
            aria-label="Use cases"
            className="relative w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24"
        >
            <div className="mx-auto max-w-6xl">
                <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
                    <span className="eyebrow">
                        Use cases
                    </span>

                    <h2 className="mt-5 max-w-3xl text-3xl font-semibold text-foreground sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.03em]">
                        Built for the JSON work you do every day
                    </h2>

                    <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                        Whether you are shipping APIs, reviewing webhooks, or cleaning
                        up configs, BracketView fits into your daily workflow.
                    </p>
                </Reveal>

                <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {useCases.map((useCase) => (
                        <UseCaseCard key={useCase.title} {...useCase} />
                    ))}
                </StaggerGroup>
            </div>
        </section>
    );
};

export default UseCases;
