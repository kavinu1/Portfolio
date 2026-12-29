import { useRef } from 'react'
import { useScrollLight } from '../hooks/useScrollLight'
import type { JourneyEntry, JourneyKind } from '../types'

const LANE_WIDTH = 18
const NODE_Y = 14
/** Height of the curves that join one lane to another. */
const CURVE = 44

/** Each kind of entry has its own branch. The first is the main line that the others grow from. */
const lanes: { kind: JourneyKind; label: string; stroke: string; fill: string; text: string }[] = [
  { kind: 'education', label: 'Education', stroke: 'stroke-lane-1', fill: 'bg-lane-1', text: 'text-lane-1' },
  { kind: 'training', label: 'Training', stroke: 'stroke-lane-2', fill: 'bg-lane-2', text: 'text-lane-2' },
  { kind: 'certification', label: 'Certification', stroke: 'stroke-lane-3', fill: 'bg-lane-3', text: 'text-lane-3' },
  { kind: 'work', label: 'Work', stroke: 'stroke-lane-4', fill: 'bg-lane-4', text: 'text-lane-4' },
]

const laneX = (lane: number) => LANE_WIDTH / 2 + lane * LANE_WIDTH

interface GraphProps {
  row: number
  /** The row where each lane begins. */
  starts: number[]
  /** The lane this row's entry sits on, or null for the final row where every branch merges. */
  lane: number | null
}

/** The lines of one row. Drawn twice: once in the branch colours, and once as the light that runs along them. */
function Lines({ row, starts, merging, shine = false }: { row: number; starts: number[]; merging: boolean; shine?: boolean }) {
  // The layer begins one curve above the row, because branches start curving inside the row above.
  const nodeY = CURVE + (merging ? CURVE : NODE_Y)
  return (
    <div className={`absolute inset-x-0 bottom-0 ${shine ? 'graph-shine' : 'graph-lines'}`} style={{ top: -CURVE }}>
      <svg
        width={lanes.length * LANE_WIDTH}
        height={CURVE}
        fill="none"
        strokeWidth={shine ? 4 : 2}
        className="absolute left-0"
        style={{ top: nodeY - CURVE }}
      >
        {lanes.map(({ kind, stroke }, index) => {
          const start = starts[index] ?? -1
          if (start < 0 || start > row || (row === 0 && !merging)) return null
          const main = laneX(0)
          const x = laneX(index)
          const curve = (from: number, to: number) => `M${from} 0 C${from} ${CURVE * 0.6} ${to} ${CURVE * 0.4} ${to} ${CURVE}`
          const path = merging ? curve(x, main) : start === row ? curve(main, x) : `M${x} ${CURVE - NODE_Y} V${CURVE}`
          return <path key={kind} d={path} className={shine ? 'stroke-accent' : stroke} />
        })}
      </svg>
      {!merging &&
        lanes.map(({ kind, fill }, index) => {
          const start = starts[index] ?? -1
          if (start < 0 || start > row) return null
          const width = shine ? 4 : 2
          return (
            <span
              key={kind}
              className={`absolute bottom-0 ${shine ? 'bg-accent' : fill}`}
              style={{ left: laneX(index) - width / 2, width, top: nodeY }}
            />
          )
        })}
    </div>
  )
}

function Graph({ row, starts, lane }: GraphProps) {
  const merging = lane === null
  return (
    <div aria-hidden="true" className="relative" style={{ width: lanes.length * LANE_WIDTH }}>
      <Lines row={row} starts={starts} merging={merging} />
      <Lines row={row} starts={starts} merging={merging} shine />
      <span
        className={`graph-node absolute size-4 rounded-full border-[3px] border-page ring-2 ring-current ${
          merging ? 'bg-primary text-primary' : `${lanes[lane]?.fill ?? ''} ${lanes[lane]?.text ?? ''}`
        }`}
        style={{ left: laneX(lane ?? 0) - 8, top: (merging ? CURVE : NODE_Y) - 8 }}
      />
    </div>
  )
}

interface TimelineProps {
  /** Oldest first. */
  entries: JourneyEntry[]
  today: { title: string; description: string }
}

/** The journey drawn as a Git graph: every kind of learning is a branch, and they all merge into today. */
export function Timeline({ entries, today }: TimelineProps) {
  const starts = lanes.map(({ kind }) => entries.findIndex((entry) => entry.kind === kind))
  const list = useRef<HTMLOListElement>(null)
  useScrollLight(list)
  return (
    <ol ref={list} className="max-w-4xl">
      {entries.map((entry, row) => {
        const laneIndex = lanes.findIndex(({ kind }) => kind === entry.kind)
        const lane = lanes[laneIndex]
        return (
          <li key={`${entry.date}-${entry.title}`} data-node={NODE_Y} className="grid grid-cols-[auto_1fr] gap-x-4 sm:gap-x-8">
            <Graph row={row} starts={starts} lane={laneIndex} />
            <div className="min-w-0 pb-10">
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm">
                <span className="text-muted">{entry.date}</span>
                <span className={`font-medium ${lane?.text ?? ''}`}>{lane?.label}</span>
                {entry.highlight && (
                  <span className="rounded-md bg-primary px-2 py-0.5 text-xs text-white">{entry.highlight}</span>
                )}
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight">{entry.title}</h2>
              <p className="text-muted">{entry.organisation}</p>
              <p className="mt-2 max-w-2xl">{entry.description}</p>
            </div>
          </li>
        )
      })}
      <li data-node={CURVE} className="grid grid-cols-[auto_1fr] gap-x-4 sm:gap-x-8">
        <Graph row={entries.length} starts={starts} lane={null} />
        <div className="min-w-0" style={{ paddingTop: CURVE - NODE_Y }}>
          <p className="font-mono text-sm font-medium text-link">Today</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight">{today.title}</h2>
          <p className="mt-2 max-w-2xl">{today.description}</p>
        </div>
      </li>
    </ol>
  )
}
