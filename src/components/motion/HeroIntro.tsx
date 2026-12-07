"use client";

/**
 * Home hero page-load sequence — GSAP owns this.
 *
 * Hooks (data attributes) inside `children`:
 *   [data-hero-line]   headline lines, slide up inside an overflow mask
 *   [data-hero="…"]    eyebrow / lead / cta / meta / preview wrappers
 *
 * Headline lines animate with transforms only (never opacity 0) so the LCP
 * text is always painted. Motion hover effects on the Buttons / preview live
 * on inner elements, so GSAP never fights Motion for the same node.
 * With prefers-reduced-motion the timeline never runs.
 */

import { EASE_ARRIVE, EASE_OUT, MOTION_OK, gsap, useGSAP } from "@/lib/gsap";
import { useRef, type ReactNode } from "react";

export default function HeroIntro({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    const root = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add(MOTION_OK, () => {
                const tl = gsap.timeline({
                    defaults: { ease: EASE_OUT },
                    onComplete: () => {
                        gsap.set("[data-hero], [data-hero-line]", {
                            clearProps: "transform,opacity,visibility",
                        });
                    },
                });

                tl.from("[data-hero='eyebrow']", {
                    autoAlpha: 0,
                    y: 16,
                    duration: 0.5,
                })
                    .from(
                        "[data-hero-line]",
                        {
                            yPercent: 105,
                            duration: 0.8,
                            stagger: 0.12,
                            ease: EASE_ARRIVE,
                        },
                        "-=0.3",
                    )
                    .from(
                        "[data-hero='lead']",
                        { autoAlpha: 0, y: 20, duration: 0.6 },
                        "-=0.55",
                    )
                    .from(
                        "[data-hero='cta']",
                        { autoAlpha: 0, y: 20, duration: 0.6, stagger: 0.1 },
                        "-=0.4",
                    )
                    .from(
                        "[data-hero='meta']",
                        { autoAlpha: 0, duration: 0.5 },
                        "-=0.3",
                    )
                    .from(
                        "[data-hero='preview']",
                        { autoAlpha: 0, y: 40, duration: 0.8 },
                        0.35,
                    );
            });
            return () => mm.revert();
        },
        { scope: root },
    );

    return (
        <div ref={root} className={className}>
            {children}
        </div>
    );
}
