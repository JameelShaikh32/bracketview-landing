"use client";

import Button from "@/components/ui/Button";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { APP_URL } from "@/lib/seo";
import { ChevronDown, Menu } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import MobileMenu from "./MobileMenu";
import { NAV_GROUPS } from "./navConfig";

export default function SiteHeader() {
    const [openGroup, setOpenGroup] = useState<string | null>(null);
    const [mobileOpen, setMobileOpen] = useState(false);
    const headerRef = useRef<HTMLElement>(null);

    useEffect(() => {
        if (!openGroup) return;

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setOpenGroup(null);
        };

        const onPointerDown = (event: PointerEvent) => {
            if (!headerRef.current?.contains(event.target as Node)) {
                setOpenGroup(null);
            }
        };

        window.addEventListener("keydown", onKeyDown);
        document.addEventListener("pointerdown", onPointerDown);
        return () => {
            window.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("pointerdown", onPointerDown);
        };
    }, [openGroup]);

    return (
        <>
            <header
                ref={headerRef}
                className="sticky top-0 z-40 w-full border-b border-border-subtle bg-canvas/95 backdrop-blur-md"
            >
                <div className="page-container flex h-[72px] items-center justify-between gap-4 lg:h-22">
                    <Link
                        href="/"
                        className="inline-flex shrink-0 items-center gap-2.5 text-primary transition-opacity hover:opacity-85"
                        onClick={() => setOpenGroup(null)}
                    >
                        <Image
                            src="/logo.webp"
                            alt="BracketView logo"
                            width={28}
                            height={28}
                            sizes="28px"
                            priority
                            className="size-7 shrink-0"
                        />
                        <span className="font-display text-[clamp(1.25rem,1.5vw,1.5rem)] font-semibold tracking-[-0.045em] mt-1">
                            BracketView
                        </span>
                    </Link>

                    <nav
                        aria-label="Main navigation"
                        className="hidden items-center gap-7 lg:flex"
                    >
                        {NAV_GROUPS.map((group) => {
                            const isOpen = openGroup === group.id;
                            const isTools = group.id === "tools";

                            return (
                                <div key={group.id} className="relative">
                                    <button
                                        type="button"
                                        aria-expanded={isOpen}
                                        aria-controls={`nav-panel-${group.id}`}
                                        onClick={() =>
                                            setOpenGroup(
                                                isOpen ? null : group.id,
                                            )
                                        }
                                        className={`inline-flex items-center gap-1.5 py-5 text-[0.875rem] font-medium transition-colors duration-300 cursor-pointer ${
                                            isOpen
                                                ? "text-accent-ink"
                                                : "text-primary hover:text-accent-ink"
                                        }`}
                                    >
                                        <span>{group.label}</span>
                                        <ChevronDown
                                            className={`size-3.5 transition-transform duration-200 ${
                                                isOpen ? "rotate-180" : ""
                                            }`}
                                            aria-hidden="true"
                                        />
                                    </button>

                                    <AnimatePresence>
                                        {isOpen ? (
                                            <motion.div
                                                id={`nav-panel-${group.id}`}
                                                initial={{
                                                    opacity: 0,
                                                    y: 6,
                                                    scale: 0.98,
                                                }}
                                                animate={{
                                                    opacity: 1,
                                                    y: 0,
                                                    scale: 1,
                                                }}
                                                exit={{
                                                    opacity: 0,
                                                    y: 4,
                                                    scale: 0.98,
                                                }}
                                                transition={{
                                                    duration: 0.3,
                                                    ease: [0.22, 1, 0.36, 1],
                                                }}
                                                className={`absolute left-1/2 top-full -mt-1 -translate-x-1/2 rounded-card border border-border-subtle bg-surface p-2 shadow-lift ${
                                                    isTools
                                                        ? "grid w-105 grid-cols-2 gap-1"
                                                        : "flex w-72 flex-col gap-0.5"
                                                }`}
                                            >
                                                {group.items.map((item) => (
                                                    <Link
                                                        key={item.href}
                                                        href={item.href}
                                                        onClick={() =>
                                                            setOpenGroup(null)
                                                        }
                                                        className="group flex flex-col rounded-lg px-3 py-2 transition-colors hover:bg-subtle"
                                                    >
                                                        <span className="flex items-center justify-between text-sm font-medium text-primary group-hover:text-accent-ink">
                                                            <span>{item.label}</span>
                                                            <span
                                                                aria-hidden="true"
                                                                className="text-xs text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink"
                                                            >
                                                                ↗
                                                            </span>
                                                        </span>
                                                        {item.description ? (
                                                            <span className="mt-0.5 text-xs text-secondary">
                                                                {item.description}
                                                            </span>
                                                        ) : null}
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        ) : null}
                                    </AnimatePresence>
                                </div>
                            );
                        })}

                        <Link
                            href="/downloads"
                            onClick={() => setOpenGroup(null)}
                            className="group inline-flex items-center py-5 text-[0.875rem] font-medium text-primary transition-colors hover:text-accent-ink"
                        >
                            {/* Underline lives on the inner span so its padding can't shift the link vertically */}
                            <span className="link-underline">Download</span>
                        </Link>
                    </nav>

                    <div className="flex shrink-0 items-center gap-2.5">
                        <ThemeToggle />

                        {/* Wrapper hides the CTA: Button's own `inline-flex` would override `hidden`. */}
                        <div className="hidden md:block">
                            <Button
                                href={APP_URL}
                                external
                                variant="primary"
                                size="sm"
                                arrow
                            >
                                Open the workspace
                            </Button>
                        </div>

                        <button
                            type="button"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open navigation menu"
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-nav-sheet"
                            className="inline-flex size-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-primary transition-colors hover:border-border-strong lg:hidden cursor-pointer"
                        >
                            <Menu className="size-4" aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </header>

            <MobileMenu
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
            />
        </>
    );
}
