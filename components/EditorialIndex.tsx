import Image from 'next/image'

import type { Locale } from '@/lib/i18n'

/**
 * The house pattern for any list of options, types or areas in a blog post, in place of a wide
 * table with sentences in its cells (user feedback, 2026-12-01). Two rejected looks:
 *  - a four-column table squeezed into tall narrow columns on a phone (unreadable);
 *  - bordered rounded cards with outlined pill chips and tracked uppercase labels (read as a
 *    stock AI pattern).
 *
 * What it is instead, following DESIGN.md's "segment" logic:
 *  - one row per item, separated by the warm 1px hairline used between every band on the site;
 *  - a large soft-slate numeral (or a given marker) in the heading face;
 *  - sentence-case labels in a two-column `dl` on wider screens, stacked on a phone;
 *  - `TapTiles` for anything that takes you somewhere: white tiles on the cream row, with the
 *    destination's own illustration as a thumbnail. Tonal depth, no borders, no pills.
 *  - `target:` gives a row a soft aqua wash when a link jumps to it.
 *
 * Server components only. Everything renders as plain HTML, so the copy is crawlable and,
 * when the data is passed as props from MDX, it is also inside the content guards in
 * lib/content.test.ts (no "treat", no dashes, no research narration).
 *
 * Used from MDX as `<EditorialIndex items={[...]} />` and `<TapTiles items={[...]} />`.
 */

/** The two default labels, per locale. MDX passes `locale` on a zh/ms edition. */
const LABELS: Record<Locale, { seeHow: string; startWith: string }> = {
  en: { seeHow: 'See how', startWith: 'Start with' },
  zh: { seeHow: '看做法', startWith: '先从这些开始' },
  ms: { seeHow: 'Lihat caranya', startWith: 'Mulakan dengan' },
}

export type Tile = {
  /** In-page anchor (`#ex-...`) or route. */
  href: string
  label: string
  /** Small second line; defaults to "See how". */
  note?: string
  /** Thumbnail, usually the destination's own illustration. */
  img?: string
  /** [x%, y%, zoom]: where the figure sits in the square render and how far to zoom. */
  focus?: [number, number, number]
}

export type IndexItem = {
  id?: string
  /** Overrides the automatic numeral, e.g. "+" for an extra item. */
  marker?: string
  title: string
  subtitle?: string
  rows?: { label: string; value: string }[]
  points?: string[]
  tilesLabel?: string
  tiles?: Tile[]
}

export function TapTiles({
  items,
  columns = 2,
  locale = 'en',
}: {
  items: Tile[]
  columns?: 1 | 2
  locale?: Locale
}) {
  return (
    <ul className={`mt-4 grid list-none gap-2 pl-0 ${columns === 2 ? 'sm:grid-cols-2' : ''}`}>
      {items.map((t) => {
        const [x, y, z] = t.focus ?? [50, 55, 1.3]
        return (
          <li key={t.href} className="mt-0">
            <a
              href={t.href}
              className="group flex items-center gap-3 rounded-xl bg-white p-2 pr-3 no-underline transition-colors hover:bg-brand-aqua focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-slate"
            >
              {t.img ? (
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-[#fbf3e2]">
                  <Image
                    src={t.img}
                    alt=""
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                    style={{ transform: `scale(${z})`, transformOrigin: `${x}% ${y}%` }}
                  />
                </span>
              ) : null}
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-tight text-ink">{t.label}</span>
                <span className="block text-sm text-ink-muted">{t.note ?? LABELS[locale].seeHow}</span>
              </span>
              <span
                aria-hidden="true"
                className="text-lg text-brand-slate transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

function Row({ item, n, locale }: { item: IndexItem; n: number; locale: Locale }) {
  return (
    <li
      id={item.id}
      className="-mx-4 mt-0 grid scroll-mt-28 grid-cols-[2.75rem_1fr] gap-x-3 border-t border-line px-4 py-7 transition-colors duration-500 target:bg-brand-aqua/70 sm:-mx-6 sm:grid-cols-[3.5rem_1fr] sm:px-6"
    >
      <span
        aria-hidden="true"
        className="font-heading text-4xl font-extrabold leading-none tracking-tight text-brand-slate-soft sm:text-5xl"
      >
        {item.marker ?? n}
      </span>
      <div className="min-w-0">
        <h3 className="mt-0 text-xl font-bold leading-snug text-ink">{item.title}</h3>
        {item.subtitle ? <p className="mt-1 leading-relaxed text-ink-muted">{item.subtitle}</p> : null}
        {item.rows && item.rows.length > 0 ? (
          <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-[8.5rem_1fr]">
            {item.rows.map((r) => (
              <div key={r.label} className="contents">
                <dt className="text-sm font-semibold text-ink">{r.label}</dt>
                <dd className="-mt-3 leading-relaxed text-ink-muted sm:mt-0">{r.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {item.points && item.points.length > 0 ? (
          <ul className="mt-4 list-disc space-y-1.5 pl-5 text-ink-muted marker:text-brand-slate-soft">
            {item.points.map((p) => (
              <li key={p} className="mt-0 leading-relaxed">
                {p}
              </li>
            ))}
          </ul>
        ) : null}
        {item.tiles && item.tiles.length > 0 ? (
          <div className="mt-5">
            <p className="mt-0 text-sm font-semibold text-ink">{item.tilesLabel ?? LABELS[locale].startWith}</p>
            <TapTiles items={item.tiles} locale={locale} />
          </div>
        ) : null}
      </div>
    </li>
  )
}

export function EditorialIndex({
  items,
  start = 1,
  locale = 'en',
}: {
  items: IndexItem[]
  start?: number
  locale?: Locale
}) {
  // Numerals count only the items without their own marker, worked out before render.
  const numbers = items.map((_, i) => start + items.slice(0, i + 1).filter((it) => !it.marker).length - 1)
  return (
    <ol className="mt-6 list-none border-b border-line pl-0">
      {items.map((item, i) => (
        <Row key={item.id ?? item.title} item={item} n={numbers[i]} locale={locale} />
      ))}
    </ol>
  )
}
