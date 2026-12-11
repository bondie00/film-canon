import { EDITION_SWITCH, PUBLIC_MODE, switchEdition } from '../../lib/siteMode'

/**
 * Owner-only toggle between the public cut and the full site, pinned to the
 * corner of every page. Renders nothing unless this browser has unlocked it
 * with `?edition=full` — see lib/siteMode.js.
 */
export default function EditionSwitch() {
  if (!EDITION_SWITCH) return null
  return (
    <button
      type="button"
      onClick={switchEdition}
      className="fixed bottom-4 right-4 z-[60] px-3 py-1.5 bg-black text-white text-xs font-semibold uppercase tracking-wider border-2 border-black shadow-lg hover:bg-white hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black"
      aria-label={`Viewing the ${PUBLIC_MODE ? 'public' : 'full'} site. Switch to the ${PUBLIC_MODE ? 'full' : 'public'} site.`}
    >
      {PUBLIC_MODE ? 'Public' : 'Full'} site · switch
    </button>
  )
}
