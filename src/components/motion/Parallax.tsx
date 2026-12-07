"use client";

/**
 * Scroll parallax — GSAP ScrollTrigger (scrubbed) owns this.
 * Moves its wrapper a few percent against the scroll direction.
 * Use only on wrappers with no Motion / other GSAP animation on the same node.
 * Disabled for prefers-reduced-motion.
 */

import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap";
import { useRef, type ReactNode } from "react";

export default function Parallax({
    children,
    className = "",
    amount = 6,
}: {
    children?: ReactNode;
    className?: string;
    /** Total travel as a percentage of the element's own height (each way). */
    amount?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const el = ref.current;
            if (!el) return;
            const mm = gsap.matchMedia();
            mm.add(MOTION_OK, () => {
                gsap.fromTo(
                    el,
                    { yPercent: amount },
                    {
                        yPercent: -amount,
                        ease: "none",
                        scrollTrigger: {
                            trigger: el,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: 0.6,
                        },
                    },
                );
            });
            return () => mm.revert();
        },
        { scope: ref, dependencies: [amount] },
    );

    return (
        <div ref={ref} data-gsap="parallax" className={className}>
            {children}
        </div>
    );
}
