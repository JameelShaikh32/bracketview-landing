import {
    INSTALLERS_SECTION_ID,
    LATEST_RELEASE,
} from "@/app/data/desktop";
import OsBrandIcon from "@/components/downloads/OsBrandIcon";
import Reveal from "@/components/motion/Reveal";
import { Download } from "lucide-react";

const DownloadsInstallers = () => {
    return (
        <Reveal className="mt-16 sm:mt-20">
            <section
                id={INSTALLERS_SECTION_ID}
                aria-labelledby="downloads-installers-heading"
                className="scroll-mt-28 p-8 sm:p-12 rounded-2xl border border-line bg-surface transition-colors"
            >
                <h2
                    id="downloads-installers-heading"
                    className="text-2xl font-semibold leading-snug text-foreground sm:text-3xl"
                >
                    The BracketView desktop app is available for Windows and
                    Linux.
                </h2>

                <div className="mt-10 border-t border-line pt-8">
                    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="text-xl font-semibold text-foreground">
                            {LATEST_RELEASE.version}
                        </span>
                        <span className="text-xs font-medium text-muted-foreground">
                            {LATEST_RELEASE.label}
                        </span>
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-12">
                        {LATEST_RELEASE.platforms.map((platform) => (
                            <div key={platform.id}>
                                <h3 className="flex items-center gap-2 text-sm font-medium uppercase tracking-[0.14em] text-muted-foreground">
                                    <OsBrandIcon os={platform.id} size={16} />
                                    {platform.heading}
                                </h3>
                                <ul className="mt-4 space-y-3">
                                    {platform.installers.map((installer) => (
                                        <li key={installer.href}>
                                            <a
                                                href={installer.href}
                                                className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground underline-offset-4 hover:underline"
                                            >
                                                {installer.label}
                                                <Download
                                                    size={16}
                                                    aria-hidden
                                                />
                                            </a>
                                            {installer.sha256 ? (
                                                <p className="mt-1 break-all font-mono text-xs leading-relaxed text-muted-foreground">
                                                    SHA256: {installer.sha256}
                                                </p>
                                            ) : null}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="mt-10 border-t border-line pt-8 text-sm leading-relaxed text-muted-foreground">
                    Windows 10 or 11 (x64). SmartScreen may warn because this
                    build is unsigned — choose{" "}
                    <span className="font-medium text-foreground">
                        More info
                    </span>{" "}
                    then{" "}
                    <span className="font-medium text-foreground">
                        Run anyway
                    </span>
                    . Linux x86_64 needs WebKitGTK 4.1 (Ubuntu 22.04+ / Debian
                    12+).
                </p>
            </section>
        </Reveal>
    );
};

export default DownloadsInstallers;
