import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { isEventPast, scheduledEventBySlug, scheduledEvents } from '@/lib/events'
import { addressOneLine } from '@/lib/clinic'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema, eventSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { LOCALES, isLocale, pathFor } from '@/lib/i18n'
import { pathExistsIn } from '@/lib/locale-availability'
import { getDictionary } from '@/lib/dictionaries'
import { whatsappLink, waMessage } from '@/lib/whatsapp'
import { CheckIcon, CtaBand, Eyebrow, GhostButton, GoldButton, PageHero } from '@/components/ui'

/**
 * /about/events/[slug]: one page per dated event in lib/events.ts `scheduledEvents`.
 *
 * Everything on the page, and the Event JSON-LD, comes from the one record, so the date,
 * place and prices cannot disagree between the copy and the markup.
 *
 * Once `endDate` passes (checked at render, revalidated hourly), the registration buttons
 * and steps drop out and a short "this event has ended" note takes their place. The page
 * itself stays as a record of what the clinic ran.
 *
 * ENGLISH ONLY, like /about/events.
 */
export const revalidate = 3600

export function generateStaticParams({ params }: { params: { locale: string } }) {
  if (params.locale !== 'en') return []
  return scheduledEvents.map((e) => ({ slug: e.slug }))
}

type Props = { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params
  if (!isLocale(rawLocale) || rawLocale !== 'en') return {}
  const e = scheduledEventBySlug(slug)
  if (!e) return {}
  const path = `/about/events/${e.slug}`

  return pageMetadata({
    title: e.metaTitle,
    description: e.metaDescription,
    path,
    locale: 'en',
    availableIn: LOCALES.filter((l) => pathExistsIn(l, path)),
    image: { url: e.ogImage.src, width: 1200, height: 630, alt: e.ogImage.alt },
  })
}

/** Small four-point star: the page's one festive mark. Decorative. */
function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0c.6 5.6 3.2 9.9 12 12-8.8 2.1-11.4 6.4-12 12-.6-5.6-3.2-9.9-12-12C8.8 9.9 11.4 5.6 12 0z" />
    </svg>
  )
}

