"use client";

import { useIsDarkMode } from "@/app/hooks/useTheme";
import dynamic from "next/dynamic";

// WebGL-only, client-only: keep it out of the server render and the LCP path.
const Aurora = dynamic(() => import("./Aurora"), { ssr: false });

type AuroraBackgroundProps = {
    /** `hero` follows the site theme; `cta` is always rendered on a dark surface. */
    variant: "hero" | "cta";
    className?: string;
};

const BRAND_STOPS = ["#ff9c1c", "#ffd08a", "#ff8a3d"];

const AuroraBackground = ({ variant, className = "" }: AuroraBackgroundProps) => {
    const isDark = useIsDarkMode();

    if (variant === "cta") {
        return (
            <div
                aria-hidden
                className={`pointer-events-none absolute inset-0 ${className}`}
            >
                <Aurora
                    colorStops={BRAND_STOPS}
                    direction="bottom"
                    height={0.48}
                    amplitude={1.1}
                    blend={0.7}
                    glow={0.6}
                    speed={0.8}
                    opacity={0.55}
                    mouseInteraction
                />
            </div>
        );
    }

    return (
        <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 ${className}`}
            style={{
                maskImage:
                    "linear-gradient(to bottom, black 55%, transparent 100%)",
                WebkitMaskImage:
                    "linear-gradient(to bottom, black 55%, transparent 100%)",
            }}
        >
            <Aurora
                colorStops={BRAND_STOPS}
                lightMode={!isDark}
                height={0.38}
                amplitude={1.1}
                blend={0.7}
                glow={0.6}
                speed={0.8}
                opacity={isDark ? 0.5 : 0.4}
                mouseInteraction
            />
        </div>
    );
};

export default AuroraBackground;
