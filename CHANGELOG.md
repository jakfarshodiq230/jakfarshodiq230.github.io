# Changelog — jakfarshodiq230.github.io

Semua perubahan penting pada proyek website CV & Portofolio **Jakfar Shodiq** didokumentasikan pada file ini.

Format mengacu pada [Keep a Changelog](https://keepachangelog.com/id/1.1.0/) dan penomoran versi mengikuti [Semantic Versioning](https://semver.org/lang/id/) (`MAJOR.MINOR.PATCH`).

---

## [1.5.3] — 2026-12-04

### Diubah (Changed)
- **Tipografi Profesional Enterprise (`IBM Plex Sans` + `IBM Plex Mono`)**: Mengganti pasangan font `Plus Jakarta Sans` + `JetBrains Mono` menjadi **IBM Plex Sans** dan **IBM Plex Mono** (`src/app/layout.tsx`, `src/app/globals.css`) untuk karakter visual yang lebih matang, tegas, dan tidak generik.

---

## [1.5.2] — 2026-12-04

### Diubah (Changed)
- **Menghapus Nomor Indeks (`01`–`06`) di Atas Judul Section**: Menghilangkan penomoran `01 —` s.d. `06 —` pada `SectionHeader` (`src/components/PortfolioClient.tsx`) agar judul setiap section tampil lebih bersih, dengan pembeda tetap dijaga oleh warna latar selang-seling yang halus.

---

## [1.5.1] — 2026-12-04

### Diperbaiki (Fixed)
- **Scroll-Spy Menu Aktif Navbar (`src/components/Navbar.tsx`)**: Mengganti `IntersectionObserver` (yang tidak memicu pada section panjang seperti *Pengalaman* & *Proyek* karena rasio terlihat < 10%) menjadi kalkulasi posisi scroll berbasis `requestAnimationFrame` + deteksi dasar halaman untuk `#contact`, sehingga indikator menu aktif selalu berpindah akurat mengikuti section yang sedang dilihat.

---

## [1.5.0] — 2026-12-04

### Ditambahkan (Added)
- **Pembeda Section Selang-Seling Lembut (*Alternating Bands*) + Indeks Section (`01`–`06`)**: Memisahkan setiap section (*Profil, Pengalaman Kerja, Proyek Mandiri, Aktivitas GitHub, Keahlian Teknis, Sertifikat, Kontak*) dengan warna latar selang-seling yang sangat halus (`#F5F7FA` / `#FFFFFF` di Light Mode dan `#0B0F17` / `#0F1522` di Dark Mode) beserta border tipis `1px`.
- **Animasi Scroll-Reveal Ringan (`src/components/Reveal.tsx`)**: Animasi *fade-in* + geser halus `12px` sekali tampil menggunakan `IntersectionObserver` tanpa library tambahan, cepat (`420ms`), otomatis nonaktif saat `prefers-reduced-motion` aktif, dan aman untuk `@media print`.

---

## [1.4.8] — 2026-12-04

### Diubah (Changed)
- **Menghilangkan Label `Repo Privat` pada Kartu Proyek**: Kartu proyek kini cukup menampilkan kategori, judul, keterangan, dan daftar teknologi yang digunakan tanpa menampilkan badge `Repo Privat / Private Repo` (`src/components/PortfolioClient.tsx`).

---

## [1.4.7] — 2026-12-04

### Diubah (Changed)
- **Kontras Indikator Aktif Switcher Bahasa (`ID` / `EN`)**: Memperjelas tombol bahasa yang sedang aktif pada navbar (`src/components/Navbar.tsx`) dengan warna solid biru (`bg-blue-700 text-white` di Light Mode dan `bg-blue-600 text-white` di Dark Mode) agar status aktif langsung terlihat jelas.

---

## [1.4.6] — 2026-12-04

### Diubah (Changed)
- **Perataan Teks Rata Kanan-Kiri (`text-justify`)**:
  - Menerapkan `text-justify` pada seluruh teks keterangan/deskripsi (Profil Personal, poin Pengalaman Kerja, deskripsi Proyek Mandiri, dan `extraSections`) di tampilan website (`src/components/PortfolioClient.tsx`).
  - Menambahkan helper `drawJustifiedLine` pada generator PDF ATS (`src/lib/generateAtsPdf.ts`) agar paragraf dan poin deskripsi pada file PDF yang diunduh juga rapi rata kanan-kiri sesuai format CV ATS.

---

## [1.4.5] — 2026-12-04

### Ditambahkan (Added)
- **Proyek Sistem Manajemen Barang & POS Terpadu (`manajement-sistem-barang-dan-post`)**:
  - Menambahkan proyek terpadu modul **Personalia (HR), Keuangan, Gudang, dan Kasir (POS)** (`jakfarshodiq230/manajement-sistem-barang-dan-post`, Private Repo) pada `projects` di `src/data/cv.ts` — otomatis tampil di Website, Cetak CV, dan Download PDF ATS.

---

## [1.4.4] — 2026-12-04

### Ditambahkan (Added)
- **Proyek Mobile Android React Native — HRIS Karyawan**:
  - Menambahkan proyek **Aplikasi Mobile HRIS Karyawan (Android — React Native)** (`jakfarshodiq230/hris-karyawan-react-native`, Private Repo) pada `projects` di `src/data/cv.ts` — otomatis tampil di Website, Cetak CV, dan Download PDF ATS.
  - Menambahkan sub-kategori **Mobile (`React Native (Android APK)`)** pada *Framework & Library*, filter kategori **Mobile (Android)** di section Proyek Mandiri, serta `React Native` pada kartu Ringkasan Profil.

---

## [1.4.3] — 2026-12-04

### Ditambahkan (Added)
- **Proyek ERP Odoo — Manajemen Usaha Mandiri (MSM)**:
  - Menambahkan proyek **Sistem ERP Manajemen Usaha Mandiri (MSM — Odoo)** (`jakfarshodiq230/Manajemen-Usaha-Mandiri-MSM`, Private Repo) pada `projects` di `src/data/cv.ts` — otomatis tampil di Website, Cetak CV, dan Download PDF ATS.
  - Menambahkan **Odoo ERP** ke daftar keahlian *Framework & Library (Back-End)* dan *Teknologi Utama* pada kartu Ringkasan Profil.
  - Menambahkan dukungan opsional `repoUrl` & indikator `Repo Privat / Private Repo` pada kartu proyek.

---

## [1.4.2] — 2026-12-04

### Ditambahkan (Added)
- **Kartu Media Sosial Langsung pada `#contact`**:
  - Membuat komponen ikon merek resmi `src/components/SocialIcons.tsx` (WhatsApp, LinkedIn, GitHub, Email, Telegram, Instagram, X, YouTube).
  - Menambahkan konfigurasi `socialLinks` terpusat di `src/data/cv.ts` sehingga setiap kartu langsung membuka WhatsApp (dengan pesan pembuka siap kirim), LinkedIn, GitHub, atau Email, serta mendukung penambahan media sosial lain (Instagram/Telegram/X/YouTube) cukup lewat 1 entri data.

---

## [1.4.1] — 2026-12-04

### Diubah (Changed)
- **Penambahan Keahlian & Pengalaman GitHub Actions, CI/CD, serta Remote Server VPS**:
  - Memperbarui Profil Personal (ID & EN) untuk menegaskan pengalaman otomasi **GitHub Actions (CI/CD)**, **Docker**, dan administrasi **Remote Server VPS**.
  - Menambahkan kategori khusus **DevOps, CI/CD & Infrastruktur Server** pada `skillGroups` (`GitHub Actions (CI/CD)`, `CI/CD Pipeline Automation`, `Remote Server VPS (Linux / SSH)`, `Docker & Container Deployment`, `Nginx / Apache Reverse Proxy`, `Cloudflare`, `GitHub / GitLab`, `AWS S3 / Cloud Bucket Storage`) serta memperbarui `Kompetensi Inti`.
  - Memperjelas implementasi **GitHub Actions (CI/CD)** dan **Remote Server VPS** pada pengalaman kerja (UIB, Pemerintah Kota Pekanbaru, Akbid Sempena Negeri), proyek mandiri (POS Spare Part Mobil & POS Optik), dan kartu Ringkasan Profil.
  - Otomatis tersinkron ke tampilan Website, Cetak CV (`AtsResumeDocument`), dan Download PDF ATS (`generateAtsPdf`).

---

## [1.4.0] — 2026-12-04

### Diubah (Changed)
- **Upgrade UI/UX Modern & Profesional (Executive Tech Design)**:
  - Menggunakan tipografi modern `Plus Jakarta Sans` + `JetBrains Mono` dengan hierarki visual tegas dan spasi lega (`max-w-6xl`).
  - Memperbarui palet permukaan ke *Cool Architectural Neutral* (`#F5F7FA` / kartu putih berelevasi halus di Light Mode, `#0B0F17` / `#111827` dengan border hairline di Dark Mode).
  - Menambahkan **Navbar Glass modern dengan scroll-spy otomatis** (pill indikator aktif yang mengikuti posisi baca).
  - Menambahkan **Kartu Ringkasan Eksekutif (Executive Summary)** untuk HRD di samping profil utama (Peran terbaru, Pendidikan & IPK, Teknologi utama, serta ringkasan kontribusi GitHub 12 bulan terakhir).
  - Menyempurnakan tampilan Pengalaman Kerja (kartu 2-kolom dengan indikator kronologi), Proyek Mandiri (segmented control filter + grid 2 kolom), Aktivitas GitHub, Keahlian Teknis (3 kolom terstruktur), dan Kontak (4 kartu interaktif).
  - Format **Cetak CV** & **Download PDF (ATS)** tetap 100% identik dengan CV PDF ATS dan otomatis sinkron dengan `src/data/cv.ts` serta `extraSections`.

---

## [1.3.0] — 2026-12-04

### Ditambahkan (Added)
- **Integrasi Langsung GitHub Contributions & Contribution Activity (`jakfarshodiq230`)**:
  - Script sinkronisasi [scripts/fetch-github-activity.mjs](scripts/fetch-github-activity.mjs) (`npm run sync:github`) yang mengambil kalender kontribusi 1 tahun terakhir (termasuk kontribusi repositori privat yang dianonimkan secara aman) serta ringkasan **Contribution activity** bulanan (commit repositori publik, repositori baru, dan jumlah kontribusi pada repositori privat) ke `src/data/github-activity.json`.
  - Komponen [src/components/GitHubActivitySection.tsx](src/components/GitHubActivitySection.tsx) bergaya editorial dengan kalender heatmap 53 minggu, info tanggal saat hover, dan timeline **Contribution activity** dengan tombol *Show more activity*.
- **Auto-Sync Harian di GitHub Actions**: Workflow `.github/workflows/deploy.yml` kini otomatis menjalankan `npm run sync:github` setiap kali push ke `main` dan terjadwal harian setiap pukul 09.00 WIB (`cron: "0 2 * * *"`).

---

## [1.2.0] — 2026-12-04

### Diubah (Changed)
- **Redesign UI/UX Editorial Non-AI**: Mengubah total desain antarmuka menjadi gaya tipografi Swiss Editorial (`Source Serif 4` + `Inter` + `IBM Plex Mono`, latar ivory `#FAF9F6` / matte charcoal `#121316`) dengan layout dua kolom rapi (judul section di kiri, konten di kanan). Menghapus seluruh elemen klise AI (*badge pill* di setiap judul, kartu terminal `engineer-profile.json`, dot berkedip, kartu statistik 4 kotak, kotak ikon pastel, dan banner CTA besar).
- **Single Source of Truth untuk Website, Cetak CV, & Download PDF**: Menambahkan `extraSections` di `src/data/cv.ts` yang mendukung 4 format dinamis (`bullets`, `paragraph`, `keyValue`, `entries`). Setiap penambahan data/format baru otomatis ikut tampil di Web, Cetak CV, dan file PDF ATS yang diunduh.

### Ditambahkan (Added)
- **Generator PDF ATS Otomatis (`src/lib/generateAtsPdf.ts`)**: Menggunakan `jspdf` untuk menghasilkan file PDF teks vektor (A4, font Times, garis horizontal tegas per section, tanggal rata kanan) yang sesuai 1:1 dengan format `JAKFAR SHODIQ_CV ATS_PKU.pdf` secara otomatis mengikuti bahasa aktif (`ID` / `EN`) dan seluruh data terbaru di `src/data/cv.ts`.
- **Komponen Cetak CV Format ATS (`src/components/AtsResumeDocument.tsx`)**: Layout `@media print` khusus yang tersembunyi di layar namun tampil persis seperti format CV ATS PDF saat tombol **Cetak CV** diklik.

### Dihapus (Removed)
- `src/components/HeroSection.tsx` dan `src/components/BrandIcons.tsx` (digantikan oleh header editorial minimalis di `PortfolioClient.tsx`).

---

## [1.1.0] — 2026-12-04

### Diubah (Changed)
- **Palet Warna Ramah HRD & User**: Mengubah warna dominan dari aksen neon emerald/dark ke **Light Mode profesional (default)** dengan latar *Soft Off-White* (`#F8FAFC`), teks *Deep Slate* (`#1E293B`), dan aksen **Corporate Blue (`#1D4ED8`)** agar nyaman dibaca lama oleh HRD maupun user.
- **Soft Dark Mode**: Menyempurnakan mode gelap menggunakan *Soft Slate Navy* (`#0F172A` / `#162033`) dan aksen *Sky Blue* lembut tanpa efek neon menyilaukan.
- **Hero & Kartu Profil**: Menghapus *neon glow* berlebih dan merapikan kontras warna sintaks pada kartu `engineer-profile.json`.

### File Terdampak
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/components/Navbar.tsx`
- `src/components/HeroSection.tsx`
- `src/components/PortfolioClient.tsx`

### Referensi Commit & Verifikasi
- Commit: `7a3cafb`
- Verifikasi: `npx tsc --noEmit` (lolos), `npm run build` static export ke `./out` (lolos).

---

## [1.0.0] — 2026-12-04

### Ditambahkan (Added)
- **Inisialisasi Proyek Next.js 16 (Static Export)** dengan TypeScript, Tailwind CSS v4, dan `lucide-react` untuk hosting di GitHub Pages (`jakfarshodiq230.github.io`).
- **Pusat Data CV Dwi-Bahasa (`src/data/cv.ts`)** dari dokumen resmi `JAKFAR SHODIQ_CV ATS_PKU.pdf` (Bahasa Indonesia & Bahasa Inggris): profil personal, pendidikan (UIR IPK 3.51), 6 kelompok keahlian teknis, 6 riwayat pengalaman kerja (2018–2026), 8 proyek mandiri, dan 4 sertifikat/pelatihan.
- **Antarmuka Interaktif CV**:
  - Sticky Navbar dengan switcher bahasa (`ID` / `EN`), toggle tema (`Light` / `Dark`), dan menu responsif mobile.
  - Filter kategori proyek (*Semua*, *Enterprise & API*, *POS & Ritel*, *Akademik & Islami*, *AI & Data*).
  - Unduh langsung CV PDF (`public/cv-jakfar-shodiq.pdf`), cetak CV (`@media print`), dan salin email sekali klik.
- **Auto-Deploy GitHub Pages**: Workflow `.github/workflows/deploy.yml` dan `public/.nojekyll`.

### Referensi Commit & Verifikasi
- Commit: `d08593d`
- Verifikasi: `npx tsc --noEmit` (lolos), `npm run build` menghasilkan `./out/index.html`, `./out/.nojekyll`, dan `./out/cv-jakfar-shodiq.pdf`.
