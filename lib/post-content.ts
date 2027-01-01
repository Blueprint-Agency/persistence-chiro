import type { ComponentType } from 'react'

import type { Locale } from './i18n'

/**
 * slug -> MDX body component.
 *
 * Static imports (not `import()` by template string) so Turbopack can resolve every post
 * at build time and the route stays fully prerendered. Adding a post means adding the
 * MDX file, a `posts.ts` entry, and one line here.
 */
import GonsteadTechnique from '@/content/blog/gonstead-technique.mdx'
import BestChiropractorKualaLumpur from '@/content/blog/best-chiropractor-kuala-lumpur.mdx'
import DryNeedlingVsAcupuncture from '@/content/blog/dry-needling-vs-acupuncture.mdx'
import ChiropracticVsPhysiotherapy from '@/content/blog/chiropractic-vs-physiotherapy.mdx'
import BulgingDiscVsHerniatedDisc from '@/content/blog/bulging-disc-vs-herniated-disc.mdx'
import MuscleKnots from '@/content/blog/muscle-knots.mdx'
import TitTarVsChiropractic from '@/content/blog/tit-tar-vs-chiropractic.mdx'
import SciaticaExercises from '@/content/blog/sciatica-exercises.mdx'
import TechNeck from '@/content/blog/tech-neck.mdx'
import NeckHump from '@/content/blog/neck-hump.mdx'
import PilatesVsYoga from '@/content/blog/pilates-vs-yoga.mdx'
import ChairYoga from '@/content/blog/chair-yoga.mdx'
import MigraineTriggers from '@/content/blog/migraine-triggers.mdx'
import YogaForBackPain from '@/content/blog/yoga-for-back-pain.mdx'
import DoesDryNeedlingHurt from '@/content/blog/does-dry-needling-hurt.mdx'
import SlippedDiscRemedy from '@/content/blog/slipped-disc-remedy.mdx'
import StiffNeck from '@/content/blog/stiff-neck.mdx'
import ForwardHeadPosture from '@/content/blog/forward-head-posture.mdx'
import SciaticaVsPiriformisSyndrome from '@/content/blog/sciatica-vs-piriformis-syndrome.mdx'
import HowOftenToSeeAChiropractor from '@/content/blog/how-often-to-see-a-chiropractor.mdx'
import LowerBackPainExercises from '@/content/blog/lower-back-pain-exercises.mdx'
import KinesiologyTape from '@/content/blog/kinesiology-tape.mdx'
import YogaForStress from '@/content/blog/yoga-for-stress.mdx'
import DoPostureCorrectorsWork from '@/content/blog/do-posture-correctors-work.mdx'
import WhatIsChiropractic from '@/content/blog/what-is-chiropractic.mdx'
import IsCrackingYourBackBad from '@/content/blog/is-cracking-your-back-bad.mdx'
import KneePainExercises from '@/content/blog/knee-pain-exercises.mdx'
import BeginnerYogaPoses from '@/content/blog/beginner-yoga-poses.mdx'
import BestPillowForNeckPain from '@/content/blog/best-pillow-for-neck-pain.mdx'
import ChiropracticXRay from '@/content/blog/chiropractic-x-ray.mdx'
import ChiropractorVsDoctor from '@/content/blog/chiropractor-vs-doctor.mdx'
import MigraineVsClusterHeadache from '@/content/blog/migraine-vs-cluster-headache.mdx'
import ChiropracticVsMassage from '@/content/blog/chiropractic-vs-massage.mdx'
import ScoliosisExercises from '@/content/blog/scoliosis-exercises.mdx'
import PulledBackMuscle from '@/content/blog/pulled-back-muscle.mdx'
import BoneHealthWebinar from '@/content/blog/blog-boost-your-bone-health-webinar.mdx'
import MigraineRelief from '@/content/blog/chiropractic-care-a-fresh-perspective-on-migraine-relief.mdx'
import TiRatanaCharityTalk from '@/content/blog/chiropractic-care-charity-talk-for-ti-ratana-welfare.mdx'
import CareForAthletes from '@/content/blog/chiropractic-care-for-athletes-optimising-performance-and-preventing-injuries.mdx'
import BackPainDuringPregnancy from '@/content/blog/back-pain-during-pregnancy.mdx'
import DereksJourney from '@/content/blog/derek-s-journey-with-gonstead-chiropractic-care.mdx'
import ErgonomicChair from '@/content/blog/ergonomic-chair.mdx'
import LessPainMoreGain from '@/content/blog/less-pain-more-gain-with-regular-chiropractic-care.mdx'
import SleepingPosition from '@/content/blog/sleeping-position.mdx'
import SpikeHigher from '@/content/blog/spike-higher-play-longer.mdx'
import ThreeYears from '@/content/blog/three-years-of-gratitude-and-growth-celebrating-wellness-world-spine-day-and-our-community.mdx'
import PlantarFasciitisExercises from '@/content/blog/plantar-fasciitis-exercises.mdx'
import HamstringStretches from '@/content/blog/hamstring-stretches.mdx'
import QuadStretches from '@/content/blog/quad-stretches.mdx'
import AnkleSprainRecovery from '@/content/blog/ankle-sprain-recovery.mdx'
import LowerBackPainLeftSide from '@/content/blog/lower-back-pain-left-side.mdx'
import YogaForFlexibility from '@/content/blog/yoga-for-flexibility.mdx'
import YogaForPosture from '@/content/blog/yoga-for-posture.mdx'
import BeginnerYogaPosesZh from '@/content/blog/zh/beginner-yoga-poses.mdx'
import KneePainExercisesZh from '@/content/blog/zh/knee-pain-exercises.mdx'
import WhatIsChiropracticZh from '@/content/blog/zh/what-is-chiropractic.mdx'
import DoPostureCorrectorsWorkZh from '@/content/blog/zh/do-posture-correctors-work.mdx'
import YogaForStressZh from '@/content/blog/zh/yoga-for-stress.mdx'
import KinesiologyTapeZh from '@/content/blog/zh/kinesiology-tape.mdx'
import ErgonomicChairZh from '@/content/blog/zh/ergonomic-chair.mdx'
import PulledBackMuscleZh from '@/content/blog/zh/pulled-back-muscle.mdx'
import BestPillowForNeckPainZh from '@/content/blog/zh/best-pillow-for-neck-pain.mdx'
import SleepingPositionZh from '@/content/blog/zh/sleeping-position.mdx'
import PlantarFasciitisExercisesZh from '@/content/blog/zh/plantar-fasciitis-exercises.mdx'
import QuadStretchesZh from '@/content/blog/zh/quad-stretches.mdx'
import AnkleSprainRecoveryZh from '@/content/blog/zh/ankle-sprain-recovery.mdx'
import LowerBackPainLeftSideZh from '@/content/blog/zh/lower-back-pain-left-side.mdx'
import YogaForPostureZh from '@/content/blog/zh/yoga-for-posture.mdx'
import SciaticaExercisesZh from '@/content/blog/zh/sciatica-exercises.mdx'
import LowerBackPainExercisesZh from '@/content/blog/zh/lower-back-pain-exercises.mdx'
import BackPainDuringPregnancyZh from '@/content/blog/zh/back-pain-during-pregnancy.mdx'
import BeginnerYogaPosesMs from '@/content/blog/ms/beginner-yoga-poses.mdx'
import KneePainExercisesMs from '@/content/blog/ms/knee-pain-exercises.mdx'
import WhatIsChiropracticMs from '@/content/blog/ms/what-is-chiropractic.mdx'
import DoPostureCorrectorsWorkMs from '@/content/blog/ms/do-posture-correctors-work.mdx'
import YogaForStressMs from '@/content/blog/ms/yoga-for-stress.mdx'
import KinesiologyTapeMs from '@/content/blog/ms/kinesiology-tape.mdx'
import ErgonomicChairMs from '@/content/blog/ms/ergonomic-chair.mdx'
import PulledBackMuscleMs from '@/content/blog/ms/pulled-back-muscle.mdx'
import BestPillowForNeckPainMs from '@/content/blog/ms/best-pillow-for-neck-pain.mdx'
import SleepingPositionMs from '@/content/blog/ms/sleeping-position.mdx'
import ScoliosisExercisesMs from '@/content/blog/ms/scoliosis-exercises.mdx'
import PlantarFasciitisExercisesMs from '@/content/blog/ms/plantar-fasciitis-exercises.mdx'
import QuadStretchesMs from '@/content/blog/ms/quad-stretches.mdx'
import AnkleSprainRecoveryMs from '@/content/blog/ms/ankle-sprain-recovery.mdx'
import LowerBackPainLeftSideMs from '@/content/blog/ms/lower-back-pain-left-side.mdx'
import YogaForFlexibilityMs from '@/content/blog/ms/yoga-for-flexibility.mdx'
import YogaForPostureMs from '@/content/blog/ms/yoga-for-posture.mdx'
import SciaticaExercisesMs from '@/content/blog/ms/sciatica-exercises.mdx'
import LowerBackPainExercisesMs from '@/content/blog/ms/lower-back-pain-exercises.mdx'
import StiffNeckMs from '@/content/blog/ms/stiff-neck.mdx'
import BackPainDuringPregnancyMs from '@/content/blog/ms/back-pain-during-pregnancy.mdx'

