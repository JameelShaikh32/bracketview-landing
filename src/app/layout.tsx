import {
    META_DESCRIPTION,
    META_TITLE,
    OG_IMAGE,
    OG_IMAGE_ALT,
    SITE_URL,
    TWITTER_SITE,
} from "@/lib/seo";
import type { Metadata, Viewport } from "next";
import { Anybody, Commissioner, JetBrains_Mono } from "next/font/google";
import SiteProviders from "@/components/ads/SiteProviders";
import Analytics, { GTM_ID } from "@/components/Analytics";
import DeferredMetrics from "@/components/DeferredMetrics";
import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import StructuredData from "@/components/StructuredData";
import "./globals.css";

const anybody = Anybody({
    variable: "--font-anybody",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    style: ["normal", "italic"],
    display: "swap",
    adjustFontFallback: true,
});

const commissioner = Commissioner({
    variable: "--font-commissioner",
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
    display: "swap",
    adjustFontFallback: true,
});

const jetbrainsMono = JetBrains_Mono({
    variable: "--font-jetbrains-mono",
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    display: "swap",
    adjustFontFallback: true,
});

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#faf9f7" },
        { media: "(prefers-color-scheme: dark)", color: "#0f1115" },
    ],
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    title: META_TITLE,
    description: META_DESCRIPTION,
    authors: [{ name: "Jameel Shaikh" }],
    robots: { index: true, follow: true },
    alternates: {
        canonical: SITE_URL,
        languages: {
            en: SITE_URL,
            "x-default": SITE_URL,
        },
    },
    openGraph: {
        title: META_TITLE,
        description: META_DESCRIPTION,
        url: SITE_URL,
        siteName: "BracketView",
        type: "website",
        images: [
            {
                url: OG_IMAGE,
                width: 1200,
                height: 630,
                alt: OG_IMAGE_ALT,
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        site: TWITTER_SITE,
        creator: TWITTER_SITE,
        title: META_TITLE,
        description: META_DESCRIPTION,
        images: [OG_IMAGE],
    },
    verification: {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        other: {
            "buildmole-verification": "4988e15d-b28e-45f2-b28f-25aede7f324e",
        },
    },
    icons: {
        apple: [
            {
                url: "/apple-icon.png",
                sizes: "180x180",
                type: "image/png",
            },
        ],
    },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);var m=document.querySelector('meta[name="theme-color"]');if(!m){m=document.createElement("meta");m.name="theme-color";document.head.appendChild(m);}m.content=d?"#0f1115":"#faf9f7";}catch(e){}})();`;

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html
            lang="en"
            className={`${anybody.variable} ${commissioner.variable} ${jetbrainsMono.variable} h-full antialiased`}
            suppressHydrationWarning
        >
            <head>
                <meta httpEquiv="x-dns-prefetch-control" content="on" />
                <meta name="theme-color" content="#faf9f7" />
                <link rel="preconnect" href="https://app.bracketview.in" />
                <link
                    rel="dns-prefetch"
                    href="https://www.googletagmanager.com"
                />
                <link
                    rel="dns-prefetch"
                    href="https://pagead2.googlesyndication.com"
                />
                <link
                    rel="me"
                    href="https://www.linkedin.com/company/bracketview"
                />
                <link rel="me" href="https://x.com/bracket_view" />
                <link rel="me" href="https://www.facebook.com/bracketview" />
                <link rel="me" href="https://medium.com/@dev-jameel" />
                <link rel="me" href="https://www.instagram.com/bracketview" />
                <link rel="me" href="https://www.youtube.com/@bracketview" />
                <link
                    rel="sitemap"
                    type="application/xml"
                    href="/sitemap.xml"
                />
                <link
                    rel="alternate"
                    type="text/plain"
                    href="/llms.txt"
                    title="LLM information"
                />
                <StructuredData />
                <Analytics />
                <script
                    id="theme-init"
                    dangerouslySetInnerHTML={{ __html: themeInitScript }}
                />
            </head>
            <body className="flex min-h-full flex-col bg-canvas text-primary">
                <a
                    href="#main-content"
                    className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
                >
                    Skip to content
                </a>
                {GTM_ID ? (
                    <noscript>
                        <iframe
                            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                            height="0"
                            width="0"
                            style={{ display: "none", visibility: "hidden" }}
                        />
                    </noscript>
                ) : null}
                <SiteProviders>
                    <SiteHeader />
                    <div id="main-content" className="flex-1">
                        {children}
                    </div>
                    <SiteFooter />
                    <DeferredMetrics />
                </SiteProviders>
            </body>
        </html>
    );
}
