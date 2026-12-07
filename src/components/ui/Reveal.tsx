"use client";

/**
 * Scroll reveals.
 *
 * Animation ownership:
 *  - GSAP + ScrollTrigger: the entrance (fade + rise) of Reveal / StaggerGrid
 *    wrappers. Runs only when prefers-reduced-motion is "no-preference";
 *    otherwise content is simply visible.
 *  - Motion: the optional hover lift of a StaggerItem, applied to an INNER
 *    element so it never competes with GSAP's transform on the wrapper.
 *
 * The public API (Reveal, StaggerGrid, StaggerItem) is unchanged, so pages
 * did not need to change when this moved from Motion to GSAP.
 */

import { EASE_OUT, MOTION_OK, gsap, useGSAP } from "@/lib/gsap";
import { motion } from "motion/react";
import { useRef, type ReactNode } from "react";

const RISE = 28;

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
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const el = ref.current;
            if (!el) return;
            const mm = gsap.matchMedia();
            mm.add(MOTION_OK, () => {
                gsap.from(el, {
                    autoAlpha: 0,
                    y: RISE,
                    duration: 0.8,
                    delay: delayMs / 1000,
                    ease: EASE_OUT,
                    clearProps: "transform,opacity,visibility",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 90%",
                        once: true,
                    },
                });
            });
            return () => mm.revert();
        },
        { scope: ref },
    );

    return (
        <div ref={ref} data-gsap="reveal" className={className}>
            {children}
        </div>
    );
}

export function StaggerGrid({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const el = ref.current;
            if (!el) return;
            const items = el.querySelectorAll("[data-gsap-item]");
            if (!items.length) return;
            const mm = gsap.matchMedia();
            mm.add(MOTION_OK, () => {
                gsap.from(items, {
                    autoAlpha: 0,
                    y: RISE,
                    duration: 0.7,
                    stagger: 0.08,
                    ease: EASE_OUT,
                    clearProps: "transform,opacity,visibility",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 88%",
                        once: true,
                    },
                });
            });
            return () => mm.revert();
        },
        { scope: ref },
    );

    return (
        <div ref={ref} data-gsap="stagger" className={className}>
            {children}
        </div>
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
        <div data-gsap-item className={className}>
            {hoverLift ? (
                <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 420, damping: 28 }}
                    className="h-full"
                >
                    {children}
                </motion.div>
            ) : (
                children
            )}
        </div>
    );
}