export const postBodies: Record<string, ComponentType> = {
  'yoga-for-posture': YogaForPosture,
  'yoga-for-flexibility': YogaForFlexibility,
  'lower-back-pain-left-side': LowerBackPainLeftSide,
  'ankle-sprain-recovery': AnkleSprainRecovery,
  'quad-stretches': QuadStretches,
  'hamstring-stretches': HamstringStretches,
  'plantar-fasciitis-exercises': PlantarFasciitisExercises,
  'gonstead-technique': GonsteadTechnique,
  'best-chiropractor-kuala-lumpur': BestChiropractorKualaLumpur,
  'dry-needling-vs-acupuncture': DryNeedlingVsAcupuncture,
  'chiropractic-vs-physiotherapy': ChiropracticVsPhysiotherapy,
  'bulging-disc-vs-herniated-disc': BulgingDiscVsHerniatedDisc,
  'muscle-knots': MuscleKnots,
  'tit-tar-vs-chiropractic': TitTarVsChiropractic,
  'sciatica-exercises': SciaticaExercises,
  'tech-neck': TechNeck,
  'neck-hump': NeckHump,
  'pilates-vs-yoga': PilatesVsYoga,
  'chair-yoga': ChairYoga,
  'migraine-triggers': MigraineTriggers,
  'yoga-for-back-pain': YogaForBackPain,
  'does-dry-needling-hurt': DoesDryNeedlingHurt,
  'slipped-disc-remedy': SlippedDiscRemedy,
  'stiff-neck': StiffNeck,
  'forward-head-posture': ForwardHeadPosture,
  'sciatica-vs-piriformis-syndrome': SciaticaVsPiriformisSyndrome,
  'how-often-to-see-a-chiropractor': HowOftenToSeeAChiropractor,
  'lower-back-pain-exercises': LowerBackPainExercises,
  'kinesiology-tape': KinesiologyTape,
  'yoga-for-stress': YogaForStress,
  'do-posture-correctors-work': DoPostureCorrectorsWork,
  'what-is-chiropractic': WhatIsChiropractic,
  'is-cracking-your-back-bad': IsCrackingYourBackBad,
  'chiropractic-x-ray': ChiropracticXRay,
  'knee-pain-exercises': KneePainExercises,
  'beginner-yoga-poses': BeginnerYogaPoses,
  'best-pillow-for-neck-pain': BestPillowForNeckPain,
  'chiropractor-vs-doctor': ChiropractorVsDoctor,
  'migraine-vs-cluster-headache': MigraineVsClusterHeadache,
  'chiropractic-vs-massage': ChiropracticVsMassage,
  'scoliosis-exercises': ScoliosisExercises,
  'pulled-back-muscle': PulledBackMuscle,
  'blog-boost-your-bone-health-webinar': BoneHealthWebinar,
  'chiropractic-care-a-fresh-perspective-on-migraine-relief': MigraineRelief,
  'chiropractic-care-charity-talk-for-ti-ratana-welfare': TiRatanaCharityTalk,
  'chiropractic-care-for-athletes-optimising-performance-and-preventing-injuries': CareForAthletes,
  'back-pain-during-pregnancy': BackPainDuringPregnancy,
  'derek-s-journey-with-gonstead-chiropractic-care': DereksJourney,
  'ergonomic-chair': ErgonomicChair,
  'less-pain-more-gain-with-regular-chiropractic-care': LessPainMoreGain,
  'sleeping-position': SleepingPosition,
  'spike-higher-play-longer': SpikeHigher,
  'three-years-of-gratitude-and-growth-celebrating-wellness-world-spine-day-and-our-community':
    ThreeYears,
}

