/**
 * Chinese translation of the homepage's `homeIntro`/`offers` content. Same facts and the
 * same claim discipline as `lib/home.ts` (no promissory outcomes) — see that file's header
 * comment for the full history. `testimonials`/`accreditations` are not duplicated here:
 * testimonials are real, supplied reviews that stay as given (see `GoogleReviews`'s own
 * locale handling), and accreditation logos carry no language-specific text.
 *
 * `href` values are intentionally absent — the English `offers` array's `href`s are reused
 * directly and passed through `pathFor(locale, ...)` in the page template, so a slug never
 * has to be kept in sync across three files.
 */

export const homeIntroZh = {
  heading: 'Cheras 的脊椎矫正诊所:先评估,再调整',
  body: [
    'Persistence Chiropractic Care 是一家脊椎矫正与物理治疗诊所,位于 Sunway Velocity 的 Signature 2 底楼,步行 3 分钟就到 Sunway Medical Centre Velocity。我们护理的问题包括腰酸背痛、颈痛、头痛、坐骨神经痛和运动伤害。',
    '第一次来,大部分时间是评估。脊椎矫正师用 Gonstead 方法一节一节检查脊椎;如果您需要的是练力量,就由物理治疗师来带。我们会用简单的话说明发现了什么,包括护理不太可能改变的部分。',
    '每天营业,星期一至四和星期六开到晚上 8 点,下班后也来得及。',
  ],
}

export const offersZh = [
  {
    title: '个人化脊椎矫正护理',
    image: '/img/hero-adjustment.webp',
    alt: '在 Cheras, Kuala Lumpur 的 Persistence Chiropractic Care,进行 Gonstead 脊椎矫正调整',
    body: '根据您整体的健康状况、目标与生活方式,我们在 Kuala Lumpur 的脊椎矫正师会为您拟定护理方案。方案内容因人而异,差异可能相当大。',
  },
  {
    title: 'X-ray 分析',
    image: '/img/xray-assessment.webp',
    alt: '在 Cheras, Kuala Lumpur 的 Persistence Chiropractic Care,脊椎矫正师在灯箱上标示全脊椎 X-ray',
    body: 'X-ray 是 Gonstead 评估的一部分:它有助于排除病变、显示椎间盘与脊椎关节的状况,并让脊椎矫正师判断问题所在及最佳的处理方式。病情需要时,我们会请您到医院照 X-ray;若其他医疗人员更适合协助,也会转介。',
  },
]
