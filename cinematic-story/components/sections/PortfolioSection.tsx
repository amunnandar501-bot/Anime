'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const projects = [
  { title: 'Portfolio v1', desc: 'HTML & CSS murni. Bangga banget waktu itu.', tag: 'HTML/CSS', color: 'orange' },
  { title: 'Todo App', desc: 'JavaScript pertama. Bisa nyimpen data!', tag: 'JavaScript', color: 'yellow' },
  { title: 'E-Commerce UI', desc: 'React components. Mulai ngerti component-based.', tag: 'React', color: 'cyan' },
  { title: 'Full-Stack App', desc: 'Next.js + API routes. Level boss terakhir.', tag: 'Next.js', color: 'white' },
]

const colorMap: Record<string, string> = {
  orange: 'border-orange-500/30 hover:border-orange-500/50',
  yellow: 'border-yellow-500/30 hover:border-yellow-500/50',
  cyan: 'border-cyan-500/30 hover:border-cyan-500/50',
  white: 'border-white/30 hover:border-white/50',
}

const tagColor: Record<string, string> = {
  orange: 'bg-orange-500/10 text-orange-400/80',
  yellow: 'bg-yellow-500/10 text-yellow-400/80',
  cyan: 'bg-cyan-500/10 text-cyan-400/80',
  white: 'bg-white/10 text-white/60',
}

export default function PortfolioSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section
      ref={ref}
      className="snap-section flex items-center justify-center bg-black relative overflow-hidden"
    >
      {/* Background gradient reveal */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 3 }}
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 py-16">
        {/* Statement */}
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl font-bold tracking-tight mb-3"
          >
            kubilang aku...
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-2xl md:text-4xl font-light text-white/60 tracking-tight"
          >
            gak main-main.
          </motion.div>
        </div>

        {/* Glassmorphism portfolio cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className={`glass rounded-2xl p-6 border ${colorMap[p.color]} portfolio-card transition-all duration-300`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <span className="text-white/40 text-xs font-mono">{'{}'}</span>
                </div>
                <span className={`text-xs font-mono px-3 py-1 rounded-full ${tagColor[p.color]}`}>
                  {p.tag}
                </span>
              </div>
              <h3 className="text-lg font-semibold mb-2">{p.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{p.desc}</p>

              {/* Hover arrow */}
              <motion.div
                className="mt-4 flex items-center gap-2 text-xs text-white/20 font-mono"
                whileHover={{ x: 4 }}
              >
                <span>view project</span>
                <span>→</span>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 2.5, duration: 1 }}
          className="mt-10 flex items-center justify-center gap-6"
        >
          {['GitHub', 'LinkedIn', 'Twitter'].map((s) => (
            <div
              key={s}
              className="font-mono text-xs text-white/20 hover:text-white/50 transition-colors cursor-pointer tracking-wider"
            >
              {s}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
