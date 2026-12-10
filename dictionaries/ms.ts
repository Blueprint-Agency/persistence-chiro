import type { Dictionary } from './types'

/**
 * Bahasa Malaysia UI chrome. "rawatan"/"merawat" are avoided throughout — the same
 * banned-word rule as English "treat/treatment" — in favour of naming the action
 * (bantu, jaga, nilai) or the discipline itself (fisioterapi, kiropraktik).
 *
 * ⚠️ SCAFFOLDING COPY, NOT CLIENT-REVIEWED — see the matching note in `dictionaries/zh.ts`.
 */
const ms: Dictionary = {
  nav: {
    services: 'Perkhidmatan',
    conditions: 'Simptom & Masalah',
    whatToExpect: 'Apa Yang Dijangka',
    about: 'Tentang Kami',
    ourTeam: 'Pasukan Kami',
    press: 'Liputan Media',
    partnerWithUs: 'Bekerjasama Dengan Kami',
    events: 'Acara',
    blog: 'Info Kesihatan',
    bookNow: 'Tempah Sekarang',
    locateUs: 'Lokasi Kami',
    offers: 'Tawaran',
  },
  header: {
    openSevenDays: 'Buka 7 hari seminggu',
    whatsapp: 'WhatsApp',
    enquireOnWhatsapp: 'Tanya di WhatsApp',
    scheduleConsultation: 'Jadualkan konsultasi sekarang',
    menu: 'Menu',
    skipToContent: 'Langkau ke kandungan',
    language: 'Bahasa',
  },
  footer: {
    tagline:
      'Kiropraktik teknik Gonstead dan fisioterapi di Cheras, Maluri. Komited membantu anda bergerak dan hidup dengan lebih selesa.',
    visit: 'Lokasi',
    openingHours: 'Waktu operasi',
    explore: 'Pautan pantas',
    openInGoogleMaps: 'Buka di Google Maps',
    copyrightSuffix: 'Kiropraktik dan fisioterapi di Cheras, Maluri, Kuala Lumpur.',
    registeredChiropractors: 'Kiropraktor berdaftar · Ahli Persatuan Kiropraktik Malaysia',
  },
  page: {
    ourServices: 'Perkhidmatan kami',
    openSevenDaysLocation: 'Buka 7 hari seminggu · Cheras, Maluri',
    openSevenDaysNoReferral: 'Buka 7 hari seminggu · Cheras, Maluri · tiada rujukan diperlukan',
    howItWorks: 'Bagaimana ia berfungsi',
    whatInvolvesHere: (name) => `Apa yang terlibat dalam ${name.toLowerCase()} di sini`,
    weAssessBeforeWeBegin:
      'Kami menilai sebelum memulakan, kemudian menerangkan apa yang kami jumpai dalam bahasa mudah, termasuk bahagian yang jagaan anda tidak mungkin ubah.',
    notSureWhatYouNeed: "Tidak pasti apa yang anda perlukan? Beritahu kami keadaan anda",
    notSureWhatYouNeedBody:
      'Mulakan dengan penilaian. Kami akan beritahu apa yang kami jumpai, apa yang akan kami lakukan, dan sama ada ini pendekatan yang betul untuk kes anda.',
    firstVisitLabel: 'Apa yang berlaku pada lawatan pertama',
    bundleIncluded: 'Apa yang termasuk',
    bundleWorth: 'Nilai penuh',
    bundleSave: (amount, percent) => `Jimat ${amount} (${percent})`,
    bundleWebsiteOnly: 'Promosi laman web sahaja',
    bundleClaim: 'Tuntut tawaran ini sekarang!',
    bundleHeroCta: (percent) => `Dapatkan pakej jimat ${percent}`,
    offersEyebrow: 'Tawaran',
    offersTitle: 'Tawaran dan pakej kelas',
    offersIntro:
      'Semua yang kami hargakan sebagai satu pakej, di satu halaman. Buka mana-mana kad untuk melihat apa yang termasuk dan harga setiap bahagian secara berasingan, jadi anda boleh kira sendiri jimatannya.',
    offersHowHeading: 'Satu mesej sahaja untuk menuntutnya',
    offersStep1Title: 'Pilih tawaran anda',
    offersStep1Body:
      'Baca apa yang termasuk dan lihat label di atasnya. Sebahagiannya untuk lawatan pertama, selebihnya terbuka kepada sesiapa sahaja.',
    offersStep2Title: 'Tekan butang WhatsApp',
    offersStep2Body:
      'Mesej itu sudah menamakan tawaran dan harganya, jadi tiada apa yang perlu dijelaskan. Tambah hari dan masa yang anda mahu, kemudian hantar.',
    offersStep3Title: 'Kami sahkan di WhatsApp',
    offersStep3Body:
      'Anda akan terima balasan dengan temu janji anda, dan tawaran itu dicatat sebelum anda tiba. Tiada apa yang perlu dicetak, tiada kod untuk diingat.',
    offersWhoSuits: 'Sesuai untuk siapa',
    offersGroupWebsiteOnlyTitle: 'Pakej khas laman web',
    offersGroupWebsiteOnlyIntro:
      'Perkhidmatan yang digabungkan pada satu harga, hanya melalui laman web ini. Setiap kad menunjukkan apa yang termasuk dan berapa harganya secara berasingan.',
    offersGroupYogaTitle: 'Kelas dan pakej yoga',
    offersGroupYogaIntro:
      'Chair Yoga dan Posture Core Yoga berjalan setiap Sabtu jam 4:00 petang, satu demi satu minggu demi minggu. Datang untuk satu kelas, atau beli pakej dan turunkan harga sekelas.',
    offersGroupHouseCallTitle: 'Pakej fisioterapi panggilan ke rumah',
    offersGroupHouseCallIntro:
      'Fisioterapi di rumah anda, untuk pesakit wanita, tanpa caj perjalanan dalam lingkungan 10 km dari klinik. Kedua-dua pakej termasuk penilaian awal dan sah selama enam minggu. Harga lawatan tunggal ada di halaman panggilan ke rumah.',
    offersFrom: (price) => `dari ${price}`,
    offersLearnMore: 'Baca lagi tentang',
    offersCtaHeading: 'Tak pasti yang mana satu?',
    offersCtaBody:
      'Mesej kami tentang masalah utama anda dan kami akan beritahu tawaran mana yang sesuai, atau sama ada penilaian sahaja lebih baik untuk permulaan.',
    offerPopupBadge: 'Tawaran kali pertama!',
    offerPopupHeading: 'Baru dengan kiropraktik & fisioterapi? Mulakan perjalanan anda dengan kami.',
    offerPopupBody:
      'Rasai kiropraktik dan fisioterapi sekali gus, pada harga istimewa yang hanya ada melalui laman web kami.',
    offerPopupAsk:
      'Sedia untuk bermula? Hantar mesej WhatsApp kepada kami atau buat tempahan melalui laman web kami untuk menuntut tawaran ini dan menempah lawatan pertama anda.',
    offerPopupCta: 'Tunjukkan tawaran',
    offerPopupLater: 'Bukan sekarang',
    offerPopupClose: 'Tutup',
    whatWeHelpWith: 'Apa yang kami bantu',
    reasonsPeopleComeInFor: (name) => `Sebab orang datang untuk ${name.toLowerCase()}`,
    beingStraightWithYou: 'Berterus terang dengan anda',
    whoIsForAndWhoIsNot: (name) => `Siapa yang sesuai dengan ${name.toLowerCase()}, dan siapa yang tidak`,
    goodFitIf: 'Ini mungkin sesuai untuk anda jika…',
    notRightFitIf: 'Ini mungkin tidak sesuai untuk anda jika…',
    choosingBetweenThem: 'Memilih antara kedua-duanya',
    tellingThemApart: 'Cara membezakannya',
    whereToGoNext: 'Ke mana seterusnya',
    relatedConditionsAndServices: 'Simptom dan perkhidmatan berkaitan',
    allOurServicesInCheras: 'Semua perkhidmatan kami di Cheras',
    questions: 'Soalan',
    frequentlyAskedQuestions: 'Soalan lazim',
    reviewedByLabel: 'Disemak oleh',
    lastReviewedLabel: 'Kali terakhir disemak',
    referencesLabel: 'Rujukan',
    registeredPractitionersLine:
      'Kiropraktor dan ahli fisioterapi berdaftar di Cheras, Maluri. Buka 7 hari, bersebelahan Sunway Velocity.',
    bookYourConsultation: (name) => `Tempah konsultasi ${name.toLowerCase()} anda`,
    registeredOpenSevenDays:
      'Kiropraktor dan ahli fisioterapi berdaftar di Cheras, Maluri. Buka 7 hari, bersebelahan Sunway Velocity.',
    whatsappUsToBook: 'WhatsApp kami untuk menempah',
    whatsappUsShort: 'WhatsApp kami',
    readyToStopWorkingAroundThePain: 'Bersedia untuk berhenti "bertahan" dengan kesakitan itu?',
    ctaBandDefaultBody:
      'Hantar mesej kepada kiropraktor Gonstead kami hari ini. Buka 7 hari, bersebelahan Sunway Velocity.',
    conditionsEyebrow: 'Simptom & Masalah',
    keyTakeawaysEyebrow: 'Rumusan utama',
    theShortAnswers: 'Jawapan ringkas',
    doesThisSoundLikeYou: 'Adakah ini kedengaran seperti anda?',
    commonSigns: 'Tanda-tanda biasa',
    symptomsDisclaimer:
      'Senarai ini menerangkan keadaan secara umum. Ia bukan diagnosis. Hanya penilaian bersemuka dapat memberitahu punca sebenar gejala anda.',
    whatContributesToIt: 'Apa yang menyumbang kepadanya',
    whyItHappens: 'Mengapa ia berlaku',
    howWeHelp: 'Bagaimana kami membantu',
    ourApproach: 'Pendekatan kami',
    whenToSeekUrgentCare: 'Bila perlu mendapatkan bantuan kecemasan',
    seeADoctorFirst: 'Jumpa doktor dahulu jika anda mengalami mana-mana berikut',
    urgentCareIntro:
      'Ini memerlukan penilaian perubatan sebelum anda memulakan jagaan kiropraktik. Jika mana-mana berkenaan dengan anda, hubungi doktor atau pergi ke jabatan kecemasan terdekat.',
    whatPatientsAskUs: 'Apa yang pesakit tanya kami',
    bookAnAssessment: 'Tempah penilaian',
    bookAnAssessmentBody: 'Kiropraktor berdaftar di Cheras, Maluri. Buka 7 hari.',
    relatedLabel: 'Berkaitan',
    allConditionsWeHelpWith: 'Semua simptom yang kami bantu di Cheras',
    meetYourChiropractors: 'Kenali kiropraktor kami',
    theChiropractorsWhoWouldLookAfterYou: 'Kiropraktor yang akan menjaga anda',
    threeRegisteredChiropractorsLine:
      'Tiga kiropraktor berdaftar, semuanya dilatih dalam kaedah Gonstead dan merupakan ahli Gonstead Chiropractic Society Australia serta Persatuan Kiropraktik Malaysia.',
    meetYourPhysiotherapists: 'Kenali ahli fisioterapi kami',
    thePhysiotherapistsWhoWouldLookAfterYou: 'Ahli fisioterapi yang akan menjaga anda',
    physiotherapistsLine:
      'Fisioterapi di sini dijalankan oleh ahli fisioterapi, bukan kiropraktor. Dia menilai cara anda bergerak dan menyusun pelan senaman mengikut apa yang anda mahu kembali lakukan.',
    readProfile: 'Lihat profil',
    aboutUsEyebrow: 'Tentang kami',
    registrationLabel: 'Pendaftaran',
    membershipsLabel: 'Keahlian',
    credentialsLabel: 'Kelayakan',
    bookWithName: (name) => `Tempah dengan ${name}`,
    backToTheTeam: 'Kembali ke pasukan',
    seeNameInCheras: (name) => `Jumpa ${name} di Cheras.`,
    ctaBandPractitionerBody: 'Kiropraktik Gonstead bersebelahan Sunway Velocity. Buka tujuh hari.',
    ctaBandPhysiotherapistBody: 'Fisioterapi bersebelahan Sunway Velocity. Buka tujuh hari.',
    aboutBreadcrumbLabel: 'Tentang Kami',
    fromOurPatientsInCheras: 'Daripada pesakit kami di Cheras',
    whatPeopleSayAfterBeingSeenHere: 'Apa yang mereka kata selepas datang ke sini',
    writeAReview: 'Tulis ulasan',
    readMoreReviews: 'Baca lagi',
    googleReviewsSuffix: 'ulasan',
    isThisRightForYou: 'Adakah ini sesuai untuk anda?',
    notSureIfIsRightForYou: (name) =>
      `Tidak pasti sama ada ${name.toLowerCase().replace('gonstead', 'Gonstead')} sesuai untuk anda?`,
    notSureIfWeCanHelpWith: (condition) =>
      `Tidak pasti sama ada kami boleh bantu dengan ${condition.replace(/^jagaan\s+/i, '').toLowerCase()}?`,
    tickAnythingBody:
      'Tandakan mana-mana yang kedengaran seperti anda. Kami akan semak jawapan anda dengan jujur dan beritahu di mana patut bermula, walaupun jawapannya bukan di klinik kami.',
    selectConcernsAriaLabel: 'Pilih kebimbangan yang berkenaan dengan anda',
    askUsOnWhatsapp: 'Tanya kami di WhatsApp',
    opensWhatsappCaption:
      'Membuka WhatsApp dengan jawapan anda diisi. Tiada apa dihantar sehingga anda menekan hantar di sana.',
    qualifierGreeting: (name) =>
      `Hai Persistence Chiropractic, saya sedang mempertimbangkan ${name} di Cheras.`,
    qualifierAppliesToMe: 'Ini yang berkenaan dengan saya:',
    qualifierClosingQuestion: 'Bolehkah anda nasihatkan sama ada ia sesuai dan di mana untuk bermula?',
    readMore: 'Baca lagi',
    conditionsHubTitle: 'Simptom yang kami bantu',
    conditionsHubIntro: 'Jagaan kiropraktik dan fisioterapi di Cheras, Maluri, Kuala Lumpur.',
    servicesHubTitle: 'Kiropraktik dan fisioterapi di Cheras, Kuala Lumpur',
    servicesHubIntro:
      'Jagaan kiropraktik, fisioterapi dan pemulihan yang disasarkan di bawah satu bumbung di Cheras. Yang mana sesuai untuk anda bergantung kepada apa yang dijumpai semasa penilaian. Ramai pesakit akhirnya menjalani kedua-duanya, dan kami akan tunjukkan titik permulaan pada lawatan pertama anda.',
    whatWeDo: 'Apa yang kami lakukan',
    chiropracticPhysiotherapyRehab: 'Kiropraktik, fisioterapi dan pemulihan',
    chiropracticPhysioBody:
      'Kiropraktik menangani cara sendi bergerak. Fisioterapi membina kekuatan dan kawalan di sekelilingnya. Bahagian kedua itu biasanya yang mengelakkan masalah kembali enam bulan kemudian. Yang mana anda perlukan bergantung kepada apa yang dijumpai semasa penilaian.',
    notSureChiroOrPhysio: 'Tidak pasti sama ada anda perlukan kiropraktik atau fisioterapi?',
    tellUsWherePainIs:
      'Beritahu kami di mana kesakitan itu, berapa lama ia berlaku dan apa yang mencetuskannya. Kami akan tunjukkan pilihan yang betul sebelum anda menempah.',
    theMethodEyebrow: 'Kaedah',
    whatHappensDuringAssessment: 'Apa yang berlaku semasa penilaian',
    bookAGonsteadAssessment: 'Tempah penilaian Gonstead',
    bookAGonsteadAssessmentBody:
      'Kiropraktor berdaftar di Cheras, Maluri. Buka tujuh hari, bersebelahan Sunway Velocity.',
    patientPhotographsEyebrow: 'Gambar pesakit',
    whatAChangeInPostureCanLookLike: 'Bagaimana rupa perubahan postur',
    patientPhotographsCaption:
      'Digambar dari belakang di klinik kami di Cheras dan dikongsi dengan kebenaran mereka. Gambar dua orang, bukan ramalan untuk anda: setiap pasangan menunjukkan bagaimana seseorang berdiri di depan kamera pada dua hari berbeza, yang bukan sama seperti satu ukuran, dan postur berbeza dari seorang ke seorang serta dari satu lawatan ke lawatan seterusnya. Apa yang boleh kami beritahu sebelum menilai anda ialah apa yang akan kami perhatikan, bukan apa yang akan berubah.',
    beforeAfterPostureAlt:
      'Pandangan belakang pesakit yang sama dalam dua gambar di Persistence Chiropractic Care, Cheras, Kuala Lumpur, satu garis merah menegak pada setiap gambar menandakan kedudukan kepala dan tulang belakang',
    beforeAfterSpinalCurveAlt:
      'Pandangan belakang pesakit yang sama dalam dua gambar di Persistence Chiropractic Care, Cheras, Kuala Lumpur, satu garis putus-putus pada setiap gambar mengikuti lengkung tulang belakang dari leher ke bawah',
    bookNowBreadcrumbLabel: 'Tempah Sekarang',
    contactEyebrow: 'Hubungi Kami',
    contactAndDirections: 'Hubungi kami & arah tuju',
    contactIntro:
      'Bersebelahan Sunway Velocity dan Sunway Medical Centre, Cheras. Buka tujuh hari seminggu.',
    phoneLabel: 'Telefon',
    emailLabel: 'E-mel',
    whatsappAppointmentsNote:
      'Kami menerima temu janji melalui WhatsApp dan telefon, tujuh hari seminggu. Mesej kami kebimbangan utama anda dan kami akan sahkan masa yang sesuai.',
    findUsEyebrow: 'Lokasi kami',
    findUsHeading: 'Cara mencari kami',
    findUsIntro:
      'Kami di tingkat bawah Signature 2, di belakang Sunway Velocity Mall. Senang selepas kali pertama, jadi ini laluannya berserta gambar.',
    findUsPickRoute: 'Anda datang dari arah mana?',
    findUsPickRouteHint: 'Pilih satu dan kami bawa anda langkah demi langkah, berserta gambar.',
    stepCount: (n) => `${n} langkah`,
    seeTheSteps: 'Lihat langkah',
    stepLabel: (n) => `Langkah ${n}`,
    openInWaze: 'Buka dalam Waze',
    signageHeading: 'Rupa papan tanda kami',
    notSureWhereToStartPrefix: 'Tidak pasti nak mula dari mana? Lihat ',
    orThe: ' atau ',
    conditionsWeHelpWithLinkText: 'simptom yang kami bantu',
    notSureWhereToStartSuffix:
      ', atau mesej kami kebimbangan utama anda dan kami akan tunjukkan pilihan yang betul.',
    whatToExpectBreadcrumbLabel: 'Apa Yang Dijangka',
    whatToExpectEyebrow: 'Apa yang dijangka',
    whatHappensOnYourFirstVisit: 'Apa yang berlaku pada lawatan pertama anda',
    recoveryTakesTimeIntro:
      'Pemulihan mengambil masa. Mengetahui apa yang akan berlaku sebelum anda masuk menjadikan lawatan pertama jauh lebih mudah.',
    yourFirstVisitEyebrow: 'Lawatan pertama anda',
    theAssessmentComesFirst: 'Penilaian sentiasa dahulu',
    firstVisitAssessmentPrefix: 'Temu janji pertama anda mengikut ',
    gonsteadSixStepLinkText: 'penilaian enam langkah Gonstead',
    firstVisitAssessmentSuffix:
      ': sejarah kesihatan, visualisasi, penggunaan instrumen, palpasi, analisis X-ray, dan barulah pelarasan.',
    arriveEarlyNote:
      'Jika ini kali pertama anda ke sini, sila tiba 5 hingga 10 minit awal supaya ada masa untuk melengkapkan sebarang dokumen tanpa tergesa-gesa.',
    afterYourAdjustmentEyebrow: 'Selepas pelarasan anda',
    lookingAfterYourBackAfterwards: 'Menjaga belakang anda selepas itu',
    readyToBook: 'Bersedia untuk menempah?',
    readyToBookBody:
      'Kiropraktor berdaftar di Cheras, Maluri. Buka tujuh hari, bersebelahan Sunway Velocity.',
    firstVisitConsultationAlt:
      'Kiropraktor menilai leher pesakit semasa konsultasi pertama di Persistence Chiropractic Care, Cheras Kuala Lumpur',
    nervoscopeAlt:
      'Nervoscope digunakan untuk mengukur suhu kulit di kedua-dua belah tulang belakang di Persistence Chiropractic Care, Cheras Kuala Lumpur',
    pressBreadcrumbLabel: 'Media',
    pressEyebrow: 'Media',
    pressAndPublications: 'Media & penerbitan',
    pressIntro: 'Sebahagian daripada penerbitan dan surat berita yang memaparkan kami baru-baru ini.',
    behindTheCoveragePrefix:
      'Di sebalik liputan ini terdapat pasukan kecil kiropraktor berdaftar. Kenali ',
    thePractitionersLinkText: 'pengamal kami',
    orReadAbout: ' atau baca tentang ',
    theCareWeOfferLinkText: 'jagaan yang kami tawarkan di Cheras',
    partnerWithUsBreadcrumbLabel: 'Bekerjasama Dengan Kami',
    partnershipsEyebrow: 'Kerjasama',
    partnerWithUs: 'Bekerjasama dengan kami',
    partnerWithUsIntro:
      'Kami mengadakan sesi kesihatan korporat, saringan kesihatan dan kerjasama jenama dari klinik kami di Cheras, Maluri. Jika organisasi anda ingin bekerjasama, beritahu kami sedikit maklumat dan kami akan hubungi anda melalui WhatsApp.',
    whatWeDoTogether: 'Apa yang kami lakukan bersama',
    partnerReason1Title: 'Kesihatan korporat yang diingati',
    partnerReason1Body:
      'Ceramah dan bengkel praktikal tentang postur, ergonomik dan kesihatan pekerja pejabat, dijalankan di pejabat anda atau di klinik kami. Sesi praktikal yang benar-benar digunakan pasukan anda, bukan sekadar slaid.',
    partnerReason2Title: 'Saringan kesihatan dan gerai acara',
    partnerReason2Body:
      'Saringan tulang belakang dan penilaian postur untuk acara syarikat, pelancaran dan hari komuniti di seluruh Kuala Lumpur.',
    partnerReason3Title: 'Kerjasama jenama dan produk',
    partnerReason3Body:
      'Kami pernah bekerjasama dengan jenama dari Sunway Medical Centre Velocity hingga Shopee, Maxis dan Panasonic untuk aktivasi dan kandungan kesihatan.',
    talksScreeningsEventsEyebrow: 'Ceramah, saringan dan acara yang telah kami jalankan',
    partnersEyebrow: 'Rakan kongsi',
    organisationsWeWorkAlongside: 'Organisasi yang kami bekerjasama.',
    partnersIntro:
      'Dari Sunway Medical Centre Velocity yang bersebelahan hinggalah kepada jenama dan acara yang kami sokong di seluruh Kuala Lumpur.',
    weHaveAlsoWorkedWith: 'Kami juga pernah bekerjasama dengan',
    andManyMore: '…dan banyak lagi.',
    startAConversation: 'Mulakan perbualan',
    tellUsWhatYouHaveInMind: 'Beritahu kami apa yang anda fikirkan.',
    startAConversationIntro:
      'Beberapa soalan ringkas, kemudian ia membuka WhatsApp dengan jawapan anda sedia untuk dihantar. Tiada borang untuk dikejar, tiada perlu menunggu e-mel.',
    prefersToJustMessageUs: 'Lebih suka terus mesej kami?',
    prefersToJustMessageUsBody:
      'Hubungi klinik terus melalui WhatsApp atau telefon. Kami sedia berbincang tentang bagaimana rupa kerjasama ini nanti.',
    partnerEnquiryGreeting: 'Hai Persistence Chiropractic, saya ingin meneroka kerjasama.',
    yourName: 'Nama anda',
    organisationLabel: 'Organisasi',
    whatAreYouInterestedIn: 'Apa yang anda minati?',
    interestTalkOrWorkshop: 'Ceramah atau bengkel kesihatan korporat',
    interestScreeningOrBooth: 'Saringan kesihatan atau gerai acara',
    interestCollaboration: 'Kerjasama produk atau jenama',
    interestReferralPartnership: 'Kerjasama rujukan',
    interestSomethingElse: 'Sesuatu yang lain',
    roughlyHowManyPeople: 'Anggaran berapa ramai orang?',
    optionalLabel: 'pilihan',
    preferNotToSay: 'Lebih suka tidak nyatakan',
    sizeUnder20: 'Bawah 20',
    size20To50: '20 hingga 50',
    size50To200: '50 hingga 200',
    size200Plus: '200+',
    anythingElseWeShouldKnow: 'Ada apa-apa lagi yang kami perlu tahu?',
    sendThisOnWhatsapp: 'Hantar ini melalui WhatsApp',
    partnerEnquiryOpensWhatsappCaption:
      'Membuka WhatsApp dengan jawapan anda sudah diisi. Tiada apa dihantar sehingga anda tekan hantar di sana.',
    nameFieldPrefix: 'Nama',
    organisationFieldPrefix: 'Organisasi',
    interestedInFieldPrefix: 'Berminat dengan',
    approxPeopleFieldPrefix: 'Anggaran bilangan orang',
    notesFieldPrefix: 'Nota',
    aboutHubTitle: 'Kiropraktor kami di Cheras, Maluri',
    aboutHubIntro:
      'Tiga kiropraktor berdaftar mengamalkan kaedah Gonstead. Kami semua dilatih untuk mencari satu segmen yang menyebabkan kesakitan anda, berbanding melaras semuanya sambil berharap.',
    aboutPartnersIntro:
      'Dari Sunway Medical Centre Velocity yang bersebelahan hinggalah jenama seperti Shopee, Maxis dan Panasonic, kami mengadakan ceramah kesihatan, saringan dan kerjasama di seluruh Kuala Lumpur.',
    seeOurPartnersLinkText: 'Lihat rakan kongsi kami & bekerjasama dengan kami',
    wantToKnowWhichOfUsToSee: 'Mahu tahu siapa yang patut anda jumpa?',
    wantToKnowWhichOfUsToSeeBody:
      'Beritahu kami kebimbangan utama anda dan kami akan padankan anda dengan pengamal yang sesuai sebelum anda menempah.',
    homeHeroEyebrow: 'Kiropraktik & fisioterapi Gonstead · Cheras, Maluri',
    homeH1: 'Kiropraktor dan Ahli Fisioterapi di Cheras',
    homeHeroLead:
      'Kiropraktik dan Fisioterapi bebas dadah, secara tangan, di Cheras. Jagaan diperibadikan berdasarkan apa yang penilaian anda sebenarnya tunjukkan.',
    homeAssessmentNote:
      'Lawatan pertama anda bermula dengan penilaian. Tiada apa dilaras sehingga kami telah memeriksa anda.',
    homeFactOpenSevenDays: 'Buka 7 hari seminggu',
    homeFactRegistered: 'Kiropraktor & Ahli Fisioterapi Berdaftar',
    homeFactWalkToHospital: '3 minit berjalan kaki ke Sunway Medical Centre Velocity',
    whyPersistenceEyebrow: 'Kenapa Persistence',
    meetTheTeamLinkText: 'Kenali pasukan kami',
    learnMore: 'Ketahui lebih lanjut',
    whereToStartEyebrow: 'Dari mana hendak mula',
    chiropracticOrPhysiotherapy: 'Kiropraktik atau Fisioterapi?',
    carePathsIntro:
      'Kiropraktik menangani cara sendi anda bergerak. Fisioterapi membina kekuatan di sekelilingnya. Kebanyakan pesakit hanya memerlukan salah satu daripada kedua-duanya, dan kami akan memberitahu yang mana pada lawatan pertama anda.',
    chiropracticCardTitle: 'Kiropraktik',
    chiropracticCardBody:
      'Kaedah Gonstead adalah pemeriksaan segmen demi segmen. Ia mencari sendi tertentu yang menyebabkan kesakitan anda, berbanding melaras keseluruhan tulang belakang sambil berharap.',
    howGonsteadWorks: 'Bagaimana Gonstead berfungsi',
    physiotherapyCardTitle: 'Fisioterapi',
    physiotherapyCardBody:
      'Jagaan secara tangan bersama kerja bebanan dan pemulihan yang menghalang kecederaan yang sama berulang. Apa yang kami tangani bergantung kepada apa yang anda perlukan untuk kembali kepadanya.',
    explorePhysiotherapy: 'Terokai Fisioterapi',
    patientPhotographsHomeIntro:
      'Dua daripada pesakit kami, digambar dari belakang pada dua hari berbeza. Garisan itu menandakan apa yang kami perhatikan semasa menilai postur: di mana kepala berada berbanding bahu, dan bagaimana tulang belakang berjalan dari leher ke bawah.',
    howChiropracticCareWorksLinkText: 'Bagaimana jagaan kiropraktik berfungsi',
    stillUnsurePrefix: 'Masih tidak pasti? ',
    messageUsOnWhatsappLinkText: 'Mesej kami di WhatsApp',
    stillUnsureSuffix:
      ' dan beritahu kami kebimbangan utama anda. Kami akan menasihatkan sama ada hendak mula dengan kiropraktik atau fisioterapi.',
    fromTheClinicEyebrow: 'Daripada klinik',
    spineNotesHeading: 'Nota tulang belakang, ditulis oleh kiropraktor kami.',
    allArticlesLinkText: 'Semua artikel',
    rightNextToSunwayVelocity: 'Bersebelahan Sunway Velocity, Cheras.',
    directionsAndContact: 'Arah tuju & hubungi kami',
    receptionAlt: 'Kaunter penerimaan di Persistence Chiropractic Care, Sunway Velocity, Cheras Kuala Lumpur',
    beforeYouBookEyebrow: 'Sebelum anda menempah',
    heroSlideSpineModelAlt:
      'Kiropraktor menerangkan anatomi tulang belakang menggunakan model tulang belakang kepada pesakit di Persistence Chiropractic Care, Cheras, Kuala Lumpur',
    heroSlideXrayAlt:
      'Kiropraktor menerangkan X-ray tulang belakang kepada pesakit di Persistence Chiropractic Care, Cheras, Kuala Lumpur',
    heroSlideLightboxAlt:
      'Kiropraktor menunjukkan dapatan pada kotak cahaya X-ray tulang belakang di Cheras, Maluri, Kuala Lumpur',
    heroSlideNervoscopeAlt:
      'Kiropraktor Gonstead menggunakan nervoscope di sepanjang tulang belakang pesakit semasa penilaian di Cheras, Kuala Lumpur',
    mainNavAriaLabel: 'Navigasi utama',
    reviewsAriaLabel: 'Ulasan',
    googleReviewsRailAriaLabel: 'Ulasan Google',
    previousReviewsAriaLabel: 'Ulasan sebelumnya',
    moreReviewsAriaLabel: 'Lebih banyak ulasan',
    accreditationsAriaLabel: 'Akreditasi',
    relatedConditionsAriaLabel: 'Simptom berkaitan',
  },
  blog: {
    crumb: 'Blog',
    indexTitle: 'Blog Kesihatan Tulang Belakang & Postur',
    indexDescription:
      'Artikel praktikal tentang sakit lutut, postur, kinesiology tape, yoga dan stres daripada klinik kiropraktik kami di Cheras, Kuala Lumpur.',
    indexSchemaDescription:
      'Artikel praktikal tentang sakit lutut, postur, yoga dan kesihatan tulang belakang daripada klinik kiropraktik di Cheras, Kuala Lumpur.',
    heroEyebrow: 'Dari klinik',
    heroTitle: 'Nota tulang belakang',
    heroIntro: 'Artikel tentang kesihatan tulang belakang, postur dan pemulihan, ditulis oleh klinik kami di Cheras.',
    empty: 'Artikel sedang disediakan.',
    latest: 'Terkini',
    moreReading: 'Bacaan lanjut',
    everyArticle: 'Semua artikel Bahasa Malaysia dari klinik',
    read: 'Baca',
    readArticle: 'Baca artikel',
    postEyebrow: 'Nota tulang belakang',
    updated: 'Dikemas kini',
    minRead: '{n} minit bacaan',
    moreFrom: 'Lagi daripada Nota tulang belakang',
    related: 'Berkaitan',
    readAbout: 'Baca tentang',
    allPosts: 'Semua artikel',
  },
  events: {
    hubTitle: 'Acara & Bengkel di Cheras, KL',
    hubDescription:
      'Acara akan datang dan lepas oleh Persistence Chiropractic di Cheras, KL: hari kesejahteraan komuniti, bengkel, ceramah kesihatan dan saringan tulang belakang di Kuala Lumpur.',
    hubHeading: 'Acara di Persistence Chiropractic',
    hubIntro:
      'Hari komuniti, bengkel dan ceramah kesihatan oleh kiropraktor kami, di klinik di Sunway Velocity, Cheras dan di sekitar Kuala Lumpur. Inilah acara yang akan datang dan yang pernah kami adakan.',
    upcomingEyebrow: 'Acara akan datang',
    upcomingHeading: 'Acara akan datang di klinik kami di Cheras',
    nothingScheduledBefore: 'Tiada acara dijadualkan buat masa ini. Kami umumkan acara baharu di',
    nothingScheduledAfter: 'terlebih dahulu.',
    pastEyebrow: 'Acara lepas',
    pastHeading: 'Ceramah, saringan dan hari komuniti yang pernah kami adakan',
    pastIntro:
      'Kebanyakannya di sekitar Kuala Lumpur, di pejabat, gim, kelab sukan dan badan kebajikan yang menjemput kami. Mahu satu di tempat kerja anda?',
    pastPartnerLink: 'Lihat cara kami bekerjasama dengan syarikat',
    registerNow: 'Daftar sekarang',
    eventDetails: 'Butiran acara',
    askOnWhatsapp: 'Tanya kami di WhatsApp',
    hubCtaHeading: 'Ada soalan tentang acara?',
    ctaBody: 'Hantar mesej kepada kami di WhatsApp dan kaunter hadapan akan membalas anda.',
    detailsEyebrow: 'Butiran acara',
    atAGlance: (name) => `${name} secara ringkas`,
    factDate: 'Tarikh',
    factTime: 'Masa',
    factPlace: 'Tempat',
    howToFindUs: 'Cara ke klinik',
    admission: (label) => `Yuran, ${label.toLowerCase()}`,
    timeSlot: (time) => `Masa: ${time}`,
    agendaEyebrow: 'Atur cara',
    agendaHeading: 'Perjalanan petang itu',
    tookPlace: (date) => `Acara ini telah berlangsung pada ${date}. Terima kasih kepada semua yang hadir.`,
    howToRegister: (name) => `Cara mendaftar untuk ${name}`,
    registerFor: (name) => `Daftar untuk ${name}`,
    endedHeading: (name) => `${name} telah tamat`,
    endedBody: 'Pendaftaran telah ditutup. Lihat acara seterusnya di halaman acara kami.',
    allEvents: 'Semua acara, akan datang dan lepas',
    questionsAbout: (name) => `Ada soalan tentang ${name}?`,
  },
}

export default ms
