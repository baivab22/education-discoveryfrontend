'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Performance: only elements that explicitly opt in with `data-reveal` are
// animated. Scanning h1/h2/section/card globally with getComputedStyle on every
// route change plus a subtree MutationObserver forced layout work and hid
// above-the-fold content behind a blur/opacity transition on every page.
const SKIP_PREFIXES = ['/dashboard', '/sign-in', '/sign-up', '/forgot-password', '/reset-password', '/verify-otp']

export default function ScrollMotionProvider() {
  const pathname = usePathname()

  useEffect(() => {
    if (
      SKIP_PREFIXES.some((prefix) => pathname.startsWith(prefix)) ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const root = document.getElementById('page-content') || document.body
    const targets = root.querySelectorAll('[data-reveal]:not([data-reveal-ready])')
    if (!targets.length) return

    document.documentElement.classList.add('has-scroll-motion')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -4% 0px', threshold: 0.05 }
    )

    const viewportHeight = window.innerHeight
    const frame = requestAnimationFrame(() => {
      targets.forEach((element) => {
        element.dataset.revealReady = 'true'
        // Never hide content already in (or near) the initial viewport.
        const rect = element.getBoundingClientRect()
        if (rect.top < viewportHeight * 0.95) {
          element.classList.add('is-revealed')
          return
        }
        element.classList.add('reveal')
        const variant = element.getAttribute('data-reveal')
        if (variant && variant !== 'true') {
          element.classList.add(`reveal-${variant}`)
        }
        observer.observe(element)
      })
    })

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      document.documentElement.classList.remove('has-scroll-motion')
      targets.forEach((element) => {
        element.classList.remove('reveal', 'is-revealed')
        element.style.removeProperty('--reveal-delay')
        delete element.dataset.revealReady
      })
    }
  }, [pathname])

  return null
}
