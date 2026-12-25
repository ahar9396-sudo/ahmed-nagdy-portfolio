# Ahmed Nagdy — Personal Portfolio

Bilingual (English LTR / Arabic RTL) portfolio website for **Ahmed Nagdy**, Video Editor & Motion Graphics Designer (`https://ahmednagdy.online`).

## Highlights

- **Bilingual EN / AR Architecture**: Full translation across every section, case study, form, validation message, and 404 page with proper LTR/RTL layout switching, `Space Grotesk` (EN), `IBM Plex Sans Arabic` (AR), and `JetBrains Mono` technical metadata.
- **CINEMATIC + TECH Design System**: Dark editorial palette (`#080B12`, `#101827`, `#2563EB`, `#60A5FA`), original transparent `AN` monogram preserved at exact proportions, custom favicons, and Open Graph image.
- **Motion System**: GSAP + ScrollTrigger reveals, clip-path entrances, Lenis smooth scrolling (desktop), magnetic CTAs, lightweight parallax ambient grid canvas, custom desktop cursor, fast branded preloader, and full `prefers-reduced-motion` support.
- **Real Supplied Media**: 36 web-optimized H.264 `+faststart` videos (69 MB total, down from 1.05 GB raw masters) and 36 crisp poster images across 8 real case study collections.
- **SEO & Accessibility**: Metadata, Open Graph, Twitter cards, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`, canonical URLs, custom 404 page, and accessible semantic markup.
- **WhatsApp-Direct Contact Form**: Client-side validated bilingual (EN / AR) inquiry form with hidden honeypot spam protection that composes a structured multiline message encoded via `encodeURIComponent()` and opens `https://wa.me/201032521980` in a new tab (with a direct fallback link and honest notice that the message is ready to send inside WhatsApp, not sent automatically).

## Pages

| Route | Description |
| --- | --- |
| `/` | Home (Preloader, Hero + 2026 Showreel, About, Selected Projects, Services, Workflow, Experience & Toolkit, Contact CTA, Footer) |
| `/about` | Full profile, portrait, creative philosophy, approach, skills, experience timeline & toolkit |
| `/projects` | Filterable project archive (All, Commercial & Automotive, Medical & Healthcare, Events & Corporate, Motion Graphics, Food & Social) |
| `/projects/[slug]` | Dedicated case study page with interactive multi-clip video player, overview, direction, process, deliverables & related work |
| `/contact` | Validated bilingual WhatsApp-direct contact form & verified contact details |

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit `http://localhost:3000`.

## Scripts

```bash
npm run dev         # Local Next.js development server
npm run typecheck   # TypeScript check
npm run lint        # ESLint check
npm run build       # Standard Next.js production build (Vercel-compatible)
npm run start       # Start Next.js production server

# Cloudflare Workers (OpenNext)
npm run build:cf    # Build Worker bundle & static assets into .open-next/
npm run preview     # Build & run local Cloudflare Workers preview (workerd)
npm run preview:cf  # Run local Workers preview without rebuilding
npm run deploy      # Build & deploy to Cloudflare Workers (when approved)
npm run upload      # Build & upload a Worker version without activating traffic
npm run cf-typegen  # Generate CloudflareEnv TypeScript types
```

## Documentation

- [Asset Inventory](docs/ASSET_INVENTORY.md)
- [Deployment & DNS Guide](docs/DEPLOYMENT.md)
- [Pre-Deployment & Preview Checklist](docs/PRE_DEPLOYMENT_CHECKLIST.md)

## Cloudflare Workers Notes

- Configured with `@opennextjs/cloudflare` (`1.21.2`) and `wrangler` (`4.177.0`) via `wrangler.jsonc`, `open-next.config.ts`, and `public/_headers`.
- Uses `nodejs_compat` + `global_fetch_strictly_public` (`compatibility_date: 2026-11-10`).
- Local secrets belong in `.dev.vars` (see `.dev.vars.example`); production secrets should be added via `wrangler secret put <NAME>`.
- Existing `vercel.json` is preserved for dual-platform compatibility.

## Vercel & Media Notes

- `vercel.json` sets immutable caching for `/media/*`, stale-while-revalidate caching for `/brand/*`, and security headers.
- All 36 web-optimized MP4s total `69.01 MB` (max single file: `4.92 MB`), well inside GitHub and Vercel limits.
- Optional external CDN support is built in via `NEXT_PUBLIC_VIDEO_BASE_URL`, and Vimeo embeds are supported per video via `vimeoId`.
- The contact form works client-side via WhatsApp (`https://wa.me/201032521980`) with no email API credentials, secrets, or server-side contact route required.
