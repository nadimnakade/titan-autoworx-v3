"use client"

import { useEffect, useRef, useState } from "react"
import { useScroll, useTransform, motion } from "framer-motion"
import ScrollReveal from "@/components/ScrollReveal"

const TOTAL_FRAMES = 61
const FRAME_BASE = "/frames/ezgif-frame-"
const FRAME_EXT = ".jpg"

const TEXT_SECTIONS = [
  {
    id: 1,
    start: 0,
    end: 0.18,
    align: "center",
    content: (
      <>
        <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-steel/40">
          Titan AutoWorx
        </span>
        <h1 className="font-display mt-4 text-6xl md:text-8xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.9]">
          Repairs
          <br />
          <span className="text-titan-red/80">Restorations</span>
          <br />
          <span className="text-steel/40">Performance</span>
        </h1>
        <p className="mt-6 text-sm md:text-base text-steel/50 max-w-xl mx-auto font-sans">
          Malta&apos;s multi-discipline automotive workshop — from everyday servicing to full race prep.
        </p>
      </>
    ),
  },
  {
    id: 2,
    start: 0.2,
    end: 0.5,
    align: "left",
    content: (
      <div className="max-w-xl">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-steel/40">
          Everyday &amp; Specialist
        </span>
        <h2 className="font-display mt-2 text-4xl md:text-6xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.95]">
          More than a
          <br />
          <span className="text-titan-red/70">standard garage</span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-steel/60 leading-relaxed font-sans">
          We serve both the daily driver and the weekend warrior. Routine servicing,
          complex diagnostics, and everything in between — under one roof.
        </p>
      </div>
    ),
  },
  {
    id: 3,
    start: 0.5,
    end: 0.78,
    align: "right",
    content: (
      <div className="max-w-xl ml-auto">
        <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-steel/40">
          Built for Enthusiasts
        </span>
        <h2 className="font-display mt-2 text-4xl md:text-6xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.95]">
          Precision
          <br />
          <span className="text-titan-red/70">in every discipline</span>
        </h2>
        <p className="mt-4 text-sm md:text-base text-steel/60 leading-relaxed font-sans">
          Restorations, modifications, motorsport prep — our work speaks
          to those who care about what&apos;s under the surface.
        </p>
      </div>
    ),
  },
  {
    id: 4,
    start: 0.8,
    end: 1,
    align: "center",
    content: (
      <div>
        <h2 className="font-display text-4xl md:text-7xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.9]">
          Ready to work
          <br />
          <span className="text-titan-red/70">on your car?</span>
        </h2>
        <div className="mt-8 inline-block">
          <a
            href="#contact"
            className="font-mono text-[11px] tracking-[0.25em] uppercase inline-flex items-center gap-2 px-8 py-3 border border-titan-red/50 rounded-sm text-titan-red hover:bg-titan-red/10 hover:text-titan-bright transition-all duration-500"
          >
            Book a consultation
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    ),
  },
]

function preloadImages(): Promise<HTMLImageElement[]> {
  const promises: Promise<HTMLImageElement>[] = []
  for (let i = 1; i <= TOTAL_FRAMES; i++) {
    const src = `${FRAME_BASE}${String(i).padStart(3, "0")}${FRAME_EXT}`
    const img = new Image()
    promises.push(
      new Promise<HTMLImageElement>((resolve) => {
        img.onload = () => resolve(img)
        img.onerror = () => resolve(img)
        img.src = src
      })
    )
  }
  return Promise.all(promises)
}

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [loaded, setLoaded] = useState(false)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const rafRef = useRef<number>(0)
  const currentFrameRef = useRef(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  })

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1])

  useEffect(() => {
    preloadImages().then((images) => {
      imagesRef.current = images
      setLoaded(true)
    })
  }, [])

  useEffect(() => {
    if (!loaded) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    function resize() {
      const c = canvasRef.current
      if (!c) return
      const dpr = window.devicePixelRatio || 1
      const rect = c.getBoundingClientRect()
      c.width = rect.width * dpr
      c.height = rect.height * dpr
      ctx!.scale(dpr, dpr)
    }

    resize()
    window.addEventListener("resize", resize)

    const img0 = imagesRef.current[0]
    if (img0) {
      const rect = canvas.getBoundingClientRect()
      const scale = Math.min(rect.width / img0.naturalWidth, rect.height / img0.naturalHeight)
      const w = img0.naturalWidth * scale
      const h = img0.naturalHeight * scale
      const x = (rect.width - w) / 2
      const y = (rect.height - h) / 2
      ctx.drawImage(img0, x, y, w, h)
    }

    const unsubscribe = frameIndex.on("change", (latest) => {
      const idx = Math.round(latest)
      if (idx === currentFrameRef.current) return
      currentFrameRef.current = idx

      cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        const img = imagesRef.current[Math.min(idx, TOTAL_FRAMES - 1)]
        if (!img || !canvas) return
        const rect = canvas.getBoundingClientRect()
        const scale = Math.min(rect.width / img.naturalWidth, rect.height / img.naturalHeight)
        const w = img.naturalWidth * scale
        const h = img.naturalHeight * scale
        const x = (rect.width - w) / 2
        const y = (rect.height - h) / 2
        ctx.clearRect(0, 0, rect.width, rect.height)
        ctx.drawImage(img, x, y, w, h)
      })
    })

    return () => {
      unsubscribe()
      window.removeEventListener("resize", resize)
      cancelAnimationFrame(rafRef.current)
    }
  }, [loaded, frameIndex])

  return (
    <div ref={containerRef} className="relative h-[400vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-panel">
        <canvas ref={canvasRef} className="h-full w-full" />

        {!loaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-panel z-50">
            <div className="flex flex-col items-center gap-4">
              <div className="w-8 h-8 border-2 border-titan-red/20 border-t-titan-red/80 rounded-full animate-spin" />
              <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-steel/40">
                Loading experience
              </span>
            </div>
          </div>
        )}

        {loaded &&
          TEXT_SECTIONS.map((section) => (
            <TextOverlay
              key={section.id}
              scrollYProgress={scrollYProgress}
              start={section.start}
              end={section.end}
              align={section.align as "center" | "left" | "right"}
            >
              {section.content}
            </TextOverlay>
          ))}
      </div>
    </div>
  )
}

function TextOverlay({
  scrollYProgress,
  start,
  end,
  align,
  children,
}: {
  scrollYProgress: import("framer-motion").MotionValue<number>
  start: number
  end: number
  align: "center" | "left" | "right"
  children: React.ReactNode
}) {
  const opacity = useTransform(
    scrollYProgress,
    [start, start + 0.05, end - 0.05, end],
    [0, 1, 1, 0]
  )

  const y = useTransform(
    scrollYProgress,
    [start, start + 0.05, end - 0.05, end],
    [24, 0, 0, -24]
  )

  const alignClass =
    align === "center"
      ? "items-center text-center"
      : align === "left"
        ? "items-start text-left"
        : "items-end text-right"

  return (
    <motion.div
      style={{ opacity, y }}
      className={`absolute inset-0 flex ${alignClass} justify-center px-6 md:px-16 lg:px-24 pointer-events-none`}
    >
      <div className="flex flex-col justify-center h-full max-w-7xl w-full">
        {children}
      </div>
    </motion.div>
  )
}
