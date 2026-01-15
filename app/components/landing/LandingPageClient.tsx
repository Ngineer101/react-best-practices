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
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Attribution */}
            <div className="text-center md:text-left">
              <p className="text-gray-500 text-sm">
                Skills content from{' '}
                <a
                  href="https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors underline underline-offset-2"
                >
                  Vercel Labs
                </a>
              </p>
              <p className="text-gray-600 text-xs mt-1">
                Built with Next.js, React, and Tailwind CSS
              </p>
            </div>

            {/* Social link */}
            <a
              href="https://x.com/nwbotha"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all text-gray-400 hover:text-white text-sm"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              <span>@nwbotha</span>
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
