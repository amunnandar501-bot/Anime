'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const sentences = [
  { text: 'awalnya cuma penasaran.', weight: 'font-light', size: 'text-4xl md:text-6xl lg:text-7xl' },
  { text: 'cuma pengen tau html itu apa.', weight: 'font-thin', size: 'text-2xl md:text-4xl lg:text-5xl text-white/60' },
]

export default function BeginningSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })

  return (
    <section
      ref={ref}
      className="snap-section flex items-center justify-center bg-black relative overflow-hidden"
    >
      {/* Gradient left accent */}
      <motion.div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-px h-40 bg-gradient-to-b from-transparent via-white/20 to-transparent"
        initial={{ scaleY: 0 }}
        animate={inView ? { scaleY: 1 } : {}}
        transition={{ duration: 1.5, delay: 0.3 }}
      />

      <div className="relative z-10 px-8 max-w-4xl mx-auto">
        {sentences.map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30, filter: 'blur(8px)' }}
            animate={inView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
            transition={{ duration: 1.4, delay: i * 0.8 + 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`${s.size} ${s.weight} tracking-tight cinematic-text mb-4`}
          >
            {s.text}
          </motion.div>
        ))}

        {/* Year / context tag */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 2.2, duration: 1 }}
          className="mt-12 font-mono text-xs text-white/20 tracking-widest"
        >
          — awal mula
        </motion.div>
      </div>

      {/* Background glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 2, delay: 0.5 }}
        style={{
          background: 'radial-gradient(ellipse 60% 60% at 10% 50%, rgba(255,255,255,0.02) 0%, transparent 70%)',
        }}
      />
    </section>
  )
}
