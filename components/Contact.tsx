'use client'

import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

// ─── EmailJS config pulled from .env.local ───────────────────────────────────
const SERVICE_ID  = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!
const PUBLIC_KEY  = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!

// ─── Types ────────────────────────────────────────────────────────────────────
type Status = 'idle' | 'loading' | 'success' | 'error'

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  // ─── Controlled field state ─────────────────────────────────────────────────
  const [fields, setFields] = useState({
    from_name:  '',
    from_email: '',
    phone:      '',
    message:    '',
  })

  const set = (key: keyof typeof fields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFields(prev => ({ ...prev, [key]: e.target.value }))

  // ─── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!formRef.current) return

    setStatus('loading')
    setErrorMsg('')

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      })
      setStatus('success')
      setFields({
        from_name: '', from_email: '', phone: '', message: '',
      })
    } catch (err: unknown) {
      console.error('EmailJS error:', err)
      const message =
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      setErrorMsg(message)
      setStatus('error')
    }
  }

  const reset = () => { setStatus('idle'); setErrorMsg('') }

  // ─── Shared input class ─────────────────────────────────────────────────────
  const inputCls =
    'bg-black/40 border border-white/10 rounded-none px-4 py-3 text-sm text-white ' +
    'focus:outline-none focus:border-white/40 transition-colors w-full'

  return (
    <section
      id="contact"
      className="spa-section flex flex-col gap-6 md:gap-10 mb-5 md:mb-8 lg:mb-17.5 scroll-mt-17"
    >
      {/* ── Header Banner ─────────────────────────────────────────────────── */}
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
              src="/backgrounds/sprinkle-contact.webp"
            />
          </div>
          <div className="pointer-events-none absolute inset-x-0 top-0 h-87.5 bg-linear-to-b from-surface to-transparent" />
          <p className="relative z-10 font-sans text-7 leading-120">
            <span className="text-white">Book Your Free Audit.</span>
            <span className="text-white/50">
              {' '}Tell us where your team loses time or misses leads. Reply within 12 hours—zero pitch deck, zero obligation.
            </span>
          </p>
        </div>
      </div>

      {/* ── Form Area ─────────────────────────────────────────────────────── */}
      <div
        className="border border-border p-8 flex flex-col justify-center gap-8 font-sans"
        style={{
          backgroundColor: 'var(--color-surface)',
          backgroundImage:
            'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          backgroundPosition: 'center top',
        }}
      >

        {/* ── SUCCESS state ──────────────────────────────────────────────── */}
        {status === 'success' ? (
          <div className="max-w-200 mx-auto w-full flex flex-col items-center justify-center gap-4 py-16 text-center">
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 13L9 17L19 7" stroke="white" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter" />
              </svg>
            </div>
            <h3 className="text-white text-xl font-sans font-medium">Audit Request Received</h3>
            <p className="text-white/50 text-sm max-w-xs leading-relaxed">
              We&apos;ll reply within 12 hours with times for your free 30-minute workflow audit.
            </p>
            <button
              onClick={reset}
              className="mt-4 font-favorit text-xs uppercase tracking-wider text-white/50 border border-white/10 px-4 py-2 hover:bg-white/5 hover:text-white transition-colors"
            >
              Send Another
            </button>
          </div>

        ) : (
          /* ── FORM (idle / loading / error) ─────────────────────────────── */
          <form
            ref={formRef}
            className="flex flex-col gap-4 max-w-200 mx-auto w-full"
            onSubmit={handleSubmit}
          >
            {/* Hidden fallbacks to keep existing EmailJS template variables intact */}
            <input type="hidden" name="organization" value="Not provided" />
            <input type="hidden" name="interest" value="Free 30-Min Audit" />
            <input type="hidden" name="budget" value="Scoped on audit call" />

            {/* Row 1: Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase font-favorit tracking-wider text-white/50">
                  Name
                </label>
                <input
                  required
                  name="from_name"
                  type="text"
                  placeholder="Alex Carter"
                  value={fields.from_name}
                  onChange={set('from_name')}
                  className={inputCls}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs uppercase font-favorit tracking-wider text-white/50">
                  Email
                </label>
                <input
                  required
                  name="from_email"
                  type="email"
                  placeholder="alex@company.com"
                  value={fields.from_email}
                  onChange={set('from_email')}
                  className={inputCls}
                />
              </div>
            </div>

            {/* Row 2: Optional Phone */}
            <div className="flex flex-col gap-1">
              <label className="text-xs uppercase font-favorit tracking-wider text-white/50">
                Phone <span className="text-white/30">(Optional)</span>
              </label>
              <input
                name="phone"
                type="tel"
                placeholder="+1 (555) 019-2834"
                value={fields.phone}
                onChange={set('phone')}
                className={inputCls}
              />
            </div>

            {/* Row 2: Short optional message */}
            <div className="flex flex-col gap-1">
              <label className="text-xs uppercase font-favorit tracking-wider text-white/50">
                What Do You Want To Automate? <span className="text-white/30">(Optional)</span>
              </label>
              <textarea
                name="message"
                placeholder="One sentence is plenty—e.g. missed after-hours calls, slow lead follow-ups, or support tickets."
                rows={3}
                value={fields.message}
                onChange={set('message')}
                className="bg-black/40 border border-white/10 rounded-none px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 transition-colors resize-none w-full"
              />
            </div>

            {/* Error banner */}
            {status === 'error' && (
              <div className="flex items-start gap-3 border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0 mt-0.5">
                  <path d="M8 5V8M8 11H8.01M2 8C2 4.686 4.686 2 8 2C11.314 2 14 4.686 14 8C14 11.314 11.314 14 8 14C4.686 14 2 11.314 2 8Z" stroke="currentColor" strokeLinecap="square"/>
                </svg>
                <span>{errorMsg || 'Failed to send. Please try again or email us directly.'}</span>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              disabled={status === 'loading'}
              className="group inline-flex w-fit shrink-0 items-center justify-center gap-2 whitespace-nowrap font-favorit uppercase transition-colors hover:cursor-pointer bg-white text-black min-h-10 px-5 py-3 text-xs leading-none self-start mt-4 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'loading' ? (
                <>
                  {/* Spinner */}
                  <svg
                    className="animate-spin w-3 h-3 shrink-0"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  {status === 'error' ? 'Try Again' : 'Request My Free Audit'}
                  <div className="w-3 h-3 overflow-hidden relative ml-1">
                    <div className="flex -translate-x-full transition-transform duration-300 ease-in-out group-hover:translate-x-0">
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="w-3 h-3 shrink-0">
                        <path d="M4.75 9.125L7.875 6L4.75 2.875" stroke="currentColor" strokeLinecap="square" />
                      </svg>
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="w-3 h-3 shrink-0">
                        <path d="M4.75 9.125L7.875 6L4.75 2.875" stroke="currentColor" strokeLinecap="square" />
                      </svg>
                    </div>
                  </div>
                </>
              )}
            </button>
          </form>
        )}

        {/* Direct email + response SLA */}
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="font-favorit text-xs uppercase tracking-wider text-white/40">
            Prefer email? Reach us directly at{' '}
            <a
              href="mailto:contact@eledralabs.com"
              className="text-white/70 underline underline-offset-4 transition-colors hover:text-white"
            >
              contact@eledralabs.com
            </a>
          </p>
          <p className="font-favorit text-2xs uppercase tracking-wider text-white/30">
            Reply in under 12 hours &middot; Zero obligation
          </p>
        </div>
      </div>
    </section>
  )
}
