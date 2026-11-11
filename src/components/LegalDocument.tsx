import type { LegalDocument as LegalDocumentType } from "@/app/data/legal";
import { supportEmail } from "@/app/data/legal";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const LegalDocument = ({
    title,
    intro,
    sections,
    contactLine,
    lastUpdated,
}: LegalDocumentType) => {
    const updatedDate = lastUpdated ?? "2026-06-10";
    return (
        <main className="w-full px-4 pb-24 pt-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <Link
                    href="/"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-opacity hover:opacity-100"
                >
                    <ArrowLeft size={16} aria-hidden />
                    Back to home
                </Link>

                <article className="p-8 sm:p-12 rounded-2xl border border-line bg-surface transition-colors">
                    <h1 className="text-3xl font-semibold text-foreground sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.03em]">
                        {title}
                    </h1>

                    <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {intro}
                    </p>

                    <p className="mt-4 text-sm text-muted-foreground">
                        <time dateTime={updatedDate} itemProp="dateModified">
                            Updated{" "}
                            {new Date(updatedDate).toLocaleDateString("en-US", {
                                month: "long",
                                day: "numeric",
                                year: "numeric",
                            })}
                        </time>
                    </p>

                    <div className="mt-10 space-y-10">
                        {sections.map((section) => (
                            <section key={section.title}>
                                <h2 className="text-xl font-semibold text-foreground">
                                    {section.title}
                                </h2>
                                <div className="mt-3 space-y-3">
                                    {section.paragraphs.map((paragraph) => (
                                        <p
                                            key={paragraph}
                                            className="text-sm leading-relaxed text-muted-foreground sm:text-base"
                                        >
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            </section>
                        ))}
                    </div>

                    <section className="mt-10 border-t border-line pt-8">
                        <h2 className="text-xl font-semibold text-foreground">
                            Contact
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                            {contactLine}{" "}
                            <a
                                href={`mailto:${supportEmail}`}
                                className="font-medium link"
                            >
                                {supportEmail}
                            </a>
                            .
                        </p>
                    </section>
                </article>
            </div>
        </main>
    );
};

export default LegalDocument;