export default async function EventPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params
  if (!isLocale(rawLocale)) notFound()
  if (rawLocale !== 'en') notFound()
  const locale = rawLocale
  const e = scheduledEventBySlug(slug)
  if (!e) notFound()
  const dict = await getDictionary(locale)

  const past = isEventPast(e)
  const workshops = e.sections.filter((s) => s.points?.length)
  const otherSections = e.sections.filter((s) => !s.points?.length)

  const facts: { label: string; value: ReactNode }[] = [
    { label: 'Date', value: e.dateLabel },
    { label: 'Time', value: e.timeLabel },
    {
      label: 'Place',
      value: (
        <>
          {addressOneLine}.{' '}
          <Link
            href={pathFor(locale, '/locate-us')}
            className="font-semibold text-brand-slate underline underline-offset-4"
          >
            How to find us
          </Link>
        </>
      ),
    },
    ...e.admission.map((a) => ({
      label: `Admission, ${a.label.toLowerCase()}`,
      value: `RM${a.priceRM}${a.note ? ` (${a.note})` : ''}`,
    })),
    ...(e.extraFacts ?? []),
  ]

  return (
    <>
      <JsonLd data={eventSchema(e)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: dict.nav.about, url: pathFor(locale, '/about') },
          { name: dict.nav.events, url: pathFor(locale, '/about/events') },
          { name: e.name, url: pathFor(locale, `/about/events/${e.slug}`) },
        ])}
      />

      <PageHero eyebrow={`${dict.nav.events}: ${e.theme}`} title={e.headline} intro={e.intro}>
        {past ? (
          <p className="max-w-2xl rounded-2xl bg-white/10 px-5 py-4 text-white">
            This event took place on {e.dateLabel}. Thank you to everyone who came.
          </p>
        ) : (
          <div className="flex flex-wrap gap-3">
            <GoldButton href={e.registrationUrl} external>
              Register now
            </GoldButton>
            <GhostButton href={whatsappLink(waMessage.event(locale, e.name))} external tone="light">
              Ask us on WhatsApp
            </GhostButton>
          </div>
        )}
      </PageHero>

      {/* ------------------------------------------------------- Facts + poster */}
      <section className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
        <div className="grid gap-10 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-start">
          <div>
            <Eyebrow>Event details</Eyebrow>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
              {e.name} at a glance
            </h2>
            <table className="mt-8 w-full text-left">
              <tbody className="divide-y divide-line border-y border-line">
                {facts.map((f) => (
                  <tr key={f.label} className="align-top">
                    <th scope="row" className="w-2/5 py-4 pr-4 text-sm font-semibold text-ink">
                      {f.label}
                    </th>
                    <td className="py-4 leading-relaxed text-ink-muted">{f.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl bg-[#2f4a24] shadow-ambient md:max-w-none">
            <Image
              src={e.poster.src}
              alt={e.poster.alt}
              width={e.poster.width}
              height={e.poster.height}
              sizes="(min-width: 768px) 420px, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* --------------------------------------------------- Festive workshop band */}
      {workshops.length > 0 && (
        <section className="relative isolate overflow-hidden bg-[#1f3d2b] text-white">
          <Sparkle className="absolute right-[8%] top-10 -z-10 h-10 w-10 text-brand-gold/40" />
          <Sparkle className="absolute bottom-12 left-[6%] -z-10 h-6 w-6 text-brand-gold/30" />
          <div className="mx-auto max-w-6xl space-y-16 px-4 py-16 lg:py-24">
            {workshops.map((s) => (
              <div key={s.heading}>
                <h2 className="flex items-start gap-3 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  <Sparkle className="mt-2 h-5 w-5 flex-none text-brand-gold" />
                  {s.heading}
                </h2>
                {s.time && (
                  <p className="mt-4 text-lg font-bold text-brand-gold">Time: {s.time}</p>
                )}
                <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/80">{s.body}</p>
                <ul className="mt-8 grid gap-5 md:grid-cols-3">
                  {s.points!.map((pt) => (
                    <li key={pt.title} className="rounded-3xl border border-white/15 bg-white/5 p-6">
                      <h3 className="font-bold text-brand-gold">{pt.title}</h3>
                      <p className="mt-2 leading-relaxed text-white/80">{pt.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* -------------------------------------------------- Screening and others */}
      {otherSections.map((s) => (
        <section key={s.heading} className="mx-auto max-w-3xl px-4 pt-16 lg:pt-24">
          <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">{s.heading}</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink-muted">{s.body}</p>
          {s.links && (
            <ul className="mt-6 space-y-2">
              {s.links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={pathFor(locale, l.href)}
                    className="font-semibold text-brand-slate underline underline-offset-4"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      {/* ---------------------------------------------------------- Register */}
      <section className="mx-auto max-w-3xl px-4 py-16 lg:py-24">
        {past ? (
          <>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              {e.name} has ended
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">
              Registration is closed. See what is coming up next on our events page.
            </p>
          </>
        ) : (
          <>
            <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
              How to register for {e.name}
            </h2>
            <ol className="mt-8 space-y-4">
              {e.steps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand-gold text-sm font-bold text-ink">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-lg leading-relaxed text-ink-muted">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <GoldButton href={e.registrationUrl} external>
                <CheckIcon className="h-4 w-4" />
                Register for {e.name}
              </GoldButton>
            </div>
          </>
        )}
        <p className="mt-10">
          <Link
            href={pathFor(locale, '/about/events')}
            className="font-semibold text-brand-slate underline underline-offset-4"
          >
            All events, upcoming and past
          </Link>
        </p>
      </section>

      <CtaBand
        dict={dict}
        heading={`Questions about ${e.name}?`}
        body="Message us on WhatsApp and the front desk will get back to you."
        message={waMessage.event(locale, e.name)}
      />
    </>
  )
}
