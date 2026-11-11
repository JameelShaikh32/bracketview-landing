"use client";

import { useHydratedReducedMotion } from "@/components/motion/useHydratedReducedMotion";
import {
    getFadeUpVariant,
    heroStaggerContainer,
} from "@/components/motion/variants";
import { motion } from "motion/react";

const DownloadsHero = () => {
    const reducedMotion = useHydratedReducedMotion();
    const itemVariant = getFadeUpVariant(reducedMotion);

    return (
        <section className="relative w-full">
            <motion.div
                initial="hidden"
                animate="visible"
                variants={heroStaggerContainer}
                className="mx-auto flex max-w-4xl flex-col items-center text-center"
            >
                <motion.p
                    variants={itemVariant}
                    className="text-xs font-medium text-muted-foreground"
                >
                    Download
                </motion.p>
                <motion.h1
                    variants={itemVariant}
                    className="mt-4 text-3xl font-semibold leading-tight text-foreground md:text-5xl"
                >
                    Use BracketView on desktop or in the browser
                </motion.h1>
                <motion.p
                    variants={itemVariant}
                    className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground"
                >
                    A privacy-first JSON workspace. Windows and Linux run locally,
                    offline, with no sign-in. The web app stays at app.bracketview.in.
                </motion.p>
            </motion.div>
        </section>
    );
};

export default DownloadsHero;
