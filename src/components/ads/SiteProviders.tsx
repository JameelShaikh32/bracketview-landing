"use client";

import AdSenseScript from "@/components/ads/AdSenseScript";
import { AdsConsentProvider } from "@/components/ads/AdsConsentProvider";
import GsapProvider from "@/components/motion/GsapProvider";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

export default function SiteProviders({ children }: { children: ReactNode }) {
    return (
        // Motion: reducedMotion="user" disables transform/layout animations.
        // GSAP: GsapProvider re-measures ScrollTrigger after fonts/route changes.
        <MotionConfig reducedMotion="user">
            <GsapProvider>
                <AdsConsentProvider>
                    {children}
                    <AdSenseScript />
                </AdsConsentProvider>
            </GsapProvider>
        </MotionConfig>
    );
}
