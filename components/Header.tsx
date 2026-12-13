'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
  { label: 'Solutions', href: '/solutions', index: '01' },
  { label: 'Products', href: '/products', index: '02' },
  { label: 'Blog', href: '/blog', index: '03' },
  { label: 'Contact', href: '/contact', index: '04' },
  { label: 'FAQ', href: '/faq', index: '05' },
]

export default function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (href: string) =>
    pathname === href || (pathname?.startsWith(`${href}/`) ?? false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    const handleResize = () => {
      if (window.innerWidth >= 1280) setMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [menuOpen])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500${
        scrolled || menuOpen ? ' header-scrolled' : ''
      }`}
    >
      {/* 3-col grid: logo | nav | cta */}
      <div className="relative z-100 grid grid-cols-[1fr_auto_1fr] px-6 md:px-12 xl:px-16 max-w-none mx-auto bg-transparent transition-all duration-500 header-inner">

        {/* Col 1 — Logo */}
        <div className="flex items-center">
          <Link className="flex items-center shrink-0" href="/">
            <picture>
              {/* Bolder, larger wordmark on mobile/tablet (hamburger range) */}
              <source media="(max-width: 1279px)" srcSet="/icons/eledralabs-logo-mobile.svg" />
              <img
                alt="Logo"
                width="240"
                height="32"
                decoding="async"
                className="h-8 w-auto"
                style={{ color: 'transparent' }}
                src="/icons/eledralabs-logo.svg"
              />
            </picture>
          </Link>
        </div>

        {/* Col 2 — Nav (centered) */}
        <div className="hidden xl:flex items-center gap-1">
          {/* Block nav ≥ 1400px */}
          <div className="hidden min-[1400px]:flex items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  className={`group flex h-9 w-40 items-center justify-between px-2.5 font-favorit text-xs text-white transition-colors duration-150 ${
                    active
                      ? 'bg-white/15 border-b-2 border-[#3d6e4e]'
                      : 'bg-white-soft hover:bg-white/20'
                  }`}
                  href={item.href}
                >
                  <span className="uppercase">{item.label}</span>
                  <span className="text-white/30 transition-colors group-hover:text-white/50">
                    {item.index}
                  </span>
                </Link>
              )
            })}
          </div>

          {/* Pill nav 1280–1400px */}
          <div className="flex min-[1400px]:hidden items-center gap-1">
            {navItems.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  className={`px-3 py-2 font-favorit text-xs leading-none text-white uppercase backdrop-blur-md transition-colors ${
                    active
                      ? 'bg-black/80 border-b-2 border-[#3d6e4e]'
                      : 'bg-black/60 hover:bg-black/80'
                  }`}
                  href={item.href}
                >
                  {item.label}
                </Link>
              )
            })}
          </div>
        </div>

        {/* Col 3 — CTA + Hamburger (pinned to col 3 so the hamburger stays far-right on mobile, where the hidden nav would otherwise shift it into col 2) */}
        <div className="col-start-3 xl:col-start-auto flex items-center justify-end gap-2">
          <div className="hidden xl:flex">
            <Link
              className="group inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap font-favorit uppercase transition-colors hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 bg-white text-black min-h-9 px-4 py-2.5 text-xs leading-none"
              href="/contact"
            >
              Get Started
              <div className="w-3 h-3 overflow-hidden relative">
                <div className="flex -translate-x-full transition-transform duration-300 ease-in-out group-hover:translate-x-0">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 shrink-0">
                    <path d="M4.75 9.125L7.875 6L4.75 2.875" stroke="currentColor" strokeLinecap="square" />
                  </svg>
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 shrink-0">
                    <path d="M4.75 9.125L7.875 6L4.75 2.875" stroke="currentColor" strokeLinecap="square" />
                  </svg>
                </div>
              </div>
            </Link>
          </div>

          <button
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all hover:cursor-pointer size-9 xl:hidden w-12 h-12 -mr-2 bg-surface-raised text-white hover:bg-surface-hover"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <div className="relative w-6 h-6">
              <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ease-out ${menuOpen ? 'opacity-0' : 'opacity-100'}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <line x1="4" y1="8" x2="20" y2="8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="4" y1="16" x2="20" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-200 ease-out ${menuOpen ? 'opacity-100' : 'opacity-0'}`}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
            </div>
          </button>
        </div>

      </div>

      <nav
        id="mobile-menu"
        className={`header-mobile-menu xl:hidden${menuOpen ? ' is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <div className="header-mobile-menu-inner">
          {navItems.map((item) => (
            <Link
              key={item.href}
              className="header-mobile-link"
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.label}</span>
              <span>{item.index}</span>
            </Link>
          ))}
          <Link
            className="header-mobile-cta"
            href="/contact"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  )
}
