import Image from 'next/image'
import Link from 'next/link'

import { clinic, hoursSummaryFor } from '@/lib/clinic'
import { mainNav } from '@/lib/nav'
import { NavLink, WhatsAppButton, WhatsAppIcon } from '@/components/ui'
import { waMessage } from '@/lib/whatsapp'
import { LOCALE_LABEL, type Locale, pathFor } from '@/lib/i18n'
import type { Dictionary } from '@/dictionaries/types'
import { LocaleSwitcher } from '@/components/LocaleSwitcher'
import { localizedPaths } from '@/lib/locale-availability'

/**
 * Sitewide header. Deliberately a server component: the submenus and the mobile drawer are
 * done with CSS focus-within and a native <details>. Shipping a client bundle for a
 * navigation menu would spend the Core Web Vitals budget the whole rebuild depends on. The
 * one client island is `LocaleSwitcher`, which needs `usePathname` to keep you on the same
 * page when you change language — see that file for why that is the cheapest way to do it.
 *
 * The utility bar is here for local SEO as much as for users — phone, hours and location
 * are the first three things a "chiropractor near me" visitor checks, so they sit above
 * the fold on every route instead of only in the footer.
 */
/**
 * Status marker after a submenu label, e.g. "(Coming Soon)". Set per service via `navBadge`
 * in lib/services.ts; renders nothing when unset, so both call sites can stay unconditional.
 *
 * Gold-ink rather than a tinted pill: the row's hover state fills with brand-aqua, and a
 * badge on an aqua chip would vanish into it at exactly the moment someone is looking at it.
 * Gold-ink is also the site's designated colour for gold used as type — raw #E8C111 is
 * illegible on the bone ground.
 *
 * Inside the <a>, not beside it, so it forms part of the link's accessible name instead of
 * being announced as a stray fragment. `whitespace-nowrap` keeps the marker from breaking
 * mid-phrase when a long label wraps in the 16rem dropdown, which "Integrative Dry Needling"
 * does.
 */
function NavBadge({ children }: { children?: string }) {
  if (!children) return null
  return <span className="ml-1.5 whitespace-nowrap text-xs text-brand-gold-ink">{children}</span>
}

/**
 * The tag beside a highlighted nav item (see `NavItem.highlight`). Gold-ink for the same
 * reason `NavBadge` is: it is the site's colour for gold used at text size, and raw #E8C111
 * is illegible on the bone ground. Decorative, so hidden from assistive tech; the label
 * already says "Offers".
 */
