/**
 * "Where does your knee hurt?" for /blog/knee-pain-exercises.
 *
 * Replaces a four-column table that read as a wall of text on a phone (user feedback,
 * 2026-12-01). The same information as a numbered knee map plus one card per area:
 * tap a number on the drawing, land on its card, and each card's "Start with" chips jump
 * to the exercise further down the post.
 *
 * Deliberately a server component with no JavaScript. The "interactive" part is plain
 * anchor links, so every word of every card is in the HTML for search and answer engines,
 * and nothing is hidden behind a tab that a crawler might not open.
 *
 * Follows the illustration system in DESIGN.md, same as DiscComparison: pale aqua ground,
 * slate 2px line, white fill, and gold only on the thing the reader is looking for (the
 * numbered spots). The exercise anchors (`#ex-quad-set` etc.) are placed in the MDX just
 * before each exercise.
 *
 * Copy rules apply here as anywhere: no "treat", hedged wording ("often", "can"), and the
 * card is a guide, not a diagnosis, which the intro line under the map says.
 */

import { EditorialIndex } from '@/components/EditorialIndex'

const SLATE = 'var(--brand-slate)'
const GOLD = 'var(--brand-gold)'

/**
 * `img` is the exercise's own illustration, shown as a thumbnail on its tap target. `focus` is
 * [x%, y%, zoom]: where the figure sits in the square render and how far to zoom so it fills
 * the thumbnail. Lying-down poses zoom less, or the crop cuts the body.
 */
type Exercise = { id: string; label: string; img: string; focus: [number, number, number] }

const EX: Record<string, Exercise> = {
  quadSet: { id: 'ex-quad-set', label: 'Quad set', img: '/img/knee-ex-quad-set.webp', focus: [45, 72, 1.3] },
  legRaise: { id: 'ex-straight-leg-raise', label: 'Straight leg raise', img: '/img/knee-ex-straight-leg-raise.webp', focus: [50, 68, 1.3] },
  sitToStand: { id: 'ex-sit-to-stand', label: 'Sit-to-stand', img: '/img/knee-ex-sit-to-stand.webp', focus: [58, 42, 1.5] },
  stepUp: { id: 'ex-step-up', label: 'Step-up', img: '/img/knee-ex-step-up.webp', focus: [52, 45, 1.5] },
  clamshell: { id: 'ex-clamshell', label: 'Clamshell', img: '/img/knee-ex-clamshell.webp', focus: [52, 62, 1.35] },
  calfRaise: { id: 'ex-calf-raise', label: 'Calf raise', img: '/img/knee-ex-calf-raise.webp', focus: [48, 45, 1.5] },
}

type Area = {
  id: string
  n: number | null
  title: string
  feels: string
  behind: string
  start: Exercise[]
  easy: string
}

const AREAS: Area[] = [
  {
    id: 'knee-front',
    n: 1,
    title: 'Front of the knee, around the kneecap',
    feels: 'Worse on stairs, squats or after sitting for a long time',
    behind: 'Kneecap pain (patellofemoral pain), common in runners, teenagers and desk workers',
    start: [EX.quadSet, EX.sitToStand, EX.clamshell, EX.stepUp],
    easy: 'Deep squats, kneeling and long flights of stairs',
  },
  {
    id: 'knee-inside',
    n: 2,
    title: 'Inside of the knee',
    feels: 'Sore on the side nearest your other knee, sometimes just below the joint',
    behind: 'Irritated tendons on the inner side, a strain of the inner ligament, or early wear in the joint',
    start: [EX.legRaise, EX.clamshell, EX.sitToStand],
    easy: 'Twisting on the spot, deep squats and sitting with your legs crossed',
  },
  {
    id: 'knee-allover',
    n: 3,
    title: 'An all-over ache and stiffness',
    feels: 'Stiff in the morning or after sitting, usually from your mid-40s on',
    behind: 'Wear in the joint (osteoarthritis)',
    start: [EX.quadSet, EX.legRaise, EX.sitToStand],
    easy: 'Long spells without moving; regular walking tends to help',
  },
  {
    id: 'knee-back',
    n: 4,
    title: 'Back of the knee',
    feels: 'A tight or full feeling behind the knee',
    behind: 'Tight calf or hamstring muscles, sometimes a fluid-filled swelling called a Baker’s cyst',
    start: [EX.calfRaise],
    easy: 'Pushing on if the calf is swollen, warm or tender; get that checked the same day',
  },
  {
    id: 'knee-sport',
    n: null,
    title: 'After a minor knock or strain in sport',
    feels: 'Little or no swelling, and you can walk on it',
    behind: 'A mild sprain or overload',
    start: [EX.quadSet, EX.legRaise, EX.stepUp, EX.calfRaise],
    easy: 'Running, jumping and sudden turns until it feels steady',
  },
]

