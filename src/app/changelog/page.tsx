import { DESKTOP_LOCAL_FILE_LABEL, DESKTOP_VERSION } from "@/app/data/desktop";
import { PRODUCT_SHOTS, UI_LANGUAGE_LIST } from "@/app/data/workspaceCopy";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { APP_URL, buildWebPageSchema, createPageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";

export const metadata = createPageMetadata({
    path: "/changelog",
    title: `Changelog — BracketView ${DESKTOP_VERSION} | BracketView`,
    description: `BracketView ${DESKTOP_VERSION}: JWT Decoder in the main nav, YAML import to JSON, webhook handoff to Viewer/Diff/Schema, and Types under More. Desktop installers for Windows and Linux.`,
    keywords: [
        "BracketView changelog",
        "JWT decoder",
        "YAML import",
        "BracketView Windows",
    ],
});

const POLISH_ITEMS = [
    "Workspace settings in the header gear: theme, editor font, and language (moved off profile).",
    "Account menu on the profile photo: Manage Profile, Sign out — no separate header Sign out.",
    "Tree search on the tree toolbar, before Expand all.",
    "AI panel slides in from the right, next to keyboard shortcuts.",
    "Route loading uses layout skeletons instead of a blank screen.",
    "JSON history (signed-in): custom date filter and one-click copy of an entry's JSON.",
] as const;

export default function ChangelogPage() {
    const schema = buildWebPageSchema(
        "/changelog",
        "BracketView changelog",
        `Product notes for BracketView, including ${DESKTOP_VERSION} JWT Decoder, YAML import, and webhook handoff.`,
    );

    return (
        <main className="mx-auto max-w-7xl px-4 pb-24 pt-12 sm:px-6 lg:px-8">
            <JsonLd data={schema} />

            <section className="border-b border-border-subtle pb-12">
                <SectionHeading
                    as="h1"
                    eyebrowLabel="Changelog"
                    title="What's new in"
                    accentWord="BracketView."
                    description="Honest product notes. Viewer tabs stay free. Pro is for huge files, longer snapshot links, and AI that shouldn't run out."
                />
                <div className="mt-7">
                    <Button
                        href={APP_URL}
                        external
                        variant="primary"
                        size="md"
                        arrow
                    >
                        Open the workspace
                    </Button>
                </div>
            </section>

            <div className="mt-14 space-y-10">
                {/* 0.1.8 */}
                <Reveal>
                    <Card as="article" padding="lg">
                        <Eyebrow label={`November 2026 · v${DESKTOP_VERSION}`} />
                        <h2 className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
                            BracketView {DESKTOP_VERSION}
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                            JWT Decoder joins the main nav. YAML files import to
                            JSON locally. Captured webhook bodies open in
                            Viewer, Diff, or Schema in one click. Types moves
                            under More.
                        </p>

                        <div className="mt-8 space-y-6 border-t border-border-subtle pt-6">
                            <div>
                                <h3 className="font-display text-lg font-semibold text-primary">
                                    JWT Decoder
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                                    Decode header, payload, and signature
                                    segments client-side. Inspect iat, exp, and
                                    nbf when present. Decode-only — the
                                    signature is not verified. Unlimited on Free
                                    and Pro.
                                </p>
                            </div>
                            <div>
                                <h3 className="font-display text-lg font-semibold text-primary">
                                    YAML import
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                                    Viewer, Diff, Schema, Types, and desktop
                                    Open accept .yaml/.yml and convert to JSON
                                    locally. BracketView is not a full YAML
                                    editor.
                                </p>
                            </div>
                            <div>
                                <h3 className="font-display text-lg font-semibold text-primary">
                                    Webhook handoff &amp; Types under More
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                                    From a captured JSON or form body, open
                                    Viewer, Diff (left), or Schema in one click.
                                    Primary nav is Viewer, Diff, Schema, JWT
                                    Decoder, Webhooks, and More.
                                </p>
                            </div>
                            <div>
                                <h3 className="font-display text-lg font-semibold text-primary">
                                    Desktop app {DESKTOP_VERSION}
                                </h3>
                                <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                                    Same JWT Decoder, YAML import, and nav
                                    changes ship in the Windows and Linux
                                    installers. Local files up to{" "}
                                    {DESKTOP_LOCAL_FILE_LABEL}.{" "}
                                    <Link
                                        href="/downloads"
                                        className="font-mono text-primary underline decoration-border-strong underline-offset-2 hover:text-accent"
                                    >
                                        Download ↗
                                    </Link>
                                </p>
                            </div>
                        </div>
                    </Card>
                </Reveal>

                {/* 0.1.7 */}
                <Reveal>
                    <Card as="article" padding="lg">
                        <Eyebrow label="October 2026 · v0.1.7" />
                        <h2 className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
                            BracketView 0.1.7
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                            Dual mode keeps the text editor beside Tree, Graph,
                            Node, or Table. Page zoom is separate from editor
                            font size, and tree search shows the whole matching
                            node.
                        </p>
                    </Card>
                </Reveal>

                {/* 0.1.6 */}
                <Reveal>
                    <Card as="article" padding="lg">
                        <Eyebrow label="October 2026 · v0.1.6" />
                        <h2 className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
                            BracketView 0.1.6
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                            Workspace and desktop polish for Table and Node
                            views — reveal full clamped table cell values on
                            hover, click, or focus, and view explicit node-cap
                            counts when large graphs exceed 250 nodes.
                        </p>
                    </Card>
                </Reveal>

                {/* August 2026 */}
                <Reveal>
                    <Card as="article" padding="lg">
                        <Eyebrow label="August 2026" />
                        <h2 className="mt-2 font-display text-2xl font-semibold text-primary sm:text-3xl">
                            Node, Table, nine languages, desktop
                        </h2>
                        <p className="mt-3 text-sm leading-relaxed text-secondary sm:text-base">
                            Seven tabs in the workspace — Text, Tree, Graph,
                            Node, Table, Stats, and JQ Filter. Node and Table
                            are free. Nine UI languages available in Workspace
                            settings: {UI_LANGUAGE_LIST}.
                        </p>

                        <div className="mt-6 overflow-hidden rounded-xl border border-border-subtle">
                            <Image
                                src={PRODUCT_SHOTS.tabs.src}
                                alt={PRODUCT_SHOTS.tabs.alt}
                                width={PRODUCT_SHOTS.tabs.width}
                                height={PRODUCT_SHOTS.tabs.height}
                                sizes="(max-width: 768px) 100vw, 840px"
                                className="h-auto w-full"
                            />
                        </div>

                        <h3 className="mt-8 font-display text-lg font-semibold text-primary">
                            UX polish
                        </h3>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary">
                            {POLISH_ITEMS.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>
                    </Card>
                </Reveal>
            </div>
        </main>
    );
}
