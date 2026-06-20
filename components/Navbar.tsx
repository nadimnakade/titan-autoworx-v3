"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-panel/80 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Titan AutoWorx"
              className="h-8 w-auto brightness-0 invert-1 opacity-80 hover:opacity-100 transition-opacity"
            />
            <span className="font-display text-sm font-semibold uppercase tracking-wider text-offwhite/80 hidden sm:block">
              Titan AutoWorx
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-mono text-[12PX] tracking-[0.2em] uppercase text-steel/60 hover:text-titan-red transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="font-mono text-[12PX] tracking-[0.2em] uppercase px-5 py-2 border border-titan-red/40 rounded-sm text-titan-red hover:bg-titan-red/10 hover:text-titan-bright transition-all duration-300"
            >
              Book Now
            </a>
          </nav>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-steel/60 hover:text-offwhite/80 transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-white/5 bg-panel/95 backdrop-blur-xl">
          <div className="px-6 py-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block font-display text-sm tracking-wider uppercase text-steel/70 hover:text-titan-red transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block font-mono text-xs tracking-widest uppercase text-titan-red border border-titan-red/40 rounded-sm px-5 py-2 text-center hover:bg-titan-red/10 transition-colors"
            >
              Book Now
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
