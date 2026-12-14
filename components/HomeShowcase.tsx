'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import MarqueeStrip from './MarqueeStrip'

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const pillars = [
  {
    title: 'Intelligent Agents',
    blurb:
      'Conversational AI that talks to your customers in real time — voice on the phone, chat on the web.',
    tagline: 'Voice · Chat · Realtime',
    href: '/products',
  },
  {
    title: 'Engineered Systems',
    blurb:
      'Web platforms and operational tooling built to last — typed, observable, fast at the edge.',
    tagline: 'Web · API · Infra',
    href: '/products',
  },
  {
    title: 'Autonomous Workflows',
    blurb:
      'Background automation that runs the busywork. Triggered, branched, retried — no operator required.',
    tagline: 'Triggers · Branches · Audit',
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
  { src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', alt: 'AWS' },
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
/* Component: Testimonials                                             */
/* ------------------------------------------------------------------ */

function Testimonials() {
  return (
    <section className="mb-5 md:mb-8 lg:mb-17.5">
      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,2fr)_minmax(360px,1fr)] border border-border">
        {/* Card 1 */}
        <Link
          className="group min-h-75 relative flex flex-col p-5 overflow-hidden gap-8 xl:border-r xl:border-border xl:gap-0 xl:justify-between"
          href="/contact"
          style={{ background: '#d4f33b', color: '#000000' }}
        >
          <p
            className="relative z-10 text-24 leading-120 text-black max-w-140 font-sans"
            style={{ color: '#000000', fontWeight: 500 }}
          >
            &ldquo;Eledra Labs automated our entire customer workflow, every lead is now qualified,
            routed, and followed up within seconds. It&apos;s like adding a full operations team
            without the headcount.&rdquo;
          </p>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(0,0,0,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 18,
                  color: '#000',
                }}
              >
                J
              </div>
              <div className="flex flex-col font-sans">
                <p
                  className="text-18 text-black leading-normal"
                  style={{ color: '#000000', fontWeight: 600 }}
                >
                  Josh
                </p>
              </div>
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none flex items-center gap-1 text-sm text-black font-sans opacity-50 group-hover:opacity-80 transition-opacity"
            >
              <span className="leading-none" style={{ color: '#000000' }}>
                Read case study
              </span>
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none" className="w-3.5 h-3.5 text-black">
                <path d="M4.75 9.125L7.875 6L4.75 2.875" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
              </svg>
            </span>
          </div>
        </Link>

        {/* Card 2 */}
        <Link
          className="group relative flex flex-col p-5 overflow-hidden gap-8 xl:min-h-75 xl:gap-0 xl:justify-between"
          href="/contact"
          style={{ background: '#ff5a1f', color: '#ffffff' }}
        >
          <p
            className="relative z-10 text-24 leading-120 text-white font-sans"
            style={{ color: '#ffffff', fontWeight: 500 }}
          >
            &ldquo;The AI voice agent Eledra Labs built for us handles 300+ calls a day, patient
            satisfaction is up 40% and our staff finally has time to focus on care.&rdquo;
          </p>
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-5">
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 18,
                  color: '#fff',
                }}
              >
                S
              </div>
              <div className="flex flex-col font-sans">
                <p
                  className="text-18 text-white leading-normal"
                  style={{ color: '#ffffff', fontWeight: 600 }}
                >
                  Sarah Okonkwo
                </p>
                <p
                  className="text-base text-white/60 leading-normal"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  Operations Director, MedCore
                </p>
              </div>
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none flex items-center gap-1 opacity-50 group-hover:opacity-100 transition-opacity"
            >
              <svg width="14" height="14" viewBox="0 0 12 12" fill="none" className="w-3.5 h-3.5 text-white">
                <path d="M4.75 9.125L7.875 6L4.75 2.875" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
              </svg>
            </span>
          </div>
        </Link>
      </div>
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
            <span className="section-headline-strong">How we build.</span>
            <span className="section-headline-soft">
              {' '}Every engagement sits on one of these foundations.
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
        <div className="pillar-card-top">
          <span className="pillar-tag">{pl.tagline}</span>
          <span className="pillar-index">0{i + 1}</span>
        </div>
        <h3 className="pillar-title">{pl.title}</h3>
        <p className="pillar-blurb">{pl.blurb}</p>
        <span className="pillar-cta">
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
            Interactive Showcase
          </p>
          <p className="section-headline">
            <span className="section-headline-strong">3D Operations Engine.</span>
            <span className="section-headline-soft"> Drag the cuboid freely to inspect the system core.</span>
          </p>
        </div>
      </div>

      <div className="story-shell flex flex-col items-center justify-center relative overflow-hidden">
        {/* Holographic 3D Grid Backdrop */}
        <div className="cuboid-hologram-grid" aria-hidden="true" />

        <div className="cuboid-context-panel" aria-label="Operations engine context">
          <span className="cuboid-context-kicker">Operations Engine</span>
          <p>
            A six-sided model of how Eledra maps, designs, deploys, and scales automated systems.
          </p>
        </div>

        <div className="cuboid-context-panel cuboid-context-panel-right" aria-label="Cube interaction context">
          <span className="cuboid-context-kicker">Live System Model</span>
          <p>
            Drag to inspect the six linked faces while the engine drifts in idle motion.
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
                    <h3 className="cube-card-title">Consult</h3>
                    <p className="cube-card-desc">
                      Find where slow follow-ups drain revenue.
                    </p>
                    <div className="cube-stats-row">
                      <div className="cube-stat">
                        <span className="cube-stat-num">30m</span>
                        <span className="cube-stat-label">Audit</span>
                      </div>
                      <div className="cube-stat">
                        <span className="cube-stat-num">18h/wk</span>
                        <span className="cube-stat-label">Saved</span>
                      </div>
                    </div>
                  </div>
                  <div className="cube-card-footer">
                    <div className="cube-metric-pill">30 MIN SESSION</div>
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
                    <h3 className="cube-card-title">Design</h3>
                    <p className="cube-card-desc">
                      Map channels, logic flows, and APIs.
                    </p>
                    <div className="cube-stats-row">
                      <div className="cube-stat">
                        <span className="cube-stat-num">&lt;200ms</span>
                        <span className="cube-stat-label">Routing</span>
                      </div>
                      <div className="cube-stat">
                        <span className="cube-stat-num">1</span>
                        <span className="cube-stat-label">Blueprint</span>
                      </div>
                    </div>
                  </div>
                  <div className="cube-card-footer">
                    <div className="cube-metric-pill">SYSTEM SPEC</div>
                  </div>
                </div>
              </div>

              {/* FACE 2: BACK (Deploy) */}
              <div className="cube-face face-back">
                <div className="cube-face-content cube-face-content-back">
                  <div className="cube-card-header">
                    <span className="cube-phase-badge">03 / CUTOVER</span>
                  </div>
                  <div className="cube-card-body">
                    <h3 className="cube-card-title">Deploy</h3>
                    <p className="cube-card-desc">
                      Controlled launch with rollback armed.
                    </p>
                    <div className="cube-stats-row">
                      <div className="cube-stat">
                        <span className="cube-stat-num">99.99%</span>
                        <span className="cube-stat-label">Uptime</span>
                      </div>
                      <div className="cube-stat">
                        <span className="cube-stat-num">0s</span>
                        <span className="cube-stat-label">Downtime</span>
                      </div>
                    </div>
                  </div>
                  <div className="cube-card-footer">
                    <div className="cube-metric-pill">ROLLBACK ARMED</div>
                  </div>
                </div>
              </div>

              {/* FACE 3: LEFT (Scale) */}
              <div className="cube-face face-left">
                <div className="cube-face-content cube-face-content-left">
                  <div className="cube-card-header">
                    <span className="cube-phase-badge">04 / CAPACITY</span>
                  </div>
                  <div className="cube-card-body">
                    <h3 className="cube-card-title">Scale</h3>
                    <p className="cube-card-desc">
                      Grow volume without growing payroll.
                    </p>
                    <div className="cube-stats-row">
                      <div className="cube-stat">
                        <span className="cube-stat-num">1,200+</span>
                        <span className="cube-stat-label">Streams</span>
                      </div>
                      <div className="cube-stat">
                        <span className="cube-stat-num">91.2%</span>
                        <span className="cube-stat-label">Automated</span>
                      </div>
                    </div>
                  </div>
                  <div className="cube-card-footer">
                    <div className="cube-metric-pill">10X CAPACITY</div>
                  </div>
                </div>
              </div>

              {/* FACE 4: TOP (System Core Diagnostics) */}
              <div className="cube-face face-top">
                <div className="cube-face-content cube-face-content-top">
                  <div className="cube-card-header">
                    <span className="cube-phase-badge">CORE DIAGNOSTIC</span>
                  </div>
                  <div className="cube-card-body flex flex-col justify-between h-full pt-2">
                    <h3 className="cube-card-title cube-card-title-accent">Core Active</h3>
                    <div className="cube-diagnostic-panel font-favorit">
                      <div className="flex justify-between border-b border-white/5 py-1">
                        <span>LATENCY:</span>
                        <span className="text-cyan-bright">42ms</span>
                      </div>
                      <div className="flex justify-between border-b border-white/5 py-1">
                        <span>UPTIME:</span>
                        <span className="cube-metric-accent">99.997%</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span>PIPELINES:</span>
                        <span className="text-white">84 active</span>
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
                    <span className="cube-phase-badge">ELEDRA PIPELINE</span>
                  </div>
                  <div className="cube-card-body flex flex-col justify-between h-full pt-2">
                    <div>
                      <h3 className="cube-card-title cube-card-title-warm">Auto Launch</h3>
                      <p className="cube-card-desc">
                        Book a call to launch your automation pipeline.
                      </p>
                    </div>
                    <Link href="/contact" className="cube-cta-button font-favorit group mt-2">
                      <span>&gt; CONNECT_NOW</span>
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
  { name: 'Healthcare', meta: 'HIPAA · Intake', href: '/solutions#solutions-healthcare' },
  { name: 'Real Estate', meta: 'Lead Routing', href: '/solutions#solutions-real-estate' },
  { name: 'Local Trades', meta: 'Dispatch Ops', href: '/solutions#solutions-local-business' },
  { name: 'E-commerce', meta: 'Order Support', href: '/solutions#solutions-ecommerce' },
  { name: 'Hospitality', meta: 'Concierge AI', href: '/solutions#solutions-hospitality' },
]

