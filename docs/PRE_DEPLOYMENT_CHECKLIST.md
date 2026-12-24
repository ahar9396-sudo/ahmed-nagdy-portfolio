# Pre-Deployment & First Preview Checklist — `ahmednagdy.online`

> No production deployment or DNS changes are executed automatically. Follow these steps in order when you approve launch.

## 1. GitHub Repository Setup

- [ ] Confirm Git repo is clean (`git status` shows no secrets, `.env.local`, or `node_modules`)
- [ ] Verify `.env.example` is tracked and all `.env` / `.env.*` files are ignored
- [ ] Verify all 76 files inside `public/` (71.48 MB total; largest single file `other-freight.mp4` at 4.92 MB) are tracked
- [ ] Create a new **empty** private or public repository on GitHub (do **not** initialize with README/license so history pushes cleanly)
- [ ] Add remote & push:
  ```bash
  git remote add origin https://github.com/<YOUR_USERNAME>/ahmed-nagdy-portfolio.git
  git push -u origin main
  ```

## 2. First Vercel **Preview** Deployment (Safe — Does Not Touch `ahmednagdy.online`)

- [ ] Sign in to [vercel.com](https://vercel.com) → **Add New → Project**
- [ ] Import your `ahmed-nagdy-portfolio` GitHub repository
- [ ] Verify auto-detected settings:
  - **Framework Preset**: `Next.js`
  - **Build Command**: `npm run build`
  - **Output Directory**: default (`.next`)
  - **Node.js Version**: `20.x` or `22.x` (`engines.node >= 20.0.0`)
- [ ] Add initial **Preview** environment variables (leave unverified social URLs empty):
  - `NEXT_PUBLIC_SITE_URL` = *(your Preview URL `https://<project>-<hash>.vercel.app`, or leave blank until custom domain is ready)*
- [ ] Do **NOT** attach `ahmednagdy.online` yet
- [ ] Click **Deploy** and open the generated `.vercel.app` Preview URL
- [ ] Verify on the Preview URL:
  - Home, About, Projects, all 8 `/projects/[slug]` case studies, Contact, `/robots.txt`, `/sitemap.xml`, and custom 404
  - EN (LTR) ↔ AR (RTL) switching & cookie persistence on reload
  - Hero showreel + case study video playback + muted desktop hover preview
  - Mobile (`390px` / `360px`), tablet (`768px`), and desktop (`1280px` / `1440px`)

## 3. Resend Email Delivery (Contact Form)

- [ ] Create/sign in at [resend.com](https://resend.com)
- [ ] Add domain `ahmednagdy.online` under **Domains**
- [ ] Add the SPF / DKIM DNS records shown by Resend at your DNS provider *(when ready)*
- [ ] Create an API key with sending access
- [ ] Add to Vercel **Environment Variables** (Preview & Production):
  - `RESEND_API_KEY` = *(your key)*
  - `CONTACT_TO_EMAIL` = *(inbox receiving inquiries)*
  - `CONTACT_FROM_EMAIL` = `portfolio@ahmednagdy.online` *(verified sender)*
- [ ] Redeploy and send one live test message from `/contact`

## 4. Custom Domain, WWW Redirect & HTTPS (`ahmednagdy.online`)

*(Only perform when explicitly ready to go live on the domain.)*

- [ ] In Vercel → **Project Settings → Domains**, add:
  - `ahmednagdy.online` (Primary)
  - `www.ahmednagdy.online` (Redirect to `ahmednagdy.online`)
- [ ] Update DNS at your domain registrar using the **exact values Vercel displays**:
  - Apex `@` → `A` record pointing to Vercel's IP (typically `76.76.21.21` — confirm in Vercel dashboard)
  - `www` → `CNAME` record pointing to `cname.vercel-dns.com` (confirm in Vercel dashboard)
- [ ] Wait for DNS propagation & confirm Vercel shows **Valid Configuration** + active SSL/TLS certificate (automatic HTTPS)
- [ ] Set `NEXT_PUBLIC_SITE_URL=https://ahmednagdy.online` in Vercel **Production** environment variables
- [ ] Trigger Production deployment

## 5. Optional Post-Launch Enhancements

- [ ] Add verified social/contact env vars (`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_VIMEO_URL`)
- [ ] Upload full-length HD Event & Corporate master films to Vimeo (add `vimeoId` in `src/lib/data/projects.ts`) or Cloudflare R2 (`NEXT_PUBLIC_VIDEO_BASE_URL`)
- [ ] Run Lighthouse Desktop & Mobile audit on `https://ahmednagdy.online`
- [ ] Submit `https://ahmednagdy.online/sitemap.xml` to Google Search Console
