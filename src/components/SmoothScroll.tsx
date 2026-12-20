import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { getLenis, scrollToId, setLenis } from '../lib/scroll'

gsap.registerPlugin(ScrollTrigger)

/**
 * Lenis smooth scrolling on desktop pointers only (phones keep native momentum scrolling),
 * driven by GSAP's ticker so ScrollTrigger and Lenis stay in sync.
 */
export function SmoothScroll() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const desktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!desktop || reduce) return
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    setLenis(lenis)
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      setLenis(null)
    }
  }, [])

  // Route changes: jump to top (or to the hash target) and refresh triggers.
  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => scrollToId(hash.slice(1)))
    } else {
      const lenis = getLenis()
      if (lenis) lenis.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
    }
    const t = setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => clearTimeout(t)
  }, [pathname, hash])

  return null
}
