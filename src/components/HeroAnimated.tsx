"use client";

import HeroProductDemo from "@/components/marketing/HeroProductDemo";
import AuroraBackground from "@/components/motion/AuroraBackground";
import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";
import {
  getFadeUpVariant,
  heroStaggerContainer,
} from "@/components/motion/variants";
import ClientSidePrivacyBadge from "@/components/ui/ClientSidePrivacyBadge";
import { ArrowUpRight, Download } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

const APP_URL = "https://app.bracketview.in";

const HeroAnimated = () => {
  const reducedMotion = useHydratedReducedMotion();
  const itemVariant = getFadeUpVariant(reducedMotion);
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setContentReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const secondaryVisible = contentReady || reducedMotion;

  return (
    <section className="relative w-full overflow-hidden px-4 pb-16 pt-12 sm:px-6 sm:pt-16 md:pb-24 lg:px-8">
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-0 h-136 opacity-50"
      />
      <AuroraBackground
        variant="hero"
        className="inset-x-0 bottom-auto top-0 h-152 sm:h-168"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center">
        {/* LCP-critical copy: always painted, never opacity-0 */}
        <div className="flex max-w-3xl flex-col items-center text-center">
          <p className="eyebrow">
            <span
              aria-hidden
              className="size-1.5 rounded-full bg-accent"
            />
            Free in your browser
          </p>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
            Free Online JSON Viewer and Formatter
          </h1>

          <p className="hero-description mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Paste, format, and validate JSON, then explore it as text, tree,
            graph, node cards, or a nested table. Query with JSONPath or jq,
            diff two documents, and check schemas — in nine languages, in the
            browser or as a Windows and Linux app.
          </p>
        </div>

        <motion.div
          initial="hidden"
          animate={secondaryVisible ? "visible" : "hidden"}
          variants={heroStaggerContainer}
          className="mt-9 flex flex-col items-center gap-5"
        >
          <motion.div
            variants={itemVariant}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <Link
              href={APP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="press group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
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
              className="press group inline-flex h-11 items-center justify-center gap-2 rounded-full border border-line bg-surface px-6 text-sm font-medium text-foreground transition-colors hover:border-foreground/30"
            >
              <Download
                size={16}
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-y-0.5"
              />
              Download
            </Link>
          </motion.div>

          <motion.div variants={itemVariant}>
            <ClientSidePrivacyBadge compact className="max-w-xl" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={
            secondaryVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }
          }
          transition={
            reducedMotion
              ? { duration: 0 }
              : { duration: 0.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }
          }
          className="mt-14 w-full sm:mt-16"
        >
          <div className="rounded-3xl border border-line bg-surface/60 p-2 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.18)] backdrop-blur-sm sm:p-3 dark:shadow-[0_24px_80px_-24px_rgba(0,0,0,0.7)]">
            <div className="h-104 overflow-hidden rounded-2xl sm:h-136 lg:h-152">
              <HeroProductDemo />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroAnimated;
