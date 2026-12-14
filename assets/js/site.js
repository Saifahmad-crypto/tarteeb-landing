import {
  APP_URL,
  AUTHOR_NAME,
  AUTHOR_URL,
  CONTACT_EMAIL_PARTS,
  GITHUB_URL,
  LINKEDIN_URL,
  INSTAGRAM_URL,
  LAST_UPDATED,
  LAST_UPDATED_ISO,
  CLOUDFLARE_ANALYTICS_TOKEN
} from '../../site.config.js'

/* --------------------------------------------------------------------------
   Links and owner details from site.config.js
   -------------------------------------------------------------------------- */

for (const link of document.querySelectorAll('[data-app-link]')) {
  link.href = APP_URL
}

// Demo entry: the app resolves ?demo=1 at startup and reloads into its own
// sample database. Same tab, so the demo starts immediately.
for (const link of document.querySelectorAll('[data-demo-link]')) {
  link.href = `${APP_URL}/?demo=1`
}

const authorLink = document.querySelector('[data-author-link]')
if (authorLink) {
  authorLink.href = AUTHOR_URL
  authorLink.textContent = AUTHOR_NAME
}

// Contact email is stored split in site.config.js and joined here, so the
// full address never appears in the HTML source. Without JavaScript the
// "Contact on GitHub" link (visible by default) is the fallback; with an
// email set it is replaced by the mailto link.
const contactLink = document.querySelector('[data-contact-link]')
const contactGithubLink = document.querySelector('[data-contact-github]')
const email =
  Array.isArray(CONTACT_EMAIL_PARTS) && CONTACT_EMAIL_PARTS.length === 2
    ? `${CONTACT_EMAIL_PARTS[0]}@${CONTACT_EMAIL_PARTS[1]}`
    : ''
if (contactLink) {
  if (email) {
    contactLink.href = `mailto:${email}`
    contactLink.hidden = false
    if (contactGithubLink) contactGithubLink.hidden = true
  } else {
    contactLink.remove()
  }
}
if (contactGithubLink && !GITHUB_URL) contactGithubLink.remove()

for (const [selector, url] of [
  ['[data-github-link]', GITHUB_URL],
  ['[data-linkedin-link]', LINKEDIN_URL],
  ['[data-instagram-link]', INSTAGRAM_URL]
]) {
  const link = document.querySelector(selector)
  if (!link) continue
  if (url) {
    link.href = url
    link.hidden = false
  } else {
    link.remove()
  }
}

const updated = document.querySelector('[data-last-updated]')
if (updated) {
  updated.textContent = LAST_UPDATED
  updated.dateTime = LAST_UPDATED_ISO
}

/* --------------------------------------------------------------------------
   Desk scene: name on hover/focus, jump on activation. No routing.
   -------------------------------------------------------------------------- */

const DESK_TARGETS = {
  '/': ['brain-dump', "Today's 3"],
  '/later': ['brain-dump', 'Padhai'],
  '/projects': ['brain-dump', 'Projects'],
  '/focus': ['focus', 'Focus'],
  '/focus?c=guitar': ['focus', 'Guitar practice'],
  '/refresh': ['focus', 'Sounds'],
  '/seekhna': ['academics', 'Seekhna'],
  '/hafta': ['academics', 'Hafta'],
  '/deadlines': ['timeline', 'Deadlines'],
  '/namaz': ['prayer-ramadan', 'Namaz'],
  '/accounts': ['private', 'AI accounts']
}

// Invisible 44px-ish touch areas for objects that are physically small in the
// artwork. Coordinates are in the SVG's 600 x 800 viewBox.
const DESK_HIT_AREAS = {
  '/deadlines': [252, 280, 90, 90],
  '/seekhna': [340, 320, 150, 110],
  '/focus': [56, 376, 96, 96],
  '/later': [118, 416, 112, 88],
  '/projects': [222, 372, 140, 110],
  '/namaz': [100, 660, 300, 120],
  '/refresh': [436, 652, 96, 150]
}

const deskSvg = document.querySelector('.desk-scene')
const caption = document.getElementById('desk-caption')
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function sectionName(id) {
  const heading = document.querySelector(`#${id} h3, #${id} h2`)
  return heading ? heading.textContent.trim() : id
}

