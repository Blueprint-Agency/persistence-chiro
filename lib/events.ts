/**
 * Community and corporate event gallery, migrated from the live Wix /our-partners page
 * (the Wix Pro Gallery, 12 items, pulled 2026-07-23). Titles and the facts of each event
 * are from the gallery's own data; blurbs are rewritten to drop the marketing copy's
 * efficacy phrasing ("enhance performance through chiropractic" etc.) per the no-promises rule.
 *
 * These are clinic-activity photos, so alt text carries local modifiers per AGENTS.md.
 *
 * Ordering runs newest corporate first, then the migrated Wix set: corporate → community → press.
 */

/**
 * One photo per event was the Wix gallery's limit. Events can now carry more than one —
 * `EventGallery` crossfades them (up to two, see that component) with no JavaScript.
 * The first image is the one shown when motion is reduced, so lead with the strongest.
 */
import type { Locale } from './i18n.ts'
import { scheduledEventsZh } from './events.zh.ts'
import { scheduledEventsMs } from './events.ms.ts'

export type EventImage = { file: string; alt: string }
export type Event = { title: string; blurb: string; images: readonly EventImage[] }

export const events: Event[] = [
  {
    title: 'Corporate Health Talk at Popular Bookstore',
    blurb:
      'A spinal-health talk for the Popular Book Co. team in Kuala Lumpur, with a spine model on hand to show what an adjustment is actually working on.',
    images: [
      {
        file: '/img/events/event-popular-audience.webp',
        alt: 'Popular Bookstore staff at a Persistence Chiropractic corporate health talk in Kuala Lumpur',
      },
      {
        file: '/img/events/event-popular-spine-model.webp',
        alt: 'Persistence Chiropractic explaining the spine with a model at the Popular Bookstore health talk in Kuala Lumpur',
      },
    ],
  },
  {
    title: 'Health Talk at Exform Fitness',
    blurb:
      'A session for Exform Fitness members on screening fall risk in older adults and how the spine and nervous system connect.',
    images: [
      {
        file: '/img/events/event-exform-fall-risk.webp',
        alt: 'Persistence Chiropractic from Cheras, Kuala Lumpur presenting on fall-risk screening for seniors at Exform Fitness',
      },
      {
        file: '/img/events/event-exform-nervous-system.webp',
        alt: 'Persistence Chiropractic from Cheras, Kuala Lumpur presenting on the spine and nervous system at Exform Fitness',
      },
    ],
  },
  {
    title: 'Ergonomic Health Talk at Tricor Malaysia',
    blurb: 'An ergonomics and spinal-health talk with screening for the Tricor Malaysia team.',
    images: [{ file: '/img/events/event-tricor.webp', alt: 'Persistence Chiropractic giving an ergonomics health talk for the Tricor Malaysia team in Kuala Lumpur' }],
  },
  {
    title: 'Ergonomic Health Talk at Adstra Miles',
    blurb: 'Kee Shan on ergonomics and spinal health for the Adstra Miles workforce.',
    images: [{ file: '/img/events/event-adstra-miles.webp', alt: 'Chiropractor Kee Shan presenting an ergonomics talk for staff at Adstra Miles in Kuala Lumpur' }],
  },
  {
    title: 'Shopee Malaysia Wellness Week',
    blurb: 'A talk on ergonomic hazards for office workers during Shopee Wellness Week.',
    images: [{ file: '/img/events/event-shopee.webp', alt: 'Persistence Chiropractic at the Shopee Malaysia Wellness Week activation in Kuala Lumpur' }],
  },
  {
    title: "Anytime Fitness 1st Year Anniversary",
    blurb: 'Kee Shan and Hao Ran raising spinal-care awareness with gym members at the anniversary.',
    images: [{ file: '/img/events/event-anytime-fitness.webp', alt: 'Persistence Chiropractic team at the Anytime Fitness first anniversary in Kuala Lumpur' }],
  },
  {
    title: 'Health Talk for Badminton Players with Exoteric Club',
    blurb: 'A talk for badminton players at Exoteric Club on training load and recovery.',
    images: [{ file: '/img/events/event-exoteric.webp', alt: 'Persistence Chiropractic team with Exoteric badminton club members in Kuala Lumpur' }],
  },
  {
    title: 'KLWC Health Talk with Yogis',
    blurb: 'A session for yoga enthusiasts, hosted with KL Wellness City.',
    images: [{ file: '/img/events/event-klwc-yogis.webp', alt: 'Persistence Chiropractic health talk for yoga enthusiasts with KL Wellness City in Kuala Lumpur' }],
  },
  {
    title: 'Move with Meaning, with Yen Ru',
    blurb: 'A spinal-wellness session with Yen Ru for a group of yoga enthusiasts.',
    images: [{ file: '/img/events/event-move-with-meaning.webp', alt: 'Persistence Chiropractic spinal-wellness session with Yen Ru for yoga enthusiasts in Kuala Lumpur' }],
  },
  {
    title: 'Community Talk @ Damai Perdana',
    blurb: 'A community talk by Derek and Kee Shan on spinal health at Damai Perdana.',
    images: [{ file: '/img/events/event-damai-perdana.webp', alt: 'Persistence Chiropractic community talk on spinal health at Damai Perdana, Kuala Lumpur' }],
  },
  {
    title: 'Charity Health Talk for Ti-Ratana Welfare',
    blurb: 'A charity talk with Managedcare and Lunox, with complimentary screening for residents.',
    images: [{ file: '/img/events/event-tiratana-talk.webp', alt: 'Persistence Chiropractic charity health talk for Ti-Ratana Welfare Society in Kuala Lumpur' }],
  },
  {
    title: 'Charity Chiropractic Care for Ti-Ratana Welfare',
    blurb: 'Complimentary chiropractic sessions for Ti-Ratana residents, young and old.',
    images: [{ file: '/img/events/event-tiratana-care.webp', alt: 'A Persistence chiropractor caring for a Ti-Ratana Welfare resident in Kuala Lumpur' }],
  },
  {
    title: "Tzu Chi Health Talk",
    blurb: 'A full-house health talk for the Tzu Chi Buddhist Association, led by Kee Shan.',
    images: [{ file: '/img/events/event-tzu-chi.webp', alt: 'Kee Shan giving a health talk for the Tzu Chi Buddhist Association in Kuala Lumpur' }],
  },
  {
    title: 'Featured in Going Places Magazine',
    blurb: 'A feature in the September issue of Going Places, Malaysia Airlines’ inflight magazine.',
    images: [{ file: '/img/events/event-going-places.webp', alt: 'Persistence Chiropractic featured in Going Places magazine, at the clinic in Cheras, Kuala Lumpur' }],
  },
]

