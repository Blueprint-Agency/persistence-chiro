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
 * In English, Chinese and Malay from day one, at the client's request. All the copy is the
 * `community` group in dictionaries/{en,zh,ms}.ts. The zh and ms copy was written for this page
 * and has NOT been reviewed by the client, the same status as the rest of those dictionaries:
 * have it read before launch. It keeps place and brand names in Latin script and avoids the
 * "treat" family in each language (see AGENTS.md).
 *
 * The four cards map to `dict.community.shares` by index, so the icons below have to stay in
 * the order: announcements and updates, events, offers and perks, health tips.
 */
const PATH = '/about/our-community'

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

const icons: ReactNode[] = [
  // Announcements and clinic updates: megaphone
  <svg key="announce" {...ICON_PROPS}>
    <path d="m3 11 18-5v12L3 14v-3z" />
    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
  </svg>,
  // Events, workshops and talks: calendar
  <svg key="events" {...ICON_PROPS}>
    <rect x="3" y="4" width="18" height="18" rx="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>,
  // Promotions, perks and giveaways: gift
  <svg key="offers" {...ICON_PROPS}>
    <rect x="3" y="8" width="18" height="4" rx="1" />
    <path d="M12 8v13" />
    <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
    <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
  </svg>,
  // Health tips: sprout
  <svg key="tips" {...ICON_PROPS}>
    <path d="M7 20h10" />
    <path d="M10 20c5.5-2.5.8-6.4 3-10" />
    <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
    <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
  </svg>,
]

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) return {}
  const locale = rawLocale
  const t = (await getDictionary(locale)).community

  return pageMetadata({
    title: t.metaTitle,
    description: t.metaDescription,
    path: PATH,
    locale,
    availableIn: LOCALES.filter((l) => pathExistsIn(l, PATH)),
  })
}

export default async function OurCommunityPage({ params }: Props) {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale)) notFound()
  const locale = rawLocale
  const dict = await getDictionary(locale)
  const t = dict.community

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
          name: t.metaTitle,
          description: t.metaDescription,
          url: `${SITE_URL}${pathFor(locale, PATH)}`,
        }}
      />

      <PageHero eyebrow={dict.nav.about} title={t.heading} intro={t.intro} />

      {/* ------------------------------------------------------ What we share */}
      <section className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
        <Eyebrow>{t.shareEyebrow}</Eyebrow>
        <h2 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">{t.shareHeading}</h2>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.shares.map((item, i) => (
            <li key={item.title} className="flex flex-col rounded-3xl bg-white p-7 shadow-ambient">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-aqua text-brand-slate">
                {icons[i]}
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
            <Eyebrow tone="light">{t.joinEyebrow}</Eyebrow>
            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
              {t.joinHeading}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{t.joinBody}</p>
            <p className="mt-4 max-w-xl leading-relaxed text-white/75">{t.joinScan}</p>
            <div className="mt-8">
              <GoldButton href={clinic.communityUrl} external>
                <WhatsAppIcon />
                {t.joinButton}
              </GoldButton>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-xs rounded-3xl bg-white p-6 text-center shadow-ambient">
            <Image
              src="/img/whatsapp-community-qr.webp"
              alt={t.qrAlt}
              width={640}
              height={640}
              sizes="240px"
              className="mx-auto h-auto w-full max-w-[240px]"
            />
            <figcaption className="mt-4 text-sm leading-relaxed text-ink-muted">
              {t.qrCaption}
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  )
}