function showDeskLabel(label, targetId) {
  if (!caption) return
  caption.textContent = `${label} — jump to ${sectionName(targetId)}`
}

function jumpTo(id) {
  const target = document.getElementById(id)
  if (!target) return

  const heading = target.querySelector('h2, h3')
  target.scrollIntoView({
    behavior: reduceMotion.matches ? 'auto' : 'smooth',
    block: 'start'
  })

  if (heading) {
    heading.focus({ preventScroll: true })
  }

  if (history.replaceState) {
    history.replaceState(null, '', `#${id}`)
  }
}

if (deskSvg) {
  for (const hotspot of deskSvg.querySelectorAll('.hs')) {
    const route = hotspot.getAttribute('data-desk')
    const mapping = route ? DESK_TARGETS[route] : null
    if (!mapping) continue

    const [targetId, label] = mapping

    const area = DESK_HIT_AREAS[route]
    if (area) {
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect')
      rect.setAttribute('x', String(area[0]))
      rect.setAttribute('y', String(area[1]))
      rect.setAttribute('width', String(area[2]))
      rect.setAttribute('height', String(area[3]))
      rect.setAttribute('fill', 'transparent')
      rect.setAttribute('pointer-events', 'all')
      rect.setAttribute('aria-hidden', 'true')
      rect.setAttribute('focusable', 'false')
      hotspot.insertBefore(rect, hotspot.firstChild)
    }

    hotspot.removeAttribute('data-desk')
    hotspot.setAttribute('role', 'button')
    hotspot.setAttribute('tabindex', '0')
    hotspot.dataset.target = targetId

    const activate = (event) => {
      event.preventDefault()
      showDeskLabel(label, targetId)
      jumpTo(targetId)
    }

    hotspot.addEventListener('click', activate)
    hotspot.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      activate(event)
    })

    const describe = () => showDeskLabel(label, targetId)
    hotspot.addEventListener('mouseenter', describe)
    hotspot.addEventListener('focus', describe)
  }
}

/* --------------------------------------------------------------------------
   Install tabs
   -------------------------------------------------------------------------- */

const tabs = Array.from(document.querySelectorAll('[role="tab"]'))

function selectTab(tab) {
  for (const item of tabs) {
    const selected = item === tab
    item.setAttribute('aria-selected', String(selected))
    item.tabIndex = selected ? 0 : -1

    const panel = document.getElementById(item.getAttribute('aria-controls'))
    if (panel) panel.hidden = !selected
  }
}

for (const tab of tabs) {
  tab.addEventListener('click', () => selectTab(tab))
  tab.addEventListener('keydown', (event) => {
    const index = tabs.indexOf(tab)
    let nextIndex = index

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length
    else if (event.key === 'Home') nextIndex = 0
    else if (event.key === 'End') nextIndex = tabs.length - 1
    else return

    event.preventDefault()
    const next = tabs[nextIndex]
    selectTab(next)
    next.focus()
  })
}

/* --------------------------------------------------------------------------
   Screenshot fallback: try the other theme once, then show the CSS placeholder.
   -------------------------------------------------------------------------- */

for (const image of document.querySelectorAll('.phone-screen img')) {
  image.addEventListener('error', () => {
    const fallback = image.dataset.fallback
    if (fallback && image.dataset.triedFallback !== 'true') {
      image.dataset.triedFallback = 'true'
      image.src = fallback
      return
    }
    image.closest('.phone')?.classList.add('is-missing')
  })

  image.addEventListener('load', () => {
    image.closest('.phone')?.classList.remove('is-missing')
  })

  if (image.complete && image.naturalWidth === 0) {
    image.dispatchEvent(new Event('error'))
  }
}

/* --------------------------------------------------------------------------
   Optional cookieless analytics. Nothing is requested unless a token is set.
   -------------------------------------------------------------------------- */

if (CLOUDFLARE_ANALYTICS_TOKEN) {
  const beacon = document.createElement('script')
  beacon.defer = true
  beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js'
  beacon.dataset.cfBeacon = JSON.stringify({ token: CLOUDFLARE_ANALYTICS_TOKEN })
  document.head.append(beacon)
}
