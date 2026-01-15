export type ImpactLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM-HIGH' | 'MEDIUM' | 'LOW-MEDIUM' | 'LOW'

export type Category =
  | 'rendering'
  | 'rerender'
  | 'bundle'
  | 'async'
  | 'server'
  | 'client'
  | 'js'
  | 'advanced'

export interface CodeExample {
  label: string
  code: string
  language: string
}

export interface SkillFrontmatter {
  title: string
  impact: ImpactLevel
  impactDescription: string
  tags: string[]
}

export interface Skill {
  slug: string
  title: string
  impact: ImpactLevel
  impactDescription: string
  tags: string[]
  category: Category
  description: string
  codeExamples: CodeExample[]
  rawContent: string
}

export interface SkillCard {
  slug: string
  title: string
  impact: ImpactLevel
  impactDescription: string
  category: Category
  tags: string[]
}

export const CATEGORY_CONFIG: Record<Category, { label: string; color: string }> = {
  rendering: { label: 'Rendering', color: 'bg-purple-500/20 text-purple-400 border-purple-500/30' },
  rerender: { label: 'Re-renders', color: 'bg-blue-500/20 text-blue-400 border-blue-500/30' },
  bundle: { label: 'Bundle', color: 'bg-green-500/20 text-green-400 border-green-500/30' },
  async: { label: 'Async', color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' },
  server: { label: 'Server', color: 'bg-orange-500/20 text-orange-400 border-orange-500/30' },
  client: { label: 'Client', color: 'bg-pink-500/20 text-pink-400 border-pink-500/30' },
  js: { label: 'JavaScript', color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' },
  advanced: { label: 'Advanced', color: 'bg-red-500/20 text-red-400 border-red-500/30' },
}

export const IMPACT_CONFIG: Record<ImpactLevel, { label: string; color: string; glow: string }> = {
  CRITICAL: {
    label: 'Critical',
    color: 'bg-red-500/20 text-red-400 border-red-500/50',
    glow: 'shadow-red-500/20'
  },
  HIGH: {
    label: 'High',
    color: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
    glow: 'shadow-orange-500/20'
  },
  'MEDIUM-HIGH': {
    label: 'Medium-High',
    color: 'bg-amber-500/20 text-amber-400 border-amber-500/50',
    glow: 'shadow-amber-500/20'
  },
  MEDIUM: {
    label: 'Medium',
    color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
    glow: 'shadow-yellow-500/20'
  },
  LOW: {
    label: 'Low',
    color: 'bg-green-500/20 text-green-400 border-green-500/50',
    glow: 'shadow-green-500/20'
  },
  'LOW-MEDIUM': {
    label: 'Low-Medium',
    color: 'bg-lime-500/20 text-lime-400 border-lime-500/50',
    glow: 'shadow-lime-500/20'
  },
}
