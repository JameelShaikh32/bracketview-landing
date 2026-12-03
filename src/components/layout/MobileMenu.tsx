"use client";

import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { APP_URL } from "@/lib/seo";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { NAV_GROUPS } from "./navConfig";

type MobileMenuProps = {
    open: boolean;
    onClose: () => void;
};

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
    const closeRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!open) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        window.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = prevOverflow;
            window.removeEventListener("keydown", onKeyDown);
        };
    }, [open, onClose]);

    return (
        <AnimatePresence>
            {open ? (
                <motion.div
                    id="mobile-nav-sheet"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Mobile navigation"
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-canvas lg:hidden"
                >
                    <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
                        <Link
                            href="/"
                            onClick={onClose}
                            className="inline-flex items-center gap-2.5 text-primary"
                        >
                            <Image
                                src="/logo.webp"
                                alt="BracketView logo"
                                width={28}
                                height={28}
                                sizes="28px"
                                className="size-7 shrink-0"
                            />
                            <span className="font-display text-lg font-semibold tracking-tight">
                                BracketView
                            </span>
                        </Link>

                        <div className="flex items-center gap-2">
                            <ThemeToggle />
                            <button
                                ref={closeRef}
                                type="button"
                                onClick={onClose}
                                aria-label="Close navigation menu"
                                className="inline-flex size-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-primary transition-colors hover:border-border-strong cursor-pointer"
                            >
                                <X className="size-4" aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 space-y-8 px-5 py-6">
                        {NAV_GROUPS.map((group) => (
                            <div key={group.id}>
                                <p className="mb-3 font-mono text-xs uppercase tracking-[0.14em] text-secondary">
                                    {group.label}
                                </p>
                                <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                                    {group.items.map((item) => (
                                        <li key={item.href}>
                                            <Link
                                                href={item.href}
                                                onClick={onClose}
                                                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-subtle hover:text-accent"
                                            >
                                                <span>{item.label}</span>
                                                <span
                                                    aria-hidden="true"
                                                    className="text-xs text-muted"
                                                >
                                                    ↗
                                                </span>
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-border-subtle bg-surface px-5 py-5">
                        <div className="flex flex-col gap-3 sm:flex-row">
                            <Button
                                href={APP_URL}
                                external
                                variant="primary"
                                size="lg"
                                arrow
                                className="w-full"
                            >
                                Open the workspace
                            </Button>
                            <Button
                                href="/downloads"
                                variant="secondary"
                                size="lg"
                                arrow
                                className="w-full"
                                onClick={onClose}
                            >
                                Download
                            </Button>
                        </div>
                    </div>
                </motion.div>
            ) : null}
        </AnimatePresence>
    );
}
