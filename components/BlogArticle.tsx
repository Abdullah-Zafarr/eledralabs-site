'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import type { BlogPost } from '@/data/blog'

interface TocItem {
  id: string
  label: string
}

export default function BlogArticle({
  post,
  related,
}: {
  post: BlogPost
  related: BlogPost[]
}) {
  const tocItems: TocItem[] = [
    { id: 'overview', label: 'Overview & TL;DR' },
    ...(post.comparisonTable
      ? [{ id: 'comparison', label: `Eledra Labs vs ${post.competitorName}` }]
      : []),
    ...post.sections.map((s) => ({ id: s.id, label: s.heading })),
    { id: 'faq', label: 'Frequently Asked Questions' },
  ]

  const [activeId, setActiveId] = useState<string>(tocItems[0]?.id ?? 'overview')

  useEffect(() => {
    const elements = tocItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-120px 0px -60% 0px', threshold: 0.05 },
    )

    for (const el of elements) {
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [post.slug])

  return (
    <section id="blog-article" className="blog-article-root pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Main Article Column */}
        <article className="lg:col-span-8 flex flex-col gap-8">
          {/* Breadcrumb + Meta */}
          <header className="flex flex-col gap-4 border-b border-border pb-6">
            <div className="flex flex-wrap items-center gap-3 font-favorit text-2xs uppercase tracking-wider">
              <Link href="/blog" className="text-[#7ec296] hover:text-white transition-colors">
                BLOG
              </Link>
              <span className="text-white/25">/</span>
              <span className="text-[#7ec296]">{post.category.toUpperCase()}</span>
              <span className="text-white/25">·</span>
              <span className="text-white/45">
                UPDATED {post.displayDate} · {post.readTime}
              </span>
            </div>

            <h1
              className="font-sans text-white font-medium tracking-tight leading-[1.12]"
              style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.85rem)' }}
            >
              {post.title}
            </h1>

            <p className="font-sans text-base text-white/60 leading-relaxed max-w-3xl">
              {post.description}
            </p>
          </header>

          {/* Key Takeaway / TL;DR */}
          <div
            id="overview"
            className="scroll-mt-28 bg-[#131313] border border-border border-l-2 border-l-[#3d6e4e] p-6 flex flex-col gap-2.5"
          >
            <span className="font-favorit text-2xs uppercase tracking-widest text-[#7ec296]">
              Key Takeaway
            </span>
            <p className="font-sans text-sm md:text-base text-white/85 leading-relaxed">
              {post.tldr}
            </p>
          </div>

          {/* Side-by-Side Comparison Matrix */}
          {post.comparisonTable && post.competitorName && (
            <div id="comparison" className="scroll-mt-28 flex flex-col gap-4">
              <h2 className="font-sans text-xl md:text-2xl font-medium text-white">
                Side-by-Side Comparison
              </h2>

              <div className="overflow-x-auto border border-border bg-[#111111]">
                <table className="w-full border-collapse text-left font-sans text-sm">
                  <thead>
                    <tr className="border-b border-border bg-[#161616] font-favorit text-2xs uppercase tracking-wider">
                      <th className="py-3.5 px-4 text-white/45 font-medium w-[24%]">Dimension</th>
                      <th className="py-3.5 px-4 text-white font-medium bg-[#3d6e4e]/15 border-x border-border w-[38%]">
                        Eledra Labs
                      </th>
                      <th className="py-3.5 px-4 text-white/75 font-medium w-[38%]">
                        {post.competitorName}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {post.comparisonTable.map((row) => (
                      <tr key={row.dimension} className="hover:bg-white/[0.02] transition-colors">
                        <td className="py-3.5 px-4 text-white/55 font-medium align-top">
                          {row.dimension}
                        </td>
                        <td className="py-3.5 px-4 text-white/90 bg-[#3d6e4e]/[0.05] border-x border-border align-top">
                          {row.eledra}
                        </td>
                        <td className="py-3.5 px-4 text-white/65 align-top">{row.competitor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Narrative Sections */}
          {post.sections.map((section) => (
            <div key={section.id} id={section.id} className="scroll-mt-28 flex flex-col gap-4">
              <h2 className="font-sans text-xl md:text-2xl font-medium text-white">
                {section.heading}
              </h2>

              <div className="flex flex-col gap-3">
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="font-sans text-sm md:text-base text-white/70 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.bullets && (
                <ul className="flex flex-col gap-2.5 border border-border bg-[#111111] p-5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 font-sans text-sm text-white/75 leading-relaxed">
                      <span className="text-[#7ec296] shrink-0 mt-0.5" aria-hidden="true">
                        →
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.codeBlock && (
                <div className="border border-border bg-[#0a0b0a] overflow-hidden">
                  <div className="border-b border-border bg-[#131313] px-4 py-2.5 font-favorit text-2xs uppercase tracking-wider text-[#7ec296]">
                    {section.codeBlock.title}
                  </div>
                  <pre className="p-4 overflow-x-auto font-mono text-xs leading-relaxed text-white/80">
                    {section.codeBlock.lines.join('\n')}
                  </pre>
                </div>
              )}
            </div>
          ))}

          {/* FAQ Section (always expanded for humans and LLM crawlers) */}
          <div id="faq" className="scroll-mt-28 flex flex-col gap-4 pt-2 border-t border-border">
            <div className="flex flex-col gap-1">
              <span className="font-favorit text-2xs uppercase tracking-widest text-white/40">
                Common Questions
              </span>
              <h2 className="font-sans text-xl md:text-2xl font-medium text-white">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="flex flex-col divide-y divide-border border border-border bg-[#111111]">
              {post.faqs.map((item) => (
                <div key={item.question} className="p-5 flex flex-col gap-2">
                  <h3 className="font-sans text-base font-medium text-white">{item.question}</h3>
                  <p className="font-sans text-sm text-white/65 leading-relaxed">{item.answer}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="flex flex-col gap-4 pt-4 border-t border-border">
              <span className="font-favorit text-2xs uppercase tracking-widest text-white/40">
                More from EledraLabs
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group border border-border bg-[#111111] p-5 flex flex-col justify-between gap-4 hover:border-border-active hover:bg-[#151515] transition-colors"
                  >
                    <div className="flex flex-col gap-2">
                      <span className="font-favorit text-2xs uppercase tracking-wider text-[#7ec296]">
                        {item.category}
                      </span>
                      <h3 className="font-sans text-base font-medium text-white leading-snug">
                        {item.shortTitle}
                      </h3>
                    </div>
                    <span className="font-favorit text-2xs uppercase tracking-wider text-white/55 group-hover:text-white transition-colors">
                      {item.ctaLabel} →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>

        {/* Right Sticky Outline + Audit Sidebar */}
        <aside className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-5">
          <nav
            aria-label="On this page"
            className="blog-toc-nav border border-border bg-[#111111] p-5 flex flex-col gap-3"
          >
            <span className="font-favorit text-2xs uppercase tracking-widest text-white/45">
              On This Page
            </span>
            <ol className="flex flex-col gap-1.5">
              {tocItems.map((item, idx) => {
                const active = activeId === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className={`flex items-baseline gap-2.5 py-1.5 pl-3 border-l-2 font-sans text-sm transition-colors ${
                        active
                          ? 'border-[#3d6e4e] text-[#7ec296] font-medium'
                          : 'border-transparent text-white/55 hover:text-white'
                      }`}
                    >
                      <span className="font-favorit text-2xs text-white/35 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                )
              })}
            </ol>
          </nav>

          <div className="border border-border bg-[#111111] p-5 flex flex-col gap-4">
            <span className="font-favorit text-2xs uppercase tracking-widest text-[#7ec296]">
              {post.competitorName ? 'Compare For Your Business' : 'Free 30-Min Audit'}
            </span>
            <p className="font-sans text-sm text-white/65 leading-relaxed">
              Book a free 30-minute audit. Leave with your bottleneck map, ROI math, and a fixed-scope build plan.
            </p>
            <Link
              href="/contact"
              className="inline-flex w-full items-center justify-center gap-2 font-favorit uppercase text-xs px-4 py-3 text-white border border-[#3d6e4e] bg-[#3d6e4e] hover:brightness-110 transition-all"
            >
              <span>Book My Free Audit</span>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M4.75 9.125L7.875 6L4.75 2.875" stroke="currentColor" strokeLinecap="square" />
              </svg>
            </Link>
            <Link
              href="/blog"
              className="text-center font-favorit text-2xs uppercase tracking-wider text-white/45 hover:text-white transition-colors pt-1"
            >
              ← All Blog Articles
            </Link>
          </div>
        </aside>
      </div>
    </section>
  )
}
