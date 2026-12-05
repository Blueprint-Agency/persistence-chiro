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
import type { Locale } from '@/lib/i18n'

const SLATE = 'var(--brand-slate)'
const GOLD = 'var(--brand-gold)'

/**
 * `img` is the exercise's own illustration, shown as a thumbnail on its tap target. `focus` is
 * [x%, y%, zoom]: where the figure sits in the square render and how far to zoom so it fills
 * the thumbnail. Lying-down poses zoom less, or the crop cuts the body.
 */
type ExKey = 'quadSet' | 'legRaise' | 'sitToStand' | 'stepUp' | 'clamshell' | 'calfRaise'
type Exercise = { id: string; img: string; focus: [number, number, number] }

const EX: Record<ExKey, Exercise> = {
  quadSet: { id: 'ex-quad-set', img: '/img/knee-ex-quad-set.webp', focus: [45, 72, 1.3] },
  legRaise: { id: 'ex-straight-leg-raise', img: '/img/knee-ex-straight-leg-raise.webp', focus: [50, 68, 1.3] },
  sitToStand: { id: 'ex-sit-to-stand', img: '/img/knee-ex-sit-to-stand.webp', focus: [58, 42, 1.5] },
  stepUp: { id: 'ex-step-up', img: '/img/knee-ex-step-up.webp', focus: [52, 45, 1.5] },
  clamshell: { id: 'ex-clamshell', img: '/img/knee-ex-clamshell.webp', focus: [52, 62, 1.35] },
  calfRaise: { id: 'ex-calf-raise', img: '/img/knee-ex-calf-raise.webp', focus: [48, 45, 1.5] },
}

/** Which exercises each area starts with. Same in every language. */
const AREA_SHAPE: { id: string; n: number | null; start: ExKey[] }[] = [
  { id: 'knee-front', n: 1, start: ['quadSet', 'sitToStand', 'clamshell', 'stepUp'] },
  { id: 'knee-inside', n: 2, start: ['legRaise', 'clamshell', 'sitToStand'] },
  { id: 'knee-allover', n: 3, start: ['quadSet', 'legRaise', 'sitToStand'] },
  { id: 'knee-back', n: 4, start: ['calfRaise'] },
  { id: 'knee-sport', n: null, start: ['quadSet', 'legRaise', 'stepUp', 'calfRaise'] },
]

type AreaCopy = { title: string; feels: string; behind: string; easy: string }

/**
 * Every word the map renders, per locale. The exercise names here are the ones each
 * language's knee post uses as its exercise headings, so a tile and its heading match.
 * Area copy is in AREA_SHAPE order.
 */
type KneeCopy = {
  exercises: Record<ExKey, string>
  areas: AreaCopy[]
  behindLabel: string
  easyLabel: string
  startLabel: string
  front: string
  back: string
  inside: string
  outside: string
  frontTitle: string
  backTitle: string
  spots: [string, string, string, string]
  caption: string
}

