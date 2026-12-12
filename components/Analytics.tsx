import { GoogleTagManager } from '@next/third-parties/google'

import { TAG_MANAGER_ID } from '@/lib/analytics'

/**
 * Google Tag Manager. GA4 runs inside the container, not as a tag of its own.
 *
 * GTM ships via `@next/third-parties`, matching the kaiteki build. The component loads the
 * container after hydration (off the critical path, so LCP is unaffected) and owns the
 * `dataLayer` queue, so `sendGTMEvent` pushes made before the container initialises are
 * replayed once it loads. App Router navigations are `history.pushState` calls, which the
 * container's built-in History Change trigger picks up, so there is no manual pageview push.
 *
 * Renders nothing outside the production deployment (`TAG_MANAGER_ID` is null there).
 */
export function Analytics() {
  if (!TAG_MANAGER_ID) return null

  return (
    <>
      {/* GTM is the heaviest third party on the page; warm the connection early. */}
      <link rel="preconnect" href="https://www.googletagmanager.com" />
      <GoogleTagManager gtmId={TAG_MANAGER_ID} />
    </>
  )
}

/**
 * The `<noscript>` iframe half of GTM, since `GoogleTagManager` ships the script only. Must
 * sit immediately inside <body>, which is why it is separate from the component above.
 */
export function AnalyticsNoScript() {
  if (!TAG_MANAGER_ID) return null

  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${TAG_MANAGER_ID}`}
        height="0"
        width="0"
        style={{ display: 'none', visibility: 'hidden' }}
        title="Google Tag Manager"
      />
    </noscript>
  )
}
