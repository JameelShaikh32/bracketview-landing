"use client";

import type { PricingPlan } from "@/app/data/constant";
import Button from "@/components/ui/Button";
import { Check } from "lucide-react";
import { motion } from "motion/react";

export default function PricingCard({
    name,
    price,
    period,
    originalPrice,
    displayPrice,
    billingNote,
    saveTag,
    description,
    features,
    cta,
    ctaHref,
    highlighted = false,
}: PricingPlan) {
    return (
        <motion.article
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className={`flex h-full flex-col rounded-card border p-6 transition-colors duration-200 sm:p-7 ${
                highlighted
                    ? "border-accent-border bg-accent-soft"
                    : "border-border-subtle bg-surface hover:border-border-strong"
            }`}
        >
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-primary">
                    {name}
                </h3>
                {saveTag ? (
                    <span className="rounded-full border border-accent-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-wider text-accent-ink">
                        {saveTag}
                    </span>
                ) : null}
            </div>

            <div className="mt-5">
                <div className="flex flex-wrap items-baseline gap-2">
                    {originalPrice ? (
                        <span className="font-mono text-base text-muted line-through">
                            {originalPrice}
                        </span>
                    ) : null}
                    <span className="font-display text-4xl font-semibold tracking-tight text-primary">
                        {displayPrice ?? price}
                    </span>
                    {period ? (
                        <span className="font-mono text-xs text-secondary">
                            {period}
                        </span>
                    ) : null}
                </div>
                {billingNote ? (
                    <p className="mt-1.5 font-mono text-xs text-secondary">
                        {billingNote}
                    </p>
                ) : null}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-secondary">
                {description}
            </p>

            <div className="mt-6">
                <Button
                    href={ctaHref}
                    external={ctaHref.startsWith("http")}
                    variant={highlighted ? "primary" : "secondary"}
                    size="md"
                    arrow
                    className="w-full"
                >
                    {cta}
                </Button>
            </div>

            <ul className="mt-6 flex flex-1 flex-col gap-2.5 border-t border-border-subtle pt-6">
                {features.map((feature) => (
                    <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-secondary"
                    >
                        <Check
                            className="mt-0.5 size-4 shrink-0 text-accent-ink"
                            aria-hidden="true"
                        />
                        <span className="leading-relaxed">{feature}</span>
                    </li>
                ))}
            </ul>
        </motion.article>
    );
}
