'use client'

import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const floatingSnippets = [
  { code: 'const dream = true', x: '10%', y: '20%', delay: 0, duration: 7 },
  { code: 'if (curious) { learn() }', x: '70%', y: '15%', delay: 1, duration: 9 },
  { code: '<div class="life">', x: '20%', y: '70%', delay: 2, duration: 8 },
  { code: 'npm install passion', x: '75%', y: '60%', delay: 0.5, duration: 10 },
  { code: 'git commit -m "keep going"', x: '45%', y: '80%', delay: 1.5, duration: 7 },
  { code: 'while(true) { code(); }', x: '5%', y: '45%', delay: 2.5, duration: 9 },
  { code: 'export default me', x: '80%', y: '40%', delay: 0.8, duration: 8 },
  { code: '// never stop', x: '40%', y: '10%', delay: 1.2, duration: 11 },
]

export default function JourneySection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [30, -30])

  return (
    <section
      ref={ref}
      className="snap-section flex items-center justify-center bg-black relative overflow-hidden"
    >
      {/* Floating code snippets */}
      {floatingSnippets.map((s, i) => (
        <motion.div
          key={i}
          className="absolute font-mono text-xs text-white/10 pointer-events-none select-none"
          style={{ left: s.x, top: s.y }}
          initial={{ opacity: 0 }}
          animate={inView ? {
            opacity: [0, 0.15, 0.08, 0.2, 0.1],
            y: [0, -20, -5, -30, 0],
          } : {}}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {s.code}
        </motion.div>
      ))}

      {/* Center content */}
      <motion.div
        style={{ y }}
        className="relative z-10 text-center px-8 max-w-3xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-5xl md:text-7xl font-bold tracking-tight"
          >
            ternyata...
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 1 }}
            className="text-3xl md:text-5xl font-light text-white/70 tracking-tight"
          >
            aku malah keterusan.
          </motion.div>
        </motion.div>

        {/* Decorative lines */}
        <motion.div
          className="flex items-center justify-center gap-4 mt-16"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 2, duration: 1 }}
        >
          <div className="h-px w-20 bg-gradient-to-r from-transparent to-white/20" />
          <div className="text-white/20 text-xs font-mono tracking-widest">∞</div>
          <div className="h-px w-20 bg-gradient-to-l from-transparent to-white/20" />
        </motion.div>
      </motion.div>

      {/* Glow center */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 2 }}
        style={{
          background: 'radial-gradient(ellipse 40% 40% at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 70%)',
        }}
      />
    </section>
  )
}
