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

// Canonical public URL of THIS landing page.
export const SITE_URL = 'https://tarteeb-landing-saifahmad-crypto.vercel.app'

// Owner details.
export const AUTHOR_NAME = 'Saif Ahmad'
export const AUTHOR_URL = 'https://saifahmad-portfolio.vercel.app'
export const GITHUB_URL = 'https://github.com/Saifahmad-crypto'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/saif-ahmad-tech'
export const INSTAGRAM_URL = 'https://www.instagram.com/saif_4hmad'

// Contact email, split so the full address never appears in the HTML
// source. assets/js/site.js joins the parts and builds the mailto link
// after load. Leave the array empty to hide the email contact link.
export const CONTACT_EMAIL_PARTS = ['saif4ahmad30', 'gmail.com']

// Shown in the footer as "Last updated".
export const LAST_UPDATED = '14 December 2026'
export const LAST_UPDATED_ISO = '2026-12-14'

// Optional. Paste a Cloudflare Web Analytics token to enable the cookieless
// beacon. Empty string = no analytics and no third-party requests at all.
export const CLOUDFLARE_ANALYTICS_TOKEN = ''
