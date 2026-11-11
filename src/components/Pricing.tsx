"use client";

import type { PricingPlan } from "@/app/data/constant";
import { pricingPlans } from "@/app/data/constant";
import Reveal from "@/components/motion/Reveal";
import StaggerGroup from "@/components/motion/StaggerGroup";
import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";

const PricingCard = ({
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
  titleAs: TitleTag = "h3",
}: PricingPlan & { titleAs?: "h2" | "h3" }) => {
  return (
    <article
      className={`flex h-full w-full flex-col rounded-2xl border p-6 sm:p-8 ${
        highlighted
          ? "border-transparent bg-primary text-primary-foreground shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)]"
          : "border-line bg-surface text-foreground"
      }`}
    >
      <div className="flex flex-wrap items-center gap-3">
<TitleTag className="text-lg font-semibold">{name}</TitleTag>
        {saveTag && (
          <span
            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
              highlighted
                ? "bg-primary-foreground/15 text-primary-foreground"
                : "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
            }`}
          >
            {saveTag}
          </span>
        )}
      </div>

      <div className="mt-6">
        <div className="flex flex-wrap items-end gap-2">
          {originalPrice ? (
            <span className="mb-1 text-lg font-medium tracking-tight line-through opacity-50">
              {originalPrice}
            </span>
          ) : null}
          <span className="text-4xl font-semibold tracking-[-0.04em] sm:text-[2.5rem] lg:text-5xl">
            {displayPrice ?? price}
          </span>
          {period ? (
            <span className="mb-1.5 text-sm opacity-60">{period}</span>
          ) : null}
        </div>
        {billingNote ? (
          <p className="mt-2 text-sm leading-relaxed opacity-60">
            {billingNote}
          </p>
        ) : null}
      </div>

      <p
        className={`mt-4 text-sm leading-relaxed ${
          highlighted ? "opacity-70" : "text-muted-foreground"
        }`}
      >
        {description}
      </p>

      <Link
        href={ctaHref}
        {...(ctaHref.startsWith("http")
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className={`mt-8 press inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-colors ${
          highlighted
            ? "bg-primary-foreground text-primary hover:bg-primary-foreground/85"
            : "bg-primary text-primary-foreground hover:bg-primary/85"
        }`}
      >
        {cta}
        <ArrowUpRight size={16} aria-hidden />
      </Link>

      <ul className="mt-8 flex flex-1 flex-col gap-3 border-t border-current/10 pt-8">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <Check
              size={16}
              strokeWidth={2}
              aria-hidden
              className="mt-0.5 shrink-0 opacity-60"
            />
            <span className="leading-relaxed opacity-90">{feature}</span>
          </li>
        ))}
      </ul>
    </article>
  );
};

export { PricingCard };

const Pricing = () => {
  return (
    <section
      id="pricing"
      aria-label="Pricing"
      className="relative w-full px-4 py-16 sm:px-6 md:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <span className="eyebrow">Pricing</span>

          <h2 className="mt-5 max-w-3xl text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl">
            Start free, upgrade when you need more
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            Free to see the JSON. Pro when the file is huge, the link has to
            last, or AI shouldn’t run out. Node, Table, and languages stay free.
          </p>
        </Reveal>

        <StaggerGroup className="mt-12 grid grid-cols-1 items-stretch gap-4 sm:mt-14 md:grid-cols-3 lg:gap-5">
          {pricingPlans
            .filter((plan) =>
              ["Free", "Monthly", "Yearly"].includes(plan.name),
            )
            .map((plan) => (
              <PricingCard key={plan.name} {...plan} />
            ))}
        </StaggerGroup>

        <Reveal className="mx-auto mt-8 text-center">
          <Link href="/pricing" className="text-sm font-medium link">
            Compare Free and Pro →
          </Link>
        </Reveal>

        <Reveal className="mx-auto mt-8 max-w-2xl text-center">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Payments are processed with Razorpay. Pro includes a fair use policy
            for unlimited AI — normal personal or team usage is always welcome.
          </p>
        </Reveal>
      </div>
    </section>
  );
};

export default Pricing;
