'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

// Conservative set of content blocks that benefit from a scroll reveal.
// Interactive chrome, forms, dialogs and dashboard UI are intentionally left
// alone so the motion never gets in the way of using the site.
const REVEAL_SELECTOR = [
  'main [data-reveal]',
  'main h1:not([data-no-reveal])',
  'main h2:not([data-no-reveal])',
  'main section:not([data-no-reveal])',
  'main article:not([data-no-reveal])',
  'main .card:not([data-no-reveal])',
  'main .surface:not([data-no-reveal])',
  'main .panel-dark:not([data-no-reveal])'
].join(', ')

const isSkipped = (element) =>
  Boolean(
    element.closest(
      '[data-motion-managed], dialog, [role="dialog"], [role="menu"], [role="alertdialog"]'
    )
  )

export default function ScrollMotionProvider() {
  const pathname = usePathname()

  useEffect(() => {
    if (
      pathname.startsWith('/dashboard') ||
      pathname.startsWith('/sign-in') ||
      pathname.startsWith('/sign-up') ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return
    }

    const root =
      document.getElementById('page-content') || document.body
    document.documentElement.classList.add('has-scroll-motion')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    )

    let frame = 0

    const scan = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        root.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
          if (element.dataset.revealReady || isSkipped(element)) return
          // Headings inside a revealed section/article already move with it.
          if (
            element.matches('h1, h2') &&
            element.closest('section, article, .card, .surface')
          ) {
            return
          }

          const style = window.getComputedStyle(element)
          if (
            style.position === 'fixed' ||
            style.position === 'sticky' ||
            element.offsetParent === null
          ) {
            return
          }

          element.dataset.revealReady = 'true'
          element.classList.add('reveal')

          const variant = element.getAttribute('data-reveal')
          if (variant && variant !== 'true') {
            element.classList.add(`reveal-${variant}`)
          }

          // Stagger siblings in grids/flex rows or explicit stagger groups.
          const parent = element.parentElement
          const stagger =
            parent?.hasAttribute('data-reveal-stagger') ||
            /(^|\s)(grid|flex)(\s|$)/.test(parent?.className || '')
          if (stagger && parent) {
            const siblings = Array.from(parent.children).filter(
              (child) => child.dataset.revealReady
            )
            if (siblings.length > 1) {
              const index = siblings.indexOf(element)
              element.style.setProperty(
                '--reveal-delay',
                `${Math.min(index, 6) * 70}ms`
              )
            }
          }

          observer.observe(element)
        })
      })
    }

    scan()

    const mutations = new MutationObserver(scan)
    mutations.observe(root, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      mutations.disconnect()
      observer.disconnect()
      document.documentElement.classList.remove('has-scroll-motion')
      root.querySelectorAll('.reveal').forEach((element) => {
        element.classList.remove('reveal', 'is-revealed')
        element.style.removeProperty('--reveal-delay')
        delete element.dataset.revealReady
      })
    }
  }, [pathname])

  return null
}