/**
 * Chinese and Malay bodies, `content/blog/<locale>/<slug>.mdx`. Same static-import rule as
 * above. A slug here needs a matching entry in lib/posts.zh.ts / lib/posts.ms.ts, and
 * `content.test.ts` checks every published edition has a body.
 */
const postBodiesZh: Record<string, ComponentType> = {
  'back-pain-during-pregnancy': BackPainDuringPregnancyZh,
  'lower-back-pain-exercises': LowerBackPainExercisesZh,
  'sciatica-exercises': SciaticaExercisesZh,
  'yoga-for-posture': YogaForPostureZh,
  'lower-back-pain-left-side': LowerBackPainLeftSideZh,
  'ankle-sprain-recovery': AnkleSprainRecoveryZh,
  'quad-stretches': QuadStretchesZh,
  'plantar-fasciitis-exercises': PlantarFasciitisExercisesZh,
  'beginner-yoga-poses': BeginnerYogaPosesZh,
  'knee-pain-exercises': KneePainExercisesZh,
  'what-is-chiropractic': WhatIsChiropracticZh,
  'do-posture-correctors-work': DoPostureCorrectorsWorkZh,
  'yoga-for-stress': YogaForStressZh,
  'kinesiology-tape': KinesiologyTapeZh,
  'ergonomic-chair': ErgonomicChairZh,
  'pulled-back-muscle': PulledBackMuscleZh,
  'best-pillow-for-neck-pain': BestPillowForNeckPainZh,
  'sleeping-position': SleepingPositionZh,
}

