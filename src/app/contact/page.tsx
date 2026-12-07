import { supportEmail } from "@/app/data/legal";
import ContactForm from "@/components/pages/ContactForm";
import Card from "@/components/ui/Card";
import Eyebrow from "@/components/ui/Eyebrow";
import SectionHeading from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/seo";
import Link from "next/link";

export const metadata = createPageMetadata({
    path: "/contact",
    title: "Contact | BracketView",
    description:
        "Contact BracketView support for account, billing, privacy, and product questions. We respond within 1–2 business days.",
});

export default function ContactPage() {
    return (
        <main className="page-container pb-24 pt-12 lg:pb-28 lg:pt-16">
            <section className="border-b border-border-subtle pb-12">
                <SectionHeading
                    as="h1"
                    eyebrowLabel="Contact"
                    title="Get in"
                    accentWord="touch."
                    description="Questions about BracketView, Pro billing, privacy, or bug reports? Send a note and we reply within 1–2 business days."
                />
            </section>

            <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-8">
                    <ContactForm />
                </div>

                <aside className="space-y-4 lg:col-span-4">
                    <Card padding="md">
                        <Eyebrow label="Direct email" />
                        <p className="mt-3 text-sm text-secondary">
                            For support, privacy, or billing inquiries:
                        </p>
                        <a
                            href={`mailto:${supportEmail}`}
                            className="mt-2 inline-block font-mono text-sm font-medium text-accent-ink underline decoration-accent-border underline-offset-4 hover:text-accent-hover"
                        >
                            {supportEmail}
                        </a>
                    </Card>

                    <Card variant="subtle" padding="md">
                        <Eyebrow label="Helpful links" />
                        <ul className="mt-3 space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/pricing"
                                    className="text-secondary transition-colors hover:text-accent-ink"
                                >
                                    Pricing &amp; Pro limits ↗
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/refund-policy"
                                    className="text-secondary transition-colors hover:text-accent-ink"
                                >
                                    Refund policy ↗
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/cancellation-policy"
                                    className="text-secondary transition-colors hover:text-accent-ink"
                                >
                                    Cancellation policy ↗
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/privacy"
                                    className="text-secondary transition-colors hover:text-accent-ink"
                                >
                                    Privacy policy ↗
                                </Link>
                            </li>
                        </ul>
                    </Card>
                </aside>
            </div>
        </main>
    );
}
