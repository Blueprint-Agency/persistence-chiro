/**
 * Emits `redirect-map.html`, the client-facing deliverable showing new vs legacy URLs.
 *
 * Generated from redirects.ts and the content modules rather than hand-written, because a
 * redirect map that disagrees with the shipped config is worse than no map at all: it gets
 * signed off, then the real behaviour differs. Re-run after touching redirects.ts or after
 * publishing, renaming, merging or translating a page.
 *
 *   node scripts/redirect-map.mjs
 *
 * Rewritten 2026-12-10. The August version hard-coded the URL tree of the time (/chiropractic,
 * /physiotherapy/*, /about-us/<slug>), listed every published post as if it had a Wix /post/
 * URL, and knew nothing of merged or renamed posts or of the zh/ms pages. Now:
 *   - every legacy URL's destination is RESOLVED from the actual redirect rules (exact rule
 *     first, then the /post/:slug wildcard), never restated here;
 *   - every new URL comes from the same sources app/sitemap.ts uses, and its languages from
 *     `pathExistsIn`, the check hreflang and the language switcher share.
 */
import { writeFileSync } from 'node:fs'

import {
  redirects,
  LEGACY_PAGE_URLS,
  LEGACY_POST_SLUGS,
  HELD_POST_SLUGS,
  MERGED_POSTS,
  RENAMED_POSTS,
} from '../redirects.ts'
import { staticRoutes } from '../lib/routes.ts'
import { publishedConditionsFor } from '../lib/conditions.ts'
import { publishedServicesFor } from '../lib/services.ts'
import { publishedPostsFor } from '../lib/posts.ts'
import { practitioners, indexablePractitionersFor } from '../lib/clinic.ts'
import { scheduledEventsFor } from '../lib/events.ts'
import { LOCALES, pathFor } from '../lib/i18n.ts'
import { pathExistsIn } from '../lib/locale-availability.ts'

const SITE = 'https://www.persistencechiropractic.com'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const link = (path) => `<a href="${SITE}${esc(path)}">${esc(path)}</a>`

/** A legacy URL and where it now goes. */
const row = (newUrl, legacy, code, note = '') =>
  `<tr><td>${link(newUrl)}</td><td class="arrow">&larr;</td>` +
  `<td class="old"><code>${esc(legacy)}</code></td><td class="code">${code}</td><td class="note-cell">${note}</td></tr>`

/** A URL with no legacy equivalent. */
const newRow = (newUrl, note) =>
  `<tr><td>${link(newUrl)}</td><td class="arrow">&mdash;</td>` +
  `<td class="isnew">new</td><td class="code"></td><td class="note-cell">${note}</td></tr>`

const table = (rows) =>
  `<table>\n<tr><th>URL on the new site</th><th></th><th>Legacy URL</th><th>Code</th><th>Notes</th></tr>\n${rows.join('\n')}\n</table>`

const section = (title, rows, note) =>
  `<h2>${esc(title)} <small>(${rows.length})</small></h2>\n${note ? `<p class="note">${note}</p>\n` : ''}${table(rows)}`

// ---------------------------------------------------------------- resolve the real rules

const wildcard = redirects.find((r) => r.source === '/post/:slug')
if (!wildcard) throw new Error('no /post/:slug wildcard in redirects.ts')

/** Where a source URL lands, by the same first-match rule Next applies. */
const resolve = (source) => {
  const exact = redirects.find((r) => r.source === source)
  if (exact) return exact.destination
  const post = source.match(/^\/post\/([^/]+)$/)?.[1]
  if (post) return wildcard.destination.replace(':slug', post)
  return null
}

/** Languages a path exists in, for the notes column. */
const LABEL = { en: 'English', zh: 'Chinese', ms: 'Malay' }
const langs = (path) => LOCALES.filter((l) => pathExistsIn(l, path)).map((l) => LABEL[l]).join(', ')

/** zh/ms paths of a page, shown as extra links so the client can open each edition. */
const editions = (path) =>
  LOCALES.filter((l) => l !== 'en' && pathExistsIn(l, path))
    .map((l) => link(pathFor(l, path)))
    .join(' ')

const langNote = (path, extra = '') => {
  const e = editions(path)
  return [extra, langs(path), e].filter(Boolean).join(' &middot; ')
}

const legacyPageSet = new Set(LEGACY_PAGE_URLS)
const staticSet = new Set(staticRoutes)

