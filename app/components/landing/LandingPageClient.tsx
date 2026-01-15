'use client'

import { useState, useMemo } from 'react'
import type { SkillCard, Category } from '@/app/lib/types'
import { Hero } from './Hero'
import { CategoryFilter } from './CategoryFilter'
import { SkillGrid } from './SkillGrid'
import { SearchInput } from '../ui/SearchInput'

interface LandingPageClientProps {
  skills: SkillCard[]
  categoryCounts: Record<Category, number>
  totalSkills: number
  uniqueCategories: number
}

export function LandingPageClient({
  skills,
  categoryCounts,
  totalSkills,
  uniqueCategories,
}: LandingPageClientProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)

  const filteredSkills = useMemo(() => {
    return skills.filter((skill) => {
      const matchesSearch =
        searchQuery === '' ||
        skill.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        skill.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        skill.impactDescription.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = selectedCategory === null || skill.category === selectedCategory

      return matchesSearch && matchesCategory
    })
  }, [skills, searchQuery, selectedCategory])

  return (
    <main className="min-h-screen">
      <Hero totalSkills={totalSkills} categories={uniqueCategories} />

      <section id="skills" className="px-6 py-20 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">All Skills</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Browse through our collection of React best practices. Each skill includes
            interactive code examples showing common mistakes and optimal solutions.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="space-y-6 mb-12">
          <div className="max-w-md mx-auto">
            <SearchInput
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Search skills by name, tag, or description..."
            />
          </div>
          <CategoryFilter
            selected={selectedCategory}
            onSelect={setSelectedCategory}
            counts={categoryCounts}
          />
        </div>

        {/* Results count */}
        <div className="mb-6 text-center">
          <span className="text-sm text-gray-500">
            Showing {filteredSkills.length} of {totalSkills} skills
          </span>
        </div>

        {/* Skills Grid */}
        <SkillGrid skills={filteredSkills} />
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-500 text-sm">
            Built with Next.js, React, and Tailwind CSS.
            Inspired by Vercel&apos;s engineering best practices.
          </p>
        </div>
      </footer>
    </main>
  )
}
