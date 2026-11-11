"use client";

import Reveal from "@/components/motion/Reveal";
import { SEO_FAQ_ITEMS } from "@/lib/seo";
import { useState } from "react";

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState<number>(1);

    return (
        <section
            id="faq"
            aria-label="Frequently asked questions"
            className="relative w-full px-4 py-16 sm:px-6 md:py-24 lg:px-8"
        >
            <div className="mx-auto max-w-6xl">
                <Reveal className="mb-12 text-center">
                    <h2 className="text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-4xl md:text-5xl">
                        Frequently asked questions
                    </h2>
                    <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
                        We have given answers to the most popular questions below
                    </p>
                </Reveal>

                <ul className="divide-y divide-line border-y border-line">
                    {SEO_FAQ_ITEMS.map((item, index) => {
                        const isOpen = openIndex === index;
                        const panelId = `faq-panel-${index}`;

                        return (
                            <li key={item.question}>
                                <h3 className="m-0">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenIndex(isOpen ? -1 : index)
                                        }
                                        className="flex w-full cursor-pointer items-center gap-4 py-5 text-left sm:py-6"
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                    >
                                        <span className="min-w-0 flex-1 text-base font-medium leading-snug tracking-normal text-foreground sm:text-lg">
                                            {item.question}
                                        </span>

                                        <span className="relative flex size-8 shrink-0 items-center justify-center rounded-full border border-line text-muted-foreground">
                                            <span
                                                aria-hidden
                                                className="absolute h-px w-3 bg-current"
                                            />
                                            <span
                                                aria-hidden
                                                className={`absolute h-3 w-px bg-current transition-transform duration-200 ease-out motion-reduce:transition-none ${isOpen ? "scale-y-0" : "scale-y-100"
                                                    }`}
                                            />
                                        </span>
                                    </button>
                                </h3>

                                {/* Height is toggled instantly (not animated) because animating
                                    grid-template-rows/height forces a layout recalculation on every
                                    frame, which is a major cause of poor INP. Only compositor-only
                                    properties (opacity/transform) are transitioned below. */}
                                <div
                                    id={panelId}
                                    className={`grid ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                                    aria-hidden={!isOpen}
                                >
                                    <div className="overflow-hidden">
                                        <p
                                            className={`pb-6 pr-12 text-[15px] leading-relaxed text-muted-foreground transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${isOpen
                                                ? "translate-y-0 opacity-100"
                                                : "-translate-y-2 opacity-0"
                                                }`}
                                        >
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default FAQ;