// ---------------------------------------------------------------- legacy pages

// Every page rule in redirects.ts, plus every legacy Wix page that kept its path. Rules for
// posts (/post/*, /blog/*) are listed with the posts below.
const pageRules = redirects.filter((r) => !r.source.startsWith('/post/') && !r.source.startsWith('/blog/'))

// Page rules whose source is not in the Wix sitemap, explained here because redirects.ts
// cannot carry a note on the rule itself (Next rejects unknown keys on a redirect). A new
// page rule must be added to LEGACY_PAGE_URLS or to one of these two, or the script stops:
// an unexplained rule is exactly how a redirect map drifts from what it describes.
const WIX_PAGES_OUTSIDE_SITEMAP = {
  '/big-pharmacy-less-pain-more-gain-with-regular-chiropractic':
    'Wix page missing from the Wix sitemap; found by following a link',
}
const REBUILD_RENAMES = {
  '/services/chiropractic-treatment':
    'Not a Wix URL: this site published it, then renamed it on 2026-08-01 when the word "treatment" was dropped',
}
const unexplained = pageRules
  .map((r) => r.source)
  .filter((s) => !legacyPageSet.has(s) && !(s in WIX_PAGES_OUTSIDE_SITEMAP) && !(s in REBUILD_RENAMES))
if (unexplained.length) {
  throw new Error(`Page redirects with no classification in scripts/redirect-map.mjs: ${unexplained.join(', ')}`)
}
const pageNote = (source) => WIX_PAGES_OUTSIDE_SITEMAP[source] ?? REBUILD_RENAMES[source] ?? ''

const keptPages = LEGACY_PAGE_URLS.filter((u) => !resolve(u) && staticSet.has(u))
const legacyPageRows = [
  ...keptPages.map((u) => row(u, u, 'kept', langNote(u, 'Same path, no redirect needed'))),
  ...pageRules.map((r) => row(r.destination, r.source, r.statusCode, langNote(r.destination.split('#')[0], pageNote(r.source)))),
]

// A legacy Wix page that is neither redirected nor still published would 404.
const orphanPages = LEGACY_PAGE_URLS.filter((u) => !resolve(u) && !staticSet.has(u))

// ---------------------------------------------------------------- legacy posts

const held = new Set(HELD_POST_SLUGS)
const legacyPostRows = []
let keptPostCount = 0
for (const slug of LEGACY_POST_SLUGS) {
  const fromPost = resolve(`/post/${slug}`)
  if (held.has(slug)) {
    legacyPostRows.push(row(fromPost, `/post/${slug}`, 301, 'Held for editorial work, so it lands on the blog index'))
  } else if (slug in MERGED_POSTS) {
    const note = 'Merged into this page, which now answers the same searches'
    legacyPostRows.push(row(fromPost, `/post/${slug}`, 301, note))
    legacyPostRows.push(row(resolve(`/blog/${slug}`), `/blog/${slug}`, 301, 'The rebuild&rsquo;s own old URL for it'))
  } else if (slug in RENAMED_POSTS) {
    const to = `/blog/${RENAMED_POSTS[slug]}`
    legacyPostRows.push(row(fromPost, `/post/${slug}`, 301, langNote(to, 'Rewritten and moved to a keyword slug')))
    legacyPostRows.push(row(resolve(`/blog/${slug}`), `/blog/${slug}`, 301, 'The rebuild&rsquo;s own old URL for it'))
  } else {
    keptPostCount++
    legacyPostRows.push(row(fromPost, `/post/${slug}`, 301, langNote(fromPost, 'Same slug')))
  }
}

// ---------------------------------------------------------------- new URLs

// The legacy posts already appear above at their new address, so the new-post list leaves
// them out: those are the posts that came from Wix, these are the ones written since.
const legacyLanding = new Set(
  LEGACY_POST_SLUGS.map((s) => resolve(`/post/${s}`)).filter((d) => d.startsWith('/blog/')),
)

const en = 'en'
const mainRows = staticRoutes
  .filter((p) => !legacyPageSet.has(p))
  .map((p) => newRow(p, langNote(p)))
const conditionRows = publishedConditionsFor(en).map((c) => newRow(`/conditions/${c.slug}`, langNote(`/conditions/${c.slug}`)))
const serviceRows = publishedServicesFor(en)
  // /services/chiropractic-care is also a static route, so it is already in the main list.
  .filter((s) => !staticSet.has(`/services/${s.slug}`))
  .map((s) => newRow(`/services/${s.slug}`, langNote(`/services/${s.slug}`)))
