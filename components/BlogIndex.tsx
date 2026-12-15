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
    tabActiveClass: string
    ctaHoverClass: string
  }
> = {
  Comparisons: {
    label: 'COMPARISON',
    badgeClass: 'bg-[#FF5A1F] text-[#0E0D0C] border border-[#FF5A1F]',
    tabActiveClass: 'bg-[#FF5A1F] border border-[#FF5A1F] text-[#0E0D0C] font-medium',
    ctaHoverClass: 'group-hover:text-[#FF7849]',
  },
  Operations: {
    label: 'OPERATIONS',
    badgeClass: 'bg-[#EBE8DF] text-[#111110] border border-[#EBE8DF]',
    tabActiveClass: 'bg-[#EBE8DF] border border-[#EBE8DF] text-[#111110] font-medium',
    ctaHoverClass: 'group-hover:text-[#EBE8DF]',
  },
  Engineering: {
    label: 'ENGINEERING',
    badgeClass: 'bg-[#77D4FC] text-[#091118] border border-[#77D4FC]',
    tabActiveClass: 'bg-[#77D4FC] border border-[#77D4FC] text-[#091118] font-medium',
    ctaHoverClass: 'group-hover:text-[#77D4FC]',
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

function PostCard({ post, featured = false }: { post: BlogPost; featured?: boolean }) {
  const style = categoryStyles[post.category]

  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`blog-card group border border-border flex flex-col justify-between gap-6 p-6 md:p-8 transition-colors duration-200 hover:border-border-active ${
        featured
          ? 'bg-[#121212] hover:bg-[#161616]'
          : 'bg-[#101010] hover:bg-[#151515]'
      }`}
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
    <section id="blog" className="blog-root flex flex-col gap-8 md:gap-10 pb-12">
      {/* Page Header Banner */}
      <div className="border border-border bg-surface relative overflow-hidden">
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
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-full bg-linear-to-b from-surface/70 to-transparent"
          aria-hidden="true"
        />

        <div className="blog-hero-inner relative z-10 p-6 md:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h1 className="font-sans text-3xl md:text-5xl font-medium tracking-tight leading-tight text-white">
              Blog &amp; Field Notes.
            </h1>
            <p className="font-sans text-sm md:text-base text-white/55 leading-relaxed">
              How EledraLabs builds production AI systems, operates with clients, and compares
              against traditional engineering firms.
            </p>
          </div>

          {/* Filter tabs */}
          <div
            className="flex flex-wrap gap-1 bg-[#141414]/90 p-1 border border-border w-fit"
            role="group"
            aria-label="Filter articles by category"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat
              const activeClass =
                cat === 'All'
                  ? 'bg-white border border-white text-[#0E0D0C] font-medium'
                  : categoryStyles[cat].tabActiveClass
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`font-favorit text-xs uppercase px-3 py-2 transition-colors duration-150 cursor-pointer ${
                    active
                      ? activeClass
                      : 'border border-transparent text-white/50 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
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
                <PostCard key={post.slug} post={post} featured />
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
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="font-favorit text-2xs text-white/45 uppercase tracking-widest">
              {activeCategory}
            </span>
            <span className="font-favorit text-2xs text-white/30 uppercase">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'ARTICLE' : 'ARTICLES'}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {filteredPosts.map((post) => (
              <PostCard
                key={post.slug}
                post={post}
                featured={post.category === 'Comparisons'}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