/* -------------------------------------------------------------------------------------------
 * Dated public events: /about/events and /about/events/[slug]. Added 2026-12-09.
 *
 * The gallery above is a record of talks the clinic was invited to, undated, and it stays the
 * proof block on /partner-with-us. A `ScheduledEvent` is one the clinic runs and invites the
 * public to: it has a date, a place, admission and a registration link, so it gets its own
 * page and an `Event` JSON-LD node built from this record (lib/schema.ts `eventSchema`).
 *
 * Upcoming or past is worked out from `endDate` at render time, and both event routes
 * revalidate hourly, so an event moves from "Upcoming" to "Past" on its own and its page
 * drops the registration button without a redeploy.
 *
 * In English, Chinese and Malay (zh/ms since 2026-12-10, see `scheduledEventsFor`). Copy
 * follows AGENTS.md: no "treat" (治疗/rawatan in zh/ms), no em dashes, no health promises.
 * ------------------------------------------------------------------------------------------- */

export type EventPoint = { title: string; body: string }

export type EventSection = {
  heading: string
  /** A time slot within the event, e.g. one workshop. Shown as its own line under the heading. */
  time?: string
  body: string
  points?: readonly EventPoint[]
  /** A photo under the body, for the plain (non-workshop) sections. Real clinic photos only. */
  image?: { src: string; width: number; height: number; alt: string }
  /** Internal links rendered under the section, e.g. to /what-to-expect. */
  links?: readonly { href: string; label: string }[]
}

