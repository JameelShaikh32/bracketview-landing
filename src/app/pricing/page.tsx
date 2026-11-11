import { pricingFaqs, pricingPlans } from "@/app/data/constant";
import { PricingCard } from "@/components/Pricing";
import PricingMatrix from "@/components/marketing/PricingMatrix";
import StickyCtaBar from "@/components/marketing/StickyCtaBar";
import Reveal from "@/components/motion/Reveal";
import StaggerGroup from "@/components/motion/StaggerGroup";
import JsonLd from "@/components/seo/JsonLd";
import {
  buildFaqPageSchema,
  buildProductSchema,
  createPageMetadata,
} from "@/lib/seo";
import { Check, Lock, Shield } from "lucide-react";

export const metadata = createPageMetadata({
  path: "/pricing",
  title: "Pricing — Free & Pro | BracketView",
  description:
    "Free to see the JSON. Pro ($3/month or $27/year) when the file is huge, the link has to last, or AI shouldn’t run out. Node and Table stay free.",
  keywords: [
    "BracketView pricing",
    "JSON viewer pricing",
    "JSON tools free",
    "privacy-first JSON",
  ],
});

const PricingPage = () => {
  const schemas = [buildProductSchema(), buildFaqPageSchema(pricingFaqs)];

  return (
    <main className="w-full px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <JsonLd data={schemas} />
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">
            Pricing
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-6xl">
            Start free. Upgrade when the file is huge.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Free to see the JSON. Pro when the file is huge, the link has to
            last, or AI shouldn’t run out. Node, Table, and nine UI languages
            stay free. USD list; Razorpay charges local currency.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3 p-5 rounded-2xl border border-line bg-surface hover-lift">
            <Lock className="mt-0.5 shrink-0 text-foreground" size={20} />
            <div>
              <p className="font-semibold">Client-side processing</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Format, validate, and view JSON in the browser — your data stays
                local for core workflows.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-5 rounded-2xl border border-line bg-surface hover-lift">
            <Shield className="mt-0.5 shrink-0 text-foreground" size={20} />
            <div>
              <p className="font-semibold">No data selling</p>
              <p className="mt-1 text-sm text-muted-foreground">
                We do not sell payloads. Optional cloud features use encryption
                and short retention by design.
              </p>
            </div>
          </div>
        </div>

        <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard key={plan.name} titleAs="h2" {...plan} />
          ))}
        </StaggerGroup>

        <PricingMatrix />

        <section
          aria-labelledby="pricing-roi-heading"
          className="mt-20 p-6 sm:p-10 rounded-2xl border border-line bg-surface transition-colors"
        >
          <h2 id="pricing-roi-heading" className="text-2xl font-semibold sm:text-3xl">
            ROI for daily JSON work
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Most teams juggle a formatter, a schema tool, a diff viewer, and an
            ad-supported paste site. BracketView consolidates those workflows in
            one privacy-first workspace — free for core use, Pro when the file
            is huge, the snapshot has to last, or AI shouldn’t run out. Node
            and Table are not Pro extras.
          </p>
        </section>

        <section
          aria-labelledby="pricing-security-heading"
          className="mt-16"
        >
          <h2
            id="pricing-security-heading"
            className="text-2xl font-semibold sm:text-3xl"
          >
            Security &amp; privacy
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              "Client-side format, validate, view, and query",
              "No sale of customer JSON payloads",
              "Encrypted snapshot links with TTL",
              "Webhook captures with short retention",
              "OAuth login via Google / GitHub",
            ].map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-surface p-4"
              >
                <Check
                  size={16}
                  className="mt-0.5 shrink-0 text-emerald-600"
                  aria-hidden
                />
                <span className="text-sm">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="pricing-faq-heading" className="mt-16">
          <h2 id="pricing-faq-heading" className="text-2xl font-semibold sm:text-3xl">
            Pricing FAQ
          </h2>
          <div className="mt-8 space-y-4">
            {pricingFaqs.map((faq) => (
              <div
                key={faq.question}
                className="p-6 sm:p-8 rounded-2xl border border-line bg-surface hover-lift"
              >
                <h3 className="text-base font-semibold sm:text-lg">{faq.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
      <StickyCtaBar />
    </main>
  );
};

export default PricingPage;
