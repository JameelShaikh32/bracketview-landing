"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import { useHydratedReducedMotion } from "./useHydratedReducedMotion";
import { getFadeUpVariant, heroStaggerContainer } from "./variants";

interface PageHeaderProps {
  badge: string;
  title: string;
  description: string;
  cta?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

const PageHeader = ({ badge, title, description, cta }: PageHeaderProps) => {
  const reducedMotion = useHydratedReducedMotion();
  const itemVariant = getFadeUpVariant(reducedMotion);

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={heroStaggerContainer}
      className="mx-auto flex max-w-4xl flex-col items-center text-center"
    >
      <motion.span
        variants={itemVariant}
        className="eyebrow"
      >
        {badge}
      </motion.span>

      <motion.h1
        variants={itemVariant}
        className="mt-6 text-4xl font-semibold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-5xl md:text-6xl"
      >
        {title}
      </motion.h1>

      <motion.p
        variants={itemVariant}
        className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
      >
        {description}
      </motion.p>

      {cta && (
        <motion.div variants={itemVariant}>
          <Link
            href={cta.href}
            target={cta.external ? "_blank" : undefined}
            rel={cta.external ? "noopener noreferrer" : undefined}
            className="mt-8 press inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/85"
          >
            {cta.label}
            <ArrowUpRight size={18} aria-hidden />
          </Link>
        </motion.div>
      )}
    </motion.div>
  );
};

export default PageHeader;
