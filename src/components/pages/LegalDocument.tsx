import type { LegalDocument as LegalDocumentType } from "@/app/data/legal";
import { supportEmail } from "@/app/data/legal";
import Eyebrow from "@/components/ui/Eyebrow";
import Link from "next/link";

export default function LegalDocument({
    title,
    intro,
    sections,
    contactLine,
    lastUpdated,
}: LegalDocumentType) {
    const updatedDate = lastUpdated ?? "2026-06-10";

    return (
        <main className="mx-auto max-w-4xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
            <Link
                href="/"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-secondary transition-colors hover:text-accent"
            >
                <span aria-hidden="true">←</span>
                <span>Back to home</span>
            </Link>

            <article className="mt-8 rounded-xl border border-border-subtle bg-surface p-6 sm:p-10 lg:p-12">
                <Eyebrow label="Legal" />
                <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
                    {title}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-secondary">
                    {intro}
                </p>
                <p className="mt-4 font-mono text-xs text-secondary">
                    <time dateTime={updatedDate} itemProp="dateModified">
                        Updated{" "}
                        {new Date(updatedDate).toLocaleDateString("en-US", {
                            month: "long",
                            day: "numeric",
                            year: "numeric",
                        })}
                    </time>
                </p>

                <div className="mt-10 space-y-10 border-t border-border-subtle pt-10">
                    {sections.map((section, idx) => (
                        <section key={section.title}>
                            <p className="font-mono text-xs text-accent">
                                {String(idx + 1).padStart(2, "0")}
                            </p>
                            <h2 className="mt-1 font-display text-xl font-semibold text-primary">
                                {section.title}
                            </h2>
                            <div className="mt-3 space-y-3">
                                {section.paragraphs.map((paragraph) => (
                                    <p
                                        key={paragraph}
                                        className="text-sm leading-relaxed text-secondary sm:text-base"
                                    >
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>

                <section className="mt-10 border-t border-border-subtle pt-8">
                    <h2 className="font-display text-xl font-semibold text-primary">
                        Contact
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                        {contactLine}{" "}
                        <a
                            href={`mailto:${supportEmail}`}
                            className="font-mono text-primary underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent"
                        >
                            {supportEmail}
                        </a>
                        .
                    </p>
                </section>
            </article>
        </main>
    );
}