const COPY: Record<Locale, KneeCopy> = {
  en: {
    exercises: {
      quadSet: 'Quad set',
      legRaise: 'Straight leg raise',
      sitToStand: 'Sit-to-stand',
      stepUp: 'Step-up',
      clamshell: 'Clamshell',
      calfRaise: 'Calf raise',
    },
    areas: [
      {
        title: 'Front of the knee, around the kneecap',
        feels: 'Worse on stairs, squats or after sitting for a long time',
        behind: 'Kneecap pain (patellofemoral pain), common in runners, teenagers and desk workers',
        easy: 'Deep squats, kneeling and long flights of stairs',
      },
      {
        title: 'Inside of the knee',
        feels: 'Sore on the side nearest your other knee, sometimes just below the joint',
        behind: 'Irritated tendons on the inner side, a strain of the inner ligament, or early wear in the joint',
        easy: 'Twisting on the spot, deep squats and sitting with your legs crossed',
      },
      {
        title: 'An all-over ache and stiffness',
        feels: 'Stiff in the morning or after sitting, usually from your mid-40s on',
        behind: 'Wear in the joint (osteoarthritis)',
        easy: 'Long spells without moving; regular walking tends to help',
      },
      {
        title: 'Back of the knee',
        feels: 'A tight or full feeling behind the knee',
        behind: 'Tight calf or hamstring muscles, sometimes a fluid-filled swelling called a Baker’s cyst',
        easy: 'Pushing on if the calf is swollen, warm or tender; get that checked the same day',
      },
      {
        title: 'After a minor knock or strain in sport',
        feels: 'Little or no swelling, and you can walk on it',
        behind: 'A mild sprain or overload',
        easy: 'Running, jumping and sudden turns until it feels steady',
      },
    ],
    behindLabel: 'Often behind it',
    easyLabel: 'Go easy on',
    startLabel: 'Start with',
    front: 'FRONT',
    back: 'BACK',
    inside: 'inside',
    outside: 'outside',
    frontTitle: 'Right knee from the front, with numbered spots for the front, inside and all-over areas',
    backTitle: 'The same knee from behind, with a numbered spot for the back of the knee',
    spots: ['1, front of the knee', '2, inside of the knee', '3, all-over ache', '4, back of the knee'],
    caption: 'Tap the number nearest your pain. Each area below is a rough guide, not a diagnosis.',
  },
  zh: {
    exercises: {
      quadSet: '大腿前侧收紧',
      legRaise: '直腿抬高',
      sitToStand: '坐站练习',
      stepUp: '踏台阶',
      clamshell: '蚌式开合',
      calfRaise: '提踵',
    },
    areas: [
      {
        title: '膝盖前方,膝盖骨周围',
        feels: '上下楼梯、蹲下或久坐之后更痛',
        behind: '膝盖骨周围疼痛(髌股疼痛),常见于跑步的人、青少年和久坐的上班族',
        easy: '深蹲、跪着,以及爬很长的楼梯',
      },
      {
        title: '膝盖内侧',
        feels: '靠近另一边膝盖的那一侧酸痛,有时在关节稍下方',
        behind: '内侧肌腱受刺激、内侧韧带拉伤,或关节早期磨损',
        easy: '原地扭转、深蹲,以及翘脚坐',
      },
      {
        title: '整个膝盖酸痛、僵硬',
        feels: '早上起床或久坐后发紧,多从四十五岁前后开始出现',
        behind: '关节磨损(退化性关节炎)',
        easy: '长时间不动;规律散步通常有帮助',
      },
      {
        title: '膝盖后方',
        feels: '膝盖后面有紧绷或胀胀的感觉',
        behind: '小腿或大腿后侧肌肉太紧,有时是一种叫贝克氏囊肿的积液肿块',
        easy: '小腿如果肿、发热或一按就痛,不要硬撑,当天就去检查',
      },
      {
        title: '运动时轻微碰撞或拉伤之后',
        feels: '几乎没有肿胀,还可以走路',
        behind: '轻微扭伤或负荷过度',
        easy: '跑步、跳跃和急转身,等膝盖感觉稳定再说',
      },
    ],
    behindLabel: '常见原因',
    easyLabel: '暂时少做',
    startLabel: '先从这些开始',
    front: '正面',
    back: '背面',
    inside: '内侧',
    outside: '外侧',
    frontTitle: '从正面看的右膝,标有膝盖前方、内侧和整体酸痛的编号',
    backTitle: '同一个膝盖从后面看,标有膝盖后方的编号',
    spots: ['1,膝盖前方', '2,膝盖内侧', '3,整个膝盖酸痛', '4,膝盖后方'],
    caption: '点一下最接近疼痛位置的数字。下面每个部位只是大致参考,不是诊断。',
  },
  ms: {
    exercises: {
      quadSet: 'Ketatkan otot paha',
      legRaise: 'Angkat kaki lurus',
      sitToStand: 'Duduk ke berdiri',
      stepUp: 'Naik anak tangga',
      clamshell: 'Clamshell',
      calfRaise: 'Angkat tumit',
    },
    areas: [
      {
        title: 'Depan lutut, sekitar tempurung lutut',
        feels: 'Lebih teruk ketika naik turun tangga, mencangkung atau selepas lama duduk',
        behind: 'Sakit tempurung lutut (patellofemoral pain), biasa dalam kalangan pelari, remaja dan pekerja pejabat',
        easy: 'Mencangkung dalam, melutut dan tangga yang panjang',
      },
      {
        title: 'Bahagian dalam lutut',
        feels: 'Sakit di sisi yang paling dekat dengan lutut sebelah lagi, kadang kala betul-betul di bawah sendi',
        behind: 'Tendon bahagian dalam yang teriritasi, ligamen dalam yang tegang, atau sendi yang mula haus',
        easy: 'Memusing badan di tempat, mencangkung dalam dan duduk bersilang kaki',
      },
      {
        title: 'Sakit dan kaku di seluruh lutut',
        feels: 'Kaku pada waktu pagi atau selepas duduk, biasanya bermula sekitar umur 45',
        behind: 'Sendi yang haus (osteoartritis)',
        easy: 'Lama tidak bergerak; berjalan secara kerap biasanya membantu',
      },
      {
        title: 'Belakang lutut',
        feels: 'Rasa tegang atau penuh di belakang lutut',
        behind: 'Otot betis atau hamstring yang tegang, kadang kala bengkak berisi cecair yang dipanggil sista Baker',
        easy: 'Terus memaksa jika betis bengkak, panas atau sakit bila disentuh; periksa pada hari yang sama',
      },
      {
        title: 'Selepas terhentak atau terseliuh sedikit ketika bersukan',
        feels: 'Sedikit atau tiada bengkak, dan anda masih boleh berjalan',
        behind: 'Terseliuh ringan atau beban berlebihan',
        easy: 'Berlari, melompat dan pusingan mengejut sehingga lutut terasa stabil',
      },
    ],
    behindLabel: 'Biasanya berpunca',
    easyLabel: 'Kurangkan dulu',
    startLabel: 'Mulakan dengan',
    front: 'DEPAN',
    back: 'BELAKANG',
    inside: 'dalam',
    outside: 'luar',
    frontTitle: 'Lutut kanan dari depan, dengan nombor untuk bahagian depan, dalam dan sakit menyeluruh',
    backTitle: 'Lutut yang sama dari belakang, dengan nombor untuk bahagian belakang lutut',
    spots: ['1, depan lutut', '2, bahagian dalam lutut', '3, sakit menyeluruh', '4, belakang lutut'],
    caption: 'Tekan nombor yang paling hampir dengan tempat sakit. Setiap bahagian di bawah hanya panduan kasar, bukan diagnosis.',
  },
}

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

