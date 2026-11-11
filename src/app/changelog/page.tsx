import { DESKTOP_LOCAL_FILE_LABEL, DESKTOP_VERSION } from "@/app/data/desktop";
import { PRODUCT_SHOTS, UI_LANGUAGE_LIST } from "@/app/data/workspaceCopy";
import PageHeader from "@/components/motion/PageHeader";
import Reveal from "@/components/motion/Reveal";
import JsonLd from "@/components/seo/JsonLd";
import {
    APP_URL,
    buildWebPageSchema,
    createPageMetadata,
} from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export const metadata = createPageMetadata({
    path: "/changelog",
    title: `Changelog — BracketView ${DESKTOP_VERSION} | BracketView`,
    description:
        `BracketView ${DESKTOP_VERSION}: JWT Decoder in the main nav, YAML import to JSON, webhook handoff to Viewer/Diff/Schema, and Types under More. Desktop installers for Windows and Linux.`,
    keywords: [
        "BracketView changelog",
        "JWT decoder",
        "YAML import",
        "BracketView Windows",
    ],
});

const polish = [
    "Workspace settings in the header gear: theme, editor font, and language (moved off profile).",
    "Account menu on the profile photo: Manage Profile, Sign out — no separate header Sign out.",
    "Tree search on the tree toolbar, before Expand all.",
    "AI panel slides in from the right, next to keyboard shortcuts.",
    "Route loading uses layout skeletons instead of a blank screen.",
    "JSON history (signed-in): custom date filter and one-click copy of an entry’s JSON.",
] as const;

