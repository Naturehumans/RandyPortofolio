/**
 * ============================================================
 * SUMBER TUNGGAL KONTEN — ubah semua teks di sini, bukan di UI.
 * Data proyek tinggal terpisah di src/data/projects.js.
 * Profil: Randy Frederick Leonardy — Software Engineer & AI/IoT Developer
 * Bahasa: Nuansa profesional-organik, berakar dari pemahaman mendalam.
 * ============================================================
 */

export const site = {
  name: 'Randy Frederick Leonardy',
  role: 'Software Engineer · AI & IoT Developer',
  location: 'Jakarta, Indonesia',
  email: 'randy021104@gmail.com',
  cvPath: '/cv/cv-randy-frederick-leonardy.pdf',
  tagline: 'Menghubungkan kecerdasan buatan, visi komputer, IoT, dan arsitektur web modern untuk memecahkan tantangan operasional nyata.',
}

/** Tautan tulis email lewat Gmail (buka di tab baru, tanpa perlu aplikasi mail). */
export const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}`

export const navLinks = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Proyek', href: '#proyek' },
  { label: 'Perjalanan', href: '#perjalanan' },
  { label: 'Keahlian', href: '#keahlian' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Kontak', href: '#kontak' },
]

export const hero = {
  title: 'Tumbuh dari akar masalah.',
  statement:
    'Saya Randy Frederick Leonardy — mahasiswa Teknik Informatika & pengembang AI/IoT. Berfokus pada perancangan sistem edge cerdas, visi komputer, dan dashboard spasial interaktif yang memberikan dampak nyata di lapangan.',
  primaryCta: { label: 'Lihat Proyek', href: '#proyek' },
  secondaryCta: { label: 'Hubungi Saya', href: '#kontak' },
  image: {
    src: '/images/hero/hero-bg.webp',
    alt: 'Latar siluet hutan hujan tropis saat fajar (placeholder)',
    width: 1600,
    height: 1200,
  },
  portrait: {
    src: '/images/about/profile.webp',
    alt: 'Potret Randy Frederick Leonardy',
    width: 520,
    height: 650,
  },
}

export const about = {
  statement:
    'Menghubungkan kecerdasan buatan, komputasi edge, dan antarmuka interaktif untuk menyelesaikan tantangan operasional di lapangan.',
  paragraphs: [
    'Saya adalah mahasiswa Teknik Informatika (semester 7, IPK 3.91/4.00) di Universitas Bunda Mulia dengan ketertarikan mendalam pada Artificial Intelligence, Computer Vision, IoT, dan Full-Stack Engineering.',
    'Berpengalaman merancang sistem pelacakan kontainer real-time berbasis GNSS-RTK dan OCR ISO 6346, hingga membangun dashboard interaktif spasial untuk digitalisasi inventaris fasilitas dan pergudangan. Cara kerja saya berakar pada pemahaman masalah secara menyeluruh di lapangan sebelum merancang arsitektur sistem.',
  ],
  principles: [
    {
      title: 'Akar masalah di lapangan',
      body: 'Dari kalibrasi sensor edge hingga kemudahan antarmuka pengguna, solusi terbaik lahir dari pemahaman utuh atas tantangan riil di lapangan.',
    },
    {
      title: 'Presisi & terukur',
      body: 'Setiap keputusan teknis dan model dievaluasi dengan metrik yang jelas, akurat, dan dapat direproduksi.',
    },
    {
      title: 'Arsitektur andal & adaptif',
      body: 'Membangun pipeline offline-first yang andal di edge dan sistem web yang responsif, cepat, serta aman.',
    },
  ],
  portrait: {
    src: '/images/about/profile.webp',
    alt: 'Potret Randy Frederick Leonardy',
    width: 520,
    height: 650,
  },
}

export const timeline = [
  {
    period: '2022',
    role: 'Admin dan Pengelola Alur Teknis',
    org: 'Retail E-Commerce Otomotif',
    summary:
      'Mengawali langkah profesional dengan mengelola operasional e-commerce, sistem katalog produk, dan otomasi komunikasi pelanggan. Mengasah ketelitian dalam pencatatan transaksi keuangan serta penyelesaian kendala teknis harian.',
  },
  {
    period: '2023',
    role: 'Mahasiswa Teknik Informatika',
    org: 'Universitas Bunda Mulia',
    summary:
      'Memulai studi sarjana dengan fokus utama pada rekayasa perangkat lunak, sistem cerdas, dan visi komputer. Membangun fondasi algoritma yang kokoh serta menjaga konsistensi akademik dengan capaian IPK 3.91.',
  },
  {
    period: '2023 - 2024',
    role: 'Pengembang Mobile dan Web',
    org: 'Riset Solusi Digital',
    summary:
      'Merancang aplikasi mobile manajemen gym berbasis Flutter dan Firebase dengan sinkronisasi data instan. Mendalami arsitektur cloud, keamanan otentikasi pengguna, dan integrasi antarmuka yang responsif.',
  },
  {
    period: '2024',
    role: 'Pengembang Pembelajaran Mesin',
    org: 'Riset Model Cerdas',
    summary:
      'Membangun model pemrosesan bahasa alami untuk klasifikasi sentimen opini publik skala besar menggunakan Logistic Regression. Melakukan rekayasa fitur linguistik dan pembersihan data terstruktur demi memastikan prediksi akurat.',
  },
  {
    period: '2025',
    role: 'Visual Creator dan Kontributor AI',
    org: 'Adobe Stock',
    summary:
      'Menganalisis tren visual industri kreatif global dan memproduksi aset visual resolusi tinggi dengan kecerdasan buatan generatif. Mengoptimalkan performa konten melalui riset kata kunci dan metadata strategis.',
  },
  {
    period: '2025 - 2026',
    role: 'Pengembang Web dan Komputasi Spasial',
    org: 'Proyek Solusi Cerdas',
    summary:
      'Mengembangkan antarmuka interaksi video Simplicity serta mendalami kanvas interaktif React-Konva. Menerapkan algoritma Ray-Casting untuk deteksi poligon ruangan otomatis yang menjadi cikal bakal digitalisasi denah fasilitas.',
  },
  {
    period: '2026',
    role: 'Artificial Intelligence Intern',
    org: 'Perusahaan Logistik Maritim Terkemuka',
    summary:
      'Mengembangkan sistem pelacakan kontainer real-time berbasis sensor GNSS-RTK akurasi sentimeter dan OCR ISO 6346 otomatis. Membangun pipeline edge offline-first Python serta SQLite, merakit dashboard denah aset interaktif, dan menerapkan Lean Six Sigma untuk efisiensi bahan bakar alat berat.',
  },
  {
    period: 'Masa Depan',
    role: 'Next Opportunity',
    org: 'Siap Bertumbuh Bersama',
    summary:
      'Sulur perjalanan ini terus merambat membuka dahan baru. Terbuka penuh untuk peluang kerja sama, rekayasa kecerdasan buatan, komputasi edge, maupun arsitektur perangkat lunak skala besar.',
    isNextOpportunity: true,
  },
]

export const skills = [
  { name: 'AI & Computer Vision', level: 93, note: 'OpenCV, EasyOCR, deteksi serial ISO 6346, dan inferensi AI' },
  { name: 'IoT & Edge Computing', level: 89, note: 'GNSS-RTK u-blox, XBee, UTM 2D rotation, SQLite edge' },
  { name: 'Full-Stack Web Development', level: 91, note: 'React, React-Konva, HTML5 Canvas, Tailwind CSS, REST API' },
  { name: 'Backend & Database Systems', level: 88, note: 'FastAPI asinkron, Python, PostgreSQL, Docker, JWT & RBAC' },
  { name: 'Mobile Development', level: 83, note: 'Flutter, Firebase Auth, Firestore real-time data sync' },
  { name: 'Machine Learning & Data Analysis', level: 86, note: 'Scikit-Learn, NLP, Logistic Regression, Lean Six Sigma' },
]

export const gallery = [
  {
    src: '/images/gallery/gallery-polygon-canvas.webp',
    alt: 'Simulasi kanvas: susunan kotak kontainer oranye di dalam poligon kuning miring pada grid koordinat',
    width: 900,
    height: 900,
    aspect: 'aspect-square',
    fit: true,
    caption: 'Simulasi kanvas: kotak kontainer di dalam poligon miring',
  },
  {
    src: '/images/gallery/gallery-rotation-grid.webp',
    alt: 'Enam panel grafik poligon kotak kontainer pada sudut rotasi 0°, 306°, -54°, 54°, 15°, dan -15°',
    width: 1200,
    height: 900,
    aspect: 'aspect-[4/3]',
    fit: true,
    caption: 'Uji rotasi poligon kotak kontainer di enam sudut',
  },
  {
    src: '/images/gallery/gallery-flutter-scan.webp',
    alt: 'Tangkapan layar aplikasi GymApp menampilkan kartu member Bronze dan dialog Scan Barcode berisi QR verifikasi',
    width: 1000,
    height: 1250,
    aspect: 'aspect-[4/5]',
    caption: 'Pindai barcode kartu member untuk verifikasi di resepsionis',
  },
  {
    src: '/images/gallery/gallery-text-length.webp',
    alt: 'Histogram distribusi panjang teks ulasan sebelum dan sesudah pembersihan; data asli oranye dan data bersih hijau',
    width: 1200,
    height: 640,
    aspect: 'aspect-[15/8]',
    fit: true,
    caption: 'Distribusi panjang teks ulasan sebelum dan sesudah pembersihan',
  },
  {
    src: '/images/gallery/gallery-flutter-splash.webp',
    alt: 'Layar splash GymApp berwarna toska muda dengan logo barbel dan tulisan Better Habit, Better Life',
    width: 800,
    height: 1000,
    aspect: 'aspect-[4/5]',
    caption: 'Splash screen GymApp: Better Habit, Better Life',
  },
  {
    src: '/images/gallery/gallery-coordinate-check.webp',
    alt: 'Dua panel grafik koordinat: poligon biru pada Math/Geo dan poligon kuning pada HTML Canvas dengan sumbu Y terbalik',
    width: 1200,
    height: 750,
    aspect: 'aspect-[16/10]',
    fit: true,
    caption: 'Cek koordinat poligon: Math/Geo vs kanvas HTML',
  },
]

export const socials = [
  { label: 'GitHub', url: 'https://github.com/Naturehumans' },
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/randyfrederickleonardy' },
  { label: 'Email', url: gmailCompose },
]

export const contact = {
  blurb:
    'Terbuka untuk peluang kolaborasi dalam rekayasa perangkat lunak, sistem AI, visi komputer, IoT terdistribusi, atau proyek teknologi lainnya. Silakan tulis email langsung lewat Gmail.',
}

export const footer = {
  line: 'Dibangun dengan prinsip ketelitian dan ketahanan sistem.',
  musicNote: 'Musik latar: jazz instrumental (opsional). Ganti berkas di public/audio.',
}
