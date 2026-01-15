'use client'

import { useEffect, useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { codeToHtml } from 'shiki'

interface AnimatedCodeBlockProps {
  code: string
  language: string
  label?: string
  variant?: 'default' | 'incorrect' | 'correct'
  animateLines?: boolean
  highlightAll?: boolean
}

export function AnimatedCodeBlock({
  code,
  language,
  label,
  variant = 'default',
  animateLines = false,
  highlightAll = false,
}: AnimatedCodeBlockProps) {
  const [highlightedLines, setHighlightedLines] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const lines = useMemo(() => code.split('\n'), [code])

  useEffect(() => {
    async function highlightCode() {
      try {
        // Highlight each line individually for animation
        const highlighted = await Promise.all(
          lines.map(async (line) => {
            if (!line.trim()) {
              return '<span class="line">&nbsp;</span>'
            }
            const html = await codeToHtml(line, {
              lang: language === 'tsx' ? 'tsx' : language === 'typescript' ? 'typescript' : 'javascript',
              theme: 'github-dark',
            })
            // Extract just the code content from the pre/code wrapper
            const match = html.match(/<code[^>]*>([\s\S]*?)<\/code>/)
            return match ? match[1] : line
          })
        )
        setHighlightedLines(highlighted)
      } catch {
        setHighlightedLines(lines.map((line) => `<span>${line || '&nbsp;'}</span>`))
      } finally {
        setIsLoading(false)
      }
    }
    highlightCode()
  }, [code, language, lines])

  const borderColor =
    variant === 'incorrect'
      ? 'border-red-500'
      : variant === 'correct'
      ? 'border-emerald-500'
      : 'border-white/10'

  const headerStyle =
    variant === 'incorrect'
      ? { backgroundColor: 'rgba(239, 68, 68, 0.15)' }
      : variant === 'correct'
      ? { backgroundColor: 'rgba(16, 185, 129, 0.15)' }
      : { backgroundColor: '#0d1117' }

  const labelTextColor =
    variant === 'incorrect'
      ? 'text-red-400'
      : variant === 'correct'
      ? 'text-emerald-400'
      : 'text-gray-400'

  const labelIcon =
    variant === 'incorrect' ? '✗' : variant === 'correct' ? '✓' : '•'

  const labelIconStyle =
    variant === 'incorrect'
      ? { backgroundColor: 'rgba(239, 68, 68, 0.3)' }
      : variant === 'correct'
      ? { backgroundColor: 'rgba(16, 185, 129, 0.3)' }
      : { backgroundColor: 'rgba(255, 255, 255, 0.1)' }

  const highlightColor =
    variant === 'incorrect'
      ? 'bg-red-500/10 border-l-2 border-red-500'
      : variant === 'correct'
      ? 'bg-green-500/10 border-l-2 border-green-500'
      : ''

  return (
    <div
      className={`relative overflow-hidden rounded-xl border ${borderColor} shadow-2xl`}
    >
      {/* Header */}
      {label && (
        <div
          className={`flex items-center gap-3 px-4 py-3 border-b ${borderColor}`}
          style={headerStyle}
        >
          <span
            className={`flex items-center justify-center w-7 h-7 rounded-full text-sm font-bold ${labelTextColor}`}
            style={labelIconStyle}
          >
            {labelIcon}
          </span>
          <span className={`text-sm font-semibold ${labelTextColor}`}>
            {label}
          </span>
          <span className="text-xs text-gray-500 ml-auto font-mono px-2 py-0.5 rounded bg-white/5">
            {language}
          </span>
        </div>
      )}

      {/* Code content */}
      <div className="relative bg-[#0d1117] overflow-x-auto">
        {isLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500" />
          </div>
        ) : (
          <pre className="!m-0 !p-0 !bg-transparent">
            <code className="block p-4 text-sm leading-relaxed font-mono">
              {highlightedLines.map((lineHtml, index) => (
                <motion.div
                  key={index}
                  initial={animateLines ? { opacity: 0, x: -20 } : { opacity: 1 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={
                    animateLines
                      ? {
                          duration: 0.3,
                          delay: index * 0.08,
                          ease: 'easeOut',
                        }
                      : { duration: 0 }
                  }
                  className={`
                    relative px-2 -mx-2 rounded
                    ${highlightAll ? highlightColor : ''}
                    ${highlightAll ? 'py-0.5' : ''}
                  `}
                >
                  {/* Line number */}
                  <span className="inline-block w-8 text-gray-600 text-right mr-4 select-none text-xs">
                    {index + 1}
                  </span>
                  {/* Line content */}
                  <span
                    dangerouslySetInnerHTML={{ __html: lineHtml }}
                    className="[&_.line]:inline"
                  />

                  {/* Animated highlight pulse when highlightAll is true */}
                  {highlightAll && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 0.5, 0] }}
                      transition={{
                        duration: 1,
                        delay: index * 0.05,
                        repeat: 1,
                      }}
                      className={`absolute inset-0 rounded pointer-events-none ${
                        variant === 'incorrect'
                          ? 'bg-red-500/20'
                          : variant === 'correct'
                          ? 'bg-green-500/20'
                          : ''
                      }`}
                    />
                  )}
                </motion.div>
              ))}
            </code>
          </pre>
        )}
      </div>
    </div>
  )
}
