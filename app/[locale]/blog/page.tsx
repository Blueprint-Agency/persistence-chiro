import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { publishedPostsFor } from '@/lib/posts'
import { LOCALES, isLocale, pathFor, type Locale } from '@/lib/i18n'
import { pathExistsIn } from '@/lib/locale-availability'
import { readingTime } from '@/lib/reading-time'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbSchema, collectionPageSchema } from '@/lib/schema'
import { pageMetadata } from '@/lib/seo'
import { getDictionary } from '@/lib/dictionaries'
import { CtaBand, Eyebrow, PageHero, Vertebrae } from '@/components/ui'
import { waMessage } from '@/lib/whatsapp'

type Props = { params: Promise<{ locale: string }> }

/**
 * One index per language, listing only that language's posts. A zh/ms index exists once
 * that locale has a published post (`pathExistsIn`), so `/zh/blog` never renders empty.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale) || !pathExistsIn(locale, '/blog')) return {}
  const dict = await getDictionary(locale)
  return pageMetadata({
    title: dict.blog.indexTitle,
    description: dict.blog.indexDescription,
    path: '/blog',
    locale,
    availableIn: LOCALES.filter((l) => pathExistsIn(l, '/blog')),
  })
}

const formatDate = (iso: string, locale: Locale) =>
  new Date(iso).toLocaleDateString(
    { en: 'en-GB', zh: 'zh-MY', ms: 'ms-MY' }[locale],
    { day: 'numeric', month: 'short', year: 'numeric' },
  )

export default async function BlogIndex({ params }: Props) {
  const { locale: rawLocale } = await params
  if (!isLocale(rawLocale) || !pathExistsIn(rawLocale, '/blog')) notFound()
  const locale = rawLocale
  const dict = await getDictionary(locale)
  const href = (slug: string) => pathFor(locale, `/blog/${slug}`)
  const minRead = (slug: string) =>
    dict.blog.minRead.replace('{n}', String(readingTime(slug, locale)))

  const posts = publishedPostsFor(locale)
  const [featured, ...rest] = posts

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: dict.blog.crumb, url: pathFor(locale, '/blog') }])} />
      {posts.length > 0 && (
        <JsonLd
          data={collectionPageSchema({
            name: dict.blog.indexTitle,
            description: dict.blog.indexSchemaDescription,
            url: pathFor(locale, '/blog'),
            items: posts.map((p) => ({ name: p.title, url: href(p.slug) })),
          })}
        />
      )}

      <PageHero
        eyebrow={dict.blog.heroEyebrow}
        title={dict.blog.heroTitle}
        intro={dict.blog.heroIntro}
      />

      {!featured ? (
        <section className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
          <p className="text-ink-muted">{dict.blog.empty}</p>
        </section>
      ) : (
        <>
          {/* The newest post gets a full band to itself rather than sitting in the grid as an
              identical tile to everything else. Most posts carry no dedicated photograph
              (this clinic's photography is of the clinic, not stock filler), so a photo-less
              featured post reuses the site's own slate-deep info card rather than an empty
              image slot pretending to be one. */}
          <section className="border-y border-line bg-white">
            <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
              <Eyebrow>{dict.blog.latest}</Eyebrow>

              {featured.heroImage ? (
                <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
                  <div>
                    <Link href={href(featured.slug)} className="group">
                      <h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">
                        {featured.title}
                      </h2>
                      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-muted">
                        {featured.description}
                      </p>
                      <div className="mt-6 flex items-center gap-4 text-sm text-ink-muted">
                        <time dateTime={featured.datePublished}>
                          {formatDate(featured.datePublished, locale)}
                        </time>
                        <span className="h-3 w-px bg-line" aria-hidden="true" />
                        <span>{minRead(featured.slug)}</span>
                      </div>
                      <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-slate group-hover:gap-2.5">
                        {dict.blog.readArticle}
                        <span aria-hidden="true">&rarr;</span>
                      </span>
                    </Link>
                  </div>
                  <Link href={href(featured.slug)} tabIndex={-1} aria-hidden="true">
                    <Image
                      src={featured.heroImage!.src}
                      alt=""
                      width={800}
                      height={640}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="aspect-[5/4] w-full rounded-3xl object-cover shadow-ambient"
                    />
                  </Link>
                </div>
              ) : (
                <Link
                  href={href(featured.slug)}
                  className="group mt-8 block overflow-hidden rounded-3xl bg-brand-slate-deep p-10 lg:p-14"
                >
                  <Vertebrae className="text-brand-gold" />
                  <h2 className="mt-6 max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/75">
                    {featured.description}
                  </p>
                  <div className="mt-6 flex items-center gap-4 text-sm text-white/60">
                    <time dateTime={featured.datePublished}>
                      {formatDate(featured.datePublished, locale)}
                    </time>
                    <span className="h-3 w-px bg-white/20" aria-hidden="true" />
                    <span>{minRead(featured.slug)}</span>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:gap-2.5">
                    {dict.blog.readArticle}
                    <span aria-hidden="true">&rarr;</span>
                  </span>
                </Link>
              )}
            </div>
          </section>

          {rest.length > 0 && (
            <section className="border-t border-line">
              <div className="mx-auto max-w-6xl px-4 py-16 lg:py-24">
                <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
                  <div>
                    <Eyebrow>{dict.blog.moreReading}</Eyebrow>
                    <h2 className="mt-5 text-2xl font-extrabold leading-tight sm:text-3xl">
                      {dict.blog.everyArticle}
                    </h2>
                  </div>

                  <div className="divide-y divide-line border-y border-line">
                    {rest.map((p) => {
                      return (
                        <Link
                          key={p.slug}
                          href={href(p.slug)}
                          className="group flex items-center gap-6 py-6"
                        >
                          {p.heroImage && (
                            <Image
                              src={p.heroImage.src}
                              alt=""
                              width={112}
                              height={112}
                              sizes="112px"
                              className="aspect-square w-24 flex-none rounded-2xl object-cover sm:w-28"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <time dateTime={p.datePublished} className="label text-brand-slate">
                              {formatDate(p.datePublished, locale)}
                            </time>
                            <h3 className="mt-1.5 text-lg font-bold leading-snug">{p.title}</h3>
                            <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted">
                              {p.description}
                            </p>
                          </div>
                          <span className="hidden flex-none items-center gap-1.5 text-sm font-semibold text-brand-slate group-hover:gap-2.5 sm:inline-flex">
                            {dict.blog.read}
                            <span aria-hidden="true">&rarr;</span>
                          </span>
                        </Link>
                      )
                    })}
                  </div>
                </div>
              </div>
            </section>
          )}
        </>
      )}

      <CtaBand dict={dict} message={waMessage.general(locale)} />
    </>
  )
}
