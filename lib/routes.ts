/**
 * Every static route on the site. Deliberately dependency-free so both the sitemap and
 * the redirect tests can import it without pulling in the nav tree.
 * Dynamic routes (/conditions/[slug] etc.) append themselves in app/sitemap.ts.
 *
 * Structure follows `seo-proposal.html` — seven main pages plus a /services namespace.
 * /conditions is an eighth hub the proposal does not count separately; it is kept because
 * eight condition pages need a parent for the internal-linking model the proposal itself
 * describes (service <-> problem cross-linking).
 */
export const staticRoutes = [
  '/',
  '/services',
  '/services/chiropractic-care',
  '/conditions',
  '/what-to-expect',
  '/offers',
  // English-only: not in STATIC_LOCALIZED_PATHS, so `pathExistsIn` keeps it out of the
  // zh/ms sitemap and out of the language switcher. See the note in its route file.
  '/female-chiropractor',
  '/about',
  // In all three locales (lib/locale-availability.ts). Event pages append themselves in
  // app/sitemap.ts.
  '/about/events',
  // English-only: not in STATIC_LOCALIZED_PATHS, and it falls through the practitioner-slug
  // rule in `pathExistsIn` (no bio under that slug), so zh/ms correctly report it absent.
  '/about/our-community',
  '/press',
  '/blog',
  '/locate-us',
  '/partner-with-us',
]
