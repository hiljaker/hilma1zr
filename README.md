# Web CV — Hilmawan Zaky Rukmana

Web CV dua bahasa yang menampilkan pengalaman kerja dan dua studi kasus utama, **PayManeSayMane** dan **FORSETTI**. Dibangun dengan Astro sebagai situs statis: tanpa framework UI, tanpa CMS, dan tanpa backend.

- Produksi: **https://profile.hzr.web.id**
- English: `/` → https://profile.hzr.web.id/
- Bahasa Indonesia: `/id/` → https://profile.hzr.web.id/id/
- `hzr.web.id` dan `www.hzr.web.id` tidak dipakai project ini; keduanya bebas untuk keperluan lain.

## Menjalankan

Butuh Node.js `>=22.23.4`.

```sh
npm install
npm run dev       # http://localhost:4321
npm run check     # astro check
npm run build     # hasil statis di dist/
npm run preview   # http://localhost:4321
```

Port `4321` dipakai agar tidak bentrok dengan preview lokal PayManeSayMane (`3001`) dan FORSETTI (`3000`).

### Deploy

Produksi berjalan di home server `tabebuya` lewat Cloudflare Tunnel, sama seperti FORSETTI dan PayManeSayMane:

- `https://profile.hzr.web.id` → Caddy `:8088` → container `hzr-web:80` (network `app_hzr`)
- `hzr.web.id` dan `www.hzr.web.id` tidak di-route ke project ini.
- Detail topologi, setup, dan operasi ada di [`deploy/home-server/README.md`](deploy/home-server/README.md).
- Deploy manual dari server: `/opt/stacks/hzr/src/deploy/home-server/deploy.sh`.

Image Docker membangun situs dengan `SITE_URL=https://profile.hzr.web.id` sehingga canonical, `hreflang`, `og:url`, dan `og:image` memakai domain produksi. Untuk build manual:

```sh
SITE_URL='https://profile.hzr.web.id' npm run build
```

Tanpa `SITE_URL`, halaman tetap terbangun normal; hanya tag yang butuh URL absolut yang dilewati. `public/og.png` adalah kartu 1200 × 630 yang dipakai ketika `SITE_URL` tersedia.

#### CI dan auto deploy

- `.github/workflows/ci.yml` berjalan pada push ke `main`, pull request, dan `workflow_dispatch`: `npm ci`, `npm run check`, `npm run build` dengan `SITE_URL` produksi, verifikasi output build, validasi script deploy, Compose, dan Caddyfile.
- Di `tabebuya`, cron tiap menit menjalankan `deploy/home-server/auto-deploy.sh`. Agent menunggu workflow **CI** untuk SHA terbaru `main` selesai dengan status sukses, baru menjalankan `deploy.sh`. CI gagal atau masih berjalan berarti tidak ada deploy.
- State dan log: `/opt/stacks/hzr/last-deployed-sha`, `last-failed-sha`, dan `auto-deploy.log`.
- Status 3 Januari 2027: workflow CI lulus dan cron auto-deploy aktif di `tabebuya`.
- Cron memakai GitHub API publik tanpa token; repo harus tetap publik. Jika repo dijadikan privat, tambahkan token GitHub ke environment cron.

Vercel tidak dipakai untuk domain produksi. Jika suatu saat perlu deploy statis ke Vercel atau host lain, output ada di `dist/` dan build command-nya `npm run build`.

## Struktur

```text
.github/workflows/     CI: check, build, validasi deploy (trigger auto-deploy)
deploy/home-server/   Dockerfile, Caddyfile, compose, deploy.sh, auto-deploy.sh, panduan tabebuya
public/
  cv/                  PDF CV asli
  fonts/               Public Sans variable + lisensi OFL
  og.png               kartu berbagi 1200 × 630
  scripts/menu.js      menu lipat untuk layar sempit (progressive enhancement)
src/
  assets/work/         screenshot produk sumber (dioptimalkan oleh Astro)
  components/          section halaman + graphics/ untuk diagram
  data/profile.ts      fakta netral bahasa: URL, stack, tanggal, skill
  i18n/en.ts           kamus Inggris sekaligus sumber tipe Dictionary
  i18n/id.ts           kamus Indonesia, dicek dengan satisfies Dictionary
  layouts/BaseLayout.astro
  pages/               rute EN dan ID
  scripts/site.ts      reveal, gambar garis diagram, salin email, anchor bahasa
  styles/              token, reset, komponen global, menu.css
  views/HomePage.astro komposisi section yang dipakai kedua locale
```

## Konten dan dua bahasa

- `src/data/profile.ts` menyimpan fakta yang tidak diterjemahkan: tautan, tech stack, tanggal `YYYY-MM`, nama produk, dan daftar skill.
- `src/i18n/en.ts` adalah sumber tipe `Dictionary`. `src/i18n/id.ts` memakai `satisfies Dictionary`, jadi kunci yang hilang atau berlebih ketahuan saat `npm run check`.
- Tanggal diformat dengan `Intl.DateTimeFormat`: `Dec 2026` menjadi `Des 2026`, `May 2022` menjadi `Mei 2022`. Tanggal mengikuti CV apa adanya.
- Anchor ID (`#work`, `#experience`, `#toolkit`, `#credentials`, `#contact`) sama di kedua locale. Tombol bahasa mempertahankan hash saat ini lewat `site.ts`; tanpa JavaScript tombol tetap berfungsi tetapi membuka bagian atas halaman tujuan.
- Klaim di halaman hanya berasal dari CV. Tidak ada angka, testimoni, atau hasil baru yang ditambahkan.

Untuk mengubah teks, edit kedua kamus. Untuk mengubah fakta, edit `profile.ts` lalu periksa teks yang mengutip fakta tersebut di kamus.

