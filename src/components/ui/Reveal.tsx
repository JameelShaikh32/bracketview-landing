"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
    children: ReactNode;
    className?: string;
    delayMs?: number;
};

export default function Reveal({
    children,
    className = "",
    delayMs = 0,
}: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
                duration: 0.52,
                delay: delayMs / 1000,
                ease: EDITORIAL_EASE,
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function StaggerGrid({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
            variants={{
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: 0.06,
                    },
                },
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function StaggerItem({
    children,
    className = "",
    hoverLift = false,
}: {
    children: ReactNode;
    className?: string;
    hoverLift?: boolean;
}) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.45, ease: EDITORIAL_EASE },
                },
            }}
            whileHover={
                hoverLift
                    ? {
                          y: -3,
                          transition: {
                              type: "spring",
                              stiffness: 420,
                              damping: 28,
                          },
                      }
                    : undefined
            }
            className={className}
        >
            {children}
        </motion.div>
    );
}
