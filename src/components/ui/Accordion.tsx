"use client";

import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";

export type AccordionItem = {
    question: string;
    answer: string;
};

type AccordionProps = {
    items: AccordionItem[];
    defaultOpenIndex?: number | null;
    className?: string;
};

export default function Accordion({
    items,
    defaultOpenIndex = 0,
    className = "",
}: AccordionProps) {
    const baseId = useId();
    const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);

    return (
        <div
            className={`divide-y divide-border-subtle border-y border-border-subtle ${className}`.trim()}
        >
            {items.map((item, index) => {
                const isOpen = openIndex === index;
                const buttonId = `${baseId}-btn-${index}`;
                const panelId = `${baseId}-panel-${index}`;

                return (
                    <div key={item.question}>
                        <h3>
                            <button
                                id={buttonId}
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() =>
                                    setOpenIndex(isOpen ? null : index)
                                }
                                className="group flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-accent-ink cursor-pointer"
                            >
                                <span className="font-display text-lg font-semibold tracking-[-0.02em] text-primary transition-colors group-hover:text-accent-ink sm:text-xl">
                                    {item.question}
                                </span>
                                <motion.span
                                    aria-hidden="true"
                                    animate={{ rotate: isOpen ? 45 : 0 }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 420,
                                        damping: 26,
                                    }}
                                    className={`inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-border-subtle text-secondary transition-colors ${
                                        isOpen
                                            ? "border-accent-border bg-accent-soft text-accent-ink"
                                            : "bg-surface group-hover:border-accent-border group-hover:text-accent-ink"
                                    }`}
                                >
                                    <Plus className="size-3.5" />
                                </motion.span>
                            </button>
                        </h3>
                        <AnimatePresence initial={false}>
                            {isOpen ? (
                                <motion.div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={buttonId}
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    transition={{
                                        duration: 0.4,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="overflow-hidden"
                                >
                                    <p className="pb-5 pr-10 text-base leading-[1.75] text-secondary">
                                        {item.answer}
                                    </p>
                                </motion.div>
                            ) : null}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}
