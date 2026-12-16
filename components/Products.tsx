'use client'

import Link from 'next/link'
import { useEffect, useState, type ComponentType } from 'react'
import type { StackCard } from '@/components/CardStack'

type CardStackComponent = ComponentType<{
  cards: StackCard[]
  spreadX?: number
  spreadY?: number
  rotationScale?: number
}>

type ProductId = 'voice' | 'chat' | 'workflow' | 'itsm'

type Product = {
  id: ProductId
  category: string
  title: string
  summary: string
  outcome: string
  href: string
  plate: {
    bg: string
    ink: string
    muted: string
    pillBg: string
    pillInk: string
    arrowBg: string
    arrowInk: string
  }
}

const products: Product[] = [
  {
    id: 'voice',
    category: 'Conversational AI',
    title: 'Voice AI Agents',
    summary:
      'Phone agents that answer on the first ring, qualify leads, and book straight onto your calendar 24/7—no hold music, no missed jobs.',
    outcome: 'Under 1.2s reply · 40+ languages',
    href: '/contact',
    plate: {
      bg: '#D4F33B',
      ink: '#0B0D09',
      muted: 'rgba(11, 13, 9, 0.76)',
      pillBg: 'rgba(11, 13, 9, 0.10)',
      pillInk: '#0B0D09',
      arrowBg: 'rgba(11, 13, 9, 0.10)',
      arrowInk: '#0B0D09',
    },
  },
  {
    id: 'chat',
    category: 'NLP & Chat',
    title: 'Custom LLM Chatbots',
    summary:
      'Support and sales assistants grounded strictly in your docs and databases. Resolves 91% of queries and hands off edge cases with full context.',
    outcome: '91.2% resolved without staff',
    href: '/contact',
    plate: {
      bg: '#EBE8DF',
      ink: '#111110',
      muted: 'rgba(17, 17, 16, 0.72)',
      pillBg: 'rgba(17, 17, 16, 0.08)',
      pillInk: '#111110',
      arrowBg: 'rgba(17, 17, 16, 0.08)',
      arrowInk: '#111110',
    },
  },
  {
    id: 'workflow',
    category: 'Workflow Automation',
    title: 'Workflow Automation',
    summary:
      'Reliable pipelines that capture leads, sync CRM records, and run follow-ups automatically—built with retries and audit logs, never brittle zaps.',
    outcome: '99.3% pipeline success rate',
    href: '/contact',
    plate: {
      bg: '#F25C2A',
      ink: '#0E0D0C',
      muted: 'rgba(14, 13, 12, 0.84)',
      pillBg: 'rgba(14, 13, 12, 0.12)',
      pillInk: '#0E0D0C',
      arrowBg: 'rgba(14, 13, 12, 0.12)',
      arrowInk: '#0E0D0C',
    },
  },
  {
    id: 'itsm',
    category: 'DevOps & IT',
    title: 'IT Service Automation',
    summary:
      'Automated Tier-1 desk that classifies tickets, runs playbooks, and silences alert noise before your engineering team ever gets paged.',
    outcome: '62% faster incident recovery',
    href: '/contact',
    plate: {
      bg: '#1D4230',
      ink: '#F4F7F5',
      muted: 'rgba(244, 247, 245, 0.78)',
      pillBg: 'rgba(244, 247, 245, 0.12)',
      pillInk: '#F4F7F5',
      arrowBg: 'rgba(244, 247, 245, 0.12)',
      arrowInk: '#F4F7F5',
    },
  },
]