const postBodiesMs: Record<string, ComponentType> = {
  'back-pain-during-pregnancy': BackPainDuringPregnancyMs,
  'stiff-neck': StiffNeckMs,
  'lower-back-pain-exercises': LowerBackPainExercisesMs,
  'sciatica-exercises': SciaticaExercisesMs,
  'yoga-for-posture': YogaForPostureMs,
  'yoga-for-flexibility': YogaForFlexibilityMs,
  'lower-back-pain-left-side': LowerBackPainLeftSideMs,
  'ankle-sprain-recovery': AnkleSprainRecoveryMs,
  'quad-stretches': QuadStretchesMs,
  'plantar-fasciitis-exercises': PlantarFasciitisExercisesMs,
  'beginner-yoga-poses': BeginnerYogaPosesMs,
  'knee-pain-exercises': KneePainExercisesMs,
  'what-is-chiropractic': WhatIsChiropracticMs,
  'do-posture-correctors-work': DoPostureCorrectorsWorkMs,
  'yoga-for-stress': YogaForStressMs,
  'kinesiology-tape': KinesiologyTapeMs,
  'ergonomic-chair': ErgonomicChairMs,
  'pulled-back-muscle': PulledBackMuscleMs,
  'best-pillow-for-neck-pain': BestPillowForNeckPainMs,
  'sleeping-position': SleepingPositionMs,
  'scoliosis-exercises': ScoliosisExercisesMs,
}

const postBodiesByLocale: Record<Locale, Record<string, ComponentType>> = {
  en: postBodies,
  zh: postBodiesZh,
  ms: postBodiesMs,
}

export const postBodiesFor = (locale: Locale) => postBodiesByLocale[locale]
