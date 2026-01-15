'use client'

import { motion } from 'framer-motion'
import type { ImpactLevel } from '@/app/lib/types'
import { IMPACT_CONFIG } from '@/app/lib/types'

interface ImpactBadgeProps {
  impact: ImpactLevel
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

export function ImpactBadge({ impact, size = 'md', showLabel = true }: ImpactBadgeProps) {
  const config = IMPACT_CONFIG[impact]

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  }

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`
        inline-flex items-center gap-1.5 rounded-full border font-medium
        ${config.color}
        ${sizeClasses[size]}
        shadow-lg ${config.glow}
      `}
    >
      <span className="relative flex h-2 w-2">
        <span
          className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
            impact === 'CRITICAL' ? 'bg-red-400' :
            impact === 'HIGH' ? 'bg-orange-400' :
            impact === 'MEDIUM-HIGH' ? 'bg-amber-400' :
            impact === 'MEDIUM' ? 'bg-yellow-400' :
            impact === 'LOW-MEDIUM' ? 'bg-lime-400' :
            'bg-green-400'
          }`}
        />
        <span
          className={`relative inline-flex h-2 w-2 rounded-full ${
            impact === 'CRITICAL' ? 'bg-red-500' :
            impact === 'HIGH' ? 'bg-orange-500' :
            impact === 'MEDIUM-HIGH' ? 'bg-amber-500' :
            impact === 'MEDIUM' ? 'bg-yellow-500' :
            impact === 'LOW-MEDIUM' ? 'bg-lime-500' :
            'bg-green-500'
          }`}
        />
      </span>
      {showLabel && config.label}
    </motion.span>
  )
}
