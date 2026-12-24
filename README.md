# Ahmed Nagdy — Personal Portfolio

Bilingual (English LTR / Arabic RTL) portfolio website for **Ahmed Nagdy**, Video Editor & Motion Graphics Designer (`https://ahmednagdy.online`).

## Highlights

- **Bilingual EN / AR Architecture**: Full translation across every section, case study, form, validation message, and 404 page with proper LTR/RTL layout switching, `Space Grotesk` (EN), `IBM Plex Sans Arabic` (AR), and `JetBrains Mono` technical metadata.
- **CINEMATIC + TECH Design System**: Dark editorial palette (`#080B12`, `#101827`, `#2563EB`, `#60A5FA`), original transparent `AN` monogram preserved at exact proportions, custom favicons, and Open Graph image.
- **Motion System**: GSAP + ScrollTrigger reveals, clip-path entrances, Lenis smooth scrolling (desktop), magnetic CTAs, lightweight parallax ambient grid canvas, custom desktop cursor, fast branded preloader, and full `prefers-reduced-motion` support.
- **Real Supplied Media**: 36 web-optimized H.264 `+faststart` videos (69 MB total, down from 1.05 GB raw masters) and 36 crisp poster images across 8 real case study collections.
- **SEO & Accessibility**: Metadata, Open Graph, Twitter cards, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`, canonical URLs, custom 404 page, and accessible semantic markup.
- **Secure Contact API**: Zod validation, honeypot spam protection, per-IP rate limiting, and Resend email delivery integration via `/api/contact`.

## Pages

| Route | Description |
| --- | --- |
| `/` | Home (Preloader, Hero + 2026 Showreel, About, Selected Projects, Services, Workflow, Experience & Toolkit, Contact CTA, Footer) |
| `/about` | Full profile, portrait, creative philosophy, approach, skills, experience timeline & toolkit |
| `/projects` | Filterable project archive (All, Commercial & Automotive, Medical & Healthcare, Events & Corporate, Motion Graphics, Food & Social) |
| `/projects/[slug]` | Dedicated case study page with interactive multi-clip video player, overview, direction, process, deliverables & related work |
| `/contact` | Validated bilingual contact form & verified channels |
| `/api/contact` | Server-side POST handler with Resend integration |

## Local Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Visit `http://localhost:3000`.

## Scripts

```bash
npm run dev        # Development server
npm run typecheck  # TypeScript check
npm run lint       # ESLint check
npm run build      # Production build
npm run start      # Start production server
```

## Documentation

- [Asset Inventory](docs/ASSET_INVENTORY.md)
- [Deployment & DNS Guide](docs/DEPLOYMENT.md)
- [Pre-Deployment & Preview Checklist](docs/PRE_DEPLOYMENT_CHECKLIST.md)

## Vercel & Media Notes

- `vercel.json` sets immutable caching for `/media/*`, stale-while-revalidate caching for `/brand/*`, and security headers.
- All 36 web-optimized MP4s total `69.01 MB` (max single file: `4.92 MB`), well inside GitHub and Vercel limits.
- Optional external CDN support is built in via `NEXT_PUBLIC_VIDEO_BASE_URL`, and Vimeo embeds are supported per video via `vimeoId`.
- The `/api/contact` route requires `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in environment variables; until configured it returns an honest `503 unconfigured` response.
