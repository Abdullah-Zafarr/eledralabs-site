'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Script from 'next/script'

function scrollWindowToTop() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const lenis = (window as any).lenis
  if (lenis && typeof lenis.scrollTo === 'function') {
    lenis.scrollTo(0, { immediate: true, force: true })
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
}

export default function LenisInit() {
  const pathname = usePathname()
  const isFirstRender = useRef(true)

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useEffect(() => {
    // Preserve initial anchor navigation on first load.
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (window.location.hash) return

    scrollWindowToTop()

    // Re-sync after Next.js commits the new route layout and height.
    const frameId = requestAnimationFrame(() => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const lenis = (window as any).lenis
      if (lenis && typeof lenis.resize === 'function') {
        lenis.resize()
      }
      scrollWindowToTop()
    })

    return () => cancelAnimationFrame(frameId)
  }, [pathname])

  return (
    <Script
      src="https://unpkg.com/lenis@1.1.13/dist/lenis.min.js"
      strategy="afterInteractive"
      onLoad={() => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const W = window as any
        if (typeof W.Lenis === 'undefined' || W.lenis) return
        const lenis = new W.Lenis({
          duration: 1.1,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          direction: 'vertical',
          gestureDirection: 'vertical',
          smooth: true,
          smoothTouch: false,
          touchMultiplier: 1.5,
          infinite: false,
        })
        let rafId = 0
        function raf(time: number) {
          if (document.hidden) {
            rafId = 0
            return
          }
          lenis.raf(time)
          rafId = requestAnimationFrame(raf)
        }
        document.addEventListener('visibilitychange', () => {
          if (document.hidden) {
            if (rafId) {
              cancelAnimationFrame(rafId)
              rafId = 0
            }
          } else if (!rafId) {
            rafId = requestAnimationFrame(raf)
          }
        })
        rafId = requestAnimationFrame(raf)
        W.lenis = lenis
      }}
    />
  )
}
