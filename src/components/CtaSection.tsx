import AuroraBackground from "@/components/motion/AuroraBackground";
import Reveal from "@/components/motion/Reveal";
import { ArrowUpRight, Download } from "lucide-react";
import Link from "next/link";

/** Always a dark card (light and dark theme) with an animated aurora behind the copy. */
const CtaSection = () => {
    return (
        <section className="relative w-full px-4 pb-16 pt-8 sm:px-6 md:pb-24 lg:px-8">
            <div className="mx-auto max-w-6xl">
                <Reveal variant="scaleIn">
                    <div className="relative isolate overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0b] px-6 py-16 text-center text-white sm:px-12 sm:py-24">
                        <AuroraBackground variant="cta" />
                        <div
                            aria-hidden
                            className="grid-texture pointer-events-none absolute inset-0 -z-10 opacity-40"
                        />

                        <div className="relative mx-auto flex max-w-2xl flex-col items-center">
                            <h3 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] sm:text-5xl">
                                Start working with JSON faster today
                            </h3>
                            <p className="mt-5 max-w-lg text-base leading-relaxed text-white/70">
                                Developers already use BracketView to inspect
                                APIs, validate configs, and ship faster. Try it
                                too.
                            </p>

                            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                                <Link
                                    href="https://app.bracketview.in"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="press group inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-black hover:bg-white/90"
                                >
                                    Open the workspace
                                    <ArrowUpRight
                                        size={16}
                                        aria-hidden
                                        className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </Link>
                                <Link
                                    href="/downloads"
                                    className="press group inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 text-sm font-medium text-white backdrop-blur-sm hover:border-white/50 hover:bg-white/10"
                                >
                                    <Download
                                        size={16}
                                        aria-hidden
                                        className="transition-transform duration-200 group-hover:translate-y-0.5"
                                    />
                                    Download
                                </Link>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default CtaSection;
