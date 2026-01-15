'use client'

import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { CodeExample } from '@/app/lib/types'
import { AnimatedCodeBlock } from './AnimatedCodeBlock'

type Phase = 'intro' | 'incorrect' | 'highlight-bad' | 'transform' | 'correct' | 'highlight-good' | 'side-by-side'

interface CodeComparisonProps {
  examples: CodeExample[]
  autoPlay?: boolean
}

export function CodeComparison({ examples, autoPlay = true }: CodeComparisonProps) {
  const [phase, setPhase] = useState<Phase>('intro')
  const [isPlaying, setIsPlaying] = useState(autoPlay)

  // Find incorrect and correct examples with better matching
  const { incorrectExample, correctExample } = useMemo(() => {
    let incorrect = examples.find(
      (e) => e.label.toLowerCase().includes('incorrect')
    )
    let correct = examples.find(
      (e) => e.label.toLowerCase().includes('correct')
    )

    // Fallback: look for "bad" / "good" keywords
    if (!incorrect) {
      incorrect = examples.find((e) => e.label.toLowerCase().includes('bad'))
    }
    if (!correct) {
      correct = examples.find((e) => e.label.toLowerCase().includes('good'))
    }

    // Final fallback: use first two examples
    if (!incorrect && examples.length >= 1) incorrect = examples[0]
    if (!correct && examples.length >= 2) correct = examples[1]

    return { incorrectExample: incorrect, correctExample: correct }
  }, [examples])

  const hasComparison = incorrectExample && correctExample && incorrectExample !== correctExample

  const phases: Phase[] = ['intro', 'incorrect', 'highlight-bad', 'transform', 'correct', 'highlight-good', 'side-by-side']

  const advancePhase = useCallback(() => {
    setPhase((current) => {
      const currentIndex = phases.indexOf(current)
      if (currentIndex < phases.length - 1) {
        return phases[currentIndex + 1]
      }
      return current
    })
  }, [])

  const resetAnimation = useCallback(() => {
    setPhase('intro')
    setIsPlaying(true)
  }, [])

  useEffect(() => {
    if (!isPlaying || !hasComparison) return

    const durations: Record<Phase, number> = {
      intro: 500,
      incorrect: 2000,
      'highlight-bad': 1500,
      transform: 1200,
      correct: 2000,
      'highlight-good': 1500,
      'side-by-side': 0,
    }

    const duration = durations[phase]
    if (duration === 0) {
      setIsPlaying(false)
      return
    }

    const timer = setTimeout(advancePhase, duration)
    return () => clearTimeout(timer)
  }, [phase, isPlaying, advancePhase, hasComparison])

  // If only one example or no comparison available
  if (!hasComparison) {
    return (
      <div className="space-y-6">
        {examples.map((example, index) => (
          <AnimatedCodeBlock
            key={index}
            code={example.code}
            language={example.language}
            label={example.label}
            variant="default"
            animateLines={true}
          />
        ))}
      </div>
    )
  }

  const currentPhaseIndex = phases.indexOf(phase)

  return (
    <div className="space-y-6">
      {/* Phase indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          {phases.map((p, index) => (
            <div key={p} className="flex items-center">
              <button
                onClick={() => {
                  setPhase(p)
                  setIsPlaying(false)
                }}
                className={`
                  w-2.5 h-2.5 rounded-full transition-all duration-300
                  ${currentPhaseIndex >= index
                    ? p.includes('incorrect') || p === 'highlight-bad'
                      ? 'bg-red-500'
                      : p.includes('correct') || p === 'highlight-good'
                      ? 'bg-green-500'
                      : p === 'transform'
                      ? 'bg-blue-500'
                      : p === 'side-by-side'
                      ? 'bg-purple-500'
                      : 'bg-white/60'
                    : 'bg-white/20 hover:bg-white/40'
                  }
                  ${phase === p ? 'scale-125 ring-2 ring-white/20' : ''}
                `}
                title={p.replace('-', ' ')}
              />
              {index < phases.length - 1 && (
                <div
                  className={`w-4 h-0.5 transition-colors duration-300 ${
                    currentPhaseIndex > index ? 'bg-white/40' : 'bg-white/10'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={resetAnimation}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-gray-400 hover:text-white text-sm"
            title="Replay animation"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Replay
          </button>
        </div>
      </div>

      {/* Animation container */}
      <AnimatePresence mode="wait">
        {phase === 'side-by-side' ? (
          <motion.div
            key="side-by-side"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <AnimatedCodeBlock
                code={incorrectExample.code}
                language={incorrectExample.language}
                label={incorrectExample.label}
                variant="incorrect"
                animateLines={false}
              />
            </motion.div>
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut', delay: 0.15 }}
            >
              <AnimatedCodeBlock
                code={correctExample.code}
                language={correctExample.language}
                label={correctExample.label}
                variant="correct"
                animateLines={false}
              />
            </motion.div>
          </motion.div>
        ) : phase === 'intro' ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-red-500/20 to-green-500/20 flex items-center justify-center mb-4"
            >
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </motion.div>
            <p className="text-gray-400">Preparing code comparison...</p>
          </motion.div>
        ) : phase === 'transform' ? (
          <motion.div
            key="transform"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, type: 'spring' }}
                className="w-20 h-20 rounded-full bg-blue-500/20 backdrop-blur-sm flex items-center justify-center border border-blue-500/30"
              >
                <motion.svg
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, ease: 'linear', repeat: Infinity }}
                  className="w-10 h-10 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </motion.svg>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <AnimatedCodeBlock
                code={incorrectExample.code}
                language={incorrectExample.language}
                label="Transforming..."
                variant="default"
                animateLines={false}
              />
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key={phase}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            {(phase === 'incorrect' || phase === 'highlight-bad') && (
              <AnimatedCodeBlock
                code={incorrectExample.code}
                language={incorrectExample.language}
                label={incorrectExample.label}
                variant="incorrect"
                animateLines={phase === 'incorrect'}
                highlightAll={phase === 'highlight-bad'}
              />
            )}

            {(phase === 'correct' || phase === 'highlight-good') && (
              <AnimatedCodeBlock
                code={correctExample.code}
                language={correctExample.language}
                label={correctExample.label}
                variant="correct"
                animateLines={phase === 'correct'}
                highlightAll={phase === 'highlight-good'}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Additional examples if more than 2 */}
      {examples.length > 2 && (
        <div className="mt-8 space-y-6">
          <h3 className="text-lg font-semibold text-white">Additional Examples</h3>
          {examples
            .filter((e) => e !== incorrectExample && e !== correctExample)
            .map((example, index) => (
              <AnimatedCodeBlock
                key={index}
                code={example.code}
                language={example.language}
                label={example.label}
                variant="default"
                animateLines={false}
              />
            ))}
        </div>
      )}
    </div>
  )
}
