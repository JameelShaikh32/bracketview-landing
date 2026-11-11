"use client";

import { navLinks } from "@/app/data/constant";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { Download, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";

const SCROLL_THRESHOLD = 8;

const subscribeToClient = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

const iconButtonClasses =
  "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-foreground transition-colors hover:bg-subtle";

const navLinkClasses =
  "inline-flex h-9 items-center justify-center rounded-full px-3.5 text-sm text-muted-foreground transition-colors hover:bg-subtle hover:text-foreground";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isClient = useSyncExternalStore(
    subscribeToClient,
    getClientSnapshot,
    getServerSnapshot,
  );
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [menuTop, setMenuTop] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const updateMenuPosition = () => {
    if (!navRef.current) return;
    setMenuTop(navRef.current.getBoundingClientRect().bottom + 8);
  };

  useLayoutEffect(() => {
    if (!menuOpen) return;
    updateMenuPosition();
  }, [menuOpen, scrolled]);

  useEffect(() => {
    if (!menuOpen) return;

    window.addEventListener("resize", updateMenuPosition);
    window.addEventListener("scroll", updateMenuPosition, { passive: true });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;

      if (menuRef.current?.contains(target)) return;
      if (menuButtonRef.current?.contains(target)) return;

      setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      window.removeEventListener("resize", updateMenuPosition);
      window.removeEventListener("scroll", updateMenuPosition);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const mobileMenu = (
    <AnimatePresence>
      {menuOpen ? (
        <motion.div
          ref={menuRef}
          id="mobile-nav-menu"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="fixed inset-x-4 z-45 overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.5)] sm:inset-x-6 lg:hidden"
          style={{ top: menuTop }}
        >
          <ul className="flex flex-col px-2 py-2">
            {navLinks.map((link: { label: string; href: string }) => {
              const isDownload = link.label === "Download";

              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm text-foreground transition-colors hover:bg-subtle"
                    onClick={() => setMenuOpen(false)}
                  >
                    {isDownload ? <Download size={15} aria-hidden /> : null}
                    {link.label}
                  </Link>
                </li>
              );
            })}
            <li className="px-2 pb-1 pt-2">
              <Link
                href="https://app.bracketview.in"
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="flex h-11 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
                onClick={() => setMenuOpen(false)}
              >
                Open workspace
              </Link>
            </li>
          </ul>

          <div className="flex items-center justify-between border-t border-line px-4 py-2">
            <span className="text-sm text-muted-foreground">Theme</span>
            <ThemeToggle />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b px-4 transition-colors duration-300 sm:px-6 ${
        scrolled
          ? "border-line bg-background/80 backdrop-blur-xl"
          : "border-transparent bg-transparent"
      }`}
    >
      <nav
        ref={navRef}
        aria-label="Main navigation"
        className="relative mx-auto flex h-16 w-full max-w-6xl min-w-0 items-center gap-3"
      >
        <Link
          href="/"
          className="flex min-w-0 flex-1 items-center gap-2 text-foreground transition-opacity hover:opacity-80"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/logo.webp"
            alt="BracketView logo"
            width={28}
            height={28}
            sizes="28px"
            className="size-7 shrink-0"
          />
          <span className="truncate text-base font-semibold tracking-tight">
            BracketView
          </span>
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 lg:flex">
          {navLinks.map((link: { label: string; href: string }) => {
            const isDownload = link.label === "Download";

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`${navLinkClasses} ${isDownload ? "gap-1.5" : ""}`}
              >
                {isDownload ? <Download size={14} aria-hidden /> : null}
                {link.label}
              </Link>
            );
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-1">
          <div className="hidden lg:block">
            <ThemeToggle />
          </div>

          <Link
            href="https://app.bracketview.in"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="ml-1 hidden h-9 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85 lg:inline-flex"
          >
            Open workspace
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className={`${iconButtonClasses} lg:hidden`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <X size={20} aria-hidden />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center"
                >
                  <Menu size={20} aria-hidden />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </nav>

      {isClient ? createPortal(mobileMenu, document.body) : null}
    </header>
  );
};

export default Navbar;
