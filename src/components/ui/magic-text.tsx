"use client"

import * as React from "react"
import { motion, useScroll, useTransform, type MotionValue } from "motion/react"
import { useRef } from "react"

export interface MagicTextProps {
  text: string
  className?: string
  renderHighlight?: (phrase: string) => React.ReactNode
  highlightPhrase?: string
}

interface WordProps {
  children: React.ReactNode
  progress: MotionValue<number>
  range: [number, number]
}

const Word: React.FC<WordProps> = ({ children, progress, range }) => {
  const opacity = useTransform(progress, range, [0.15, 1])

  return (
    <span className="relative mt-[12px] mr-[0.28em] inline-block text-[clamp(1.35rem,2.4vw,2rem)] font-semibold leading-[1.35]">
      <span className="opacity-20">{children}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  )
}

export const MagicText: React.FC<MagicTextProps> = ({
  text,
  className = "",
  highlightPhrase,
  renderHighlight,
}) => {
  const container = useRef<HTMLParagraphElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.9", "start 0.35"],
  })

  // Split into tokens, keeping highlightPhrase as a single token if present
  const tokens: { label: string; isHighlight: boolean }[] = []
  if (highlightPhrase && text.includes(highlightPhrase)) {
    const parts = text.split(highlightPhrase)
    parts.forEach((part, idx) => {
      const words = part.trim().split(/\s+/).filter(Boolean)
      words.forEach((w) => tokens.push({ label: w, isHighlight: false }))
      if (idx < parts.length - 1) {
        tokens.push({ label: highlightPhrase, isHighlight: true })
      }
    })
  } else {
    text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => tokens.push({ label: w, isHighlight: false }))
  }

  return (
    <p ref={container} className={`flex flex-wrap ${className}`}>
      {tokens.map((tok, i) => {
        const start = i / tokens.length
        const end = start + 1 / tokens.length

        return (
          <Word key={i} progress={scrollYProgress} range={[start, end]}>
            {tok.isHighlight && renderHighlight ? renderHighlight(tok.label) : tok.label}
          </Word>
        )
      })}
    </p>
  )
}
