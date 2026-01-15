'use client'

import type { Category } from '@/app/lib/types'
import { CATEGORY_CONFIG } from '@/app/lib/types'

interface CategoryTagProps {
  category: Category
  size?: 'sm' | 'md'
  onClick?: () => void
  active?: boolean
}

export function CategoryTag({ category, size = 'md', onClick, active = false }: CategoryTagProps) {
  const config = CATEGORY_CONFIG[category]

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
  }

  const baseClasses = `
    inline-flex items-center rounded-full border font-medium transition-all duration-200
    ${sizeClasses[size]}
    ${config.color}
  `

  const interactiveClasses = onClick
    ? 'cursor-pointer hover:scale-105 hover:brightness-125'
    : ''

  const activeClasses = active
    ? 'ring-2 ring-white/30 brightness-125'
    : ''

  if (onClick) {
    return (
      <button
        onClick={onClick}
        className={`${baseClasses} ${interactiveClasses} ${activeClasses}`}
      >
        {config.label}
      </button>
    )
  }

  return (
    <span className={baseClasses}>
      {config.label}
    </span>
  )
}
