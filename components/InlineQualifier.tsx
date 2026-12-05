import { conditionBySlugFor } from '@/lib/conditions'
import { serviceBySlugFor } from '@/lib/services'
import { ServiceQualifier } from '@/components/ServiceQualifier'
import { qualifierCopyFrom } from '@/lib/qualifier-copy'
import { shortTitle, type Locale } from '@/lib/i18n'
// MDX has no locale plumbing running through it, so the post passes `locale` as a prop
// (`<InlineQualifier slug="..." locale="zh" />`) and this picks the dictionary statically
// rather than threading `getDictionary` through the whole MDX component registry.
import enDict from '@/dictionaries/en'
import zhDict from '@/dictionaries/zh'
import msDict from '@/dictionaries/ms'

const DICTS = { en: enDict, zh: zhDict, ms: msDict }

/**
 * Drops the sitewide "Is this right for you?" qualifier into the middle of a blog post,
 * fed by the concerns already declared on the condition or service the post links to
 * (`qualifierConcerns` in lib/conditions.ts / lib/services.ts) rather than a fresh list
 * invented per post. One real data source, and a post can't drift from the page it sends
 * readers to.
 *
 * Used from MDX as `<InlineQualifier slug="chiropractic-care" />` — see
 * mdx-components.tsx. Renders nothing if the target carries no qualifierConcerns, so an
 * MDX file referencing a target that hasn't been filled in yet fails quietly, not broken.
 */
export function InlineQualifier({ slug, locale = 'en' }: { slug: string; locale?: Locale }) {
  const condition = conditionBySlugFor(locale, slug)
  const target = condition ?? serviceBySlugFor(locale, slug)
  if (!target?.qualifierConcerns || target.qualifierConcerns.length === 0) return null

  const serviceName = shortTitle(locale, target.title)
  return (
    <ServiceQualifier
      copy={qualifierCopyFrom(DICTS[locale], serviceName, condition ? 'condition' : 'service')}
      concerns={target.qualifierConcerns}
    />
  )
}
