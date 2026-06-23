'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const lines = [
  { text: 'katanya...', delay: 0.3, size: 'text-5xl md:text-7xl lg:text-8xl' },
  { text: 'belajar coding itu susah.', delay: 1.4, size: 'text-3xl md:text-5xl lg:text-6xl' },
]

function AnimatedLine({ text, delay, size }: { text: string; delay: number; size: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`${size} font-bold tracking-tight cinematic-text leading-none`}
    >
      {text}
    </motion.div>
  )
}

export default function IntroSection() {
  const ref = useRef(null)

  return (
    <section
      ref={ref}
      className="snap-section flex items-center justify-center bg-black relative overflow-hidden"
    >
      {/* Vignette */}
      <div className="absolute inset-0 bg-radial-gradient pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, black 100%)' }}
      />

      <div className="relative z-10 px-8 text-center max-w-5xl mx-auto space-y-6">
        {lines.map((line, i) => (
          <AnimatedLine key={i} {...line} />
        ))}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 1.5 }}
          className="pt-8"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-white/20 text-sm tracking-widest uppercase font-mono"
          >
            scroll
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle horizontal lines */}
      {[20, 80].map((top) => (
        <motion.div
          key={top}
          className="absolute left-0 right-0 h-px bg-white/5"
          style={{ top: `${top}%` }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 2, delay: 2 }}
        />
      ))}
    </section>
  )
}
