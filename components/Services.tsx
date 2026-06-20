"use client"

import { Wrench, Truck, Gauge, Battery, Palette, Timer, Zap, Cog, Flag, Diamond } from "lucide-react"
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline"
import ScrollReveal from "@/components/ScrollReveal"

const AUTOMOTIVE_TIMELINE = [
  {
    id: 1,
    title: "Routine Servicing",
    date: "SVC/01",
    content: "Oil changes, filters, fluids, and full inspection checks to keep your car running reliably.",
    category: "Maintenance",
    icon: Wrench,
    relatedIds: [2, 4],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 2,
    title: "Brake & Suspension",
    date: "SVC/02",
    content: "Pads, discs, calipers, shocks, struts — we restore ride quality and stopping power.",
    category: "Chassis",
    icon: Truck,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 95,
  },
  {
    id: 3,
    title: "Engine & Transmission",
    date: "SVC/03",
    content: "Full diagnostics, rebuilds, and repairs for petrol, diesel, and hybrid powertrains.",
    category: "Drivetrain",
    icon: Cog,
    relatedIds: [2, 7],
    status: "completed" as const,
    energy: 90,
  },
  {
    id: 4,
    title: "Electrical & A/C",
    date: "SVC/04",
    content: "Wiring, alternators, starters, battery systems, and climate control services.",
    category: "Electrical",
    icon: Battery,
    relatedIds: [1, 5],
    status: "completed" as const,
    energy: 80,
  },
  {
    id: 5,
    title: "Bodywork & Paint",
    date: "SVC/05",
    content: "Panel beating, dent removal, spray painting, and colour matching to factory standards.",
    category: "Body",
    icon: Palette,
    relatedIds: [4, 6],
    status: "completed" as const,
    energy: 75,
  },
  {
    id: 6,
    title: "Classic Restorations",
    date: "SVC/06",
    content: "Nut-and-bolt restorations, period-correct parts, and preservation of automotive heritage.",
    category: "Specialist",
    icon: Timer,
    relatedIds: [5, 10],
    status: "in-progress" as const,
    energy: 65,
  },
  {
    id: 7,
    title: "Performance Tuning",
    date: "SVC/07",
    content: "ECU remapping, turbo upgrades, intake/exhaust optimization for maximum output.",
    category: "Performance",
    icon: Zap,
    relatedIds: [3, 8],
    status: "in-progress" as const,
    energy: 60,
  },
  {
    id: 8,
    title: "Custom Fabrication",
    date: "SVC/08",
    content: "Exhaust systems, roll cages, brackets, and bespoke metalwork engineered in-house.",
    category: "Fabrication",
    icon: Gauge,
    relatedIds: [7, 9],
    status: "pending" as const,
    energy: 50,
  },
  {
    id: 9,
    title: "Motorsport Prep",
    date: "SVC/09",
    content: "Track-ready setups, safety cage fitting, fire suppression, and race compliance.",
    category: "Competition",
    icon: Flag,
    relatedIds: [8, 10],
    status: "pending" as const,
    energy: 40,
  },
  {
    id: 10,
    title: "Modification & Styling",
    date: "SVC/10",
    content: "Aftermarket parts, alloy wheels, wraps, spoilers, and interior customisation.",
    category: "Style",
    icon: Diamond,
    relatedIds: [6, 9],
    status: "pending" as const,
    energy: 35,
  },
]

export default function Services() {
  return (
    <section id="services" className="relative bg-charcoal">
      <ScrollReveal>
        <div className="relative z-10 pt-24 pb-4 px-6 md:px-16 lg:px-24 text-center border-b border-white/5">
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-titan-red">
            SVC/00 — What We Do
          </span>
          <h2 className="font-display mt-3 text-5xl md:text-7xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.95]">
            Ten disciplines.
            <br />
            <span className="text-steel/50">One workshop.</span>
          </h2>
          <p className="mt-4 text-steel/60 max-w-xl mx-auto text-sm">
            Click any node to explore. The orbit auto-rotates — tap a service to stop and inspect.
          </p>
        </div>
      </ScrollReveal>
      <RadialOrbitalTimeline timelineData={AUTOMOTIVE_TIMELINE} />
    </section>
  )
}
