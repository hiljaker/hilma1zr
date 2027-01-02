import type { Dictionary } from './en';

const id = {
  meta: {
    title: 'Hilmawan Zaky Rukmana — Full-Stack Web Developer',
    description:
      'Full-stack web developer di Bekasi, Indonesia. 4+ tahun dengan React, Next.js, dan TypeScript, plus backend Go. Studi kasus: PayManeSayMane dan FORSETTI.',
    ogAlt: 'Hilmawan Zaky Rukmana, full-stack web developer, dengan studi kasus PayManeSayMane dan FORSETTI.',
  },
  a11y: {
    skip: 'Lewati ke konten',
    menu: 'Menu',
    primaryNav: 'Navigasi utama',
    footerNav: 'Navigasi footer',
    externalSr: '(membuka tab baru)',
  },
  nav: {
    home: 'Hilmawan Zaky Rukmana',
    homeAria: 'Kembali ke atas',
    work: 'Proyek',
    experience: 'Pengalaman',
    toolkit: 'Keahlian',
    contact: 'Kontak',
    switchLabel: 'English',
  },
  hero: {
    offer: 'Saya membangun aplikasi web untuk pajak, pembayaran, dan anggaran.',
    lead: 'Full-stack web developer di Bekasi, Indonesia. 4+ tahun dengan React, Next.js, dan TypeScript, plus backend Go.',
    primaryCta: 'Baca studi kasus',
    secondaryCta: 'Unduh CV',
    paymane: {
      name: 'PayManeSayMane',
      kind: 'PWA anggaran adaptif',
      alt: 'Halaman depan PayManeSayMane dengan kartu contoh sisa aman Rp 120.000 berwarna kuning.',
    },
    forsetti: {
      name: 'FORSETTI',
      kind: 'Platform rekonsiliasi pembayaran',
      alt: 'Dashboard rekonsiliasi FORSETTI dengan match rate 86,47 persen dan lima angka ringkasan.',
    },
  },
  workIndex: {
    heading: 'Dua sistem yang angkanya harus benar.',
    lead: 'Keduanya aplikasi full-stack dengan layanan Go dan klien Next.js. Tiap studi kasus menunjukkan masalah, cara membangunnya, dan buktinya.',
    labels: {
      stack: 'Stack',
      proof: 'Bukti',
    },
    rows: {
      paymane: {
        domain: 'PWA anggaran adaptif',
        stack: 'Go · PostgreSQL · Next.js',
        proof: '47 web test · axe 0 kritis/serius',
        link: 'Baca studi kasus',
      },
      forsetti: {
        domain: 'Platform rekonsiliasi pembayaran',
        stack: 'Go · RabbitMQ · Next.js',
        proof: '100.000 record · p95 43,5 ms',
        link: 'Baca studi kasus',
      },
    },
  },
  paymane: {
    descriptor: 'PWA anggaran',
    lead: 'PWA anggaran full-stack yang dibangun di atas mesin anggaran Go deterministik. Setiap jatah harian dihitung dari fakta tersimpan, bukan perkiraan.',
    live: 'Buka aplikasi',
    source: 'Lihat source',
    stackLabel: 'Stack',
    shotAlt: 'Ringkasan harian PayManeSayMane dengan sisa aman Rp 2.473.904 hari ini, kartu anggaran, dan ritme mingguan.',
    shotCaption: 'Ringkasan harian di workspace demo. Pratinjau lokal, Desember 2026.',
    featureHeading: 'Isi pembangunannya',
    features: [
      {
        title: 'Hitungan anggaran di Go',
        body: 'Carry forward, rebalance, komitmen, target, dan safe-to-spend dihitung hanya dari fakta tersimpan.',
      },
      {
        title: 'Antrean offline tanpa hitungan ganda',
        body: 'Klien Next.js App Router mengantrekan pengeluaran di IndexedDB saat offline, lalu memutarnya ulang secara idempoten.',
      },
      {
        title: 'Impor untuk file nyata',
        body: 'Impor CSV dan XLSX dengan parsing locale Indonesia, dedupe fingerprint, commit idempoten, dan batch undo.',
      },
      {
        title: 'Autentikasi dan deployment',
        body: 'Autentikasi Argon2id dengan cookie sesi HttpOnly. Web, API, dan PostgreSQL berjalan di home server dengan Docker Compose, Caddy, dan Cloudflare Tunnel.',
      },
    ],
    diagram: {
      heading: 'Dari fakta tersimpan ke angka hari ini',
      caption:
        'Mesin Go menghitung safe-to-spend dari fakta tersimpan. Antrean offline hanya mengubah kapan pengeluaran tercatat.',
      boardAria:
        'Diagram alur: fakta tersimpan masuk ke mesin anggaran Go dan menghasilkan safe-to-spend. Pengeluaran offline diantrekan di IndexedDB, diputar ulang secara idempoten, lalu tercatat sekali.',
      inputsTitle: 'Fakta tersimpan',
      inputs: ['Anggaran dan pemasukan', 'Komitmen', 'Target'],
      engineTitle: 'Mesin anggaran Go',
      engineSteps: ['Carry forward', 'Rebalance'],
      outputTitle: 'Safe-to-spend',
      outputNote: 'Jatah hari ini setelah pengeluaran yang sudah tercatat.',
      queueTitle: 'Jalur offline',
      queueSteps: ['Pengeluaran masuk antrean IndexedDB', 'Replay idempoten', 'Tercatat sekali'],
      queueNote: 'Replay antrean menghasilkan fakta tersimpan yang sama, tanpa pengeluaran ganda.',
    },
    proofHeading: 'Cara pembuktiannya',
    proof: [
      {
        label: 'Test',
        text: 'Integration test Go dengan race detector, 47 web test, dan Playwright dengan axe.',
      },
      {
        label: 'Aksesibilitas',
        text: '0 pelanggaran kritis atau serius pada pemindaian axe.',
      },
      {
        label: 'Beban dan deployment',
        text: 'API load test. Self-hosted di home server di balik Cloudflare Tunnel, dengan deploy otomatis dari GitHub Actions.',
      },
    ],
  },
  forsetti: {
    descriptor: 'Platform rekonsiliasi pembayaran',
    lead: 'Monolit modular Go yang mencocokkan payment, settlement, dan mutasi bank, lalu menelusuri setiap selisih sampai keputusan dan periode ditutup.',
    live: 'Buka aplikasi',
    source: 'Lihat source',
    stackLabel: 'Stack',
    shotAlt: 'Dashboard FORSETTI dengan match rate rekonsiliasi 86,47 persen, expected Rp 14.600.000, dan dua exception terbuka.',
    shotCaption: 'Dashboard operasional di workspace demo. Pratinjau lokal, Desember 2026.',
    load: {
      label: 'Load test 100.000 record',
      primary: '22 run dalam 1 menit 42 detik',
      p95: 'p95 43,5 ms',
      axe: '0 pelanggaran kritis atau serius dari axe',
      note: 'Juga diverifikasi dengan concurrency test dan E2E test. Self-hosted di home server dengan Docker Compose, Caddy, dan Cloudflare Tunnel.',
    },
    featureHeading: 'Dibangun untuk kasus yang merepotkan',
    features: [
      {
        title: 'Tiga lapis, satu jejak',
        body: 'Payment, settlement, dan bank direkonsiliasi dalam monolit modular Go dengan worker, transactional outbox, signed webhook, dan idempotent ingestion.',
      },
      {
        title: 'Model untuk seluruh siklus',
        body: 'Payment attempt; settlement, fee, dan pajak; reserve ledger; payout; exception dengan approval matrix; tutup dan buka ulang periode; audit trail yang immutable.',
      },
      {
        title: 'Role dan klien bertipe',
        body: 'RBAC untuk tiga role. Dashboard Next.js memakai Material UI, TanStack Query, dan tipe TypeScript yang dihasilkan dari OpenAPI.',
      },
    ],
    diagram: {
      heading: 'Tiga lapis, satu jejak pencocokan',
      caption:
        'Payment, settlement, dan bank bertemu dalam satu model rekonsiliasi. Selisih melewati approval matrix sebelum periode ditutup.',
      boardAria:
        'Diagram: lapis payment, settlement, dan bank bertemu di rekonsiliasi, didukung idempotent ingestion, transactional outbox, worker, dan signed webhook. Exception melewati approval matrix, tutup atau buka ulang periode, dan audit trail yang immutable.',
      layers: [
        { name: 'Payment', detail: 'Expected payment dan transaksi provider' },
        { name: 'Settlement', detail: 'Fee, pajak, reserve, dan payout' },
        { name: 'Bank', detail: 'Mutasi bank dan pencocokan payout' },
      ],
      coreTitle: 'Rekonsiliasi',
      coreSteps: ['Idempotent ingestion', 'Transactional outbox', 'Worker', 'Signed webhook'],
      outLabel: 'Siklus exception',
      outputs: ['Approval matrix', 'Tutup / buka ulang periode', 'Audit trail immutable'],
    },
  },
  experience: {
    heading: 'Pengalaman kerja',
    lead: 'Fokus front-end di aplikasi pajak, lalu kerja produk full-stack di platform pendidikan dan rekrutmen.',
    ayopajak: {
      role: 'Front-End Web Developer',
      summary: 'Membangun dan merawat antarmuka modul pajak Indonesia.',
      items: [
        {
          title: 'Modul pajak',
          body: 'Membangun dan merawat UI untuk e-Billing, e-Faktur, e-Bupot, dan e-SPT dengan React.js, TypeScript, dan Material UI.',
        },
        {
          title: 'Tabel padat',
          body: 'Mengimplementasikan tabel Syncfusion Data Grid dengan grouping, column template, dan lokalisasi. Mengelola server state dengan TanStack Query dan global state dengan Redux.',
        },
        {
          title: 'Tipe dan izin',
          body: 'Menangani izin dan menghasilkan tipe TypeScript dari skema API untuk e-Faktur, e-Bupot, dan e-SPT.',
        },
        {
          title: 'Kecepatan dan strictness',
          body: 'Mengurangi re-render dengan memoization, memperbaiki lag di layar berat data, memigrasikan form dari Formik dan Yup ke React Hook Form dan Zod, serta memperketat TypeScript.',
        },
      ],
    },
    purwadhika: {
      role: 'Full Stack Web Developer',
      summary:
        'Membangun dan merawat empat situs produk sekolah, dari situs publik dan LMS sampai platform karier, pendaftaran, dan pelatihan korporat.',
      productsLabel: 'Situs produk',
      mentorRole: 'Part-Time Mentor',
      mentorText: 'Membimbing mahasiswa untuk proyek akhir dan timeline proyek.',
    },
    products: {
      marketingLms: 'Situs marketing dan LMS',
      career: 'Career Network, platform lowongan',
      college: 'Platform pendaftaran College',
      corporate: 'Dashboard Corporate Training',
    },
  },
  toolkit: {
    heading: 'Alat yang saya pakai',
    lead: 'Dikelompokkan berdasarkan perannya dalam sebuah build, dari antarmuka sampai database dan deployment.',
    groups: {
      languages: 'Bahasa',
      frontend: 'Front end',
      state: 'State dan form',
      backend: 'Back end',
      data: 'Database dan ORM',
      tools: 'Tools dan platform',
    },
  },
  credentials: {
    heading: 'Pendidikan dan sertifikasi',
    educationLabel: 'Pendidikan',
    certificationsLabel: 'Sertifikasi',
    education: {
      esa: {
        degree: 'S1 Teknik Informatika',
        period: '2026 – Sekarang',
      },
      purwadhika: {
        degree: 'Full Stack Web Development',
        period: '2022',
      },
      sma: {
        degree: 'Matematika dan Ilmu Pengetahuan Alam',
        period: '2021',
      },
    },
    certificationLinks: {
      certificate: 'Lihat sertifikat',
      coursera: 'Verifikasi di Coursera',
    },
  },
  contact: {
    heading: 'Ceritakan yang sedang Anda bangun.',
    lead: 'Untuk peran dan proyek, email adalah cara tercepat menghubungi saya.',
    copy: 'Salin email',
    copied: 'Email disalin',
    copyError: 'Gagal menyalin. Pilih alamat email secara manual.',
    locationLabel: 'Lokasi',
    locationValue: 'Bekasi, Indonesia',
    elsewhereLabel: 'Profil',
    cvLabel: 'CV',
    cvNote: 'PDF, bahasa Inggris',
    cvCta: 'Unduh CV (PDF, English)',
  },
  footer: {
    role: 'Full-stack web developer',
    rights: '© 2026 Hilmawan Zaky Rukmana',
    backToTop: 'Kembali ke atas',
  },
} satisfies Dictionary;

export default id;
