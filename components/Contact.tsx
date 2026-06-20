"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import ScrollReveal from "@/components/ScrollReveal"
import RippleButton from "@/components/RippleButton"

gsap.registerPlugin(ScrollTrigger)

const CONTACT_INFO = [
  {
    label: "Call us",
    value: "+356 7938 2287",
    href: "tel:+35679382287",
  },
  {
    label: "Email",
    value: "info@titanautoworx.com",
    href: "mailto:info@titanautoworx.com",
  },
  {
    label: "Location",
    value: "Mriehel, Malta",
    href: "https://maps.google.com/?q=Mriehel+Malta",
  },
  {
    label: "Hours",
    value: "Mon–Fri 08:00–17:00 · Sat 08:00–12:00",
    href: null,
  },
]

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const infoRef = useRef<HTMLDivElement>(null)
  const qrRef = useRef<HTMLDivElement>(null)
  const borderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const section = sectionRef.current
      if (!section) return

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 30%",
          toggleActions: "play none none reverse",
        },
      })

      const contactHeader = section.querySelector(".contact-header")
      if (contactHeader) {
        tl.fromTo(
          contactHeader,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
        )
      }

      const infoItems = infoRef.current?.children
      if (infoItems) {
        tl.fromTo(
          infoItems,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" },
          "-=0.3"
        )
      }

      const socialBtns = section.querySelectorAll(".social-btn")
      if (socialBtns.length) {
        tl.fromTo(
          socialBtns,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "back.out(1.7)" },
          "-=0.2"
        )
      }

      if (qrRef.current) {
        tl.fromTo(
          qrRef.current,
          { opacity: 0, scale: 0.9 },
          { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" },
          "-=0.3"
        )
      }

      if (borderRef.current) {
        gsap.to(borderRef.current, {
          rotation: 360,
          duration: 8,
          repeat: -1,
          ease: "none",
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="contact" ref={sectionRef} className="relative py-32 px-6 md:px-16 lg:px-24 bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <ScrollReveal>
              <div className="contact-header">
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-titan-red">
                  — Get in Touch
                </span>
                <h2 className="font-display mt-3 text-5xl md:text-7xl font-bold uppercase tracking-tight text-offwhite/90 leading-[0.95]">
                  Let&apos;s talk
                  <br />
                  <span className="text-steel/50">about your car.</span>
                </h2>
                <p className="mt-6 text-steel/60 leading-relaxed text-base font-sans">
                  Whether it&apos;s a quick service or a full restoration, we&apos;d love to hear from you.
                  Drop us a message or stop by the workshop.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div ref={infoRef} className="mt-12 space-y-6">
                {CONTACT_INFO.map((item) => (
                  <div key={item.label}>
                    <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-steel/40">{item.label}</span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="block mt-1 font-mono text-base text-steel/70 hover:text-titan-red transition-colors duration-300"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 font-mono text-base text-steel/70">{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="mt-12 flex gap-3 flex-wrap">
                {[
                  { label: "WhatsApp", href: "https://wa.me/35679382287" },
                  { label: "Facebook", href: "https://facebook.com" },
                  { label: "Instagram", href: "https://instagram.com" },
                ].map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-btn font-mono text-[10px] tracking-[0.2em] uppercase px-6 py-3 border border-white/10 text-steel/50 hover:border-titan-red/30 hover:text-titan-red transition-all duration-300"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </ScrollReveal>
          </div>

          <div className="flex flex-col justify-center gap-6">
            <ScrollReveal delay={0.15} direction="right">
              <div
                ref={qrRef}
                className="relative border border-white/5 bg-panel/40 backdrop-blur-xl p-8 md:p-12 overflow-hidden"
              >
                <div
                  ref={borderRef}
                  className="absolute -inset-[1px] opacity-20"
                  style={{
                    background:
                      "conic-gradient(from 0deg, transparent, rgba(200,49,42,0.4), transparent, rgba(200,49,42,0.4), transparent)",
                    zIndex: 0,
                  }}
                />
                <div className="relative z-10">
                  <div className="flex items-center gap-6 mb-6">
                    <span className="text-3xl">📱</span>
                    <div>
                      <h3 className="font-display text-lg font-bold uppercase tracking-tight text-offwhite/80">Scan to connect</h3>
                      <p className="font-mono text-[10px] text-steel/50 mt-1">Save contact, view promotions, or book directly.</p>
                    </div>
                  </div>
                  <div className="w-32 h-32 mx-auto bg-charcoal/80 backdrop-blur-sm flex items-center justify-center border border-white/5">
                    <div className="text-center">
                      <div className="grid grid-cols-3 gap-1 w-20 mx-auto">
                        {Array.from({ length: 9 }).map((_, i) => (
                          <div
                            key={i}
                            className={`aspect-square ${
                              [0, 2, 4, 6, 8].includes(i) ? "bg-titan-red/50" : "bg-white/10"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[8px] tracking-[0.2em] uppercase text-steel/30 mt-2 block">
                        QR Code
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.25} direction="right">
              <RippleButton
                href="https://wa.me/35679382287?text=Hi%20Titan%20AutoWorx%2C%20I'd%20like%20to%20book%20a%20consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] tracking-[0.25em] uppercase inline-flex items-center justify-center gap-3 px-8 py-4 bg-titan-red/90 hover:bg-titan-red text-white rounded-sm font-medium transition-all duration-300 will-change-transform text-center"
              >
                <svg className="w-5 h-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 1.878.523 3.634 1.436 5.156L2.25 21.75l4.594-1.186A9.956 9.956 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm4.372 14.07c-.142.4-.527.77-.964.864-1.066.234-2.363.234-3.963-.864-1.204-.82-2.462-2.078-3.282-3.282-1.098-1.6-1.098-2.897-.864-3.963.094-.437.464-.822.864-.964.124-.043.256-.043.38 0 .31.108.596.284.832.516l.8.8c.474.474.474 1.186 0 1.66l-.212.212c-.14.14-.212.324-.212.536 0 .212.072.396.212.536.536.536 1.19 1.19 1.726 1.726.14.14.324.212.536.212.212 0 .396-.072.536-.212l.212-.212c.474-.474 1.186-.474 1.66 0l.8.8c.232.236.408.522.516.832.043.124.043.256 0 .38z" />
                </svg>
                Book via WhatsApp
              </RippleButton>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
