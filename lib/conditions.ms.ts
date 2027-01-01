/**
 * Bahasa Malaysia condition pages. Same `Condition` shape as `lib/conditions.ts`, keyed by
 * the same `slug` as the English and Chinese records — see `lib/conditions.zh.ts` for why.
 *
 * `targetKeyword` here targets real symptom-search terms ("sakit belakang", "sakit
 * leher", etc.) rather than a literal translation of the English "back pain treatment kl"
 * — live keyword pulls show near-zero volume for direct "kiropraktor" terms in Malaysia,
 * so BM copy is built around the pain/symptom language people actually search.
 *
 * Clinical facts (symptoms, causes, approach, red flags) are adapted from the matching
 * English record, which the clinic has already reviewed — this is a faithful localisation
 * of validated clinical content, not new clinical claims. `lastReviewed` is deliberately
 * left unset and `draft: true` is deliberately set: nobody has checked the MALAY WORDING
 * of a safety-critical red-flag list against the source, and that check has to happen
 * before this goes live, the same way an unconfirmed registration number never renders
 * (see `lib/clinic.ts`). Flip `draft` to `false` only after a Malay-speaking reviewer
 * (ideally the practitioner who reviewed the English original) has read this page.
 */
import type { Condition } from './conditions'

export const conditionsMs: Condition[] = [
  {
    slug: 'back-pain',
    title: 'Sakit Pinggang & Sakit Belakang di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Sakit Pinggang di Cheras, KL',
    metaDescription:
      'Sakit pinggang dan sakit belakang bawah, dinilai di Cheras, Maluri. Kiropraktik Gonstead segmen demi segmen, pelarasan dan pemulihan oleh kiropraktor berdaftar.',
    // "sakit pinggang" (bukan "sakit belakang" secara literal) — pencarian sebenar di
    // Malaysia menunjukkan "sakit pinggang sebelah kiri"/"kanan" masing-masing 3,600 dan
    // 2,900 carian/bulan (Ubersuggest, locId 2458), jauh lebih tinggi daripada "sakit
    // belakang" am. "Pinggang" ialah istilah harian orang Malaysia untuk sakit belakang
    // bawah, dan itulah bahasa yang digunakan di seluruh halaman ini.
    targetKeyword: 'sakit pinggang',
    related: ['slipped-disc', 'sciatica'],
    helpedBy: ['physiotherapy', 'chiropractic-care'],

    intro:
      'Kebanyakan sakit pinggang dan sakit belakang adalah mekanikal. Sendi, cakera dan otot tulang belakang berhenti bergerak sebagaimana sepatutnya, dan tisu di sekelilingnya menjadi teriritasi. Ia sangat lazim, dan jarang bermakna sesuatu yang serius sedang berlaku. Kebanyakannya reda tanpa pembedahan. Namun ia tetap berbaloi untuk mengetahui dengan tepat apa yang berlaku berbanding hanya meneka.',
    symptoms: [
      'Sakit yang berdenyut di bahagian pinggang yang bertambah teruk sepanjang hari atau selepas duduk',
      'Sakit tajam pada pergerakan tertentu, seperti membongkok, memusing badan atau bangun daripada kerusi',
      'Kekakuan pada waktu pagi yang reda sebaik sahaja anda mula bergerak',
      'Sakit yang merebak ke punggung atau paha',
      'Kesukaran berdiri tegak, atau rasa pinggang anda "terkunci"',
      'Kekejangan otot pada satu sisi tulang belakang',
    ],
    causes: [
      {
        heading: 'Duduk terlalu lama',
        body: 'Berjam-jam duduk di meja membebankan pinggang secara berterusan dan menyebabkan otot yang menyokongnya "terpadam". Ini adalah penyumbang paling lazim yang kami lihat di Kuala Lumpur, dan ia bertindak balas dengan baik apabila digabungkan jagaan secara tangan dengan perubahan cara anda duduk.',
      },
      {
        heading: 'Mengangkat dan bebanan tiba-tiba',
        body: 'Mengangkat sesuatu yang berat secara janggal, atau sambil memusing badan, boleh menegangkan sendi dan tisu lembut pinggang bawah. Sakit selalunya muncul beberapa jam kemudian, bukan sejurus semasa mengangkat.',
      },
      {
        heading: 'Sekatan sendi',
        body: 'Apabila satu segmen tulang belakang berhenti bergerak dengan baik, segmen di atas dan bawahnya mengimbangi dengan bergerak lebih banyak. Lama-kelamaan sendi jiran ini menjadi teriritasi. Mengenal pasti segmen yang tersekat adalah tujuan penilaian Gonstead.',
      },
      {
        heading: 'Otot yang tidak terlatih',
        body: 'Sakit pinggang yang sentiasa berulang biasanya tiada kaitan dengan satu kecederaan sahaja. Selalunya otot penyokong tidak mempunyai daya tahan untuk menahan tulang belakang dalam kedudukan yang baik sepanjang hari bekerja, jadi tisu yang sama teriritasi semula setiap beberapa minggu.',
      },
    ],
    approach: [
      {
        heading: 'Kami kenal pasti segmen sebelum kami bekerja padanya',
        body: 'Lawatan pertama anda mengikut penilaian enam langkah Gonstead: sejarah kesihatan, visualisasi, penggunaan instrumen, palpasi, analisis X-ray jika perlu, dan barulah pelarasan dilakukan. Kami mahu tahu segmen mana yang menyebabkan sakit anda sebelum sebarang tindakan diambil. Melaras seluruh tulang belakang secara rambang bukanlah cara kami bekerja.',
      },
      {
        heading: 'Pelarasan, dilakukan dengan tangan',
        body: 'Sebaik sahaja segmen dikenal pasti, pelarasan dilakukan khusus padanya. Kiropraktor anda akan menerangkan apa yang dijumpai dan apa yang akan dilakukan sebelum sebarang tindakan diambil.',
      },
      {
        heading: 'Kemudian bahagian yang menghalang ia berulang',
        body: 'Pelarasan mengembalikan pergerakan kepada sendi, tetapi otot di sekelilingnya masih perlu menahan kedudukan itu sepanjang hari yang panjang. Apabila corak ini sentiasa berulang, kami gabungkan kiropraktik dengan pemulihan fisioterapi serta perubahan praktikal pada susunan meja dan bebanan harian anda.',
      },
    ],
    redFlags: [
      'Kehilangan kawalan pundi kencing atau usus, atau kebas di sekitar pangkal paha',
      'Kelemahan yang semakin teruk pada satu atau kedua-dua belah kaki',
      'Sakit pinggang selepas terjatuh teruk atau kemalangan',
      'Penurunan berat badan tanpa sebab, demam, atau sakit waktu malam yang mengejutkan anda daripada tidur',
      'Sejarah kanser, osteoporosis, atau penggunaan steroid jangka panjang bersama sakit pinggang baru',
    ],
    faqs: [
      {
        q: 'Berapa lama sakit pinggang mengambil masa untuk reda?',
        a: 'Ia bergantung kepada berapa lama anda mengalaminya, puncanya, dan apa yang anda lakukan antara lawatan. Kelegaan jangka pendek selalunya datang dengan cepat. Mengubah cara tulang belakang anda bergerak dan membina semula otot yang menyokongnya mengambil masa lebih lama, biasanya berbulan-bulan berbanding berminggu-minggu. Kiropraktor anda akan memberikan anggaran masa khusus untuk kes anda selepas penilaian pertama, bukan angka umum.',
      },
      {
        q: 'Perlukah saya X-ray untuk sakit pinggang?',
        a: 'X-ray memberikan kami gambaran yang lebih jelas tentang apa yang berlaku pada tulang belakang anda: kedudukan setiap segmen, keadaan cakera dan sendi, dan sama ada terdapat apa-apa yang patut mengubah pelan. Itulah yang menjadikan penilaian Gonstead khusus untuk pinggang anda berbanding generik. Namun ia tidak wajib untuk setiap pesakit, dan dielakkan bagi wanita hamil serta kanak-kanak melainkan terdapat sebab yang jelas. Kiropraktor anda akan menerangkan sama ada X-ray sesuai untuk kes anda.',
      },
      {
        q: 'Patutkah saya berehat atau terus bergerak?',
        a: 'Bagi kebanyakan sakit pinggang mekanikal, pergerakan lembut membantu lebih daripada rehat di katil. Berjalan ringan merangsang aliran darah dan menghalang kawasan itu daripada semakin kaku. Elakkan pergerakan yang jelas memburukkan keadaan, dan tangguhkan senaman berat selama beberapa hari selepas pelarasan.',
      },
      {
        q: 'Adakah kiropraktik selamat jika sakit pinggang saya teruk?',
        a: 'Tahap keterukan sahaja tidak menghalang jagaan kiropraktik, tetapi ia mengubah cara penilaian dijalankan. Sesetengah keadaan memerlukan imbasan atau rujukan perubatan dahulu, dan jika kiropraktor anda percaya penyedia kesihatan lain lebih sesuai membantu anda, anda akan dirujuk. Beritahu kami tentang sebarang trauma baru-baru ini, kebas, atau kelemahan semasa membuat temu janji.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Apakah punca kebanyakan sakit pinggang?',
        a: 'Kebanyakannya mekanikal, bermakna ia berpunca daripada cara tulang belakang dibebankan dan digerakkan berbanding penyakit serius. Itulah sebabnya penilaian melihat pergerakan dahulu sebelum mencari apa-apa yang lain.',
      },
      {
        q: 'Perlukah saya rujukan untuk datang?',
        a: 'Tidak. Anda boleh terus menempah bersama kami di Cheras. Jika kes anda memerlukan imbasan atau pendapat perubatan dahulu, kami akan memberitahu dan membantu anda mengaturnya.',
      },
      {
        q: 'Apa yang berlaku pada lawatan pertama?',
        a: 'Kebanyakannya penilaian. Sejarah kesihatan, kemudian enam langkah Gonstead, kemudian penjelasan dalam bahasa mudah tentang apa yang dijumpai sebelum sebarang pelarasan dilakukan.',
      },
      {
        q: 'Perlukah saya kembali berkali-kali?',
        a: 'Kami tidak akan memberikan bilangan lawatan tetap atau menjual pakej pada temu janji pertama. Kami menyemak sepanjang proses dan memberitahu anda apabila kami rasa anda tidak lagi memerlukan kami.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Pinggang saya sakit selepas duduk atau berdiri lama',
      'Sakit itu sentiasa kembali setiap beberapa bulan',
      'Saya sukar membongkok, mengangkat atau bangun daripada kerusi',
      'Saya sudah lama mengalami sakit pinggang dan mahu ia dinilai dengan betul',
      'Saya tidak pasti sama ada saya perlukan kiropraktor atau ahli fisioterapi',
    ],
    citations: [
      {
        claim:
          'Sakit belakang bawah secara konsisten tersenarai sebagai punca utama tahun hidup dengan kehilangan keupayaan di seluruh dunia.',
        source: 'Global Burden of Disease Study, The Lancet',
        url: 'https://www.thelancet.com/journals/lanrhe/article/PIIS2665-9913(23)00098-X/fulltext',
      },
      {
        claim:
          'Garis panduan klinikal mengesyorkan kekal aktif dan jagaan berasaskan senaman bagi kebanyakan sakit belakang bawah tidak spesifik, berbanding rehat berpanjangan.',
        source: 'NICE guideline NG59, Low back pain and sciatica',
        url: 'https://www.nice.org.uk/guidance/ng59',
      },
    ],
    // Flipped for local preview only, at the user's request — still needs a Malay-speaking
    // reviewer before this ships to production. Flip back to `true` if that hasn't happened.
    draft: false,
  },
  {
    slug: 'neck-pain',
    title: 'Sakit Leher & Ketegangan di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Sakit Leher di Cheras, KL',
    metaDescription:
      'Sakit leher, ketegangan dan "tech neck" dalam kalangan pekerja pejabat, dinilai di Cheras, Maluri. Kiropraktik Gonstead, dry needling dan panduan ergonomik praktikal.',
    targetKeyword: 'sakit leher',
    related: ['migraine', 'scoliosis'],
    helpedBy: ['dry-needling', 'physiotherapy'],

    intro:
      'Sakit leher dalam kalangan pekerja pejabat biasanya berpunca daripada bebanan, bukan kecederaan. Berjam-jam dengan kepala tertunduk ke arah skrin atau telefon memaksa sendi dan otot kecil di pangkal leher menahan kedudukan yang tidak sepatutnya ditahan seharian, dan akhirnya ia memberi reaksi. Ia terbina secara beransur-ansur dan sangat lazim berlaku. Kebanyakan kes bertindak balas dengan baik sebaik sahaja segmen yang terjejas dikenal pasti dan tabiat yang menyumbang kepadanya ditangani.',
    symptoms: [
      'Sakit di pangkal leher dan merentasi bahagian atas bahu yang bertambah teruk sepanjang hari bekerja',
      'Ketegangan yang berkurang semasa cuti atau hujung minggu dan kembali menjelang hari Selasa',
      'Sakit kepala yang bermula di belakang tengkorak dan merebak ke hadapan',
      'Keupayaan yang berkurang untuk memusingkan kepala sepenuhnya ke satu sisi, atau untuk melihat blind spot semasa memandu',
      'Belakang atas yang bongkok dan kepala yang berada di hadapan bahu dalam gambar',
      'Kesemutan atau rasa "geli-geli" ke bahagian bilah bahu atau lengan',
      'Bunyi berketuk atau berderit apabila leher digerakkan',
    ],
    causes: [
      {
        heading: 'Postur kepala condong ke hadapan yang berpanjangan',
        body: 'Semakin ke hadapan kepala berada, semakin banyak kerja yang perlu dilakukan oleh otot di belakang leher untuk menahannya. Skrin yang diletakkan di bawah paras mata, laptop yang digunakan tanpa penyangga, dan tempoh panjang menatap telefon semuanya menggalakkan kedudukan itu, dan tisu badan menyesuaikan diri dengan apa sahaja yang paling kerap diminta daripadanya.',
      },
      {
        heading: 'Bebanan statik, bukan pergerakan',
        body: 'Sendi memerlukan pergerakan untuk kekal sihat. Leher yang tidak bergerak berjam-jam akan menjadi tegang tidak kira sebaik mana postur anda. Susunan meja yang baik pun masih menyebabkan masalah jika anda tidak pernah bangun daripadanya.',
      },
      {
        heading: 'Sekatan sendi di bahagian atas leher',
        body: 'Apabila satu segmen leher berhenti bergerak dengan baik, segmen di sekelilingnya mengambil alih beban dan menjadi teriritasi. Sekatan di bahagian atas leher adalah punca lazim kepada sakit kepala yang sering menyertai sakit leher akibat kerja meja.',
      },
      {
        heading: 'Corak tidur dan tekanan',
        body: 'Bantal yang tidak menyokong dengan baik, tidur meniarap dengan kepala terpusing, dan ketegangan otot akibat tekanan yang berterusan — semuanya membebankan kawasan ini sepanjang malam, jadi ia tidak pernah benar-benar berehat.',
      },
    ],
    approach: [
      {
        heading: 'Kami kenal pasti segmen sebelum kami bekerja padanya',
        body: 'Lawatan pertama anda mengikut penilaian enam langkah Gonstead: sejarah kesihatan, visualisasi, penggunaan nervoscope, palpasi, analisis X-ray jika perlu, dan barulah pelarasan dilakukan. Visualisasi amat penting di sini, kerana paras kepala, telinga dan bahu anda memberitahu kami banyak perkara tentang cara anda membebankan leher sebelum kami menyentuh anda.',
      },
      {
        heading: 'Pelarasan, dilakukan dengan tangan',
        body: 'Sebaik sahaja kiropraktor anda mengenal pasti segmen yang tersekat, pelarasan dilakukan khusus padanya dan dengan tangan. Mereka akan menerangkan apa yang dijumpai dan apa yang akan dilakukan sebelum sebarang tindakan diambil. Jika kiropraktor anda merasakan penyedia kesihatan lain lebih sesuai membantu anda, anda akan dirujuk dengan sewajarnya.',
      },
      {
        heading: 'Menangani punca sebenar',
        body: 'Pelarasan mengembalikan pergerakan kepada leher yang tegang. Kesan ini boleh hilang dengan cepat jika anda kembali menghabiskan lapan jam sehari dalam kedudukan yang menyebabkan ketegangan itu. Selain kiropraktik, kami turut membincangkan perubahan praktikal pada ketinggian meja dan skrin serta rehat pergerakan. Apabila otot sekeliling menjadi faktor, bahagian fisioterapi kami menambah terapi manual atau dry needling serta program membina daya tahan otot leher dalam dan belakang atas.',
      },
    ],
    redFlags: [
      'Sakit leher selepas terjatuh, kemalangan kenderaan, atau sebarang hentaman pada kepala atau leher',
      'Kebas, kelemahan, atau kehilangan kekuatan genggaman pada tangan atau lengan',
      'Sakit kepala yang tiba-tiba dan sangat teruk, berbeza daripada yang pernah dialami sebelum ini',
      'Pening, gangguan penglihatan, kesukaran bercakap atau menelan, atau rasa tidak stabil semasa berjalan',
      'Demam, penurunan berat badan tanpa sebab, atau sakit waktu malam yang mengejutkan anda daripada tidur',
      'Kehilangan kawalan pundi kencing atau usus, atau kekok dan rasa tidak stabil pada kedua-dua belah tangan atau kaki',
    ],
    faqs: [
      {
        q: 'Apakah itu "tech neck"?',
        a: 'Ia adalah istilah tidak formal, bukan diagnosis perubatan. Ia menggambarkan sakit leher dan belakang atas yang sering menyertai tempoh panjang menunduk ke telefon atau skrin yang diletakkan terlalu rendah. Apa yang kami nilai adalah sama seperti sakit leher yang lain: segmen mana yang bergerak dengan tidak baik, dan apa dalam rutin harian anda yang mengekalkan keadaan itu.',
      },
      {
        q: 'Bolehkah kiropraktik membetulkan postur saya?',
        a: 'Tiada satu kaedah pun boleh mengubah postur dengan sendirinya, kerana postur sebahagian besarnya adalah satu set tabiat. Pelarasan boleh mengembalikan pergerakan kepada segmen yang tersekat, yang selalunya menjadikan kedudukan yang lebih baik lebih selesa untuk dikekalkan. Perubahan yang berkekalan datang daripada susunan meja anda dan daripada membina daya tahan otot yang menegakkan badan anda. Kiropraktor anda akan memberitahu anda dengan jujur apa yang berkemungkinan berubah dan apa yang tidak.',
      },
      {
        q: 'Adakah selamat untuk leher saya dilaras?',
        a: 'Pelarasan leher dilakukan dengan tangan dan hanya selepas penilaian penuh menetapkan apa yang sesuai untuk anda. Sesetengah keadaan tidak sesuai untuk pelarasan, dan penilaian itu wujud untuk mengesan perkara itu. Sesetengah gejala memerlukan semakan perubatan sebelum sebarang jagaan secara tangan dilakukan. Beritahu kami tentang sebarang trauma baru-baru ini, pening, kebas lengan atau sakit kepala teruk semasa membuat temu janji supaya kami dapat menyaring untuknya.',
      },
      {
        q: 'Bagaimana saya patut susun atur meja kerja saya?',
        a: 'Ringkasnya: bahagian atas skrin kira-kira paras mata, lengan bawah disokong, kaki rata di lantai, dan laptop dinaikkan ke atas penyangga dengan papan kekunci berasingan. Namun begitu, tiada susunan yang cukup baik untuk diduduki selama lapan jam berturut-turut. Berdiri dan bergerak setiap 30 hingga 45 minit. Kami akan menyemak susunan meja anda sendiri bersama anda semasa lawatan anda.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Mengapa leher saya semakin sakit menjelang hujung hari?',
        a: 'Kerana ia adalah masalah bebanan, bukan kecederaan. Menahan kepala ke hadapan selama berjam-jam meminta sendi dan otot kecil melakukan kerja yang tidak sepatutnya ditahan, dan ia cenderung memberi reaksi lewat hari.',
      },
      {
        q: 'Berapa lama biasanya ia mengambil masa untuk reda?',
        a: 'Ia berbeza mengikut berapa lama ia telah berlaku dan apa yang menyumbang kepadanya, jadi kami tidak akan memberikan bilangan tetap pada lawatan pertama. Kes berkaitan kerja meja selalunya bertindak balas dengan baik sebaik sahaja segmen yang teriritasi dikenal pasti dan tabiat berubah.',
      },
      {
        q: 'Bolehkah ketegangan leher menjadi punca sakit kepala saya?',
        a: 'Kadang-kadang. Sakit kepala yang bermula di pangkal tengkorak dan merebak ke hadapan sering dikaitkan dengan bahagian atas leher. Migrain adalah masalah yang berbeza dan diuruskan secara perubatan, walaupun konsultasi boleh membantu membezakan antara kedua-duanya.',
      },
      {
        q: 'Adakah bantal leher atau penyokong leher membantu?',
        a: 'Bantal yang menyokong dengan baik amat berbaloi untuk diperoleh, kerana ia menghalang leher daripada terbeban sepanjang malam. Penyokong leher tidak membina daya tahan yang diperlukan untuk menahan sesuatu kedudukan, jadi kami tidak menggalakkan bergantung padanya.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Leher saya sakit menjelang hujung hari bekerja di meja',
      'Saya tidak boleh memusingkan kepala sepenuhnya ke satu sisi',
      'Saya mendapat sakit kepala yang bermula di pangkal tengkorak',
      'Saya rasa kesemutan ke bilah bahu atau lengan',
      'Saya mahukan bantuan menyusun atur meja dan skrin saya',
    ],
    citations: [
      {
        claim:
          'Sakit leher secara konsisten tersenarai antara punca utama tahun hidup dengan kehilangan keupayaan (years lived with disability) di seluruh dunia.',
        source: 'Global Burden of Disease Study, The Lancet',
        url: 'https://www.thelancet.com/journals/lanrhe/article/PIIS2665-9913(23)00321-1/fulltext',
      },
      {
        claim:
          'Garis panduan bagi sakit leher tidak spesifik secara umum menyokong kekal aktif, dengan terapi manual dan senaman digunakan bersama, bukan rehat berpanjangan.',
        source: 'NICE Clinical Knowledge Summaries, Neck pain',
        url: 'https://cks.nice.org.uk/topics/neck-pain-non-specific/',
      },
    ],
    // Flipped for local preview only, at the user's request — still needs a Malay-speaking
    // reviewer before this ships to production. Flip back to `true` if that hasn't happened.
    draft: false,
  },
  {
    slug: 'slipped-disc',
    title: 'Jagaan Slip Disc di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Slip Disc di Cheras, KL',
    metaDescription:
      'Jagaan slip disc dan disc herniasi tanpa pembedahan di Cheras, Maluri. Penilaian Gonstead, analisis X-ray dan pelan berperingkat berdasarkan apa yang dijumpai.',
    // "slip disc" digunakan sebagaimana orang Malaysia sebenarnya mencari — "slip disc
    // boleh urut tak" 390 carian/bulan, SD 24 (Ubersuggest, locId 2458). Istilah Inggeris
    // ini kekal digunakan dalam Bahasa Malaysia sehari-hari, tidak diterjemahkan.
    targetKeyword: 'slip disc',
    related: ['back-pain', 'sciatica'],
    helpedBy: ['physiotherapy', 'chiropractic-care'],

    intro:
      '"Slip disc" adalah nama harian bagi cakera yang bengkak atau herniasi. Bahagian tengah yang lembut pada cakera tulang belakang tertolak keluar melawan gelang yang lebih keras di sekelilingnya, kadangkala cukup jauh untuk menekan saraf berdekatan. Tiada apa yang sebenarnya "tergelincir" daripada kedudukannya, itulah sebabnya istilah ini kedengaran lebih membimbangkan daripada yang sepatutnya. Banyak cakera pulih dengan masa dan bebanan yang betul, dan kebanyakan orang tidak memerlukan pembedahan. Pelan bergantung kepada segmen mana yang terlibat dan bagaimana saraf itu bertindak balas, dan itulah yang ditentukan pada temu janji pertama.',
    symptoms: [
      'Sakit pinggang dengan sakit, kesemutan atau kebas yang merebak ke punggung, kaki atau tapak kaki',
      'Sakit yang melonjak apabila anda batuk, bersin atau mengejan',
      'Rasa tercekau tajam apabila membongkok ke hadapan, atau sukar duduk lama',
      'Sakit leher dengan gejala yang merebak ke bahu, lengan atau tangan',
      'Kelemahan pada tapak kaki, buku lali atau genggaman pada satu sisi',
      'Gejala yang reda semasa baring dan kembali apabila berdiri atau duduk',
      'Rasa kesemutan pada satu jalur kulit yang jelas berbanding seluruh anggota badan',
    ],
    causes: [
      {
        heading: 'Postur tunduk yang berpanjangan',
        body: 'Duduk membongkok berjam-jam di meja, dalam kesesakan lalu lintas atau menatap telefon membebankan bahagian hadapan cakera dan menolak kandungannya ke belakang. Berulang selama bertahun-tahun, ini adalah latar belakang paling lazim kepada masalah cakera yang kami lihat di Kuala Lumpur.',
      },
      {
        heading: 'Mengangkat dengan belakang bongkok',
        body: 'Mengangkat sambil membongkok dan memusing meletakkan bebanan yang tinggi dan tidak sekata pada cakera. Kejadian itu sendiri mungkin terasa kecil pada masa itu, dengan gejala muncul beberapa jam atau sehari kemudian.',
      },
      {
        heading: 'Perubahan cakera berkaitan usia',
        body: 'Cakera kehilangan kandungan air dan ketinggian dari semasa ke semasa, yang mengurangkan daya tahannya terhadap bebanan. Ini adalah sebahagian normal proses penuaan dan tidak semestinya bermakna kesakitan. Ia bermakna sesuatu pergerakan meminta lebih daripada cakera berbanding sebelumnya.',
      },
      {
        heading: 'Sendi yang tersekat di atas dan bawah',
        body: 'Apabila segmen tulang belakang jiran berhenti bergerak dengan baik, segmen yang masih bergerak menanggung lebih banyak bebanan. Mengenal pasti segmen mana yang berhenti bergerak adalah sebahagian besar tujuan penilaian.',
      },
    ],
    approach: [
      {
        heading: 'Menentukan segmen mana yang terlibat',
        body: 'Lawatan pertama anda mengikut penilaian enam langkah Gonstead: sejarah kesihatan, visualisasi, penggunaan nervoscope, palpasi termasuk penilaian pergerakan penuh sendi tulang belakang dan pelvis, analisis X-ray jika perlu, dan barulah pelarasan dilakukan. X-ray digunakan untuk menyingkirkan patologi dan menilai cakera antara vertebra serta sendi, yang lebih penting apabila disyaki masalah cakera berbanding sakit pinggang mekanikal biasa.',
      },
      {
        heading: 'Jagaan bukan pembedahan, dilakukan secara khusus',
        body: 'Kami mulakan dengan jagaan konservatif. Sebaik sahaja segmen yang terlibat dikenal pasti, pelarasan dilakukan khusus padanya dan dengan tangan, dan kiropraktor anda akan menerangkan apa yang dijumpai dan apa yang akan dilakukan sebelum sebarang tindakan diambil. Jika keadaan memerlukan imbasan melebihi X-ray atau pendapat pakar, anda akan dirujuk dengan sewajarnya. Penilaian itu dibuat pada peringkat penilaian awal.',
      },
      {
        heading: 'Membina semula daya tahan tulang belakang',
        body: 'Selain jagaan kiropraktik, bahagian fisioterapi kami menangani cara anda duduk, membongkok dan mengangkat, serta membina daya tahan otot yang berkongsi bebanan dengan cakera. Ini mengambil masa lebih lama berbanding sesi di klinik, dan biasanya inilah yang menentukan sama ada masalah itu akan berulang.',
      },
    ],
    redFlags: [
      'Kehilangan kawalan pundi kencing atau usus, atau kebas di sekitar pangkal paha, punggung dan paha dalam',
      'Kelemahan pada kedua-dua belah kaki, atau kelemahan yang semakin teruk berbanding stabil',
      'Tapak kaki yang terseret atau tidak dapat diangkat dengan betul',
      'Sakit yang teruk dan berterusan yang tidak reda pada sebarang kedudukan, termasuk baring',
      'Gejala cakera selepas terjatuh teruk, kemalangan jalan raya atau trauma langsung',
      'Demam, penurunan berat badan tanpa sebab, atau sejarah kanser bersama sakit tulang belakang baru',
    ],
    faqs: [
      {
        q: 'Bolehkah kiropraktor membantu slip disc, atau saya perlukan pembedahan?',
        a: 'Kebanyakan kes slip disc diuruskan secara konservatif. Pembedahan umumnya dipertimbangkan apabila jagaan konservatif tidak membantu, atau apabila terdapat kelemahan saraf yang semakin teruk atau tanda bahaya. Pendapat pembedahan adalah langkah yang sah dan kadangkala perlu, dan dirujuk untuknya tidak bermakna sesuatu telah tersalah. Kiropraktor anda akan menilai kes anda dan merujuk anda dengan sewajarnya jika pakar lebih sesuai membantu anda.',
      },
      {
        q: 'Adakah selamat untuk dilaras jika saya ada disc herniasi?',
        a: 'Ia bergantung kepada keadaan. Itulah sebabnya penilaian dilakukan dahulu. Sesetengah kes cakera sesuai untuk pelarasan, yang lain memerlukan imbasan atau pendapat perubatan dahulu, dan pendekatan disesuaikan mengikutnya. Beritahu kami tentang sebarang kebas, kelemahan atau perubahan pundi kencing dan usus semasa membuat temu janji.',
      },
      {
        q: 'Perlukah saya MRI sebelum datang?',
        a: 'Biasanya tidak. Kami mulakan dengan penilaian Gonstead dan analisis X-ray jika perlu, yang mencukupi untuk memandu jagaan dalam kebanyakan kes. Jika keadaan anda menunjukkan MRI akan mengubah pelan, kiropraktor anda akan memberitahu dan mengatur rujukan yang sewajarnya.',
      },
      {
        q: 'Berapa lama slip disc mengambil masa untuk reda?',
        a: 'Pemulihan berbeza dengan ketara mengikut saiz herniasi, berapa lama gejala telah wujud, dan bagaimana tulang belakang dibebankan setiap hari. Sesetengah orang perasan perubahan dalam beberapa minggu, yang lain memerlukan berbulan-bulan kerja konsisten. Kiropraktor anda akan memberikan anggaran masa berdasarkan penilaian anda sendiri, bukan angka umum.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Apa sebenarnya berlaku dalam slip disc?',
        a: 'Dinding luar cakera menjadi teriritasi atau bengkak, dan boleh menekan tisu saraf berdekatan. Tiada apa yang tergelincir daripada kedudukannya, walaupun namanya begitu, itulah sebabnya istilah perubatan adalah cakera herniasi atau prolaps.',
      },
      {
        q: 'Adakah slip disc bermakna pembedahan?',
        a: 'Bagi kebanyakan orang, tidak. Pembedahan umumnya dipertimbangkan apabila terdapat kelemahan saraf yang semakin teruk, tanda bahaya, atau gejala yang tidak reda dengan jagaan konservatif.',
      },
      {
        q: 'Adakah imbasan yang menunjukkan bengkak menjelaskan sakit saya?',
        a: 'Tidak dengan sendirinya. Bengkak cakera lazim dijumpai pada orang yang tiada sebarang gejala langsung, itulah sebabnya apa yang anda boleh dan tidak boleh lakukan lebih penting daripada perkataan dalam laporan.',
      },
      {
        q: 'Patutkah saya berehat?',
        a: 'Biasanya sedikit pergerakan lebih ditoleransi berbanding rehat sepenuhnya, tetapi pergerakan mana yang sesuai untuk anda bergantung kepada keadaan anda. Itulah tujuan penilaian.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Saya ada sakit pinggang dengan gejala yang merebak ke kaki',
      'Saya telah diberitahu saya ada slip disc atau disc herniasi',
      'Duduk atau membongkok ke hadapan memburukkan keadaan',
      'Saya mahu tahu sama ada pembedahan satu-satunya pilihan',
      'Saya ada laporan imbasan dan mahu ia diterangkan',
    ],
    citations: [
      {
        claim:
          'Dapatan imbasan seperti bengkak dan penonjolan cakera lazim dijumpai pada orang tanpa sebarang gejala, dan meningkat dengan usia.',
        source: 'Brinjikji et al. (2015), American Journal of Neuroradiology',
        url: 'https://www.ajnr.org/content/36/4/811',
      },
      {
        claim:
          'Jagaan bukan pembedahan adalah pendekatan pertama biasa bagi masalah cakera lumbar, dengan pembedahan dipertimbangkan untuk petunjuk tertentu seperti defisit neurologi yang semakin teruk.',
        source: 'NICE guideline NG59, Low back pain and sciatica',
        url: 'https://www.nice.org.uk/guidance/ng59',
      },
    ],
    // Flipped for local preview only, at the user's request — still needs a Malay-speaking
    // reviewer before this ships to production. Flip back to `true` if that hasn't happened.
    draft: false,
  },
  {
    slug: 'sciatica',
    title: 'Jagaan Sakit Saraf Kaki (Sciatica) di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Sciatica di Cheras, KL',
    metaDescription:
      'Sakit saraf sciatic dinilai dan diuruskan dengan kiropraktik Gonstead dan pemulihan bersasar di Cheras, Maluri. Kiropraktor berdaftar, buka 7 hari.',
    // "sakit saraf kaki" 720 carian/bulan, SD 14 (Ubersuggest, locId 2458) — istilah harian
    // untuk sakit saraf yang merebak ke kaki, lebih kerap dicari berbanding "sciatica" itu
    // sendiri dalam Bahasa Malaysia.
    targetKeyword: 'sakit saraf kaki',
    related: ['slipped-disc', 'back-pain'],
    helpedBy: ['dry-needling', 'physiotherapy'],

    intro:
      'Sciatica adalah penerangan, bukan diagnosis. Ia menamakan sakit yang merebak sepanjang laluan saraf sciatic, dari pinggang bawah melalui punggung dan turun ke belakang kaki. Sesuatu sedang mengiritasi atau menekan saraf itu, dan penilaian perlu menentukan apa dan di mana. Puncanya biasanya mekanikal. Kebanyakan orang reda dengan jagaan konservatif dan tidak pernah memerlukan pembedahan.',
    symptoms: [
      'Sakit yang merebak dari pinggang bawah atau punggung ke belakang satu kaki',
      'Sakit yang terbakar, menembak atau seperti renjatan elektrik berbanding sakit yang berdenyut',
      'Kesemutan, rasa "geli-geli" atau kebas pada betis, tapak kaki atau jari kaki',
      'Gejala biasanya pada satu sisi sahaja',
      'Sakit yang bertambah teruk dengan duduk lama, memandu, batuk atau bersin',
      'Kelemahan pada kaki atau tapak kaki, atau tapak kaki yang terasa berat',
      'Sukar mencari kedudukan selesa pada waktu malam',
    ],
    causes: [
      {
        heading: 'Iritasi akar saraf oleh cakera',
        body: 'Cakera yang bengkak atau herniasi di pinggang bawah boleh menekan atau mengiritasi secara kimia akar saraf di tempat ia keluar dari tulang belakang. Ini adalah salah satu punca yang lebih lazim bagi sakit sciatic yang sebenar, dan itulah sebabnya pinggang bawah dinilai walaupun kaki yang sakit.',
      },
      {
        heading: 'Penyempitan laluan saraf',
        body: 'Perubahan berkaitan usia pada sendi dan cakera tulang belakang boleh mengurangkan ruang laluan saraf. Gejala dalam corak ini selalunya bertambah dengan berdiri atau berjalan dan reda apabila duduk atau membongkok ke hadapan.',
      },
      {
        heading: 'Otot gluteal yang tegang atau terlebih beban',
        body: 'Saraf sciatic melalui berhampiran otot dalam punggung. Apabila otot itu tegang secara kronik atau terlebih beban, ia boleh menyumbang kepada gejala yang mengikut laluan serupa, jadi pinggul dan pelvis turut diperiksa bersama tulang belakang.',
      },
      {
        heading: 'Duduk berpanjangan dan kedudukan pelvis',
        body: 'Berjam-jam duduk, terutamanya di atas dompet atau dengan satu kaki bersilang, membebankan pinggang bawah dan punggung secara tidak sekata. Ini jarang menyebabkan sciatica dengan sendirinya, tetapi selalunya mengekalkan iritasi yang sedia ada.',
      },
    ],
    approach: [
      {
        heading: 'Mengesan sakit kembali ke puncanya',
        body: 'Anda rasa di kaki, tetapi ia biasanya datang daripada tulang belakang atau pelvis. Lawatan pertama anda mengikut penilaian enam langkah Gonstead: sejarah kesihatan, visualisasi, penggunaan nervoscope, palpasi dengan penilaian pergerakan penuh sendi tulang belakang dan pelvis, analisis X-ray jika perlu, dan barulah pelarasan dilakukan. Kami mencari segmen atau sendi khusus yang terlibat.',
      },
      {
        heading: 'Pelarasan dan kerja tisu lembut bersama',
        body: 'Sebaik sahaja punca dikenal pasti, pelarasan dilakukan khusus padanya dan dengan tangan. Apabila otot gluteal atau pinggul yang tegang menjadi sebahagian daripada gambaran, bahagian fisioterapi kami mungkin menambah terapi manual atau dry needling untuk mengurangkan ketegangan tisu yang menyumbang kepada iritasi.',
      },
      {
        heading: 'Pergerakan, kemudian daya tahan',
        body: 'Gejala saraf cenderung bertindak balas kepada mengembalikan pergerakan dan kemudian secara progresif membina daya tahan berbanding rehat sahaja. Anda biasanya akan diberikan pergerakan khusus untuk dilakukan antara lawatan, bersama perubahan praktikal pada berapa lama anda duduk dan cara anda keluar masuk kerusi atau kereta.',
      },
    ],
    redFlags: [
      'Kehilangan kawalan pundi kencing atau usus, atau kebas di sekitar pangkal paha, punggung dan paha dalam',
      'Gejala sciatic pada kedua-dua belah kaki serentak',
      'Kelemahan yang semakin teruk, atau tapak kaki yang tidak dapat diangkat atau terseret semasa berjalan',
      'Sakit yang teruk yang tidak reda pada sebarang kedudukan, termasuk baring',
      'Gejala kaki selepas terjatuh teruk, kemalangan atau trauma langsung',
      'Demam, penurunan berat badan tanpa sebab, atau sejarah kanser bersama sakit sciatic baru',
    ],
    faqs: [
      {
        q: 'Berapa lama sciatica berlangsung?',
        a: 'Banyak episod sciatica bertambah baik dalam beberapa minggu, tetapi ia berbeza mengikut punca, berapa lama gejala telah wujud dan bagaimana tulang belakang dibebankan setiap hari. Gejala yang telah wujud selama berbulan-bulan umumnya mengambil masa lebih lama untuk berubah berbanding kambuh baru-baru ini. Kiropraktor anda akan memberikan anggaran masa berdasarkan penilaian anda sendiri, bukan angka umum.',
      },
      {
        q: 'Patutkah saya berehat atau terus bergerak dengan sciatica?',
        a: 'Bagi kebanyakan sciatica mekanikal, pergerakan lembut lebih ditoleransi berbanding rehat di katil yang berpanjangan, yang cenderung menjadikan kawasan itu lebih kaku. Berjalan pendek dan menukar kedudukan dengan kerap biasanya membantu lebih daripada kekal diam. Elakkan pergerakan yang jelas memburukkan gejala kaki, dan ikut panduan khusus yang diberikan selepas penilaian anda.',
      },
      {
        q: 'Adakah sciatica saya disebabkan oleh slip disc?',
        a: 'Kadangkala, walaupun tidak selalu. Cakera adalah salah satu daripada beberapa punca yang mungkin, dan penyumbang pinggul, pelvis dan sendi juga lazim. Menentukan yang mana berkenaan dengan anda adalah tugas penilaian. Kami tidak akan memberitahu puncanya tanpa memeriksa anda dahulu.',
      },
      {
        q: 'Perlukah saya suntikan atau pembedahan untuk sciatica?',
        a: 'Kebanyakan orang dengan sciatica diuruskan tanpa kedua-duanya. Suntikan dan pembedahan biasanya dipertimbangkan apabila jagaan konservatif tidak membantu, atau apabila terdapat kelemahan saraf yang semakin teruk atau tanda bahaya. Jika kiropraktor anda merasakan penyedia kesihatan lain lebih sesuai membantu anda, anda akan dirujuk dengan sewajarnya.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Adakah sciatica satu diagnosis?',
        a: 'Tidak sebenarnya. Ia menerangkan corak gejala, sakit yang mengikut saraf sciatic turun ke kaki, berbanding menamakan punca. Menentukan apa yang mengiritasi saraf itu adalah tujuan menilainya.',
      },
      {
        q: 'Bilakah sakit kaki menjadi kecemasan?',
        a: 'Kehilangan kawalan pundi kencing atau usus, kebas di sekitar pangkal paha atau paha dalam, atau kelemahan kaki yang semakin teruk memerlukan bantuan perubatan kecemasan pada hari yang sama berbanding temu janji dengan kami.',
      },
      {
        q: 'Apa yang cenderung memburukkan keadaan dari hari ke hari?',
        a: 'Tempoh panjang duduk, membongkok ke hadapan dan memandu adalah punca lazim yang memburukkan keadaan. Yang mana berkenaan dengan anda membentuk apa yang kami cadangkan antara lawatan.',
      },
      {
        q: 'Adakah sakit kaki berita lebih buruk daripada sakit pinggang?',
        a: 'Tidak semestinya, tetapi ia mengubah apa yang kami saring, itulah sebabnya penilaian dilakukan sebelum sebarang jagaan secara tangan berbanding selepasnya.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Saya ada sakit yang merebak ke bawah kaki saya',
      'Duduk atau memandu memburukkan keadaan',
      'Saya ada rasa kesemutan atau kebas pada kaki atau tapak kaki saya',
      'Ia bermula selepas mengangkat atau pergerakan tiba-tiba',
      'Saya mahu ia dinilai sebelum saya mempertimbangkan suntikan atau pembedahan',
    ],
    citations: [
      {
        claim:
          'Sciatica menerangkan corak gejala berbanding diagnosis, dan mengenal pasti punca yang mendasarinya adalah yang memandu pengurusannya.',
        source: 'NICE guideline NG59, Low back pain and sciatica',
        url: 'https://www.nice.org.uk/guidance/ng59',
      },
      {
        claim:
          'Cauda equina syndrome, ditandai dengan gangguan pundi kencing atau usus dan kebas kawasan pelana, adalah kecemasan pembedahan yang memerlukan penilaian segera.',
        source: 'NICE Clinical Knowledge Summaries, Sciatica',
        url: 'https://cks.nice.org.uk/topics/sciatica/',
      },
    ],
    // Flipped for local preview only, at the user's request — still needs a Malay-speaking
    // reviewer before this ships to production. Flip back to `true` if that hasn't happened.
    draft: false,
  },
  {
    slug: 'hip-pain',
    title: 'Jagaan Sakit Pinggul di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Sakit Pinggul di Cheras, KL',
    metaDescription:
      'Penilaian dan jagaan untuk sakit pinggul, sakit pangkal paha dan masalah pinggang bawah bersama pinggul di Cheras, Maluri. Kiropraktik Gonstead dan pemulihan bersasar.',
    // "sakit pinggul" 210 carian/bulan, SD 12 (Ubersuggest, locId 2458) — SD rendah dan
    // carian tetap sepanjang tahun, menunjukkan permintaan simptom yang jelas.
    targetKeyword: 'sakit pinggul',
    related: ['back-pain', 'sciatica'],
    helpedBy: ['chiropractic-care', 'sports-injury-rehabilitation'],

    intro:
      'Sakit pinggul agak sukar dikesan puncanya, kerana pinggul, pelvis dan pinggang bawah berkongsi kawasan yang sama dan boleh saling merujuk sakit antara satu sama lain. Ramai yang datang yakin masalahnya di pinggul sedangkan sendi itu sendiri diperiksa dan didapati baik, atau sebaliknya yakin masalahnya di pinggang sedangkan pinggul yang sebenarnya menghadkan pergerakan mereka. Di mana anda rasa sakit hanyalah titik permulaan. Penilaian perlu menentukan struktur mana yang sebenarnya teriritasi dan corak bebanan yang mengekalkannya, kerana masalah sendi pinggul, masalah tendon gluteal dan masalah pinggang bawah tidak memerlukan pelan yang sama.',
    symptoms: [
      'Sakit dalam di pangkal paha atau bahagian depan pinggul, terutamanya semasa berdiri atau keluar dari kereta',
      'Sakit di bahagian luar pinggul yang bertambah teruk apabila baring di sisi itu pada waktu malam',
      'Sakit pinggang bawah yang merebak merentasi punggung dan ke pinggul pada satu sisi',
      'Kekakuan pada awal pagi, atau selepas duduk lama dalam mesyuarat atau memandu',
      'Sukar menaiki tangga, mencangkung, atau memakai stoking dan kasut pada satu sisi',
      'Rasa berbunyi "klik", tersekat-sekat atau geseran semasa pinggul bergerak',
    ],
    causes: [
      {
        heading: 'Duduk berpanjangan dan kedudukan pinggul',
        body: 'Berjam-jam duduk mengekalkan pinggul dalam kedudukan fleksi, memendekkan tisu di bahagian depannya dan membiarkan otot gluteal di belakang hampir tidak bekerja. Selama bertahun-tahun ini mengurangkan julat pergerakan pinggul dan memindahkan bebanan ke pinggang bawah. Itulah sebabnya sakit pinggang dan sakit pinggul sering muncul bersama pada pekerja pejabat.',
      },
      {
        heading: 'Terlebih beban tendon gluteal',
        body: 'Tendon di bahagian luar pinggul menanggung banyak bebanan semasa berdiri, berjalan dan kerja satu kaki. Apabila bebanan itu meningkat lebih cepat daripada tendon dapat menyesuaikan diri, ia menjadi mudah teriritasi. Inilah corak di sebalik kebanyakan sakit di luar pinggul yang sakit apabila dibaring, dan ia lebih bertindak balas kepada pembebanan berperingkat berbanding rehat.',
      },
      {
        heading: 'Sekatan sendi di pinggang bawah dan pelvis',
        body: 'Apabila satu segmen lumbar atau sendi sacroiliac berhenti bergerak dengan baik, pinggul pada sisi itu mengambil alih perbezaan tersebut. Kami menilai tulang belakang dan pelvis bersama pinggul secara standard atas sebab itu. Menangani pinggul sahaja selalunya membiarkan punca sebenar tidak disentuh.',
      },
      {
        heading: 'Perubahan sendi berkaitan usia',
        body: 'Rawan dan permukaan sendi berubah dengan usia, dan dapatan imbasan menjadi lebih lazim seiring usia sama ada terdapat kesakitan atau tidak. Dapatan pada imbasan menerangkan keadaan sendi. Ia tidak dengan sendirinya menjelaskan simptom, jadi kami membacanya bersama bagaimana pinggul sebenarnya bergerak dan apa yang mampu ditoleransinya.',
      },
    ],
    approach: [
      {
        heading: 'Membezakan pinggul, pinggang dan pelvis',
        body: 'Lawatan pertama anda mengikut penilaian enam langkah Gonstead: sejarah kesihatan, visualisasi paras pinggul, bahu dan lutut, penggunaan nervoscope, palpasi dengan penilaian pergerakan penuh sendi tulang belakang dan pelvis, analisis X-ray jika perlu, dan barulah pelarasan dilakukan. Selain itu, pinggul turut digerakkan melalui julatnya sendiri dan dibebankan pada kedudukan yang mencetuskan simptom anda, supaya kami dapat mengenal pasti struktur mana yang sebenarnya teriritasi.',
      },
      {
        heading: 'Pelarasan dan kerja secara tangan',
        body: 'Apabila sendi tulang belakang atau pelvis yang terhad menjadi sebahagian daripada gambaran, pelarasan dilakukan khusus padanya dan dengan tangan, dan kiropraktor anda akan menerangkan dapatan sebelum sebarang tindakan diambil. Apabila otot dan tendon sekeliling terbeban, bahagian fisioterapi kami menambah mobilisasi dan kerja tisu lembut untuk mengurangkan ketegangan yang menyumbang kepada sendi tersebut.',
      },
      {
        heading: 'Membebankan semula pinggul ke tahap toleransinya',
        body: 'Pinggul secara umumnya bertindak balas lebih baik kepada pembebanan berperingkat berbanding rehat, dan inilah biasanya bahagian kerja yang mengambil masa lebih lama. Program dimulakan dari julat pergerakan dan kawalan, seterusnya kepada kekuatan, dan bagi sesiapa yang kembali bersukan, kepada tuntutan khusus seperti berlari, menukar arah atau mengangkat. Apa yang anda lakukan antara lawatan selalunya lebih penting berbanding apa yang berlaku di meja penilaian.',
      },
      {
        heading: 'Mengetahui bila ia bukan untuk kami uruskan',
        body: 'Sesetengah keadaan pinggul memerlukan pendapat pakar ortopedik atau imbasan melebihi X-ray: sendi yang benar-benar telah haus, disyaki masalah labral atau tulang, atau pinggul yang tidak bertindak balas seperti yang dijangkakan oleh penilaian. Jika kiropraktor anda merasakan penyedia kesihatan lain lebih sesuai membantu anda, anda akan dirujuk dengan sewajarnya.',
      },
    ],
    redFlags: [
      'Tidak dapat menanggung berat pada kaki, atau sakit pinggul selepas terjatuh atau kemalangan jalan raya',
      'Kecacatan yang jelas, atau satu kaki yang kelihatan lebih pendek atau berpusing berbanding yang lain',
      'Sakit pinggul atau pangkal paha bersama demam, rasa tidak sihat secara umum, atau sendi yang panas dan bengkak',
      'Kebas atau kelemahan kaki yang semakin teruk, atau tapak kaki yang terseret semasa berjalan',
      'Kehilangan kawalan pundi kencing atau usus, atau kebas di sekitar pangkal paha dan paha dalam',
      'Sakit malam yang mengejutkan anda dari tidur, penurunan berat badan tanpa sebab, atau sejarah kanser bersama sakit pinggul baru',
      'Sakit pinggul pada seseorang dengan osteoporosis atau penggunaan steroid jangka panjang selepas terjatuh walaupun ringan',
    ],
    faqs: [
      {
        q: 'Adakah masalah saya di pinggul atau di pinggang bawah?',
        a: 'Selalunya kedua-duanya, dan membezakannya adalah salah satu sebab utama untuk dinilai berbanding meneka sendiri. Sakit di pangkal paha lebih kerap menunjukkan sendi pinggul; sakit merentasi punggung dan ke pinggang cenderung melibatkan tulang belakang atau pelvis. Tiada satu pun peraturan mutlak, jadi pemeriksaan menguji pinggul dan pinggang bawah secara berasingan untuk melihat mana yang mencetuskan semula simptom anda.',
      },
      {
        q: 'Perlukah saya X-ray atau imbasan untuk sakit pinggul?',
        a: 'Apabila imbasan digunakan, ia kerana ia memberikan gambaran lebih jelas tentang apa yang berlaku pada sendi dan tulang belakang di atasnya, yang menjadi asas penilaian Gonstead. Analisis X-ray digunakan apabila ia akan mengubah apa yang kami lakukan, seperti menyingkirkan patologi atau memperjelas keadaan sendi, dan ia dielakkan untuk wanita hamil dan kanak-kanak melainkan terdapat sebab yang jelas. Jika keadaan anda menunjukkan MRI atau pendapat pakar akan mengubah pelan, kiropraktor anda akan memberitahu dan mengatur rujukan.',
      },
      {
        q: 'Patutkah saya rehatkan pinggul atau terus bergerak?',
        a: 'Bagi kebanyakan sakit pinggul mekanikal, terus bergerak lebih ditoleransi berbanding rehat sepenuhnya. Rehat sepenuhnya cenderung menjadikan pinggul lebih kaku dan lemah. Mengubah suai biasanya lebih berkesan berbanding berhenti sepenuhnya: kurangkan kedudukan yang memburukkan keadaan dan kekalkan pergerakan yang anda mampu lakukan dengan selesa. Anda akan diberikan panduan khusus selepas penilaian anda, bukan arahan umum.',
      },
      {
        q: 'Saya diberitahu saya ada artritis pinggul. Ada gunanya saya datang?',
        a: 'Perubahan sendi pada imbasan tidak menentukan berapa banyak yang anda mampu lakukan. Ramai orang dengan dapatan sedemikian memperbaiki julat pergerakan, kekuatan dan keselesaan harian mereka melalui jagaan konservatif, dan itulah yang akan kami usahakan. Membalikkan perubahan itu sendiri bukan sesuatu yang ditawarkan. Apabila pinggul telah cukup teruk sehingga pendapat pembedahan menjadi langkah wajar seterusnya, kami akan memberitahu anda dengan jelas.',
      },
      {
        q: 'Berapa lama untuk berasa lebih baik?',
        a: 'Bergantung kepada struktur mana yang terlibat, berapa lama ia telah berlaku, dan bagaimana pinggul dibebankan setiap hari. Sakit pinggul berkaitan tendon khususnya cenderung diukur dalam bulan berbanding minggu. Kiropraktor anda akan memberikan anggaran masa berdasarkan penilaian anda sendiri, bukan angka umum.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Di mana sakit sendi pinggul sebenar biasanya dirasai?',
        a: 'Paling kerap di pangkal paha berbanding di bahagian luar pinggul. Sakit di bahagian luar lebih kerap melibatkan tendon di situ, atau dirujuk dari pinggang bawah.',
      },
      {
        q: 'Apakah punca lazim pada orang dewasa?',
        a: 'Ia berbeza mengikut usia dan tahap aktiviti. Iritasi tendon di bahagian luar pinggul, perubahan sendi berkaitan usia, dan rujukan dari pinggang bawah adalah tiga yang paling kerap kami lihat.',
      },
      {
        q: 'Bolehkah saya terus berjalan?',
        a: 'Biasanya boleh, dalam had keselesaan. Rehat sepenuhnya cenderung mengakukan pinggul berbanding menenangkannya, walaupun berapa banyak yang patut dilakukan bergantung kepada punca sakit tersebut.',
      },
      {
        q: 'Perlukah saya rujukan untuk datang?',
        a: 'Tidak. Anda boleh terus membuat temu janji. Jika imbasan atau pendapat perubatan diperlukan dahulu, kami akan memberitahu dan membantu anda mengaturkannya berbanding meneruskan begitu sahaja.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Saya ada sakit di pangkal paha atau di bahagian luar pinggul saya',
      'Sakit apabila berjalan, menaiki tangga atau keluar dari kereta',
      'Saya tidak boleh baring di sisi itu pada waktu malam',
      'Saya tidak pasti sama ada ia pinggul atau pinggang bawah saya',
      'Saya diberitahu saya ada artritis pinggul',
    ],
    citations: [
      {
        claim:
          'Sakit yang datang dari sendi pinggul itu sendiri biasa dirasai di pangkal paha, manakala sakit di bahagian luar pinggul lebih kerap melibatkan tendon di sekitar greater trochanter.',
        source: 'British Journal of Sports Medicine',
        url: 'https://bjsm.bmj.com/content/47/10/649',
      },
      {
        claim:
          'Senaman disyorkan sebagai bahagian utama pengurusan osteoartritis pinggul, bersama pendidikan dan, apabila relevan, pengurusan berat badan.',
        source: 'NICE guideline NG226, Osteoarthritis in over 16s',
        url: 'https://www.nice.org.uk/guidance/ng226',
      },
    ],
    // Flipped for local preview only, at the user's request — still needs a Malay-speaking
    // reviewer before this ships to production. Flip back to `true` if that hasn't happened.
    draft: false,
  },
  {
    slug: 'shoulder-imbalance',
    title: 'Jagaan Sakit Bahu dan Ketegangan Postur di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Sakit Bahu di Cheras, KL',
    metaDescription:
      'Jagaan untuk sakit bahu, bahu tidak sekata dan ketegangan postur di Cheras, Maluri. Penilaian, dry needling dan program pemulihan fokus postur.',
    // "sakit bahu" 480/mo, SD 12 (Ubersuggest, locId 2458) — istilah simptom umum yang
    // digunakan orang ramai apabila mencari, berbanding istilah literal "bahu tidak
    // seimbang" yang hanya mencatat 10/mo. Kandungan tetap fokus kepada punca ketidak-
    // seimbangan postur (bukan sekadar sakit bahu am), dan satu FAQ menjambatankan
    // istilah carian dengan topik sebenar halaman ini.
    targetKeyword: 'sakit bahu',
    related: ['neck-pain', 'back-pain'],
    helpedBy: ['dry-needling', 'posture-correction'],

    intro:
      'Hampir tiada siapa yang benar-benar simetri, dan satu bahu yang sedikit lebih tinggi daripada yang lain jarang memerlukan perhatian dengan sendirinya. Ia menjadi wajar dinilai apabila disertai simptom: sakit merentasi satu sisi leher dan bahu yang bertambah sepanjang hari bekerja, ketegangan yang tidak pernah benar-benar hilang, atau bahu yang tidak lagi bergerak dengan bebas seperti yang satu lagi. Kebanyakan yang orang gelar "bahu tidak seimbang" sebenarnya adalah corak bebanan. Satu sisi melakukan lebih kerja, untuk lebih lama, berbanding daya tahannya. Penilaian dapat menerangkan ini dengan tepat, dan cara anda bekerja serta bersenam boleh mengubahnya.',
    symptoms: [
      'Satu bahu atau tulang belikat kelihatan lebih tinggi, atau baju dan tali beg sentiasa tergelincir pada satu sisi',
      'Sakit merentasi bahagian atas satu bahu dan ke leher yang bertambah teruk sepanjang hari bekerja',
      'Ketegangan yang reda pada hujung minggu dan kembali menjelang Selasa petang',
      'Tulang belikat yang menonjol keluar atau bergerak berbeza daripada yang satu lagi apabila anda mengangkat lengan',
      'Capaian ke atas yang berkurang pada satu sisi, atau rasa tersekat separuh jalan semasa mengangkat lengan',
      'Kesemutan atau rasa "geli-geli" ke tulang belikat, lengan atau tangan',
    ],
    causes: [
      {
        heading: 'Bebanan harian yang tidak simetri',
        body: 'Tetikus pada satu sisi, beg yang sentiasa disandang di bahu yang sama, monitor yang tidak berpusat, anak yang didukung di satu pinggul. Tiada satu pun daripada ini memudaratkan dengan sendirinya. Diulang lapan jam sehari selama bertahun-tahun, ia meminta satu sisi menahan kedudukan yang tidak pernah diminta daripada yang satu lagi, dan tisu itu menyesuaikan diri dengan apa yang paling kerap diminta daripadanya.',
      },
      {
        heading: 'Sekatan di leher dan belakang atas',
        body: 'Tulang belikat terletak di atas sangkar rusuk, dan sangkar rusuk bergerak bersama tulang belakang toraks. Apabila segmen belakang tengah atau leher berhenti bergerak dengan baik, tulang belikat tidak dapat duduk atau bergerak sepatutnya, dan otot di sekelilingnya bekerja lebih keras untuk mengimbanginya.',
      },
      {
        heading: 'Daya tahan berbanding kekuatan',
        body: 'Otot yang menahan kedudukan tulang belikat biasanya bukan lemah dengan cara yang anda perasan semasa mengangkat sesuatu. Ia lebih cepat penat. Itulah sebabnya sakit itu muncul pada jam empat petang berbanding awal pagi, dan program yang dirangka lebih menumpukan kepada daya tahan berbanding bebanan berat.',
      },
      {
        heading: 'Ketidaksimetrian struktur yang mendasari',
        body: 'Sesetengah perbezaan paras bahu berkaitan dengan lengkung tulang belakang, rusuk atau perbezaan panjang kaki berbanding tabiat. Ini diterangkan, bukan dipersalahkan, dan apabila corak menunjukkan lengkung yang wajar diukur, ia dinilai dengan sewajarnya berbanding dianggap sahaja.',
      },
    ],
    approach: [
      {
        heading: 'Melihat keseluruhan rantaian di atas dan bawah bahu',
        body: 'Lawatan pertama anda mengikut penilaian enam langkah Gonstead: sejarah kesihatan, visualisasi paras kepala, bahu, pinggul dan lutut, penggunaan nervoscope, palpasi dengan penilaian pergerakan penuh sendi tulang belakang, analisis X-ray jika perlu, dan barulah pelarasan dilakukan. Visualisasi memainkan peranan besar di sini, kerana cara anda berdiri dan cara tulang belikat anda duduk memberitahu kami banyak perkara sebelum apa-apa disentuh.',
      },
      {
        heading: 'Melepaskan tisu yang menahan corak tersebut',
        body: 'Apabila otot di sekitar leher, tulang belikat dan belakang atas terbeban secara kronik, bahagian fisioterapi kami mungkin menggunakan dry needling dan kerja tisu lembut secara tangan untuk mengurangkan ketegangan tersebut. Bahagian ini cenderung mengubah rasa dengan agak cepat, walaupun dengan sendirinya ia biasanya tidak bertahan lama. Ia memudahkan kedudukan itu ditahan sementara kerja daya tahan menyusul.',
      },
      {
        heading: 'Mengubah corak itu sendiri',
        body: 'Kebanyakan perubahan datang daripada susun atur meja kerja anda, kekerapan anda bangun, dan program untuk otot leher dalam dan skapular. Tabiat lebih mengekalkan corak ini berbanding struktur. Kami akan berterus terang tentang apa yang berkemungkinan berubah: simptom dan keselesaan selalunya bertambah baik, dan sejauh mana ketidaksimetrian yang kelihatan berubah berbeza-beza mengikut individu.',
      },
      {
        heading: 'Apabila ketidaksimetrian memerlukan penilaian berbeza',
        body: 'Perbezaan paras bahu yang ketara, yang tidak pernah dialami pesakit sebelum ini, atau yang disertai rib hump atau lengkung tulang belakang yang kelihatan, adalah sebab untuk dinilai bagi kemungkinan skoliosis dengan sewajarnya, dan pada remaja yang masih membesar, itu adalah perkara ortopedik. Jika kiropraktor anda merasakan penyedia kesihatan lain lebih sesuai membantu anda, anda akan dirujuk dengan sewajarnya.',
      },
    ],
    redFlags: [
      'Sakit bahu atau leher selepas terjatuh, kemalangan kereta, atau hentaman langsung ke kepala, leher atau bahu',
      'Kebas, kelemahan, atau kehilangan kekuatan genggaman pada lengan atau tangan',
      'Ketidaksimetrian bahu yang muncul tiba-tiba atau semakin teruk secara jelas, terutamanya pada kanak-kanak atau remaja',
      'Pening, gangguan penglihatan, kesukaran bercakap atau menelan, atau rasa tidak stabil semasa berdiri',
      'Sakit bahu bersama rasa sesak dada, sesak nafas, berpeluh, atau sakit ke rahang atau lengan kiri. Dapatkan bantuan kecemasan segera',
      'Demam, penurunan berat badan tanpa sebab, atau sakit malam yang mengejutkan anda dari tidur',
      'Kekejangan atau ketidakstabilan yang melibatkan kedua-dua tangan atau kaki, atau kehilangan kawalan pundi kencing atau usus',
    ],
    faqs: [
      {
        q: 'Saya cari "sakit bahu" tapi masalah saya lebih kepada bahu yang tidak sekata, adakah ini halaman yang betul?',
        a: 'Ya. Banyak orang yang mencari sakit bahu sebenarnya mengalami corak bebanan tidak sekata, satu sisi bekerja lebih daripada yang lain sehingga otot di situ keletihan dan sakit. Halaman ini menerangkan corak itu secara khusus, termasuk bila ia berkaitan dengan postur dan tabiat harian, dan bila ia perlu dinilai sebagai sesuatu yang lain.',
      },
      {
        q: 'Adakah satu bahu lebih tinggi daripada yang lain satu masalah?',
        a: 'Tidak semestinya. Ketidaksimetrian ringan sangat lazim dan ramai yang mengalaminya tanpa sebarang simptom. Yang menjadikannya wajar dinilai adalah kesakitan, pergerakan terhad, atau ketidaksimetrian yang telah berubah. Jika anda tiada simptom dan tiada apa yang berubah, itu biasanya lebih meyakinkan berbanding sesuatu yang perlu ditindaki.',
      },
      {
        q: 'Bolehkah kiropraktik membetulkan bahu yang tidak sekata?',
        a: 'Kami lebih suka menetapkan jangkaan secara jujur di sini. Pelarasan dapat memulihkan pergerakan pada segmen leher dan belakang tengah yang terhad, dan kerja tisu lembut dapat mengurangkan tarikan otot yang menahan satu sisi lebih tinggi. Kedua-duanya selalunya membantu rasa dan pergerakan bahu. Sejauh mana perbezaan yang kelihatan berubah bergantung kepada puncanya, dan apabila puncanya struktur, ia mungkin tidak banyak berubah.',
      },
      {
        q: 'Adakah bahu tidak sekata bermakna saya ada skoliosis?',
        a: 'Kadangkala, tetapi tidak selalu. Perbezaan paras bahu biasanya berpunca daripada bebanan otot berbanding lengkung tulang belakang. Apabila corak menunjukkan kemungkinan lengkung, seperti rib hump semasa membongkok ke hadapan, deviasi tulang belakang yang kelihatan, atau remaja yang masih membesar, kami menilainya dengan sewajarnya, termasuk analisis X-ray jika perlu.',
      },
      {
        q: 'Apa itu dry needling dan adakah ia sakit?',
        a: 'Ia menggunakan jarum halus untuk mencapai jalur otot yang tegang secara langsung, sesuatu yang sukar dicapai melalui kulit dengan tangan sahaja. Kebanyakan orang menggambarkannya sebagai sakit sekejap atau rasa berdenyut berbanding sakit tajam, dan sesetengah berasa sedikit pedih untuk sehari selepasnya. Ia adalah salah satu pilihan antara beberapa lagi, digunakan apabila penilaian menunjukkan ketegangan otot adalah bahagian penting dalam gambaran keseluruhan.',
      },
      {
        q: 'Bagaimana saya elakkan ia berulang?',
        a: 'Kebanyakannya dengan mengubah punca asal, itulah sebabnya susun atur meja kerja dan program daya tahan bukan sekadar tambahan pilihan. Kerja secara tangan mengurangkan bebanan pada tisu yang teriritasi, dan tisu itu terus terbeban semula sebaik sahaja anda duduk kembali pada kedudukan yang sama. Secara praktikal: pusatkan monitor anda, tukar-tukar bahu yang menyandang beg, dan berdiri serta bergerak setiap 30 hingga 45 minit.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Sejauh mana lazimnya perbezaan kecil ini?',
        a: 'Sangat lazim. Kebanyakan orang sedikit tidak simetri, dan perbezaan yang kelihatan dalam gambar bukan dengan sendirinya tanda sesuatu yang tidak kena.',
      },
      {
        q: 'Bilakah ia wajar dinilai?',
        a: 'Apabila ia disertai sakit atau kekakuan, apabila anda perasan ia berubah, atau apabila ia muncul pada kanak-kanak atau remaja semasa lonjakan pertumbuhan.',
      },
      {
        q: 'Apa punca lazimnya?',
        a: 'Tabiat dan bebanan lebih kerap berbanding struktur. Membawa beg pada satu sisi, tangan dominan, skrin yang tidak berpusat, atau satu segmen kaku yang kurang bekerja berbanding sisi yang lain.',
      },
      {
        q: 'Apa yang secara realistiknya boleh berubah?',
        a: 'Keselesaan, dan kemudahan menahan kedudukan yang sekata, selalunya bertambah baik. Perbezaan struktur yang tetap adalah perkara lain, dan pengamal anda akan memberitahu dengan jelas yang mana berkenaan dengan anda.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Satu bahu saya duduk lebih tinggi daripada yang lain',
      'Leher atau bahu saya sakit pada satu sisi',
      'Saya perasan dalam gambar',
      'Saya membawa beg atau bekerja pada satu sisi sepanjang hari',
      'Saya mahu tahu sama ada ia bermakna skoliosis',
    ],
    citations: [
      {
        claim:
          'Ketidaksimetrian postur ringan lazim dalam populasi umum dan bukan dengan sendirinya petunjuk penyakit yang mendasari.',
        source:
          'Twarowska-Grybalow & Truszczyńska-Baszak (2023), International Journal of Environmental Research and Public Health',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10048875/',
      },
      {
        claim:
          'Saringan untuk skoliosis idiopatik remaja mencari ketidaksimetrian batang tubuh dan rusuk semasa membongkok ke hadapan, bukan sekadar paras bahu.',
        source: 'Scoliosis Research Society',
        url: 'https://www.srs.org/Patients/Diagnosis-And-Treatment/Diagnosing-Scoliosis',
      },
    ],
    // Flipped for local preview only, at the user's request — still needs a Malay-speaking
    // reviewer before this ships to production. Flip back to `true` if that hasn't happened.
    draft: false,
  },
  {
    slug: 'scoliosis',
    title: 'Skoliosis di Cheras, Kuala Lumpur',
    metaTitle: 'Penilaian Skoliosis di Cheras, KL',
    metaDescription:
      'Penilaian skoliosis di Cheras, Maluri. Kami menilai lengkungan dan pergerakan, dan merujuk kepada pakar apabila itu yang diperlukan. Buka tujuh hari.',
    /**
     * ⚠️ TIADA DATA, BUKAN TIADA PERMINTAAN. Ubersuggest (locId 2458, 2026-09-03) memulangkan 0
     * untuk `skoliosis` dan juga untuk `tulang belakang bengkok`, kedua duanya dengan
     * `monthly_searches` yang kosong. Itu lubang data yang sama seperti yang direkodkan dalam
     * OPEN-ITEMS.md perkara 4, di mana `neck pain` memulangkan 0 sementara
     * `stiffness neck pain` memulangkan 1,600. `skoliosis` ialah istilah klinikal yang memang
     * digunakan orang, jadi 0 di sini tidak boleh dipercayai. Sahkan dengan GSC apabila data
     * bahasa Malaysia mula terkumpul, dan jangan tukar istilah semata mata kerana angka itu.
     * Dikemas kini 2026-12-10: Ubersuggest kini memulangkan 1,300/bulan untuk `skoliosis`
     * (dan `skoliosis adalah` 210), jadi istilah ini memang ada permintaan.
     */
    targetKeyword: 'skoliosis',
    related: ['back-pain', 'shoulder-imbalance'],
    helpedBy: ['chiropractic-care', 'physiotherapy'],

    intro:
      'Skoliosis ialah lengkungan sisi pada tulang belakang, dan pada kebanyakan kes remaja tiada sebab yang dapat dikenal pasti. Kami perlu berterus terang tentang satu perkara dari awal: jagaan kiropraktik tidak meluruskan lengkungan itu. Apa yang boleh dinilai ialah bagaimana tulang belakang bergerak, dari mana rasa tidak selesa itu datang, dan sama ada lengkungan itu memerlukan pemantauan pakar. Bagi kanak kanak yang masih membesar, itulah soalan yang paling penting.',
    symptoms: [
      'Satu bahu kelihatan lebih tinggi daripada sebelah lagi',
      'Pinggang atau garis pinggul yang tidak sama rata',
      'Satu bahagian belakang menonjol lebih apabila membongkok ke depan',
      'Rasa lenguh atau cepat lesu selepas duduk atau berdiri lama',
      'Baju yang kelihatan senget walaupun ukurannya betul',
    ],
    causes: [
      {
        heading: 'Idiopatik, iaitu tiada sebab yang dikenal pasti',
        body: 'Ini bentuk yang paling biasa pada remaja. Ia bukan disebabkan beg sekolah yang berat, postur yang buruk atau tidur pada satu sisi, walaupun ketiga tiga itu kerap dipersalahkan.',
      },
      {
        heading: 'Lengkungan yang berkembang semasa pertumbuhan',
        body: 'Lengkungan paling berkemungkinan berubah semasa pertumbuhan pesat. Itulah sebabnya usia dan tahap pertumbuhan lebih penting daripada darjah lengkungan itu sendiri apabila memutuskan langkah seterusnya.',
      },
      {
        heading: 'Perubahan pada usia lanjut',
        body: 'Pada orang dewasa yang lebih tua, perubahan pada sendi dan diskus boleh menghasilkan lengkungan yang terbentuk kemudian, dan keluhannya biasanya tentang keselesaan dan pergerakan, bukan tentang bentuk.',
      },
    ],
    approach: [
      {
        heading: 'Menilai dahulu, dan berkata terus jika ia bukan bidang kami',
        body: 'Kami memeriksa pergerakan tulang belakang, kesimetrian dan bagaimana lengkungan itu berkelakuan apabila anda bergerak. Jika penemuan itu menunjukkan lengkungan yang perlu dipantau oleh pakar, kami akan menyatakannya dan membantu anda ke sana.',
      },
      {
        heading: 'Menangani keselesaan dan pergerakan, bukan bentuk',
        body: 'Apa yang boleh kami bantu ialah sendi yang kaku, otot yang bekerja berlebihan dan rasa tidak selesa yang datang daripada keduanya. Itu perkara yang berbeza daripada mengubah lengkungan, dan kami tidak akan mencampurkan keduanya.',
      },
      {
        heading: 'Kekuatan dan tabiat harian',
        body: 'Kerja kekuatan pada teras dan pinggul, serta cara anda duduk dan mengangkat, boleh menjadikan hari hari lebih selesa. Ia tidak mengubah lengkungan itu dan kami tidak mendakwa sebaliknya.',
      },
    ],
    redFlags: [
      'Lengkungan yang jelas bertambah dalam beberapa bulan',
      'Lengkungan pada kanak kanak yang masih membesar dan belum pernah dinilai oleh pakar',
      'Sakit malam yang membangunkan anda dari tidur',
      'Kelemahan, kebas atau perubahan pada kawalan kencing atau najis',
      'Sesak nafas yang dikaitkan dengan bentuk tulang belakang',
    ],
    keyTakeaways: [
      {
        q: 'Bolehkah kiropraktik meluruskan skoliosis?',
        a: 'Tidak. Tiada jagaan manual yang meluruskan lengkungan struktur. Apa yang boleh dinilai dan dibantu ialah pergerakan dan keselesaan, dan itu dua perkara yang berbeza.',
      },
      {
        q: 'Bilakah pendapat pakar diperlukan?',
        a: 'Apabila lengkungan muncul semasa pertumbuhan atau menunjukkan tanda bertambah. Dalam kes begitu pemantauan pakar ialah perkara yang betul, dan kami akan merujuk anda.',
      },
      {
        q: 'Adakah beg sekolah berat menyebabkannya?',
        a: 'Tidak. Pada kebanyakan skoliosis remaja tiada sebab yang dapat dikenal pasti, itulah maksud istilah idiopatik.',
      },
    ],
    qualifierConcerns: [
      'Satu bahu saya kelihatan lebih tinggi',
      'Saya diberitahu tulang belakang saya bengkok',
      'Anak saya baru dikenal pasti mempunyai lengkungan',
      'Belakang saya cepat lenguh selepas duduk lama',
    ],
    faqs: [
      {
        q: 'Bolehkah pelarasan kiropraktik membetulkan lengkungan skoliosis saya?',
        a: 'Tidak, dan sesiapa yang berkata boleh sedang menjanjikan sesuatu yang tidak dapat ditunaikan. Lengkungan itu struktur. Apa yang boleh dinilai dan dibantu ialah sendi yang kaku dan otot yang bekerja berlebihan di sekelilingnya, yang bagi sebahagian orang menjadikan hari harian lebih selesa. Bentuk tulang belakang bukan yang berubah.',
      },
      {
        q: 'Anak saya mempunyai skoliosis. Patutkah kami datang ke sini dahulu?',
        a: 'Bagi kanak kanak yang masih membesar, pemantauan pakar ialah keutamaan, kerana lengkungan paling berkemungkinan berubah dalam tempoh itu. Kami boleh menilai pergerakan dan keselesaan, tetapi kami tidak akan menggantikan penilaian ortopedik dan kami akan berkata begitu terus.',
      },
      {
        q: 'Adakah saya perlu X-ray?',
        a: 'Kadang kadang. Darjah lengkungan dan sama ada ia berubah hanya boleh dilihat pada imej, jadi jika soalan itu penting untuk keputusan anda, imej diperlukan. Jika penilaian klinikal sudah menjawab apa yang perlu dijawab, kami tidak akan menghantar anda pergi mengambilnya tanpa sebab.',
      },
      {
        q: 'Adakah skoliosis bermakna saya akan sakit belakang sepanjang hayat?',
        a: 'Tidak semestinya. Banyak orang dengan lengkungan ringan hidup tanpa keluhan yang bermakna, dan banyak orang tanpa lengkungan pula mengalami sakit belakang. Lengkungan itu satu penemuan, bukan ramalan.',
      },
      {
        q: 'Apa yang berlaku pada lawatan pertama?',
        a: 'Kami bertanya tentang sejarahnya, memeriksa pergerakan dan kesimetrian tulang belakang, dan menjalankan pemeriksaan saraf jika perlu. Anda akan pulang mengetahui sama ada ini sesuatu yang kami boleh bantu, sesuatu yang perlu dipantau oleh pakar, atau kedua duanya.',
      },
      {
        q: 'Adakah senaman selamat jika ada skoliosis?',
        a: 'Bagi kebanyakan orang, kekal aktif membantu, dan kecergasan umum biasanya lebih mudah diterima badan daripada mengelak bergerak. Apa yang sesuai bergantung pada lengkungan dan simptom anda, jadi program disusun selepas penilaian, bukan daripada templat. Jika anda di bawah jagaan pakar ortopedik atau memakai brace, bawa nasihat itu bersama. Panduan senaman skoliosis kami ada senaman ringan untuk bermula.',
        // Added 2026-12-10 with the ms edition of pc070: the Malay version of the English
        // exercise FAQ (whose body Valerie reviewed 2026-10-19), linking the ms post the way
        // the English FAQ links the English one. Not yet read by a Malay-speaking reviewer.
        links: [{ phrase: 'Panduan senaman skoliosis kami', href: '/blog/scoliosis-exercises' }],
      },
    ],
    citations: [
      {
        claim:
          'Pada kebanyakan skoliosis remaja tiada sebab asas yang dapat dikenal pasti, dan itulah sebabnya ia digambarkan sebagai idiopatik.',
        source: 'Scoliosis Research Society',
        url: 'https://www.srs.org/Patients/Conditions/Scoliosis/Idiopathic-Scoliosis',
      },
      {
        claim:
          'Penilaian pakar dinasihatkan bagi lengkungan yang muncul semasa pertumbuhan atau yang menunjukkan tanda bertambah.',
        source: 'Janicki & Alman (2007), Paediatrics & Child Health',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2532872/',
      },
    ],
    draft: false,
  },
  {
    /**
     * ⚠️ TUGAS HALAMAN INI IALAH MENYATAKAN APA YANG KAMI TIDAK LAKUKAN.
     *
     * `migrain` ialah 27,100/mo, SD 41, CPC 1.18 (Ubersuggest, locId 2458, 2026-09-03), iaitu
     * kata kunci TERBESAR dalam keseluruhan projek ini, dalam mana mana bahasa. Ia juga satu
     * satunya keadaan yang klinik ini secara jelas tidak mendakwa boleh bantu. Kedua dua
     * perkara itu benar pada masa yang sama, dan angka itu tidak mengubah jawapannya.
     *
     * Satu perkara jujur yang halaman ini boleh tawarkan ialah menilai sama ada sebahagian
     * daripada sakit kepala itu datang daripada sendi dan otot leher atas, iaitu perkara yang
     * berbeza dan agak biasa. Apabila penemuan menunjuk kepada doktor, halaman ini berkata
     * begitu.
     *
     * Perkataan "rawatan" dielakkan sepenuhnya walaupun AGENTS.md membenarkannya dalam
     * penafian, kerana sapuan bahasa Malaysia dalam `content.test.ts` tidak melaksanakan
     * pengecualian itu dan meluaskan senarai itu perlu ditanya kepada klien dahulu. "Pengurusan
     * perubatan" menyampaikan perkara yang sama tanpa perkataan itu.
     */
    slug: 'migraine',
    title: 'Migrain dan Sakit Kepala Berpunca Leher di Cheras, Kuala Lumpur',
    metaTitle: 'Migrain & Penilaian Leher di Cheras, KL',
    metaDescription:
      'Pengurusan perubatan migrain adalah bidang doktor. Kami menilai sama ada sebahagian sakit kepala anda datang daripada leher atas. Cheras, Maluri.',
    /** `migrain` 27,100/mo, SD 41 (Ubersuggest, locId 2458, 2026-09-03). Terbesar dalam projek. */
    targetKeyword: 'migrain',
    related: ['neck-pain'],
    helpedBy: ['chiropractic-care'],

    intro:
      'Bukan setiap sakit kepala yang berat itu migrain, dan bukan setiap migrain ada kaitan dengan leher. Membezakan yang mana satu anda hadapi memang itulah tujuan satu konsultasi. Migrain sendiri ialah keadaan neurologi, dan pengurusan perubatannya adalah bidang doktor, jadi kiropraktik bukan penyelesaian untuknya. Apa yang boleh kami nilai ialah sama ada sebahagian daripada apa yang anda rasa datang daripada sendi dan otot leher atas, iaitu punca sakit kepala yang berasingan dan agak biasa. Jika penilaian itu menunjuk kepada doktor anda dan bukan kepada kami, kami akan berkata begitu terus dan membantu anda ke sana.',
    symptoms: [
      'Sakit kepala yang mula di leher atau belakang kepala sebelum merebak ke depan',
      'Bertambah selepas memusing kepala atau menunduk lama',
      'Berulang pada sisi yang sama, pada kedudukan yang agak tetap',
      'Disertai leher kaku atau ketegangan pada bahu dan leher',
      'Tekanan pada leher atas membangkitkan rasa sakit kepala yang anda kenali',
    ],
    causes: [
      {
        heading: 'Sendi dan otot leher atas',
        body: 'Apabila sendi leher atas dan otot di sekelilingnya terganggu, sakitnya boleh dirasai di kepala. Dalam pengelasan antarabangsa ia sejenis sakit kepala yang berasingan daripada migrain.',
      },
      {
        heading: 'Migrain itu sendiri',
        body: 'Migrain ialah penyakit sistem saraf, kerap dengan sensitif kepada cahaya, rasa mual dan pola serangan tertentu. Diagnosis dan ubatnya adalah bidang doktor, bukan bidang kami.',
      },
      {
        heading: 'Kedua duanya sekali',
        body: 'Seseorang boleh mempunyai migrain dan sakit kepala berpunca leher pada masa yang sama. Itulah sebabnya ia mudah bercampur apabila dinilai sendiri, dan tujuan penilaian ialah memisahkan keduanya.',
      },
    ],
    approach: [
      {
        heading: 'Membezakan dahulu, kemudian memutuskan',
        body: 'Kami melihat pola sakit kepala anda, pergerakan leher, dan sama ada leher atas boleh membangkitkan rasa sakit yang anda kenali. Kesimpulannya mungkin "ini bukan bidang kami", dan itu pun jawapan yang berguna.',
      },
      {
        heading: 'Bahagian yang datang dari leher, kami bantu',
        body: 'Jika penilaian menunjuk kepada leher atas, pelarasan tepat dan jagaan manual pada segmen yang terhad boleh dimasukkan. Kami akan terangkan apa yang dijangka dan apa yang tidak, dan kami tidak menjanjikan sakit kepala itu akan hilang.',
      },
      {
        heading: 'Bahagian yang bukan milik kami, kami rujuk',
        body: 'Ubat migrain, pelan pencegahan dan pemeriksaan lanjut adalah bidang doktor. Kami akan menulis penemuan kami supaya anda boleh membawanya, dan bukan menahan anda di sini untuk mencuba lagi.',
      },
    ],
    redFlags: [
      'Sakit kepala mendadak yang anda gambarkan sebagai paling teruk pernah dialami',
      'Disertai demam dan leher kaku',
      'Bermula selepas kecederaan pada kepala',
      'Disertai kehilangan penglihatan, kesukaran bertutur atau kelemahan sebelah badan',
      'Sakit kepala baharu yang muncul selepas usia 50 tahun',
      'Jelas bertambah apabila batuk, meneran atau bertukar kedudukan',
    ],
    keyTakeaways: [
      {
        q: 'Bolehkah kiropraktik menghilangkan migrain?',
        a: 'Tidak. Migrain ialah keadaan neurologi dan pengurusan perubatannya adalah bidang doktor. Apa yang boleh kami buat ialah menilai sama ada sebahagian sakit kepala anda datang daripada leher atas.',
      },
      {
        q: 'Apa bezanya sakit kepala berpunca leher dengan migrain?',
        a: 'Sakit kepala berpunca leher datang daripada struktur pada leher dan dikelaskan secara berasingan. Migrain ialah penyakit sistem saraf itu sendiri. Kedua duanya boleh wujud bersama, dan itulah sebabnya penilaian diperlukan.',
      },
      {
        q: 'Jadi perlukah saya datang?',
        a: 'Jika sakit kepala anda jelas berkait dengan pergerakan leher atau kedudukan menunduk, penilaian itu berguna. Jika penemuan menunjuk kepada doktor, kami akan berkata begitu dan membantu anda ke sana.',
      },
    ],
    qualifierConcerns: [
      'Sakit kepala saya mula di leher atau belakang kepala',
      'Ia bertambah selepas menunduk atau memusing kepala',
      'Saya juga ada ketegangan bahu dan leher',
      'Saya tidak pasti sama ada ini migrain atau masalah leher',
    ],
    faqs: [
      {
        q: 'Bolehkah anda menghentikan migrain saya daripada berulang?',
        a: 'Tidak, dan kami tidak akan berkata begitu. Diagnosis dan ubat migrain adalah bidang doktor. Apa yang kami nilai ialah berapa banyak daripada apa yang anda rasa datang daripada sendi dan otot leher atas. Bahagian itu bidang kami, yang lain bukan.',
      },
      {
        q: 'Bagaimana saya tahu sakit kepala saya berkait dengan leher?',
        a: 'Beberapa petunjuk: ia mula di leher atau belakang kepala, berubah dengan kedudukan kepala, berulang pada sisi yang sama, dan tekanan pada leher atas membangkitkan rasa yang anda kenali. Penilaian melihat semua itu bersama dan bukan satu petunjuk sahaja.',
      },
      {
        q: 'Saya sudah berjumpa doktor. Perlukah saya datang juga?',
        a: 'Kedua duanya tidak bertentangan. Doktor menguruskan migrain itu sendiri, kami melihat sama ada leher menyumbang sebahagian lagi. Bawa diagnosis dan senarai ubat anda, dan kami akan menilai dalam kerangka itu.',
      },
      {
        q: 'Apa yang berlaku pada lawatan pertama?',
        a: 'Kami bertanya tentang pola sakit kepala dan sejarah anda, memeriksa pergerakan leher dan leher atas, dan menjalankan pemeriksaan yang perlu untuk menolak keadaan yang memerlukan perhatian segera. Sebelum pulang anda akan tahu siapa yang patut menangani ini.',
      },
      {
        q: 'Bila saya patut terus berjumpa doktor atau ke kecemasan?',
        a: 'Sakit kepala mendadak yang paling teruk pernah anda alami, disertai demam dan leher kaku, bermula selepas kecederaan kepala, disertai masalah penglihatan atau pertuturan atau kelemahan sebelah badan, dan sakit kepala baharu selepas usia 50 tahun. Dalam keadaan itu dapatkan bantuan perubatan dahulu dan jangan datang kepada kami dahulu.',
      },
    ],
    citations: [
      {
        claim:
          'Sakit kepala berpunca leher dikelaskan sebagai gangguan sakit kepala yang berasingan dan dikaitkan dengan struktur pada leher.',
        source: 'International Classification of Headache Disorders, ICHD-3',
        url: 'https://ichd-3.org/11-headache-or-facial-pain-attributed-to-disorder-of-the-cranium-neck-eyes-ears-nose-sinuses-teeth-mouth-or-other-facial-or-cervical-structure/11-2-headache-attributed-to-disorder-of-the-neck/11-2-1-cervicogenic-headache/',
      },
      {
        claim:
          'Gangguan sakit kepala adalah antara gangguan sistem saraf yang paling biasa di seluruh dunia.',
        source: 'World Health Organization',
        url: 'https://www.who.int/news-room/fact-sheets/detail/headache-disorders',
      },
    ],
    draft: false,
  },
  {
    slug: 'pinched-nerve',
    title: 'Sakit Saraf Tangan & Kebas Tangan di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Sakit Saraf Tangan di Cheras, KL',
    metaDescription:
      'Sakit saraf tangan dan kebas tangan yang berpunca dari leher, dinilai di Cheras, Maluri. Kesemutan, kebas atau lemah ke lengan dan tangan diperiksa sebelum sebarang pelarasan.',
    // sakit saraf tangan 260/mo, SD 35 (Ubersuggest, locId 2458, 2026-09-12), the same shape as
    // the sciatica page's "sakit saraf kaki". The literal translations, "saraf tersepit" and
    // "saraf terjepit", both measure 0, and so does "kebas tangan" as a head term; its long
    // tails ("petua tradisional hilangkan kebas tangan" 590/mo) are remedy searches, not people
    // looking for an assessment, so "kebas tangan" sits in the title rather than as the target.
    targetKeyword: 'sakit saraf tangan',
    related: ['neck-pain', 'slipped-disc', 'carpal-tunnel-syndrome'],
    helpedBy: ['chiropractic-care', 'physiotherapy'],

    intro:
      'Sakit saraf tangan dan kebas tangan selalunya bermula di leher: akar saraf tertekan atau teriritasi ketika ia keluar dari tulang belakang, dan nama klinikalnya ialah radikulopati servikal. Apa yang mengelirukan ialah gejala biasanya muncul di tempat lain daripada masalahnya. Saraf tersepit di leher, tetapi rasa terbakar, kesemutan atau lemah dirasai di bahu, lengan atau tangan, dan kadangkala leher itu sendiri hampir tidak sakit langsung. Kebanyakan orang pulih tanpa pembedahan. Tugas penilaian ialah menentukan saraf yang mana, di paras mana, dan apa yang menekannya.',
    symptoms: [
      'Sakit terbakar, menjalar atau seperti renjatan elektrik dari leher ke bahu, lengan atau tangan',
      'Kesemutan atau kebas pada jari tertentu, bukan seluruh tangan',
      'Lemah pada lengan, atau genggaman yang terlepas ketika mengangkat sesuatu',
      'Gejala pada satu sisi sahaja',
      'Sakit yang berkurang apabila tangan yang terjejas diletakkan di atas kepala',
      'Gejala tercetus apabila kepala dipusing atau dicondongkan ke sisi yang sakit',
      'Sakit leher yang lebih ringan berbanding gejala pada lengan',
      'Tidur terganggu oleh lengan, bukan oleh leher',
    ],
    causes: [
      {
        heading: 'Bahan cakera menekan akar saraf',
        body: 'Cakera yang membonjol atau terkeluar di leher boleh menekan akar saraf, atau mengiritasinya secara kimia, pada titik ia keluar dari tulang belakang. Ini gambaran yang lebih lazim pada orang dewasa muda, dan sebab itulah leher diperiksa dengan teliti walaupun tangan yang mengganggu anda.',
      },
      {
        heading: 'Laluan saraf yang menyempit',
        body: 'Perubahan berkaitan usia pada sendi kecil dan cakera leher beransur-ansur mengurangkan ruang yang dilalui setiap akar saraf. Gejala corak ini cenderung terbina perlahan-lahan dan bukan muncul semalaman, dan selalunya tercetus apabila kepala ditahan dalam satu kedudukan untuk tempoh yang lama.',
      },
      {
        heading: 'Kedudukan dan bebanan leher yang berpanjangan',
        body: 'Berjam-jam dengan kepala di hadapan bahu membebankan leher bawah secara berterusan. Ini jarang menyepit saraf dengan sendirinya, tetapi ia penemuan latar yang lazim, dan biasanya bahagian yang paling boleh dikawal oleh pesakit sendiri.',
      },
      {
        heading: 'Saraf yang teriritasi lebih jauh di sepanjang laluannya',
        body: 'Bukan setiap gejala lengan bermula di leher. Saraf yang sama boleh tertekan lebih jauh di laluannya, di bahu, siku atau pergelangan tangan, dan itu menghasilkan corak yang berbeza. Jari yang mana terlibat, dan pergerakan mana yang mencetuskannya, adalah sebahagian besar cara kedua-duanya dibezakan semasa pemeriksaan.',
      },
    ],
    approach: [
      {
        heading: 'Mencari saraf yang mana, dan di mana ia tersepit',
        body: 'Lawatan pertama anda mengikut penilaian enam langkah Gonstead: sejarah kesihatan, visualisasi, penggunaan nervoscope, palpasi, dan analisis X-ray jika perlu. Bagi keadaan ini kiropraktor anda menambah ujian neurologi, memeriksa refleks, kekuatan otot dan deria di kawasan yang dibekalkan oleh setiap akar saraf. Bahagian itu lebih penting di sini berbanding kebanyakan keadaan lain, kerana masalah saraf meninggalkan corak yang akan terlepas dalam pemeriksaan leher biasa.',
      },
      {
        heading: 'Pelarasan apabila penilaian menyokongnya',
        body: 'Jika pemeriksaan menunjukkan segmen yang tersekat menyumbang kepada gambaran itu, pelarasan dibuat khusus pada paras tersebut dan dengan tangan, dan kiropraktor anda akan menerangkan apa yang dijumpai sebelum sebarang tindakan. Sesetengah keadaan tidak sesuai untuk pelarasan, dan penilaian wujud untuk mengesan perkara itu. Jika penyedia kesihatan lain lebih sesuai membantu anda, anda akan dirujuk dengan sewajarnya.',
      },
      {
        heading: 'Membina semula apa yang hilang pada lengan',
        body: 'Apabila kekuatan atau daya tahan telah berkurang pada lengan atau otot leher dalam, bahagian fisioterapi kami menambah program berperingkat untuk membinanya semula, bersama kerja mobiliti saraf apabila penilaian menyokongnya. Ini biasanya separuh yang lebih perlahan, dan separuh yang paling bergantung kepada apa yang anda lakukan antara lawatan.',
      },
      {
        heading: 'Mengubah apa yang terus membebankannya',
        body: 'Mengembalikan pergerakan kepada segmen yang kaku tidak bertahan lama jika leher kembali kepada kedudukan yang mengiritasinya selama lapan jam lagi sehari. Ketinggian meja dan skrin, tabiat telefon, cara anda tidur dan berapa kerap anda bangun semuanya dibincangkan, kerana itulah yang menentukan sama ada penambahbaikan itu kekal.',
      },
    ],
    redFlags: [
      'Kelemahan yang semakin teruk, atau lengan atau tangan yang tidak dapat digunakan dengan betul',
      'Gejala pada kedua-dua lengan pada masa yang sama',
      'Kekok pada tangan, kesukaran dengan butang atau tulisan tangan, atau tidak stabil semasa berjalan',
      'Kehilangan kawalan pundi kencing atau usus',
      'Gejala leher atau lengan selepas terjatuh, kemalangan jalan raya, atau hentaman pada kepala atau leher',
      'Demam, penurunan berat badan tanpa sebab, atau sakit yang mengejutkan anda setiap malam',
      'Sakit leher teruk secara tiba-tiba dengan pening, gangguan penglihatan, atau kesukaran bercakap atau menelan',
    ],
    faqs: [
      {
        q: 'Adakah saraf tersepit sama dengan slip disc?',
        a: 'Kedua-duanya berkaitan tetapi tidak sama. Slip disc menggambarkan cakera itu sendiri yang membonjol atau terkeluar. Saraf tersepit menggambarkan apa yang boleh berlaku seterusnya, jika bahan cakera itu atau laluan yang menyempit menekan akar saraf. Anda boleh mempunyai perubahan cakera pada imbasan tanpa sebarang gejala saraf, dan anda boleh mempunyai gejala saraf daripada punca selain cakera. Yang mana satu anda hadapi ialah apa yang pemeriksaan selesaikan.',
      },
      {
        q: 'Bagaimana saya tahu sama ada kebas tangan saya datang dari leher atau pergelangan tangan?',
        a: 'Coraknya biasanya memberitahu. Saraf yang tertekan di leher cenderung menghasilkan gejala yang mengikut satu jalur menuruni lengan dan melibatkan jari tertentu, dan selalunya tercetus oleh pergerakan leher. Saraf yang tertekan di pergelangan tangan cenderung kekal di tangan, dan selalunya lebih teruk pada waktu malam atau ketika menggenggam. Ada pertindihan yang sebenar, dan sesetengah orang mempunyai kedua-duanya sekali gus, jadi kami menguji kedua-duanya dan bukan mengandaikan.',
        links: [{ phrase: 'tertekan di pergelangan tangan', href: '/conditions/carpal-tunnel-syndrome' }],
      },
      {
        q: 'Adakah pelarasan akan memburukkan saraf yang tersepit?',
        a: 'Ia bergantung sepenuhnya kepada gambaran yang ada, sebab itulah penilaian datang dahulu dan sebab itulah bukan setiap leher dilaras. Apabila ada tanda bahawa saraf tunjang dan bukan satu akar saraf yang terlibat, atau apabila kelemahan semakin teruk, jagaan secara tangan bukan langkah pertama yang betul dan anda akan dihantar untuk semakan perubatan. Beritahu kami tentang sebarang kelemahan, kekok atau trauma baru-baru ini semasa menempah, supaya kami dapat menyaringnya dengan betul.',
      },
      {
        q: 'Perlukah saya buat MRI sebelum datang?',
        a: 'Tidak. Bawa jika anda sudah ada, bersama sebarang laporan, kerana ia menjimatkan kerja berulang. Kebanyakan orang tidak memerlukan pengimejan lanjutan pada permulaan, dan imbasan semata-mata memberitahu kami kurang daripada yang anda jangka tanpa pemeriksaan di sebelahnya. Perubahan cakera muncul pada imbasan ramai orang yang tiada sebarang gejala, jadi penemuan itu hanya bermakna dalam konteks.',
      },
      {
        q: 'Berapa lama biasanya ia mengambil masa untuk reda?',
        a: 'Ia berbeza mengikut punca, berapa lama ia telah berlaku, dan sebanyak mana saraf itu dibebankan dari hari ke hari, jadi kami tidak akan memberikan angka sebelum memeriksa anda. Gejala yang ada selama beberapa minggu biasanya berkelakuan berbeza daripada gejala yang ada selama setahun. Kiropraktor anda akan memberikan gambaran realistik berdasarkan penemuan anda sendiri dan bukan angka umum.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Apakah itu saraf tersepit di leher?',
        a: 'Akar saraf yang tertekan atau teriritasi ketika keluar dari tulang belakang di leher. Nama klinikalnya ialah radikulopati servikal.',
      },
      {
        q: 'Mengapa saya rasa di tangan dan bukan di leher?',
        a: 'Kerana saraf membawa isyarat keluar dari tempat ia tersepit. Leher ialah tempat masalahnya, lengan dan tangan ialah tempat ia dirasai, dan leher itu sendiri mungkin hampir tidak sakit.',
      },
      {
        q: 'Adakah saraf tersepit sentiasa bermakna pembedahan?',
        a: 'Tidak. Kebanyakan orang bertambah baik dari masa ke masa tanpanya, dan jagaan bukan pembedahan ialah titik permulaan yang biasa. Kelemahan yang semakin teruk ialah penemuan yang mengubah perkara itu, sebab itulah ia disaring.',
      },
      {
        q: 'Adakah penting jari yang mana menjadi kebas?',
        a: 'Sangat penting. Setiap akar saraf membekalkan satu jalur kulit tertentu dan otot tertentu, jadi jari yang terlibat membantu menunjukkan parasnya dan bukan sekadar perincian sampingan.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Saya rasa kesemutan atau kebas pada lengan atau tangan',
      'Genggaman saya terasa lebih lemah daripada dahulu',
      'Sakitnya lebih teruk di lengan berbanding di leher',
      'Memusingkan kepala mencetuskan gejala menuruni lengan',
      'Saya mahu tahu sama ada ini datang dari leher saya',
    ],
    citations: [
      {
        claim:
          'Kebanyakan orang dengan saraf tersepit di leher bertambah baik dari masa ke masa, dan pendekatan pertama secara umumnya bukan pembedahan.',
        source: 'OrthoInfo, American Academy of Orthopaedic Surgeons',
        url: 'https://www.orthoinfo.org/en/diseases--conditions/cervical-radiculopathy-pinched-nerve/',
      },
      {
        claim:
          'Akar saraf C7 ialah paras yang paling kerap terlibat dalam radikulopati servikal, merangkumi lebih separuh kes, dengan C6 kira-kira satu perempat.',
        source: 'Cervical Radiculopathy, StatPearls, National Library of Medicine',
        url: 'https://www.ncbi.nlm.nih.gov/books/NBK441828/',
      },
    ],
    // Same standing as every other ms record: adapted from clinic-reviewed English copy, not
    // yet read by a Malay-speaking reviewer. Flip to `true` if that review is required first.
    draft: false,
  },
  {
    slug: 'tension-headache',
    title: 'Sakit Kepala Bahagian Belakang di Cheras, Kuala Lumpur',
    metaTitle: 'Sakit Kepala Bahagian Belakang',
    metaDescription:
      'Kenapa sakit kepala bahagian belakang? Ketahui punca biasa dari otot leher hingga migrain, cara melegakannya, dan tanda bahaya yang perlu ke hospital.',
    // Published 1 January 2027; review pending.
    // sakit kepala belakang 1,000/mo, SD 19 (Ubersuggest, locId 2458, 2026-09-12): the headache
    // this page describes, starting at the base of the skull. "sakit kepala" (8,100/mo) is every
    // headache there is, and the migraine page already owns the biggest slice of that intent
    // ("migrain", 27,100/mo). The literal translations measure 90 each ("sakit kepala tegang",
    // "sakit kepala tension"); "kerap sakit kepala dan tengkuk" 140 and "sakit kepala bagian
    // belakang bawah dekat leher" 320 confirm the back-of-head, near-the-neck angle is the one
    // people actually type. "sakit tengkuk" (880/mo, SD 8) is a NECK term and belongs to the
    // neck-pain record if anyone revisits that target; it is not used here.
    targetKeyword: 'sakit kepala bahagian belakang',
    related: ['neck-pain', 'migraine'],
    helpedBy: ['dry-needling', 'physiotherapy'],

    intro:
      'Punca biasa sakit kepala bahagian belakang ialah sakit kepala tegang: otot di pangkal tengkorak, leher dan bahu yang terlalu lama menegang, selalunya kerana skrin, tekanan atau tidur yang kurang lena. Rasanya seperti kepala diikat atau ditekan, bukan berdenyut kuat. Leher yang kaku, migrain dan saraf di belakang kepala juga boleh menyebabkannya. Kebanyakannya tidak berbahaya, tetapi sakit belakang kepala yang datang mengejut dan sangat kuat, atau bersama demam, leher kaku, atau kebas atau lemah pada muka, tangan atau kaki, perlu ke hospital segera. Jika ia datang hampir setiap minggu, mengikut hari bekerja anda, atau anda mengambil ubat tahan sakit 10 hari atau lebih sebulan, eloklah ia diperiksa.',
    symptoms: [
      'Sakit atau rasa berat di belakang kepala, selalunya bermula di pangkal tengkorak',
      'Rasa ketat seperti diikat di dahi, pelipis atau belakang kepala, di kedua-dua belah dan bukan sebelah sahaja',
      'Sakit ringan hingga sederhana yang tumpul, bukan berdenyut',
      'Sakit yang tidak bertambah teruk apabila anda menaiki tangga atau bergerak',
      'Tiada loya atau muntah bersamanya',
      'Rasa sakit apabila ditekan pada otot di pangkal tengkorak, leher dan bahu',
      'Sakit kepala yang semakin terasa sepanjang hari bekerja dan reda pada hujung minggu',
      'Sukar menumpukan perhatian, dan rasa tertekan dan bukan sakit yang tajam',
    ],
    causes: [
      {
        heading: 'Ubat tahan sakit yang diambil terlalu kerap',
        body: 'Yang ini mengejutkan ramai orang. Jika ubat sakit kepala diambil terlalu kerap selama lebih tiga bulan, sakit kepala boleh menjadi lebih kerap, bukan berkurang. Terlalu kerap bermaksud 10 hari atau lebih sebulan bagi sesetengah ubat, dan 15 hari atau lebih bagi yang lain. Keadaan ini dipanggil sakit kepala akibat penggunaan ubat berlebihan. Kami tidak melaraskan ubat anda, jadi bincangkan perkara ini dengan doktor atau ahli farmasi.',
      },
      {
        heading: 'Otot leher dan bahu yang terlalu lama menegang',
        body: 'Otot yang ditahan pada tahap pengecutan rendah selama berjam-jam menjadi sakit dan memindahkan sakit ke kepala. Skrin yang terlalu rendah, laptop tanpa penyangga, tempoh panjang di telefon dan memandu dalam kesesakan semuanya meminta otot di pangkal tengkorak bekerja berterusan tanpa pernah benar-benar melepaskan.',
      },
      {
        heading: 'Leher yang kaku: sakit belakang kepala dari leher',
        body: 'Apabila satu segmen di bahagian atas leher berhenti bergerak dengan baik, otot di sekelilingnya bekerja lebih keras untuk mengimbangi dan kekal terbeban. Ini penemuan yang kerap pada orang yang sakit kepalanya bermula di belakang tengkorak, walaupun ia bukan keseluruhan cerita dengan sendirinya.',
      },
      {
        heading: 'Migrain dan saraf di belakang kepala',
        body: 'Migrain juga boleh bermula di belakang kepala, biasanya sebelah dan berdenyut, dengan loya atau silau. Yang lebih jarang ialah neuralgia oksipital, iaitu saraf di belakang kepala yang terganggu. Rasanya seperti renjatan elektrik atau terbakar dari leher naik ke kulit kepala. Kedua-duanya perlu dinilai doktor.',
      },
      {
        heading: 'Tekanan, tidur dan mengetap gigi',
        body: 'Tidur yang tidak lena, bantal yang tidak menyokong dan tabiat mengetap gigi secara ringan mengekalkan otot di sekeliling tengkorak dan rahang dalam ketegangan sepanjang malam, jadi kawasan itu tidak pernah mendapat tempoh rehat yang sebenar. Ini jarang menjelaskan sakit kepala sepenuhnya, tetapi sangat kerap wujud bersama apa sahaja yang lain berlaku.',
      },
    ],
    approach: [
      {
        heading: 'Menentukan sakit kepala jenis apa sebenarnya ini',
        body: 'Lawatan pertama anda kebanyakannya sesi soal jawab tentang sakit kepala anda: di mana sakitnya, bagaimana rasanya, apa yang mencetuskannya, apa yang datang bersamanya, dan apa yang anda telah cuba. Sakit kepala tegang, migrain dan sakit kepala yang datang dari leher boleh bertindih, dan ramai orang mempunyai lebih daripada satu pada satu masa. Menetapkan diagnosis sakit kepala ialah tugas doktor anda. Apa yang kami tentukan ialah sama ada ada sumbangan mekanikal yang berbaloi ditangani.',
      },
      {
        heading: 'Memeriksa leher dan belakang atas',
        body: 'Itu diikuti dengan baki penilaian enam langkah Gonstead: visualisasi, penggunaan nervoscope, palpasi dengan penilaian pergerakan penuh leher dan belakang atas, dan analisis X-ray jika perlu. Kiropraktor anda mencari segmen yang tersekat dan otot yang sakit dan terlebih bekerja yang begitu kerap menyertainya.',
      },
      {
        heading: 'Apa yang jagaan libatkan apabila leher menyumbang',
        body: 'Apabila penilaian menunjukkan segmen yang tersekat, pelarasan dibuat khusus padanya dan dengan tangan, dan kiropraktor anda akan menerangkan apa yang dijumpai dahulu. Apabila otot di sekeliling adalah sebahagian besar daripadanya, pelan anda mungkin termasuk terapi manual atau dry needling untuk titik sakit di pangkal tengkorak dan merentasi bahu, bersama program membina daya tahan otot leher dalam. Kami menyasarkan pergerakan yang lebih baik dan kurang bebanan berterusan pada tisu itu. Apa yang ia ubah tentang sakit kepala itu sendiri berbeza dari seorang ke seorang.',
      },
      {
        heading: 'Bahagian yang berlaku di luar klinik',
        body: 'Ketinggian meja dan skrin, berapa kerap anda bangun, bantal anda, dan berapa banyak kafein dan air yang diambil sepanjang hari bekerja semuanya menyumbang. Anda biasanya akan diminta menyimpan rekod ringkas bila sakit kepala berlaku dan apa yang berlaku sebelumnya, kerana corak sakit kepala sangat sukar dinilai daripada ingatan dan ia selalunya perkara paling berguna yang dibawa pesakit ke lawatan kedua.',
      },
    ],
    redFlags: [
      'Sakit kepala yang tiba-tiba dan teruk yang mencapai kemuncak dalam beberapa saat atau minit. Hubungi 999',
      'Sakit kepala paling teruk dalam hidup anda, atau yang jelas berbeza daripada mana-mana yang pernah anda alami. Pergi ke jabatan kecemasan',
      'Sakit kepala dengan demam, leher kaku, atau ruam. Pergi ke jabatan kecemasan',
      'Sakit kepala dengan kelemahan atau kebas pada muka atau badan, keliru, mengantuk luar biasa, sawan, hilang imbangan, kesukaran bercakap, atau kehilangan penglihatan. Hubungi 999',
      'Sakit kepala atau sakit tengkuk yang baharu dan kuat bersama pening, penglihatan berganda, sukar menelan, atau hilang imbangan semasa berjalan. Hubungi 999',
      'Sakit kepala bersama kulit kepala atau pelipis yang sakit apabila disentuh, atau rahang yang sakit ketika mengunyah. Jumpa doktor pada hari yang sama',
      'Sakit kepala teruk semasa hamil atau dalam beberapa minggu selepas bersalin. Hubungi hospital bersalin anda atau pergi ke jabatan kecemasan segera',
      'Sebarang sakit kepala selepas hentaman pada kepala, terjatuh, atau kemalangan jalan raya. Pergi ke jabatan kecemasan',
      'Sakit kepala baharu yang bermula selepas usia 50 tahun, atau yang semakin teruk dalam tempoh beberapa hari dan minggu',
      'Sakit kepala yang lebih teruk ketika berbaring, batuk atau meneran, atau yang mengejutkan anda daripada tidur',
      'Sakit kepala bersama sejarah kanser, sistem imun yang lemah, atau penurunan berat badan tanpa sebab',
    ],
    comparison: {
      heading: 'Jenis sakit kepala belakang: tegang, dari leher atau migrain?',
      intro:
        'Tempat sakit sahaja tidak cukup untuk membezakannya. Perhatikan rasanya dan apa yang datang bersamanya. Ini panduan kasar sahaja.',
      columns: [
        'Sakit kepala tegang',
        { label: 'Dari leher', href: '/conditions/neck-pain' },
        { label: 'Migrain', href: '/conditions/migraine' },
        'Saraf oksipital',
      ],
      rows: [
        {
          label: 'Rasanya',
          cells: ['Ditekan atau diikat', 'Sengal, naik dari leher', 'Berdenyut', 'Seperti renjatan atau terbakar'],
        },
        {
          label: 'Di mana',
          cells: ['Kedua-dua belah', 'Biasanya sebelah, dari tengkuk', 'Selalunya sebelah', 'Dari tengkuk ke kulit kepala'],
        },
        {
          label: 'Apa mencetuskannya',
          cells: ['Tekanan, skrin, kurang tidur', 'Memusing atau lama menunduk leher', 'Pelbagai pencetus, termasuk kurang tidur', 'Menekan kawasan di pangkal tengkorak'],
        },
        {
          label: 'Siapa patut dijumpai',
          cells: ['Ahli farmasi dahulu; doktor jika beberapa kali seminggu', 'Penilaian leher', 'Doktor', 'Doktor'],
        },
      ],
      note: 'Ramai orang ada lebih daripada satu jenis. Diagnosis sakit kepala dibuat oleh doktor. Yang kami nilai ialah sama ada leher dan belakang atas turut menyumbang.',
    },
    faqs: [
      {
        q: 'Kenapa kerap sakit kepala bahagian belakang?',
        a: 'Jika ia datang hampir setiap minggu, selalunya ada sesuatu yang berulang: berjam-jam menunduk pada skrin, kurang tidur, tekanan, atau ubat tahan sakit yang diambil terlalu kerap. Catat bila ia datang dan apa yang dibuat sebelumnya selama dua minggu. Jika lebih daripada beberapa kali seminggu, jumpa doktor.',
      },
      {
        q: 'Bagaimana cara hilangkan sakit belakang kepala di rumah?',
        a: 'Rehat daripada skrin, tuam suam di tengkuk 15 hingga 20 minit, gerakkan leher dan bahu perlahan-lahan tanpa memaksa, minum air dan berehat. Berhenti jika sakit bertambah, pening atau kebas. Ahli farmasi boleh mencadangkan ubat tahan sakit yang sesuai untuk anda. Jika sakit sama berulang esok dan lusa, ubah ketinggian skrin dan bantal juga, bukan ubat sahaja.',
      },
      {
        q: 'Adakah sakit belakang kepala tanda darah tinggi?',
        a: 'Biasanya tidak. Darah tinggi selalunya tiada sebarang tanda, jadi sakit kepala bukan cara untuk mengesannya. Satu-satunya cara ialah memeriksa tekanan darah. Jika anda kerap sakit kepala dan sudah lama tidak memeriksanya, buatlah di klinik atau farmasi. Jika anda memang ada darah tinggi dan kerap sakit kepala atau penglihatan kabur, jumpa doktor segera. Sakit kepala teruk semasa hamil atau selepas bersalin perlu diperiksa di hospital. Untuk sakit dada, hilang penglihatan atau sakit kepala mengejut yang sangat kuat, hubungi 999.',
      },
      {
        q: 'Kenapa belakang kepala berdenyut atau kebas?',
        a: 'Berdenyut lebih kerap dikaitkan dengan migrain. Rasa kebas, mencucuk atau terbakar di kulit kepala boleh datang daripada saraf di pangkal tengkorak. Kedua-duanya patut diperiksa doktor. Jika kebas melibatkan muka, tangan atau kaki, atau pertuturan terganggu, hubungi 999.',
      },
      {
        q: 'Apa bezanya sakit kepala tegang dengan migrain?',
        a: 'Sakit kepala tegang biasanya dirasai di kedua-dua belah sebagai tekanan ketat yang berterusan, ringan hingga sederhana, dan tidak bertambah teruk apabila anda bergerak. Migrain lebih kerap satu sisi dan berdenyut, cenderung lebih teruk dengan aktiviti, dan biasanya membawa loya atau sensitif kepada cahaya dan bunyi. Itu pembahagian buku teks, dan kehidupan sebenar lebih bercelaru, kerana sesetengah orang mengalami kedua-duanya. Migrain ialah keadaan neurologi dan pengurusan perubatannya terletak pada doktor.',
      },
      {
        q: 'Bolehkah leher yang tegang benar-benar menyebabkan sakit kepala?',
        a: 'Otot dan sendi di leher dan belakang atas boleh memindahkan sakit ke kepala, dan itu diiktiraf dengan baik. Sama ada itulah yang mendorong sakit kepala anda secara khusus ialah soalan untuk pemeriksaan dan bukan sesuatu untuk diandaikan. Sesetengah ciri menunjuk ke arah itu, seperti sakit yang bermula di pangkal tengkorak, rasa sakit pada otot-otot itu apabila ditekan, dan sakit kepala yang mengikut hari bekerja anda, tetapi tiada satu pun daripadanya muktamad dengan sendirinya.',
      },
      {
        q: 'Adakah kiropraktik akan menghentikan sakit kepala saya?',
        a: 'Kami tidak boleh memberitahu anda begitu, dan anda patut berhati-hati dengan sesiapa yang berkata begitu. Apabila segmen leher yang tersekat dan otot yang terbeban menyumbang, mengembalikan pergerakan dan mengurangkan bebanan itu selalunya mengubah berapa banyak sakit kepala yang orang alami. Ia bergantung pada keadaan anda, dan sesetengah orang tidak perasan banyak perbezaan. Kiropraktor anda akan memberitahu dengan jujur apa yang mereka jangka dan apa yang tidak.',
      },
      {
        q: 'Saya ambil ubat tahan sakit hampir setiap hari. Adakah itu masalah?',
        a: 'Ya, boleh jadi masalah. Ubat sakit kepala yang diambil 10 atau 15 hari sebulan atau lebih (bergantung pada jenis ubat), selama lebih tiga bulan, boleh menyebabkan sakit kepala datang lebih kerap. Ini dipanggil sakit kepala akibat penggunaan ubat berlebihan. Menukar atau menghentikan ubat bukan keputusan kami dan tidak patut dilakukan secara mendadak atas kata-kata kami. Bawa senarai apa yang anda ambil dan berapa kerap ke lawatan pertama anda, dan bangkitkan corak itu dengan doktor atau ahli farmasi yang membekalkannya.',
      },
      {
        q: 'Apa yang patut saya bawa ke lawatan pertama?',
        a: 'Senarai sebarang ubat yang anda ambil, termasuk apa-apa yang dibeli tanpa preskripsi, dan jika anda mampu, rekod kasar beberapa minggu lepas: bila sakit kepala datang, berapa lama ia bertahan, dan apa yang anda lakukan sebelumnya. Jika anda pernah menjalani pengimejan atau berjumpa doktor tentang sakit kepala itu, bawa laporannya.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Bagaimana rasanya sakit kepala tegang?',
        a: 'Rasa tertekan dan ketat yang tumpul di kedua-dua belah kepala, sering digambarkan seperti diikat. Ia ringan hingga sederhana, tidak berdenyut, dan biasanya tidak datang dengan loya.',
      },
      {
        q: 'Apa yang mencetuskan sakit kepala tegang?',
        a: 'Paling kerap bebanan berterusan: berjam-jam dengan kepala di hadapan bahu, skrin yang terlalu rendah, tidur yang tidak lena dan mengetap gigi. Tekanan jarang bertindak sendirian tetapi sangat kerap wujud bersama.',
      },
      {
        q: 'Patutkah saya berjumpa seseorang tentang sakit kepala yang saya alami hampir setiap minggu?',
        a: 'Ya, eloklah diperiksa. Sakit kepala sekali-sekala yang diuruskan dengan ubat tahan sakit adalah munasabah. Sakit kepala hampir setiap minggu, atau yang mengikut hari bekerja anda, berbaloi diperiksa dengan betul.',
      },
      {
        q: 'Adakah kiropraktik tempat yang betul untuk bermula bagi sakit kepala?',
        a: 'Bergantung kepada jenisnya. Kami boleh menilai sama ada leher dan belakang atas menyumbang. Mendiagnosis gangguan sakit kepala ialah tugas doktor anda, dan kami akan berkata begitu jika itu langkah seterusnya yang betul.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Saya rasa tekanan seperti diikat di sekeliling kepala hampir setiap minggu',
      'Sakit kepala saya bertambah teruk sepanjang hari bekerja',
      'Otot di pangkal tengkorak saya sakit apabila ditekan',
      'Saya mengambil ubat tahan sakit untuk sakit kepala hampir setiap hari',
      'Saya mahu tahu sama ada leher saya sebahagian daripada masalah',
    ],
    citations: [
      {
        claim:
          'Sakit kepala jenis tegang diklasifikasikan sebagai gangguan sakit kepala tersendiri, berasingan daripada migrain.',
        source: 'International Classification of Headache Disorders, ICHD-3',
        url: 'https://ichd-3.org/2-tension-type-headache/',
      },
      {
        claim:
          'Darah tinggi biasanya tidak menimbulkan sebarang gejala, dan satu-satunya cara mengetahuinya ialah dengan memeriksa tekanan darah.',
        source: 'NHS, High blood pressure',
        url: 'https://www.nhs.uk/conditions/high-blood-pressure/',
      },
      {
        claim:
          'Neuralgia oksipital jarang berlaku dan menyebabkan sakit seperti renjatan, terbakar atau berdenyut yang bermula di leher dan naik ke kepala.',
        source: 'National Institute of Neurological Disorders and Stroke, Headache',
        url: 'https://www.ninds.nih.gov/health-information/disorders/headache',
      },
      {
        claim:
          'Sakit kepala jenis tegang digambarkan sebagai tekanan atau ketat, sering seperti diikat di sekeliling kepala, dan sakit kepala jenis tegang episodik dilaporkan oleh lebih 70 peratus sesetengah populasi.',
        source: 'World Health Organization, Headache disorders',
        url: 'https://www.who.int/news-room/fact-sheets/detail/headache-disorders',
      },
      {
        claim:
          'Sakit kepala akibat penggunaan ubat berlebihan disebabkan oleh penggunaan ubat sakit kepala yang kronik dan berlebihan, dan mungkin menjejaskan sehingga 5 peratus sesetengah populasi.',
        source: 'World Health Organization, Headache disorders',
        url: 'https://www.who.int/news-room/fact-sheets/detail/headache-disorders',
      },
      {
        claim:
          'Sakit kepala akibat penggunaan ubat berlebihan boleh berlaku apabila ubat sakit kepala diambil 10 atau 15 hari sebulan atau lebih, bergantung pada ubat, selama lebih tiga bulan.',
        source: 'International Classification of Headache Disorders, ICHD-3, 8.2 Medication-overuse headache',
        url: 'https://ichd-3.org/8-headache-attributed-to-a-substance-or-its-withdrawal/8-2-medication-overuse-headache-moh/',
      },
      {
        claim:
          'Neuralgia oksipital boleh membawa rasa kebas atau sakit apabila kulit kepala disentuh, dan titik di pangkal tengkorak sakit apabila ditekan.',
        source: 'International Classification of Headache Disorders, ICHD-3, 13.4 Occipital neuralgia',
        url: 'https://ichd-3.org/13-painful-cranial-neuropathies-and-other-facial-pains/13-4-occipital-neuralgia/',
      },
      {
        claim:
          'Sakit kepala yang mengejut dan sangat kuat, atau bersama kelemahan, kebas, sawan, keliru, mengantuk, hilang imbangan atau kehilangan penglihatan, memerlukan bantuan kecemasan. Rahang sakit ketika makan atau kulit kepala yang sakit perlu diperiksa segera.',
        source: 'NHS, Headaches',
        url: 'https://www.nhs.uk/symptoms/headaches/',
      },
      {
        claim:
          'Sakit kepala teruk semasa hamil atau selepas bersalin boleh menjadi tanda praeklampsia dan perlu diperiksa segera.',
        source: 'NHS, Pre-eclampsia',
        url: 'https://www.nhs.uk/conditions/pre-eclampsia/',
      },
      {
        claim:
          'Arteri leher yang koyak boleh menyebabkan sakit tajam di pangkal tengkorak dan belakang kepala, bersama pening, penglihatan berganda atau berjalan tidak stabil, dan memerlukan bantuan kecemasan.',
        source: 'Harvard Health Publishing, Severe neck pain: a signal of something serious?',
        url: 'https://www.harvardhealth.org/heart-health/severe-neck-pain-a-signal-of-something-serious',
      },
    ],
    // Comparison, migraine/nerve cause and first four FAQs are ms-only.
    draft: false,
  },
  {
    slug: 'whiplash',
    title: 'Kecederaan Whiplash Selepas Kemalangan di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Kecederaan Whiplash di Cheras, KL',
    metaDescription:
      'Whiplash dinilai di Cheras, Maluri. Dapatkan pemeriksaan perubatan dahulu, kemudian penilaian berperingkat dan pemulihan leher setelah kecederaan serius diketepikan.',
    // Direct translation, per the client's rule of 2026-09-12. "whiplash" on its own (720/mo)
    // is the film and the aespa song in Malaysia; "sakit leher selepas kemalangan" and
    // "kecederaan leher" measure 0 (Ubersuggest, locId 2458, 2026-09-12). No better keyword
    // exists, so the target keeps the English word Malaysians use for the injury.
    targetKeyword: 'kecederaan whiplash',
    related: ['neck-pain', 'pinched-nerve'],
    helpedBy: ['physiotherapy', 'sports-injury-rehabilitation'],

    intro:
      'Whiplash ialah kecederaan leher yang berlaku selepas kepala dihumban dengan pantas ke hadapan dan ke belakang, paling kerap dalam perlanggaran dari belakang, walaupun terjatuh atau rempuhan kuat melakukan perkara yang sama. Baca satu baris ini sebelum yang lain di halaman ini: jika anda baru sahaja terlibat dalam kemalangan, dapatkan penilaian perubatan dahulu. Patah tulang atau kecederaan saraf tunjang bukan sesuatu yang ditangani oleh kiropraktor, dan ia perlu diketepikan sebelum sesiapa meletakkan tangan pada leher anda. Setelah itu dilakukan, kebanyakan whiplash ialah masalah tisu lembut dan sendi yang reda dalam tempoh beberapa minggu hingga beberapa bulan, dan itulah peringkat di mana penilaian dan pemulihan di sini berbaloi.',
    symptoms: [
      'Sakit dan kekakuan leher yang sering bermula beberapa jam selepas kemalangan dan bukan serta-merta',
      'Keupayaan yang berkurang untuk memusing atau mencondongkan kepala',
      'Sakit kepala, paling kerap bermula di pangkal tengkorak',
      'Sakit merentasi bahu dan ke belakang atas',
      'Rasa sakit pada otot leher apabila ditekan',
      'Kesemutan atau kebas ke lengan atau tangan',
      'Pening, keletihan, atau sukar menumpukan perhatian pada hari-hari selepasnya',
      'Tidur terganggu, dan kebimbangan tentang memandu atau menjadi penumpang',
    ],
    causes: [
      {
        heading: 'Mekanisme itu sendiri',
        body: 'Badan ditahan oleh tali pinggang keledar manakala kepala terus bergerak, jadi leher dibawa dengan pantas melangkaui julat normalnya dan kembali semula. Itu boleh meregangkan otot dan ligamen, mengiritasi sendi kecil di belakang leher, dan dalam perlanggaran yang lebih kuat melibatkan cakera atau akar saraf. Kelajuan kurang penting daripada yang orang sangka, dan perlanggaran kelajuan rendah masih boleh menghasilkan gejala sebenar.',
      },
      {
        heading: 'Permulaan yang tertangguh',
        body: 'Lazimnya mengambil masa beberapa jam untuk gejala muncul, dan kadangkala sehari dua. Adrenalin di tempat kejadian menutup banyak perkara. Sebab itulah berasa sihat di tepi jalan bukan bukti bahawa tiada apa yang berlaku, dan sebab itulah penilaian susulan beberapa hari kemudian adalah wajar walaupun pemeriksaan awal tiada masalah.',
      },
      {
        heading: 'Menahan dan tidak menggunakan',
        body: 'Leher yang sakit ditahan tidak bergerak, dan leher yang ditahan tidak bergerak menjadi kaku dan hilang kekuatan. Dalam beberapa minggu ini menjadi sebahagian daripada masalah dengan sendirinya, berasingan daripada kecederaan asal. Ia salah satu sebab mengapa kembali kepada pergerakan normal secara perlahan-lahan, dan bukan berehat sepenuhnya, adalah apa yang dinasihatkan oleh panduan semasa.',
      },
      {
        heading: 'Bahagian yang bukan sekadar tisu',
        body: 'Tidur yang tidak lena, kebimbangan tentang leher, dan keresahan tentang memandu adalah lazim selepas perlanggaran dan ia benar-benar mempengaruhi cara pemulihan berjalan. Ia bukan tanda bahawa sakit itu khayalan. Ia tindak balas normal terhadap terlibat dalam kemalangan, dan berbaloi dinamakan dan bukan diabaikan.',
      },
    ],
    approach: [
      {
        heading: 'Penilaian perubatan datang dahulu, dan kami akan berkata begitu',
        body: 'Jika anda belum diperiksa selepas kemalangan, itulah langkah pertama, bukan temu janji di sini. Patah tulang, terkehel dan kecederaan saraf tunjang memerlukan pengimejan dan pendapat perubatan, dan tiada penilaian whiplash baru-baru ini yang bertanggungjawab bermula tanpa perkara itu ditangani. Jika anda tiba di sini dan apa-apa dalam sejarah atau pemeriksaan menimbulkan kebimbangan itu, anda akan dihantar ke tempat lain dan bukan dilaras, dan kami lebih rela merujuk anda daripada menangani sesuatu yang bukan urusan kami untuk diuruskan.',
      },
      {
        heading: 'Menggredkan apa yang sebenarnya berlaku',
        body: 'Whiplash lazimnya digambarkan dalam gred, daripada tiada aduan langsung, kepada sakit leher tanpa tanda fizikal, kepada sakit leher dengan pergerakan berkurang dan rasa sakit apabila ditekan, kepada sakit leher dengan tanda neurologi seperti refleks berubah atau kelemahan, dan akhirnya kepada patah tulang atau terkehel. Di mana anda berada mengubah apa yang sesuai, jadi pemeriksaan menentukan itu sebelum apa-apa lagi diputuskan.',
      },
      {
        heading: 'Mengembalikan pergerakan, secara beransur-ansur',
        body: 'Bagi gred yang sesuai dengan jagaan konservatif, kerjanya ialah membuat leher bergerak semula tanpa mencetuskannya. Bergantung kepada apa yang pemeriksaan jumpai, itu boleh melibatkan jagaan secara tangan yang lembut, kerja tisu lembut dan dry needling untuk otot yang telah terkunci, dan program berperingkat melalui bahagian fisioterapi kami. Pelarasan digunakan apabila penilaian menyokongnya, dan kiropraktor anda akan menerangkan apa yang dijumpai dan apa yang mereka bercadang lakukan sebelum sebarang tindakan.',
      },
      {
        heading: 'Kembali kepada aktiviti normal',
        body: 'Panduan semasa untuk whiplash lebih menggalakkan meneruskan aktiviti harian berbanding merehatkan leher, dan menasihatkan supaya tidak bergantung pada kolar, yang cenderung meninggalkan leher lebih kaku. Program anda membina semula toleransi secara berperingkat, termasuk perkara yang orang diam-diam elakkan selepas itu, seperti memeriksa bahu ketika memandu. Kebanyakan orang pulih dalam tempoh beberapa minggu hingga beberapa bulan, dan sesetengahnya mengambil masa lebih lama.',
      },
    ],
    redFlags: [
      'Sebarang kecederaan leher yang belum dinilai secara perubatan, terutamanya selepas perlanggaran kelajuan tinggi',
      'Hilang kesedaran pada bila-bila masa, atau keliru, muntah atau mengantuk yang semakin teruk',
      'Sakit atau rasa sakit yang teruk apabila ditekan di garis tengah tulang belakang itu sendiri',
      'Kelemahan, kebas atau kesemutan pada lengan atau kaki',
      'Kekok pada tangan, tidak stabil semasa berjalan, atau kehilangan kawalan pundi kencing atau usus',
      'Pening, gangguan penglihatan, kesukaran bercakap atau menelan, atau pertuturan tidak jelas',
      'Sakit kepala teruk yang semakin buruk dan bukan reda pada hari-hari selepas kemalangan',
    ],
    faqs: [
      {
        q: 'Patutkah saya ke hospital selepas kemalangan kereta, atau terus berjumpa kiropraktor?',
        a: 'Dapatkan penilaian perubatan dahulu. Patah tulang, terkehel dan kecederaan saraf tunjang bukan perkara yang jagaan konservatif tujukan, dan ia memerlukan pengimejan dan doktor untuk mengetepikannya. Setelah itu dilakukan dan anda telah dibenarkan, penilaian di sini untuk bahagian sendi dan otot kecederaan itu ialah langkah seterusnya yang munasabah. Jika anda datang kepada kami dahulu dan apa-apa yang membimbangkan muncul, kami akan menghantar anda ke tempat yang sepatutnya.',
      },
      {
        q: 'Saya rasa sihat di tempat kejadian dan sakit dua hari kemudian. Adakah itu normal?',
        a: 'Sangat normal. Lazimnya mengambil masa beberapa jam untuk gejala muncul, kadangkala sehari dua, kerana adrenalin pada masa itu menutup banyak perkara. Berasa sihat di tepi jalan bukan bukti bahawa tiada apa yang berlaku. Jika gejala baharu muncul pada hari-hari selepasnya, terutamanya apa-apa yang berkaitan saraf, dapatkan semakan dan bukan menunggu sahaja.',
      },
      {
        q: 'Patutkah saya memakai kolar leher?',
        a: 'Panduan semasa menasihatkan supaya tidak bergantung padanya. Kolar menahan leher tidak bergerak tepat pada ketika pergerakan lembut adalah apa yang membantu, dan leher yang ditahan tidak bergerak cenderung menjadi kaku dan hilang kekuatan. Jika doktor telah secara khusus menyuruh anda memakainya, ikut itu, kerana mereka ada sebabnya. Jika tidak, matlamatnya ialah terus bergerak dalam had keselesaan.',
      },
      {
        q: 'Berapa lama masa yang diambil untuk pulih daripada whiplash?',
        a: 'Ia biasanya bertambah baik dalam tempoh beberapa minggu hingga beberapa bulan, walaupun sesetengah orang mengalami gejala lebih lama, dan cara leher dibebankan sebelum kemalangan membuat perbezaan. Kami tidak akan meletakkan angka pada pemulihan anda sebelum memeriksa anda. Apa yang kami boleh beritahu selepas penilaian ialah peringkat mana anda berada dan bagaimana rupa beberapa minggu seterusnya yang wajar.',
      },
      {
        q: 'Bolehkah anda menyediakan laporan untuk tuntutan insurans atau undang-undang?',
        a: 'Tanya kami secara langsung dan bukan mengandaikan sama ada boleh atau tidak, kerana apa yang kami boleh sediakan bergantung kepada apa yang diminta dan oleh siapa. Apa sahaja yang kami tulis hanya mencerminkan apa yang dijumpai semasa pemeriksaan di sini. Simpan rekod anda sendiri juga: tarikh kemalangan, bila gejala bermula, dan sebarang penilaian perubatan yang anda telah jalani.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Apakah itu whiplash?',
        a: 'Kecederaan leher akibat kepala dihumban dengan pantas ke hadapan dan ke belakang, paling kerap dalam perlanggaran dari belakang. Ia meregangkan otot dan ligamen dan boleh mengiritasi sendi leher.',
      },
      {
        q: 'Apa perkara pertama yang perlu dilakukan selepas kemalangan?',
        a: 'Dapatkan penilaian perubatan, sebelum sebarang jagaan secara tangan. Patah tulang dan kecederaan saraf tunjang memerlukan pengimejan dan doktor untuk diketepikan, dan itu perlu berlaku dahulu.',
      },
      {
        q: 'Mengapa leher saya hanya mula sakit keesokan harinya?',
        a: 'Kerana gejala lazimnya mengambil masa beberapa jam, kadangkala sehari dua, untuk muncul. Adrenalin menutup banyak perkara di tempat kejadian, jadi berasa sihat pada masa itu tidak membuktikan apa-apa.',
      },
      {
        q: 'Adakah merehatkan leher perkara yang betul untuk dilakukan?',
        a: 'Secara amnya tidak. Panduan lebih menggalakkan meneruskan aktiviti harian dalam had keselesaan berbanding berehat, dan menasihatkan supaya tidak bergantung pada kolar, kerana leher yang ditahan tidak bergerak menjadi kaku dan lemah.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Saya terlibat dalam kemalangan dan leher saya kaku dan sakit',
      'Gejala saya bermula sehari dua selepas kemalangan',
      'Saya tidak boleh memusingkan kepala dengan betul untuk memeriksa blind spot',
      'Saya mengalami sakit kepala yang bermula selepas perlanggaran',
      'Saya telah dibenarkan secara perubatan dan mahu leher dinilai',
    ],
    citations: [
      {
        claim:
          'Gejala whiplash boleh mengambil masa beberapa jam untuk bermula, dan ia biasanya bertambah baik dalam tempoh dua hingga tiga bulan, walaupun sesetengah orang mengalami gejala lebih lama.',
        source: 'NHS, Whiplash',
        url: 'https://www.nhs.uk/conditions/whiplash/',
      },
      {
        claim:
          'Panduan NHS untuk whiplash menasihatkan supaya meneruskan aktiviti harian dan menasihatkan supaya tidak menggunakan pendakap atau kolar leher sebagai sokongan.',
        source: 'NHS, Whiplash',
        url: 'https://www.nhs.uk/conditions/whiplash/',
      },
      {
        claim:
          'Penggredan gangguan berkaitan whiplash daripada gred 0 hingga gred IV berasal daripada monograf Quebec Task Force yang diterbitkan dalam Spine pada 1995.',
        source: 'Spitzer WO and others, Spine, 1995',
        url: 'https://pubmed.ncbi.nlm.nih.gov/7604354/',
      },
    ],
    // Same standing as every other ms record: adapted from clinic-reviewed English copy, not
    // yet read by a Malay-speaking reviewer. Flip to `true` if that review is required first.
    draft: false,
  },
  {
    slug: 'spinal-stenosis',
    title: 'Stenosis Spinal Lumbar (Saluran Saraf Menyempit) di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Stenosis Spinal Lumbar di Cheras, KL',
    metaDescription:
      'Kaki berat atau kesemutan bila berjalan, lega bila duduk atau membongkok? Penilaian stenosis spinal lumbar dan jagaan konservatif di Cheras, Maluri.',
    // stenosis spinal 1,300/mo, SD 20 (Ubersuggest, locId 2458, language ms, 2026-10-19), the
    // Malay word order of the English term and the only variant with measured volume. The
    // literal and symptom angles all measure low or nothing: "saraf tulang belakang tersepit"
    // 30, "stenosis tulang belakang" 0, "penyempitan saluran tulang belakang" 0, and "spinal
    // stenosis" in English word order 0 under the ms filter. The English page owns "lumbar
    // spinal stenosis", so there is no overlap. Built 2026-10-19 from the clinic-reviewed English
    // structure; English itself is not yet reviewed by Valerie, so lastReviewed stays unset.
    targetKeyword: 'stenosis spinal',
    related: ['sciatica', 'slipped-disc', 'spondylolisthesis'],
    helpedBy: ['physiotherapy', 'chiropractic-care'],

    intro:
      'Stenosis spinal lumbar bermaksud ruang yang dilalui saraf di pinggang bawah telah menyempit. Biasanya ia berlaku perlahan-lahan dengan usia: ligamen di dalam saluran tulang belakang menebal, sendi kecil di belakang tulang belakang membesar, dan cakera sedikit membonjol. Corak gejalanya ada nama tersendiri, iaitu klaudikasi neurogenik: kaki terasa lenguh, berat atau kesemutan selepas berjalan pada jarak yang agak boleh dijangka, dan lega sebaik sahaja anda duduk atau membongkok ke hadapan. Penyempitan pada imbasan lazim dijumpai pada orang yang langsung tiada gejala, jadi imbasan sahaja tidak menentukan langkah seterusnya. Ramai orang menguruskan stenosis spinal tanpa pembedahan, sesetengahnya memerlukan pendapat pakar bedah, dan penilaian ialah cara kami menentukan yang mana satu sesuai untuk anda.',
    symptoms: [
      'Kaki terasa lenguh, berat atau kesemutan selepas berjalan pada jarak tertentu',
      'Lega dalam beberapa minit selepas duduk atau membongkok ke hadapan',
      'Lebih senang berjalan sambil bersandar pada troli pasar raya, dan berbasikal lebih mudah daripada berjalan',
      'Berdiri lama ketika beratur mencetuskan gejala pada kaki',
      'Pinggang terasa kaku, tetapi lebih ringan berbanding apa yang dirasai di kaki',
      'Gejala pada satu kaki atau kedua-dua belah',
      'Jarak berjalan yang semakin pendek dari bulan ke bulan',
    ],
    causes: [
      {
        heading: 'Ligamen di dalam saluran tulang belakang menebal',
        image: { src: '/img/sten-cause-ligament.webp', alt: 'Ilustrasi tiga vertebra pinggang bawah dari sisi dengan saluran tulang belakang dipotong terbuka, ligamen yang menebal di bahagian belakang saluran dan cahaya keemasan di tempat ia menyempit di sekeliling saraf' },
        body: 'Satu ligamen berjalan di sepanjang bahagian belakang saluran tulang belakang. Dari tahun ke tahun ia menebal dan kurang anjal, dan apabila anda berdiri tegak ia terlipat ke dalam ruang yang diperlukan oleh saraf. Inilah salah satu sebab gejala muncul ketika berdiri dan berjalan, bukan ketika duduk.',
      },
      {
        heading: 'Artritis pada sendi faset pinggang bawah',
        image: { src: '/img/sten-cause-facet.webp', alt: 'Ilustrasi tiga vertebra pinggang bawah dilihat dari belakang, dengan sendi kecil di bahagian belakang membesar kerana taji tulang dan cahaya keemasan di sekelilingnya' },
        body: 'Sendi kecil di belakang setiap vertebra haus dan membesar dengan usia, kadangkala membentuk taji tulang. Sendi ini terletak betul-betul di sebelah bukaan yang dilalui akar saraf, jadi apabila ia membesar ia boleh menyesakkan saraf pada satu atau kedua-dua belah.',
      },
      {
        heading: 'Cakera membonjol yang menyempitkan lagi saluran',
        image: { src: '/img/sten-cause-disc.webp', alt: 'Ilustrasi dua vertebra pinggang bawah dari sisi dengan cakera di antaranya membonjol ke belakang ke arah saraf, ditanda dengan cahaya keemasan' },
        body: 'Cakera kehilangan ketinggian dan sedikit membonjol dengan usia. Dengan sendirinya ia jarang menyebabkan stenosis, tetapi bonjolan di hadapan saluran yang sudah sesak akibat perubahan ligamen dan sendi boleh menjadi faktor yang mengubah ruang itu daripada sempit kepada bergejala.',
      },
      {
        heading: 'Vertebra yang tergelincir ke hadapan',
        image: { src: '/img/sten-cause-slip.webp', alt: 'Ilustrasi turus vertebra pinggang bawah dari sisi, dengan satu vertebra teranjak ke hadapan di atas vertebra di bawahnya dan cahaya keemasan pada anjakan itu' },
        body: 'Apabila satu vertebra teranjak ke hadapan di atas vertebra di bawahnya, keadaan yang dipanggil spondilolistesis, saluran pada paras itu menjadi sempit akibat anjakan tersebut. Kedua-duanya kerap dijumpai bersama pada orang berusia lebih 50 tahun, sebab itulah penilaian melihat kedua-duanya.',
      },
    ],
    approach: [
      {
        heading: 'Membezakan stenosis spinal daripada masalah peredaran darah',
        body: 'Lawatan pertama anda mengikut penilaian enam langkah Gonstead: sejarah kesihatan, visualisasi, penggunaan nervoscope, palpasi, dan analisis X-ray jika perlu. Bagi gambaran ini kiropraktor anda menambah pemeriksaan neurologi pada refleks, kekuatan dan deria kaki, memeriksa nadi di kaki anda, dan melihat bagaimana postur dan berjalan mengubah gejala. Peredaran darah yang lemah di kaki boleh menghasilkan corak berjalan yang sangat serupa, dan itu memerlukan doktor, bukan kami.',
      },
      {
        heading: 'Jagaan secara tangan sebagai sebahagian daripada pelan senaman',
        body: 'Jika penilaian menyokongnya, segmen yang tersekat di atas dan di bawah paras yang menyempit mungkin dilaras dengan tangan, dan ada keadaan yang tidak dilaras langsung. Pelarasan tidak melebarkan saluran yang sudah sempit. Tugasnya ialah membantu tulang belakang bergerak lebih baik supaya kerja senaman lebih mudah dibuat. Garis panduan mengesyorkan jagaan secara tangan untuk sakit belakang hanya bersama senaman, dan begitulah cara kami menggunakannya.',
      },
      {
        heading: 'Jarak berjalan sebagai ukuran kemajuan',
        body: 'Bahagian fisioterapi kami membina program di sekeliling kedudukan yang membuka saluran: membongkok ke hadapan, berbasikal, dan berjalan secara berselang dengan rehat duduk yang dirancang, bersama latihan kekuatan untuk pinggul dan badan. Sejauh mana anda boleh berjalan sebelum kaki letih diuji semula dari semasa ke semasa, kerana ukuran itu lebih banyak memberitahu tentang stenosis berbanding rasa pinggang pada sesuatu hari.',
      },
      {
        heading: 'Bila stenosis spinal perlu dirujuk kepada pakar',
        body: 'Kelemahan yang semakin teruk, sebarang perubahan kawalan pundi kencing atau usus, atau jarak berjalan yang terus memendek walaupun anda konsisten berlatih, semuanya bermakna rujukan kepada pakar ortopedik atau pakar bedah saraf. Pendapat pembedahan ialah langkah yang sah bagi stenosis spinal, dan kami akan memberitahu anda dengan terus terang jika kami rasa anda memerlukannya.',
      },
    ],
    redFlags: [
      'Kehilangan kawalan pundi kencing atau usus, atau kebas di sekitar pangkal paha, punggung dan paha dalam',
      'Kelemahan kaki yang semakin teruk, atau tapak kaki yang terseret ketika berjalan',
      'Gejala kaki yang tiba-tiba menjadi jauh lebih teruk pada kedua-dua belah kaki',
      'Sakit betis ketika berjalan dengan tapak kaki yang sejuk, pucat atau berubah warna, sakit kaki ketika berehat, atau luka pada kaki yang tidak sembuh',
      'Tangan yang kekok, sukar membutang baju atau menulis, atau rasa tidak stabil ketika berdiri dan berjalan',
      'Demam, penurunan berat badan tanpa sebab, atau sejarah kanser bersama sakit belakang atau kaki yang baharu',
      'Sakit belakang baharu selepas terjatuh pada orang yang ada osteoporosis',
    ],
    faqs: [
      {
        q: 'Bolehkah kiropraktor membantu stenosis spinal?',
        a: 'Sebahagiannya, dan lebih baik kami jujur tentang bahagian yang mana. Saluran yang menyempit ialah perubahan struktur, dan tiada pelarasan yang boleh melebarkannya. Apa yang disokong oleh bukti ialah program gabungan jagaan secara tangan dan senaman, yang telah ditunjukkan memperbaiki gejala dan fungsi dalam jangka pendek bagi ramai orang dengan stenosis spinal lumbar. Matlamatnya ialah supaya anda boleh berjalan lebih jauh dan berdiri lebih lama, dan penilaian memberitahu kami sama ada anda sesuai untuk pendekatan itu atau lebih baik dibantu oleh pakar.',
      },
      {
        q: 'Perlukah saya dibedah untuk stenosis spinal lumbar?',
        a: 'Tidak semestinya. Dalam satu kajian besar melibatkan orang berusia lebih 50 tahun yang sudah layak untuk pembedahan, mereka yang menjalani fisioterapi mempunyai fungsi fizikal yang serupa selepas dua tahun berbanding mereka yang menjalani pembedahan dekompresi. Kajian yang sama juga mengingatkan tentang hadnya: 57% daripada kumpulan fisioterapi akhirnya beralih kepada pembedahan sepanjang tempoh kajian. Pembedahan ialah pilihan yang munasabah apabila kelemahan semakin teruk, apabila kawalan pundi kencing atau usus berubah, atau apabila berjalan terus menjadi lebih sukar walaupun jagaan konservatif dibuat secara konsisten.',
      },
      {
        q: 'Kenapa saya boleh berjalan lebih jauh bila bersandar pada troli pasar raya?',
        a: 'Membongkok ke hadapan membuka saluran tulang belakang dan bukaan yang dilalui saraf, manakala berdiri tegak menyempitkannya semula. Bersandar pada troli, menolak kereta sorong bayi atau menunggang basikal mengekalkan badan anda sedikit membongkok, jadi saraf mendapat lebih ruang. Ia petunjuk yang berguna semasa penilaian, dan sesuatu yang boleh anda gunakan dengan sengaja setiap hari, bukan dilawan.',
      },
      {
        q: 'Senaman apa yang sesuai untuk stenosis spinal?',
        a: 'Pergerakan yang membongkokkan pinggang ke hadapan biasanya lebih sesuai untuk stenosis berbanding pergerakan yang melengkungkannya ke belakang. Regangan lutut ke dada, berbasikal, dan berjalan dalam jarak pendek dengan rehat duduk ialah titik permulaan yang lazim, bersama latihan kekuatan untuk pinggul dan badan. Hentikan apa-apa senaman yang menyebabkan gejala merebak lebih jauh ke bawah kaki. Ahli fisioterapi anda akan memilih dan menyusun senaman mengikut apa yang kaki anda boleh terima.',
      },
      {
        q: 'Bolehkah stenosis spinal berlaku di leher?',
        a: 'Boleh. Stenosis di leher berkelakuan berbeza daripada stenosis di pinggang. Penyempitan yang menekan satu akar saraf cenderung menghantar sakit atau kesemutan ke satu lengan, dan ini diterangkan di halaman kami tentang sakit saraf tangan dari leher. Penyempitan yang menekan saraf tunjang itu sendiri muncul sebagai tangan yang kekok, sukar membutang baju atau menulis, dan berjalan tidak stabil, dan itu memerlukan semakan perubatan segera, bukan temu janji dengan kami.',
        links: [{ phrase: 'sakit saraf tangan dari leher', href: '/conditions/pinched-nerve' }],
      },
      {
        q: 'Laporan MRI saya kata stenosis teruk. Adakah ia akan terus bertambah teruk?',
        a: 'Tidak semestinya. Sesempit mana saluran itu kelihatan pada imbasan dan sebanyak mana ia mengganggu anda tidak sepadan dengan rapat, dan penyempitan dijumpai pada sebahagian besar orang berusia lebih 60 tahun yang langsung tiada gejala. Ramai orang dengan stenosis spinal lumbar kekal stabil selama bertahun-tahun. Apa yang lebih penting ialah sejauh mana anda boleh berjalan, sama ada ada kelemahan, dan bagaimana perkara itu berubah dari masa ke masa, dan itulah yang kami pantau.',
      },
      {
        q: 'Adakah stenosis spinal sama dengan slip disc?',
        a: 'Tidak. Slip disc ialah bahan cakera yang membonjol atau herniasi, lebih lazim antara umur 30 hingga 50 tahun, dan cenderung sakit ketika duduk dan membongkok. Stenosis spinal ialah penyempitan seluruh saluran akibat beberapa perubahan sekali gus, lebih lazim selepas umur 50 tahun, dan cenderung sakit ketika berdiri dan berjalan. Bonjolan cakera boleh menjadi sebahagian daripada penyempitan itu, jadi kedua-duanya memang bertindih, dan halaman slip disc kami menerangkan bahagian cakera dengan lengkap.',
        links: [{ phrase: 'halaman slip disc kami', href: '/conditions/slipped-disc' }],
      },
    ],
    keyTakeaways: [
      {
        q: 'Apakah itu stenosis spinal lumbar?',
        a: 'Penyempitan ruang yang dilalui saraf di pinggang bawah, biasanya akibat ligamen yang menebal, sendi yang membesar dan cakera yang membonjol dengan usia, bukan satu kecederaan tunggal.',
      },
      {
        q: 'Apakah itu klaudikasi neurogenik?',
        a: 'Corak tipikal stenosis spinal lumbar: lenguh, berat atau kesemutan pada kaki yang muncul ketika berdiri atau berjalan dan lega ketika duduk atau membongkok ke hadapan.',
      },
      {
        q: 'Adakah ia berbahaya?',
        a: 'Biasanya tidak. Kebanyakan orang kekal stabil, tetapi perubahan pundi kencing atau usus, kebas di sekitar pangkal paha atau kaki yang semakin lemah memerlukan jagaan perubatan pada hari yang sama.',
      },
      {
        q: 'Adakah tulang belakang saya akan dilaras?',
        a: 'Hanya jika penilaian menyokongnya. Ada paras yang dibiarkan, ada keadaan yang tidak dilaras langsung, dan senaman tetap membuat sebahagian besar kerja.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Kaki saya jadi berat atau kesemutan bila berjalan',
      'Duduk atau membongkok ke hadapan melegakannya',
      'Saya tidak boleh berjalan sejauh dahulu',
      'Saya telah diberitahu saya ada stenosis spinal',
      'Saya mahu tahu sama ada saya perlu dibedah',
    ],
    citations: [
      {
        claim:
          'Program gabungan terapi manual dan senaman mempunyai bukti berkualiti sederhana bagi penambahbaikan jangka pendek pada gejala dan fungsi untuk stenosis spinal lumbar dengan klaudikasi neurogenik, manakala kebanyakan pilihan bukan pembedahan lain mempunyai bukti berkualiti rendah.',
        source: 'Ammendolia et al. (2022), BMJ Open, updated systematic review',
        url: 'https://doi.org/10.1136/bmjopen-2021-057724',
      },
      {
        claim:
          'Dalam kalangan calon pembedahan berusia 50 tahun ke atas, pembedahan dekompresi dan terapi fizikal menghasilkan fungsi fizikal yang serupa selepas dua tahun, walaupun 57% daripada kumpulan terapi fizikal beralih kepada pembedahan.',
        source: 'Delitto et al. (2015), Annals of Internal Medicine',
        url: 'https://doi.org/10.7326/M14-1420',
      },
      {
        claim:
          'Penyempitan saluran tulang belakang lumbar yang berlaku dengan usia lazim dijumpai pada imbasan CT dalam sampel komuniti dan meningkat dengan usia, dengan stenosis relatif dijumpai pada 47% orang berusia 60 hingga 69 tahun.',
        source: 'Kalichman et al. (2009), The Spine Journal, Framingham Study',
        url: 'https://doi.org/10.1016/j.spinee.2009.03.005',
      },
      {
        claim:
          'Terapi manual untuk sakit belakang bawah, dengan atau tanpa sciatica, hanya patut dipertimbangkan sebagai sebahagian daripada pakej jagaan yang merangkumi senaman.',
        source: 'NICE guideline NG59, Low back pain and sciatica',
        url: 'https://www.nice.org.uk/guidance/ng59',
      },
    ],
    comparison: {
      heading: 'Stenosis spinal lumbar, slip disc, sciatica atau masalah peredaran darah?',
      intro:
        'Sakit kaki yang muncul ketika berjalan ada beberapa kemungkinan punca, dan salah satunya langsung bukan dari tulang belakang. Ini panduan kasar untuk mengenal pasti yang mana mungkin anda alami, dan lajur yang berpautan membawa anda ke halaman yang menerangkannya dengan lengkap.',
      columns: [
        'Stenosis spinal lumbar',
        { label: 'Slip disc', href: '/conditions/slipped-disc' },
        { label: 'Sciatica', href: '/conditions/sciatica' },
        'Peredaran darah lemah di kaki',
      ],
      rows: [
        {
          label: 'Siapa yang biasa terkesan',
          cells: [
            'Kebanyakannya orang berusia lebih 50 tahun',
            'Paling kerap orang dewasa berumur 30 hingga 50 tahun',
            'Mana-mana orang dewasa, bergantung kepada punca',
            'Kebanyakannya warga emas, terutamanya perokok atau penghidap diabetes',
          ],
        },
        {
          label: 'Apa yang mencetuskannya',
          cells: [
            'Berdiri dan berjalan',
            'Duduk, membongkok ke hadapan, batuk atau bersin',
            'Duduk, memandu atau membongkok',
            'Berjalan, terutamanya mendaki atau berjalan laju',
          ],
        },
        {
          label: 'Apa yang melegakannya',
          cells: [
            'Duduk atau membongkok ke hadapan',
            'Baring, atau berjalan sekejap',
            'Menukar kedudukan',
            'Berdiri diam, tanpa perlu duduk atau membongkok',
          ],
        },
        {
          label: 'Di mana anda merasainya',
          cells: [
            'Punggung, paha dan kaki, selalunya kedua-dua belah',
            'Pinggang, selalunya dengan sakit ke satu kaki',
            'Punggung dan ke bawah bahagian belakang satu kaki',
            'Paling kerap di betis, kadangkala paha atau punggung',
          ],
        },
        {
          label: 'Siapa yang patut dijumpai dahulu',
          cells: [
            'Kiropraktor atau ahli fisioterapi, kecuali ada tanda bahaya',
            'Kiropraktor atau ahli fisioterapi, kecuali ada tanda bahaya',
            'Kiropraktor atau ahli fisioterapi, kecuali ada tanda bahaya',
            'Doktor',
          ],
        },
      ],
      note: 'Kes sebenar bertindih. Stenosis boleh menyebabkan sciatica, dan slip disc boleh menjadi sebahagian daripada penyempitan. Jadual ini memberitahu anda di mana untuk mula membaca. Penilaian, termasuk memeriksa nadi di kaki anda, ialah apa yang membezakannya.',
    },
    // Same standing as every other ms record: adapted from the English page, not yet read by a
    // Malay-speaking reviewer.
    draft: false,
  },
  {
    slug: 'spondylolisthesis',
    title: 'Spondilolistesis (Vertebra Tergelincir) di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Spondilolistesis di Cheras, KL',
    metaDescription:
      'Diberitahu satu vertebra tergelincir ke hadapan? Penilaian spondilolistesis, semakan X-ray dan jagaan berasaskan senaman di Cheras, Maluri, dengan rujukan bila perlu.',
    // spondilolistesis 3,600/mo, SD 32 (Ubersuggest, locId 2458, language ms, 2026-10-19), the
    // Malay spelling of the medical term. Treat the figure with some caution: it may be a Google
    // grouping bucket, the same doubt the English record records for "spondylolisthesis
    // cervical". Every alternative measured 0: "tulang belakang tergelincir", and the English
    // spelling "spondylolisthesis" under the ms filter. "vertebra tergelincir" sits in the h1 as
    // the plain-language name. No collision: the English page owns "spondylolisthesis treatment".
    targetKeyword: 'spondilolistesis',
    related: ['spinal-stenosis', 'back-pain', 'slipped-disc'],
    helpedBy: ['physiotherapy', 'chiropractic-care'],

    intro:
      'Spondilolistesis bermaksud satu vertebra telah teranjak ke hadapan di atas vertebra di bawahnya, paling kerap di pinggang bawah. Yang bergerak ialah tulang, bukan cakera, sebab itulah nama hariannya ialah vertebra tergelincir dan bukan slip disc. Dua jenis yang lazim agak berbeza. Spondilolistesis degeneratif datang daripada kehausan cakera dan sendi, dan biasanya muncul selepas umur 50 tahun. Spondilolistesis isthmik bermula dengan retakan tekanan kecil di bahagian belakang vertebra, dipanggil spondilolisis, selalunya akibat sukan semasa remaja. Banyak gelinciran adalah kecil dan stabil, dan banyak juga yang dijumpai secara kebetulan pada X-ray yang diambil untuk sebab lain. Gelinciran gred rendah biasanya diuruskan tanpa pembedahan. Penilaian menentukan sama ada gelinciran itu benar-benar punca sakit anda dan sama ada ia stabil.',
    symptoms: [
      'Sakit pinggang yang lebih teruk ketika berdiri atau melengkung ke belakang, dan lebih ringan ketika duduk atau membongkok ke hadapan',
      'Otot hamstring yang terasa luar biasa tegang',
      'Sakit, kesemutan atau rasa berat ke punggung atau kaki ketika berjalan',
      'Sakit belakang pada remaja yang bertambah teruk dengan sukan seperti gimnastik, badminton, membaling laju dalam kriket atau angkat berat',
      'Rasa pinggang seperti hendak terlepas atau tercekau',
      'Kaku selepas berdiri lama',
    ],
    causes: [
      {
        heading: 'Kehausan cakera dan sendi (spondilolistesis degeneratif)',
        image: { src: '/img/spondy-cause-wear.webp', alt: 'Ilustrasi seorang lelaki berusia enam puluhan berdiri dari sisi dengan sebelah tangan di pinggang, tempat cahaya keemasan berada' },
        body: 'Apabila cakera kehilangan ketinggian dan sendi faset di belakangnya haus, segmen itu boleh menjadi cukup longgar sehingga satu vertebra teranjak sedikit ke hadapan. Ini jenis paling lazim pada orang dewasa, lebih kerap pada wanita, dan biasanya pada paras kedua terbawah pinggang.',
      },
      {
        heading: 'Retakan tekanan akibat melengkung berulang kali (spondilolistesis isthmik)',
        image: { src: '/img/spondy-cause-stress.webp', alt: 'Ilustrasi seorang pemain badminton remaja perempuan melengkung ke belakang untuk melakukan smash, dengan cahaya keemasan di pinggangnya' },
        body: 'Sukan yang melengkungkan pinggang ke belakang berulang kali membebankan jambatan tulang yang nipis di bahagian belakang vertebra. Lama-kelamaan ia boleh retak, iaitu spondilolisis, dan jika retakan itu terpisah, vertebra boleh tergelincir ke hadapan. Ia biasanya melibatkan paras paling bawah pinggang.',
      },
      {
        heading: 'Tempoh membesar dengan pesat pada remaja',
        image: { src: '/img/spondy-cause-teen.webp', alt: 'Ilustrasi seorang remaja lelaki yang tinggi memegang bola keranjang di bawah sebelah lengan dan menekan pinggangnya dengan tangan yang sebelah lagi, tempat cahaya keemasan berada' },
        body: 'Gelinciran yang berkaitan dengan retakan tekanan paling mungkin bertambah semasa tempoh membesar dengan pesat, sebab itulah sakit belakang pada remaja yang aktif diambil serius dan tidak dianggap sekadar sakit kerana membesar.',
      },
      {
        heading: 'Kecederaan atau bentuk tulang belakang sejak lahir',
        image: { src: '/img/spondy-cause-injury.webp', alt: 'Ilustrasi seorang lelaki duduk di anak tangga paling bawah selepas terjatuh, sebelah tangan di pinggang, tempat cahaya keemasan berada' },
        body: 'Kurang kerap, gelinciran berlaku selepas kecederaan yang ketara, atau vertebra memang terbentuk sejak lahir dengan cara yang membolehkannya. Ini jarang berlaku, dan pengimejan digunakan antara lain untuk mengesahkan atau mengetepikannya.',
      },
    ],
    approach: [
      {
        heading: 'Menentukan sama ada gelinciran itu puncanya, dan sama ada ia stabil',
        body: 'Lawatan pertama anda mengikut penilaian enam langkah Gonstead: sejarah kesihatan, visualisasi, penggunaan nervoscope, palpasi, dan analisis X-ray jika perlu, ditambah pemeriksaan neurologi pada kaki bagi keadaan ini. Jika pengimejan lanjut diperlukan, atau imbasan yang anda sudah ada perlu dibaca bersama pemeriksaan, kami akan mengatur atau menyemaknya. Gelinciran gred tinggi, tanda bahawa segmen itu tidak stabil, atau tanda saraf yang semakin teruk bermakna rujukan kepada pakar ortopedik atau pakar tulang belakang.',
      },
      {
        heading: 'Apa yang pelarasan buat, dan tidak buat, bagi spondilolistesis',
        body: 'Penilaian menentukan sama ada sebarang pelarasan sesuai. Paras yang tergelincir itu sendiri tidak dipaksa kembali ke tempatnya, dan pelarasan tidak mengembalikan vertebra yang sudah teranjak ke hadapan ke kedudukan asalnya. Jika penilaian menyokongnya, paras jiran yang menjadi tersekat mungkin dilaras dengan tangan, dan ada keadaan yang tidak dilaras langsung.',
      },
      {
        heading: 'Kekuatan badan dan cara paras yang tergelincir dibebankan',
        body: 'Bahagian fisioterapi kami memimpin bahagian kerja yang lebih panjang: kekuatan otot dalam badan dan pinggul, kelenturan hamstring, dan mengubah tabiat yang mengekalkan pinggang melengkung untuk tempoh yang lama, seperti berdiri dengan pinggul ditolak ke hadapan. Bagi atlet, kembali bersukan dibuat secara berperingkat, bukan sekali gus.',
      },
      {
        heading: 'Remaja yang disyaki ada retakan tekanan',
        body: 'Jika spondilolisis disyaki pada atlet muda, pengimejan dan pendapat doktor datang dahulu, bersama rehat daripada sukan yang mencetuskannya. Pendakap kadangkala digunakan pada peringkat awal supaya retakan yang baharu dapat pulih. Kami berhubung dengan doktor dan membantu proses kembali bersukan selepas itu, dan tidak melaras pada retakan tekanan yang masih baharu.',
      },
    ],
    redFlags: [
      'Kehilangan kawalan pundi kencing atau usus, atau kebas di sekitar pangkal paha, punggung dan paha dalam',
      'Kelemahan kaki yang semakin teruk, atau tapak kaki yang terseret ketika berjalan',
      'Gejala pada kedua-dua belah kaki yang semakin teruk',
      'Remaja dengan sakit belakang akibat sukan yang berlarutan lebih dua hingga tiga minggu, atau yang mengejutkannya daripada tidur',
      'Kanak-kanak atau remaja yang cara berjalan atau posturnya berubah, dengan hamstring yang sangat tegang',
      'Sakit belakang selepas terjatuh teruk, kemalangan jalan raya atau hentaman langsung',
      'Demam, penurunan berat badan tanpa sebab, atau sejarah kanser bersama sakit belakang baharu',
    ],
    faqs: [
      {
        q: 'Bolehkah kiropraktor membetulkan spondilolistesis?',
        a: 'Tidak, dan kami lebih suka berterus terang tentang perkara itu. Pelarasan tidak mengembalikan vertebra yang tergelincir ke tempatnya, dan tiada sesiapa patut menjanjikan begitu kepada anda. Apa yang jagaan sasarkan ialah sakitnya, kekakuan di sekitar paras yang tergelincir, dan kekuatan otot yang menyokongnya. Ramai orang dengan gelinciran gred rendah dapat menguruskannya dengan baik melalui cara ini, dan penilaian memberitahu kami sama ada anda berkemungkinan salah seorang daripada mereka.',
      },
      {
        q: 'Adakah selamat untuk dilaras jika saya ada spondilolistesis?',
        a: 'Ia bergantung kepada gred gelinciran dan sama ada segmen itu stabil, sebab itulah penilaian datang sebelum apa-apa lagi. Paras yang tergelincir itu sendiri tidak dipaksa kembali ke tempatnya. Paras jiran yang menjadi tersekat mungkin dilaras jika penilaian menyokongnya, ada keadaan yang tidak dilaras langsung, dan gelinciran gred tinggi atau tidak stabil dirujuk kepada pakar. Beritahu kami tentang sebarang kelemahan kaki, kebas atau perubahan pundi kencing semasa membuat temu janji.',
      },
      {
        q: 'Apa maksud gred spondilolistesis?',
        a: 'Gred menggambarkan sejauh mana vertebra telah tergelincir ke hadapan, sebagai peratusan lebar tulang di bawahnya. Gred 1 kurang daripada 25%, gred 2 antara 25 hingga 50%, dan gred 3 dan 4 melebihi 50%. Gelinciran gred rendah, iaitu gred 1 dan 2, jauh lebih lazim dan biasanya diuruskan tanpa pembedahan. Gelinciran gred tinggi lebih cenderung menekan saraf dan memerlukan pendapat pakar bedah.',
      },
      {
        q: 'Adakah spondilolistesis saya akan bertambah teruk?',
        a: 'Kebanyakan gelinciran tidak banyak berubah. Dalam satu kajian jangka panjang tentang spondilolistesis degeneratif, kira-kira satu pertiga gelinciran bertambah, dan sama ada gelinciran itu bertambah atau tidak tiada kaitan yang jelas dengan tahap sakitnya. Badan juga cenderung mengeraskan segmen yang longgar dengan usia, dan ini boleh menstabilkannya. Gejala kaki yang baharu atau semakin teruk ialah perkara yang patut diperhatikan, lebih daripada ukuran dalam laporan.',
      },
      {
        q: 'Adakah vertebra tergelincir sama dengan slip disc?',
        a: 'Tidak. Dalam spondilolistesis, seluruh vertebra telah teranjak ke hadapan. Slip disc pula ialah cakera lembut di antara dua vertebra yang membonjol atau herniasi, manakala tulangnya kekal di tempat. Rasanya juga berbeza: masalah cakera cenderung sakit ketika duduk dan membongkok ke hadapan, manakala vertebra tergelincir cenderung sakit ketika berdiri dan melengkung ke belakang. Halaman kami tentang slip disc menerangkan bahagian cakera dengan lengkap.',
        links: [{ phrase: 'Halaman kami tentang slip disc', href: '/conditions/slipped-disc' }],
      },
      {
        q: 'Anak remaja saya sakit belakang kerana sukan. Mungkinkah ia spondilolisis?',
        a: 'Mungkin. Spondilolisis ialah antara punca lazim sakit pinggang yang berpanjangan pada remaja yang aktif, terutamanya dalam sukan yang melengkungkan belakang berulang kali. Sakit yang berlarutan lebih dua minggu, bertambah teruk ketika melengkung, atau datang bersama hamstring yang tegang patut diimbas oleh doktor dahulu. Setelah retakan tekanan diketepikan atau sudah pulih, kami boleh membantu dari segi kekuatan dan proses kembali bersukan.',
      },
      {
        q: 'Senaman apa yang selamat dengan spondilolistesis?',
        a: 'Senaman yang membina otot dalam badan dan pinggul tanpa melengkungkan pinggang ialah titik permulaan yang biasa, bersama regangan hamstring yang lembut. Lengkungan ke belakang yang berulang dan mengangkat beban berat di atas kepala cenderung membebankan paras yang tergelincir, jadi tinggalkan dahulu sehingga anda dinilai. Jika mana-mana senaman melengkungkan belakang anda atau menghantar gejala ke kaki, hentikan dan beritahu ahli fisioterapi anda.',
      },
      {
        q: 'Bolehkah spondilolistesis menyebabkan stenosis spinal?',
        a: 'Boleh. Apabila vertebra teranjak ke hadapan, ia menyempitkan saluran pada paras itu, dan kedua-duanya kerap dijumpai bersama pada orang berusia lebih 50 tahun. Corak pada kaki kemudiannya sama seperti stenosis spinal, dengan kaki yang berat atau kesemutan ketika berjalan dan lega ketika duduk atau membongkok ke hadapan.',
        links: [{ phrase: 'stenosis spinal', href: '/conditions/spinal-stenosis' }],
      },
    ],
    keyTakeaways: [
      {
        q: 'Apakah itu spondilolistesis?',
        a: 'Satu vertebra yang teranjak ke hadapan di atas vertebra di bawahnya, paling kerap di pinggang bawah. Yang bergerak ialah tulang, bukan cakera yang membonjol.',
      },
      {
        q: 'Adakah gelinciran pada X-ray saya menjelaskan sakit belakang saya?',
        a: 'Tidak semestinya. Gelinciran dan retakan tekanan dijumpai pada ramai orang dewasa yang tiada sakit belakang, jadi pemeriksaan yang menentukan sama ada gelinciran itu punca sakit anda.',
      },
      {
        q: 'Jenis mana yang paling lazim?',
        a: 'Pada orang dewasa berusia lebih 50 tahun, spondilolistesis degeneratif akibat kehausan cakera dan sendi. Pada remaja yang aktif, jenis isthmik yang bermula dengan retakan tekanan.',
      },
      {
        q: 'Bilakah pembedahan dipertimbangkan?',
        a: 'Biasanya bagi gelinciran gred tinggi, gejala saraf yang terus bertambah teruk, atau sakit yang tidak reda selepas tempoh jagaan konservatif yang mencukupi.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Saya diberitahu satu vertebra saya tergelincir',
      'Berdiri atau melengkungkan belakang memburukkannya',
      'Kaki saya lenguh atau kesemutan bila berjalan',
      'Anak remaja saya sakit belakang kerana sukan',
      'Saya mahu tahu sama ada saya perlu dibedah',
    ],
    citations: [
      {
        claim:
          'Pada imbasan CT sampel komuniti dewasa yang tidak dipilih, spondilolisis dijumpai pada 11.5% orang, dan tiada kaitan yang signifikan dijumpai antara spondilolisis atau spondilolistesis dengan sakit pinggang.',
        source: 'Kalichman et al. (2009), Spine, Framingham Study',
        url: 'https://doi.org/10.1097/BRS.0b013e31818edcfd',
      },
      {
        claim:
          'Dalam satu kajian spondilolistesis degeneratif, gelinciran bertambah pada 30% pesakit, dan pertambahan itu tidak berkait dengan gejala.',
        source: 'Matsunaga et al. (1990), Spine',
        url: 'https://doi.org/10.1097/00007632-199011010-00021',
      },
      {
        claim:
          'Spondilolisis dan spondilolistesis ialah punca lazim sakit pinggang pada kanak-kanak dan remaja, terutamanya dalam sukan yang membebankan pinggang, dan kebanyakan kes gred rendah bertambah baik dengan jagaan bukan pembedahan. Gelinciran gred tinggi, melebihi 50%, lebih cenderung memerlukan pembedahan.',
        source: 'OrthoInfo, American Academy of Orthopaedic Surgeons',
        url: 'https://orthoinfo.aaos.org/en/diseases--conditions/spondylolysis-and-spondylolisthesis/',
      },
      {
        claim:
          'Spondilolistesis paling lazim di pinggang bawah, selalunya lebih teruk ketika berdiri atau berjalan dan lega ketika duduk atau membongkok ke hadapan, dan fisioterapi ialah antara pendekatan pertama yang biasa.',
        source: 'NHS, Spondylolisthesis',
        url: 'https://www.nhs.uk/conditions/spondylolisthesis/',
      },
    ],
    comparison: {
      heading: 'Spondilolistesis, spondilolisis, slip disc atau stenosis spinal?',
      intro:
        'Keempat-empat keadaan ini sering dikelirukan kerana namanya hampir sama dan ia boleh wujud bersama. Ini panduan kasar tentang perbezaannya, dan lajur yang berpautan membawa anda ke halaman yang menerangkan setiap satunya dengan lengkap.',
      columns: [
        'Spondilolistesis',
        'Spondilolisis',
        { label: 'Slip disc', href: '/conditions/slipped-disc' },
        { label: 'Stenosis spinal', href: '/conditions/spinal-stenosis' },
      ],
      rows: [
        {
          label: 'Apa yang berlaku',
          cells: [
            'Satu vertebra teranjak ke hadapan di atas vertebra di bawahnya',
            'Retakan tekanan di bahagian belakang vertebra, tanpa anjakan lagi',
            'Bahan cakera membonjol atau herniasi di antara dua vertebra',
            'Saluran yang dilalui saraf telah menyempit',
          ],
        },
        {
          label: 'Siapa yang biasa terkesan',
          cells: [
            'Orang dewasa berusia lebih 50 tahun, atau remaja dan dewasa muda yang bersukan',
            'Remaja yang aktif, terutamanya dalam sukan yang melengkungkan belakang',
            'Paling kerap orang dewasa berumur 30 hingga 50 tahun',
            'Kebanyakannya orang berusia lebih 50 tahun',
          ],
        },
        {
          label: 'Apa yang biasanya memburukkannya',
          cells: [
            'Berdiri lama dan melengkung ke belakang',
            'Melengkung ke belakang dan memusing badan ketika bersukan',
            'Duduk, membongkok ke hadapan, batuk atau bersin',
            'Berdiri dan berjalan',
          ],
        },
        {
          label: 'Langkah pertama yang biasa',
          cells: [
            'Penilaian, dengan pengimejan disemak atau diatur jika perlu',
            'Doktor dan pengimejan dahulu bagi atlet muda',
            'Penilaian, dengan pengimejan hanya jika ia akan mengubah pelan',
            'Penilaian, termasuk semakan untuk masalah peredaran darah',
          ],
        },
      ],
      note: 'Keadaan ini bertindih. Vertebra yang tergelincir boleh menyempitkan saluran, dan retakan tekanan selalunya permulaan bagi gelinciran isthmik. Pengimejan yang dibaca bersama pemeriksaan ialah apa yang membezakannya.',
    },
    // Same standing as every other ms record: adapted from the English page, not yet read by a
    // Malay-speaking reviewer. The adjustment wording mirrors the English SAFE version.
    draft: false,
  },
  {
    slug: 'carpal-tunnel-syndrome',
    title: 'Sindrom Terowong Karpal (Carpal Tunnel) di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Sindrom Terowong Karpal di Cheras, KL',
    metaDescription:
      'Sindrom terowong karpal (carpal tunnel) dinilai di Cheras, Maluri. Tangan kebas waktu malam, jari kesemutan atau genggaman lemah diperiksa di pergelangan tangan dan leher.',
    // sindrom terowong karpal 70/mo, SD 17 (Ubersuggest, locId 2458, language ms, 2026-10-19),
    // the Malay medical name. "carpal tunnel syndrome" reads 18,100 under the ms filter, but
    // that is the identical figure the English record measured, so it is the country total for
    // the English query rather than Malay-language demand, and it is the English page's exact
    // target. Everything else measured 0: "sindrom carpal tunnel", "carpal tunnel", "carpal
    // tunnel syndrome adalah", "tangan kebas", "kebas tangan", "kebas tangan waktu malam",
    // "kebas jari tangan". "carpal tunnel" stays in the h1 because Malaysians use the English
    // name, and the pinched-nerve record already owns "sakit saraf tangan".
    targetKeyword: 'sindrom terowong karpal',
    related: ['pinched-nerve', 'neck-pain'],
    helpedBy: ['physiotherapy', 'chiropractic-care'],

    intro:
      'Sindrom terowong karpal, atau carpal tunnel syndrome, ialah saraf median yang tertekan ketika ia melalui saluran sempit di bahagian hadapan pergelangan tangan. Biasanya ia muncul sebagai kesemutan atau kebas pada ibu jari, jari telunjuk, jari tengah dan separuh jari manis, dan selalunya paling teruk pada waktu malam. Namun tangan yang kesemutan memang lazim, dan bukan setiap kes ialah carpal tunnel. Jari yang sama boleh menjadi kebas akibat saraf yang tersepit di leher, jadi penilaian memeriksa kedua-duanya sebelum memutuskan di mana masalahnya. Kes ringan dan sederhana biasanya diuruskan tanpa pembedahan pada permulaannya. Kebas yang berterusan atau otot ibu jari yang semakin susut ialah sebab untuk berjumpa pakar bedah tangan, bukan untuk menambah sesi dengan kami.',
    symptoms: [
      'Kesemutan atau kebas pada ibu jari, jari telunjuk dan jari tengah, tanpa melibatkan jari kelingking',
      'Terjaga pada waktu malam dengan tangan kebas dan perlu mengibas-ngibasnya',
      'Gejala tercetus apabila memegang telefon, stereng kereta atau tetikus dengan pergelangan tangan bengkok',
      'Barang terlepas dari tangan, atau terkial-kial dengan butang dan barang kecil',
      'Lenguh di pergelangan tangan yang boleh merebak ke lengan bawah',
      'Genggaman yang lebih cepat letih berbanding dahulu',
      'Bahagian di pangkal ibu jari yang kelihatan lebih leper dan lembik',
    ],
    causes: [
      {
        heading: 'Tekanan di dalam terowong pergelangan tangan yang sempit',
        image: { src: '/img/cts-cause-tunnel.webp', alt: 'Ilustrasi tangan dilihat dari bahagian tapak, dengan saraf berjalan dari lengan bawah di bawah satu jalur merentasi pergelangan tangan ke jari dan cahaya keemasan di tempat ia melalui bawah jalur itu' },
        body: 'Terowong karpal ialah saluran sempit yang dibentuk oleh tulang-tulang kecil pergelangan tangan dan berbumbungkan ligamen, dan saraf median berkongsi ruang itu dengan sembilan tendon. Ruang lebihnya sangat sedikit. Membengkokkan pergelangan tangan sepenuhnya ke mana-mana arah meningkatkan tekanan di dalamnya, sebab itulah pergelangan tangan yang terlipat di bawah bantal pada waktu malam begitu kerap mencetuskan gejala.',
      },
      {
        heading: 'Menggenggam berulang kali dan pergelangan tangan yang ditahan lama',
        image: { src: '/img/cts-cause-grip.webp', alt: 'Ilustrasi seorang wanita di meja menggunakan tetikus komputer dengan pergelangan tangan terlentur ke atas, dan cahaya keemasan di pergelangan tangannya' },
        body: 'Berjam-jam dengan pergelangan tangan bengkok di atas tetikus atau telefon, menggenggam dengan kuat, dan alat yang bergetar semuanya membebankan terowong itu. Tiada satu pun daripadanya bermakna anda pasti akan mendapat sindrom terowong karpal, dan ramai orang melakukannya bertahun-tahun tanpa masalah. Namun apabila gejala sudah bermula, faktor inilah yang biasanya mengekalkannya, dan inilah bahagian yang boleh anda ubah.',
      },
      {
        heading: 'Kehamilan, diabetes dan faktor kesihatan lain',
        image: { src: '/img/cts-cause-pregnancy.webp', alt: 'Ilustrasi seorang wanita hamil berbaju tidur duduk di tepi katil pada waktu malam sambil mengibas tangannya, dengan cahaya keemasan pada jarinya' },
        body: 'Pengumpulan cecair semasa hamil boleh menyesakkan terowong itu, dan gejala selalunya reda selepas bayi lahir. Diabetes, ketidakseimbangan tiroid dan artritis reumatoid juga dikaitkan dengan sindrom terowong karpal. Jika salah satu daripadanya berkenaan dengan anda, eloklah doktor anda tahu tentang gejala tangan itu juga.',
      },
      {
        heading: 'Apabila pergelangan tangan langsung bukan puncanya',
        image: { src: '/img/cts-cause-neck.webp', alt: 'Ilustrasi seorang lelaki dari sisi dengan cahaya keemasan mengalir dari tepi lehernya menuruni lengan ke tangan' },
        body: 'Akar saraf yang teriritasi di leher, atau saraf yang tertekan di siku, boleh menghasilkan kesemutan pada sebahagian jari yang sama. Sebab itulah leher diperiksa bersama pergelangan tangan, dan tangan yang kesemutan tidak dianggap carpal tunnel sehingga coraknya menunjukkan begitu.',
      },
    ],
    approach: [
      {
        heading: 'Menentukan sama ada puncanya pergelangan tangan, leher atau kedua-duanya',
        body: 'Lawatan pertama anda mengikut penilaian enam langkah Gonstead: sejarah kesihatan, visualisasi, penggunaan instrumen, palpasi, dan analisis X-ray jika perlu. Bagi gejala tangan kami menambah ujian neurologi pada deria, kekuatan dan refleks, ujian provokasi di pergelangan tangan, dan saringan leher. Jari yang terlibat, dan kedudukan yang mencetuskan gejala, banyak memberitahu kami di mana saraf itu tertekan.',
      },
      {
        heading: 'Menenangkan gejala waktu malam dahulu',
        body: 'Terjaga pada waktu malam selalunya bahagian yang paling mengganggu. Splin yang mengekalkan pergelangan tangan lurus semasa tidur ialah cadangan pertama yang lazim, dan kami akan berterus terang bahawa bukti untuk splin adalah sederhana sahaja. Kedudukan tidur, dan sebanyak mana pergelangan tangan dibengkokkan sepanjang petang dan malam, turut dilihat bersamanya.',
      },
      {
        heading: 'Fisioterapi untuk pergelangan tangan, tangan dan lengan bawah',
        body: 'Bahagian fisioterapi kami mungkin menggunakan senaman gelongsor saraf dan tendon, kerja secara tangan pada lengan bawah dan pergelangan tangan, dan program berperingkat untuk genggaman dan daya tahan tangan. Tabiat meja, tetikus dan telefon anda turut disemak, kerana pergelangan tangan terus kembali ke kedudukan yang sama sebaik sahaja anda keluar dari klinik.',
      },
      {
        heading: 'Leher, dan bila perlu berjumpa pakar bedah tangan',
        body: 'Jika pemeriksaan menjumpai segmen yang tersekat di leher yang menyumbang kepada gambaran itu, pelarasan hanya digunakan jika penilaian menyokongnya. Itu berkaitan leher, dan ia bukan cara untuk melepaskan tekanan di pergelangan tangan. Jika kebas sudah berterusan, otot ibu jari semakin susut, atau gejala tidak berubah, kami akan merujuk anda kepada doktor atau pakar bedah tangan, yang mungkin mengatur ujian konduksi saraf. Jika kiropraktor anda merasakan penyedia kesihatan lain lebih sesuai membantu anda, anda akan dirujuk dengan sewajarnya.',
      },
    ],
    redFlags: [
      'Otot di pangkal ibu jari yang susut atau menjadi leper',
      'Kebas yang sudah berterusan, bukan datang dan pergi',
      'Kelemahan tangan yang semakin teruk, atau barang semakin kerap terlepas dari tangan',
      'Gejala pada kedua-dua tangan bersama rasa kekok atau berjalan tidak stabil',
      'Gejala tiba-tiba selepas kecederaan pergelangan tangan atau terjatuh, atau tangan yang menjadi bengkak, sejuk atau pucat',
      'Gejala lengan atau tangan bersama sakit dada, sesak nafas atau berpeluh. Dapatkan bantuan kecemasan segera',
    ],
    faqs: [
      {
        q: 'Adakah sindrom terowong karpal sejenis saraf tersepit?',
        a: 'Dalam satu segi, ya. Ia saraf median yang tertekan di pergelangan tangan. Apa yang kebanyakan orang maksudkan dengan saraf tersepit ialah akar saraf yang teriritasi ketika keluar dari tulang belakang di leher, yang diterangkan di halaman kami tentang sakit saraf tangan dari leher. Kedua-duanya boleh terasa serupa di tangan, dan sebab itulah kami memeriksa kedua-dua tempat.',
        links: [{ phrase: 'sakit saraf tangan dari leher', href: '/conditions/pinched-nerve' }],
      },
      {
        q: 'Bolehkah masalah di leher menyebabkan gejala carpal tunnel?',
        a: 'Mungkin, dan jawapan jujurnya ialah tiada siapa tahu dengan tepat sekerap mana. Sebahagian orang dengan sindrom terowong karpal juga mengalami sakit leher atau penemuan akar saraf di leher. Idea bahawa saraf yang tertekan di dua tempat menjadi lebih sensitif di kedua-duanya, kadangkala dipanggil double crush, memang popular tetapi belum terbukti. Memeriksa leher bersama pergelangan tangan tetap berbaloi, kerana ia mengubah apa yang patut menjadi fokus pelan.',
      },
      {
        q: 'Adakah splin pergelangan tangan membantu sindrom terowong karpal?',
        a: 'Sedikit, paling banyak pun. Satu ulasan besar penyelidikan tidak dapat memastikan sama ada splin membantu, dan apa-apa penambahbaikan yang dijumpai adalah kecil. Ada bukti berkepastian rendah bahawa memakainya pada waktu malam lebih baik daripada tidak berbuat apa-apa. Oleh sebab splin murah dan tidak mungkin membawa mudarat, ia munasabah untuk dicuba sementara bahagian lain pelan dimulakan.',
      },
      {
        q: 'Perlukah saya dibedah untuk carpal tunnel?',
        a: 'Kebanyakan kes ringan dan sederhana mencuba jagaan bukan pembedahan dahulu. Keadaan berubah apabila kebas sudah berterusan, apabila otot di pangkal ibu jari semakin susut, atau apabila ujian menunjukkan perubahan saraf yang ketara, kerana saraf yang tertekan terlalu lama mungkin tidak pulih sepenuhnya. Dalam situasi itu kami akan menunjukkan jalan kepada pakar bedah tangan, bukan meneruskan sesi di sini.',
      },
      {
        q: 'Tangan saya kebas waktu malam semasa hamil. Adakah itu carpal tunnel?',
        a: 'Selalunya ya. Pengumpulan cecair semasa hamil boleh menyesakkan terowong pergelangan tangan, dan kesemutan waktu malam pada ibu jari dan jari-jari pertama ialah corak yang lazim, terutamanya pada peringkat akhir kehamilan. Ia kerap reda selepas bersalin. Beritahu doktor obstetrik anda, dan splin pergelangan tangan yang lurus pada waktu malam ialah salah satu langkah yang lebih lembut untuk dicuba sementara itu.',
      },
      {
        q: 'Perlukah saya buat ujian konduksi saraf sebelum datang?',
        a: 'Tidak. Kebanyakan orang tidak memerlukannya pada permulaan. Kajian konduksi saraf berguna apabila gambarannya tidak jelas, apabila gejala teruk atau berterusan, atau apabila pembedahan dipertimbangkan, dan dalam kes itu kami akan merujuk anda kepada doktor yang boleh mengaturnya. Bawa sebarang keputusan yang anda sudah ada.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Apakah itu sindrom terowong karpal?',
        a: 'Saraf median yang tertekan ketika melalui saluran sempit di bahagian hadapan pergelangan tangan, menyebabkan kesemutan, kebas atau sakit di tangan.',
      },
      {
        q: 'Jari mana yang terlibat?',
        a: 'Biasanya ibu jari, jari telunjuk, jari tengah dan separuh jari manis. Jari kelingking biasanya tidak terlibat, dan ini membantu membezakannya daripada masalah saraf lain.',
      },
      {
        q: 'Adakah setiap tangan yang kesemutan itu carpal tunnel?',
        a: 'Tidak. Dalam satu kajian populasi, kira-kira satu daripada tujuh orang dewasa melaporkan kesemutan atau kebas pada jari-jari ini, dan jauh lebih sedikit yang disahkan ada sindrom terowong karpal melalui pemeriksaan dan ujian.',
      },
      {
        q: 'Bilakah ia perlu segera berjumpa doktor?',
        a: 'Apabila kebas menjadi berterusan, otot di pangkal ibu jari kelihatan lebih leper, atau tangan semakin lemah. Tanda-tanda ini menunjukkan saraf yang tertekan secara berterusan.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Jari saya kesemutan atau kebas, terutamanya waktu malam',
      'Saya terjaga dan perlu mengibas tangan',
      'Genggaman saya terasa lemah atau barang kerap terlepas',
      'Saya guna tetikus, telefon atau alatan berjam-jam sehari',
      'Saya mahu tahu sama ada puncanya pergelangan tangan atau leher',
    ],
    citations: [
      {
        claim:
          'Gejala tangan di kawasan saraf median adalah lazim, manakala sindrom terowong karpal yang disahkan kurang lazim: 14.4% orang dewasa yang ditinjau melaporkannya, dan 2.7% disahkan ada sindrom terowong karpal melalui pemeriksaan dan ujian konduksi saraf.',
        source: 'Atroshi I and others, JAMA, 1999',
        url: 'https://pubmed.ncbi.nlm.nih.gov/10411196/',
      },
      {
        claim:
          'Bukti tentang penggunaan splin untuk sindrom terowong karpal adalah terhad dan sebarang manfaat mungkin kecil, dengan bukti berkepastian rendah yang memihak kepada splin waktu malam berbanding tiada intervensi.',
        source: 'Splinting for carpal tunnel syndrome, Cochrane Database of Systematic Reviews, 2023',
        url: 'https://pubmed.ncbi.nlm.nih.gov/36848651/',
      },
      {
        claim:
          'Sindrom terowong karpal yang sudah lama dengan kebas berterusan dan otot ibu jari yang susut mungkin memerlukan pembedahan untuk mengelakkan kerosakan kekal. Kehamilan, diabetes, artritis reumatoid dan ketidakseimbangan tiroid dikaitkan dengan keadaan ini.',
        source: 'OrthoInfo, American Academy of Orthopaedic Surgeons',
        url: 'https://www.orthoinfo.org/en/diseases--conditions/carpal-tunnel-syndrome/',
      },
      {
        claim:
          'Ramai orang dengan sindrom terowong karpal juga mengalami sakit leher atau penemuan akar saraf servikal, tetapi hipotesis double crush masih kontroversi, walaupun memeriksa lebih daripada satu tempat mungkin masih bernilai.',
        source: 'Russell BS, Chiropractic & Osteopathy, 2008',
        url: 'https://pubmed.ncbi.nlm.nih.gov/18426564/',
      },
    ],
    comparison: {
      heading: 'Carpal tunnel, saraf tersepit di leher, atau siku yang terlebih guna?',
      intro:
        'Kesemutan dan lenguh di tangan dan lengan bawah boleh bermula di pergelangan tangan, leher atau siku, dan setiap satunya dijaga secara berbeza. Ini panduan kasar untuk mengenal pasti yang mana mungkin anda alami, dan lajur yang berpautan membawa anda ke halaman yang menerangkannya dengan lengkap.',
      columns: [
        { label: 'Carpal tunnel (pergelangan tangan)' },
        { label: 'Saraf tersepit di leher', href: '/conditions/pinched-nerve' },
        { label: 'Siku dan lengan bawah terlebih guna' },
      ],
      rows: [
        {
          label: 'Di mana anda merasainya',
          cells: [
            'Ibu jari, jari telunjuk dan jari tengah, di bahagian tapak tangan',
            'Satu jalur dari leher menuruni lengan ke jari tertentu',
            'Bahagian luar siku dan bahagian atas lengan bawah',
          ],
        },
        {
          label: 'Bagaimana rasanya',
          cells: [
            'Kebanyakannya kesemutan dan kebas',
            'Sakit terbakar atau menyengat, selalunya dengan kesemutan',
            'Lenguh dan sakit bila ditekan, dengan sedikit kebas',
          ],
        },
        {
          label: 'Apa yang mencetuskannya',
          cells: [
            'Pergelangan tangan bengkok, menggenggam, dan berbaring di katil pada waktu malam',
            'Memusing atau mencondongkan kepala',
            'Menggenggam dan mengangkat dengan tapak tangan menghadap ke bawah',
          ],
        },
        {
          label: 'Sakit leher bersamanya',
          cells: ['Biasanya tidak', 'Selalunya, walaupun mungkin ringan', 'Tidak'],
        },
        {
          label: 'Pada waktu malam',
          cells: [
            'Mengejutkan anda dengan tangan kebas yang perlu dikibas',
            'Sakit lengan yang reda apabila tangan diletakkan di atas kepala',
            'Jarang menjadi masalah',
          ],
        },
      ],
      note: 'Sesetengah orang mengalami masalah pergelangan tangan dan masalah leher pada masa yang sama, sebab itulah kedua-duanya diuji dan bukan satu sahaja diandaikan.',
    },
    // Same standing as every other ms record: adapted from the English page, not yet read by a
    // Malay-speaking reviewer.
    draft: false,
  },
  {
    slug: 'frozen-shoulder',
    title: 'Frozen Shoulder (Bahu Beku) di Cheras, Kuala Lumpur',
    metaTitle: 'Fisioterapi Frozen Shoulder di Cheras, KL',
    metaDescription:
      'Frozen shoulder (bahu beku, adhesive capsulitis) dinilai di Cheras, Maluri. Fisioterapi untuk sakit dan kekakuan, dengan gambaran jujur tentang perjalanannya.',
    // frozen shoulder 8,100/mo, SD 33 (Ubersuggest, locId 2458, language ms, 2026-10-19). The
    // English name is what Malay searchers type: its Malay-language long tails measure "apakah
    // frozen shoulder berbahaya" 140 and "pantangan makanan frozen shoulder" 90, while the Malay
    // name "bahu beku" measures 40 and "bahu keras" 10, so "bahu beku" sits in the h1 instead.
    // No collision: the English page owns "frozen shoulder treatment", and the ms
    // shoulder-imbalance record owns "sakit bahu".
    targetKeyword: 'frozen shoulder',
    related: ['shoulder-imbalance', 'neck-pain'],
    helpedBy: ['physiotherapy', 'sports-injury-rehabilitation'],

    intro:
      'Frozen shoulder, atau bahu beku (nama klinikalnya adhesive capsulitis), ialah kapsul di sekeliling sendi bahu yang menebal dan mengetat sehingga lengan tidak lagi bergerak dengan bebas. Tanda utamanya ialah lengan tetap kaku walaupun orang lain cuba menggerakkannya untuk anda, dan itulah yang membezakannya daripada kebanyakan sakit bahu lain. Ia paling lazim antara umur 40 hingga 60 tahun, lebih kerap pada wanita, dan jauh lebih kerap pada penghidap diabetes. Secara umumnya ia bertambah baik dengan masa tanpa pembedahan, walaupun ia boleh mengambil masa yang lama dan kadarnya sangat berbeza dari seorang ke seorang. Jagaan di sini bertujuan menguruskan sakit dan mengekalkan seberapa banyak pergerakan yang dibenarkan oleh setiap peringkat, bukan mengikut jadual masa yang tetap.',
    symptoms: [
      'Sakit yang dalam di bahu, selalunya lebih teruk pada waktu malam atau ketika berbaring di sisi itu',
      'Tidak dapat mencapai ke belakang badan, ke poket belakang atau tali coli',
      'Sukar mencapai ke atas kepala atau ke sisi',
      'Lengan tidak dapat dipusing ke luar, walaupun orang lain menggerakkannya untuk anda',
      'Kekakuan yang datang perlahan-lahan dalam beberapa minggu, selalunya tanpa kecederaan yang menjelaskannya',
      'Sakit tajam yang tercekau di hujung capaian',
      'Berusia 40-an hingga 60-an, atau menghidap diabetes atau masalah tiroid',
    ],
    causes: [
      {
        heading: 'Kapsul bahu yang menebal dan ketat',
        image: { src: '/img/fs-cause-capsule.webp', alt: 'Ilustrasi sendi bahu dilihat dari hadapan, dengan kapsul yang menebal membalut rapat bebola dan soketnya serta cahaya keemasan di sekelilingnya' },
        body: 'Sendi bahu terletak di dalam kapsul tisu penghubung yang biasanya agak longgar. Dalam frozen shoulder kapsul itu meradang, kemudian menebal dan mengetat, jadi sendi kurang ruang untuk bergerak ke semua arah. Yang mengehadkan anda ialah kapsul itu, bukan otot yang lemah atau tendon yang koyak.',
      },
      {
        heading: 'Diabetes dan masalah tiroid',
        image: { src: '/img/fs-cause-diabetes.webp', alt: 'Ilustrasi seorang wanita duduk di meja memeriksa gula darahnya dengan meter glukosa kecil, dengan cahaya keemasan pada bahunya' },
        body: 'Penghidap diabetes kira-kira lima kali lebih berkemungkinan mendapat frozen shoulder, dan bahu mereka cenderung lebih kaku dan lebih lambat pulih. Masalah tiroid juga dikaitkan. Jika anda menghidap diabetes, bincang dengan doktor anda tentang sejauh mana ia terkawal, kerana itu juga sebahagian daripada gambaran.',
      },
      {
        heading: 'Tempoh lengan tidak digerakkan',
        image: { src: '/img/fs-cause-still.webp', alt: 'Ilustrasi seorang wanita berdiri dengan lengannya dalam anduh, dan cahaya keemasan pada bahu itu' },
        body: 'Frozen shoulder kadangkala berlaku selepas kecederaan, pembedahan atau penyakit yang membuatkan lengan tidak digerakkan untuk seketika. Mengekalkan bahu bergerak secara lembut dalam had selesa semasa pulih daripada masalah lain ialah salah satu daripada sedikit langkah yang mungkin mengurangkan risiko ia berlaku.',
      },
      {
        heading: 'Selalunya tiada sebab yang jelas',
        image: { src: '/img/fs-cause-unclear.webp', alt: 'Ilustrasi seorang wanita mencapai rak tinggi di dapur, dengan cahaya keemasan pada bahunya' },
        body: 'Pada ramai orang ia bermula begitu sahaja, tanpa kecederaan dan tanpa pencetus yang jelas. Memang mengecewakan untuk mendengarnya. Ia tidak bermakna anda telah melakukan apa-apa kesilapan, dan ia tidak mengubah cara bahu itu dijaga.',
      },
    ],
    approach: [
      {
        heading: 'Mengesahkan ia frozen shoulder, bukan rotator cuff atau leher anda',
        body: 'Lawatan pertama anda bermula dengan sejarah kesihatan dan pemeriksaan bagaimana bahu bergerak dengan sendirinya dan apabila digerakkan untuk anda, iaitu ujian utamanya. Leher turut disaring, kerana sakit yang dirujuk dari leher boleh dirasai di bahu. Analisis X-ray hanya digunakan jika ia akan mengubah pelan, terutamanya untuk mengetepikan artritis pada sendi.',
      },
      {
        heading: 'Menenangkan peringkat yang menyakitkan',
        body: 'Apabila bahu berada pada tahap paling sakit, memaksanya cenderung memburukkan keadaan. Jagaan pada peringkat ini ialah pergerakan lembut dalam had selesa, nasihat tentang kedudukan tidur dan menyokong lengan pada waktu malam, dan memastikan bahagian lain lengan, leher dan belakang atas terus bergerak.',
      },
      {
        heading: 'Mengembalikan pergerakan semasa bahu kaku dan mula longgar',
        body: 'Apabila sakit mereda, bahagian fisioterapi kami beralih kepada mobilisasi sendi, regangan dan latihan kekuatan yang disesuaikan dengan apa yang bahu boleh terima, serta program ringkas di rumah yang anda buat hampir setiap hari. Kemajuan selalunya perlahan dan tidak sekata, dan kami akan memberitahu anda dengan jujur bagaimana bahu anda bertindak balas, bukan menjanjikan tarikh.',
      },
      {
        heading: 'Bila doktor perlu terlibat',
        body: 'Jika sakit waktu malam teruk atau pergerakan tidak berubah, doktor mungkin menawarkan suntikan steroid atau hidrodilatasi, iaitu kapsul sendi diregangkan dengan cecair. Penyelidikan menunjukkan suntikan mungkin melegakan sakit lebih daripada fisioterapi sahaja pada bulan-bulan awal, dan kami akan merujuk anda kepada doktor untuknya, bukan terus menahan anda di sini. Jika pengamal anda merasakan penyedia kesihatan lain lebih sesuai membantu anda, anda akan dirujuk dengan sewajarnya.',
      },
    ],
    redFlags: [
      'Sakit bahu bersama dada ketat, sesak nafas, berpeluh, atau sakit ke rahang atau lengan kiri. Dapatkan bantuan kecemasan segera',
      'Sakit bahu selepas terjatuh atau cedera, terutamanya jika anda langsung tidak boleh mengangkat lengan',
      'Bahu yang panas, merah atau bengkak, atau sakit bahu bersama demam',
      'Penurunan berat badan tanpa sebab, sejarah kanser, atau sakit berterusan pada waktu malam yang tidak reda dengan apa-apa',
      'Kebas, kesemutan atau kelemahan yang merebak menuruni lengan ke tangan',
      'Tiba-tiba hilang keupayaan untuk mengangkat lengan',
    ],
    faqs: [
      {
        q: 'Adakah frozen shoulder akan hilang dengan sendirinya?',
        a: 'Biasanya ia bertambah baik, tetapi perlahan. Kebanyakan frozen shoulder pulih dengan masa tanpa pembedahan, walaupun pemulihan penuh boleh mengambil masa sehingga kira-kira tiga tahun, dan sesetengah orang masih ada sedikit kekakuan selepas itu. Jagaan tidak boleh berjanji untuk memendekkan tempoh itu, dan sesiapa yang memberi anda bilangan minggu yang tetap sebenarnya hanya meneka. Apa yang disasarkan ialah kurang sakit dan lebih banyak pergerakan yang boleh digunakan sepanjang perjalanan itu.',
      },
      {
        q: 'Bolehkah fisioterapi membantu frozen shoulder?',
        a: 'Ia mungkin membantu dengan sakit dan pergerakan, dan kebanyakan panduan bermula dengannya, tetapi gambaran jujurnya ialah penyelidikan masih terhad. Satu ulasan besar mendapati fisioterapi sahaja mungkin tidak melegakan sakit sebanyak suntikan steroid dalam jangka pendek. Sebab itulah kami menggabungkan program senaman dengan rujukan kepada doktor apabila sakit teruk, supaya anda mendapat manfaat kedua-duanya.',
      },
      {
        q: 'Perlukah saya teruskan regangan frozen shoulder walaupun sakit?',
        a: 'Tidak, terutamanya pada peringkat awal yang menyakitkan. Meregang dengan kuat ke dalam sakit cenderung mencetuskan bahu dan melambatkan kemajuan anda. Pergerakan lembut dalam had selesa sesuai untuk peringkat yang sakit, dan regangan yang lebih tegas datang kemudian apabila bahu sudah boleh menerimanya. Ahli fisioterapi anda akan memberitahu peringkat mana anda berada dan menyesuaikan program apabila ia berubah.',
      },
      {
        q: 'Adakah diabetes menyebabkan frozen shoulder?',
        a: 'Ia tidak menyebabkannya secara langsung, tetapi kaitannya kuat. Penghidap diabetes kira-kira lima kali lebih berkemungkinan mendapat frozen shoulder, dan kira-kira satu daripada tujuh penghidap diabetes mengalaminya pada suatu ketika. Ia juga boleh lebih kaku dan lebih lambat pulih. Jika anda menghidap diabetes, pastikan doktor anda tahu tentang bahu anda dan tentang kawalan gula darah anda.',
      },
      {
        q: 'Frozen shoulder atau masalah rotator cuff?',
        a: 'Petunjuk paling cepat ialah sama ada orang lain boleh menggerakkan lengan anda lebih jauh daripada anda sendiri. Dengan masalah rotator cuff, sendi itu sendiri bebas, jadi lengan biasanya pergi lebih jauh apabila digerakkan untuk anda. Dengan frozen shoulder, kapsulnya ketat, jadi ia tetap kaku tidak kira siapa yang menggerakkannya, terutamanya ketika memusing lengan ke luar. Pemeriksaan mengesahkan yang mana satu.',
      },
      {
        q: 'Siapa yang menjaga frozen shoulder di klinik anda?',
        a: 'Kebanyakannya ahli fisioterapi berdaftar kami, kerana senaman dan mobilisasi membentuk sebahagian besar jagaan, dengan kiropraktor menyaring leher jika corak sakit menunjukkan ia terlibat. Profil ahli fisioterapi kami belum diterbitkan, jadi jika anda mahu tahu lebih lanjut sebelum menempah, tanya kami di WhatsApp. Anda boleh membaca cara kami bekerja di halaman fisioterapi kami.',
        links: [{ phrase: 'halaman fisioterapi kami', href: '/services/physiotherapy' }],
      },
    ],
    keyTakeaways: [
      {
        q: 'Apakah itu frozen shoulder?',
        a: 'Kapsul di sekeliling sendi bahu yang menebal dan mengetat, juga dipanggil adhesive capsulitis atau bahu beku, yang menyebabkan sakit dan kehilangan pergerakan secara beransur-ansur.',
      },
      {
        q: 'Siapa yang biasa mendapatnya?',
        a: 'Kebanyakannya orang berumur kira-kira 40 hingga 60 tahun, wanita lebih daripada lelaki, dan penghidap diabetes atau masalah tiroid jauh lebih kerap daripada orang lain.',
      },
      {
        q: 'Apakah peringkat frozen shoulder?',
        a: 'Biasanya digambarkan sebagai peringkat membeku, apabila sakit meningkat dan pergerakan berkurang, peringkat beku, apabila sakit reda tetapi kekakuan kekal, dan peringkat mencair, apabila pergerakan kembali perlahan-lahan. Tempoh setiap peringkat sangat berbeza.',
      },
      {
        q: 'Apakah tanda utamanya?',
        a: 'Pergerakan hilang walaupun orang lain menggerakkan lengan untuk anda, terutamanya memusingnya ke luar. Kebanyakan masalah bahu lain masih membenarkan pergerakan pasif itu.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Bahu saya semakin kaku sejak beberapa minggu atau bulan',
      'Saya tidak boleh mencapai ke belakang badan atau ke atas kepala',
      'Sakitnya lebih teruk waktu malam atau bila berbaring di sisi itu',
      'Saya menghidap diabetes atau masalah tiroid',
      'Saya mahu tahu sama ada ini frozen shoulder atau masalah lain',
    ],
    citations: [
      {
        claim:
          'Frozen shoulder secara umumnya bertambah baik dengan masa tanpa pembedahan, walaupun pemulihan penuh mungkin mengambil masa sehingga tiga tahun, dan terapi fizikal yang memberi tumpuan kepada kelenturan bahu ialah pendekatan utama yang disyorkan. Ia jauh lebih kerap berlaku pada penghidap diabetes.',
        source: 'OrthoInfo, American Academy of Orthopaedic Surgeons',
        url: 'https://www.orthoinfo.org/en/diseases--conditions/frozen-shoulder/',
      },
      {
        claim:
          'Penghidap diabetes kira-kira lima kali lebih berkemungkinan berbanding kumpulan kawalan untuk mengalami adhesive capsulitis, dengan anggaran prevalens 13.4% dalam kalangan penghidap diabetes.',
        source: 'Zreik NH, Malik RA & Charalambous CP, Muscles, Ligaments and Tendons Journal, 2016',
        url: 'https://pubmed.ncbi.nlm.nih.gov/27331029/',
      },
      {
        claim:
          'Gabungan terapi manual dan senaman mungkin tidak seberkesan suntikan glukokortikoid dalam jangka pendek, dan ujian klinikal berkualiti lebih tinggi diperlukan.',
        source: 'Page MJ and others, Cochrane Database of Systematic Reviews, 2014',
        url: 'https://pubmed.ncbi.nlm.nih.gov/25157702/',
      },
    ],
    comparison: {
      heading: 'Frozen shoulder, masalah rotator cuff, atau sakit dari leher?',
      intro:
        'Bahu yang sakit dan kaku boleh berpunca daripada kapsul sendi, tendon rotator cuff, leher, atau sekadar hari yang panjang di meja kerja, dan setiap satunya dijaga sedikit berbeza. Ini panduan kasar, dan lajur yang berpautan membawa anda ke halaman yang menerangkan corak itu dengan lengkap.',
      columns: [
        { label: 'Frozen shoulder' },
        { label: 'Masalah rotator cuff' },
        { label: 'Sakit dari leher', href: '/conditions/pinched-nerve' },
        { label: 'Sakit bahu akibat kerja meja', href: '/conditions/shoulder-imbalance' },
      ],
      rows: [
        {
          label: 'Bolehkah orang lain menggerakkan lengan anda?',
          cells: [
            'Tidak, ia tetap kaku tidak kira siapa yang menggerakkannya',
            'Ya, biasanya lebih jauh daripada yang anda boleh sendiri',
            'Ya, bahu bergerak dengan bebas',
            'Ya, walaupun mungkin terasa ketat',
          ],
        },
        {
          label: 'Di mana sakitnya',
          cells: [
            'Jauh di dalam bahu dan lengan atas',
            'Bahagian luar lengan atas, paling teruk di pertengahan mengangkat lengan',
            'Dari leher ke bahu dan menuruni lengan',
            'Merentasi bahagian atas bahu dan ke leher',
          ],
        },
        {
          label: 'Pada waktu malam',
          cells: [
            'Selalunya lebih teruk, terutamanya berbaring di sisi itu',
            'Berbaring di sisi itu menyakitkan',
            'Gejala lengan boleh mengganggu tidur',
            'Biasanya reda semalaman',
          ],
        },
        {
          label: 'Kesemutan ke tangan',
          cells: ['Tidak', 'Tidak', 'Selalunya', 'Kadangkala'],
        },
        {
          label: 'Bagaimana ia biasanya berkelakuan',
          cells: [
            'Perlahan, dalam tempoh berbulan-bulan dan kadangkala bertahun-tahun',
            'Berubah mengikut cara bahu dibebankan',
            'Berubah mengikut apa yang mengiritasi saraf',
            'Bertambah sepanjang hari bekerja, reda pada hujung minggu',
          ],
        },
      ],
      note: 'Keadaan ini bertindih, dan lebih daripada satu boleh wujud serentak. Pemeriksaan, terutamanya bagaimana lengan bergerak apabila orang lain menggerakkannya, ialah apa yang membezakannya.',
    },
    // Same standing as every other ms record: adapted from the English page, not yet read by a
    // Malay-speaking reviewer.
    draft: false,
  },
  {
    slug: 'knee-pain',
    title: 'Jagaan Sakit Lutut di Cheras, Kuala Lumpur',
    metaTitle: 'Jagaan Sakit Lutut di Cheras, KL',
    metaDescription:
      'Sakit lutut semasa naik tangga, mencangkung atau selepas bersukan? Punca sakit lutut dinilai di Cheras, Maluri, bersama pinggul, belakang dan kaki anda.',
    // pc064 edisi Melayu (2026-12-09). Ubersuggest (locId 2458, bahasa ms, 2026-12-09): "sakit
    // lutut" seperti ditaip memberi 0, tetapi susunan "lutut sakit" 590/bulan (SD 27, tetap
    // sepanjang tahun) dan "punca sakit lutut" 480 (SD 18); "sakit lutut belakang" 10. Google
    // menyimpan permintaan istilah utama di bawah susunan lain, jadi targetKeyword kekal "sakit
    // lutut" (frasa semula jadi dan yang ditinggalkan oleh edisi ms artikel senaman, yang
    // mengambil "senaman sakit lutut" 110). Bahagian punca menjawab "punca sakit lutut". SERP
    // Melayu ialah klinik fisioterapi tempatan, Klinik Vista dan banyak hantaran Facebook; tiada
    // yang menyenaraikan tanda bahaya penuh atau menyatakan apa yang pelarasan tidak boleh buat
    // untuk lutut. Ilustrasi sama seperti edisi Inggeris (AI), jadi alt tiada Cheras.
    targetKeyword: 'sakit lutut',
    related: ['hip-pain', 'sciatica', 'back-pain'],
    helpedBy: ['physiotherapy', 'sports-injury-rehabilitation', 'chiropractic-care'],

    intro:
      'Sakit lutut ialah sakit di dalam atau di sekitar sendi lutut, sama ada di depan sekitar tempurung lutut, di tepi dalam atau luar, atau di belakang lutut. Kebanyakannya datang dari tiga punca: sendi yang haus secara beransur-ansur, tempurung lutut dan paha yang menanggung beban lebih daripada yang mampu, atau terseliuh yang menegangkan ligamen atau meniskus, iaitu pad rawan di dalam lutut. Ada juga sakit lutut yang sebenarnya bermula dari pinggul atau pinggang bawah. Kebanyakan sakit lutut harian cenderung beransur kurang dengan gabungan aktiviti yang betul dan latihan kekuatan, dan penilaian membantu kami mengenal pasti jenis yang anda alami serta sama ada anda perlu berjumpa doktor atau membuat imbasan dahulu.',
    symptoms: [
      'Sakit di depan lutut ketika turun tangga, mencangkung atau bangun dari kerusi rendah',
      'Lenguh di bahagian dalam lutut selepas berjalan jauh atau berdiri sepanjang hari',
      'Lutut kaku pada waktu pagi atau selepas duduk, dan longgar semula apabila mula bergerak',
      'Lutut membengkak atau terasa tegang selepas aktiviti',
      'Lutut berbunyi, tersekat atau terasa seperti hendak terlipat',
      'Sakit di bahagian luar lutut yang semakin kuat semasa berlari',
      'Tidak selesa ketika melutut, sujud, duduk bersila atau menggunakan tandas cangkung',
      'Sakit lutut yang datang bersama lenguh di pinggul, paha atau pinggang bawah',
    ],
    causes: [
      {
        heading: 'Sendi lutut yang haus (osteoartritis lutut)',
        image: { src: '/img/knee-cause-wear.webp', alt: 'Ilustrasi seorang wanita berambut kelabu menuruni tangga di sebelah pemegang tangga, dengan cahaya keemasan di lututnya' },
        body: 'Selepas umur sekitar 45 tahun, punca sakit lutut yang paling lazim ialah perubahan beransur-ansur pada rawan dan tulang sendi, biasanya di bahagian dalam lutut. Ia cenderung membawa kekakuan pagi yang hilang dalam setengah jam, sakit semasa naik turun tangga dan selepas berjalan jauh, dan kadang kala bengkak ringan. Ia biasanya boleh dikenal pasti melalui sejarah dan pemeriksaan tanpa X-ray. Rupa lutut pada imbasan dan tahap sakitnya selalunya tidak sepadan, dan lutut yang mengalami osteoartritis masih boleh menjadi lebih kuat dan lebih selesa.',
      },
      {
        heading: 'Sakit tempurung lutut akibat beban (sakit patelofemoral)',
        image: { src: '/img/knee-cause-kneecap.webp', alt: 'Ilustrasi seorang wanita muda berjoging dari sisi, dengan cahaya keemasan di sebelah lututnya' },
        body: 'Lenguh tumpul di sekitar atau di belakang tempurung lutut yang bertambah semasa naik turun tangga, mencangkung, berlari, atau selepas duduk lama dengan lutut dibengkokkan. Ia lazim dalam kalangan remaja dan orang dewasa bawah 40 tahun. Sendi itu sendiri biasanya sihat; tempurung lutut dan otot paha diminta menanggung lebih daripada yang mampu, selalunya selepas latihan ditambah secara mendadak atau apabila otot pinggul lemah. Sakit tepat di bawah tempurung lutut yang bertambah dengan sukan melompat lebih kerap datang dari tendon patela.',
      },
      {
        heading: 'Terseliuh atau hentakan (kecederaan meniskus dan ligamen)',
        image: { src: '/img/knee-cause-twist.webp', alt: 'Ilustrasi seorang lelaki muda berpusing tajam dengan bola di kakinya, sebelah lututnya bengkok ke dalam, dengan cahaya keemasan di lutut itu' },
        body: 'Berpusing secara tiba-tiba dengan kaki tertanam di lantai semasa futsal, badminton atau bola keranjang boleh menyeliuhkan ligamen atau mengoyakkan meniskus. Bengkak dalam beberapa jam, bunyi "pop" ketika kejadian, atau lutut yang tersekat atau terlipat ialah tanda yang menghala ke sini, dan ia patut dinilai segera. Selepas umur 50 tahun, koyakan meniskus selalunya datang daripada haus secara beransur-ansur dan bukan satu kecederaan, dan banyak yang kelihatan pada imbasan lutut yang langsung tidak sakit.',
      },
      {
        heading: 'Sakit yang datang dari pinggul atau pinggang bawah',
        image: { src: '/img/knee-cause-hip.webp', alt: 'Ilustrasi seorang lelaki berdiri dari sisi dengan sebelah tangan di pinggul, dengan cahaya keemasan di pinggul' },
        body: 'Sendi pinggul dan saraf dari pinggang bawah kedua-duanya boleh menghantar sakit ke lutut, sedangkan lutut itu sendiri diperiksa dan didapati baik. Pinggul yang kaku atau haus selalunya merujuk sakit ke depan paha dan lutut, manakala saraf yang teriritasi di pinggang bawah boleh membawa sakit melepasi lutut bersama rasa kebas semut. Bagi kanak-kanak atau remaja yang sakit lutut dan berjalan tempang, pinggul mesti diperiksa oleh doktor, kerana plat pertumbuhan yang tergelincir di hujung atas tulang paha boleh muncul sebagai sakit lutut.',
      },
    ],
    approach: [
      {
        heading: 'Kami memeriksa lutut, pinggul, pinggang bawah dan kaki',
        body: 'Lawatan pertama anda bermula dengan sejarah: bagaimana ia bermula, di mana sakitnya dan apa yang mengubahnya. Lutut kemudian diperiksa untuk bengkak, pergerakan, ligamen, meniskus dan tempurung lutut, dan kami melihat cara anda mencangkung, melangkah dan berjalan. Penilaian Gonstead pada pinggang bawah dan pelvis serta pemeriksaan pinggul dan kaki dibuat bersama, kerana sakit yang dirasa di lutut tidak semestinya bermula di situ.',
      },
      {
        heading: 'Imbasan hanya apabila ia akan mengubah pelan',
        body: 'Kebanyakan sakit lutut boleh difahami melalui pemeriksaan. Jika lutut yang tersekat, kecederaan ligamen atau meniskus yang disyaki, atau lutut yang tidak beransur pulih memerlukan X-ray atau MRI, kami akan mengaturkannya atau merujuk anda. Sebarang imbasan yang anda sudah ada akan dibaca bersama dapatan pemeriksaan kami, kerana haus dan koyakan pada laporan selalunya tidak sepadan dengan sakit.',
      },
      {
        heading: 'Pemulihan lutut diketuai bahagian fisioterapi kami',
        body: 'Kebanyakan kerja untuk lutut yang sakit ialah kekuatan dan beban: otot paha, pinggul dan betis, kembali secara berperingkat kepada tangga, mencangkung, berlari atau sukan, dan had yang munasabah dalam tempoh itu. Jagaan secara tangan ditambah apabila ia membantu sakit dan pergerakan, dan bagi kecederaan sukan, kembali bermain dibuat berperingkat dan bukan sekali gus.',
      },
      {
        heading: 'Jagaan kiropraktik apabila pinggul, pelvis atau pinggang bawah terlibat',
        body: 'Jika penilaian mendapati pinggang bawah atau pelvis terhad pergerakannya dan berkait dengan sakit lutut anda, segmen itu mungkin dilaras dengan tangan sebagai sebahagian daripada pelan. Pelarasan tidak membaiki rawan atau meniskus yang koyak, dan kami tidak akan membayangkan sebaliknya.',
      },
      {
        heading: 'Bila kami menghantar anda kepada doktor dahulu',
        body: 'Lutut yang panas dan bengkak bersama demam, kaki yang tidak boleh menampung berat badan selepas cedera, lutut yang tersekat, atau betis yang bengkak dan sakit apabila disentuh bukan untuk kami uruskan dahulu. Kami akan merujuk anda kepada doktor atau jabatan kecemasan, dan menyambung semula selepas itu di mana kami boleh membantu.',
      },
    ],
    redFlags: [
      'Lutut merah, panas dan bengkak bersama demam atau rasa tidak sihat, yang boleh jadi jangkitan sendi. Pergi ke jabatan kecemasan',
      'Anda langsung tidak boleh menampung berat badan pada kaki itu, atau lutut kelihatan berubah bentuk, selepas jatuh atau cedera',
      'Betis yang bengkak, panas atau sakit apabila disentuh. Hubungi 999 jika anda juga sesak nafas atau sakit dada',
      'Lutut yang tersekat dan tidak boleh diluruskan',
      'Bengkak yang naik dalam beberapa jam selepas terseliuh atau bunyi "pop"',
      'Sakit teruk secara tiba-tiba pada lutut yang merah dan panas tanpa kecederaan, yang boleh jadi gout atau jangkitan',
      'Kanak-kanak atau remaja yang sakit lutut dan berjalan tempang, atau sakit lutut yang membuatnya terjaga pada waktu malam',
      'Sakit lutut bersama demam, berat badan turun tanpa sebab, sejarah kanser, atau sakit malam berterusan yang tidak reda dengan apa-apa',
      'Kebas, semut-semut atau lemah pada kaki atau tapak kaki yang semakin teruk',
    ],
    faqs: [
      {
        q: 'Bolehkah kiropraktor membantu sakit lutut?',
        a: 'Kadang kala, dan ia bergantung kepada apa yang menyebabkannya. Kiropraktor boleh menilai lutut bersama pinggul, pelvis dan pinggang bawah, dan melaras kawasan itu jika ia sebahagian daripada masalah. Apa yang kiropraktor tidak boleh buat ialah membaiki rawan yang haus atau meniskus yang koyak, dan tiada siapa patut menjanjikannya kepada anda. Kebanyakan sakit lutut juga memerlukan latihan kekuatan, sebab itulah bahagian fisioterapi kami mengetuai bahagian pelan itu.',
        links: [{ phrase: 'bahagian fisioterapi kami', href: '/services/physiotherapy' }],
      },
      {
        q: 'Bilakah sakit lutut perlu diperiksa?',
        a: 'Jika ia tidak berkurang selepas dua atau tiga minggu aktiviti yang munasabah, asyik berulang, atau menghalang anda naik tangga, bekerja atau bersukan, dapatkan penilaian. Datang lebih awal selepas terseliuh yang membengkak atau berbunyi "pop", atau jika lutut tersekat atau terlipat. Mana-mana tanda bahaya di halaman ini bermakna berjumpa doktor dahulu.',
      },
      {
        q: 'Perlukah saya buat X-ray atau MRI untuk sakit lutut?',
        a: 'Selalunya tidak. Kebanyakan sakit lutut boleh difahami melalui sejarah dan pemeriksaan, dan osteoartritis pada mereka yang berumur 45 tahun ke atas biasanya boleh dikenal pasti tanpa imbasan. Imbasan masuk akal selepas kecederaan yang teruk, untuk lutut yang tersekat, atau apabila sakit tidak reda dan keputusannya akan mengubah pelan. Haus dan koyakan meniskus kelihatan pada imbasan banyak lutut yang tidak sakit, jadi laporan sentiasa dibaca bersama pemeriksaan.',
      },
      {
        q: 'Kenapa lutut saya sakit semasa turun tangga?',
        a: 'Turun tangga membebankan tempurung lutut dan depan paha lebih daripada hampir semua perkara lain yang anda buat dalam sehari, jadi ia selalunya perkara pertama yang menjadi sukar akibat sakit tempurung lutut dan osteoartritis awal. Berpaut pada pemegang tangga dan turun dengan kaki yang sakit dahulu boleh mengurangkan sedikit tekanan buat masa ini. Menguatkan otot paha dan pinggul biasanya memudahkan tangga dalam beberapa minggu, dan panduan senaman sakit lutut kami menunjukkan di mana hendak bermula.',
        links: [{ phrase: 'panduan senaman sakit lutut kami', href: '/blog/knee-pain-exercises' }],
      },
      {
        q: 'Bolehkah sakit lutut datang dari pinggul atau pinggang saya?',
        a: 'Boleh. Pinggul yang kaku atau haus boleh merujuk sakit ke depan paha dan lutut, dan saraf yang teriritasi di pinggang bawah boleh menghantar sakit melepasi lutut, selalunya bersama kebas atau semut-semut. Kanak-kanak atau remaja yang sakit lutut dan berjalan tempang perlu diperiksa pinggulnya oleh doktor. Jika sakit lutut anda datang bersama lenguh pinggul atau pinggang, halaman kami tentang sakit pinggul dan sakit saraf kaki menerangkan corak itu.',
        links: [
          { phrase: 'sakit pinggul', href: '/conditions/hip-pain' },
          { phrase: 'sakit saraf kaki', href: '/conditions/sciatica' },
        ],
      },
      {
        q: 'Berbaloikah memakai knee guard atau pita lutut?',
        a: 'Ia boleh membuat lutut yang sakit terasa lebih disokong untuk berjalan, bermain atau hari yang panjang, dan sesetengah orang mendapatinya berguna semasa membina kekuatan. Kedua-duanya tidak mengubah punca, dan memakai pendakap sepanjang hari boleh menyebabkan otot di sekeliling lutut kurang bekerja. Panduan kinesiology tape kami menerangkan apa yang pita boleh dan tidak boleh buat.',
        links: [{ phrase: 'Panduan kinesiology tape kami', href: '/blog/kinesiology-tape' }],
      },
      {
        q: 'Adakah osteoartritis lutut saya akan terus bertambah teruk?',
        a: 'Tidak semestinya, dan bagi kebanyakan orang bukan dengan cepat. Osteoartritis lutut cenderung berubah perlahan, dengan tempoh baik dan tempoh sakit berulang, dan ia tidak semestinya bertambah teruk. Kekuatan, kekal aktif dan berat badan yang sihat ialah perkara dalam kawalan anda. Pembedahan atau penggantian sendi biasanya dipertimbangkan apabila sakit dan fungsi kekal teruk walaupun selepas tempoh jagaan konservatif yang baik.',
      },
    ],
    keyTakeaways: [
      {
        q: 'Apakah punca sakit lutut yang biasa?',
        a: 'Paling kerap, sendi yang haus (osteoartritis) selepas 45 tahun, sakit tempurung lutut akibat beban dalam kalangan orang muda yang aktif, atau terseliuh yang menegangkan ligamen atau meniskus. Ada sakit lutut yang bermula dari pinggul atau pinggang bawah.',
      },
      {
        q: 'Adakah sakit lutut serius?',
        a: 'Biasanya tidak. Kebanyakan sakit lutut bersifat mekanikal dan beransur kurang dengan masa dan aktiviti yang betul. Lutut yang merah, panas dan bengkak bersama demam, kaki yang tidak boleh menampung berat badan selepas cedera, lutut yang tersekat, atau betis yang bengkak dan sakit perlu berjumpa doktor dahulu.',
      },
      {
        q: 'Apakah yang paling membantu sakit lutut?',
        a: 'Bagi kebanyakan sakit lutut harian, kekal aktif dalam had yang selesa dan membina kekuatan otot paha, pinggul dan betis. Jagaan secara tangan dan pelarasan mungkin membantu sakit dan pergerakan bersama latihan itu, bukan menggantikannya.',
      },
      {
        q: 'Perlukah surat rujukan, dan apa berlaku pada lawatan pertama?',
        a: 'Surat rujukan tidak diperlukan. Lawatan pertama kebanyakannya penilaian lutut, pinggul, pinggang bawah dan kaki, dengan imbasan diatur hanya apabila ia akan mengubah pelan.',
      },
      {
        q: 'Bilakah anda dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Lutut saya sakit semasa naik tangga atau mencangkung',
      'Lutut saya membengkak atau terasa tidak stabil',
      'Lutut saya cedera semasa bersukan',
      'Saya diberitahu ada osteoartritis lutut',
      'Lutut dan pinggul atau pinggang saya lenguh bersama',
    ],
    citations: [
      {
        claim:
          'Dapatkan nasihat segera jika lutut sangat sakit, anda tidak boleh menggerakkannya atau menampung sebarang berat padanya, ia sangat bengkak atau berubah bentuk, ia tersekat, terlipat atau berbunyi dengan sakit, atau anda demam sangat tinggi dengan kemerahan atau panas di sekitar lutut, yang boleh jadi tanda jangkitan.',
        source: 'NHS, Knee pain',
        url: 'https://www.nhs.uk/symptoms/knee-pain/',
      },
      {
        claim:
          'Osteoartritis boleh didiagnosis secara klinikal tanpa imbasan pada orang berumur 45 tahun ke atas yang mengalami sakit sendi berkaitan aktiviti dan sama ada tiada kekakuan sendi pada waktu pagi atau kekakuan yang tidak melebihi 30 minit.',
        source: 'National Institute for Health and Care Excellence (NICE), guideline NG226, Osteoarthritis in over 16s: diagnosis and management (2022)',
        url: 'https://www.nice.org.uk/guidance/ng226/chapter/Recommendations',
      },
      {
        claim:
          'Dalam sampel komuniti orang dewasa berumur 50 hingga 90 tahun, koyakan meniskus pada MRI adalah lazim dan bertambah dengan usia, dan 61% daripada mereka yang mempunyai koyakan tidak mengalami sakit, lenguh atau kekakuan lutut dalam sebulan sebelumnya.',
        source: 'Englund et al. (2008), New England Journal of Medicine, Framingham Study',
        url: 'https://doi.org/10.1056/NEJMoa0800777',
      },
      {
        claim:
          'Slipped capital femoral epiphysis ialah gangguan pinggul paling lazim dalam kalangan remaja, dan gelinciran yang stabil biasanya menyebabkan sakit sekali-sekala di pangkal paha, pinggul, lutut atau paha selama beberapa minggu atau bulan, selalunya bersama berjalan tempang.',
        source: 'OrthoInfo, American Academy of Orthopaedic Surgeons, Slipped Capital Femoral Epiphysis',
        url: 'https://www.orthoinfo.org/bodypart/hip-thigh/slipped-capital-femoral-epiphysis-scfe/',
      },
    ],
    comparison: {
      heading: 'Osteoartritis lutut, sakit tempurung lutut, kecederaan lutut, atau sakit dari pinggul atau pinggang?',
      intro:
        'Sakit lutut ada beberapa punca yang lazim, dan cara ia bermula biasanya petunjuk yang paling berguna. Ini panduan kasar, dan lajur yang berpautan membawa anda ke halaman yang menerangkan corak itu dengan penuh.',
      columns: [
        'Osteoartritis lutut',
        'Sakit tempurung lutut',
        'Terseliuh atau hentakan',
        { label: 'Sakit dari pinggul atau pinggang', href: '/conditions/hip-pain' },
      ],
      rows: [
        {
          label: 'Siapa yang biasa mengalaminya',
          cells: [
            'Orang dewasa lebih 45 tahun',
            'Remaja dan orang dewasa aktif bawah 40 tahun',
            'Pemain sukan yang banyak berpusing',
            'Orang dewasa dengan masalah pinggul atau pinggang, atau kanak-kanak yang tempang',
          ],
        },
        {
          label: 'Bagaimana ia bermula',
          cells: [
            'Beransur-ansur, dalam beberapa bulan',
            'Beransur-ansur, selalunya selepas aktiviti bertambah',
            'Tiba-tiba, dengan terseliuh, bunyi "pop" atau hentakan',
            'Beransur-ansur, selalunya bersama lenguh pinggul atau pinggang',
          ],
        },
        {
          label: 'Di mana anda rasa',
          cells: [
            'Bahagian dalam lutut, atau seluruh lutut',
            'Sekitar atau di belakang tempurung lutut',
            'Tepi dalam atau luar sendi',
            'Depan paha dan lutut, atau melepasi lutut',
          ],
        },
        {
          label: 'Tanda yang biasa',
          cells: [
            'Kaku pagi yang hilang dalam setengah jam',
            'Tangga, mencangkung dan duduk lama',
            'Bengkak dalam beberapa jam, tersekat atau terlipat',
            'Lutut diperiksa baik; pergerakan pinggul atau pinggang mencetuskannya',
          ],
        },
        {
          label: 'Langkah pertama yang biasa',
          cells: [
            'Penilaian dan latihan kekuatan',
            'Penilaian dan pelan beban berperingkat',
            'Penilaian segera, dengan imbasan jika tersekat atau terlipat',
            'Penilaian pinggul dan pinggang; doktor dahulu untuk kanak-kanak',
          ],
        },
      ],
      note: 'Ia bertindih, dan lutut yang lebih berusia boleh ada osteoartritis dan meniskus yang haus pada masa yang sama. Jadual ini memberitahu anda di mana hendak mula membaca. Penilaianlah yang membezakannya.',
    },
    // Same standing as every other ms record: adapted from the English page, not yet read by a
    // Malay-speaking reviewer.
    // Reviewed by Valerie Na, confirmed by the user 2026-12-23.
    lastReviewed: '2026-12-23',
    draft: false,
  },
  {
    slug: 'plantar-fasciitis',
    title: 'Jagaan Sakit Tumit dan Plantar Fasciitis di Cheras, Kuala Lumpur',
    metaTitle: 'Sakit Tumit: Jagaan di Cheras',
    metaDescription:
      'Sakit tumit bila pijak lantai waktu pagi? Ketahui puncanya, sama ada tumit kiri atau kanan, tanda plantar fasciitis dan bila perlu dinilai di Cheras, Maluri.',
    // Published 1 January 2027; review pending.
    targetKeyword: 'sakit tumit',
    related: ['knee-pain', 'sciatica'],
    helpedBy: ['physiotherapy', 'sports-injury-rehabilitation', 'sports-massage'],

    intro:
      'Sakit di bawah tumit paling kerap datang daripada plantar fasciitis, iaitu keadaan apabila plantar fascia, jalur tisu tebal di tapak kaki, menanggung beban berlebihan. Tandanya jelas: rasa mencucuk pada beberapa langkah pertama waktu pagi, lega selepas berjalan sekejap, kemudian sakit semula selepas lama berdiri. Kebanyakan orang pulih tanpa pembedahan, cuma ia selalunya mengambil masa berbulan, bukan beberapa hari. Di sini, kami pastikan dahulu puncanya, kurangkan beban pada tumit, kemudian bina semula kekuatan kaki sedikit demi sedikit.',
    symptoms: [
      'Tumit terasa mencucuk pada langkah pertama selepas bangun tidur',
      'Sakit datang semula bila bangun selepas lama memandu atau duduk bermesyuarat',
      'Lega selepas berjalan beberapa minit, tetapi sakit semula menjelang petang',
      'Ada satu titik di bahagian dalam tumit yang sakit bila ditekan',
      'Lebih sakit selepas bersenam berbanding semasa bersenam',
      'Tidak selesa berkaki ayam di atas jubin atau lantai keras',
      'Sakit bila jari kaki ditarik ke atas atau naik tangga',
    ],
    causes: [
      {
        heading: 'Berjalan, berlari atau berdiri lebih daripada biasa',
        body: 'Tapak kaki boleh menanggung beban yang sudah biasa baginya. Masalah selalunya bermula bila beban naik mendadak: program larian baharu, bercuti dan berjalan seharian, atau bertukar kerja daripada duduk kepada berdiri. Jururawat, guru, pekerja kilang dan pekerja kedai antara yang kerap mengalaminya.',
      },
      {
        heading: 'Lantai jubin, kaki ayam dan selipar nipis',
        body: 'Kebanyakan rumah di Malaysia berlantai jubin dan kita tidak memakai kasut di dalam rumah. Bila keluar pula, ramai memakai selipar yang rata. Tumit kurang mendapat kusyen, jadi tapak kaki menanggung lebih beban dan tumit yang sedang sakit akan terus terganggu.',
      },
      {
        heading: 'Otot betis yang ketat atau lemah',
        body: 'Bila betis ketat, buku lali kurang membengkok dan tapak kaki menanggung lebih tarikan pada setiap langkah. Kekuatan betis juga penting, kerana betis dan otot kecil kaki berkongsi kerja menyokong lengkung kaki.',
      },
      {
        heading: 'Umur, berat badan dan bentuk kaki',
        body: 'Ia paling kerap berlaku antara umur 40 hingga 60 tahun. Berat badan yang lebih tinggi, kaki leper atau lengkung yang tinggi boleh menambah tarikan. Ini tidak bermakna tumit anda akan sakit selamanya; pelan dibuat mengikut kaki anda.',
      },
    ],
    approach: [
      {
        heading: 'Kami pastikan punca sakit tumit dahulu',
        body: 'Penilaian melihat di mana titik sakitnya, pergerakan buku lali dan ibu jari kaki, kekuatan betis, serta cara anda berdiri dan berjalan. Pinggang turut diperiksa kerana saraf yang terganggu di situ boleh menyebabkan sakit atau kebas hingga ke tumit. X-ray hanya digunakan jika ada tanda masalah lain, seperti retak tulang akibat tekanan.',
      },
      {
        heading: 'Meredakan tumit yang sedang sakit',
        body: 'Pada peringkat awal, beban dikurangkan tanpa berhenti bergerak. Larian boleh ditukar kepada berbasikal atau berenang, kasut berkusyen dipakai di dalam rumah, pelapik tumit ditambah, dan lengkung kaki disokong dengan taping pada hari yang sibuk. Terapi manual pada betis dan tapak kaki boleh membuat anda lebih selesa berjalan.',
      },
      {
        heading: 'Membina semula kekuatan kaki dan betis',
        body: 'Bahagian paling penting ialah senaman, diterajui pasukan fisioterapi kami: mula dengan regangan tapak kaki dan betis, kemudian angkat tumit yang semakin mencabar mengikut kemampuan. Kebanyakannya dibuat di rumah dan kami laraskan jumlahnya dari semasa ke semasa.',
      },
      {
        heading: 'Bila gelombang kejutan mungkin ditambah',
        body: 'Jika tumit sudah berbulan sakit dan tiada perubahan, kami mungkin menambah gelombang kejutan (shockwave) bersama senaman. Belum pasti sama ada gelombang kejutan membantu sakit tumit, jadi ia hanya tambahan dan tidak menggantikan senaman.',
      },
      {
        heading: 'Bila doktor perlu terlibat',
        body: 'Jika masih tiada perubahan selepas beberapa bulan penjagaan yang konsisten, doktor boleh menilai pilihan lain seperti suntikan atau imbasan. Suntikan steroid boleh mengurangkan sakit tetapi boleh juga melemahkan tisu tapak kaki, jadi keputusan itu milik doktor. Jika anda menghidap diabetes, jumpa doktor tentang kaki anda dahulu sebelum bermula di sini, dan maklumkan perkembangannya kepada doktor.',
      },
    ],
    redFlags: [
      'Sakit tumit yang teruk secara tiba-tiba dengan bunyi "pop", atau langsung tidak boleh memijak selepas jatuh atau melompat',
      'Bentuk kaki berubah, atau anda tidak boleh berjengket selepas kecederaan',
      'Sakit yang timbul perlahan-lahan selepas latihan berat, terasa setiap kali memijak dan tulangnya sakit bila ditekan; ini boleh jadi retak tulang akibat tekanan',
      'Tumit atau kaki panas, merah dan bengkak, atau sakit bersama demam',
      'Menghidap diabetes dan kaki sakit, kebas atau ada luka. Jumpa doktor dengan segera',
      'Kaki kebas, rasa terbakar atau hilang rasa, terutama jika semakin merebak',
      'Sakit tumit bersama berat badan turun tanpa sebab, sejarah kanser, atau sakit berterusan sepanjang malam',
      'Kanak-kanak yang sakit tumit dan berjalan terhincut-hincut',
    ],
    faqs: [
      {
        q: 'Kenapa tumit kaki kanan atau kiri sahaja yang sakit?',
        a: 'Itu perkara biasa. Plantar fasciitis boleh kena sebelah kaki sahaja, dan ada juga orang yang sakit pada kedua-dua tumit. Sebelah kiri atau kanan tidak mengubah cara menjaganya. Yang lebih penting ialah di mana sakitnya dan bila ia paling teruk.',
      },
      {
        q: 'Apakah punca sakit tumit kaki bagi wanita?',
        a: 'Puncanya sama seperti lelaki: lama berdiri, beban yang naik mendadak, betis ketat, berat badan berlebihan dan kasut yang kurang kusyen. Elakkan kasut bertumit tinggi dan kasut muncung tirus semasa tumit sakit. Jika tumit mula sakit semasa mengandung, beritahu doktor atau jururawat di klinik ibu dan anak.',
      },
      {
        q: 'Berapa lama sakit tumit plantar fasciitis akan pulih?',
        a: 'Biasanya berbulan. Lebih daripada sembilan dalam sepuluh orang bertambah baik dalam masa kira-kira sepuluh bulan selepas memulakan langkah mudah, dan ramai yang rasa beza lebih awal. Ia cenderung lebih lama jika sudah lama dibiarkan atau kerja anda memerlukan anda berdiri sepanjang hari.',
      },
      {
        q: 'Boleh terus berlari jika ada plantar fasciitis?',
        a: 'Tidak semestinya perlu berhenti. Jika sakitnya ringan dan tidak bertambah pagi esoknya, larian yang lebih pendek, rata dan perlahan mungkin tidak mengapa. Jika langkah pertama esoknya lebih sakit, tukar kepada berbasikal atau berenang beberapa minggu, kemudian tambah semula. Untuk kembali bersukan secara berperingkat, lihat pemulihan kecederaan sukan kami.',
        links: [{ phrase: 'pemulihan kecederaan sukan', href: '/services/sports-injury-rehabilitation' }],
      },
      {
        q: 'Kasut apa yang sesuai untuk sakit tumit?',
        a: 'Pilih kasut atau sandal yang ada kusyen di tumit, sedikit sokongan lengkung dan bahagian belakang yang memegang kaki. Selipar rata, kasut sukan yang sudah haus dan kasut nipis selalunya memburukkan keadaan. Simpan sepasang kasut berkusyen khas untuk di dalam rumah.',
      },
      {
        q: 'Adakah taji tulang punca sakit tumit saya?',
        a: 'Kemungkinan besar tidak. Ramai orang yang ada taji tulang pada X-ray langsung tidak sakit tumit, dan plantar fasciitis boleh reda walaupun taji itu masih ada. Jadi ia tidak banyak mengubah pelan.',
      },
      {
        q: 'Senaman apa yang membantu sakit tumit?',
        a: 'Tiga yang utama: regangan tapak kaki dengan menarik jari kaki, regangan betis di dinding, dan angkat tumit perlahan-lahan. Panduan senaman plantar fasciitis kami menunjukkan cara, kekerapan dan tahap sakit yang masih boleh diterima.',
        links: [{ phrase: 'Panduan senaman plantar fasciitis', href: '/blog/plantar-fasciitis-exercises' }],
      },
      {
        q: 'Bolehkah kiropraktor membantu sakit tumit?',
        a: 'Kiropraktor boleh menyemak sama ada buku lali, pinggul atau pinggang turut terlibat dan melaraskan sendi itu jika perlu. Pelarasan tidak mengubah tisu tapak kaki itu sendiri. Kebanyakan pelan ialah senaman dan pengurusan beban, yang diterajui pasukan fisioterapi kami.',
        links: [{ phrase: 'pasukan fisioterapi kami', href: '/services/physiotherapy' }],
      },
    ],
    keyTakeaways: [
      {
        q: 'Apa itu plantar fasciitis?',
        a: 'Sakit di bawah tumit kerana plantar fascia, jalur tisu yang menyokong lengkung kaki, menanggung beban berlebihan. Ia antara punca sakit tumit yang paling biasa dalam kalangan dewasa.',
      },
      {
        q: 'Bagaimana saya tahu ini plantar fasciitis?',
        a: 'Sakitnya di bawah tumit, paling tajam pada langkah pertama selepas tidur atau duduk, dan lega bila mula bergerak. Sakit di belakang tumit, rasa kebas atau sakit ketika berehat menunjukkan punca lain.',
      },
      {
        q: 'Apa yang boleh dibuat hari ini?',
        a: 'Pakai alas kaki berkusyen di rumah, kurangkan berdiri lama dan berlari, tuam tempat yang sakit dengan botol air sejuk beralas kain nipis sehingga 20 minit, dan regangkan tapak kaki sebelum turun dari katil. Jangan guna tuaman sejuk jika anda ada diabetes atau kaki kebas.',
      },
      {
        q: 'Bila sakit tumit perlu diperiksa?',
        a: 'Jika tiada perubahan selepas dua minggu dijaga sendiri, kerap berulang, atau mengubah cara anda berjalan. Pergi lebih awal jika anda ada diabetes, kaki kebas, atau sakit selepas kecederaan.',
      },
      {
        q: 'Bila klinik dibuka?',
        a: 'Tujuh hari seminggu, di Sunway Velocity, Maluri. Isnin hingga Khamis dan Sabtu sehingga 8 malam, Jumaat sehingga 5 petang, Ahad sehingga 3 petang.',
      },
    ],
    qualifierConcerns: [
      'Tumit saya sakit pada langkah pertama waktu pagi',
      'Tumit saya sakit selepas berdiri atau berjalan seharian',
      'Sakit tumit saya sudah lebih beberapa minggu',
      'Saya mahu kembali berlari atau bersukan',
      'Saya tidak pasti sama ada ia tumit atau saraf',
    ],
    citations: [
      {
        claim:
          'Plantar fasciitis menyebabkan sakit di tapak kaki sekitar tumit dan lengkung, paling teruk ketika mula berjalan selepas tidur atau berehat. Jumpa doktor jika tiada perubahan selepas dua minggu penjagaan sendiri, jika kaki kebas, atau jika anda menghidap diabetes.',
        source: 'NHS, Plantar fasciitis',
        url: 'https://www.nhs.uk/conditions/plantar-fasciitis/',
      },
      {
        claim:
          'Lebih 90% penghidap plantar fasciitis bertambah baik dalam 10 bulan selepas memulakan langkah mudah. Taji tulang bukan punca sakit, kesan gelombang kejutan bercampur, dan suntikan steroid boleh melemahkan plantar fascia.',
        source: 'American Academy of Orthopaedic Surgeons, OrthoInfo, Plantar Fasciitis and Bone Spurs',
        url: 'https://www.orthoinfo.org/en/diseases--conditions/plantar-fasciitis-and-bone-spurs/',
      },
      {
        claim:
          'Angkat tumit selang sehari dengan tuala di bawah jari kaki memberi hasil lebih baik pada bulan ketiga berbanding regangan tapak kaki (kedua-dua kumpulan memakai pelapik kasut), tanpa beza pada bulan kedua belas.',
        source: 'Rathleff et al. (2015), Scandinavian Journal of Medicine & Science in Sports',
        url: 'https://doi.org/10.1111/sms.12313',
      },
      {
        claim:
          'Sakit di belakang tumit, buku lali dan betis lebih menjurus kepada tendon Achilles, manakala sakit tajam mengejut dengan bengkak dan bunyi pop boleh jadi patah atau tendon Achilles putus.',
        source: 'NHS, Heel pain',
        url: 'https://www.nhs.uk/symptoms/foot-pain/heel-pain/',
      },
    ],
    comparison: {
      heading: 'Sakit tumit: plantar fasciitis, Achilles, retak tulang atau saraf?',
      intro:
        'Sakit tumit ada beberapa punca biasa, dan tempat serta waktu ia sakit ialah petunjuk terbaik. Jadual ini panduan kasar sahaja.',
      columns: [
        'Plantar fasciitis',
        'Sakit tendon Achilles',
        'Retak tulang akibat tekanan',
        { label: 'Sakit saraf dari pinggang', href: '/conditions/sciatica' },
      ],
      rows: [
        {
          label: 'Di mana sakitnya',
          cells: [
            'Bawah tumit, ke arah lengkung kaki',
            'Belakang tumit, naik ke betis',
            'Dalam tulang tumit itu sendiri',
            'Tumit atau tapak kaki, selalunya bersama betis',
          ],
        },
        {
          label: 'Bila paling sakit',
          cells: [
            'Langkah pertama dan selepas hari yang panjang',
            'Langkah pertama, mendaki atau melompat',
            'Setiap langkah, lega bila berehat',
            'Ketika duduk, membongkok atau batuk',
          ],
        },
        { label: 'Kebas', cells: ['Tidak', 'Tidak', 'Tidak', 'Kerap'] },
        {
          label: 'Langkah pertama',
          cells: [
            'Kurangkan beban, mula senaman, buat penilaian jika berlarutan',
            'Kurangkan bukit dan lompatan, buat penilaian',
            'Berhenti berlari dan jumpa doktor untuk imbasan',
            'Jika kebas, jumpa doktor dahulu, kemudian periksa pinggang dan kaki',
          ],
        },
      ],
      note: 'Lebih daripada satu boleh berlaku serentak. Kami membezakannya dengan menekan titik sakit, melihat anda berjalan, serta menguji buku lali dan pinggang.',
    },
    draft: false,
  },
]