/** The leg outline shared by both panels: thigh, knee, shin. */
function Leg() {
  return (
    <path
      d="M52 12 C 52 50, 56 80, 58 100 C 59 112, 60 124, 64 134 C 66 160, 66 190, 68 212 L 92 212 C 94 190, 94 160, 96 134 C 100 124, 101 112, 102 100 C 104 80, 108 50, 108 12"
      fill="#fff"
    />
  )
}

/** A numbered spot that jumps to its card. */
function Spot({ x, y, n, href, label }: { x: number; y: number; n: number; href: string; label: string }) {
  return (
    <a href={href} aria-label={label} style={{ textDecoration: 'none' }}>
      <circle cx={x} cy={y} r="11" fill={GOLD} stroke="#fff" strokeWidth="2" />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        fontSize="12"
        fontWeight="700"
        fill="#212121"
        stroke="none"
        fontFamily="Montserrat, system-ui, sans-serif"
        style={{ textDecoration: 'none' }}
      >
        {n}
      </text>
    </a>
  )
}

function KneeMap() {
  return (
    <figure className="mt-6 rounded-2xl bg-brand-aqua/60 p-4 sm:p-6">
      <div className="grid grid-cols-2 gap-4">
        <svg
          viewBox="0 0 160 240"
          role="group"
          aria-labelledby="knee-front-title"
          className="mx-auto w-full max-w-[220px]"
          fill="none"
          stroke={SLATE}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <title id="knee-front-title">Right knee from the front, with numbered spots for the front, inside and all-over areas</title>
          <Leg />
          {/* Kneecap */}
          <ellipse cx="80" cy="104" rx="14" ry="17" fill="#fff" />
          {/* All-over ring */}
          <circle cx="80" cy="110" r="38" strokeDasharray="4 5" />
          <text x="80" y="234" textAnchor="middle" fontSize="11" fill={SLATE} stroke="none" fontWeight="600" fontFamily="Montserrat, system-ui, sans-serif">
            FRONT
          </text>
          <text x="140" y="178" textAnchor="middle" fontSize="10" fill={SLATE} stroke="none" fontFamily="Source Sans 3, system-ui, sans-serif">
            inside
          </text>
          <text x="22" y="178" textAnchor="middle" fontSize="10" fill={SLATE} stroke="none" fontFamily="Source Sans 3, system-ui, sans-serif">
            outside
          </text>
          <Spot x={80} y={104} n={1} href="#knee-front" label="1, front of the knee" />
          <Spot x={101} y={128} n={2} href="#knee-inside" label="2, inside of the knee" />
          <Spot x={46} y={80} n={3} href="#knee-allover" label="3, all-over ache" />
        </svg>
        <svg
          viewBox="0 0 160 240"
          role="group"
          aria-labelledby="knee-back-title"
          className="mx-auto w-full max-w-[220px]"
          fill="none"
          stroke={SLATE}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <title id="knee-back-title">The same knee from behind, with a numbered spot for the back of the knee</title>
          <Leg />
          {/* Crease behind the knee */}
          <path d="M64 116 C 72 122, 88 122, 96 116" />
          <text x="80" y="234" textAnchor="middle" fontSize="11" fill={SLATE} stroke="none" fontWeight="600" fontFamily="Montserrat, system-ui, sans-serif">
            BACK
          </text>
          <Spot x={80} y={118} n={4} href="#knee-back" label="4, back of the knee" />
        </svg>
      </div>
      <figcaption className="mt-4 text-center text-sm text-ink-muted">
        Tap the number nearest your pain. Each area below is a rough guide, not a diagnosis.
      </figcaption>
    </figure>
  )
}

export function KneePainMap() {
  return (
    <div>
      <KneeMap />
      <EditorialIndex
        items={AREAS.map((a) => ({
          id: a.id,
          marker: a.n === null ? '+' : undefined,
          title: a.title,
          subtitle: a.feels,
          rows: [
            { label: 'Often behind it', value: a.behind },
            { label: 'Go easy on', value: a.easy },
          ],
          tilesLabel: 'Start with',
          tiles: a.start.map((e) => ({ href: `#${e.id}`, label: e.label, img: e.img, focus: e.focus })),
        }))}
      />
    </div>
  )
}
