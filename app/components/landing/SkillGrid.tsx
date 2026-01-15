'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import type { SkillCard } from '@/app/lib/types'
import { CATEGORY_CONFIG } from '@/app/lib/types'

interface SkillGridProps {
  skills: SkillCard[]
}

export function SkillGrid({ skills }: SkillGridProps) {
  if (skills.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20"
      >
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">No skills found</h3>
        <p className="text-gray-500">Try adjusting your search or filter</p>
      </motion.div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {skills.map((skill, index) => (
        <SkillCardItem key={skill.slug} skill={skill} index={index} />
      ))}
    </div>
  )
}

function SkillCardItem({ skill, index }: { skill: SkillCard; index: number }) {
  const categoryConfig = CATEGORY_CONFIG[skill.category]

  // Impact determines the accent color (subtle, muted tones)
  const impactAccent = {
    CRITICAL: {
      border: 'border-l-red-400/50',
      glow: 'hover:shadow-red-500/5',
    },
    HIGH: {
      border: 'border-l-orange-400/50',
      glow: 'hover:shadow-orange-500/5',
    },
    'MEDIUM-HIGH': {
      border: 'border-l-amber-400/50',
      glow: 'hover:shadow-amber-500/5',
    },
    MEDIUM: {
      border: 'border-l-yellow-400/50',
      glow: 'hover:shadow-yellow-500/5',
    },
    'LOW-MEDIUM': {
      border: 'border-l-lime-400/50',
      glow: 'hover:shadow-lime-500/5',
    },
    LOW: {
      border: 'border-l-emerald-400/50',
      glow: 'hover:shadow-emerald-500/5',
    },
  }[skill.impact] || {
    border: 'border-l-gray-500/50',
    glow: '',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.03, 0.3) }}
    >
      <Link href={`/skills/${skill.slug}`}>
        <div
          className={`
            group relative h-full p-5 rounded-xl
            bg-white/[0.02] hover:bg-white/[0.04]
            border border-l-[3px] border-white/[0.04] ${impactAccent.border}
            transition-all duration-300
            hover:shadow-xl ${impactAccent.glow}
          `}
        >
          {/* Header: Category badge only */}
          <div className="flex items-center justify-between mb-3">
            <span
              className={`px-2.5 py-1 rounded-md text-xs font-medium ${categoryConfig.color}`}
            >
              {categoryConfig.label}
            </span>

            {/* Arrow on hover */}
            <svg
              className="w-4 h-4 text-gray-600 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>

          {/* Title */}
          <h3 className="text-base font-semibold text-white mb-2 leading-snug group-hover:text-blue-400 transition-colors line-clamp-2">
            {skill.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
            {skill.impactDescription}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
