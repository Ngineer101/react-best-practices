'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { codeToHtml } from 'shiki'

interface CodeBlockProps {
  code: string
  language: string
  label?: string
  variant?: 'default' | 'incorrect' | 'correct'
  animate?: boolean
}

export function CodeBlock({ code, language, label, variant = 'default', animate = true }: CodeBlockProps) {
  const [html, setHtml] = useState<string>('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function highlight() {
      try {
        const highlighted = await codeToHtml(code, {
          lang: language === 'tsx' ? 'tsx' : language === 'typescript' ? 'typescript' : 'javascript',
          theme: 'github-dark',
        })
        setHtml(highlighted)
      } catch {
        setHtml(`<pre><code>${code}</code></pre>`)
      } finally {
        setIsLoading(false)
      }
    }
    highlight()
  }, [code, language])

  const borderColor = variant === 'incorrect'
    ? 'border-red-500/30'
    : variant === 'correct'
    ? 'border-green-500/30'
    : 'border-white/10'

  const labelColor = variant === 'incorrect'
    ? 'bg-red-500/20 text-red-400'
    : variant === 'correct'
    ? 'bg-green-500/20 text-green-400'
    : 'bg-white/10 text-gray-400'

  const glowEffect = variant === 'incorrect'
    ? 'shadow-red-500/5'
    : variant === 'correct'
    ? 'shadow-green-500/5'
    : ''

  const Container = animate ? motion.div : 'div'
  const animationProps = animate
    ? {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
      }
    : {}

  return (
    <Container
      {...animationProps}
      className={`
        relative overflow-hidden rounded-xl border
        ${borderColor} ${glowEffect}
        shadow-2xl
      `}
    >
      {label && (
        <div className={`flex items-center gap-2 px-4 py-2 border-b ${borderColor}`}>
          <span className={`px-2 py-0.5 rounded text-xs font-medium ${labelColor}`}>
            {variant === 'incorrect' ? '✗' : variant === 'correct' ? '✓' : '•'} {label}
          </span>
          <span className="text-xs text-gray-500 ml-auto font-mono">{language}</span>
        </div>
      )}
      <div className="relative">
        {isLoading ? (
          <div className="flex items-center justify-center h-32 bg-[#0d1117]">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500" />
          </div>
        ) : (
          <div
            className="[&>pre]:!m-0 [&>pre]:!rounded-none [&>pre]:!bg-[#0d1117] [&>pre]:text-sm [&>pre]:leading-relaxed overflow-x-auto"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        )}
      </div>
    </Container>
  )
}
