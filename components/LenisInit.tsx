'use client'

import Script from 'next/script'

export default function LenisInit() {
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