export type ScheduledEvent = {
  slug: string
  name: string
  /** The page's h1. Names the event; the intro below it gives the place. */
  headline: string
  /** <title> without the brand suffix. Keep it to ~33 characters (see lib/seo.ts). */
  metaTitle: string
  /** 140 to 160 characters. */
  metaDescription: string
  /** Small label above the h1 and on the card, e.g. "Christmas 2026". */
  theme: string
  /** ISO 8601 with the +08:00 offset, so the schema and the date maths agree. */
  startDate: string
  endDate: string
  /** Human-readable, as printed on the poster. */
  dateLabel: string
  timeLabel: string
  /** First 40 to 60 words of the page: what, when, where. Also the schema description. */
  intro: string
  /** One or two sentences for the card on /about/events. */
  summary: string
  registrationUrl: string
  admission: readonly { label: string; priceRM: number; note?: string }[]
  /** Extra rows for the facts table, after date, time, place and admission. */
  extraFacts?: readonly { label: string; value: string }[]
  poster: { src: string; width: number; height: number; alt: string }
  /** 1200x630 JPG for WhatsApp and social previews. */
  ogImage: { src: string; alt: string }
  /** Photos taken on the day, added after the event. The page shows them right under the hero. */
  photos?: readonly { src: string; width: number; height: number; alt: string }[]
  sections: readonly EventSection[]
  /** Numbered steps under "How to register". */
  steps: readonly string[]
  /** The afternoon in time order, shown as its own block on the event page. */
  agenda?: readonly EventAgendaItem[]
}

export type EventAgendaItem = { time: string; title: string; note?: string }

