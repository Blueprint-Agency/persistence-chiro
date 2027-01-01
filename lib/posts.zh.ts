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
    // Published 1 January 2027; review pending.
    slug: 'back-pain-during-pregnancy',
    title: '怀孕腰痛怎么办?各阶段原因、缓解方法与警号',
    description:
      '怀孕腰痛的原因、在家缓解的方法、侧睡时枕头怎么放、哪些运动适合孕妇,以及出现什么情况要马上联系医生或去医院。从怀孕初期到产后,每个阶段分开说明。',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/pregnancy-side-sleep.webp',
      alt: '插图:一名孕妇侧躺睡觉,两膝之间夹着枕头,肚子下方也垫着枕头',
    },
    keyTakeaways: [
      {
        q: '怀孕腰痛正常吗?',
        a: '很常见,大部分孕妇都经历过。多半来自姿势改变、韧带变松和肌肉疲劳,不是宝宝有问题。',
      },
      {
        q: '怀孕腰痛什么时候要担心?',
        a: '37 周前一阵一阵地痛、出血、流羊水、胎动减少或剧烈头痛,立刻联系产科。腿、臀部或胯下麻木,直接去急诊。发烧、小便痛,或怀孕中后期才开始的腰痛,当天看医生。',
      },
      {
        q: '孕妇腰痛怎么缓解?',
        a: '保持活动、侧睡夹枕头、翻身时膝盖并拢、少提重物。温水冲澡对很多孕妇也有帮助。',
      },
      {
        q: '怀孕腰痛怎么睡?',
        a: '侧睡,枕头放在两膝之间和肚子下面。怀孕 28 周起,入睡时不要仰躺。',
      },
      {
        q: '怀孕可以看脊椎矫正师吗?',
        a: '怀孕顺利而且医生同意就可以。会避免照 X-ray,姿势也会调整,不压到肚子。',
      },
    ],
    faqs: [
      {
        q: '腰痛是怀孕初期的征兆吗?',
        a: '可能是其中一个变化,但腰痛的原因很多,不能用来判断有没有怀孕。月经没来就验孕。如果可能怀孕,又出血或下腹一边痛,要马上求医。突然剧痛、肩膀尖端痛或快要晕倒,直接去医院急诊。',
      },
      {
        q: '怎么分辨腰痛和阵痛?',
        a: '一般腰痛换姿势或休息会有变化。阵痛有规律,越来越密,腰和肚子常一起痛。未满 37 周或不确定,就打给产科。',
      },
      {
        q: '怀孕可以擦药油或贴药膏吗?',
        a: '先问医生或药剂师。有些药油和贴布的成分不建议在怀孕时使用,光看名字看不出来。',
      },
      {
        q: '托腹带对怀孕腰痛有用吗?',
        a: '有些孕妇走路或站着时戴,会觉得轻松一些。活动时才戴,不用整天戴,松紧可以请物理治疗师或助产士帮忙看。',
      },
      {
        q: '脊椎矫正师可以把胎位转正吗?',
        a: '我们不会声称可以做到。胎位不正,请和您的妇产科医生讨论有哪些选择和风险。',
      },
      {
        q: '产后腰痛多久会好?',
        a: '很多人几个星期到几个月会慢慢缓和。先从散步和盆底肌运动开始,徒手护理等产后检查过后再说;剖腹产要等更久,医生同意后再开始。有些人会拖得更久,没有好转就去检查。越来越痛、发烧或腿没力、麻木,先看医生。',
      },
    ],
    citations: [
      {
        claim: '怀孕期间腰痛非常普遍。腰痛同时发烧、出血或小便痛,或发生在怀孕中后期而可能是早产,应尽快联系医生或助产士。',
        source: 'NHS, Back pain in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/common-symptoms/back-pain/',
      },
      {
        claim: '骨盆带疼痛不会伤害宝宝。走路、上下楼梯、单脚站立和翻身时较痛;膝盖并拢、坐着穿衣会有帮助。',
        source: 'NHS, Pelvic pain in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/common-symptoms/pelvic-pain/',
      },
      {
        claim: '怀孕未满 37 周而有规律的发紧、流羊水或不寻常的背痛,应联系产科。',
        source: 'NHS, Premature labour and birth',
        url: 'https://www.nhs.uk/pregnancy/labour-and-birth/premature-labour-and-birth/',
      },
      {
        claim: '剧烈头痛、视力问题、肋骨下方疼痛和突然浮肿,可能是子痫前症,需要立即检查。',
        source: 'NHS, Pre-eclampsia',
        url: 'https://www.nhs.uk/conditions/pre-eclampsia/',
      },
      {
        claim: '怀孕 28 周后,仰躺入睡与死产风险较高有关,应侧躺入睡。',
        source: 'NHS, Tiredness and sleep problems in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/common-symptoms/tiredness/',
      },
      {
        claim: '在 Kuala Lumpur 一家产前诊所的 358 名孕妇中,84.6% 在怀孕期间有背痛。',
        source: 'Ng et al. (2017), Hormone Molecular Biology and Clinical Investigation',
        url: 'https://doi.org/10.1515/hmbci-2017-0037',
      },
      {
        claim: '运动可能减轻怀孕期间的腰痛和活动受限,但依据的质量偏低;徒手护理也可能有帮助,但只来自个别的小组比较。',
        source: 'Liddle and Pennick (2015), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD001139.pub4',
      },
      {
        claim:
          '怀疑宫外孕要马上求医。肚子突然剧痛并头晕或晕倒,需要急诊。',
        source: 'NHS, Ectopic pregnancy',
        url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/',
      },
      {
        claim:
          '避免需要平躺超过几分钟的运动,尤其是怀孕后期,也要避免有跌倒风险的活动。',
        source: 'NHS, Exercise in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/keeping-well/exercise/',
      },
      {
        claim:
          '怀孕期间最好不要使用布洛芬,除非医生或药剂师建议。',
        source: 'NHS, Ibuprofen for adults',
        url: 'https://www.nhs.uk/medicines/ibuprofen-for-adults/',
      },
      {
        claim:
          '一边小腿或大腿抽痛、肿胀,皮肤发红或变深,可能是深静脉血栓;同时呼吸困难或胸痛,就是急症。',
        source: 'NHS, DVT (deep vein thrombosis)',
        url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/',
      },
      {
        claim:
          '怀孕期间腰痛的脊椎矫正护理,评级为尚无定论但倾向有利。',
        source: 'Weis et al. (2020), Journal of Manipulative and Physiological Therapeutics',
        url: 'https://doi.org/10.1016/j.jmpt.2020.05.005',
      },
      {
        claim:
          '怀孕和产后因脊椎手法受伤的公开个案很少,但通报有限。',
        source: 'Stuber, Wynd and Weis (2012), Chiropractic & Manual Therapies',
        url: 'https://doi.org/10.1186/2045-709X-20-8',
      },
      {
        claim:
          '怀孕初期最好不要蒸桑拿或泡热水池,因为会让体内温度升高。',
        source: 'American College of Obstetricians and Gynecologists, Can I use a sauna or hot tub early in pregnancy?',
        url: 'https://www.acog.org/womens-health/experts-and-stories/ask-acog/can-i-use-a-sauna-or-hot-tub-early-in-pregnancy',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'lower-back-pain-exercises',
    title: '腰痛运动:刚痛时的拉伸与反复痛的力量训练',
    description:
      '腰痛做什么运动好?刚痛时做温和拉伸,反复痛就要练力量。10 个动作附步骤和次数,还有上班族五分钟护腰动作,以及什么时候该停、该看医生。',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/blog-lower-back-hero.webp',
      alt: '插图:一名上班族从椅子上站起来,双手扶着下背,痛的位置有金色光晕',
    },
    keyTakeaways: [
      {
        q: '腰痛可以运动吗?',
        a: '大部分可以。刚痛时保持活动最重要;痛了三个月以上的人,规律运动往往能让疼痛减轻到自己感觉得到的程度。',
      },
      {
        q: '腰痛做哪些拉伸比较好?',
        a: '左右摆膝、猫骆驼式、婴儿式和抱膝贴胸。轻轻做一两分钟,一天两三次,痛到腿上就停。',
      },
      {
        q: '腰痛总是复发,要练什么?',
        a: '练腹部、侧腰和臀部的耐力,例如死虫式、跪姿侧棒和髋部铰链,每周至少两天,慢慢加。',
      },
      {
        q: '腰刚痛的头几天该怎么做?',
        a: '在舒服的范围内轻轻动:短距离散步、左右摆膝、骨盆后倾和猫骆驼式。不要长时间躺着。',
      },
      {
        q: '久坐腰痛怎么办?',
        a: '不要一直坐。每 30 到 45 分钟站起来走一走,轻轻后仰几次,做几下髋部铰链,坐回去时让腰有靠。',
      },
      {
        q: '什么时候要停止腰痛运动?',
        a: '出现尖锐的痛、痛到腿上,或隔天早上更痛,就停掉那个动作。有一点酸、几个小时内退掉,通常没问题。',
      },
    ],
    faqs: [
      {
        q: '腰痛应该休息还是运动?',
        a: '大部分情况下,轻轻动比躺着好。不要长时间躺在床上。避开明显会痛的动作,其他照常。',
      },
      {
        q: '腰痛可以做仰卧起坐吗?',
        a: '不是最好的选择。仰卧起坐让腰一直重复弯曲受力。死虫式和侧棒练到同样的肌肉,腰却比较稳。',
      },
      {
        q: '腰痛可以每天拉伸吗?',
        a: '可以,只要动作温和,做完后腰没有更痛,或更舒服。一天两三次、每次几分钟就够了。',
      },
      {
        q: '腰痛运动多久才有效?',
        a: '刚痛起来的,多半几个星期内会缓和。反复发作的,力量训练通常要持续几个星期才看得出差别。',
      },
      {
        q: '运动后腰酸正常吗?',
        a: '刚恢复活动时有一点酸,几个小时内退掉,很常见。如果是尖锐的痛、痛到腿上,或隔天早上更痛,就减轻或停掉那个动作。',
      },
      {
        q: '腰痛连到腿上怎么办?',
        a: '痛到腿上,尤其是过了膝盖,或带着发麻、麻木,可能和神经有关,这里有些动作不一定适合。请先看我们的坐骨神经痛运动,并找人评估。',
      },
      {
        q: '哪些动作腰痛时要小心?',
        a: '膝盖打直弯腰摸脚、大幅度扭腰、用力往后仰。腰正在痛的时候,这些动作的负担最大。',
      },
    ],
    citations: [
      {
        claim: '对持续三个月以上的腰痛,运动减轻疼痛的幅度,大到患者感觉得到。',
        source: 'Hayden et al. (2021), Cochrane Database of Systematic Reviews',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8477273/',
      },
      {
        claim: '对刚发生的腰痛,特定运动与保持活动等做法相比,差别不大。',
        source: 'Karlsson et al. (2020), Systematic Reviews',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7427286/',
      },
      {
        claim: '英国指引建议腰痛患者保持活动,并在发作时考虑参加小组运动计划。',
        source: 'National Institute for Health and Care Excellence (NICE), guideline NG59',
        url: 'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations',
      },
      {
        claim:
          '保持活动,避免长时间躺床。腰背痛同时胸痛、小便困难、生殖器周围麻木或两腿都有症状,需要紧急就医。',
        source: 'NHS, Back pain',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
      {
        claim:
          '成年人每周应至少两天做锻炼主要肌肉群的力量运动。',
        source: 'NHS, Physical activity guidelines for adults aged 19 to 64',
        url: 'https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'sciatica-exercises',
    title: '坐骨神经痛运动:7 个在家做的动作,先看什么姿势最痛',
    description:
      '坐骨神经痛做什么运动好?先看坐着痛还是站着痛,再选适合的拉伸。7 个动作附步骤、上班拉伸、床上 5 分钟练习,以及什么感觉代表要马上停。',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sciatica',
    heroImage: {
      src: '/img/blog-sciatica-hero.webp',
      alt: '插图:一名上班族从椅子上站起来,手扶着下背,一条金色的线沿着一条腿往下,显示坐骨神经痛的路线',
    },
    keyTakeaways: [
      {
        q: '坐骨神经痛可以运动吗?',
        a: '大部分人可以,而且轻柔地动比一直躺着好。坐骨神经痛通常几个星期到几个月会好转,不是做一次就见效。',
      },
      {
        q: '坐骨神经痛做哪个拉伸最好?',
        a: '没有一个适合所有人。坐着最痛的,多半适合趴着撑起上身;站着最痛的,多半适合抱膝贴胸;臀部深处酸的,适合 4 字拉伸。',
      },
      {
        q: '坐骨神经痛先从哪些运动开始?',
        a: '少量多次地散步,再加两三个温和的动作,例如 4 字拉伸、臀桥或坐姿神经滑动。知道腿的反应之后,再慢慢增加。',
      },
      {
        q: '怎么知道运动让坐骨神经痛变严重了?',
        a: '痛或麻往腿的下方跑,或隔天早上更痛,就停掉那个动作。痛缩回臀部或腰,通常是好现象。',
      },
      {
        q: '什么情况不应该自己运动?',
        a: '小便困难、大小便失控、胯下麻木,两腿同时痛、没力或麻木,或腿越来越没力,马上去急诊部。发烧或体重下降,当天就看医生。',
      },
    ],
    faqs: [
      {
        q: '坐骨神经痛时可以忍痛拉伸吗?',
        a: '不可以。只拉到轻微的拉紧感,不要拉到刺痛,或让痛往下跑。忍着痛硬拉,通常只会让神经更受刺激。',
      },
      {
        q: '坐骨神经痛可以躺在床上做运动吗?',
        a: '可以。滑脚跟、轻轻摆膝和臀桥,在比较硬的床垫上都能做。站着、走路最痛的人,才加上抱膝贴胸。早上很僵,或不方便下到地上的长辈,都适合这样做。',
      },
      {
        q: '坐骨神经痛走路好还是躺着好?',
        a: '走路比较好。短短几次平地散步,让身体动起来又不会一直刺激神经。如果一走就腿痛,坐下就好,可能是椎管狭窄,改成走一段、坐一下。',
      },
      {
        q: '坐骨神经痛运动一天做几次?',
        a: '每天两次是不错的开始,中间穿插短距离散步。少量多次,通常比一次做很久适合受刺激的神经。',
      },
      {
        q: '坐骨神经痛可以拉大腿后侧吗?',
        a: '要小心。腿后面紧紧的感觉,可能来自神经而不是肌肉,用力拉可能更痛。先做神经滑动,等腿痛缓和后再拉。',
      },
      {
        q: '坐骨神经痛不能做哪些动作?',
        a: '看原因。椎间盘引起的,先避开弯腰摸脚和久坐;椎管狭窄的,先避开往后仰。任何让痛往脚下跑的动作,都先停。',
      },
      {
        q: '坐骨神经痛运动多久有效?',
        a: '很多人在几个星期内感觉得到不同,但要看原因和痛了多久。几个星期都没有进展,去评估比继续做同样的动作更有用。',
      },
    ],
    citations: [
      {
        claim: '英国指引建议腰痛患者(无论有没有坐骨神经痛)保持活动,发作时可考虑参加团体运动课程。',
        source: 'National Institute for Health and Care Excellence (NICE), guideline NG59',
        url: 'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations',
      },
      {
        claim: '坐骨神经痛通常在几周到几个月内好转,应尽早开始轻柔运动,避免长时间坐着或躺着。两腿同时痛、生殖器或肛门周围麻木,或大小便突然难以控制,需要紧急就医。',
        source: 'NHS, Sciatica',
        url: 'https://www.nhs.uk/conditions/sciatica/',
      },
      {
        claim: '重复动作时疼痛往脊椎方向收回,约四成患者会出现,并与较好的恢复有关。',
        source: 'May, Runge & Aina (2018), Musculoskeletal Science and Practice',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30273918/',
      },
      {
        claim:
          '椎管狭窄时,站立或走路症状常会加重,坐下或往前倾时缓和。',
        source: 'MedlinePlus, Spinal stenosis',
        url: 'https://medlineplus.gov/ency/article/000441.htm',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'yoga-for-posture',
    title: '圆肩怎么改善?5 个按体态来选的瑜伽动作',
    description:
      '圆肩、上背僵硬或站着时重心偏一边,适合的瑜伽动作不一样。先做简单的体态自测,再学五个动作和十分钟练习,也说明瑜伽能改变什么、不能改变什么,何时要检查。',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'yoga-classes',
    heroImage: {
      src: '/img/beginner-yoga-mountain.webp',
      alt: '插图:一名女性以山式站在瑜伽垫上,身体挺直,肩膀放松',
    },
    keyTakeaways: [
      {
        q: '瑜伽可以改善圆肩吗?',
        a: '可以有帮助。瑜伽能练出撑直身体的力量和耐力,也能松开僵硬的上背。变化是慢慢来的,通常要几个月,幅度不大。',
      },
      {
        q: '圆肩适合做哪些瑜伽动作?',
        a: '夹肩胛骨和小蝗虫式最直接,再加上猫牛式松开上背,山式和战士二式练整体的稳定。',
      },
      {
        q: '改善体态的瑜伽多久做一次?',
        a: '每周三次,每次大约十分钟,上班时再穿插几次夹肩胛骨。',
      },
      {
        q: '在办公室可以做吗?',
        a: '可以。夹肩胛骨,以及坐着做的山式,在办公椅上就能做。',
      },
    ],
    faqs: [
      {
        q: '做瑜伽多久体态会变好?',
        a: '练完当下可能就觉得比较挺,但会慢慢回去。要维持得住,通常需要规律练几个月,因为肌肉的耐力要时间累积。',
      },
      {
        q: '圆肩是胸肌太紧,还是背没力?',
        a: '两样都可能有。拉胸口会比较舒服,但只拉伸可能不够,上背也要练力量。所以这里的动作,用力的比拉伸的多。',
      },
      {
        q: '上班要一直把肩膀往后夹吗?',
        a: '不用。一直用力夹,颈部和上背会很累。坐得轻松、挺直就好,每半个小时换一次姿势。',
      },
      {
        q: '瑜伽和普拉提,哪个对体态比较好?',
        a: '都有帮助。普拉提比较着重核心控制,瑜伽练全身和呼吸。您愿意持续去上的那一种,效果就比较好。',
      },
      {
        q: '瑜伽可以矫正脊柱侧弯吗?',
        a: '不可以,它不会改变侧弯的角度,但可能帮助力量和舒适度。有侧弯的人,先问清楚哪些动作适合自己的弯度。',
      },
    ],
    citations: [
      {
        claim: '60 岁及以上、上背弧度较大的成年人,每周上三次、每次一小时的瑜伽课,共 24 周后,其中一种测量显示弧度略为减少,另一种测量没有明显变化。',
        source: 'Greendale et al. (2009), Journal of the American Geriatrics Society',
        url: 'https://doi.org/10.1111/j.1532-5415.2009.02391.x',
      },
      {
        claim: '上背弧度较大,与肩膀疼痛没有明确关联。',
        source: 'Barrett et al. (2016), Manual Therapy',
        url: 'https://doi.org/10.1016/j.math.2016.07.008',
      },
      {
        claim: '用频繁、短暂的站立和活动打断久坐,对健康有好处,对平时有运动的成年人也一样。',
        source: 'Garber et al. (2011), American College of Sports Medicine position stand, Medicine & Science in Sports & Exercise',
        url: 'https://doi.org/10.1249/MSS.0b013e318213fefb',
      },
      {
        claim:
          '骨质密度低的人,做瑜伽时应避免脊椎过度前弯。',
        source: 'Lee et al. (2019), Mayo Clinic Proceedings',
        url: 'https://doi.org/10.1016/j.mayocp.2018.09.024',
      },
      {
        claim:
          '运动可以减少上背的弧度,练力量可能比拉伸更重要。',
        source: 'González-Gálvez, Gea-García and Marcos-Pardo (2019), PLoS One',
        url: 'https://doi.org/10.1371/journal.pone.0216180',
      },
      {
        claim:
          '力量训练和拉伸运动可能有助于减少圆肩和上背的弧度。',
        source: 'Sepehri et al. (2024), BMC Musculoskeletal Disorders',
        url: 'https://doi.org/10.1186/s12891-024-07224-4',
      },
      {
        claim:
          '背部变形或晚上更痛,应该看医生。两腿都有症状、会阴失去知觉或大小便改变,需要紧急就医。',
        source: 'NHS, Back pain',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
      {
        claim:
          '上背越来越弯,不论大人小孩,都应该看医生。',
        source: 'NHS, Kyphosis',
        url: 'https://www.nhs.uk/conditions/kyphosis/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'lower-back-pain-left-side',
    title: '左边腰痛是什么原因?先分清楚是腰还是肾',
    description:
      '左边腰痛多半是肌肉或关节,但也可能是肾脏。用三个检查分辨该先找谁,了解常见原因、右边腰痛有什么不同、在家怎么缓解,以及什么情况要马上去医院。',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/back-pain-left-hero.webp',
      alt: '插图:一名女性背对镜头,左手按着左侧腰部,那里有金色光晕',
    },
    keyTakeaways: [
      {
        q: '左边腰痛是什么原因?',
        a: '最常见是左侧肌肉拉伤、关节受刺激或椎间盘。比较少见的是肾脏、子宫卵巢或其他器官。',
      },
      {
        q: '怎么知道是不是肾的问题?',
        a: '肾脏痛的位置通常比较高,在肋骨下方,换姿势往往也不会缓和。同时发烧、想吐、小便灼热或有血,更要怀疑肾脏,当天看医生。',
      },
      {
        q: '左边腰痛严重吗?',
        a: '通常不严重。如果胯下麻木、小便困难、两腿无力、突然剧痛快晕倒,或月经没来又下腹一边痛或出血,就是急症。',
      },
      {
        q: '左边腰痛多久会好?',
        a: '大部分单纯的腰痛几个星期内会明显好转。两三个星期没有改善,或一直在同一边复发,就该评估。',
      },
    ],
    faqs: [
      {
        q: '早上起床左边腰痛,是睡姿的问题吗?',
        a: '常常是。同一个姿势睡太久,或上面的腿往前扭,都会让腰僵硬。起来活动半小时内应该会松。试试两膝之间夹枕头。如果几个月来每天早上都僵很久,要给医生看看。',
      },
      {
        q: '久坐会只有一边腰痛吗?',
        a: '会。多数人坐得并不平均:靠着同一边扶手、总是跷同一只脚、钱包垫在一边。常换姿势,每 30 分钟站起来一次。',
      },
      {
        q: '便秘或胀气会引起左边腰痛吗?',
        a: '可能会让左下方隐隐作痛,因为大肠最后一段就在那里,排便后应该会缓和。大便有血、排便习惯改变几个星期或体重下降,要看医生。',
      },
      {
        q: '女生左边腰痛有什么不同?',
        a: '常见原因一样,但要多考虑几种可能。痛跟着月经周期来,应该先让医生检查,再处理腰。月经没来又下腹一边痛,要马上去医院。',
      },
      {
        q: '左边腰痛可以找脊椎矫正师吗?',
        a: '如果检查显示是关节或肌肉,徒手护理加上运动,可能让您活动得舒服一些。如果看起来不是腰的问题,我们会直接告诉您,并转介您看医生。',
      },
    ],
    citations: [
      {
        claim: '肾结石的痛通常从腹部侧边或下背开始,可能延伸到鼠蹊部,时痛时停,有时伴有恶心或发烧。',
        source: 'NHS, Kidney stones',
        url: 'https://www.nhs.uk/conditions/kidney-stones/',
      },
      {
        claim: '肾脏感染可引起发烧、恶心、下背或侧腰疼痛,以及小便疼痛或灼热。',
        source: 'NHS, Kidney infection',
        url: 'https://www.nhs.uk/conditions/kidney-infection/',
      },
      {
        claim: '背痛通常在几周内改善。生殖器周围麻木、大小便改变、双腿症状或严重意外后的疼痛,需要紧急就医。',
        source: 'NHS, Back pain',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
      {
        claim: '宫外孕可引起下腹一侧疼痛并停经,通常发生在怀孕第 4 至 12 周。',
        source: 'NHS, Ectopic pregnancy',
        url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/',
      },
      {
        claim: '腹部或背部突然剧痛,同时皮肤苍白或失去知觉,可能是腹主动脉瘤破裂。',
        source: 'NHS, Abdominal aortic aneurysm',
        url: 'https://www.nhs.uk/conditions/abdominal-aortic-aneurysm/',
      },
      {
        claim:
          '肌肉或腰背的痛较常随动作改变;肾结石的痛常在肋骨下方,一阵一阵,小便可能有血。',
        source: 'Grady Health, Kidney Stone or Back Pain: How to Tell the Difference',
        url: 'https://www.gradyhealth.org/blog/kidney-stone-or-back-pain-how-to-tell-the-difference/',
      },
      {
        claim:
          '盲肠炎的痛通常从肚子中间开始,再移到右下腹,并越来越痛。',
        source: 'NHS, Appendicitis',
        url: 'https://www.nhs.uk/conditions/appendicitis/',
      },
      {
        claim:
          '上腹突然剧痛并传到背部,可能是急性胰脏炎。',
        source: 'NHS, Acute pancreatitis',
        url: 'https://www.nhs.uk/conditions/acute-pancreatitis/',
      },
      {
        claim:
          '带状疱疹先是身体一边的皮肤刺痛或疼痛,几天后长出皮疹。',
        source: 'NHS, Shingles',
        url: 'https://www.nhs.uk/conditions/shingles/',
      },
      {
        claim:
          '子宫内膜异位可引起严重经痛、下腹和腰痛,或行房时疼痛。',
        source: 'NHS, Endometriosis',
        url: 'https://www.nhs.uk/conditions/endometriosis/',
      },
      {
        claim:
          '胆结石的痛可能在右边肋骨下方,可持续几个小时。',
        source: 'NHS, Gallstones',
        url: 'https://www.nhs.uk/conditions/gallstones/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'ankle-sprain-recovery',
    title: '脚踝扭伤多久会好?恢复时间表与复健步骤',
    description:
      '脚踝扭伤多久会好?轻度 1 到 3 周、中度 3 到 6 周、重度约 3 个月。先学会分辨骨折,再看头三天怎么做、每周复健步骤和何时能跑步。',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sports-injury-rehabilitation',
    heroImage: {
      src: '/img/ankle-sprain-elevate.webp',
      alt: '插图:一名女性在沙发上休息,包着绷带的脚踝垫高在枕头上,上面放着冰袋',
    },
    keyTakeaways: [
      {
        q: '脚踝扭伤多久会好?',
        a: '轻度大约一到三个星期,部分撕裂三到六个星期,完全断裂大约三个月。高位脚踝扭伤会更久。',
      },
      {
        q: '怎么知道不是骨折?',
        a: '能走四步,按脚踝和脚掌中段的骨头都不痛,骨折的机会不大。做不到的话,当天去照 X-ray。脚踝变形,或脚掌麻木、冰冷,请马上去急诊。',
      },
      {
        q: '扭到脚踝要完全休息吗?',
        a: '只要短时间。保护两三天,之后在舒服的范围内开始走和活动。早一点动,脚踝通常比较不会僵。',
      },
      {
        q: '脚踝扭伤复健哪个动作最重要?',
        a: '平衡训练。用痛的那只脚单脚站 30 秒,一天几次,能降低再扭到的机会。',
      },
    ],
    faqs: [
      {
        q: '脚踝扭伤可以走路吗?',
        a: '排除骨折后,只要不是拐得很厉害,就可以。短而正常的步伐,比单脚跳或拖着脚走好。如果当晚明显更肿,就减一点。',
      },
      {
        q: '扭到脚踝可以找人推拿吗?',
        a: '头几天不要。刚扭到就用力揉,可能更肿更痛;万一是骨折,还可能把骨头推移位。等消肿后,轻轻放松小腿没有问题。',
      },
      {
        q: '脚踝扭伤要冰敷还是热敷?',
        a: '头两三天冰敷,用布包着,每次最多 20 分钟。等消肿了、只剩下僵硬,再热敷会比较舒服。',
      },
      {
        q: '扭伤一个月了还肿,正常吗?',
        a: '傍晚有一点肿,持续几个星期很常见。如果没有慢慢消退,或会痛、会软脚,就该检查。可能是力量还不够,也可能要照影像,找出当初没发现的伤。',
      },
      {
        q: '脚踝扭伤需要照 MRI 吗?',
        a: '通常不用。怀疑高位脚踝扭伤,或认真复健六到八个星期还在痛,才比较需要。',
      },
      {
        q: '为什么总是扭到同一只脚?',
        a: '扭过之后,脚踝感觉倾斜的反应变慢,肌肉来不及拉住。没有练平衡,这个问题会留很久。就算过了几年,通常还是练得回来。',
      },
    ],
    citations: [
      {
        claim:
          '脚踝扭伤按韧带受损程度分为 1 到 3 度。轻微扭伤约两周,较严重的需要 6 到 12 周,过程包括早期负重,再进行活动、力量和平衡训练。怀疑高位扭伤,或症状超过 6 到 8 周,才考虑 MRI。',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Sprained Ankle',
        url: 'https://www.orthoinfo.org/en/diseases--conditions/sprained-ankle/',
      },
      {
        claim: '一度扭伤通常需要 1 到 3 周,二度 3 到 6 周,三度可长达几个月。',
        source: 'Harvard Health Publishing, Recovering from an ankle sprain',
        url: 'https://www.harvardhealth.org/pain/recovering-from-an-ankle-sprain',
      },
      {
        claim: '最初几天应保护、休息、冰敷、加压和抬高,避免热敷、酒精和按摩;疼痛允许时就要活动关节。',
        source: 'NHS, Sprains and strains',
        url: 'https://www.nhs.uk/conditions/sprains-and-strains/',
      },
      {
        claim: '渥太华脚踝准则检查骨头压痛和能否走四步,很少漏掉脚踝和中足的骨折。',
        source: 'Bachmann et al. (2003), BMJ',
        url: 'https://doi.org/10.1136/bmj.326.7386.417',
      },
      {
        claim: '韧带受伤后,建议使用护踝或贴扎并配合运动计划,而不是长时间固定。',
        source: 'Vuurberg et al. (2018), British Journal of Sports Medicine',
        url: 'https://doi.org/10.1136/bjsports-2017-098106',
      },
      {
        claim:
          '高位脚踝扭伤大约需要六周到六个月恢复,很多人一开始要短时间减少负重。',
        source: 'Hospital for Special Surgery, High Ankle Sprain',
        url: 'https://www.hss.edu/health-library/conditions-and-treatments/high-ankle-sprain',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'quad-stretches',
    title: '大腿前侧拉伸:4 个动作,按您的情况选',
    description:
      '大腿前侧拉伸怎么做才拉得到?站姿、侧躺、毛巾辅助和半跪姿四种做法,各适合什么人、维持几秒、一周几次,三个常犯的错误,以及什么情况要先检查。',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'knee-pain',
    heroImage: {
      src: '/img/quad-stretch-standing.webp',
      alt: '插图:一名女性扶着椅子保持平衡,把一边脚跟拉向臀部,拉伸大腿前侧',
    },
    keyTakeaways: [
      {
        q: '大腿前侧怎么拉才正确?',
        a: '扶椅子站直,把一边脚跟往臀部拉,两边膝盖靠拢,骨盆往内收。感觉应该在大腿前侧,不在腰或膝盖。',
      },
      {
        q: '大腿前侧拉伸要维持多久?',
        a: '每次 30 到 60 秒,每边两到三次,每周四到五天。',
      },
      {
        q: '抓不到脚怎么办?',
        a: '趴下来,用皮带或毛巾套住脚踝慢慢拉。膝盖只弯到舒服的程度,毛巾越握越短,就是进步。',
      },
      {
        q: '拉大腿前侧对膝盖痛有帮助吗?',
        a: '大腿太紧的话,可能让膝盖前方舒服一点。最好搭配力量训练,不要只靠拉伸。',
      },
    ],
    faqs: [
      {
        q: '为什么一直拉,大腿前侧还是很紧?',
        a: '常常是骨盆没收好,肌肉没有真正拉长。先把骨盆收进去再拉。如果还是紧,可能是大腿太累,或力量跟不上您的运动量。',
      },
      {
        q: '拉的时候膝盖痛正常吗?',
        a: '不正常。膝盖骨上方有一点拉扯感没关系,关节里面痛或有压迫感,就是弯太多了。放松一点,或改用毛巾的做法。',
      },
      {
        q: '用泡沫滚筒滚大腿,比拉伸好吗?',
        a: '滚一滚会让大腿暂时松一点,有些人觉得比较舒服。选您愿意一直做下去的那个就好。',
      },
      {
        q: '大腿拉伤了可以拉伸吗?',
        a: '头几天不要。先让疼痛缓和,在舒服的范围内走动,等上下楼梯比较轻松后,再从很轻的弯膝盖开始。太早用力拉,可能扯到正在恢复的肌肉。',
      },
      {
        q: '换过膝关节可以做这些拉伸吗?',
        a: '请按照您的外科医生或物理治疗师的安排。弯膝盖是恢复的一部分,但弯多少、什么时候开始,要看您的手术,不要自己加网上的动作。',
      },
    ],
    citations: [
      {
        claim: '站姿股四头肌拉伸每次维持 30 到 60 秒,重复两到三次,每周四到五天,过程中不要拱腰或扭转背部。',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Knee Conditioning Program',
        url: 'https://www.orthoinfo.org/en/recovery/knee-conditioning-program/',
      },
      {
        claim: '站姿股四头肌拉伸时,两边膝盖靠拢,弯起的膝盖指向地面,不往外偏。这个拉伸也可以侧躺或趴着做。',
        source: 'MyHealth Alberta, Quadricep Muscle Strain: Rehab Exercises',
        url: 'https://myhealth.alberta.ca/Health/aftercareinformation/pages/conditions.aspx?hwid=bo1537',
      },
      {
        claim: '运动前后拉伸,对之后几天的肌肉酸痛几乎没有影响。',
        source: 'Herbert, de Noronha and Kamper (2011), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD004577.pub3',
      },
      {
        claim:
          '一边小腿或大腿抽痛、肿胀,皮肤发红或变深,可能是深静脉血栓;同时呼吸困难或胸痛,就是急症。',
        source: 'NHS, DVT (deep vein thrombosis)',
        url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/',
      },
      {
        claim:
          '股四头肌腱断裂时,可能听到「啪」一声,膝盖骨上方凹陷,膝盖发软、伸不直。',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Quadriceps Tendon Tear',
        url: 'https://www.orthoinfo.org/bodypart/kneelower-leg/quadriceps-tendon-tear/',
      },
      {
        claim:
          '大腿被撞后剧痛并发麻,可能是肌肉内压力过高,属于急症。',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Muscle Contusion (Bruise)',
        url: 'https://www.orthoinfo.org/diseases--conditions/sports-injuries/muscle-contusion-bruise/',
      },
      {
        claim:
          '膝盖骨周围疼痛时,建议同时做股四头肌的力量和拉伸运动。',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Patellofemoral Pain Syndrome',
        url: 'https://www.orthoinfo.org/bodypart/kneelower-leg/patellofemoral-pain-syndrome/',
      },
      {
        claim:
          '发育中的青少年,股四头肌会拉扯膝盖骨下方的生长区,使它疼痛肿胀。',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Osgood-Schlatter Disease (Knee Pain)',
        url: 'https://www.orthoinfo.org/bodypart/kneelower-leg/osgood-schlatter-disease-knee-pain/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'plantar-fasciitis-exercises',
    title: '足底筋膜炎运动:5 个在家做的拉伸与强化动作',
    description:
      '足底筋膜炎做什么运动好?照顺序学脚底拉伸、扶墙拉小腿和提踵,每个动作做多久、多久一次、痛到什么程度还能继续,附一星期运动表,以及要先看医生的情况。',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'plantar-fasciitis',
    heroImage: {
      src: '/img/pf-ex-fascia-stretch.webp',
      alt: '插图:一名女性坐在木椅上,把一只脚的脚趾往回拉来拉伸脚底,脚跟周围有金色光晕',
    },
    keyTakeaways: [
      {
        q: '足底筋膜炎做什么运动最好?',
        a: '脚底拉伸、扶墙拉小腿和慢速提踵。拉伸让早上好过一点,提踵让小腿和脚慢慢承受更多重量。',
      },
      {
        q: '足底筋膜炎的运动多久做一次?',
        a: '拉伸每天做,脚底拉伸要在早上第一步之前。提踵隔天做,让脚跟有一天恢复。',
      },
      {
        q: '怎么知道自己做太多了?',
        a: '看隔天早上的第一步。一样或更好,份量就对;明显更痛,就先减几天。',
      },
      {
        q: '足底筋膜炎运动多久见效?',
        a: '早上可能在几个星期内变轻松;完全恢复多半要几个月。能持续做的份量,比一次做很猛更重要。',
      },
    ],
    faqs: [
      {
        q: '可以躺在床上做足底筋膜炎的拉伸吗?',
        a: '可以,而且是好习惯。起床前用手或毛巾套住脚掌,把脚趾往回拉,维持 20 秒,做三次。两分钟就做完,第一步通常没那么刺痛。',
      },
      {
        q: '足底筋膜炎可以走路运动吗?',
        a: '穿有缓冲的鞋子、走短一点通常没问题。在硬地上走很久可能会退步。隔天早上更痛的话,就把一次长的拆成两次短的。',
      },
      {
        q: '足底筋膜炎可以按摩脚底吗?',
        a: '可以。一天结束时,用球或冰水瓶在脚底滚几分钟,可能会舒服一些。力道要轻,不要用力压最痛的那一点。',
      },
      {
        q: '足底筋膜炎要避免哪些运动?',
        a: '暂时避免跳跃、跳绳、冲刺,以及在硬地上光脚运动。如果单脚提踵让您隔天走路一拐一拐,也先停一停。',
      },
      {
        q: '只有一只脚痛,两只脚都要拉吗?',
        a: '建议两边都做,只多花一分钟,而且小腿紧通常两边都紧。提踵一开始也用双脚做。',
      },
    ],
    citations: [
      {
        claim:
          '拉伸小腿和足底筋膜是缓解这种疼痛的主要方法。足底筋膜拉伸最好在早上站立或走路之前做,夜间护具和有缓冲的脚跟垫也有帮助。超过 90% 的人在开始简单措施后 10 个月内改善。',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Plantar Fasciitis and Bone Spurs',
        url: 'https://www.orthoinfo.org/en/diseases--conditions/plantar-fasciitis-and-bone-spurs/',
      },
      {
        claim: '居家运动包括坐姿足底筋膜拉伸和扶墙小腿拉伸,各维持 20 秒做三次,脚趾抓毛巾 10 到 15 次,以及两组各 10 次的慢速提踵。',
        source: 'American Physical Therapy Association, ChoosePT, Six Exercises for Plantar Fasciitis and Heel Pain',
        url: 'https://www.choosept.com/health-tips/six-exercises-plantar-fasciitis-heel-pain',
      },
      {
        claim: '两组都使用鞋垫时,脚趾下垫毛巾、隔天做的单脚提踵,三个月时的效果优于每天拉伸;一个月、六个月和十二个月时没有差别。',
        source: 'Rathleff et al. (2015), Scandinavian Journal of Medicine & Science in Sports',
        url: 'https://doi.org/10.1111/sms.12313',
      },
      {
        claim: '足底筋膜炎患者应避免光脚走在硬地上,也避免人字拖和没有后跟的拖鞋;有糖尿病、脚部刺麻或失去感觉的人应看医生。',
        source: 'NHS, Plantar fasciitis',
        url: 'https://www.nhs.uk/conditions/plantar-fasciitis/',
      },
      {
        claim:
          '受伤后脚跟剧痛、开始痛时听到「啪」一声、脚变形或无法走路,需要马上求医。',
        source: 'NHS, Heel pain',
        url: 'https://www.nhs.uk/symptoms/foot-pain/heel-pain/',
      },
      {
        claim:
          '八个星期后,做足底筋膜拉伸的人,早上第一步的疼痛比做跟腱拉伸的人轻。',
        source: 'DiGiovanni et al. (2003), The Journal of Bone and Joint Surgery',
        url: 'https://doi.org/10.2106/00004623-200307000-00013',
      },
    ],
    draft: false,
  },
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
      // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      lastReviewed: '2026-12-23',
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
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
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
      // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      lastReviewed: '2026-12-23',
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
      // keeps the Cheras modifier; the figures are AI art and carry none. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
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
      // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      lastReviewed: '2026-12-23',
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
      // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      lastReviewed: '2026-12-23',
      draft: false,
    },
  {
      // Chinese edition of pc066 (2026-12-10). KEYWORD: 睡姿, 170/mo (Ubersuggest, locId 2458);
      // 睡觉姿势 170 and 正确睡姿 50 sit in the title, 侧睡 140 in the side-sleeping copy. Problem
      // modifiers measure near zero (腰痛睡姿 10, 坐骨神经痛 睡姿 10, 孕妇睡姿 10), so the head
      // term carries it. No collision: the zh condition pages own 腰酸背痛 (back-pain), 坐骨神经痛
      // (sciatica) and 落枕 (neck-pain), and this edition links to each instead of chasing them.
      // SERP (2026-12-10): an AI overview, images, People Also Ask, then Baidu Q&A pages; no
      // Malaysian page, nothing on getting in and out of bed or changing a habit. Same blocks as
      // the English: three takeaways, the side/back/front index, the figure pair, three figures,
      // the get-out-of-bed and habit lists, red flags, four FAQs. Local touches: bantal peluk,
      // 落枕, a hot night. Pillow height links to the zh edition of pc065 (built the same day); the
      // English exercise and pregnancy posts have no zh edition, so those links are left out. AI illustrations, so no alt carries the Cheras
      // modifier. No research narration. Unreviewed draft.
      slug: 'sleeping-position',
      title: '正确睡姿怎么睡?腰痛、颈痛与坐骨神经痛的睡觉姿势',
      description:
        '正确睡姿让脊椎保持一直线。侧睡、仰睡还是趴睡?腰痛、坐骨神经痛和颈痛该怎么睡,枕头放在哪里,以及怎样改掉旧的睡姿。',
      datePublished: '2026-12-10',
      author: 'Persistence Chiropractic Care',
      linksTo: 'back-pain',
      heroImage: {
        src: '/img/sleeping-position-side-knees.webp',
        alt: '插图:一名女子侧睡在床上,膝盖微弯,两膝之间夹着一个枕头,头平放在一个枕头上',
      },
      keyTakeaways: [
        {
          q: '什么是正确的睡姿?',
          a: '让头、肩膀和髋部大致保持一直线,颈部和下背不会扭着或塌着,醒来也没有新的僵硬感。对大多数人来说,就是侧睡或仰睡,再把枕头放对位置。',
        },
        {
          q: '腰痛和坐骨神经痛,怎么睡比较好?',
          a: '侧睡,膝盖微弯、两膝之间夹一个枕头;或仰睡,在膝盖下垫一个枕头。坐骨神经痛的话,让痛的那条腿在上面,如果痛往小腿方向扩散,就换一个姿势。',
        },
        {
          q: '趴睡对腰和脖子不好吗?',
          a: '趴睡对颈部负担最大,因为头要连续几个小时转向一边,下背也可能往下塌。真的改不掉的话,用很薄的头枕,再在髋部下面垫一个扁枕头。',
        },
      ],
      faqs: [
        {
          q: '左侧睡还是右侧睡比较好?',
          a: '对腰背和颈部来说,哪一边都可以。如果一边的肩膀或髋部在痛,就睡另一边。怀孕 28 周起,入睡时选左侧或右侧都行,只是不要仰睡。',
        },
        {
          q: '硬床褥或睡地板对腰比较好吗?',
          a: '大多数人的腰背,睡中等偏硬的床褥最舒服。太软的话髋部会陷下去;太硬的话,侧睡时肩膀和髋部要承受全部压力。睡地板适合一些习惯仰睡的人,但侧睡的人在硬地上常常会酸痛。如果床褥睡得舒服、也没有凹陷,就没必要改睡地板。',
        },
        {
          q: '睡觉要用几个枕头?',
          a: '头下一个,高度合适;再加一个放在睡姿需要的地方:侧睡夹在两膝之间,仰睡垫在膝盖下,趴睡垫在髋部下。头下叠好几个枕头,通常会让头太高。',
        },
        {
          q: '每天早上醒来都酸痛,脊椎矫正师能帮忙吗?',
          a: '脊椎矫正师可以评估您的脊椎怎么活动,一起看看您的睡姿、枕头和白天的习惯,在适合的情况下给予调整和运动建议。改变睡觉习惯还是要靠您在家努力,所以我们不会承诺只靠几次就诊,早上就不再酸痛。',
        },
      ],
      citations: [
        {
          claim:
            '佩戴加速度计的成年人在家睡觉时,约 54% 的卧床时间侧睡、38% 仰睡、7% 趴睡,平均每小时换姿势约 1.6 次。年纪越大,侧睡越常见。',
          source: 'Skarpsno, Mork, Nilsen & Holtermann (2017), Nature and Science of Sleep',
          url: 'https://doi.org/10.2147/NSS.S145777',
        },
        {
          claim:
            '一篇关于睡姿与醒来时脊椎症状的范围性回顾指出,侧睡大致上能减少醒来时的疼痛和僵硬,但高质量的资料仍太少,无法下定论。',
          source: 'Cary, Briffa & McKenna (2019), BMJ Open',
          url: 'https://doi.org/10.1136/bmjopen-2018-027633',
        },
        {
          claim:
            '醒来时有颈部症状的成年人,处于容易引发症状的睡姿的时间较长,换姿势较频繁,睡眠质量也比没有醒来症状的成年人差。',
          source: 'Cary, Jacques & Briffa (2021), PLoS One',
          url: 'https://doi.org/10.1371/journal.pone.0260582',
        },
        {
          claim:
            '一篇汇总床褥对照比较的系统性回顾认为,中等偏硬、可自行调整充气的床褥,对睡眠舒适度、睡眠质量和脊椎排列最理想。',
          source: 'Radwan et al. (2015), Sleep Health',
          url: 'https://doi.org/10.1016/j.sleh.2015.08.001',
        },
        {
          claim:
            '怀孕 28 周后仰睡入睡可能增加死胎风险;最安全的入睡姿势是侧睡,左侧或右侧都可以,醒来发现自己仰躺的话,再翻回侧面。',
          source: 'NHS, "Preventing stillbirth" (page last reviewed 24 April 2024)',
          url: 'https://www.nhs.uk/conditions/stillbirth/prevention/',
        },
        {
          claim:
            '腰痛伴随双腿麻木或无力、生殖器或肛门周围失去感觉,或大小便出现变化,需要紧急就医。',
          source: 'NHS, "Back pain" (page last reviewed 5 March 2026)',
          url: 'https://www.nhs.uk/conditions/back-pain/',
        },
      ],
      draft: false,
    },
  {
      // zh edition of pc065 (2026-12-10). Targets 颈椎枕头 (50/mo, SD 62) with 护颈枕 (50/mo,
      // SD 62) alongside it (Ubersuggest MY, locId 2458, 2026-12-10). Both are shop-heavy, so the
      // title asks the informational question (怎么选). Checked and rejected: 枕头高度, 什么枕头对
      // 颈椎好, 颈椎病枕头, 枕头推荐, 乳胶枕, 记忆枕 and 落枕 枕头 return no data; 落枕 (880/mo) is
      // the zh neck-pain page's targetKeyword, so this post links to it on 落枕 and never targets
      // it. Keeps every block of the English (two indexes, figure pair, three figures, home-test
      // index, qualifier, lists, FAQ). Links /zh/blog/sleeping-position (its zh edition was built
      // the same day). tech-neck and stiff-neck have no zh edition, so that line is plain text and
      // the stiff-neck pointer goes to the zh neck-pain page instead. Bolster given as 抱枕 (bantal peluk), salah
      // bantal as 落枕. Not yet read by a Chinese-speaking reviewer or by Valerie.
      slug: 'best-pillow-for-neck-pain',
      title: '颈椎枕头怎么选?枕头高度、软硬与材质',
      description:
        '颈椎枕头(护颈枕)怎么选?按侧睡、仰睡、趴睡选对枕头高度和软硬,哪种材质适合马来西亚的热天,以及枕头多久该换。',
      datePublished: '2026-12-10',
      author: 'Persistence Chiropractic Care',
      linksTo: 'neck-pain',
      heroImage: {
        src: '/img/pillow-neck-pain-hero.webp',
        alt: '插图:一名女子侧睡在床上,头枕着一个白色枕头,头和脖子与脊椎保持在同一条线上',
      },
      keyTakeaways: [
        {
          q: '颈椎痛用什么枕头最好?',
          a: '能在您的睡姿下让头和脊椎保持一条线,而且整晚撑得住这个高度的枕头。没有哪一种或哪个牌子适合每个人,因为合适的高度要看身形、床垫和睡姿。',
        },
        {
          q: '颈椎枕头要多高?',
          a: '侧睡的话,大约是脖子根部到肩膀外侧的距离。仰睡要低一些,同时托住脖子后面的弧度,不让下巴被推向胸口。趴睡用很薄的枕头,或者不用。',
        },
        {
          q: '颈椎痛该用软枕头还是硬枕头?',
          a: '通常是中等到中等偏硬:够硬,到早上也不会被头压扁。侧睡的人多半需要偏硬的,趴睡的人需要最软的。如果您老是要把枕头对折或叠起来,它多半太软了。',
        },
        {
          q: '马来西亚天气又热又湿,哪种枕头材质比较适合?',
          a: '有透气孔的天然乳胶枕能维持高度,睡起来也比较凉。记忆枕支撑好,但除非是碎棉或有透气设计,否则可能偏热。纤维枕很快变扁,羽毛枕一晚下来就塌。不管选哪种,都配一个可以洗的保护套。',
        },
        {
          q: '枕头多久要换一次?',
          a: '对折后弹不回来、变得结块或扁平,或者您开始更常睡醒脖子僵,就该换了。便宜的纤维枕一两年内就可能到这一步,乳胶枕和好的记忆枕通常用得更久。',
        },
      ],
      faqs: [
        {
          q: '颈痛的话,不用枕头睡会不会比较好?',
          a: '只对部分趴睡的人是这样。如果您仰睡或侧睡,不用枕头会让头比脊椎低,脖子整晚弯着,僵硬通常只会更严重。',
        },
        {
          q: '颈椎枕头或护颈枕对颈痛有用吗?',
          a: '喜欢脖子后面有东西托着的仰睡者,可能会适合。买之前用平时的睡姿躺在那条凸起上试一下:如果它把下巴往下推,或让头歪掉,就是太高了。很多颈椎枕头有一高一低两边,两边都试试。',
        },
        {
          q: '换了新枕头,颈痛会不会一开始更严重?',
          a: '头几晚有点僵很常见,身体需要时间适应不同的高度。如果一个星期左右后明显更痛,枕头多半对您来说太高或太低,调整一下或换一个。',
        },
        {
          q: '今天早上落枕了,要马上换枕头吗?',
          a: '先不用。睡了一晚就落枕,通常轻轻活动几天就会缓和。如果常常落枕,就检查一下枕头的高度,看看它是不是已经扁了。',
        },
        {
          q: '贵的枕头对颈椎比较好吗?',
          a: '不是因为价钱。高度不对的贵枕头,还是不对的枕头。把心思花在选对高度和软硬,以及一个在我们的热天里也能保持形状的枕头上。',
        },
        {
          q: '换对枕头,颈痛就会好吗?',
          a: '它可以减少晚上颈部承受的一个负担,对早上起床最僵的那种颈痛,可能就够了。整天越来越痛、反复出现,或延伸到手臂的颈痛,通常还有别的原因,值得找人评估。',
        },
      ],
      citations: [
        {
          claim:
            '一篇枕头相关的系统性回顾与荟萃分析发现,对慢性颈痛的成年人,乳胶(橡胶)枕和弹簧枕能稍微减轻颈痛和睡醒时的症状;颈椎的排列更多取决于枕头的形状和高度,而不是材质。',
          source: 'Pang, Tsang & Fu (2021), Clinical Biomechanics',
          url: 'https://doi.org/10.1016/j.clinbiomech.2021.105353',
        },
        {
          claim:
            '一篇回顾 2015 至 2024 年枕头文献的系统性回顾发现,在慢性颈痛上,没有哪一种枕头(乳胶、记忆棉或普通枕头)明显比其他的好。',
          source: 'Ghosh, Goyal & Goyal (2025), Rehabilitación',
          url: 'https://doi.org/10.1016/j.rh.2025.100922',
        },
        {
          claim:
            '在一项针对侧睡者的盲法实地比较中,羽毛枕最常引起睡醒时颈部僵硬、头痛和手臂痛,乳胶枕最少;有弧度的记忆棉枕并没有比普通记忆棉枕好。',
          source: 'Gordon, Grimmer-Somers & Trott (2010), Journal of Pain Research',
          url: 'https://doi.org/10.2147/JPR.S10880',
        },
        {
          claim:
            '一篇关于枕头高度的回顾认为,仰睡或侧睡的最佳枕头高度还没有定论,并把身体尺寸列为决定高度的因素之一。',
          source: 'Lei et al. (2021), Healthcare',
          url: 'https://doi.org/10.3390/healthcare9101333',
        },
        {
          claim: '马来西亚湿度很高:各地每日最高相对湿度的平均值相差不大,都超过 94%。',
          source: 'Malaysian Meteorological Department (MetMalaysia), "Climate of Malaysia"',
          url: 'https://www.met.gov.my/en/pendidikan/iklim-malaysia/',
        },
        {
          claim: '室内相对湿度是尘螨能否存活的关键;把每日平均相对湿度保持在 50% 以下,可以抑制尘螨数量增长。',
          source: 'Arlian, Neal & Vyszenski-Moher (1999), Journal of Allergy and Clinical Immunology',
          url: 'https://doi.org/10.1016/S0091-6749(99)70298-8',
        },
      ],
      // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      lastReviewed: '2026-12-23',
      draft: false,
    },
  {
    // zh edition of pc068 (2026-12-10). KEYWORD: 闪到腰, 170/mo (SD 38, rising to 260 in Oct
    // and Nov 2026; Ubersuggest, locId 2458). 腰肌劳损 110/mo is the chronic, overuse cousin and
    // gets one FAQ that tells the two apart. Measured and too small: 腰扭伤 10, 闪腰 10, 急性腰扭伤
    // 10, 腰拉伤 10, 闪到腰怎么办 0, 扭到腰 0, 搬东西 腰痛 0. The zh back-pain page owns 腰酸背痛, so
    // this post never uses that as its keyword and links to it once, from the assessment
    // paragraph. MY SERP not checked (Ubersuggest has no collection for 闪到腰 and Firecrawl was
    // out of credits). Links only to pages live in zh: sciatica, slipped-disc, back-pain and
    // sports-injury-rehabilitation; the English links to the sleep, slipped-disc-remedy and
    // lower-back-pain-exercises posts are dropped (no zh editions). Local swaps: 煤气桶, 晾衣架
    // and 过年前大扫除. Same illustrations as the English. Not yet read by a Chinese-speaking
    // reviewer.
    slug: 'pulled-back-muscle',
    title: '闪到腰怎么办?腰部拉伤的处理与正确搬东西的方法',
    description:
      '搬菜、洗衣服、抱孩子时闪到腰?头几天该怎么做、腰部拉伤多久会好、怎样搬东西不伤腰,以及什么情况要找人检查。',
    datePublished: '2026-12-10',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/lifting-laundry-basket.webp',
      alt: '插图:一名女子侧身搬起满满一篮衣服,双脚打开,髋部和膝盖稍微弯曲,洗衣篮紧贴在腰前',
    },
    keyTakeaways: [
      {
        q: '搬东西闪到腰,应该怎么做?',
        a: '轻轻地继续活动,短距离走一走,做些轻松的日常事,再用热敷或包着毛巾的冰袋让自己舒服一点。头几天不要搬重物,也不要长时间躺在床上。可以请药剂师建议适合您的止痛药。',
      },
      {
        q: '闪到腰多久会好?',
        a: '大多数人一两个星期内明显好转,几个星期内恢复。弯腰时那种僵硬、小心翼翼的感觉可能会久一点。一两个星期后还没有好转,就值得找人检查。',
      },
      {
        q: '搬重物的正确姿势是什么?',
        a: '靠近东西、双脚打开,髋部、膝盖和背都稍微弯一点,把东西抱在腰前,平稳地起来,转身时移动脚步而不是扭腰。如果重到不能轻松应付,就分开搬、推过去或找人帮忙。',
      },
    ],
    faqs: [
      {
        q: '闪到腰应该冰敷还是热敷?',
        a: '两种都可以,哪一种舒服就用哪一种。很多人头一两天喜欢用包着毛巾的冰袋敷10到15分钟,之后肌肉僵硬或抽紧时改用热敷。不管冰敷或热敷都不要直接贴皮肤,也不要敷着热敷垫睡着。',
      },
      {
        q: '闪到腰还可以去上班吗?',
        a: '通常可以。坐办公室的话,每30分钟左右起身一次就好。需要出力的工作,头几天可能要做轻一点的工作,但请几个星期的假,很少能让腰部拉伤好得更快。',
      },
      {
        q: '闪到腰和腰肌劳损有什么不同?',
        a: '闪到腰是突然发生的,通常是某一次搬东西或转身时拉伤,头几天最痛,之后一天天好转。腰肌劳损是长期累积的,例如长年久坐、弯腰工作,腰常常酸、反反复复。两者的处理都以活动和练肌力为主;酸痛拖了几个月,就值得做一次评估。',
      },
      {
        q: '搬东西时要不要绑护腰带?',
        a: '腰痛的那几天,护腰带可能让人觉得比较稳。长期绑着,不太能防止下一次拉伤,还可能让您越来越依赖它。练好肌力、搬东西时让重物贴近身体,作用更大。',
      },
      {
        q: '脊椎矫正师可以帮助闪到腰吗?',
        a: '大多数腰部拉伤靠活动和时间就会好,您可能根本不需要任何护理。如果好得很慢、反复发作,或不确定是不是拉伤,脊椎矫正师可以为您评估、检查有没有警讯,并在适合时使用矫正调整、软组织手法和运动。',
      },
    ],
    citations: [
      {
        claim:
          '基本的安全搬运方法:先计划,让重物贴近腰部、最重的一边靠近身体,双脚打开站稳,起始时背、髋部和膝盖都稍微弯曲,而不是完全弯腰或深蹲,避免扭身或侧弯,动作平稳,不要搬超过自己能轻松应付的重量。',
        source: 'UK Health and Safety Executive, "Manual handling at work: How to handle and lift loads"',
        url: 'https://www.hse.gov.uk/msd/manual-handling/good-handling-technique.htm',
      },
      {
        claim: '一篇系统性回顾与统合分析没有发现搬运时腰椎弯曲会导致下背痛发生或持续。',
        source: 'Saraceni et al. (2020), Journal of Orthopaedic and Sports Physical Therapy',
        url: 'https://doi.org/10.2519/jospt.2020.9218',
      },
      {
        claim: '一篇临床评论指出,蹲着搬并没有比弯腰搬更能预防下背痛,搬运方式应该配合个人和工作本身。',
        source: 'Washmuth, McAfee & Bickel (2022), International Journal of Sports Physical Therapy',
        url: 'https://doi.org/10.26603/001c.30023',
      },
      {
        claim: '对工人提供搬运技巧的建议和训练,不论有没有搭配搬运辅助工具,与不介入或其他做法相比,都没有预防背痛。',
        source: 'Verbeek et al. (2011), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD005958.pub3',
      },
      {
        claim: '急性下背痛的人,被建议保持活动的,比被建议卧床休息的疼痛稍轻、功能稍好。',
        source: 'Dahm et al. (2010), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD007612.pub2',
      },
      {
        claim:
          '背痛通常几个星期内会改善,肌肉拉伤是常见原因。保持活动、在适合时服用消炎止痛药,以及用毛巾包着的冰袋或热敷包都可能有帮助;单用 paracetamol 不建议用于背痛。背痛伴随双腿无力或麻木、生殖器或肛门周围失去感觉,或大小便改变,需要紧急就医。',
        source: 'NHS, "Back pain"',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
      // zh edition of pc067 (2026-12-10). Targets 人体工学椅 (480/mo, Ubersuggest MY, locId 2458);
      // 人体工学椅子 70, 人体工学椅推荐 50 and 人體工學椅 30 sit in the same cluster, 办公椅 210 is
      // shop intent. Guide qualifiers measure 0 to 10 (人体工学椅怎么选 10, 人体工学椅有用吗 10,
      // 人体工学椅 腰痛 0, 人体工学椅调整 0), the same shape as the English, whose head term is also
      // transactional and whose guide qualifiers are 10/mo each. Ubersuggest has no MY zh SERP for
      // the term and Firecrawl was out of credits, so the MY zh SERP was not checked; a general
      // search shows choose-and-set-up guides are a normal format for the query in Chinese.
      // Same blocks as the English (one merged look-for-and-set-up list, two picture blocks, the
      // showroom test, the walking figure, red flags, five FAQs), same images with Chinese alt.
      // The English links to tech-neck and lower-back-pain-exercises have no zh edition, so that
      // line links to the zh posture-corrector post instead. RM figures as in the English. No
      // brands. All figures are AI illustrations, so no alt carries the Cheras modifier. Not yet
      // read by a Chinese-speaking reviewer or Valerie.
      slug: 'ergonomic-chair',
      title: '人体工学椅怎么选?挑选与调整指南',
      description:
        '人体工学椅怎么选、怎么调?座椅高度、座深、腰托和扶手的调法,马来西亚天气选网布还是泡棉,试坐要注意什么,以及大概的预算。',
      datePublished: '2026-12-10',
      author: 'Persistence Chiropractic Care',
      linksTo: 'posture-correction',
      heroImage: {
        src: '/img/ergonomic-chair-setup.webp',
        alt: '插图:从侧面看,一名女子坐在办公桌前的黑色网布办公椅上,双脚平放在地上,背靠着靠背,前臂与扶手齐平地打字,屏幕上缘在眼睛高度或稍低',
      },
      keyTakeaways: [
        {
          q: '人体工学椅要看哪些功能?',
          a: '座椅高度和座深能调,腰托能上下移动,靠背能后仰而且松紧可调,扶手能降到让肩膀放松的高度。马来西亚大部分家里适合网布靠背。每个调整范围都要适合您的身体,所以买之前一定要坐坐看。',
        },
        {
          q: '人体工学椅怎么调?',
          a: '先调座椅高度,让双脚平放、膝盖大约与髋部同高。接着调座深,膝盖后面留两三根手指的空间,再把腰托放在下背凹进去的地方,调好后仰的松紧,扶手刚好在前臂下面。最后把键盘和屏幕移过来配合您。',
        },
        {
          q: '人体工学椅能改善背痛吗?',
          a: '单靠椅子不行。合适的椅子能让坐着舒服一些,但每30到45分钟起身走走,跟椅子一样重要。疼痛延伸到腿或手臂、反复出现,或持续超过几个星期,就值得找人检查。',
        },
      ],
      faqs: [
        {
          q: '人体工学椅值得买吗?',
          a: '如果您大部分日子都要坐好几个小时,一张适合自己的椅子通常值得,因为您用它的时间比家里几乎任何东西都多。买了却从来不调,就不太值得。每天只坐一两个小时的话,一张不错的普通椅子,再在下背垫个靠垫,可能就够了。',
        },
        {
          q: '在马来西亚买人体工学椅,预算多少比较合适?',
          a: '够买到您身体需要的调整功能就好。2026年底马来西亚店里的情况是,RM500 以下的椅子常常没有座深调整,扶手也降不够低。工作日坐六个小时以上的人,大约 RM500 到 RM1,500 通常已经有大多数人需要的功能。再往上,多付的钱主要是更耐用的零件、更细的调整和更长的保修。',
        },
        {
          q: '人体工学椅需要头枕吗?',
          a: '只有在白天会往后靠的时候才需要,例如讲电话、看文件或小休。打字时身体往前坐,头不应该靠在头枕上。如果您很少往后靠,就不用头枕,把钱花在更好的座垫和腰托上。',
        },
        {
          q: '电竞椅对背部好吗?',
          a: '有些好,很多不好。赛车座椅的款式常有固定的两侧护板,没有座深调整,腰枕和颈枕也是松的,用着用着就跑到不对的位置。挑电竞椅时,跟其他椅子一样,看它有没有这些调整功能。',
        },
        {
          q: '新的人体工学椅要多久才习惯?',
          a: '几天到两个星期左右。椅子承托身体的方式不同,一开始可能觉得怪怪的。如果两个星期后还是有地方压着或酸痛,先重新调一次,再决定这张椅子适不适合您。',
        },
      ],
      citations: [
        {
          claim:
            '椅背应有可调高度的腰部支撑,贴合下背凹处;整个脚掌平放在地上时,座椅高度才算合适;座面应承托大部分大腿,但不碰到膝盖后方。',
          source: 'US Occupational Safety and Health Administration (OSHA), Computer Workstations eTool: Chairs',
          url: 'https://www.osha.gov/etools/computer-workstations/components/chairs',
        },
        {
          claim:
            '可后仰的靠背能让部分上半身的重量转移到椅子上;后仰松紧应让使用者不太费力就能往后靠,同时仍然承托背部。',
          source: 'Department of Occupational Safety and Health Malaysia, Guidelines on Occupational Safety and Health for Seating at Work 2024',
          url: 'https://dosh.gov.my/wp-content/uploads/2025/12/On-Occupational-Safety-And-Health-For-Seating-At-Work-2024-kecik.pdf',
        },
        {
          claim:
            '每个人偏好的腰托高度和突出程度,会因年龄、性别、体型、姿势和个人喜好而不同,没有建议的固定深度。久坐可能引起不适,所以坐着工作的人应该能变换姿势、站起来走动和短暂休息。',
          source: 'Department of Occupational Safety and Health Malaysia, Guidelines on Occupational Safety and Health for Seating at Work 2024 (sections 6.4, 7.1.4 and 7.5.2)',
          url: 'https://dosh.gov.my/wp-content/uploads/2025/12/On-Occupational-Safety-And-Health-For-Seating-At-Work-2024-kecik.pdf',
        },
        {
          claim:
            '办公室员工获得高度可调的椅子并接受办公室人体工学培训,12个月后,一天工作下来累积的肌肉骨骼不适较少;只接受培训并没有减少这种累积。',
          source: 'Amick et al. (2003), Spine',
          url: 'https://doi.org/10.1097/01.brs.0000099740.87791.f7',
        },
        {
          claim:
            '在41篇综合分析中,没有一致结论认为久坐、久站或弯腰等脊椎姿势或身体负荷会导致下背痛;两者有关联,但不等于因果。',
          source: 'Swain, Pan, Owen, Schmidt & Belavy (2020), Journal of Biomechanics',
          url: 'https://doi.org/10.1016/j.jbiomech.2019.08.006',
        },
        {
          claim: '马来西亚湿度高:各地每日最高相对湿度的平均值差别不大,都超过94%。',
          source: 'Malaysian Meteorological Department (MetMalaysia), "Climate of Malaysia"',
          url: 'https://www.met.gov.my/en/pendidikan/iklim-malaysia/',
        },
      ],
      // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      lastReviewed: '2026-12-23',
      draft: false,
    },
]
