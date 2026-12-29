import type { ReactNode } from 'react'
import type { EmblemName } from '../types'
import { logoPaths } from './logoPaths'

interface Emblem {
  label: string
  /** Badge face, its shaded right half, and the rim. */
  face: string
  shade: string
  rim: string
  art: ReactNode
}

const emblems: Record<EmblemName, Emblem> = {
  devops: {
    label: 'DEVOPS',
    face: '#1d4ed8',
    shade: '#1a43bd',
    rim: '#38bdf8',
    art: (
      <g fill="none" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round">
        <path d="M128 100C112 76 100 68 86 68a32 32 0 0 0 0 64c14 0 26-8 42-32" stroke="#7dd3fc" />
        <path d="M128 100c16 24 28 32 42 32a32 32 0 0 0 0-64c-14 0-26 8-42 32" stroke="#fff" />
      </g>
    ),
  },
  java: {
    label: 'JAVA',
    face: '#0f3d5e',
    shade: '#0b3150',
    rim: '#f59e0b',
    art: (
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#fbbf24" strokeWidth="7">
          <path d="M108 82c-10-10 10-16 0-28" />
          <path d="M127 82c-12-13 12-21 0-36" />
          <path d="M146 82c-10-10 10-16 0-28" />
        </g>
        <path d="M88 94h78v20a28 28 0 0 1-28 28h-22a28 28 0 0 1-28-28Z" fill="#fff" stroke="#fff" strokeWidth="5" />
        <path d="M168 101h7a13 13 0 0 1 0 26h-9" stroke="#fff" strokeWidth="8" />
        <path d="M84 155h86" stroke="#fbbf24" strokeWidth="7" />
      </g>
    ),
  },
  python: {
    label: 'PYTHON',
    face: '#1e293b',
    shade: '#172033',
    rim: '#ffd43b',
    art: (
      <g transform="translate(78 50) scale(4.167)">
        <path d={logoPaths.pythonTop} fill="#5aa9e6" />
        <path d={logoPaths.pythonBottom} fill="#ffd43b" />
      </g>
    ),
  },
  data: {
    label: 'DATA MATH',
    face: '#0f5f59',
    shade: '#0c4f4a',
    rim: '#5eead4',
    art: (
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M76 54v92h106" stroke="#fff" strokeWidth="7" />
        <path d="M88 134c26 0 26-66 44-66s18 66 44 66" stroke="#5eead4" strokeWidth="8" />
        <path d="M132 68v66" stroke="#fff" strokeWidth="4" strokeDasharray="3 9" />
        <g fill="#fbbf24">
          <circle cx="110" cy="103" r="7" />
          <circle cx="132" cy="68" r="7" />
          <circle cx="154" cy="103" r="7" />
        </g>
      </g>
    ),
  },
}

const SHIELD = 'M128 10 226 40V142C226 196 184 230 128 248 72 230 30 196 30 142V40Z'

/** Our own artwork for courses that come without a badge. It says "Training" so it is not mistaken for an official one. */
export function CertificationEmblem({ name }: { name: EmblemName }) {
  const { label, face, shade, rim, art } = emblems[name]
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className="size-28 font-sans">
      <path d={SHIELD} fill={face} />
      <path d="M128 10 226 40V142C226 196 184 230 128 248Z" fill={shade} />
      <path d={SHIELD} fill="none" stroke={rim} strokeWidth="9" strokeLinejoin="round" />
      {art}
      <text x="128" y="190" textAnchor="middle" fontSize={label.length > 7 ? 25 : 29} fontWeight="800" fill="#fff">
        {label}
      </text>
      <text x="128" y="213" textAnchor="middle" fontSize="15" fontWeight="600" letterSpacing="2" fill={rim}>
        TRAINING
      </text>
    </svg>
  )
}
