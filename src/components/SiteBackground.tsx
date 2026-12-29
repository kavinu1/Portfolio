/* Everything sits on a 48px grid measured from the centre of the page. The routes stay in the side margins, clear of text. */
const routes = [
  'M-624 192H48V384H96V624',
  'M-624 480H0V720H48V912',
  'M2064 144H1392V336H1344V576',
  'M2064 432H1440V672H1392V864',
]
const nodes = [
  [48, 192],
  [96, 624],
  [0, 480],
  [48, 912],
  [1392, 144],
  [1344, 576],
  [1440, 432],
  [1392, 864],
]
const cells = [
  [96, 240],
  [0, 576],
  [48, 768],
  [1296, 192],
  [1392, 384],
  [1344, 720],
]

/** Decorative blueprint grid with faint network routes, behind every page. */
export function SiteBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden print:hidden">
      <div className="site-glow absolute inset-x-0 top-0 h-[44rem]" />
      <div className="site-grid absolute inset-0" />
      <svg
        viewBox="0 0 1440 960"
        width="1440"
        height="960"
        className="absolute top-0 left-1/2 hidden -translate-x-1/2 overflow-visible text-link min-[1360px]:block"
      >
        <g fill="currentColor" opacity="0.08">
          {cells.map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="48" height="48" />
          ))}
        </g>
        <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0.4">
          {routes.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g className="fill-page" stroke="currentColor" strokeWidth="1.5">
          {nodes.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
          ))}
        </g>
      </svg>
    </div>
  )
}
