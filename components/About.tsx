"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import ScrollReveal from "@/components/ScrollReveal"

gsap.registerPlugin(ScrollTrigger)

const STEPS = [
  {
    number: "01",
    title: "Listen",
    description: "We start by understanding your car, your goals, and your budget — whether it's a service or a full build.",
    detail: "Initial consultation & requirements",
  },
  {
    number: "02",
    title: "Assess",
    description: "Thorough inspection and transparent reporting. You'll know exactly what's needed and why.",
    detail: "Full diagnostics & reporting",
  },
  {
    number: "03",
    title: "Execute",
    description: "Our multi-discipline team works in unison — from the engine bay to the spray booth.",
    detail: "In-house precision work",
  },
  {
    number: "04",
    title: "Deliver",
    description: "You get your car back with full documentation, a clear history, and a handshake you can trust.",
    detail: "Complete with full transparency",
  },
]

const STATS = [
  { label: "Disciplines", value: 10, suffix: "" },
  { label: "Years Combined", value: 45, suffix: "+" },
  { label: "Cars Served", value: 1200, suffix: "+" },
]

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const countersRef = useRef<HTMLSpanElement[]>([])
  const stepsRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const statItemsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: pinRef.current,
        pinSpacing: false,
      })

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=80%",
          scrub: 1,
        },
      })

      tl.fromTo(
        textRef.current,
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 1 }
      )

      const statItems = statItemsRef.current?.children
      if (statItems) {
        tl.fromTo(
          statItems,
          { opacity: 0, y: 40, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15 },
          "-=0.3"
        )
      }

      countersRef.current.forEach((el) => {
        if (!el) return
        const target = parseInt(el.dataset.target || "0")
        tl.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: target,
            duration: 1.2,
            ease: "power2.out",
            snap: { textContent: 1 },
          },
          "-=1.2"
        )
      })

      const stepCards = stepsRef.current?.querySelectorAll(".step-card")
      if (stepCards) {
        tl.fromTo(
          stepCards,
          { opacity: 0, y: 30, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.15 },
          "-=0.5"
        )
      }

      const stepNums = stepsRef.current?.querySelectorAll(".step-num")
      if (stepNums) {
        tl.fromTo(
          stepNums,
          { opacity: 0, x: -20 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.15, ease: "power2.out" },
          "-=0.8"
        )
      }

      tl.fromTo(
        lineRef.current,
        { scaleY: 0 },
        { scaleY: 1, duration: 1, transformOrigin: "top center", ease: "power3.inOut" },
        "-=1.2"
      )

      if (glowRef.current) {
        tl.to(
          glowRef.current,
          { opacity: 1, duration: 0.5 },
          "-=0.3"
        )
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative bg-panel">
      <div
        ref={pinRef}
        className="min-h-screen flex items-center px-6 md:px-16 lg:px-24 py-32"
      >
        <div className="max-w-7xl mx-auto w-full">
          <ScrollReveal>
            <div ref={textRef} className="mb-16">
              <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-steel/50">
                — Who We Are
              </span>
              <h2 className="font-display mt-3 text-5xl md:text-7xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.95]">
                Built by
                <br />
                <span className="text-titan-red/70">car people.</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <ScrollReveal delay={0.1}>
                <p className="text-steel/70 leading-relaxed text-base">
                  Titan AutoWorx was founded on a simple belief: Malta deserves an automotive
                  workshop that doesn&apos;t specialise in just one thing — it masters them all.
                </p>
                <p className="mt-4 text-steel/60 leading-relaxed text-sm">
                  Whether you&apos;re bringing in a family hatchback for its annual service or a
                  classic that&apos;s been sitting for decades, you&apos;ll find the same level of
                  care, expertise, and respect for the machine.
                </p>
                <p className="mt-4 text-steel/60 leading-relaxed text-sm">
                  We invest in proper equipment, ongoing training, and the kind of workshop
                  culture that treats every car like it belongs to a friend.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.2}>
                <div ref={statItemsRef} className="mt-12 grid grid-cols-3 gap-4">
                  {STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="stat-item bg-panel/40 backdrop-blur-xl border border-white/5 p-6 hover:border-titan-red/20 transition-all duration-500 hover:shadow-[0_0_30px_rgba(200,49,42,0.06)]"
                    >
                      <span className="font-display block text-3xl md:text-5xl font-bold tracking-tight text-titan-red">
                        <span
                          ref={(el) => {
                            if (el && !countersRef.current.includes(el)) {
                              countersRef.current.push(el)
                            }
                          }}
                          data-target={stat.value}
                        >
                          0
                        </span>
                        {stat.suffix}
                      </span>
                      <span className="font-mono text-[10px] text-steel/50 uppercase tracking-[0.15em] mt-1 block">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>

            <div className="relative">
              <ScrollReveal delay={0.15}>
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-steel/50 mb-10 block">
                  — How We Work
                </span>
              </ScrollReveal>

              <div className="relative pl-0">
                <div className="absolute left-0 top-2 bottom-2 w-px bg-white/5">
                  <div
                    ref={lineRef}
                    className="w-full bg-gradient-to-b from-titan-red/60 via-titan-red/20 to-transparent origin-top"
                    style={{ transform: "scaleY(0)", height: "100%" }}
                  />
                  <div
                    ref={glowRef}
                    className="absolute -top-1 -left-[3px] w-[7px] h-[7px] rounded-full bg-titan-red shadow-[0_0_12px_rgba(200,49,42,0.5)] opacity-0"
                  />
                </div>

                <div ref={stepsRef} className="space-y-6">
                  {STEPS.map((step) => (
                    <div
                      key={step.number}
                      className="step-card group relative flex items-start gap-6 pl-8"
                    >
                      <div className="absolute left-[-9px] top-[18px] w-[17px] h-[17px] rounded-full border-2 border-steel/20 bg-panel flex items-center justify-center transition-all duration-500 group-hover:border-titan-red/60 group-hover:shadow-[0_0_16px_rgba(200,49,42,0.2)]">
                        <div className="w-[5px] h-[5px] rounded-full bg-steel/40 group-hover:bg-titan-red transition-all duration-500" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-4 mb-1">
                          <span className="step-num font-display text-[40px] md:text-[56px] font-bold leading-none text-white/[0.04] md:text-white/[0.06] select-none">
                            {step.number}
                          </span>
                          <div className="h-px flex-1 bg-gradient-to-r from-white/5 to-transparent hidden md:block" />
                        </div>
                        <div className="-mt-5 md:-mt-7">
                          <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-titan-red/50">
                            {step.detail}
                          </span>
                          <h3 className="font-display text-xl md:text-2xl font-bold uppercase tracking-tight text-offwhite/80 mt-1 group-hover:text-offwhite transition-colors duration-300">
                            {step.title}
                          </h3>
                          <p className="text-sm text-steel/60 leading-relaxed mt-1 max-w-sm group-hover:text-steel/70 transition-colors duration-300">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
