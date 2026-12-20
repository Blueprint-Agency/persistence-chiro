/**
 * Chinese edition of the dated events in lib/events.ts `scheduledEvents`. Same type, same
 * slug, and the same dates, prices, registration link and images as the English record
 * (content.test.ts checks this). Added 2026-12-10. UNREVIEWED FIRST DRAFT, like the other
 * zh copy: written for Malaysian Chinese readers, place names kept in Latin script per
 * AGENTS.md, no 治疗.
 *
 * Vocabulary follows the zh dictionary: 配套 for a bundle, 筛检 for a screening,
 * 脊椎矫正师 for a chiropractor, 您 throughout.
 */
import type { ScheduledEvent } from './events.ts'

export const scheduledEventsZh: readonly ScheduledEvent[] = [
  {
    slug: 'community-wellness-day-2026',
    name: '社区健康日',
    headline: '圣诞社区健康日',
    metaTitle: 'Cheras 圣诞社区健康日',
    metaDescription:
      '2026年12月20日(星期日)下午1点至4点,在 Sunway Velocity, Cheras 的诊所:圣诞沐浴球或浴盐工作坊、免费脊椎筛检与幸运抽奖。欢迎小朋友参加。',
    theme: '2026 圣诞',
    startDate: '2026-12-20T13:00:00+08:00',
    endDate: '2026-12-20T16:00:00+08:00',
    dateLabel: '2026年12月20日(星期日)',
    timeLabel: '下午1点至4点',
    intro:
      '社区健康日是我们在 Sunway Velocity, Cheras 诊所举办的圣诞下午活动,时间为2026年12月20日(星期日)下午1点至4点。您可以亲手制作沐浴球或海盐浴盐带回家,接受免费脊椎筛检,并收集印章参加幸运抽奖。现场附送免费小礼物,也欢迎小朋友一起来。',
    summary:
      '诊所里的圣诞下午:沐浴球或浴盐工作坊、免费脊椎筛检,以及奖品为 RM100 礼券的幸运抽奖。欢迎小朋友参加。',
    registrationUrl: 'https://forms.gle/fzZRLEMHmT5qphMx6',
    admission: [
      { label: '现有患者', priceRM: 10, note: '每个工作坊,须遵守条款' },
      { label: '其他参与者', priceRM: 30, note: '每个工作坊' },
    ],
    extraFacts: [
      { label: '工作坊', value: '任选其一。两个都参加需付两次费用。' },
      { label: '小礼物', value: '附送免费小礼物。' },
      { label: '小朋友', value: '欢迎参加。参加工作坊的小朋友收费相同。' },
      {
        label: '幸运抽奖',
        value:
          '当天抽出价值 RM100 的 Persistence Chiropractic 礼券。您的印章也会累计,用于我们第三场社区活动的大抽奖,奖品是价值 RM1,200 的 ANEW 椅子。',
      },
      { label: '品牌合作伙伴', value: 'Young Living' },
    ],
    poster: {
      src: '/img/community-wellness-day-2026.webp',
      width: 800,
      height: 1000,
      alt: '社区健康日海报:2026年12月20日(星期日)下午1点至4点,地点 Persistence Chiropractic Care, Sunway Velocity, Cheras。沐浴球与浴盐工作坊、免费脊椎筛检及幸运抽奖,品牌合作伙伴 Young Living。',
    },
    ogImage: {
      src: '/img/og-community-wellness-day-2026.jpg',
      alt: 'Persistence Chiropractic Care 在 Sunway Velocity, Cheras, Kuala Lumpur 举办的社区健康日',
    },
    photos: [
      {
        src: '/img/events/event-wellness-day-bath-bomb-group.webp',
        width: 1600,
        height: 900,
        alt: '圣诞沐浴球工作坊的参加者举起亲手做的沐浴球合照 Persistence Chiropractic Care, Sunway Velocity, Cheras',
      },
      {
        src: '/img/events/event-wellness-day-bath-bomb-table.webp',
        width: 1120,
        height: 1400,
        alt: '沐浴球工作坊的参加者围坐桌边展示系上丝带的沐浴球 Persistence 诊所 Cheras, Kuala Lumpur',
      },
    ],
    sections: [
      {
        heading: '工作坊 1:调制海盐浴盐,带回家与家人共享',
        time: '下午1:15至2:15',
        body: '在浴盐工作坊,您会把海盐与精油调配成全家都能用的浴盐,圣诞假期泡澡或泡脚都适合。',
        points: [
          {
            title: '放松身心',
            body: '圣诞购物、拜访亲友忙了一整天后,泡个温暖、带淡淡香气的澡或泡个脚,好好放松一下。',
          },
          {
            title: '属于自己的净化仪式',
            body: '选一种让您联想到平静或守护的香味,花一点时间为自己许下心愿。',
          },
          {
            title: '肌肤感觉更柔滑',
            body: '有些参与者说,泡完之后肌肤感觉更柔滑。',
          },
        ],
      },
      {
        heading: '工作坊 2:用精油制作圣诞沐浴球',
        time: '下午2:50至3:50',
        body: '在沐浴球工作坊,您会亲手制作自己的沐浴球,用我们的品牌合作伙伴 Young Living 的精油调香。可以留着自己泡澡,也可以当作亲手做的圣诞礼物送人。',
        points: [
          {
            title: '香气四溢的泡澡',
            body: '沐浴球在温水中冒泡溶解时,精油的香气随之散发。',
          },
          {
            title: '放松片刻',
            body: '轻柔的气泡和您喜欢的香味,能让平常的泡澡多一点特别,在忙碌的十二月尤其难得。',
          },
          {
            title: '亲手做的礼物',
            body: '带回家自己享用,或包装好送给特别的人,当作今年的圣诞礼物。',
          },
        ],
      },
      {
        heading: '来我们这里做免费脊椎筛检',
        body: '如果您从没看过脊椎矫正师,这是一个轻松的开始。我们的脊椎矫正师会简单看看您的脊椎和姿势,并告诉您观察到的情况。筛检不等于完整的初诊,如果有需要进一步了解的地方,我们会说明初次评估包括什么,您可以慢慢考虑再决定。',
        image: {
          src: '/img/consultation-assessment.webp',
          width: 1100,
          height: 1400,
          alt: 'Persistence 脊椎矫正师在 Sunway Velocity, Cheras 的诊所检查患者的脊椎与姿势',
        },
        links: [
          { href: '/what-to-expect', label: '初诊会做些什么' },
          { href: '/about', label: '认识我们的脊椎矫正师' },
        ],
      },
      {
        heading: '幸运抽奖怎么玩',
        body: '活动期间,在四个关卡各收集一个印章。集满四个印章,就能参加当天的幸运抽奖,奖品是价值 RM100 的 Persistence Chiropractic 礼券。当天购买我们任何一个配套,可获得双倍关卡卡,抽奖机会也加倍。活动结束后请保留您的卡:这次和接下来两场活动的印章会累计,在第三场活动参加大抽奖,奖品是价值 RM1,200 的 ANEW 椅子。',
        image: {
          src: '/img/lucky-draw-anew-chair.webp',
          width: 1168,
          height: 876,
          alt: '白色、黑色和灰色三款 ANEW 人体工学椅摆在圣诞幸运抽奖舞台上,是 Persistence Chiropractic Care 的大抽奖奖品',
        },
        links: [{ href: '/offers', label: '查看我们的配套' }],
      },
    ],
    steps: [
      '填写报名表格,让我们知道您会来。',
      '12月20日(星期日)来到 Signature 2, Sunway Velocity 的诊所。活动时间为下午1点至4点。',
      '选择工作坊 1(海盐浴盐,下午1:15至2:15)或工作坊 2(沐浴球,下午2:50至3:50)。每个工作坊现有患者 RM10(须遵守条款),其他参与者 RM30,小朋友同价。两个都参加需付两次费用。',
    ],
    agenda: [
      { time: '下午1点至4点', title: '免费脊椎筛检', note: '整个下午都可以进行。' },
      { time: '下午1:15至2:15', title: '工作坊 1:海盐浴盐' },
      { time: '下午2:50至3:50', title: '工作坊 2:沐浴球' },
    ],
  },
]
