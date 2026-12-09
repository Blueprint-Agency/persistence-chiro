/**
 * Chinese blog posts. Same `Post` shape as lib/posts.ts, keyed by the same slug, so
 * the language switcher and hreflang can pair each edition with its English original.
 * Bodies live in `content/blog/zh/<slug>.mdx`. Each edition targets a keyword with measured
 * Chinese demand (Ubersuggest, Malaysia locId 2458), noted in a comment on the entry; it
 * is not a translation of the English keyword.
 */
import type { Post } from './posts.ts'

export const postsZh: Post[] = [
  {
      // Chinese edition of pc075 (2026-12-05). KEYWORD: 瑜伽动作, 320/mo (Ubersuggest, locId 2458),
      // framed for beginners in the title. The zh yoga-classes page targets 瑜伽 and already ranks
      // #6 for 瑜伽动作 初学者 马来西亚, so this post is the pose guide and the class page stays the
      // class page (one link to it, from the first-class section).
      // SERP: YouTube, Myprotein CN (overclaims), and Traditional-script Taiwan yoga sites with
      // long lists that include hard poses. No safety notes, no short timed sequence, no chair
      // option anywhere. Local additions: practising in a hot flat or condo (fan, water, time of
      // day, non-slip mat on tiles) and a chair version of every pose for older parents.
      // NOTE: the body, takeaways and FAQ say 新手/入门, never 初学者, because the research-narration
      // regex in lib/content.test.ts bans 学者, which 初学者 contains. Title and description carry
      // 初学者 (that test does not read them). First-class section uses confirmed facts only
      // (OPEN-ITEMS 11): no class length, no instructor, no prices.
      slug: 'beginner-yoga-poses',
      title: '初学者瑜伽动作:8个基础体式与第一堂课',
      description:
        '8个适合初学者的瑜伽动作,每个都有椅子或靠垫的简单版,附15分钟练习、哪些动作要跳过,以及在 Cheras 上第一堂瑜伽课的情形。',
      datePublished: '2026-12-05',
      author: 'Persistence Chiropractic Care',
      linksTo: 'yoga-classes',
      heroImage: {
        src: '/img/yoga-class-side-angle.webp',
        alt: '在 Cheras, Kuala Lumpur 的 Persistence Chiropractic Care 瑜伽课上,学员们各自站在折叠椅旁做宽步弓步,一手向上伸过头顶',
      },
      keyTakeaways: [
        {
          q: '新手最适合哪些瑜伽动作?',
          a: '山式、坐姿侧伸展、椅子辅助前弯、战士二式、猫牛式、坐姿前弯、婴儿式和仰卧放松。每个都有用椅子或靠垫的简单版。',
        },
        {
          q: '新手每次练多久比较好?',
          a: '每次十到十五分钟,每周两三次,就是不错的开始。短而规律的练习,通常比偶尔一次练很久更容易坚持。',
        },
        {
          q: '身体很硬也能开始练瑜伽吗?',
          a: '可以。柔韧度通常是慢慢练出来的。膝盖弯一点,用椅子或靠垫,只做到舒服的拉伸感就好。',
        },
        {
          q: '新手应该避开哪些瑜伽动作?',
          a: '任何引起尖锐疼痛的动作、深度后弯,以及手腕或膝盖痛时长时间撑着。有高血压就跳过头低于心脏的动作;怀孕头三个月过后,改为侧躺休息而不是仰躺。',
        },
        {
          q: '第一堂瑜伽课会做什么?',
          a: '在我们诊所,是周六下午的小班课,椅子由我们提供。开始前把任何疼痛或健康状况告诉老师,任何动作都可以请老师给更简单的版本。',
        },
      ],
      faqs: [
        {
          q: '新手适合哪一种瑜伽?',
          a: '节奏较慢、温和的类型,例如哈达瑜伽、温和瑜伽或椅子瑜伽,老师会讲解动作,也有时间休息。热瑜伽或节奏快的流瑜伽,等熟悉基本动作后再试比较好。',
        },
        {
          q: '新手可以多快加长练习?',
          a: '慢慢来。同一套短练习先做两三个星期,再加一两分钟、每个动作多停几次呼吸,或去上一堂课。刚开始时两次练习之间隔一天,那天可以去散散步。',
        },
        {
          q: '第一堂瑜伽课要穿什么?',
          a: '可以伸展的舒服衣服,例如运动裤或紧身裤配T恤。瑜伽通常赤脚做。马来西亚天气热,轻薄透气的布料和一瓶水会让您舒服很多。',
        },
        {
          q: '腰背痛可以练瑜伽吗?',
          a: '很多时候可以,用温和的动作和较小的幅度。如果疼痛往腿部延伸,或伴随麻木、无力,就停下来;如果是跌倒后开始痛,或越来越严重,先去检查。',
        },
        {
          q: '练瑜伽前可以吃东西吗?',
          a: '一两个小时前吃点轻食没问题。刚吃完大餐就练,前弯或扭转可能会不舒服,所以午餐吃得多的话,隔一段时间再练。',
        },
        {
          q: '家里很热,在家练瑜伽动作要注意什么?',
          a: '选早上或傍晚较凉的时候练,开风扇或冷气但不要直吹,水放在手边。瓷砖地出汗后很滑,铺一张防滑垫再赤脚练。觉得头晕或心跳很快,就停下来休息。',
        },
        {
          q: '年长的父母可以做这些瑜伽动作吗?',
          a: '大部分可以改成坐在椅子上或扶着椅子做,不必下到地板。做站姿动作时陪在旁边,起身要慢。如果有心脏病、高血压、骨质疏松或最近跌倒过,先问医生。',
        },
      ],
      citations: [
        {
          claim:
            '成年人每周应有两天或以上,进行涵盖所有主要肌群、中等或以上强度的肌力训练。',
          source:
            'Bull et al. (2020), World Health Organization 2020 guidelines on physical activity and sedentary behaviour, British Journal of Sports Medicine',
          url: 'https://doi.org/10.1136/bjsports-2020-102955',
        },
        {
          claim:
            '世界卫生组织建议 65 岁及以上的成年人,每周三天或以上进行以功能性平衡与肌力训练为重点的多元体能活动。',
          source:
            'Bull et al. (2020), World Health Organization 2020 guidelines on physical activity and sedentary behaviour, British Journal of Sports Medicine',
          url: 'https://doi.org/10.1136/bjsports-2020-102955',
        },
      ],
      draft: false,
    },
  {
      // Chinese edition of pc062 (2026-12-05). Targets 膝盖痛怎么办 (720/mo, Ubersuggest MY, locId
      // 2458). The bare head term 膝盖痛 (590/mo) is left for the knee pain condition page
      // (pc064, built 2026-12-09, which this edition now links to): the copy uses 膝盖痛 naturally, but the title and framing answer "怎么办" with
      // exercises. The SERP is Mayo Clinic (zh-hans), Bangkok Hospital and Malaysian hospital
      // pages; none puts exercises with steps on the same page as the answer, and none sorts them
      // by where the knee hurts. Local additions in the squatting section: LRT/MRT stairs, stairs
      // above shophouses and in walk-up flats, squat toilets, low stools at hawker stalls, and
      // downhill on hikes such as Bukit Kiara. The map is the localized <KneePainMap locale="zh" />;
      // exercise names match its COPY.zh. AI illustrations, so no alt carries the Cheras modifier.
      // No research narration, per AGENTS.md.
      slug: 'knee-pain-exercises',
      title: '膝盖痛怎么办?按疼痛位置选择运动',
      description:
        '膝盖痛怎么办?先看危险信号,再按疼痛位置选择运动:温和入门、强化训练、怎样蹲才不加重、运动时痛到几分算正常,以及何时该评估。',
      datePublished: '2026-12-05',
      author: 'Persistence Chiropractic Care',
      linksTo: 'knee-pain',
      heroImage: {
        src: '/img/knee-ex-hero.webp',
        alt: '插图:一名女性坐在木椅上扶着膝盖,膝盖前方酸痛的位置泛着柔和的金色光晕',
      },
      keyTakeaways: [
        {
          q: '膝盖痛怎么办,做运动有帮助吗?',
          a: '对大多数日常膝盖痛来说,有帮助。先排除危险信号,然后保持膝盖活动、练强周围的肌肉,通常能减轻疼痛,上下楼梯和走路也会轻松一些。',
        },
        {
          q: '膝盖痛适合做哪些运动?',
          a: '先从大腿前侧收紧、直腿抬高和坐站练习开始,再进阶到踏台阶、练髋部的蚌式开合,以及提踵。偏重哪几个,要看膝盖哪个位置痛。',
        },
        {
          q: '运动时膝盖痛到什么程度还可以?',
          a: '运动时疼痛在 10 分里大约 5 分以内,通常可以接受,前提是隔天早上膝盖没有更糟。超过的话,减少次数、放慢动作,或缩小动作幅度。',
        },
        {
          q: '膝盖痛的运动多久做一次?',
          a: '温和的入门动作每天做,强化动作每周三天、中间隔一天休息,大部分日子去散步。给它大约六周,再判断帮助有多大。',
        },
        {
          q: '什么情况下要先检查膝盖再运动?',
          a: '膝盖又热又红又肿还发烧,或受伤后完全无法承重、膝盖看起来变形,请去急诊部。扭到后很快肿起来,或膝盖会卡住、突然发软,先评估再运动。小腿肿胀、发热或一按就痛,当天去看医生;如果同时气喘或胸口痛,请去急诊部。',
        },
      ],
      faqs: [
        {
          q: '膝盖痛应该避免哪些运动?',
          a: '避免任何让疼痛超过大约 5 分(满分 10 分),或隔天膝盖更糟的动作。对很多人来说,一开始就是深蹲、跪着、跳跃和大量爬楼梯。随着膝盖变强,这些大多可以慢慢加回来。',
        },
        {
          q: '膝盖痛可以走路吗?',
          a: '通常可以。在平地上走路能让膝盖保持活动,也能练到周围的肌肉。从 10 到 15 分钟开始,穿支撑好的鞋,慢慢加长。陡坡和长楼梯等膝盖比较有力再走。',
        },
        {
          q: '膝盖痛还能蹲下吗?',
          a: '很多时候可以,只要有个限度。蹲到椅子上,只蹲到舒服的深度,膝盖对准脚尖。用几个星期慢慢加深,不必完全不蹲。',
        },
        {
          q: '膝盖痛应该热敷还是冰敷?',
          a: '刚肿起来或运动后酸痛的膝盖,用布包着冰敷 10 到 15 分钟可能会舒服一些。长期僵硬的膝盖可能比较适合热敷,尤其是运动之前。哪个感觉比较好就用哪个,但都不要直接贴在皮肤上。',
        },
        {
          q: '有退化性关节炎还可以做膝盖运动吗?',
          a: '可以,运动是照顾退化性关节炎膝盖的主要方式之一。先从温和的动作开始,头一两个星期可能会多一点酸痛,然后慢慢加量。如果关节又热又肿,先让它缓和下来,再寻求建议。',
        },
        {
          q: '住在没有电梯的店屋楼上或旧组屋,膝盖痛怎么上下楼梯?',
          a: '一手扶着扶手,一次一级。上楼让比较有力的脚先上,下楼让痛的脚先下。东西分几次拿,不要一次提重物爬楼梯。同时持续做踏台阶和坐站练习,楼梯通常会慢慢变得轻松。',
        },
        {
          q: '膝盖痛还可以去爬山吗,例如 Bukit Kiara?',
          a: '很多人可以,只是要调整。下坡通常比上坡更吃力,所以步子放小、放慢,可以用登山杖帮忙分担。膝盖还在痛的时候,先选短一点、平缓一点的路线,爬完隔天膝盖没有更糟,再慢慢加长。',
        },
      ],
      citations: [
        {
          claim:
            '退化性关节炎患者应获得按个人需要设计的运动,例如局部肌肉强化和一般有氧体能训练,并应被告知刚开始运动时关节疼痛可能会增加。',
          source: 'National Institute for Health and Care Excellence (NICE), guideline NG226, Osteoarthritis in over 16s: diagnosis and management (2022)',
          url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations',
        },
        {
          claim: '膝盖骨周围疼痛(髌股疼痛)建议以运动处理,而且髋部与膝盖运动结合,优于只做膝盖运动。',
          source: 'Crossley et al. (2016), 2016 Patellofemoral pain consensus statement, part 2, British Journal of Sports Medicine',
          url: 'https://doi.org/10.1136/bjsports-2016-096268',
        },
        {
          claim:
            '为膝盖问题做运动时,0 到 5 分(满分 10 分)的疼痛可以接受;运动整体上不应让膝盖痛变得更糟,隔天早上疼痛也不应加重。',
          source: 'NHS inform (Scotland), "Exercises for knee muscle and joint problems"',
          url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-knee-problems/',
        },
      ],
      draft: false,
    },
  {
    // zh edition of pc060 (2026-12-05). Target keyword: 整骨是什么, 30/mo (Ubersuggest MY,
    // locId 2458). 正骨 (1,600/mo) is deliberately NOT a head term here: it is the targetKeyword of
    // the zh chiropractic-care service page, and this post must not compete with it. SERP for
    // 整骨是什么: dominated by osteopathy (整骨疗法) explainers and TCM 中医正骨 pages, so searchers use
    // 整骨 for several different practices. Malaysian results only surface when 吉隆坡 is added; one
    // Melaka TCM page separates 正骨 from chiropractic, nobody else does. Angle: answer 整骨是什么 by
    // showing the word covers several practices, a five-row comparison (脊椎矫正 / 中医正骨 / 跌打 /
    // 整骨疗法 / 物理治疗) with "what to ask" per row, then what chiropractic (脊椎矫正, 脊骨神经科)
    // is and does. Respectful to TCM, in line with the zh chiropractic-care FAQ on 正骨/跌打: they are
    // different, ask any practitioner about their training. Regulation facts limited to what the
    // English post and lib/clinic.ts state (T&CM registration; the clinic's chiropractors hold
    // chiropractic degrees and MOH T&CM numbers). Not yet read by a Chinese-speaking reviewer.
    slug: 'what-is-chiropractic',
    title: '整骨是什么?脊椎矫正与正骨、跌打有何不同',
    description:
      '整骨是什么?这个词可指中医正骨、跌打、整骨疗法或脊椎矫正。本文说明脊椎矫正师实际做什么、调整时的「咔」声,以及在马来西亚如何注册。',
    datePublished: '2026-12-05',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    heroImage: {
      src: '/img/hero-adjustment.webp',
      alt: '在 Cheras, Kuala Lumpur 的 Persistence Chiropractic Care,脊椎矫正师为侧躺的病患进行 Gonstead 调整',
    },
    keyTakeaways: [
      {
        q: '整骨是什么?',
        a: '整骨是一个很宽的说法,可以指中医正骨、跌打、整骨疗法(osteopathy)或脊椎矫正(chiropractic)。它们都用手处理骨骼与关节,但训练、做法和规范各不相同。',
      },
      {
        q: '脊椎矫正师做什么?',
        a: '脊椎矫正师会了解您的病史,检查脊椎与关节的活动,调整需要调整的关节,再给您运动和日常建议。如果医生或其他专业更适合您,他们会转介。',
      },
      {
        q: '什么是脊椎矫正调整?',
        a: '用手对一节活动不顺的关节做一下快速而受控的推动,帮助它活动得更好。调整时的「咔」声是关节内的气体释放,不是骨头归位。',
      },
      {
        q: '人们通常因为什么去看脊椎矫正师?',
        a: '多数是背痛、颈痛、关节僵硬,以及从颈部开始的头痛。感染、骨折、胸痛,或取代医疗,都不是脊椎矫正的范围。',
      },
      {
        q: '马来西亚如何规范脊椎矫正?',
        a: '脊椎矫正是《传统与辅助医药法令》下认可的执业领域,脊椎矫正师须向卫生部属下的 T&CM 理事会注册。',
      },
    ],
    faqs: [
      {
        q: '脊骨神经科和脊椎矫正是一样的吗?',
        a: '是的,两者都是 chiropractic 的中文名称,只是不同地区的习惯叫法不同。有些人也叫它整脊。不论叫什么,都可以先问执业者的训练和注册。',
      },
      {
        q: '扭伤或跌倒后,应该先找谁?',
        a: '如果跌倒或意外后痛得厉害、明显肿胀、无法承重,或怀疑骨折,请先看医生或去急诊照 X-ray。确认没有骨折之后,再考虑脊椎矫正、物理治疗或其他护理会比较稳妥。',
      },
      {
        q: '脊椎矫正和物理治疗一样吗?',
        a: '不一样,但有重叠。脊椎矫正着重关节的活动,尤其是脊椎,并用手做调整。物理治疗较侧重运动、力量和动作再训练。很多人两者配合效果不错,我们诊所两种都有提供。',
      },
      {
        q: '脊椎矫正师只处理背部吗?',
        a: '不是。脊椎是主要重点,但脊椎矫正师也会评估和调整颈部、肩膀、髋部、膝盖、脚踝等关节,并观察一个部位如何影响另一个部位。',
      },
      {
        q: '脊椎矫正调整会痛吗?',
        a: '通常不会。多数人只感觉到压力和一下快速的动作,有时伴随「咔」一声。有些人之后一两天会有轻微酸痛,有点像运动后的感觉。过程中或之后如有任何不对劲,请告诉脊椎矫正师。',
      },
      {
        q: '在马来西亚看脊椎矫正师需要转介信吗?',
        a: '不需要,您可以直接预约。如果您曾因同一个问题看过医生或做过扫描,请带上报告,这对评估有帮助。',
      },
      {
        q: '需要做几次脊椎矫正?',
        a: '这取决于问题本身、持续了多久,以及身体的反应。很多人一开始来得比较密,之后再慢慢拉开间隔。脊椎矫正师应该在第一次评估后说明计划,并随着进度检视。',
      },
    ],
    citations: [
      {
        claim:
          '脊椎矫正是需要执照的健康专业,护理通常包括徒手手法,常见的是脊椎调整,一般以手做出快速而轻柔的推动,目的是改善关节的活动与功能。',
        source: 'National Center for Complementary and Integrative Health (NCCIH), "Chiropractic: In Depth"',
        url: 'https://www.nccih.nih.gov/health/chiropractic-in-depth',
      },
      {
        claim:
          '有些人在脊椎调整后会感到轻微酸痛或不适,通常在 12 至 48 小时内消退;当脊椎矫正不适合时,脊椎矫正师会把病患转介给其他医疗人员。',
        source: 'Better Health Channel, Department of Health, Victoria, "Chiropractic care"',
        url: 'https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/chiropractic',
      },
      {
        claim:
          '根据 2017 年《传统与辅助医药(认可执业领域)命令》,脊椎矫正是认可的执业领域,执业者须向 T&CM 理事会申请注册。',
        source: 'Thoo & Partners, "Registration of Traditional and Complementary Medicine Practitioners"',
        url: 'https://www.thoopartners.com/registration-of-traditional-and-complementary-medicine-practitioners/',
      },
    ],
    draft: false,
  },
  {
      // zh edition of pc063 (2026-12-05). Targets 驼背矫正带 (70/mo, Ubersuggest MY, locId 2458).
      // The zh posture-correction service page owns 驼背 (720/mo), so this post takes the brace
      // question only and links to that page as linksTo. SERP for the base query: Traditional-script
      // Taiwan pages and China portals; the 马来西亚 variant is all Shopee listings, no Malaysian
      // informational article. Local additions over the English: a "before you buy online" section
      // with a wall self-check (habit rounding vs a rigid hump, scoliosis, an older person with
      // possible bone thinning, pain with numbness) and a listing checklist that names no shop as
      // bad; a hot-weather section (sweat, skin rub, numb arms); FAQs on older people and buying
      // online. All six figures are AI illustrations, so no alt carries the Cheras modifier.
      slug: 'do-posture-correctors-work',
      title: '驼背矫正带有用吗?买之前要知道的事',
      description:
        '驼背矫正带有用吗?戴着时能把肩膀往后拉,拿下后效果有限。网购前的自我检查、热天佩戴注意事项,和四个值得每天做的运动。',
      datePublished: '2026-12-05',
      author: 'Persistence Chiropractic Care',
      linksTo: 'posture-correction',
      heroImage: {
        src: '/img/posture-corrector-hero.webp',
        alt: '插图:一名男子坐在办公桌前用笔记本电脑,从背后看,他戴着黑色的8字形驼背矫正带,在上背交叉成X形',
      },
      keyTakeaways: [
        {
          q: '驼背矫正带有用吗?',
          a: '戴着的时候有用:它把肩膀往后拉,提醒您坐直。拿下来之后,没有什么迹象显示姿势会因此改变,所以它比较适合当短期提醒,再配合运动。',
        },
        {
          q: '驼背矫正带值得买吗?',
          a: '如果您想在长时间坐办公桌时有个短期提醒,并打算几个星期内慢慢不用它,可以考虑。如果希望它自己改变姿势,或让疼痛自己消失,这笔钱花在运动时间和调整办公桌上通常更划算。',
        },
        {
          q: '驼背矫正带一天要戴多久?',
          a: '从15到30分钟开始,在专心工作时戴,慢慢加到最多一两个小时。不要戴着睡觉,手臂发麻或腋下酸痛就拿下来。',
        },
        {
          q: '什么比矫正带更有帮助?',
          a: '白天常常起身活动、把办公桌摆好,加上大部分日子做几分钟姿势运动,例如收下巴、墙壁天使、弹力带外拉和门框胸部伸展。',
        },
        {
          q: '什么时候应该先检查姿势,而不是戴背带?',
          a: '疼痛、刺痛或麻木延伸到手臂,疼痛反复出现,颈后隆起是新的或越来越大,或孩子、青少年两边肩膀不平、背部有弯曲。',
        },
      ],
      faqs: [
        {
          q: '青少年可以戴驼背矫正带吗?',
          a: '通常不建议当作第一步。驼背的青少年一般多运动、多活动,再做几个姿势运动会比较好。两边肩膀不平、一边髋部较高,或背部看得出弯曲,应该先评估,因为这可能是脊柱侧弯,需要正式检查,而不是网购一条背带。',
        },
        {
          q: '可以戴着驼背矫正带睡觉吗?',
          a: '不可以。躺下时脊椎本来就不用承重,晚上戴着背带,可能在您没察觉的情况下压迫神经和皮肤。合适的枕头和舒服的睡姿更重要。',
        },
        {
          q: '驼背矫正带会让姿势变得更差吗?',
          a: '不会直接变差,但连续几个月依赖它、却没有练力量,可能会让您一拿下来就觉得整个人垮下去。只是短时间当提醒用,再配合运动,通常不太会有问题。',
        },
        {
          q: '驼背矫正带对驼峰或脊柱侧弯有帮助吗?',
          a: '矫正带可能提醒您站高一点,但不会改变骨头的弯曲形状。站直时也挺不起来的圆背,或向侧边的弯曲,需要正式评估。脊柱侧弯背架是另一种由医生开立、给发育中孩子使用的器具。',
        },
        {
          q: '老人家驼背可以戴矫正带吗?',
          a: '最好先给医生检查。年长者驼背越来越明显、身高变矮,可能与骨质疏松有关,这时用背带把肩膀往后拉,可能会不舒服。先了解骨骼的情况,再决定适合做哪些活动和运动。',
        },
        {
          q: '网上买驼背矫正带要怎么挑?',
          a: '先按尺码表量好胸围,选肩带较宽、有软垫、透气又能清洗的款式,并看清楚能不能退换。写着几天就挺直的说法看看就好,背带不会改变骨头的形状。如果驼峰硬硬的、站直也挺不起来,先评估再买。',
        },
        {
          q: '改善姿势要多久?',
          a: '通常要几个星期到几个月的规律运动,加上白天多活动,而坐姿的改变往往不大。把长时间的久坐打断,从第一天开始就可能有帮助。',
        },
      ],
      citations: [
        {
          claim:
            '在38名有头部前倾与圆肩姿势的过顶运动员中,有张力的肩胛背带在佩戴期间减少了肩膀前倾的角度,但肌肉活动的变化因人而异,差别很大。',
          source: 'Cole et al. (2013), Journal of Athletic Training',
          url: 'https://doi.org/10.4085/1062-6050-48.1.13',
        },
        {
          claim:
            '关于矫姿衣的资料只有六篇,质量偏低,而且对象都是没有疼痛的人;作者认为不支持用矫姿衣来处理肌肉骨骼疼痛。',
          source: 'Palsson et al. (2019), Scandinavian Journal of Pain',
          url: 'https://doi.org/10.1515/sjpain-2019-0005',
        },
        {
          claim:
            '在41篇综合分析中,没有一致结论认为久坐、久站或弯腰等脊椎姿势或身体负荷会导致下背痛;两者有关联,但不等于因果。',
          source: 'Swain, Pan, Owen, Schmidt & Belavy (2020), Journal of Biomechanics',
          url: 'https://doi.org/10.1016/j.jbiomech.2019.08.006',
        },
      ],
      draft: false,
    },
  {
      // zh edition of pc074 (2026-12-05). Targets 压力大怎么办 (50/mo, Ubersuggest MY, locId 2458);
      // secondary 减压 (40/mo). The user chose the target: the edition answers 压力大怎么办 with the
      // breathing exercise, the 5-minute desk routine, the 10-minute evening routine, the weekly
      // plan, class types and when to get help. Page one of the zh SERP is Mayo Clinic zh-hans,
      // Bangkok Hospital and Sunway Medical (MY): yoga gets two sentences, nobody gives a timed
      // routine. Local additions: where stress sits in the body (jaw, neck, shoulders, upper back,
      // as a list in the first section), a breathing-in-KL-traffic / office-desk section (H2, eyes
      // open and hands on the wheel), two local FAQs (jaw and shoulder tension; desk or traffic).
      // The help block keeps Talian HEAL 15555 and Befrienders KL exactly as the English gives them.
      // Class facts only from the English post and the zh yoga-classes record (Saturdays 4:00pm,
      // alternating, inside the clinic at Sunway Velocity, private sessions around breathing and
      // relaxation); no class length, instructor or price. Hero is the real class photo, so its alt
      // keeps the Cheras modifier; the figures are AI art and carry none. No lastReviewed yet.
      slug: 'yoga-for-stress',
      title: '压力大怎么办?5分钟瑜伽与呼吸放松法',
      description:
        '压力大怎么办?试试一个随时能做的呼吸法、5分钟办公室瑜伽和10分钟睡前瑜伽,附每周减压计划,以及什么时候该找医生或热线。',
      datePublished: '2026-12-05',
      author: 'Persistence Chiropractic Care',
      linksTo: 'yoga-classes',
      heroImage: {
        src: '/img/yoga-class-seated-stretch.webp',
        alt: '在 Cheras, Kuala Lumpur 的 Persistence Chiropractic Care 瑜伽课上,一排学员坐在垫上,双腿伸直,身体向前伸手弯身伸展',
      },
      keyTakeaways: [
        {
          q: '压力大怎么办?有没有马上能做的方法?',
          a: '有。先试试让呼气比吸气长:吸气数到4,呼气数到6,做两到三分钟。不需要垫子,在办公桌前、塞车时或床上都能做,不少人做完会觉得平静一些。它改变不了压力的来源,但可能让身体放松一点。',
        },
        {
          q: '瑜伽能帮助减压吗?',
          a: '可能有帮助。慢慢活动加上慢慢呼吸,可以让紧绷的肩膀和停不下来的脑子安定下来,很多人做一次短短的练习就觉得平静一些。瑜伽改变不了让您有压力的原因,所以最好把它当成照顾自己的其中一部分。',
        },
        {
          q: '哪些瑜伽动作适合减压?',
          a: '能让您慢慢呼吸的温和动作:耸肩再放下、坐姿侧伸展与扭转、猫牛式、婴儿式和靠墙抬腿。把呼气拉长,和动作本身一样重要。',
        },
        {
          q: '减压瑜伽要多久做一次?',
          a: '少量、经常。上班日每天5分钟,每周三到四个晚上各10分钟,再加每周一堂温和的课,是比较实际的安排。如果觉得太多,先从每天两三分钟的慢呼吸开始。',
        },
        {
          q: '什么时候压力大到瑜伽帮不上?',
          a: '睡眠差了好几个星期、出现恐慌发作、连续两个星期以上多数日子都很低落,或有伤害自己的念头时。请找医生谈谈,拨打 Talian HEAL 15555 或 Befrienders KL 03-7627 2929,紧急情况拨打 999。',
        },
      ],
      faqs: [
        {
          q: '哪一种瑜伽最适合减压?',
          a: '节奏慢、温和的瑜伽通常最适合:修复瑜伽、阴瑜伽、哈达瑜伽或椅子瑜伽,这类课有时间让您呼吸和休息。快节奏的课或热瑜伽,对有些人来说是不错的发泄,但也可能变成又一件要咬牙撑过去的事。',
        },
        {
          q: '瑜伽要多久才能帮助减压?',
          a: '很多人在一次短短的练习中或刚做完时,就觉得平静一点,尤其是有加入慢呼吸的时候。至于平日没那么紧绷,通常要规律练几个星期,而且每个人都不一样。',
        },
        {
          q: '瑜伽能帮助焦虑吗?',
          a: '瑜伽和慢呼吸可能让一些人在焦虑时觉得平静一些,对自己的身体也比较有掌控感。如果焦虑已经影响到睡眠、工作或人际关系,请找医生谈谈,了解有哪些选择。如果瑜伽对您有帮助,可以同时继续练。',
        },
        {
          q: '减压瑜伽早上做好,还是晚上做好?',
          a: '哪个时段您做得下去,就选哪个。早上或在办公桌前做一套短的,可能让一天开始时没那么紧绷;晚上做一套慢的,可能帮您在睡前放松下来。不少人发现一早一晚各做几分钟,效果不错。',
        },
        {
          q: '身体不够柔软,也能做减压瑜伽吗?',
          a: '可以。减压瑜伽重点在放慢和呼吸,不在于能不能摸到脚趾。可以借助椅子、靠枕或墙壁支撑,需要时就弯膝,只做到舒服的程度。',
        },
        {
          q: '为什么压力大的时候会咬牙,肩颈也特别紧?',
          a: '压力大的时候,身体容易一直处在「备战」状态,下巴、脖子、肩膀和上背的肌肉很少收到放松的信号,所以不少人会不自觉咬牙、耸肩。偶尔的紧绷很常见;如果肩颈痛持续好几个星期、痛到影响睡眠,或有麻痹感延伸到手臂,最好先让脊椎矫正师或物理治疗师评估一下。',
        },
        {
          q: '在办公桌前或塞车时,也能做这些减压练习吗?',
          a: '可以。文中那套5分钟办公室瑜伽坐在办公椅上就能做,不用垫子,也不用换衣服。塞车时只做呼吸就好:眼睛看路、双手留在方向盘上、不要闭眼,把呼气放慢拉长。需要专心驾驶时,就先别数呼吸。',
        },
      ],
      citations: [
        {
          claim:
            '在 28 项以健康成人为对象的随机对照试验中,有 21 项指出,做一次瑜伽、冥想或呼吸练习,可降低当下的急性压力反应,包括生理与心理指标。',
          source: 'Mandlik, Siopis, Nguyen, Ding & Edwards (2023), Stress and Health',
          url: 'https://doi.org/10.1002/smi.3324',
        },
        {
          claim:
            '在健康人身上,慢呼吸(每分钟少于 10 次)与心率变异性的变化有关,也与更舒适、更放松、较少焦虑和亢奋有关。',
          source: 'Zaccaro et al. (2018), Frontiers in Human Neuroscience',
          url: 'https://doi.org/10.3389/fnhum.2018.00353',
        },
      ],
      draft: false,
    },
  {
      // zh edition of pc059 (2026-12-05). Targets 肌肉贴 (110/mo, Ubersuggest MY), with 肌贴
      // (70/mo) used alongside it and 肌内效贴 named once as the formal term. The zh SERP is
      // Wikipedia, mainland Chinese hospital pages and Traditional-script Taiwan pages; adding
      // 马来西亚 turns it into Shopee/Lazada listings. No Malaysian Chinese article ranks.
      // Local sections added over the English: what tape cannot do (early, plain), Malaysian
      // heat/sweat/humidity and skin reactions with a patch test and older or fragile skin, and
      // buying tape online and self-applying vs having it applied after an assessment (no shop
      // named as bad). Kase is given as 加濑建造 (Kenzo Kase), 脊椎矫正师. Not yet read by a
      // Chinese-speaking reviewer.
      slug: 'kinesiology-tape',
      title: '肌肉贴有用吗?作用、贴法与适用情况',
      description:
        '肌肉贴(肌贴)能做什么、不能做什么?怎么贴、怎么撕,马来西亚天热出汗怎么办,以及膝盖、脚踝、肩膀痛到什么程度该先评估。',
      datePublished: '2026-12-05',
      author: 'Persistence Chiropractic Care',
      linksTo: 'physiotherapy',
      heroImage: {
        src: '/img/rehab-ankle.webp',
        alt: '在 Cheras, Kuala Lumpur 的 Persistence Chiropractic Care,执业者为病患的脚踝贴上粉红色肌肉贴',
      },
      keyTakeaways: [
        {
          q: '肌肉贴是什么?',
          a: '一种薄薄的弹性棉质胶布,胶遇到体温会更黏,能跟着皮肤一起动。肌贴、KT tape 和 kinesio tape 都是它的别名。它是日本脊椎矫正师加濑建造在 1970 年代开发的。',
        },
        {
          q: '肌肉贴有什么作用?',
          a: '最可能是改变皮肤传出的感觉信号,所以可能让疼痛暂时减轻,也让您更留意自己怎么动。',
        },
        {
          q: '肌肉贴有用吗?',
          a: '它可能让疼痛暂时缓和一些,但效果和一条不拉伸、直接贴上的胶布差不多,也不处理问题的根源。配合运动使用,通常比单靠它更有意义。',
        },
        {
          q: '贴着肌贴可以睡觉吗?',
          a: '可以。肌贴本来就是设计成日夜连续贴几天,睡觉时贴着很正常。如果痕痒、太紧或让您睡不好,就撕掉。',
        },
        {
          q: '什么时候应该先找人检查,而不是继续贴?',
          a: '关节突然软掉、卡住,或受伤后很快肿起来;脚不能踩地;疼痛伴随麻木或无力;或者同一个地方已经贴了好几个月。',
        },
      ],
      faqs: [
        {
          q: '肌肉贴可以贴几天?',
          a: '大多数肌肉贴设计成可以贴三到五天,不过在马来西亚的炎热天气里,往往更早就开始翘边。如果皮肤痕痒、刺痛或发红,就提早撕掉,让皮肤休息一天左右再贴新的。',
        },
        {
          q: '贴着肌肉贴可以洗澡或游泳吗?',
          a: '可以。肌贴的胶耐水,贴好约半小时、胶定型之后就能洗澡。洗完用毛巾轻轻按干,不要来回擦。游泳,特别是在加了氯的泳池,会让边缘比较快松开。',
        },
        {
          q: '肌肉贴的颜色有分别吗?',
          a: '没有。黑色、肤色、蓝色、粉红色的作用都一样,不管包装上怎么写,颜色纯粹是个人喜好。',
        },
        {
          q: '肌肉贴会让疼痛变得更严重吗?',
          a: '肌贴很少让原本的问题变严重,但可能刺激皮肤,尤其是两端被拉紧或贴太久的时候,也有少数人对胶过敏。贴上后反而更痛,就撕掉。另外,贴了觉得舒服,也可能让您做了身体还没准备好的活动。',
        },
        {
          q: '肌贴可以自己贴吗?还是要找物理治疗师?',
          a: '可以自己贴,很多人都这样做。不过请物理治疗师示范一次是值得的,因为有用的贴法要看问题出在哪里,简单评估一下,也能知道贴布到底适不适合您。',
        },
        {
          q: '网上买的便宜肌贴可以用吗?',
          a: '通常可以。不论在哪里买,先看是不是棉质、有没有标明成分,收到后在前臂内侧贴一小段测试一天。比价钱更重要的是贴对位置、贴法合适,以及皮肤受得了。',
        },
        {
          q: '老人家皮肤薄,可以贴肌肉贴吗?',
          a: '可以,但要小心。皮肤薄的长者撕胶布时,皮肤可能跟着破。贴的时候拉力要少,撕之前先用油泡软,有瘀青或破皮的地方不要贴。长期服用类固醇药物的人,也最好先问医生或物理治疗师。',
        },
      ],
      citations: [
        {
          claim:
            '一篇涵盖 12 项随机对照比较的系统性回顾发现,在肌肉骨骼问题上,Kinesio 贴扎并不比假贴扎或其他积极方法好。少数结果较好的,效果很小,临床上未必有意义,或者比较本身质量偏低。',
          source: 'Parreira, Costa, Hespanhol, Lopes & Costa (2014), Journal of Physiotherapy',
          url: 'https://doi.org/10.1016/j.jphys.2013.12.008',
        },
        {
          claim:
            '一项汇总 17 项对照比较的分析发现,在慢性肌肉骨骼疼痛上,Kinesio 贴扎缓解疼痛的效果比最少介入好,但在疼痛或功能障碍方面,并没有比其他方法更好。',
          source: 'Lim & Tay (2015), British Journal of Sports Medicine',
          url: 'https://doi.org/10.1136/bjsports-2014-094151',
        },
        {
          claim: '在受控环境下测量时,不论贴上时的拉力大小,肌内效贴都让皮肤血流略为增加。',
          source: 'Craighead, Shank, Volz & Alexander (2017), Journal of Performance Health Research',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8439387/',
        },
      ],
      draft: false,
    },
]
