"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export type TabItem = {
    id: string;
    label: string;
    badge?: string;
    content: ReactNode;
};

type TabsProps = {
    items: TabItem[];
    defaultTabId?: string;
    ariaLabel: string;
    className?: string;
};

export default function Tabs({
    items,
    defaultTabId,
    ariaLabel,
    className = "",
}: TabsProps) {
    const baseId = useId();
    const [activeId, setActiveId] = useState(
        defaultTabId ?? items[0]?.id ?? "",
    );
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const activeIndex = Math.max(
        0,
        items.findIndex((item) => item.id === activeId),
    );
    const activeItem = items[activeIndex];

    const handleKeyDown = (
        event: KeyboardEvent<HTMLButtonElement>,
        index: number,
    ) => {
        let nextIndex = index;
        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % items.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (index - 1 + items.length) % items.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = items.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        const nextItem = items[nextIndex];
        if (nextItem) {
            setActiveId(nextItem.id);
            tabRefs.current[nextIndex]?.focus();
        }
    };

    return (
        <div className={className}>
            <div
                role="tablist"
                aria-label={ariaLabel}
                className="flex flex-wrap items-center gap-2 border-b border-border-subtle pb-4"
            >
                {items.map((item, index) => {
                    const isSelected = index === activeIndex;
                    const tabId = `${baseId}-tab-${item.id}`;
                    const panelId = `${baseId}-panel-${item.id}`;

                    return (
                        <button
                            key={item.id}
                            ref={(el) => {
                                tabRefs.current[index] = el;
                            }}
                            id={tabId}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            aria-controls={panelId}
                            tabIndex={isSelected ? 0 : -1}
                            onClick={() => setActiveId(item.id)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-btn transition-colors duration-300 cursor-pointer ${
                                isSelected
                                    ? "border-transparent text-accent-ink"
                                    : "border-border-subtle bg-surface text-secondary hover:border-border-strong hover:text-primary"
                            }`}
                        >
                            {isSelected ? (
                                <motion.span
                                    layoutId={`${baseId}-active-pill`}
                                    transition={{
                                        type: "spring",
                                        stiffness: 420,
                                        damping: 32,
                                    }}
                                    className="absolute inset-0 rounded-full border border-accent-border bg-accent-soft"
                                    aria-hidden="true"
                                />
                            ) : null}
                            <span className="relative z-10">{item.label}</span>
                            {item.badge ? (
                                <span
                                    className={`relative z-10 inline-flex h-[18px] items-center rounded-full px-2 text-[10px] font-semibold uppercase leading-none tracking-[0.08em] transition-colors duration-300 ${
                                        isSelected
                                            ? "border border-accent-border bg-surface text-accent-ink"
                                            : "border border-transparent bg-subtle text-secondary"
                                    }`}
                                >
                                    {item.badge}
                                </span>
                            ) : null}
                        </button>
                    );
                })}
            </div>

            <div
                id={activeItem ? `${baseId}-panel-${activeItem.id}` : undefined}
                role="tabpanel"
                aria-labelledby={
                    activeItem ? `${baseId}-tab-${activeItem.id}` : undefined
                }
                className="mt-6"
            >
                <AnimatePresence mode="wait" initial={false}>
                    {activeItem ? (
                        <motion.div
                            key={activeItem.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{
                                duration: 0.24,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            {activeItem.content}
                        </motion.div>
                    ) : null}
                </AnimatePresence>
            </div>
        </div>
    );
}
