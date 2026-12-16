# portfolio_Goniper

[![CI](https://github.com/Goncodex911/portfolio_Goniper/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Goncodex911/portfolio_Goniper/actions/workflows/ci.yml)

Portfolio of **Nguyễn Lương Hiếu Thuận (Gon)**, a Full-stack, Mobile and AI developer.

**Live:** https://portfolio-goniper.vercel.app · **CV (PDF):** [English](https://portfolio-goniper.vercel.app/en/cv.pdf) · [Tiếng Việt](https://portfolio-goniper.vercel.app/vi/cv.pdf)

![Portfolio preview](https://portfolio-goniper.vercel.app/en/opengraph-image)

## What it is

A game-like portfolio where you walk a low-poly 3D island and every zone is part of the CV. The 3D world is in progress; the **Quick View** already shows the whole CV on one page, in English and Vietnamese.

- **Quick View** — profile, experience, education, projects (filter by Fullstack / Mobile / AI, details dialog), skills, languages, certificates, awards
- **Download CV** on every page — a PDF generated at build time from the same data as the site
- Dark / light mode that follows the system, with no flash on load
- SEO: localized metadata, `hreflang`, Person JSON-LD, Open Graph image, sitemap
- Lighthouse ≥ 90 on Performance, Accessibility, Best Practices and SEO
- Runs entirely on free tiers: static pages, no always-on server

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript (strict) · Tailwind CSS 4 · shadcn/ui · Zod · `@react-pdf/renderer` · pnpm + Turborepo · Vitest · Playwright · GitHub Actions · Vercel

## Structure

```
apps/web            Next.js site: Quick View, CV PDF route, (later) 3D world, CMS and API
packages/shared     Zod schema, CV seed data, i18n dictionaries, formatting and SEO helpers
packages/config     Shared TypeScript, ESLint and Prettier config
docs/               Architecture, epics and stories
```

All CV content lives in `packages/shared` and is validated by the schema; components never hard-code it.

## Run locally

Requires Node 22+ and pnpm 10 (`corepack enable`).

```bash
pnpm install
pnpm dev                 # http://localhost:3000
pnpm lint && pnpm typecheck && pnpm test
pnpm build
pnpm test:e2e            # builds, then runs Playwright (run `pnpm --filter web exec playwright install chromium` once)
```

No environment variables are needed. `NEXT_PUBLIC_SITE_URL` sets the canonical domain; on Vercel it falls back to the production URL.

## Credits

Third-party assets and their licenses: [CREDITS.md](CREDITS.md).
