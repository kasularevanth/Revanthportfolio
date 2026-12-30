export type Accent = 'amber' | 'sky' | 'violet'

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  id: string
  name: string
  kind: string
  accent: Accent
  featured?: boolean
  summary: string
  highlights: string[]
  stack: string[]
  /** Public places to see it: website, app store and so on */
  links?: ProjectLink[]
}

export interface Job {
  period: string
  company: string
  role: string
  place: string
  points: string[]
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface NavItem {
  id: string
  label: string
}
