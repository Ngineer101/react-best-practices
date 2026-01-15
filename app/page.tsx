import { getAllSkillCards } from './lib/skills'
import type { Category } from './lib/types'
import { LandingPageClient } from './components/landing/LandingPageClient'

export default function Home() {
  const skills = getAllSkillCards()

  // Calculate category counts
  const categoryCounts = skills.reduce((acc, skill) => {
    acc[skill.category] = (acc[skill.category] || 0) + 1
    return acc
  }, {} as Record<Category, number>)

  // Get unique categories count
  const uniqueCategories = Object.keys(categoryCounts).length

  return (
    <LandingPageClient
      skills={skills}
      categoryCounts={categoryCounts}
      totalSkills={skills.length}
      uniqueCategories={uniqueCategories}
    />
  )
}
