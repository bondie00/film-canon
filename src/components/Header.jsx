import { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import GlobalSearch from './search/GlobalSearch'
import { PUBLIC_MODE } from '../lib/siteMode'

// hideName: a nav-only bar, for a page whose hero carries the site name.
// column: the bar's width classes, for a page whose column outgrows the usual
// cap (the homepage's shelves at 4xl), so the links end where its content does.
export default function Header({ hideName = false, column = 'max-w-7xl 2xl:max-w-mid 3xl:max-w-wide' }) {
  const [vizOpen, setVizOpen] = useState(false)
  const linkCls = 'text-gray-700 hover:text-black font-medium'
  // The section you're in is marked, so its link reads as "you are here" rather
  // than a link to the page you're already on. An underline, not bold: a heavier
  // weight would widen the word and shift the bar between pages. NavLink matches
  // the section's detail pages too (/directors/… keeps Directors marked) and sets
  // aria-current="page" itself.
  const navCls = ({ isActive }) =>
    isActive
      ? 'text-black font-medium underline decoration-2 underline-offset-8'
      : linkCls
  // The homepage has its own, larger search box in the hero; a second one in
  // the bar above it would be the same control twice on one screen.
  const onHome = useLocation().pathname === '/'
  const vizRef = useRef(null)

  // Close the dropdown when clicking outside it.
  useEffect(() => {
    if (!vizOpen) return
    const onClick = (e) => {
      if (vizRef.current && !vizRef.current.contains(e.target)) setVizOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [vizOpen])

  // A hatched off-white bar on the hero's own 2px black rule. Plain white
  // merged with the hero below it into one slab; solid black was too heavy.
  return (
    <header className="surface-hatch text-black border-b-2 border-black">
      <div className={`${column} mx-auto px-4 sm:px-6 lg:px-8`}>
        <div className={`flex justify-between ${hideName ? 'items-center h-12' : 'items-center h-20'}`}>
          <div className={hideName ? 'hidden' : 'flex items-center'}>
            <Link to="/">
              {/* Mixed case and bold, as it was: set in the hero's caps it read as a
                  different face. Only the size grew. */}
              <h1 className="text-2xl sm:text-3xl font-bold whitespace-nowrap">
                Cinema Canon
              </h1>
            </Link>
          </div>

          {/* Global search — persistent across pages (lg+ to avoid crowding the
              bar). It takes whatever width the name and nav leave, up to a cap
              that keeps it a search box rather than a banner. */}
          <div className="hidden lg:block flex-1 max-w-xl mx-8">
            {!onHome && <GlobalSearch variant="nav" />}
          </div>

          {/* Explore and About show at every width — they fit beside the name even
              on a 320px phone. The full build's longer list waits for md. */}
          <nav className={`flex items-center space-x-5 sm:space-x-8 ${hideName ? 'ml-auto' : ''}`}>
            {/* No Home link: the site name at the left is the way home. */}
            <NavLink to="/explore" className={navCls}>
              Explore
            </NavLink>
            {/* The entity sections and the Visualizations menu belong to the
                full build. The public cut's nav is Home and Explore. */}
            {!PUBLIC_MODE && (
              <div className="hidden md:flex items-center space-x-8">
                <NavLink to="/countries" className={navCls}>
                  Countries
                </NavLink>
                <NavLink to="/directors" className={navCls}>
                  Directors
                </NavLink>
                <NavLink to="/genres" className={navCls}>
                  Genres
                </NavLink>

                {/* Visualizations dropdown */}
                <div className="relative" ref={vizRef}>
                  <button
                    onClick={() => setVizOpen(o => !o)}
                    className={`flex items-center gap-1 ${linkCls}`}
                    aria-expanded={vizOpen}
                    aria-haspopup="true"
                  >
                    Visualizations
                    <span className={`text-xs transition-transform ${vizOpen ? 'rotate-180' : ''}`}>▾</span>
                  </button>
                  {vizOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 shadow-lg rounded-md py-1 z-20">
                      {VIZ_LINKS.map(item =>
                        item.soon ? (
                          <div
                            key={item.label}
                            className="flex items-center justify-between px-4 py-2 text-sm text-gray-400 cursor-default"
                          >
                            {item.label}
                            <span className="text-[10px] uppercase tracking-wide font-bold">Soon</span>
                          </div>
                        ) : (
                          <Link
                            key={item.label}
                            to={item.to}
                            onClick={() => setVizOpen(false)}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 font-medium"
                          >
                            {item.label}
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </div>

                {/* Blog does not exist yet; the placeholder stays out of the
                    public cut. About follows this block, in both builds. */}
                <a href="#" className={linkCls}>
                  Blog
                </a>
              </div>
            )}
            {/* In both builds: in the public cut it's the only link besides Explore. */}
            <NavLink to="/about" className={navCls}>
              About
            </NavLink>
          </nav>
        </div>

        {/* Below lg the search can't share the bar, so it gets a row of its own. */}
        {!onHome && (
          <div className="lg:hidden pb-3">
            <GlobalSearch variant="nav" />
          </div>
        )}
      </div>
    </header>
  )
}