const indexable = new Set(indexablePractitionersFor(en).map((p) => p.slug))
const teamRows = practitioners.map((p) =>
  newRow(`/about/${p.slug}`, indexable.has(p.slug) ? langNote(`/about/${p.slug}`) : 'English &middot; noindex until the clinic supplies a bio'),
)
const eventRows = scheduledEventsFor(en).map((e) => newRow(`/about/events/${e.slug}`, langNote(`/about/events/${e.slug}`)))
const newPostRows = publishedPostsFor(en)
  .filter((p) => !legacyLanding.has(`/blog/${p.slug}`))
  .map((p) => newRow(`/blog/${p.slug}`, langNote(`/blog/${p.slug}`)))

// ---------------------------------------------------------------- summary

// The same entries app/sitemap.ts emits, deduplicated by URL the same way.
const sitemapUrls = new Set(
  LOCALES.flatMap((l) => [
    ...staticRoutes.filter((p) => pathExistsIn(l, p)),
    ...publishedConditionsFor(l).map((c) => `/conditions/${c.slug}`),
    ...publishedServicesFor(l).map((s) => `/services/${s.slug}`),
    ...indexablePractitionersFor(l).map((p) => `/about/${p.slug}`),
    ...publishedPostsFor(l).map((p) => `/blog/${p.slug}`),
    ...scheduledEventsFor(l).map((e) => `/about/events/${e.slug}`),
  ].map((p) => pathFor(l, p))),
)
const byLocale = (l) => [...sitemapUrls].filter((u) => (l === 'en' ? !/^\/(zh|ms)(\/|$)/.test(u) : u === `/${l}` || u.startsWith(`/${l}/`))).length
const noindexCount = practitioners.length - indexable.size

const legacyPageCount = LEGACY_PAGE_URLS.length + Object.keys(WIX_PAGES_OUTSIDE_SITEMAP).length
const dropped = orphanPages.length

const summary = `<h2>Summary</h2>
<table class="summary">
<tr><th>Metric</th><th>Count</th></tr>
<tr><td>URLs submitted in the sitemap</td><td><b>${sitemapUrls.size}</b></td></tr>
<tr><td>&nbsp;&nbsp;&bull; English</td><td>${byLocale('en')}</td></tr>
<tr><td>&nbsp;&nbsp;&bull; Chinese (<code>/zh/</code>)</td><td>${byLocale('zh')}</td></tr>
<tr><td>&nbsp;&nbsp;&bull; Malay (<code>/ms/</code>)</td><td>${byLocale('ms')}</td></tr>
<tr><td>Pages reachable but noindex</td><td>${noindexCount}</td></tr>
<tr><td>Legacy Wix URLs accounted for</td><td><b>${legacyPageCount + LEGACY_POST_SLUGS.length}</b></td></tr>
<tr><td>&nbsp;&nbsp;&bull; pages (${keptPages.length} kept their path)</td><td>${legacyPageCount}</td></tr>
<tr><td>&nbsp;&nbsp;&bull; blog posts (${keptPostCount} same slug, ${Object.keys(RENAMED_POSTS).length} renamed, ${Object.keys(MERGED_POSTS).length} merged, ${held.size} held)</td><td>${LEGACY_POST_SLUGS.length}</td></tr>
<tr><td>Legacy URLs dropped (404)</td><td class="${dropped ? 'old' : ''}">${dropped}</td></tr>
<tr><td>Redirect rules shipped (including one wildcard)</td><td>${redirects.length}</td></tr>
</table>`

// ---------------------------------------------------------------- page

