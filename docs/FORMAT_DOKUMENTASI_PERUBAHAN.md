# Panduan & Format Dokumentasi Setiap Perubahan

Dokumen ini menjadi standar baku untuk mencatat setiap perubahan fitur, tampilan, isi CV, konfigurasi, maupun perbaikan bug pada proyek **jakfarshodiq230.github.io**.

---

## 1. Alur Wajib Setiap Kali Melakukan Perubahan

1. **Lakukan Perubahan Kode / Data CV** (misalnya di `src/data/cv.ts` atau komponen UI).
2. **Verifikasi Lokal**:
   ```powershell
   npx tsc --noEmit
   npm run build
   ```
3. **Catat di `CHANGELOG.md`** menggunakan format di bawah (tambahkan versi baru di bagian paling atas).
4. **Perbarui Dokumen Word (`.docx`)**:
   - Jalankan `python scripts/generate_change_docs.py` untuk memperbarui otomatis `docs/DOKUMENTASI_PROYEK_CV.docx`, **atau**
   - Salin `docs/TEMPLATE_DOKUMENTASI_PERUBAHAN.docx` dan beri nama `docs/CHG-XXX_judul-singkat.docx` untuk dokumentasi perubahan formal terpisah.
5. **Commit & Push** ke `main` dengan format Conventional Commits.

---

## 2. Standar Penomoran Versi (Semantic Versioning)

Format: **`vMAJOR.MINOR.PATCH`**

| Bagian | Kapan Dinaikkan | Contoh |
| :--- | :--- | :--- |
| **MAJOR** (`2.0.0`) | Perubahan besar arsitektur, redesign total, atau perubahan struktur data yang tidak kompatibel | Migrasi framework / redesign total |
| **MINOR** (`1.2.0`) | Penambahan fitur baru, section baru, atau pembaruan tema/tampilan yang signifikan | Tambah halaman blog, tambah foto profil |
| **PATCH** (`1.1.1`) | Perbaikan bug kecil, typo teks CV, update link, atau penyesuaian minor | Perbaiki typo pengalaman kerja, update PDF CV |

---

## 3. Standar Pesan Commit (Conventional Commits)

```text
<tipe>(<lingkup opsional>): <ringkasan singkat imperatif>
```

| Tipe | Kegunaan |
| :--- | :--- |
| `feat` | Menambah fitur atau section baru |
| `fix` | Memperbaiki bug atau kesalahan tampilan/data |
| `style` | Perubahan tampilan, warna, tipografi, atau layout |
| `content` | Pembaruan isi CV (pengalaman, proyek, PDF CV) |
| `docs` | Pembaruan dokumentasi (`README.md`, `CHANGELOG.md`, `.docx`) |
| `chore` | Pembaruan dependensi, konfigurasi build, atau CI/CD |
| `refactor` | Perapian struktur kode tanpa mengubah perilaku |

---

## 4. Template Dokumentasi Perubahan (Copy-Paste untuk Setiap Update)

```markdown
## [CHG-XXX] — Judul Singkat Perubahan

- **Tanggal**          : YYYY-MM-DD
- **Versi Target**     : vX.Y.Z
- **Author**           : Jakfar Shodiq
- **Jenis Perubahan**  : [ ] Fitur Baru  [ ] Perbaikan Bug  [ ] UI/UX  [ ] Konten CV  [ ] Infrastruktur/CI
- **Prioritas/Dampak** : Rendah / Sedang / Tinggi
- **Status**           : Draft / Selesai / Deployed
- **Commit Hash**      : `<hash git>`

### 1. Latar Belakang & Tujuan
Jelaskan alasan perubahan dilakukan dan masalah yang diselesaikan.

### 2. Ringkasan Perubahan (Sebelum vs Sesudah)
- **Sebelum:** Kondisi sebelumnya...
- **Sesudah:** Kondisi setelah diperbarui...

### 3. Daftar File yang Diubah
| File | Jenis Aksi | Ringkasan Perubahan |
| :--- | :--- | :--- |
| `src/...` | Diubah / Ditambah / Dihapus | Penjelasan singkat |

### 4. Hasil Pengujian & Verifikasi
- [ ] `npx tsc --noEmit` lolos tanpa error
- [ ] `npm run build` (Static Export `./out`) lolos tanpa error
- [ ] Uji tampilan Light Mode & Dark Mode (Desktop & Mobile)
- [ ] Uji switcher bahasa ID / EN
- [ ] Uji tautan Unduh CV PDF & kontak

### 5. Catatan Deployment & Rollback
- **Deploy:** Push ke branch `main` (GitHub Actions otomatis deploy ke `https://jakfarshodiq230.github.io`).
- **Rollback:** `git revert <commit-hash>` lalu push ke `main`.
```