function ProductVisual({ id }: { id: ProductId }) {
  if (id === 'voice') {
    const bars = [10, 20, 32, 16, 40, 28, 36, 18, 26, 14, 10]
    return (
      <div className="product-visual-stage" aria-hidden="true">
        <div className="flex items-center justify-center gap-2 sm:gap-3.5 w-full max-w-[340px]">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white flex items-center justify-center text-[#0B0D09] shrink-0">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 4h4l1.5 4.5-2.2 1.6a11 11 0 005.6 5.6l1.6-2.2L20 15v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="h-px w-3 sm:w-6 bg-[#0B0D09]/30 shrink-0" />

          <div className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl bg-white/75">
            {bars.map((h, i) => (
              <span
                key={i}
                className="product-voice-bar w-[3px] sm:w-[3.5px] rounded-full bg-[#0B0D09]"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>

          <div className="h-px w-3 sm:w-6 bg-[#0B0D09]/30 shrink-0" />

          <div className="px-2.5 py-1.5 rounded-lg bg-[#0B0D09] text-[#D4F33B] flex items-center gap-1.5 shrink-0">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
              <path
                d="M3.5 8.5L6.5 11.5L12.5 4.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-sans text-xs font-medium leading-none">Booked</span>
          </div>
        </div>
      </div>
    )
  }

  if (id === 'chat') {
    return (
      <div className="product-visual-stage" aria-hidden="true">
        <div className="w-full max-w-[360px] rounded-2xl bg-[#141413] px-3.5 py-3 text-white flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-[#EBE8DF] text-[#111110] flex items-center justify-center shrink-0">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 6.5A2.5 2.5 0 016.5 4h11A2.5 2.5 0 0120 6.5v7a2.5 2.5 0 01-2.5 2.5H10l-4.5 3.5V16H6.5A2.5 2.5 0 014 13.5v-7z"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M8.5 8.75h7M8.5 11.75h4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
              </svg>
            </div>

            <div className="min-w-0 flex flex-col gap-1">
              <span className="font-sans text-[13px] font-medium text-white leading-none truncate">
                Refund in 3–5 days
              </span>
              <span className="font-mono text-[11px] tabular-nums text-white/55 leading-none">
                2 cited sources · 0.3s
              </span>
            </div>
          </div>

          <div className="pl-3 border-l border-white/12 flex items-center gap-1.5 shrink-0">
            <span className="px-2 py-1.5 rounded-lg bg-white/10 font-mono text-[11px] font-medium text-white/90 leading-none">
              Docs
            </span>
            <span className="px-2 py-1.5 rounded-lg bg-white/10 font-mono text-[11px] font-medium text-white/90 leading-none">
              SQL
            </span>
          </div>
        </div>
      </div>
    )
  }

  if (id === 'workflow') {
    const steps = [
      { label: 'Capture', done: true },
      { label: 'Qualify', done: true },
      { label: 'Sync', done: true },
      { label: 'Notify', done: false },
    ]
    return (
      <div className="product-visual-stage" aria-hidden="true">
        <div className="relative w-full max-w-[340px] px-2">
          <div className="absolute left-8 right-8 top-[20px] h-[1.5px] bg-[#0E0D0C]/30" />
          <div className="relative z-10 flex items-start justify-between gap-2">
            {steps.map((step) => (
              <div key={step.label} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#0E0D0C]">
                  {step.done ? (
                    <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.5 8.5L6.5 11.5L12.5 4.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : (
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0E0D0C]" />
                  )}
                </div>
                <span className="font-sans text-xs font-medium text-[#0E0D0C] leading-none">
                  {step.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="product-visual-stage" aria-hidden="true">
      <div className="w-full max-w-[340px] rounded-xl bg-[#143022] border border-[#F4F7F5]/14 p-1.5 flex items-center justify-between gap-1.5">
        <span className="px-2.5 py-1.5 rounded-lg bg-[#1D4230] font-mono text-[11px] tabular-nums text-[#F4F7F5]/85 leading-none whitespace-nowrap">
          14 muted
        </span>

        <svg width="10" height="10" viewBox="0 0 16 16" fill="none" className="text-[#F4F7F5]/40 shrink-0">
          <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <span className="px-2.5 py-1.5 rounded-lg bg-[#1D4230] font-mono text-[11px] tabular-nums text-[#F4F7F5]/85 leading-none whitespace-nowrap">
          0.4s triage
        </span>

        <svg width="10" height="10" viewBox="0 0 16 16" fill="none" className="text-[#F4F7F5]/40 shrink-0">
          <path d="M6 3.5L10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
        </svg>

        <span className="px-2.5 py-1.5 rounded-lg bg-[#D4F33B] text-[#1D4230] font-mono text-[11px] font-medium tabular-nums leading-none flex items-center gap-1 whitespace-nowrap">
          <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
            <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          0 paged
        </span>
      </div>
    </div>
  )
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [CardStackComp, setCardStackComp] = useState<CardStackComponent | null>(null)

  useEffect(() => {
    let active = true
    import('@/components/CardStack').then((mod) => {
      if (active) setCardStackComp(() => mod.default)
    })
    return () => {
      active = false
    }
  }, [])

  // Categories list
  const categories = ['All', 'Conversational AI', 'NLP & Chat', 'Workflow Automation', 'DevOps & IT']

  // Filter products based on selected tab
  const filteredProducts = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <section id="products" className="flex flex-col gap-6 md:gap-10">
      {/* Page Header */}
      <div className="border border-border -mb-4 md:-mb-6">
        <div className="h-80 border-b border-border flex flex-col gap-5 px-5 pt-0 pb-5 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-surface mix-blend-screen" aria-hidden="true">
            <img
              alt=""
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="object-cover object-center absolute inset-0 w-full h-full"
              src="/backgrounds/sprinkle-products.webp"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-linear-to-b from-surface to-transparent" />

          <div className="relative z-10">
            <p className="font-sans text-7 leading-120 max-w-[95rem]">
              <span className="text-white">Our Systems.</span>
              <span className="text-white/50">
                {' '}Done-for-you AI voice agents, custom chatbots, and workflow automations—plugged into your existing tools and live in 2–3 weeks.
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* ─── Intelligence Card Stack ─────────────────────────────────────── */}
      {CardStackComp ? (
        <CardStackComp
          cards={[
          {
            id: 'voice-ai',
            category: 'Voice AI',
            title: 'Voice AI',
            body: 'Answers every call in under 1.2s, qualifies leads, and books slots 24/7.',
            metric: { value: '<1.2s', label: 'reply latency' },
            accent: '#4ade80',
            surfaceGradient: 'linear-gradient(155deg, #134e32 0%, #0a2d1d 55%, #071e14 100%)',
            borderColor: 'rgba(74, 222, 128, 0.35)',
            iconBg: 'rgba(74, 222, 128, 0.14)',
            graphicVariant: 'wave',
            href: '/contact',
            icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            ),
          },
          {
            id: 'llm-chatbot',
            category: 'RAG & Chat',
            title: 'Custom LLMs',
            body: 'Trained on your private docs and DB—never guesses, cites every answer.',
            metric: { value: '91.2%', label: 'auto-resolved' },
            accent: '#60a5fa',
            surfaceGradient: 'linear-gradient(155deg, #104372 0%, #092746 55%, #061a30 100%)',
            borderColor: 'rgba(96, 165, 250, 0.36)',
            iconBg: 'rgba(96, 165, 250, 0.15)',
            graphicVariant: 'sweep',
            href: '/contact',
            icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M8 8L4 12L8 16M16 8L20 12L16 16M14 5L10 19"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ),
          },
          {
            id: 'workflow',
            category: 'Automation',
            title: 'Workflow Automation',
            body: 'Kills manual CRM entry, follow-ups, and repetitive copy-paste ops.',
            metric: { value: '99.3%', label: 'run success' },
            accent: '#fb923c',
            surfaceGradient: 'linear-gradient(155deg, #6b3812 0%, #3d200a 55%, #261306 100%)',
            borderColor: 'rgba(251, 146, 60, 0.38)',
            iconBg: 'rgba(251, 146, 60, 0.16)',
            graphicVariant: 'arc',
            href: '/contact',
            icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"
                  fill="currentColor"
                />
              </svg>
            ),
          },
          {
            id: 'it-service',
            category: 'DevOps & IT',
            title: 'IT Service Automation',
            body: 'Triages Tier-1 tickets and runs fixes before engineers get paged.',
            metric: { value: '-62%', label: 'recovery time' },
            accent: '#c084fc',
            surfaceGradient: 'linear-gradient(155deg, #3c1866 0%, #240e3f 55%, #170829 100%)',
            borderColor: 'rgba(192, 132, 252, 0.36)',
            iconBg: 'rgba(192, 132, 252, 0.16)',
            graphicVariant: 'layers',
            href: '/contact',
            icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3L3 7.5L12 12L21 7.5L12 3Z"
                  fill="currentColor"
                />
                <path
                  d="M3 12L12 16.5L21 12M3 16.5L12 21L21 16.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ),
          },
          {
            id: 'analytics',
            category: 'Observability',
            title: 'Live Telemetry',
            body: 'Tracks latency, accuracy, and spend in real time with kill switches.',
            metric: { value: '99.99%', label: 'uptime' },
            accent: '#818cf8',
            surfaceGradient: 'linear-gradient(155deg, #1f276b 0%, #121744 55%, #0b0e2c 100%)',
            borderColor: 'rgba(129, 140, 248, 0.36)',
            iconBg: 'rgba(129, 140, 248, 0.16)',
            graphicVariant: 'bars',
            href: '/contact',
            icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="13" width="3.5" height="7" rx="1" fill="currentColor" />
                <rect x="10.25" y="9" width="3.5" height="11" rx="1" fill="currentColor" />
                <rect x="16.5" y="4" width="3.5" height="16" rx="1" fill="currentColor" />
              </svg>
            ),
          },
          {
            id: 'enterprise',
            category: 'Infrastructure',
            title: 'Native Integrations',
            body: 'Plugs straight into your CRM, EHR, Shopify, Slack, and calendars.',
            metric: { value: '40+', label: 'live connectors' },
            accent: '#f87171',
            surfaceGradient: 'linear-gradient(155deg, #68171c 0%, #3d0c10 55%, #26070a 100%)',
            borderColor: 'rgba(248, 113, 113, 0.38)',
            iconBg: 'rgba(248, 113, 113, 0.16)',
            graphicVariant: 'orb',
            href: '/contact',
            icon: (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 12L20 7M12 12V21.5M12 12L4 7"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
              </svg>
            ),
          },
        ] satisfies StackCard[]}
          spreadX={500}
          spreadY={20}
          rotationScale={1}
        />
      ) : (
        <div className="card-stack-section min-h-[380px]" aria-hidden="true" />
      )}

      {/* Platform Components + 4 Solid Cards — calibrated to fit one desktop viewport */}
      <div className="product-solid-section">
        <div className="border-b border-border flex items-center justify-between flex-wrap gap-3 pb-3">
          <h2 className="font-sans text-lg md:text-xl text-white font-medium tracking-[-0.02em]">
            Core Systems
          </h2>

          <div
            role="tablist"
            aria-label="Filter platform components"
            className="flex flex-wrap gap-1 bg-[#141414] p-1 border border-border rounded-lg"
          >
            {categories.map((cat) => {
              const selected = activeCategory === cat
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-sans text-xs px-3 py-1.5 rounded-md transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    selected
                      ? 'bg-white text-[#0e0e0e] font-medium'
                      : 'text-white/60 hover:text-white hover:bg-white/8'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Product Cards — 4 solid-color summary plates */}
        <div className="product-solid-grid">
          {filteredProducts.map((p) => (
            <Link
              key={p.id}
              href={p.href}
              className="product-solid-card group"
              style={{
                backgroundColor: p.plate.bg,
                color: p.plate.ink,
              }}
            >
              <ProductVisual id={p.id} />

              <div className="product-solid-body">
                <h3
                  className="font-sans font-medium tracking-[-0.025em] leading-[1.15]"
                  style={{ fontSize: 'clamp(1.3rem, 1.55vw, 1.55rem)', color: p.plate.ink }}
                >
                  {p.title}
                </h3>

                <p
                  className="font-sans text-[0.875rem] leading-[1.45] max-w-[48ch]"
                  style={{ color: p.plate.muted }}
                >
                  {p.summary}
                </p>

                <div className="pt-1.5 flex items-center justify-between gap-3">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-sans text-xs font-medium tabular-nums"
                    style={{
                      backgroundColor: p.plate.pillBg,
                      color: p.plate.pillInk,
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M3 11L6.5 7.5L9 10L13 5.5M13 5.5H9.75M13 5.5V8.75"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{p.outcome}</span>
                  </span>

                  <span
                    className="product-solid-arrow w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: p.plate.arrowBg,
                      color: p.plate.arrowInk,
                    }}
                    aria-hidden="true"
                  >
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Integrated Scoping & Consultation Plate */}
        <div className="mt-3 rounded-[1.25rem] border border-white/12 bg-[#141414] px-6 py-7 sm:px-8 sm:py-8 md:px-9 md:py-9 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex flex-col gap-2 max-w-[52ch]">
            <h3 className="font-sans text-xl md:text-2xl font-medium tracking-[-0.025em] leading-[1.2] text-white">
              Want to see which system pays back fastest?
            </h3>
            <p className="font-sans text-sm md:text-[0.9375rem] text-white/60 leading-[1.5]">
              Compare Starter, Growth, and Enterprise tiers—or book a free 30-minute audit and keep the ROI plan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/#scoping-plans"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/16 bg-[#0e0e0e] text-sm font-sans font-medium text-white/85 hover:text-white hover:border-white/35 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Compare tiers</span>
            </Link>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4F33B] text-[#0B0D09] text-sm font-sans font-medium hover:brightness-105 transition-[filter] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Book my free audit</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
              >
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>

    </section>
  )
}
