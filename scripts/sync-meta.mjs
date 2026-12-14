/**
 * Optional helper: copy values from site.config.js into the static files.
 * This is NOT needed to deploy. The committed files are already correct.
 *
 * Usage: npm run sync-meta
 */
import { readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  APP_URL,
  SITE_URL,
  AUTHOR_NAME,
  AUTHOR_URL,
  GITHUB_URL,
  LINKEDIN_URL,
  INSTAGRAM_URL,
  LAST_UPDATED,
  LAST_UPDATED_ISO
} from '../site.config.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const site = SITE_URL.replace(/\/$/, '')
const app = APP_URL.replace(/\/$/, '')

let html = await readFile(join(root, 'index.html'), 'utf8')

html = html.replace(
  /(<link rel="canonical" href=")[^"]*(")/,
  `$1${site}/$2`
)
html = html.replace(
  /(<meta property="og:url" content=")[^"]*(")/,
  `$1${site}/$2`
)
html = html.replace(
  /(<meta property="og:image" content=")[^"]*(")/,
  `$1${site}/og-image.png$2`
)
html = html.replace(
  /(<meta name="twitter:image" content=")[^"]*(")/,
  `$1${site}/og-image.png$2`
)
html = html.replace(/https:\/\/thetarteeb\.vercel\.app/g, app)
html = html.replace(
  /(<script type="application\/ld\+json">[\s\S]*?"url":\s*")[^"]*(")/,
  `$1${app}$2`
)
html = html.replace(
  /(<script type="application\/ld\+json">[\s\S]*?"name":\s*")[^"]*(",\s*"url":\s*")[^"]*(")/,
  `$1${AUTHOR_NAME}$2${AUTHOR_URL}$3`
)
html = html.replace(
  /(<a data-author-link href=")[^"]*(">)[^<]*(<\/a>)/,
  `$1${AUTHOR_URL}$2${AUTHOR_NAME}$3`
)
// The contact email is built by assets/js/site.js from split config parts;
// the static href stays "#" so the full address never enters the HTML.
html = html.replace(
  /(<a data-github-link href=")[^"]*(")/,
  `$1${GITHUB_URL}$2`
)
html = html.replace(
  /(<a data-linkedin-link href=")[^"]*(")/,
  `$1${LINKEDIN_URL}$2`
)
html = html.replace(
  /(<a data-instagram-link href=")[^"]*(")/,
  `$1${INSTAGRAM_URL}$2`
)
html = html.replace(
  /(<a data-contact-github href=")[^"]*(")/,
  `$1${GITHUB_URL}$2`
)
html = html.replace(
  /(<time datetime=")[^"]*(" data-last-updated>)[^<]*(<\/time>)/,
  `$1${LAST_UPDATED_ISO}$2${LAST_UPDATED}$3`
)

await writeFile(join(root, 'index.html'), html)

await writeFile(
  join(root, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${site}/</loc>
    <lastmod>${LAST_UPDATED_ISO}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`
)

await writeFile(
  join(root, 'robots.txt'),
  `User-agent: *
Allow: /

Sitemap: ${site}/sitemap.xml
`
)

console.log('Synced index.html, sitemap.xml and robots.txt from site.config.js')
