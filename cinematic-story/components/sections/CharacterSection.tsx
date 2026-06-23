'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

// ─── CONFIG ───────────────────────────────────────────────────────────────────
// To swap the character, replace the file at public/character.png
// and (optionally) update the alt text below.
const characterImage = '/character.png'
const characterAlt = 'Anime character — the coding student'
// ──────────────────────────────────────────────────────────────────────────────

export default function CharacterSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })

  return (
    <section
      ref={ref}
      className="snap-section flex items-center justify-center bg-black relative overflow-hidden"
    >
      {/* Background radial glow */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 2 }}
        style={{
          background:
            'radial-gradient(ellipse 60% 80% at 50% 70%, rgba(180,120,255,0.06) 0%, rgba(80,160,255,0.04) 40%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-20 px-8 max-w-5xl mx-auto w-full">
        {/* Text block */}
        <div className="order-2 md:order-1 text-center md:text-left max-w-xs">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-xs text-white/30 tracking-widest uppercase mb-5">
              — the developer
            </p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 leading-tight">
              bukan sekadar<br />
              <span className="text-white/50">pemula lagi.</span>
            </h2>
            <p className="text-sm text-white/35 leading-relaxed">
              Dari yang nggak tau apa-apa soal coding, sampai bisa bikin aplikasi sendiri. Perjalanan itu nyata.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-8 grid grid-cols-3 gap-4"
          >
            {[
              { num: '10+', label: 'Proyek' },
              { num: '5', label: 'Teknologi' },
              { num: '∞', label: 'Semangat' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-xl font-bold">{s.num}</div>
                <div className="text-xs text-white/25 font-mono mt-0.5">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Character image */}
        <div className="order-1 md:order-2 relative flex items-end justify-center">
          {/* Blur glow behind character */}
          <motion.div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 h-56 md:w-72 md:h-72 rounded-full pointer-events-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1.5, delay: 0.2 }}
            style={{
              background:
                'radial-gradient(circle, rgba(180,120,255,0.15) 0%, rgba(80,160,255,0.1) 40%, transparent 70%)',
              filter: 'blur(40px)',
            }}
          />

          {/* Floating character */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {/* Shadow under character */}
              <motion.div
                animate={{ scaleX: [1, 0.85, 1], opacity: [0.15, 0.08, 0.15] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-36 h-4 rounded-full bg-white/10"
                style={{ filter: 'blur(8px)', transform: 'translateX(-50%) scaleX(1)' }}
              />

              <Image
                src={characterImage}
                alt={characterAlt}
                width={320}
                height={480}
                className="relative z-10 object-contain drop-shadow-2xl"
                style={{
                  filter: 'drop-shadow(0 0 30px rgba(180,120,255,0.2)) drop-shadow(0 0 60px rgba(80,160,255,0.1))',
                  maxHeight: '55vh',
                  width: 'auto',
                }}
                priority
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Instruction notice for customization */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-6 left-0 right-0 text-center"
      >
        <p className="font-mono text-xs text-white/10 tracking-wider">
          replace public/character.png to change character
        </p>
      </motion.div>
    </section>
  )
}
