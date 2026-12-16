'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import MarqueeStrip from './MarqueeStrip'

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const pillars = [
  {
    title: '24/7 Voice & Chat Agents',
    blurb:
      'Answer every phone call and web inquiry in under 1.2 seconds—qualify leads and book appointments while your team sleeps.',
    href: '/products',
  },
  {
    title: 'Done-For-You Workflows',
    blurb:
      'Kill manual CRM entry, follow-up chasing, and copy-paste ops. Runs 24/7 with automatic retries and zero babysitting.',
    href: '/products',
  },
  {
    title: 'Fast Web & IT Systems',
    blurb:
      'Websites built to convert traffic and IT automation that clears Tier-1 tickets before your engineers ever get paged.',
    href: '/products',
  },
]

const techLogos = [
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tensorflow/tensorflow-original.svg', alt: 'TensorFlow' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg', alt: 'Node.js' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg', alt: 'Go' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', alt: 'Python' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/kubernetes/kubernetes-plain.svg', alt: 'Kubernetes' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg', alt: 'PyTorch' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg', alt: 'Docker' },
  { src: '/icons/aws.svg', alt: 'AWS' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/googlecloud/googlecloud-original.svg', alt: 'Google Cloud' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nginx/nginx-original.svg', alt: 'Nginx' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg', alt: 'Linux' },
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/graphql/graphql-plain.svg', alt: 'GraphQL' },
]

/* ------------------------------------------------------------------ */
/* Hook: reveal-on-view                                                */
/* ------------------------------------------------------------------ */

function useRevealOnView<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true)
            io.disconnect()
          }
        }
      },
      { threshold, rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])

  return { ref, visible }
}

/* ------------------------------------------------------------------ */
/* Hook: parallax progress for floating pillars                        */
/* ------------------------------------------------------------------ */

function useSectionProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [p, setP] = useState(0)

  useEffect(() => {
    let raf = 0
    let pending = false

    const compute = () => {
      pending = false
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when section just below viewport, 1 when just above
      const total = vh + rect.height
      const seen = vh - rect.top
      const progress = Math.min(1, Math.max(0, seen / total))
      setP(progress)
    }

    const onScroll = () => {
      if (pending) return
      pending = true
      raf = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return { ref, p }
}

/* ------------------------------------------------------------------ */
/* Hook: pointer-driven 3D tilt                                        */
/* The side under the cursor lifts toward the viewer; with the cursor  */
/* centred the whole card pops up uniformly (rx = ry = 0, translateZ). */
/* ------------------------------------------------------------------ */



/* ------------------------------------------------------------------ */
/* Component: Manifesto                                                */
/* ------------------------------------------------------------------ */

function Manifesto() {
  const { ref, visible } = useRevealOnView<HTMLDivElement>()
  return (
    <section
      ref={ref}
      id="home-manifesto"
      className={`showcase-section showcase-manifesto${visible ? ' is-visible' : ''}`}
    >
      <div className="showcase-manifesto-grid-bg" aria-hidden="true" />
      <div className="showcase-particles" aria-hidden="true">
        {Array.from({ length: 44 }).map((_, i) => (
          <span key={i} className={`particle particle-${i % 6}`} />
        ))}
      </div>
      <div className="showcase-manifesto-inner">
        <p className="font-favorit text-2xs text-white/30 uppercase tracking-widest manifesto-eyebrow">
          EledraLabs — Manifesto
        </p>
        <div className="manifesto-quote-block">
          <h2 className="manifesto-title">
            <span className="repel-line manifesto-line" style={{ display: 'block' }}>
              We pay for every lesson with
            </span>
            <span className="repel-line manifesto-line" style={{ display: 'block' }}>
              either <span className="manifesto-accent">time</span> or <span className="manifesto-accent">money</span>.
            </span>
          </h2>
          <p className="manifesto-author">- Alex Hormozi</p>
        </div>
      </div>
    </section>
  )
}

function TechLogoStrip() {
  return (
    <section className="showcase-logo-strip" aria-label="Technology partners">
      <MarqueeStrip logos={techLogos} speed={70} />
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Component: Floating Pillars                                         */
/* ------------------------------------------------------------------ */

function Pillars() {
  return (
    <section id="home-pillars" className="showcase-section showcase-pillars">
      <div className="showcase-section-head showcase-section-head-rich">
        <div className="flex flex-col gap-2">
          <p className="section-kicker">
            What we build
          </p>
          <p className="section-headline">
            <span className="section-headline-strong">Three systems. One goal:</span>
            <span className="section-headline-soft">
              {' '}more revenue without adding payroll.
            </span>
          </p>
        </div>
      </div>

      <div className="pillar-stage">
        {pillars.map((pl, i) => (
          <PillarCard key={pl.title} pl={pl} i={i} />
        ))}
      </div>
    </section>
  )
}

function PillarIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 10v4M8 6v12M12 3v18M16 7v10M20 10v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }
  if (index === 1) {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3L4 7.5L12 12L20 7.5L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M4 12L12 16.5L20 12M4 16.5L12 21L20 16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="6" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="18" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="18" r="2.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.5 6H15.5M7.5 8L10.8 15.8M16.5 8L13.2 15.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function PillarCard({
  pl,
  i,
}: {
  pl: (typeof pillars)[number]
  i: number
}) {
  return (
    <Link
      href={pl.href}
      className={`pillar-card pillar-card-${i + 1} group`}
    >
      <div className="pillar-card-inner">
        <div className="pillar-card-top relative z-10">
          <span className="pillar-icon-badge">
            <PillarIcon index={i} />
          </span>
          <span className="pillar-index">0{i + 1}</span>
        </div>
        <h3 className="pillar-title relative z-10">{pl.title}</h3>
        <p className="pillar-blurb relative z-10">{pl.blurb}</p>
        <span className="pillar-cta relative z-10">
          <span>Explore</span>
          <BentoArrowIcon className="pillar-cta-arrow" />
        </span>
      </div>
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/* Component: 3D Operations Engine                                     */
/* ------------------------------------------------------------------ */

function ScrollStory() {
  const [isDragging, setIsDragging] = useState(false)

  const sectionRef = useRef<HTMLElement>(null)
  const cuboidBoxRef = useRef<HTMLDivElement>(null)
  const rotateRef = useRef({ x: 0, y: 18 })
  const isVisibleRef = useRef(true)
  const dragStartRef = useRef({ x: 0, y: 0 })
  const rotateStartRef = useRef({ x: 0, y: 0 })

  const applyTransform = () => {
    const box = cuboidBoxRef.current
    if (!box) return
    const { x, y } = rotateRef.current
    box.style.transform = `rotateX(${x}deg) rotateY(${y}deg)`
  }

  useEffect(() => {
    applyTransform()
  }, [])

  useEffect(() => {
    if (isDragging) return
    const section = sectionRef.current
    if (!section) return

    let animationFrameId = 0
    let lastTime = performance.now()

    const updateIdleMotion = (time: number) => {
      if (!isVisibleRef.current || document.hidden) {
        animationFrameId = 0
        return
      }
      const delta = Math.min(2, (time - lastTime) / 16.67)
      lastTime = time

      const nextY = rotateRef.current.y + 0.045 * delta
      const targetX = 0
      const nextX = rotateRef.current.x + (targetX - rotateRef.current.x) * 0.018 * delta

      rotateRef.current = { x: nextX, y: nextY }
      applyTransform()

      animationFrameId = requestAnimationFrame(updateIdleMotion)
    }

    const startLoop = () => {
      if (!animationFrameId && isVisibleRef.current && !document.hidden) {
        lastTime = performance.now()
        animationFrameId = requestAnimationFrame(updateIdleMotion)
      }
    }

    const stopLoop = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
        animationFrameId = 0
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = Boolean(entries[0]?.isIntersecting)
        if (isVisibleRef.current) {
          startLoop()
        } else {
          stopLoop()
        }
      },
      { rootMargin: '150px 0px' },
    )
    io.observe(section)

    const onVisibility = () => {
      if (document.hidden) {
        stopLoop()
      } else if (isVisibleRef.current) {
        startLoop()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    startLoop()
    return () => {
      stopLoop()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [isDragging])

  useEffect(() => {
    if (!isDragging) return

    const handlePointerMove = (event: PointerEvent) => {
      const deltaX = event.clientX - dragStartRef.current.x
      const deltaY = event.clientY - dragStartRef.current.y
      const sensitivity = 0.28

      rotateRef.current = {
        x: rotateStartRef.current.x - deltaY * sensitivity,
        y: rotateStartRef.current.y + deltaX * sensitivity,
      }
      applyTransform()
    }

    const handlePointerUp = () => {
      setIsDragging(false)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('pointercancel', handlePointerUp)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
    }
  }, [isDragging])

  const handleStart = (clientX: number, clientY: number) => {
    setIsDragging(true)
    dragStartRef.current = { x: clientX, y: clientY }
    rotateStartRef.current = { ...rotateRef.current }
  }

  return (
    <section ref={sectionRef} id="home-story" className="showcase-section showcase-story">
      <div className="showcase-section-head showcase-section-head-rich">
        <div className="flex flex-col gap-2">
          <p className="section-kicker">
            How We Deliver
          </p>
          <p className="section-headline">
            <span className="section-headline-strong">Audit to live in 2–3 weeks.</span>
            <span className="section-headline-soft"> Drag the cube to inspect all four phases.</span>
          </p>
        </div>
      </div>

      <div className="story-shell flex flex-col items-center justify-center relative overflow-hidden">
        {/* Holographic 3D Grid Backdrop */}
        <div className="cuboid-hologram-grid" aria-hidden="true" />

        <div className="cuboid-context-panel" aria-label="Operations engine context">
          <span className="cuboid-context-kicker">4-Phase Delivery</span>
          <p>
            No 40-slide pitch decks. No 6-month retainers. Fixed milestones from first audit to live ROI.
          </p>
        </div>

        <div className="cuboid-context-panel cuboid-context-panel-right" aria-label="Cube interaction context">
          <span className="cuboid-context-kicker">Built For Production</span>
          <p>
            Drag to inspect every phase—each build ships with instant rollback switches and a 90-day warranty.
          </p>
        </div>

        {/* Rotatable Cuboid Viewport */}
        <div
          className="cuboid-viewport-container select-none cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            if (e.pointerType !== 'touch') e.preventDefault()
            e.currentTarget.setPointerCapture(e.pointerId)
            handleStart(e.clientX, e.clientY)
          }}
        >
          <div className="cuboid-scene">
            <div
              ref={cuboidBoxRef}
              className="cuboid-box"
              style={{
                transform: 'rotateX(0deg) rotateY(18deg)',
              }}
            >
              {/* FACE 0: FRONT (Consult) */}
              <div className="cube-face face-front">
                <div className="cube-face-content cube-face-content-front">
                  <div className="cube-card-header">
                    <span className="cube-phase-badge">01 / AUDIT</span>
                  </div>
                  <div className="cube-card-body">
                    <h3 className="cube-card-title">Audit</h3>
                    <p className="cube-card-desc">
                      Pinpoint where slow replies and manual work leak cash.
                    </p>
                    <div className="cube-stats-row">
                      <div className="cube-stat">
                        <span className="cube-stat-num">30m</span>
                        <span className="cube-stat-label">Free Call</span>
                      </div>
                      <div className="cube-stat">
                        <span className="cube-stat-num">18h/wk</span>
                        <span className="cube-stat-label">Reclaimed</span>
                      </div>
                    </div>
                  </div>
                  <div className="cube-card-footer">
                    <div className="cube-metric-pill">FREE 30-MIN AUDIT</div>
                  </div>
                </div>
              </div>

              {/* FACE 1: RIGHT (Design) */}
              <div className="cube-face face-right">
                <div className="cube-face-content cube-face-content-right">
                  <div className="cube-card-header">
                    <span className="cube-phase-badge">02 / BLUEPRINT</span>
                  </div>
                  <div className="cube-card-body">
                    <h3 className="cube-card-title">Blueprint</h3>
                    <p className="cube-card-desc">
                      Lock your workflow map, tools, and ROI targets.
                    </p>
                    <div className="cube-stats-row">
                      <div className="cube-stat">
                        <span className="cube-stat-num">&lt;1.2s</span>
                        <span className="cube-stat-label">Reply Target</span>
                      </div>
                      <div className="cube-stat">
                        <span className="cube-stat-num">Fixed</span>
                        <span className="cube-stat-label">Scope</span>
                      </div>
                    </div>
                  </div>
                  <div className="cube-card-footer">
                    <div className="cube-metric-pill">FIXED MILESTONES</div>
                  </div>
                </div>
              </div>

              {/* FACE 2: BACK (Deploy) */}
              <div className="cube-face face-back">
                <div className="cube-face-content cube-face-content-back">
                  <div className="cube-card-header">
                    <span className="cube-phase-badge">03 / LAUNCH</span>
                  </div>
                  <div className="cube-card-body">
                    <h3 className="cube-card-title">Launch</h3>
                    <p className="cube-card-desc">
                      Go live in 2–3 weeks with rollback armed.
                    </p>
                    <div className="cube-stats-row">
                      <div className="cube-stat">
                        <span className="cube-stat-num">2–3wk</span>
                        <span className="cube-stat-label">To Live</span>
                      </div>
                      <div className="cube-stat">
                        <span className="cube-stat-num">0s</span>
                        <span className="cube-stat-label">Downtime</span>
                      </div>
                    </div>
                  </div>
                  <div className="cube-card-footer">
                    <div className="cube-metric-pill">90-DAY WARRANTY</div>
                  </div>
                </div>
              </div>

              {/* FACE 3: LEFT (Scale) */}
              <div className="cube-face face-left">
                <div className="cube-face-content cube-face-content-left">
                  <div className="cube-card-header">
                    <span className="cube-phase-badge">04 / SCALE</span>
                  </div>
                  <div className="cube-card-body">
                    <h3 className="cube-card-title">Scale</h3>
                    <p className="cube-card-desc">
                      Handle 10× volume without growing payroll.
                    </p>
                    <div className="cube-stats-row">
                      <div className="cube-stat">
                        <span className="cube-stat-num">1,200+</span>
                        <span className="cube-stat-label">Parallel</span>
                      </div>
                      <div className="cube-stat">
                        <span className="cube-stat-num">91.2%</span>
                        <span className="cube-stat-label">Resolved</span>
                      </div>
                    </div>
                  </div>
                  <div className="cube-card-footer">
                    <div className="cube-metric-pill">ZERO NEW HIRES</div>
                  </div>
                </div>
              </div>

              {/* FACE 4: TOP (System Core Diagnostics) */}
              <div className="cube-face face-top">
                <div className="cube-face-content cube-face-content-top">
                  <div className="cube-card-header">
                    <span className="cube-phase-badge">LIVE METRICS</span>
                  </div>
                  <div className="cube-card-body flex flex-col justify-between h-full pt-2">
                    <h3 className="cube-card-title cube-card-title-accent">Proven Stack</h3>
                    <div className="cube-diagnostic-panel font-favorit">
                      <div className="flex justify-between border-b border-white/5 py-1">
                        <span>VOICE SPEED:</span>
                        <span className="text-cyan-bright">&lt;1.2s</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 py-1">
                        <span>SUCCESS RATE:</span>
                        <span className="cube-metric-accent">99.3%</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span>WARRANTY:</span>
                        <span className="text-white">90 days</span>
                      </div>
                    </div>
                    <div className="cube-wireframe-grid" />
                  </div>
                </div>
              </div>

              {/* FACE 5: BOTTOM (Start Automation - CTA) */}
              <div className="cube-face face-bottom">
                <div className="cube-face-content cube-face-content-bottom">
                  <div className="cube-card-header">
                    <span className="cube-phase-badge">START FREE</span>
                  </div>
                  <div className="cube-card-body flex flex-col justify-between h-full pt-2">
                    <div>
                      <h3 className="cube-card-title cube-card-title-warm">Free Audit</h3>
                      <p className="cube-card-desc">
                        Get your bottleneck map and ROI math in 30 minutes.
                      </p>
                    </div>
                    <Link href="/contact" className="cube-cta-button font-favorit group mt-2">
                      <span>&gt; BOOK_AUDIT</span>
                      <span className="group-hover:translate-x-1 transition-transform inline-block ml-1">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Component: Two-card Bento → /solutions, /products                   */
/* ------------------------------------------------------------------ */

const bentoSectors = [
  { name: 'Healthcare', meta: '300+ Calls/Day · HIPAA', href: '/solutions#solutions-healthcare' },
  { name: 'Real Estate', meta: '3× Faster Lead Speed', href: '/solutions#solutions-real-estate' },
  { name: 'Local Trades', meta: '0 Missed Calls 24/7', href: '/solutions#solutions-local-business' },
  { name: 'E-commerce', meta: '62% Fewer Tickets', href: '/solutions#solutions-ecommerce' },
  { name: 'Hospitality', meta: '100% Booking Pickup', href: '/solutions#solutions-hospitality' },
]

const bentoPlatformModules = [
  { name: 'AI Voice Agents', tag: '<1.2S REPLY' },
  { name: 'Custom LLM Chatbots', tag: '91.2% RESOLVED' },
  { name: 'Workflow Automation', tag: '99.3% SUCCESS' },
  { name: 'IT Service Automation', tag: '62% FASTER MTTR' },
]

function BentoArrowIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3.25 8H12.75M12.75 8L8.75 4M12.75 8L8.75 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BentoCheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="bento-module-check"
    >
      <path
        d="M3.5 8.5L6.5 11.5L12.5 5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BentoSplit() {
  return (
    <section id="home-bento" className="showcase-section showcase-bento">
      <div className="bento-grid">
        {/* Left Card: Deep Forest Emerald — Industry Solutions */}
        <article className="bento-card bento-card-solutions">
          <div className="bento-card-body">
            <div className="bento-card-header">
              <span className="bento-meta bento-meta-forest">05 INDUSTRIES</span>
            </div>

            <div className="bento-card-intro">
              <h3 className="bento-card-title">Built for how you make money.</h3>
              <p className="bento-card-desc">
                Industry-specific voice, chat, and workflow builds tuned to your tools, compliance
                rules, and margins—never generic templates.
              </p>
            </div>

            <div className="bento-sector-grid">
              {bentoSectors.map((sector) => (
                <Link key={sector.name} href={sector.href} className="bento-sector-tile">
                  <div className="bento-sector-copy">
                    <span className="bento-sector-name">{sector.name}</span>
                    <span className="bento-sector-meta">{sector.meta}</span>
                  </div>
                  <BentoArrowIcon className="bento-sector-arrow" />
                </Link>
              ))}
            </div>
          </div>

          <div className="bento-card-footer">
            <Link href="/solutions" className="bento-cta bento-cta-light">
              <span>See industry results</span>
              <BentoArrowIcon className="bento-cta-arrow" />
            </Link>
          </div>
        </article>

        {/* Right Card: Electric Acid Lime — The Platform */}
        <article className="bento-card bento-card-products">
          <div className="bento-card-body">
            <div className="bento-card-header">
              <span className="bento-meta bento-meta-ink">4 CORE SYSTEMS</span>
            </div>

            <div className="bento-card-intro">
              <h3 className="bento-card-title">Systems that pay for themselves.</h3>
              <p className="bento-card-desc">
                We plug straight into your CRM, calendar, and helpdesk. Fixed deliverables—live in
                weeks, not quarters.
              </p>
            </div>

            <ul className="bento-module-list">
              {bentoPlatformModules.map((mod) => (
                <li key={mod.name} className="bento-module-row">
                  <span className="bento-module-left">
                    <BentoCheckIcon />
                    <span className="bento-module-name">{mod.name}</span>
                  </span>
                  <span className="bento-module-tag">{mod.tag}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bento-card-footer">
            <Link href="/products" className="bento-cta bento-cta-dark">
              <span>Explore the stack</span>
              <BentoArrowIcon className="bento-cta-arrow" />
            </Link>
          </div>
        </article>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Component: Closing Consultation CTA                                 */
/* ------------------------------------------------------------------ */

const consultationSpecs = [
  { label: 'Audit call', value: '30 MIN · $0', highlight: false },
  { label: 'What you keep', value: 'BOTTLENECK MAP + ROI', highlight: false },
  { label: 'Reply time', value: 'UNDER 24 HOURS', highlight: true },
]

function AtmosphericCTA() {
  return (
    <section id="home-atmos" className="showcase-section showcase-atmos">
      <div className="atmos-shell">
        <div className="atmos-card">
          <div className="atmos-grid-texture" aria-hidden="true" />

          <div className="atmos-card-header">
            <span className="bento-pill atmos-pill">Free 30-Min Audit</span>
            <span className="bento-meta atmos-meta">NO PITCH DECK · NO OBLIGATION</span>
          </div>

          <div className="atmos-grid">
            <div className="atmos-content">
              <h2 className="atmos-title">
                Find out how many hours and leads you&apos;re losing every week.
              </h2>
              <p className="atmos-sub">
                Book a free 30-minute audit. We map your 5–7 biggest bottlenecks, calculate the ROI,
                and hand you a build plan you can keep—whether you hire us or not.
              </p>
              <div className="atmos-ctas">
                <Link href="/contact" className="atmos-cta atmos-cta-primary">
                  <span>Book my free audit</span>
                  <BentoArrowIcon className="bento-cta-arrow" />
                </Link>
                <a href="mailto:contact@eledralabs.com" className="atmos-cta atmos-cta-ghost">
                  <span>contact@eledralabs.com</span>
                </a>
              </div>
            </div>

            <dl className="atmos-spec-list" aria-label="Consultation details">
              {consultationSpecs.map((spec) => (
                <div key={spec.label} className="atmos-spec-row">
                  <dt className="atmos-spec-label">{spec.label}</dt>
                  <dd
                    className={`atmos-spec-value${spec.highlight ? ' atmos-spec-value-accent' : ''}`}
                  >
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Component: Scoping Plans                                           */
/* ------------------------------------------------------------------ */

const scopingPlans = [
  {
    name: 'Starter',
    volume: '2,000',
    unit: '/mo interactions',
    tagline: 'Fix your #1 bottleneck fast',
    badge: null as string | null,
    points: [
      '1 core system (voice, chat, or workflow)',
      'Up to 2,000 automated interactions/mo',
      'Live in 2–5 business days on your stack',
      '90-day post-launch engineering warranty',
    ],
    cta: { label: 'Scope Starter', href: '/contact' },
    plate: {
      bg: '#161616',
      border: '1px solid #262626',
      ink: '#FFFFFF',
      muted: 'rgba(255, 255, 255, 0.56)',
      listInk: 'rgba(255, 255, 255, 0.82)',
      divider: 'rgba(255, 255, 255, 0.08)',
      ctaBg: '#242424',
      ctaHoverBg: '#2F2F2F',
      ctaInk: '#FFFFFF',
      ctaBorder: '1px solid rgba(255, 255, 255, 0.08)',
    },
  },
  {
    name: 'Growth',
    volume: '25,000',
    unit: '/mo interactions',
    tagline: 'Automate lead-to-close end to end',
    badge: 'Best ROI',
    points: [
      'Any 3 core systems built and connected',
      'Up to 25,000 automated interactions/mo',
      'Custom CRM, EHR, or calendar integrations',
      'Direct Slack channel + priority SLA',
    ],
    cta: { label: 'Book a free audit', href: '/contact' },
    plate: {
      bg: '#EBE8DF',
      border: '1px solid transparent',
      ink: '#111110',
      muted: 'rgba(17, 17, 16, 0.62)',
      listInk: 'rgba(17, 17, 16, 0.86)',
      divider: 'rgba(17, 17, 16, 0.12)',
      ctaBg: '#111110',
      ctaHoverBg: '#232321',
      ctaInk: '#FFFFFF',
      ctaBorder: '1px solid transparent',
    },
  },
  {
    name: 'Enterprise',
    volume: 'Unlimited',
    unit: 'dedicated capacity',
    tagline: 'Private, compliant, zero headcount limits',
    badge: null as string | null,
    points: [
      'Full stack with unlimited parallel volume',
      'Dedicated single-tenant or private VPC',
      'HIPAA BAA, zero-data-retention, SOC 2 letter',
      'Named engineer + 24/7 incident response',
    ],
    cta: { label: 'Request architecture review', href: '/contact' },
    plate: {
      bg: '#1D4230',
      border: '1px solid transparent',
      ink: '#F4F7F5',
      muted: 'rgba(244, 247, 245, 0.68)',
      listInk: 'rgba(244, 247, 245, 0.88)',
      divider: 'rgba(244, 247, 245, 0.14)',
      ctaBg: '#F4F7F5',
      ctaHoverBg: '#FFFFFF',
      ctaInk: '#1D4230',
      ctaBorder: '1px solid transparent',
    },
  },
]

function ScopingPlans() {
  return (
    <section id="scoping-plans" className="showcase-section showcase-plans scroll-mt-24">
      <div className="scoping-plans-section">
        <div className="scoping-plans-header">
          <div className="scoping-plans-heading">
            <span className="font-sans text-sm text-white/50">Engagement Tiers</span>
            <h2
              className="font-sans font-semibold text-white tracking-[-0.03em] leading-[1.1]"
              style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.75rem)' }}
            >
              Fixed scope. Zero hourly billing.
            </h2>
          </div>
        </div>

        <div className="scoping-plans-grid">
          {scopingPlans.map((p) => (
            <div
              key={p.name}
              className="scoping-plan-card"
              style={{
                backgroundColor: p.plate.bg,
                border: p.plate.border,
                color: p.plate.ink,
              }}
            >
              <div className="scoping-plan-top">
                <div className="scoping-plan-title-row">
                  <h3
                    className="font-sans text-[1.25rem] font-medium tracking-[-0.02em] leading-none"
                    style={{ color: p.plate.ink }}
                  >
                    {p.name}
                  </h3>

                  {p.badge && (
                    <span className="inline-flex items-center rounded-full bg-[#111110] px-3 py-1 font-sans text-xs font-medium text-[#EBE8DF] leading-none">
                      {p.badge}
                    </span>
                  )}
                </div>

                <div className="scoping-plan-metric">
                  <span
                    className="font-sans font-semibold tabular-nums tracking-[-0.03em] leading-none"
                    style={{ fontSize: 'clamp(2rem, 2.6vw, 2.45rem)', color: p.plate.ink }}
                  >
                    {p.volume}
                  </span>
                  <span
                    className="font-sans text-[0.8125rem] leading-tight"
                    style={{ color: p.plate.muted }}
                  >
                    {p.unit}
                  </span>
                </div>

                <p className="font-sans text-sm leading-snug" style={{ color: p.plate.muted }}>
                  {p.tagline}
                </p>
              </div>

              <div className="scoping-plan-divider" style={{ backgroundColor: p.plate.divider }} />

              <ul className="scoping-plan-list">
                {p.points.map((pt) => (
                  <li
                    key={pt}
                    className="scoping-plan-item font-sans text-[0.9rem] leading-[1.45]"
                    style={{ color: p.plate.listInk }}
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="shrink-0 mt-[3px]"
                      style={{ color: p.plate.ink }}
                      aria-hidden="true"
                    >
                      <path
                        d="M3.25 8.5L6.25 11.5L12.75 4.75"
                        stroke="currentColor"
                        strokeWidth="1.65"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="scoping-plan-footer">
                <Link
                  href={p.cta.href}
                  className="scoping-plan-cta"
                  style={
                    {
                      backgroundColor: p.plate.ctaBg,
                      color: p.plate.ctaInk,
                      border: p.plate.ctaBorder,
                      ['--cta-hover-bg' as string]: p.plate.ctaHoverBg,
                    }
                  }
                >
                  <span>{p.cta.label}</span>
                  <BentoArrowIcon />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Root                                                                */
/* ------------------------------------------------------------------ */

export default function HomeShowcase() {
  return (
    <>
      <Manifesto />
      <TechLogoStrip />
      <Pillars />
      <ScrollStory />
      <BentoSplit />
      <ScopingPlans />
      <AtmosphericCTA />
    </>
  )
}
