import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import StaggerGroup from "@/components/motion/StaggerGroup";
import { ArrowRight } from "lucide-react";

const aboutHighlights = [
    {
        title: "Privacy-first",
        description: "Core tools run locally in your browser whenever possible.",
    },
    {
        title: "Freemium model",
        description:
            "Core viewer, formatter, validator, and query tools stay free. Pro unlocks larger uploads, Performance Mode, unlimited snapshots, and unlimited AI.",
    },
    {
        title: "Built for builders",
        description: "Designed for developers, analysts, and students every day.",
    },
];

const AboutUs = () => {
    return (
        <section
            id="about"
            className="relative w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24"
        >
            <div className="mx-auto max-w-6xl">
                <Reveal variant="scaleIn" className="p-8 sm:p-12 lg:p-16 rounded-2xl border border-line bg-surface transition-colors">
                    <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
                        <span className="eyebrow">
                            About us
                        </span>

                        <h2
                            id="what-is-bracketview"
                            className="mt-5 max-w-6xl text-3xl font-semibold text-foreground sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.03em]"
                        >
                            What is BracketView?
                        </h2>

                        <p className="mt-6 max-w-6xl text-sm leading-relaxed text-muted-foreground sm:mt-8 sm:text-base">
                            BracketView is a freemium online JSON viewer and formatter
                            for developers. View, format, validate, query, and compare
                            JSON in your browser — no installation required. Core tools
                            run locally; optional AI, snapshots, and Webhook Tester use
                            the server when you choose them.
                        </p>

                        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                            We believe every developer deserves powerful tools to inspect,
                            format, and validate JSON with full clarity — without installing
                            desktop software or uploading sensitive data unnecessarily.
                        </p>

                        <Link
                            href="/about"
                            className="mt-6 inline-flex min-h-11 items-center gap-2 py-2 text-sm font-medium link"
                        >
                            Read more about BracketView
                            <ArrowRight size={16} aria-hidden />
                        </Link>
                    </div>

                    <StaggerGroup className="mt-12 grid grid-cols-1 items-stretch gap-4 sm:mt-14 md:grid-cols-3 lg:gap-5">
                        {aboutHighlights.map((item) => (
                            <div
                                key={item.title}
                                className="flex h-full flex-col rounded-3xl bg-subtle p-6"
                            >
                                <h3 className="text-lg font-semibold text-foreground">
                                    {item.title}
                                </h3>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </StaggerGroup>
                </Reveal>
            </div>
        </section>
    );
};

export default AboutUs;
