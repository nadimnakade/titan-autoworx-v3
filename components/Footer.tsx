"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const FOOTER_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
]

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const children = footerRef.current?.children
      if (!children) return

      gsap.fromTo(
        children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      )

      const links = footerRef.current?.querySelectorAll(".footer-link")
      if (links) {
        links.forEach((link) => {
          link.addEventListener("mouseenter", () => {
            gsap.to(link, {
              x: 4,
              color: "rgba(200,49,42,0.8)",
              duration: 0.3,
              ease: "power2.out",
            })
          })
          link.addEventListener("mouseleave", () => {
            gsap.to(link, {
              x: 0,
              color: "rgba(170,178,189,0.4)",
              duration: 0.4,
              ease: "power2.out",
            })
          })
        })
      }
    }, footerRef)

    return () => ctx.revert()
  }, [])

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-white/5 px-6 md:px-16 lg:px-24 bg-panel"
    >
      <div className="max-w-7xl mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <span className="font-display text-lg font-bold uppercase tracking-wider text-offwhite/80">
              Titan AutoWorx
            </span>
            <p className="mt-3 text-sm text-steel/50 leading-relaxed max-w-xs font-sans">
              Repairs &middot; Restorations &middot; Performance.
              <br />
              Mriehel, Malta.
            </p>
          </div>

          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-steel/40 font-medium">
              Navigate
            </span>
            <ul className="mt-4 space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="footer-link font-mono text-xs text-steel/40 transition-colors duration-200 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-steel/40 font-medium">
              Connect
            </span>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="tel:+35679382287" className="footer-link font-mono text-xs text-steel/40 transition-colors duration-200 inline-block">
                  +356 7938 2287
                </a>
              </li>
              <li>
                <a href="mailto:info@titanautoworx.com" className="footer-link font-mono text-xs text-steel/40 transition-colors duration-200 inline-block">
                  info@titanautoworx.com
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=Mriehel+Malta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link font-mono text-xs text-steel/40 transition-colors duration-200 inline-block"
                >
                  Mriehel, Malta
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[10px] text-steel/30">
            &copy; {new Date().getFullYear()} Titan AutoWorx. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link font-mono text-[10px] text-steel/30 transition-colors duration-200"
            >
              Facebook
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link font-mono text-[10px] text-steel/30 transition-colors duration-200"
            >
              Instagram
            </a>
            <a
              href="https://wa.me/35679382287"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link font-mono text-[10px] text-steel/30 transition-colors duration-200"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
