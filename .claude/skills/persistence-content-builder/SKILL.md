---
name: persistence-content-builder
description: "Guided workflow for building new page and blog content directly into the Persistence Chiropractic Next.js repo. Use whenever someone asks to create or improve a blog post, condition page, service page, or other page for persistencechiropractic.com / this repo, or mentions SEO content, page copy, content briefs, or a landing page outline. Walks through a structured requirements interview (client is always Persistence Chiropractic), benchmarks competitors, gets outline approval, then builds the content as real routes/MDX/data in this repo following its conventions, and verifies the build. No .docx output."
---

# Persistence Chiro Page & Content Builder

A guided workflow that gathers requirements, benchmarks competitors, gets outline
approval, then **builds the content straight into this Next.js repo** as real pages. No
Word document. The deliverable is committed source that passes `npm test`, `npm run lint`
and `npm run build`.

This is the Claude Code adaptation of a multi-client skill. The client here is **always
Persistence Chiropractic** — do not ask which client. Use Claude Code tools: `AskUserQuestion`
for the interview, `WebSearch` / `WebFetch` for competitors, and the normal file tools to
build. There is no `ask_user_input_v0`, no `web_fetch` allowlist workaround, and no
`/mnt/skills` docx step — ignore all of those from the original skill.

## Where things live, and where to record what you learn

Three places carry different kinds of truth. Mixing them up is how a future session ends
up trusting stale copy-paste instead of a real source.

- **`AGENTS.md`** — durable, rarely-changing client rules (no "treat", no dashes, one page
  one intent, NAP source of truth). A new hard rule from the client goes here, not in this
  skill.
- **This skill** — the repeatable *how*: the workflow steps below, the SEO/AEO/GEO
  checklist, and any lesson learned from actually building a page that should change how
  the next one gets built (a framing pattern, a schema gotcha, a tooling fix). If something
  would have saved you time had you known it going in, add it to this file before the
  session ends — don't let it live only in a commit message or a chat transcript.
- **Claude's own memory** (outside this repo) — session-spanning context that isn't code:
  what's been decided with the client, what's still blocked, what's already been built this
  month. Useful across sessions, but it's a paraphrase layer, not a source of truth. If it
  belongs in the repo (a rule, a roadmap, a keyword list), put it in the repo instead.

Two repo-root files are the actual roadmap, and neither was referenced anywhere in this
skill until 2026-08-27, which is its own lesson in letting the wrong layer hold the truth:
**`content-schedule.html`** is the Month 1 plan — check it before proposing what to build
next, and reconcile it against what's actually in `lib/posts.ts` / `lib/conditions.ts` /
`lib/services.ts` rather than trusting it blindly (items get built, dropped or merged, and
the schedule file itself is never updated to reflect that). **`kpi-keyword-map.md`** tracks
which target keywords are still open.

## Non-negotiables (read `AGENTS.md` and the memory files first)

These override anything in the generic workflow below. Breaking one fails review.

- **No medical outcome promises.** Never state or imply that chiropractic cures, fixes,
  resolves, or is guaranteed to help a condition. Suggesting a visit is fine; promising an
  outcome is not. Hedge every efficacy statement (`may`, `often`, `tends to`, `aims to`,
  `for most people`, `it depends`). This is a hard client rule and a build gate — see
  `lib/content.test.ts`. Migraine, scoliosis and any neurological/structural claim are
  especially sensitive; follow the honest-refusal style already in `lib/conditions.ts`
  ("No — and we would rather be plain about that").
- **No dashes of any kind in rendered copy** — no hyphens as punctuation, en dashes, or em
  dashes. Rewrite the sentence (comma, conjunction, or split) instead. Compound words like
  "drug-free" are fine.
- **No location pages.** The repo deliberately has none (single clinic; the homepage is the
  Cheras page). If asked for a location page, explain the decision in
  `proposed-site-architecture.md` and redirect to a blog post or condition angle instead.
- **One page, one intent.** No two pages may target the same primary keyword.
  `content.test.ts` enforces it. Check existing `targetKeyword` values before choosing one.
- **British / Malaysian spelling** (mobilisation, personalised, programme).
- **Real per-route metadata, JSON-LD, internal links, one h1** — the templates handle most
  schema automatically; do not hand-roll it.

## Where content lives in this repo

| Page type | Where it goes |
|---|---|
| **Blog post** | `content/blog/<slug>.mdx` (body prose) + an entry in `lib/posts.ts` + wire the import into `lib/post-content.ts`. `linksTo` one condition or service slug. `BlogPosting` schema is auto-emitted by `app/blog/[slug]/page.tsx`. |
| **Condition page** | A typed entry in `lib/conditions.ts` (8 already exist). Renders via `app/conditions/[slug]/page.tsx` with `MedicalWebPage` + `FAQPage` schema. |
| **Service page** | A typed entry in `lib/services.ts` (5 already exist). Renders via `app/services/[slug]/page.tsx`. |
| **Other page** | A new `app/<route>/page.tsx`, following an existing page as the template. |

Blog posts are the most common ask. Conditions and services are largely built already —
prefer *improving* an existing one over adding a near-duplicate.

---

## SEO / CRO / AEO / GEO framework

Established 2026-08-26 after auditing the Gonstead post (`content/blog/gonstead-technique.mdx`)
against a competitor's blog (`kl.mychiro.com.my`) and finding the site's own condition/service
pages already did most of this — blog was the one content type lagging behind its own site.
Apply every box below to a new blog post; retrofitting an old one is a separate, smaller ask,
not a blocker on shipping a new one.

