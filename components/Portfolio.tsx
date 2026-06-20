"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import ScrollReveal from "@/components/ScrollReveal"

gsap.registerPlugin(ScrollTrigger)

const PROJECTS = [
  {
    title: "E30 325i Restomod",
    category: "Restoration",
    description: "Full nut-and-bolt restoration with period-correct M-Tech 2 kit and modern suspension upgrades.",
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Fiesta ST Track Build",
    category: "Performance",
    description: "Turbo upgrade, custom exhaust, coilovers, and full FIA roll cage for competitive hillclimb use.",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Land Rover Defender Rebuild",
    category: "Restoration",
    description: "Chassis-off rebuild with galvanised frame, rebuilt 300TDi, and bespoke interior.",
    image: "https://images.unsplash.com/photo-1609630875174-25ad196510af?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Mk2 Golf GTI Engine Swap",
    category: "Modification",
    description: "1.8T 20v swap with standalone management, custom wiring, and OEM+ presentation.",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58d5?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Porsche 944 Turbo",
    category: "Performance",
    description: "Full engine-out service, upgraded turbo, and suspension geometry setup for track days.",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "Evo IX RS",
    category: "Motorsport",
    description: "Competition prep including seam welding, plumbed fire system, and 6-point cage certification.",
    image: "https://images.unsplash.com/photo-1617469767053-d3b7f2920c18?q=80&w=2070&auto=format&fit=crop",
  },
]

const FILTERS = ["All", "Restoration", "Performance", "Modification", "Motorsport"]

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null)
  const cardsRef = useRef<HTMLDivElement[]>([])
  const [activeFilter, setActiveFilter] = useState("All")

  const filtered = activeFilter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === activeFilter)

  const setCardRef = useCallback((el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el)
    }
  }, [])

  useEffect(() => {
    const cards = cardsRef.current
    cards.forEach((card) => {
      if (!card) return
      card.addEventListener("mousemove", (e: Event) => {
        const me = e as MouseEvent
        const rect = card.getBoundingClientRect()
        const x = me.clientX - rect.left
        const y = me.clientY - rect.top
        const centerX = rect.width / 2
        const centerY = rect.height / 2
        const rotateX = ((y - centerY) / centerY) * -6
        const rotateY = ((x - centerX) / centerX) * 6
        gsap.to(card, {
          rotateX,
          rotateY,
          duration: 0.4,
          ease: "power2.out",
          transformPerspective: 1200,
        })
      })
      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.6,
          ease: "power2.out",
        })
      })
    })
    return () => {
      cards.forEach((card) => {
        if (!card) return
        card.removeEventListener("mousemove", () => {})
        card.removeEventListener("mouseleave", () => {})
      })
    }
  }, [filtered])

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 20%",
        end: "bottom bottom",
        onEnter: () => {
          gsap.fromTo(
            cardsRef.current,
            { opacity: 0, y: 60, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              stagger: 0.1,
              ease: "power3.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 40%",
                end: "+=60%",
                toggleActions: "play none none reverse",
              },
            }
          )
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    gsap.fromTo(
      cardsRef.current,
      { opacity: 0, y: 30, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: "power2.out",
      }
    )
  }, [filtered])

  return (
    <section id="work" ref={sectionRef} className="relative py-32 px-6 md:px-16 lg:px-24 bg-charcoal overflow-hidden perspective-[1200px]">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal className="mb-16">
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-titan-red">
            — Our Work
          </span>
          <h2 className="font-display mt-3 text-5xl md:text-7xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.95]">
            Recent
            <br />
            <span className="text-steel/50">projects.</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-12">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`font-mono text-[10px] tracking-[0.2em] uppercase px-5 py-2 border transition-all duration-300 ${
                  activeFilter === f
                    ? "border-titan-red/50 text-titan-red bg-titan-red/5"
                    : "border-white/10 text-steel/50 hover:border-steel/30 hover:text-steel/70"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((project, i) => (
            <ScrollReveal key={project.title} delay={0.05 * i}>
              <div
                ref={setCardRef}
                className="group relative overflow-hidden aspect-[4/3] border border-white/5 cursor-default bg-panel/40 backdrop-blur-xl hover:border-titan-red/20 transition-all duration-500"
                style={{ transformStyle: "preserve-3d" }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-50"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/40 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                <div className="absolute inset-0 bg-gradient-to-br from-titan-red/[0.03] to-transparent group-hover:from-titan-red/[0.08] transition-all duration-500" />

                <div className="relative h-full flex flex-col justify-end p-8">
                  <div className="translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-steel/40 mb-2 block">
                      {project.category}
                    </span>
                    <h3 className="font-display text-lg md:text-xl font-bold uppercase tracking-tight text-offwhite/80 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-xs text-steel/50 leading-relaxed max-w-xs opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {project.description}
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
