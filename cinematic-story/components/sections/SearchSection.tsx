'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

const searches = [
  'cara belajar html',
  'cara belajar css',
  'cara membuat website',
  'cara bikin portfolio',
]

function useTypingEffect(texts: string[], isActive: boolean) {
  const [displayIdx, setDisplayIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [phase, setPhase] = useState<'typing' | 'pause' | 'erasing'>('typing')

  useEffect(() => {
    if (!isActive) return
    const current = texts[displayIdx]

    if (phase === 'typing') {
      if (displayed.length < current.length) {
        const t = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setPhase('pause'), 1200)
        return () => clearTimeout(t)
      }
    }
    if (phase === 'pause') {
      const t = setTimeout(() => setPhase('erasing'), 800)
      return () => clearTimeout(t)
    }
    if (phase === 'erasing') {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(d => d.slice(0, -1)), 40)
        return () => clearTimeout(t)
      } else {
        setDisplayIdx(i => (i + 1) % texts.length)
        setPhase('typing')
      }
    }
  }, [isActive, displayed, phase, displayIdx, texts])

  return displayed
}

export default function SearchSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })
  const typedText = useTypingEffect(searches, inView)

  return (
    <section
      ref={ref}
      className="snap-section flex items-center justify-center bg-black relative overflow-hidden"
    >
      <div className="relative z-10 w-full max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-xs text-white/30 tracking-widest uppercase">
            the search begins
          </span>
        </motion.div>

        {/* Browser chrome */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="glass rounded-2xl overflow-hidden"
        >
          {/* Browser top bar */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
            <div className="w-3 h-3 rounded-full bg-white/20" />
            <div className="w-3 h-3 rounded-full bg-white/15" />
            <div className="w-3 h-3 rounded-full bg-white/10" />
            <div className="flex-1 mx-4">
              <div className="bg-black/40 rounded-md px-3 py-1 text-xs text-white/30 font-mono">
                google.com
              </div>
            </div>
          </div>

          {/* Search area */}
          <div className="p-8 md:p-12">
            {/* Google logo minimal */}
            <div className="text-center mb-8">
              <span className="text-4xl font-bold tracking-tight text-white/10">Google</span>
            </div>

            {/* Search box */}
            <div className="relative">
              <div className="border border-white/20 rounded-full px-6 py-4 flex items-center gap-3 bg-white/5">
                {/* Search icon */}
                <svg className="w-5 h-5 text-white/30 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" strokeWidth={1.5} />
                  <path d="m21 21-4.35-4.35" strokeWidth={1.5} strokeLinecap="round" />
                </svg>

                <div className="flex-1 font-mono text-base md:text-lg text-white/80 min-h-7 flex items-center">
                  {typedText}
                  <span className="typing-cursor ml-0.5" />
                </div>
              </div>
            </div>

            {/* Search suggestions ghost */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="mt-6 space-y-2"
            >
              {['tutorial html untuk pemula', 'belajar coding gratis', 'website pertama saya'].map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 1.8 + i * 0.15 }}
                  className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <svg className="w-4 h-4 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="8" strokeWidth={1.5} />
                    <path d="m21 21-4.35-4.35" strokeWidth={1.5} strokeLinecap="round" />
                  </svg>
                  <span className="font-mono text-sm text-white/25">{s}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 2.5, duration: 1 }}
          className="text-center mt-8 text-white/30 text-sm font-mono tracking-wide"
        >
          begitulah seterusnya...
        </motion.p>
      </div>
    </section>
  )
}