**SEO**
- [ ] Real per-route `title`/`description` via `pageMetadata` (automatic from the `Post` entry).
- [ ] **FAQPage schema.** Author `keyTakeaways` and `faqs` as typed Q&A arrays on the `Post`
  entry in `lib/posts.ts` (same shape as `Condition.keyTakeaways`/`Condition.faqs`), render
  them in the MDX body with `<KeyTakeawayList slug="<post-slug>" />` and
  `<FaqList slug="<post-slug>" />` (see `mdx-components.tsx`) instead of freehand bold-paragraph
  prose. `app/blog/[slug]/page.tsx` emits `pageFaqSchema(post.keyTakeaways, post.faqs)`
  automatically whenever either array is non-empty — writing the structured data is the only
  step; the schema follows for free. Freehand prose Q&A renders fine but is invisible to
  anything reading JSON-LD, which is the gap this closes.
- [ ] One link per post to its `linksTo` target, plus 1–3 more internal links in prose
  (condition ↔ service ↔ another post) — see Step 7.

**CRO**
- [ ] `CtaBand` and the mobile `StickyCta` render automatically on every post — no action
  needed. (Earlier drafts of this skill said posts don't get a CTA band; that's no longer
  true as of 2026-08-26.)
- [ ] **Mid-article qualifier.** If the post's `linksTo` target (a condition or service) has
  `qualifierConcerns` defined, drop `<InlineQualifier slug="<target-slug>" />` into the MDX
  roughly 50–60% through the body — after the reader understands the topic, before the
  closing sections. It reuses the target's own concerns, so there is nothing new to author.
  Skip it if the target has no `qualifierConcerns` yet rather than inventing a one-off list.

**AEO** (answer-engine extraction)
- Answer-first: every H2 opens with the direct answer in the first sentence, then explains.
- Key Takeaways and FAQ are structured data (see SEO above), not prose — that's what makes
  them extractable rather than just readable.
- A comparison, a process, or a spec belongs in a **table** (GFM tables work — `remark-gfm` is
  configured) or a **structured step list** (see `GonsteadStepList` for the pattern: a
  component that reads real data, e.g. `lib/gonstead.ts`, rather than retyping it as prose) —
  not a wall of paragraphs.

**Meta title, H1, H2, H3 — every heading level must carry the keyword, not just the H1.**
An answer engine and a search crawler both work heading-by-heading; a heading that reads
well but names nothing (`"The label"`, `"each"`, `"the terms"`) gives them nothing to match
against the query, even if the paragraph underneath is on-topic. This applies at every
level, not just H2 — the mistake caught 2026-08-27 (see below) was H2-only, but the same
logic holds for the title tag, the H1, and any H3 a page uses:

- **Meta title / `<title>` tag.** For a blog post, `Post.title` does double duty as *both*
  the H1 *and* the `<title>` tag (`app/blog/[slug]/page.tsx` passes `post.title` to
  `pageMetadata` and renders it as the H1 verbatim — there is no separate `metaTitle` field
  the way conditions/services have). One string has to satisfy both jobs: under ~60 chars
  so it doesn't truncate in a SERP, and it has to lead with the primary keyword or keyword
  pair, not bury it. For a **condition or service**, `title` (H1) and `metaTitle` (`<title>`
  tag) are separate fields — keep the primary keyword in both, not just one.
- **H1.** Primary keyword (or, for a comparison post, both halves of the pair) at or near
  the start. This is the one place keyword-first phrasing is unambiguously correct even if
  it reads slightly less elegant — "Dry Needling vs Acupuncture: What's Actually Different"
  beats a cleverer H1 that saves the terms for later in the sentence.
- **H2.** Must name the actual terms, not refer to them abstractly. "Same disc, different
  degree" or "What each mainly works on" reads well but gives an answer engine nothing to
  match against the query — it can't tell from the heading alone what's being compared.
  Caught 2026-08-27 across three posts (`bulging-disc-vs-herniated-disc`,
  `chiropractic-vs-physiotherapy`, `dry-needling-vs-acupuncture`) after leaning too hard on
  the copy-voice R (no repetition) rule and under-weighting this one — the two pull in
  opposite directions, and the fix is keyword-present-but-not-verbatim-repeated, e.g. "Why
  'bulging disc' and 'herniated disc' get used interchangeably," not "Why the terms get
  used interchangeably" and not "Bulging disc vs herniated disc" on every single H2 either.
  Vary the phrasing (a direct question, a restated pairing, a keyword plus a specific
  qualifier) so the terms show up across most H2s without any single heading being a
  verbatim repeat of another.
- **H3.** New posts built via this skill have so far been flat H2-only — no H3 has been
  needed yet. If a section genuinely earns a sub-breakdown (a long comparison split into
  named cases, a multi-part process), the same rule applies: name the specific thing the
  subsection covers, not a generic label like "Overview" or "Details." An H3 that could
  belong under any topic on the internet is a sign the structure should be a table instead
  (see the AEO table/step-list rule above), not a sign the H3 needs a better generic name.
- **Modular headings, every level.** Each heading (H1/H2/H3 alike) should read as a
  self-contained answer to "what is this section about" with no other context — that's what
  makes it independently extractable rather than only meaningful mid-scroll.
- **Don't keyword-stuff.** The goal is the term or term-pair present and identifiable in
  most headings at each level, in natural variants (synonyms, question form, a specific
  qualifier) — not the identical exact-match phrase copy-pasted into every single heading.
  That reads as robotic, trips the copy-voice R (repetition) rule, and is a weaker SEO
  signal than natural variation once past the first one or two occurrences.

**GEO** (what a generative engine cites)
- [ ] **Citations.** Populate `Post.citations` (`{ claim, source, url? }`, 2–4 typically) with
  verifiable facts attributed to a journal, historical record, or regulator — never a
  competitor, never an efficacy promise. Verify the source before citing it (fetch it, don't
  guess a title/author/year); `<References>` renders it automatically. This was the single
  biggest gap the mychiro.com.my audit found: their post named a reviewer and cited seven
  peer-reviewed sources, this site's blog cited none.
