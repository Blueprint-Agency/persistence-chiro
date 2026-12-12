/**
 * Analytics + conversion tracking config.
 *
 * KPI 2 in `seo-proposal.html` is "+10% monthly increment in CTA clicks (calls, WhatsApp,
 * bookings)". Nothing on this site measured that before, which made the KPI unreportable —
 * this module is what makes it measurable. Every day without it is baseline that cannot be
 * recovered retrospectively, so it ships ahead of any further content work.
 *
 * GTM is the only tag on the site. GA4 is configured inside the container, so a tag change
 * needs no redeploy, and there is no direct gtag.js path: one would double-count pageviews
 * next to the container's GA4 tag.
 *
 * Only Vercel's production deployment loads it. Previews, `npm run dev` and local builds
 * ship no tag, so real analytics traffic stays clean of test clicks; that traffic is the
 * baseline KPI 2 is measured against.
 */

import { isProductionDeployment } from './deployment.ts'

/**
 * The clinic's live container. A GTM container id is public (it ships in the page source of
 * every site that uses one), so it is hard-coded rather than left to a Vercel env var that
 * someone has to remember. `NEXT_PUBLIC_GTM_ID` still overrides it.
 */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? 'GTM-5SNV5K3J'

/** The container this build loads: `GTM_ID` on the production deployment, otherwise none. */
export const TAG_MANAGER_ID = isProductionDeployment ? GTM_ID : null

export const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION

/**
 * Conversion events. These names are the contract with GTM/GA4 — changing one silently
 * breaks the goal configured in the container, so treat them as fixed once live.
 */
export const CTA_EVENTS = {
  whatsapp: 'whatsapp_click',
  phone: 'phone_click',
  maps: 'maps_click',
  // Internal link, so it is NOT classified by ctaEventFor below; the homepage pop-up
  // (components/FirstTimeDealPopup.tsx) sends it itself. Added 2026-09-10.
  offerPopup: 'offer_popup_click',
  // Outbound to the Community Wellness Day Google Form (components/EventPopup.tsx), which
  // ctaEventFor does not classify, so the pop-up sends it itself. Added 2026-12-09.
  eventPopup: 'event_popup_click',
} as const

export type CtaEvent = (typeof CTA_EVENTS)[keyof typeof CTA_EVENTS]

/**
 * Classify an outbound href into a conversion event, or null if it isn't one.
 *
 * Matching on href rather than on a data attribute is deliberate: every CTA on the site is
 * a plain `<a>` inside a server component, and adding tracking props to each would turn a
 * dozen static pages into client components for no user-facing benefit. Core Web Vitals is
 * a non-negotiable in AGENTS.md, so the tracking adapts to the markup, not the reverse.
 */
export function ctaEventFor(href: string | null | undefined): CtaEvent | null {
  if (!href) return null
  if (href.startsWith('tel:')) return CTA_EVENTS.phone
  // WhatsApp IS the booking event now — SweetPew was retired 2026-07-26, so a wa.me tap is
  // the conversion this site exists to produce, not a softer secondary contact.
  if (href.includes('wa.link') || href.includes('wa.me') || href.includes('whatsapp'))
    return CTA_EVENTS.whatsapp
  if (href.includes('google.com/maps') || href.includes('maps.app.goo.gl'))
    return CTA_EVENTS.maps
  return null
}
