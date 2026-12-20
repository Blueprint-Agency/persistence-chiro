/**
 * Malay edition of the dated events in lib/events.ts `scheduledEvents`. Same type, same slug,
 * and the same dates, prices, registration link and images as the English record
 * (content.test.ts checks this). Added 2026-12-10. UNREVIEWED FIRST DRAFT, like the other ms
 * copy: no "rawatan"/"merawat".
 *
 * Vocabulary follows the ms dictionary: "pakej" for a bundle, "saringan" for a screening,
 * "kiropraktor" for a chiropractor.
 */
import type { ScheduledEvent } from './events.ts'

export const scheduledEventsMs: readonly ScheduledEvent[] = [
  {
    slug: 'community-wellness-day-2026',
    name: 'Hari Kesejahteraan Komuniti',
    headline: 'Hari Kesejahteraan Komuniti Krismas',
    metaTitle: 'Hari Kesejahteraan Krismas, Cheras',
    metaDescription:
      'Ahad 20 Dis 2026, 1 hingga 4 petang di Sunway Velocity: bengkel bom mandian atau garam mandian Krismas, saringan tulang belakang percuma dan cabutan bertuah.',
    theme: 'Krismas 2026',
    startDate: '2026-12-20T13:00:00+08:00',
    endDate: '2026-12-20T16:00:00+08:00',
    dateLabel: 'Ahad, 20 Disember 2026',
    timeLabel: '1 petang hingga 4 petang',
    intro:
      'Hari Kesejahteraan Komuniti ialah petang Krismas di klinik kami di Sunway Velocity, Cheras, pada Ahad 20 Disember 2026 dari 1 petang hingga 4 petang. Buat bom mandian atau rendaman garam laut untuk dibawa pulang, dapatkan saringan tulang belakang percuma dan kumpul setem untuk cabutan bertuah. Cenderamata percuma disediakan, dan kanak-kanak dialu-alukan.',
    summary:
      'Petang Krismas di klinik: bengkel bom mandian atau garam mandian, saringan tulang belakang percuma dan cabutan bertuah untuk baucar RM100. Kanak-kanak dialu-alukan.',
    registrationUrl: 'https://forms.gle/fzZRLEMHmT5qphMx6',
    admission: [
      { label: 'Pesakit sedia ada', priceRM: 10, note: 'setiap bengkel, tertakluk kepada terma dan syarat' },
      { label: 'Peserta lain', priceRM: 30, note: 'setiap bengkel' },
    ],
    extraFacts: [
      { label: 'Bengkel', value: 'Pilih satu. Bayar dua kali untuk menyertai kedua-duanya.' },
      { label: 'Cenderamata', value: 'Termasuk cenderamata percuma.' },
      { label: 'Kanak-kanak', value: 'Dialu-alukan. Kanak-kanak yang menyertai bengkel membayar yuran yang sama.' },
      {
        label: 'Cabutan bertuah',
        value:
          'Baucar Persistence Chiropractic bernilai RM100, dicabut pada hari itu. Setem anda juga dikira untuk cabutan utama kerusi ANEW bernilai RM1,200 di acara komuniti ketiga kami.',
      },
      { label: 'Rakan jenama', value: 'Young Living' },
    ],
    poster: {
      src: '/img/community-wellness-day-2026.webp',
      width: 800,
      height: 1000,
      alt: 'Poster Hari Kesejahteraan Komuniti: Ahad 20 Disember 2026, 1 petang hingga 4 petang di Persistence Chiropractic Care, Sunway Velocity, Cheras. Bengkel bom mandian dan garam mandian, saringan tulang belakang percuma dan cabutan bertuah, bersama Young Living.',
    },
    ogImage: {
      src: '/img/og-community-wellness-day-2026.jpg',
      alt: 'Hari Kesejahteraan Komuniti di Persistence Chiropractic Care, Sunway Velocity, Cheras, Kuala Lumpur',
    },
    photos: [
      {
        src: '/img/events/event-wellness-day-bath-bomb-group.webp',
        width: 1600,
        height: 900,
        alt: 'Peserta bengkel bom mandian Krismas menunjukkan bom mandian buatan sendiri di Persistence Chiropractic Care, Sunway Velocity, Cheras',
      },
      {
        src: '/img/events/event-wellness-day-bath-bomb-table.webp',
        width: 1120,
        height: 1400,
        alt: 'Peserta bengkel di sekeliling meja dengan bom mandian berikat reben di klinik Persistence di Cheras, Kuala Lumpur',
      },
    ],
    sections: [
      {
        heading: 'Bengkel 1: Campurkan rendaman garam laut untuk dibawa pulang kepada keluarga',
        time: '1:15 hingga 2:15 petang',
        body: 'Di bengkel garam mandian, anda mencampurkan garam laut dengan minyak pati menjadi rendaman yang boleh digunakan seisi keluarga sepanjang cuti Krismas, di dalam tab mandi atau untuk merendam kaki.',
        points: [
          {
            title: 'Relaksasi',
            body: 'Nikmati mandian atau rendaman kaki yang suam dan berbau lembut untuk berehat selepas seharian membeli-belah dan berkunjung pada musim Krismas.',
          },
          {
            title: 'Ritual pembersihan peribadi',
            body: 'Pilih bau yang anda kaitkan dengan ketenangan atau perlindungan, dan luangkan sedikit masa untuk menetapkan niat.',
          },
          {
            title: 'Kulit terasa lebih lembut',
            body: 'Sesetengah tetamu berkata kulit mereka terasa lebih lembut selepas berendam.',
          },
        ],
      },
      {
        heading: 'Bengkel 2: Buat bom mandian Krismas dengan minyak pati',
        time: '2:50 hingga 3:50 petang',
        body: 'Di bengkel bom mandian, anda membuat bom mandian sendiri yang diharumkan dengan minyak pati daripada rakan jenama kami, Young Living. Simpan untuk mandian anda sendiri atau berikan sebagai hadiah Krismas buatan tangan.',
        points: [
          {
            title: 'Rendaman yang harum',
            body: 'Apabila bom mandian berbuih dan larut dalam air suam, haruman minyak pati akan terbebas.',
          },
          {
            title: 'Masa untuk berehat',
            body: 'Buih yang lembut dan bau yang anda suka boleh menjadikan mandian biasa terasa istimewa, sesuatu yang dihargai dalam bulan Disember yang sibuk.',
          },
          {
            title: 'Hadiah buatan tangan',
            body: 'Bawa pulang untuk dinikmati sendiri, atau balut sebagai hadiah untuk orang tersayang pada Krismas ini.',
          },
        ],
      },
      {
        heading: 'Dapatkan saringan tulang belakang percuma bersama kami',
        body: 'Jika anda belum pernah berjumpa kiropraktor, ini cara mudah untuk bermula. Salah seorang kiropraktor kami akan melihat tulang belakang dan postur anda secara ringkas dan memberitahu apa yang mereka perhatikan. Saringan bukan lawatan pertama yang penuh, jadi jika ada yang perlu diperiksa dengan lebih teliti, kami akan terangkan apa yang dilakukan dalam penilaian pertama dan anda boleh membuat keputusan pada masa anda sendiri.',
        image: {
          src: '/img/consultation-assessment.webp',
          width: 1100,
          height: 1400,
          alt: 'Kiropraktor Persistence memeriksa tulang belakang dan postur pesakit di klinik di Sunway Velocity, Cheras',
        },
        links: [
          { href: '/what-to-expect', label: 'Apa yang berlaku pada lawatan pertama' },
          { href: '/about', label: 'Kenali kiropraktor kami' },
        ],
      },
      {
        heading: 'Cara cabutan bertuah berfungsi',
        body: 'Kumpul satu setem di setiap satu daripada empat pusat semakan sepanjang petang itu. Lengkapkan keempat-empatnya dan anda layak menyertai cabutan bertuah pada hari itu untuk baucar Persistence Chiropractic bernilai RM100. Beli mana-mana pakej kami pada hari itu dan anda akan mendapat kad pusat semakan berganda, jadi peluang anda menjadi dua kali ganda. Simpan kad anda selepas acara: setem daripada acara ini dan dua acara seterusnya dikira untuk cabutan utama di acara ketiga, dengan hadiah kerusi ANEW bernilai RM1,200.',
        image: {
          src: '/img/lucky-draw-anew-chair.webp',
          width: 1168,
          height: 876,
          alt: 'Tiga kerusi ergonomik ANEW berwarna putih, hitam dan kelabu di atas pentas cabutan bertuah Krismas, hadiah utama di Persistence Chiropractic Care',
        },
        links: [{ href: '/offers', label: 'Lihat pakej kami' }],
      },
    ],
    steps: [
      'Isi borang pendaftaran supaya kami tahu anda akan datang.',
      'Datang ke klinik di Signature 2, Sunway Velocity pada Ahad 20 Disember. Acara berlangsung dari 1 petang hingga 4 petang.',
      'Pilih Bengkel 1 (rendaman garam laut, 1:15 hingga 2:15 petang) atau Bengkel 2 (bom mandian, 2:50 hingga 3:50 petang). Setiap bengkel berharga RM10 untuk pesakit sedia ada (tertakluk kepada terma dan syarat) dan RM30 untuk peserta lain, termasuk kanak-kanak. Bayar dua kali untuk menyertai kedua-duanya.',
    ],
    agenda: [
      {
        time: '1 hingga 4 petang',
        title: 'Saringan tulang belakang percuma',
        note: 'Boleh dibuat bila-bila masa sepanjang petang.',
      },
      { time: '1:15 hingga 2:15 petang', title: 'Bengkel 1: Rendaman garam laut' },
      { time: '2:50 hingga 3:50 petang', title: 'Bengkel 2: Bom mandian' },
    ],
  },
]