function KneeMap({ c }: { c: KneeCopy }) {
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
          <title id="knee-front-title">{c.frontTitle}</title>
          <Leg />
          {/* Kneecap */}
          <ellipse cx="80" cy="104" rx="14" ry="17" fill="#fff" />
          {/* All-over ring */}
          <circle cx="80" cy="110" r="38" strokeDasharray="4 5" />
          <text x="80" y="234" textAnchor="middle" fontSize="11" fill={SLATE} stroke="none" fontWeight="600" fontFamily="Montserrat, system-ui, sans-serif">
            {c.front}
          </text>
          <text x="140" y="178" textAnchor="middle" fontSize="10" fill={SLATE} stroke="none" fontFamily="Source Sans 3, system-ui, sans-serif">
            {c.inside}
          </text>
          <text x="22" y="178" textAnchor="middle" fontSize="10" fill={SLATE} stroke="none" fontFamily="Source Sans 3, system-ui, sans-serif">
            {c.outside}
          </text>
          <Spot x={80} y={104} n={1} href="#knee-front" label={c.spots[0]} />
          <Spot x={101} y={128} n={2} href="#knee-inside" label={c.spots[1]} />
          <Spot x={46} y={80} n={3} href="#knee-allover" label={c.spots[2]} />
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
          <title id="knee-back-title">{c.backTitle}</title>
          <Leg />
          {/* Crease behind the knee */}
          <path d="M64 116 C 72 122, 88 122, 96 116" />
          <text x="80" y="234" textAnchor="middle" fontSize="11" fill={SLATE} stroke="none" fontWeight="600" fontFamily="Montserrat, system-ui, sans-serif">
            {c.back}
          </text>
          <Spot x={80} y={118} n={4} href="#knee-back" label={c.spots[3]} />
        </svg>
      </div>
      <figcaption className="mt-4 text-center text-sm text-ink-muted">{c.caption}</figcaption>
    </figure>
  )
}

/** Used from MDX as `<KneePainMap />`, or `<KneePainMap locale="zh" />` on an edition. */
export function KneePainMap({ locale = 'en' }: { locale?: Locale }) {
  const c = COPY[locale]
  return (
    <div>
      <KneeMap c={c} />
      <EditorialIndex
        locale={locale}
        items={AREA_SHAPE.map((a, i) => ({
          id: a.id,
          marker: a.n === null ? '+' : undefined,
          title: c.areas[i].title,
          subtitle: c.areas[i].feels,
          rows: [
            { label: c.behindLabel, value: c.areas[i].behind },
            { label: c.easyLabel, value: c.areas[i].easy },
          ],
          tilesLabel: c.startLabel,
          tiles: a.start.map((k) => ({
            href: `#${EX[k].id}`,
            label: c.exercises[k],
            img: EX[k].img,
            focus: EX[k].focus,
          })),
        }))}
      />
    </div>
  )
}
