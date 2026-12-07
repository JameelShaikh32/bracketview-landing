"use client";

/**
 * GsapProvider: keeps ScrollTrigger measurements correct.
 *  - Refreshes after fonts load and after every route change, because the
 *    new page changes document height.
 *  - Individual animations gate themselves with gsap.matchMedia() on
 *    prefers-reduced-motion (see MOTION_OK in src/lib/gsap.ts), so nothing
 *    runs for users who ask for reduced motion.
 */

import { ScrollTrigger } from "@/lib/gsap";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

export default function GsapProvider({ children }: { children: ReactNode }) {
    const pathname = usePathname();

    useEffect(() => {
        ScrollTrigger.config({ ignoreMobileResize: true });

        const refresh = () => ScrollTrigger.refresh();
        void document.fonts?.ready.then(refresh);
        window.addEventListener("load", refresh);
        return () => window.removeEventListener("load", refresh);
    }, []);

    useEffect(() => {
        // Let the new route mount, then re-measure trigger positions.
        const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
        return () => window.clearTimeout(id);
    }, [pathname]);

    return <>{children}</>;
}
