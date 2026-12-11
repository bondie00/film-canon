/**
 * Which cut of the site this page load is.
 *
 * The public (soft-launch) cut is Home, Explore, the film pages and the voter
 * pages. Everything else — the Countries / Directors / Genres hubs and their
 * detail pages, the single-chart visualizations — stays in the codebase but is
 * not routed, not linked and not searchable in that cut.
 *
 * The BUILD decides the default: VITE_SITE_MODE=public makes the public cut
 * what every visitor gets (Vercel builds with `build:public`, see vercel.json).
 *
 *   npm run dev          full site        (.env has no mode)
 *   npm run dev:public   public cut       (vite --mode public reads .env.public)
 *
 * A per-browser OVERRIDE flips it at runtime, so the owner can see the full
 * site on the live deployment. It's unlocked by visiting any page with
 * `?edition=full` (or `?edition=public`); that stores the choice in
 * localStorage and turns on the floating EditionSwitch. `?edition=reset`
 * clears both and returns the browser to the build's default.
 *
 * This hides unfinished pages, it does not protect them: the full site's code
 * and data ship in every build. Nothing here is secret.
 *
 * PUBLIC_MODE is read once at module load — switching editions reloads the page.
 */
const BUILD_PUBLIC = import.meta.env.VITE_SITE_MODE === 'public'

const EDITION_KEY = 'cc-edition'
const EDITIONS = ['full', 'public']

function readOverride() {
  if (typeof window === 'undefined') return null
  try {
    const url = new URL(window.location.href)
    const param = url.searchParams.get('edition')
    if (param) {
      if (EDITIONS.includes(param)) localStorage.setItem(EDITION_KEY, param)
      else if (param === 'reset') localStorage.removeItem(EDITION_KEY)
      // Drop the param so it isn't carried into shared links.
      url.searchParams.delete('edition')
      window.history.replaceState(window.history.state, '', url)
    }
    const stored = localStorage.getItem(EDITION_KEY)
    return EDITIONS.includes(stored) ? stored : null
  } catch {
    return null // storage blocked: fall back to the build default
  }
}

const override = readOverride()

/** True when this browser has unlocked the edition switch. */
export const EDITION_SWITCH = override !== null

export const PUBLIC_MODE = override ? override === 'public' : BUILD_PUBLIC

/** Flip to the other edition and reload. */
export function switchEdition() {
  localStorage.setItem(EDITION_KEY, PUBLIC_MODE ? 'full' : 'public')
  window.location.reload()
}
