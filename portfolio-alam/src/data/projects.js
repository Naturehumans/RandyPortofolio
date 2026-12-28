/**
 * ============================================================
 * DATA PROYEK — sumber tunggal untuk section "Proyek Pilihan".
 * Setiap proyek ditulis sebagai artikel singkat: apa proyeknya
 * (about) dan maksud pembuatannya (intention), disertai gambar.
 * `url` hanya diisi bila proyek benar-benar dapat dibuka publik.
 * `document` untuk berkas PDF di public/research/ yang dapat dibaca.
 * `half: true` menampilkan gambar sebagai ubin dua kolom di galeri media.
 * ============================================================
 */

export const projects = [
  {
    id: 'little-ox',
    title: 'Little.OX: Landing Page & Katalog Produk',
    year: '2026',
    role: 'Frontend Developer',
    category: 'Landing Page · Katalog Produk · Dwibahasa',
    about:
      'Landing page dan katalog resmi Little.OX, toko stationery dan kebutuhan bayi. Situs menampilkan 95 produk dari delapan kategori, mulai dari flash card, stiker, kartu milestone, hingga baby onesie, lengkap dengan harga referensi, pratinjau flash card interaktif, FAQ, dan versi bahasa Indonesia serta Inggris.',
    intention:
      'Dibuat agar orang tua bisa menemukan produk yang tepat dengan cepat lewat katalog yang ringan dan mudah dipindai, lalu melanjutkan pembelian di toko resmi Shopee. Karena itu situs sengaja statis tanpa keranjang, checkout, atau akun: fokusnya pada kejelasan produk dan kecepatan halaman.',
    images: [
      {
        src: '/images/projects/littleox.webp',
        alt: 'Beranda Little.OX dengan judul Main. Belajar. Tumbuh. di atas bidang krem dan biru tua',
        width: 1400,
        height: 1050,
      },
    ],
    aspect: 'aspect-[4/3]',
    url: 'https://littleox.vercel.app/',
    linkLabel: 'Buka Little.OX',
  },
  {
    id: 'rumap',
    title: 'RuMap: Denah Spasial & Inventori Aset',
    year: '2026',
    role: 'Full-Stack Developer',
    category: 'Full-Stack Web · Interactive Canvas · Inventori',
    about:
      'Aplikasi web untuk memetakan ruangan dan mengelola inventori aset secara visual. Lewat kanvas interaktif React-Konva, pengguna dapat melihat denah tiap lantai, mendeteksi poligon ruangan dengan ray-casting, menempatkan barang atau mesin, serta memantau stok, status, masa garansi, dan riwayat pergerakan aset.',
    intention:
      'Lahir dari kebutuhan nyata: data inventori sering terpisah dari letak fisiknya di lapangan. RuMap menyatukan denah dan inventori dalam satu tampilan agar pencarian barang, inspeksi, dan pelaporan jauh lebih cepat. Backend FastAPI dan PostgreSQL menjaga data tetap terpusat, dengan RBAC yang memisahkan hak admin dan penonton serta laporan yang dapat diunduh.',
    images: [
      {
        src: '/images/projects/rumap.webp',
        alt: 'Dasbor RuMap menampilkan denah lantai dengan poligon ruangan dan penanda aset, daftar barang di kanan, serta kategori di kiri',
        width: 1600,
        height: 1000,
      },
    ],
    aspect: 'aspect-[16/10]',
    url: 'https://rumap.vercel.app/dashboard',
    linkLabel: 'Buka RuMap',
  },
  {
    id: 'simplicity-video-ai',
    title: 'Simplicity: RAG Video untuk Video YouTube',
    year: '2026',
    role: 'Full-Stack & AI Developer',
    category: 'AI Application · RAG · Video Understanding',
    about:
      'Simplicity, atau RAG Video, mengubah video YouTube menjadi ruang tanya-jawab pribadi. Cukup tempel tautan video, lalu sistem mengunduh audio, membuat transkrip, memecahnya menjadi topik-topik, dan membangun indeks vektor. Setelah itu pengguna bisa bertanya dalam bahasa alami dan menerima jawaban streaming yang bersumber dari isi video, lengkap dengan riwayat percakapan per video.',
    intention:
      'Dibuat karena mencari satu informasi di dalam video panjang terasa melelahkan. Simplicity memungkinkan video "dibaca" lewat percakapan: jawaban tetap setia pada transkrip, sumber konteksnya bisa diperiksa, dan percakapan dapat dilanjutkan kapan saja. Saat ini proyek dijalankan secara lokal dengan backend FastAPI dan indeks vektor Chroma.',
    images: [
      {
        src: '/images/projects/project-3.webp',
        alt: 'Antarmuka RAG Video menampilkan pustaka video di sisi kiri dan jawaban berbasis konteks di tengah',
        width: 1600,
        height: 724,
      },
      {
        src: '/images/projects/simplicity-modal.webp',
        alt: 'Dialog Tambah video YouTube pada RAG Video dengan kolom tautan video',
        width: 1600,
        height: 724,
      },
    ],
    aspect: 'aspect-[1600/724]',
  },
  {
    id: 'container-tracking-rtk-ocr',
    title: 'Pelacakan Kontainer GNSS-RTK & OCR',
    year: '2026',
    role: 'AI & IoT Developer',
    category: 'IoT · Computer Vision · Edge AI',
    about:
      'Sistem pelacakan kontainer real-time pada depot logistik maritim terkemuka menggunakan u-blox ZED-F9P GNSS-RTK (akurasi tingkat sentimeter), transmisi XBee, dan matriks rotasi 2D UTM. Terintegrasi modul OCR berbasis OpenCV & EasyOCR untuk ekstraksi serial ISO 6346 serta sinkronisasi edge offline-first (SQLite & FastAPI) guna memangkas pencatatan manual dan pemborosan BBM alat berat.',
    intention:
      'Dirancang untuk menggantikan pencatatan posisi dan nomor kontainer manual di depot logistik yang lambat dan rawan salah. Posisi GNSS-RTK akurasi sentimeter dan pembacaan ISO 6346 otomatis memberi operator gambaran real-time, memangkas pemborosan bahan bakar alat berat, dan tetap berjalan andal ketika koneksi lapangan terbatas.',
    images: [
      {
        src: '/images/projects/project-1.webp',
        alt: 'Sistem pelacakan kontainer GNSS-RTK dan OCR depot logistik maritim',
        width: 800,
        height: 620,
      },
    ],
    aspect: 'aspect-[4/3]',
  },
  {
    id: 'gym-membership-system',
    title: 'Sistem Manajemen Keanggotaan Gym',
    year: '2024',
    role: 'Full-Stack Mobile Developer',
    category: 'Mobile App · Flutter & Firebase',
    about:
      'Aplikasi mobile berbasis Flutter dan Firebase untuk digitalisasi registrasi serta manajemen keanggotaan pusat kebugaran secara menyeluruh. Menghubungkan sudut pandang admin gym dan member dengan sinkronisasi data real-time, Firebase Auth, dan basis data Firestore yang aman.',
    intention:
      'Dibuat untuk menggantikan pencatatan keanggotaan gym yang masih manual. Admin dan member kini melihat data yang sama secara real-time, dari registrasi dan perpanjangan hingga status keanggotaan, sehingga antrean dan kesalahan catat berkurang.',
    images: [
      {
        src: '/images/projects/flutter-app-auth.webp',
        alt: 'Halaman Sign In dan Sign Up aplikasi GymApp dari dokumen riset Flutter App',
        width: 1600,
        height: 900,
      },
      {
        src: '/images/projects/flutter-app-admin.webp',
        alt: 'Panel admin GymApp: ringkasan aplikasi, pengelolaan paket member, dan detail transaksi',
        width: 1600,
        height: 900,
      },
      {
        src: '/images/projects/flutter-app-member.webp',
        alt: 'Tampilan member GymApp: beranda pengguna, kartu membership Bronze, dan detail paket',
        width: 1600,
        height: 900,
      },
    ],
    aspect: 'aspect-[16/9]',
    document: {
      href: '/research/flutter-app.pdf',
      label: 'Baca dokumen riset Flutter App',
    },
  },
  {
    id: 'sentiment-analysis-nlp',
    title: 'Klasifikasi Sentimen Opini Publik (NLP)',
    year: '2024',
    role: 'Machine Learning Developer',
    category: 'Natural Language Processing · Machine Learning',
    about:
      'Model klasifikasi Natural Language Processing (NLP) dengan pipeline TF-IDF dan Logistic Regression untuk mengelompokkan ulasan film ke dalam sentimen positif, netral, dan negatif. Pelabelan awal memakai kamus VADER, lalu teks dibersihkan dan dievaluasi lewat confusion matrix serta classification report.',
    intention:
      'Dibuat untuk membaca opini publik dalam jumlah besar secara terukur. Model mencapai akurasi 84,82% pada rentang threshold VADER [-0,05; 0,05]; kelas netral yang sangat sedikit menjadi catatan penting dan ruang pengembangan berikutnya.',
    images: [
      {
        src: '/images/projects/nlp-distribusi-sentimen.webp',
        alt: 'Grafik batang distribusi label sentimen ulasan film: positif dan negatif dominan, netral sangat sedikit',
        width: 1600,
        height: 1200,
      },
      {
        src: '/images/projects/nlp-wordcloud.webp',
        alt: 'Word cloud sentimen positif yang didominasi kata film, movie, dan character',
        width: 1400,
        height: 1050,
        half: true,
      },
      {
        src: '/images/projects/nlp-confusion-matrix.webp',
        alt: 'Confusion matrix Logistic Regression pada threshold VADER -0,05 sampai 0,05 dengan akurasi 84,82%',
        width: 1400,
        height: 1050,
        half: true,
      },
    ],
    aspect: 'aspect-[4/3]',
    document: {
      href: '/research/nlp-research.pdf',
      label: 'Baca dokumen riset NLP',
    },
  },
]