const sections = [
  section(
    'Legacy pages',
    legacyPageRows,
    'Every page in the Wix sitemap, plus the redirects the rebuild added for pages outside it.',
  ),
  section(
    'Legacy blog posts',
    legacyPostRows,
    `Wix served posts at <code>/post/&lt;slug&gt;</code>. Most keep their slug under <code>/blog/</code> through one wildcard rule (<code>/post/:slug &rarr; /blog/:slug</code>). Posts that were rewritten for a new keyword, merged into a page or held have their own rules ahead of the wildcard, and each goes there in one hop.`,
  ),
  section('Main pages', mainRows, 'Pages with no Wix equivalent.'),
  section('Conditions', conditionRows, 'One page per symptom. The old site had no per-condition content, so nothing redirects in.'),
  section('Services', serviceRows),
  section(
    'Team',
    teamRows,
    noindexCount ? `Pages marked noindex stay reachable but are left out of the sitemap until a real bio exists.` : '',
  ),
  section('Events', eventRows),
  section('Blog posts written for the new site', newPostRows, 'No Wix URL, so no redirect points at them.'),
]

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>persistencechiropractic.com: new vs legacy URL structure (redirect map)</title>
<style>
  body { font: 14px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; max-width: 1120px; margin: 2rem auto; padding: 0 1.5rem; color: #1a1a1a; }
  h1 { font-size: 1.1rem; }
  h2 { font-size: 0.95rem; margin: 2rem 0 0.5rem; }
  small { color: #888; font-weight: normal; }
  table { border-collapse: collapse; width: 100%; margin: 0.4rem 0 0; font-size: 0.82rem; table-layout: fixed; }
  table.summary { max-width: 640px; table-layout: auto; }
  th, td { text-align: left; padding: 4px 10px; border-bottom: 1px solid #eee; vertical-align: top; overflow-wrap: anywhere; }
  th:nth-child(1), td:nth-child(1) { width: 30%; }
  th:nth-child(3), td:nth-child(3) { width: 28%; }
  td.arrow, th:nth-child(2) { width: 1.5rem; }
  td.code, th:nth-child(4) { width: 3rem; }
  table.summary td, table.summary th { width: auto; }
  th { color: #888; font-weight: 600; border-bottom: 1px solid #ccc; }
  td.old { color: #a33; }
  td.isnew { color: #178f4e; }
  td.arrow { color: #bbb; text-align: center; }
  td.note-cell { color: #666; font-size: 0.76rem; }
  code { color: inherit; }
  a { color: #0b57d0; text-decoration: none; }
  a:hover { text-decoration: underline; }
  .code { color: #888; font-size: 0.78rem; white-space: nowrap; }
  .note { color: #888; font-size: 0.78rem; max-width: 820px; margin: 0.2rem 0 0.4rem; }
  .warn { border-left: 3px solid #e8c111; padding: 0.6rem 0 0.6rem 0.9rem; margin: 1.2rem 0; color: #555; font-size: 0.8rem; }
  @media (prefers-color-scheme: dark) {
    body { background: #111; color: #ddd; }
    th, td { border-color: #2a2a2a; } th { border-color: #444; color: #999; }
    small, .note, td.note-cell { color: #888; }
    td.old { color: #e88; } td.isnew { color: #4ecb83; } td.arrow { color: #555; }
    a { color: #7aa7ff; } .warn { color: #aaa; }
  }
</style>
</head>
<body>
<h1>persistencechiropractic.com <small>new vs legacy URL structure and redirects</small></h1>

${summary}

<div class="warn">
<b>Every rule is a literal 301.</b> Set via Next's <code>statusCode</code> rather than the
<code>permanent: true</code> shorthand, which would emit 308. Google consolidates signals the same way
for either, but 301 is what this document promises and what a header audit will show.
</div>

<div class="warn">
<b>The legacy inventory may be incomplete.</b> <code>/big-pharmacy-less-pain-more-gain-with-regular-chiropractic</code>
was live on Wix but absent from its sitemap, and was found only by following a link. Other pages the
sitemap never listed may exist; any found should get a rule in <code>redirects.ts</code>.
</div>

${sections.join('\n\n')}

<div class="warn">
<b>Redirects require a Node or edge host.</b> <code>redirects()</code> is unsupported under
<code>output: 'export'</code>. If the site moves to a pure static export, every rule above must be
regenerated as host-level config (<code>vercel.json</code>, Netlify <code>_redirects</code>, nginx).
</div>

<p class="note">Generated from <code>redirects.ts</code> and the content modules by <code>scripts/redirect-map.mjs</code>.
Do not edit this file by hand; re-run the script.</p>
</body>
</html>
`

writeFileSync('redirect-map.html', html)
console.log(
  `redirect-map.html written: ${sitemapUrls.size} sitemap URLs, ${legacyPageCount + LEGACY_POST_SLUGS.length} legacy URLs, ${dropped} dropped`,
)
if (dropped) {
  console.error(`Legacy pages with no rule and no route: ${orphanPages.join(', ')}`)
  process.exitCode = 1
}
