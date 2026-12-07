"use client";

import { ADSENSE_READY_EVENT } from "@/components/ads/AdSenseScript";
import { useAdsConsent } from "@/components/ads/AdsConsentProvider";
import { ADSENSE_CLIENT_ID } from "@/lib/ads";
import Link from "next/link";
import { useEffect, useRef } from "react";

type AdUnitProps = {
    slot: string;
    className?: string;
};

export default function AdUnit({ slot, className = "" }: AdUnitProps) {
    const { consent, adsEnabled } = useAdsConsent();
    const pushed = useRef(false);

    useEffect(() => {
        if (!adsEnabled || consent !== "granted" || !slot || pushed.current) {
            return;
        }

        const pushAd = () => {
            if (pushed.current) return;
            try {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
                pushed.current = true;
            } catch {
                // AdSense not ready yet
            }
        };

        if (window.adsbygoogle) {
            pushAd();
            return;
        }

        const onReady = () => pushAd();
        window.addEventListener(ADSENSE_READY_EVENT, onReady);

        return () => {
            window.removeEventListener(ADSENSE_READY_EVENT, onReady);
        };
    }, [adsEnabled, consent, slot]);

    if (!adsEnabled || consent !== "granted" || !slot) {
        return null;
    }

    return (
        <aside
            className={`mx-auto w-full max-w-4xl ${className}`.trim()}
            aria-label="Advertisement"
        >
            <div className="rounded-card border border-border-subtle bg-subtle p-3">
                <p className="mb-2 text-center font-mono text-[11px] uppercase tracking-wider text-secondary">
                    Sponsored ·{" "}
                    <Link
                        href="/privacy"
                        className="underline decoration-border-strong underline-offset-2 transition-colors hover:text-accent-ink"
                    >
                        The app workspace stays ad-free
                    </Link>
                </p>
                <div className="min-h-25 overflow-hidden rounded-lg border border-border-subtle bg-surface">
                    <ins
                        className="adsbygoogle block min-h-25 w-full"
                        style={{ display: "block" }}
                        data-ad-client={ADSENSE_CLIENT_ID}
                        data-ad-slot={slot}
                        data-ad-format="auto"
                        data-full-width-responsive="true"
                    />
                </div>
            </div>
        </aside>
    );
}
