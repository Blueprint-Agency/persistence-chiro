# SEO playbook: Persistence Chiro

This client's facts, overrides and open gaps against the agency playbook,
`docs/seo-playbook.md`. That file is a managed copy: don't edit it here. This one belongs to this
repo: edit it here, and the installer never overwrites it.

Precedence: the law and the client's written instructions come first, then this file and the
repo's own rule docs, then the playbook.

Last checked: 2026-12-07

## Client facts

| | |
|---|---|
| Site | persistencechiropractic.com |
| Languages | English by default, Chinese and Bahasa Malaysia (`AGENTS.md`, "Multilingual") |
| Conversion | WhatsApp: every CTA button opens a chat. SweetPew survives only as the "Book Now" nav link. CTAs are links; there is no booking logic in the repo |
| Who stands behind the content | Dr. Valerie Na (founder), Dr. Kee Shan, Dr. Rynn Hoh. `lastReviewed` is set only after one of them has actually read the clinical content |
| Regulator and banned claims | Healthcare advertising. Client-banned word: "treat" and "treatment" in any published copy, with zh/ms equivalents (`AGENTS.md`, Non-negotiables) |
| AI training crawlers | No decision recorded. The live robots.txt on 2026-12-07 allows everything (`User-Agent: *`). Record the decision here |
| Schedule file | `content-schedule.md` |

## Where this repo's detailed rules live

- `AGENTS.md`: the client, non-negotiables, the multilingual rules and the copy voice.
- `.claude/skills/persistence-content-builder/SKILL.md`: the page workflow and the SEO, CRO,
  AEO and GEO checklist. It is the source of the playbook's heading and citation rules.
- `seo-strategy.md`: keyword targets. Partly superseded by Search Console: read its banners.
- `proposed-site-architecture.md`: the URL map and the schema for each template.
- `OPEN-ITEMS.md`: work blocked on the client.
- `content.test.ts`: enforces the no-research-narration rule.

## Overrides

- **Citations stay in References.** The copy never narrates research: no "a study found" in the
  body, Key Takeaways or FAQ (client instruction, 2026-12-01). Playbook section 4.6 allows this
  through "follow the repo's house style". Sources go in `Post.citations`.
- **"Treat" and "treatment" are banned in rendered copy**, with two carve-outs: disclaimers, and
  `targetKeyword` fields (client, 2026-08-01).
- **The homepage is the Cheras page.** Don't build `/areas/cheras`.
- **Don't remove "Maluri" from the title on impression data alone** (`seo-strategy.md`,
  2026-08-21): Search Console can't see assistant queries.
- `llms.txt` exists, generated from `lib/clinic.ts`. It can stay under the playbook's rule,
  because it is generated from the site's own data.
- `FAQPage` markup is emitted from `keyTakeaways` and `faqs`, which mirror the visible blocks.
  This is allowed.

## Open gaps against the playbook

Checked against `origin/main` on 2026-12-07.

- `app/robots.ts` doesn't name the AI retrieval agents in their own allow group. They are
  allowed through `*` today, so this is a Should.
- Confirm, outside the repo: the GA4 AI assistants channel group, Bing Webmaster Tools with
  IndexNow, and the monthly AI prompt log.
- Google Business Profile review flow and citations (`seo-strategy.md` Phase 2): confirm their
  status. Search Console shows most clicks may resolve to the Business Profile.
