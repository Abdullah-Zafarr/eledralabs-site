'use client'

import { useState, useRef } from 'react'
import { faqItems } from '@/data/faq'

const PAGE_SIZE = 5

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const contentRefs = useRef<(HTMLDivElement | null)[]>([])

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }

  const allVisible = visibleCount >= faqItems.length

  const handleToggleMore = () => {
    if (allVisible) {
      setVisibleCount(PAGE_SIZE)
      if (openIndex !== null && openIndex >= PAGE_SIZE) {
        setOpenIndex(null)
      }
      return
    }
    setVisibleCount((prev) => Math.min(prev + PAGE_SIZE, faqItems.length))
  }

  return (
    <section
      id="faq"
      className="spa-section flex flex-col gap-6 md:gap-10 mb-5 md:mb-8 lg:mb-17.5 scroll-mt-17"
    >
      {/* Header Banner */}
      <div className="border border-border -mb-4 md:-mb-6">
        <div className="h-80 border-b border-border flex flex-col gap-5 px-5 pt-0 pb-5 relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 bg-surface mix-blend-screen"
            aria-hidden="true"
          >
            <img
              alt=""
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="object-cover object-center"
              style={{
                position: 'absolute',
                height: '100%',
                width: '100%',
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                color: 'transparent',
              }}
              src="/backgrounds/sprinkle-faq.webp"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-87.5 bg-linear-to-b from-surface to-transparent" />
          <p className="relative z-10 font-sans text-7 leading-120">
            <span className="text-white">FAQ.</span>
            <span className="text-white/50">
              {' '}Find answers to common questions about our intelligence platforms and systems
              architecture.
            </span>
          </p>
        </div>
      </div>

      {/* FAQ Content */}
      <div
        className="border border-border p-8 faq-grid-bg flex flex-col justify-center gap-8 font-sans"
        style={{
          backgroundColor: 'var(--color-surface)',
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          backgroundPosition: 'center top',
        }}
      >
        <div className="max-w-200 mx-auto w-full flex flex-col gap-6">
          <div className="flex flex-col gap-2 mb-6">
            <span className="inline-flex w-fit text-2xs text-white/40 uppercase font-favorit tracking-widest leading-none bg-white/5 px-3 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
              04 / Intelligence
            </span>
            <h3 className="text-2xl md:text-3xl text-white font-favorit uppercase tracking-wider leading-none mt-2">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="flex flex-col border-t border-white/10 faq-container">
            {faqItems.map((item, index) => {
              const isOpen = openIndex === index
              const isCollapsedHidden = index >= visibleCount
              return (
                <div
                  key={item.num}
                  className={`border-b border-white/10 faq-item${index >= PAGE_SIZE ? ' faq-animate-fade' : ''}${isCollapsedHidden ? ' hidden' : ''}`}
                >
                  <button
                    className="w-full flex items-center justify-between py-4.5 text-left font-favorit text-xs md:text-sm uppercase tracking-wider text-white focus:outline-none hover:text-white/80 transition-colors faq-trigger"
                    onClick={() => toggle(index)}
                  >
                    <span className="flex items-center gap-4 pr-4">
                      <span className="text-white/25 font-favorit text-2xs md:text-xs">{item.num}</span>
                      <span>{item.question}</span>
                    </span>
                    <svg
                      className="w-3.5 h-3.5 shrink-0 text-white/40 transform transition-transform duration-300 faq-icon"
                      style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="square"
                        strokeWidth="2"
                        d="M12 4v16m-8-8h16"
                      />
                    </svg>
                  </button>
                  <div
                    ref={(el) => { contentRefs.current[index] = el }}
                    className="faq-content transition-all duration-300 ease-in-out overflow-hidden"
                    style={{
                      maxHeight: isOpen
                        ? `${contentRefs.current[index]?.scrollHeight ?? 500}px`
                        : '0px',
                    }}
                  >
                    <p className="pb-5 text-xs md:text-sm leading-relaxed text-white/50 pl-8 font-sans max-w-180">
                      {item.answer}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>

          {/* View More / Show Less */}
          <button
            onClick={handleToggleMore}
            className="group inline-flex items-center justify-center gap-2 font-favorit text-2xs uppercase tracking-widest text-white/70 border border-white/10 px-4 py-3 hover:bg-white/5 hover:text-white transition-colors duration-150 cursor-pointer self-center mt-4"
          >
            {allVisible ? (
              <>
                Show Less
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-2.5 h-2.5 transition-transform duration-300 rotate-180 group-hover:-translate-y-0.5"
                >
                  <path
                    d="M2.5 4L5 6.5L7.5 4"
                    stroke="currentColor"
                    strokeLinecap="square"
                    strokeWidth="1.2"
                  />
                </svg>
              </>
            ) : (
              <>
                View More
                <svg
                  width="10"
                  height="10"
                  viewBox="0 0 10 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-2.5 h-2.5 transition-transform duration-300 group-hover:translate-y-0.5"
                >
                  <path
                    d="M2.5 4L5 6.5L7.5 4"
                    stroke="currentColor"
                    strokeLinecap="square"
                    strokeWidth="1.2"
                  />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  )
}
