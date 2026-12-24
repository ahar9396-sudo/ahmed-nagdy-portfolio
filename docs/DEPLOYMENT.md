# Deployment Guide — ahmednagdy.online

This project is a Next.js 15 App Router application ready for production deployment on **Vercel** (recommended) or any Node.js hosting platform.

## 1. Prerequisites

- GitHub / GitLab / Bitbucket repository containing this project.
- Vercel account connected to the repository.
- Domain `ahmednagdy.online` DNS access (do **not** modify DNS until ready).
- Resend account (`https://resend.com`) for live contact form delivery.

## 2. Environment Variables

Configure these in **Vercel → Project Settings → Environment Variables** (see `.env.example`):

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://ahmednagdy.online` |
| `RESEND_API_KEY` | For live form | API key from Resend dashboard |
| `CONTACT_TO_EMAIL` | For live form | Inbox where inquiries should arrive |
| `CONTACT_FROM_EMAIL` | For live form | Verified sender address (e.g. `portfolio@ahmednagdy.online`) |
| `NEXT_PUBLIC_VIDEO_BASE_URL` | Optional | External CDN base URL (e.g. Cloudflare R2 `https://media.ahmednagdy.online`) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Public email shown on Contact page & Footer |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Optional | Verified WhatsApp number |
| `NEXT_PUBLIC_INSTAGRAM_URL` | Optional | Verified Instagram URL |
| `NEXT_PUBLIC_LINKEDIN_URL` | Optional | Verified LinkedIn URL |
| `NEXT_PUBLIC_BEHANCE_URL` | Optional | Verified Behance URL |
| `NEXT_PUBLIC_VIMEO_URL` | Optional | Verified Vimeo URL |
| `NEXT_PUBLIC_YOUTUBE_URL` | Optional | Verified YouTube URL |
| `NEXT_PUBLIC_X_URL` | Optional | Verified X URL |

> Empty social/contact variables are automatically hidden in the UI so no placeholder or unverified links are ever shown.

## 3. Deploy to Vercel

1. Push the project folder to a Git repository.
2. Import the repository in Vercel (`Framework Preset: Next.js`).
3. Leave Build Command as `npm run build` and Output Directory default.
4. Add the environment variables above.
5. Click **Deploy**.

## 4. Custom Domain & DNS (`ahmednagdy.online`)

In Vercel → **Project Settings → Domains**, add:
- `ahmednagdy.online` (primary)
- `www.ahmednagdy.online` (redirect to apex)

Add the exact DNS records Vercel displays at your registrar:
- **Apex (`@`)**: `A` record → `76.76.21.21` *(verify exact value shown by Vercel)*
- **`www`**: `CNAME` record → `cname.vercel-dns.com` *(verify exact value shown by Vercel)*

Vercel automatically provisions HTTPS (Let's Encrypt TLS).

## 5. Contact Form Activation (Resend)

1. Verify `ahmednagdy.online` in Resend (**Domains → Add Domain**), adding the provided SPF/DKIM DNS records.
2. Generate an API key with sending permission.
3. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in Vercel, then redeploy.
4. Submit a test inquiry from `/contact` and confirm arrival.

## 6. Post-Deployment Verification Checklist

- [ ] `https://ahmednagdy.online` loads over HTTPS with valid certificate
- [ ] `www.ahmednagdy.online` redirects to apex
- [ ] Language switch EN (LTR) ↔ AR (RTL) works across all pages and persists on reload
- [ ] All 8 project case studies and videos play cleanly on desktop & mobile
- [ ] `/sitemap.xml` and `/robots.txt` return `200 OK`
- [ ] Open Graph preview renders `og-image.jpg` properly on LinkedIn / WhatsApp / X
- [ ] Contact form delivers a live test email
- [ ] Custom `/404` page renders correctly for missing routes
- [ ] Lighthouse mobile & desktop audits reviewed