export const scheduledEvents: readonly ScheduledEvent[] = [
  {
    slug: 'community-wellness-day-2026',
    name: 'Community Wellness Day',
    headline: 'Christmas Community Wellness Day',
    metaTitle: 'Christmas Wellness Day, Cheras KL',
    metaDescription:
      'Sun 20 Dec 2026, 1pm to 4pm in Sunway Velocity: a Christmas bath bomb or bath salt workshop, a free spinal screening and a lucky draw. Kids welcome.',
    theme: 'Christmas 2026',
    startDate: '2026-12-20T13:00:00+08:00',
    endDate: '2026-12-20T16:00:00+08:00',
    dateLabel: 'Sunday, 20 December 2026',
    timeLabel: '1pm to 4pm',
    intro:
      'Community Wellness Day is a Christmas afternoon at our clinic in Sunway Velocity, Cheras, on Sunday 20 December 2026 from 1pm to 4pm. Make a bath bomb or a sea salt bath soak to take home, get a free spinal screening, and collect stamps for a lucky draw. Free goodies are included, and kids are welcome.',
    summary:
      'A Christmas afternoon at the clinic: a bath bomb or bath salt workshop, a free spinal screening and a lucky draw for an RM100 voucher. Kids are welcome.',
    registrationUrl: 'https://forms.gle/fzZRLEMHmT5qphMx6',
    // Client, 2026-12-09: the fee is per workshop. Guests pick one; joining both means paying
    // twice. "Everyone else" replaces the poster's "New patient": the RM30 rate is for anyone who
    // is not an existing patient, kids included (same fee for a child who joins a workshop).
    admission: [
      { label: 'Existing patients', priceRM: 10, note: 'per workshop, T&Cs apply' },
      { label: 'Everyone else', priceRM: 30, note: 'per workshop' },
    ],
    // Lucky draw rules from the client's three-month plan (2026-12-09). This event is month 1:
    // the draw on the day is an RM100 voucher only. The ANEW chair (RM1,200) is the month 3
    // grand draw, from stamps collected across all three events. The poster and OG image still
    // say "Win ANEW Chair"; those are the client's artwork.
    extraFacts: [
      // The workshop times live in `agenda` below (from the client's registration form).
      { label: 'Workshops', value: 'Pick one. Pay twice to join both.' },
      { label: 'Goodies', value: 'Free goodies are included.' },
      { label: 'Kids', value: 'Welcome. A child who joins a workshop pays the same fee.' },
      {
        label: 'Lucky draw',
        value:
          'A Persistence Chiropractic voucher worth RM100, drawn on the day. Your stamps also count toward the grand draw for an ANEW chair worth RM1,200 at our third community event.',
      },
      { label: 'Brand partner', value: 'Young Living' },
    ],
    poster: {
      src: '/img/community-wellness-day-2026.webp',
      width: 800,
      height: 1000,
      alt: 'Community Wellness Day poster: Sunday 20 December 2026, 1pm to 4pm at Persistence Chiropractic Care, Sunway Velocity, Cheras. Bath bomb and bath salt workshops, free spinal screening and a lucky draw, with Young Living.',
    },
    ogImage: {
      src: '/img/og-community-wellness-day-2026.jpg',
      alt: 'Community Wellness Day at Persistence Chiropractic Care, Sunway Velocity, Cheras, Kuala Lumpur',
    },
    photos: [
      {
        src: '/img/events/event-wellness-day-bath-bomb-group.webp',
        width: 1600,
        height: 900,
        alt: 'The group at our Christmas bath bomb workshop holding up the bath bombs they made, at Persistence Chiropractic Care in Sunway Velocity, Cheras',
      },
      {
        src: '/img/events/event-wellness-day-bath-bomb-table.webp',
        width: 1120,
        height: 1400,
        alt: 'Bath bomb workshop guests around the table with their ribbon-tied bath bombs at the Persistence clinic in Cheras, Kuala Lumpur',
      },
    ],
    sections: [
      {
        heading: 'Workshop 1: Mix a sea salt bath soak to bring home for the family',
        time: '1:15pm to 2:15pm',
        body: 'At the bath salt workshop you blend sea salt with essential oils into a soak the whole family can use over the Christmas holidays, in the bath or as a foot soak.',
        points: [
          {
            title: 'Relaxation',
            body: 'Enjoy a warm, lightly scented bath or foot soak to unwind after a day of Christmas shopping and visiting.',
          },
          {
            title: 'A personal cleansing ritual',
            body: 'Choose a scent you associate with calm or protection, and take a moment to set an intention.',
          },
          {
            title: 'Smoother-feeling skin',
            body: 'Some guests say their skin feels smoother after soaking.',
          },
        ],
      },
      {
        heading: 'Workshop 2: Make a Christmas bath bomb with essential oils',
        time: '2:50pm to 3:50pm',
        body: 'At the bath bomb workshop you make your own bath bomb, scented with essential oils from our brand partner Young Living. Keep it for your own bath or give it away as a handmade Christmas present.',
        points: [
          {
            title: 'A fragrant soak',
            body: 'As the bath bomb fizzes and dissolves in warm water, the essential oils release their scent.',
          },
          {
            title: 'A moment to unwind',
            body: 'The gentle fizz and a scent you enjoy can make an everyday bath feel special, which is welcome in a busy December.',
          },
          {
            title: 'A handmade gift',
            body: 'Take it home to enjoy, or wrap it up for someone special this Christmas.',
          },
        ],
      },
      {
        heading: 'Get your free spinal screening with us',
        body: 'If you have never seen a chiropractor, this is an easy way to start. One of our chiropractors will take a short look at your spine and posture and tell you what they notice. A screening is not a full first visit, so if anything needs a closer look, we will explain what a first assessment involves and you can decide in your own time.',
        image: {
          src: '/img/consultation-assessment.webp',
          width: 1100,
          height: 1400,
          alt: 'A Persistence chiropractor checking a patient’s spine and posture at the clinic in Sunway Velocity, Cheras',
        },
        links: [
          { href: '/what-to-expect', label: 'What happens at a first visit' },
          { href: '/about', label: 'Meet our chiropractors' },
        ],
      },
      {
        heading: 'How the lucky draw works',
        body: 'Collect a stamp at each of the four checkpoints during the afternoon. Complete all four and you go into the lucky draw on the day, for a Persistence Chiropractic voucher worth RM100. Buy one of our bundles on the day and you get a double checkpoint card, so you go in twice. Keep your card after the event: your stamps from this event and the next two add up for the grand draw at the third, where the prize is an ANEW chair worth RM1,200.',
        image: {
          src: '/img/lucky-draw-anew-chair.webp',
          width: 1168,
          height: 876,
          alt: 'Three ANEW ergonomic chairs in white, black and grey on a festive lucky draw stage, the grand prize at Persistence Chiropractic Care',
        },
        links: [{ href: '/offers', label: 'See our bundles' }],
      },
    ],
    steps: [
      'Fill in the registration form so we know you are coming.',
      'Come to the clinic at Signature 2, Sunway Velocity on Sunday 20 December. The event runs from 1pm to 4pm.',
      'Pick Workshop 1 (sea salt bath soak, 1:15pm to 2:15pm) or Workshop 2 (bath bomb, 2:50pm to 3:50pm). Each workshop is RM10 for existing patients (T&Cs apply) and RM30 for everyone else, kids included. Pay twice to join both.',
    ],
    // Client, 2026-12-09: the free spinal screening runs the whole afternoon; the workshop
    // slots are from the registration form.
    agenda: [
      { time: '1pm to 4pm', title: 'Free spinal screening', note: 'Available all afternoon.' },
      { time: '1:15pm to 2:15pm', title: 'Workshop 1: Sea salt bath soak' },
      { time: '2:50pm to 3:50pm', title: 'Workshop 2: Bath bomb' },
    ],
  },
]

