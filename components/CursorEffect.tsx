"use client"

import { useEffect, useRef } from "react"

export default function CursorEffect() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const dotsRef = useRef<{ x: number; y: number; el: HTMLDivElement }[]>([])

  useEffect(() => {
    const dots: HTMLDivElement[] = []
    for (let i = 0; i < 8; i++) {
      const dot = document.createElement("div")
      dot.className =
        "fixed pointer-events-none rounded-full bg-titan-red/10 w-[4px] h-[4px] -translate-x-1/2 -translate-y-1/2 z-[9999]"
      dot.style.transition = `opacity 0.3s, transform 0.3s`
      dot.style.opacity = "0"
      document.body.appendChild(dot)
      dots.push(dot)
    }

    const positions: { x: number; y: number }[] = dots.map(() => ({
      x: 0,
      y: 0,
    }))

    let mouseX = -100
    let mouseY = -100
    let rafId: number

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const animate = () => {
      positions[0] = { x: mouseX, y: mouseY }

      for (let i = 1; i < dots.length; i++) {
        positions[i].x += (positions[i - 1].x - positions[i].x) * 0.15
        positions[i].y += (positions[i - 1].y - positions[i].y) * 0.15
      }

      for (let i = 0; i < dots.length; i++) {
        dots[i].style.transform = `translate(${positions[i].x - 2}px, ${positions[i].y - 2}px)`
        dots[i].style.opacity = `${0.15 - i * 0.015}`
        const size = 4 - i * 0.3
        dots[i].style.width = `${size}px`
        dots[i].style.height = `${size}px`
      }

      rafId = requestAnimationFrame(animate)
    }

    document.addEventListener("mousemove", onMouseMove)
    rafId = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener("mousemove", onMouseMove)
      cancelAnimationFrame(rafId)
      dots.forEach((d) => d.remove())
    }
  }, [])

  return null
}
