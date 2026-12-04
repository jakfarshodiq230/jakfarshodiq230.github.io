# Changelog — jakfarshodiq230.github.io

Semua perubahan penting pada proyek website CV & Portofolio **Jakfar Shodiq** didokumentasikan pada file ini.

Format mengacu pada [Keep a Changelog](https://keepachangelog.com/id/1.1.0/) dan penomoran versi mengikuti [Semantic Versioning](https://semver.org/lang/id/) (`MAJOR.MINOR.PATCH`).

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
