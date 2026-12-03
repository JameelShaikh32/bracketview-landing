import {
    DESKTOP_LOCAL_FILE_LABEL,
    DESKTOP_VERSION,
    DOWNLOADS_PAGE_PATH,
    INSTALLERS_SECTION_ID,
    LATEST_RELEASE,
    LINUX_ARCH_LABEL,
    WINDOWS_ARCH_LABEL,
} from "@/app/data/desktop";
import DownloadIcon from "@/components/icons/download-icon";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { APP_URL, buildWebPageSchema, createPageMetadata } from "@/lib/seo";
import { Check } from "lucide-react";

const DOWNLOAD_TITLE = "Download BracketView: Windows & Linux | BracketView";
const DOWNLOAD_DESCRIPTION = `Download BracketView ${DESKTOP_VERSION} for Windows and Linux. Local JSON workspace: text, tree, graph, node, table, encoder, and compare. Files up to ${DESKTOP_LOCAL_FILE_LABEL}. No account.`;

export const metadata = {
    ...createPageMetadata({
        path: DOWNLOADS_PAGE_PATH,
        title: DOWNLOAD_TITLE,
        description: DOWNLOAD_DESCRIPTION,
        keywords: [
            "BracketView download",
            "JSON viewer Windows",
            "JSON viewer Linux",
            "open JSON file",
            "desktop JSON editor",
            "offline JSON tools",
            "JSON node view",
            "JSON table view",
        ],
    }),
    other: {
        "buildmole-verification": "4988e15d-b28e-45f2-b28f-25aede7f324e",
    },
};

const DESKTOP_FEATURES = [
    "All five views: Text, Tree, Graph, Node, and Table",
    "Dual mode, Stats, JQ Filter, Diff, Schema, Types, and JWT Decoder",
    "YAML (.yaml / .yml) local import to JSON",
    `Open local files up to ${DESKTOP_LOCAL_FILE_LABEL} (no web Free 5 MB cap)`,
    "100% offline — no sign-in, no AI calls, no cloud snapshots",
    "Nine UI languages built in",
] as const;

export default function DownloadsPage() {
    const schema = buildWebPageSchema(
        DOWNLOADS_PAGE_PATH,
        "Download BracketView for Windows and Linux",
        DOWNLOAD_DESCRIPTION,
    );

    return (
        <main className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
            <JsonLd data={schema} />

            <section className="border-b border-border-subtle pb-12">
                <SectionHeading
                    as="h1"
                    eyebrowLabel={`Desktop app · v${DESKTOP_VERSION}`}
                    title="BracketView for Windows &"
                    accentWord="Linux."
                    description={`A fast, offline JSON workspace for local files up to ${DESKTOP_LOCAL_FILE_LABEL}. No account, no cloud sync, no telemetry.`}
                />
                <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Button
                        href={`#${INSTALLERS_SECTION_ID}`}
                        variant="primary"
                        size="lg"
                        arrow
                    >
                        Jump to installers
                    </Button>
                    <Button
                        href={APP_URL}
                        external
                        variant="secondary"
                        size="lg"
                        arrow
                    >
                        Use web workspace instead
                    </Button>
                </div>
                <p className="mt-5 font-mono text-xs text-secondary">
                    {WINDOWS_ARCH_LABEL} · {LINUX_ARCH_LABEL} · macOS build not
                    available yet
                </p>
            </section>

            {/* Installers */}
            <section
                id={INSTALLERS_SECTION_ID}
                aria-labelledby="installers-heading"
                className="mt-14"
            >
                <Eyebrow
                    number="01"
                    label={`Release ${LATEST_RELEASE.version} (${LATEST_RELEASE.label})`}
                />
                <h2
                    id="installers-heading"
                    className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl"
                >
                    Direct installers
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {LATEST_RELEASE.platforms.map((platform) => (
                        <Card key={platform.id} padding="lg">
                            <h3 className="font-display text-xl font-semibold text-primary">
                                {platform.heading}
                            </h3>
                            <ul className="mt-5 space-y-4">
                                {platform.installers.map((installer) => (
                                    <li
                                        key={installer.label}
                                        className="rounded-lg border border-border-subtle bg-canvas p-4"
                                    >
                                        <div className="flex flex-wrap items-center justify-between gap-3">
                                            <span className="font-medium text-primary">
                                                {installer.label}
                                            </span>
                                            <a
                                                href={installer.href}
                                                download
                                                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover"
                                            >
                                                <DownloadIcon
                                                    size={15}
                                                    className="shrink-0"
                                                />
                                                Download
                                            </a>
                                        </div>
                                        {installer.sha256 ? (
                                            <p className="mt-2.5 break-all font-mono text-[11px] text-secondary">
                                                SHA-256: {installer.sha256}
                                            </p>
                                        ) : null}
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>

                <p className="mt-6 text-xs leading-relaxed text-secondary">
                    Note: Windows installers are currently unsigned and may
                    trigger a Microsoft Defender SmartScreen prompt. Verify the
                    SHA-256 checksum above before running.
                </p>
            </section>

            {/* What's included */}
            <Reveal className="mt-16">
                <section aria-labelledby="desktop-included-heading">
                    <Eyebrow number="02" label="Offline capabilities" />
                    <h2
                        id="desktop-included-heading"
                        className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl"
                    >
                        What runs locally on desktop
                    </h2>
                    <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {DESKTOP_FEATURES.map((item) => (
                            <li
                                key={item}
                                className="flex items-start gap-3 rounded-xl border border-border-subtle bg-surface p-4 text-sm text-secondary"
                            >
                                <Check
                                    className="mt-0.5 size-4 shrink-0 text-accent"
                                    aria-hidden="true"
                                />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </section>
            </Reveal>
        </main>
    );
}
