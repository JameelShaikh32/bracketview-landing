import { pricingFaqs, pricingPlans } from "@/app/data/constant";
import { DESKTOP_LOCAL_FILE_LABEL } from "@/app/data/desktop";
import { FREE_UPLOAD_LABEL, PLAN_LIMITS } from "@/app/data/planLimits";
import PricingCard from "@/components/home/PricingCard";
import JsonLd from "@/components/seo/JsonLd";
import Accordion from "@/components/ui/Accordion";
import Card from "@/components/ui/Card";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import {
    buildFaqPageSchema,
    buildProductSchema,
    createPageMetadata,
} from "@/lib/seo";
import LockIcon from "@/components/icons/lock-icon";
import ShieldCheck from "@/components/icons/shield-check";
import { Check } from "lucide-react";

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

const MATRIX_ROWS = [
    { feature: "JSON viewer, formatter, validator", free: true, pro: true },
    { feature: "Tree, graph, node, table, JSONPath, JQ", free: true, pro: true },
    { feature: "Nine UI languages", free: true, pro: true },
    {
        feature: "Schema validate / generate, types, compare",
        free: true,
        pro: true,
    },
    { feature: "JWT Decoder", free: "Unlimited", pro: "Unlimited" },
    { feature: "Webhook Tester", free: "Limited", pro: "Higher caps" },
    {
        feature: "AI actions / month",
        free: String(PLAN_LIMITS.free.aiActionsPerMonth),
        pro: "Unlimited†",
    },
    { feature: "Encrypted snapshots", free: "Limited", pro: "Unlimited" },
    { feature: "Performance Mode (large JSON)", free: false, pro: true },
] as const;

function MatrixCell({ value }: { value: boolean | string }) {
    if (value === true) {
        return (
            <span className="font-mono text-xs font-medium text-accent">
                ✓ <span className="sr-only">Included</span>
            </span>
        );
    }
    if (value === false) {
        return (
            <span className="font-mono text-xs text-muted" aria-label="Not included">
                —
            </span>
        );
    }
    return <span className="font-mono text-xs text-primary">{value}</span>;
}

export default function PricingPage() {
    const schemas = [buildProductSchema(), buildFaqPageSchema(pricingFaqs)];

    return (
        <main className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
            <JsonLd data={schemas} />

            <section className="border-b border-border-subtle pb-12">
                <SectionHeading
                    as="h1"
                    eyebrowLabel="Pricing"
                    title="Start free. Upgrade when the file is"
                    accentWord="huge."
                    description="Free to see the JSON. Pro when the file is huge, the link has to last, or AI shouldn't run out. Node, Table, and nine UI languages stay free. USD list; Razorpay charges local currency."
                />

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <Card padding="md" className="flex items-start gap-3">
                        <LockIcon
                            size={18}
                            className="mt-0.5 shrink-0 text-accent"
                        />
                        <div>
                            <p className="font-display text-sm font-semibold text-primary">
                                Client-side processing
                            </p>
                            <p className="mt-1 text-sm text-secondary">
                                Format, validate, and view JSON in the browser — your data stays
                                local for core workflows.
                            </p>
                        </div>
                    </Card>
                    <Card padding="md" className="flex items-start gap-3">
                        <ShieldCheck
                            size={18}
                            className="mt-0.5 shrink-0 text-accent"
                        />
                        <div>
                            <p className="font-display text-sm font-semibold text-primary">
                                No data selling
                            </p>
                            <p className="mt-1 text-sm text-secondary">
                                We do not sell payloads. Optional cloud features use encryption
                                and short retention by design.
                            </p>
                        </div>
                    </Card>
                </div>
            </section>

            {/* Plan cards */}
            <section className="mt-14" aria-label="Plans">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {pricingPlans.map((plan) => (
                        <PricingCard key={plan.name} {...plan} />
                    ))}
                </div>
                <p className="mt-6 text-xs leading-relaxed text-secondary">
                    Payments are processed securely with Razorpay. Pro includes a fair use
                    policy for unlimited AI — normal personal or team usage is always
                    welcome.
                </p>
            </section>

            {/* Feature comparison table */}
            <Reveal className="mt-20">
                <section aria-labelledby="pricing-matrix-heading">
                    <Eyebrow number="01" label="Feature comparison" />
                    <h2
                        id="pricing-matrix-heading"
                        className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl"
                    >
                        Free vs <span className="italic font-medium text-accent">Pro.</span>
                    </h2>

                    <div className="mt-8 overflow-x-auto rounded-xl border border-border-subtle bg-surface">
                        <table className="w-full min-w-120 border-collapse text-left text-sm">
                            <thead>
                                <tr className="border-b border-border-subtle bg-subtle">
                                    <th className="px-5 py-3.5 font-mono text-xs uppercase tracking-wider text-secondary">
                                        Capability
                                    </th>
                                    <th className="px-5 py-3.5 font-display text-sm font-semibold text-primary">
                                        Free
                                    </th>
                                    <th className="bg-accent-soft px-5 py-3.5 font-display text-sm font-semibold text-accent">
                                        Pro
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-subtle">
                                {MATRIX_ROWS.map((row) => (
                                    <tr key={row.feature}>
                                        <th
                                            scope="row"
                                            className="px-5 py-3.5 font-medium text-primary"
                                        >
                                            {row.feature}
                                        </th>
                                        <td className="px-5 py-3.5">
                                            <MatrixCell value={row.free} />
                                        </td>
                                        <td className="bg-accent-soft/40 px-5 py-3.5">
                                            <MatrixCell value={row.pro} />
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="mt-4 font-mono text-xs text-secondary">
                        † Fair use applies to unlimited AI. Web Free uploads are{" "}
                        {FREE_UPLOAD_LABEL}; the desktop app opens local files up to{" "}
                        {DESKTOP_LOCAL_FILE_LABEL}.
                    </p>
                </section>
            </Reveal>

            {/* Security & privacy */}
            <Reveal className="mt-20">
                <section aria-labelledby="pricing-security-heading">
                    <Eyebrow number="02" label="Security & privacy" />
                    <h2
                        id="pricing-security-heading"
                        className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl"
                    >
                        Built for sensitive API work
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
                                className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface p-4 text-sm text-secondary"
                            >
                                <Check
                                    className="mt-0.5 size-4 shrink-0 text-accent"
                                    aria-hidden="true"
                                />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            </Reveal>

            {/* Pricing FAQ */}
            <Reveal className="mt-20">
                <section aria-labelledby="pricing-faq-heading" className="max-w-4xl">
                    <Eyebrow number="03" label="Pricing FAQ" />
                    <h2
                        id="pricing-faq-heading"
                        className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl"
                    >
                        Common billing questions
                    </h2>
                    <Accordion
                        items={pricingFaqs}
                        defaultOpenIndex={0}
                        className="mt-6"
                    />
                </section>
            </Reveal>
        </main>
    );
}
