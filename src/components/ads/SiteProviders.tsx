"use client";

import AdSenseScript from "@/components/ads/AdSenseScript";
import { AdsConsentProvider } from "@/components/ads/AdsConsentProvider";
import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

export default function SiteProviders({ children }: { children: ReactNode }) {
    return (
        <MotionConfig reducedMotion="user">
            <AdsConsentProvider>
                {children}
                <AdSenseScript />
            </AdsConsentProvider>
        </MotionConfig>
    );
}