const bentoPlatformModules = [
  { name: 'Voice Agents', tag: 'SUB-SECOND' },
  { name: 'LLM Chatbots', tag: 'RAG + CRM' },
  { name: 'Workflow Automation', tag: 'AUDITED' },
  { name: 'IT Service Automation', tag: '24/7 SLA' },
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
              <span className="bento-pill bento-pill-forest">Industry Solutions</span>
              <span className="bento-meta bento-meta-forest">05 SECTORS</span>
            </div>

            <div className="bento-card-intro">
              <h3 className="bento-card-title">Built for your sector.</h3>
              <p className="bento-card-desc">
                Sector-tuned workflows with compliance, integrations, and metrics that map to how
                each industry actually operates.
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
              <span>See solutions</span>
              <BentoArrowIcon className="bento-cta-arrow" />
            </Link>
          </div>
        </article>

        {/* Right Card: Electric Acid Lime — The Platform */}
        <article className="bento-card bento-card-products">
          <div className="bento-card-body">
            <div className="bento-card-header">
              <span className="bento-pill bento-pill-ink">The Platform</span>
              <span className="bento-meta bento-meta-ink">CORE STACK</span>
            </div>

            <div className="bento-card-intro">
              <h3 className="bento-card-title">AI-native automation.</h3>
              <p className="bento-card-desc">
                A typed API, observable infrastructure, and integrations to the tools your team
                already ships in.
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
              <span>See products</span>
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
  { label: 'Session length', value: '30 MIN LIVE AUDIT', highlight: false },
  { label: 'Deliverable', value: 'WORKFLOW MAP + ROI', highlight: false },
  { label: 'Response time', value: 'UNDER 24 HRS', highlight: true },
]

function AtmosphericCTA() {
  return (
    <section id="home-atmos" className="showcase-section showcase-atmos">
      <div className="atmos-shell">
        <div className="atmos-card">
          <div className="atmos-grid-texture" aria-hidden="true" />

          <div className="atmos-card-header">
            <span className="bento-pill atmos-pill">Consultation</span>
            <span className="bento-meta atmos-meta">NO COMMITMENT REQUIRED</span>
          </div>

          <div className="atmos-grid">
            <div className="atmos-content">
              <h2 className="atmos-title">
                Automate the work slowing your team down.
              </h2>
              <p className="atmos-sub">
                Book a 30-minute technical audit. We map your highest-leverage workflows, estimate
                ROI, and hand you a clear build plan.
              </p>
              <div className="atmos-ctas">
                <Link href="/contact" className="atmos-cta atmos-cta-primary">
                  <span>Book a consultation</span>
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
/* Root                                                                */
/* ------------------------------------------------------------------ */

export default function HomeShowcase() {
  return (
    <>
      <Manifesto />
      <TechLogoStrip />
      <Testimonials />
      <Pillars />
      <ScrollStory />
      <BentoSplit />
      <AtmosphericCTA />
    </>
  )
}
