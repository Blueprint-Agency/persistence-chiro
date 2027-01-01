/**
 * Bahasa Malaysia blog posts. Same `Post` shape as lib/posts.ts, keyed by the same slug, so
 * the language switcher and hreflang can pair each edition with its English original.
 * Bodies live in `content/blog/ms/<slug>.mdx`. Each edition targets a keyword with measured
 * Malay demand (Ubersuggest, Malaysia locId 2458), noted in a comment on the entry; it
 * is not a translation of the English keyword.
 */
import type { Post } from './posts.ts'

export const postsMs: Post[] = [
  {
    // Published 1 January 2027; review pending.
    slug: 'back-pain-during-pregnancy',
    title: 'Sakit Pinggang Ketika Hamil: Punca, Cara Redakan & Bahaya',
    description:
      'Sakit pinggang ketika hamil: punca mengikut trimester, cara melegakannya di rumah, posisi tidur, senaman yang sesuai dan tanda perlu hubungi doktor segera.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/pregnancy-side-sleep.webp',
      alt: 'Ilustrasi seorang wanita hamil tidur mengiring dengan bantal di antara lutut dan bantal kecil menyokong perut',
    },
    keyTakeaways: [
      {
        q: 'Adakah sakit pinggang ketika hamil normal?',
        a: 'Ya, kebanyakan ibu mengandung mengalaminya. Ia biasanya kerana postur yang berubah, ligamen yang lebih lembut dan otot yang letih, bukan masalah pada bayi.',
      },
      {
        q: 'Bila sakit pinggang ketika hamil berbahaya?',
        a: 'Hubungi wad bersalin segera jika ia datang seperti gelombang sebelum 37 minggu, atau bersama pendarahan, air ketuban keluar, bayi kurang bergerak atau sakit kepala teruk. Terus ke jabatan kecemasan jika kaki, punggung atau celah kangkang kebas. Demam, kencing pedih, atau sakit pinggang yang baru bermula pada trimester kedua atau ketiga perlu doktor pada hari yang sama.',
      },
      {
        q: 'Bagaimana melegakan sakit pinggang ketika hamil?',
        a: 'Kekal aktif, tidur mengiring dengan bantal di antara lutut, rapatkan lutut ketika berpusing dan kongsi kerja mengangkat. Mandi air suam membantu ramai ibu.',
      },
      {
        q: 'Apakah posisi tidur yang sesuai ketika hamil?',
        a: 'Mengiring, dengan bantal di antara lutut dan di bawah perut. Mulai 28 minggu, jangan mula tidur secara telentang.',
      },
      {
        q: 'Boleh ke jumpa kiropraktor ketika hamil?',
        a: 'Boleh jika kehamilan tiada komplikasi dan doktor bersetuju. X-ray dielakkan dan posisi diubah supaya perut tidak ditekan.',
      },
    ],
    faqs: [
      {
        q: 'Adakah sakit pinggang tanda awal hamil?',
        a: 'Ia boleh menjadi satu daripada perubahan awal, tetapi sakit pinggang ada banyak punca, jadi ia tidak mengesahkan kehamilan. Jika haid lewat, buat ujian. Jika anda mungkin hamil dan ada pendarahan atau sakit di sebelah bawah perut, dapatkan bantuan perubatan segera. Terus ke jabatan kecemasan jika sakit itu mengejut atau teruk, hujung bahu sakit, atau rasa hendak pengsan.',
      },
      {
        q: 'Bagaimana membezakan sakit pinggang dengan sakit nak bersalin?',
        a: 'Sakit pinggang biasa berubah bila anda bergerak atau berehat. Sakit bersalin datang berpola, semakin rapat, dan selalunya terasa di pinggang dan perut serentak. Jika kurang 37 minggu atau tidak pasti, hubungi wad bersalin.',
      },
      {
        q: 'Boleh ke guna minyak panas atau plaster ketika hamil?',
        a: 'Tanya doktor atau ahli farmasi dahulu. Ada minyak dan plaster yang mengandungi bahan yang tidak disyorkan ketika hamil, dan namanya sahaja tidak menunjukkan perkara itu.',
      },
      {
        q: 'Boleh tak ibu hamil berurut kerana sakit pinggang?',
        a: 'Tanya doktor anda dahulu. Jika dibenarkan, pilih orang yang terlatih mengurut ibu hamil, baring mengiring, dan jangan biarkan perut ditekan.',
      },
      {
        q: 'Adakah tali pinggang sokongan hamil membantu?',
        a: 'Sesetengah ibu rasa lebih ringan apabila memakainya ketika berjalan atau berdiri. Pakai ketika aktif sahaja, bukan sepanjang hari, dan minta ahli fisioterapi atau jururawat menyemak saiznya.',
      },
      {
        q: 'Bolehkah kiropraktor membetulkan bayi songsang?',
        a: 'Kami tidak mendakwa begitu. Jika bayi anda songsang, bincang dengan pakar obstetrik tentang pilihan dan risikonya.',
      },
      {
        q: 'Bila sakit pinggang hilang selepas bersalin?',
        a: 'Bagi ramai ibu, ia beransur reda dalam beberapa minggu hingga beberapa bulan. Mula dengan berjalan dan senaman lantai pelvis, dan tunggu pemeriksaan selepas bersalin sebelum jagaan secara tangan. Selepas pembedahan caesarean, tunggu lebih lama sehingga doktor bersetuju. Ada yang mengambil masa lebih lama, jadi dapatkan pemeriksaan jika tidak bertambah baik. Sakit yang bertambah, demam, atau kaki lemah atau kebas perlu doktor dahulu.',
      },
    ],
    citations: [
      {
        claim: 'Sakit belakang ketika hamil sangat biasa. Hubungi doktor atau bidan segera jika ia disertai demam, pendarahan atau sakit kencing, atau berlaku pada trimester kedua atau ketiga kerana ia mungkin tanda awal bersalin.',
        source: 'NHS, Back pain in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/common-symptoms/back-pain/',
      },
      {
        claim: 'Sakit pelvic girdle tidak membahayakan bayi. Ia lebih sakit ketika berjalan, naik tangga, berdiri sebelah kaki dan berpusing di katil; merapatkan lutut dan duduk ketika berpakaian membantu.',
        source: 'NHS, Pelvic pain in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/common-symptoms/pelvic-pain/',
      },
      {
        claim: 'Hubungi wad bersalin jika usia kandungan kurang 37 minggu dan perut mengeras secara tetap, air keluar, atau sakit belakang yang luar biasa.',
        source: 'NHS, Premature labour and birth',
        url: 'https://www.nhs.uk/pregnancy/labour-and-birth/premature-labour-and-birth/',
      },
      {
        claim: 'Sakit kepala teruk, masalah penglihatan, sakit di bawah rusuk dan bengkak mengejut boleh menjadi tanda praeklampsia dan perlu diperiksa segera.',
        source: 'NHS, Pre-eclampsia',
        url: 'https://www.nhs.uk/conditions/pre-eclampsia/',
      },
      {
        claim: 'Selepas 28 minggu, tidur telentang dikaitkan dengan risiko kelahiran mati yang lebih tinggi, jadi mulakan tidur secara mengiring.',
        source: 'NHS, Tiredness and sleep problems in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/common-symptoms/tiredness/',
      },
      {
        claim: 'Daripada 358 wanita di sebuah klinik antenatal di Kuala Lumpur, 84.6% mengalami sakit belakang ketika hamil.',
        source: 'Ng et al. (2017), Hormone Molecular Biology and Clinical Investigation',
        url: 'https://doi.org/10.1515/hmbci-2017-0037',
      },
      {
        claim: 'Senaman mungkin mengurangkan sakit pinggang dan had pergerakan ketika hamil, tetapi asasnya masih lemah. Jagaan secara tangan juga mungkin membantu, berdasarkan beberapa perbandingan berasingan.',
        source: 'Liddle and Pennick (2015), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD001139.pub4',
      },
      {
        claim:
          'Dapatkan nasihat perubatan segera jika disyaki kehamilan luar rahim. Sakit perut mengejut yang kuat dengan pening atau pengsan memerlukan bantuan kecemasan.',
        source: 'NHS, Ectopic pregnancy',
        url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/',
      },
      {
        claim:
          'Elakkan senaman yang memerlukan anda baring telentang lebih daripada beberapa minit, terutamanya pada akhir kehamilan, serta aktiviti yang berisiko jatuh.',
        source: 'NHS, Exercise in pregnancy',
        url: 'https://www.nhs.uk/pregnancy/keeping-well/exercise/',
      },
      {
        claim:
          'Ibuprofen sebaiknya dielakkan ketika hamil melainkan dinasihatkan oleh doktor atau ahli farmasi.',
        source: 'NHS, Ibuprofen for adults',
        url: 'https://www.nhs.uk/medicines/ibuprofen-for-adults/',
      },
      {
        claim:
          'Sakit berdenyut dan bengkak pada sebelah betis atau paha, dengan kulit merah atau lebih gelap, boleh jadi trombosis vena dalam. Jika disertai sesak nafas atau sakit dada, ia kecemasan.',
        source: 'NHS, DVT (deep vein thrombosis)',
        url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/',
      },
      {
        claim:
          'Jagaan kiropraktik untuk sakit pinggang ketika hamil dinilai sebagai belum muktamad tetapi cenderung positif.',
        source: 'Weis et al. (2020), Journal of Manipulative and Physiological Therapeutics',
        url: 'https://doi.org/10.1016/j.jmpt.2020.05.005',
      },
      {
        claim:
          'Hanya beberapa kes kecederaan akibat manipulasi tulang belakang ketika hamil dan selepas bersalin pernah diterbitkan, walaupun laporan adalah terhad.',
        source: 'Stuber, Wynd and Weis (2012), Chiropractic & Manual Therapies',
        url: 'https://doi.org/10.1186/2045-709X-20-8',
      },
      {
        claim:
          'Sebaiknya jangan gunakan sauna atau kolam air panas pada awal kehamilan kerana ia menaikkan suhu dalaman badan.',
        source: 'American College of Obstetricians and Gynecologists, Can I use a sauna or hot tub early in pregnancy?',
        url: 'https://www.acog.org/womens-health/experts-and-stories/ask-acog/can-i-use-a-sauna-or-hot-tub-early-in-pregnancy',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'stiff-neck',
    title: 'Leher Tegang dan Salah Bantal: Cara Hilangkan di Rumah',
    description:
      'Leher tegang selepas salah bantal? Langkah 48 jam pertama, lima senaman ringan, tuam suam atau sejuk, berapa lama nak baik dan bila perlu ke hospital.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'neck-pain',
    heroImage: {
      src: '/img/blog-stiff-neck-hero.webp',
      alt: 'Ilustrasi seorang wanita duduk di tepi katil pada waktu pagi sambil memegang sisi lehernya yang tegang, dengan cahaya keemasan di tempat yang sakit',
    },
    keyTakeaways: [
      {
        q: 'Apa punca leher tegang?',
        a: 'Selalunya salah posisi tidur, terlalu lama dalam satu posisi, tekanan atau kerja berat yang tidak biasa. Jika itu sahaja gejalanya, ia jarang serius.',
      },
      {
        q: 'Berapa lama salah bantal nak baik?',
        a: 'Ramai yang jauh lebih lega dalam dua atau tiga hari, dan kebanyakannya hilang dalam beberapa minggu.',
      },
      {
        q: 'Leher tegang perlu tuam panas atau sejuk?',
        a: 'Mana-mana yang anda lebih selesa, beralas tuala. Ramai yang suka tuam suam untuk rasa kaku, 15 hingga 20 minit setiap kali.',
      },
      {
        q: 'Perlu rehatkan leher yang tegang?',
        a: 'Lebih baik terus digerakkan perlahan-lahan. Toleh dan condongkan kepala setakat yang selesa setiap satu atau dua jam, jangan biarkan leher kaku tidak bergerak.',
      },
      {
        q: 'Bila leher kaku berbahaya?',
        a: 'Jika disertai demam, sakit kepala teruk, silau, muntah atau ruam, atau bermula selepas kemalangan. Terus ke jabatan kecemasan.',
      },
    ],
    faqs: [
      {
        q: 'Macam mana nak hilangkan leher tegang dengan cepat?',
        a: 'Tiada cara serta-merta. Gerakkan leher perlahan-lahan setiap satu atau dua jam, dan tuam suam atau sejuk dua atau tiga kali sehari jika itu memudahkan anda bergerak. Tanya ahli farmasi atau doktor tentang ubat tahan sakit jika leher terlalu sakit untuk digerakkan. Ramai yang mula lega dalam sehari dua.',
      },
      {
        q: 'Kenapa selalu salah bantal?',
        a: 'Paling kerap kerana cara tidur: meniarap, bantal terlalu tinggi atau terlalu leper, atau terlena di sofa. Ubah posisi tidur dan ketinggian bantal dahulu sebelum mencari punca lain.',
      },
      {
        q: 'Boleh ke memandu dengan leher tegang?',
        a: 'Jangan, sehingga anda boleh menoleh untuk melihat cermin dan titik buta dengan selesa. Ini penting juga bagi penunggang motosikal.',
      },
      {
        q: 'Adakah leher tegang boleh menyebabkan sakit kepala?',
        a: 'Boleh. Otot yang tegang di pangkal tengkorak boleh menyebabkan rasa sakit atau berat di belakang kepala.',
      },
      {
        q: 'Adakah leher kaku tanda meningitis?',
        a: 'Jarang. Meningitis biasanya datang bersama demam, sakit kepala teruk, silau, muntah, keliru atau ruam, dan pesakit kelihatan sangat tidak sihat. Tidak semua tanda muncul serentak. Jika leher kaku disertai mana-mana tanda ini, terus ke jabatan kecemasan.',
      },
      {
        q: 'Boleh ke stres menyebabkan leher tegang?',
        a: 'Boleh. Bila tertekan, otot bahu dan leher cenderung mengetat berjam-jam, jadi leher terasa kaku menjelang petang. Bergerak, tidur cukup dan berehat biasanya membantu.',
      },
      {
        q: 'Patut jumpa kiropraktor atau ahli fisioterapi?',
        a: 'Kebanyakan leher tegang hilang sendiri tanpa kedua-duanya. Jika masih sakit selepas seminggu atau kerap berulang, kedua-duanya boleh menilai. Di klinik kami mereka bekerja bersama, jadi penilaian menentukan yang mana sesuai.',
      },
    ],
    citations: [
      {
        claim:
          'Kebanyakan sakit leher hanya beberapa minggu. Teruskan menggerakkan leher, jangan pakai kolar tanpa nasihat doktor, dan jangan memandu jika leher tidak boleh digerakkan. Guna pek panas 20 minit atau pek sejuk 5 minit.',
        source: 'NHS, Neck pain',
        url: 'https://www.nhs.uk/symptoms/neck-pain-and-stiff-neck/',
      },
      {
        claim: 'Apabila digunakan bersama ibuprofen, pek panas dan pek sejuk memberi kelegaan yang ringan dan hampir sama, jadi pilihan bergantung kepada keselesaan sendiri.',
        source: 'Garra et al. (2010), Academic Emergency Medicine',
        url: 'https://doi.org/10.1111/j.1553-2712.2010.00735.x',
      },
      {
        claim:
          'Gejala biasa meningitis ialah demam, leher kaku, keliru, sakit kepala, sensitif kepada cahaya, loya dan muntah.',
        source: 'World Health Organization, Meningitis fact sheet',
        url: 'https://www.who.int/news-room/fact-sheets/detail/meningitis',
      },
      {
        claim:
          'Leher terkunci secara tiba-tiba selalunya bertambah baik dalam 24 hingga 48 jam, tetapi boleh mengambil masa sehingga seminggu. Elakkan memandu sehingga leher boleh digerakkan dengan bebas.',
        source: 'Patient.info, Torticollis',
        url: 'https://patient.info/bones-joints-muscles/neck-pain/torticollis-twisted-neck',
      },
      {
        claim:
          'Sakit leher atau pinggang yang baru bermula berkurang dengan cepat dalam bulan pertama. Ia lebih cenderung berlarutan pada orang yang sakit di empat bahagian badan atau lebih.',
        source: 'Vasseljen, Woodhouse, Bjørngaard & Leivseth (2013), Pain (HUNT study)',
        url: 'https://doi.org/10.1016/j.pain.2013.03.032',
      },
      {
        claim:
          'Orang yang bangun tidur dengan sakit leher lebih lama berada dalam posisi tidur yang membebankan leher, dan tidur mereka kurang lena.',
        source: 'Cary, Jacques & Briffa (2021), PLoS One',
        url: 'https://doi.org/10.1371/journal.pone.0260582',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'lower-back-pain-exercises',
    title: 'Senaman Sakit Pinggang: 10 Cara Mudah Dibuat di Rumah',
    description:
      'Senaman sakit pinggang bergambar: regangan ringan bila baru sakit, latihan kekuatan bila kerap berulang, rutin 5 minit di pejabat dan bila perlu berhenti.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/blog-lower-back-hero.webp',
      alt: 'Ilustrasi seorang pekerja pejabat bangun dari kerusi dengan kedua-dua tangan di pinggang dan cahaya keemasan di tempat yang sakit',
    },
    keyTakeaways: [
      {
        q: 'Bolehkah bersenam bila sakit pinggang?',
        a: 'Kebanyakan orang boleh. Bila baru sakit, kekal aktif itulah yang paling penting. Jika sudah lebih tiga bulan, senaman yang tetap selalunya boleh mengurangkan sakit sehingga anda dapat rasakan bezanya.',
      },
      {
        q: 'Regangan apa yang sesuai untuk sakit pinggang?',
        a: 'Goyang lutut, cat-camel, posisi kanak-kanak dan lutut ke dada. Buat perlahan satu dua minit, dua atau tiga kali sehari, dan berhenti jika sakit menjalar ke kaki.',
      },
      {
        q: 'Senaman apa untuk pinggang yang kerap sakit semula?',
        a: 'Bina daya tahan perut, sisi badan dan pinggul dengan dead bug, side plank dari lutut dan hip hinge, sekurang-kurangnya dua hari seminggu.',
      },
      {
        q: 'Apa perlu dibuat dalam beberapa hari pertama?',
        a: 'Terus bergerak perlahan: berjalan sekejap, goyang lutut, pelvic tilt dan cat-camel, dalam julat yang selesa. Jangan berbaring terlalu lama.',
      },
      {
        q: 'Apa yang membantu jika pinggang sakit kerana lama duduk?',
        a: 'Jangan duduk terus-menerus. Setiap 30 hingga 45 minit, bangun berjalan, lentik ke belakang perlahan beberapa kali dan buat beberapa hip hinge, kemudian duduk dengan pinggang disokong.',
      },
      {
        q: 'Bila perlu berhenti?',
        a: 'Jika sakit tajam, menjalar ke kaki, atau lebih teruk pagi esoknya. Lenguh yang hilang dalam beberapa jam biasanya tidak mengapa.',
      },
    ],
    faqs: [
      {
        q: 'Perlu rehat atau bersenam bila sakit pinggang?',
        a: 'Bagi kebanyakan orang, bergerak perlahan-lahan lebih baik daripada berbaring. Jangan berbaring terlalu lama. Elakkan apa yang jelas menyakitkan dan teruskan yang lain.',
      },
      {
        q: 'Adakah sit-up bagus untuk sakit pinggang?',
        a: 'Bukan pilihan terbaik, kerana ia membengkokkan pinggang berulang kali. Dead bug dan side plank melatih otot yang sama dengan pinggang yang lebih stabil.',
      },
      {
        q: 'Boleh buat regangan pinggang setiap hari?',
        a: 'Boleh, asalkan perlahan dan pinggang terasa sama atau lebih lega selepasnya. Dua atau tiga sesi pendek sehari sudah cukup.',
      },
      {
        q: 'Berapa lama baru senaman sakit pinggang nampak kesan?',
        a: 'Sakit yang baru selalunya reda dalam beberapa minggu. Bagi yang kerap berulang, latihan kekuatan biasanya perlu beberapa minggu yang konsisten sebelum bezanya jelas.',
      },
      {
        q: 'Normalkah pinggang lenguh selepas bersenam?',
        a: 'Lenguh sedikit yang hilang dalam beberapa jam memang biasa. Jika sakitnya tajam, menjalar ke kaki atau lebih teruk pagi esoknya, kurangkan atau tinggalkan senaman itu.',
      },
      {
        q: 'Bagaimana jika sakit pinggang turun ke kaki?',
        a: 'Sakit yang turun ke kaki, terutamanya melepasi lutut atau disertai kebas atau rasa mencucuk, mungkin melibatkan saraf. Sesetengah senaman di sini mungkin tidak sesuai. Baca panduan senaman sciatica kami dan dapatkan penilaian.',
      },
      {
        q: 'Pergerakan apa yang perlu dielakkan?',
        a: 'Membongkok menyentuh jari kaki dengan lutut lurus, memusing badan terlalu dalam, dan melentik kuat ke belakang. Ketiga-tiganya paling membebankan pinggang yang sedang sakit.',
      },
    ],
    citations: [
      {
        claim: 'Bagi sakit pinggang yang melebihi tiga bulan, senaman mengurangkan sakit pada tahap yang dapat dirasai oleh pesakit.',
        source: 'Hayden et al. (2021), Cochrane Database of Systematic Reviews',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8477273/',
      },
      {
        claim: 'Bagi sakit pinggang yang baru, senaman khusus tidak banyak berbeza berbanding pilihan lain seperti kekal aktif.',
        source: 'Karlsson et al. (2020), Systematic Reviews',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7427286/',
      },
      {
        claim: 'Panduan UK menasihatkan pesakit sakit pinggang supaya kekal aktif dan mempertimbangkan program senaman berkumpulan semasa serangan.',
        source: 'National Institute for Health and Care Excellence (NICE), guideline NG59',
        url: 'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations',
      },
      {
        claim:
          'Kekal aktif dan elakkan berbaring terlalu lama. Sakit belakang bersama sakit dada, sukar kencing, kebas di sekitar kemaluan atau gejala di kedua-dua kaki memerlukan bantuan kecemasan.',
        source: 'NHS, Back pain',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
      {
        claim:
          'Orang dewasa patut membuat aktiviti menguatkan otot utama sekurang-kurangnya dua hari seminggu.',
        source: 'NHS, Physical activity guidelines for adults aged 19 to 64',
        url: 'https://www.nhs.uk/live-well/exercise/physical-activity-guidelines-for-adults-aged-19-to-64/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'sciatica-exercises',
    title: 'Senaman Sciatica: 7 Cara Legakan Sakit Saraf di Rumah',
    description:
      'Senaman sciatica ikut apa yang paling sakit: duduk, berdiri atau dalam punggung. Tujuh senaman langkah demi langkah, rutin di katil dan tanda berhenti.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sciatica',
    heroImage: {
      src: '/img/blog-sciatica-hero.webp',
      alt: 'Ilustrasi seorang pekerja pejabat bangun dari kerusi dengan tangan di pinggang, garis keemasan menunjukkan laluan sakit saraf sciatica ke sebelah kaki',
    },
    keyTakeaways: [
      {
        q: 'Bolehkah bersenam bila ada sciatica?',
        a: 'Kebanyakan orang boleh, dan bergerak perlahan-lahan lebih baik daripada berbaring sepanjang hari. Sciatica biasanya bertambah baik dalam beberapa minggu hingga beberapa bulan, bukan dalam satu sesi.',
      },
      {
        q: 'Regangan apa yang terbaik untuk sciatica?',
        a: 'Tiada satu yang sesuai untuk semua. Jika duduk paling sakit, cuba meniarap dan angkat dada. Jika berdiri paling sakit, cuba lutut ke dada. Jika sakit di dalam punggung, cuba regangan angka 4.',
      },
      {
        q: 'Senaman sciatica mana yang patut dimulakan dahulu?',
        a: 'Berjalan sekejap tetapi kerap, ditambah dua atau tiga pergerakan ringan seperti regangan angka 4, angkat punggung atau luncuran saraf sambil duduk. Tambah hanya selepas anda tahu bagaimana kaki anda bertindak balas.',
      },
      {
        q: 'Bagaimana tahu senaman memburukkan sciatica?',
        a: 'Jika sakit atau kebas turun lebih jauh ke kaki, atau esok pagi lebih teruk, hentikan senaman itu. Sakit yang naik semula ke punggung selalunya tanda baik.',
      },
      {
        q: 'Bila tidak patut bersenam sendiri?',
        a: 'Pergi ke jabatan kecemasan segera jika anda susah kencing, tidak dapat mengawal kencing atau berak, celah kangkang kebas, kedua-dua kaki sakit, lemah atau kebas, atau kaki semakin lemah. Jumpa doktor pada hari yang sama jika ada demam atau berat badan turun.',
      },
    ],
    faqs: [
      {
        q: 'Patutkah saya tahan sakit semasa regangan?',
        a: 'Tidak. Cukup sekadar rasa regangan ringan, bukan sakit tajam atau sakit yang menjalar. Memaksa regangan biasanya membuat saraf lebih terganggu.',
      },
      {
        q: 'Bolehkah regangkan hamstring jika ada sciatica?',
        a: 'Berhati-hati. Rasa tegang di belakang kaki boleh datang daripada saraf, bukan otot, dan regangan yang kuat boleh menambah sakit. Buat luncuran saraf dahulu, dan tunggu sehingga sakit kaki reda.',
      },
      {
        q: 'Boleh buat senaman sciatica di atas katil?',
        a: 'Boleh. Gelongsor tumit, goyang lutut dan angkat punggung sesuai dibuat di atas tilam yang keras sedikit. Tambah lutut ke dada hanya jika berdiri dan berjalan yang sakit. Ia sesuai untuk pagi yang kaku, dan untuk warga emas yang sukar turun ke lantai.',
      },
      {
        q: 'Adakah berjalan bagus untuk sciatica?',
        a: 'Biasanya ya. Jalan dekat di tanah rata mengekalkan pergerakan tanpa membebankan saraf terlalu lama. Jika berjalan yang menyebabkan kaki sakit dan duduk melegakannya, selang-selikan dengan rehat duduk.',
      },
      {
        q: 'Berapa kali sehari perlu buat senaman sciatica?',
        a: 'Dua kali sehari ialah permulaan yang baik, dengan berjalan sekejap di antaranya. Sedikit tetapi kerap biasanya lebih sesuai untuk saraf yang terganggu.',
      },
      {
        q: 'Cara cepat hilangkan sakit sciatica, ada tak?',
        a: 'Tiada cara segera yang boleh dijanjikan. Yang selalunya melegakan pada hari yang teruk ialah menukar posisi, berjalan sebentar, tuam suam di pinggang atau punggung, dan bertanya ahli farmasi tentang ubat tahan sakit yang sesuai.',
      },
      {
        q: 'Senaman apa yang perlu dielakkan?',
        a: 'Bergantung kepada punca. Jika slip disc, elakkan dahulu membongkok dan duduk lama. Jika saluran tulang belakang sempit, elakkan melentik ke belakang. Apa-apa yang menghantar sakit lebih jauh ke kaki patut dihentikan.',
      },
      {
        q: 'Berapa lama sebelum senaman sciatica berkesan?',
        a: 'Ramai yang rasa beza dalam beberapa minggu, bergantung kepada punca dan berapa lama ia sudah sakit. Jika tiada kemajuan langsung, penilaian lebih berguna daripada mengulang senaman yang sama.',
      },
    ],
    citations: [
      {
        claim:
          'Panduan UK menasihatkan pesakit sakit pinggang, dengan atau tanpa sciatica, supaya kekal aktif, dan program senaman berkumpulan boleh dipertimbangkan semasa serangan.',
        source: 'National Institute for Health and Care Excellence (NICE), guideline NG59',
        url: 'https://www.nice.org.uk/guidance/ng59/chapter/Recommendations',
      },
      {
        claim:
          'Sciatica biasanya bertambah baik dalam beberapa minggu hingga beberapa bulan. Mula bersenam ringan secepat mungkin dan elakkan duduk atau baring terlalu lama. Sciatica di kedua-dua belah, kebas di sekitar kemaluan atau dubur, atau tiba-tiba sukar mengawal kencing atau berak memerlukan bantuan kecemasan.',
        source: 'NHS, Sciatica',
        url: 'https://www.nhs.uk/conditions/sciatica/',
      },
      {
        claim:
          'Sakit yang beralih semula ke arah tulang belakang dengan pergerakan berulang berlaku pada kira-kira empat daripada sepuluh pesakit dan dikaitkan dengan pemulihan yang lebih baik.',
        source: 'May, Runge & Aina (2018), Musculoskeletal Science and Practice',
        url: 'https://pubmed.ncbi.nlm.nih.gov/30273918/',
      },
      {
        claim:
          'Bagi saluran tulang belakang yang sempit, gejala selalunya bertambah ketika berdiri atau berjalan dan lega apabila duduk atau condong ke depan.',
        source: 'MedlinePlus, Spinal stenosis',
        url: 'https://medlineplus.gov/ency/article/000441.htm',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'yoga-for-posture',
    title: 'Cara Betulkan Postur Badan dengan Yoga: 5 Posisi Mudah',
    description:
      'Cara betulkan postur badan dengan yoga: kenal pasti tabiat anda, lima posisi untuk bahu bongkok dan belakang kaku, rutin 10 minit dan hadnya.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'yoga-classes',
    heroImage: {
      src: '/img/beginner-yoga-mountain.webp',
      alt: 'Ilustrasi seorang wanita berdiri tegak dalam posisi gunung di atas tikar yoga dengan bahu yang santai',
    },
    keyTakeaways: [
      {
        q: 'Bolehkah yoga membetulkan postur badan?',
        a: 'Ia boleh membantu. Yoga membina kekuatan dan daya tahan untuk kekal tegak serta melonggarkan belakang atas yang kaku. Perubahannya sederhana dan mengambil masa beberapa bulan.',
      },
      {
        q: 'Posisi yoga apa yang sesuai untuk bahu bongkok?',
        a: 'Posisi rapatkan belikat dan belalang kecil menguatkan belakang atas, manakala cat-cow melonggarkannya.',
      },
      {
        q: 'Berapa kerap perlu dibuat?',
        a: 'Tiga kali seminggu, kira-kira sepuluh minit setiap kali, dengan rehat pendek merapatkan belikat semasa bekerja.',
      },
      {
        q: 'Boleh buat di pejabat?',
        a: 'Boleh. Rapatkan belikat dan posisi gunung versi duduk boleh dibuat di kerusi pejabat.',
      },
    ],
    faqs: [
      {
        q: 'Berapa lama baru postur nampak berubah dengan yoga?',
        a: 'Anda mungkin terasa lebih tegak sebaik sahaja selepas satu sesi, tetapi ia akan hilang. Perubahan yang kekal memerlukan latihan tetap beberapa bulan, kerana otot perlukan masa untuk membina daya tahan.',
      },
      {
        q: 'Bolehkah badan yang bongkok diluruskan semula?',
        a: 'Jika bongkok itu datang daripada tabiat dan otot yang lemah, yoga boleh membantu anda berdiri lebih tegak, tetapi perubahannya biasanya kecil. Jika badan tetap bongkok walaupun berbaring rata di lantai, dapatkan penilaian.',
      },
      {
        q: 'Perlukah tarik bahu ke belakang sepanjang hari?',
        a: 'Tidak. Menahannya terlalu kuat akan meletihkan leher dan belakang atas. Cukup sekadar tegak dan selesa, dan tukar posisi setiap setengah jam.',
      },
      {
        q: 'Yoga atau Pilates, mana lebih baik untuk postur?',
        a: 'Kedua-duanya boleh membantu. Pilates lebih menumpukan kawalan otot teras, manakala yoga melatih seluruh badan dan pernafasan. Yang paling berkesan ialah yang anda mampu buat secara tetap.',
      },
      {
        q: 'Bolehkah yoga membetulkan skoliosis?',
        a: 'Tidak, ia tidak mengubah lengkungan itu. Ia mungkin membantu kekuatan dan keselesaan. Penghidap skoliosis patut bertanya dahulu posisi mana yang sesuai dengan lengkungan mereka.',
      },
    ],
    citations: [
      {
        claim:
          'Bagi orang dewasa berumur 60 tahun ke atas dengan belakang atas yang bongkok, kelas yoga sejam, tiga hari seminggu selama 24 minggu, mengurangkan lengkungan sedikit pada satu ukuran, tanpa perubahan jelas pada ukuran lain.',
        source: 'Greendale et al. (2009), Journal of the American Geriatrics Society',
        url: 'https://doi.org/10.1111/j.1532-5415.2009.02391.x',
      },
      {
        claim: 'Belakang atas yang lebih bongkok tidak jelas berkait dengan sakit bahu.',
        source: 'Barrett et al. (2016), Manual Therapy',
        url: 'https://doi.org/10.1016/j.math.2016.07.008',
      },
      {
        claim:
          'Memecahkan tempoh duduk yang lama dengan kerap berdiri dan bergerak sekejap baik untuk kesihatan, termasuk bagi orang dewasa yang aktif.',
        source: 'Garber et al. (2011), American College of Sports Medicine position stand, Medicine & Science in Sports & Exercise',
        url: 'https://doi.org/10.1249/MSS.0b013e318213fefb',
      },
      {
        claim:
          'Orang yang mempunyai ketumpatan tulang rendah patut mengelakkan bengkokan tulang belakang ke depan yang melampau semasa yoga.',
        source: 'Lee et al. (2019), Mayo Clinic Proceedings',
        url: 'https://doi.org/10.1016/j.mayocp.2018.09.024',
      },
      {
        claim:
          'Senaman boleh mengurangkan bongkok belakang atas, dan latihan kekuatan mungkin lebih penting daripada regangan.',
        source: 'González-Gálvez, Gea-García and Marcos-Pardo (2019), PLoS One',
        url: 'https://doi.org/10.1371/journal.pone.0216180',
      },
      {
        claim:
          'Senaman kekuatan dan regangan mungkin membantu mengurangkan bahu bongkok dan bongkok belakang atas.',
        source: 'Sepehri et al. (2024), BMC Musculoskeletal Disorders',
        url: 'https://doi.org/10.1186/s12891-024-07224-4',
      },
      {
        claim:
          'Jumpa doktor jika bentuk belakang berubah atau sakit lebih teruk pada waktu malam. Gejala di kedua-dua kaki, hilang rasa di sekitar kemaluan atau perubahan kencing dan berak memerlukan bantuan kecemasan.',
        source: 'NHS, Back pain',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
      {
        claim:
          'Belakang atas yang semakin bongkok patut diperiksa doktor, sama ada pada orang dewasa atau kanak-kanak.',
        source: 'NHS, Kyphosis',
        url: 'https://www.nhs.uk/conditions/kyphosis/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'yoga-for-flexibility',
    title: 'Senaman Kelenturan dengan Yoga: 6 Posisi untuk Badan Kaku',
    description:
      'Senaman kelenturan untuk badan kaku: tiga ujian ringkas untuk cari bahagian ketat, enam posisi yoga yang sepadan, pelan 4 minggu dan punca badan masih keras.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'yoga-classes',
    heroImage: {
      src: '/img/beginner-yoga-seated-forward-bend.webp',
      alt: 'Ilustrasi seorang wanita duduk di atas tikar yoga dengan kaki lurus, menghulurkan tangan ke arah kaki dengan belakang yang lurus',
    },
    keyTakeaways: [
      {
        q: 'Adakah yoga menjadikan badan lebih lentur?',
        a: 'Biasanya ya, jika anda konsisten. Dengan dua atau tiga sesi pendek seminggu, beri masa kira-kira dua hingga tiga bulan.',
      },
      {
        q: 'Berapa lama perlu tahan satu posisi?',
        a: 'Kira-kira 30 saat, dua kali setiap sisi, supaya setiap bahagian yang ketat mendapat kira-kira seminit. Buat pada lebih banyak hari, bukan satu sesi yang panjang.',
      },
      {
        q: 'Posisi yoga apa sesuai untuk badan kaku?',
        a: 'Bongkok ke hadapan berkerusi, lunge rendah, silang kaki di kerusi, regangan sisi duduk dan posisi kanak-kanak. Setiap satu ada versi yang lebih mudah.',
      },
      {
        q: 'Boleh buat yoga kalau badan keras?',
        a: 'Boleh. Badan yang kaku ialah sebab untuk bermula, bukan sebab untuk menunggu. Bengkokkan lutut, guna kerusi dan berhenti pada tarikan yang ringan.',
      },
    ],
    faqs: [
      {
        q: 'Berapa kali seminggu perlu buat senaman kelenturan?',
        a: 'Sekurang-kurangnya dua hari seminggu. Mula dengan tiga, kemudian tambah kepada lima sesi pendek jika mahu kemajuan lebih cepat. Sesi pendek pada hari berlainan lebih berkesan daripada satu sesi panjang pada hujung minggu.',
      },
      {
        q: 'Lebih baik buat regangan waktu pagi atau malam?',
        a: 'Mana-mana yang anda boleh teruskan. Ramai orang berasa lebih kaku pada waktu pagi, jadi buat perlahan-lahan. Ramai yang lebih selesa pada waktu malam selepas seharian bergerak.',
      },
      {
        q: 'Sudah lewatkah untuk melenturkan badan selepas umur 50?',
        a: 'Tidak. Ia mungkin mengambil masa lebih lama, tetapi otot dan sendi masih bertindak balas kepada regangan yang kerap. Mula dengan versi kerusi, dan tambah latihan kekuatan serta imbangan.',
      },
      {
        q: 'Patutkah yoga terasa sakit jika ia berkesan?',
        a: 'Tidak. Tarikan yang stabil adalah betul. Sakit tajam, sendi tersepit, kebas atau semut-semut bermakna anda perlu keluar dari posisi itu. Lenguh sedikit esoknya adalah biasa bagi pemula.',
      },
      {
        q: 'Yoga atau regangan biasa, mana lebih baik?',
        a: 'Regangannya lebih kurang sama. Yoga menambah pernafasan, imbangan dan sedikit kekuatan, dan kelas memberi anda masa yang tetap. Regangan biasa lebih mudah dibuat di meja kerja.',
      },
    ],
    citations: [
      {
        claim:
          'Orang dewasa disyorkan membuat senaman kelenturan bagi setiap kumpulan otot utama, sejumlah 60 saat bagi setiap senaman, pada dua hari atau lebih seminggu.',
        source: 'Garber et al. (2011), American College of Sports Medicine position stand, Medicine & Science in Sports & Exercise',
        url: 'https://doi.org/10.1249/MSS.0b013e318213fefb',
      },
      {
        claim: 'Kelenturan dan imbangan atlet kolej lelaki bertambah baik selepas sepuluh minggu sesi yoga dua kali seminggu.',
        source: 'Polsgrove, Eggleston and Lockyer (2016), International Journal of Yoga',
        url: 'https://doi.org/10.4103/0973-6131.171710',
      },
      {
        claim: 'Jumlah masa regangan sepanjang minggu lebih penting untuk julat pergerakan berbanding lamanya satu sesi.',
        source: 'Thomas et al. (2018), International Journal of Sports Medicine',
        url: 'https://doi.org/10.1055/s-0044-101146',
      },
      {
        claim:
          'Wanita hamil, warga emas dan orang yang ada masalah kesihatan patut berbincang dengan penyedia penjagaan kesihatan tentang yoga, dan mungkin perlu mengubah atau mengelak sesetengah posisi.',
        source: 'National Center for Complementary and Integrative Health, Yoga: Effectiveness and Safety',
        url: 'https://www.nccih.nih.gov/health/yoga-effectiveness-and-safety',
      },
      {
        claim:
          'Orang yang mempunyai ketumpatan tulang rendah patut mengelakkan bengkokan tulang belakang ke depan yang melampau semasa yoga.',
        source: 'Lee et al. (2019), Mayo Clinic Proceedings',
        url: 'https://doi.org/10.1016/j.mayocp.2018.09.024',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'lower-back-pain-left-side',
    title: 'Sakit Pinggang Sebelah Kiri: Punca dan Bila Perlu Risau',
    description:
      'Sakit pinggang sebelah kiri selalunya otot atau sendi. Ketahui tiga cara membezakannya daripada buah pinggang, punca pada wanita dan lelaki, serta tanda bahaya.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/back-pain-left-hero.webp',
      alt: 'Ilustrasi seorang wanita dilihat dari belakang dengan tangan kiri menekan pinggang sebelah kiri, di mana terdapat cahaya keemasan',
    },
    keyTakeaways: [
      {
        q: 'Apakah punca sakit pinggang sebelah kiri?',
        a: 'Paling kerap otot tertarik, sendi yang terganggu atau cakera di sebelah kiri. Kurang kerap, ia datang dari buah pinggang, rahim atau ovari, atau organ lain.',
      },
      {
        q: 'Bagaimana tahu ia buah pinggang?',
        a: 'Sakit buah pinggang biasanya lebih tinggi, di bawah rusuk, dan selalunya tidak lega walaupun menukar posisi. Demam, loya, kencing pedih atau berdarah menguatkan lagi tanda itu. Jumpa doktor hari yang sama.',
      },
      {
        q: 'Adakah sakit pinggang sebelah kiri bahaya?',
        a: 'Biasanya tidak. Ia kecemasan jika celah kangkang kebas, sukar kencing, kedua-dua kaki lemah, sakit kuat mengejut hingga hendak pitam, atau haid lewat dengan sakit di sebelah bawah perut atau pendarahan.',
      },
      {
        q: 'Berapa lama ia akan reda?',
        a: 'Kebanyakan sakit pinggang biasa jauh lebih baik dalam beberapa minggu. Jika tiada perubahan selepas dua atau tiga minggu, atau kerap berulang di sebelah yang sama, dapatkan pemeriksaan.',
      },
    ],
    faqs: [
      {
        q: 'Kenapa pinggang kiri sakit bila bangun tidur?',
        a: 'Selalunya kerana kaku selepas lama dalam satu posisi, terutama jika kaki atas terpusing ke depan. Ia patut lega dalam setengah jam selepas bergerak. Cuba letak bantal di antara lutut. Jika kaku lebih lama daripada itu setiap pagi selama berbulan, tunjukkan kepada doktor.',
      },
      {
        q: 'Boleh ke duduk lama menyebabkan sakit sebelah sahaja?',
        a: 'Boleh. Ramai yang duduk tidak seimbang: bersandar pada satu sisi, silang kaki yang sama, atau ada dompet di bawah sebelah punggung. Tukar posisi selalu dan bangun setiap 30 minit.',
      },
      {
        q: 'Adakah angin atau sembelit menyebabkan sakit pinggang kiri?',
        a: 'Boleh menambah rasa sengal di bawah kiri, kerana bahagian akhir usus besar berada di situ. Ia patut lega selepas membuang air besar. Najis berdarah, tabiat berak berubah berminggu-minggu atau berat badan turun perlu diperiksa doktor.',
      },
      {
        q: 'Boleh tak urut bila sakit pinggang sebelah kiri?',
        a: 'Jika tiada tanda bahaya dan sakitnya memang dari otot, urutan ringan mungkin terasa lega. Jangan urut jika ada demam, masalah kencing, kebas di kaki, atau anda mungkin mengandung, sehingga doktor memeriksa puncanya.',
      },
      {
        q: 'Bolehkah kiropraktor membantu sakit pinggang sebelah?',
        a: 'Jika pemeriksaan menunjukkan ia datang dari sendi atau otot, jagaan secara tangan bersama senaman mungkin membantu anda bergerak dengan lebih selesa. Jika ia tidak nampak seperti masalah pinggang, kami akan beritahu dan merujuk anda kepada doktor.',
      },
    ],
    citations: [
      {
        claim:
          'Sakit batu karang biasanya bermula di sisi perut atau pinggang, boleh merebak ke celah kangkang dan datang serta hilang, kadangkala dengan loya atau demam.',
        source: 'NHS, Kidney stones',
        url: 'https://www.nhs.uk/conditions/kidney-stones/',
      },
      {
        claim: 'Jangkitan buah pinggang boleh menyebabkan demam, loya, sakit di pinggang atau sisi, dan sakit atau pedih ketika kencing.',
        source: 'NHS, Kidney infection',
        url: 'https://www.nhs.uk/conditions/kidney-infection/',
      },
      {
        claim:
          'Sakit belakang biasanya bertambah baik dalam beberapa minggu. Kebas di sekitar kemaluan, perubahan kencing atau berak, gejala di kedua-dua kaki atau sakit selepas kemalangan serius memerlukan bantuan kecemasan.',
        source: 'NHS, Back pain',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
      {
        claim:
          'Kehamilan luar rahim boleh menyebabkan sakit di satu sisi bawah perut dengan haid lewat, biasanya antara minggu ke-4 hingga ke-12.',
        source: 'NHS, Ectopic pregnancy',
        url: 'https://www.nhs.uk/conditions/ectopic-pregnancy/',
      },
      {
        claim:
          'Sakit perut atau belakang yang kuat secara mengejut dengan kulit pucat atau tidak sedarkan diri boleh jadi aneurisma aorta yang pecah.',
        source: 'NHS, Abdominal aortic aneurysm',
        url: 'https://www.nhs.uk/conditions/abdominal-aortic-aneurysm/',
      },
      {
        claim:
          'Sakit otot atau belakang lebih cenderung berubah dengan pergerakan. Sakit batu karang selalunya di bawah rusuk, datang bergelombang dan boleh disertai kencing berdarah.',
        source: 'Grady Health, Kidney Stone or Back Pain: How to Tell the Difference',
        url: 'https://www.gradyhealth.org/blog/kidney-stone-or-back-pain-how-to-tell-the-difference/',
      },
      {
        claim:
          'Sakit apendiks biasanya bermula di tengah perut, kemudian beralih ke bawah kanan dan semakin kuat.',
        source: 'NHS, Appendicitis',
        url: 'https://www.nhs.uk/conditions/appendicitis/',
      },
      {
        claim:
          'Sakit kuat mengejut di bahagian atas perut yang merebak ke belakang boleh jadi pankreatitis akut.',
        source: 'NHS, Acute pancreatitis',
        url: 'https://www.nhs.uk/conditions/acute-pancreatitis/',
      },
      {
        claim:
          'Kayap bermula dengan rasa mencucuk atau sakit pada kulit di sebelah badan, diikuti ruam beberapa hari kemudian.',
        source: 'NHS, Shingles',
        url: 'https://www.nhs.uk/conditions/shingles/',
      },
      {
        claim:
          'Endometriosis boleh menyebabkan senggugut teruk, serta sakit di bawah perut, belakang atau ketika hubungan kelamin.',
        source: 'NHS, Endometriosis',
        url: 'https://www.nhs.uk/conditions/endometriosis/',
      },
      {
        claim:
          'Sakit buah zakar yang kuat dan mengejut, atau yang disertai loya, muntah atau sakit perut, memerlukan jabatan kecemasan.',
        source: 'NHS, Testicle pain',
        url: 'https://www.nhs.uk/symptoms/testicle-pain/',
      },
      {
        claim:
          'Sakit batu hempedu boleh terasa di bawah rusuk kanan dan berlarutan beberapa jam.',
        source: 'NHS, Gallstones',
        url: 'https://www.nhs.uk/conditions/gallstones/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'ankle-sprain-recovery',
    title: 'Kaki Terseliuh: Berapa Lama Sembuh dan Apa Perlu Dibuat',
    description:
      'Kaki terseliuh dan bengkak? Ketahui tanda patah, apa perlu dibuat 3 hari pertama, berapa lama nak sembuh ikut tahap, dan bila boleh berlari semula.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'sports-injury-rehabilitation',
    heroImage: {
      src: '/img/ankle-sprain-elevate.webp',
      alt: 'Ilustrasi seorang wanita berehat di sofa dengan buku lali berbalut ditinggikan di atas bantal di bawah pek ais',
    },
    keyTakeaways: [
      {
        q: 'Berapa lama kaki terseliuh nak sembuh?',
        a: 'Kira-kira satu hingga tiga minggu jika ringan, tiga hingga enam minggu jika ligamen koyak sebahagian, dan sekitar tiga bulan jika koyak penuh. Terseliuh tinggi (high ankle sprain, iaitu ligamen di atas buku lali) mengambil masa lebih lama.',
      },
      {
        q: 'Bagaimana tahu kaki tidak patah?',
        a: 'Jika boleh berjalan empat langkah dan tulang di buku lali serta tengah kaki tidak sakit bila ditekan, kemungkinan patah adalah rendah. Jika tidak, buat X-ray pada hari yang sama. Jika buku lali berubah bentuk, atau kaki kebas atau sejuk, pergi ke jabatan kecemasan.',
      },
      {
        q: 'Perlukah berehat sepenuhnya?',
        a: 'Sekejap sahaja. Lindungi dua atau tiga hari, kemudian mula berjalan setakat yang selesa. Buku lali yang digerakkan awal biasanya kurang kaku.',
      },
      {
        q: 'Apakah senaman paling penting selepas terseliuh?',
        a: 'Latihan imbangan. Berdiri atas kaki yang sakit 30 saat beberapa kali sehari membantu mengurangkan risiko terseliuh lagi.',
      },
    ],
    faqs: [
      {
        q: 'Boleh tak berjalan bila kaki terseliuh?',
        a: 'Boleh, setelah dipastikan tidak patah dan anda tidak terlalu terhincut. Langkah pendek yang normal lebih baik daripada melompat sebelah kaki atau mengheret kaki. Kurangkan jika malam itu bengkaknya jelas bertambah.',
      },
      {
        q: 'Boleh ke urut kaki yang terseliuh?',
        a: 'Jangan dalam beberapa hari pertama. Urutan kuat pada kaki yang baru terseliuh boleh menambah bengkak dan sakit, dan boleh mengalihkan tulang jika ia patah. Urutan ringan pada betis kemudian hari tidak mengapa.',
      },
      {
        q: 'Kaki terseliuh tuam panas atau sejuk?',
        a: 'Tuam sejuk untuk dua atau tiga hari pertama, beralas kain, sehingga 20 minit setiap kali. Tuam panas lebih sesuai kemudian, bila bengkak sudah surut dan yang tinggal hanya rasa kaku.',
      },
      {
        q: 'Kenapa kaki masih bengkak selepas sebulan?',
        a: 'Bengkak sedikit pada waktu petang memang biasa untuk beberapa minggu. Jika ia tidak beransur surut, atau buku lali sakit dan longlai, dapatkan pemeriksaan. Mungkin perlu lebih banyak latihan kekuatan, atau imbasan.',
      },
      {
        q: 'Perlukah MRI untuk kaki terseliuh?',
        a: 'Biasanya tidak. MRI lebih berguna jika disyaki terseliuh tinggi, atau masih sakit selepas enam hingga lapan minggu pemulihan yang baik.',
      },
      {
        q: 'Kenapa kaki yang sama asyik terseliuh?',
        a: 'Selepas terseliuh, buku lali lambat mengesan bahawa ia sedang senget dan otot lambat bertindak. Tanpa latihan imbangan, masalah ini boleh berpanjangan. Selalunya ia masih boleh dilatih walaupun sudah bertahun.',
      },
    ],
    citations: [
      {
        claim:
          'Terseliuh buku lali dibahagi kepada tahap 1 hingga 3. Pemulihan boleh mengambil dua minggu bagi yang ringan dan sehingga 6 hingga 12 minggu bagi yang lebih teruk, dengan memijak awal diikuti latihan pergerakan, kekuatan dan imbangan. MRI dipertimbangkan jika disyaki terseliuh tinggi atau gejala melebihi 6 hingga 8 minggu.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Sprained Ankle',
        url: 'https://www.orthoinfo.org/en/diseases--conditions/sprained-ankle/',
      },
      {
        claim: 'Tahap 1 biasanya mengambil 1 hingga 3 minggu, tahap 2 antara 3 hingga 6 minggu, dan tahap 3 sehingga beberapa bulan.',
        source: 'Harvard Health Publishing, Recovering from an ankle sprain',
        url: 'https://www.harvardhealth.org/pain/recovering-from-an-ankle-sprain',
      },
      {
        claim:
          'Beberapa hari pertama: lindungi, rehat, tuam ais, balut dan tinggikan, serta elakkan haba, alkohol dan urutan. Gerakkan sendi sebaik sahaja sakit mengizinkan.',
        source: 'NHS, Sprains and strains',
        url: 'https://www.nhs.uk/conditions/sprains-and-strains/',
      },
      {
        claim:
          'Peraturan buku lali Ottawa, yang memeriksa sakit pada tulang dan keupayaan berjalan empat langkah, jarang terlepas keretakan di buku lali dan tengah kaki.',
        source: 'Bachmann et al. (2003), BMJ',
        url: 'https://doi.org/10.1136/bmj.326.7386.417',
      },
      {
        claim: 'Pelindung atau pita bersama program senaman disyorkan selepas kecederaan ligamen, berbanding mengunci sendi terlalu lama.',
        source: 'Vuurberg et al. (2018), British Journal of Sports Medicine',
        url: 'https://doi.org/10.1136/bjsports-2017-098106',
      },
      {
        claim:
          'Terseliuh tinggi mengambil masa kira-kira enam minggu hingga enam bulan untuk pulih, dan ramai perlu mengehadkan berat pada kaki buat sementara pada mulanya.',
        source: 'Hospital for Special Surgery, High Ankle Sprain',
        url: 'https://www.hss.edu/health-library/conditions-and-treatments/high-ankle-sprain',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'quad-stretches',
    title: 'Senaman Regangan Peha Depan: 4 Cara Mengikut Keadaan Anda',
    description:
      'Empat senaman regangan peha depan: berdiri, baring mengiring, guna tuala dan separuh melutut. Ketahui siapa sesuai, berapa lama tahan dan silap biasa.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'knee-pain',
    heroImage: {
      src: '/img/quad-stretch-standing.webp',
      alt: 'Ilustrasi seorang wanita berpaut pada kerusi untuk imbangan sambil menarik sebelah tumit ke arah punggung untuk meregangkan peha depan',
    },
    keyTakeaways: [
      {
        q: 'Bagaimana cara regangkan peha depan dengan betul?',
        a: 'Berdiri tegak sambil berpaut, tarik sebelah tumit ke arah punggung, rapatkan lutut dan tarik pinggul ke dalam. Rasanya di peha depan, bukan di pinggang atau lutut.',
      },
      {
        q: 'Berapa lama perlu tahan?',
        a: 'Tahan 30 hingga 60 saat, dua atau tiga kali setiap kaki, empat atau lima hari seminggu.',
      },
      {
        q: 'Bagaimana jika tangan tidak sampai ke kaki?',
        a: 'Meniarap dan lilit tali pinggang atau tuala pada buku lali, kemudian tarik perlahan. Lutut hanya bengkok setakat yang selesa.',
      },
      {
        q: 'Adakah regangan peha membantu sakit lutut?',
        a: 'Ia boleh melegakan bahagian depan lutut jika peha ketat. Gabungkan dengan latihan kekuatan, jangan bergantung pada regangan sahaja.',
      },
    ],
    faqs: [
      {
        q: 'Kenapa peha masih ketat walaupun selalu diregangkan?',
        a: 'Selalunya kerana pinggul tidak ditarik ke dalam, jadi otot tidak benar-benar memanjang. Jika masih ketat, mungkin peha terlalu letih atau belum cukup kuat untuk aktiviti anda.',
      },
      {
        q: 'Patutkah lutut terasa sakit semasa regangan?',
        a: 'Tidak. Tarikan ringan di atas tempurung lutut tidak mengapa, tetapi sakit atau tekanan di dalam sendi bermakna lutut terlalu bengkok. Longgarkan atau guna cara tuala.',
      },
      {
        q: 'Foam roller atau regangan, mana lebih baik untuk peha?',
        a: 'Menggulung peha boleh membuatkan ia rasa longgar seketika, dan ada orang lebih selesa dengannya. Pilih yang anda akan terus buat.',
      },
      {
        q: 'Boleh regangkan peha yang tertarik ototnya?',
        a: 'Bukan dalam beberapa hari pertama. Biar sakit reda, teruskan berjalan setakat yang selesa, dan mula dengan bengkokan sangat ringan bila naik tangga sudah lebih mudah. Tarikan kuat terlalu awal boleh mengganggu otot yang sedang pulih.',
      },
      {
        q: 'Selamatkah regangan ini selepas pembedahan ganti lutut?',
        a: 'Ikut pelan pakar bedah atau ahli fisioterapi anda. Membengkokkan lutut memang sebahagian daripada pemulihan, tetapi sejauh mana dan bila bergantung kepada pembedahan anda. Jadi tanya mereka dahulu sebelum menambah regangan daripada laman web.',
      },
    ],
    citations: [
      {
        claim:
          'Regangan kuadriseps berdiri ditahan 30 hingga 60 saat, diulang dua hingga tiga kali, empat hingga lima hari seminggu, tanpa melentikkan atau memusingkan belakang.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Knee Conditioning Program',
        url: 'https://www.orthoinfo.org/en/recovery/knee-conditioning-program/',
      },
      {
        claim:
          'Dalam regangan kuadriseps berdiri, kedua-dua lutut dirapatkan dan lutut yang bengkok menghala terus ke lantai, bukan ke tepi. Regangan ini juga boleh dibuat secara mengiring atau meniarap.',
        source: 'MyHealth Alberta, Quadricep Muscle Strain: Rehab Exercises',
        url: 'https://myhealth.alberta.ca/Health/aftercareinformation/pages/conditions.aspx?hwid=bo1537',
      },
      {
        claim: 'Regangan sebelum atau selepas bersenam hampir tidak memberi kesan kepada lenguh otot pada hari-hari berikutnya.',
        source: 'Herbert, de Noronha and Kamper (2011), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD004577.pub3',
      },
      {
        claim:
          'Sakit berdenyut dan bengkak pada sebelah betis atau paha, dengan kulit merah atau lebih gelap, boleh jadi trombosis vena dalam. Jika disertai sesak nafas atau sakit dada, ia kecemasan.',
        source: 'NHS, DVT (deep vein thrombosis)',
        url: 'https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/',
      },
      {
        claim:
          'Tendon kuadriseps yang koyak boleh menyebabkan bunyi "pop", lekuk di atas tempurung lutut, lutut lemah dan tidak boleh diluruskan.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Quadriceps Tendon Tear',
        url: 'https://www.orthoinfo.org/bodypart/kneelower-leg/quadriceps-tendon-tear/',
      },
      {
        claim:
          'Selepas peha terhentak, sakit teruk dan kebas boleh bermakna tekanan berbahaya di dalam otot, iaitu satu kecemasan.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Muscle Contusion (Bruise)',
        url: 'https://www.orthoinfo.org/diseases--conditions/sports-injuries/muscle-contusion-bruise/',
      },
      {
        claim:
          'Untuk sakit di sekitar tempurung lutut, senaman yang menguatkan dan meregangkan kuadriseps disyorkan.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Patellofemoral Pain Syndrome',
        url: 'https://www.orthoinfo.org/bodypart/kneelower-leg/patellofemoral-pain-syndrome/',
      },
      {
        claim:
          'Pada remaja yang sedang membesar, kuadriseps menarik kawasan tumbesaran di bawah tempurung lutut sehingga ia sakit dan bengkak.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Osgood-Schlatter Disease (Knee Pain)',
        url: 'https://www.orthoinfo.org/bodypart/kneelower-leg/osgood-schlatter-disease-knee-pain/',
      },
    ],
    draft: false,
  },
  {
    // Published 1 January 2027; review pending.
    slug: 'plantar-fasciitis-exercises',
    title: 'Senaman Plantar Fasciitis: 5 Cara Legakan Sakit Tumit',
    description:
      'Senaman plantar fasciitis di rumah mengikut turutan: regangan tapak kaki, betis dan angkat tumit, berapa kerap, serta berapa banyak sakit yang masih OK.',
    datePublished: '2027-01-01',
    author: 'Persistence Chiropractic Care',
    linksTo: 'plantar-fasciitis',
    heroImage: {
      src: '/img/pf-ex-fascia-stretch.webp',
      alt: 'Ilustrasi seorang wanita duduk di kerusi kayu menarik jari sebelah kaki ke belakang untuk meregangkan tapak kaki, dengan cahaya keemasan di sekitar tumit',
    },
    keyTakeaways: [
      {
        q: 'Apakah senaman terbaik untuk plantar fasciitis?',
        a: 'Regangan tapak kaki, regangan betis di dinding dan angkat tumit perlahan-lahan. Regangan melegakan waktu pagi, manakala angkat tumit membantu betis dan kaki menanggung lebih beban.',
      },
      {
        q: 'Berapa kerap perlu dibuat?',
        a: 'Regangan setiap hari, dengan regangan tapak kaki sebelum langkah pertama. Angkat tumit selang sehari supaya tumit ada sehari untuk pulih.',
      },
      {
        q: 'Bagaimana tahu saya buat terlalu banyak?',
        a: 'Lihat langkah pertama pagi esok. Jika sama atau lebih baik, jumlahnya sesuai. Jika jelas lebih sakit, kurangkan beberapa hari.',
      },
      {
        q: 'Berapa lama baru nampak kesan senaman ini?',
        a: 'Waktu pagi mungkin lebih selesa dalam beberapa minggu. Pulih sepenuhnya biasanya mengambil masa berbulan, jadi rutin yang boleh diteruskan lebih penting daripada yang berat.',
      },
    ],
    faqs: [
      {
        q: 'Bolehkah senaman sakit tumit dibuat di atas katil?',
        a: 'Boleh, dan ia tabiat yang baik. Sebelum bangun, tarik jari kaki ke belakang dengan tangan atau tuala, tahan 20 saat dan ulang tiga kali. Dua minit sahaja, dan langkah pertama selalunya kurang mencucuk.',
      },
      {
        q: 'Adakah berjalan bagus untuk plantar fasciitis?',
        a: 'Berjalan sekejap dengan kasut berkusyen biasanya tidak mengapa. Berjalan jauh di lantai keras boleh memburukkan keadaan. Jika pagi esoknya lebih sakit, pecahkan kepada dua sesi pendek.',
      },
      {
        q: 'Boleh tak urut tapak kaki yang sakit?',
        a: 'Boleh. Menggulingkan tapak kaki di atas bola atau botol sejuk beberapa minit pada hujung hari mungkin terasa selesa. Tekan perlahan sahaja dan jangan tekan kuat pada titik yang paling sakit.',
      },
      {
        q: 'Senaman apa yang perlu dielakkan?',
        a: 'Buat masa ini, elakkan melompat, lompat tali, lari pecut dan senaman berkaki ayam di lantai keras. Tangguhkan juga angkat tumit sebelah kaki jika ia membuatkan anda terhincut-hincut esoknya.',
      },
      {
        q: 'Perlukah regangkan kedua-dua kaki jika sebelah sahaja sakit?',
        a: 'Elok buat kedua-duanya. Ia hanya tambah seminit, dan betis biasanya ketat di kedua-dua belah. Angkat tumit pun mula dengan dua kaki.',
      },
    ],
    citations: [
      {
        claim:
          'Regangan betis dan plantar fascia ialah cara utama melegakan sakit ini. Regangan plantar fascia paling sesuai dibuat waktu pagi sebelum berdiri atau berjalan, dan splint malam serta pelapik tumit berkusyen boleh membantu. Lebih 90% orang bertambah baik dalam 10 bulan selepas memulakan langkah mudah.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Plantar Fasciitis and Bone Spurs',
        url: 'https://www.orthoinfo.org/en/diseases--conditions/plantar-fasciitis-and-bone-spurs/',
      },
      {
        claim:
          'Program di rumah merangkumi regangan plantar fascia sambil duduk dan regangan betis di dinding selama 20 saat sebanyak tiga kali, menggenggam tuala 10 hingga 15 kali, dan dua set 10 kali angkat tumit perlahan.',
        source: 'American Physical Therapy Association, ChoosePT, Six Exercises for Plantar Fasciitis and Heel Pain',
        url: 'https://www.choosept.com/health-tips/six-exercises-plantar-fasciitis-heel-pain',
      },
      {
        claim:
          'Dengan pelapik kasut bagi kedua-dua kumpulan, angkat tumit sebelah kaki dengan tuala di bawah jari kaki, selang sehari, memberi hasil lebih baik pada bulan ketiga berbanding regangan harian. Pada bulan pertama, keenam dan kedua belas, tiada perbezaan.',
        source: 'Rathleff et al. (2015), Scandinavian Journal of Medicine & Science in Sports',
        url: 'https://doi.org/10.1111/sms.12313',
      },
      {
        claim:
          'Penghidap plantar fasciitis dinasihatkan tidak berkaki ayam di permukaan keras atau memakai selipar jepun dan selipar tanpa belakang, dan berjumpa doktor jika menghidap diabetes, kebas atau hilang rasa.',
        source: 'NHS, Plantar fasciitis',
        url: 'https://www.nhs.uk/conditions/plantar-fasciitis/',
      },
      {
        claim:
          'Bantuan segera diperlukan jika tumit sangat sakit selepas kecederaan, sakit bermula dengan bunyi "pop", bentuk kaki berubah, atau anda tidak boleh berjalan.',
        source: 'NHS, Heel pain',
        url: 'https://www.nhs.uk/symptoms/foot-pain/heel-pain/',
      },
      {
        claim:
          'Selepas lapan minggu, orang yang membuat regangan plantar fascia kurang sakit pada langkah pertama berbanding yang membuat regangan tendon Achilles.',
        source: 'DiGiovanni et al. (2003), The Journal of Bone and Joint Surgery',
        url: 'https://doi.org/10.2106/00004623-200307000-00013',
      },
    ],
    draft: false,
  },
  {
      // Malay edition of pc075 (2026-12-05). KEYWORD: "senaman yoga", 90/mo (Ubersuggest, locId
      // 2458), framed for pemula. The ms yoga-classes page targets "kelas yoga", so this post is
      // the pose guide and links to the class page once, from the first-class section.
      // SERP: image packs and short videos dominate; Hello Doktor is a benefits listicle with one
      // pose, Harian Metro gives tips with no poses. No page has a timed sequence, safety notes
      // or a chair option. Local additions: practising in a hot flat or condo (fan, water, time
      // of day, non-slip mat on tiles); what to wear, including covered options (loose long
      // pants, a longer top, a sports tudung or one pinned so it stays off the face in forward
      // folds), phrased as preference, no religious rulings; and a note that the routine works at
      // home if a mixed group class is not comfortable, pointing to the confirmed private one to
      // one sessions. First-class section uses confirmed facts only (OPEN-ITEMS 11): no class
      // length, no instructor, no prices.
      slug: 'beginner-yoga-poses',
      title: 'Senaman Yoga untuk Pemula: 8 Posisi dan Kelas Pertama',
      description:
        'Senaman yoga untuk pemula: 8 posisi dengan versi kerusi yang lebih mudah, rutin 15 minit, posisi yang perlu dielak dan kelas yoga pertama di Cheras.',
      datePublished: '2026-12-05',
      author: 'Persistence Chiropractic Care',
      linksTo: 'yoga-classes',
      heroImage: {
        src: '/img/yoga-class-side-angle.webp',
        alt: 'Pelajar dalam kedudukan lunge lebar dengan satu tangan mencapai ke atas kepala, masing-masing di sebelah kerusi lipat, semasa kelas yoga di Persistence Chiropractic Care, Cheras, Kuala Lumpur',
      },
      keyTakeaways: [
        {
          q: 'Apakah senaman yoga yang terbaik untuk pemula?',
          a: 'Posisi gunung, regangan sisi duduk, bongkok ke hadapan dengan sokongan kerusi, warrior 2, cat-cow, bongkok ke hadapan sambil duduk, posisi kanak-kanak dan rehat berbaring. Setiap satu ada versi lebih mudah dengan kerusi atau kusyen.',
        },
        {
          q: 'Berapa lama pemula patut buat senaman yoga?',
          a: 'Sepuluh hingga lima belas minit, dua atau tiga kali seminggu, ialah permulaan yang baik. Rutin pendek yang tetap biasanya lebih mudah diteruskan daripada satu sesi panjang sekali-sekala.',
        },
        {
          q: 'Perlukah badan lentur untuk mula beryoga?',
          a: 'Tidak. Kelenturan biasanya datang dengan latihan. Bengkokkan lutut, guna kerusi atau kusyen, dan pergi setakat rasa regangan yang selesa.',
        },
        {
          q: 'Posisi yoga mana yang patut dielak oleh pemula?',
          a: 'Apa-apa yang menyebabkan sakit tajam, lentikan belakang yang dalam, dan menahan berat lama-lama pada pergelangan tangan atau lutut yang sakit. Jika ada darah tinggi, elak posisi kepala ke bawah; selepas trimester pertama kehamilan, berehat secara mengiring, bukan telentang.',
        },
        {
          q: 'Apa yang berlaku dalam kelas yoga pertama?',
          a: 'Di klinik kami, kumpulan kecil pada petang Sabtu, dengan kerusi disediakan. Beritahu pengajar tentang apa-apa sakit atau keadaan kesihatan sebelum mula, dan minta versi lebih mudah untuk mana-mana posisi.',
        },
      ],
      faqs: [
        {
          q: 'Jenis yoga apa yang terbaik untuk pemula?',
          a: 'Gaya yang lebih perlahan dan lembut seperti hatha, gentle yoga atau chair yoga, di mana setiap posisi diterangkan dan ada masa untuk berehat. Hot yoga atau kelas yang pantas lebih baik ditunggu sehingga anda biasa dengan posisi asas.',
        },
        {
          q: 'Berapa cepat pemula boleh menambah senaman yoga?',
          a: 'Perlahan-lahan. Kekalkan rutin pendek yang sama selama dua atau tiga minggu, kemudian tambah seminit dua, tahan posisi untuk beberapa nafas lagi, atau cuba satu kelas. Pada awalnya, beri satu hari rehat antara sesi, dan gunakannya untuk berjalan kaki.',
        },
        {
          q: 'Apa yang patut saya pakai ke kelas yoga pertama?',
          a: 'Pakaian selesa yang boleh diregang, seperti seluar trek atau legging dengan baju-T, atau seluar panjang yang longgar dengan baju labuh jika itu lebih selesa. Yoga biasanya dibuat berkaki ayam. Dalam cuaca panas Malaysia, kain yang ringan dan sebotol air membantu.',
        },
        {
          q: 'Bolehkah saya buat senaman yoga sambil bertudung?',
          a: 'Boleh. Ramai memilih tudung sukan, atau tudung biasa yang dipin kemas supaya kain tidak jatuh ke muka semasa bongkok ke hadapan atau posisi kanak-kanak. Kain yang ringan dan menyerap peluh lebih selesa, terutama dalam bilik yang panas.',
        },
        {
          q: 'Bolehkah saya buat yoga jika sakit belakang?',
          a: 'Selalunya boleh, dengan posisi yang lembut dan julat pergerakan yang lebih kecil. Berhenti jika sakit merebak ke kaki atau datang bersama kebas atau lemah, dan dapatkan pemeriksaan dahulu jika ia bermula selepas jatuh atau semakin teruk.',
        },
        {
          q: 'Bolehkah saya makan sebelum yoga?',
          a: 'Snek ringan sejam dua sebelum itu tidak mengapa. Makan berat sejurus sebelum berlatih mungkin membuat posisi bongkok ke hadapan atau pulasan badan tidak selesa, jadi beri sedikit masa selepas makan tengah hari yang besar.',
        },
        {
          q: 'Bolehkah saya buat senaman yoga di rumah jika kelas bercampur tidak selesa?',
          a: 'Boleh. Rutin 15 minit dalam artikel ini boleh dibuat sepenuhnya di rumah. Pilih waktu pagi atau malam yang lebih sejuk, pasang kipas, letak air berdekatan dan guna tikar tidak licin di atas lantai jubin. Klinik kami juga ada sesi yoga peribadi satu dengan satu secara temu janji.',
        },
      ],
      citations: [
        {
          claim:
            'Orang dewasa patut melakukan aktiviti menguatkan otot pada intensiti sederhana atau lebih yang melibatkan semua kumpulan otot utama, pada dua hari atau lebih seminggu.',
          source:
            'Bull et al. (2020), World Health Organization 2020 guidelines on physical activity and sedentary behaviour, British Journal of Sports Medicine',
          url: 'https://doi.org/10.1136/bjsports-2020-102955',
        },
        {
          claim:
            'Pertubuhan Kesihatan Sedunia mengesyorkan orang dewasa berumur 65 tahun ke atas melakukan aktiviti fizikal pelbagai komponen yang menekankan keseimbangan berfungsi dan latihan kekuatan pada tiga hari atau lebih seminggu.',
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
      // Malay edition of pc062 (2026-12-05). Targets "senaman sakit lutut" (110/mo, Ubersuggest
      // MY, locId 2458). The bare head term "sakit lutut" is left for the knee pain
      // condition page (pc064, built 2026-12-09, which this edition now links to). The SERP is Klinik Tuah (squats and lunges, hard going for a
      // painful knee), PhysioGo, Hello Doktor and a lot of TikTok and Facebook video; nobody tiers
      // the exercises by where or how much the knee hurts, and nobody covers prayer positions
      // inside an exercise page. Local additions: a section on sujud, duduk tahiyat and sitting
      // bersila (practical only, no religious ruling: it says praying seated on a chair is a
      // common allowance and to ask an ustaz if unsure), plus walk-up flats and shophouses in the
      // squatting section. The map is the localized <KneePainMap locale="ms" />; exercise names
      // match its COPY.ms. AI illustrations, so no alt carries the Cheras modifier. No research
      // narration, per AGENTS.md.
      slug: 'knee-pain-exercises',
      title: 'Senaman Sakit Lutut: Ikut di Mana Lutut Anda Sakit',
      description:
        'Senaman sakit lutut ikut di mana lutut sakit: tanda bahaya, senaman ringan dan menguatkan, mencangkung, sujud dan bersila, dan bila perlu diperiksa.',
      datePublished: '2026-12-05',
      author: 'Persistence Chiropractic Care',
      linksTo: 'knee-pain',
      heroImage: {
        src: '/img/knee-ex-hero.webp',
        alt: 'Ilustrasi seorang wanita duduk di atas kerusi kayu sambil memegang lututnya, dengan cahaya keemasan lembut di depan lutut tempat ia sakit',
      },
      keyTakeaways: [
        {
          q: 'Adakah senaman sakit lutut membantu?',
          a: 'Bagi kebanyakan sakit lutut harian, ya. Biarkan lutut terus bergerak dan kuatkan otot di sekelilingnya, dan sakit biasanya berkurang serta naik tangga dan berjalan menjadi lebih mudah, selepas tanda bahaya disemak.',
        },
        {
          q: 'Apakah senaman sakit lutut yang terbaik?',
          a: 'Mula dengan yang ringan seperti ketatkan otot paha, angkat kaki lurus dan duduk ke berdiri, kemudian naik ke naik anak tangga, clamshell untuk pinggul dan angkat tumit. Mana yang patut diutamakan bergantung kepada bahagian lutut yang sakit.',
        },
        {
          q: 'Berapa banyak sakit yang OK semasa bersenam dengan lutut yang sakit?',
          a: 'Sehingga lebih kurang 5 daripada 10 semasa senaman biasanya boleh diterima, asalkan lutut tidak lebih teruk pada pagi esoknya. Jika lebih tinggi, kurangkan ulangan, perlahankan atau kecilkan julat pergerakan.',
        },
        {
          q: 'Berapa kerap perlu buat senaman sakit lutut?',
          a: 'Senaman ringan setiap hari, senaman menguatkan tiga hari seminggu dengan sehari rehat di antaranya, dan berjalan kebanyakan hari. Beri masa lebih kurang enam minggu sebelum menilai sejauh mana ia membantu.',
        },
        {
          q: 'Bila sakit lutut perlu diperiksa sebelum bersenam?',
          a: 'Pergi ke jabatan kecemasan jika lutut panas, merah dan bengkak bersama demam, atau anda tidak boleh memijak atau lutut nampak berubah bentuk selepas cedera. Dapatkan penilaian dulu jika lutut cepat membengkak selepas terpulas, atau tersangkut atau tiba-tiba lembik. Jumpa doktor pada hari yang sama jika betis bengkak, panas atau sakit bila disentuh, dan pergi ke jabatan kecemasan jika anda juga sesak nafas atau sakit dada.',
        },
      ],
      faqs: [
        {
          q: 'Senaman apa yang perlu dielakkan jika sakit lutut?',
          a: 'Elakkan apa sahaja yang menaikkan sakit melebihi lebih kurang 5 daripada 10 atau membuat lutut lebih teruk pada esok hari. Bagi ramai orang, itu bermakna mencangkung dalam, melutut, melompat dan banyak naik tangga pada mulanya. Kebanyakannya boleh dibuat semula sedikit demi sedikit apabila lutut makin kuat.',
        },
        {
          q: 'Adakah berjalan baik untuk sakit lutut?',
          a: 'Biasanya, ya. Berjalan di tanah rata membuat lutut terus bergerak dan membantu otot di sekelilingnya. Mula dengan 10 hingga 15 minit, pakai kasut yang menyokong, dan tambah perlahan-lahan. Tunggu dulu untuk bukit yang curam dan tangga yang panjang sehingga lutut terasa lebih kuat.',
        },
        {
          q: 'Boleh mencangkung jika lutut sakit?',
          a: 'Selalunya boleh, dalam had tertentu. Mencangkung ke kerusi, turun setakat yang selesa dan biar lutut sehala dengan jari kaki. Tambah kedalaman dalam beberapa minggu, tidak perlu berhenti mencangkung langsung.',
        },
        {
          q: 'Sakit lutut perlu tuam panas atau ais?',
          a: 'Ais yang dibalut dengan kain selama 10 hingga 15 minit mungkin membantu lutut yang baru bengkak atau sakit selepas aktiviti. Tuam panas mungkin lebih sesuai untuk lutut yang sudah lama kaku, terutamanya sebelum bersenam. Guna yang mana terasa lebih selesa, dan jangan sesekali letak terus pada kulit.',
        },
        {
          q: 'Boleh buat senaman lutut jika ada osteoartritis?',
          a: 'Boleh, dan senaman ialah salah satu cara utama menjaga lutut yang ada osteoartritis. Mula dengan senaman ringan, jangkakan sedikit lebih lenguh dalam minggu pertama atau kedua, dan tambah perlahan-lahan. Jika sendi panas dan bengkak, biarkan ia reda dulu dan dapatkan nasihat.',
        },
        {
          q: 'Bagaimana hendak sujud jika lutut sakit?',
          a: 'Turun perlahan-lahan, satu lutut pada satu masa, dengan tangan menyokong di lantai atau berpaut pada dinding. Sejadah yang lebih tebal di bawah lutut boleh mengurangkan tekanan. Ramai orang yang sakit lutut solat sambil duduk di atas kerusi. Jika anda kurang yakin, tanyalah ustaz anda.',
        },
        {
          q: 'Saya tinggal di rumah pangsa tanpa lif. Bagaimana naik turun tangga dengan lutut yang sakit?',
          a: 'Pegang pemegang tangga dan naik satu anak tangga pada satu masa. Naik dengan kaki yang lebih kuat dulu, turun dengan kaki yang sakit dulu, dan bawa barang dalam beberapa kali. Senaman naik anak tangga dan duduk ke berdiri biasanya menjadikan tangga lebih ringan dari semasa ke semasa.',
        },
      ],
      citations: [
        {
          claim:
            'Orang yang ada osteoartritis patut ditawarkan senaman yang disesuaikan dengan keperluan mereka, seperti senaman menguatkan otot setempat dan kecergasan aerobik umum, dan dimaklumkan bahawa sakit sendi mungkin bertambah ketika mereka mula bersenam.',
          source: 'National Institute for Health and Care Excellence (NICE), guideline NG226, Osteoarthritis in over 16s: diagnosis and management (2022)',
          url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations',
        },
        {
          claim:
            'Senaman disyorkan untuk sakit tempurung lutut (patellofemoral pain), dan gabungan senaman pinggul dan lutut disyorkan berbanding senaman lutut sahaja.',
          source: 'Crossley et al. (2016), 2016 Patellofemoral pain consensus statement, part 2, British Journal of Sports Medicine',
          url: 'https://doi.org/10.1136/bjsports-2016-096268',
        },
        {
          claim:
            'Semasa senaman untuk masalah lutut, sakit 0 hingga 5 daripada 10 boleh diterima; senaman tidak sepatutnya memburukkan sakit lutut secara keseluruhan, dan sakit tidak sepatutnya lebih teruk pada pagi esoknya.',
          source: 'NHS inform (Scotland), "Exercises for knee muscle and joint problems"',
          url: 'https://www.nhsinform.scot/illnesses-and-conditions/muscle-bone-and-joints/leg-and-foot-problems-and-conditions/exercises-for-knee-problems/',
        },
      ],
      draft: false,
    },
  {
    // ms edition of pc060 (2026-12-05). Target keyword: "kiropraktik", 1,000/mo, informational
    // (Ubersuggest MY, locId 2458). The ms chiropractic-care service page targets "urut sendi" and
    // is titled as the commercial "Jagaan Kiropraktik" page; this post is the "Apa itu" explainer.
    // SERP: page one is Hello Doktor, Osso, Malaysian clinic pages and an Astro Awani "bone
    // cracking" piece. None of them separates kiropraktik from urut / tukang urut / bone-setter,
    // which is the local gap this edition fills with a four-row comparison (kiropraktik, urut,
    // tukang patah incl. sinseh tit tar, fisioterapi) and "what to ask" per row. Respectful to
    // traditional practice, in line with the ms chiropractic-care FAQ on urut tulang / tit tar.
    // The "krek" sound is explained plainly. Regulation facts limited to what the English post and
    // lib/clinic.ts state (T&CM registration; the clinic's chiropractors hold chiropractic degrees
    // and MOH T&CM numbers). Not yet read by a Malay-speaking reviewer.
    slug: 'what-is-chiropractic',
    title: 'Apa Itu Kiropraktik? Apa yang Sebenarnya Dibuat Kiropraktor',
    description:
      'Apa itu kiropraktik? Apa yang dinilai dan dilaras kiropraktor, maksud bunyi krek, bezanya dengan urut dan tukang patah, serta pendaftarannya di Malaysia.',
    datePublished: '2026-12-05',
    author: 'Persistence Chiropractic Care',
    linksTo: 'chiropractic-care',
    heroImage: {
      src: '/img/hero-adjustment.webp',
      alt: 'Kiropraktor melakukan pelarasan Gonstead pada pesakit yang baring mengiring di Persistence Chiropractic Care, Cheras, Kuala Lumpur',
    },
    keyTakeaways: [
      {
        q: 'Apa itu kiropraktik?',
        a: 'Kiropraktik ialah profesion kesihatan berasaskan tangan yang menjaga masalah tulang belakang, sendi serta otot dan saraf di sekelilingnya. Kiropraktor melaras sendi yang tidak bergerak dengan baik, menggunakan tangan, tanpa ubat atau pembedahan.',
      },
      {
        q: 'Apa yang dibuat oleh kiropraktor?',
        a: 'Kiropraktor mengambil sejarah kesihatan anda, memeriksa pergerakan tulang belakang dan sendi, melaras yang memerlukannya, dan memberi senaman serta nasihat. Mereka akan merujuk anda jika doktor atau profesional lain lebih sesuai.',
      },
      {
        q: 'Apa itu pelarasan kiropraktik?',
        a: 'Tolakan pantas dan terkawal dengan tangan pada satu sendi yang tidak bergerak dengan bebas, untuk membantunya bergerak dengan lebih baik. Bunyi krek itu ialah gas yang terlepas di dalam sendi, bukan tulang masuk semula ke tempatnya.',
      },
      {
        q: 'Untuk masalah apa orang berjumpa kiropraktor?',
        a: 'Kebanyakannya sakit belakang, sakit leher, sendi kaku dan sakit kepala yang bermula di leher. Kiropraktik bukan untuk jangkitan, tulang patah, sakit dada atau menggantikan jagaan perubatan.',
      },
      {
        q: 'Bagaimana kiropraktik dikawal selia di Malaysia?',
        a: 'Kiropraktik ialah bidang amalan yang diiktiraf di bawah Akta Perubatan Tradisional dan Komplementari, dan kiropraktor mendaftar dengan Majlis T&CM di bawah Kementerian Kesihatan.',
      },
    ],
    faqs: [
      {
        q: 'Adakah kiropraktik sama dengan urut atau tukang patah?',
        a: 'Tidak sama. Ketiga-tiganya menggunakan tangan, tetapi kiropraktor menilai pergerakan sendi dahulu dan melaras sendi tertentu, manakala urut lebih kepada otot dan tukang patah mengikut kaedah tradisional masing-masing. Latihan dan pendaftaran juga berbeza, jadi tanya mana-mana pengamal tentang latar belakang mereka.',
      },
      {
        q: 'Kalau terjatuh atau terseliuh, patut jumpa siapa dahulu?',
        a: 'Jika anda sakit teruk, bengkak dengan ketara, tidak boleh menampung berat badan atau mengesyaki tulang patah selepas jatuh atau kemalangan, jumpa doktor atau pergi ke jabatan kecemasan untuk X-ray dahulu. Selepas patah tulang diketepikan, barulah kiropraktik, fisioterapi atau jagaan lain boleh dipertimbangkan.',
      },
      {
        q: 'Adakah kiropraktik sama dengan fisioterapi?',
        a: 'Tidak, walaupun ada pertindihan. Kiropraktik memberi tumpuan pada pergerakan sendi, terutamanya tulang belakang, dan menggunakan pelarasan dengan tangan. Fisioterapi lebih banyak bergantung pada senaman, kekuatan dan latihan semula pergerakan. Ramai orang mendapat manfaat daripada kedua-duanya, dan klinik kami menawarkan kedua-duanya.',
      },
      {
        q: 'Adakah kiropraktor hanya melihat bahagian belakang?',
        a: 'Tidak. Tulang belakang ialah tumpuan utama, tetapi kiropraktor juga menilai dan melaras leher, bahu, pinggul, lutut, buku lali dan sendi lain, serta melihat bagaimana satu bahagian mempengaruhi bahagian lain.',
      },
      {
        q: 'Adakah pelarasan kiropraktik sakit?',
        a: 'Biasanya tidak. Kebanyakan orang rasa tekanan dan satu pergerakan pantas, kadang-kadang dengan bunyi krek. Ada yang rasa sengal ringan sehari dua selepas itu, macam selepas bersenam. Beritahu kiropraktor anda jika ada apa-apa yang terasa tidak kena semasa atau selepas lawatan.',
      },
      {
        q: 'Perlukah saya surat rujukan untuk berjumpa kiropraktor di Malaysia?',
        a: 'Tidak. Anda boleh terus menempah. Jika anda pernah berjumpa doktor atau membuat imbasan untuk masalah yang sama, bawa laporannya kerana ia membantu penilaian.',
      },
      {
        q: 'Berapa banyak sesi kiropraktik yang saya perlukan?',
        a: 'Ia bergantung pada masalahnya, berapa lama anda mengalaminya dan bagaimana badan anda bertindak balas. Ramai orang datang lebih kerap pada awalnya, kemudian menjarakkan lawatan. Kiropraktor anda patut menerangkan rancangan selepas penilaian pertama dan menyemaknya dari semasa ke semasa.',
      },
    ],
    citations: [
      {
        claim:
          'Kiropraktik ialah profesion penjagaan kesihatan berlesen yang jagaannya biasanya melibatkan terapi manual, selalunya termasuk manipulasi tulang belakang, yang diberi dengan tangan sebagai tolakan pantas dan lembut bertujuan memperbaiki pergerakan dan fungsi sendi.',
        source: 'National Center for Complementary and Integrative Health (NCCIH), "Chiropractic: In Depth"',
        url: 'https://www.nccih.nih.gov/health/chiropractic-in-depth',
      },
      {
        claim:
          'Sesetengah orang mengalami sengal atau rasa tidak selesa yang ringan selepas manipulasi tulang belakang, yang biasanya reda dalam 12 hingga 48 jam, dan kiropraktor merujuk pesakit kepada penyedia kesihatan lain apabila jagaan kiropraktik tidak sesuai.',
        source: 'Better Health Channel, Department of Health, Victoria, "Chiropractic care"',
        url: 'https://www.betterhealth.vic.gov.au/health/conditionsandtreatments/chiropractic',
      },
      {
        claim:
          'Di bawah Perintah Perubatan Tradisional dan Komplementari (Bidang Amalan Yang Diiktiraf) 2017, kiropraktik ialah bidang amalan yang diiktiraf, dan pengamal perlu memohon pendaftaran dengan Majlis T&CM.',
        source: 'Thoo & Partners, "Registration of Traditional and Complementary Medicine Practitioners"',
        url: 'https://www.thoopartners.com/registration-of-traditional-and-complementary-medicine-practitioners/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
      // ms edition of pc063 (2026-12-05). Targets "posture corrector" (590/mo, Ubersuggest MY,
      // locId 2458): Malay searchers use the English term, so the title and H2s keep it in English
      // and gloss it once as "penyokong postur". The ms posture-correction service page targets
      // "postur badan" and is linksTo, so the two do not compete. SERP: transactional, all shops
      // (Shopee, Lazada and brand stores); no Malay informational article exists. Local additions
      // over the English: a "before you buy online" section with a wall self-check (habit rounding
      // vs a rigid hump, skoliosis, an older person with possible tulang rapuh, pain with kebas) and
      // a listing checklist that names no shop as bad; a hot-weather section covering peluh, kulit
      // melecet, lengan kebas, and wearing it under a baju kurung or a fitted work shirt; FAQs on
      // older people and buying online. All six figures are AI illustrations, so no alt carries the
      // Cheras modifier.
      slug: 'do-posture-correctors-work',
      title: 'Posture Corrector Berkesan Ke? Apa yang Boleh dan Tak Boleh',
      description:
        'Posture corrector menarik bahu ke belakang semasa dipakai. Apa jadi bila ditanggalkan, semakan sebelum beli online, pakai dalam cuaca panas dan 4 senaman.',
      datePublished: '2026-12-05',
      author: 'Persistence Chiropractic Care',
      linksTo: 'posture-correction',
      heroImage: {
        src: '/img/posture-corrector-hero.webp',
        alt: 'Ilustrasi seorang lelaki duduk tegak di meja dengan laptop, dilihat dari belakang, memakai posture corrector hitam berbentuk angka 8 yang bersilang membentuk X di belakang atasnya',
      },
      keyTakeaways: [
        {
          q: 'Posture corrector berkesan ke?',
          a: 'Semasa dipakai, ya: posture corrector menarik bahu ke belakang dan mengingatkan anda untuk duduk tegak. Tidak banyak tanda ia mengubah postur selepas ditanggalkan, jadi ia paling sesuai sebagai peringatan jangka pendek bersama senaman.',
        },
        {
          q: 'Berbaloi ke beli posture corrector?',
          a: 'Mungkin, jika anda mahukan peringatan jangka pendek untuk duduk tegak semasa lama di meja dan bercadang berhenti memakainya dalam beberapa minggu. Jika anda berharap ia akan mengubah postur atau meredakan sakit dengan sendirinya, wang itu biasanya lebih berbaloi untuk masa bersenam dan susunan meja yang lebih baik.',
        },
        {
          q: 'Berapa lama perlu pakai posture corrector setiap hari?',
          a: 'Mulakan dengan 15 hingga 30 minit semasa fokus bekerja di meja, dan naikkan hingga sejam atau dua jam paling lama. Jangan tidur dengannya, dan tanggalkan jika lengan terasa mencucuk atau ketiak mula sakit.',
        },
        {
          q: 'Apa yang lebih membantu daripada posture corrector?',
          a: 'Kerap bergerak sepanjang hari, susunan meja yang lebih baik dan beberapa minit senaman postur hampir setiap hari, seperti tarik dagu, wall angel, tarik band ke sisi dan regangan dada di pintu.',
        },
        {
          q: 'Bila postur perlu diperiksa dan bukan dipakaikan brace?',
          a: 'Apabila sakit, rasa mencucuk atau kebas merebak ke lengan, sakit kerap berulang, bonjol di belakang leher baru muncul atau makin besar, atau kanak-kanak dan remaja mempunyai bahu tidak sekata atau lengkung pada belakang.',
        },
      ],
      faqs: [
        {
          q: 'Patutkah remaja memakai posture corrector?',
          a: 'Biasanya bukan sebagai langkah pertama. Remaja yang suka membongkok selalunya lebih baik dengan lebih banyak pergerakan, sukan dan beberapa senaman postur. Bahu tidak sekata, satu pinggul lebih tinggi atau lengkung yang kelihatan pada belakang perlu dinilai, kerana itu mungkin skoliosis, yang memerlukan pemeriksaan yang betul dan bukan brace yang dibeli online.',
        },
        {
          q: 'Boleh tidur dengan posture corrector?',
          a: 'Tidak. Berbaring sudah pun mengurangkan beban pada tulang belakang, dan brace pada waktu malam boleh menekan saraf dan kulit tanpa anda sedar. Bantal yang menyokong dan posisi tidur yang selesa lebih penting.',
        },
        {
          q: 'Boleh ke posture corrector buat postur jadi lebih teruk?',
          a: 'Tidak secara langsung, tetapi bergantung padanya berbulan-bulan tanpa membina kekuatan boleh membuat anda rasa terus melorot sebaik sahaja ia ditanggalkan. Jika dipakai sekejap sebagai peringatan, bersama senaman, ia jarang menimbulkan masalah.',
        },
        {
          q: 'Adakah posture corrector membantu badan bongkok atau skoliosis?',
          a: 'Posture corrector mungkin mengingatkan anda untuk berdiri lebih tegak, tetapi ia tidak mengubah bentuk lengkung pada tulang. Belakang atas yang tidak lurus walaupun anda cuba berdiri tegak, atau lengkung ke sisi, perlu dinilai dengan betul. Brace skoliosis ialah alat lain yang disyorkan doktor untuk kanak-kanak yang masih membesar.',
        },
        {
          q: 'Warga emas yang makin bongkok boleh pakai posture corrector?',
          a: 'Lebih baik jumpa doktor dahulu. Warga emas yang makin bongkok dan makin rendah mungkin mengalami tulang rapuh (osteoporosis), dan tali yang menarik bahu ke belakang boleh terasa tidak selesa. Ketahui keadaan tulang dahulu, kemudian barulah pilih aktiviti dan senaman yang sesuai.',
        },
        {
          q: 'Macam mana nak pilih posture corrector bila beli online?',
          a: 'Ukur lilitan dada dan ikut carta saiz, pilih tali yang lebar dan berpad dengan kain yang bernafas dan boleh dibasuh, dan semak polisi pemulangan. Dakwaan seperti lurus dalam beberapa hari boleh dibaca sambil lalu, kerana tali tidak mengubah bentuk tulang. Jika bonjol terasa keras dan tidak lurus walaupun anda berdiri tegak, dapatkan penilaian dahulu.',
        },
        {
          q: 'Berapa lama untuk postur bertambah baik?',
          a: 'Biasanya beberapa minggu hingga beberapa bulan senaman yang konsisten dan lebih banyak bergerak sepanjang hari, dan perubahan pada cara anda duduk selalunya sederhana. Memecahkan tempoh duduk yang lama boleh membantu dari hari pertama.',
        },
      ],
      citations: [
        {
          claim:
            'Dalam kalangan 38 atlet yang banyak menggunakan tangan di atas kepala dan mempunyai kepala condong ke hadapan serta bahu bongkok, brace skapula bertegang mengurangkan sudut bahu ke hadapan semasa dipakai, tetapi perubahan aktiviti otot sangat berbeza antara individu.',
          source: 'Cole et al. (2013), Journal of Athletic Training',
          url: 'https://doi.org/10.4085/1062-6050-48.1.13',
        },
        {
          claim:
            'Hanya enam laporan tentang baju pembetul postur ditemui, berkualiti rendah hingga sederhana dan semuanya melibatkan orang tanpa sakit; penulisnya menyimpulkan penggunaan baju itu untuk sakit muskuloskeletal tidak disokong.',
          source: 'Palsson et al. (2019), Scandinavian Journal of Pain',
          url: 'https://doi.org/10.1515/sjpain-2019-0005',
        },
        {
          claim:
            'Tinjauan terhadap 41 ulasan tidak menemui kata sepakat bahawa postur tulang belakang atau aktiviti seperti duduk, berdiri atau membongkok menyebabkan sakit belakang bawah; ada kaitan, tetapi bukan sebab dan akibat.',
          source: 'Swain, Pan, Owen, Schmidt & Belavy (2020), Journal of Biomechanics',
          url: 'https://doi.org/10.1016/j.jbiomech.2019.08.006',
        },
      ],
      // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      lastReviewed: '2026-12-23',
      draft: false,
    },
  {
      // ms edition of pc074 (2026-12-05). Targets "cara hilangkan stress" (320/mo, Ubersuggest MY,
      // locId 2458, informational). "stress" is spelled as the keyword spells it throughout, not the
      // DBP "stres", so the page reads consistently. Page one of the ms SERP is Hello Doktor (thin),
      // the MOH "Panduan Menangani Stres" PDF and an MKN copy of it: no timed routine, and nobody
      // links stress to neck and shoulder tension. Local additions: where stress sits in the body
      // (jaw, neck, shoulders, upper back, as a list in the first section), a breathing-in-KL-jam /
      // office-desk section (H2, eyes open and hands on the wheel), the MOH guide's "bernafas dalam"
      // acknowledged as a common tip in the breathing section without citing it, and two local FAQs
      // (jaw and shoulder tension; desk or jam). The help block keeps Talian HEAL 15555 and
      // Befrienders KL exactly as the English gives them. Class facts only from the English post and
      // the ms yoga-classes record (Saturdays 4:00pm, alternating, inside the clinic at Sunway
      // Velocity, private sessions around breathing and relaxation); no class length, instructor or
      // price. Hero is the real class photo, so its alt keeps the Cheras modifier; the figures are
      // AI art and carry none. Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      slug: 'yoga-for-stress',
      title: 'Cara Hilangkan Stress dengan Yoga: Rutin 5 dan 10 Minit',
      description:
        'Cara hilangkan stress dengan yoga: satu teknik pernafasan, rutin 5 minit di meja, rutin 10 minit waktu malam dan bila perlu dapatkan bantuan.',
      datePublished: '2026-12-05',
      author: 'Persistence Chiropractic Care',
      linksTo: 'yoga-classes',
      heroImage: {
        src: '/img/yoga-class-seated-stretch.webp',
        alt: 'Sebaris pelajar duduk di atas tikar sambil mencapai ke hadapan melepasi kaki yang dilunjurkan semasa kelas yoga di Persistence Chiropractic Care, Cheras, Kuala Lumpur',
      },
      keyTakeaways: [
        {
          q: 'Apakah cara hilangkan stress yang paling mudah dimulakan?',
          a: 'Bagi ramai orang, pernafasan dengan hembusan yang lebih panjang: tarik nafas dalam kiraan 4, hembus dalam kiraan 6, selama dua hingga tiga minit. Ia tidak perlukan tikar dan boleh dibuat di meja, dalam jem atau di atas katil. Ia tidak mengubah punca stress, tetapi mungkin membantu badan anda bertenang sedikit.',
        },
        {
          q: 'Bolehkah yoga membantu stress?',
          a: 'Mungkin. Pergerakan perlahan dan pernafasan perlahan boleh membantu bahu yang tegang dan fikiran yang berlumba menjadi tenang, dan ramai orang rasa lebih tenang selepas satu sesi pendek. Yoga tidak mengubah punca stress, jadi ia paling sesuai sebagai satu bahagian daripada cara anda menjaga diri.',
        },
        {
          q: 'Apakah posisi yoga terbaik untuk stress?',
          a: 'Posisi lembut yang membolehkan anda bernafas perlahan: angkat dan lepaskan bahu, regangan sisi dan pusingan badan sambil duduk, cat-cow, child’s pose dan kaki ke dinding. Hembusan nafas yang panjang sama penting dengan posisi itu sendiri.',
        },
        {
          q: 'Berapa kerap perlu buat yoga untuk stress?',
          a: 'Sedikit tetapi kerap. Lima minit pada hari bekerja, sepuluh minit pada tiga atau empat malam, dan satu kelas yang lembut seminggu ialah pelan yang realistik. Jika itu terlalu banyak, mulakan dengan dua atau tiga minit pernafasan perlahan sehari.',
        },
        {
          q: 'Bilakah stress melebihi apa yang yoga boleh bantu?',
          a: 'Apabila tidur terganggu selama berminggu-minggu, anda mengalami serangan panik, rasa sedih hampir setiap hari selama dua minggu atau lebih, atau ada fikiran untuk mencederakan diri. Bercakap dengan doktor, hubungi Talian HEAL 15555 atau Befrienders KL di 03-7627 2929, atau hubungi 999 dalam kecemasan.',
        },
      ],
      faqs: [
        {
          q: 'Jenis yoga mana yang terbaik untuk stress?',
          a: 'Gaya yang lebih perlahan dan lembut biasanya paling sesuai: restorative, yin, hatha atau chair yoga, yang memberi masa untuk bernafas dan berehat. Kelas yang laju atau hot yoga boleh terasa seronok sebagai cara melepaskan geram bagi sesetengah orang, tetapi ia juga boleh terasa seperti satu lagi perkara yang perlu digagahi.',
        },
        {
          q: 'Berapa lama masa diambil untuk yoga membantu stress?',
          a: 'Ramai orang rasa sedikit lebih tenang semasa atau sejurus selepas sesi pendek, terutamanya jika ia termasuk pernafasan perlahan. Rasa kurang tegang dari hari ke hari biasanya mengambil masa beberapa minggu latihan yang tetap, dan ia berbeza bagi setiap orang.',
        },
        {
          q: 'Bolehkah yoga membantu rasa cemas atau anxiety?',
          a: 'Yoga dan pernafasan perlahan mungkin membantu sesetengah orang rasa lebih tenang dan lebih mengawal badan mereka ketika cemas. Jika rasa cemas sudah menjejaskan tidur, kerja atau hubungan anda, bercakaplah dengan doktor yang boleh menerangkan pilihan yang ada. Yoga boleh diteruskan bersama, jika ia membantu.',
        },
        {
          q: 'Lebih baik buat yoga untuk stress pada waktu pagi atau malam?',
          a: 'Mana-mana waktu yang anda betul-betul boleh teruskan. Rutin pendek pada waktu pagi atau di meja boleh membantu anda memulakan hari dengan kurang tegang, manakala rutin perlahan pada waktu malam mungkin membantu anda bertenang sebelum tidur. Ramai orang dapati beberapa minit pada kedua-dua hujung hari sesuai untuk mereka.',
        },
        {
          q: 'Bolehkah saya buat yoga untuk stress kalau badan tidak lentur?',
          a: 'Boleh. Yoga untuk stress ialah tentang memperlahankan diri dan bernafas, bukan tentang menyentuh jari kaki. Gunakan kerusi, kusyen atau dinding sebagai sokongan, bengkokkan lutut bila perlu, dan pergi setakat yang selesa sahaja.',
        },
        {
          q: 'Kenapa rahang, leher dan bahu jadi tegang bila stress?',
          a: 'Bila stress, badan cenderung kekal dalam keadaan bersiap sedia, dan otot rahang, leher, bahu dan belakang atas jarang mendapat isyarat untuk berehat. Sebab itu ramai orang mengetap gigi atau mengangkat bahu tanpa sedar. Ketegangan sekali-sekala memang biasa; jika sakit leher dan bahu berlarutan berminggu-minggu, mengganggu tidur, atau ada rasa kebas yang menjalar ke lengan, lebih baik dinilai oleh kiropraktor atau ahli fisioterapi dahulu.',
        },
        {
          q: 'Bolehkah saya buat latihan ini di meja pejabat atau semasa tersekat dalam jem?',
          a: 'Boleh. Rutin 5 minit dalam panduan ini dibuat di kerusi pejabat, tanpa tikar dan tanpa tukar pakaian. Dalam jem, buat pernafasan sahaja: mata pada jalan, tangan di stereng, jangan pejam, dan perlahankan hembusan nafas. Bila perlu fokus pada pemanduan, tangguhkan dulu kiraan nafas.',
        },
      ],
      citations: [
        {
          claim:
            'Daripada 28 percubaan rawak terkawal dalam kalangan orang dewasa yang sihat, 21 melaporkan bahawa satu sesi yoga, meditasi atau latihan pernafasan mengurangkan tindak balas stress akut, sama ada diukur secara fizikal atau psikologi.',
          source: 'Mandlik, Siopis, Nguyen, Ding & Edwards (2023), Stress and Health',
          url: 'https://doi.org/10.1002/smi.3324',
        },
        {
          claim:
            'Dalam kalangan orang yang sihat, teknik pernafasan perlahan (kurang daripada 10 nafas seminit) dikaitkan dengan perubahan kebolehubahan kadar jantung, serta rasa lebih selesa dan tenang, dan kurang cemas dan teruja.',
          source: 'Zaccaro et al. (2018), Frontiers in Human Neuroscience',
          url: 'https://doi.org/10.3389/fnhum.2018.00353',
        },
      ],
      // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      lastReviewed: '2026-12-23',
      draft: false,
    },
  {
      // ms edition of pc059 (2026-12-05). Targets "kinesiology tape" (4,400/mo, Ubersuggest MY):
      // Malay-language searchers use the English term, so it stays in English throughout, with
      // "kinesio tape" as the secondary variant. The SERP for the Malay angle is shops plus
      // Indonesian pages (Halodoc, Alodokter); the Malaysian Malay pages that do rank overclaim
      // (tape "heals" the muscle) and skip safety. Local sections added over the English: what
      // tape cannot do (early, plain), Malaysian heat/sweat/humidity and skin reactions with a
      // patch test and older or fragile skin, and buying tape online and self-applying vs having
      // it applied after an assessment (no shop named as bad). Not yet read by a Malay-speaking
      // reviewer.
      slug: 'kinesiology-tape',
      title: 'Kinesiology Tape: Fungsi, Cara Pakai dan Bila Ia Membantu',
      description:
        'Apa fungsi kinesiology tape, cara memakai dan menanggalkannya dengan selamat dalam cuaca panas, dan bila sakit lutut, buku lali atau bahu perlu dinilai.',
      datePublished: '2026-12-05',
      author: 'Persistence Chiropractic Care',
      linksTo: 'physiotherapy',
      heroImage: {
        src: '/img/rehab-ankle.webp',
        alt: 'Pengamal melekatkan kinesiology tape merah jambu pada buku lali pesakit di Persistence Chiropractic Care, Cheras, Kuala Lumpur',
      },
      keyTakeaways: [
        {
          q: 'Apa itu kinesiology tape?',
          a: 'Pita kapas nipis yang boleh meregang, dengan gam yang lebih melekat apabila panas, dan ia bergerak bersama kulit anda. KT tape dan kinesio tape ialah nama lain untuk benda yang sama. Ia dicipta pada tahun 1970-an oleh Kenzo Kase, seorang kiropraktor Jepun.',
        },
        {
          q: 'Apa fungsi kinesiology tape?',
          a: 'Berkemungkinan besar ia mengubah isyarat rasa dari kulit, jadi ia mungkin mengurangkan sakit buat sementara dan membuatkan anda lebih sedar tentang cara anda bergerak.',
        },
        {
          q: 'Adakah kinesiology tape berkesan?',
          a: 'Ia mungkin mengurangkan sedikit sakit buat sementara, tetapi kesannya lebih kurang sama dengan sejalur pita yang dilekatkan tanpa regangan, dan ia tidak menangani punca sakit. Biasanya ia lebih berguna sebagai sokongan kepada senaman berbanding dipakai seorang diri.',
        },
        {
          q: 'Boleh tidur dengan kinesiology tape?',
          a: 'Boleh. Kinesiology tape memang dibuat untuk kekal siang dan malam selama beberapa hari, jadi tidur dengannya perkara biasa. Tanggalkan jika gatal, terasa terlalu ketat atau mengganggu tidur.',
        },
        {
          q: 'Bila patut jumpa ahli profesional dan bukan terus pakai tape?',
          a: 'Bila sendi tiba-tiba lembik, tersekat atau cepat membengkak selepas cedera, bila anda tidak boleh memijak, bila sakit datang bersama kebas atau lemah, atau bila anda sudah berbulan-bulan memakai tape di tempat yang sama.',
        },
      ],
      faqs: [
        {
          q: 'Berapa lama boleh pakai kinesiology tape?',
          a: 'Kebanyakan jalur dibuat untuk tahan tiga hingga lima hari, walaupun dalam cuaca panas Malaysia ia selalunya mula tertanggal lebih awal. Tanggalkan lebih awal jika kulit gatal, pedih atau merah, dan beri kulit rehat sehari atau lebih sebelum memakai jalur baharu.',
        },
        {
          q: 'Boleh mandi atau berenang dengan kinesiology tape?',
          a: 'Boleh. Gamnya tahan air, jadi mandi tidak menjadi masalah selepas kira-kira setengah jam gamnya melekat. Tekap kering dengan tuala, jangan gosok. Berenang, terutamanya dalam kolam berklorin, biasanya membuat hujungnya cepat longgar.',
        },
        {
          q: 'Warna kinesiology tape ada beza?',
          a: 'Tiada. Hitam, warna kulit, biru dan merah jambu semuanya berfungsi sama. Warna hanyalah pilihan peribadi, apa pun yang tertulis pada kotaknya.',
        },
        {
          q: 'Bolehkah kinesiology tape buat sakit bertambah teruk?',
          a: 'Tape jarang memburukkan masalah asal, tetapi ia boleh merengsakan kulit, terutamanya jika hujungnya diregang atau ia dipakai terlalu lama, dan sebilangan kecil orang alah pada gamnya. Kalau sakit bertambah selepas memakai tape, tanggalkan. Tape juga boleh membuatkan anda terlebih buat aktiviti yang badan anda belum bersedia.',
        },
        {
          q: 'Boleh pakai kinesiology tape sendiri, atau perlu ahli fisioterapi?',
          a: 'Boleh pakai sendiri, dan ramai orang buat begitu. Minta ahli fisioterapi tunjukkan sekali memang berbaloi, kerana corak yang berguna bergantung pada masalah sebenar anda, dan penilaian ringkas juga boleh menunjukkan sama ada tape sesuai untuk anda.',
        },
        {
          q: 'Kinesio tape murah yang dibeli dalam talian boleh pakai ke?',
          a: 'Selalunya boleh. Di mana pun anda beli, semak sama ada ia kapas dan bahannya dinyatakan, kemudian lekatkan sekeping kecil di lengan bawah selama sehari untuk menguji kulit. Lebih penting daripada harga ialah memakainya di tempat yang betul, dengan cara yang sesuai, dan kulit anda boleh menerimanya.',
        },
        {
          q: 'Warga emas yang kulitnya nipis boleh pakai kinesiology tape?',
          a: 'Boleh, tetapi berhati-hati. Kulit yang nipis boleh terkoyak semasa tape ditanggalkan. Gunakan regangan yang sedikit, lembutkan dengan minyak sebelum menanggalkannya, dan jangan pakai pada kulit yang lebam atau luka. Mereka yang mengambil ubat steroid jangka panjang patut bertanya doktor atau ahli fisioterapi dahulu.',
        },
      ],
      citations: [
        {
          claim:
            'Satu tinjauan sistematik terhadap 12 percubaan terkawal dalam masalah otot dan tulang mendapati Kinesio Taping tidak lebih baik daripada taping palsu (sham) atau kaedah aktif lain. Di mana ia kelihatan lebih baik, kesannya kecil dan mungkin tidak bermakna secara klinikal, atau perbandingannya berkualiti rendah.',
          source: 'Parreira, Costa, Hespanhol, Lopes & Costa (2014), Journal of Physiotherapy',
          url: 'https://doi.org/10.1016/j.jphys.2013.12.008',
        },
        {
          claim:
            'Analisis gabungan 17 percubaan terkawal dalam sakit otot dan tulang kronik mendapati Kinesio taping memberi kelegaan sakit yang lebih baik berbanding intervensi minimum, tetapi tidak lebih baik daripada pendekatan lain untuk sakit atau ketidakupayaan.',
          source: 'Lim & Tay (2015), British Journal of Sports Medicine',
          url: 'https://doi.org/10.1136/bjsports-2014-094151',
        },
        {
          claim:
            'Dalam pengukuran makmal, kinesiology tape sedikit meningkatkan aliran darah kulit, tidak kira tahap regangan semasa ia dilekatkan.',
          source: 'Craighead, Shank, Volz & Alexander (2017), Journal of Performance Health Research',
          url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8439387/',
        },
      ],
      // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      lastReviewed: '2026-12-23',
      draft: false,
    },
  {
    // ms edition of pc070 (2026-12-10). Targets "scoliosis exercises" (590/mo, SD 34,
    // informational, Ubersuggest MY locId 2458, language ms, 2026-12-10), with "senaman
    // skoliosis" as the Malay phrasing. No Malay-phrased exercise term returns a figure
    // ("senaman skoliosis", "senaman untuk skoliosis", "senaman scoliosis", "senaman tulang
    // belakang bengkok", "fisioterapi skoliosis": no data), but Google autocomplete (MY, ms)
    // offers "senaman untuk skoliosis", "senaman scoliosis", "senaman untuk pesakit scoliosis"
    // and "senaman schroth", and "scoliosis maksud" (1,000/mo) shows Malay searchers use the
    // English spelling, the same reasoning as the posture-corrector and kinesiology-tape
    // editions. The head term "skoliosis" (1,300/mo, 2026-12-10) and "skoliosis adalah" (210)
    // stay with the ms scoliosis condition page, which is linksTo and now links here from a new
    // exercise FAQ. SERP for "scoliosis exercises" in Malay (Ubersuggest, collected 2026-11-24):
    // all English pages (Medical News Today, a YouTube video, PMC, Physiopedia, NHS pilates,
    // Sakra); no Malay article. Same blocks and length as the English; the pilates-vs-yoga link
    // (not live in ms) is swapped for the ms beginner yoga edition, PJ at school is named, and
    // the physiotherapy page is linked. Schroth is explained, not offered. AI and reused
    // condition-page illustrations, so no alt carries the Cheras modifier. Not yet read by a
    // Malay-speaking reviewer or Valerie.
    slug: 'scoliosis-exercises',
    title: 'Senaman Skoliosis: Yang Membantu, Yang Perlu Dielak, Remaja vs Dewasa',
    description:
      'Senaman skoliosis boleh kurangkan lenguh dan kaku tetapi tidak meluruskan lengkungan. Lima senaman ringan, apa perlu dielak, dan beza remaja dengan dewasa.',
    datePublished: '2026-12-10',
    author: 'Persistence Chiropractic Care',
    linksTo: 'scoliosis',
    keyTakeaways: [
      {
        q: 'Adakah senaman skoliosis berkesan?',
        a: 'Ia boleh mengurangkan lenguh, kaku dan cepat penat sebelah yang selalu datang bersama lengkungan, dan mengekalkan kekuatan otot di sekeliling tulang belakang. Ia tidak mungkin meluruskan lengkungan yang sudah terbentuk, terutamanya pada orang dewasa.',
      },
      {
        q: 'Adakah senaman skoliosis berbeza untuk remaja dan dewasa?',
        a: 'Ya. Anak yang masih membesar perlu pakar memantau lengkungannya, dan senaman berjalan seiring dengan pemantauan itu. Pada orang dewasa lengkungan biasanya stabil, jadi senaman adalah untuk keselesaan dan kekuatan.',
      },
      {
        q: 'Apa itu Schroth?',
        a: 'Kaedah senaman khusus skoliosis yang mengajar anda membetulkan postur dalam tiga dimensi dan bernafas ke arah sisi tulang rusuk yang tertekan. Ia disesuaikan dengan lengkungan anda sendiri dan diajar secara satu dengan satu.',
      },
    ],
    faqs: [
      {
        q: 'Sisi mana yang perlu diregangkan atau dikuatkan jika ada skoliosis?',
        a: 'Bergantung pada di mana lengkungan anda dan ke arah mana ia melengkung, yang hanya X-ray tunjukkan dengan jelas. Sehingga seseorang yang sudah melihat X-ray anda menyusun program, latih kedua-dua sisi sama rata dan jangan meneka.',
      },
      {
        q: 'Boleh ke gim atau angkat berat jika ada skoliosis?',
        a: 'Kebanyakan orang boleh. Mula lebih ringan daripada yang anda sangka, tambah dalam beberapa minggu, jaga teknik, dan kurangkan jika ada yang menyebabkan sakit tajam. Jika anda pernah menjalani pembedahan tulang belakang, tanya pakar bedah anda dulu sebelum angkat berat.',
      },
      {
        q: 'Adakah yoga atau pilates baik untuk skoliosis?',
        a: 'Kedua-duanya boleh menjadi senaman umum yang baik untuk belakang yang melengkung. Beritahu jurulatih tentang skoliosis anda, langkau pusingan atau lentikan belakang yang menyakitkan, dan jangan harap kedua-duanya akan mengubah lengkungan itu sendiri.',
      },
      {
        q: 'Berapa besar lengkungan untuk dikira sebagai skoliosis?',
        a: 'Lebih daripada 10 darjah, diukur pada X-ray. Ia dijumpai pada lebih kurang satu hingga tiga daripada setiap 100 kanak-kanak, dan selalunya tiada punca yang dijumpai.',
      },
    ],
    citations: [
      {
        claim:
          'Skoliosis idiopatik, iaitu lengkungan lebih daripada 10 darjah, dijumpai pada lebih kurang satu hingga tiga daripada setiap 100 kanak-kanak, dengan bilangan lelaki dan perempuan yang lebih kurang sama.',
        source: 'Janicki & Alman (2007), Paediatrics & Child Health',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2532872/',
      },
      {
        claim:
          'Kebanyakan orang yang ada skoliosis boleh membuat kebanyakan aktiviti, termasuk bersenam dan bersukan, dan senaman umum tidak perlu dielak melainkan doktor menasihatkan sebaliknya. Tidak jelas sama ada senaman belakang memperbaiki lengkungan, dan skoliosis cenderung kekal sama selepas tamat membesar.',
        source: 'NHS, "Scoliosis" (page last reviewed 12 April 2023)',
        url: 'https://www.nhs.uk/conditions/scoliosis/',
      },
      {
        claim:
          'Bagi orang dewasa yang ada skoliosis, aktiviti yang menguatkan dan meregangkan belakang mungkin membantu mengurangkan sakit, jenis senaman kurang penting berbanding memastikan belakang terus bergerak, dan senaman belakang yang diajar ahli fisioterapi tidak mungkin memperbaiki lengkungan tetapi mungkin membantu sakit.',
        source: 'NHS, "Scoliosis" adults page (page last reviewed 12 April 2023)',
        url: 'https://www.nhs.uk/conditions/scoliosis/treatment-in-adults/',
      },
      {
        claim:
          'Senaman khusus skoliosis patut disesuaikan dengan pesakit, corak lengkungan dan peringkat jagaan, dan diajar secara satu dengan satu. Sukan umum dan pendidikan jasmani di sekolah patut diteruskan, termasuk semasa memakai brace, dengan berhati-hati untuk sukan bersentuhan atau yang sangat dinamik semasa memakai brace, dan sekatan pada sukan pertandingan yang banyak menggerakkan tulang belakang apabila lengkungan berisiko tinggi untuk bertambah.',
        source: 'Negrini et al. (2018), 2016 SOSORT guidelines, Scoliosis and Spinal Disorders',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5795289/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
      // Malay edition of pc066 (2026-12-10). KEYWORD: "posisi tidur yang betul", 590/mo, SD 19,
      // informational (Ubersuggest, locId 2458), with "cara tidur yang betul" 590 (SD 16) as an
      // H2 and "posisi tidur" 260 throughout; "posisi tidur ibu hamil" 320 is the pregnancy H2.
      // "sleeping position" also measures 1,300 in Malay, but that is the English edition's head
      // term, so it is left to /blog/sleeping-position. Problem modifiers are thin ("posisi tidur
      // sakit belakang" 30). No collision: the ms condition pages own "sakit pinggang" (back-pain),
      // "sakit saraf kaki" (sciatica) and "sakit leher" (neck-pain), and this edition links to each.
      // Same blocks as the English: three takeaways, the index, the figure pair, three figures,
      // the get-out-of-bed and habit lists, red flags, four FAQs. Local touches: bantal peluk,
      // salah bantal, tilam toto, a hot night. Pillow height links to the ms edition of pc065 (built
      // the same day); the English exercise and pregnancy posts have no ms edition, so not linked. AI illustrations, so no alt
      // carries the Cheras modifier. No research narration. Unreviewed draft.
      slug: 'sleeping-position',
      title: 'Posisi Tidur yang Betul untuk Sakit Belakang, Leher dan Saraf',
      description:
        'Posisi tidur yang betul memastikan tulang belakang sebaris. Cara tidur untuk sakit pinggang, sakit saraf kaki dan sakit leher, di mana letak bantal, dan cara mengubahnya.',
      datePublished: '2026-12-10',
      author: 'Persistence Chiropractic Care',
      linksTo: 'back-pain',
      heroImage: {
        src: '/img/sleeping-position-side-knees.webp',
        alt: 'Ilustrasi seorang wanita tidur mengiring di atas katil, lutut sedikit bengkok dengan bantal di antaranya dan kepala lurus di atas satu bantal',
      },
      keyTakeaways: [
        {
          q: 'Apakah posisi tidur yang betul?',
          a: 'Posisi yang memastikan kepala, bahu dan pinggul lebih kurang sebaris, supaya leher dan pinggang tidak terpulas atau melendut, dan anda bangun tanpa rasa kejang baharu. Bagi kebanyakan orang, itu tidur mengiring atau terlentang dengan bantal di tempat yang betul.',
        },
        {
          q: 'Apakah posisi tidur terbaik untuk sakit pinggang dan sakit saraf kaki?',
          a: 'Mengiring dengan lutut sedikit bengkok dan bantal di antara lutut, atau terlentang dengan bantal di bawah lutut. Untuk sakit saraf kaki, letak kaki yang sakit di sebelah atas, dan tukar posisi kalau sakit merebak lebih jauh ke bawah kaki.',
        },
        {
          q: 'Adakah tidur meniarap tidak elok untuk belakang dan leher?',
          a: 'Ia posisi yang paling berat untuk leher, kerana kepala berpaling ke satu sisi berjam-jam, dan pinggang boleh melendut. Kalau susah nak berhenti, guna bantal kepala yang sangat nipis dan bantal leper di bawah pinggul.',
        },
      ],
      faqs: [
        {
          q: 'Lebih baik tidur mengiring ke kiri atau ke kanan?',
          a: 'Untuk belakang dan leher, kedua-dua sisi tiada masalah. Kalau sebelah bahu atau pinggul sakit, baring di sebelah yang lagi satu. Semasa hamil, mulai 28 minggu, mula tidur mengiring ke kiri atau ke kanan dan bukan terlentang.',
        },
        {
          q: 'Tilam keras atau tidur di lantai lebih baik untuk belakang?',
          a: 'Bagi kebanyakan orang, tilam yang sederhana keras paling sesuai. Terlalu lembut, pinggul akan tenggelam; terlalu keras, bahu dan pinggul orang yang tidur mengiring menanggung semua tekanan. Tidur di lantai atau atas tilam toto sesuai untuk sesetengah orang yang tidur terlentang, tetapi yang tidur mengiring selalunya sakit di permukaan keras. Kalau tilam anda selesa dan tidak mendap, tidak perlu pindah ke lantai.',
        },
        {
          q: 'Berapa banyak bantal yang patut saya guna semasa tidur?',
          a: 'Satu di bawah kepala pada ketinggian yang betul, dan satu lagi di tempat yang posisi anda perlukan: di antara lutut semasa mengiring, di bawah lutut semasa terlentang, atau di bawah pinggul semasa meniarap. Menyusun bantal tambahan di bawah kepala biasanya membuatkan kepala terlalu tinggi.',
        },
        {
          q: 'Bolehkah kiropraktor membantu kalau saya selalu bangun dengan badan sakit?',
          a: 'Kiropraktor boleh menilai cara tulang belakang anda bergerak, melihat posisi tidur, bantal dan tabiat harian anda, dan mencadangkan pelarasan serta senaman yang sesuai. Mengubah cara tidur tetap memerlukan usaha di rumah, jadi kami tidak menjanjikan pagi tanpa sakit hanya dengan lawatan ke klinik.',
        },
      ],
      citations: [
        {
          claim:
            'Orang dewasa yang memakai akselerometer di rumah menghabiskan kira-kira 54 peratus masa di atas katil dengan mengiring, 38 peratus terlentang dan 7 peratus meniarap, dan bertukar posisi kira-kira 1.6 kali sejam. Posisi mengiring menjadi lebih biasa dengan peningkatan umur.',
          source: 'Skarpsno, Mork, Nilsen & Holtermann (2017), Nature and Science of Sleep',
          url: 'https://doi.org/10.2147/NSS.S145777',
        },
        {
          claim:
            'Satu tinjauan skop tentang posisi tidur dan simptom tulang belakang semasa bangun mendapati posisi mengiring secara umumnya melindungi daripada sakit dan kejang semasa bangun, sambil menyatakan data berkualiti tinggi masih terlalu sedikit untuk menjawab soalan ini dengan pasti.',
          source: 'Cary, Briffa & McKenna (2019), BMJ Open',
          url: 'https://doi.org/10.1136/bmjopen-2018-027633',
        },
        {
          claim:
            'Orang dewasa yang bangun dengan simptom leher menghabiskan lebih banyak masa dalam posisi tidur yang mencetuskan simptom, lebih kerap bertukar posisi dan melaporkan kualiti tidur yang lebih rendah berbanding orang dewasa tanpa simptom semasa bangun.',
          source: 'Cary, Jacques & Briffa (2021), PLoS One',
          url: 'https://doi.org/10.1371/journal.pone.0260582',
        },
        {
          claim:
            'Satu tinjauan sistematik perbandingan tilam terkawal menyimpulkan bahawa tilam sederhana keras yang boleh dilaras sendiri tekanan anginnya paling optimum untuk keselesaan tidur, kualiti tidur dan penjajaran tulang belakang.',
          source: 'Radwan et al. (2015), Sleep Health',
          url: 'https://doi.org/10.1016/j.sleh.2015.08.001',
        },
        {
          claim:
            'Tidur terlentang selepas 28 minggu kehamilan mungkin meningkatkan risiko kelahiran mati; posisi paling selamat untuk mula tidur ialah mengiring, kiri atau kanan, dan jika terjaga dalam posisi terlentang, pusing semula ke sisi.',
          source: 'NHS, "Preventing stillbirth" (page last reviewed 24 April 2024)',
          url: 'https://www.nhs.uk/conditions/stillbirth/prevention/',
        },
        {
          claim:
            'Sakit belakang bersama kebas atau lemah pada kedua-dua kaki, hilang rasa di sekitar kemaluan atau dubur, atau perubahan pundi kencing atau usus memerlukan jagaan kecemasan.',
          source: 'NHS, "Back pain" (page last reviewed 5 March 2026)',
          url: 'https://www.nhs.uk/conditions/back-pain/',
        },
      ],
      draft: false,
    },
  {
      // ms edition of pc065 (2026-12-10). Targets "bantal untuk sakit leher" (90/mo, SD 22,
      // mixed intent including informational), with "bantal sakit leher" (30/mo, SD 44) and
      // "bantal ergonomik" (20/mo) alongside it (Ubersuggest MY, locId 2458, language ms,
      // 2026-12-10). Malay searchers also type the English "pillow for neck pain" (390/mo with
      // language ms); that term is left to the English page, not used in this edition's headings.
      // "bantal leher" (390/mo) was rejected as the primary: it mostly means the U-shaped travel
      // pillow ("bantal leher travel" 110/mo), which this post says is not a sleeping pillow.
      // Keeps every block of the English. Links /ms/blog/sleeping-position (its ms edition was
      // built the same day).
      // tech-neck has no ms edition, so that line is plain text. Links /ms/blog/stiff-neck.
      slug: 'best-pillow-for-neck-pain',
      title: 'Bantal untuk Sakit Leher: Ketinggian, Kekerasan dan Bahan',
      description:
        'Cara memilih bantal untuk sakit leher: ketinggian ikut posisi tidur, lembut atau keras, bahan yang sesuai dengan cuaca panas Malaysia, dan bila perlu tukar bantal.',
      datePublished: '2026-12-10',
      author: 'Persistence Chiropractic Care',
      linksTo: 'neck-pain',
      heroImage: {
        src: '/img/pillow-neck-pain-hero.webp',
        alt: 'Ilustrasi seorang wanita tidur mengiring di atas katil, kepalanya di atas sebiji bantal putih yang mengekalkan kepala dan lehernya selari dengan tulang belakang',
      },
      keyTakeaways: [
        {
          q: 'Apakah bantal terbaik untuk sakit leher?',
          a: 'Bantal yang mengekalkan kepala anda selari dengan tulang belakang dalam posisi anda tidur, dan kekal pada ketinggian itu sepanjang malam. Tiada satu jenis atau jenama yang sesuai untuk semua orang, kerana ketinggian yang betul bergantung pada saiz badan, tilam dan cara anda tidur.',
        },
        {
          q: 'Berapa tinggi bantal untuk sakit leher?',
          a: 'Untuk yang tidur mengiring, lebih kurang jarak dari pangkal leher ke hujung luar bahu. Untuk yang tidur telentang, lebih rendah, dengan sokongan di bawah lengkung leher supaya dagu tidak tertolak ke bawah. Yang tidur meniarap perlukan bantal yang sangat nipis atau tanpa bantal.',
        },
        {
          q: 'Bantal lembut atau keras yang lebih baik untuk sakit leher?',
          a: 'Biasanya sederhana hingga sederhana keras: cukup keras supaya tidak leper di bawah kepala menjelang pagi. Yang tidur mengiring cenderung perlukan yang lebih keras dan yang tidur meniarap yang paling lembut. Kalau anda selalu melipat atau menyusun bantal, ia mungkin terlalu lembut.',
        },
        {
          q: 'Bahan bantal apa yang sesuai untuk cuaca panas dan lembap seperti Malaysia?',
          a: 'Lateks asli berlubang udara mengekalkan ketinggian dan cenderung lebih sejuk. Memory foam menyokong dengan baik tetapi boleh terasa panas kecuali jika ia jenis cebisan atau berlubang udara. Bantal gentian cepat leper dan bulu pelepah hilang ketinggian semalaman. Apa pun pilihan anda, gunakan sarung yang boleh dibasuh.',
        },
        {
          q: 'Bila patut tukar bantal?',
          a: 'Bila ia tidak lagi kembali ke bentuk asal selepas dilipat dua, sudah bergumpal atau leper, atau anda mula lebih kerap bangun dengan leher kejang. Bantal gentian yang murah boleh sampai ke tahap itu dalam setahun dua; lateks dan busa yang baik biasanya tahan lebih lama.',
        },
      ],
      faqs: [
        {
          q: 'Lebih baik tidur tanpa bantal kalau sakit leher?',
          a: 'Hanya untuk sesetengah orang yang tidur meniarap. Kalau anda tidur telentang atau mengiring, tanpa bantal kepala anda lebih rendah daripada tulang belakang dan leher terlentur sepanjang malam, yang biasanya membuatkan kejang lebih teruk, bukan lebih baik.',
        },
        {
          q: 'Bantal servikal atau bantal berkontur bagus untuk sakit leher?',
          a: 'Ia boleh sesuai untuk yang tidur telentang dan suka sokongan di lekuk leher. Baring di atas bonggolnya dalam posisi biasa anda sebelum membeli: kalau ia menolak dagu ke bawah atau menyengetkan kepala, ia terlalu tinggi untuk anda. Banyak yang ada tepi tinggi dan tepi rendah, jadi cuba kedua-duanya.',
        },
        {
          q: 'Bantal baharu boleh buat sakit leher lebih teruk pada mulanya?',
          a: 'Sedikit kejang untuk beberapa malam pertama memang biasa semasa badan menyesuaikan diri dengan ketinggian yang berbeza. Kalau leher jelas lebih teruk selepas seminggu atau lebih, bantal itu mungkin terlalu tinggi atau terlalu rendah untuk anda, jadi laraskan atau tukar.',
        },
        {
          q: 'Perlu tukar bantal kalau pagi ini saya salah bantal?',
          a: 'Belum lagi. Leher kejang selepas satu malam yang tidak elok, yang ramai orang di sini panggil salah bantal, biasanya reda dalam beberapa hari dengan pergerakan yang lembut. Kalau ia asyik berulang, semak ketinggian bantal anda dan sejauh mana ia sudah leper.',
        },
        {
          q: 'Bantal yang mahal lebih bagus untuk sakit leher?',
          a: 'Bukan kerana harganya. Bantal mahal pada ketinggian yang salah tetap bantal yang salah. Tumpukan usaha pada ketinggian dan kekerasan yang betul, dan pada bantal yang kekal bentuknya dalam cuaca panas kita.',
        },
        {
          q: 'Bantal yang betul boleh hilangkan sakit leher?',
          a: 'Ia boleh mengurangkan satu sumber tekanan pada leher pada waktu malam, dan itu mungkin cukup untuk kejang yang paling teruk semasa bangun tidur. Sakit leher yang bertambah sepanjang hari, asyik berulang atau merebak ke lengan biasanya ada punca lain dan berbaloi dinilai.',
        },
      ],
      citations: [
        {
          claim:
            'Satu tinjauan sistematik dan meta-analisis terhadap bantal mendapati bantal lateks (getah) dan bantal spring sedikit mengurangkan sakit leher dan simptom semasa bangun tidur dalam kalangan orang dewasa dengan sakit leher kronik, dan kedudukan tulang leher lebih bergantung pada bentuk dan ketinggian bantal berbanding bahannya.',
          source: 'Pang, Tsang & Fu (2021), Clinical Biomechanics',
          url: 'https://doi.org/10.1016/j.clinbiomech.2021.105353',
        },
        {
          claim:
            'Satu tinjauan sistematik terhadap penerbitan tentang bantal dari 2015 hingga 2024 mendapati tiada jenis bantal (lateks, busa atau biasa) yang jelas lebih baik daripada yang lain untuk sakit leher kronik.',
          source: 'Ghosh, Goyal & Goyal (2025), Rehabilitación',
          url: 'https://doi.org/10.1016/j.rh.2025.100922',
        },
        {
          claim:
            'Dalam satu perbandingan lapangan secara buta melibatkan orang yang tidur mengiring, bantal bulu pelepah paling kerap menyebabkan leher kejang, sakit kepala dan sakit lengan semasa bangun tidur, dan bantal lateks paling jarang, manakala bantal busa berkontur tidak lebih baik daripada bantal busa biasa.',
          source: 'Gordon, Grimmer-Somers & Trott (2010), Journal of Pain Research',
          url: 'https://doi.org/10.2147/JPR.S10880',
        },
        {
          claim:
            'Satu tinjauan tentang ketinggian bantal tidak menemui kesimpulan yang kukuh tentang ketinggian terbaik untuk tidur telentang atau mengiring, dan menyenaraikan ukuran badan antara faktor yang menentukannya.',
          source: 'Lei et al. (2021), Healthcare',
          url: 'https://doi.org/10.3390/healthcare9101333',
        },
        {
          claim:
            'Malaysia mempunyai kelembapan yang tinggi: purata kelembapan relatif maksimum harian tidak banyak berbeza dari satu tempat ke tempat lain dan melebihi 94%.',
          source: 'Malaysian Meteorological Department (MetMalaysia), "Climate of Malaysia"',
          url: 'https://www.met.gov.my/en/pendidikan/iklim-malaysia/',
        },
        {
          claim:
            'Kelembapan relatif dalam rumah ialah faktor utama kelangsungan hidup hama habuk rumah; mengekalkan purata kelembapan relatif harian di bawah 50% menyekat pertumbuhan populasinya.',
          source: 'Arlian, Neal & Vyszenski-Moher (1999), Journal of Allergy and Clinical Immunology',
          url: 'https://doi.org/10.1016/S0091-6749(99)70298-8',
        },
      ],
      draft: false,
    },
  {
    // ms edition of pc068 (2026-12-10). KEYWORD: "pinggang terseliuh", 90/mo (SD 12; Ubersuggest,
    // locId 2458, monthly data to Mar 2026, steady at 50 to 110), with the word-order twin
    // "terseliuh pinggang" 30, "urat pinggang" 30, "salah urat pinggang" 20 and the broader
    // "salah urat" 90 (any body part) carried in the intro and one FAQ. Too small: "sakit pinggang
    // lepas angkat berat" 10, "sakit pinggang angkat barang" 0. English terms queried with
    // language ms ("pulled back muscle" 170, "back strain" 390) mirror the English demand the
    // English post already serves, so they are not this edition's target. The ms back-pain page
    // owns "sakit pinggang": this post links to it once and does not use it as its keyword. MY
    // SERP not checked (no Ubersuggest collection, Firecrawl out of credits). Links only to
    // pages live in ms: sciatica, slipped-disc, back-pain, sports-injury-rehabilitation. Local
    // touches kept from the English: ampaian, tong gas 14kg, the Raya or CNY clean; added: a
    // FAQ on urut for salah urat. Same illustrations as the English. Not yet read by a
    // Malay-speaking reviewer.
    slug: 'pulled-back-muscle',
    title: 'Pinggang Terseliuh (Salah Urat): Apa Perlu Buat dan Cara Angkat Barang',
    description:
      'Pinggang terseliuh selepas angkat barang dapur, baju basah atau anak? Apa perlu buat pada hari pertama, berapa lama ia pulih, cara angkat yang betul dan bila perlu diperiksa.',
    datePublished: '2026-12-10',
    author: 'Persistence Chiropractic Care',
    linksTo: 'back-pain',
    heroImage: {
      src: '/img/lifting-laundry-basket.webp',
      alt: 'Ilustrasi seorang wanita dilihat dari sisi mengangkat bakul baju yang penuh, kaki dibuka, pinggul dan lutut sedikit bengkok dan bakul dipegang rapat ke pinggang',
    },
    keyTakeaways: [
      {
        q: 'Apa perlu buat bila pinggang terseliuh selepas angkat barang?',
        a: 'Terus bergerak perlahan-lahan dengan berjalan sekejap dan buat aktiviti harian yang ringan, dan guna tuam panas atau pek ais berbalut tuala supaya lebih selesa. Elakkan angkat barang berat pada beberapa hari pertama dan jangan berbaring terlalu lama. Ahli farmasi boleh mencadangkan ubat tahan sakit yang sesuai untuk anda.',
      },
      {
        q: 'Berapa lama pinggang terseliuh baru pulih?',
        a: 'Kebanyakan orang rasa jauh lebih baik dalam satu hingga dua minggu dan pulih dalam beberapa minggu. Rasa kaku dan berhati-hati semasa membongkok boleh kekal sedikit lebih lama. Sakit yang tidak berkurang selepas seminggu dua elok diperiksa.',
      },
      {
        q: 'Apa cara yang betul untuk angkat barang berat?',
        a: 'Berdiri rapat dengan kaki dibuka, bengkok sedikit di pinggul, lutut dan belakang, peluk barang rapat ke pinggang, angkat dengan lancar dan pusing dengan kaki, bukan memulas pinggang. Kalau terlalu berat untuk diangkat dengan senang, bahagikan, tolak atau minta tolong.',
      },
    ],
    faqs: [
      {
        q: 'Pinggang terseliuh patut tuam panas atau sejuk?',
        a: 'Kedua-duanya boleh, jadi guna yang mana terasa lebih selesa. Ramai yang suka pek ais berbalut tuala selama 10 hingga 15 minit pada hari pertama atau kedua, dan tuam panas untuk otot kaku dan kejang selepas itu. Jangan letak terus pada kulit, dan jangan tertidur di atas pad pemanas.',
      },
      {
        q: 'Boleh pergi kerja bila pinggang terseliuh?',
        a: 'Biasanya boleh. Kerja meja tidak mengapa asalkan anda bangun setiap 30 minit atau lebih kurang. Kerja fizikal mungkin perlu tugas yang lebih ringan untuk beberapa hari, tetapi bercuti berminggu-minggu jarang membantu pinggang pulih.',
      },
      {
        q: 'Salah urat pinggang, patut pergi urut?',
        a: 'Urutan yang lembut boleh terasa lega dan membantu otot yang kejang rasa lebih longgar. Urutan yang terlalu kuat pada otot yang baru terseliuh pula boleh membuat sakit bertambah, jadi kalau pinggang lebih teruk pada hari berikutnya, berhenti. Bila sakit menjalar ke kaki, datang bersama kebas atau lemah, atau tidak berkurang selepas seminggu dua, dapatkan penilaian dahulu.',
      },
      {
        q: 'Perlu pakai tali pinggang sokongan belakang semasa angkat barang?',
        a: 'Tali pinggang sokongan boleh membuat pinggang yang sakit terasa lebih stabil untuk beberapa hari. Memakainya sepanjang masa tidak banyak mencegah terseliuh lagi dan boleh membuat anda terlalu bergantung padanya. Membina kekuatan dan mengangkat dengan barang rapat ke badan lebih berguna.',
      },
      {
        q: 'Boleh kiropraktor bantu pinggang terseliuh?',
        a: 'Kebanyakan pinggang terseliuh pulih dengan pergerakan dan masa, jadi anda mungkin tidak memerlukan apa-apa jagaan langsung. Jika ia lambat pulih, asyik berulang, atau anda tidak pasti ia memang terseliuh, kiropraktor boleh menilainya, memeriksa tanda bahaya, dan menggunakan pelarasan, kerja tisu lembut dan senaman jika sesuai untuk anda.',
      },
    ],
    citations: [
      {
        claim:
          'Cara asas mengangkat dengan selamat: rancang angkatan, pegang beban rapat ke pinggang dengan bahagian paling berat dekat dengan badan, berdiri stabil dengan kaki dibuka, mulakan dengan sedikit bengkok di belakang, pinggul dan lutut berbanding membongkok penuh atau mencangkung dalam, elakkan memusing atau condong ke sisi, bergerak dengan lancar, dan jangan angkat lebih daripada yang mampu dengan senang.',
        source: 'UK Health and Safety Executive, "Manual handling at work: How to handle and lift loads"',
        url: 'https://www.hse.gov.uk/msd/manual-handling/good-handling-technique.htm',
      },
      {
        claim:
          'Satu tinjauan sistematik dengan analisis gabungan tidak menemui tanda bahawa membongkokkan belakang bawah semasa mengangkat ialah faktor risiko sakit belakang bawah bermula atau berterusan.',
        source: 'Saraceni et al. (2020), Journal of Orthopaedic and Sports Physical Therapy',
        url: 'https://doi.org/10.2519/jospt.2020.9218',
      },
      {
        claim:
          'Satu ulasan klinikal berhujah bahawa angkat secara mencangkung belum ditunjukkan lebih mencegah sakit belakang bawah berbanding angkat secara membongkok, dan teknik mengangkat patut sesuai dengan orang dan tugasnya.',
        source: 'Washmuth, McAfee & Bickel (2022), International Journal of Sports Physical Therapy',
        url: 'https://doi.org/10.26603/001c.30023',
      },
      {
        claim:
          'Nasihat dan latihan teknik mengendalikan beban, dengan atau tanpa alat bantu mengangkat, tidak mencegah sakit belakang dalam kalangan pekerja berbanding tiada intervensi atau intervensi lain.',
        source: 'Verbeek et al. (2011), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD005958.pub3',
      },
      {
        claim:
          'Bagi sakit belakang bawah akut, mereka yang dinasihatkan untuk kekal aktif mengalami sakit yang sedikit kurang dan fungsi yang sedikit lebih baik berbanding mereka yang dinasihatkan berehat di katil.',
        source: 'Dahm et al. (2010), Cochrane Database of Systematic Reviews',
        url: 'https://doi.org/10.1002/14651858.CD007612.pub2',
      },
      {
        claim:
          'Sakit belakang biasanya bertambah baik dalam beberapa minggu, dan otot yang terseliuh ialah punca yang lazim. Kekal aktif, ubat tahan sakit anti-radang jika sesuai, dan pek ais atau pek panas berbalut tuala boleh membantu; paracetamol seorang diri tidak disyorkan untuk sakit belakang. Sakit belakang dengan lemah atau kebas pada kedua-dua kaki, hilang rasa di sekitar kemaluan atau dubur, atau perubahan buang air kecil atau besar memerlukan jagaan kecemasan.',
        source: 'NHS, "Back pain"',
        url: 'https://www.nhs.uk/conditions/back-pain/',
      },
    ],
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
      // ms edition of pc067 (2026-12-10). Targets "kerusi ergonomik" (480/mo, SD 8, Ubersuggest
      // MY, locId 2458, transactional). "kerusi pejabat ergonomik" 140 and "kerusi ergonomik
      // terbaik" 30 in the same cluster; "kerusi pejabat" 1,600 and "harga kerusi pejabat" 170 are
      // shop intent; every Malay guide or back-pain variant measures 0 ("kerusi ergonomik sakit
      // belakang", "kerusi sakit belakang", "maksud kerusi ergonomik"). The English term searched
      // in Malay, "ergonomic chair" 6,600, is the English page's own head term, so this edition
      // takes the Malay one. SERP (Ubersuggest, collected 2026-11-18): an AI overview, then shop
      // category pages (musso.my, officepro.my, ctfurniture, Lazada) mixed with low-authority
      // Malay guides (niture.com.my "Panduan Kerusi Ergonomik" #3, sitzonechair "Panduan Terbaik
      // untuk Memilih Kerusi Ergonomik" #10, myyakin #11) and a soyacincau video; domain authority
      // 3 to 27 outside Facebook, YouTube and Lazada, so a clinic guide has room. Same blocks as the
      // English, same images with Malay alt. The English links to tech-neck and
      // lower-back-pain-exercises have no ms edition, so that line links to the ms posture-corrector
      // post instead. RM figures as in the English. No brands. All figures are AI illustrations, so
      // no alt carries the Cheras modifier. Not yet read by a Malay-speaking reviewer or Valerie.
      slug: 'ergonomic-chair',
      title: 'Kerusi Ergonomik: Cara Pilih dan Laras Ikut Badan Anda',
      description:
        'Cara memilih kerusi ergonomik yang muat badan anda dan melarasnya di meja kerja: ketinggian, kedalaman, sokongan lumbar, mesh dalam cuaca panas dan bajet.',
      datePublished: '2026-12-10',
      author: 'Persistence Chiropractic Care',
      linksTo: 'posture-correction',
      heroImage: {
        src: '/img/ergonomic-chair-setup.webp',
        alt: 'Ilustrasi seorang wanita dilihat dari sisi, duduk di meja di atas kerusi pejabat jaring hitam, kaki rata di lantai dan belakang bersandar, menaip dengan lengan bawah mendatar di sebelah tempat letak tangan, bahagian atas monitor sama paras atau sedikit di bawah paras matanya',
      },
      keyTakeaways: [
        {
          q: 'Apa yang perlu dicari pada kerusi ergonomik?',
          a: 'Ketinggian dan kedalaman tempat duduk yang boleh dilaras, sokongan lumbar yang boleh dinaikkan dan diturunkan, sandaran yang boleh condong dengan ketegangan yang boleh ditetapkan, dan tempat letak tangan yang cukup rendah supaya bahu boleh rehat. Sandaran mesh sesuai untuk kebanyakan rumah di Malaysia. Setiap julat perlu muat dengan badan anda, jadi cuba duduk dulu sebelum beli.',
        },
        {
          q: 'Bagaimana cara melaras kerusi ergonomik?',
          a: 'Mula dengan ketinggian, supaya kaki rata dan lutut lebih kurang sama paras dengan pinggul. Kemudian kedalaman tempat duduk, tinggalkan dua atau tiga jari di belakang lutut, sokongan lumbar pada lekuk belakang bawah, ketegangan sandaran, dan tempat letak tangan tepat di bawah lengan bawah. Selepas itu, bawa papan kekunci dan skrin kepada anda.',
        },
        {
          q: 'Boleh ke kerusi ergonomik hilangkan sakit belakang?',
          a: 'Tidak dengan sendirinya. Kerusi yang sesuai boleh menjadikan duduk lebih selesa, tetapi bangun setiap 30 hingga 45 minit sama penting dengan kerusi itu. Sakit yang merebak ke kaki atau lengan, terus berulang atau berlarutan lebih daripada beberapa minggu patut diperiksa.',
        },
      ],
      faqs: [
        {
          q: 'Kerusi ergonomik berbaloi ke?',
          a: 'Kalau anda duduk beberapa jam hampir setiap hari, kerusi yang muat badan anda biasanya berbaloi, kerana anda menggunakannya lebih daripada hampir semua barang lain yang anda ada. Ia kurang berbaloi kalau tak pernah dilaras. Untuk sejam dua sehari, kerusi biasa yang elok dengan kusyen di belakang pinggang mungkin sudah cukup.',
        },
        {
          q: 'Berapa bajet untuk kerusi ergonomik di Malaysia?',
          a: 'Cukup untuk mendapatkan pelarasan yang badan anda perlukan. Di kedai di Malaysia pada akhir 2026, kerusi bawah kira-kira RM500 selalunya tiada pelarasan kedalaman tempat duduk dan tempat letak tangan yang cukup rendah. Lebih kurang RM500 hingga RM1,500 biasanya merangkumi semua yang kebanyakan orang perlukan jika duduk enam jam atau lebih pada hari bekerja. Lebih daripada itu, wang tambahan kebanyakannya untuk bahagian yang lebih tahan lasak, pelarasan yang lebih halus dan waranti yang lebih panjang.',
        },
        {
          q: 'Perlu ke kerusi ergonomik yang ada penyandar kepala?',
          a: 'Hanya jika anda bersandar ke belakang pada siang hari, untuk panggilan telefon, membaca atau rehat sekejap. Semasa menaip, anda duduk ke depan dan kepala tidak sepatutnya bersandar padanya. Jika jarang bersandar, tak perlu penyandar kepala; belanjakan wang itu untuk tempat duduk dan sokongan lumbar yang lebih baik.',
        },
        {
          q: 'Kerusi gaming bagus untuk belakang ke?',
          a: 'Ada yang bagus, banyak yang tidak. Gaya kerusi lumba selalunya ada penyokong sisi yang tetap, tiada pelarasan kedalaman tempat duduk, dan bantal lumbar serta bantal leher longgar yang akhirnya berada di tempat yang salah. Nilai kerusi gaming dengan pelarasan yang sama seperti kerusi lain.',
        },
        {
          q: 'Berapa lama untuk biasa dengan kerusi ergonomik baharu?',
          a: 'Beberapa hari hingga dua minggu. Kerusi yang menyokong badan dengan cara berbeza boleh terasa pelik pada mulanya. Jika masih ada bahagian yang tertekan atau lenguh selepas dua minggu, laras sekali lagi sebelum membuat keputusan bahawa kerusi itu tak sesuai dengan anda.',
        },
      ],
      citations: [
        {
          claim:
            'Sandaran kerusi patut ada sokongan lumbar yang boleh dilaras ketinggiannya dan muat pada lekuk belakang bawah; ketinggian tempat duduk betul apabila seluruh tapak kaki rata di lantai; dan tempat duduk patut menyokong sebahagian besar peha tanpa menyentuh belakang lutut.',
          source: 'US Occupational Safety and Health Administration (OSHA), Computer Workstations eTool: Chairs',
          url: 'https://www.osha.gov/etools/computer-workstations/components/chairs',
        },
        {
          claim:
            'Sandaran yang boleh condong membolehkan sebahagian berat badan atas dipindahkan ke kerusi, dan ketegangan condong patut membolehkan pengguna bersandar ke belakang dengan usaha minimum sambil masih menyokong belakang.',
          source: 'Department of Occupational Safety and Health Malaysia, Guidelines on Occupational Safety and Health for Seating at Work 2024',
          url: 'https://dosh.gov.my/wp-content/uploads/2025/12/On-Occupational-Safety-And-Health-For-Seating-At-Work-2024-kecik.pdf',
        },
        {
          claim:
            'Ketinggian dan tonjolan sokongan lumbar yang disukai berbeza mengikut umur, jantina, saiz badan, postur dan citarasa sendiri, dan tiada kedalaman lumbar tertentu yang disyorkan. Duduk lama boleh menyebabkan rasa tidak selesa, jadi pekerja yang duduk patut boleh menukar kedudukan, berdiri, bergerak dan berehat sekejap.',
          source: 'Department of Occupational Safety and Health Malaysia, Guidelines on Occupational Safety and Health for Seating at Work 2024 (sections 6.4, 7.1.4 and 7.5.2)',
          url: 'https://dosh.gov.my/wp-content/uploads/2025/12/On-Occupational-Safety-And-Health-For-Seating-At-Work-2024-kecik.pdf',
        },
        {
          claim:
            'Pekerja pejabat yang menerima kerusi yang sangat mudah dilaras bersama latihan ergonomik pejabat mengalami kurang pertambahan simptom otot dan tulang sepanjang hari bekerja selepas 12 bulan; latihan sahaja tidak mengurangkan pertambahan itu.',
          source: 'Amick et al. (2003), Spine',
          url: 'https://doi.org/10.1097/01.brs.0000099740.87791.f7',
        },
        {
          claim:
            'Tinjauan terhadap 41 ulasan tidak menemui kata sepakat bahawa postur tulang belakang atau aktiviti seperti duduk, berdiri atau membongkok menyebabkan sakit belakang bawah; ada kaitan, tetapi bukan sebab dan akibat.',
          source: 'Swain, Pan, Owen, Schmidt & Belavy (2020), Journal of Biomechanics',
          url: 'https://doi.org/10.1016/j.jbiomech.2019.08.006',
        },
        {
          claim:
            'Malaysia mempunyai kelembapan yang tinggi: purata kelembapan relatif maksimum harian tidak banyak berbeza dari satu tempat ke tempat lain dan melebihi 94%.',
          source: 'Malaysian Meteorological Department (MetMalaysia), "Climate of Malaysia"',
          url: 'https://www.met.gov.my/en/pendidikan/iklim-malaysia/',
        },
      ],
      // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
      lastReviewed: '2026-12-23',
      draft: false,
    },
]
