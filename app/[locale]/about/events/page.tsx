import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { pastGalleryEvents, pastScheduledEvents, upcomingEvents, type ScheduledEvent } from '@/lib/events'
import { clinic } from '@/lib/clinic'
import { EventGallery } from '@/components/EventGallery'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema, collectionPageSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { LOCALES, isLocale, pathFor } from '@/lib/i18n'
import { pathExistsIn } from '@/lib/locale-availability'
import { getDictionary } from '@/lib/dictionaries'
import { CtaBand, Eyebrow, GhostButton, GoldButton, PageHero } from '@/components/ui'
import { waMessage } from '@/lib/whatsapp'

/**
 * /about/events: what the clinic has coming up and what it has run before. Added 2026-12-09
 * at the client's request, under About in the menu.
 *
 * Upcoming and past are split by each event's end time at render, and the page revalidates
 * hourly, so an event moves down to "Past events" on its own once it is over.
 *
 * Not the same intent as /partner-with-us, which shows the same talk gallery as proof for a
 * company deciding whether to book the clinic. This page is for someone who wants to come to
 * an event.
 *
 * ENGLISH ONLY: no reviewed zh/ms copy yet, so zh/ms 404 and the nav hides the link there.
 */
export const revalidate = 3600

type Props = { params: Promise<{ locale: string }> }

const TITLE = 'Events & Workshops in Cheras, KL'
const DESCRIPTION =
  'Upcoming and past events from Persistence Chiropractic in Cheras, KL: community wellness days, workshops, health talks and spinal screenings in Kuala Lumpur.'

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale) || rawLocale !== 'en') return {}

  return pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: '/about/events',
    locale: 'en',
    availableIn: LOCALES.filter((l) => pathExistsIn(l, '/about/events')),
  })
}

export default async function EventsPage({ params }: Props) {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) notFound()
  if (rawLocale !== 'en') notFound()
  const locale = rawLocale
  const dict = await getDictionary(locale)

  const upcoming = upcomingEvents()
  const pastScheduled = pastScheduledEvents()
  const eventPath = (e: ScheduledEvent) => pathFor(locale, `/about/events/${e.slug}`)

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: dict.nav.about, url: pathFor(locale, '/about') },
          { name: dict.nav.events, url: pathFor(locale, '/about/events') },
        ])}
      />
      <JsonLd
        data={collectionPageSchema({
          name: TITLE,
          description: DESCRIPTION,
          url: pathFor(locale, '/about/events'),
          items: [...upcoming, ...pastScheduled].map((e) => ({ name: e.name, url: eventPath(e) })),
        })}
      />

      <PageHero
        eyebrow={dict.nav.about}
        title="Events at Persistence Chiropractic"
        intro="Community days, workshops and health talks run by our chiropractors, at the clinic in Sunway Velocity, Cheras and around Kuala Lumpur. Here is what is coming up and what we have done before."
      />

      {/* ------------------------------------------------------------- Upcoming */}
      <section className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
        <Eyebrow>Upcoming events</Eyebrow>
        <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
          Upcoming events at our Cheras clinic
        </h2>

        {upcoming.length === 0 ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Nothing is scheduled right now. We post new events on{' '}
            <a
              href={clinic.socials.instagram}
              target="_blank"
              rel="noopener"
              className="font-semibold text-brand-slate underline underline-offset-4"
            >
              Instagram
            </a>{' '}
            first.
          </p>
        ) : (
          <ul className="mt-10 space-y-8">
            {upcoming.map((e) => (
              <li
                key={e.slug}
                className="grid overflow-hidden rounded-3xl border border-line bg-white shadow-ambient md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
              >
                <Link href={eventPath(e)} className="block bg-[#2f4a24]" tabIndex={-1} aria-hidden="true">
                  <Image
                    src={e.poster.src}
                    alt=""
                    width={e.poster.width}
                    height={e.poster.height}
                    sizes="(min-width: 768px) 440px, 100vw"
                    className="mx-auto h-auto w-full max-w-sm md:max-w-none"
                  />
                </Link>
                <div className="flex flex-col justify-center p-7 sm:p-10">
                  <p className="label text-brand-slate">{e.theme}</p>
                  <h3 className="mt-3 text-2xl font-extrabold leading-tight sm:text-3xl">
                    <Link href={eventPath(e)} className="hover:underline underline-offset-4">
                      {e.name}
                    </Link>
                  </h3>
                  <p className="mt-3 font-semibold text-ink">
                    {e.dateLabel}, {e.timeLabel}
                  </p>
                  <p className="text-ink-muted">{clinic.name}, Sunway Velocity</p>
                  <p className="mt-4 leading-relaxed text-ink-muted">{e.summary}</p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <GoldButton href={e.registrationUrl} external>
                      Register now
                    </GoldButton>
                    <GhostButton href={eventPath(e)}>Event details</GhostButton>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* ----------------------------------------------------------------- Past */}
      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
          <Eyebrow>Past events</Eyebrow>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
            Talks, screenings and community days we have run
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-muted">
            Most of these were out in Kuala Lumpur, at offices, gyms, sports clubs and charities
            that invited us in. Want one at your workplace?{' '}
            <Link
              href={pathFor(locale, '/partner-with-us')}
              className="font-semibold text-brand-slate underline underline-offset-4"
            >
              See how we partner with companies
            </Link>
            .
          </p>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pastScheduled.map((e) => (
              <li key={e.slug} className="flex flex-col">
                <Link href={eventPath(e)} className="block overflow-hidden rounded-3xl bg-[#2f4a24]">
                  <Image
                    src={e.poster.src}
                    alt={e.poster.alt}
                    width={e.poster.width}
                    height={e.poster.height}
                    sizes="(max-width: 640px) 100vw, 360px"
                    className="aspect-[4/3] w-full object-cover object-top"
                  />
                </Link>
                <h3 className="mt-4 font-bold leading-snug">
                  <Link href={eventPath(e)} className="hover:underline underline-offset-4">
                    {e.name}
                  </Link>
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {e.dateLabel}. {e.summary}
                </p>
              </li>
            ))}
            {pastGalleryEvents.map((e) => (
              <li key={e.title} className="flex flex-col">
                <EventGallery images={e.images} />
                <h3 className="mt-4 font-bold leading-snug">{e.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{e.blurb}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        dict={dict}
        heading="Questions about an event?"
        body="Message us on WhatsApp and the front desk will get back to you."
        message={waMessage.event(locale, 'your upcoming events')}
      />
    </>
  )
}
