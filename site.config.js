/**
 * Tarteeb landing — single source of truth for links and owner details.
 *
 * Change values here, then update the same values in:
 *   - index.html  (canonical, Open Graph, Twitter, footer text)
 *   - sitemap.xml (SITE_URL)
 *   - robots.txt  (SITE_URL)
 * `scripts/sync-meta.mjs` can do that for you, but the site deploys fine
 * without running anything.
 */

// The app. Every "Open Tarteeb" link on this page uses this constant.
export const APP_URL = 'https://thetarteeb.vercel.app'

// Canonical public URL of THIS landing page. PLACEHOLDER — replace before launch.
export const SITE_URL = 'https://tarteeb.example.com'

// Owner details. PLACEHOLDERS — replace before launch.
export const AUTHOR_NAME = 'Your Name'
export const AUTHOR_URL = 'https://example.com/your-profile'
export const CONTACT_URL = 'mailto:hello@example.com'

// Leave empty to hide the GitHub link everywhere.
export const GITHUB_URL = ''

// Shown in the footer as "Last updated".
export const LAST_UPDATED = '13 December 2026'
export const LAST_UPDATED_ISO = '2026-12-13'

// Optional. Paste a Cloudflare Web Analytics token to enable the cookieless
// beacon. Empty string = no analytics and no third-party requests at all.
export const CLOUDFLARE_ANALYTICS_TOKEN = ''
