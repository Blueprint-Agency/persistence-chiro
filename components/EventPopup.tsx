'use client'

import Image from 'next/image'
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import { sendGTMEvent } from '@next/third-parties/google'

import { CTA_EVENTS, GA4_ID, GTM_ID } from '@/lib/analytics'

/**
 * TEMPORARY: Community Wellness Day pop-up (client request, 2026-12-09). Homepage only.
 *
 * Stands in for the "First time deal!" pop-up (components/FirstTimeDealPopup.tsx) until the
 * event is over, then gets out of the way by itself: past `endsAt` it renders `children`,
 * which the homepage passes as the usual FirstTimeDealPopup. Nobody has to remember to swap
 * it back, and a stale invite never shows after the day. Delete this file and its call site
 * once it has expired.
 *
 * The date check goes through useSyncExternalStore with a null server snapshot, so the server
 * and the hydrating client both render nothing and there is no hydration mismatch. Behaviour otherwise matches
 * FirstTimeDealPopup: 5s delay, once per session (its own key, so a visitor who already saw
 * the deal this session still gets the invite), focus trap, Escape and the veil close it.
 * Motion reuses the .offer-popup classes in globals.css.
 *
 * English only, like the homepage it sits on.
 */

const SESSION_KEY = 'pc-event-popup-cwd-2026'
const OPEN_DELAY_MS = 5000

// The clock is the "external store". Nothing to subscribe to: whether the event is over is
// read once per render, which is all a pop-up that opens after 5s needs.
const noSubscribe = () => () => {}

export type EventPopupCopy = {
  badge: string
  heading: string
  when: string
  where: string
  body: string
  admission: string
  cta: string
  later: string
  close: string
  newTab: string
  imageAlt: string
}

export function EventPopup({
  endsAt,
  href,
  image,
  copy,
  children,
}: {
  /** ISO timestamp with offset. Past this, the pop-up renders `children` instead. */
  endsAt: string
  /** External registration form. Opens in a new tab. */
  href: string
  image: { src: string; width: number; height: number }
  copy: EventPopupCopy
  /** What to show once the event is over. */
  children?: ReactNode
}) {
  // null on the server and during hydration, then the real answer on the client.
  const expired = useSyncExternalStore<boolean | null>(
    noSubscribe,
    () => Date.now() >= new Date(endsAt).getTime(),
    () => null,
  )
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const headingId = useId()
  const bodyId = useId()

  useEffect(() => {
    if (expired !== false) return

    let shown = false
    try {
      shown = sessionStorage.getItem(SESSION_KEY) === '1'
    } catch {}
    if (shown) return

    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {}
      returnFocusRef.current = document.activeElement as HTMLElement | null
      setOpen(true)
    }, OPEN_DELAY_MS)
    return () => clearTimeout(timer)
  }, [expired])

  const close = useCallback(() => {
    setOpen(false)
    returnFocusRef.current?.focus?.()
  }, [])

  useEffect(() => {
    if (!open) return
    const node = dialogRef.current
    node?.focus()

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
      if (e.key !== 'Tab' || !node) return
      const focusable = node.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      if (e.shiftKey && (active === first || active === node)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && active === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])

  if (expired) return <>{children}</>
  if (!open) return null

  // Outbound to Google Forms, which ctaEventFor does not classify, so it reports itself.
  const onCtaClick = () => {
    if (GTM_ID || GA4_ID) {
      sendGTMEvent({
        event: CTA_EVENTS.eventPopup,
        cta_location: window.location.pathname,
        cta_text: copy.cta,
      })
    }
    setOpen(false)
  }

  return (
    // Same stacking as FirstTimeDealPopup: above the header (z-50) and the mobile WhatsApp
    // bar (z-40), below the skip link (z-60).
    <div className="fixed inset-0 z-[55] flex items-center justify-center p-4">
      <div
        aria-hidden="true"
        onClick={close}
        className="offer-popup__veil absolute inset-0 bg-brand-slate-deep/60 backdrop-blur-[2px]"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={headingId}
        aria-describedby={bodyId}
        tabIndex={-1}
        className="offer-popup relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl bg-white shadow-overlay outline-none sm:grid sm:max-w-2xl sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
      >
        {/* The poster is 4:5 and mostly text, so it is never cropped: object-contain on a
            grass-green field. On phones its width is capped at 40dvh (so its height stays
            under half the screen) to leave room for the details and the button below it. */}
        <div className="flex items-center justify-center bg-[#2f4a24] sm:h-full">
          <div className="relative aspect-[4/5] w-full max-w-[40dvh] sm:max-w-none">
            <Image
              src={image.src}
              alt={copy.imageAlt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 640px) 280px, 40vh"
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        <div className="p-6 sm:p-8 sm:pr-14">
          <button
            type="button"
            onClick={close}
            aria-label={copy.close}
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-ink-muted shadow-ambient transition-colors hover:bg-brand-aqua hover:text-ink sm:right-4 sm:top-4"
          >
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M5 5l10 10M15 5L5 15" />
            </svg>
          </button>

          <span className="inline-block rounded-full bg-brand-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-ink">
            {copy.badge}
          </span>
          <h2 id={headingId} className="mt-3 text-2xl font-extrabold leading-tight text-ink sm:text-3xl">
            {copy.heading}
          </h2>
          <p className="mt-2 text-sm font-semibold text-ink">{copy.when}</p>
          <p className="text-sm text-ink-muted">{copy.where}</p>

          <div id={bodyId}>
            <p className="mt-4 leading-relaxed text-ink-muted">{copy.body}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{copy.admission}</p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onCtaClick}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-[#d4b00d]"
            >
              {copy.cta}
              <span className="sr-only"> ({copy.newTab})</span>
            </a>
            <button
              type="button"
              onClick={close}
              className="text-sm font-semibold text-ink-muted underline-offset-4 hover:underline"
            >
              {copy.later}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
