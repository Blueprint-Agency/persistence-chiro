import type { Locale } from './i18n.ts'
import { postsZh } from './posts.zh.ts'
import { postsMs } from './posts.ms.ts'

/**
 * Blog index.
 *
 * Titles, authors and dates below are the REAL values extracted from the live Wix site —
 * not paraphrases. Bodies live in `content/blog/<slug>.mdx`, also verbatim.
 * `app/blog/[slug]/page.tsx` renders them; metadata lives only here, so title and
 * description can't drift between the index and the page.
 *
 * ⚠️ `slug` must match the legacy Wix slug byte-for-byte. `redirects.ts` sends
 * /post/:slug -> /blog/:slug as one wildcard rule; a renamed slug 301s a crawler
 * straight into a 404 and throws away that post's history. `content.test.ts` enforces it.
 */

export type Post = {
  slug: string
  title: string
  description: string
  /** ISO date — the original Wix publish date, not the migration date. */
  datePublished: string
  author: string
  /** Condition or modality slug this post links to. One each, per the linking rules. */
  linksTo: string
  /**
   * True = excluded from routes, sitemap and index. Used for posts whose body needs
   * editorial work before republication, not for missing content.
   */
  draft: boolean
  /** Why this post is still held back. Empty when draft is false. */
  holdReason?: string
  /**
   * Optional hero photograph, rendered beside the title on the article page and on the
   * blog index's featured slot. Most posts carry none: this clinic's photography is of
   * this clinic, not stock filler (see DESIGN.md), and there is no dedicated shoot for
   * most topics. When one is set from a licensed stock source rather than the clinic's
   * own photography, say so in a comment next to the entry — same discipline as crediting
   * the Unsplash photo behind `blog-gonstead-hero.webp`.
   */
  heroImage?: { src: string; alt: string }
  /**
   * Structured Q&A, matching `Condition.keyTakeaways` / `Condition.faqs`. Rendered inline in
   * the MDX body via `<KeyTakeawayList slug="..." />` / `<FaqList slug="..." />`
   * (mdx-components.tsx) and fed into `pageFaqSchema` for FAQPage structured data — one
   * array serves both, so the rendered page and the schema can never drift apart the way
   * they would if the FAQ were retyped as freehand MDX prose.
   *
   * Optional: legacy posts keep their Q&A as plain MDX paragraphs rather than being
   * retrofitted, so a post with neither field simply emits no FAQPage schema.
   */
  keyTakeaways?: { q: string; a: string }[]
  faqs?: { q: string; a: string }[]
  /**
   * Verifiable, cautiously worded facts attributed to a journal, historical record or
   * regulator, matching `Condition.citations` / `Service.citations`. Never a competitor,
   * never an efficacy promise. Renders via `<References>` on the article page.
   */
  citations?: { claim: string; source: string; url?: string }[]
  /**
   * ISO date the clinical content was ACTUALLY reviewed by the practitioner (always Valerie
   * Na — see `reviewer` in components/service.tsx). Same contract as `Condition.lastReviewed`
   * / `Service.lastReviewed`: unset means no claim is made, which is the correct state until
   * the clinic confirms a review actually happened. DO NOT set this to make the byline
   * appear.
   */
  lastReviewed?: string
  /**
   * ISO date the post's content was last substantially rewritten or extended. Feeds the
   * sitemap `lastmod`, `BlogPosting.dateModified`, `article:modified_time` and the "Updated"
   * line on the page. Set it only when the copy genuinely changed (a refresh, a new section),
   * never for a typo fix or a build, for the same reason sitemap.ts refuses `new Date()`.
   * Unset means the post is as first published.
   */
  dateModified?: string
}

