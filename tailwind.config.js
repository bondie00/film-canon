/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#2563eb',
        secondary: '#10b981',
        accent: '#8b5cf6',
      },
      // The one breakpoint past Tailwind's own: an external widescreen monitor.
      // Laptops (up to ~1800 CSS px) keep the column caps they always had;
      // above that the caps step up so the page fills more of the screen.
      screens: {
        '3xl': '1800px',
        // Where the homepage's column widens to fit an 11-tile poll shelf
        // without scrolling (see HOME_COLUMN in LandingPage.jsx).
        '4xl': '2100px',
      },
      // The widescreen column caps, in px so the 90% root font size doesn't
      // shrink them. `wide` is the grid/shelf pages and the header; `narrow`
      // is the film and voter pages, a single column of prose and small charts.
      // `mid` is a step on the way to `wide`, from 2xl (1536px): without it
      // max-w-7xl (1152px at the 90% root) left ~320px margins at 1799 and then
      // jumped 448px at 1800.
      maxWidth: {
        mid: '1400px',
        wide: '1600px',
        narrow: '1080px',
      },
    },
  },
  plugins: [],
}