function NavTag({ show }: { show?: boolean }) {
  if (!show) return null
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-3.5 w-3.5 flex-none text-brand-gold-ink"
      aria-hidden="true"
    >
      <path d="M2.5 3.5A1 1 0 0 1 3.5 2.5h5.1a1 1 0 0 1 .7.3l7.4 7.4a1 1 0 0 1 0 1.4l-5.1 5.1a1 1 0 0 1-1.4 0L2.8 9.3a1 1 0 0 1-.3-.7zm4 2.2a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z" />
    </svg>
  )
}

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const nav = mainNav(locale, dict)
  const hoursSummary = hoursSummaryFor(locale)

  /**
   * Malay nav labels ("Simptom & Masalah", "Apa Yang Dijangka", ...) run noticeably longer
   * than their English/Chinese equivalents, so the desktop nav needs a wider viewport before
   * it has room to sit on one line without crowding the WhatsApp CTA. Bumping only `ms` from
   * `lg` to `xl` keeps English/Chinese at their existing breakpoint — they already fit at `lg`
   * — and falls back to the mobile drawer for Malay between `lg` and `xl` instead of letting
   * the row overflow. Full literal class strings per branch, not a template-built prefix:
   * Tailwind's build-time scanner needs "xl:flex"/"lg:flex" etc. to appear verbatim in source.
   *
   * The breakpoint alone was not enough: the header is capped at max-w-6xl, so from `xl` up the
   * Malay row always had 1,120px for about 1,260px of logo, labels and CTA, and the WhatsApp
   * button ran off the right edge at every desktop width (measured 2026-12-22). Malay therefore
   * also gets a max-w-7xl header (both bars, so they stay aligned) and tighter gaps, which fits
   * with about 50px to spare at 1280px. English and Chinese keep the 6xl width of the page body.
   */
  const containerWidth = locale === 'ms' ? 'max-w-7xl' : 'max-w-6xl'
  const navGapClass = locale === 'ms' ? 'gap-4 sm:gap-6' : 'gap-4 sm:gap-8'
  const desktopNavListClass =
    locale === 'ms' ? 'ml-auto hidden items-center gap-4 xl:flex' : 'ml-auto hidden items-center gap-6 lg:flex'
  const ctaGroupClass =
    locale === 'ms' ? 'ml-auto flex shrink-0 items-center gap-2 sm:gap-3 xl:ml-0' : 'ml-auto flex shrink-0 items-center gap-2 sm:gap-3 lg:ml-0'
  const mobileMenuClass = locale === 'ms' ? 'xl:hidden' : 'lg:hidden'

  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar. Hidden on small screens, where it would push the nav off the fold. */}
      <div className="hidden bg-brand-slate-deep text-white md:block">
        <div className={`mx-auto flex ${containerWidth} items-center gap-6 px-4 py-2 text-xs`}>
          <a href={clinic.mapsUrl} target="_blank" rel="noopener" className="hover:underline">
            Sunway Velocity, Cheras &middot; Kuala Lumpur
          </a>
          <span aria-hidden="true" className="text-white/30">
            |
          </span>
          {/* The full week, derived from clinic.hours (see `hoursSummary`) rather than typed
              out here. It runs to about sixty characters, which crowds the phone number and
              WhatsApp link out of the bar at `md`, so the schedule itself appears from `lg`
              and narrower desktops keep "Open 7 days" alone. Every viewport still has the
              complete table in the footer. */}
          <span className="min-w-0 text-brand-slate-soft">
            {dict.header.openSevenDays}
            <span className="hidden lg:inline"> &middot; {hoursSummary}</span>
          </span>
          <div className="ml-auto flex shrink-0 items-center gap-5">
            <a href={`tel:${clinic.phoneE164}`} className="font-semibold hover:underline">
              {clinic.phone}
            </a>
            <a
              href={clinic.whatsappUrl}
              target="_blank"
              rel="noopener"
              className="flex items-center gap-1.5 hover:underline"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              {dict.header.whatsapp}
            </a>
            <LocaleSwitcher locale={locale} paths={localizedPaths()} />
          </div>
        </div>
      </div>

      <div className="border-b border-line bg-background/95 backdrop-blur">
        <nav aria-label={dict.page.mainNavAriaLabel} className={`mx-auto flex ${containerWidth} items-center ${navGapClass} px-4 py-3`}>
          <Link href={pathFor(locale, '/')} className="flex-none">
            <Image
              src="/img/logo-persistence.png"
              alt="Persistence Chiropractic Care, Cheras Kuala Lumpur"
              width={480}
              height={107}
              priority
              className="h-8 w-auto sm:h-9"
            />
          </Link>

          <ul className={desktopNavListClass}>
            {nav.map((item) => (
              <li key={item.href} className="group relative">
                {/* `NavLink` rather than `Link` throughout: "Book Now" points at SweetPew,
                    and a client-routed <Link> to an off-site URL loses target/rel. */}
                <NavLink
                  item={item}
                  className="flex items-center gap-1 whitespace-nowrap py-2 text-sm font-medium text-ink-muted transition-colors hover:text-brand-slate"
                >
                  <NavTag show={item.highlight} />
                  {item.label}
                  {item.children && item.children.length > 0 && (
                    <svg
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="h-3.5 w-3.5 opacity-50"
                      aria-hidden="true"
                    >
                      <path d="M5.5 7.5 10 12l4.5-4.5z" />
                    </svg>
                  )}
                </NavLink>

                {/* CSS-only submenu. focus-within keeps it keyboard-reachable without JS. */}
                {item.children && item.children.length > 0 && (
                  <ul className="invisible absolute left-0 top-full w-64 rounded-xl border border-line bg-background p-2 opacity-0 shadow-overlay transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block rounded-lg px-3 py-2 text-sm leading-snug text-ink-muted hover:bg-brand-aqua hover:text-brand-slate"
                        >
                          {child.label}
                          <NavBadge>{child.badge}</NavBadge>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <div className={ctaGroupClass}>
            <div className="hidden sm:block">
              <WhatsAppButton message={waMessage.general(locale)}>{dict.header.enquireOnWhatsapp}</WhatsAppButton>
            </div>

            {/* Language pill for phones, where the utility bar (and its switcher) is hidden.
                Same <details> pattern as the menu, and the same `data-mobile-nav` hook, so
                MobileNavClose dismisses it after a tap and opening one closes the other.
                Shows the current language; the dropdown lists all of them. */}
            <details data-mobile-nav className="relative md:hidden">
              <summary
                className="flex h-11 cursor-pointer list-none items-center gap-1 rounded-full border border-line px-3 text-sm font-medium text-ink"
                aria-label={`${dict.header.language}: ${LOCALE_LABEL[locale]}`}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9s1.3-6.4 3.8-9z" />
                </svg>
                {LOCALE_LABEL[locale]}
              </summary>
              <div className="absolute right-0 top-full mt-2 w-40 rounded-xl border border-line bg-background p-2 shadow-overlay">
                <LocaleSwitcher
                  locale={locale}
                  paths={localizedPaths()}
                  tone="stack"
                  label={dict.header.language}
                />
              </div>
            </details>

            {/* Mobile menu. <details> is the whole implementation — no state, no bundle.
                `data-mobile-nav` is the hook MobileNavClose uses to dismiss it after a link
                is tapped; without that, client-side navigation leaves the drawer open over
                the page it just loaded. Label stays "Menu" in both states — <summary>
                announces expanded/collapsed itself, so "Open menu" lies once it is open. */}
            <details data-mobile-nav className={mobileMenuClass}>
              <summary
                className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-line text-ink"
                aria-label={dict.header.menu}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5"
                  aria-hidden="true"
                >
                  <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
                </svg>
              </summary>

              <div className="absolute left-0 right-0 top-full max-h-[75vh] overflow-y-auto border-b border-line bg-background px-4 pb-6 pt-2 shadow-overlay">
                <ul className="divide-y divide-line">
                  {nav.map((item) => (
                    <li key={item.href} className="py-1">
                      <NavLink item={item} className="flex items-center gap-1.5 py-2.5 font-medium text-ink">
                        <NavTag show={item.highlight} />
                        {item.label}
                      </NavLink>
                      {item.children && item.children.length > 0 && (
                        <ul className="pb-2 pl-4">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="block py-1.5 text-sm leading-snug text-ink-muted"
                              >
                                {child.label}
                                <NavBadge>{child.badge}</NavBadge>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>

                {/* One CTA here too. The number stays reachable from the utility bar above
                    and the footer, both of which are NAP citations rather than buttons. */}
                <div className="mt-5 flex flex-col gap-2">
                  <WhatsAppButton message={waMessage.general(locale)}>{dict.header.enquireOnWhatsapp}</WhatsAppButton>
                </div>

                {/* The utility bar carrying the switcher is hidden below md, so the drawer
                    is the only way a phone visitor can change language. */}
                <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
                  <span className="text-sm text-ink-muted">{dict.header.language}</span>
                  <LocaleSwitcher
                    locale={locale}
                    paths={localizedPaths()}
                    tone="light"
                    label={dict.header.language}
                  />
                </div>
              </div>
            </details>
          </div>
        </nav>
      </div>
    </header>
  )
}