export const posts: Post[] = [
  {
    // Published 1 January 2027; review pending.
    slug: 'yoga-for-posture',
    title: 'Yoga for Posture: 5 Poses Matched to How You Sit',
    description:
      'Yoga for posture that builds strength to stay upright: five poses matched to rounded shoulders, a stiff back or a swayed stance, plus a 10-minute routine.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'yoga-classes',
    heroImage: {
      src: '/img/beginner-yoga-mountain.webp',
      alt: 'Illustration of a woman standing upright in mountain pose on a yoga mat with relaxed shoulders',
    },
    keyTakeaways: [
      {
        q: 'Can yoga improve your posture?',
        a: 'It can. Yoga builds the strength and stamina to stay upright and loosens a stiff upper back. Expect gradual, modest change over a few months.',
      },
      {
        q: 'Which yoga poses are best for posture?',
        a: 'Mountain pose, shoulder blade squeeze, cat-cow, baby locust and warrior 2. Choose by habit: upper back work for rounded shoulders, hip work if you sway or lean.',
      },
      {
        q: 'How often should I do yoga for posture?',
        a: 'Three times a week for about ten minutes, plus short resets during the working day.',
      },
      {
        q: 'Can I do yoga for posture at my desk?',
        a: 'Yes. The shoulder blade squeeze and a tall seated version of mountain pose both work on an office chair.',
      },
    ],
    faqs: [
      {
        q: 'How long does it take for yoga to improve posture?',
        a: 'You may feel taller straight after a session, but that fades. Lasting change takes a few months of regular practice, because muscles need time to build stamina.',
      },
      {
        q: 'Can yoga straighten rounded shoulders?',
        a: 'If the rounding comes from habit and weak upper back muscles, yoga can help bring your shoulders back more easily. If they stay rounded even when you lie flat on the floor, have them assessed.',
      },
      {
        q: 'Is yoga or Pilates better for posture?',
        a: 'Both can help. Pilates focuses more on core control, and yoga more on the whole body and breathing. The one you turn up for will do more for you.',
      },
      {
        q: 'Should I pull my shoulders back all day?',
        a: 'No. Holding them back hard makes your neck and upper back tired. Aim for easy and upright, and change position every half an hour.',
      },
      {
        q: 'Can yoga correct scoliosis?',
        a: 'No, it does not correct the curve. It may help with strength and comfort. Anyone with scoliosis should get advice on which poses suit their curve.',
      },
    ],
    citations: [
      {
        claim:
          'In adults aged 60 and over with a rounded upper back, one-hour yoga classes three days a week for 24 weeks reduced the curve by a small amount on one measure, with no clear change on another.',
        source: 'Greendale et al. (2009), Journal of the American Geriatrics Society',
        url: 'https://doi.org/10.1111/j.1532-5415.2009.02391.x',
      },
      {
        claim: 'A more rounded upper back is not clearly linked with shoulder pain.',
        source: 'Barrett et al. (2016), Manual Therapy',
        url: 'https://doi.org/10.1016/j.math.2016.07.008',
      },
      {
        claim:
          'Breaking up long periods of sitting with frequent short bouts of standing and activity has health benefits, even for physically active adults.',
        source: 'Garber et al. (2011), American College of Sports Medicine position stand, Medicine & Science in Sports & Exercise',
        url: 'https://doi.org/10.1249/MSS.0b013e318213fefb',
      },
      {
        claim:
          'People with low bone density should avoid extreme forward bending of the spine in yoga.',
        source: 'Lee et al. (2019), Mayo Clinic Proceedings',
        url: 'https://doi.org/10.1016/j.mayocp.2018.09.024',
      },
      {
        claim:
          'Exercise can reduce upper back rounding, and strengthening may matter more than stretching.',
        source: 'González-Gálvez, Gea-García and Marcos-Pardo (2019), PLoS One',
        url: 'https://doi.org/10.1371/journal.pone.0216180',
      },
      {
        claim:
          'Strengthening and stretching exercises may reduce rounded shoulders and upper back rounding.',
        source: 'Sepehri et al. (2024), BMC Musculoskeletal Disorders',
        url: 'https://doi.org/10.1186/s12891-024-07224-4',
      },
      {
        claim:
          'See a doctor if the back has changed shape or the pain is worse at night. Symptoms in both legs, loss of feeling around the genitals or bladder or bowel changes need emergency care.',
        source: 'NHS, Back pain',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
      {
        claim:
          'A curve in the upper back that is getting more rounded should be seen by a doctor, in adults and in children.',
        source: 'NHS, Kyphosis',
        url: 'https://www.nhs.uk/conditions/kyphosis/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'yoga-for-flexibility',
    title: 'Yoga for Flexibility: 6 Poses for Your Tight Spots',
    description:
      'Yoga for flexibility if you feel stiff: three quick tests to find your tight areas, six poses matched to them, a four-week plan and why progress stalls.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'yoga-classes',
    heroImage: {
      src: '/img/beginner-yoga-seated-forward-bend.webp',
      alt: 'Illustration of a woman sitting on a yoga mat with her legs stretched out, reaching forward towards her feet with a long back',
    },
    keyTakeaways: [
      {
        q: 'Does yoga make you more flexible?',
        a: 'Usually, if you keep it up. With two or three short sessions a week, give it about two to three months.',
      },
      {
        q: 'How long should I hold a yoga pose for flexibility?',
        a: 'About 30 seconds, twice on each side, so each tight area gets about a minute. Practising on more days adds up faster than one long session.',
      },
      {
        q: 'Which yoga poses are best for stiff beginners?',
        a: 'Chair forward fold, low lunge, seated figure four, seated side stretch and child’s pose. Each has an easier version.',
      },
      {
        q: 'Can I do yoga if I am not flexible?',
        a: 'Yes. Being stiff is a reason to start, not a reason to wait. Bend your knees, use a chair and stop at a mild pull.',
      },
    ],
    faqs: [
      {
        q: 'How often should I do yoga to become more flexible?',
        a: 'At least two days a week. Start with three, then build towards five short sessions if you want faster progress. Short sessions on separate days work better than one long one at the weekend.',
      },
      {
        q: 'Is it better to stretch in the morning or at night?',
        a: 'Whichever you will keep doing. Many people feel stiffer in the morning, so go gently then. Many people find the evening more comfortable, once they have been moving all day.',
      },
      {
        q: 'Is it too late to get flexible after 50?',
        a: 'No. It may take longer, but muscles and joints still respond to regular stretching later in life. Start with chair versions, and add strength and balance work as well.',
      },
      {
        q: 'Should yoga hurt if it is working?',
        a: 'No. A steady pull is right. Sharp pain, pinching in a joint, or tingling means come out of the pose. Mild soreness the next day is normal when you are new.',
      },
      {
        q: 'Which is better for flexibility, yoga or stretching?',
        a: 'The stretch itself is much the same. Yoga adds breathing, balance and some strength, and a class gives you a fixed time to do it. Plain stretching is easier to fit in at a desk.',
      },
    ],
    citations: [
      {
        claim:
          'Adults are advised to do flexibility exercises for each major muscle group, for a total of 60 seconds per exercise, on two or more days a week.',
        source: 'Garber et al. (2011), American College of Sports Medicine position stand, Medicine & Science in Sports & Exercise',
        url: 'https://doi.org/10.1249/MSS.0b013e318213fefb',
      },
      {
        claim: 'Flexibility and balance improved in male college athletes after ten weeks of yoga sessions twice a week.',
        source: 'Polsgrove, Eggleston and Lockyer (2016), International Journal of Yoga',
        url: 'https://doi.org/10.4103/0973-6131.171710',
      },
      {
        claim: 'The total time spent stretching across the week matters more for range of movement than how long one session lasts.',
        source: 'Thomas et al. (2018), International Journal of Sports Medicine',
        url: 'https://doi.org/10.1055/s-0044-101146',
      },
      {
        claim:
          'Pregnant women, older adults and people with health conditions should talk to their health care provider about yoga, and may need to change or avoid some poses.',
        source: 'National Center for Complementary and Integrative Health, Yoga: Effectiveness and Safety',
        url: 'https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety',
      },
      {
        claim:
          'People with low bone density should avoid extreme forward bending of the spine in yoga.',
        source: 'Lee et al. (2019), Mayo Clinic Proceedings',
        url: 'https://doi.org/10.1016/j.mayocp.2018.09.024',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending. Illustrations are AI art, so no alt text names Cheras.
    slug: 'lower-back-pain-left-side',
    title: 'Lower Back Pain on the Left Side: Causes and What to Do',
    description:
      'Lower back pain on the left side is usually a muscle or joint. See three checks to tell it from kidney pain, what the right side means and when to see a doctor.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/back-pain-left-hero.webp',
      alt: 'Illustration of a woman seen from behind with her left hand pressed to the left side of her lower back, where there is a golden glow',
    },
    keyTakeaways: [
      {
        q: 'What causes lower back pain on the left side?',
        a: 'Most often a strained muscle, an irritated joint or a disc on that side. Less often a kidney, the womb or ovaries, or another organ.',
      },
      {
        q: 'How do I know if it is my kidney?',
        a: 'Kidney pain usually sits higher, under the ribs, and changing position often doesn’t ease it. Fever, feeling sick, or burning or blood when you pee also point to a kidney. See a doctor the same day.',
      },
      {
        q: 'Is left-sided back pain serious?',
        a: 'Usually not. It is an emergency if you have numbness around the genitals or back passage, trouble passing urine, weakness in both legs, sudden severe pain with faintness, or a missed period with low one-sided tummy pain or bleeding.',
      },
      {
        q: 'How long does it take to go away?',
        a: 'Most simple back pain is much better within a few weeks. If it has not improved after two or three weeks, or it keeps returning on the same side, have it assessed.',
      },
    ],
    faqs: [
      {
        q: 'Why does my lower left back hurt when I wake up?',
        a: 'Usually stiffness from lying in one position, often with the top leg twisted across. It should ease within half an hour of moving. Try a pillow between your knees. Stiffness that lasts longer than that every morning for months is worth showing to a doctor.',
      },
      {
        q: 'Can sitting too long cause pain on only one side?',
        a: 'Yes. Most of us sit unevenly: leaning on one armrest, legs crossed the same way, or a wallet under one side. Change position often and stand up every 30 minutes.',
      },
      {
        q: 'Can constipation or wind cause lower left back pain?',
        a: 'It can add an ache low on the left, because the last part of the bowel sits there. It should pass once you have opened your bowels. Blood in the stool, a change in bowel habit that lasts weeks or weight loss needs a doctor.',
      },
      {
        q: 'Is left-side back pain in women different?',
        a: 'The common causes are the same, but there are more possibilities. Pain that follows your cycle should be checked by a doctor before anyone works on your back. Low one-sided pain with a missed period needs a hospital straight away.',
      },
      {
        q: 'Can a chiropractor help with one-sided back pain?',
        a: 'If the examination shows that it comes from a joint or muscle, hands-on care and exercise may help you move more comfortably. If it does not look like your back, we will tell you and refer you to a doctor.',
      },
    ],
    citations: [
      {
        claim:
          'Kidney stone pain usually starts in the side of the tummy or lower back, may spread to the groin and can come and go, sometimes with nausea or a high temperature.',
        source: 'NHS, Kidney stones',
        url: 'https://www.nhs.uk/conditions/kidney-stones/',
      },
      {
        claim:
          'A kidney infection can cause fever, sickness, pain in the lower back or side, and pain or burning when passing urine.',
        source: 'NHS, Kidney infection',
        url: 'https://www.nhs.uk/conditions/kidney-infection/',
      },
      {
        claim:
          'Back pain usually improves within a few weeks. Numbness around the genitals, bladder or bowel changes, symptoms in both legs or pain after a serious accident need emergency care.',
        source: 'NHS, Back pain',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
      {
        claim:
          'An ectopic pregnancy can cause pain low down on one side with a missed period, usually between the 4th and 12th week of pregnancy.',
        source: 'NHS, Ectopic pregnancy',
        url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/',
      },
      {
        claim:
          'Sudden, severe pain in the tummy or back with pale or grey skin or loss of consciousness can be a ruptured abdominal aortic aneurysm.',
        source: 'NHS, Abdominal aortic aneurysm',
        url: 'https://www.nhs.uk/conditions/abdominal-aortic-aneurysm/',
      },
      {
        claim:
          'Muscle or back pain is more likely to change with movement. Kidney stone pain often sits below the ribs, comes in waves and may come with blood in the urine.',
        source: 'Grady Health, Kidney Stone or Back Pain: How to Tell the Difference',
        url: 'https://www.gradyhealth.org/blog/kidney-stone-or-back-pain-how-to-tell-the-difference/',
      },
      {
        claim:
          'Appendicitis pain usually starts in the middle of the tummy and moves to the lower right side, getting worse.',
        source: 'NHS, Appendicitis',
        url: 'https://www.nhs.uk/conditions/appendicitis/',
      },
      {
        claim:
          'Sudden, severe pain in the upper tummy that spreads to the back can be acute pancreatitis.',
        source: 'NHS, Acute pancreatitis',
        url: 'https://www.nhs.uk/conditions/acute-pancreatitis/',
      },
      {
        claim:
          'Shingles starts with tingling or pain in an area of skin on one side of the body, followed by a rash a few days later.',
        source: 'NHS, Shingles',
        url: 'https://www.nhs.uk/conditions/shingles/',
      },
      {
        claim:
          'Endometriosis can cause severe period pain, and pain in the lower tummy and back or during sex.',
        source: 'NHS, Endometriosis',
        url: 'https://www.nhs.uk/conditions/endometriosis/',
      },
      {
        claim:
          'Gallstone pain can be felt just under the right ribs and can last for several hours.',
        source: 'NHS, Gallstones',
        url: 'https://www.nhs.uk/conditions/gallstones/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'ankle-sprain-recovery',
    title: 'Ankle Sprain Recovery: Timeline, Steps and Warning Signs',
    description:
      'How long an ankle sprain takes to heal by grade, what to do in the first three days and each week after, and the signs that mean you need an X-ray first.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sports-injury-rehabilitation',
    heroImage: {
      src: '/img/ankle-sprain-elevate.webp',
      alt: 'Illustration of a woman resting on a sofa with a bandaged ankle raised on pillows under an ice pack',
    },
    keyTakeaways: [
      {
        q: 'How long does an ankle sprain take to heal?',
        a: 'About one to three weeks for a mild sprain, three to six weeks for a partial tear and around three months for a full tear. A high ankle sprain takes longer.',
      },
      {
        q: 'How do I know it is not broken?',
        a: 'If you can take four steps and the bones around the ankle and midfoot are not sore to press, a fracture is unlikely. If you can’t, have an X-ray the same day. If it looks out of shape or the foot is numb or cold, go to A&E.',
      },
      {
        q: 'Should I rest a sprained ankle completely?',
        a: 'Only briefly. Protect it for two or three days, then start walking and moving within comfort. Ankles that move early usually stiffen less.',
      },
      {
        q: 'What is the most important exercise after a sprain?',
        a: 'Balance work. Standing on the sore leg for 30 seconds a few times a day helps lower the chance of spraining it again.',
      },
    ],
    faqs: [
      {
        q: 'Is it OK to walk on a sprained ankle?',
        a: 'Yes, once a fracture is ruled out and you can do it without a heavy limp. Short, normal steps help more than hopping or dragging the foot. Cut back if the swelling is clearly worse that evening.',
      },
      {
        q: 'Can I go for an urut after spraining my ankle?',
        a: 'Not in the first few days. Firm rubbing on a fresh sprain can increase the swelling and the pain, and it can move a bone that is broken. Light massage of the calf later on is fine.',
      },
      {
        q: 'Should I use heat or ice on a sprained ankle?',
        a: 'Ice for the first two or three days, wrapped in a cloth, up to 20 minutes at a time. Warmth can feel good later, when the swelling has settled and the ankle is just stiff.',
      },
      {
        q: 'Why is my ankle still swollen after a month?',
        a: 'A little swelling at the end of the day is common for weeks. If it is not slowly going down, or the ankle hurts or gives way, have it examined. It may need more strength work, or a scan to look for something that was missed.',
      },
      {
        q: 'Do I need an MRI for an ankle sprain?',
        a: 'Usually not. An MRI makes sense if a high ankle sprain is suspected, or if the ankle still hurts six to eight weeks later despite good rehab.',
      },
      {
        q: 'Why do I keep spraining the same ankle?',
        a: 'After a sprain the ankle is slower to sense that it is tipping, and the muscles react late. Without balance training that can stay with you for a long time. It can usually be trained, even years afterwards.',
      },
    ],
    citations: [
      {
        claim:
          'Ankle sprains are graded 1 to 3 by ligament damage. Recovery may take two weeks for minor sprains and up to 6 to 12 weeks for more severe ones, with early weight bearing, then movement, strength and balance training. MRI is considered for a suspected high ankle sprain or symptoms beyond 6 to 8 weeks.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Sprained Ankle',
        url: 'https://www.orthoinfo.org/en/diseases--conditions/sprained-ankle/',
      },
      {
        claim:
          'Grade 1 sprains usually take 1 to 3 weeks, grade 2 sprains 3 to 6 weeks, and grade 3 sprains up to several months.',
        source: 'Harvard Health Publishing, Recovering from an ankle sprain',
        url: 'https://www.harvardhealth.org/pain/recovering-from-an-ankle-sprain',
      },
      {
        claim:
          'For the first few days protect, rest, ice, compress and raise the joint, and avoid heat, alcohol and massage. Keep moving it once pain allows.',
        source: 'NHS, Sprains and strains',
        url: 'https://www.nhs.uk/conditions/sprains-and-strains/',
      },
      {
        claim:
          'The Ottawa ankle rules, which check bone tenderness and the ability to take four steps, miss very few fractures of the ankle and midfoot.',
        source: 'Bachmann et al. (2003), BMJ',
        url: 'https://doi.org/10.1136/bmj.326.7386.417',
      },
      {
        claim: 'A brace or tape together with an exercise programme is recommended after a ligament injury, in preference to long immobilisation.',
        source: 'Vuurberg et al. (2018), British Journal of Sports Medicine',
        url: 'https://doi.org/10.1136/bjsports-2017-098106',
      },
      {
        claim:
          'High ankle sprains take from about six weeks to six months to recover, and many need a short period of limited weight bearing first.',
        source: 'Hospital for Special Surgery, High Ankle Sprain',
        url: 'https://www.hss.edu/health-library/conditions-and-treatments/high-ankle-sprain',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending. Illustrations are AI art, so no alt text names Cheras.
    slug: 'quad-stretches',
    title: 'Quad Stretches: 4 Exercises for the Front of Your Thigh',
    description:
      'Four quad stretching exercises and who each one suits, from the standing stretch to a strap version for stiff knees, with hold times and common mistakes.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'knee-pain',
    heroImage: {
      src: '/img/quad-stretch-standing.webp',
      alt: 'Illustration of a woman holding a chair for balance and drawing one heel towards her buttock to stretch the front of her thigh',
    },
    keyTakeaways: [
      {
        q: 'How do you stretch your quads properly?',
        a: 'Stand tall holding a chair, draw one heel towards your buttock, keep your knees together and tuck your hips under. You should feel it along the front of the thigh, not in your back or knee.',
      },
      {
        q: 'How long should you hold a quad stretch?',
        a: 'Hold for 30 to 60 seconds, two or three times on each leg, four or five days a week.',
      },
      {
        q: 'What if I cannot reach my foot?',
        a: 'Lie on your front and use a belt or towel round your ankle. The knee only bends as far as is comfortable, and you can measure your progress by how short the strap gets.',
      },
      {
        q: 'Do quad stretches help knee pain?',
        a: 'They may ease the front of the knee when the thigh is tight. Pair them with strength exercises rather than relying on stretches alone.',
      },
    ],
    faqs: [
      {
        q: 'Why do my quads feel tight even though I stretch?',
        a: 'Often the hips are the missing part. If your pelvis tips forward while you stretch, the muscle never lengthens fully. Tuck your hips first. Tightness that stays can also come from thighs that are tired or not strong enough for your sport.',
      },
      {
        q: 'Should I feel a quad stretch in my knee?',
        a: 'No. A light pull above the kneecap is fine, but pain or pressure in the joint means the knee is bent too far. Ease off or change to the strap version.',
      },
      {
        q: 'Is foam rolling better than stretching for quads?',
        a: 'Rolling can make the thigh feel looser for a while, and some people find it more comfortable. Choose the one you will keep doing.',
      },
      {
        q: 'Can I stretch a pulled quad?',
        a: 'Not in the first few days. Let the pain settle, keep walking within comfort, and begin with very gentle bends once stairs are easier. A strong stretch too early can pull on the healing muscle.',
      },
      {
        q: 'Are quad stretches safe after a knee replacement?',
        a: 'Follow the plan from your surgeon or physiotherapist. Bending the knee is part of recovery, but how far and how soon depends on your operation, so check before adding stretches from a website.',
      },
    ],
    citations: [
      {
        claim:
          'The standing quadriceps stretch is held for 30 to 60 seconds, repeated two to three times, four to five days a week, without arching or twisting the back.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Knee Conditioning Program',
        url: 'https://www.orthoinfo.org/en/recovery/knee-conditioning-program/',
      },
      {
        claim:
          'In the standing quad stretch the knees stay next to each other and the bent knee points straight at the ground, not out to the side. The stretch can also be done lying on the side or the stomach.',
        source: 'MyHealth Alberta, Quadricep Muscle Strain: Rehab Exercises',
        url: 'https://myhealth.alberta.ca/Health/aftercareinformation/pages/conditions.aspx?hwid=bo1537',
      },
      {
        claim: 'Stretching before or after exercise makes little or no difference to muscle soreness over the following days.',
        source: 'Herbert, de Noronha and Kamper (2011), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD004577.pub3',
      },
      {
        claim:
          'Throbbing pain and swelling in one calf or thigh, with red or darkened skin, can be a deep vein thrombosis. With breathlessness or chest pain it is an emergency.',
        source: 'NHS, DVT (deep vein thrombosis)',
        url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/',
      },
      {
        claim:
          'A torn quadriceps tendon can cause a pop, a dent above the kneecap, buckling and being unable to straighten the knee.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Quadriceps Tendon Tear',
        url: 'https://www.orthoinfo.org/bodypart/kneelower-leg/quadriceps-tendon-tear/',
      },
      {
        claim:
          'After a blow to the thigh, severe pain and numbness can mean dangerous pressure building up in the muscle, which is a medical emergency.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Muscle Contusion (Bruise)',
        url: 'https://www.orthoinfo.org/diseases--conditions/sports-injuries/muscle-contusion-bruise/',
      },
      {
        claim:
          'For pain around the kneecap, exercises that both strengthen and stretch the quadriceps are advised.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Patellofemoral Pain Syndrome',
        url: 'https://www.orthoinfo.org/bodypart/kneelower-leg/patellofemoral-pain-syndrome/',
      },
      {
        claim:
          'In growing teenagers the quadriceps pulls on the growth area just below the kneecap, which can become sore and swollen.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Osgood-Schlatter Disease (Knee Pain)',
        url: 'https://www.orthoinfo.org/bodypart/kneelower-leg/osgood-schlatter-disease-knee-pain/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'hamstring-stretches',
    title: 'Hamstring Stretches: 5 Exercises for Tight Legs',
    description:
      'Five hamstring stretching exercises, which suit sport, your desk or the evening, how long to hold each, and how to tell a tight muscle from a nerve.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sports-injury-rehabilitation',
    heroImage: {
      src: '/img/yoga-back-hamstring-strap.webp',
      alt: 'Illustration of a man lying on his back stretching the back of one raised leg with a strap around his foot',
    },
    keyTakeaways: [
      {
        q: 'What is the best hamstring stretch?',
        a: 'For most people, lying on your back with a strap round one foot. Your back is supported, and you can control exactly how far the leg comes up.',
      },
      {
        q: 'How long should I hold a hamstring stretch?',
        a: 'Hold for 30 to 60 seconds, two or three times on each leg, four or five days a week. Regular short sessions do more than one long one.',
      },
      {
        q: 'Should I stretch my hamstrings before sport?',
        a: 'Use moving stretches such as leg swings. Save the long holds for after the game or the evening.',
      },
      {
        q: 'Why do my hamstrings always feel tight?',
        a: 'It isn’t always a short muscle. Tiredness after hard use or a sensitive nerve can feel the same. If a month of regular stretching changes nothing, try strength work or have it checked.',
      },
    ],
    faqs: [
      {
        q: 'Can I stretch my hamstrings every day?',
        a: 'Yes, as long as it is a gentle pull and not pain. Leave out a day if the back of your thigh is sore to touch. With a fresh strain, hold off on stretching until walking is comfortable.',
      },
      {
        q: 'Is touching my toes a good hamstring stretch?',
        a: 'It is a fair test of how you move, but not the best stretch. Most people round their back to get there, so the back does the bending. A strap or step stretch targets the thigh better.',
      },
      {
        q: 'How long does it take to loosen tight hamstrings?',
        a: 'Expect to notice a change after a few weeks of stretching most days. Once you are happy with it, keep a few sessions a week going.',
      },
      {
        q: 'Should it hurt behind the knee?',
        a: 'It shouldn’t hurt. A mild pull behind the knee is normal, but you should feel most of it in the thigh. If the pull is strong, bend the knee slightly and let your foot relax. If it hurts or tingles, stop.',
      },
      {
        q: 'Are hamstring stretches safe with a slipped disc or sciatica?',
        a: 'Be careful. Bending forward and hard hamstring stretches can set off leg pain when a nerve is irritated. Get the leg pain assessed before you stretch the hamstrings. A small, gentle nerve glide is usually easier on it, but stop if tingling builds or the pain moves further down your leg.',
      },
    ],
    citations: [
      {
        claim:
          'A lying hamstring stretch is held for 30 to 60 seconds, repeated two to three times, four to five days a week, without pulling at the knee joint.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Knee Conditioning Program',
        url: 'https://www.orthoinfo.org/en/recovery/knee-conditioning-program/',
      },
      {
        claim:
          'Static stretches of less than 60 seconds can be used before exercise without reducing maximal muscle performance; the drop in strength is mainly seen with longer holds.',
        source: 'Kay and Blazevich (2012), Medicine & Science in Sports & Exercise',
        url: 'https://doi.org/10.1249/MSS.0b013e318225cb27',
      },
      {
        claim: 'Stretching before or after exercise makes little or no difference to muscle soreness over the following days.',
        source: 'Herbert, de Noronha and Kamper (2011), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD004577.pub3',
      },
      {
        claim: 'Sports programmes that include the Nordic hamstring exercise have about half the rate of hamstring injuries.',
        source: 'van Dyk, Behan and Whiteley (2019), British Journal of Sports Medicine',
        url: 'https://doi.org/10.1136/bjsports-2018-100045',
      },
      {
        claim:
          'Sciatica on both sides, numbness around the genitals or bottom, or changes in bladder or bowel control need emergency care.',
        source: 'NHS, Sciatica',
        url: 'https://www.nhs.uk/conditions/sciatica/',
      },
      {
        claim:
          'Throbbing pain and swelling in one calf or thigh, with red or darkened skin, can be a deep vein thrombosis. With breathlessness or chest pain it is an emergency.',
        source: 'NHS, DVT (deep vein thrombosis)',
        url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/',
      },
      {
        claim:
          'After a hamstring injury, rest the leg for the first two to three days, then start moving it again once the pain allows.',
        source: 'NHS, Hamstring injury',
        url: 'https://www.nhs.uk/conditions/hamstring-injury/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending. Illustrations are AI art, so no alt text names Cheras.
    slug: 'plantar-fasciitis-exercises',
    title: 'Plantar Fasciitis Exercises: 5 to Do at Home',
    description:
      'Plantar fasciitis exercises in the order to start them: sole stretch, calf stretch and heel raises, how often to do each, and how much heel pain is fine.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'plantar-fasciitis',
    heroImage: {
      src: '/img/pf-ex-fascia-stretch.webp',
      alt: 'Illustration of a woman sitting on a wooden chair pulling the toes of one foot back to stretch the sole, with a golden glow around the heel',
    },
    keyTakeaways: [
      {
        q: 'What are the best exercises for plantar fasciitis?',
        a: 'A sole stretch with the toes pulled back, a wall calf stretch and slow heel raises. The stretches calm the mornings, and the heel raises help the calf and foot take more load.',
      },
      {
        q: 'How often should I do them?',
        a: 'Stretches every day, with the sole stretch before your first steps. Heel raises every second day, so the heel has a day to recover.',
      },
      {
        q: 'How do I know if I am doing too much?',
        a: 'Check your first steps the next morning. If they are the same or better, the amount is right. If they are clearly worse, do less for a few days.',
      },
      {
        q: 'How long do plantar fasciitis exercises take to work?',
        a: 'Mornings may get easier within a few weeks. Full recovery usually takes months, so a routine you can keep up matters more than a hard one.',
      },
    ],
    faqs: [
      {
        q: 'Can I do plantar fasciitis exercises in bed?',
        a: 'Yes, and it is a good habit. Before you get up, pull your toes back with your hand or a towel looped round the foot, hold for 20 seconds and repeat three times. It takes two minutes and often makes the first steps less sharp.',
      },
      {
        q: 'Is walking good for plantar fasciitis?',
        a: 'Short, regular walks in cushioned shoes are usually fine. Long walks on hard ground can set the heel back. If the next morning is worse, split the walk into two shorter ones.',
      },
      {
        q: 'Should I massage the sole of my foot?',
        a: 'You can. Rolling the sole over a ball or a cold bottle for a few minutes may feel good at the end of the day. Keep the pressure gentle, and do not press hard on the sore spot itself.',
      },
      {
        q: 'Which exercises should I avoid with plantar fasciitis?',
        a: 'For now, avoid jumping, skipping, sprints and barefoot exercise on hard floors. Hold off on single-leg heel raises too if they leave you limping the next day.',
      },
      {
        q: 'Should I stretch both feet if only one hurts?',
        a: 'It is a good idea. It only takes another minute, and tight calves are usually tight on both sides. Do the heel raises with both feet at first as well.',
      },
    ],
    citations: [
      {
        claim:
          'Stretching the calf and the plantar fascia is the main way to ease this pain. The plantar fascia stretch is best done in the morning before standing or walking, and night splints and cushioned heel pads can help. More than 90% of people improve within 10 months of starting simple measures.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Plantar Fasciitis and Bone Spurs',
        url: 'https://www.orthoinfo.org/en/diseases--conditions/plantar-fasciitis-and-bone-spurs/',
      },
      {
        claim:
          'A home programme includes a seated plantar fascia stretch and a wall calf stretch held for 20 seconds three times, towel scrunches of 10 to 15, and two sets of 10 slow heel raises.',
        source: 'American Physical Therapy Association, ChoosePT, Six Exercises for Plantar Fasciitis and Heel Pain',
        url: 'https://www.choosept.com/health-tips/six-exercises-plantar-fasciitis-heel-pain',
      },
      {
        claim:
          'Single-leg heel raises with a towel under the toes, done every second day, gave better results at three months than daily stretching, with shoe inserts in both groups. At one, six and twelve months there was no difference.',
        source: 'Rathleff et al. (2015), Scandinavian Journal of Medicine & Science in Sports',
        url: 'https://doi.org/10.1111/sms.12313',
      },
      {
        claim:
          'People with plantar fasciitis are advised not to walk barefoot on hard surfaces or wear flip-flops and backless slippers, and to see a doctor if they have diabetes or any tingling or loss of feeling.',
        source: 'NHS, Plantar fasciitis',
        url: 'https://www.nhs.uk/conditions/plantar-fasciitis/',
      },
      {
        claim:
          'Urgent help is needed if the heel is severely painful after an injury, the pain started with a pop or snap, the foot has changed shape, or walking is not possible.',
        source: 'NHS, Heel pain',
        url: 'https://www.nhs.uk/symptoms/foot-pain/heel-pain/',
      },
      {
        claim:
          'After eight weeks, people doing the plantar fascia stretch had less pain with their first steps than people doing an Achilles tendon stretch.',
        source: 'DiGiovanni et al. (2003), The Journal of Bone and Joint Surgery',
        url: 'https://doi.org/10.2106/00004623-200307000-00013',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc065, built via the persistence-content-builder skill (2026-12-09). Targets
    // "best pillow for neck pain" (210/mo, SD 32, informational) with "best neck pillow for pain"
    // (210), "pillow for neck pain" (480, transactional), "cervical pillow" (320), "orthopedic
    // pillow" (170), "best pillow for side sleepers" (110) and "best pillow for neck pain malaysia"
    // (50) as close variants (Ubersuggest MY, locId 2458, 2026-12-09). "neck pillow" (1,600) is
    // mostly travel pillows, so it is only answered in one paragraph. The Malaysian SERP is an AI
    // Overview, People Also Ask, popular products, two Malaysian mattress brands' blogs (each
    // ending in its own pillow), US product roundups (Forbes, CNN), YouTube, Amazon and Reddit,
    // and one KL chiropractic clinic's post with no materials, humidity, replacement or FAQ.
    // Angle: height by sleeping side with a measure and a photo self-check, firmness, a materials
    // index judged on neck support AND Malaysian heat, honest notes on contoured and travel
    // pillows, the bolster, a two-week home test, replacement and cleaning in humidity, and when
    // it is not a pillow problem. Pillow choice only: sleeping positions stay with pc066 (the
    // legacy sleep post, linked once). No brand or product named: the clinic has made no pillow
    // recommendation (the legacy sleep post promoted a mattress brand in 2023; not repeated
    // here). Five illustrations (pillow-neck-pain-*.webp), one character, made with Higgsfield
    // Nano Banana 2 on 2026-12-09: the hero as master, styled on slipped-disc-relief-side, then
    // the other four from the master. AI art, so no alt carries the Cheras modifier. No research
    // narration, per the user. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    slug: 'best-pillow-for-neck-pain',
    title: 'Best Pillow for Neck Pain: Height, Firmness and Fit',
    description:
      'The best pillow for neck pain keeps your head level for the way you sleep. How to choose the height, firmness and material, and when to replace your pillow.',
    datePublished: '2026-12-09',
    author: 'Persistence Chiropractic Care',
    linksTo: 'neck-pain',
    heroImage: {
      src: '/img/pillow-neck-pain-hero.webp',
      alt: 'Illustration of a woman asleep on her side on a bed, her head on a single white pillow that keeps her head and neck level with her spine',
    },
    keyTakeaways: [
      {
        q: 'What is the best pillow for neck pain?',
        a: 'The one that keeps your head level with your spine in the position you sleep in, and holds that height all night. No single type or brand suits everyone, because the right height depends on your build, your mattress and how you sleep.',
      },
      {
        q: 'How high should a pillow be for neck pain?',
        a: 'For side sleepers, about the distance from the base of your neck to the outer edge of your shoulder. For back sleepers, lower, with support under the curve of the neck so your chin is not pushed down. Front sleepers need a very thin pillow or none.',
      },
      {
        q: 'Is a soft or firm pillow better for neck pain?',
        a: 'Usually medium to medium-firm: firm enough not to flatten under your head by morning. Side sleepers tend to need the firmer end and front sleepers the softest. If you keep folding or stacking your pillow, it is probably too soft.',
      },
      {
        q: 'Which pillow material suits a hot, humid climate like Malaysia?',
        a: 'Natural latex with air holes holds its height and tends to sleep cooler. Memory foam supports well but can feel warm unless it is shredded or ventilated. Fibre pillows flatten quickly and feather loses height overnight. Whatever you choose, use a washable cover.',
      },
      {
        q: 'When should you replace a pillow?',
        a: 'When it no longer springs back after being folded in half, has gone lumpy or flat, or you start waking stiff more often. A cheap fibre pillow can reach that point within a year or two; latex and good foam usually last longer.',
      },
    ],
    faqs: [
      {
        q: 'Is it better to sleep without a pillow if you have neck pain?',
        a: 'Only for some front sleepers. If you sleep on your back or side, no pillow leaves your head lower than your spine and the neck bent all night, which tends to make stiffness worse rather than better.',
      },
      {
        q: 'Are cervical or contour pillows good for neck pain?',
        a: 'They can suit back sleepers who like support in the hollow of the neck. Lie on the roll in your usual position before buying: if it pushes your chin down or tilts your head, it is too tall for you. Many have a higher and a lower edge, so try both.',
      },
      {
        q: 'Can a new pillow make neck pain worse at first?',
        a: 'Some stiffness for the first few nights is common while you get used to a different height. If your neck is clearly worse after a week or so, the pillow is probably too high or too low for you, so adjust it or swap it.',
      },
      {
        q: 'Should I change my pillow if I woke up with a stiff neck today?',
        a: 'Not straight away. A stiff neck after one bad night, the one many people here call salah bantal, usually settles in a few days with gentle movement. If it keeps happening, check your pillow height and how flat it has become.',
      },
      {
        q: 'Are expensive pillows better for neck pain?',
        a: 'Not because of the price. A costly pillow at the wrong height is still the wrong pillow. Spend your effort on getting the height and firmness right, and on a pillow that will keep its shape in our heat.',
      },
      {
        q: 'Can the right pillow get rid of neck pain?',
        a: 'It can take one source of strain off your neck at night, and that may be enough for stiffness that is worst on waking. Neck pain that builds through the day, keeps coming back or spreads into an arm usually has other causes and is worth having assessed.',
      },
    ],
    citations: [
      {
        claim:
          'A systematic review and meta-analysis of pillow studies found that latex (rubber) and spring pillows modestly reduced neck pain and waking symptoms in adults with chronic neck pain, and that cervical alignment depended more on a pillow’s shape and height than on its material.',
        source: 'Pang, Tsang & Fu (2021), Clinical Biomechanics',
        url: 'https://doi.org/10.1016/j.clinbiomech.2021.105353',
      },
      {
        claim:
          'A systematic review of pillow studies published from 2015 to 2024 found no pillow type (latex, foam or standard) clearly better than the others for chronic neck pain.',
        source: 'Ghosh, Goyal & Goyal (2025), Rehabilitación',
        url: 'https://doi.org/10.1016/j.rh.2025.100922',
      },
      {
        claim:
          'In a blinded field trial of side sleepers, a feather pillow produced the most frequent waking neck stiffness, headache and arm pain and a latex pillow the least, while a contoured foam pillow did no better than a regular foam one.',
        source: 'Gordon, Grimmer-Somers & Trott (2010), Journal of Pain Research',
        url: 'https://doi.org/10.2147/JPR.S10880',
      },
      {
        claim:
          'A review of pillow height research found no firm conclusion on the optimal height for back or side sleeping, and listed body dimensions among the factors that decide it.',
        source: 'Lei et al. (2021), Healthcare',
        url: 'https://doi.org/10.3390/healthcare9101333',
      },
      {
        claim:
          'Malaysia has high humidity: the average daily maximum relative humidity varies little from place to place and is over 94%.',
        source: 'Malaysian Meteorological Department (MetMalaysia), "Climate of Malaysia"',
        url: 'https://www.met.gov.my/en/pendidikan/iklim-malaysia/',
      },
      {
        claim:
          'Indoor relative humidity is the key factor in house dust mite survival; keeping the mean daily relative humidity below 50% restricts their population growth.',
        source: 'Arlian, Neal & Vyszenski-Moher (1999), Journal of Allergy and Clinical Immunology',
        url: 'https://doi.org/10.1016/S0091-6749(99)70298-8',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    // Schedule pc058, built via the persistence-content-builder skill (2026-12-09). Ubersuggest
    // MY (locId 2458) on 2026-12-09: "is cracking your back bad" 30/mo, "is it bad to crack your
    // back" 30, "cracking back" 40, "back cracking" 40, "back crack" 30, "cracking your back" 10,
    // "why does my back crack" 10, "why does my back crack so much" 10, "back popping" 10, "self
    // adjust back" 10, "foam roller to crack back" 10, "how to crack your back" 90 (a how-to
    // intent, answered by the safer-alternatives section rather than retargeted). Malay: "crack
    // belakang" 0; "patah pinggang" 70 but it means a broken back, a different intent. Primary
    // keyword kept as scheduled. The Malaysian SERP is overseas health publishers (Healthline,
    // Cleveland Clinic, Northwestern, Houston Methodist, GoodRx) plus Reddit; the only local page
    // is a Cheras clinic's neck-cracking guide. None explains the refractory period (about 20 minutes
    // in a knuckle, 40 to 95 in the lower back) as
    // the reason the urge escalates, none separates "fine / change the habit / get checked", and
    // none compares a self-twist with an adjustment row by row. Kept clear of the
    // /services/chiropractic-care FAQ, the /what-to-expect cracking FAQ, the pop paragraph in
    // what-is-chiropractic and the crack section of tit-tar-vs-chiropractic by linking them, not
    // restating them. Neck cracking is one line pointing at stiff-neck, and makes no stroke
    // claim. Images are real clinic photos except the knee rolls figure, reused from
    // lower-back-pain-exercises (AI art, so its alt has no Cheras modifier). No research
    // narration, per AGENTS.md. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    slug: 'is-cracking-your-back-bad',
    title: 'Is Cracking Your Back Bad? Why It Cracks and When to Stop',
    description:
      'Is cracking your back bad? Usually not, now and then. Why your back cracks, why the urge returns, when to get it checked and safer ways to loosen up.',
    datePublished: '2026-12-09',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    heroImage: {
      src: '/img/adjustment-hip.webp',
      alt: 'Chiropractor setting up a lower back adjustment with a patient lying on his side at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'Is cracking your back bad?',
        a: 'Not usually, if it happens now and then, gently and without pain. Forcing a crack many times a day, letting someone else twist or lift you, or cracking through pain is the habit worth changing.',
      },
      {
        q: 'Why does my back crack?',
        a: 'When a spinal joint’s surfaces separate quickly, a small pocket of gas forms in the fluid inside it and makes a pop. It is not a bone going back into place. Softer clicks can also come from tendons sliding over bone.',
      },
      {
        q: 'Why do I keep wanting to crack my back?',
        a: 'Usually because part of your back feels stiff and the crack gives a short burst of relief. A general twist may move the joints that already move easily, so the stiff spot may stay stiff and the urge returns.',
      },
      {
        q: 'When should back cracking be checked?',
        a: 'When it comes with sharp or lasting pain, swelling, a back that locks, or pain, tingling or numbness spreading into a leg. Numbness in both legs or around the groin, or bladder or bowel changes, need the emergency department.',
      },
      {
        q: 'Is a chiropractic adjustment the same as cracking your own back?',
        a: 'No. A chiropractor examines you first, picks one specific joint and moves it with controlled force, and screens out backs that should not be adjusted. Twisting yourself moves many joints at once, mostly the looser ones.',
      },
    ],
    faqs: [
      {
        q: 'Is it bad to crack your back every day?',
        a: 'A gentle stretch that happens to pop once a day is unlikely to cause harm. Needing to force it several times a day is a sign something is stiff or overloaded, and it is better to look at why than to keep cracking.',
      },
      {
        q: 'Why does my back crack so much in the morning?',
        a: 'After hours lying still, the joints and muscles stiffen a little, so the first stretch or roll out of bed often makes a few pops. If the stiffness eases within half an hour of moving, that is common. Stiffness that lasts much longer, or wakes you at night, is worth getting checked.',
      },
      {
        q: 'Can cracking your back cause a slipped disc?',
        a: 'An occasional gentle crack in a healthy back is unlikely to. Forcing hard twists, or having someone wrench your back, over a disc that is already irritated can make it flare. If pain runs down your leg, stop cracking and get it assessed.',
      },
      {
        q: 'Is it OK to let a friend or family member crack my back?',
        a: 'It is better not to. Bear hug lifts, walking on someone’s back and strong twists put a lot of force through the spine and ribs with no check first, and that carries more risk for older adults and anyone with osteoporosis or weaker bones.',
      },
      {
        q: 'Is using a foam roller to crack your back safe?',
        a: 'Rolling slowly over the upper back is generally fine and may give a pop or two. Keep the roller off your lower back and neck, and do not bounce on it to force a crack. Stop if it causes sharp pain or tingling.',
      },
      {
        q: 'Should I see a chiropractor if my back keeps cracking?',
        a: 'Cracking alone does not need a visit. If you feel you have to crack the same spot over and over, or it comes with pain or stiffness that keeps returning, an assessment can find out what is not moving well and whether chiropractic suits you.',
      },
    ],
    citations: [
      {
        claim:
          'Real-time MRI of finger joints showed that the cracking sound coincides with a gas cavity forming as the joint surfaces separate, rather than the collapse of an existing bubble.',
        source: 'Kawchuk et al. (2015), Real-time visualization of joint cavitation, PLOS ONE',
        url: 'https://doi.org/10.1371/journal.pone.0119470',
      },
      {
        claim:
          'After a finger joint cracks, it enters a refractory phase in which no further cracking can occur until roughly 20 minutes have passed.',
        source: 'Kawchuk et al. (2015), Real-time visualization of joint cavitation, PLOS ONE',
        url: 'https://doi.org/10.1371/journal.pone.0119470',
      },
      {
        claim:
          'In three adults given side-lying lower back manipulation, the audible crack took 40 to 95 minutes to return, 68 minutes on average.',
        source: 'Bereznick, Pecora, Ross & McGill (2008), The refractory period of the audible crack after lumbar manipulation, Journal of Manipulative and Physiological Therapeutics',
        url: 'https://doi.org/10.1016/j.jmpt.2008.02.002',
      },
      {
        claim:
          'Among 215 adults aged 50 to 89 with hand X-rays, a history of habitual knuckle cracking, including its total duration and daily frequency, was not associated with hand osteoarthritis.',
        source: 'deWeber, Olszewski & Ortolano (2011), Knuckle cracking and hand osteoarthritis, Journal of the American Board of Family Medicine',
        url: 'https://doi.org/10.3122/jabfm.2011.02.100156',
      },
      {
        claim:
          'In people with low back pain who received spinal thrust manipulation, pain, disability and range of motion improved no differently whether or not an audible pop occurred.',
        source: 'Flynn, Childs & Fritz (2006), Journal of Manipulative and Physiological Therapeutics',
        url: 'https://doi.org/10.1016/j.jmpt.2005.11.005',
      },
      {
        claim:
          'Back pain with numbness or weakness in both legs, loss of feeling around the genitals or anus, bladder or bowel changes, chest pain, or onset after a serious accident needs emergency care.',
        source: 'NHS, "Back pain" (page last reviewed 5 March 2026)',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    // Schedule pc061, built via the persistence-content-builder skill (2026-12-09), held as a
    // draft and published 2026-12-23. The clinic does not take X-rays: the patient has one done
    // at a hospital (client, via the user, 2026-12-23). Lines Dr. Valerie Na had not confirmed
    // were cut or made general the same day, and timing, booking and cost go to WhatsApp.
    // Ubersuggest MY (locId 2458, en), measured 2026-12-09: "chiropractic xray" 20/mo (SD 34,
    // steady 10 to 30 a month), "do chiropractors take x rays" 10, "x ray for back pain" 20,
    // "chiropractor x ray", "chiropractor xray", "chiropractic x-ray", "chiropractic x ray" and
    // "x-ray before chiropractic" all 0 (no data, the usual reporting hole for variants).
    // "spine x ray" 480 is hospital radiology intent, deliberately not targeted. A trust piece
    // for first-visit nerves rather than a traffic play.
    // Malaysian page one is split in two: Gonstead clinics selling full-spine standing X-rays
    // (an in-house X-ray service page, a first-visit page, a price page, an X-ray vs MRI blog)
    // and one clinic calling routine full-spine X-rays a red flag. None explains what a spine
    // X-ray cannot show, the dose in plain terms, or what actually happens when you are sent
    // for one. Angle: why (the two jobs), shows vs can't show, when it makes sense, dose table,
    // pregnancy, and the walk to Sunway Medical Centre Velocity radiology (client slides,
    // lib/directions.ts). Goes deeper than /blog/gonstead-technique (one FAQ line on X-ray)
    // and /what-to-expect (one timeline step) and links both. No price figure: standalone
    // prices are never published, so it links /offers. Real clinic photos only. No research
    // narration. No lastReviewed: Valerie has not read this post.
    slug: 'chiropractic-x-ray',
    title: 'Chiropractic X-Ray: Why a Gonstead Chiropractor Asks for One',
    description:
      'When a chiropractic X-ray helps and when it doesn’t, what it shows, how much radiation it involves, pregnancy, and where to get one near our Cheras clinic.',
    datePublished: '2026-12-23',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    heroImage: {
      src: '/img/hero-consult-xray.webp',
      alt: 'Chiropractor explaining a full-length spinal X-ray on a lightbox to a patient in a gown at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'Why does a chiropractor ask for an X-ray?',
        a: 'To check for anything that would make an adjustment unsuitable, such as a fracture or bone disease, and to see how the joints, disc spaces and alignment of your spine look before deciding what to adjust.',
      },
      {
        q: 'Does everyone need an X-ray before chiropractic?',
        a: 'No. A chiropractic X-ray is taken when your history and examination suggest it would change the plan. For recent, ordinary back pain with no warning signs, an X-ray usually adds little.',
      },
      {
        q: 'When is an X-ray before chiropractic a good idea?',
        a: 'After a fall or accident, when your bones may be thin, with warning signs such as fever, unexplained weight loss or night pain, with a curve or slip in the spine, or when pain is not settling as expected.',
      },
      {
        q: 'How much radiation is in a spine X-ray?',
        a: 'A lower back X-ray is roughly the same as six months of the natural background radiation everyone receives, and a chest X-ray about ten days’ worth. Small, but doses add up, so an X-ray is only taken when it is needed.',
      },
      {
        q: 'Where do I get the X-ray done?',
        a: 'At a hospital, because we do not take X-rays at the clinic. The nearest is the radiology department of Sunway Medical Centre Velocity, a short walk from our door in Sunway Velocity, Cheras. You bring the images back and your chiropractor goes through them with you.',
      },
    ],
    faqs: [
      {
        q: 'Can chiropractors read X-rays?',
        a: 'Yes. Reading plain X-rays of the spine is part of chiropractic training, and your chiropractor goes through your images with you. If a film shows something outside chiropractic, such as a suspected fracture or a problem with an organ, you are referred to a doctor.',
      },
      {
        q: 'Can I use an X-ray or MRI I already have?',
        a: 'Often, yes. Bring the images and the report to your first visit. If they are recent and show what your chiropractor needs, you may not need a new X-ray.',
      },
      {
        q: 'Is an MRI better than an X-ray for back pain?',
        a: 'They do different jobs. An X-ray shows bone and alignment; an MRI shows discs, nerves and other soft tissue, without radiation. Most people do not need an MRI to begin with. If your chiropractor thinks one would change the plan, they will say so and arrange the referral.',
      },
      {
        q: 'Can I say no to a chiropractic X-ray?',
        a: 'Yes. Your chiropractor will explain why they suggested it and what it would change. If it was meant to rule out something that would make an adjustment unsafe, they may hold off adjusting until that has been checked another way. Nothing is done without your agreement.',
      },
      {
        q: 'Does a chiropractic X-ray hurt?',
        a: 'No. You stand or lie still in position for a few seconds while each image is taken, and you feel nothing. If moving into position is painful, tell the radiology staff and they will help you.',
      },
    ],
    citations: [
      {
        claim:
          'NICE advises against routinely offering imaging in a non-specialist setting for people with low back pain, with or without sciatica, and to consider imaging in specialist settings only if the result is likely to change management.',
        source: 'National Institute for Health and Care Excellence, guideline NG59, "Low back pain and sciatica in over 16s: assessment and management", recommendations 1.1.4 and 1.1.6',
        url: 'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations',
      },
      {
        claim:
          'A narrative review concluded that spinal X-rays should not be routinely performed in chiropractic practice, that current guidance supports them mainly for trauma, spondyloarthropathy and progressive structural deformities such as adolescent idiopathic scoliosis, and that their use should be guided by clinical guidelines and clinician judgement.',
        source: 'Jenkins et al. (2018), Chiropractic & Manual Therapies, "Current evidence for spinal X-ray use in the chiropractic profession: a narrative review"',
        url: 'https://doi.org/10.1186/s12998-018-0217-8',
      },
      {
        claim:
          'Approximate effective doses for an average-sized adult: chest X-ray 0.1 mSv (about 10 days of natural background radiation), lumbar spine X-ray 1.4 mSv (about 6 months) and CT of the spine 8.8 mSv (about 3 years).',
        source: 'RadiologyInfo.org (Radiological Society of North America and American College of Radiology), "Radiation Dose", last reviewed 15 April 2025',
        url: 'https://www.radiologyinfo.org/en/info/safety-xray',
      },
      {
        claim:
          'Imaging findings of spine degeneration, such as disc degeneration, bulges and protrusions, are present in high proportions of people without any symptoms and increase with age.',
        source: 'Brinjikji et al. (2015), American Journal of Neuroradiology',
        url: 'https://doi.org/10.3174/ajnr.A4173',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc075, built via the persistence-content-builder skill (2026-12-02). Targets
    // "beginner yoga positions", "yoga position for beginners" and "yoga poses for beginners"
    // (320/mo each, Ubersuggest MY). "yoga for beginners" is not the target: its 49,500 is an
    // unstable spike. The Malaysian SERP is an AI Overview, Verywell Fit (31 poses), a pose
    // dictionary, YouTube and Kaiser Permanente; no Malaysian page and no safety section anywhere.
    // Angle: 8 poses each with an easier chair or cushion version, a timed 15-minute sequence,
    // which poses to skip or change, and a first class at the clinic built only on confirmed
    // facts (OPEN-ITEMS 11: no class length, no instructor name). Same character as
    // yoga-for-stress: four of its figures are reused and four new ones (beginner-yoga-*.webp) were
    // made with Higgsfield Nano Banana 2 from that post's master on 2026-12-02 (warrior 2 took a
    // second batch: a third arm, then both knees bent). Hero is a real class photo. Uses
    // EditorialIndex and TapTiles. No research narration. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    slug: 'beginner-yoga-poses',
    title: 'Beginner Yoga Positions: 8 Poses and How a First Class Runs',
    description:
      'Eight beginner yoga positions with easier chair versions, a 15-minute sequence, which poses to skip, and what your first yoga class in Cheras is like.',
    datePublished: '2026-12-02',
    author: 'Persistence Chiropractic Care',
    linksTo: 'yoga-classes',
    heroImage: {
      src: '/img/yoga-class-side-angle.webp',
      alt: 'Students in a wide standing lunge with one arm reaching overhead, each beside a folding chair, during a yoga class at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'What are the best yoga positions for beginners?',
        a: 'Mountain pose, a seated side stretch, a chair-supported forward fold, warrior 2, cat-cow, a seated forward bend, child’s pose and lying rest. Each has an easier version with a chair or cushion.',
      },
      {
        q: 'How long should a beginner practise yoga?',
        a: 'Ten to fifteen minutes, two or three times a week, is a good start. A short, regular routine tends to be easier to keep up than one long session now and then.',
      },
      {
        q: 'Do you need to be flexible to start yoga?',
        a: 'No. Flexibility tends to come with practice. Bend your knees, use a chair or cushion, and only go as far as feels like a comfortable stretch.',
      },
      {
        q: 'Which yoga poses should beginners avoid?',
        a: 'Anything that causes sharp pain, deep backbends, and long holds on sore wrists or knees. With high blood pressure, skip head-down poses; after the first trimester of pregnancy, rest on your side instead of your back.',
      },
      {
        q: 'What happens in a first yoga class?',
        a: 'At our clinic, a small group on a Saturday afternoon, with chairs provided. Tell the instructor about any pain or health condition before you start, and ask for an easier version of any pose.',
      },
    ],
    faqs: [
      {
        q: 'Which type of yoga is best for beginners?',
        a: 'Gentle, slower styles such as hatha, gentle yoga or chair yoga, where poses are explained and there is time to rest. Hot or fast-flowing classes are better left until you know the basic poses.',
      },
      {
        q: 'How quickly can a beginner build up a yoga routine?',
        a: 'Slowly. Keep the same short routine for two or three weeks, then add a minute or two, hold poses for a few more breaths, or try a class. Leave a rest day between sessions at first, and use it for a walk.',
      },
      {
        q: 'What should I wear to my first yoga class?',
        a: 'Comfortable clothes you can stretch in, such as leggings or track pants and a t-shirt. Yoga is usually done barefoot. In Malaysian heat, light breathable fabric and a bottle of water help.',
      },
      {
        q: 'Can I do yoga with back pain?',
        a: 'Often, yes, with gentle poses and smaller ranges. Stop if pain spreads down a leg or comes with numbness or weakness, and get it checked first if it followed a fall or keeps getting worse.',
      },
      {
        q: 'Should I eat before yoga?',
        a: 'A light snack an hour or two before is fine. A heavy meal right before can make folding forward or twisting uncomfortable, so leave a bit of a gap after a big lunch.',
      },
    ],
    citations: [
      {
        claim:
          'Adults should do muscle-strengthening activities at moderate or greater intensity that involve all major muscle groups on two or more days a week.',
        source:
          'Bull et al. (2020), World Health Organization 2020 guidelines on physical activity and sedentary behaviour, British Journal of Sports Medicine',
        url: 'https://doi.org/10.1136/bjsports-2020-102955',
      },
      {
        claim:
          'The World Health Organization recommends that adults aged 65 and over include multicomponent physical activity that emphasises functional balance and strength training on three or more days a week.',
        source:
          'Bull et al. (2020), World Health Organization 2020 guidelines on physical activity and sedentary behaviour, British Journal of Sports Medicine',
        url: 'https://doi.org/10.1136/bjsports-2020-102955',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    // Schedule pc062, built via the persistence-content-builder skill (2026-12-01). Targets
    // "knee pain and exercises" (480/mo, Ubersuggest MY), plus "physical therapy exercises for
    // knee pain" (260), "knee pain when squat" (170) and "knee pain on inside of knee" (170). The
    // Malaysian SERP is an AI Overview, a video, People Also Ask, Arthritis UK, Healthline and NHS
    // Inform; no Malaysian page. Every ranking page gives one generic list; this one matches
    // exercises to where the knee hurts (table), adds red flags first, a squatting section with
    // Malaysian daily life (LRT/MRT stairs, squat toilets, floor sitting), a 0 to 10 pain guide
    // and a weekly plan. Exercise spoke for the knee pain page (pc064, built 2026-12-09): linksTo,
    // the in-body link and the InlineQualifier now point at /conditions/knee-pain. Seven new illustrations
    // (knee-ex-*.webp), one character, Higgsfield Nano Banana 2 from a single master (the hero)
    // styled on chair-yoga-side-stretch, 2026-12-01. AI art, so no alt carries the Cheras
    // modifier. No research narration, per AGENTS.md. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    slug: 'knee-pain-exercises',
    title: 'Knee Pain Exercises: What to Do for Where It Hurts',
    description:
      'Knee pain exercises matched to where it hurts: gentle starters, strength builders, squatting without pain, how much pain is OK and when to get it checked.',
    datePublished: '2026-12-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'knee-pain',
    heroImage: {
      src: '/img/knee-ex-hero.webp',
      alt: 'Illustration of a woman sitting on a wooden chair holding her knee, with a soft golden glow over the front of the knee where it aches',
    },
    keyTakeaways: [
      {
        q: 'Are exercises good for knee pain?',
        a: 'For most everyday knee pain, yes. Keeping the knee moving and strengthening the muscles around it tends to ease pain and make stairs and walking easier, once the red flags have been checked.',
      },
      {
        q: 'What are the best exercises for knee pain?',
        a: 'Start with gentle ones such as quad sets, straight leg raises and sit-to-stands, then build up to step-ups, clamshells for the hip and calf raises. Which to favour depends on where your knee hurts.',
      },
      {
        q: 'How much pain is OK when exercising a sore knee?',
        a: 'Up to about 5 out of 10 during exercise is acceptable, as long as your knee is no worse the next morning. If it goes higher, do fewer repetitions, slow down or use a smaller range.',
      },
      {
        q: 'How often should you do knee pain exercises?',
        a: 'Gentle starters every day, strength exercises three days a week with a rest day between, and walking most days. Give it about six weeks before judging how much it has helped.',
      },
      {
        q: 'When should knee pain be checked before exercising?',
        a: 'Go to the emergency department if the knee is hot, red and swollen with a fever, or you cannot bear weight or the knee looks out of shape after an injury. Get it checked first if it swelled quickly after a twist or locks or gives way. See a doctor the same day if the calf is swollen, warm or tender, and go to the emergency department if you are also short of breath or have chest pain.',
      },
    ],
    faqs: [
      {
        q: 'What exercises should I avoid with knee pain?',
        a: 'Avoid whatever pushes your pain past about 5 out of 10 or leaves the knee worse the next day. For many people that means deep squats, kneeling, jumping and lots of stairs at first. Most of these can come back gradually as the knee gets stronger.',
      },
      {
        q: 'Is walking good for knee pain?',
        a: 'Usually, yes. Walking on flat ground keeps the knee moving and helps the muscles around it. Start with 10 to 15 minutes, wear supportive shoes, and build up slowly. Leave steep hills and long stair climbs until the knee feels stronger.',
      },
      {
        q: 'Is it OK to squat with knee pain?',
        a: 'Often it is, within limits. Squat to a chair, go only as deep as is comfortable and keep your knees in line with your toes. Build the depth over a few weeks rather than avoiding squats altogether.',
      },
      {
        q: 'Should I use heat or ice on knee pain?',
        a: 'Ice wrapped in a cloth for 10 to 15 minutes may help a knee that is newly swollen or sore after activity. Heat may suit a long-standing, stiff knee, especially before exercise. Use whichever feels better, and never put either straight on the skin.',
      },
      {
        q: 'Can I do knee exercises if I have arthritis?',
        a: 'Yes, and exercise is one of the main ways to look after an arthritic knee. Start with the gentle exercises, expect a little more aching for the first week or two, and build up slowly. If a joint is hot and swollen, let it settle and get advice first.',
      },
    ],
    citations: [
      {
        claim:
          'People with osteoarthritis should be offered therapeutic exercise tailored to their needs, such as local muscle strengthening and general aerobic fitness, and advised that joint pain may increase when they start.',
        source: 'National Institute for Health and Care Excellence (NICE), guideline NG226, Osteoarthritis in over 16s: diagnosis and management (2022)',
        url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations',
      },
      {
        claim:
          'Exercise is recommended for patellofemoral (kneecap) pain, and combining hip and knee exercises is recommended in preference to knee exercises alone.',
        source: 'Crossley et al. (2016), 2016 Patellofemoral pain consensus statement, part 2, British Journal of Sports Medicine',
        url: 'https://doi.org/10.1136/bjsports-2016-096268',
      },
      {
        claim:
          'During exercise for a knee problem, pain of 0 to 5 out of 10 is acceptable; exercise should not make knee pain worse overall, and pain should be no worse the morning after.',
        source: 'NHS inform (Scotland), "Exercises for knee muscle and joint problems"',
        url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-knee-problems/',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc060, built via the persistence-content-builder skill (2026-12-01). Targets the
    // "what is chiropractic" cluster in Ubersuggest MY on 2026-12-01: "define chiropractic" 260/mo
    // (the schedule said 480), "what is chiropractic" 170, "what is chiropractic therapy" 170,
    // "what does a chiropractor do" 70. The Malaysian SERP is an AI Overview, Wikipedia and
    // overseas authorities (NCCIH, Johns Hopkins, Ontario and UK associations, Better Health
    // Victoria); no Malaysian page. Angle: a job table, the adjustment and the pop, a "seen for /
    // not for" table, normal soreness vs see-a-doctor signs, and Malaysia's T&CM registration.
    // Kept clear of /blog/chiropractor-vs-doctor (registration detail) and /what-to-expect (the
    // first-visit timeline) by linking both instead of repeating them; back cracking stays one
    // paragraph because pc058 owns it. All images are real clinic photos. No research narration,
    // per AGENTS.md. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    slug: 'what-is-chiropractic',
    title: 'What Is Chiropractic? What a Chiropractor Actually Does',
    description:
      'Chiropractic, defined simply: what chiropractors assess and adjust, what an adjustment is, what it is and isn’t for, and how it’s regulated in Malaysia.',
    datePublished: '2026-12-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    heroImage: {
      src: '/img/hero-adjustment.webp',
      alt: 'Gonstead chiropractic adjustment at Persistence Chiropractic Care, Cheras Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'What is chiropractic?',
        a: 'Chiropractic is a hands-on health profession that looks after problems with the spine, joints and the muscles and nerves around them. Chiropractors adjust joints that are not moving well, by hand, without medicine or surgery.',
      },
      {
        q: 'What does a chiropractor do?',
        a: 'A chiropractor takes your history, examines how your spine and joints move, adjusts the ones that need it, and gives you exercises and advice. They refer you on when a doctor or another professional is a better fit.',
      },
      {
        q: 'What is a chiropractic adjustment?',
        a: 'A quick, controlled push by hand to one joint that is not moving freely, to help it move better. The popping sound is gas released inside the joint, not bones going back into place.',
      },
      {
        q: 'What do people see a chiropractor for?',
        a: 'Mostly back pain, neck pain, joint stiffness and headaches that start in the neck. Chiropractic is not for infections, fractures, chest pain or replacing medical care.',
      },
      {
        q: 'How is chiropractic regulated in Malaysia?',
        a: 'Chiropractic is a recognised practice area under the Traditional and Complementary Medicine Act, and chiropractors register with the T&CM Council under the Ministry of Health.',
      },
    ],
    faqs: [
      {
        q: 'Is chiropractic the same as physiotherapy?',
        a: 'No, though they overlap. Chiropractic focuses on how joints, especially in the spine, are moving and uses adjustments by hand. Physiotherapy leans more on exercise, strength and movement retraining. Many people do well with both, and our clinic offers each.',
      },
      {
        q: 'Do chiropractors only work on the back?',
        a: 'No. The spine is the main focus, but chiropractors also assess and adjust the neck, shoulders, hips, knees, ankles and other joints, and look at how one area affects another.',
      },
      {
        q: 'Does a chiropractic adjustment hurt?',
        a: 'Usually not. Most people feel pressure and a quick movement, sometimes with a pop. Some feel mild soreness for a day or two afterwards, a bit like after exercise. Tell your chiropractor if anything feels wrong during or after a visit.',
      },
      {
        q: 'Do I need a referral to see a chiropractor in Malaysia?',
        a: 'No. You can book directly. If you have seen a doctor or had scans for the same problem, bring the reports along, as they help with the assessment.',
      },
      {
        q: 'How many chiropractic sessions will I need?',
        a: 'It depends on the problem, how long you have had it and how your body responds. Many people come more often at the start and then space visits out. Your chiropractor should explain a plan after the first assessment and review it as you go.',
      },
    ],
    citations: [
      {
        claim:
          'Chiropractic is a licensed health care profession whose care typically involves manual therapy, often including spinal manipulation, usually delivered by hand as a quick and gentle thrust with the purpose of improving joint motion and function.',
        source: 'National Center for Complementary and Integrative Health (NCCIH), "Chiropractic: In Depth"',
        url: 'https://www.nccih.nih.gov/health/chiropractic-in-depth',
      },
      {
        claim:
          'Some people experience mild soreness or discomfort after spinal manipulation, which usually resolves within 12 to 48 hours, and chiropractors refer patients to other health care providers when chiropractic care is not appropriate.',
        source: 'Better Health Channel, Department of Health, Victoria, "Chiropractic care"',
        url: 'https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/chiropractic',
      },
      {
        claim:
          'Under the Traditional and Complementary Medicine (Recognized Practice Areas) Order 2017, chiropractic is a recognised practice area, and practitioners must apply to the T&CM Council for registration.',
        source: 'Thoo & Partners, "Registration of Traditional and Complementary Medicine Practitioners"',
        url: 'https://www.thoopartners.com/registration-of-traditional-and-complementary-medicine-practitioners/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    // Schedule pc063, built via the persistence-content-builder skill (2026-12-01). Targets
    // "posture corrector" (590/mo, a shopping SERP) and "posture corrector exercises" (140). The
    // Malaysian SERP for "do posture correctors work" is an AI Overview, a Facebook group, a Reddit
    // thread and a brace brand's blog; the informational pages ranking globally (HSS, Healthline,
    // GoodRx) all say bad posture causes pain. Angle: a types table, "yes while you wear one",
    // the honest posture and pain point (Swain 2020: no agreement that postures cause back pain),
    // a how-to-use table with Malaysian heat, four illustrated exercises, and when to get checked.
    // /services/posture-correction keeps the commercial intent and is linksTo. Six new
    // illustrations (posture-corrector-*.webp), one character, made with Higgsfield Nano Banana 2
    // on 2026-12-01 from a single master (the hero) styled on chair-yoga-side-stretch; the brace
    // image was redone for shoes and the doorway stretch took two tries. AI art, so no alt carries
    // the Cheras modifier. No research H2, per the user. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    slug: 'do-posture-correctors-work',
    title: 'Do Posture Correctors Work? What a Brace Can and Can’t Do',
    description:
      'A posture corrector can pull your shoulders back while you wear it. What happens when it comes off, how to use one, and the exercises that do what it can’t.',
    datePublished: '2026-12-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'posture-correction',
    heroImage: {
      src: '/img/posture-corrector-hero.webp',
      alt: 'Illustration of a man sitting upright at a desk with a laptop, seen from behind, wearing a black figure-8 posture corrector brace that crosses in an X on his upper back',
    },
    keyTakeaways: [
      {
        q: 'Do posture correctors work?',
        a: 'While you wear one, yes: a posture corrector pulls your shoulders back and reminds you to sit up. There is little sign it changes your posture once it comes off, so it works best as a short-term reminder alongside exercise.',
      },
      {
        q: 'Is a posture corrector worth buying?',
        a: 'It can be, if you want a short-term reminder to sit up during long spells at a desk and you plan to wean off it within a few weeks. If you are hoping it will change your posture or settle pain by itself, the money is better spent on time for exercise and a better desk setup.',
      },
      {
        q: 'How long should you wear a posture corrector each day?',
        a: 'Start with 15 to 30 minutes and build up to an hour or two at most, during focused desk work. Do not sleep in it, and take it off if your arms tingle or your armpits get sore.',
      },
      {
        q: 'What works better than a posture corrector?',
        a: 'Moving often through the day, a better desk setup and a few minutes of posture exercises most days, such as chin tucks, wall angels, band pull-aparts and a doorway chest stretch.',
      },
      {
        q: 'When should posture be checked instead of braced?',
        a: 'When pain, tingling or numbness spreads into an arm, pain keeps coming back, a neck hump is new or growing, or a child or teenager has uneven shoulders or a curve in the back.',
      },
    ],
    faqs: [
      {
        q: 'Should a teenager wear a posture corrector?',
        a: 'Usually not as a first step. A teenager who slouches is generally better off with more movement, sport and a few posture exercises. Uneven shoulders, one hip higher than the other or a visible curve in the back should be assessed, because that can be scoliosis, which needs a proper check rather than an online brace.',
      },
      {
        q: 'Can I sleep in a posture corrector?',
        a: 'No. Lying down already takes the load off your spine, and a brace at night can press on nerves and skin without you noticing. A supportive pillow and a comfortable sleeping position matter more.',
      },
      {
        q: 'Can a posture corrector make your posture worse?',
        a: 'Not directly, but leaning on one for months instead of building strength can leave you feeling slumped the moment it comes off. Used briefly as a reminder, with exercises alongside, it is unlikely to cause problems.',
      },
      {
        q: 'Do posture correctors help a hunchback or scoliosis?',
        a: 'A posture corrector may remind you to stand taller, but it will not reshape a curve in the bones. A rounded upper back that does not straighten when you stand tall, or a sideways curve, needs proper assessment. Scoliosis braces are a different, prescribed device for growing children.',
      },
      {
        q: 'How long does it take to improve posture?',
        a: 'Usually weeks to months of regular exercise and more movement through the day, and the change in how you sit tends to be modest. Breaking up long spells of sitting can help from the first day.',
      },
    ],
    citations: [
      {
        claim:
          'In a randomised trial of 38 overhead athletes with forward-head and rounded-shoulder posture, a tensioned scapular brace reduced the forward shoulder angle while it was being worn, though the changes in muscle activity were highly variable.',
        source: 'Cole et al. (2013), Journal of Athletic Training',
        url: 'https://doi.org/10.4085/1062-6050-48.1.13',
      },
      {
        claim:
          'A scoping review found only six studies of posture-correcting shirts, of poor to fair quality and all in pain-free people, giving very low confidence in the evidence; the authors concluded their use for musculoskeletal pain is not supported.',
        source: 'Palsson et al. (2019), Scandinavian Journal of Pain',
        url: 'https://doi.org/10.1515/sjpain-2019-0005',
      },
      {
        claim:
          'A review of 41 systematic reviews found no consensus that spinal postures or physical exposures such as sitting, standing or bending cause low back pain; associations were reported, but not causation.',
        source: 'Swain, Pan, Owen, Schmidt & Belavy (2020), Journal of Biomechanics',
        url: 'https://doi.org/10.1016/j.jbiomech.2019.08.006',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    // Schedule pc074, built via the persistence-content-builder skill (2026-12-01). Targets
    // "yoga for stress management" (880/mo in Ubersuggest MY on 2026-12-01, up from 720 on the
    // schedule; "release stress yoga" 880, "stress yoga" 260). Slug kept as scheduled. The
    // Malaysian SERP is an AI Overview, a PMC review, a YouTube class and overseas explainers
    // (Healthline, Stanford, a US digital physio); every routine on page one is floor only and
    // none has a weekly plan. Angle: a desk routine done in an office chair, a 10 minute evening
    // routine, one counted breath, a weekly plan, which class type suits stress, and when stress
    // needs more than yoga with Malaysian support lines (Talian HEAL 15555, 8am to midnight daily,
    // and Befrienders KL 03-7627 2929, 24 hours; both checked 2026-12-01 via The Star, Malay Mail
    // and findahelpline.com). No research H2, per the user (see pc059). No mental health outcome
    // promises. Eight new figures (yoga-stress-*.webp), one character in the house style, made
    // with Higgsfield Nano Banana 2 on 2026-12-01: a master (breathing) generated with
    // chair-yoga-side-stretch as the style reference, then every pose with the master as the
    // character reference. Squeeze, twist and legs up the wall each took a second try (arrows
    // pointing out, no twist, legs on two walls). AI art, so no alt carries the Cheras modifier. Hero is a real class
    // photo, so its alt keeps the Cheras modifier. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    slug: 'yoga-for-stress',
    title: 'Yoga for Stress Management: A Calmer Body After a Long Week',
    description:
      'Yoga for stress management you can fit into a busy week: a 5-minute desk routine, a 10-minute evening wind-down, one breathing exercise and when to get help.',
    datePublished: '2026-12-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'yoga-classes',
    heroImage: {
      src: '/img/yoga-class-seated-stretch.webp',
      alt: 'A row of students seated on mats reaching forward over their outstretched legs during a yoga class at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'Can yoga help with stress?',
        a: 'It may. Slow movement and slow breathing can help tight shoulders and a racing mind settle, and many people feel calmer after even one short session. Yoga does not change what is causing the stress, so it works best as one part of how you look after yourself.',
      },
      {
        q: 'What are the best yoga poses for stress?',
        a: 'Gentle ones you can breathe slowly in: a shoulder squeeze and drop, a seated side stretch and twist, cat-cow, child’s pose and legs up the wall. A long, slow breath out matters as much as the pose itself.',
      },
      {
        q: 'How often should you do yoga for stress?',
        a: 'A little and often. Five minutes on workdays, ten minutes on three or four evenings, and a gentle class once a week is a realistic plan. If that is too much, start with two or three minutes of slow breathing a day.',
      },
      {
        q: 'Can you do yoga for stress at your desk?',
        a: 'Yes. A 5-minute routine in your office chair, with slow breathing, a shoulder squeeze, a side stretch and a gentle twist, needs no mat and no change of clothes.',
      },
      {
        q: 'When is stress more than yoga can handle?',
        a: 'When sleep has been poor for weeks, you are having panic attacks, you feel low most days for two weeks or more, or you have thoughts of harming yourself. Talk to a doctor, call Talian HEAL 15555 or Befrienders KL on 03-7627 2929, or call 999 in an emergency.',
      },
    ],
    faqs: [
      {
        q: 'Which type of yoga is best for stress?',
        a: 'Slower, gentler styles usually suit stress best: restorative, yin, hatha or chair yoga, where there is time to breathe and rest. Fast or hot classes can feel good as a release for some people, but they can also feel like one more thing to push through.',
      },
      {
        q: 'How long does it take for yoga to help with stress?',
        a: 'Many people feel a little calmer during or straight after a short session, especially when it includes slow breathing. Feeling less wound up day to day tends to take a few weeks of regular practice, and it varies from person to person.',
      },
      {
        q: 'Can yoga help with anxiety?',
        a: 'Yoga and slow breathing may help some people feel calmer and more in control of their body when they are anxious. If anxiety is affecting your sleep, work or relationships, speak to a doctor, who can talk you through the options. Yoga can sit alongside that, if it helps.',
      },
      {
        q: 'Is it better to do yoga for stress in the morning or at night?',
        a: 'Whichever you will actually keep doing. A short morning or desk routine can help you start the day less tense, while a slow evening routine may help you wind down before bed. Many people find a few minutes at both ends of the day works well.',
      },
      {
        q: 'Can I do yoga for stress if I am not flexible?',
        a: 'Yes. Yoga for stress is about slowing down and breathing, not touching your toes. Use a chair, cushions or a wall for support, bend your knees whenever you need to, and only go as far as feels comfortable.',
      },
    ],
    citations: [
      {
        claim:
          'A systematic review of 28 randomised trials in healthy adults found that 21 reported a single session of yoga, meditation or breathing exercises reduced acute stress reactivity, measured physically or psychologically.',
        source: 'Mandlik, Siopis, Nguyen, Ding & Edwards (2023), Stress and Health',
        url: 'https://doi.org/10.1002/smi.3324',
      },
      {
        claim:
          'A systematic review of slow breathing techniques (fewer than 10 breaths a minute) in healthy people linked them with changes in heart rate variability and with greater comfort and relaxation and less anxiety and arousal.',
        source: 'Zaccaro et al. (2018), Frontiers in Human Neuroscience',
        url: 'https://doi.org/10.3389/fnhum.2018.00353',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    // Schedule pc059, built via the persistence-content-builder skill (2026-12-01). Targets
    // "kinesiology tape" (4,400/mo, Ubersuggest MY; "kinesio taping" and "kt tape" 4,400 each).
    // The Malaysian SERP is shops at #2 to #4 (Shopee, a pharmacy, a running store) under an AI
    // Overview, then overseas explainers (Healthline, HSS, a US ortho group); no Malaysian clinic
    // page in the top 20. Angle: plain honesty about what tape can do (no better than sham,
    // Parreira 2014, stated in a takeaway and the bottom line; the research H2 was cut on
    // 2026-12-01 at the user's request, so the Wu 2022 knee citation went with it), a tape vs
    // rigid tape vs brace table, a body part table with
    // "get it checked instead" signs, and Malaysian heat and sweat. Kase (the inventor) was a
    // chiropractor, per Wikipedia's history of the product; stated, not cited. Craighead 2017 has
    // a declared conflict (one author advises Performance Health); cited only for the modest skin
    // blood flow finding, which the post says does not mean faster healing. linksTo physiotherapy,
    // the first post to do so. Hero is the real clinic taping photo. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    slug: 'kinesiology-tape',
    title: 'Kinesiology Tape: What It Does and When It Helps',
    description:
      'What kinesiology tape actually does, what the research says, how to put it on and take it off, and when a sore knee, ankle or shoulder needs more than tape.',
    datePublished: '2026-12-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'physiotherapy',
    heroImage: {
      src: '/img/rehab-ankle.webp',
      alt: 'Practitioner applying kinesiology tape to a patient’s ankle at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'What is kinesiology tape?',
        a: 'A thin, stretchy cotton tape with a heat-activated glue that moves with your skin. KT tape and kinesio tape are names for the same thing. It was developed in the 1970s by Kenzo Kase, a Japanese chiropractor.',
      },
      {
        q: 'What does kinesiology tape do?',
        a: 'Most likely it changes the sensations coming from the skin, which may ease pain for a while and make you more aware of how you move.',
      },
      {
        q: 'Does kinesiology tape work?',
        a: 'It may take the edge off pain for a while, but it does about as well as a strip of tape stuck on without any stretch, and it does not deal with the cause. It works best as a support to exercise rather than on its own.',
      },
      {
        q: 'Can you sleep with kinesiology tape on?',
        a: 'Yes. Kinesiology tape is made to stay on day and night for several days, so sleeping in it is normal. Take it off if it itches, feels too tight or keeps you awake.',
      },
      {
        q: 'When should you see someone instead of taping?',
        a: 'When a joint gives way, locks or swells quickly after an injury, when you cannot put weight on it, when pain comes with numbness or weakness, or when you keep taping the same spot for months.',
      },
    ],
    faqs: [
      {
        q: 'How long can you leave kinesiology tape on?',
        a: 'Most strips are made to last three to five days, though in Malaysian heat they often start lifting sooner. Take it off earlier if the skin itches, burns or looks red, and give the skin a day or so before putting on a new strip.',
      },
      {
        q: 'Can you shower or swim with kinesiology tape on?',
        a: 'Yes. The glue is water resistant, so showering is fine once it has had about half an hour to set. Pat it dry with a towel instead of rubbing. Swimming, especially in a chlorinated pool, tends to loosen the edges sooner.',
      },
      {
        q: 'Does the colour of kinesiology tape matter?',
        a: 'No. Black, beige, blue and pink tape all do the same thing. The colour is purely personal preference, whatever the packaging suggests.',
      },
      {
        q: 'Can kinesiology tape make pain worse?',
        a: 'Tape rarely makes the underlying problem worse, but it can irritate the skin, especially if the ends were stretched or it stayed on too long, and a small share of people react to the glue. If pain goes up with tape on, take it off. Tape can also make it easier to overdo an activity your body is not ready for yet.',
      },
      {
        q: 'Can I put kinesiology tape on myself, or do I need a physiotherapist?',
        a: 'You can put it on yourself, and plenty of people do. Having a physiotherapist show you once is worth it, because the useful pattern depends on what is actually wrong, and a quick assessment can also tell you whether tape is the right idea at all.',
      },
    ],
    citations: [
      {
        claim:
          'A systematic review of 12 randomised trials in people with musculoskeletal conditions found Kinesio Taping was no better than sham taping or active comparisons. Where it came out ahead, the effects were small and probably not clinically significant, or the trials were of low quality.',
        source: 'Parreira, Costa, Hespanhol, Lopes & Costa (2014), Journal of Physiotherapy',
        url: 'https://doi.org/10.1016/j.jphys.2013.12.008',
      },
      {
        claim:
          'A meta-analysis of 17 controlled trials in chronic musculoskeletal pain found Kinesio taping gave better pain relief than minimal intervention, but it was not shown to be better than other approaches for pain or disability.',
        source: 'Lim & Tay (2015), British Journal of Sports Medicine',
        url: 'https://doi.org/10.1136/bjsports-2014-094151',
      },
      {
        claim:
          'In a laboratory study, kinesiology tape modestly increased skin blood flow, regardless of the tension it was applied with.',
        source: 'Craighead, Shank, Volz & Alexander (2017), Journal of Performance Health Research',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8439387/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    // Schedule pc057, built via the persistence-content-builder skill (2026-11-08). Targets "how
    // often should you see a chiropractor" (10/mo, Ubersuggest MY); a conversion piece for bundle
    // buyers. A Cheras neighbour already owns the "honest, no lifetime plan" framing in a long
    // post, so this one wins on the trial numbers nobody quotes properly: Haas 2014 (more visits,
    // modest effect), Pasquier 2019 (frequency made no significant difference) and Eklund 2018
    // (maintenance helped early responders, about 13 fewer bad days a year, at about two more
    // visits). The Eklund title and finding contain the banned word, so both are paraphrased.
    // No visit count is promised anywhere; the RM588 bundle is quoted as a bundle total only
    // (lib/pricing.ts) and framed as a starting point. The legacy FAQ "How many sessions will I
    // need?" in lib/faqs.ts ("months in fact") and the meta description of
    // less-pain-more-gain-with-regular-chiropractic-care ("stopping early tends to undo the
    // progress") read more promissory than this post; flagged for the client, not changed here.
    // Hero is an AI illustration (Higgsfield Z Image, 2026-11-08). No lastReviewed until Valerie
    // reads it.
    slug: 'how-often-to-see-a-chiropractor',
    title: 'How Often Should You See a Chiropractor? What Research Says',
    description:
      'How often to see a chiropractor at the start and later, what research says about more visits and maintenance care, how a plan is reviewed, and when to stop.',
    datePublished: '2026-11-08',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    heroImage: {
      src: '/img/blog-how-often-chiropractor-hero.webp',
      alt: 'Illustration of a woman in a headscarf marking days on a large wall calendar with a pen',
    },
    keyTakeaways: [
      {
        q: 'How often should you see a chiropractor?',
        a: 'It depends on the assessment. Visits are often once or twice a week for the first few weeks of a new problem, then spread out as you improve, and many people stop once they are managing on their own.',
      },
      {
        q: 'Do more chiropractic visits give better results?',
        a: 'Not by much. In a trial of chronic low back pain, the number of visits had only modest effects, and a review found frequency made no significant difference to outcomes.',
      },
      {
        q: 'Do I need maintenance chiropractic care?',
        a: 'Not necessarily. A trial found regular maintenance visits gave about 13 fewer days of bothersome back pain a year, but only in people who had already responded well, and at the cost of extra visits.',
      },
      {
        q: 'How do I know when to stop seeing a chiropractor?',
        a: 'When you have reached your goals and know what to do if it flares. A good plan has review points where spacing out or stopping is discussed openly.',
      },
      {
        q: 'Should I buy a package of visits upfront?',
        a: 'Start with an assessment instead. A fixed number of visits sold before anyone knows how you respond is hard to justify from the research.',
      },
    ],
    faqs: [
      {
        q: 'Is it bad to see a chiropractor too often?',
        a: 'Frequent visits are not usually harmful in themselves, but they may not add much. Research suggests more visits give only modest extra benefit, so a plan that relies on very frequent visits for months without review is worth questioning.',
      },
      {
        q: 'How often should I see a chiropractor for lower back pain?',
        a: 'Often once or twice a week for the first few weeks, then less often as it settles. Most guidelines put exercise and staying active at the centre of lower back pain care, so the visits should come with a home programme.',
      },
      {
        q: 'How often should I see a chiropractor for neck pain or posture?',
        a: 'Similar to back pain at the start, then spaced out. Posture work in particular depends on the exercises you do between visits, so expect the visits to taper while the exercise continues.',
      },
      {
        q: 'Can I see a chiropractor only when I have pain?',
        a: 'Yes. Coming back when symptoms return is a reasonable approach, and in the main maintenance trial it was what the comparison group did. Maintenance visits are an option for some people with recurring pain, not a requirement.',
      },
      {
        q: 'How long is each chiropractic visit?',
        a: 'At our clinic, a first visit is longer because it includes the full assessment. Most follow up chiropractic visits take around 15 to 30 minutes, and physiotherapy follow ups around 45 to 60 minutes.',
      },
    ],
    citations: [
      {
        claim:
          'In a randomised trial of people with chronic low back pain given 0, 6, 12 or 18 sessions of spinal manipulation, the number of visits had modest effects. Twelve visits gave the most favourable results but was not well distinguished from the other doses.',
        source: 'Haas, Vavrek, Peterson, Polissar & Neradilek (2014), The Spine Journal',
        url: 'https://doi.org/10.1016/j.spinee.2013.07.468',
      },
      {
        claim:
          'A scoping review of spinal manipulation frequency and dosage found that frequency did not significantly affect clinical outcomes during and after a period of care in the studies included.',
        source: 'Pasquier, Daneau, Marchand, Lardon & Descarreaux (2019), Chiropractic & Manual Therapies',
        url: 'https://doi.org/10.1186/s12998-019-0244-0',
      },
      {
        claim:
          'In a pragmatic randomised trial of people with recurrent or persistent low back pain who had responded well to initial chiropractic care, scheduled maintenance visits led to about 12.8 fewer days with bothersome pain over a year compared with symptom guided care, with about 1.7 more visits. The authors concluded maintenance care should be considered an option.',
        source: 'Eklund et al. (2018), the Nordic Maintenance Care trial, PLoS One',
        url: 'https://doi.org/10.1371/journal.pone.0203029',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc027, built via the persistence-content-builder skill (2026-11-08). Targets
    // "sciatica vs piriformis syndrome" (140/mo, SD 7, Ubersuggest MY). Existing coverage was
    // shallow: one FAQ and one cause bullet on /conditions/sciatica, and an exercise table on
    // /blog/sciatica-exercises, which this post links to rather than repeats. Competitors present
    // piriformis syndrome as settled and use keyword stuffing; none rates how much each clue tells
    // you or explains the debate. This post's table does the first, and Hopayian 2010 and Smoll
    // 2010 carry the second. Deliberately NOT said: that the nerve running through the muscle
    // causes the syndrome (Smoll: no more common in patients), or that a nerve "never" pierces it.
    // "Diagnosis of exclusion" is paraphrased as "spinal causes are usually ruled out first",
    // since no cited source uses the phrase. The Gregory 2008 citation title contains the banned
    // word, so it is described instead. Images are AI illustrations (Higgsfield Z Image,
    // 2026-11-08). No lastReviewed until Valerie reads it.
    slug: 'sciatica-vs-piriformis-syndrome',
    title: 'Sciatica vs Piriformis Syndrome: How to Tell Them Apart',
    description:
      'Sciatica vs piriformis syndrome: the difference, why the diagnosis is debated, the clues and how much each tells you, how a clinician checks, and red flags.',
    datePublished: '2026-11-08',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sciatica',
    heroImage: {
      src: '/img/blog-sciatica-vs-piriformis-hero.webp',
      alt: 'Illustration of a man sitting on an office chair, leaning forward uncomfortably with his hands on his thighs',
    },
    keyTakeaways: [
      {
        q: 'What is the difference between sciatica and piriformis syndrome?',
        a: 'Sciatica is the symptom, nerve pain down the back of the leg. Piriformis syndrome is one possible cause, where the sciatic nerve is irritated by a muscle deep in the buttock rather than in the spine.',
      },
      {
        q: 'Which is more common, sciatica from the spine or piriformis syndrome?',
        a: 'Sciatica from the spine, usually a disc. Research estimates of piriformis syndrome range from under 1% to around 15% of the number of disc herniations.',
      },
      {
        q: 'Is piriformis syndrome a real diagnosis?',
        a: 'Probably, but it is debated. There is no agreed test, so spinal causes are usually ruled out first before it is considered.',
      },
      {
        q: 'What is the best clue that it is coming from the spine?',
        a: 'Numbness, weakness or a reflex change in the leg points towards a nerve root in the spine. Pain past the knee and pain on coughing also lean that way.',
      },
      {
        q: 'Can you have both at once?',
        a: 'Yes. When a nerve root in the back is irritated, the buttock muscles often tighten too, so a sore piriformis can sit on top of a spinal problem.',
      },
    ],
    faqs: [
      {
        q: 'Does piriformis syndrome show up on an MRI?',
        a: 'Usually not in a way that confirms it. An MRI is mainly used to look at the lower spine, and a normal spine scan with a matching buttock pattern is part of what makes piriformis syndrome more likely. Specialised scans of the buttock exist but are not routine.',
      },
      {
        q: 'Can sitting on a wallet cause piriformis syndrome?',
        a: 'Sitting for long periods on a thick wallet or a hard seat presses on the buttock and is a commonly reported trigger for buttock and leg pain. Moving the wallet to a front pocket and breaking up long drives is an easy change worth trying.',
      },
      {
        q: 'Does stretching the piriformis help sciatica?',
        a: 'It may ease buttock tightness for some people, but if the nerve is being irritated in the spine, buttock stretches alone are unlikely to settle it. Our sciatica exercises guide matches the exercises to the likely cause.',
      },
      {
        q: 'How long does piriformis syndrome last?',
        a: 'It varies. Many people improve over a few weeks to a few months as the muscle settles and sitting habits change. Pain that keeps returning, or that comes with numbness or weakness, should be reassessed, because the cause may be in the spine instead.',
      },
      {
        q: 'Should I see a chiropractor or a physiotherapist for piriformis syndrome?',
        a: 'Either can assess it. What matters most is that the lower back is checked as well as the buttock. At our clinic, chiropractors and physiotherapists work together, so the assessment decides whether care focuses on the spine, the hip and buttock muscles, or both.',
      },
    ],
    citations: [
      {
        claim:
          'A systematic review of the clinical features of piriformis syndrome noted the condition has been described for over 70 years yet remains controversial, cited a survey in which only 21 of 29 rehabilitation specialists in the USA believed it exists, and found the most common features were buttock pain, tenderness over the greater sciatic notch and pain aggravated by sitting.',
        source: 'Hopayian, Song, Riera & Sambandan (2010), European Spine Journal',
        url: 'https://doi.org/10.1007/s00586-010-1504-9',
      },
      {
        claim:
          'Across 6,062 cadavers, the sciatic nerve passed through or around the piriformis in an unusual way in 16.9%, compared with 16.2% in surgical cases of piriformis syndrome, suggesting the variation may not be as important in causing the syndrome as previously thought.',
        source: 'Smoll (2010), Clinical Anatomy',
        url: 'https://doi.org/10.1002/ca.20893',
      },
      {
        claim: 'Acute lumbar disc herniations are the most common cause of sciatica.',
        source: 'Gregory, Seto, Wortley & Shugart (2008), a review of acute lumbar disc pain in American Family Physician',
        url: 'https://pubmed.ncbi.nlm.nih.gov/18841731/',
      },
      {
        claim:
          'The diagnosis of piriformis syndrome is not easy and is based on clinical history and presentation, with spinal stenosis and disc problems among the conditions that can mimic it.',
        source: 'Hicks, Lam & Varacallo, Piriformis Syndrome, StatPearls',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK448172/',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc048, built via the persistence-content-builder skill (2026-11-08). Targets
    // "forward head posture" (320/mo, SD 38, informational, Ubersuggest MY), retargeted from
    // "how to fix forward head posture" (70). /services/posture-correction already ranks #8 MY
    // for this phrase, so the post stays informational and passes clinic intent up to it.
    // Every competitor leads with model based head weight figures; this post explains they come
    // from a computer model (Hansraj 2014) instead of repeating them. Angles nobody else has: a
    // phone side photo self-check (not the wall check, which neck-hump owns), the honest
    // "linked in adults, snapshot data, absent in teens" reading of Mahmoud 2019 (NOT "weakly
    // linked": r is about -0.55), and the realistic size of change (Xing 2026: about 3.4 degrees
    // CVA, low to moderate certainty). The five exercises repeat nothing from tech-neck,
    // neck-hump or the posture-correction FAQ. Sleep is left to pc066. Images are AI
    // illustrations (Higgsfield Z Image, 2026-11-08). No lastReviewed until Valerie reads it.
    slug: 'forward-head-posture',
    title: 'Forward Head Posture: Causes, a Self-Check and Exercises',
    description:
      'What forward head posture is, a quick side photo check, what causes it, what the research says about neck pain, five exercises, and how long change takes.',
    datePublished: '2026-11-08',
    author: 'Persistence Chiropractic Care',
    linksTo: 'posture-correction',
    heroImage: {
      src: '/img/blog-forward-head-posture-hero.webp',
      alt: 'Illustration of a man standing in side profile with his head carried forward and looking down, with a golden glow at the back of his neck',
    },
    keyTakeaways: [
      {
        q: 'What is forward head posture?',
        a: 'When the head sits in front of the shoulders instead of balanced on top. From the side, the ear lines up ahead of the middle of the shoulder.',
      },
      {
        q: 'How can I check for forward head posture at home?',
        a: 'Ask someone to take a side photo of you standing relaxed, with the phone at shoulder height. If your ear sits clearly in front of the middle of your shoulder, your head is carried forward.',
      },
      {
        q: 'Does forward head posture cause neck pain?',
        a: 'It is linked with neck pain in adults, but the studies are snapshots that cannot show cause, and there is no link in teenagers. Many people with a forward head have no pain.',
      },
      {
        q: 'Can exercise fix forward head posture?',
        a: 'Exercise can improve it, modestly. Trials in people with neck pain found about 3 degrees of change in the head and neck angle, with programmes of eight weeks or more doing better.',
      },
      {
        q: 'Do posture correctors help forward head posture?',
        a: 'They hold the shoulders back while worn but do not build the muscles that hold posture afterwards. Use one only as a short reminder, alongside exercise.',
      },
    ],
    faqs: [
      {
        q: 'How long does it take to improve forward head posture?',
        a: 'Most trials ran for six to twelve weeks, and longer programmes tended to show more change. Expect to notice your neck tiring less within a few weeks, and a measurable change in posture over two to three months of regular exercise.',
      },
      {
        q: 'Is forward head posture permanent?',
        a: 'Usually not. For most people it is a position they settle into rather than a fixed shape, which is why it often looks worse at the end of the day. A long standing rounded upper back with stiff joints changes more slowly, and an assessment can tell you how much of yours is habit.',
      },
      {
        q: 'Can forward head posture cause headaches?',
        a: 'It may contribute in some people, because the muscles at the base of the skull work harder when the head juts forward. The research link is not strong, though, and headaches have many causes. Headaches that are new, severe or changing should be checked by a doctor.',
      },
      {
        q: 'What is the best sleeping position for forward head posture?',
        a: 'Sleep has less effect on forward head posture than how you spend your waking hours. A pillow that keeps your head roughly level with your spine is sensible, but daytime habits and exercise matter more.',
      },
      {
        q: 'Can a chiropractor help with forward head posture?',
        a: 'A chiropractor can assess your posture, help free stiff joints in the neck and upper back that make it harder to sit tall, and give you an exercise plan. Changing posture still depends on the exercises and habits you keep up between visits, so we will not promise a corrected posture from adjustments alone.',
      },
    ],
    citations: [
      {
        claim:
          'A systematic review and meta-analysis of 15 cross sectional studies found adults with neck pain show more forward head posture than adults without, and forward head posture correlated with neck pain measures in adults and older adults. No association was found in adolescents.',
        source: 'Mahmoud, Hassan, Abdelmajeed, Moustafa & Silva (2019), Current Reviews in Musculoskeletal Medicine',
        url: 'https://doi.org/10.1007/s12178-019-09594-y',
      },
      {
        claim:
          'In 1,108 adolescents aged 17 grouped by neck posture, there was no significant difference in the odds of neck pain or headache between the posture groups.',
        source: 'Richards, Beales, Smith, O’Sullivan & Straker (2016), Physical Therapy',
        url: 'https://doi.org/10.2522/ptj.20150660',
      },
      {
        claim:
          'A meta-analysis of 10 randomised trials in people with neck pain found exercise improved the craniovertebral angle by a mean of about 3.4 degrees, with low to moderate certainty of evidence, and programmes of eight weeks or longer appeared more effective.',
        source: 'Xing, Wang, Zhao & Xu (2026), Journal of Pain Research',
        url: 'https://doi.org/10.2147/jpr.s614524',
      },
      {
        claim:
          'A systematic review of seven trials of exercise for forward head posture concluded that the precise relationship between forward head posture, musculoskeletal pain and improvements in both after exercise remains to be established.',
        source: 'Sheikhhoseini, Shahrbanian, Sayyadi & O’Sullivan (2018), Journal of Manipulative and Physiological Therapeutics',
        url: 'https://doi.org/10.1016/j.jmpt.2018.02.002',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc045, built via the persistence-content-builder skill (2026-11-08). Targets
    // "stiff neck" (880/mo, SD 52, informational, Ubersuggest MY), retargeted from "stiff neck
    // relief" (110). Global page one is US hospital and health publisher pages; the Malaysian
    // results are all clinic money pages, and none is a self-help guide or uses the local
    // "salah bantal" framing. This post's angle is the first 48 hours, a sourced
    // recovery course (HUNT 2013) and a sourced heat vs cold answer (Garra 2010: similar, pick
    // either). Nothing repeats the strength
    // exercises in tech-neck or neck-hump; screen setup stays with tech-neck, arm symptoms with
    // /conditions/pinched-nerve, trauma with /conditions/whiplash. /conditions/neck-pain keeps
    // the clinic searches. The cracking line says "do not force it yourself or let someone
    // untrained do it" and deliberately does NOT claim neck manipulation causes stroke.
    // Images are AI illustrations (Higgsfield Z Image, 2026-11-08), not clinic photos, so no
    // Cheras modifier in the alt text.
    slug: 'stiff-neck',
    title: 'Stiff Neck: Causes and How to Ease It at Home',
    description:
      'How to ease a stiff neck at home: what to do in the first 48 hours, five gentle exercises, why it is often one side, how long it lasts and when to worry.',
    datePublished: '2026-11-08',
    // Published 1 January 2027; review pending.
    dateModified: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'neck-pain',
    heroImage: {
      src: '/img/blog-stiff-neck-hero.webp',
      alt: 'Illustration of a woman sitting on the edge of her bed in the morning, holding the side of her stiff neck, with a soft golden glow where it hurts',
    },
    keyTakeaways: [
      {
        q: 'What causes a stiff neck?',
        a: 'Usually the neck muscles and small joints tightening after an awkward sleep, long hours in one position, stress or an unusual effort. It is rarely a sign of anything serious on its own.',
      },
      {
        q: 'How long does a stiff neck last?',
        a: 'Many ease within two or three days, and most settle within a few weeks. If yours has not started to ease after about a week, have it checked.',
      },
      {
        q: 'Is heat or cold better for a stiff neck?',
        a: 'Either can ease it for a while, so use whichever you prefer, wrapped in a towel. Many people like warmth for stiffness, 15 to 20 minutes at a time.',
      },
      {
        q: 'Should I rest a stiff neck?',
        a: 'Keep it moving gently instead. Slow turns and tilts within comfort, done every hour or two, usually help more than holding the neck still.',
      },
      {
        q: 'When is a stiff neck serious?',
        a: 'Go to an emergency department for a stiff neck with fever, a bad headache, light sensitivity, vomiting or a rash, or after an injury. Get it assessed if it has not eased after a week or spreads into your arm.',
      },
    ],
    faqs: [
      {
        q: 'How do I get rid of a stiff neck fast?',
        a: 'There is no instant way. Keep the neck moving with slow turns and tilts every hour or two, and use warmth or a cold pack two or three times a day if it makes moving easier. Ask a pharmacist or doctor about pain relief if it stops you moving. Many stiff necks start to improve within a day or two.',
      },
      {
        q: 'Can I drive with a stiff neck?',
        a: 'Not until you can turn your head far enough to check your mirrors and blind spot. Driving with a neck that will not turn is unsafe for you and for other people, even on a short trip.',
      },
      {
        q: 'Why do I keep waking up with a stiff neck?',
        a: 'Most often it is the way you sleep. Sleeping on your front with your head turned, a pillow that is too high or too flat for your position, or falling asleep on the sofa can all leave the neck twisted for hours. Changing sleep position and pillow height is usually the first thing to try.',
      },
      {
        q: 'Can I crack my own neck to loosen it?',
        a: 'It is better not to while it is sore. Forcing a stiff neck, or letting someone untrained pull or twist it, can make the guarding worse. Gentle movement within comfort does the same job more safely. If you want hands-on help, see someone trained who will assess the neck first.',
      },
      {
        q: 'Can stress cause a stiff neck?',
        a: 'Yes. When you are stressed, the muscles across the shoulders and neck tend to stay tense for long periods, which can leave the neck stiff and sore by evening. Movement breaks, sleep and anything that helps you unwind tend to ease it.',
      },
      {
        q: 'Is a stiff neck a sign of meningitis?',
        a: 'Rarely. Meningitis usually brings a stiff neck along with fever, a severe headache, sensitivity to light, vomiting, confusion or a rash, and the person usually feels very unwell. A stiff neck after a bad night, with no fever, is almost always muscular. Not every sign appears at once, so if any of them comes with a stiff neck, go to an emergency department straight away.',
      },
      {
        q: 'Should I see a chiropractor or a physiotherapist for a stiff neck?',
        a: 'Most stiff necks do not need either and settle on their own within days. If yours has not eased after about a week or keeps coming back, both can assess it. At our clinic, chiropractors and physiotherapists work together, so the assessment decides which approach suits you.',
      },
    ],
    citations: [
      {
        claim:
          'Most neck pain lasts only a few weeks. Keep the neck moving, do not wear a collar unless a doctor advises it, and do not drive if you cannot move your neck. Use a heat pack for 20 minutes or a cold pack for 5 minutes.',
        source: 'NHS, Neck pain',
        url: 'https://www.nhs.uk/symptoms/neck-pain-and-stiff-neck/',
      },
      {
        claim:
          'In a large Norwegian population study of people with a new episode of neck or low back pain, pain declined rapidly within one month, with little change thereafter. Pain was more likely to persist in people reporting four or more pain sites.',
        source: 'Vasseljen, Woodhouse, Bjørngaard & Leivseth (2013), Pain (HUNT study)',
        url: 'https://doi.org/10.1016/j.pain.2013.03.032',
      },
      {
        claim:
          'In a randomised trial in people with acute neck or back strain, heat packs and cold packs added to ibuprofen gave a mild and similar improvement in pain. The authors suggested the choice between them be based on preference.',
        source: 'Garra et al. (2010), Academic Emergency Medicine',
        url: 'https://doi.org/10.1111/j.1553-2712.2010.00735.x',
      },
      {
        claim:
          'In a cross sectional study, adults who woke with spinal symptoms spent more time in provocative sleep postures and reported poorer sleep quality than those without waking symptoms.',
        source: 'Cary, Jacques & Briffa (2021), PLoS One',
        url: 'https://doi.org/10.1371/journal.pone.0260582',
      },
      {
        claim:
          'Common symptoms of meningitis are fever, neck stiffness, confusion or altered mental status, headache, sensitivity to light, nausea and vomiting.',
        source: 'World Health Organization, Meningitis fact sheet',
        url: 'https://www.who.int/news-room/fact-sheets/detail/meningitis',
      },
      {
        claim:
          'A wry neck often improves within 24 to 48 hours, but can take up to a week to go completely. Avoid driving until you can move your neck freely.',
        source: 'Patient.info, Torticollis',
        url: 'https://patient.info/bones-joints-muscles/neck-pain/torticollis-twisted-neck',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc042, built via the persistence-content-builder skill (2026-11-03). Targets
    // "slipped disc remedy" (1,000/mo, SD 50, Ubersuggest MY), the phrase the pc016 refresh left
    // for a blog post because a home-remedy searcher is not looking for a clinic page;
    // "prolapsed disc exercises" (480) is served by the by-stage table, which links the existing
    // exercise posts instead of repeating their moves. Benchmarked on global page one (US and UK
    // health sites, a hospital in India) and Malaysian results (a KL chiropractor, two KL
    // private hospitals, KL and PJ physios). The local pages are treatment-option pages; none
    // uses the disc regression evidence (Rashed 2023: the larger the herniation, the more often
    // it shrank) or gives a view on urut, balms, back belts and supplements, which is this
    // post's angle. The withdrawn Cochrane bed rest review is NOT cited; NICE NG59 carries the
    // stay-active point. /conditions/slipped-disc keeps "slipped disc lumbar region". No
    // lastReviewed until Valerie reads it.
    slug: 'slipped-disc-remedy',
    title: 'Slipped Disc Remedy: What Helps at Home and What to Skip',
    description:
      'Slipped disc remedies that help at home, positions that ease the pain, exercises by stage, urut and back belts, recovery time, and when to get checked.',
    datePublished: '2026-11-03',
    author: 'Persistence Chiropractic Care',
    linksTo: 'slipped-disc',
    heroImage: {
      src: '/img/blog-slipped-disc-remedy-hero.webp',
      alt: 'Illustration of a man standing beside a sofa with one hand pressed to his lower back, with a golden glow at his lower back and a faint line down the back of one leg',
    },
    keyTakeaways: [
      {
        q: 'What is the best remedy for a slipped disc?',
        a: 'Gentle movement, positions that ease the pain, short walks, breaking up sitting and gradual exercise. Heat, cold and painkillers from a pharmacist can make that easier. There is no quick fix, but most people improve.',
      },
      {
        q: 'Can a slipped disc heal on its own?',
        a: 'Often. In a review of repeat scans, the disc material shrank in about half of protruded discs, 70% of extruded discs and 93% of sequestered discs. Pain often eases before a scan would look different.',
      },
      {
        q: 'Should I rest in bed with a slipped disc?',
        a: 'Only briefly during the worst of a flare. Guidelines recommend staying as active as you can, because long bed rest tends to slow recovery.',
      },
      {
        q: 'How long does a slipped disc take to heal?',
        a: 'Most people feel clearly better within six weeks to three months, though leg pain can take longer. Flare ups along the way are common.',
      },
      {
        q: 'When should I see someone about a slipped disc?',
        a: 'Straight away for bladder or bowel changes or weakness in both legs. Soon if leg pain or numbness is spreading, a foot drags, or there is no improvement after two to three weeks.',
      },
    ],
    faqs: [
      {
        q: 'Is walking good for a slipped disc?',
        a: 'For most people, yes. Short walks of five to ten minutes a few times a day keep the back moving without loading it for long. If walking sends pain further down your leg, shorten the walks and build up slowly.',
      },
      {
        q: 'Is urut good for a slipped disc?',
        a: 'Gentle massage of the muscles around the back may ease spasm and help you feel looser. Strong pressure or forceful cracking over a fresh disc flare can make it worse, so tell the masseur about any leg pain or numbness first.',
      },
      {
        q: 'Should I wear a back belt for a slipped disc?',
        a: 'A belt can make a few days of standing or heavy tasks feel steadier. Wearing it for weeks is not recommended, because the back muscles you need for recovery do less work while it is on.',
      },
      {
        q: 'Is heat or ice better for a slipped disc?',
        a: 'Either can ease pain for a while, and neither changes the disc itself. Use whichever feels better for 15 to 20 minutes, wrapped in a towel so it does not burn or chill the skin.',
      },
      {
        q: 'What should I avoid with a slipped disc?',
        a: 'Long spells of slumped sitting, heavy lifting, repeated forward bending, sit ups and toe touches with straight legs, until the leg pain settles. Long bed rest is also best avoided.',
      },
    ],
    citations: [
      {
        claim:
          'A systematic review and meta-analysis of 360 cases of lumbar disc herniation managed without surgery, with repeat imaging at a mean of 11.5 months, found probabilities of spontaneous regression of 13.3% for bulging, 52.5% for protruded, 70.4% for extruded and 93.0% for sequestered discs.',
        source:
          'Rashed et al. (2023), Systematic review and meta-analysis of predictive factors for spontaneous regression in lumbar disc herniation, Journal of Neurosurgery: Spine',
        url: 'https://doi.org/10.3171/2023.6.SPINE23367',
      },
      {
        claim:
          'In a randomised trial of 283 people with severe sciatica for 6 to 12 weeks, one year outcomes were similar for early surgery and for prolonged non surgical care with surgery if needed. Leg pain eased faster after early surgery, and 39% of the non surgical group had an operation.',
        source:
          'Peul et al. (2007), a randomised trial of early surgery or prolonged non surgical care for sciatica, New England Journal of Medicine',
        url: 'https://doi.org/10.1056/NEJMoa064039',
      },
      {
        claim:
          'Clinical guidelines recommend staying active and using exercise based care for most low back pain and sciatica, rather than prolonged rest.',
        source: 'NICE guideline NG59, Low back pain and sciatica',
        url: 'https://www.nice.org.uk/guidance/ng59',
      },
      {
        claim:
          'Imaging findings such as disc bulges and protrusions are commonly present in people without any symptoms, and increase with age.',
        source: 'Brinjikji et al. (2015), American Journal of Neuroradiology',
        url: 'https://doi.org/10.3174/ajnr.A4173',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc047, built via the persistence-content-builder skill (2026-11-02). Targets
    // "does dry needling hurt" (20/mo). Benchmarked against global results (a US hospital, US
    // physio and chiro blogs) and Malaysian ones (KL physio and chiro service pages, a TCM chain,
    // a clinic FAQ). Every page answers in a paragraph, gives "24 to 72 hours" for soreness
    // without a source, and none quantifies pain, says what makes it worse or lists the pain
    // that is not normal. Some claim soreness "is a sign your body is healing"; this post does
    // not. Goes deeper than the /services/dry-needling FAQ (one paragraph) and the feel section
    // of /blog/dry-needling-vs-acupuncture, and its FAQs avoid both. The "worth it" section is
    // deliberately honest (Gattie 2021: no added benefit for neck pain over manual therapy and
    // exercise), consistent with the service page saying needling alone does not change what
    // let the muscle tighten. Does not say who performs needling: OPEN-ITEMS item 2 still asks
    // whether it is chiropractor or physiotherapist delivered. Hero is the real clinic photo
    // from /services/dry-needling; one Higgsfield illustration. No lastReviewed until Valerie
    // reads it.
    slug: 'does-dry-needling-hurt',
    title: 'Does Dry Needling Hurt? What You Feel During and After',
    description:
      'Does dry needling hurt? What each moment feels like, how long the soreness lasts, how to ease it, which pain is not normal, and whether it is worth it.',
    datePublished: '2026-11-02',
    author: 'Persistence Chiropractic Care',
    linksTo: 'dry-needling',
    heroImage: {
      src: '/img/dry-needling.webp',
      alt: 'Gloved practitioner performing dry needling on a patient upper back and shoulder at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'Does dry needling hurt?',
        a: 'Usually a little. Most people feel a small prick, a deep dull ache when the needle reaches the tight spot, and sometimes a brief twitch. Sharp or lasting pain is uncommon.',
      },
      {
        q: 'How long does soreness last after dry needling?',
        a: 'Usually less than 72 hours. The needled area tends to feel bruised or tired, much like muscle soreness after exercise, and eases over one to three days.',
      },
      {
        q: 'What makes dry needling hurt more?',
        a: 'A very tender knot, thick muscles like the calf or buttock, a technique that brings on repeated twitches, more needles in one session, and feeling anxious beforehand.',
      },
      {
        q: 'How can I ease soreness after dry needling?',
        a: 'Firm pressure on the spot, gentle stretching and normal movement, and warmth all tend to help. In one trial, pressure straight after needling reduced both the soreness and how long it lasted.',
      },
      {
        q: 'Is dry needling worth the discomfort?',
        a: 'It can ease muscle pain in the short term, but works best as part of a plan with exercise and other care. On its own, the effect tends to fade.',
      },
    ],
    faqs: [
      {
        q: 'Does dry needling hurt more than an injection or a blood test?',
        a: 'Usually the needle going in hurts less, because dry needling needles are much thinner and solid, with nothing injected. The deep ache when the needle reaches a knot is a different feeling, more like firm massage pressure than a sharp jab.',
      },
      {
        q: 'Can I exercise after dry needling?',
        a: 'Yes, light activity and walking are fine and often help the soreness ease. Many people leave a hard workout for the needled muscle until the next day, since it can feel tired or weaker for a few hours.',
      },
      {
        q: 'Is it normal to feel tired after dry needling?',
        a: 'Some people feel drowsy or a little drained for a few hours afterwards, though in one large survey it was recorded in well under 1% of sessions. A rest and something to eat usually help. Feeling faint during the session is different, and you should say so straight away.',
      },
      {
        q: 'Can I drive or go back to work after dry needling?',
        a: 'Most people can. If you felt faint or very sore during the session, wait until you feel steady before driving. Desk work is fine, and short breaks to move the needled area can help it feel less stiff.',
      },
      {
        q: 'Does dry needling hurt less after the first session?',
        a: 'For many people, yes, partly because they know what to expect and partly because the muscle is often less irritable. It varies, and a later session in a different area can feel stronger. Tell your practitioner how the last one felt so they can adjust.',
      },
    ],
    citations: [
      {
        claim:
          'In a prospective survey of 7,629 trigger point dry needling sessions by 39 physiotherapists, mild adverse events were reported in 19.18%, including bruising (7.55%), bleeding (4.65%), pain during needling (3.01%) and pain afterwards (2.19%). No significant adverse events were reported.',
        source:
          'Brady et al. (2014), Adverse events following trigger point dry needling: a prospective survey of chartered physiotherapists, Journal of Manual & Manipulative Therapy',
        url: 'https://doi.org/10.1179/2042618613Y.0000000044',
      },
      {
        claim:
          'In a survey of 420 physical therapists covering more than 20,000 dry needling sessions, the most common minor adverse events were bleeding (16%), bruising (7.7%) and pain during needling (5.9%). Twenty major adverse events were reported.',
        source:
          'Boyce et al. (2020), Adverse events associated with therapeutic dry needling, International Journal of Sports Physical Therapy',
        url: 'https://doi.org/10.26603/ijspt20200103',
      },
      {
        claim:
          'Post-needling soreness is a very frequent effect after deep dry needling, usually lasting less than 72 hours.',
        source:
          'Martín-Pintado-Zugasti et al. (2018), Post-needling soreness after myofascial trigger point dry needling: current status and future research, Journal of Bodywork and Movement Therapies',
        url: 'https://doi.org/10.1016/j.jbmt.2018.01.003',
      },
      {
        claim:
          'In a randomised trial of 90 volunteers, ischemic compression applied after dry needling of the upper trapezius reduced post-needling soreness intensity and duration compared with placebo and control.',
        source:
          'Martín-Pintado-Zugasti et al. (2015), Ischemic compression after dry needling of a latent myofascial trigger point reduces postneedling soreness intensity and duration, PM&R',
        url: 'https://doi.org/10.1016/j.pmrj.2015.03.021',
      },
      {
        claim:
          'A meta-analysis of 28 trials found dry needling reduced pain immediately and in the short term compared with sham, placebo or waiting list in people with neck pain associated with trigger points, with no difference from other physical therapy interventions and no effect at mid term.',
        source:
          'Navarro-Santana et al. (2020), Effectiveness of dry needling for myofascial trigger points associated with neck pain symptoms: an updated systematic review and meta-analysis, Journal of Clinical Medicine',
        url: 'https://doi.org/10.3390/jcm9103300',
      },
      {
        claim:
          'In a randomised trial of 77 adults with mechanical neck pain receiving manual therapy and exercise, adding trigger point dry needling gave no difference in disability, pain or perceived improvement compared with sham dry needling, up to one year.',
        source:
          'Gattie et al. (2021), a sham-controlled randomised trial of dry needling for neck pain with 1-year follow-up, Journal of Orthopaedic & Sports Physical Therapy',
        url: 'https://doi.org/10.2519/jospt.2021.9864',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc073, built via the persistence-content-builder skill (2026-11-02). Targets
    // "yoga for back pain" (90/mo, SD 17, Ubersuggest Malaysia locId 2458). Benchmarked against
    // the Malaysian results specifically (user asked, 2026-11-02): a syndicated wire piece in a
    // national daily, a regional health publisher, an online studio in India selling to
    // Malaysians and a KL hot yoga studio. None is a clinic, none cites a study, and both
    // content pages recommend downward dog, pigeon or a standing forward bend. So the angle is
    // poses to skip or modify, plus the head to head trials (Saper 2017 yoga vs physio, Sherman
    // 2011 yoga vs stretching) that nothing local covers. The Cochrane yoga review stays on
    // /blog/pilates-vs-yoga and gets one line here. A 2024 IIUM review was found but could not
    // be verified (journal page errors, not indexed), so it is not cited. None of the five poses
    // repeats a move in /blog/lower-back-pain-exercises. All figures are Higgsfield
    // illustrations. No lastReviewed until Valerie reads it.
    slug: 'yoga-for-back-pain',
    title: 'Yoga for Back Pain: Poses That Help and Ones to Skip',
    description:
      'Yoga for back pain: what the trials show, 5 gentle poses, which poses to skip or modify, hot yoga vs Hatha, and yoga classes in Cheras, KL.',
    datePublished: '2026-11-02',
    author: 'Persistence Chiropractic Care',
    linksTo: 'yoga-classes',
    heroImage: {
      src: '/img/blog-yoga-back-pain-hero.webp',
      alt: 'Illustration of a man standing beside a rolled up yoga mat with one hand pressed to his lower back, with a golden glow around his lower back',
    },
    keyTakeaways: [
      {
        q: 'Does yoga help back pain?',
        a: 'For long standing low back pain, yoga helps about as much as other good exercise. In one trial, 12 weekly yoga classes did as well as 15 physiotherapy visits, and in another yoga did no better than ordinary stretching classes.',
      },
      {
        q: 'Which yoga poses are good for lower back pain?',
        a: 'Gentle poses that need little flexibility are a good start: supported child’s pose, sphinx, bridge, a low lunge for tight hip flexors and a lying hamstring stretch with a strap.',
      },
      {
        q: 'Which yoga poses should I avoid with back pain?',
        a: 'While your back is sore, skip or modify downward dog with straight legs, pigeon, straight leg standing forward bends, headstand, shoulder stand, lotus, deep backbends and twisting while arching.',
      },
      {
        q: 'Is hot yoga good for back pain?',
        a: 'It is not the best place to start. The heat makes it easy to stretch further than a sore back is ready for, and it adds dehydration and dizziness. A slow Hatha, gentle or chair class is safer.',
      },
      {
        q: 'When should I get my back checked before yoga?',
        a: 'If pain spreads down a leg, you have had a recent slipped disc, you have osteoporosis, the pain is new or worsening, or it started after a fall or accident.',
      },
    ],
    faqs: [
      {
        q: 'How often should I do yoga for back pain?',
        a: 'Two or three times a week is a sensible start. The trials that found a benefit used one weekly class plus practice at home, over about 12 weeks. Short, regular sessions tend to help more than an occasional long one.',
      },
      {
        q: 'Can yoga make back pain worse?',
        a: 'It can, usually when a pose goes deeper than the back is ready for or the class moves too fast. Mild aches after a session are common and settle. Sharp pain, or pain spreading into a leg, is a sign to stop that pose and get it checked.',
      },
      {
        q: 'Is yoga or physiotherapy better for back pain?',
        a: 'In a trial of 320 adults, 12 weekly yoga classes did as well as 15 physiotherapy visits for pain and function, with gains lasting a year in both. Physiotherapy suits a recent injury or nerve symptoms better, and yoga suits ongoing stiffness. Many people do both.',
      },
      {
        q: 'Can I do yoga with a slipped disc?',
        a: 'Often, once the worst pain has settled, but some poses should wait. Deep forward bends, strong twists and straight leg folds tend to aggravate a disc. Get the back assessed first so you know which poses to leave out.',
      },
      {
        q: 'Is downward dog bad for back pain?',
        a: 'Not for everyone, but tight hamstrings can pull the lower back into a rounded position while it carries weight. Bending the knees well takes much of that load off, or you can swap it for supported child’s pose until your back settles.',
      },
    ],
    citations: [
      {
        claim:
          'In a randomised trial of 320 adults with chronic low back pain, 12 weekly yoga classes were noninferior to 15 physical therapy visits for back related function and pain at 12 weeks, and improvements in both groups were maintained at one year. Yoga was not superior to an educational book.',
        source:
          'Saper et al. (2017), Yoga, physical therapy, or education for chronic low back pain: a randomized noninferiority trial, Annals of Internal Medicine',
        url: 'https://doi.org/10.7326/M16-2579',
      },
      {
        claim:
          'In a randomised trial of 228 adults with chronic low back pain, 12 weekly yoga classes were more effective than a self-care book but not more effective than conventional stretching classes, with benefits lasting at least several months.',
        source:
          'Sherman et al. (2011), A randomized trial comparing yoga, stretching, and a self-care book for chronic low back pain, Archives of Internal Medicine',
        url: 'https://doi.org/10.1001/archinternmed.2011.524',
      },
      {
        claim:
          'A systematic review of 76 published cases of adverse events associated with yoga found headstand, shoulder stand and lotus position among the most commonly cited postures, and advised beginners to avoid extreme practices such as headstand and lotus.',
        source:
          'Cramer et al. (2013), Adverse events associated with yoga: a systematic review of published case reports and case series, PLoS One',
        url: 'https://doi.org/10.1371/journal.pone.0075515',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc044, built via the persistence-content-builder skill (2026-11-02). Targets
    // "migraine triggers" (140/mo, SD 53, Ubersuggest Malaysia locId 2458). The schedule title
    // said "& Natural Relief"; dropped, because the 2024 migraine relief post already holds that
    // angle and "natural relief" pulls copy towards outcome promises. Page one is foundations,
    // charities and US health publishers: lists of ten with no figures, nothing Malaysian, and
    // only one page separates triggers from warning signs. The angle here is neck pain as BOTH a
    // reported trigger (Kelman 2007, 38%) and a common prodrome symptom (Giffin 2003, 50%),
    // which bridges honestly to /conditions/migraine without implying chiropractic acts on
    // migraine. Red flags are a shortened list that links to the condition page for the full
    // one. Both figures are Higgsfield illustrations. No lastReviewed until Valerie reads it.
    slug: 'migraine-triggers',
    title: 'Migraine Triggers: The Common Ones and How to Find Yours',
    description:
      'The most common migraine triggers and how often people report them, heat and haze in Malaysia, trigger vs warning sign, neck pain, and a simple diary.',
    datePublished: '2026-11-02',
    author: 'Persistence Chiropractic Care',
    linksTo: 'migraine',
    heroImage: {
      src: '/img/blog-migraine-triggers-hero.webp',
      alt: 'Illustration of a woman at her desk with her eyes closed and a hand pressed to her temple, a cup of coffee and a laptop beside her and a hazy sun in the window, with a golden glow at the side of her head',
    },
    keyTakeaways: [
      {
        q: 'What are the most common migraine triggers?',
        a: 'Stress, hormonal changes, skipping meals, weather changes and disturbed sleep are the triggers people with migraine report most often. Strong smells, neck pain, bright light, alcohol, smoke and heat are also common.',
      },
      {
        q: 'Do migraine triggers act alone?',
        a: 'Usually not. Triggers tend to add up until they cross your personal threshold, which is why the same coffee or late night can be fine one week and set off an attack the next.',
      },
      {
        q: 'Can a trigger actually be a warning sign?',
        a: 'Yes. Food cravings, light sensitivity and a stiff neck can be early symptoms of an attack that has already started, so the thing you ate or saw before the headache may get blamed unfairly.',
      },
      {
        q: 'Is neck pain a migraine trigger?',
        a: 'It can be a trigger, an early warning sign, or a sign of a different headache that starts in the neck. A diary shows when it appears, and an assessment can check whether the neck is involved.',
      },
      {
        q: 'How do I find my own migraine triggers?',
        a: 'Keep a daily diary for six to eight weeks covering sleep, meals, drinks, stress, surroundings and warning signs, then look for what comes before attacks more often than before headache free days.',
      },
    ],
    faqs: [
      {
        q: 'Can stress alone trigger a migraine?',
        a: 'It can, and it is the trigger people report most often. Many people also notice attacks when stress drops suddenly, such as the first day of a holiday or the weekend after a deadline, so keeping sleep and meals steady during busy weeks may help.',
      },
      {
        q: 'Is chocolate a migraine trigger?',
        a: 'Probably less often than people think. A craving for sweet food is a common early warning sign of an attack, so the chocolate eaten during that craving often gets the blame. A diary can show whether it is a real trigger for you.',
      },
      {
        q: 'Does coffee trigger migraines?',
        a: 'For some people a lot of caffeine does, but a sudden drop is often the bigger problem. Keeping your daily amount steady, and cutting down slowly over a couple of weeks if you want to, tends to work better than stopping overnight.',
      },
      {
        q: 'Can hot weather or haze trigger a migraine?',
        a: 'For many people, yes. Heat, weather changes and smoke are all commonly reported triggers. Drinking water before you feel thirsty, avoiding the hottest part of the day and keeping indoor air clean during haze season are reasonable steps.',
      },
      {
        q: 'Does neck stiffness before a migraine mean my neck is causing it?',
        a: 'Not necessarily. A stiff neck is one of the most common early symptoms of a migraine attack, so it may be part of the migraine itself. It can also add to your threshold, or point to a headache that starts in the neck. An assessment can help tell these apart.',
      },
    ],
    citations: [
      {
        claim:
          'In a study of 1,207 people with migraine, 75.9% reported triggers. The most frequent were stress (79.7%), hormones in women (65.1%), not eating (57.3%), weather (53.2%) and sleep disturbance (49.8%), with neck pain reported by 38.4%.',
        source:
          'Kelman (2007), The triggers or precipitants of the acute migraine attack, Cephalalgia',
        url: 'https://doi.org/10.1111/j.1468-2982.2007.01303.x',
      },
      {
        claim:
          'In an electronic diary study, people who reported premonitory symptoms correctly predicted their migraine headache from 72% of those entries. The most common premonitory symptoms were tiredness (72%), difficulty concentrating (51%) and a stiff neck (50%).',
        source:
          'Giffin et al. (2003), Premonitory symptoms in migraine: an electronic diary study, Neurology',
        url: 'https://doi.org/10.1212/01.wnl.0000052998.58526.a9',
      },
      {
        claim:
          'Analysing 90 day diaries from 326 people with migraine, researchers found an average of four factors associated with each person’s attacks, and the profile was unique in 85% of people with at least one association.',
        source:
          'Peris et al. (2017), Towards improved migraine management: Determining potential trigger factors in individual patients, Cephalalgia',
        url: 'https://doi.org/10.1177/0333102416649761',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc071, built via the persistence-content-builder skill (2026-11-01). Targets
    // "chair yoga" (260/mo, SD 36, Ubersuggest Malaysia locId 2458) plus "yoga for seniors"
    // (40). Page one is four YouTube videos, Healthline, Harvard Health, Brown Health, AARP and
    // GoodRx: no Malaysian page, no clinic. None of them says the benefits fade when classes
    // stop or that chair yoga showed no balance effect, both from the Park 2017 JAGS trial
    // cited here; that and the group-vs-home finding are the post's angle. /services/yoga-classes
    // keeps "yoga cheras" and the Chair vs Posture Core comparison; this post links it and does
    // not repeat the table. Hero and class photo are real clinic frames; the five pose figures
    // are Higgsfield illustrations. A seated forward fold was dropped after two NSFW refusals
    // and replaced by a seated knee lift (forward flexion is a caution with osteoporosis anyway).
    // No lastReviewed until Valerie reads it.
    slug: 'chair-yoga',
    title: 'Chair Yoga: What It Is and Who It Suits',
    description:
      'Chair yoga explained: what it is, who it suits, 5 seated poses to try at home, what the research shows, and how a chair yoga class runs in Cheras, KL.',
    datePublished: '2026-11-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'yoga-classes',
    heroImage: {
      src: '/img/yoga-class-hero.webp',
      alt: 'Five students seated on folding chairs on yoga mats, each reaching one arm overhead in a side stretch, during a chair yoga class at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'What is chair yoga?',
        a: 'Chair yoga is yoga done sitting on a chair, or standing with a chair to hold for support. The poses, stretches and slow breathing are the same as in a mat class, without the need to get down to the floor.',
      },
      {
        q: 'Who is chair yoga for?',
        a: 'Older adults, beginners, people with stiff knees, hips or backs, pregnant women with their doctor’s go ahead, people easing back after an injury, and desk workers who want a stretch between meetings.',
      },
      {
        q: 'Is chair yoga real exercise?',
        a: 'Yes. A review of 25 studies found chair based exercise improved grip strength, arm strength and how often older adults could stand up from a chair in 30 seconds. How hard a class feels depends on how much strength work it includes.',
      },
      {
        q: 'Do the benefits of chair yoga last?',
        a: 'Mostly while you keep going. In an eight week trial in older adults with knee or hip arthritis, most improvements faded after the classes ended, and chair yoga did not change balance. A routine you stick with matters most.',
      },
      {
        q: 'How do I start chair yoga?',
        a: 'Use a sturdy chair with no wheels and no armrests, try a few simple seated poses slowly, and stop anything that hurts. A small group class makes it easier to keep going, and an instructor can adapt each pose.',
      },
    ],
    faqs: [
      {
        q: 'Is chair yoga only for seniors?',
        a: 'No. It is popular with older adults, but beginners, pregnant women, people with joint pain and office workers all use it. Anyone who would rather not get down to the floor can join a chair yoga class.',
      },
      {
        q: 'How often should I do chair yoga?',
        a: 'Two or three times a week is a sensible aim. The World Health Organization suggests adults aged 65 and over do activity that works on balance and strength on three or more days a week, and chair yoga can be one of those days.',
      },
      {
        q: 'Can chair yoga help with weight loss?',
        a: 'Only a little on its own. Chair yoga burns fewer calories than brisk walking or swimming. It is better thought of as a way to build strength and stay mobile, alongside eating well and moving more through the day.',
      },
      {
        q: 'Can I do chair yoga with knee pain?',
        a: 'Often, yes, because the chair takes weight off the knees. Keep movements within a comfortable range and skip any pose that makes the knee worse. If the knee is swollen, locking or giving way, get it assessed first.',
      },
      {
        q: 'Can I do chair yoga at home?',
        a: 'Yes, with a sturdy chair placed against a wall. The catch is keeping it up: in one trial fewer than half of older adults kept practising alone at home, so a class or a friend to practise with can help.',
      },
    ],
    citations: [
      {
        claim:
          'A systematic review and meta-analysis of 25 studies in adults aged 50 and over found that chair based exercise programmes improved handgrip strength, the 30 second arm curl test and the 30 second chair stand test.',
        source:
          'Klempel et al. (2021), The effect of chair-based exercise on physical function in older adults, International Journal of Environmental Research and Public Health',
        url: 'https://doi.org/10.3390/ijerph18041902',
      },
      {
        claim:
          'In a randomised trial of older adults with lower limb osteoarthritis who could not do standing exercise, eight weeks of twice weekly chair yoga reduced pain, pain interference and fatigue and improved gait speed compared with a health education programme; only the reduction in pain interference was sustained three months later, and chair yoga had no effect on balance.',
        source:
          'Park et al. (2017), Journal of the American Geriatrics Society',
        url: 'https://doi.org/10.1111/jgs.14717',
      },
      {
        claim:
          'The World Health Organization recommends that adults aged 65 and over include multicomponent physical activity that emphasises functional balance and strength training on three or more days a week.',
        source:
          'Bull et al. (2020), World Health Organization 2020 guidelines on physical activity and sedentary behaviour, British Journal of Sports Medicine',
        url: 'https://doi.org/10.1136/bjsports-2020-102955',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc072, built via the persistence-content-builder skill (2026-11-01). Targets
    // "pilates vs yoga" (480/mo, SD 30, Ubersuggest Malaysia locId 2458) and "yoga or pilates"
    // (480). Page one is Reddit, Healthline, WebMD, Mayo Clinic Press, video and studios, with
    // no Malaysian page and no clinic; all three articles say both "ease back pain" without
    // saying by how much. This post's angle is the two Cochrane reviews (each beats no
    // exercise a little, neither beats other exercise), a by-situation table, and when to get
    // checked first. It says plainly that the clinic runs yoga, not Pilates, and links
    // /services/yoga-classes without knocking Pilates. A BJSM network meta-analysis ranking
    // Pilates first was not cited: it carried an expression of concern (later rescinded), so
    // it is contested. Hero and pair are Higgsfield illustrations (Nano Banana 2 Lite); the
    // first Pilates prompt was refused as NSFW until the clothing was described as loose
    // t-shirt and track pants. No lastReviewed until Valerie reads it.
    slug: 'pilates-vs-yoga',
    title: 'Pilates vs Yoga: Which Suits Your Back?',
    description:
      'Pilates vs yoga compared for back pain, posture and beginners: what each involves, what the research shows, and how to choose between them in KL.',
    datePublished: '2026-11-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'yoga-classes',
    heroImage: {
      src: '/img/blog-pilates-vs-yoga-hero.webp',
      alt: 'Illustration of two women on separate mats, one reclining in a Pilates core exercise with knees lifted and the other standing in the warrior two yoga pose',
    },
    keyTakeaways: [
      {
        q: 'What is the main difference between Pilates and yoga?',
        a: 'Pilates builds control of your core through slow, repeated movements with the trunk held steady. Yoga moves into poses and holds them for a few breaths, or flows between them, with more stretch and more focus on the breath.',
      },
      {
        q: 'Is Pilates or yoga better for back pain?',
        a: 'Neither has a clear lead. Reviews of the research found both help long standing low back pain a little compared with no exercise, and neither did clearly better than other kinds of exercise. The one you keep doing matters most.',
      },
      {
        q: 'Is Pilates or yoga better for posture and core strength?',
        a: 'Pilates is built around core control, so it leans that way, but a strength focused yoga class works the core too. If posture is the goal, how you sit and work all day matters as much as either class.',
      },
      {
        q: 'Which is better for a beginner who is not flexible?',
        a: 'Pilates usually asks for less range of movement at the start. A beginner or chair yoga class is also a fair place to begin, because poses can be adapted with a block or a chair.',
      },
      {
        q: 'Can I do Pilates and yoga together?',
        a: 'Yes. Many people do Pilates for strength on one day and yoga for stretch on another. Tell each instructor about any back, neck or joint problem before the class starts.',
      },
    ],
    faqs: [
      {
        q: 'Is Pilates harder than yoga?',
        a: 'It depends on the class. Pilates often feels harder on the stomach and hips because of the repeated small movements, while a fast flow or hot yoga class can feel harder overall. A beginner class in either should feel manageable.',
      },
      {
        q: 'Which is better for weight loss, Pilates or yoga?',
        a: 'Neither burns as many calories as brisk walking, cycling or swimming. Both can support weight loss as part of a wider routine, mainly by building strength and helping you stay active, but diet and overall movement matter more.',
      },
      {
        q: 'Can I do yoga or Pilates with a slipped disc?',
        a: 'Often yes, once the worst of the pain has settled and the movements are chosen with care. Deep forward bends and loaded twists may need to wait. If pain spreads down a leg or you notice numbness or weakness, get assessed before starting a class.',
      },
      {
        q: 'Is reformer Pilates better than mat Pilates?',
        a: 'Not better, just different. The reformer machine can add resistance or help you through a movement, which makes it easy to adjust. Mat Pilates costs less and can be done at home. Both train the same core control.',
      },
      {
        q: 'Does your clinic run Pilates classes?',
        a: 'No. We run two yoga classes on Saturday afternoons in Cheras: Posture Core Yoga, which focuses on the core and the spine, and Chair Yoga, which is gentler and done from a chair. If you want Pilates, choose a studio with well trained instructors and tell them about any back problem.',
      },
    ],
    citations: [
      {
        claim:
          'A Cochrane review of ten trials found low quality evidence that Pilates reduces low back pain with a medium effect size in the short term compared with minimal intervention, and moderate quality evidence of no significant difference in disability between Pilates and other exercise.',
        source:
          'Yamato et al. (2015), Pilates for low back pain, Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD010265.pub2',
      },
      {
        claim:
          'A Cochrane review of yoga for chronic non-specific low back pain found low to moderate certainty evidence that, compared with no exercise, yoga produces small improvements in back-related function and pain which the authors judged clinically unimportant, and probably little or no difference from other back-related exercise at three months.',
        source:
          'Wieland et al. (2022), Yoga for chronic non-specific low back pain, Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD010671.pub3',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc077, built via the persistence-content-builder skill (2026-10-26). Targets
    // "neck hump" (590/mo, SD 24, Ubersuggest Malaysia locId 2458) plus "dowager hump" (390,
    // SD 11). The Malaysian top 10 has small clinics at DA 12 to 41 and no Malaysian page;
    // every competitor either promises to "correct the curvature" or calls it "as simple as"
    // lifestyle changes. This post's angle is telling the three kinds apart (posture, bone,
    // fat), a wall self-check, and the honest size of the evidence (SHEAF: about 3 degrees
    // after six months). "Buffalo hump" (590/mo) is deliberately NOT targeted: its SERP is
    // Cushing's/fat intent, so the post explains it and sends it to a doctor. The chiro case
    // report ranking #6 ("Remission of Dowager's hump...") is not cited: one patient, and
    // "remission" reads as an outcome claim. Separate query from /blog/tech-neck, which now
    // links here. The four exercise figures are reused from tech-neck (the doorway stand-in
    // shows hands, so the steps say "hands or forearms"); the hero, the posture/fixed pair,
    // the wall check and wall angels are new AI illustrations (Nano Banana 2 Lite, same style).
    // The wall check had a gold haze and wall angels a stray arrow, both removed with PIL.
    // Not clinic photos, so no alt text carries the Cheras modifier. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    slug: 'neck-hump',
    title: 'Neck Hump: What Causes It and What Helps',
    description:
      'A neck hump can come from posture, bone or fat, and each needs a different plan. How to tell them apart, exercises to try, and when to get it checked.',
    datePublished: '2026-10-26',
    author: 'Persistence Chiropractic Care',
    linksTo: 'posture-correction',
    heroImage: {
      src: '/img/blog-neck-hump-hero.webp',
      alt: 'Illustration of a woman in side profile with her head forward and upper back rounded, touching a golden glow on the hump at the base of her neck',
    },
    keyTakeaways: [
      {
        q: 'What is a neck hump?',
        a: 'A neck hump, also called a dowager’s hump, is a rounded bump where the neck meets the upper back. It usually comes from an exaggerated forward curve at the top of the spine, which doctors call hyperkyphosis.',
      },
      {
        q: 'What causes a neck hump?',
        a: 'Most often posture, from years of leaning forward over desks and phones. Changes in the bones, such as compression fractures from osteoporosis, and a pad of fat known as a buffalo hump are less common causes.',
      },
      {
        q: 'How can I tell if my neck hump is from posture?',
        a: 'Stand with your back against a wall and try to rest the back of your head on it with your chin level. If the hump flattens easily, posture is probably a big part of it. It is a rough home check, not a diagnosis.',
      },
      {
        q: 'Do neck hump exercises work?',
        a: 'They can help, slowly. In a six month trial in older adults, supervised strength and posture training reduced the curve by about 3 degrees. Posture related humps tend to respond better than curves from bone changes.',
      },
      {
        q: 'When should a neck hump be checked?',
        a: 'When it is new or growing, comes with height loss or sudden upper back pain, or causes arm symptoms. A soft hump that comes with weight gain or a rounder face should go to a doctor first.',
      },
    ],
    faqs: [
      {
        q: 'Is a neck hump permanent?',
        a: 'Not always. The part that comes from posture often softens with months of regular strength work and changes to how you sit and use your phone. A curve from changes in the bones tends to stay, though keeping strong can help stop it getting worse and ease the ache around it.',
      },
      {
        q: 'Can a chiropractor help with a neck hump?',
        a: 'A chiropractor can assess which kind of hump you have, help with stiff joints in the neck and upper back, and give you an exercise plan. What chiropractic cannot do is reshape bone, and a soft fatty hump is a matter for your doctor. We would rather tell you which group you are in than promise a result.',
      },
      {
        q: 'Do neck hump pillows or posture correctors work?',
        a: 'A pillow or brace may make you more aware of your position for a while, but neither builds the strength needed to hold a better posture on its own, and there is little good evidence that either flattens a hump. Exercise and fewer hours in one position are a better bet.',
      },
      {
        q: 'Is a neck hump dangerous?',
        a: 'Usually not. A posture hump on its own is mostly a matter of comfort and appearance. It is worth checking when it appears quickly, comes with height loss or sudden back pain, which can point to a compression fracture, or is a soft lump that comes with other changes in your body.',
      },
      {
        q: 'Can young people get a neck hump?',
        a: 'Yes. A milder, posture related version is common in students and office workers who spend long hours over phones and laptops. At that age it tends to be flexible, which is good news, and regular movement breaks and strength work usually matter more than any gadget.',
      },
    ],
    citations: [
      {
        claim:
          'Reported prevalence of hyperkyphosis, an exaggerated forward curve of the upper back, ranges from roughly 20% to 40% of older men and women, and it is associated with low bone mass, vertebral compression fractures and degenerative disc disease.',
        source: 'Katzman, Wanek, Shepherd & Sellmeyer (2010), Journal of Orthopaedic & Sports Physical Therapy',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2907357/',
      },
      {
        claim:
          'A systematic review of 13 studies in adults aged 45 and over with hyperkyphosis found that 8 reported an improvement in at least one measure of posture with exercise, but the data were too limited to estimate the size of the effect.',
        source: 'Bansal, Katzman & Giangregorio (2014), Archives of Physical Medicine and Rehabilitation',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3997126/',
      },
      {
        claim:
          'In a randomised controlled trial of 99 adults aged 60 and over, six months of spine strengthening exercise and posture training reduced the kyphosis angle by about 3 degrees compared with a health education group, and improved self image.',
        source: 'Katzman et al. (2017), Osteoporosis International (SHEAF trial)',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5873977/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    // Schedule pc029, built via the persistence-content-builder skill. "chiropractic vs
    // massage" measures 10/mo in Ubersuggest MY; the cluster's volume is "chiropractic
    // massage" (170/mo, a local-pack SERP), which gets its own H2. Every ranking page is a
    // chiropractic clinic claiming chiro lasts and massage is temporary; this post's angle is
    // evidence parity (Cochrane, BMJ, NICE NG59 all put the two on a similar footing), a
    // symptom-pattern table, and massage-specific red flags. It deliberately does NOT restate
    // the spa vs sports massage table on /services/sports-massage, the Act 775 and joint
    // "crack" sections of tit-tar-vs-chiropractic, or the condition leanings in
    // chiropractic-vs-physiotherapy; it links to each. The cost FAQ quotes BUNDLE totals only:
    // lib/pricing.ts says standalone prices (sports massage RM120 an hour) must not be
    // published. Citation source/claim strings are paraphrased because the BMJ title, the
    // Cochrane conclusion and NICE's wording all contain the banned word. No lastReviewed
    // until Valerie reads it.
    slug: 'chiropractic-vs-massage',
    title: 'Chiropractic vs Massage: How to Tell Which You Need',
    description:
      'Chiropractic works on how a stuck joint moves, massage on the muscle around it. How to tell which your pain leans towards, and when having both makes sense.',
    datePublished: '2026-10-19',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sports-massage',
    // Hero is an AI-generated flat illustration (Higgsfield Nano Banana 2 Lite, 2026-10-19) in the
    // tech neck style. Not a clinic photo, so no Cheras modifier in the alt text.
    heroImage: {
      src: '/img/blog-massage-hero.webp',
      alt: 'Illustration of a practitioner in a navy polo shirt working on the upper back muscles of a patient lying face down on a clinic table, with a golden glow across the upper back',
    },
    keyTakeaways: [
      {
        q: 'What is the main difference between chiropractic and massage?',
        a: 'Chiropractic care assesses and adjusts joints that have stopped moving well, mostly in the spine. Massage works on muscle, tendon and fascia, the soft tissue around those joints.',
      },
      {
        q: 'Is chiropractic or massage better for back pain?',
        a: 'Neither clearly. Research reviews find modest, mostly short term benefits for both, and the NICE guideline groups spinal manipulation and massage together as manual therapy to consider alongside exercise.',
      },
      {
        q: 'What is chiropractic massage?',
        a: 'It is not a separate discipline. It usually means soft tissue work done in a chiropractic clinic, often in the same visit as an adjustment.',
      },
      {
        q: 'How can I tell which one my pain leans towards?',
        a: 'A spot that feels locked, or a movement you cannot make, leans towards a joint assessment. Broad tightness from training or desk work that eases with pressure leans towards massage.',
      },
      {
        q: 'When is neither chiropractic nor massage the right call?',
        a: 'When the symptoms point to something medical, such as spreading numbness, a fever with back pain, or a swollen and painful calf. Those need a doctor first.',
      },
    ],
    faqs: [
      {
        q: 'Should I get a massage before or after a chiropractic adjustment?',
        a: 'Both orders are used. Some people find soft tissue work first helps them relax so the adjustment feels easier, and others prefer the adjustment first. No good research shows one order is better, so we decide from what the assessment finds and what you find comfortable.',
      },
      {
        q: 'Can a chiropractor do massage?',
        a: 'Yes. Soft tissue work is part of chiropractic training, and at our clinic sports massage is carried out by a chiropractor or a physiotherapist after an assessment, depending on what the area needs.',
      },
      {
        q: 'Is it okay to have chiropractic and massage in the same week?',
        a: 'For most people, yes. Feeling a little tender for a day after either one is common, and the research reviews describe side effects of both as mostly mild and short lived. Let each practitioner know about the other.',
      },
      {
        q: 'Why does massage feel good but my pain keeps coming back?',
        a: 'Research on massage for back pain finds its effect is mostly short term. If the same spot tightens again within days, something is probably still loading it, such as a stiff joint, a weak area or how you sit, and that is worth having assessed.',
      },
      {
        q: 'How much do chiropractic and massage cost at your clinic?',
        a: 'Our published prices are bundles, listed on our Offers page. The sports recovery bundle, one sports massage and one electromodalities session, is RM200 instead of RM240. The new patient bundle, a chiropractic initial consultation with the first adjustment, an X-ray and a physiotherapy first visit, is RM588 instead of RM660. Both are website prices, claimed by WhatsApp message before you come in.',
      },
    ],
    citations: [
      {
        claim:
          'A review of 25 trials found massage eased lower back pain compared with no care, but mostly in the short term, and rated the evidence low to very low quality.',
        source:
          'Furlan et al. (2015), Massage for low-back pain, Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD001929.pub3',
      },
      {
        claim:
          'A review of 47 trials found spinal manipulation gave similar short term pain relief to other recommended options for chronic lower back pain, with a small improvement in function, and mostly mild, short lived side effects.',
        source:
          'Rubinstein et al. (2019), systematic review and meta-analysis of spinal manipulative therapy for chronic low back pain, BMJ',
        url: 'https://www.bmj.com/content/364/bmj.l689',
      },
      {
        claim:
          'Manual therapy, meaning spinal manipulation, mobilisation or soft tissue techniques such as massage, should be considered for low back pain only as part of a package of care that includes exercise.',
        source: 'NICE guideline NG59, Low back pain and sciatica in over 16s, recommendation 1.2.8',
        url: 'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations',
      },
    ],
    draft: false,
  },
  {
    // Schedule pc041, built via the persistence-content-builder skill. "migraine vs cluster
    // headache" measures 0/mo in Ubersuggest MY; the demand is the head term "cluster headache"
    // (2,900/mo, SD 51), so the title leads with it. Page one is all medical authorities and
    // a drug brand, none of which covers red flags or the dentist/ENT/"sinus" misdiagnosis
    // detour, which is what this post owns. Doctor first by design: it says plainly that
    // chiropractic does not treat cluster headache. Its table (cluster vs migraine vs sinus
    // infection) deliberately avoids repeating the migraine vs tension vs neck headache table
    // on /conditions/migraine, and links to it instead. Vertigo was cut from the scheduled
    // scope as a separate intent ("vertigo" 33,100/mo). No lastReviewed until Valerie reads it.
    slug: 'migraine-vs-cluster-headache',
    title: 'Cluster Headache vs Migraine: How to Tell Them Apart',
    description:
      'Cluster headache or migraine? How attack length, timing and eye or nose signs tell them apart, and when a doctor is the right first call.',
    datePublished: '2026-10-19',
    author: 'Persistence Chiropractic Care',
    linksTo: 'migraine',
    // Hero is an AI-generated flat illustration (Higgsfield Nano Banana 2 Lite, 2026-10-19) in the
    // tech neck style. Not a clinic photo, so no Cheras modifier in the alt text.
    heroImage: {
      src: '/img/blog-cluster-hero.webp',
      alt: 'Illustration of a man standing by a window at night pressing one hand over his eye, with a golden glow around that eye and temple',
    },
    keyTakeaways: [
      {
        q: 'What is the main difference between cluster headache and migraine?',
        a: 'Attack length and timing. A cluster headache attack usually lasts 15 minutes to 3 hours and often comes at the same time each day for weeks. A migraine attack usually lasts 4 hours to 3 days and has no fixed clock.',
      },
      {
        q: 'Is cluster headache as common as migraine?',
        a: 'No. Cluster headache affects roughly 1 in 1,000 people over a lifetime, mostly men, while migraine is far more common and affects more women than men.',
      },
      {
        q: 'How can I tell them apart during an attack?',
        a: 'Restlessness plus a red or watering eye or a blocked nostril on the side of the pain points towards cluster headache. Wanting to lie still in a dark, quiet room, often with nausea, points towards migraine.',
      },
      {
        q: 'Can a chiropractor help with cluster headache?',
        a: 'No. Chiropractic does not treat cluster headache. It is a neurological condition that needs a doctor, often with a neurologist involved, and the main options are prescribed.',
      },
      {
        q: 'When should I see a doctor?',
        a: 'For any headache that might be cluster headache. Go to an emergency department for a first ever drooping eyelid or smaller pupil, or a sudden, severe headache unlike any before.',
      },
    ],
    faqs: [
      {
        q: 'Is a cluster headache a type of migraine?',
        a: 'No. Cluster headache is its own primary headache disorder, grouped with a family of headaches that cause eye and nose changes on the same side as the pain. Some people have both conditions, which is one reason a proper diagnosis matters.',
      },
      {
        q: 'Are cluster headaches dangerous?',
        a: 'Cluster headache itself is not considered life threatening, but the pain is severe and a few serious conditions can look similar. That is why a new pattern of one sided headaches with eye changes deserves a doctor’s assessment rather than a guess.',
      },
      {
        q: 'Does alcohol trigger cluster headaches?',
        a: 'Often, during a bout. Alcohol is one of the best known triggers while attacks are active, yet the same drink usually has no effect during the months between bouts.',
      },
      {
        q: 'Can a neck problem cause cluster headache?',
        a: 'There is no good evidence that it does. A headache coming from the neck is a separate, steadier pattern that starts at the base of the skull and follows neck position, and that is the kind of headache a neck assessment looks at.',
      },
      {
        q: 'What should I tell my doctor about my headaches?',
        a: 'When each attack starts, how long it lasts, which side it is on, any eye or nose changes, how often it happens, and what you were doing beforehand, including alcohol. A short diary and a photo of your eye during an attack make that much easier.',
      },
    ],
    citations: [
      {
        claim:
          'Cluster headache is defined as attacks of severe, strictly one sided pain around the eye or temple lasting 15 to 180 minutes, occurring from once every other day to eight times a day, with same side eye or nose signs or restlessness. About 10 to 15% of people have the chronic form without remission periods.',
        source: 'International Classification of Headache Disorders, ICHD-3, 3.1 Cluster headache',
        url: 'https://ichd-3.org/3-trigeminal-autonomic-cephalalgias/3-1-cluster-headache/',
      },
      {
        claim:
          'Pooled population studies put the lifetime prevalence of cluster headache at about 124 per 100,000 people, roughly 1 in 1,000, with a male to female ratio of about 4.3.',
        source:
          'Fischera M et al. (2008), The incidence and prevalence of cluster headache: a meta-analysis of population-based studies, Cephalalgia',
        url: 'https://doi.org/10.1111/j.1468-2982.2008.01592.x',
      },
      {
        claim:
          'In a nationwide Dutch survey of 1,163 people with cluster headache, the median time to diagnosis was three years, and 34% had consulted a dentist and 33% an ENT specialist before the diagnosis was made.',
        source:
          'van Vliet JA et al. (2003), Features involved in the diagnostic delay of cluster headache, Journal of Neurology, Neurosurgery and Psychiatry',
        url: 'https://doi.org/10.1136/jnnp.74.8.1123',
      },
      {
        claim:
          'Of 2,991 patients with a history of self described or physician diagnosed "sinus" headache and no sign of infection, 88% met the criteria for migraine-type headache.',
        source:
          'Schreiber CP et al. (2004), Prevalence of migraine in patients with a history of self-reported or physician-diagnosed "sinus" headache, Archives of Internal Medicine',
        url: 'https://doi.org/10.1001/archinte.164.16.1769',
      },
      {
        claim:
          'A drooping eyelid or a smaller pupil in one eye for the first time needs emergency care, even in someone already diagnosed with cluster headaches.',
        source: 'NHS, Cluster headaches',
        url: 'https://www.nhs.uk/conditions/cluster-headaches/',
      },
    ],
    draft: false,
  },
  {
    // Month 1 content schedule leftover pc014, built via the persistence-content-builder
    // skill. Targets "when to see a chiropractor". Page one was US clinic blogs written to win
    // the patient for one side; this post's angle is the Malaysian picture (Act 775 vs Medical
    // Council vs Act 774, the Employment Act MC rule) and an honest "doctor first" list. It
    // states plainly that a chiropractor is not a medical doctor, consistent with the client's
    // "Reviewed by", not "Medically reviewed by", decision. Links up to chiropractic-care.
    slug: 'chiropractor-vs-doctor',
    title: 'Chiropractor vs Doctor: When to See Which in Malaysia',
    description:
      'When to see a chiropractor and when to see a doctor first in Malaysia: who does what, the signs that need a doctor, and how the two work together.',
    datePublished: '2026-10-12',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    // AI-generated flat illustration (Higgsfield, 2026-10-12), not a clinic photo.
    heroImage: {
      src: '/img/blog-chiro-vs-doctor-hero.webp',
      alt: 'Illustration of a woman with lower back pain deciding between two doors, one marked with a stethoscope and one with a spine',
    },
    keyTakeaways: [
      {
        q: 'Is a chiropractor a doctor in Malaysia?',
        a: 'No. Chiropractors train in a chiropractic degree and register under the Traditional and Complementary Medicine Act 2016 (Act 775). They are not medical doctors, and cannot prescribe medicine or issue an MC.',
      },
      {
        q: 'When should I see a chiropractor first?',
        a: 'For back, neck or joint pain that changes with how you move, sit or sleep, such as stiffness after desk work or pain on particular movements, with no warning signs.',
      },
      {
        q: 'When should I see a doctor first?',
        a: 'After an accident or fall, with spreading numbness or weakness, fever or feeling unwell, a sudden severe headache, any bladder or bowel change, or when you need medicine or an MC.',
      },
      {
        q: 'What if I am not sure who to see?',
        a: 'A GP is the safest first door. A chiropractor who finds something outside their scope should refer you to a doctor, and the two often work best together.',
      },
      {
        q: 'Do I need a referral to see a chiropractor?',
        a: 'No. You can book directly. If your assessment suggests you need a doctor or a scan first, a good chiropractor will tell you and help you arrange it.',
      },
    ],
    faqs: [
      {
        q: 'Can a chiropractor give me an MC for work?',
        a: 'No. Under the Employment Act 1955, paid sick leave is tied to certification by a registered medical practitioner, and chiropractors are not medical practitioners. If you need an MC, see a doctor.',
      },
      {
        q: 'Can a chiropractor order an X-ray?',
        a: 'Where an X-ray will change the plan, we send you for one at the radiology department of Sunway Medical Centre Velocity, a short walk from the clinic, and go through the results with you. It is not needed for everyone.',
      },
      {
        q: 'Can I see a chiropractor and a doctor at the same time?',
        a: 'Yes, and many people do. Tell each of them about the other, and bring any scan reports or letters with you, so neither is working with half the picture.',
      },
      {
        q: 'Is it safe to see a chiropractor while I am on medication?',
        a: 'Usually, but tell your chiropractor what you take. Blood thinning medication, long term steroids and some other conditions change what is appropriate, and the assessment takes them into account.',
      },
      {
        q: 'Should I see a chiropractor or a physiotherapist?',
        a: 'Both are reasonable for mechanical back and neck pain. Chiropractic focuses on how joints move, physiotherapy on exercise and rehabilitation, and at our clinic the two work together, so the assessment decides where to start.',
      },
    ],
    citations: [
      {
        claim:
          'Under the Traditional and Complementary Medicine (Recognized Practice Areas) Order 2017, chiropractic is a recognised practice area, and practitioners must apply to the T&CM Council for registration.',
        source: 'Thoo & Partners, "Registration of Traditional and Complementary Medicine Practitioners"',
        url: 'https://www.thoopartners.com/registration-of-traditional-and-complementary-medicine-practitioners/',
      },
      {
        claim:
          'Section 60F of the Employment Act 1955 ties paid sick leave to examination and certification by a registered medical practitioner.',
        source: 'Pelim, "Sick Leave under the Employment Act 1955"',
        url: 'https://pelim.my/sick-leave-under-the-employment-act-1955/',
      },
      {
        claim:
          'UK guidance suggests considering manual therapy, including spinal manipulation, for low back pain only as part of a package that includes exercise.',
        source: 'National Institute for Health and Care Excellence (NICE), guideline NG59',
        url: 'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-10-19.
    lastReviewed: '2026-10-19',
    draft: false,
  },
  {
    // Month 2 content schedule item pc031, built via the persistence-content-builder skill.
    // Targets "lower back pain exercises". Volume unmeasured (Ubersuggest MY returned no data;
    // disconnected when built). Page one is international publishers with one flat list each;
    // this post's angle is the split the evidence makes between a fresh flare (exercise adds
    // little over staying active) and recurring/chronic pain (exercise helps). Leg
    // symptoms are handed off to /blog/sciatica-exercises. Links up to /conditions/back-pain.
    // Images: AI-generated flat illustrations (Higgsfield Nano Banana 2, 2026-10-12), the
    // same woman and style as /blog/sciatica-exercises, generated with that post's press-up
    // frame as a style-only reference. Not clinic photos, so no Cheras modifier in alt text.
    slug: 'lower-back-pain-exercises',
    title: 'Lower Back Pain Exercises and Stretches to Do at Home',
    description:
      'The best stretches for lower back pain in a flare, and the strength exercises for a back that keeps coming back, with steps, pictures and when to stop.',
    datePublished: '2026-10-12',
    // Published 1 January 2027; review pending.
    dateModified: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/blog-lower-back-hero.webp',
      alt: 'Illustration of an office worker rising from her chair with both hands on her lower back and a golden glow over the sore area',
    },
    keyTakeaways: [
      {
        q: 'Do lower back pain exercises help?',
        a: 'Yes, though it depends on the stage. In a fresh flare, simply staying active does most of the work. Once back pain has lasted more than about three months, regular exercise often eases it by an amount people notice.',
      },
      {
        q: 'What are the best stretches for lower back pain?',
        a: 'Knee rolls, cat-camel, child’s pose and knee to chest. Hold or repeat them gently for a minute or two, two or three times a day, and stop any that sends pain into your leg.',
      },
      {
        q: 'What should I do in the first days of a lower back pain flare?',
        a: 'Keep moving gently: short walks, knee rolls, pelvic tilts and cat-camel, in whatever range is comfortable. Avoid staying in bed for long periods.',
      },
      {
        q: 'Which exercises help a back that keeps coming back?',
        a: 'Building endurance around the trunk and hips, with moves such as the dead bug, side plank from the knees and hip hinge, increased gradually over weeks rather than days.',
      },
      {
        q: 'When should I stop a lower back exercise?',
        a: 'If it causes sharp pain, sends pain into your leg, or leaves your back worse the next morning. A mild ache while moving is normally fine.',
      },
      {
        q: 'What helps lower back pain from sitting at a desk?',
        a: 'Breaking up the sitting. Every 30 to 45 minutes, stand, walk, do a few gentle back bends and hip hinges, then sit back down with your lower back supported.',
      },
    ],
    faqs: [
      {
        q: 'Is it good to stretch lower back pain every day?',
        a: 'Yes, if the stretches are gentle and your back feels the same or better afterwards. Two or three short sessions a day suit most people. If you need to stretch every hour just to get by, have it assessed.',
      },
      {
        q: 'Which stretches are bad for lower back pain?',
        a: 'None is bad for everyone, but be careful with straight-leg toe touches, deep twists and hard back bends while your back is sore. They put the most strain on a back that is already irritated.',
      },
      {
        q: 'Should I rest or exercise with lower back pain?',
        a: 'For most lower back pain, staying gently active is better than long periods in bed. Rest from whatever clearly makes it worse, but keep moving in the ways that feel comfortable.',
      },
      {
        q: 'How long until lower back pain exercises help?',
        a: 'A fresh flare often settles over a few weeks whatever exercise you do. For back pain that keeps returning, strength work usually needs several weeks of steady practice before the difference shows.',
      },
      {
        q: 'Is it normal for my back to ache after exercising?',
        a: 'A mild ache that settles within a few hours is common when you start moving a sore back again. Pain that is sharp, spreads into your leg, or is worse the next morning means that exercise should be eased off or left out.',
      },
      {
        q: 'Are sit-ups good for lower back pain?',
        a: 'Not usually the best choice. Repeated sit-ups bend the lower back over and over under load. Exercises such as the dead bug and side plank build the same trunk muscles while keeping the back steadier.',
      },
      {
        q: 'What if my lower back pain goes down my leg?',
        a: 'Pain travelling down the leg, especially past the knee or with tingling or numbness, suggests a nerve is involved, and some of these exercises may not suit it. Our sciatica exercises guide covers that pattern, and it is worth having assessed.',
      },
    ],
    citations: [
      {
        claim:
          'A Cochrane review of 249 trials found moderate certainty evidence that exercise reduces pain in chronic non specific low back pain by a clinically important amount compared with no exercise programme, usual care or placebo.',
        source: 'Hayden et al. (2021), Cochrane Database of Systematic Reviews',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8477273/',
      },
      {
        claim:
          'A systematic review of systematic reviews found exercise therapy may make little or no important difference to pain or disability in acute low back pain compared with other options, including advice to stay active.',
        source: 'Karlsson et al. (2020), Systematic Reviews',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7427286/',
      },
      {
        claim:
          'UK guidance advises keeping active for low back pain and says a group exercise programme can be considered for a specific episode or flare-up.',
        source: 'National Institute for Health and Care Excellence (NICE), guideline NG59',
        url: 'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations',
      },
      {
        claim:
          'Stay active and avoid long periods in bed. Chest pain with back pain, trouble passing urine, numbness around the genitals or symptoms in both legs need emergency care.',
        source: 'NHS, Back pain',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
      {
        claim:
          'Adults should do strengthening activities for the main muscle groups on at least two days a week.',
        source: 'NHS, Physical activity guidelines for adults aged 19 to 64',
        url: 'https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/',
      },
    ],
    draft: false,
  },
  {
    // Month 2 content schedule item pc024, scheduled as a condition page and built as a blog
    // post by user decision (2026-10-03): the SERP is entirely informational (Physiopedia,
    // Yale, WebMD, a PMC review), and a condition page would split desk and phone neck pain
    // searches with /conditions/neck-pain, whose FAQ already calls tech neck "an informal
    // term, not a medical diagnosis". Targets "tech neck" (590/mo, SD 30, Ubersuggest
    // Malaysia) over the schedule's "text neck" (170/mo). Angle: what the research actually
    // shows, against competitors' unsourced "your head weighs 60 pounds" claims, which are
    // deliberately not repeated here. Hero and figures are AI-generated flat illustrations
    // (2026-10-03), chosen over photorealism to avoid the uncanny look and because arrows
    // can show direction of movement. Site palette: slate-blue arrows, a gold (not red) pain
    // glow per DESIGN.md's Diagnostic Signal Rule. The doorway frame is a stand-in by user
    // decision (2026-10-03, no credits to regenerate): the doorway is drawn face-on with the
    // figure in profile, and it shows hands on the frame where the steps say forearms. Swap
    // it for a render matching the steps (corrected prompt given 2026-10-03) when possible.
    slug: 'tech-neck',
    title: 'Tech Neck: What It Is and What Actually Helps',
    description:
      'Tech neck, or text neck, is neck and shoulder ache from long hours looking down at screens. What the research says, and what helps, from a Cheras clinic.',
    datePublished: '2026-10-03',
    author: 'Persistence Chiropractic Care',
    linksTo: 'neck-pain',
    heroImage: {
      src: '/img/blog-tech-neck-hero.webp',
      alt: 'Illustration of a man bent over his phone with a golden glow over the back of his neck and upper back, beside a dashed outline of an upright posture',
    },
    keyTakeaways: [
      {
        q: 'What is tech neck?',
        a: 'Tech neck, or text neck, is an informal name for the neck, shoulder and upper back ache that builds up from long hours looking down at a phone, tablet or laptop. It describes a pattern rather than being a medical diagnosis.',
      },
      {
        q: 'Does using a phone cause neck pain?',
        a: 'The evidence is weaker than most articles suggest. A systematic review found only limited evidence linking phone and tablet use with neck symptoms, and a study of young adults found no link between texting posture and neck pain.',
      },
      {
        q: 'What helps tech neck most?',
        a: 'Raising the screen towards eye level, changing position every 30 to 45 minutes, and a few simple exercises such as chin tucks and shoulder blade squeezes. Long periods of stillness seem to matter as much as the angle of your neck.',
      },
      {
        q: 'How is tech neck different from a pinched nerve?',
        a: 'Tech neck usually stays in the neck, shoulders and upper back. Pain, tingling, numbness or weakness travelling into one arm points more towards an irritated nerve and is worth having assessed.',
      },
      {
        q: 'When should I get tech neck checked?',
        a: 'If it has not eased after a week or two of better habits, keeps coming back, spreads into an arm, or comes with worsening headaches, or after a fall or road accident.',
      },
    ],
    faqs: [
      {
        q: 'Is tech neck permanent?',
        a: 'Usually not. For most people it is muscle and joint discomfort that eases as screen habits change and the neck gets moving again. Long standing stiffness can take longer to change, which is when an assessment and a structured exercise plan tend to be worth it.',
      },
      {
        q: 'Can tech neck give you a hump at the base of the neck?',
        a: 'A rounded upper back and a forward head are common in people who spend long hours at screens, and that can make the base of the neck look more prominent. A hump that is fixed and does not straighten when you stand tall, especially in older adults, can have other causes such as changes in the bones, and is worth having checked rather than assumed to be posture.',
      },
      {
        q: 'Do posture correctors help with tech neck?',
        a: 'A brace can remind you to sit up for a while, but it does not build the strength and endurance needed to hold a better position on your own. Regular movement breaks and exercises for the neck and upper back tend to be a better use of the money.',
      },
      {
        q: 'Can children get tech neck?',
        a: 'Children and teenagers use screens for long stretches too, and can get sore necks from it. Interestingly, research has not found the same link between a forward head and neck pain in teenagers that it has in adults. Screen breaks and holding devices higher are sensible habits at any age.',
      },
      {
        q: 'How long does tech neck take to ease?',
        a: 'Mild cases often settle within a week or two once the setup and habits change. If it has gone on for months, or keeps returning, it generally takes longer, and finding out what is driving it is a better next step than waiting.',
      },
    ],
    citations: [
      {
        claim:
          'A systematic review of 45 studies found limited evidence that mobile touch screen device use, including the amount of use and the positions used, is associated with musculoskeletal symptoms, mainly because of low quality studies.',
        source: 'Toh, Coenen, Howie & Straker (2017), PLOS ONE',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5546699/',
      },
      {
        claim:
          'A cross-sectional study of 150 young adults aged 18 to 21 found no association between neck posture while texting on a mobile phone and neck pain.',
        source: 'Damasceno et al. (2018), European Spine Journal',
        url: 'https://pubmed.ncbi.nlm.nih.gov/29306972/',
      },
      {
        claim:
          'A systematic review and meta-analysis found adults with neck pain showed more forward head posture than adults without it, with forward head posture correlated with pain and disability in adults, but no such association for most neck pain measures in adolescents.',
        source: 'Mahmoud et al. (2019), Current Reviews in Musculoskeletal Medicine',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6942109/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-10-03.
    lastReviewed: '2026-10-03',
    draft: false,
  },
  {
    // Month 2 content schedule item pc032, built via the persistence-content-builder skill.
    // Targets "sciatica exercises" (1,300/mo, SD 48, Ubersuggest Malaysia locId 2458). Page
    // one is all international publishers (NHS, HSS, Harvard, Healthline), none of which
    // match an exercise to the cause or give a stop rule; those two are this post's angle.
    // Links up to /conditions/sciatica, which targets "sciatica treatment" (no collision).
    // Hero and exercise figures are AI-generated flat illustrations (2026-10-03), the same
    // style as /blog/tech-neck: slate-blue arrows, a GOLD pain glow (DESIGN.md keeps red for
    // animated diagrams). They replaced an earlier photorealistic set. Not clinic photos, so
    // no alt text carries the Cheras modifier. The bird dog arrows were mirrored by hand (the
    // render pointed them inwards). The lying figure-4
    // section has no illustration yet.
    slug: 'sciatica-exercises',
    title: 'Sciatica Exercises: 7 Stretches to Try at Home',
    description:
      'Seven sciatica exercises and stretches to do at home, matched to what sets your leg pain off, with a 5-minute bed routine and the sign that means stop.',
    datePublished: '2026-10-03',
    // Published 1 January 2027; review pending.
    dateModified: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sciatica',
    heroImage: {
      src: '/img/blog-sciatica-hero.webp',
      alt: 'Illustration of an office worker rising from a chair with a hand on his lower back, a golden line tracing sciatic nerve pain down one leg',
    },
    keyTakeaways: [
      {
        q: 'Do sciatica exercises help?',
        a: 'For most people, gentle exercise and staying active help more than bed rest, though over weeks rather than in a single session. Sciatica usually gets better in a few weeks to a few months.',
      },
      {
        q: 'What is the best stretch for sciatica?',
        a: 'There isn’t a single one. Sciatica can come from a disc, a tight buttock muscle or a narrowed spinal canal, and a stretch that eases one cause can aggravate another. Prone press-ups and knee to chest stretches, for example, pull in opposite directions.',
      },
      {
        q: 'Which sciatica exercises are worth starting with?',
        a: 'Walking little and often, plus two or three gentle moves such as a figure-4 stretch, a glute bridge or a seated nerve glide. Add more only once you know how your leg responds.',
      },
      {
        q: 'How do I know if a sciatica exercise is making it worse?',
        a: 'Watch where the leg pain goes. If symptoms spread further down the leg, or numbness and pins and needles increase, stop that exercise. Pain retreating towards the buttock or back is often a good sign.',
      },
      {
        q: 'When should I see a doctor instead of exercising?',
        a: 'Go to the emergency department straight away if you cannot pee, lose bladder or bowel control, feel numb around the groin or bottom, or have sciatica in both legs. See a doctor the same day for worsening leg weakness, or fever or weight loss alongside new sciatica. Otherwise, get assessed if things have not improved after a few weeks.',
      },
    ],
    faqs: [
      {
        q: 'Should I stretch through sciatica pain?',
        a: 'No. Aim for a mild stretch, never sharp or spreading pain. Pushing through pain that travels further down the leg tends to irritate the nerve more, not less.',
      },
      {
        q: 'How often should I do sciatica exercises?',
        a: 'Twice a day is a sensible start, with short walks in between. Little and often generally suits an irritated nerve better than one long session.',
      },
      {
        q: 'Is walking good for sciatica?',
        a: 'Usually, yes. Short walks on flat ground keep you moving without loading the nerve for long. If walking itself brings the leg pain on, as can happen with a narrowed spinal canal, build in sitting breaks.',
      },
      {
        q: 'Which exercises should I avoid with sciatica?',
        a: 'It depends on the cause. Forward bends and long sitting often aggravate disc-related sciatica, while back bends often aggravate a narrowed spinal canal. Any exercise that sends symptoms further down your leg is one to drop, whatever the cause.',
      },
      {
        q: 'Can I do sciatica exercises in bed?',
        a: 'Yes. Heel slides, gentle knee rolls and a glute bridge all work on a firm mattress. Add knee to chest only if standing and walking are what hurt. They are a good choice on stiff mornings, and for older adults who find it hard to get down to the floor.',
      },
      {
        q: 'Should I stretch my hamstrings if I have sciatica?',
        a: 'Be careful with it. The tight feeling behind the leg can come from the nerve rather than the muscle, and a strong hamstring stretch can stir it up. Use the nerve glide first, and leave longer hamstring stretches until the leg pain has settled.',
      },
      {
        q: 'How long before sciatica exercises start to help?',
        a: 'Many people notice a difference over a few weeks, but it varies with the cause and how long symptoms have been there. If there is no improvement after a few weeks, an assessment is a better next step than more of the same exercises.',
      },
    ],
    citations: [
      {
        claim:
          'UK guidance advises keeping active for low back pain with or without sciatica, and says a group exercise programme can be considered for a specific episode or flare-up.',
        source: 'National Institute for Health and Care Excellence (NICE), guideline NG59',
        url: 'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations',
      },
      {
        claim:
          'Sciatica usually gets better in a few weeks to a few months, though it can sometimes last longer, and the NHS advises starting gentle exercise as soon as you can. Sciatica on both sides, numbness around the genitals or bottom, or new trouble controlling pee or poo needs emergency care.',
        source: 'NHS, "Sciatica"',
        url: 'https://www.nhs.uk/conditions/sciatica/',
      },
      {
        claim:
          'A systematic review found centralisation, where spinal pain retreats towards the spine with repeated movement, in about 40 percent of patients, and confirmed it as a positive prognostic factor in low back pain.',
        source: 'May, Runge & Aina (2018), Musculoskeletal Science and Practice',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30273918/',
      },
      {
        claim:
          'With a narrowed spinal canal, symptoms often get worse when you stand or walk and ease when you sit down or lean forward.',
        source: 'MedlinePlus, Spinal stenosis',
        url: 'https://medlineplus.gov/ency/article/000441.htm',
      },
    ],
    draft: false,
  },
  {
    // Month 2 content schedule item pc030, built via the persistence-content-builder skill.
    // Targets "tit tar" (1,000/mo, SD 9, Ubersuggest Malaysia locId 2458) with "tit tar vs
    // chiropractic" as the secondary. The SERP is split between chiropractic clinics and tit
    // tar centres, each arguing for its own side; this post's angle is the fair version
    // nobody on that page wrote. /services/chiropractic-care answers "is chiropractic the same
    // as tit tar?" in one FAQ paragraph, shallow enough to coexist (same as gonstead-technique).
    // Deliberately no price comparison: the only tit tar prices on the SERP have no source.
    slug: 'tit-tar-vs-chiropractic',
    title: "Tit Tar (跌打) vs Chiropractic: What's Actually Different",
    description:
      'Tit tar and chiropractic both use hands-on joint work, but the training, registration and assessment differ. A fair comparison from a Cheras clinic.',
    datePublished: '2026-10-02',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    // Real clinic photography, reused from the chiropractic-care service page's mid-article
    // slot (lib/services.ts) rather than sourcing anything new.
    heroImage: {
      src: '/img/hero-consult-spine-model.webp',
      alt: 'Chiropractor explaining a spine model to a patient beside an X-ray at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'Is tit tar the same as chiropractic?',
        a: 'No. Tit tar (跌打) is the bone setting and injury branch of traditional Chinese medicine, with roots in the martial arts. Chiropractic is a separate profession with its own degree. Both use hands-on joint work, which is why they get confused.',
      },
      {
        q: 'How are tit tar and chiropractic regulated in Malaysia?',
        a: 'Both sit under the Traditional and Complementary Medicine Act 2016 (Act 775), but as different recognised practice areas: traditional Chinese medicine and chiropractic. Since 1 March 2021, practitioners in either area have had to apply to register with the T&CM Council.',
      },
      {
        q: 'Does the crack mean a bone went back into place?',
        a: 'Usually not. Imaging research links the sound to a gas cavity forming inside the joint as its surfaces separate. It says nothing about whether a bone moved back, or how good the session was.',
      },
      {
        q: 'What is the biggest practical difference between tit tar and chiropractic?',
        a: 'How the problem is worked out. Chiropractic assessment follows a set sequence of history, physical and neurological checks and, when needed, an X-ray before any adjustment. Tit tar assessment varies much more from one practitioner to the next.',
      },
      {
        q: 'When should I see a doctor instead of either?',
        a: 'After a fall where you cannot bear weight or the area looks out of shape, with spreading numbness or weakness, any change in bladder or bowel control, back pain with fever, or pain after a road accident. Those need ruling out before anyone manipulates a joint.',
      },
    ],
    faqs: [
      {
        q: 'Is tit tar safe?',
        a: 'It depends a great deal on who is doing it. Ask about their training and which practice area they are registered in, and tell them about any recent fall, osteoporosis or blood thinning medication. Firm manipulation over an undiagnosed fracture or fragile bone can cause harm, which is why a suspected fracture needs an X-ray first. The same caution applies to chiropractic.',
      },
      {
        q: 'Can I see a chiropractor after going for tit tar?',
        a: 'Yes, and many of our patients have. Tell us what was done and when, and mention any liniments or plasters you are still using. If an area is still bruised or very tender from a recent session, we may wait or work elsewhere first.',
      },
      {
        q: 'Is tit tar or chiropractic better for back pain?',
        a: 'We are not aware of good research comparing the two directly, so anyone claiming one is clearly better is going beyond the evidence. What tends to matter more is whether the cause of your back pain was properly worked out first, and whether the plan includes what you do between visits.',
      },
      {
        q: 'Do chiropractors use herbal liniments like dit da jow?',
        a: 'No. Chiropractic care uses adjustments, soft tissue work and exercise advice, not herbs or ointments. If you are using a liniment at home, that is fine to mention, and it does not stop you having a chiropractic assessment.',
      },
      {
        q: 'How do I check whether a tit tar practitioner or chiropractor is registered?',
        a: 'Ask for their T&CM Council registration number and which practice area it covers, traditional Chinese medicine or chiropractic. For a chiropractor, membership of the Association of Chiropractic Malaysia is a separate thing worth asking about too.',
      },
    ],
    citations: [
      {
        claim:
          'Under the Traditional and Complementary Medicine (Recognized Practice Areas) Order 2017, the recognised practice areas include traditional Chinese medicine and chiropractic as separate areas, and practitioners in any recognised area have had to apply to the T&CM Council for registration since 1 March 2021.',
        source: 'Thoo & Partners, "Registration of Traditional and Complementary Medicine Practitioners"',
        url: 'https://www.thoopartners.com/registration-of-traditional-and-complementary-medicine-practitioners/',
      },
      {
        claim:
          "A 2023 survey of adults in Malaysia's Klang Valley found that only 4.8 percent were aware of the Act that regulates chiropractic practice, despite almost half of respondents holding a university degree.",
        source: 'Wong, Haneline & Tan (2023), Journal of Chiropractic Humanities',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10562678/',
      },
      {
        claim:
          'Real-time MRI of finger joints showed the cracking sound coincides with a gas cavity forming as the joint surfaces separate, rather than the collapse of an existing bubble.',
        source: 'Kawchuk et al. (2015), PLOS ONE',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4398549/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-10-03.
    lastReviewed: '2026-10-03',
    draft: false,
  },
  {
    // Month 1 content schedule item, built as a blog post rather than the sixth service
    // page the schedule specified: /services/chiropractic-care already owns "Gonstead"
    // (dedicated route, six-step walkthrough, an FAQ literally titled "What is the Gonstead
    // method?"), and the proposal fixes the service namespace at five slugs. A standalone
    // service page here would cannibalise chiropractic-care's own ranking for the term.
    slug: 'gonstead-technique',
    title: 'Gonstead Chiropractor KL: What the Technique Involves',
    description:
      'What the Gonstead technique actually involves, the six-step assessment behind it, and how it differs from a general adjustment. Cheras, Kuala Lumpur.',
    datePublished: '2026-08-26',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    // Licensed stock (Unsplash License, free commercial use), not clinic photography.
    // Photographer: Julius Toltesi. https://unsplash.com/photos/ZzkNkbUxFMc
    heroImage: {
      src: '/img/blog-gonstead-hero.webp',
      alt: 'Chiropractor placing both hands on a patient upper back during a spinal adjustment',
    },
    keyTakeaways: [
      {
        q: 'What is the Gonstead technique?',
        a: 'A chiropractic system built around a thorough, structured assessment, history taking, visual and instrument checks, hands on palpation and X-ray analysis where indicated, used to find the exact spinal segment behind a problem before it is adjusted.',
      },
      {
        q: 'Who created it?',
        a: 'Dr Clarence Gonstead, an American chiropractor who developed and refined the system over several decades of practice in Mount Horeb, Wisconsin, beginning in the 1920s.',
      },
      {
        q: 'How is it different from a general adjustment?',
        a: 'A general adjustment can move through the spine broadly. Gonstead is built to identify one specific segment first, so the adjustment that follows is aimed precisely rather than applied generally.',
      },
      {
        q: 'Is Gonstead better than other chiropractic techniques?',
        a: 'There is no good evidence that any one chiropractic technique outperforms the others for most people. What Gonstead offers is a particularly structured, repeatable process for finding where to work, which is why our chiropractors use it.',
      },
      {
        q: 'Is it safe, and who is it suitable for?',
        a: 'Assessment comes first specifically so an adjustment is only used where it is appropriate. Where it is not, or a case would be better served elsewhere, that is exactly what the assessment is for.',
      },
    ],
    faqs: [
      {
        q: 'Does Gonstead chiropractic hurt?',
        a: 'The assessment itself does not, beyond ordinary palpation. The adjustment is usually described as brief pressure followed by release rather than pain, though any tenderness already present in the area can make it feel more noticeable.',
      },
      {
        q: 'Do I need an X-ray for a Gonstead assessment?',
        a: 'Not for every patient. It is used where it is clinically indicated, particularly where it would change the plan, and it is generally avoided for pregnant women and children unless there is a clear reason.',
      },
      {
        q: 'Is Gonstead suitable for children?',
        a: 'Yes. Our patients have ranged from a four month old baby to a 96 year old, because the assessment adapts to the person rather than following a fixed protocol, and the approach for a child differs from the approach for an adult accordingly.',
      },
      {
        q: 'How long does a Gonstead assessment take?',
        a: 'A first visit usually takes longer than a routine follow up, because it works through all six steps rather than going straight to an adjustment. Expect to spend more time than a quick, general session.',
      },
      {
        q: 'Can I request Gonstead specifically when I book?',
        a: 'Yes. It is worth mentioning if you have a preference, though your chiropractor will still start with the same assessment either way, since that is what decides whether and how an adjustment happens.',
      },
    ],
    citations: [
      {
        claim:
          'Dr Clarence Gonstead opened his chiropractic clinic in Mount Horeb, Wisconsin in 1924, and it later became the largest single doctor chiropractic practice in the world.',
        source: 'Wisconsin Historical Society',
        url: 'https://www.wisconsinhistory.org/Records/Article/CS16980',
      },
      {
        claim:
          'Reviews comparing thrust spinal manipulation to non-thrust mobilisation have generally found no consistent difference in pain and disability outcomes, though findings vary by spinal region.',
        source: 'Gevers-Montoro et al. (2021), Frontiers in Pain Research',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8915715/',
      },
      {
        claim:
          'In Malaysia, chiropractic is a regulated healthcare practice, and practitioners are expected to hold recognised qualifications.',
        source: 'Ministry of Health Malaysia',
        url: 'https://www.moh.gov.my/en/corporate-info/division-information/traditional-and-complementary-medicine-division',
      },
    ],
    // Reviewed by Valerie Na, confirmed 2026-08-26.
    lastReviewed: '2026-08-26',
    draft: false,
  },
  {
    // Month 1 content schedule item, built via the persistence-content-builder skill.
    // Deliberately not a ranked listicle: AGENTS.md forbids naming or citing a competitor,
    // and there is no honest way to crown ourselves "best" without either. Instead this
    // teaches the reader what to verify in any KL chiropractor, which our own clinic is
    // positioned to pass on every count without the post ever claiming so directly.
    slug: 'best-chiropractor-kuala-lumpur',
    title: 'Best Chiropractor in Kuala Lumpur: What to Actually Check',
    description:
      'What actually separates a good chiropractor from a busy one in Kuala Lumpur: registration, assessment, and the questions worth asking first.',
    datePublished: '2026-08-26',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    // Reused from /what-to-expect rather than sourcing anything new — real clinic
    // photography, not stock, and it illustrates the "assessment before anything happens"
    // point this post keeps making.
    heroImage: {
      src: '/img/first-visit-consultation.webp',
      alt: 'Chiropractor assessing a patient neck during a consultation at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'What makes a chiropractor good in Kuala Lumpur, rather than just popular?',
        a: 'Verifiable registration with the Ministry of Health and, separately, membership with the Association of Chiropractic Malaysia, alongside an assessment that happens before any adjustment. Reviews and search rankings for "best chiropractor Kuala Lumpur" do not tell you either of those things.',
      },
      {
        q: 'Is one chiropractic technique genuinely better than another?',
        a: 'No published evidence puts one named technique ahead of the others across the board. What matters more is whether the chiropractor can explain how they decided where to work on you.',
      },
      {
        q: 'How do I check if a chiropractor in KL is actually registered?',
        a: 'Ask directly for their Ministry of Health T&CM registration number and whether they hold Association of Chiropractic Malaysia membership. A genuinely registered practitioner answers both without hesitation.',
      },
      {
        q: 'What should a first visit with a good chiropractor look like?',
        a: 'History taken first, then a physical examination, then an explanation of what was found, before anything is adjusted, not an adjustment within the first few minutes regardless of what brought you in.',
      },
      {
        q: 'Should I worry if a clinic is not the top result in a search for the best chiropractor?',
        a: 'Not particularly. Search rankings and review counts reflect marketing and popularity more than they reflect registration, assessment quality or the approach actually used.',
      },
    ],
    faqs: [
      {
        q: 'How much does a chiropractor cost in Kuala Lumpur?',
        a: 'It varies by clinic and is usually priced per visit rather than as a fixed package, because a fair quote depends on what the assessment finds. Ask what a first visit costs specifically before you book, since most clinics do not publish this upfront.',
      },
      {
        q: "Do I need a doctor's referral to see a chiropractor in KL?",
        a: 'No. Chiropractors in Malaysia can be seen directly without a referral, though a chiropractor who takes a proper history should refer you onward if your case needs imaging or a medical opinion first.',
      },
      {
        q: "What's the difference between a chiropractor and a physiotherapist?",
        a: 'Broadly, a chiropractor works on how a restricted spinal joint moves, while a physiotherapist works on the strength and control around it, and a fair number of patients end up needing both. Which one to start with depends on what an assessment finds, not on which you happened to search for first.',
      },
      {
        q: 'Are there unregistered or unqualified practitioners operating in KL?',
        a: "It's a real risk worth taking seriously, given how few patients check credentials: a 2023 survey of Klang Valley adults found under five percent were aware of the Act that regulates the profession here. Asking to see a registration number directly is the simplest way to rule this out.",
      },
      {
        q: 'Is it normal for a chiropractor to recommend ongoing visits?',
        a: 'It can be, for a recurring or long-standing problem, but a plan should be reviewed honestly as it goes rather than sold as a fixed number of sessions before you have even been assessed once.',
      },
      {
        q: 'Is a clinic near Sunway Velocity in Cheras easier to reach by public transport?',
        a: 'Yes, if you are coming by rail. Maluri MRT and LRT stations sit close together with a short covered walkway between them, both a short walk from Sunway Velocity, which is not true of every clinic in the wider Klang Valley.',
      },
    ],
    citations: [
      {
        claim:
          "A 2023 survey of adults in Malaysia's Klang Valley found that only 4.8 percent were aware of the Act that regulates chiropractic practice, despite almost half of respondents holding a university degree.",
        source: 'Wong, Haneline & Tan (2023), Journal of Chiropractic Humanities',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10562678/',
      },
      {
        claim: 'The Association of Chiropractic Malaysia, the profession’s professional body, was established in 2013.',
        source: 'Association of Chiropractic Malaysia',
        url: 'https://chiroacm.org/about-us',
      },
      {
        claim:
          'Reviews comparing thrust spinal manipulation to non-thrust mobilisation have generally found no consistent difference in pain and disability outcomes, though findings vary by spinal region.',
        source: 'Gevers-Montoro et al. (2021), Frontiers in Pain Research',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8915715/',
      },
      {
        claim:
          'Maluri MRT station (Kajang Line) and Maluri LRT station (Ampang Line) are connected by a paid-to-paid linkway roughly two minutes long, and the station serves shoppers heading to Sunway Velocity.',
        source: 'klia2.info, Maluri MRT station guide',
        url: 'https://www.klia2.info/rail/mrt-sbk/maluri-mrt-station/',
      },
    ],
    // Reviewed by Valerie Na, confirmed 2026-08-26.
    lastReviewed: '2026-08-26',
    draft: false,
  },
  {
    // Month 1 content schedule item, built via the persistence-content-builder skill.
    // Coexists with /services/dry-needling's single "Is dry needling the same as
    // acupuncture?" FAQ the same way gonstead-technique coexists with chiropractic-care's
    // short Gonstead FAQ: the service page targets a different keyword ("dry needling near
    // me") and answers this in one paragraph, this post goes into full comparative depth
    // (mechanism, Malaysian regulation under two different Acts, session mechanics, which
    // one fits which problem) that a single FAQ answer can't carry.
    slug: 'dry-needling-vs-acupuncture',
    title: "Dry Needling vs Acupuncture: What's Actually Different",
    description:
      "Dry needling and acupuncture both use needles, but the theory, technique and regulation in Malaysia differ. Here's what actually separates them.",
    datePublished: '2026-08-27',
    author: 'Persistence Chiropractic Care',
    linksTo: 'dry-needling',
    // Real clinic photography, reused from the dry-needling service page's mid-article
    // slot (lib/services.ts) rather than sourcing anything new.
    heroImage: {
      src: '/img/dry-needling-session.webp',
      alt: 'Gloved practitioner placing a single-use needle into a trigger point in a patient shoulder at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'What is the core difference between dry needling and acupuncture?',
        a: 'Dry needling is a Western, anatomy based technique that targets a specific tight band of muscle, a myofascial trigger point. Acupuncture comes from traditional Chinese medicine and selects points along meridians rather than by muscle anatomy.',
      },
      {
        q: 'Are the two regulated the same way in Malaysia?',
        a: 'No. Physiotherapists, who most commonly perform dry needling here, register under the Allied Health Professions Act 2016 (Act 774). Acupuncture falls under traditional Chinese medicine, one of the recognised practice areas of the Traditional and Complementary Medicine Act 2016 (Act 775), registered separately with the T&CM Council.',
      },
      {
        q: 'Does one use more needles than the other?',
        a: 'Generally yes. Dry needling typically uses somewhere between three and twenty needles placed directly into tight muscle. Acupuncture sessions can use eight to thirty needles placed along meridian points, which may sit well away from where discomfort is felt.',
      },
      {
        q: 'What is each one generally used for?',
        a: 'Dry needling is aimed at muscle and movement problems, a stubborn trigger point or tension that keeps returning. Acupuncture is used more broadly, including for things outside dry needling scope entirely, such as stress, sleep or nausea.',
      },
      {
        q: 'Is one better than the other?',
        a: 'Neither is inherently better. They are built for different problems, so which one fits depends on what an assessment finds is actually driving your case, not on which technique sounds more effective.',
      },
    ],
    faqs: [
      {
        q: 'Is dry needling the same as acupuncture, and why do they look so similar?',
        a: 'They look similar because both use a fine, solid filament needle, but the reasoning behind where it goes is different. Dry needling targets a muscle found to be tight during assessment. Acupuncture targets a point on a meridian, a pathway from traditional Chinese medicine, which is not necessarily anywhere near the muscle causing discomfort.',
      },
      {
        q: 'Does dry needling hurt more than acupuncture?',
        a: 'They tend to feel different rather than one being simply more painful. Dry needling is usually described as a brief twitch response followed by a dull ache, sometimes with soreness the next day. Acupuncture needles sit more superficially and are generally described as a dull, heavy sensation rather than sharp pain.',
      },
      {
        q: 'Is dry needling regulated the same way as acupuncture in Malaysia?',
        a: 'No, and this is worth checking before you book either one. Dry needling here is performed by physiotherapists registered under the Allied Health Professions Act 2016. Acupuncture is registered separately under the Traditional and Complementary Medicine Act 2016 through the T&CM Council. Neither registration covers the other technique.',
      },
      {
        q: 'Can a physiotherapist perform acupuncture, or an acupuncturist perform dry needling?',
        a: 'Not on the strength of their existing registration alone. The two sit under different Acts and different councils in Malaysia, so a practitioner would need separate training and registration to practise the other technique legitimately.',
      },
      {
        q: 'Which is better for a stubborn muscle knot versus general stress or wellness?',
        a: 'A stubborn, locatable muscle knot is generally the closer fit for dry needling, since it targets that specific tissue directly. A broader goal such as stress or general wellbeing sits more within what acupuncture is used for, and is not something dry needling is aimed at.',
      },
    ],
    citations: [
      {
        claim:
          'Physiotherapists are among the allied health professions listed under Malaysia’s Allied Health Professions Act 2016 (Act 774), which requires registration with the Malaysian Allied Health Professions Council (MAHPC).',
        source: 'Bernama, "MAHPC Extends Allied Health Practitioners’ Registration Deadline To Dec 2026"',
        url: 'https://www.bernama.com/en/news.php?id=2437599',
      },
      {
        claim:
          'Malaysia’s Traditional and Complementary Medicine Act 2016 (Act 775) established the T&CM Council, which registers practitioners in recognised practice areas including traditional Chinese medicine.',
        source: 'Thoo & Partners, "Registration of Traditional and Complementary Medicine Practitioners"',
        url: 'https://www.thoopartners.com/registration-of-traditional-and-complementary-medicine-practitioners/',
      },
      {
        claim:
          'Surveys of trigger point dry needling report that adverse events are usually minor and transient, such as soreness or minor bruising.',
        source: 'Brady et al. (2014), Journal of Manual & Manipulative Therapy',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4101552/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-10-03.
    lastReviewed: '2026-10-03',
    draft: false,
  },
  {
    // Month 1 content schedule item, built via the persistence-content-builder skill.
    // /services/physiotherapy already carries a dedicated comparison TABLE for this exact
    // query (lib/services.ts .comparison, built deliberately "because no competitor page on
    // this SERP answers the question at all") plus its own H2 section, a stronger overlap
    // signal than the one-FAQ-paragraph cases (Gonstead, dry needling vs acupuncture). This
    // post does not restate that table; it links to it and adds three angles the table
    // doesn't cover: the regulatory contrast (Act 775/T&CM Council vs Act 774/MAHPC, same
    // framing that worked for dry-needling-vs-acupuncture), which condition leans which way
    // grounded in this site's own conditions.ts helpedBy data rather than generic claims,
    // and what combining both actually looks like at a single clinic offering all three.
    slug: 'chiropractic-vs-physiotherapy',
    title: 'Chiropractic vs Physiotherapy: How to Actually Decide',
    description:
      "Chiropractic and physiotherapy are regulated under two different Malaysian Acts and suit different conditions. Here's how to actually decide between them.",
    datePublished: '2026-08-27',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    // Real clinic photography, previously unused elsewhere on the site.
    heroImage: {
      src: '/img/treatment-room.webp',
      alt: 'Chiropractic room with adjustment tables at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'Are chiropractic and physiotherapy regulated the same way in Malaysia?',
        a: 'No. Chiropractic is one of the recognised practice areas under the Traditional and Complementary Medicine Act 2016 (Act 775), registered through the T&CM Council. Physiotherapy falls under the Allied Health Professions Act 2016 (Act 774), registered with the Malaysian Allied Health Professions Council.',
      },
      {
        q: 'What does each mainly work on?',
        a: 'Chiropractic care works on how a restricted spinal joint moves, most often through a hands on adjustment. Physiotherapy works on the strength and control around a problem, through movement assessment, hands on care and a structured exercise programme.',
      },
      {
        q: 'Does the same condition always call for the same one?',
        a: 'No, it genuinely varies. Sciatica and neck pain often lean toward physiotherapy and dry needling first, while back pain, a slipped disc, scoliosis and migraine can draw on both, and which starts first depends on what an assessment finds.',
      },
      {
        q: 'Is it normal to need both?',
        a: 'Yes. A joint that has been stuck for a while often carries tight muscle around it, and freeing the joint does not automatically retrain that muscle, so combining both is common rather than a sign either approach fell short.',
      },
      {
        q: 'When is neither the right call?',
        a: 'When the problem is not mechanical: infection, fracture, or disease affecting an organ. A practitioner who takes that seriously refers you to a doctor rather than adjusting or exercising you regardless.',
      },
    ],
    faqs: [
      {
        q: 'Which is better, chiropractic or physiotherapy?',
        a: 'Neither is better in the abstract. They work on different things and suit different presentations, so which one fits depends on what an assessment finds is driving your specific case.',
      },
      {
        q: 'Do I need a referral to see a chiropractor or a physiotherapist in Malaysia?',
        a: 'No, both can be seen directly without a referral. A practitioner who takes a proper history should still refer you onward if your case needs imaging or a medical opinion first.',
      },
      {
        q: 'Is it normal to be recommended both chiropractic and physiotherapy?',
        a: 'Yes, and it is a common combination rather than a sign that one approach did not work. Many problems involve both a joint that has stopped moving well and muscle that has tightened up around it.',
      },
      {
        q: 'Can the same practitioner be trained in both?',
        a: 'Registration in one does not cover the other, since they sit under separate Acts and separate councils in Malaysia. A practitioner would need distinct training and registration to legitimately practise both.',
      },
      {
        q: 'How do I know which one to book first?',
        a: 'If you are not sure, message a clinic your main concern before booking. A place that offers both under one roof can point you to a sensible starting point rather than leave you to guess from a website.',
      },
    ],
    citations: [
      {
        claim:
          'Malaysia’s Traditional and Complementary Medicine Act 2016 (Act 775) established the T&CM Council, which registers practitioners across seven recognised practice areas including chiropractic.',
        source: 'Thoo & Partners, "Registration of Traditional and Complementary Medicine Practitioners"',
        url: 'https://www.thoopartners.com/registration-of-traditional-and-complementary-medicine-practitioners/',
      },
      {
        claim:
          'Physiotherapists are among the allied health professions listed under Malaysia’s Allied Health Professions Act 2016 (Act 774), which requires registration with the Malaysian Allied Health Professions Council (MAHPC).',
        source: 'Bernama, "MAHPC Extends Allied Health Practitioners’ Registration Deadline To Dec 2026"',
        url: 'https://www.bernama.com/en/news.php?id=2437599',
      },
      {
        claim:
          'Clinical guidelines recommend staying active and using exercise based care for most non specific low back pain, rather than prolonged rest.',
        source: 'NICE guideline NG59, Low back pain and sciatica',
        url: 'https://www.nice.org.uk/guidance/ng59',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-10-03.
    lastReviewed: '2026-10-03',
    draft: false,
  },
  {
    // Month 1 content schedule item, reframed from a "Herniated/Bulging Disc" CONDITION
    // page (which would have cannibalised /conditions/slipped-disc — its own intro already
    // says "'Slipped disc' is the everyday name for a disc that has bulged or herniated")
    // into a comparison blog post instead, same move as dry-needling-vs-acupuncture and
    // chiropractic-vs-physiotherapy. Routes to slipped-disc for the actual care pathway
    // rather than duplicating causes/approach/redFlags. Confirmed via WebFetch that no
    // Malaysia-specific competitor content exists for this exact comparison at all, and
    // that ranking competitors are neurosurgery/spine-surgery practices whose "treatment"
    // sections default to procedures, genuinely different context from a conservative,
    // assessment-first clinic.
    slug: 'bulging-disc-vs-herniated-disc',
    title: "Bulging Disc vs Herniated Disc: What's the Difference",
    description:
      "Bulging disc and herniated disc get used interchangeably, but there's a real structural difference. Here's what it is, and what it does and doesn't change.",
    datePublished: '2026-08-27',
    author: 'Persistence Chiropractic Care',
    linksTo: 'slipped-disc',
    // Real clinic photography, reused from the homepage (lib/home.ts) - X-ray analysis is
    // literally how the two are actually told apart, so it fits this post's own point.
    heroImage: {
      src: '/img/xray-assessment.webp',
      alt: 'Chiropractor reviewing a spinal X-ray with a patient at Persistence Chiropractic Care in Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: "What's the actual structural difference between a bulging disc and a herniated disc?",
        a: "In a bulging disc, the disc's inner material pushes outward but stays contained within the outer layer. In a herniated disc, the outer layer has torn and some of that material has escaped through it.",
      },
      {
        q: 'Is a herniated disc always worse than a bulging disc?',
        a: 'Usually more likely to cause sharp or sudden symptoms, since torn tissue and displaced material are more likely to irritate a nearby nerve, but not always. Plenty of people have either finding on a scan with no symptoms at all.',
      },
      {
        q: 'Why do the terms get used interchangeably?',
        a: 'Even major clinics blur the line in patient materials, and "slipped disc" is commonly used as the umbrella term for the whole group. The label alone is not a reliable way to judge how serious a case is.',
      },
      {
        q: 'Does the label change what a chiropractor does about it?',
        a: 'Not fundamentally. Either way the approach starts with a proper assessment, establishing which level is involved and how it is behaving, before anything is adjusted.',
      },
      {
        q: 'How do you actually tell the two apart?',
        a: 'Only imaging reliably distinguishes them, not how the pain feels. Imaging is used where an assessment indicates it rather than as a routine first step for every back pain presentation.',
      },
    ],
    faqs: [
      {
        q: 'Is a bulging disc the same as a slipped disc?',
        a: '"Slipped disc" is generally used as the everyday umbrella term covering bulges, protrusions and herniations alike, rather than referring to one specific structural finding.',
      },
      {
        q: 'Can a bulging disc become a herniated disc?',
        a: 'Both are considered part of the same disc degeneration process, though the evidence for a bulge reliably progressing into a herniation over time is not conclusive. Either can also stay stable for years.',
      },
      {
        q: 'Does the label on my scan report change my care plan?',
        a: 'Not on its own. What matters more is what an assessment finds: how the level is behaving, whether any red flags are present, and how you are actually moving, not the specific word used in the report.',
      },
      {
        q: 'Do I need an MRI to know which one I have?',
        a: 'Not necessarily to begin care. We start with the Gonstead assessment and X-ray analysis where indicated, which is often enough to guide the first steps. An MRI is arranged where the presentation suggests it would change the plan.',
      },
      {
        q: 'Are bulging discs or herniated discs more common?',
        a: 'Bulges are generally more common, and a meaningful proportion of both are found incidentally on scans done for an unrelated reason, in people with no back pain at all.',
      },
    ],
    citations: [
      {
        claim:
          'A bulging disc occurs when the disc pushes outward while its outer layer stays intact; a herniated disc occurs when that outer layer tears and inner material escapes into the spinal canal.',
        source: 'Baylor Scott & White Health',
        url: 'https://www.bswhealth.com/blog/bulging-disc-vs-herniated-disc',
      },
      {
        claim:
          'Bulging discs and herniated discs are both considered manifestations of the same underlying disc degeneration process, caused by factors such as injury, ageing, and sustained physical load.',
        source: 'NeurosurgeryOne',
        url: 'https://www.neurosurgeryone.com/blog/bulging-disc-vs-herniated-disc/',
      },
      {
        claim:
          'Imaging findings such as disc bulges and protrusions are commonly present in people without any symptoms, and increase with age.',
        source: 'Brinjikji et al. (2015), American Journal of Neuroradiology',
        url: 'https://www.ajnr.org/content/36/4/811',
      },
    ],
    lastReviewed: '2026-08-27',
    draft: false,
  },
  {
    // First net-new SEO post (not a migrated Wix post, so not in LEGACY_POST_SLUGS and it
    // needs no /post/ redirect). Written 2026-07-25 via the persistence-content-builder skill.
    // Refreshed 2026-11-09 (schedule pc056, absorbing pc006): a "how to get rid of" routine
    // with timings, hard-to-reach spots, how long knots last and an "are they real" section,
    // after benchmarking Houston Methodist, UW Health and Cleveland Clinic (global top 3) and
    // the thin Malaysian results. GSC showed "are muscle knots real" queries landing here.
    // Freehand takeaways and FAQ moved into structured arrays for FAQPage schema. No
    // lastReviewed until Valerie reads it.
    slug: 'muscle-knots',
    title: 'Muscle Knots: How to Get Rid of Them and What Causes Them',
    description:
      'How to get rid of muscle knots at home: a step by step routine with timings, how to reach your upper back, how long knots last and when to get checked.',
    datePublished: '2026-07-25',
    dateModified: '2026-11-09',
    author: 'Persistence Chiropractic Care',
    linksTo: 'dry-needling',
    keyTakeaways: [
      {
        q: 'What is a muscle knot?',
        a: 'A muscle knot, or myofascial trigger point, is a tight, tender spot in a muscle that can feel like a firm lump and sometimes sends a dull ache into a nearby area.',
      },
      {
        q: 'How do you get rid of a muscle knot?',
        a: 'Warm the area, press on the knot for 5 to 10 seconds at a time, stretch part of the way for 30 to 60 seconds, keep moving through the day, and change whatever set it off. Once or twice a day for a few days is usually enough to tell whether it is responding.',
      },
      {
        q: 'How long does a muscle knot last?',
        a: 'A new knot often settles within a few days and usually within two weeks. One you have had for months tends to take longer and needs the daily habit behind it to change.',
      },
      {
        q: 'Heat or ice for a muscle knot?',
        a: 'Heat usually feels better on an established knot because it helps the muscle relax. Ice suits a fresh strain from a specific injury more than a knot that built up over weeks.',
      },
      {
        q: 'When should I see someone about a knot?',
        a: 'If a week or two of self care changes nothing, it keeps coming back, or it comes with numbness, weakness, fever or pain after an injury, have it assessed rather than keep pressing on it.',
      },
    ],
    faqs: [
      {
        q: 'Are muscle knots dangerous?',
        a: 'Almost never, even when they are uncomfortable. The exceptions are the warning signs such as numbness, weakness, a growing or hot lump, fever, or pain after an injury, which are less about the knot and more about ruling out something else.',
      },
      {
        q: 'Can a muscle knot last for years?',
        a: 'A tender spot can keep returning for years if whatever loads it stays the same, such as the same desk setup, the same bag shoulder or the same stress. It is usually the habit that persists rather than one knot that never changes. Changing the load, along with regular self care, is what tends to break the cycle.',
      },
      {
        q: 'Does massaging a knot get rid of it?',
        a: 'Massage can ease a knot in the moment, and many people find that helpful. Whether it stays settled usually depends on changing what caused it, so relief on the table is a start rather than the whole answer.',
      },
      {
        q: 'Can muscle knots cause numbness or tingling?',
        a: 'A knot can refer a dull ache to a nearby area, but true numbness, pins and needles or weakness points more towards an irritated nerve. If you have those, get it assessed rather than assume it is a knot.',
      },
      {
        q: 'Is dry needling painful?',
        a: 'Most people describe a brief twitch or a dull ache rather than sharp pain, and some feel a little sore the next day. Tell your practitioner if anything feels worse than uncomfortable, because the technique can be adjusted.',
      },
      {
        q: 'Can bad posture really cause muscle knots?',
        a: 'Holding one posture for hours is one of the most common contributors, particularly desk work. Movement breaks generally matter more than finding one perfect position, since the body tolerates most positions better than it tolerates holding any of them for hours.',
      },
    ],
    citations: [
      {
        claim:
          'In a cohort of 19 office workers with mild neck and shoulder complaints, eight sessions of sustained pressure on the four most painful trigger points over four weeks were followed by less general neck and shoulder pain, with the improvement still present at six months. The study had no separate control group.',
        source: 'Cagnie et al. (2013), Journal of Manipulative and Physiological Therapeutics',
        url: 'https://doi.org/10.1016/j.jmpt.2013.07.001',
      },
      {
        claim:
          'A critical review argued that the trigger point theory of myofascial pain lacks a scientific basis, while stating that this does not deny the existence of the clinical symptoms themselves.',
        source: 'Quintner, Bove & Cohen (2015), Rheumatology',
        url: 'https://doi.org/10.1093/rheumatology/keu471',
      },
    ],
    draft: false,
  },
  {
    // Retargeted 2026-12-10 (schedule pc070) from a 2023 Wix explainer ("Let's Deal with
    // Scoliosis") to "scoliosis exercises". Moved the same day from the Wix slug
    // a-deeper-understanding-of-scoliosis to scoliosis-exercises (RENAMED_POSTS in redirects.ts
    // 301s /post/ and /blog/ old URLs here) after the user's review: the exact primary keyword,
    // the house *-exercises pattern (sciatica-, knee-pain-, lower-back-pain-exercises), and the
    // slug spine-health.com and two US scoliosis clinics rank with. Why not a merge into /conditions/scoliosis: GSC (sc-domain, 2026-06-10
    // to 2026-12-09) shows the condition page taking the local queries ("scoliosis treatment in
    // kuala lumpur" 148 impressions, "scoliosis chiropractor in kl" 42, "chiropractor for
    // scoliosis kl" 22) while this post's /blog/ and /post/ URLs had 68 impressions and 1 click
    // on unrelated long-tail ("scoliosis 28 degree curve", "scoliosis cracking", "ciri
    // skoliosis"), so the two were not splitting one query. Ubersuggest MY (locId 2458,
    // 2026-12-10): "scoliosis exercises" 590/mo (SD 28, informational), "scoliosis workouts" 590,
    // "scoliosis workout" 480, "physical therapy for scoliosis" 480, "physiotherapy for
    // scoliosis" 210, "pilates scoliosis" 110, "scoliosis stretching" 90, "scoliosis exercises to
    // avoid" 40; "scoliosis in adults" 0. No page owned the exercise intent (the condition page
    // has one exercise FAQ), so this takes it and absorbs backlog pc043 (adult and exercise
    // angle), which is dropped. The MY SERP (2026-12-10) is generic listicles (Medical News
    // Today, Sakra, a US surgeon), Hopkins on Schroth, an NHS pilates video and a US PDF; none
    // splits growing teens from adults, says what exercise cannot change, or explains why
    // "which side" needs an X-ray. Kept from the Wix post: the signs parents spot, the 10 degree
    // threshold, bracing and the chiro plus physio split. Dropped: the leaning tower of Pisa
    // analogy, "fix the misaligned bone", "preventing it from further progressing" and the
    // 3 to 18 "better chance of correction" claim (outcome promises), the Cobb severity table
    // (a measurement topic, not this intent) and the Wix figure captions with no images. Author
    // moved from Kee Shan Lim to the clinic, as in pc055, since the words are no longer hers. The
    // five exercise figures are reused AI art from lower-back-pain-exercises and
    // sciatica-exercises, so no alt carries the Cheras modifier. Schroth is explained, not
    // offered: we have no record the clinic practises it. Trimmed 2026-12-10 after the user's
    // review ("too many words, readers won't read it all"): the checks-before-you-start and
    // Schroth sections folded into others, steps cut to one paragraph each, a TapTiles index
    // and two signs figures added; takeaways and FAQs cut to what the body does not already
    // say. The dash and claims guards now run on it (no longer a legacy slug); the research
    // narration guard does not (datePublished 2024), so that was checked by hand. Not yet
    // reviewed by Valerie; no lastReviewed.
    slug: 'scoliosis-exercises',
    title: 'Scoliosis Exercises: What Helps, What to Avoid, Teens vs Adults',
    description:
      'Scoliosis exercises can ease aching and stiffness but will not straighten a curve. Five gentle moves, what to go easy on, and how teens and adults differ.',
    datePublished: '2024-12-09',
    dateModified: '2026-12-10',
    author: 'Persistence Chiropractic Care',
    linksTo: 'scoliosis',
    keyTakeaways: [
      {
        q: 'Do scoliosis exercises work?',
        a: 'They can ease the aching, stiffness and one-sided fatigue that often come with a curve, and keep the muscles around the spine strong. They are unlikely to straighten a curve that has already formed, especially in an adult.',
      },
      {
        q: 'Are scoliosis exercises different for teenagers and adults?',
        a: 'Yes. A growing child needs a specialist watching the curve, and exercise sits alongside that. In adults the curve is usually stable, so exercise is about comfort and strength.',
      },
      {
        q: 'What is Schroth?',
        a: 'A scoliosis-specific exercise method that teaches you to correct your posture in three dimensions and breathe into the compressed side of your ribs. It is set for your own curve and taught one to one.',
      },
    ],
    faqs: [
      {
        q: 'Which side should I stretch or strengthen with scoliosis?',
        a: 'It depends on where your curve sits and which way it bends, which only an X-ray shows clearly. Until someone who has seen yours sets a programme, work both sides evenly rather than guessing.',
      },
      {
        q: 'Can I go to the gym or lift weights with scoliosis?',
        a: 'Most people can. Start lighter than you think, build up over weeks, keep good form, and back off if something causes sharp pain. If you have had spinal surgery, check with your surgeon before lifting.',
      },
      {
        q: 'Is yoga or pilates good for scoliosis?',
        a: 'Both can be good general exercise for a back with a curve. Tell the instructor about your scoliosis, skip any twist or backbend that hurts, and do not expect either to change the curve itself.',
      },
      {
        q: 'How big does a curve have to be to count as scoliosis?',
        a: 'More than 10 degrees, measured on an X-ray. It turns up in about one to three in every 100 children, and most of the time no cause is found.',
      },
    ],
    citations: [
      {
        claim:
          'Idiopathic scoliosis, counted as a curve of more than 10 degrees, is found in about one to three in every 100 children, in roughly equal numbers of boys and girls.',
        source: 'Janicki & Alman (2007), Paediatrics & Child Health',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2532872/',
      },
      {
        claim:
          'Most people with scoliosis can do most activities, including exercise and sport, and general exercise should not be avoided unless a doctor advises otherwise. It is not clear whether back exercises improve the curve, and scoliosis tends to stay the same after growth stops.',
        source: 'NHS, "Scoliosis" (page last reviewed 12 April 2023)',
        url: 'https://www.nhs.uk/conditions/scoliosis/',
      },
      {
        claim:
          'For adults with scoliosis, activities that strengthen and stretch the back may help reduce pain, the type of exercise matters less than keeping the back moving, and back exercises taught by a physiotherapist are unlikely to improve the curve but may help with pain.',
        source: 'NHS, "Scoliosis" adults page (page last reviewed 12 April 2023)',
        url: 'https://www.nhs.uk/conditions/scoliosis/treatment-in-adults/',
      },
      {
        claim:
          'Scoliosis-specific exercises should be individualised to the patient, curve pattern and phase of care, and taught one to one. General sport and school physical education should continue, including during brace wear, with caution for contact or highly dynamic sports in a brace and restrictions on spine-mobilising competitive sports when a curve is at high risk of progressing.',
        source: 'Negrini et al. (2018), 2016 SOSORT guidelines, Scoliosis and Spinal Disorders',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5795289/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'back-pain-during-pregnancy',
    title: 'Back Pain During Pregnancy: What Helps and When to Call',
    description:
      'Back pain during pregnancy: why it happens in each trimester, what helps at home, safe exercises, and the warning signs that mean you call your doctor.',
    datePublished: '2025-09-01',
    dateModified: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/pregnancy-side-sleep.webp',
      alt: 'Illustration of a pregnant woman asleep on her side with one pillow between her knees and another supporting her bump',
    },
    keyTakeaways: [
      {
        q: 'Is back pain normal during pregnancy?',
        a: 'Yes. Most pregnant women have it at some point. It usually comes from a changing posture, softer ligaments and tired muscles, and not from a problem with the baby.',
      },
      {
        q: 'When should I worry about back pain in pregnancy?',
        a: 'Call your maternity unit straight away if it comes in waves before 37 weeks, or with bleeding, leaking fluid, a baby moving less or a severe headache. Go to the emergency department for numbness in a leg, your bottom or your groin. See a doctor the same day for fever, pain when you pass urine, or new back pain in the second or third trimester.',
      },
      {
        q: 'What relieves back pain during pregnancy?',
        a: 'Staying active, sleeping on your side with a pillow between your knees, moving your knees together, and sharing the lifting. A warm shower helps many women.',
      },
      {
        q: 'How should I sleep with pregnancy back pain?',
        a: 'On your side, with pillows between your knees and under your bump. From 28 weeks, always go to sleep on your side rather than your back.',
      },
      {
        q: 'Can I see a chiropractor while pregnant?',
        a: 'If your pregnancy is uncomplicated and your doctor agrees, yes. X-rays are avoided and your position is adapted so nothing presses on your bump.',
      },
    ],
    faqs: [
      {
        q: 'Is lower back pain a sign of early pregnancy?',
        a: 'It can be one of several early changes, but back pain has many causes, so it does not confirm a pregnancy. Only a pregnancy test can. If you could be pregnant and have bleeding or pain low on one side, get medical help straight away. Go to the emergency department if the pain is sudden or severe, or you have shoulder-tip pain or feel faint.',
      },
      {
        q: 'How do I tell back pain from contractions?',
        a: 'Ordinary back pain changes when you move or rest. Labour pain comes and goes in a pattern, gets closer together, and is often felt in the back and tummy together. If you are under 37 weeks or unsure, call your maternity unit.',
      },
      {
        q: 'Can I use medicated oil or pain patches while pregnant?',
        a: 'Ask your doctor or pharmacist first. Some balms and patches contain ingredients that are not recommended in pregnancy, and the product name does not always make it clear.',
      },
      {
        q: 'Does a pregnancy support belt help back pain?',
        a: 'Some women find that one takes the weight off while walking or standing. Wear it for activity and not all day, and ask a physiotherapist or midwife to check the fit.',
      },
      {
        q: 'Can a chiropractor turn a breech baby?',
        a: 'We do not claim that. If your baby is breech, your obstetrician can explain the options and their risks.',
      },
      {
        q: 'When does back pain go away after giving birth?',
        a: 'For many women it eases over the first weeks and months. Start with gentle walking and pelvic floor exercises, and wait for your postnatal check before hands-on care. After a caesarean, wait until your doctor agrees. Some women have pain for longer, so get it checked if it is not improving. Worsening pain, fever, or a weak or numb leg needs a doctor first.',
      },
    ],
    citations: [
      {
        claim:
          'Back pain in pregnancy is very common. Contact your doctor or midwife urgently for back pain with fever, bleeding or pain when you pee, or in the second or third trimester, when it could be early labour.',
        source: 'NHS, Back pain in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/common-symptoms/back-pain/',
      },
      {
        claim:
          'Pelvic girdle pain is not harmful to the baby. It is worse with walking, stairs, standing on one leg and turning in bed, and it helps to keep the knees together and sit down to dress.',
        source: 'NHS, Pelvic pain in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/common-symptoms/pelvic-pain/',
      },
      {
        claim:
          'Call your maternity unit if you are less than 37 weeks pregnant and have regular tightenings, leaking fluid or backache that is not usual for you.',
        source: 'NHS, Premature labour and birth',
        url: 'https://www.nhs.uk/pregnancy/labour-and-birth/premature-labour-and-birth/',
      },
      {
        claim: 'A severe headache, vision problems, pain below the ribs and sudden swelling can be signs of pre-eclampsia and need checking immediately.',
        source: 'NHS, Pre-eclampsia',
        url: 'https://www.nhs.uk/conditions/pre-eclampsia/',
      },
      {
        claim: 'After 28 weeks, falling asleep on your back is linked with a higher risk of stillbirth, so go to sleep on your side.',
        source: 'NHS, Tiredness and sleep problems in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/common-symptoms/tiredness/',
      },
      {
        claim: 'Among 358 women at an antenatal clinic in Kuala Lumpur, 84.6% had back pain during pregnancy.',
        source: 'Ng et al. (2017), Hormone Molecular Biology and Clinical Investigation',
        url: 'https://doi.org/10.1515/hmbci-2017-0037',
      },
      {
        claim: 'Exercise may reduce low back pain and disability in pregnancy, though the evidence is low quality. Hands-on care may also help, based on single studies.',
        source: 'Liddle and Pennick (2015), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD001139.pub4',
      },
      {
        claim:
          'Get medical advice right away for a possible ectopic pregnancy. Sudden intense tummy pain with dizziness or fainting needs emergency care.',
        source: 'NHS, Ectopic pregnancy',
        url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/',
      },
      {
        claim:
          'Avoid exercise that has you lying flat on your back for more than a few minutes, especially later in pregnancy, and activities with a risk of falling.',
        source: 'NHS, Exercise in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/keeping-well/exercise/',
      },
      {
        claim:
          'Ibuprofen is best avoided in pregnancy unless a doctor or pharmacist advises it.',
        source: 'NHS, Ibuprofen for adults',
        url: 'https://www.nhs.uk/medicines/ibuprofen-for-adults/',
      },
      {
        claim:
          'Throbbing pain and swelling in one calf or thigh, with red or darkened skin, can be a deep vein thrombosis. With breathlessness or chest pain it is an emergency.',
        source: 'NHS, DVT (deep vein thrombosis)',
        url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/',
      },
      {
        claim:
          'Chiropractic care for low back pain in pregnancy is rated as inconclusive but favourable.',
        source: 'Weis et al. (2020), Journal of Manipulative and Physiological Therapeutics',
        url: 'https://doi.org/10.1016/j.jmpt.2020.05.005',
      },
      {
        claim:
          'Only a few cases of harm from spinal manipulation in pregnancy and after birth have been published, although reporting is limited.',
        source: 'Stuber, Wynd and Weis (2012), Chiropractic & Manual Therapies',
        url: 'https://doi.org/10.1186/2045-709X-20-8',
      },
      {
        claim:
          'It is best not to use saunas and hot tubs in early pregnancy, because they raise your core body temperature.',
        source: 'American College of Obstetricians and Gynecologists, Can I use a sauna or hot tub early in pregnancy?',
        url: 'https://www.acog.org/womens-health/experts-and-stories/ask-acog/can-i-use-a-sauna-or-hot-tub-early-in-pregnancy',
      },
    ],
    draft: false,
  },
  {
    // Rewritten 2026-11-09 (schedule pc050) after benchmarking the Cheras sports chiropractor
    // ranking first in Malaysia and two US runner/athlete pages: all three overclaim and none
    // cites the performance evidence. The Wix version leaned on celebrity quotes (Bolt, Jordan,
    // Schwarzenegger) and unhedged performance claims; both are gone. The Olympic line says
    // sports chiropractors worked in the Paris 2024 polyclinic, NOT that FICS ran it (Dynamic
    // Chiropractic credits the IOC's COPS programme). Author moved from Kee Shan Lim to the
    // clinic because the copy is no longer hers; restore her byline if she reviews and adopts
    // it. Slug is a legacy Wix URL, keep it byte-identical. No lastReviewed until reviewed.
    slug: 'chiropractic-care-for-athletes-optimising-performance-and-preventing-injuries',
    title: 'Chiropractic for Athletes and Runners: An Honest Guide',
    description:
      'Chiropractic for athletes and runners, honestly: what the evidence says on performance, why running injuries happen, common injuries and what to do.',
    datePublished: '2024-12-09',
    dateModified: '2026-11-09',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sports-injury-rehabilitation',
    keyTakeaways: [
      {
        q: 'Does chiropractic make athletes perform better?',
        a: 'There is not enough evidence to say it directly improves sport performance. A review of the research found only a few small studies of mixed quality.',
      },
      {
        q: 'What can chiropractic do for athletes and runners?',
        a: 'Help work out why something hurts, restore movement to stiff joints, catch injuries early and, together with physiotherapy, plan a staged return to full training.',
      },
      {
        q: 'What causes most running injuries?',
        a: 'Doing too much too soon. Rapid jumps in training load are linked to a large share of non-contact soft tissue injuries, and novice runners are injured at more than twice the rate of recreational runners.',
      },
      {
        q: 'Which running injuries are most common?',
        a: 'Runner’s knee, IT band pain, shin splints, plantar heel pain and Achilles pain. Most settle with a change in training load and targeted strength work.',
      },
      {
        q: 'When should a runner get an injury assessed?',
        a: 'When pain has not eased after two or three weeks of lighter training, when it stops you running, or straight away for a pop, swelling, a joint giving way or pinpoint shin pain at rest.',
      },
    ],
    faqs: [
      {
        q: 'Should I see a chiropractor or a physiotherapist for a sports injury?',
        a: 'Often both have a part to play. A chiropractor focuses on how the joints of the spine and limbs are moving, and a physiotherapist on strength, control and the loading plan. At our clinic they work together, and the assessment decides who does what for your injury.',
      },
      {
        q: 'Can I keep training while I have an injury?',
        a: 'In many cases, yes, with changes. Running or training at a level that keeps pain mild and settles by the next morning is often better than stopping completely. Your practitioner will tell you what is safe to keep doing and what to pause.',
      },
      {
        q: 'Do professional athletes see chiropractors?',
        a: 'Many do, and sports chiropractors worked in the athlete polyclinic at the Paris 2024 Olympic Village. That shows the profession has a place in sports medicine teams, but it is not evidence that chiropractic improves performance.',
      },
      {
        q: 'How quickly can I get back to running after an injury?',
        a: 'It depends on the injury and how long it has been building. Mild overuse problems may only need a few weeks of lighter running, while tendon problems and stress fractures take longer. A staged return with clear milestones is safer than going back on a fixed date.',
      },
      {
        q: 'Is it worth seeing a chiropractor when I am not injured?',
        a: 'If you are healthy and training well, you do not need to. A check can be useful if you are about to increase your training a lot, have a niggle that keeps coming back, or want a second opinion on how you move before a big race block.',
      },
    ],
    citations: [
      {
        claim:
          'A narrative review found only seven relevant articles, of variable quality, on chiropractic and sport performance, and concluded there is insufficient evidence to convincingly support the notion that care provided by chiropractors can directly improve sport performance.',
        source: 'Miners (2010), Journal of the Canadian Chiropractic Association',
        url: 'https://pubmed.ncbi.nlm.nih.gov/21120012/',
      },
      {
        claim:
          'A systematic review and meta-analysis found 17.8 running-related injuries per 1,000 hours of running in novice runners, compared with 7.7 in recreational runners.',
        source: 'Videbæk, Bueno, Nielsen & Rasmussen (2015), Sports Medicine',
        url: 'https://doi.org/10.1007/s40279-015-0333-8',
      },
      {
        claim:
          'Excessive and rapid increases in training loads are likely responsible for a large proportion of non-contact, soft tissue injuries, while high chronic workloads built up gradually appear protective.',
        source: 'Gabbett (2016), British Journal of Sports Medicine',
        url: 'https://doi.org/10.1136/bjsports-2015-095788',
      },
      {
        claim:
          'Chiropractic was available to athletes in the polyclinic of the Olympic Village at the Paris 2024 Olympic and Paralympic Games.',
        source: 'Dynamic Chiropractic (2024), Chiropractic at the Olympic and Paralympic Games',
        url: 'https://dynamicchiropractic.com/article/102495-chiropractic-at-the-olympic-and-paralympic-games',
      },
    ],
    draft: false,
  },
  {
    slug: 'spike-higher-play-longer',
    title: 'Spike Higher, Play Longer!',
    description:
      'Shoulder, spine and landing mechanics for volleyball players and overhead athletes, and the niggles worth getting assessed before they end a season.',
    datePublished: '2025-09-30',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sports-injury-rehabilitation',
    // Licensed stock carried over from the original Wix post cover, not clinic photography
    // (a volleyball player, not this clinic or a patient), so the alt below names no local
    // modifier and no clinic, same discipline as the dry-needling/physio illustration alts.
    heroImage: {
      src: '/img/post-spike-higher.webp',
      alt: 'Volleyball player jumping to set the ball at the net',
    },
    draft: false,
  },
  {
    slug: 'blog-boost-your-bone-health-webinar',
    title: 'Boost Your Bone Health: Spine & Joint Health (Webinar)',
    description:
      'Our webinar on bone, spine and joint health: what affects bone density, why it matters for your spine, and the habits that support it.',
    datePublished: '2022-11-07',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    draft: true,
    holdReason:
      '98 words and it exists only to point at a webinar recording that did not survive the migration. Thin content: rewrite with the webinar takeaways or drop it and 301 to /blog.',
  },
  {
    slug: 'derek-s-journey-with-gonstead-chiropractic-care',
    title: "Derek's Journey with Gonstead Chiropractic Care",
    description:
      'Derek came in with a long-standing complaint. What the Gonstead assessment found, how the plan was staged, and how his care progressed at our Cheras clinic.',
    datePublished: '2023-10-23',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    draft: false,
  },
  {
    slug: 'three-years-of-gratitude-and-growth-celebrating-wellness-world-spine-day-and-our-community',
    title: 'Three Years of Gratitude and Growth: Celebrating Wellness, World Spine Day, and Our Community',
    description:
      'Three years of Persistence Chiropractic in Cheras, marking World Spine Day with the patients, partners and community who made the clinic what it is.',
    datePublished: '2025-08-25',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    draft: false,
  },
  {
    slug: 'less-pain-more-gain-with-regular-chiropractic-care',
    title: 'Less Pain, More Gain with Regular Chiropractic Care',
    description:
      'Why consistency matters more than intensity in a chiropractic care plan, what changes between visits, and why stopping early tends to undo the progress.',
    datePublished: '2022-10-23',
    author: 'Valerie Na',
    linksTo: 'back-pain',
    draft: false,
  },
  {
    // Rewritten 2026-12-10 (schedule pc066). First rewritten in place under its legacy Wix slug
    // (sleeping-well-waking-better-the-key-to-spinal-health-and-quality-sleep); moved the same day
    // to `sleeping-position` after review, with both old URLs 301ing here via RENAMED_POSTS in
    // redirects.ts. Slug choice (Ubersuggest MY, 2026-12-10): "sleeping position" 1,300/mo
    // (SD 52) and "sleeping positions" 1,300 are the head terms, and "good sleeping position" 880
    // and "best sleeping position" 880 (SD 43) both contain it, so the root phrase covers every
    // variant and survives a later title switch from "Good" to "Best". Ranking slugs in MY are
    // the same shape: sleepfoundation.org/sleeping-positions, healthline.com/.../
    // best-sleeping-position, siloamhospitals.com/.../the-good-sleeping-position. Same pattern as
    // stiff-neck and neck-hump. Also trimmed the same day from about 2,440 words with 4 visual
    // blocks to about 1,470 (1,180 rendered) with 7: mattress, heat and habit sections merged,
    // back pain and sciatica merged. The 2023 body was a mattress brand promotion with a discount code; none of it survives, and no
    // brand or product is named. Targets "good sleeping position" (880/mo, SD 45, informational)
    // with "proper sleeping position" (260/mo, 320 to 390 in recent months), "best sleeping
    // position for back pain" (170), "good sleeping position for back pain" (170), "sleeping
    // position back pain" (260) and "sciatica sleeping position" (140) as supporting sections
    // (Ubersuggest MY, locId 2458, 2026-12-10). "sleeping position" 1,300 and "best sleeping
    // position" 880 are close variants. Also takes the sleeping half of dropped pc048 (the
    // forward head posture post links here from its body). The Malaysian SERP (2026-12-10) is an
    // AI Overview, People Also Ask, videos, short videos, forums and one thin US lien-directory
    // article; the back pain and sciatica variants are US and Canadian clinic and pillow-shop
    // pages. None covers getting in and out of bed, changing a habit, floor mattresses or our
    // heat, or says when position is not the cause. Pillow height is left to
    // best-pillow-for-neck-pain (pc065) and linked. Three new illustrations
    // (sleeping-position-*.webp) made 2026-12-10 with Higgsfield (auto, GPT Image 2.6) from the
    // pc065 hero as reference, so it is the same character; the neck section reuses pc065's
    // back-sleeper figure, the sciatica section pc042's slipped-disc side-lying figure and the
    // habit section pc065's bolster figure. AI art, so no alt carries the Cheras modifier. No
    // GSC data for the old URL in the last 90 days. No research narration (checked by hand; the
    // December guard keys on datePublished). Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    slug: 'sleeping-position',
    title: 'Good Sleeping Position for Back Pain, Neck and Sciatica',
    description:
      'A good sleeping position keeps your spine in line. The best positions for back pain, sciatica and neck pain, where your pillows go, and how to change yours.',
    datePublished: '2023-05-31',
    dateModified: '2026-12-10',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/sleeping-position-side-knees.webp',
      alt: 'Illustration of a woman asleep on her side on a bed, knees slightly bent with a pillow between them and her head level on a single pillow',
    },
    keyTakeaways: [
      {
        q: 'What is a good sleeping position?',
        a: 'One that keeps your head, shoulders and hips roughly in line, so your neck and lower back are not twisted or sagging, and lets you wake without new stiffness. For most people that is on the side or the back, with pillows in the right places.',
      },
      {
        q: 'What is the best sleeping position for back pain and sciatica?',
        a: 'On your side with your knees slightly bent and a pillow between them, or on your back with a pillow under your knees. With sciatica, keep the painful leg on top, and change position if pain spreads further down the leg.',
      },
      {
        q: 'Is sleeping on your stomach bad for your back and neck?',
        a: 'It is the hardest position on the neck, because your head is turned to one side for hours, and it can let the lower back sink. If you cannot give it up, use a very thin head pillow and a flat pillow under your hips.',
      },
    ],
    faqs: [
      {
        q: 'Is it better to sleep on your left or right side?',
        a: 'For your back and neck, either side is fine. If one shoulder or hip is sore, lie on the other one. In pregnancy, from 28 weeks, go to sleep on either your left or right side rather than your back.',
      },
      {
        q: 'Is a firm mattress or the floor better for your back?',
        a: 'For most backs a medium-firm mattress works best. Too soft and your hips sink; too firm, and a side sleeper\'s shoulder and hip take all the pressure. Sleeping on the floor suits some back sleepers, but side sleepers often ache on a hard surface. If your mattress is comfortable and not sagging, there is no need to move to the floor.',
      },
      {
        q: 'How many pillows should I sleep with?',
        a: 'One under your head at the right height, plus one where your position needs it: between your knees on your side, under your knees on your back, or under your hips on your front. Stacking extra pillows under your head usually makes it too high.',
      },
      {
        q: 'Can a chiropractor help if I keep waking up sore?',
        a: 'A chiropractor can assess how your spine moves, look at your sleeping position, pillow and daytime habits, and suggest adjustments and exercises where they suit you. Changing how you sleep still takes effort at home, so we do not promise a sore-free morning from visits alone.',
      },
    ],
    citations: [
      {
        claim:
          'Adults wearing accelerometers at home spent about 54 percent of their time in bed on their side, 38 percent on their back and 7 percent on their front, and shifted position about 1.6 times an hour. The side position became more common with age.',
        source: 'Skarpsno, Mork, Nilsen & Holtermann (2017), Nature and Science of Sleep',
        url: 'https://doi.org/10.2147/NSS.S145777',
      },
      {
        claim:
          'A scoping review of sleep posture and waking spinal symptoms found that side lying was generally protective against waking pain and stiffness, while noting there were too few high-quality studies to answer the question firmly.',
        source: 'Cary, Briffa & McKenna (2019), BMJ Open',
        url: 'https://doi.org/10.1136/bmjopen-2018-027633',
      },
      {
        claim:
          'Adults who woke with neck symptoms spent more time in provocative sleep postures, changed posture more often and reported poorer sleep quality than adults without waking symptoms.',
        source: 'Cary, Jacques & Briffa (2021), PLoS One',
        url: 'https://doi.org/10.1371/journal.pone.0260582',
      },
      {
        claim:
          'A systematic review of controlled mattress trials concluded that a medium-firm, custom inflated (self-adjusted) mattress was optimal for sleep comfort, sleep quality and spinal alignment.',
        source: 'Radwan et al. (2015), Sleep Health',
        url: 'https://doi.org/10.1016/j.sleh.2015.08.001',
      },
      {
        claim:
          'Going to sleep on your back after 28 weeks of pregnancy may increase the risk of stillbirth; the safest position to fall asleep in is on your side, left or right, and if you wake on your back, turn onto your side again.',
        source: 'NHS, "Preventing stillbirth" (page last reviewed 24 April 2024)',
        url: 'https://www.nhs.uk/conditions/stillbirth/prevention/',
      },
      {
        claim:
          'Back pain with numbness or weakness in both legs, loss of feeling around the genitals or anus, or bladder or bowel changes needs emergency care.',
        source: 'NHS, "Back pain" (page last reviewed 5 March 2026)',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
    ],
    draft: false,
  },
  {
    slug: 'chiropractic-care-charity-talk-for-ti-ratana-welfare',
    title: 'Making a Difference in the Community: Chiropractic Care & Charity Talk for Ti-Ratana Welfare',
    description:
      'Our team ran a spinal health talk and screening for Ti-Ratana Welfare Society. What we covered, and what community outreach looks like for a Cheras clinic.',
    datePublished: '2025-08-25',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    draft: false,
  },
  {
    slug: 'what-to-expect-when-going-to-the-chiropractor-for-the-first-time',
    title: 'What to Expect When Going to the Chiropractor for the First Time?',
    // Deliberately angled at nerves and common worries, not the visit steps — those belong
    // to /what-to-expect, which is the page we want ranking for the transactional query.
    description:
      'Nervous about seeing a chiropractor for the first time? The questions patients ask most, what the cracking sound is, and whether an adjustment hurts.',
    datePublished: '2023-06-20',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    draft: true,
    holdReason:
      'Merged into /what-to-expect on 2026-11-09 (pc054): it was splitting the first-visit queries with that page. Both its /post/ and /blog/ URLs 301 there via MERGED_POSTS in redirects.ts.',
  },
  {
    // Rewritten 2026-12-10 (schedule pc068) in place under its legacy Wix slug, same as pc055
    // and pc066: keep the slug byte-identical and add no redirect. The 2025 body (nerve
    // interference framing, a Panasonic laundry video that never migrated, a Zoom workshop as a
    // reference) is gone. Retargeted from "back pain from lifting" (10/mo) to "pulled back
    // muscle" (170/mo, SD 30, informational), with "pulled muscle in back" 170, "back muscle
    // strain" 210 (SD 29), "lower back muscle strain pain" 210, "back strain" 210 (SD 51),
    // "lower back muscle strain" 110, "proper lifting technique" 50, "lower back strain" 50,
    // "safe lifting techniques" 20, "back pain from lifting" 10, "lower back pain after
    // lifting" 10, "how to lift properly" 10 as sections. Chores terms measure 0 ("back pain
    // from housework", "back pain after mopping", "back pain after carrying baby") or 10
    // ("lower back pain after cleaning") (Ubersuggest MY, locId 2458, 2026-12-10). The Post
    // type has no targetKeyword field, so the target lives here and in content-schedule.md.
    // No other page owns strain or lifting: /conditions/back-pain lists lifting only as a cause.
    // MY SERP (Ubersuggest, collected 2026-12-04): AI Overview, PAA, forums, then Cleveland
    // Clinic, HealthPartners, NHS, Johns Hopkins, GoodRx, Spine-health; no Malaysian page and
    // none covers lifting at home (gas tank, kids, laundry, the Raya/CNY clean). GSC, 180 days
    // to 2026-12-10: 25 impressions, 0 clicks, all chores queries ("why does folding laundry
    // hurt my back", "why does washing dishes hurt my back", "lower back pain after cleaning"),
    // kept as a chores section. Three new illustrations (lifting-laundry-basket,
    // chores-groceries-both-hands, chores-mopping-upright) made 2026-12-10 with Higgsfield
    // (auto, GPT Image 2.6) from the pc066 side-sleeper as style reference, so no Cheras
    // modifier in the alt. The old stock cover stays on disk: physiotherapy-house-call uses it.
    // Moved 2026-12-10 from the Wix slug are-house-chores-a-pain-in-the-back-here-s-what-
    // chiropractors-say (RENAMED_POSTS in redirects.ts 301s both old URLs here). Slug is the
    // primary keyword: the MY SERPs for "pulled back muscle" and "back muscle strain" share
    // Cleveland Clinic at #1 plus HealthPartners (/blog/pulled-back-muscle/), Alberta and
    // myspinedoc, so one page serves both; the title carries "(Back Strain)" for that side.
    // Cut the same day from about 2,900 words and 12 H2s to about 1,200 and 6 after user
    // review ("too many words, not enough visuals"). pulled-muscle-map-back/-leg are the
    // hip-map-lower-back/-sciatica illustrations padded to square for PostFigurePair. No
    // longer a legacy slug, so the content guards run on it. Not yet reviewed by Valerie, so
    // no lastReviewed.
    slug: 'pulled-back-muscle',
    title: 'Pulled Back Muscle (Back Strain): What to Do and How to Lift',
    description:
      'Pulled a back muscle lifting groceries, laundry or your child? What to do in the first days, how long a back strain takes, how to lift and when to get checked.',
    datePublished: '2025-05-07',
    dateModified: '2026-12-10',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/lifting-laundry-basket.webp',
      alt: 'Illustration of a woman seen from the side lifting a full laundry basket, feet apart, hips and knees slightly bent and the basket held close against her waist',
    },
    keyTakeaways: [
      {
        q: 'What should I do after pulling a back muscle lifting?',
        a: 'Keep moving gently with short walks and light everyday activity, and use heat or a wrapped ice pack for comfort. Skip heavy lifting for the first few days and avoid long spells in bed. A pharmacist can suggest a painkiller that suits you.',
      },
      {
        q: 'How long does a pulled back muscle take to heal?',
        a: 'Most feel clearly better within one to two weeks and settle within a few weeks. A stiff, careful feeling when you bend can last a little longer. Pain that is not improving after a week or two is worth having checked.',
      },
      {
        q: 'What is the proper way to lift something heavy?',
        a: 'Get close with your feet apart, bend a little at the hips, knees and back, hug the load near your waist, lift smoothly and turn with your feet rather than twisting. If it is more than you can easily manage, split it, slide it or get help.',
      },
    ],
    faqs: [
      {
        q: 'Should I use heat or ice for a pulled back muscle?',
        a: 'Either is fine, so use whichever feels better. Many people prefer a wrapped ice pack for 10 to 15 minutes in the first day or two and heat for stiffness and spasm after that. Never put either straight on your skin, and do not fall asleep on a heat pad.',
      },
      {
        q: 'Can I go to work with a pulled back muscle?',
        a: 'Usually, yes. Desk work is fine if you get up every 30 minutes or so. A physical job may need lighter duties for a few days, but staying off work for weeks rarely helps a back strain recover.',
      },
      {
        q: 'Should I wear a back support belt when lifting?',
        a: 'A belt can make a sore back feel more secure for a few days. Wearing one all the time is unlikely to prevent another strain and can leave you leaning on it. Building strength and lifting with the load close to your body do more.',
      },
      {
        q: 'Can a chiropractor help with a pulled back muscle?',
        a: 'Most strains settle with movement and time, so you may not need any care at all. If yours is slow to improve, keeps coming back, or you are not sure it is a strain, a chiropractor can assess it, check for warning signs, and use adjustments, soft tissue work and exercises where they suit you.',
      },
    ],
    citations: [
      {
        claim:
          'A basic safe lift: plan the lift, keep the load close to the waist with the heaviest side next to the body, adopt a stable position with the feet apart, start with a slight bend of the back, hips and knees rather than a full stoop or a deep squat, avoid twisting or leaning sideways, move smoothly, and do not handle more than you can easily manage.',
        source: 'UK Health and Safety Executive, "Manual handling at work: How to handle and lift loads"',
        url: 'https://www.hse.gov.uk/msd/manual-handling/good-handling-technique.htm',
      },
      {
        claim:
          'A systematic review with meta-analysis found no evidence that lumbar flexion during lifting was a risk factor for the onset or persistence of low back pain.',
        source: 'Saraceni et al. (2020), Journal of Orthopaedic and Sports Physical Therapy',
        url: 'https://doi.org/10.2519/jospt.2020.9218',
      },
      {
        claim:
          'A clinical commentary argued that squat lifting has not been shown to prevent low back pain better than stoop lifting, and that lifting technique should suit the person and the task.',
        source: 'Washmuth, McAfee & Bickel (2022), International Journal of Sports Physical Therapy',
        url: 'https://doi.org/10.26603/001c.30023',
      },
      {
        claim:
          'Advice and training on manual handling technique, with or without lifting aids, did not prevent back pain in workers compared with no intervention or other interventions.',
        source: 'Verbeek et al. (2011), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD005958.pub3',
      },
      {
        claim:
          'For acute low back pain, people advised to stay active had slightly less pain and better function than people advised to rest in bed.',
        source: 'Dahm et al. (2010), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD007612.pub2',
      },
      {
        claim:
          'Back pain usually improves within a few weeks, and a pulled muscle (strain) is a common cause. Staying active, anti-inflammatory painkillers where suitable, and ice or heat packs wrapped in a towel can help; paracetamol on its own is not recommended for back pain. Back pain with weakness or numbness in both legs, loss of feeling around the genitals or anus, or bladder or bowel changes needs emergency care.',
        source: 'NHS, "Back pain"',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    // Rewritten 2026-12-10 (schedule pc067) as a choose-and-set-up guide, and published: it
    // was held as a draft because the Wix body was a promo for a furniture retailer with the
    // expired code PCC2023 and a video that never migrated. All of that is gone. Takes the
    // intent of dropped pc049 (office workers). "ergonomic chair" is 6,600/mo but transactional
    // (SD 11); "ergonomic office chair" 1,900, "ergonomic chair malaysia" 880 (commercial),
    // "best ergonomic chair" 260, "mesh chair" 210, "lumbar support chair" 140, "ergonomic
    // chair for back pain" 70, "ergonomic sitting posture" 70, "office chair for back pain" 30,
    // "best chair for back pain" 20, "how to choose ergonomic chair" 10, "ergonomic chair setup"
    // 10 (Ubersuggest MY, locId 2458, 2026-12-10). The Malaysian SERP is shop category pages
    // plus shop-written buying guides, each ending in its own chairs, Reddit and one US review
    // site. Angle: what a clinic can say neutrally that a shop cannot: fit before features,
    // mesh vs foam in our heat, a nine-step setup with desk and screen, a showroom test, budget
    // tiers by feature with rough RM ranges seen in shops in late 2026, and when a chair is not
    // the answer. No brand named, the clinic's lucky draw chair included. linksTo moved from
    // neck-pain to posture-correction, whose qualifier covers workstation setup. Two Higgsfield
    // illustrations (ergonomic-chair-*.webp, gpt_image_2_6, 2026-12-10), so no Cheras modifier
    // in the alt. No research narration. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    //
    // Same day, after the user's review: moved from the legacy Wix slug
    // health-benefits-of-ergonomic-chairs to the head-term slug `ergonomic-chair`
    // (RENAMED_POSTS in redirects.ts 301s both old URLs here). Every supporting query contains
    // "ergonomic chair", the /blog/ path already signals a guide on a SERP of shop category
    // pages, and guide qualifiers ("how to choose", "setup", "guide") measure 10/mo each. Body
    // cut from about 2,500 to about 1,250 words and made visual-first: budget tiers moved to an
    // FAQ, mesh vs foam folded into the feature list, showroom test trimmed to four checks, the
    // bottom-line recap dropped. Hero redrawn so the top of the monitor sits at or slightly
    // below eye level, matching the setup step; new dining-table stopgap illustration
    // (ergonomic-chair-dining-table.webp, gpt_image_2_6, 2026-12-10).
    slug: 'ergonomic-chair',
    title: 'Ergonomic Chair Guide: How to Choose and Set One Up',
    description:
      'How to choose an ergonomic chair that fits you and set it up at your desk: seat height and depth, lumbar support, mesh in Malaysian heat, and budgets.',
    datePublished: '2023-01-30',
    dateModified: '2026-12-10',
    author: 'Persistence Chiropractic Care',
    linksTo: 'posture-correction',
    heroImage: {
      src: '/img/ergonomic-chair-setup.webp',
      alt: 'Illustration of a woman seen from the side sitting at a desk on a black mesh office chair, feet flat on the floor and back against the backrest, typing with her forearms level beside the armrests, the top of the monitor at or slightly below her eye level',
    },
    keyTakeaways: [
      {
        q: 'What should I look for in an ergonomic chair?',
        a: 'Adjustable seat height and seat depth, lumbar support you can move up and down, a backrest that reclines with tension you can set, and armrests that go low enough for your shoulders to relax. A mesh back suits most Malaysian homes. Each range has to fit your body, so sit in the chair before you buy it.',
      },
      {
        q: 'How do you set up an ergonomic chair?',
        a: 'Seat height first, so your feet are flat and your knees are about level with your hips. Then seat depth, leaving two to three fingers behind your knees, lumbar support in the small of your back, recline tension, and armrests just under your forearms. Then bring the keyboard and screen to you.',
      },
      {
        q: 'Can an ergonomic chair fix back pain?',
        a: 'Not on its own. A chair that fits can make sitting more comfortable, but getting up every 30 to 45 minutes matters as much as the chair. Pain that spreads into a leg or arm, keeps coming back or lasts more than a few weeks is worth having checked.',
      },
    ],
    faqs: [
      {
        q: 'Is an ergonomic chair worth it?',
        a: 'If you sit for several hours most days, a chair that fits you is usually worth it, because you use it more than almost anything else you own. It is worth much less if it is never adjusted. For an hour or two a day, a decent basic chair with a cushion behind your lower back may be enough.',
      },
      {
        q: 'How much should I spend on an ergonomic chair in Malaysia?',
        a: 'Enough to get the adjustments your body needs. In Malaysian shops in late 2026, chairs under about RM500 often leave out seat depth adjustment and armrests that go low enough. Roughly RM500 to RM1,500 usually covers everything most people need if they sit for six hours or more on workdays. Above that, the extra mostly buys sturdier parts, finer adjustment and a longer warranty.',
      },
      {
        q: 'Do I need an ergonomic chair with a headrest?',
        a: 'Only if you lean back during the day, for calls, reading or a short rest. While typing you sit forward and your head should not be on it. If you rarely recline, skip the headrest and spend the money on a better seat and lumbar support.',
      },
      {
        q: 'Are gaming chairs good for your back?',
        a: 'Some are, many are not. The racing seat style often has fixed side bolsters, no seat depth adjustment, and loose lumbar and neck pillows that end up in the wrong place. Judge a gaming chair by the same adjustments as any other chair.',
      },
      {
        q: 'How long does it take to get used to a new ergonomic chair?',
        a: 'A few days to a couple of weeks. A chair that supports you differently can feel odd at first. If something still presses or aches after two weeks, adjust it again before deciding the chair does not suit you.',
      },
    ],
    citations: [
      {
        claim:
          'A chair backrest should have a height-adjustable lumbar support that fits into the small of the back; the seat is at the right height when the whole sole of the foot rests on the floor; and the seat pan should support most of the thigh without touching the back of the knee.',
        source: 'US Occupational Safety and Health Administration (OSHA), Computer Workstations eTool: Chairs',
        url: 'https://www.osha.gov/etools/computer-workstations/components/chairs',
      },
      {
        claim:
          'A reclining backrest lets some of the upper body weight transfer to the chair, and tilt tension should let the user lean back with minimal effort while still supporting the back.',
        source: 'Department of Occupational Safety and Health Malaysia, Guidelines on Occupational Safety and Health for Seating at Work 2024',
        url: 'https://dosh.gov.my/wp-content/uploads/2025/12/On-Occupational-Safety-And-Health-For-Seating-At-Work-2024-kecik.pdf',
      },
      {
        claim:
          'Preferred lumbar support height and protrusion vary with age, sex, body size, posture and personal preference, and no specific lumbar depth is recommended. Sitting for long periods can lead to discomfort, so seated workers should be able to change position, stand up, move around and take short breaks.',
        source: 'Department of Occupational Safety and Health Malaysia, Guidelines on Occupational Safety and Health for Seating at Work 2024 (sections 6.4, 7.1.4 and 7.5.2)',
        url: 'https://dosh.gov.my/wp-content/uploads/2025/12/On-Occupational-Safety-And-Health-For-Seating-At-Work-2024-kecik.pdf',
      },
      {
        claim:
          'Office workers who received a highly adjustable chair together with office ergonomics training had less build-up of musculoskeletal symptoms over the workday after 12 months; training alone did not reduce that build-up.',
        source: 'Amick et al. (2003), Spine',
        url: 'https://doi.org/10.1097/01.brs.0000099740.87791.f7',
      },
      {
        claim:
          'A review of 41 systematic reviews found no consensus that spinal postures or physical exposures such as sitting, standing or bending cause low back pain; associations were reported, but not causation.',
        source: 'Swain, Pan, Owen, Schmidt & Belavy (2020), Journal of Biomechanics',
        url: 'https://doi.org/10.1016/j.jbiomech.2019.08.006',
      },
      {
        claim:
          'Malaysia has high humidity: the average daily maximum relative humidity varies little from place to place and is over 94%.',
        source: 'Malaysian Meteorological Department (MetMalaysia), "Climate of Malaysia"',
        url: 'https://www.met.gov.my/en/pendidikan/iklim-malaysia/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    slug: 'chiropractic-care-a-fresh-perspective-on-migraine-relief',
    title: 'Chiropractic Care: A Fresh Perspective on Migraine Relief',
    description:
      'How the neck can contribute to migraine and headache symptoms, what a cervical assessment looks at, and when to see a doctor rather than a chiropractor.',
    datePublished: '2024-12-09',
    author: 'Kee Shan Lim',
    linksTo: 'migraine',
    draft: true,
    holdReason:
      'Merged into /conditions/migraine on 2026-12-10 (pc069): the post had 15 impressions in six months, the migraine relief SERP is held by Mayo, NHS, Pantai and Healthline, and home-relief readers are not chiropractic patients. The condition page carries the searches worth having. Both its /post/ and /blog/ URLs 301 there via MERGED_POSTS in redirects.ts.',
  },
]

export const publishedPosts = () =>
  posts
    .filter((p) => !p.draft)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished))

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug)

/**
 * Locale dispatch, same pattern as `conditionsFor` in lib/conditions.ts. English keeps the
 * bare exports above untouched. `zh`/`ms` are separate arrays of the same `Post` shape
 * (lib/posts.zh.ts, lib/posts.ms.ts), keyed by the same slug, and a slug that is absent or
 * `draft: true` there simply has no page in that locale. Bodies live in
 * `content/blog/<locale>/<slug>.mdx` (see lib/post-content.ts).
 *
 * The blog was English-only until 2026-12-05. Only posts written for real zh/ms search
 * demand get an edition: never machine-copy an English post across to fill the index.
 */
const postsByLocale: Record<Locale, Post[]> = {
  en: posts,
  zh: postsZh,
  ms: postsMs,
}

export const postsFor = (locale: Locale) => postsByLocale[locale]
export const publishedPostsFor = (locale: Locale) =>
  postsFor(locale)
    .filter((p) => !p.draft)
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
export const postBySlugFor = (locale: Locale, slug: string) =>
  postsFor(locale).find((p) => p.slug === slug)
