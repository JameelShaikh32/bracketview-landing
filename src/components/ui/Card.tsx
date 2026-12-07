"use client";

/**
 * Card: hairline border, 20px radius, subtle shadow.
 *
 * Animation ownership:
 *  - Motion: `hoverable` cards scale to 1.015 on hover (inner element).
 *  - CSS: border glow + shadow on hover, and image zoom (.img-zoom) inside.
 *  - GSAP only reveals a wrapper around the card (Reveal / StaggerItem), never
 *    this element, so the two libraries never drive the same node.
 */

import { motion } from "motion/react";
import type { ReactNode } from "react";

type CardProps = {
    children: ReactNode;
    className?: string;
    variant?: "surface" | "subtle" | "accent" | "tint-orange" | "tint-gray";
    padding?: "none" | "sm" | "md" | "lg";
    as?: "div" | "article" | "section" | "li";
    /** Adds the Motion scale + CSS border glow on hover. */
    hoverable?: boolean;
};

const variantClasses = {
    surface: "bg-surface border-border-subtle",
    subtle: "bg-subtle border-border-subtle",
    accent: "bg-accent-soft border-accent-border",
    "tint-orange": "bg-tint-orange border-accent-border/60",
    "tint-gray": "bg-tint-gray border-border-subtle",
};

const paddingClasses = {
    none: "",
    sm: "p-4 sm:p-5",
    md: "p-6",
    lg: "p-6 sm:p-8",
};

const motionTags = {
    div: motion.div,
    article: motion.article,
    section: motion.section,
    li: motion.li,
};

export default function Card({
    children,
    className = "",
    variant = "surface",
    padding = "md",
    as = "div",
    hoverable = false,
}: CardProps) {
    const base = `rounded-card border shadow-subtle transition-[border-color,box-shadow,background-color] duration-300 ease-out-soft ${variantClasses[variant]} ${paddingClasses[padding]} ${className}`;

    if (!hoverable) {
        const Component = as;
        return <Component className={base.trim()}>{children}</Component>;
    }

    const MotionComponent = motionTags[as];
    return (
        <MotionComponent
            whileHover={{ scale: 1.015 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className={`${base} hover:border-accent-border hover:shadow-glow`}
        >
            {children}
        </MotionComponent>
    );
}
