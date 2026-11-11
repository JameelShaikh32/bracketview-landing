import { features } from "@/app/data/constant";
import FeatureCard from "@/components/FeatureCard";
import Reveal from "@/components/motion/Reveal";
import StaggerGroup from "@/components/motion/StaggerGroup";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const Features = () => {
    return (
        <section
            id="features"
            aria-label="Features"
            className="relative w-full px-4 sm:px-6 lg:px-8 py-16 md:py-24"
        >
            <div className="mx-auto max-w-6xl">
                <Reveal className="mx-auto flex max-w-4xl flex-col items-center text-center">
                    <span className="eyebrow">
                        Features
                    </span>

                    <h2 className="mt-5 max-w-3xl text-3xl font-semibold text-foreground sm:text-4xl md:text-5xl leading-[1.1] tracking-[-0.03em]">
                        A clean, ad-free JSON workspace for developers
                    </h2>

                    <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                        Five ways to look at JSON — text, tree, graph, node, and
                        table — plus Dual mode, JSONPath, jq, and optional AI.
                        UI in nine languages. Node and Table are free.
                    </p>
                </Reveal>

                <StaggerGroup className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {features.map((feature) => (
                        <FeatureCard key={feature.title} {...feature} />
                    ))}
                </StaggerGroup>

                <Reveal className="mt-12 flex justify-center sm:mt-14">
                    <Link
                        href="/features"
                        className="inline-flex items-center gap-2 h-11 rounded-full border border-line bg-surface px-6 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
                    >
                        View all features
                        <ArrowUpRight size={16} aria-hidden />
                    </Link>
                </Reveal>
            </div>
        </section>
    );
};

export default Features;
