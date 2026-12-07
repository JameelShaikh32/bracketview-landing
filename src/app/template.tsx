"use client";

/**
 * Route transition — Motion owns this (enter-only: soft fade + 8px rise).
 *
 * Templates remount on navigation, so this plays on every client-side route
 * change. The very first load renders with `initial={false}` so server HTML is
 * fully visible (no hidden LCP, no flash). reducedMotion="user" in
 * SiteProviders disables the rise for users who prefer reduced motion.
 */

import { motion } from "motion/react";
import { useEffect, type ReactNode } from "react";

let hasNavigated = false;

export default function Template({ children }: { children: ReactNode }) {
    useEffect(() => {
        hasNavigated = true;
    }, []);

    return (
        <motion.div
            initial={hasNavigated ? { opacity: 0, y: 8 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    );
}
