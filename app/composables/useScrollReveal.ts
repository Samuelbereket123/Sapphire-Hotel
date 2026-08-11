import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface RevealOptions {
  y?: number
  duration?: number
  delay?: number
  stagger?: number
  start?: string
}

export function useScrollReveal() {
  if (import.meta.client) {
    gsap.registerPlugin(ScrollTrigger)
  }

  function reveal(target: gsap.TweenTarget, options: RevealOptions = {}) {
    if (import.meta.server || !target) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const { y = 28, duration = 1.1, delay = 0, stagger = 0.08, start = 'top 85%' } = options

    if (prefersReduced) {
      gsap.set(target, { opacity: 1, y: 0 })
      return
    }

    gsap.fromTo(
      target,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration,
        delay,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: Array.isArray(target) ? (target[0] as Element) : (target as Element),
          start,
          once: true
        }
      }
    )
  }

  return { reveal }
}
