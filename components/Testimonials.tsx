"use client"

import { Carousel, TestimonialCard, iTestimonial } from "@/components/ui/retro-testimonial"
import ScrollReveal from "@/components/ScrollReveal"

const testimonialData: (iTestimonial & { id: string })[] = [
  {
    id: "e30-325i-owner",
    name: "Nathan C.",
    designation: "E30 325i Owner",
    description:
      "Brought my E30 back from the dead. The attention to detail is unreal — these guys actually care about cars, not just the bill.",
    profileImage:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
  },
  {
    id: "fiesta-mx5-owner",
    name: "Maria G.",
    designation: "Fiesta ST & MX-5 Owner",
    description:
      "Took my daily driver for a routine service and ended up having a full hour conversation about my project car. Found my new workshop.",
    profileImage:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
  },
  {
    id: "porsche-owner",
    name: "David S.",
    designation: "Porsche 944 Turbo Owner",
    description:
      "The only place in Malta I trust with the Porsche. They understand the engineering, not just the parts catalogue.",
    profileImage:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
  },
  {
    id: "defender-owner",
    name: "James P.",
    designation: "Defender 300TDi Owner",
    description:
      "Defender came out better than it left the factory. Period-correct where it counts, modern where it matters. Exactly what I asked for.",
    profileImage:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
  },
]

export default function Testimonials() {
  const cards = testimonialData.map((t, index) => (
    <TestimonialCard
      key={t.id}
      testimonial={t}
      index={index}
      backgroundImage="https://images.unsplash.com/photo-1528458965990-428de4b1cb0d?q=80&w=3129&auto=format&fit=crop"
    />
  ))

  return (
    <section className="relative py-32 px-6 md:px-16 lg:px-24 bg-panel overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="mb-8">
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-titan-red">
              — Testimonials
            </span>
            <h2 className="font-display mt-3 text-5xl md:text-7xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.95]">
              What our
              <br />
              <span className="text-steel/50">clients say.</span>
            </h2>
          </div>
        </ScrollReveal>
      </div>

      <div className="max-w-7xl mx-auto">
        <Carousel items={cards} />
      </div>
    </section>
  )
}
