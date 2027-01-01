/**
 * Malay translation of the clinic-wide FAQs and aftercare content that renders on
 * /what-to-expect, plus `homeFaqs` for the homepage. Same content, same claim discipline as
 * `lib/faqs.ts`.
 */
import { addressOneLine } from './clinic.ts'
import type { Faq } from './faqs'

export const clinicFaqsMs: Faq[] = [
  {
    q: 'Adakah Kiropraktik & Fisioterapi sesuai untuk semua peringkat umur?',
    a: 'Kami melayani pesakit semua peringkat umur, dari bayi hingga warga emas, termasuk remaja dan wanita hamil. Pesakit termuda kami berusia 4 bulan dan yang tertua 96 tahun. Kesesuaian masih bergantung kepada individu, dan sesetengah keadaan tidak sesuai untuk pelarasan, jadi penilaian sentiasa dilakukan sebelum sebarang pelarasan. Jika kiropraktor anda merasakan penyedia kesihatan lain lebih sesuai membantu anda, anda akan dirujuk dengan sewajarnya.',
  },
  {
    q: 'Apakah manfaat mendapatkan pelarasan kiropraktik?',
    a: 'Pelarasan bertujuan memperbaiki cara sendi yang terhad bergerak, dan pesakit sering melaporkan kurang rasa tidak selesa dan pergerakan yang lebih mudah selepasnya. Berapa banyak yang berubah, dan seberapa cepat, berbeza mengikut individu dan bergantung kepada punca masalah itu sendiri. Kiropraktor anda akan memberitahu apa yang realistik untuk kes anda selepas menilai anda, berbanding menjanjikan hasil tertentu terlebih dahulu.',
  },
  {
    q: 'Berapa lama satu sesi susulan mengambil masa?',
    a: 'Kebanyakan lawatan susulan Kiropraktik mengambil masa sekitar 15-30 minit, manakala sesi susulan Fisioterapi mengambil masa sekitar 45-60 minit. Ia sangat bergantung kepada keadaan semasa pesakit, jadi rancang masa anda dengan baik untuk mengelakkan kekecewaan.',
  },
  {
    q: 'Berapa banyak sesi yang saya perlukan?',
    a: 'Tiada bilangan sesi tertentu untuk setiap individu, dan kami tidak akan memberikan satu angka pada lawatan pertama. Ia sangat bergantung kepada keadaan semasa pesakit, tempoh pemulihan dan matlamat peribadi. Faktor seperti gaya hidup, postur duduk dan ergonomik meja kerja turut menyumbang kepada pemulihan anda. Oleh itu, pesakit mungkin dijangka kembali untuk lebih daripada 1 sesi. Ini kerana selepas beberapa pelarasan pertama, memori otot anda cenderung mengembalikan badan anda kepada corak lama berbanding mencipta corak baharu. Pelarasan berulang akan membantu badan anda mempelajari corak pergerakan baharu sehingga ia dapat menggantikan yang lama. Kelegaan jangka pendek boleh berlaku dengan cepat, tetapi mengubah postur, keupayaan pergerakan tulang belakang dan kesihatan otot mengambil masa, malah berbulan-bulan.',
  },
  {
    q: 'Perlukah saya Fisioterapi jika kesakitan saya tidak teruk?',
    a: 'Fisioterapi bukan hanya untuk kecederaan yang teruk. Menilai masalah lebih awal selalunya bermakna ia lebih mudah diuruskan sebelum menjadi kronik atau berulang, dan pemulihan cenderung lebih lancar.',
  },
  {
    q: 'Adakah Fisioterapi menyakitkan?',
    a: 'Fisioterapi tidak sepatutnya menyebabkan kesakitan yang keterlaluan. Sedikit rasa tidak selesa mungkin berlaku semasa penilaian atau senaman, tetapi kerja sentiasa diselaraskan mengikut toleransi dan keselesaan anda.',
  },
  {
    q: 'Perlukah saya Fisioterapi selepas jagaan Kiropraktik?',
    a: 'Jagaan kiropraktik bertujuan memulihkan pergerakan sendi dan meredakan rasa tidak selesa, manakala Fisioterapi menumpukan pada menguatkan otot dan memperbaiki kawalan pergerakan. Bagi ramai pesakit, kedua-dua pendekatan berfungsi dengan baik bersama, dan pengamal anda akan menasihatkan sama ada kedua-duanya sesuai untuk anda.',
  },
  {
    q: 'Bolehkah saya terus ke gim atau bersukan semasa menjalani jagaan?',
    a: 'Dalam kebanyakan kes, boleh. Walau bagaimanapun, pengubahsuaian mungkin diperlukan. Pengamal kami membimbing pesakit tentang bebanan yang selamat, peningkatan senaman, dan strategi kembali bersukan.',
  },
  {
    q: 'Apa yang perlu saya pakai untuk sesi saya?',
    a: 'Kami menggalakkan pesakit memakai pakaian yang tidak menyekat, selesa dan mudah untuk bergerak. Contohnya pakaian longgar, seluar pendek, seluar yoga, atau legging adalah pilihan yang paling sesuai.',
  },
  {
    q: 'Bolehkah saya meminta kiropraktor tertentu?',
    a: 'Boleh, dan lebih mudah diaturkan jika anda menyatakannya semasa menempah berbanding pada hari tersebut. Sesetengah pesakit mempunyai pilihan tentang siapa yang melihat mereka, dan meminta seorang wanita adalah antara yang paling kerap. Hantarkan mesej kepada kami dengan hari yang sesuai untuk anda dan kami akan memberitahu dengan jujur siapa yang ada ruang. Jika orang yang anda minta tiada masa yang anda boleh hadir, kami akan memberitahu anda dan bukannya menukar anda kepada orang lain secara senyap.',
  },
  {
    q: 'Bolehkah saya membawa seseorang masuk ke bilik bersama saya?',
    a: 'Boleh. Pasangan, ibu bapa atau rakan, sesiapa sahaja yang membuatkan anda berasa lebih tenang. Anda tidak perlu memberikan sebarang sebab, dan ia tidak mengubah cara penilaian dijalankan. Beritahu kami semasa anda tiba supaya kami boleh menyediakan kerusi tambahan di dalam bilik.',
  },
]

