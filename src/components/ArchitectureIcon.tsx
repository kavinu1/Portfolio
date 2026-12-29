import {
  Bot,
  ChartLine,
  Cloud,
  CodeXml,
  FileText,
  Flame,
  Globe,
  LayoutDashboard,
  ScrollText,
  Server,
  Smartphone,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import type { ArchitectureIconName } from '../types'
import { GitHubIcon } from './BrandIcons'

const icons: Record<Exclude<ArchitectureIconName, 'github'>, LucideIcon> = {
  metrics: ChartLine,
  logs: ScrollText,
  code: CodeXml,
  ai: Bot,
  report: FileText,
  web: Globe,
  dashboard: LayoutDashboard,
  mobile: Smartphone,
  server: Server,
  firebase: Flame,
  pipeline: Workflow,
  hosting: Cloud,
}

interface ArchitectureIconProps {
  name: ArchitectureIconName
  className?: string
}

export function ArchitectureIcon({ name, className = 'size-5' }: ArchitectureIconProps) {
  if (name === 'github') return <GitHubIcon className={className} />
  const Icon = icons[name]
  return <Icon aria-hidden="true" className={className} />
}
