'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import type { Skill, SkillCard } from '@/app/lib/types'
import { CATEGORY_CONFIG } from '@/app/lib/types'
import { ImpactBadge } from '@/app/components/ui/ImpactBadge'
import { CategoryTag } from '@/app/components/ui/CategoryTag'
import { CodeComparison } from '@/app/components/skill/CodeComparison'
import { SkillNavigation } from '@/app/components/skill/SkillNavigation'
import { ProgressBar } from '@/app/components/skill/ProgressBar'

interface SkillPageClientProps {
  skill: Skill
  navigation: {
    prev: SkillCard | null
    next: SkillCard | null
    current: number
    total: number
  }
}

export function SkillPageClient({ skill, navigation }: SkillPageClientProps) {
  return (
    <main className="min-h-screen py-8 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          {/* Back link and progress */}
          <div className="flex items-center justify-between mb-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="text-sm">Back to all skills</span>
            </Link>
            <div className="w-48">
              <ProgressBar current={navigation.current} total={navigation.total} />
            </div>
          </div>

          {/* Category and Impact */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <CategoryTag category={skill.category} />
            <ImpactBadge impact={skill.impact} />
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {skill.title}
          </h1>

          {/* Description */}
          <p className="text-lg text-gray-400 mb-6">
            {skill.description || skill.impactDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {skill.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-sm bg-white/5 text-gray-400 border border-white/10"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.header>

        {/* Code Comparison */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </span>
            Code Comparison
          </h2>
          <CodeComparison examples={skill.codeExamples} />
        </motion.section>

        {/* Why it matters */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-12"
        >
          <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/5">
            <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Why This Matters
            </h2>
            <p className="text-gray-300">
              <span className="font-medium text-white">Impact: </span>
              {skill.impactDescription}. This optimization is classified as{' '}
              <span className={`font-medium ${
                skill.impact === 'CRITICAL' ? 'text-red-400' :
                skill.impact === 'HIGH' ? 'text-orange-400' :
                skill.impact === 'MEDIUM-HIGH' ? 'text-amber-400' :
                skill.impact === 'MEDIUM' ? 'text-yellow-400' :
                skill.impact === 'LOW-MEDIUM' ? 'text-lime-400' :
                'text-green-400'
              }`}>
                {skill.impact}
              </span>{' '}
              priority for production applications.
            </p>
          </div>
        </motion.section>

        {/* Navigation */}
        <SkillNavigation prev={navigation.prev} next={navigation.next} />
      </div>
    </main>
  )
}
