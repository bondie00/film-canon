import { Fragment } from 'react'
import { Link } from 'react-router-dom'

/**
 * The opening of a detail page: trail back to the hub, an optional accent chip,
 * the name at full size, and one dense line of metadata.
 *
 * Typographic, no imagery — the content below carries the page. The ONE header
 * for all four hub and detail pages; it was written for the director page, and
 * the other three opened with an underlined h1 over a bordered InfoBanner box
 * until this replaced them (both of those components are now deleted). The hubs
 * pass no crumb and no chip, which is the only difference between them.
 *
 * It sits ABOVE the SidebarLayout on every page, never inside it: a title names
 * the whole page including the filter rail, and inset into the 9-column content
 * area it read as a label for the charts alone.
 *
 * The FACTS RESPOND TO THE FILTERS. Every figure describes the set the rail
 * currently selects, and the last fact names that selection in grey. The filter
 * rail holds controls and nothing else — a readout down there was small print in
 * a pane meant to be operated rather than read, and it left the page's headline
 * numbers describing a set nobody had asked for.
 *
 * So labels must not over-claim: "587 films", not "587 films in the canon", since
 * at Top 100 it is neither the canon nor 587.
 *
 * `facts` is an array of nodes rather than strings because they carry mixed
 * emphasis and links (a bold count with a plain label, a run of country links).
 * They're joined with middots here so no caller has to punctuate.
 *
 * `aside` sits at the right, level with the facts line, and wraps beneath on a
 * narrow screen. /explore puts its pagination there, so the poster grid can start
 * level with the top of the filter rail.
 *
 * `chip` is the accent: a small colour block above the name. The country page
 * gives it the continent, which is the only categorical fact a country has and
 * the same colour that keys its charts.
 */
export default function DetailHeader({ crumb, chip, title, facts = [], aside = null }) {
  const shown = facts.filter(Boolean)

  return (
    <div className="pt-2 pb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
      <div className="min-w-0">
      {crumb && <Crumb {...crumb} />}

      {chip && (
        <div className="mt-3">
          <span
            className="inline-block px-2 py-1 text-white text-xs font-bold uppercase tracking-wide"
            style={{ backgroundColor: chip.color }}
          >
            {chip.label}
          </span>
        </div>
      )}

      <h1 className="mt-3 text-5xl sm:text-6xl font-black text-black uppercase tracking-tight leading-none break-words hyphens-auto">
        {title}
      </h1>

      {shown.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-lg text-gray-600">
          {shown.map((fact, i) => (
            <Fragment key={i}>
              {i > 0 && <span className="text-gray-300">·</span>}
              {fact}
            </Fragment>
          ))}
        </div>
      )}
      </div>

      {aside && <div className="shrink-0 max-w-full">{aside}</div>}
    </div>
  )
}

/**
 * The way back up, and the site's ONLY back affordance.
 *
 * ## The standard
 *
 * One crumb per page. It sits at the top, above the title, and points at the
 * PARENT OVERVIEW — the page one level larger than this one, the one that lists
 * things of this kind. Not "the page you came from": a crumb that mirrored
 * history would say something different on every visit, and the browser's own
 * back button already does that job better than a link can.
 *
 * So the targets are structural, and each detail page has exactly one:
 *
 *     /countries/:name   →  /countries      the country hub lists countries
 *     /directors/:name   →  /directors      likewise
 *     /film/:key         →  /explore        films are listed by /explore
 *     /voter/:slug       →  /explore        voters have no hub of their own
 *
 * The director page pointed at /explore until directors became a top-level
 * section with a hub to point at.
 *
 * IT CARRIES THE FILTERS (see lib/routes.js). Arriving from a hub where you'd
 * chosen a poll and a depth and landing back on an unfiltered hub loses work
 * that took several clicks to express.
 *
 * ## No second back affordance
 *
 * The country page also ended with a full-width black "Back to all countries"
 * button. Two ways back, in two visual languages, saying the same thing — and
 * the bottom one implies the page is a flow you complete, rather than a place
 * you leave whenever you like. The crumb is enough, and being at the top it is
 * reachable before you've read anything rather than only after.
 *
 * `tone` is for the film page, whose crumb sits on the dark backdrop hero
 * rather than on the page background.
 */
export function Crumb({ to, label, tone = 'light' }) {
  const color =
    tone === 'dark'
      ? 'text-white/70 hover:text-white'
      : 'text-gray-500 hover:text-black'
  return (
    <Link to={to} className={`text-xs font-bold uppercase tracking-widest ${color}`}>
      ← {label}
    </Link>
  )
}

/**
 * A bold figure with a plain label after it — the shape most facts take. The
 * label is optional, for values that already read as a phrase ("4,208 votes").
 */
export function Figure({ value, children }) {
  return (
    <span>
      <span className="font-bold text-black tabular-nums">{value}</span>
      {children ? <> {children}</> : null}
    </span>
  )
}