export default function ChangelogPage() {
    const schema = buildWebPageSchema(
        "/changelog",
        "BracketView changelog",
        `Product notes for BracketView, including ${DESKTOP_VERSION} JWT Decoder, YAML import, and webhook handoff.`,
    );

    return (
        <main className="w-full px-4 pb-24 pt-8 sm:px-6 lg:px-8">
            <JsonLd data={schema} />
            <div className="mx-auto max-w-6xl">
                <PageHeader
                    badge="Changelog"
                    title="What’s new in BracketView"
                    description="Honest product notes. Viewer tabs stay free. Pro is for huge files, longer snapshot links, and AI that shouldn’t run out."
                    cta={{
                        label: "Open the workspace",
                        href: APP_URL,
                        external: true,
                    }}
                />

                <Reveal className="mx-auto mt-12 max-w-6xl">
                    <article className="p-8 sm:p-12 rounded-2xl border border-line bg-surface transition-colors">
                        <p className="text-xs font-medium text-muted-foreground">
                            November 2026
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                            BracketView {DESKTOP_VERSION}
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                            JWT Decoder joins the main nav. YAML files import to
                            JSON locally. Captured webhook bodies open in Viewer,
                            Diff, or Schema in one click. Types moves under More.
                        </p>

                        <h3 className="mt-10 text-lg font-semibold">JWT Decoder</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Decode header, payload, and signature segments
                            client-side. Inspect iat, exp, and nbf when present.
                            Decode-only — the signature is not verified.
                            Unlimited on Free and Pro.
                        </p>

                        <h3 className="mt-8 text-lg font-semibold">YAML import</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Viewer, Diff, Schema, Types, and desktop Open accept
                            .yaml/.yml and convert to JSON locally. BracketView
                            is not a full YAML editor.
                        </p>

                        <h3 className="mt-8 text-lg font-semibold">
                            Webhook handoff
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            From a captured JSON or form body, open Viewer, Diff
                            (left), or Schema in one click.
                        </p>

                        <h3 className="mt-8 text-lg font-semibold">
                            Types under More
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Primary nav is Viewer, Diff, Schema, JWT Decoder,
                            Webhooks, and More. Types lives under More — not a
                            top-level tab.
                        </p>

                        <h3 className="mt-8 text-lg font-semibold">
                            Desktop app {DESKTOP_VERSION}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Same JWT Decoder, YAML import, and nav changes ship
                            in the Windows and Linux installers. Local files up
                            to {DESKTOP_LOCAL_FILE_LABEL}. No sign-in, AI,
                            snapshots, or webhook tester.
                        </p>
                        <p className="mt-3">
                            <Link
                                href="/downloads"
                                className="text-sm font-medium link"
                            >
                                Download
                            </Link>
                        </p>

                        <Link
                            href={APP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium link"
                        >
                            Open the workspace
                            <ArrowUpRight size={16} aria-hidden />
                        </Link>
                    </article>
                </Reveal>

                <Reveal className="mx-auto mt-8 max-w-6xl">
                    <article className="p-8 sm:p-12 rounded-2xl border border-line bg-surface transition-colors">
                        <p className="text-xs font-medium text-muted-foreground">
                            October 2026
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                            BracketView 0.1.7
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                            Dual mode keeps the text editor beside Tree, Graph,
                            Node, or Table. Page zoom is separate from editor font
                            size, and tree search shows the whole matching node.
                        </p>

                        <h3 className="mt-10 text-lg font-semibold">Dual mode</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Turn on Dual mode in Workspace settings to keep the
                            text editor on the left and Tree, Graph, Node, or
                            Table on the right. The header tabs choose the right
                            pane.
                        </p>

                        <h3 className="mt-8 text-lg font-semibold">
                            Page zoom is separate from font size
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Ctrl+Shift++ and Ctrl+Shift+- change the editor font.
                            Ctrl++ and Ctrl+- zoom the page again.
                        </p>

                        <h3 className="mt-8 text-lg font-semibold">
                            Tree search shows the whole node
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            When a search hits a field, the tree keeps every
                            sibling on that object or array item, not only the
                            matching row.
                        </p>

                        <h3 className="mt-8 text-lg font-semibold">
                            Desktop app 0.1.7
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Same Dual mode, page zoom, and tree search ship in
                            the Windows and Linux installers. Local files up to{" "}
                            {DESKTOP_LOCAL_FILE_LABEL}. No sign-in, AI, snapshots,
                            or webhook tester.
                        </p>
                        <p className="mt-3">
                            <Link
                                href="/downloads"
                                className="text-sm font-medium link"
                            >
                                Download
                            </Link>
                        </p>

                        <Link
                            href={APP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-10 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium link"
                        >
                            Open the workspace
                            <ArrowUpRight size={16} aria-hidden />
                        </Link>
                    </article>
                </Reveal>

                <Reveal className="mx-auto mt-8 max-w-6xl">
                    <article className="p-8 sm:p-12 rounded-2xl border border-line bg-surface transition-colors">
                        <p className="text-xs font-medium text-muted-foreground">
                            October 2026
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                            BracketView 0.1.6
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                            Workspace and desktop polish for Table and Node views —
                            so truncated values are easy to read, and large graphs
                            make their limits obvious.
                        </p>
                        <h3 className="mt-8 text-lg font-semibold">
                            Inspect truncated table cells
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Long strings in Table view stay clamped for readability.
                            Reveal the full value on hover, click, or keyboard focus —
                            including on touch screens. The truncated badge hides
                            while the value is open.
                        </p>
                        <h3 className="mt-8 text-lg font-semibold">
                            Clearer Node view limits
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Large graphs show a visible n of m count when capped at
                            250 nodes, so you know you’re looking at a projection,
                            not the entire document. Use Text or Tree for everything.
                        </p>
                    </article>
                </Reveal>

                <Reveal className="mx-auto mt-8 max-w-6xl">
                    <article className="p-8 sm:p-12 rounded-2xl border border-line bg-surface transition-colors">
                        <p className="text-xs font-medium text-muted-foreground">
                            August 2026
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold sm:text-3xl">
                            Node, Table, nine languages, desktop
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                            The workspace now has seven tabs. Five of them are
                            ways to look at JSON: Text, Tree, Graph, Node, and
                            Table. Stats and JQ Filter sit beside those views.
                            Node and Table are free — not Pro.
                        </p>

                        <div className="mt-6 overflow-hidden rounded-2xl border border-line">
                            <Image
                                src={PRODUCT_SHOTS.tabs.src}
                                alt={PRODUCT_SHOTS.tabs.alt}
                                width={PRODUCT_SHOTS.tabs.width}
                                height={PRODUCT_SHOTS.tabs.height}
                                className="h-auto w-full"
                                sizes="(max-width: 768px) 100vw, 720px"
                            />
                        </div>

                        <h3 className="mt-10 text-lg font-semibold">
                            Node view (Free)
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            JSON Crack–style canvas: object cards, bezier edges,
                            arrays of objects as table-shaped nodes, zoom/fit/lock,
                            and search. Nested objects stay inside the parent
                            until they need their own card.
                        </p>

                        <h3 className="mt-8 text-lg font-semibold">
                            Table view (Free)
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Nested spreadsheet: objects as Key/Value, arrays of
                            objects as columns, expand/collapse, virtualized
                            long lists.
                        </p>

                        <h3 className="mt-8 text-lg font-semibold">
                            Nine UI languages (Free)
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Switch language in Workspace settings (header gear),
                            not on the profile page: {UI_LANGUAGE_LIST}. This is
                            the product UI — separate from the type generator’s
                            TypeScript, Python, Go, and Rust export.
                        </p>
                        <div className="mt-4 overflow-hidden rounded-2xl border border-line">
                            <Image
                                src={PRODUCT_SHOTS.settings.src}
                                alt={PRODUCT_SHOTS.settings.alt}
                                width={PRODUCT_SHOTS.settings.width}
                                height={PRODUCT_SHOTS.settings.height}
                                className="h-auto w-full"
                                sizes="(max-width: 768px) 100vw, 720px"
                            />
                        </div>

                        <h3 className="mt-8 text-lg font-semibold">
                            Desktop app
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Local JSON workspace: text, tree, graph, node, table,
                            stats, jq, diff, schema, types, encoder/decoder, and
                            text compare. Native View and Tools menus. Local
                            files up to {DESKTOP_LOCAL_FILE_LABEL} (not the web
                            Free 5 MB cap). No sign-in, AI, snapshots, or
                            webhook tester. Unsigned Windows builds may show
                            SmartScreen. Windows x64 and Linux x86_64 are
                            available — no macOS bundle.
                        </p>
                        <p className="mt-3">
                            <Link
                                href="/downloads"
                                className="text-sm font-medium link"
                            >
                                Download
                            </Link>
                        </p>

                        <h3 className="mt-8 text-lg font-semibold">UX polish</h3>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                            {polish.map((item) => (
                                <li key={item}>{item}</li>
                            ))}
                        </ul>

                        <h3 className="mt-8 text-lg font-semibold">What Pro is</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            Free to see the JSON. Pro when the file is huge, the
                            link has to last, or AI shouldn’t run out: 50 MB
                            uploads + Performance Mode, unlimited snapshot links
                            up to 2 hours, AI without a monthly cap (Fix,
                            Explain, Types), and higher Webhook Tester caps.
                            Node, Table, languages, and the desktop viewer do
                            not require Pro.
                        </p>
                    </article>
                </Reveal>
            </div>
        </main>
    );
}
