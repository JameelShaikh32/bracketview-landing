"use client";

import BrightnessDownIcon from "@/components/icons/brightness-down-icon";
import MoonIcon from "@/components/icons/moon-icon";
import type { AnimatedIconHandle } from "@/components/icons/types";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

const LIGHT_THEME_COLOR = "#f6f4ed";
const DARK_THEME_COLOR = "#0f0d0e";
const THEME_EVENT = "bv-theme-change";

function applyTheme(isDark: boolean) {
    const root = document.documentElement;
    root.classList.toggle("dark", isDark);

    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("name", "theme-color");
        document.head.appendChild(meta);
    }
    meta.setAttribute("content", isDark ? DARK_THEME_COLOR : LIGHT_THEME_COLOR);
    window.dispatchEvent(new Event(THEME_EVENT));
}

function subscribeTheme(callback: () => void) {
    window.addEventListener(THEME_EVENT, callback);
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    media.addEventListener("change", callback);
    return () => {
        window.removeEventListener(THEME_EVENT, callback);
        media.removeEventListener("change", callback);
    };
}

function getThemeSnapshot() {
    return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
    return false;
}

const subscribeClient = () => () => {};
const getClientSnapshot = () => true;
const getServerClientSnapshot = () => false;

export default function ThemeToggle({ className = "" }: { className?: string }) {
    const iconRef = useRef<AnimatedIconHandle>(null);
    const mounted = useSyncExternalStore(
        subscribeClient,
        getClientSnapshot,
        getServerClientSnapshot,
    );
    const isDark = useSyncExternalStore(
        subscribeTheme,
        getThemeSnapshot,
        getServerThemeSnapshot,
    );

    useEffect(() => {
        const media = window.matchMedia("(prefers-color-scheme: dark)");
        const onMediaChange = (e: MediaQueryListEvent) => {
            try {
                if (!localStorage.getItem("theme")) {
                    applyTheme(e.matches);
                }
            } catch {
                // Ignore storage errors
            }
        };
        media.addEventListener("change", onMediaChange);
        return () => media.removeEventListener("change", onMediaChange);
    }, []);

    const toggle = useCallback(() => {
        const next = !document.documentElement.classList.contains("dark");
        applyTheme(next);
        try {
            localStorage.setItem("theme", next ? "dark" : "light");
        } catch {
            // Ignore storage errors
        }
    }, []);

    return (
        <motion.button
            type="button"
            onClick={toggle}
            onMouseEnter={() => iconRef.current?.startAnimation()}
            onMouseLeave={() => iconRef.current?.stopAnimation()}
            whileTap={{ scale: 0.92 }}
            aria-label={
                mounted
                    ? isDark
                        ? "Switch to light theme"
                        : "Switch to dark theme"
                    : "Toggle color theme"
            }
            aria-pressed={mounted ? isDark : undefined}
            className={`inline-flex size-10 items-center justify-center rounded-full border border-border-subtle bg-surface text-secondary transition-colors duration-300 hover:border-accent-border hover:text-accent-ink cursor-pointer ${className}`.trim()}
        >
            <AnimatePresence mode="wait" initial={false}>
                {mounted && isDark ? (
                    <motion.span
                        key="sun"
                        initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-center justify-center"
                    >
                        <BrightnessDownIcon ref={iconRef} size={18} />
                    </motion.span>
                ) : (
                    <motion.span
                        key="moon"
                        initial={{ opacity: 0, rotate: 45, scale: 0.7 }}
                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                        exit={{ opacity: 0, rotate: -45, scale: 0.7 }}
                        transition={{ duration: 0.18 }}
                        className="flex items-center justify-center"
                    >
                        <MoonIcon ref={iconRef} size={16} />
                    </motion.span>
                )}
            </AnimatePresence>
        </motion.button>
    );
}
