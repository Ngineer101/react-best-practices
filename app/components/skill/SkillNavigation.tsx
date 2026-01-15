'use client'

import { useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import type { SkillCard } from '@/app/lib/types'

interface SkillNavigationProps {
  prev: SkillCard | null
  next: SkillCard | null
}

export function SkillNavigation({ prev, next }: SkillNavigationProps) {
  const router = useRouter()

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && prev) {
        router.push(`/skills/${prev.slug}`)
      } else if (e.key === 'ArrowRight' && next) {
        router.push(`/skills/${next.slug}`)
      }
    },
    [prev, next, router]
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="flex items-center justify-between gap-4"
    >
      {prev ? (
        <Link
          href={`/skills/${prev.slug}`}
          className="group flex-1 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </div>
            <div className="text-left overflow-hidden">
              <div className="text-xs text-gray-500 mb-1">Previous</div>
              <div className="text-sm text-white font-medium truncate group-hover:text-blue-400 transition-colors">
                {prev.title}
              </div>
            </div>
          </div>
        </Link>
      ) : (
        <div className="flex-1" />
      )}

      <Link
        href="/"
        className="shrink-0 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all"
      >
        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      </Link>

      {next ? (
        <Link
          href={`/skills/${next.slug}`}
          className="group flex-1 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 hover:bg-white/[0.04] transition-all"
        >
          <div className="flex items-center justify-end gap-3">
            <div className="text-right overflow-hidden">
              <div className="text-xs text-gray-500 mb-1">Next</div>
              <div className="text-sm text-white font-medium truncate group-hover:text-blue-400 transition-colors">
                {next.title}
              </div>
            </div>
            <div className="p-2 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </Link>
      ) : (
        <div className="flex-1" />
      )}

      {/* Keyboard hint */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-gray-500">
        <span>Use</span>
        <kbd className="px-2 py-0.5 rounded bg-white/10 font-mono">←</kbd>
        <kbd className="px-2 py-0.5 rounded bg-white/10 font-mono">→</kbd>
        <span>to navigate</span>
      </div>
    </motion.div>
  )
}
