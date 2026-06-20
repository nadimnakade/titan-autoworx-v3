"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

export default function VideoHero() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.8], [0.6, 0.85])
  const textY = useTransform(scrollYProgress, [0, 0.6], [0, -80])
  const textOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7], [1, 0.8, 0])

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-panel"
    >
      <motion.div className="absolute inset-0 w-full h-full" style={{ scale }}>
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=2070&auto=format&fit=crop"
          className="w-full h-full object-cover"
        >
          <source
            src="https://videos.pexels.com/video-files/3099603/3099603-uhd_4096_2160_25fps.mp4"
            type="video/mp4"
          />
        </video>
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-panel/70 via-charcoal/40 to-panel"
        style={{ opacity: overlayOpacity }}
      />

      <div className="absolute inset-0 bg-gradient-to-t from-panel via-transparent to-transparent" />

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ y: textY, opacity: textOpacity }}
      >
        <div className="text-center px-6">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="font-mono text-[10px] tracking-[0.3em] uppercase text-titan-red/70 inline-block mb-4"
          >
            Built for the drive
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="font-display text-6xl md:text-9xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.85]"
          >
            Precision
            <br />
            <span className="text-steel/40">in motion</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6 text-sm md:text-base text-steel/50 max-w-lg mx-auto"
          >
            Every car that leaves our workshop is a statement — of craftsmanship, attention to detail, and an unwavering standard.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-10"
          >
            <a
              href="#work"
              className="group relative font-mono text-[11px] tracking-[0.25em] uppercase inline-flex items-center gap-3 px-8 py-4 border border-titan-red/40 rounded-sm text-titan-red overflow-hidden transition-all duration-500 hover:text-white"
            >
              <span className="absolute inset-0 bg-titan-red/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <span className="relative z-10 flex items-center gap-2">
                View our work
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </a>
          </motion.div>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-steel/30">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-[1px] h-6 bg-steel/30"
          />
        </motion.div>
      </div>
    </section>
  )
}