/**
 * zh/ms editions live in lib/events.zh.ts and lib/events.ms.ts: the same type, keyed by the
 * same slug, with the same dates, prices, registration link and images (content.test.ts
 * checks that). An event missing from a locale's list is not live in that locale. Added
 * 2026-12-10; the zh/ms copy is an unreviewed first draft.
 */
export function scheduledEventsFor(locale: Locale): readonly ScheduledEvent[] {
  if (locale === 'zh') return scheduledEventsZh
  if (locale === 'ms') return scheduledEventsMs
  return scheduledEvents
}

export function scheduledEventBySlugFor(locale: Locale, slug: string): ScheduledEvent | undefined {
  return scheduledEventsFor(locale).find((e) => e.slug === slug)
}

export function isEventPast(e: ScheduledEvent, now = Date.now()): boolean {
  return now >= new Date(e.endDate).getTime()
}

/** Soonest first. */
export function upcomingEventsFor(locale: Locale, now = Date.now()): ScheduledEvent[] {
  return scheduledEventsFor(locale)
    .filter((e) => !isEventPast(e, now))
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
}

/** Most recent first. */
export function pastScheduledEventsFor(locale: Locale, now = Date.now()): ScheduledEvent[] {
  return scheduledEventsFor(locale)
    .filter((e) => isEventPast(e, now))
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
}

/**
 * The gallery above, minus the one entry that is press coverage rather than an event. It is
 * shown under "Past events" on /about/events; /press already carries the magazine feature.
 */
export const pastGalleryEvents = events.filter((e) => !e.title.startsWith('Featured in'))
