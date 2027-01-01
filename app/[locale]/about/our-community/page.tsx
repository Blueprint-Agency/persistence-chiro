import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Image from 'next/image'
import { notFound } from 'next/navigation'

import { clinic } from '@/lib/clinic'
import { JsonLd } from '@/components/JsonLd'
import { SITE_URL, breadcrumbSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { LOCALES, isLocale, pathFor } from '@/lib/i18n'
import { pathExistsIn } from '@/lib/locale-availability'
import { getDictionary } from '@/lib/dictionaries'
import { Eyebrow, GoldButton, PageHero, WhatsAppIcon } from '@/components/ui'

/**
 * /about/our-community: the clinic's WhatsApp community group. Added 2027-01-01 at the
 * client's request, under About in the menu.
 *
 * Not a ranking page. It has no `targetKeyword` and is not trying to win a query; it exists so
 * a patient or a friend of the clinic can find the group and join it. The invite link and the
 * QR both live outside this file (`clinic.communityUrl`, `public/img/whatsapp-community-qr.webp`).
 *
 * ENGLISH ONLY, like /female-chiropractor: there is no reviewed zh/ms copy yet, so the route is
 * not in STATIC_LOCALIZED_PATHS (lib/locale-availability.ts), `availableIn` computes to ['en'],
 * and the nav row disappears in zh/ms. Add real reviewed copy before loosening the gate below.
 *
 * The cards below are one-line descriptions of the seven things the client said the group
 * carries. The wording of each line is the build's, not the client's: check it before launch.
 */
const PATH = '/about/our-community'

const TITLE = 'Our Community WhatsApp Group'
const DESCRIPTION =
  'Join the Persistence Chiropractic WhatsApp community for clinic updates, workshops and health talks, special promotions, patient perks and wellness tips.'

const INTRO =
  'Our Community is the WhatsApp group we created at Persistence Chiropractic Care so you can stay in the loop with what is happening at the clinic. Tap in for news, events and wellness tips, all in one chat.'

type Share = { title: string; body: string; icon: ReactNode }

const ICON_PROPS = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const

const shares: Share[] = [
  {
    title: 'Information',
    body: 'Clear, practical information about chiropractic, physiotherapy and how we work.',
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    ),
  },
  {
    title: 'Announcements',
    body: 'News from the clinic, shared with you as it happens.',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="m3 11 18-5v12L3 14v-3z" />
        <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
      </svg>
    ),
  },
  {
    title: 'Clinic updates',
    body: 'Changes to opening hours, holiday schedules and other routine notices.',
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="8" y="2" width="8" height="4" rx="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M12 11h4M12 16h4M8 11h.01M8 16h.01" />
      </svg>
    ),
  },
  {
    title: 'Workshops and health talks',
    body: 'Upcoming events, with the details you need to join us.',
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    title: 'Special promotions',
    body: 'Current offers and bundles, shared as they come up.',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
        <circle cx="7.5" cy="7.5" r=".5" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: 'Patient perks and giveaways',
    body: 'Little extras for our patients, and the occasional giveaway.',
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3" y="8" width="18" height="4" rx="1" />
        <path d="M12 8v13" />
        <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
        <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
      </svg>
    ),
  },
  {
    title: 'Wellness tips',
    body: 'Useful tips for your wellness journey, small enough to try today.',
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M7 20h10" />
        <path d="M10 20c5.5-2.5.8-6.4 3-10" />
        <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
        <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
      </svg>
    ),
  },
]

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale) || rawLocale !== 'en') return {}

  return pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    locale: 'en',
    availableIn: LOCALES.filter((l) => pathExistsIn(l, PATH)),
  })
}

export default async function OurCommunityPage({ params }: Props) {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) notFound()
  // See the header note: no reviewed zh/ms copy exists for this page yet.
  if (rawLocale !== 'en') notFound()
  const locale = rawLocale
  const dict = await getDictionary(locale)

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: dict.nav.about, url: pathFor(locale, '/about') },
          { name: dict.nav.ourCommunity, url: pathFor(locale, PATH) },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: TITLE,
          description: DESCRIPTION,
          url: `${SITE_URL}${pathFor(locale, PATH)}`,
        }}
      />

      <PageHero eyebrow={dict.nav.about} title="Our Community" intro={INTRO} />

      {/* ------------------------------------------------------ What we share */}
      <section className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
        <Eyebrow>Inside the group</Eyebrow>
        <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
          What we share in our community
        </h2>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {shares.map((item, i) => (
            <li
              key={item.title}
              // Seven cards: four on the first row, three on the second, so no row ends
              // with an orphaned gap at desktop width.
              className={`flex flex-col rounded-3xl bg-white p-7 shadow-ambient ${
                i < 4 ? 'lg:col-span-3' : 'lg:col-span-4'
              }`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-aqua text-brand-slate">
                {item.icon}
              </span>
              <h3 className="mt-5 text-xl font-bold leading-snug text-ink">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------------ Join us */}
      <section className="bg-brand-slate-deep text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16 lg:py-24">
          <div>
            <Eyebrow tone="light">Join us</Eyebrow>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              Join our community
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
              Hear about workshops, health talks and offers as they are announced, pick up practical
              wellness tips along the way, and stay connected with the clinic, all in one chat.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-white/75">
              Joining takes a few seconds. Scan the QR code with your phone camera, or tap the
              button below.
            </p>
            <div className="mt-8">
              <GoldButton href={clinic.communityUrl} external>
                <WhatsAppIcon />
                Join our WhatsApp community
              </GoldButton>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-xs rounded-3xl bg-white p-6 text-center shadow-ambient">
            <Image
              src="/img/whatsapp-community-qr.webp"
              alt="QR code to join the Persistence Chiropractic Care WhatsApp community group"
              width={640}
              height={640}
              sizes="240px"
              className="mx-auto h-auto w-full max-w-[240px]"
            />
            <figcaption className="mt-4 text-sm leading-relaxed text-ink-muted">
              Scan with your phone camera to join
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
