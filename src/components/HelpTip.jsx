import { useId, useState } from 'react'
import { TOOLTIP_BOX } from '../utils/tooltip'

/**
 * A small "?" that reveals an explanation on hover or keyboard focus.
 *
 * For reading instructions that a chart needs once and then never again — prose
 * that, left as a caption, sits under the chart on every visit. Click toggles too,
 * since touch has no hover. Same white, black-bordered box as the chart tooltips,
 * so it reads as the same family of object.
 *
 * `align` is the button's edge the panel lines up with, so the panel opens back
 * across its container ('left' for a button at the container's left); `side` is
 * whether it opens above or below the button.
 */
export default function HelpTip({ label, align = 'right', side = 'bottom', children }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-describedby={open ? panelId : undefined}
        onClick={() => setOpen(o => !o)}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onKeyDown={e => { if (e.key === 'Escape') setOpen(false) }}
        className="w-5 h-5 rounded-full border-2 border-gray-400 text-[11px] font-black leading-none text-gray-500 hover:border-black hover:text-black focus:outline-none focus-visible:border-black focus-visible:text-black"
      >
        ?
      </button>
      {open && (
        <div
          id={panelId}
          role="tooltip"
          className={`${TOOLTIP_BOX} absolute ${align === 'left' ? 'left-0' : 'right-0'} ${side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2'} z-20 w-80 max-w-[calc(100vw-2rem)] text-xs text-black leading-relaxed space-y-2`}
        >
          {children}
        </div>
      )}
    </span>
  )
}
