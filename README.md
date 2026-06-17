# VSWOT Digital Marketing Services — Website

A premium, fast, SEO-optimized marketing site built with Next.js 15 (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production Build

```bash
npm run build
npm start
```

Deploy directly to **Vercel** (recommended — zero config) or any Node.js host that supports Next.js 15.

> **Note on fonts:** This project uses `next/font/google` (Space Grotesk, Inter, JetBrains Mono), which downloads and self-hosts fonts automatically at build time. This requires outbound network access to `fonts.googleapis.com`/`fonts.gstatic.com` during `npm run build`. Any normal hosting environment (Vercel, Netlify, your own CI) has this access — it only fails in network-locked sandboxes.

## Project Structure

```
src/
  app/                  Routes (App Router) — one folder per page
    services/[slug]/    Dynamic service detail pages (8 services)
    blog/[slug]/        Dynamic blog post pages
    blog/category/[category]/  Blog category filter pages
    sitemap.ts          Auto-generated XML sitemap
    robots.ts           robots.txt
  components/
    layout/             Header, Footer
    sections/home/      Homepage section components
    shared/             Reusable widgets (forms, breadcrumbs, FAQ accordion, theme)
    ui/                 Base primitives (Button, Container, SectionHeading)
  data/                 All site content lives here — see below
  lib/                  Schema.org JSON-LD builders, metadata helper, icon map, fonts
public/                 favicon, OG image, logo (generated placeholders — see below)
```

## Editing Content

Almost all copy and structured data lives in `src/data/`, fully typed:

- `siteConfig.ts` — company name, NAP (address/phone/email), social links, ratings
- `services.ts` — all 8 services: hero copy, stats, benefits, process, FAQs
- `industries.ts`, `testimonials.ts`, `caseStudies.ts`, `portfolioItems.ts`, `blogPosts.ts`
- `navigation.ts` — header/footer nav links and homepage FAQs

Update these files and the relevant pages (and sitemap) regenerate automatically — no component code changes needed for routine content edits.

## Replacing Placeholder Assets

`public/logo.png`, `public/favicon.ico`, `public/apple-touch-icon.png` and `public/og-image.jpg` are programmatically generated placeholders matching the brand palette. Swap them with your real logo/brand assets before launch — keep the same filenames or update the references in `src/app/layout.tsx` and `src/lib/schema.ts`.

## Deploying to GoDaddy (Static Hosting)

This project is configured for **static export** — `npm run build` produces a folder named `out/` containing plain HTML, CSS, and JS files with no Node.js server required. This is what makes it compatible with GoDaddy's standard shared hosting (cPanel), which only serves static files and PHP, not Node.js apps.

Steps:

1. On your computer, in the project folder, run:
   ```bash
   npm run build
   ```
   This creates a new `out/` folder containing the entire finished website.
2. Log in to GoDaddy → go to your hosting product → open **File Manager** (or connect via FTP).
3. Open the `public_html` folder (this is the web root GoDaddy serves your domain from). Delete any default/placeholder files already in there (like a default `index.html`).
4. Upload **everything inside** the `out/` folder (not the `out` folder itself — its *contents*) into `public_html`.
5. Visit your domain — the site should load exactly as it did locally.

A few notes specific to this setup:

- Every page exports as its own folder with an `index.html` inside (e.g. `/about/index.html`), so refreshing or directly visiting a sub-page like `yourdomain.com/about/` works correctly on static hosts.
- `sitemap.xml` and `robots.txt` are generated as real static files in `out/`, ready to submit to Google Search Console as-is.
- The contact form (`LeadForm`) currently simulates a successful submission with no backend — since static hosting can't run server code, you'll need a third-party form service (e.g. Formspree, Getform, Web3Forms) or a separate serverless function to actually receive submissions. Ask if you'd like help wiring one in.
- If you ever want to move to a host that runs Node.js directly (Vercel, Netlify, a VPS), you can remove `output: "export"` from `next.config.ts` to go back to a standard Next.js deployment — though for this fully-static site, it isn't required either way.



- [ ] Replace placeholder NAP details in `src/data/siteConfig.ts` with your real address, phone and hours
- [ ] Replace `public/logo.png`, `favicon.ico`, `apple-touch-icon.png`, `og-image.jpg` with real brand assets
- [ ] Connect `LeadForm` (`src/components/shared/LeadForm.tsx`) and homepage `ContactForm` submit handler to a real API route, CRM or email service (currently simulates a successful submission)
- [ ] Update `mapUrl` in `siteConfig.ts` and consider embedding a live Google Maps iframe on `/contact`
- [ ] Set the real production domain in `siteConfig.url` (used for canonical URLs, sitemap and JSON-LD)
- [ ] Add Google Search Console / Analytics / Tag Manager scripts
- [ ] Review and replace placeholder Privacy Policy / Terms links in the footer with real pages

## SEO & Schema

- Organization + LocalBusiness JSON-LD on every page (root layout)
- Service + FAQPage JSON-LD on each service detail page
- Article JSON-LD on each blog post
- BreadcrumbList JSON-LD on every inner page
- Review JSON-LD on the homepage testimonials section
- Auto-generated `sitemap.xml` and `robots.txt`

## Performance Notes

- Static generation (SSG) for all 35 routes — no server runtime needed for content pages
- `next/image`-ready config with AVIF/WebP formats
- Framer Motion used sparingly (hero entrance only) to protect bundle size
- Fonts self-hosted via `next/font` (no external font requests at runtime)
