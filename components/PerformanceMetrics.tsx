"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { Gauge, Zap, Timer, Weight } from "lucide-react"

const METRICS = [
  {
    label: "Horsepower",
    value: 850,
    suffix: "+ HP",
    icon: Zap,
    desc: "Peak builds",
  },
  {
    label: "Torque",
    value: 720,
    suffix: " lb-ft",
    icon: Gauge,
    desc: "Maximum output",
  },
  {
    label: "0–60 MPH",
    value: 3.2,
    suffix: "s",
    icon: Timer,
    desc: "Performance target",
    decimals: 1,
  },
  {
    label: "Weight",
    value: 985,
    suffix: " kg",
    icon: Weight,
    desc: "Race-ready",
  },
]

function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
}: {
  target: number
  suffix?: string
  decimals?: number
}) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    let step = 0

    const interval = setInterval(() => {
      step++
      current = Math.min(increment * step, target)
      setCount(current)
      if (step >= steps) clearInterval(interval)
    }, duration / steps)

    return () => clearInterval(interval)
  }, [isInView, target])

  return (
    <span ref={ref}>
      {count.toFixed(decimals)}
      {suffix}
    </span>
  )
}

export default function PerformanceMetrics() {
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section
      ref={sectionRef}
      className="relative py-32 px-6 md:px-16 lg:px-24 bg-charcoal overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-panel/30 via-transparent to-panel/30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-titan-red">
            — Performance Data
          </span>
          <h2 className="font-display mt-3 text-5xl md:text-7xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.95]">
            Built to
            <br />
            <span className="text-steel/50">perform.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {METRICS.map((metric, i) => {
            const Icon = metric.icon
            return (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="group relative bg-panel/40 backdrop-blur-xl border border-white/5 p-8 hover:border-titan-red/20 transition-all duration-500 hover:shadow-[0_0_40px_rgba(200,49,42,0.08)]"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-titan-red/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <Icon className="w-5 h-5 text-titan-red/60 mb-6" />

                <div className="relative z-10">
                  <span className="font-display block text-4xl md:text-5xl font-bold tracking-tight text-offwhite/90">
                    <AnimatedCounter
                      target={metric.value}
                      suffix={metric.suffix}
                      decimals={metric.decimals ?? 0}
                    />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.15em] uppercase text-steel/40 mt-2 block">
                    {metric.desc}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-titan-red/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
