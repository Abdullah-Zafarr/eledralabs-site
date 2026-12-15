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
      'Phone agents that answer calls, qualify leads, and book appointments around the clock with sub-second replies.',
    outcome: 'Under 1.2s response, 40+ languages',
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
      'Chat assistants trained on your docs and databases that answer across web apps with clean human handoff.',
    outcome: '91.2% resolved without handoff',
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
      'Event-driven pipelines that capture leads, sync CRM records, and trigger follow-ups without manual copy-paste.',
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
      'Automated tier-1 desk that classifies tickets, runs runbooks, and quiets alert noise before engineers get paged.',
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
        <div className="flex items-center justify-center gap-2 sm:gap-3.5 w-full max-w-[340px]">
          <div className="flex flex-col gap-2 shrink-0">
            <div className="px-2.5 py-1.5 rounded-lg bg-white text-[#111110] flex items-center gap-1.5 border border-[#111110]/10">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 3h8l4 4v14H6V3z"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinejoin="round"
                />
                <path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
              </svg>
              <span className="font-sans text-xs font-medium leading-none">Docs</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-white text-[#111110] flex items-center gap-1.5 border border-[#111110]/10">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <ellipse cx="12" cy="6" rx="7" ry="2.5" stroke="currentColor" strokeWidth="1.75" />
                <path
                  d="M5 6v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V6M5 12v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6"
                  stroke="currentColor"
                  strokeWidth="1.75"
                />
              </svg>
              <span className="font-sans text-xs font-medium leading-none">Data</span>
            </div>
          </div>

          <svg viewBox="0 0 34 48" fill="none" className="w-6 sm:w-[30px] h-[48px] shrink-0 text-[#111110]/35">
            <path d="M0 10H14V24H34" stroke="currentColor" strokeWidth="1.5" />
            <path d="M0 38H14V24" stroke="currentColor" strokeWidth="1.5" />
          </svg>

          <div className="flex-1 min-w-0 max-w-[215px] rounded-xl bg-[#141413] p-3 flex flex-col gap-2 text-white">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-white/50 leading-none">
                Answer
              </span>
              <span className="w-4 h-4 rounded-full bg-[#D4F33B] text-[#111110] flex items-center justify-center shrink-0">
                <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                  <path
                    d="M3.5 8.5L6.5 11.5L12.5 4.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
            <p className="font-sans text-xs font-medium leading-snug text-white/95">
              Refund issued in 3–5 days.
            </p>
            <div className="pt-0.5 flex items-center gap-1.5">
              <span className="px-1.5 py-0.5 rounded bg-white/12 font-mono text-[10px] text-white/80 leading-none">
                [1]
              </span>
              <span className="px-1.5 py-0.5 rounded bg-white/12 font-mono text-[10px] text-white/80 leading-none">
                [2]
              </span>
              <span className="font-mono text-[10px] text-white/50 leading-none">
                2 sources
              </span>
            </div>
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
      <div className="flex flex-col gap-1.5 w-full max-w-[320px]">
        <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white/10 border border-white/12">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-[#D4F33B] text-[#1D4230] flex items-center justify-center shrink-0">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3.5 8.5L6.5 11.5L12.5 4.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-sans text-xs font-medium text-[#F4F7F5]/90">
              Ticket triage &amp; routing
            </span>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-[#F4F7F5]/60">0.4s</span>
        </div>

        <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-white/10 border border-white/12 sm:translate-x-3">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-[#D4F33B] text-[#1D4230] flex items-center justify-center shrink-0">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3.5 8.5L6.5 11.5L12.5 4.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-sans text-xs font-medium text-[#F4F7F5]/90">
              Duplicate alerts suppressed
            </span>
          </div>
          <span className="font-mono text-[11px] tabular-nums text-[#F4F7F5]/60">14 muted</span>
        </div>

        <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-[#F4F7F5] text-[#1D4230] sm:translate-x-1.5">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded bg-[#1D4230] text-[#D4F33B] flex items-center justify-center shrink-0">
              <svg width="10" height="10" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3.5 8.5L6.5 11.5L12.5 4.5"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-sans text-xs font-medium">Runbook executed</span>
          </div>
          <span className="font-mono text-[11px] font-medium tabular-nums text-[#1D4230]/75">
            0 paged
          </span>
        </div>
      </div>
    </div>
  )
}

const pricing = [
  {
    name: 'Starter',
    volume: '2,000',
    unit: '/mo interactions',
    tagline: 'Single product, single workflow',
    badge: null as string | null,
    points: [
      'One core product (voice, chat, or workflow)',
      'Up to 2,000 monthly interactions',
      'Standard integrations & email support',
      'Shared multi-tenant infrastructure',
    ],
    cta: { label: 'Start small', href: '/contact' },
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
    tagline: 'Multi-product, full stack',
    badge: 'Most picked',
    points: [
      'Any 3 core products bundled',
      'Up to 25,000 monthly interactions',
      'Priority Slack channel + SLA',
      'Custom integrations included',
    ],
    cta: { label: 'Talk to sales', href: '/contact' },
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
    unit: 'dedicated workloads',
    tagline: 'Dedicated & compliant',
    badge: null as string | null,
    points: [
      'All products, unlimited workloads',
      'Dedicated single-tenant deployment',
      'BAA, DPA, custom DPIA, SOC 2 letter',
      'Named engineer + 24/7 incident response',
    ],
    cta: { label: 'Request review', href: '/contact' },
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
              <span className="text-white">Our Products.</span>
              <span className="text-white/50">
                {' '}Developer-centric AI tools, infrastructure, and verification loops built for next-generation intelligence.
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
            body: 'Production-ready voice agents with sub-second latency.',
            metric: { value: '<1.2s', label: 'response time' },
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
            body: 'RAG assistant over your proprietary data and documents.',
            metric: { value: '91.2%', label: 'relevance' },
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
            body: 'Intelligent pipelines with zero code automation.',
            metric: { value: '99.3%', label: 'execution success' },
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
            body: 'Automated ticket routing and runbook triggers.',
            metric: { value: '-62%', label: 'MTTR' },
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
            title: 'Unified Observability',
            body: 'Real-time telemetry full-stack health monitoring.',
            metric: { value: '100%', label: 'uptime' },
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
            title: 'Enterprise Integrations',
            body: 'Pre-built REST, webhook, and native data connectors.',
            metric: { value: '40+', label: 'native connectors' },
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
            Platform Components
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
      </div>

      {/* Scoping Plans — Solid Plate Trio */}
      <div className="scoping-plans-section">
        <div className="scoping-plans-header">
          <div className="scoping-plans-heading">
            <span className="font-sans text-sm text-white/50">Scoping Plans</span>
            <h2
              className="font-sans font-semibold text-white tracking-[-0.03em] leading-[1.1]"
              style={{ fontSize: 'clamp(1.85rem, 3.1vw, 2.75rem)' }}
            >
              Volume- and Footprint-based.
            </h2>
          </div>

          <p className="font-sans text-sm text-white/55 leading-[1.55] max-w-[32ch] md:text-right">
            Every production build starts with a technical scoping blueprint.
          </p>
        </div>

        <div className="scoping-plans-grid">
          {pricing.map((p) => (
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
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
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
          ))}
        </div>
      </div>

    </section>
  )
}
