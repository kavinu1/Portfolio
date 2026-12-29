interface Link {
  label: string
  url: string
}

export interface PipelineStage {
  name: string
  tools: string[]
}

interface Education {
  qualification: string
  institution?: string
  dates: string
  detail?: string
}

export interface Profile {
  name: string
  title: string
  /** A short introduction for the top of the home page. */
  about: string
  summary: string
  location: string
  email: string
  linkedin: string
  github: string
  resumePath: string
  languages: string[]
  education: Education[]
  pipeline: PipelineStage[]
}

export interface SkillGroup {
  category: string
  skills: string[]
  /** Primary groups lead the home page; the rest are listed beneath them. */
  primary: boolean
}

export interface Experience {
  role: string
  company: string
  location: string
  dates: string
  summary: string
  achievements: { title: string; description: string }[]
  tools: string[]
}

export type ArchitectureIconName =
  | 'metrics'
  | 'logs'
  | 'code'
  | 'ai'
  | 'report'
  | 'web'
  | 'dashboard'
  | 'mobile'
  | 'server'
  | 'firebase'
  | 'github'
  | 'pipeline'
  | 'hosting'

interface ArchitectureNode {
  name: string
  icon: ArchitectureIconName
  role: string
}

/** One row of an architecture diagram. Nodes in the same stage sit together; arrows join the stages in order. */
export interface ArchitectureFlow {
  title: string
  stages: ArchitectureNode[][]
}

/** The large picture on a project's card and page. */
type ProjectVisual =
  | { kind: 'screenshot'; src: string; alt: string }
  /** The animated diagram in ContainerHealthDiagram.tsx. */
  | { kind: 'container-health' }

export interface Project {
  slug: string
  title: string
  tagline: string
  featured: boolean
  team: boolean
  problem: string
  visual: ProjectVisual
  architecture: ArchitectureFlow[]
  tools: string[]
  implementation: string[]
  result: string[]
  links: Link[]
}

export type EmblemName = 'devops' | 'java' | 'python' | 'data'

/** Courses that come without an official badge get a drawn emblem instead. */
type CertificationArt =
  /** A path under /public, e.g. "/badges/lfs101.webp". */
  { badge: string; emblem?: undefined } | { badge?: undefined; emblem: EmblemName }

export type Certification = CertificationArt & {
  name: string
  issuer: string
  kind: 'Certification' | 'Training'
  issued: string
  /** Leave out for courses that have no expiry date. */
  expires?: string
  verifyUrl: string
}

export type JourneyKind = 'education' | 'training' | 'certification' | 'work'

export interface JourneyEntry {
  date: string
  title: string
  organisation: string
  description: string
  kind: JourneyKind
  /** A short label for the moments that changed direction, e.g. "Turning point". */
  highlight?: string
}

export interface PageMeta {
  title: string
  description: string
}
