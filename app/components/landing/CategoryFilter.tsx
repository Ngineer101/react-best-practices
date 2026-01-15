'use client'

import { motion } from 'framer-motion'
import type { Category } from '@/app/lib/types'
import { CATEGORY_CONFIG } from '@/app/lib/types'

interface CategoryFilterProps {
  selected: Category | null
  onSelect: (category: Category | null) => void
  counts: Record<Category, number>
}

const categories: Category[] = [
  'rendering',
  'rerender',
  'bundle',
  'async',
  'server',
  'client',
  'js',
  'advanced',
]

export function CategoryFilter({ selected, onSelect, counts }: CategoryFilterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <button
        onClick={() => onSelect(null)}
        className={`
          px-4 py-2 rounded-full text-sm font-medium transition-all duration-200
          ${selected === null
            ? 'bg-white text-black'
            : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
          }
        `}
      >
        All ({Object.values(counts).reduce((a, b) => a + b, 0)})
      </button>

      {categories.map((category) => {
        const config = CATEGORY_CONFIG[category]
        const isActive = selected === category

        return (
          <button
            key={category}
            onClick={() => onSelect(isActive ? null : category)}
            className={`
              px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border
              ${isActive
                ? `${config.color} ring-2 ring-white/20`
                : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10 hover:text-white'
              }
            `}
          >
            {config.label} ({counts[category] || 0})
          </button>
        )
      })}
    </motion.div>
  )
}
