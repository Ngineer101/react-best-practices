import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Skill, SkillCard, Category, CodeExample, ImpactLevel } from './types'

const SKILLS_DIR = path.join(process.cwd(), 'public', 'skills')

function getCategoryFromSlug(slug: string): Category {
  if (slug.startsWith('rendering-')) return 'rendering'
  if (slug.startsWith('rerender-')) return 'rerender'
  if (slug.startsWith('bundle-')) return 'bundle'
  if (slug.startsWith('async-')) return 'async'
  if (slug.startsWith('server-')) return 'server'
  if (slug.startsWith('client-')) return 'client'
  if (slug.startsWith('js-')) return 'js'
  if (slug.startsWith('advanced-')) return 'advanced'
  return 'js'
}

function parseCodeExamples(content: string): CodeExample[] {
  const examples: CodeExample[] = []

  // Match code blocks with their preceding labels
  const codeBlockRegex = /\*\*([^*]+)\*\*[:\s]*\n+```(\w+)\n([\s\S]*?)```/g
  let match

  while ((match = codeBlockRegex.exec(content)) !== null) {
    const label = match[1].trim()
    const language = match[2]
    const code = match[3].trim()

    examples.push({ label, code, language })
  }

  return examples
}

function extractDescription(content: string): string {
  // Get text between the heading and the first code example
  const lines = content.split('\n')
  let description = ''
  let foundHeading = false

  for (const line of lines) {
    if (line.startsWith('## ')) {
      foundHeading = true
      continue
    }
    if (foundHeading && line.startsWith('**')) {
      break
    }
    if (foundHeading && line.trim()) {
      description += line + ' '
    }
  }

  return description.trim()
}

export function getAllSkillSlugs(): string[] {
  const files = fs.readdirSync(SKILLS_DIR)
  return files
    .filter((file) => file.endsWith('.md'))
    .map((file) => file.replace('.md', ''))
}

export function getSkillBySlug(slug: string): Skill {
  const filePath = path.join(SKILLS_DIR, `${slug}.md`)
  const fileContent = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(fileContent)

  const tags = typeof data.tags === 'string'
    ? data.tags.split(',').map((t: string) => t.trim())
    : data.tags || []

  return {
    slug,
    title: data.title,
    impact: data.impact as ImpactLevel,
    impactDescription: data.impactDescription,
    tags,
    category: getCategoryFromSlug(slug),
    description: extractDescription(content),
    codeExamples: parseCodeExamples(content),
    rawContent: content,
  }
}

export function getAllSkills(): Skill[] {
  const slugs = getAllSkillSlugs()
  return slugs.map((slug) => getSkillBySlug(slug))
}

export function getAllSkillCards(): SkillCard[] {
  const skills = getAllSkills()
  return skills.map((skill) => ({
    slug: skill.slug,
    title: skill.title,
    impact: skill.impact,
    impactDescription: skill.impactDescription,
    category: skill.category,
    tags: skill.tags,
  }))
}

export function getSkillNavigation(currentSlug: string): {
  prev: SkillCard | null
  next: SkillCard | null
  current: number
  total: number
} {
  const skills = getAllSkillCards()
  const currentIndex = skills.findIndex((s) => s.slug === currentSlug)

  return {
    prev: currentIndex > 0 ? skills[currentIndex - 1] : null,
    next: currentIndex < skills.length - 1 ? skills[currentIndex + 1] : null,
    current: currentIndex + 1,
    total: skills.length,
  }
}

export function getSkillsByCategory(category: Category): SkillCard[] {
  return getAllSkillCards().filter((skill) => skill.category === category)
}

export function searchSkills(query: string): SkillCard[] {
  const lowerQuery = query.toLowerCase()
  return getAllSkillCards().filter(
    (skill) =>
      skill.title.toLowerCase().includes(lowerQuery) ||
      skill.tags.some((tag) => tag.toLowerCase().includes(lowerQuery)) ||
      skill.impactDescription.toLowerCase().includes(lowerQuery)
  )
}
