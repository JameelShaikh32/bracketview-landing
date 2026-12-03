# Redirect & SEO Parity Checklist

Comparison between the previous site (`bracketview-landing`) and the rebuilt editorial site (`bracketview-site`).

## 1. Routes (28 App Routes + Dynamic Slugs + API)

| Route | Old Site | New Site | Metadata & Canonical | JSON-LD Structured Data |
| --- | --- | --- | --- | --- |
| `/` | Yes | Yes | Preserved (`HOME_TITLE`, `HOME_DESCRIPTION`, `HOME_KEYWORDS`) | `SoftwareApplication`, `WebSite`, `FAQPage`, `HowTo`, `Speakable` |
| `/features` | Yes | Yes | Preserved | `WebPage`, `ItemList` |
| `/pricing` | Yes | Yes | Preserved | `Product`, `FAQPage` |
| `/about` | Yes | Yes | Preserved | `Person` microdata + Organization in layout |
| `/blog` | Yes | Yes | Preserved | `Blog`, `ItemList` |
| `/blog/[slug]` (12 MDX posts) | Yes | Yes (SSG) | Preserved (`type: "article"`, `publishedTime`, `tags`) | `BlogPosting`, `BreadcrumbList` |
| `/contact` | Yes | Yes | Preserved | Layout `Organization` |
| `/downloads` | Yes | Yes | Preserved (+ `buildmole-verification`) | `WebPage` |
| `/changelog` | Yes | Yes | Preserved | `WebPage` |
| `/learn` | Yes | Yes | Preserved | Layout `Organization` |
| `/learn/[slug]` (16 guides incl. `/learn/best-json-viewer`) | Yes | Yes (SSG) | Preserved | `Article`, `FAQPage`, `BreadcrumbList`, `HowTo`, `ItemList` |
| `/glossary` | Yes | Yes | Preserved | `DefinedTermSet`, `WebPage` |
| `/privacy` | Yes | Yes | Preserved | Layout `Organization` |
| `/terms` | Yes | Yes | Preserved | Layout `Organization` |
| `/disclaimer` | Yes | Yes | Preserved | Layout `Organization` |
| `/refund-policy` | Yes | Yes | Preserved | Layout `Organization` |
| `/cancellation-policy` | Yes | Yes | Preserved | Layout `Organization` |
| `/json-viewer` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/json-formatter` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/json-validator` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/json-diff` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/jsonpath-query` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/jq-playground` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/json-schema-validator` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/json-type-generator` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/ai-json-fixer` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/jwt-decoder` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/webhook-tester` | Yes | Yes | Preserved | `SoftwareApplication`, `HowTo`, `FAQPage`, `ItemList`, `BreadcrumbList` |
| `/api/contact` | Yes | Yes | Excluded from robots/sitemap | N/A |

## 2. Redirects & Rewrites (`next.config.ts` & `vercel.json`)

| Source | Condition | Destination | Status | Preserved |
| --- | --- | --- | --- | --- |
| `/`, `/download`, `/download/`, `/downloads`, `/downloads/` | `host: downloads.bracketview.in` | `https://bracketview.in/downloads` | 302 | Yes |
| `/download`, `/download/` | — | `/downloads` | 308 (permanent) | Yes |
| `/index.html`, `/index.php`, `/index.htm` | — | `/` | 308 (permanent) | Yes |
| `/jsonpath`, `/jsonpath/` | — | `/jsonpath-query` | 308 (permanent) | Yes |
| `/json-to-typescript`, `/json-to-typescript/` | — | `/json-type-generator` | 308 (permanent) | Yes |
| `/security.txt` (rewrite) | — | `/.well-known/security.txt` | Rewrite | Yes |

## 3. Technical SEO & Assets

- `public/sitemap.xml` — Generated via `next-sitemap` on `pnpm build` with identical priorities and changefreqs.
- `public/robots.txt` — Generated via `next-sitemap` (`Allow: /`, `Disallow: /api/`, `Sitemap`, `# LLM product summary`).
- `public/llms.txt`, `public/ads.txt`, `public/BingSiteAuth.xml`, `public/.well-known/*` — Preserved verbatim.
- `og-image.webp`, `logo.webp`, `favicon.ico`, `apple-icon.png` — Preserved with explicit `width`/`height` on all `next/image` instances.
- Security headers & CSP — Preserved in `next.config.ts` and `vercel.json`.
- GTM (`GTM-5VQNRLQV`), `homepage_view` event, Vercel Analytics, Speed Insights, and AdSense bounded placements — Preserved.
