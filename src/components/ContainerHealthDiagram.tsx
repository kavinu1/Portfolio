import { useInView } from 'framer-motion'
import { useRef, type ReactNode } from 'react'
import { logoPaths } from './logoPaths'

const TILE = 92
const AGENT = 144

interface TileProps {
  x: number
  y: number
  label: string
  children: ReactNode
}

/** A white app-style tile centred on x, y with its name underneath. */
function Tile({ x, y, label, children }: TileProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-TILE / 2 - 9} y={-TILE / 2 - 9} width={TILE + 18} height={TILE + 18} rx="30" fill="#fff" fillOpacity="0.2" />
      <rect x={-TILE / 2} y={-TILE / 2} width={TILE} height={TILE} rx="22" fill="#fff" />
      <g transform="translate(-28 -28) scale(2.333)" fill="#0b1220">
        {children}
      </g>
      <text y={TILE / 2 + 48} textAnchor="middle" fontSize="33" fontWeight="500" fill="#fff">
        {label}
      </text>
    </g>
  )
}

/** Inputs send white pulses to the agent; its report leaves as a sky-blue one. */
const links = [
  { d: 'M148 138 H242', delay: 0 },
  { d: 'M334 138 C410 138 400 240 470 260', delay: 0.35 },
  { d: 'M240 410 C350 410 390 370 455 330', delay: 0.35 },
  { d: 'M545 260 C640 230 640 138 744 138', delay: 0.9 },
  { d: 'M545 330 C640 360 640 410 744 410', delay: 1.5, output: true },
]

/** How Container Health Watcher works. The pulses run twice when it scrolls into view, and again on hover. */
export function ContainerHealthDiagram() {
  const svg = useRef<SVGSVGElement>(null)
  const inView = useInView(svg, { once: true, amount: 0.5 })
  return (
    <svg
      ref={svg}
      viewBox="0 0 900 562"
      role="img"
      aria-label="cAdvisor sends container metrics to Prometheus. A Python AI agent reads those metrics and the Docker logs, asks the Hermes 3 model for a diagnosis, and writes a health report."
      data-play={inView}
      className="flow-diagram size-full bg-[#1d4fd8] font-sans"
    >
      <defs>
        <radialGradient id="chw-glow" cx="50%" cy="50%" r="65%">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="1" stopColor="#12307f" />
        </radialGradient>
      </defs>
      <rect width="900" height="562" fill="url(#chw-glow)" />
      <g fill="none" stroke="#fff" strokeOpacity="0.22" strokeWidth="2">
        {[130, 206, 290].map((radius) => (
          <circle key={radius} cx="500" cy="281" r={radius} />
        ))}
      </g>
      <g fill="none" strokeWidth="4" strokeLinecap="round">
        {links.map(({ d, delay, output }) => (
          <g key={d}>
            <path d={d} stroke="#fff" strokeOpacity="0.35" />
            <path
              d={d}
              pathLength="100"
              className="flow-pulse"
              stroke={output ? '#38bdf8' : '#fff'}
              strokeWidth="7"
              style={{ animationDelay: `${delay}s` }}
            />
          </g>
        ))}
      </g>

      <Tile x={102} y={138} label="cAdvisor">
        {/* A gauge: 24 x 24, drawn as strokes. */}
        <g fill="none" stroke="#0b1220" strokeWidth="2.2" strokeLinecap="round">
          <path d="M4.500 18.500a9.500 9.500 0 1 1 15 0" />
          <path d="m11 14 4.500-4.500" />
        </g>
      </Tile>
      <Tile x={288} y={138} label="Prometheus">
        <path d={logoPaths.prometheus} />
      </Tile>
      <Tile x={194} y={410} label="Docker logs">
        <path d={logoPaths.docker} />
      </Tile>
      <Tile x={790} y={138} label="Hermes 3">
        <path d={logoPaths.ollama} />
      </Tile>
      <Tile x={790} y={410} label="Report">
        <g fill="none" stroke="#0b1220" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2.500H6.500a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8Z" />
          <path d="M14 2.500V8h5.500M9 15l2.200 2.200L15.500 13" />
        </g>
      </Tile>

      <g transform="translate(500 281)">
        <rect x={-AGENT / 2 - 14} y={-AGENT / 2 - 14} width={AGENT + 28} height={AGENT + 28} rx="46" fill="#fff" fillOpacity="0.22" />
        <rect x={-AGENT / 2} y={-AGENT / 2} width={AGENT} height={AGENT} rx="34" fill="#38bdf8" />
        <g transform="translate(-43 -43) scale(3.583)" fill="#0b1220">
          <path d={logoPaths.pythonTop} />
          <path d={logoPaths.pythonBottom} />
        </g>
        <text y={AGENT / 2 + 52} textAnchor="middle" fontSize="33" fontWeight="600" fill="#fff">
          AI agent
        </text>
      </g>
    </svg>
  )
}