export const homeFaqsMs: Faq[] = [
  {
    q: 'Di mana klinik kiropraktik anda di Cheras?',
    a: `Kami di ${addressOneLine}, di tingkat bawah. Ini kawasan Cheras berdekatan Maluri, bersebelahan Sunway Velocity Mall dan 3 minit berjalan kaki dari Sunway Medical Centre Velocity.`,
  },
  {
    q: 'Bagaimana hendak ke sana dari stesen Maluri, dan di mana tempat letak kereta?',
    a: 'Dari stesen LRT atau MRT Maluri, ikut papan tanda melalui Maluri Link Bridge ke Sunway Velocity Mall. Jaraknya dekat sahaja. Dari mall, ikut laluan bergambar di halaman Lokasi Kami. Jika memandu, masuk ke tempat letak kereta Signature 2 melalui Entry E atau Entry F dan naik lif ke tingkat G.',
  },
  {
    q: 'Apa yang perlu saya jangkakan semasa lawatan pertama saya?',
    a: 'Lawatan pertama anda akan merangkumi semakan sejarah kesihatan dan simptom yang lengkap, diikuti dengan penilaian fizikal seperti postur, pergerakan, julat pergerakan, dan ujian sendi/otot (serta pemeriksaan tulang belakang apabila relevan). Pengamal anda kemudiannya akan menerangkan apa yang berlaku, berkongsi diagnosis kerja, dan menggariskan pelan jagaan serta jadual masa yang diperibadikan. Lawatan pertama mengambil masa sekitar 30 hingga 60 minit; lawatan susulan pula 20 hingga 45 minit bergantung kepada kes. Bawa sebarang laporan, imbasan atau keputusan MRI/X-ray terdahulu jika ada. Jika anda tidak pasti sama ada hendak mulakan dengan kiropraktik atau fisioterapi, mesej kami kebimbangan utama anda dan kami akan menasihatkan anda.',
  },
  {
    q: 'Perlukah saya X-Ray sebelum memulakan jagaan kiropraktik saya?',
    a: 'X-Ray memberikan kami gambaran yang lebih jelas tentang apa yang sebenarnya berlaku pada tulang belakang anda: bagaimana setiap segmen berada, bagaimana rupa cakera dan sendi, dan sama ada terdapat sesuatu yang akan mengubah pelan. Perincian itu yang membolehkan penilaian Gonstead menjadi spesifik tentang segmen yang terlibat berbanding bekerja secara umum. Ia tidak wajib untuk semua orang, dan ia dielakkan untuk wanita hamil dan kanak-kanak melainkan terdapat sebab yang jelas. Jika anda tidak pasti, mesej kami sebelum lawatan anda dan kami akan bincangkannya.',
  },
  {
    q: 'Adakah pelarasan kiropraktik menyakitkan?',
    a: 'Kebanyakan pesakit mendapati pelarasan selesa. Anda mungkin mendengar atau merasakan bunyi "krek", dan sedikit rasa tidak selesa adalah lazim, terutamanya di sekitar kecederaan baru-baru ini. Anda tidak sepatutnya berasa kesakitan yang teruk, dan jika anda berasa sedemikian, beritahu kiropraktor anda dengan segera supaya teknik itu boleh diselaraskan.',
  },
]

export const aftercareIntroMs =
  'Jagaan kiropraktik menyokong pemulihan semula jadi badan anda, dan apa yang anda lakukan antara lawatan turut penting. Rasa pedih selepas pelarasan terkini adalah lazim dan reda apabila tisu anda menyesuaikan diri. Beritahu kami bagaimana perasaan anda pada setiap lawatan, sama ada lebih baik atau lebih teruk.'

export const aftercareMs = [
  {
    heading: 'Berjalan / Pergerakan',
    body: 'Lakukan sedikit pergerakan ringan atau berjalan perlahan untuk merangsang aliran darah anda. Pergerakan adalah kunci! Cuba elakkan sebarang pergerakan yang boleh menyebabkan rasa tidak selesa. Senaman yang kuat juga harus dielakkan sekurang-kurangnya 2-3 hari selepas pelarasan anda.',
  },
  {
    heading: 'Penghidratan',
    body: 'Minum banyak air. Mengekalkan hidrasi yang baik menyokong pemulihan dan boleh membantu dengan rasa pedih yang dialami sesetengah pesakit selepas pelarasan.',
  },
  {
    heading: 'Tidur dan duduk',
    body: 'Pilih tilam dan bantal yang menyokong dan mengekalkan tulang belakang anda pada kedudukan neutral, dan tidur secara telentang atau mengiring berbanding tiarap. Semasa duduk, kekalkan pinggul anda ke belakang kerusi dengan sokongan lumbar, dan bangun untuk regangan setiap 30 minit.',
  },
  {
    heading: 'Ais',
    body: 'Sapukan ais yang dibalut kain selama 3 pusingan 5 minit, dengan rehat 5 minit di antaranya. Ini membantu meredakan kesakitan dan bengkak. Elakkan haba pada sendi yang baru teriritasi, dan semak dengan kiropraktor anda jika anda tidak pasti.',
  },
] as const
