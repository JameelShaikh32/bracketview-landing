import { footerLinks, socialLinks } from "@/app/data/constant";
import { supportEmail } from "@/app/data/legal";
import Image from "next/image";
import Link from "next/link";

type FooterLink = { label: string; href: string; rel?: string };

const CORE_TOOL_HREFS = new Set([
    "/json-viewer",
    "/json-formatter",
    "/json-validator",
    "/json-diff",
    "/jsonpath-query",
    "/jq-playground",
]);

function SocialIcon({ label }: { label: string }) {
    switch (label) {
        case "LinkedIn":
            return (
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
            );
        case "Twitter":
            return (
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
            );
        case "Facebook":
            return (
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
            );
        case "Instagram":
            return (
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
            );
        case "YouTube":
            return (
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
            );
        default:
            return (
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                </svg>
            );
    }
}

function FooterColumn({ title, links }: { title: string; links: FooterLink[] }) {
    return (
        <div>
            <h2 className="text-overline uppercase text-inverse dark:text-inverse-text">
                {title}
            </h2>
            <ul className="mt-4 space-y-2.5">
                {links.map((link) => {
                    const isExternal = link.href.startsWith("http");
                    return (
                        <li key={link.label}>
                            {isExternal ? (
                                <a
                                    href={link.href}
                                    target="_blank"
                                    rel={link.rel || "noopener noreferrer"}
                                    className="link-underline inline-flex items-center gap-1 text-sm text-inverse/80 dark:text-inverse-text/70 transition-colors hover:text-orange-400"
                                >
                                    <span>{link.label}</span>
                                    <span aria-hidden="true" className="text-xs">
                                        ↗
                                    </span>
                                </a>
                            ) : (
                                <Link
                                    href={link.href}
                                    className="link-underline text-sm text-inverse/80 dark:text-inverse-text/70 transition-colors hover:text-orange-400"
                                >
                                    {link.label}
                                </Link>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default function SiteFooter() {
    const coreTools = footerLinks.tools.filter((link) =>
        CORE_TOOL_HREFS.has(link.href),
    );
    const advancedTools = footerLinks.tools.filter(
        (link) => !CORE_TOOL_HREFS.has(link.href),
    );

    return (
        <footer className="mt-auto bg-black/10 dark:bg-inverse text-inverse-text">
            <div className="page-container py-16 lg:py-20">
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-7 lg:gap-8">
                    <div className="sm:col-span-2 lg:col-span-2">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2.5 text-inverse-text transition-opacity hover:opacity-85"
                        >
                            <Image
                                src="/logo.webp"
                                alt="BracketView logo"
                                width={28}
                                height={28}
                                sizes="28px"
                                className="size-7 shrink-0"
                            />
                            <span className="font-display text-2xl text-black dark:text-white font-semibold tracking-[-0.045em] mt-1">
                                BracketView
                            </span>
                        </Link>
                        <p className="mt-4 max-w-sm text-sm leading-[1.85] text-inverse dark:text-inverse-text/70">
                            A privacy-first JSON workspace: text, tree, graph,
                            node, and table views, plus query, diff, and schema
                            — in the browser or as a Windows and Linux app.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-2">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel={`noopener noreferrer ${social.rel || ""}`.trim()}
                                    aria-label={social.label}
                                    className="inline-flex size-9 items-center justify-center rounded-full border border-inverse dark:border-white/15 bg-white/5 text-inverse dark:text-inverse-text/80 transition-colors duration-300 hover:border-orange-400 hover:text-orange-400"
                                >
                                    <SocialIcon label={social.label} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <FooterColumn title="Product" links={footerLinks.product} />
                    <FooterColumn title="Core Tools" links={coreTools} />
                    <FooterColumn title="Advanced Tools" links={advancedTools} />
                    <FooterColumn title="Company" links={footerLinks.company} />
                    <FooterColumn title="Legal" links={footerLinks.legal} />
                </div>

                <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                    <p className="text-xs text-inverse dark:text-inverse-text/70">
                        © 2026 BracketView. All rights reserved.
                    </p>
                    <p className="text-xs text-inverse dark:text-inverse-text/70">
                        Built for developers who work with JSON every day.{" "}
                        <a
                            href={`mailto:${supportEmail}`}
                            className="font-mono text-inverse dark:text-inverse-text font-semibold underline decoration-white/30 underline-offset-2 transition-colors hover:text-orange-400"
                        >
                            {supportEmail}
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
