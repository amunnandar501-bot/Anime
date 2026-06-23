'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const techs = [
  {
    name: 'HTML',
    desc: 'Struktur pertama. Baris yang mengubah segalanya.',
    color: 'from-orange-500/20 to-transparent',
    border: 'border-orange-500/20',
    icon: '</>',
    year: 'Bulan ke-1',
  },
  {
    name: 'CSS',
    desc: 'Mewarnai dunia. Piksel per piksel.',
    color: 'from-blue-500/20 to-transparent',
    border: 'border-blue-500/20',
    icon: '{}',
    year: 'Bulan ke-2',
  },
  {
    name: 'JavaScript',
    desc: 'Logika mulai berbicara. Semua jadi hidup.',
    color: 'from-yellow-500/20 to-transparent',
    border: 'border-yellow-500/20',
    icon: 'JS',
    year: 'Bulan ke-4',
  },
  {
    name: 'React',
    desc: 'Komponen, state, props. Dunia baru terbuka.',
    color: 'from-cyan-500/20 to-transparent',
    border: 'border-cyan-500/20',
    icon: '⚛',
    year: 'Bulan ke-7',
  },
  {
    name: 'Next.js',
    desc: 'Full-stack. Siap bersaing dengan dunia.',
    color: 'from-white/10 to-transparent',
    border: 'border-white/20',
    icon: '▲',
    year: 'Bulan ke-10',
  },
]

export default function GrowthSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })

  return (
    <section
      ref={ref}
      className="snap-section flex items-center justify-center bg-black relative overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-3xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="font-mono text-xs text-white/30 tracking-widest uppercase">
            the growth
          </span>
          <div className="mt-4 text-2xl md:text-3xl font-light text-white/60 tracking-tight">
            satu per satu. pelan tapi pasti.
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-white/10"
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.3 }}
            style={{ transformOrigin: 'top' }}
          />

          <div className="space-y-8">
            {techs.map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex gap-6 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 top-5 w-3 h-3 rounded-full bg-white/30 border border-white/20 -translate-x-1/2 z-10" />

                {/* Card */}
                <div className={`ml-14 md:ml-0 md:w-5/12 ${i % 2 === 0 ? 'md:mr-auto md:pr-10' : 'md:ml-auto md:pl-10'}`}>
                  <div className={`glass rounded-xl p-5 border ${tech.border} bg-gradient-to-br ${tech.color}`}>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="font-mono text-lg text-white/40">{tech.icon}</span>
                      <span className="text-xl font-bold">{tech.name}</span>
                      <span className="ml-auto font-mono text-xs text-white/20">{tech.year}</span>
                    </div>
                    <p className="text-sm text-white/50 leading-relaxed">{tech.desc}</p>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