## Screenshot produk

Screenshot diambil dari preview lokal pada 27 Desember 2026, viewport 1440 × 900 dengan pixel ratio 2:

- PayManeSayMane dari `http://localhost:3001/` dan `/dashboard` (login demo dari README repo).
- FORSETTI dari `http://localhost:3000/` setelah login demo dari README repo.

Sumber ada di `src/assets/work/`:

| File | Dipakai di |
| --- | --- |
| `paymane-landing.png` | hero |
| `paymane-dashboard.png` | studi kasus PayManeSayMane |
| `forsetti-dashboard.png` | hero dan studi kasus FORSETTI |

Astro mengubahnya menjadi AVIF/WebP responsif saat build. Jika UI produk berubah, ganti file PNG dengan nama yang sama, lalu perbarui teks caption di kamus (misalnya bulan pengambilan gambar). Jangan mengambil screenshot yang memuat data pribadi atau kredensial; data di screenshot saat ini berasal dari workspace demo.

Diagram di `src/components/graphics/` dibuat dengan HTML/CSS dan SVG, bukan gambar, sehingga teksnya tetap terbaca dan bisa disusun ulang di mobile.

## Status tautan (1 Januari 2027)

Tautan yang dipakai di halaman:

- `https://paymanesaymane.hzr.web.id/` — 200
- `https://forsetti.hzr.web.id/` — 200 (diperiksa ulang di `/login`, 1 Januari 2027)
- `https://github.com/hiljaker/paymanesaymane` — 200
- `https://github.com/hiljaker/forsetti` — 200
- `https://github.com/hiljaker` — 200
- `https://purwadhika.com` — 200
- `https://college.purwadhika.com` — 200
- Sertifikat Purwadhika (Google Drive) — 200
- Verifikasi Coursera untuk dua kursus Go — 200
- `https://www.linkedin.com/in/hilmawanzr` — dibiarkan; LinkedIn membalas `999` ke `curl` (bot protection), jadi tidak bisa diverifikasi lewat CLI.

Tautan dari CV yang tidak dijadikan tautan aktif:

- **`pcn.purwadhika.com`** dan **`corporate.purwadhika.com`** tidak menjawab DNS. Keduanya tetap terdaftar sebagai produk di bagian pengalaman, tetapi dirender sebagai teks tanpa tautan. Isi `url` di `profile.products` jika domainnya aktif kembali.

## Aksesibilitas dan perilaku

- Skip link, heading berurutan, landmark, dan fokus keyboard terlihat.
- Menu mobile memakai Popover API: bisa dibuka dengan Enter/Space, ditutup dengan Escape atau klik di luar, dan mengembalikan fokus ke tombol.
- Semua konten tetap tampil tanpa JavaScript. Tombol salin email hanya muncul saat JavaScript aktif.
- Animasi memakai `prefers-reduced-motion`; tanpa JavaScript, garis diagram langsung tampil.
- Salin email memakai Clipboard API dan mengumumkan hasil lewat `aria-live`; bila gagal, alamat tetap bisa dipilih manual.
- Tidak ada nomor telepon di halaman. Nomor telepon tetap ada di PDF CV asli yang diunduh; salinan PDF di `public/cv/` identik dengan lampiran (`sha256 bf55807b…08570a5a`).

## Verifikasi yang sudah dijalankan

- `npm run check`: 0 error, 0 warning, 0 hint.
- `npm run build`: 2 halaman statis.
- axe-core (EN dan ID, 1440 dan 390): 0 violation.
- Lighthouse mobile lokal (EN dan ID, 27 Desember 2026): Performance 100, Accessibility 100, Best Practices 100, SEO 100. LCP 1,2 dtk, CLS 0.
- Pemeriksaan layout 320–1920 px di kedua locale: tidak ada overflow horizontal, gambar termuat, anchor internal valid, tidak ada ID ganda.
- Reflow 320 px dengan ukuran font root 20 px dan 32 px: tidak ada overflow horizontal.
- Uji manual keyboard, menu mobile, ganti bahasa dengan hash, salin email, reduced motion, dan tanpa JavaScript.
- Produksi (3 Januari 2027, `https://profile.hzr.web.id`): `/`, `/id/`, `/healthz`, `/og.png`, `/robots.txt`, dan `/cv/hilmawan-zaky-rukmana-cv.pdf` membalas 200; canonical, `hreflang`, dan `og:image` mengarah ke `https://profile.hzr.web.id`; aset `/_astro/*` memakai `Cache-Control: immutable`; sertifikat Cloudflare/Let's Encrypt valid; `paymanesaymane.hzr.web.id` dan `forsetti.hzr.web.id` tetap 200.
- CI GitHub Actions (3 Januari 2027): seluruh step lulus; auto-deploy cron di `tabebuya` berhasil men-deploy commit setelah CI sukses.

Skor Lighthouse berasal dari build lokal; angka bisa berbeda tergantung jaringan dan mesin.

## Catatan dan batasan

- Satu halaman panjang, tanpa halaman studi kasus terpisah, dark mode, form kontak, analytics, atau CMS.
- Halaman Indonesia mengunduh PDF CV berbahasa Inggris; label tombol menyebutkan `PDF, English`.
- `npm audit` melaporkan 5 advisory (3 moderate, 2 high) pada dependensi transitif `astro` (`svgo` → `css-what`/`domutils`). Perbaikan yang ditawarkan npm adalah downgrade Astro ke 5.15.9; tidak diterapkan. Paket itu dipakai saat build, bukan untuk memproses HTML pengguna saat runtime.
- Ikon yang terlihat hanya berupa elemen tipografis dan garis menu; tidak ada library ikon atau aset stok. Font Public Sans memakai lisensi OFL di `public/fonts/OFL-PublicSans.txt`.
