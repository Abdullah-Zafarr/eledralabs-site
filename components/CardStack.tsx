'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'

// ─── Types ───────────────────────────────────────────────────────────────────

export type CardGraphicVariant = 'wave' | 'sweep' | 'arc' | 'layers' | 'bars' | 'orb'

export interface StackCard {
  id: string
  category: string
  title: string
  body: string
  metric?: { value: string; label: string }
  accent: string
  surfaceGradient: string
  borderColor: string
  iconBg: string
  graphicVariant?: CardGraphicVariant
  href?: string
  icon?: React.ReactNode
}

interface CardStackProps {
  cards: StackCard[]
  /** px spread from center for outermost cards. Default 495 */
  spreadX?: number
  /** slight vertical arc drop at outer edges. Default 20 */
  spreadY?: number
  /** rotation multiplier. Default 1 */
  rotationScale?: number
}

// ─── Subtle corner graphics ──────────────────────────────────────────────────

function CardCornerGraphic({
  variant,
  accent,
}: {
  variant?: CardGraphicVariant
  accent: string
}) {
  if (!variant) return null

  if (variant === 'bars') {
    const heights = [26, 40, 56, 76, 98]
    return (
      <svg
        viewBox="0 0 120 110"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-2 bottom-0 w-28 h-24 opacity-[0.18]"
      >
        {heights.map((h, idx) => (
          <rect
            key={idx}
            x={16 + idx * 20}
            y={110 - h}
            width="12"
            height={h}
            rx="3"
            fill={accent}
          />
        ))}
      </svg>
    )
  }

  if (variant === 'orb') {
    return (
      <svg
        viewBox="0 0 150 130"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 w-36 h-32 opacity-[0.26]"
      >
        <circle cx="130" cy="118" r="78" fill={accent} fillOpacity="0.45" />
        <circle cx="130" cy="118" r="56" stroke={accent} strokeOpacity="0.55" strokeWidth="1.25" />
      </svg>
    )
  }

  if (variant === 'layers') {
    return (
      <svg
        viewBox="0 0 180 120"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-28 opacity-[0.22]"
        preserveAspectRatio="none"
      >
        <path d="M55 120C95 92 135 64 180 42V120H55Z" fill={accent} fillOpacity="0.35" />
        <path d="M90 120C125 98 152 78 180 62V120H90Z" fill={accent} fillOpacity="0.45" />
        <path d="M55 120C95 92 135 64 180 42" stroke={accent} strokeOpacity="0.6" strokeWidth="1.25" />
      </svg>
    )
  }

  if (variant === 'arc') {
    return (
      <svg
        viewBox="0 0 220 110"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-28 opacity-[0.25]"
        preserveAspectRatio="none"
      >
        <path
          d="M80 110C108 66 154 44 220 40V110H80Z"
          fill={accent}
          fillOpacity="0.38"
        />
        <path
          d="M80 110C108 66 154 44 220 40"
          stroke={accent}
          strokeOpacity="0.65"
          strokeWidth="1.25"
        />
      </svg>
    )
  }

  if (variant === 'sweep') {
    return (
      <svg
        viewBox="0 0 220 110"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-28 opacity-[0.22]"
        preserveAspectRatio="none"
      >
        <path
          d="M0 102C68 100 124 88 156 56C178 34 196 22 220 18V110H0V102Z"
          fill={accent}
          fillOpacity="0.34"
        />
        <path
          d="M0 102C68 100 124 88 156 56C178 34 196 22 220 18"
          stroke={accent}
          strokeOpacity="0.6"
          strokeWidth="1.25"
        />
      </svg>
    )
  }

  // 'wave' default
  return (
    <svg
      viewBox="0 0 220 110"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-28 opacity-[0.24]"
      preserveAspectRatio="none"
    >
      <path
        d="M0 98C62 94 106 86 136 52C160 24 186 16 220 18V110H0V98Z"
        fill={accent}
        fillOpacity="0.36"
      />
      <path
        d="M0 98C62 94 106 86 136 52C160 24 186 16 220 18"
        stroke={accent}
        strokeOpacity="0.65"
        strokeWidth="1.25"
      />
    </svg>
  )
}

