# Asset Inventory

Complete inventory of supplied source assets audited from `D:\AHMED NAGDY ASSETS` and `scratch\`, mapped to their web-optimized outputs in `public/`.

## Brand Assets (`D:\AHMED NAGDY ASSETS\BRAND`)

| Source File | Original Spec | Web Output | Notes |
| --- | --- | --- | --- |
| `1701901951359.png` | 4943×4774 RGBA transparent | `public/brand/an-logo.png` (431×512), `src/app/icon.png` (512×512), `src/app/apple-icon.png` (180×180), `src/app/favicon.ico` | Exact original proportions preserved |
| `صورتي.png` | Studio portrait PNG | `public/brand/ahmed-portrait.webp`, `public/brand/ahmed-portrait.jpg` (768×1239), `public/brand/og-image.jpg` (1200×630) | Used on Home, About, and Open Graph previews |

## Video Projects Summary (44 Raw Files · ~1.16 GB → 36 Curated Web MP4s · 69.01 MB)

| Portfolio Project Slug | Source Folder | Raw Files | Curated Web Clips | Aspect | Master Notes |
| --- | --- | --- | --- | --- | --- |
| `al-fursan-al-arab` | `AL-FURSAN-AL-ARAB` | 4 | 4 | 9:16 | Full reels encoded (`alfursan-01`..`04`) |
| `mashhour-eye-center` | `MASHHOUR-EYE-CENTER` | 14 | 8 | 9:16 | 3 motion offers, 3 ads, Founding Day, 35s overview clip (`mashhour-*`) |
| `events-and-corporate-promos` | `Event & Promo` | 5 | 5 | 16:9 | 35s widescreen highlight clips for fast web playback (Jazan 2026, Singapore, Al-Mutawiroon, Opening Ceremony, Wahaj Al-Mas) |
| `motion-and-campaigns` | `OTHER-PROJECTS` | 6 | 6 | 9:16 | Full reels encoded (Customs & Freight, Saudi Flag Day 2026, Start Your Company, Property Management MG, Eid Al-Adha 2026, 6 Months Recap) |
| `hexol` | `HEXOL` | 1 | 1 | 9:16 | Full Saudi National Day reel (`hexol-national-day`) |
| `next-day-food` | `Next Day Food` | 7 | 6 | 9:16 | 6 unique reels (`رقم 2.mp4` superseded by `رقم 2 نسخة 2.mp4`) |
| `dr-miad-al-anazi` | `د. ميعاد العنزي` | 5 | 5 | 9:16 | 35s preview clips from 60s–83s medical reels (`drmiad-01`..`05`) |
| `showreel-2026` | `scratch/Ahmed_Nagdy_Showreel/exports` | 1 | 1 | 9:16 | Official 44s 2026 Selected Works Showreel (`showreel-2026`) |

## Additional / Unmatched Items Noted

1. **Bayariq Al-Nahda Reel** (`scratch/bayariq-al-nahda-reel/out/Bayariq_AlNahda_Reel.mp4`, 1080×1920, 28s): Alternate branded version matching `OTHER-PROJECTS/ريل تأسيس شركتك.mp4`. Not duplicated on the site.
2. **Mashhour Eye Center extra 6 reels** (`رقم 09.mp4`, `رقم 1.mp4`, `رقم 2.mp4`, `رقم 8 تصحيح نظر.mp4`, `رقم 9.mp4`, `يوم التأسيس مياه بيضاء.mp4`): Retained in `D:\AHMED NAGDY ASSETS\MASHHOUR-EYE-CENTER` and accurately reflected in the `14 assets` count; can be added anytime.
3. **TOKTOKLY Video**: Mentioned in the creative brief as a potential SaaS explainer project, **no exported video file** was found inside `D:\AHMED NAGDY ASSETS` (only app source exists in `scratch/toktokly`). No placeholder/fake case study was invented on the live site. Supply a final MP4/Vimeo link if you want it added.

## Production Media Hosting Recommendation

All 36 optimized web videos total **69.01 MB** and work directly from `/public/media/videos/` locally and on static/Vercel hosts. For optimal global streaming and full-length HD masters (especially for the 16:9 Event & Corporate films up to 7 min 25 s):

- **Option A — Cloudflare R2 (recommended)**: Upload `public/media/videos/*.mp4` (or full-length 1080p encodes) to an R2 bucket with a custom domain (e.g. `https://media.ahmednagdy.online`), then set `NEXT_PUBLIC_VIDEO_BASE_URL=https://media.ahmednagdy.online`.
- **Option B — Vimeo**: Upload full-length masters to Vimeo and add `vimeoId: "YOUR_ID"` to any video object in `src/lib/data/projects.ts` — the `VideoPlayer` component automatically renders the Vimeo iframe embed.
