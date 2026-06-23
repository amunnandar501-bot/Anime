'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const codeLines = [
  { tokens: [{ t: '<!DOCTYPE ', c: 'text-blue-400/70' }, { t: 'html', c: 'text-green-400/80' }, { t: '>', c: 'text-blue-400/70' }] },
  { tokens: [{ t: '<', c: 'text-blue-400/70' }, { t: 'html', c: 'text-green-400/80' }, { t: '>', c: 'text-blue-400/70' }] },
  { tokens: [{ t: '  <', c: 'text-blue-400/70' }, { t: 'body', c: 'text-green-400/80' }, { t: '>', c: 'text-blue-400/70' }] },
  { tokens: [
    { t: '    <', c: 'text-blue-400/70' },
    { t: 'div', c: 'text-green-400' },
    { t: '>', c: 'text-blue-400/70' },
    { t: 'Hello World', c: 'text-white' },
    { t: '</', c: 'text-blue-400/70' },
    { t: 'div', c: 'text-green-400' },
    { t: '>', c: 'text-blue-400/70' },
  ], highlight: true },
  { tokens: [{ t: '  </', c: 'text-blue-400/70' }, { t: 'body', c: 'text-green-400/80' }, { t: '>', c: 'text-blue-400/70' }] },
  { tokens: [{ t: '</', c: 'text-blue-400/70' }, { t: 'html', c: 'text-green-400/80' }, { t: '>', c: 'text-blue-400/70' }] },
]

export default function FirstCodeSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-20%' })

  return (
    <section
      ref={ref}
      className="snap-section flex items-center justify-center bg-black relative overflow-hidden"
    >
      {/* Subtle green ambient */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 2, delay: 1 }}
        style={{
          background: 'radial-gradient(ellipse 50% 50% at 50% 50%, rgba(100,255,100,0.03) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-2xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <span className="font-mono text-xs text-white/30 tracking-widest uppercase">
            baris pertama
          </span>
        </motion.div>

        {/* Code editor */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="glass rounded-xl overflow-hidden"
          style={{
            boxShadow: inView
              ? '0 0 60px rgba(100,255,100,0.05), 0 0 120px rgba(100,255,100,0.02)'
              : 'none',
          }}
        >
          {/* Editor top bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/40" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
              <div className="w-3 h-3 rounded-full bg-green-500/40" />
            </div>
            <div className="font-mono text-xs text-white/20">index.html</div>
            <div className="w-16" />
          </div>

          {/* Code content */}
          <div className="p-6 font-mono text-sm leading-relaxed">
            {/* Line numbers + code */}
            {codeLines.map((line, lineIdx) => (
              <motion.div
                key={lineIdx}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + lineIdx * 0.12 }}
                className={`flex gap-4 group ${line.highlight ? 'bg-white/5 -mx-2 px-2 rounded' : ''}`}
              >
                <span className="text-white/15 select-none w-4 text-right flex-shrink-0">
                  {lineIdx + 1}
                </span>
                <span>
                  {line.tokens.map((token, ti) => (
                    <span key={ti} className={`${token.c} ${line.highlight ? 'code-glow' : ''}`}>
                      {token.t}
                    </span>
                  ))}
                  {lineIdx === codeLines.length - 1 && (
                    <span className="typing-cursor" />
                  )}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Browser preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-6 glass rounded-xl overflow-hidden"
        >
          <div className="px-4 py-2 bg-white/5 border-b border-white/10 flex items-center gap-2">
            <div className="font-mono text-xs text-white/20">Preview</div>
          </div>
          <div className="p-6 bg-white/2">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 1.6, duration: 0.8 }}
              className="text-white/80 font-sans text-base"
            >
              Hello World
            </motion.p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 2.2, duration: 1 }}
          className="text-center mt-8"
        >
          <p className="text-white/25 text-sm font-mono italic">
            &quot;itu tanda pertama yang aku buat.&quot;
          </p>
        </motion.div>
      </div>
    </section>
  )
}