// ─── Layout math ─────────────────────────────────────────────────────────────

function getCardTransform(
  index: number,
  total: number,
  fanned: boolean,
  spreadX: number,
  spreadY: number,
  rotScale: number,
) {
  const mid = (total - 1) / 2
  const offset = index - mid // -2.5..+2.5 for 6 cards
  const norm = total > 1 ? offset / mid : 0 // -1..+1

  if (!fanned) {
    return {
      x: norm * 16,
      y: Math.abs(norm) * 6,
      rotate: offset * 2.5 * rotScale,
      scale: 1 - Math.abs(norm) * 0.02,
      zIndex: index + 1,
    }
  }

  // Clean gentle fan matching a readable 6-card spread
  const arcY = norm * norm * spreadY
  return {
    x: norm * spreadX,
    y: arcY,
    rotate: norm * 9.5 * rotScale,
    scale: 1,
    zIndex: index + 1,
  }
}

// ─── Single card ─────────────────────────────────────────────────────────────

interface SingleCardProps {
  card: StackCard
  index: number
  total: number
  fanned: boolean
  spreadX: number
  spreadY: number
  rotationScale: number
  onTap: () => void
  isActive: boolean
  cardWidth: number
  cardHeight: number
}

function SingleCard({
  card,
  index,
  total,
  fanned,
  spreadX,
  spreadY,
  rotationScale,
  onTap,
  isActive,
  cardWidth,
  cardHeight,
}: SingleCardProps) {
  const [localHover, setLocalHover] = useState(false)
  const tf = getCardTransform(index, total, fanned, spreadX, spreadY, rotationScale)

  return (
    <motion.div
      animate={{
        x: tf.x,
        y: isActive ? tf.y - 20 : localHover ? tf.y - 12 : tf.y,
        rotate: isActive ? 0 : tf.rotate,
        scale: isActive ? 1.05 : localHover ? 1.025 : tf.scale,
        zIndex: isActive ? 60 : localHover ? 40 : tf.zIndex,
      }}
      transition={{
        type: 'spring',
        stiffness: 280,
        damping: 28,
        mass: 0.75,
      }}
      onMouseEnter={() => setLocalHover(true)}
      onMouseLeave={() => {
        setLocalHover(false)
        if (isActive) {
          onTap()
        }
      }}
      onClick={onTap}
      className="stack-card absolute"
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        left: '50%',
        top: '50%',
        marginLeft: `-${cardWidth / 2}px`,
        marginTop: `-${cardHeight / 2}px`,
        cursor: 'pointer',
        transformOrigin: 'center center',
      }}
    >
      <div
        className="stack-card-inner relative overflow-hidden h-full w-full flex flex-col"
        style={{
          background: card.surfaceGradient,
          border: `1px solid ${isActive || localHover ? card.accent : card.borderColor}`,
          borderRadius: '16px',
          boxShadow: isActive
            ? `0 24px 48px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.22)`
            : localHover
              ? `0 18px 36px rgba(0,0,0,0.58), inset 0 1px 0 rgba(255,255,255,0.2)`
              : `0 14px 32px rgba(0,0,0,0.52), inset 0 1px 0 rgba(255,255,255,0.14)`,
          transition: 'border-color 220ms ease, box-shadow 220ms ease',
        }}
      >
        {/* Subtle top gloss highlight along card rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 opacity-30"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 100%)',
          }}
        />

        {/* Decorative bottom-right vector shape */}
        <CardCornerGraphic variant={card.graphicVariant} accent={card.accent} />

        {/* Top row: Icon + Category Pill */}
        <div className="relative z-10 flex items-center gap-2.5 mb-5">
          {card.icon && (
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border border-white/10"
              style={{
                color: card.accent,
                backgroundColor: card.iconBg,
              }}
            >
              {card.icon}
            </span>
          )}
          <span className="font-sans text-[10px] font-medium uppercase tracking-[0.09em] text-white/85 bg-white/[0.08] border border-white/10 px-2.5 py-1 rounded-full leading-none truncate">
            {card.category}
          </span>
        </div>

        {/* Title */}
        <h3 className="relative z-10 font-sans text-white font-semibold tracking-[-0.02em] leading-[1.2] text-[1.18rem] mb-2.5">
          {card.title}
        </h3>

        {/* Short description */}
        <p className="relative z-10 font-sans text-[13px] text-white/72 leading-[1.45]">
          {card.body}
        </p>

        {/* Bottom metric + Learn more */}
        <div className="relative z-10 mt-auto pt-4 flex flex-col gap-3">
          {card.metric && (
            <div className="flex flex-col">
              <span
                className="font-sans font-semibold tabular-nums leading-none tracking-[-0.025em] text-[1.75rem]"
                style={{ color: card.accent }}
              >
                {card.metric.value}
              </span>
              <span className="font-sans text-xs text-white/65 mt-1 leading-tight">
                {card.metric.label}
              </span>
            </div>
          )}

          {card.href && (
            <Link
              href={card.href}
              onClick={(e) => e.stopPropagation()}
              className="group/link inline-flex items-center gap-1.5 font-sans text-xs font-medium text-white/90 hover:text-white transition-colors w-fit"
            >
              <span>Learn more</span>
              <svg
                width="13"
                height="13"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-200 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              >
                <path
                  d="M3.5 8H12.5M12.5 8L8.5 4M12.5 8L8.5 12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function CardStack({
  cards,
  spreadX = 500,
  spreadY = 20,
  rotationScale = 1,
}: CardStackProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [windowWidth, setWindowWidth] = useState(1400)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setWindowWidth(window.innerWidth)
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const fanned = windowWidth > 768
  const total = cards.length

  const tap = useCallback((index: number) => {
    if (window.innerWidth <= 768) return
    setActiveIndex((prev) => (prev === index ? null : index))
  }, [])

  if (!mounted) {
    return null
  }

  // Responsive card sizing & spread so all 6 cards stay cleanly readable side-by-side
  const containerW = Math.min(windowWidth - 40, 1380)
  const cardWidth = windowWidth >= 1280 ? 218 : windowWidth >= 1024 ? 190 : 170
  const cardHeight = windowWidth >= 1280 ? 330 : 308
  const maxSpreadX = Math.max(40, (containerW - cardWidth - 32) / 2)
  const desiredSpreadX = Math.min(spreadX, cardWidth * 2.28)
  const activeSpreadX = fanned ? Math.min(desiredSpreadX, maxSpreadX) : 14
  const activeRotationScale = fanned ? rotationScale : 0.45

  return (
    <div className="card-stack-section overflow-visible relative">
      {/* Header block matching reference */}
      <div className="text-center mb-10 relative z-10 pointer-events-none flex flex-col items-center">
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="hidden sm:block w-12 h-px bg-white/12" aria-hidden="true" />
          <p className="font-favorit text-[11px] text-white/55 uppercase tracking-[0.12em] px-4 py-1.5 rounded-full border border-white/10 bg-white/[0.025]">
            Intelligence Stack — Click to focus capability
          </p>
          <span className="hidden sm:block w-12 h-px bg-white/12" aria-hidden="true" />
        </div>

        <h2
          className="font-sans text-white font-medium tracking-[-0.025em] leading-[1.12]"
          style={{ fontSize: 'clamp(1.85rem, 3.3vw, 2.75rem)' }}
        >
          Every capability, one{' '}
          <span className="text-[#e8544b]">unified</span> platform.
        </h2>
      </div>

      {/* Stack stage */}
      <div
        className="card-stack-stage relative mx-auto"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: `${activeSpreadX * 2 + cardWidth}px`,
          height: `${cardHeight + 64}px`,
          transition: 'max-width 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {cards.map((card, i) => (
          <SingleCard
            key={card.id}
            card={card}
            index={i}
            total={total}
            fanned={fanned}
            spreadX={activeSpreadX}
            spreadY={spreadY}
            rotationScale={activeRotationScale}
            onTap={() => tap(i)}
            isActive={windowWidth > 768 && activeIndex === i}
            cardWidth={cardWidth}
            cardHeight={cardHeight}
          />
        ))}
      </div>
    </div>
  )
}