- [ ] **Citations stay in References; the copy never narrates research.** User instruction,
  2026-12-01 (see AGENTS.md "No research narration"). No research or evidence H2, no gap-table
  row built on "actual research figures", and no inline "a review found / a trial of / a lab
  study found / the evidence is" in the body, Key Takeaways or FAQ. Write the plain takeaway
  ("many people who slouch have no back pain") and let `Post.citations` carry the source.
  `content.test.ts` ("posts from December 2026 carry no research narration") fails the build
  otherwise. The older lessons below that quote numbers in the copy ("say the small number out
  loud", "Honestly, only a little") predate this rule: for blog posts, the number goes in the
  citation, and the copy states the plain point.
- [ ] **`lastReviewed`.** Leave unset unless a named practitioner has genuinely read the
  post's clinical content. Setting it without a real review is exactly the fabricated-review
  problem `registrationsVerified` (`lib/clinic.ts`) and `Condition.lastReviewed` exist to
  prevent — `<ReviewedBy>` and the `reviewedMedicalWebPage` schema both key off this one
  field, so an honest unset is a silent no-op, not a missing feature. Ask the client to
  review before setting it, same as the eight condition pages.

Any post that ships with `keyTakeaways`/`faqs` structured but no `citations` and no
`lastReviewed` has still closed the SEO and AEO gaps — those two are content-sourcing work
that depends on the clinic, not something to fabricate to complete the checklist.

---

## Workflow

Follow in order. Use `AskUserQuestion` for steps 1–3 and 6; free text for 4–5.

### Step 1: Page type
Ask via `AskUserQuestion`: **Blog post · Condition page · Service page · Other page.**
(Do not offer Location page — see non-negotiables.)

### Step 2: New or improve
Ask whether creating new or improving existing. If improving, **read the existing file/route
in the repo** (and `WebFetch` the live URL if it is already published) before proposing changes.

### Step 3: Intent (multi-select)
`AskUserQuestion` with `multiSelect: true`: **Informational · Comparison · Conversion · Branding.**

### Step 4: Primary keyword (free text)
Ask for the primary keyword(s). Then **check `lib/conditions.ts`, `lib/services.ts` and
`lib/posts.ts` for an existing page already targeting it** — if one exists, flag the
cannibalisation and propose improving that page or picking a distinct long-tail instead.

**Geo-variant "best chiropractor in X" posts cannibalise each other, not just the
homepage.** Checking the new keyword against the homepage's own targets
(`kpi-keyword-map.md`) is not sufficient — that only tells you the new post won't compete
with `/`. `best-chiropractor-cheras.mdx` was built 2026-08-27 as a sibling to
`best-chiropractor-kuala-lumpur.mdx` on that check alone, and it was wrong: this is a
single-location clinic, so a Cheras-scoped buyer's guide and a KL-scoped one on the same
reframe end up with the same title pattern, the same registration/first-visit/red-flag
sections restated near-verbatim, and the same `linksTo` target — different geo-modifier on
what Google reads as the same query intent. It was merged into the KL post the same day
(the Cheras-only material, clinic density and Maluri transit specifics, is now a section
there) rather than kept as a second URL. Before building a second "best chiropractor in
\<neighbourhood>" post, check it against every OTHER post already using this reframe, not
just the homepage — if the differentiating material is a section's worth, it belongs as a
section of the existing post, not a new page.

**A "vs" or comparison keyword may already be answered on a service/condition page, not
just another post — check the DEPTH of what's there before deciding.** A single FAQ
paragraph (e.g. `/services/dry-needling`'s "Is dry needling the same as acupuncture?") is
shallow enough that a full blog post going into genuine additional depth coexists fine —
`gonstead-technique` and `dry-needling-vs-acupuncture` both did this safely. A **dedicated
comparison table or its own H2 section** (e.g. `/services/physiotherapy`'s `.comparison`
block, built specifically to own "chiropractic vs physiotherapy") is a stronger signal —
surface it to the user explicitly before building rather than deciding alone
(`chiropractic-vs-physiotherapy` did this 2026-08-27). If told to proceed, the post must
add genuinely new angles the existing asset doesn't cover and link to it rather than
restate it — do not turn the blog post into a second copy of the same table in prose.

### Step 5: Competitor benchmarking (mandatory)
Never present an outline without it.

**Method reference:** the generic version of this now lives in the `competitor-gap-analysis`
skill (extracted from here 2026-09-03, so the table shapes and guards stop being one client's
private property). What follows is the same method plus this project's specifics; load that skill
when the analysis needs to go deeper or when you want the rules restated.
1. `WebSearch` the primary keyword(s). Prioritise Malaysia/KL results. A search with the
   location set to Malaysia still returns mostly US/UK pages, so **also run a Malaysia-scoped
   query** (`<keyword> Malaysia OR KL OR "Kuala Lumpur"`) and put the local pages in the 8a
   table. Caught 2026-11-02 on `yoga-for-back-pain`: the user asked why the benchmark was all
   overseas, and the local results (the poses local pages recommend, a KL hot yoga studio
   targeting the keyword) changed the outline.
2. `WebFetch` the top 2–3 ranking pages.
3. For each: heading hierarchy (every H2), topics covered, depth/length, unique angles, CTAs.
4. Build a **gap analysis** — what they all miss that we can own.
5. Present a competitor deep-dive before the outline.
6. **Note the answer layer, not just the pages.** Whether an AI Overview, featured snippet
   or People Also Ask appears for the keyword, and what the AI Overview already says. A page
   that only repeats it earns no click, so the gap analysis says what it leaves out. The
   People Also Ask questions are the FAQ's first candidates.
7. **Each language gets its own read.** When the piece ships in Chinese and Malay, search
   each edition's own keyword: those results pages have other competitors and often no AI
   Overview, so the English benchmark does not carry over.
**Never cite or name a competitor in the final content.** Structural analysis only.

**Fact-verification fetches are not competitor analysis.** A session can do several
`WebFetch` calls to confirm individual claims (a stat, a definition, a regulation) and
still not have done Step 5 — that only counts once 2-3 actual ranking pages have been
fetched for their STRUCTURE (heading hierarchy, depth, CTAs, gaps), independent of whether
any fact-checking happened along the way. `bulging-disc-vs-herniated-disc` did the
fact-checking first, presented an outline without the structural pass, and only did it
properly after the user asked directly "did you perform a thorough competitor analysis?"
If in doubt whether Step 5 is actually done, it isn't — do the structural fetches before
presenting 8a/8b, not after being asked.

**If the primary keyword itself implies a ranking** ("best", "top", "#1"), do not build a
ranked listicle. There is no honest way to crown Persistence Chiropractic "best" without
either fabricating a claim or naming and ranking real competitors, both forbidden by the
non-negotiables above. Reframe the angle as a buyer's guide instead: teach the reader what
to actually verify in any clinic (registration, assessment process, red flags), so the piece
is genuinely useful and the clinic passes its own criteria without the post ever asserting
superiority. `content/blog/best-chiropractor-kuala-lumpur.mdx` is the worked example.
Surface this reframing at the outline stage (Step 8c), not after a listicle outline has
already been proposed or approved.

### Step 6: CTA (fixed for this client)
No client table. Persistence uses two conversion paths, both from `lib/clinic.ts`:
- **Booking:** `clinic.bookingUrl` (SweetPew).
- **WhatsApp:** `clinic.whatsappUrl` (wa.link) for static links, or a `wa.me` link with the
  clinic number for a prefilled message (see `components/PartnerEnquiry.tsx` for the pattern).
Every template (condition/service/other/**blog post**) gets a `<CtaBand>` and, on blog posts,
a mobile `<StickyCta>` too — both render automatically from `app/blog/[slug]/page.tsx`, no
authoring needed. A blog post also links once, with descriptive anchor text, to the condition
or service page named in its `linksTo`. See the SEO/CRO/AEO/GEO framework above for the
optional mid-article `<InlineQualifier>` — the strongest CRO lever available on a post.

### Step 7: Internal links (from this repo, not a sitemap)
Do **not** fetch an external sitemap. Read the repo's own content and pick 2–4 topically
relevant internal targets:
- Conditions: `lib/conditions.ts` (slugs → `/conditions/<slug>`)
- Services: `lib/services.ts` (slugs → `/services/<slug>`)
- Published posts: `lib/posts.ts` (`/blog/<slug>`)
- Static routes: `lib/routes.ts`
Weave them in as natural, descriptive anchor text. A blog post must link to its `linksTo`
target at minimum. Prefer linking a condition to the service that treats it and vice versa,
matching the `related` / `treatedBy` / `treats` conventions already in the data.

### Step 8: Outline for approval
Present, in order:
- **8a. Competitor deep-dive** — one row per competitor, in exactly this table shape:

  ```
  | Source | Words | Structure | Strengths | Weaknesses |
  |---|---|---|---|---|
  | <name (+ rank if known)> | ~N | key H2s / sections | ... | ... |
  ```

- **8b. Gap analysis table** — one row per content element, a column per competitor plus a
  final "Us" column, in exactly this shape. Use ✅ / ❌ / ⚠️ (partial). Every row justifies a
  section in the outline, and the "Us" column should surface at least one element every
  competitor misses that we can own:

  ```
  | Element | Comp A | Comp B | Comp C | Us |
  |---|---|---|---|---|
  | <content element> | ✅/❌/⚠️ | ... | ... | ✅ |
  ```
- **8c. Proposed outline** — title tag (<60 chars, primary keyword up front), meta
  description (<160), H1 (keyword at or near the start), answer-first intro, Key Takeaways
  (5 structured Q&A, `<KeyTakeawayList>`), 5–6 H2 sections, FAQ (5 structured Q&A,
  `<FaqList>`), conclusion, and the list of internal links with their anchor text. Note
  where a mid-article `<InlineQualifier>` and any citations will go. **Check every H2
  against the meta title/H1/H2/H3 keyword rules above before presenting the outline** — a
  heading like "What each mainly works on" should be caught and fixed at this stage, not
  after the post ships.
- **SEO summary table** — SEO Title · Meta Description · URL Slug (clean, lowercase, hyphen-separated) · Primary Keyword.
Get explicit approval before building.

### Step 9: Build it into the repo (no docx)
Write the content as real source following the table in "Where content lives", the
SEO/CRO/AEO/GEO framework above, the body-structure notes below, and every non-negotiable.
Then:

1. For a **blog post**: create `content/blog/<slug>.mdx`, add the `lib/posts.ts` entry
   (`slug`, `title`, `description`, `datePublished`, `author`, `linksTo`, `draft: false`,
   plus `keyTakeaways`/`faqs`/`citations`/`heroImage` per the framework above), and add the
   import + `postBodies` mapping in `lib/post-content.ts`. Keep the slug byte-stable if it
   maps to a legacy Wix URL. Reference the structured data from the MDX body with
   `<KeyTakeawayList slug="..." />` / `<FaqList slug="..." />`, not retyped prose.
2. For a **condition/service**: add the typed entry with all required fields (including
   `redFlags` for conditions, `faqs`, `related`/`treatedBy`/`treats`, unique `targetKeyword`).
3. **Verify before declaring done:** `npm test` (includes the promissory-claims guard, the
   no-duplicate-keyword check, and — for posts — the same guard over `keyTakeaways`/`faqs`/
   `citations`), `npm run lint`, `npm run build`. All must pass. If the claims guard trips,
   fix the copy, do not weaken the guard.
4. Do not commit or push unless asked; report what changed and the verification results.

**Body structure** (see the SEO/CRO/AEO/GEO framework above for the full checklist,
including the meta title/H1/H2/H3 keyword rules — check headings against that section
before calling a draft finished, not just the body prose):
- Answer-first: every H2 opens with the direct answer in the first sentence, then explains.
- Key Takeaways (`<KeyTakeawayList>`) near the top, FAQ (`<FaqList>`) near the end — both
  5 items is a reasonable default, more is fine if the topic genuinely supports it.
- Primary keyword in the first paragraph and Key Takeaways too, not just the headings.

**Hero image:** `Post.heroImage` is optional, and it is now the *only* field to set — the
blog index thumbnail, the homepage's "latest posts" teaser, and the article page's own hero
all read `post.heroImage` directly (unified 2026-08-27). There used to be a second,
easy-to-forget `postImages` map in `lib/home.ts` that fed only the index and homepage; it is
why `gonstead-technique` carried a hero photo for weeks with no thumbnail anywhere else.
Don't reintroduce a second place to declare a post's image. Prefer reusing an existing real
clinic photo (`public/img/*.webp`) over commissioning or sourcing new imagery. A licensed
stock photo is acceptable only with the user's explicit sign-off *for that specific image* —
this site's established convention is real clinic/practitioner photography only (see
DESIGN.md's anti-reference), so treat stock as the exception, credit the photographer in a
code comment next to the entry, and confirm the license explicitly (Unsplash License or
equivalent, verify by fetching the actual photo page — don't assume).

**Citations (2–4 typical, only verifiable facts):** see the GEO section of the framework
above — this now means populating `Post.citations`, not writing a References list into the
MDX prose.

**Tone:** blog posts are warm and conversational, plain English, explain any medical term in
brackets. Condition/service/other pages are confident, professional, still human — match the
existing house voice in `lib/conditions.ts`.

**Word count:** ~1,500–1,800 words for a published blog post; fact density over length.

### Step 10: Fresh review (before reporting done)
`npm test` proves the page is well formed and free of banned words, not that it is right.
The session that built the page is the worst judge of that: it remembers what it meant to
write, not what rendered. Start a subagent that has only the approved outline (8a to 8c)
and the built page (`npm run build && npm start`, then the route). Not this conversation.

It reads the rendered page, every language edition, and checks:

1. Every H2 opens with its direct answer; the primary keyword is in the first paragraph.
2. Key Takeaways and FAQ are present, and the FAQ answers real People Also Ask questions
   where Step 5 found any.
3. Every factual claim is in `citations` or is a clinic fact from `lib/clinic.ts`. Every
   efficacy line is hedged; nothing promises an outcome. The copy never narrates research
   ("a study found", "in a trial of", trial counts, "the evidence is"): flag any such line,
   including in the takeaways and FAQ, and give the plain rewrite.
4. No "treat" family in rendered copy outside the two carve-outs, and no dashes as
   punctuation. The guards catch most of this; the reviewer reads for what they miss.
5. It covers every gap row the 8b table marked ✅ for "Us", and no competitor is named.
6. The CTA, `linksTo` link and 2 to 4 internal links are there, with descriptive anchors.
7. Where the page exists in more than one language, each edition has the same blocks as the
   English: every table, Key Takeaway, FAQ and image. Compare block by block. A dropped
   block raises no error and only shows on the page.

It returns defects, each naming the section, what is wrong and the fix. "Make it more
engaging" is not a defect. "Section 3: the 80% figure has no citation. Add it to
`citations` or cut it" is. Fix only the sections it names, review those again, **two rounds
at most**, and put anything still open in the report under **Open** for the user.

---

## Lessons from built pages

**Read the SERP's composition, not just its rankings (learned 2026-09-03, `/services/sports-massage`).**
Step 5 asks for the top 2-3 ranking pages. Also look at what KIND of business holds the rest
of page one. For `sports massage kl`, positions 1, 4, 7 and 9 were spas, reflexology and a
TripAdvisor listing, and only three were clinics. That mix is itself the gap: the searcher does
not know whether they want a spa or a clinician, no page on the SERP tells them, and a
`comparison` block answering it became the page's whole differentiator. A SERP split across two
business types is an opportunity; a SERP full of near-identical competitors is a warning.

**Name the competitor advantage you cannot match, out loud, at 8b (same page).**
All three ranking clinics named their therapists with photos and credentials, and this clinic
cannot while the physiotherapists are within probation. The honest move was a ❌ in the gap
table plus an FAQ answering "who carries this out" with the profession and its registration
instead of a name. Quietly omitting the row would have shipped a page with a hole in it that
nobody had decided how to fill.

**A service page is not a blog post.** Steps referencing `<KeyTakeawayList>`, `<FaqList>`,
`<InlineQualifier>` and MDX bodies do not apply. The service template already renders outcomes,
a qualifier, a comparison table, a fit check, an FAQ and the CTA band from the typed entry, so
"the outline" is really a map of which template blocks get filled with what. Present it that
way rather than as a list of freehand H2s that the template will never render.

**A modifier keyword pair is rarely two pages. Check whether the modifier is MARKED (learned 2026-09-08, `/female-chiropractor`).**
Asked to build both a female and a male chiropractor page as a cheap bet on future demand.
Volume was 0 on both in Ubersuggest MY, which proves nothing here (see OPEN-ITEMS item 4), so the
zeros were not the argument. The argument was linguistic: "female chiropractor" is a **marked**
term, meaning people add the modifier to signal a departure from an assumed default, while "male
chiropractor" is **unmarked**, so nobody types it. The SERP confirmed it, and reading it was what
settled the decision: the Malaysian results for `male chiropractor` carried no clinic page at all,
just Shutterstock, Adobe Stock, a Lahore doctor directory and a Canadian trade association. A
competitor's single *female* page already ranked position 13 for the *male* query, which is direct
evidence one page absorbs both strings. Ranking first for a string nobody types is not a cheap
bet, it is a page that stays worth nothing when the demand it was betting on arrives, because that
demand has no mirror on the unmarked side.
Before proposing a page per side of any modifier pair (gender, age, language, "near me" vs
plain), search the unmarked side and look at what business type holds the SERP. If it is stock
photography and foreign directories, there is one page to build, not two.

**When the gap you can own is a constraint you cannot fix, say the constraint out loud in the copy (same page).**
The roster is one female chiropractor to two male, against a competitor fielding four women. The
page could not out-promise them, so it does the opposite and states the ratio in the second
paragraph. That sentence is the page: it is the only thing on that SERP a visitor cannot get
elsewhere, and it converts the weakness into the reason to trust the rest. Naming a limitation
plainly is usually stronger copy than routing around it, and it is the only version that survives
contact with the front desk.

**A timetable is a price-list shape, not a new component (learned 2026-09-12, `/services/yoga-classes`).**
Two flyers arrived: a class schedule and a price list. The instinct was a schedule component.
The existing `priceList` block already takes `value` rows for the one figure that is not a
number, so "Saturday, 4:00pm" with a note "Alternates weekly with Chair Yoga" sits as a third
group under the fees, the hero button jumps to it, and `/offers` picks the page up in "also
priced" with no edit. Before building a block for a new content shape, check whether an existing
typed block has a string-valued row that carries it honestly.

**Cite the finding the source actually makes, not the one the page would like (same page).**
The first draft of the Cochrane citation read "small improvements at three and six months". The
abstract, once fetched, says "small and clinically unimportant". The corrected FAQ opens "Honestly,
only a little" and that sentence is now the most trustworthy thing on the page. Publisher pages
(Cochrane, BJSM, PubMed) block plain fetches; Europe PMC's REST endpoint returns the abstract and
the full text as JSON or XML and is the reliable way to verify a citation from here.

**Do not name the practitioner section's profession by default (same page).**
A yoga class is the first service where the delivering practitioner is neither a chiropractor
nor a physiotherapist and is not named on the client's material at all. `practitionersWithheld`
covered it, but the page had to answer "who teaches this" somewhere, so the FAQ says plainly that
the profile is not published yet and to ask on WhatsApp. When a service arrives with no named
deliverer, the honest FAQ answer is the placeholder, not a guessed role.

**A refresh starts from GSC's page-level queries, not from the schedule's keyword (learned 2026-10-01, slipped disc / neck pain / migraine).**
`content-schedule.md`, `kpi-keyword-map.md` and the page's own `targetKeyword` named three
different keywords for the same page, and one of them measured 0/mo. Pull GSC queries filtered
to the page URL before choosing: the slipped disc page was already earning impressions at
positions 15 to 20 for a whole cluster of disc variants (bulging, prolapsed, protruded) that
its title never named, and the migraine page ranked for "cervicogenic headache", not "migraine".
Those queries are the cheapest wins a refresh has, and they decide what the title and new
sections should say. An informational keyword on the schedule ("slipped disc remedy") belongs
to a blog post, not to the condition page the schedule attached it to.

**Condition pages now take a `comparison` table and FAQ `links` (same refresh).**
The condition template had no table block and no in-answer links. `Condition.comparison`
reuses the service `ComparisonTable` (now two to four columns, type in `lib/comparison.ts`),
and a column `href` is how a "telling them apart" table carries links to sibling conditions.
`faqs[].links` works exactly as on services, and may point at a published blog post.
Editing clinical copy on a page with `lastReviewed` set makes that date a claim about copy
the reviewer has not read: list the clinical changes for the client and move the date only
once they confirm.

**Citation strings are copy too: paraphrase any source title containing "treat" (learned 2026-10-19, `chiropractic-vs-massage`).**
The no-"treat" test walks every string on a post or condition, including `citations[].source` and
`.claim`, and only exempts negation sentences. Real titles trip it ("…for the treatment of chronic
low back pain", NICE's "treatment package"). Describe the paper instead ("systematic review of
spinal manipulative therapy for chronic low back pain, BMJ"), keep the DOI or URL exact.

**A "this vs that" picture needs real labels: use `<PostFigurePair>` (same post).** A two-panel AI
illustration with no labels read as random to the user, and labels baked into an AI image come
out garbled ("LEFT", "RIGHT"). `components/PostFigurePair.tsx` takes two square 640px images, each
with a `label` and a one-line `caption` rendered as real text. Crop a two-panel render into two
squares, padding with the image's own edge pixels (numpy `mode='edge'`), not a flat colour, or a
visible seam appears. After replacing an image under the same filename, delete
`.next/cache/images` before checking the preview, or next/image serves the old crop.

**Prices on a page or post: bundles only (same post).** `lib/pricing.ts` records the client's
2026-09-03 instruction that standalone prices are never published, only bundle cards. A cost FAQ
quotes bundle totals and links `/offers`; it never states a single-session price, even one that
appears as a line inside a bundle.

**Re-measure a "no data" keyword before building, and try the clinical variant (same batch).**
October's schedule said stenosis, spondylolisthesis, carpal tunnel and frozen shoulder had no
Malaysian data. On 2026-10-19 "carpal tunnel syndrome" measured 18,100/mo, and the others had
demand under variants ("lumbar spinal stenosis" 480, "adhesive capsulitis" 720, "frozen shoulder
and treatment" 1,000). Bare head terms often read 0 while Google files the volume under a variant.

**A ranking case report is not automatically a citation (learned 2026-10-26, `neck-hump`).**
Position 6 for "neck hump" was a chiropractic case report titled "Remission of Dowager's hump by
manipulative correction". It is one patient, and citing "remission" puts an outcome claim on the
page. A randomised trial with a small honest effect (SHEAF, about 3 degrees in six months) is the
stronger and safer source. Prefer it, and say the small number out loud.

**Post FAQs cannot carry links (same post).** `Post.faqs` is `{ q, a }` only, unlike condition and
service FAQs. To point an older post's FAQ at a new post, add a sentence with a link to the older
post's body near the related section instead.

**Cheapest image model: Higgsfield Z Image, good for scenes, poor for exercise poses (learned 2026-11-08, pc045/pc021/pc048/pc027/pc057).**
At 0.15 credits an image, Z Image matches the flat house style well enough for heroes, cause
illustrations and back-view body maps with a golden glow. It repeatedly failed specific exercise
positions: a sideways neck tilt (four tries), a prone Y raise (three) and a figure-4 stretch (two,
one with two heads). When a pose fails twice, ship that step as text only rather than publish a
picture that shows the wrong movement. Generate two variants per subject in one batch and pick;
the batch rate limits at about ten jobs, so a 12-job batch loses a couple. Check every image before
using it and write the alt text to what is actually drawn, not to the prompt.

**Merging a legacy post into a page: use `MERGED_POSTS` (learned 2026-11-09, pc054).**
GSC showed the legacy first-visit post collecting the "first chiropractic visit" queries at
positions 60 to 99 while /what-to-expect got only brand searches. Folding it in meant: the post
stays in `lib/posts.ts` as `draft: true` with a `holdReason` (the legacy index test needs the
entry), its slug goes in `MERGED_POSTS` in `redirects.ts` (which 301s BOTH `/post/<slug>` and
`/blog/<slug>` to the page, ahead of the wildcard), the MDX and its `post-content.ts` import are
deleted, and any internal link to `/blog/<slug>` is repointed. Check page-level GSC queries on
both URLs before deciding a page and a post coexist.

**Refreshing a legacy post: the guards will not catch you (same batch).** `content.test.ts`
skips the 14 `LEGACY_POST_SLUGS` in its promissory-claims and banned-word sweeps, so a rewritten
legacy post ships with whatever you wrote. Run the `treat` and dash greps by hand on the MDX and
the `posts.ts` entry. A legacy post written under a practitioner's name and then rewritten
should move to the clinic byline until that person reviews it, and an in-body "Author:" line
goes with the old copy.

## Quick reference
- Client: **Persistence Chiropractic** (single clinic, Cheras/Maluri, KL). NAP + CTAs: `lib/clinic.ts`.
- Booking: SweetPew (`clinic.bookingUrl`). WhatsApp: `clinic.whatsappUrl`.
- Blog target keywords still open (deferred cycle): tit tar, muscle knots, trigger points,
  slipped disc remedy, office workers' back pain — see `kpi-keyword-map.md`. ("best
  chiropractors KL" shipped 2026-08-26 as `best-chiropractor-kuala-lumpur`.)
- Hard gates live in `lib/content.test.ts`. Read `AGENTS.md` and the two memory files
  (no-medical-outcome-promises, persistence-chiro-content-plan) before writing.

**The no-dash rule is about punctuation, not compound hyphens (learned 2026-12-01, `kinesiology-tape`).**
Writing to avoid dashes, the first draft also dropped real hyphens: "short term relief", "heat
activated glue", "hands on work", "at follow up". The fresh review caught them as errors. A
compound modifier before a noun keeps its hyphen (short-term relief, long-term steroid
medicine, hands-on work); only a dash used as punctuation is banned. Grep the draft for
`short term|long term|hands on|follow up` before running the gates.

**Kill the old review server before Step 10 (learned 2026-12-01, `yoga-for-stress`).**
A `next start` left running from the previous post kept serving the build from before the new
route existed, so the reviewer saw the not-found fallback: the homepage's title, a homepage
canonical and `noindex`. It read as a metadata bug and cost a debugging round. Before starting
the review server, run `lsof -ti tcp:<port> | xargs kill` (one port per call; macOS `lsof`
rejects two `tcp:` arguments), then confirm the new page's `<title>` with curl before handing
the URL to the reviewer.

**A post's figures must be one set: same character, same style (learned 2026-12-01, `yoga-for-stress`).**
Reusing figures from four older posts gave one page an older woman on a wooden chair, a man on a
stool, a woman on all fours and a man in child's pose. The user called it inconsistent. Make a
fresh set instead: generate one master image with Nano Banana 2 (`nano_banana_flash`), passing an
existing house illustration (e.g. `chair-yoga-side-stretch.webp`) as `--image` for style, then
generate every other pose with the master as `--image` and a prompt that repeats the character
(face, hair, clothes). About 1 in 3 poses needs a second try; check arrows point the right way
and that one wall and one chair stay one wall and one chair.

**Check an arrow against the way the figure faces, not the way you expect (learned 2026-12-01, `do-posture-correctors-work`).**
The chin tuck render had the man facing left with the arrow pointing left: the chin moving
forward, the opposite of the exercise. It passed my own check because I assumed he faced right;
the fresh reviewer caught it. A wrong arrow can be flipped in place with PIL rather than
regenerated: take the arrow's own pixels (bluish and different from the row's background), paint
that area with the background colour sampled from the same row, and redraw the pixels mirrored
about the arrow's centre. Keep the box clear of the face, or the chin edge gets copied too. When
the drawn pose is a valid variant of the exercise (the doorway stretch with elbows slightly
higher), changing the instructions and alt to match is fine; when it shows the wrong movement,
fix the picture.

**A wide table with sentences in the cells fails on a phone; use cards or a diagram (learned 2026-12-01, `knee-pain-exercises`).**
The "where it hurts" table (four columns, a sentence in every cell) squeezed into tall, narrow
columns on mobile, and the user called it unreadable and not scannable. It became
`components/KneePainMap.tsx`: an SVG map with numbered spots that link to one card per area.
Each card has labelled rows and "Start with" chips linking to exercise anchors (a
`<span id="ex-..." className="block scroll-mt-28" />` before each exercise in the MDX). It is
a server component with plain anchor links, so it has no JS and every word is in the HTML. Keep
tables for short comparisons (a few words per cell, at most three columns). Flag anything
denser at outline stage. Then the user rejected the first version's look as well: bordered
rounded cards, outlined pill chips and tracked uppercase labels read as a stock AI pattern. The
shipped version is an editorial index instead. Each row has a large soft-slate numeral matching the
map, a `border-t border-line` hairline between rows (the site's own segment separator), sentence-case
labels in a two-column `dl` on wider screens, plain arrow links for the exercises, and a
`target:bg-brand-aqua` wash on the row a map spot jumps to. Reach for that before any boxed card. The
user then found plain arrow links too subtle to read as buttons. Links that lead somewhere
are now white tap tiles on the cream row: the exercise's own illustration as a 48px thumbnail
(per-image `transformOrigin` and zoom so the figure fills it), the name, a "See how" line and a
chevron. They use tonal depth, not borders or pills. Two gotchas from the build:
- An SVG with `role="img"` hides its child links from screen readers, so use `role="group"`.
- The global link underline reaches SVG `<text>` inside `<a>`; set `textDecoration: 'none'`.

Check the result at phone width with headless Chrome. Use `--window-size=520,<height>`,
because headless clips layouts narrower than about 500px.

**Use `<EditorialIndex>` and `<TapTiles>` for lists of options and routines (learned 2026-12-01, all five December 1 posts).**
After the knee post, the user asked for its look on every new post. `components/EditorialIndex.tsx`
holds it as two MDX components:
- `<EditorialIndex items={[{ title, subtitle?, rows?: [{label, value}], points?, tiles?, marker?, id? }]} />`
  makes numbered rows on hairlines. Use it for types, options, areas, Q&A lists and a numbered
  process. It replaces any table whose cells hold sentences.
- `<TapTiles items={[{ href, label, note?, img?, focus?: [x, y, zoom] }]} />` makes thumbnail tap
  targets. Put one at the top of every exercise routine, linking to
  `<span id="..." className="block scroll-mt-28" />` anchors before each step.

Keep a real table only for short comparisons, such as a weekly plan or a pain scale. Data passed as
MDX props sits inside the content guards. Data hardcoded in a component (KneePainMap's areas) does
not, so grep it by hand.

**Reusing a figure from another post: check that its props suit the new context (learned 2026-12-02, `beginner-yoga-poses`).**
Reusing the yoga-for-stress figures kept the character consistent, but its side stretch sits on a
wheeled office chair, which suits the desk routine it was drawn for. In a beginner class post where
every other chair is a wooden folding chair and the copy says "a sturdy chair", the reviewer flagged
it as a poor model. Regenerate from the same master with the right prop, under a new filename, so
the older post keeps its own image. Also, one source can back two citations (the WHO 2020
guideline did here). `References` now keys by claim, not source; before that fix, a shared source
raised a duplicate-key error.

**State only confirmed facts about the clinic's own classes (same post).** OPEN-ITEMS item 11 says
the class length and the instructor are not confirmed. The first draft of this post was fine on
both, but the reviewer still caught "unhurried", "rest whenever you need" and "pay on the day" as
claims nobody had confirmed. yoga-for-stress had already shipped "About an hour", which was fixed
here. Before writing about classes, list the confirmed facts in the reviewer's outline file. The
yoga page's own wording is a safe source.

**Blog editions in Chinese and Malay (learned 2026-12-05, the six December posts).**
The blog was English-only until this batch; AGENTS.md "Blog editions" now records the plumbing. What
to know when building the next one:
- *Keyword research.* Ubersuggest `match_keywords` and `keyword_suggestions` return nothing for Chinese
  seeds in Malaysia. Probe candidates one at a time with `keyword_overview` (language `zh` or `ms`,
  locId 2458). Malay searchers often use the English product word ("kinesiology tape" 4,400,
  "posture corrector" 590), so measure the English term with `language: 'ms'` before inventing a
  Malay one ("pita kinesiologi" 10). Check each edition's keyword against that language's
  `targetKeyword`s: 正骨 (1,600) belonged to /zh/services/chiropractic-care, so the zh "what is
  chiropractic" edition took the question form 整骨是什么 instead.
- *Answer layer.* Neither Firecrawl nor Ubersuggest could show AI Overview or People Also Ask text
  for zh/ms results; say so at 8a rather than present English PAA as theirs.
- *Word guards in other languages are crude.* The zh research-narration regex bans 研究, 试验, 证据
  and friends in any sense, and first banned 学者, which sits inside 初学者 (beginner); it now has a
  lookbehind. Malay writers avoided "pasti" entirely, even "pastikan".
- *Parallel writers.* One agent per post wrote both editions, touching only its two MDX files plus an
  entry literal in the scratchpad; the merge into lib/posts.zh.ts, lib/posts.ms.ts and
  lib/post-content.ts stayed with the main session. A shared brief file kept the rules identical.
  Fix one vocabulary list up front (肌肉贴, 脊椎矫正, exercise names) or the posts drift apart.
- *Links.* An edition can only link to pages live in its language. The English posts' links to
  other English-only posts were dropped or swapped for a zh/ms condition page.
- *Copy inside components* (KneePainMap) sits outside the content guards: grep it by hand.
