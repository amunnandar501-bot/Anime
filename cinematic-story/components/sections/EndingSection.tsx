'use client'

import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export default function EndingSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10%' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1.05, 1.1])
  const opacity = useTransform(scrollYProgress, [0.7, 1], [1, 0])

  return (
    <section
      ref={ref}
      className="snap-section flex items-center justify-center bg-black relative overflow-hidden min-h-screen"
    >
      {/* Slow zoom background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ scale }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(255,255,255,0.04) 0%, transparent 70%)',
          }}
        />
      </motion.div>

      <motion.div
        className="relative z-10 text-center px-8 max-w-3xl mx-auto"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white/60"
          >
            awalnya cuma iseng.
          </motion.div>

          {/* Dramatic pause dot */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 1.5 }}
            className="flex justify-center"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.5, delay: 2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight"
          >
            ternyata aku keterusan.
          </motion.div>
        </motion.div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 3.5, duration: 2 }}
          className="mt-16 space-y-4"
        >
          <div className="h-px w-16 bg-white/20 mx-auto" />
          <p className="font-mono text-xs text-white/20 tracking-widest italic">
            — sebuah perjalanan yang belum berakhir
          </p>
        </motion.div>
      </motion.div>

      {/* Fade to black at very end */}
      <motion.div
        className="absolute inset-0 bg-black pointer-events-none"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: [0, 0, 0, 0.7] } : {}}
        transition={{ duration: 6, delay: 5, ease: 'easeIn' }}
      />
    </section>
  )
}
