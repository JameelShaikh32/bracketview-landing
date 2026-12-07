"use client";

/**
 * GSAP entry point. Plugins are registered once, on the client only.
 *
 * Ownership rules (see also Button.tsx / Card.tsx):
 *  - GSAP animates wrapper elements: page-load sequences, ScrollTrigger
 *    reveals, staggers and parallax (data-gsap-* hooks).
 *  - Motion (`motion/react`) animates interactive elements: hover, tap,
 *    layout and route transitions.
 *  - A node is never driven by both libraries.
 */

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/** Media query under which GSAP animations are allowed to run. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Shared easing/duration so GSAP matches the CSS tokens (0.3 to 0.8s). */
export const EASE_OUT = "power3.out";
export const EASE_ARRIVE = "expo.out";

export { gsap, ScrollTrigger, useGSAP };
