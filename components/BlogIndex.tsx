'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { BlogCategory, BlogPost } from '@/data/blog'

const categories: Array<'All' | BlogCategory> = ['All', 'Comparisons', 'Operations', 'Engineering']

const categoryStyles: Record<
  BlogCategory,
  {
    label: string
    badgeClass: string
    ctaHoverClass: string
  }
> = {
  Comparisons: {
    label: 'COMPARISON',
    badgeClass: 'bg-[#FF5A1F] text-[#0E0D0C] border border-[#FF5A1F]',
    ctaHoverClass: 'group-hover:text-[#FF7849]',
  },
  Operations: {
    label: 'OPERATIONS',
    badgeClass: 'bg-[#EBE8DF] text-[#111110] border border-[#EBE8DF]',
    ctaHoverClass: 'group-hover:text-[#EBE8DF]',
  },
  Engineering: {
    label: 'ENGINEERING',
    badgeClass: 'bg-[#D4F33B] text-[#111110] border border-[#D4F33B]',
    ctaHoverClass: 'group-hover:text-[#D4F33B]',
  },
}

function CategoryIcon({ category }: { category: BlogCategory }) {
  if (category === 'Comparisons') {
    return (
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          d="M2 3.75H10M7.75 1.5L10 3.75L7.75 6M10 8.25H2M4.25 6L2 8.25L4.25 10.5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
      </svg>
    )
  }

  if (category === 'Operations') {
    return (
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <rect x="1.5" y="1.5" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="7" y="1.5" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.4" />
        <rect x="1.5" y="7" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.4" />
        <path d="M7 8.75H10.5M8.75 7V10.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      </svg>
    )
  }

  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2 7.5V4.5M4.65 9.5V2.5M7.35 8.5V3.5M10 7V5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  )
}

function PostCard({ post }: { post: BlogPost }) {
  const style = categoryStyles[post.category]

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="blog-card group border border-border bg-surface-card flex flex-col justify-between gap-6 p-6 md:p-8 transition-colors duration-200 hover:border-white/25 hover:bg-[#151515]"
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 font-favorit text-[11px] font-medium uppercase tracking-wider leading-none px-2.5 py-1.5 ${style.badgeClass}`}
          >
            <CategoryIcon category={post.category} />
            <span>{style.label}</span>
          </span>
          <span className="font-favorit text-2xs uppercase tracking-wider text-white/40">
            {post.readTime}
          </span>
        </div>

        <h2 className="font-sans text-xl md:text-2xl font-medium text-white leading-snug tracking-tight group-hover:text-white">
          {post.shortTitle}
        </h2>

        <p className="font-sans text-sm text-white/55 leading-relaxed">
          {post.description}
        </p>
      </div>

      <div className="pt-4 border-t border-border flex items-center justify-between gap-4 flex-wrap">
        <span className="font-favorit text-2xs uppercase tracking-wider text-white/35">
          {post.tags.join(' · ')}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 font-favorit text-xs uppercase tracking-wider text-white/80 transition-colors ${style.ctaHoverClass}`}
        >
          <span>{post.ctaLabel}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
            <path d="M4.75 9.125L7.875 6L4.75 2.875" stroke="currentColor" strokeLinecap="square" />
          </svg>
        </span>
      </div>
    </Link>
  )
}

export default function BlogIndex({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<'All' | BlogCategory>('All')

  const comparisons = posts.filter((p) => p.category === 'Comparisons')
  const fieldNotes = posts.filter((p) => p.category !== 'Comparisons')
  const filteredPosts =
    activeCategory === 'All' ? posts : posts.filter((p) => p.category === activeCategory)

  return (
    <section id="blog" className="blog-root flex flex-col gap-6 md:gap-10 mb-5 md:mb-8 lg:mb-17.5">
      {/* Page Header Banner — matches Solutions, Products, Contact & FAQ */}
      <div className="border border-border -mb-4 md:-mb-6">
        <div className="h-80 border-b border-border flex flex-col gap-5 px-5 pt-0 pb-5 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 bg-surface mix-blend-screen" aria-hidden="true">
            <img
              alt=""
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="object-cover object-center absolute inset-0 w-full h-full"
              style={{ filter: 'grayscale(1) sepia(0.22) brightness(1.15) contrast(1.08)' }}
              src="/backgrounds/sprinkle-products.webp"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-linear-to-b from-surface to-transparent" />

          <div className="relative z-10">
            <h1 className="font-sans text-7 leading-120 max-w-[95rem] font-normal">
              <span className="text-white">Blog &amp; Field Notes.</span>
              <span className="text-white/50">
                {' '}How EledraLabs builds production AI systems, operates with clients, and compares
                against traditional engineering firms.
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* Filter Bar — matches Products Platform Components bar */}
      <div className="border-b border-border flex items-center justify-between flex-wrap gap-3 pb-3">
        <h2 className="font-sans text-lg md:text-xl text-white font-medium tracking-[-0.02em]">
          {activeCategory === 'All' ? 'All Field Notes' : activeCategory}
        </h2>

        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap gap-1 bg-[#141414] p-1 border border-border rounded-lg"
        >
          {categories.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`font-sans text-xs px-3 py-1.5 rounded-md transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  active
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

      {activeCategory === 'All' ? (
        <>
          {/* Agency Comparisons */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="font-favorit text-2xs text-white/45 uppercase tracking-widest">
                Agency Comparisons
              </span>
              <span className="font-favorit text-2xs text-white/30 uppercase">
                {comparisons.length} GUIDES
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {comparisons.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>

          {/* Operations & Engineering */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <span className="font-favorit text-2xs text-white/45 uppercase tracking-widest">
                How We Operate
              </span>
              <span className="font-favorit text-2xs text-white/30 uppercase">
                {fieldNotes.length} ARTICLES
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {fieldNotes.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
