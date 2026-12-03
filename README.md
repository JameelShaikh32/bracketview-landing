# BracketView Marketing Site (`bracketview-site`)

Minimalist editorial rebuild of the BracketView marketing site (`https://bracketview.in`), built with Next.js 16.4.5 (App Router), React 19, TypeScript (strict), and Tailwind CSS v4.

The workspace application (`https://app.bracketview.in`) remains a separate deployment and can consume the standalone design tokens from [`styles/tokens.css`](./styles/tokens.css).

## Stack

- **Framework**: Next.js `16.4.5` (App Router, Turbopack)
- **React**: `19.2.4`
- **Styling**: Tailwind CSS v4 with class-based dark mode (`.dark` on `<html>`) driven by CSS custom properties
- **Typography**: `Anybody` (headings), `Commissioner` (body/UI), `JetBrains Mono` (code, JSON preview, eyebrows) via `next/font/google`
- **Content**: MDX blog posts (`next-mdx-remote` + `gray-matter`) and typed data modules in `src/app/data/`
- **SEO & Analytics**: Next.js Metadata API, JSON-LD structured data, `next-sitemap`, Google Tag Manager (`GTM-5VQNRLQV`), Vercel Analytics & Speed Insights

## Setup

Requires Node.js `>=20` and `pnpm`.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Start Next.js development server |
| `pnpm build` | Build production bundle and generate `public/sitemap.xml` + `public/robots.txt` |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint (`eslint-config-next/core-web-vitals` + TypeScript rules) |
| `pnpm typecheck` | Run `tsc --noEmit` |

## Environment Variables

See [`.env.example`](./.env.example) for the complete list:

- `NEXT_PUBLIC_SITE_URL` — Canonical site URL (default: `https://bracketview.in`)
- `NEXT_PUBLIC_GTM_ID` — Google Tag Manager container ID (defaults to `GTM-5VQNRLQV`)
- `NEXT_PUBLIC_GA_ID` — Optional Google Analytics measurement ID
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Google Search Console verification token
- `NEXT_PUBLIC_ADSENSE_CLIENT_ID`, `NEXT_PUBLIC_ADSENSE_SLOT`, `NEXT_PUBLIC_ADSENSE_SLOT_BLOG`, `NEXT_PUBLIC_ADSENSE_SLOT_CONTENT` — Optional AdSense configuration for marketing pages (the workspace app remains ad-free)
- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_INBOX` — SMTP credentials for `/api/contact`

## Shared Design Tokens

[`styles/tokens.css`](./styles/tokens.css) is standalone and has zero framework dependencies. To adopt the same theme in `app.bracketview.in`, import `styles/tokens.css` before Tailwind or app stylesheets and toggle `.dark` on `<html>`.

## Documentation

- [`DESIGN.md`](./DESIGN.md) — Typography scale, spacing, radii, component usage, and motion rules.
- [`SEO_PARITY_CHECKLIST.md`](./SEO_PARITY_CHECKLIST.md) — Route, redirect, metadata, and structured data parity checklist.
