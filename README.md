# Tarteeb landing page

A small, static landing page for **Tarteeb-e-Sukoon**, the private daily planner
for students. Plain HTML, CSS and a little vanilla JavaScript. No framework, no
build step, no third-party requests by default.

The app itself lives in a separate repository/project:
<https://thetarteeb.vercel.app>

---

## Run locally

Any static server works:

```bash
python -m http.server 4173
# or
npx serve .
```

Then open <http://localhost:4173>.

There is no `npm install` needed to view or deploy the site.

---

## One config file

All links and owner details live at the top of [`site.config.js`](site.config.js).

| Constant | What it does | Current value |
| --- | --- | --- |
| `APP_URL` | Every “Open Tarteeb” link | `https://thetarteeb.vercel.app` |
| `SITE_URL` | Canonical URL of this page | `https://tarteeb.example.com` **(placeholder)** |
| `AUTHOR_NAME` | Footer credit | `Your Name` **(placeholder)** |
| `AUTHOR_URL` | Author link | `https://example.com/your-profile` **(placeholder)** |
| `CONTACT_URL` | Contact link | `mailto:hello@example.com` **(placeholder)** |
| `GITHUB_URL` | Footer GitHub link; hidden when empty | empty |
| `LAST_UPDATED` / `LAST_UPDATED_ISO` | Footer date | `13 December 2026` |
| `CLOUDFLARE_ANALYTICS_TOKEN` | Optional cookieless analytics | empty |

JavaScript applies the links at runtime. Links marked `data-demo-link` (hero,
install section and FAQ) are built as `APP_URL + '/?demo=1'`, which opens the
app's sample-data mode in the same tab. The static HTML also contains the same
values so links work with JavaScript disabled. When you change a constant, run
the optional helper to update the `<head>` tags, footer, sitemap and robots file:

```bash
npm run sync-meta
```

This is a convenience only — the committed site is already valid.

---

## Assets to add

### Screenshots

Put them in `assets/screens/`. The page expects a 9:19.5 portrait ratio and
renders a neutral placeholder when a file is missing.

| File | Used in |
| --- | --- |
| `home-light.webp` / `today3-dark.webp` | Brain dump and Today’s 3 (light / dark) |
| `focus-light.webp` / `focus-dark.webp` | Focus, sounds and metronome |
| `academics-light.webp` / `academics-dark.webp` | Academics |
| `timeline-light.webp` / `timeline-dark.webp` | Timeline and calendar |
| `habits-light.webp` / `habits-dark.webp` | Habits, insights and money |
| `namaz-light.webp` / `namaz-dark.webp` | Prayer and Ramadan tools |

Each block uses a `<picture>` element with explicit light and dark sources and
falls back to the other theme once if the first file is missing. The files
currently in the folder are neutral generated placeholders (“Screenshot coming
soon”) so the page is complete and has no broken requests. Replace them with
real WebP or AVIF captures, roughly 720 × 1560 px, compressed.

### Icons

Replace the generated placeholders in `assets/icons/` with the real set:

- `favicon.ico`
- `favicon-32.png`
- `apple-touch-icon.png` (180 × 180)
- `icon-192.png`
- `icon-512.png`

They are referenced from `<head>`.

### Open Graph image

`og-image.png` (1200 × 630) is committed. To regenerate after changing the title
or the desk artwork:

```bash
npm i -D playwright
npx playwright install chromium
npm run og
```

The script is optional; the site never runs it at build time.

---

## Deploy as its own Vercel project

1. Push this folder to its own Git repository (or import the folder as the
   project root in Vercel).
2. In Vercel: **Add New → Project**, select the repository.
3. Framework preset: **Other**. Build command: **none**. Output directory: **.**
   (the repository root). `vercel.json` handles clean URLs and cache headers.
4. Deploy. No environment variables are required.
5. Add the production domain, then replace `SITE_URL` in `site.config.js` with
   the real URL and run `npm run sync-meta`.

### Custom domain: landing on `thetarteeb.com`, app on a subdomain

The app is a separate Vercel project and uses absolute asset paths, so the
cleanest setup is:

- **Landing:** `https://thetarteeb.com` → this project
- **App:** `https://app.thetarteeb.com` → the existing app project

Steps:

1. In the app’s Vercel project, add `app.thetarteeb.com` as a domain.
2. In this landing project, add `thetarteeb.com` (and `www`, redirecting to the
   apex if you prefer).
3. Update `APP_URL` in `site.config.js` to `https://app.thetarteeb.com`.
4. Update `SITE_URL` to `https://thetarteeb.com`.
5. Run `npm run sync-meta` and redeploy both projects.
6. Keep the old `thetarteeb.vercel.app` URL working or add a redirect.

Serving the app under a **path** such as `thetarteeb.com/app` is possible with a
Vercel rewrite, but the app would need a matching `base` path and its manifest
and service worker scope would have to move too. A subdomain avoids that work.

---

## Privacy

- No cookies, no analytics and no third-party requests by default.
- Set `CLOUDFLARE_ANALYTICS_TOKEN` to enable Cloudflare’s cookieless beacon. It
  is the only optional third-party request; leave the token empty to disable it.
- The page does not store anything in `localStorage` or `sessionStorage`.
- Content Security Policy and security headers live in `vercel.json`.

## Performance notes

Verified on a local static server (mobile Lighthouse, Chrome, no compression
headers; Vercel adds Brotli and cache headers):

| Category | Score |
| --- | --- |
| Performance | 100 |
| Accessibility | 100 |
| Best Practices | 100 |
| SEO | 100 |

FCP 1.2 s · LCP 1.7 s · CLS 0 · TBT 0 ms. Re-run after deployment; network
conditions and the final screenshots will change the numbers slightly.

The page is designed to stay small:

- Self-hosted fonts, subset to the characters used on the page.
- One CSS file, one small ES module, inline SVG icons and no icon font.
- The desk illustration is inline; screenshots are lazy-loaded with fixed
  dimensions.
- HTML + CSS + JS + fonts: **94.1 KB raw / 48.8 KB gzip** (screenshots and icons
  excluded).

If you add a lot of copy, re-subset the fonts (or accept a larger download).
`scripts/` contains no required build step.

## Accessibility

- Skip link, semantic landmarks, one `h1`, labelled sections.
- Desk objects are keyboard-focusable buttons; hover/focus shows a name,
  activation jumps to the section. Plain anchor shortcuts are provided too.
- Install tabs follow the ARIA tabs pattern with arrow/Home/End keys.
- FAQ uses native `<details>`.
- Visible focus rings, 44 px tap targets, AA contrast.
- Motion is limited to transform/opacity and disabled under
  `prefers-reduced-motion`.

## Files

```
index.html                 page + inline desk illustration
site.config.js             all links and owner details
vercel.json                clean URLs, cache and security headers
robots.txt, sitemap.xml    SEO
og-image.png               1200x630 social image
assets/css/site.css        the whole design system
assets/js/site.js          links, desk, tabs, image fallback, optional analytics
assets/fonts/              subset DM Sans + Fraunces woff2
assets/desk.svg            source illustration (also inlined in index.html)
assets/screens/            screenshots
assets/icons/              favicons / app icons
scripts/                   optional sync + OG helpers
```
