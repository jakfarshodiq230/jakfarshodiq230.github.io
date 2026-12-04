"""
Generate Word (.docx) documentation for jakfarshodiq230.github.io:
1. docs/DOKUMENTASI_PROYEK_CV.docx          — Full project documentation & change log
2. docs/TEMPLATE_DOKUMENTASI_PERUBAHAN.docx — Ready-to-use blank change documentation template

Usage:
    python scripts/generate_change_docs.py
"""

from pathlib import Path
from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches, Pt, RGBColor

ROOT_DIR = Path(__file__).resolve().parent.parent
DOCS_DIR = ROOT_DIR / "docs"
DOCS_DIR.mkdir(parents=True, exist_ok=True)

# Corporate HRD-friendly color palette (matches website theme)
HEX_PRIMARY = "1E3A8A"      # Deep Corporate Navy
HEX_ACCENT = "1D4ED8"       # Royal Blue
HEX_SOFT_BG = "EFF6FF"      # Soft Blue Tint
HEX_ALT_ROW = "F8FAFC"      # Soft Off-White
HEX_BORDER = "CBD5E1"       # Muted Slate Border
HEX_TEXT = "1E293B"         # Deep Slate Ink
HEX_MUTED = "475569"        # Muted Slate

COLOR_PRIMARY = RGBColor(0x1E, 0x3A, 0x8A)
COLOR_ACCENT = RGBColor(0x1D, 0x4E, 0xD8)
COLOR_TEXT = RGBColor(0x1E, 0x29, 0x3B)
COLOR_MUTED = RGBColor(0x47, 0x55, 0x69)
COLOR_WHITE = RGBColor(0xFF, 0xFF, 0xFF)


def set_cell_shading(cell, fill_hex: str) -> None:
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_margins(cell, top=100, bottom=100, left=140, right=140) -> None:
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for side, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def set_table_borders(table, border_hex: str = HEX_BORDER) -> None:
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'  <w:top w:val="single" w:sz="4" w:space="0" w:color="{border_hex}"/>'
        f'  <w:bottom w:val="single" w:sz="4" w:space="0" w:color="{border_hex}"/>'
        f'  <w:left w:val="single" w:sz="4" w:space="0" w:color="{border_hex}"/>'
        f'  <w:right w:val="single" w:sz="4" w:space="0" w:color="{border_hex}"/>'
        f'  <w:insideH w:val="single" w:sz="4" w:space="0" w:color="{border_hex}"/>'
        f'  <w:insideV w:val="single" w:sz="4" w:space="0" w:color="{border_hex}"/>'
        f"</w:tblBorders>"
    )
    tblPr.append(borders)


def configure_base_document(doc: Document, header_text: str) -> None:
    for section in doc.sections:
        section.top_margin = Inches(0.8)
        section.bottom_margin = Inches(0.8)
        section.left_margin = Inches(0.85)
        section.right_margin = Inches(0.85)

        header = section.header
        hp = header.paragraphs[0]
        hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        hrun = hp.add_run(header_text)
        hrun.font.name = "Calibri"
        hrun.font.size = Pt(8.5)
        hrun.font.color.rgb = COLOR_MUTED

        footer = section.footer
        fp = footer.paragraphs[0]
        fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        frun = fp.add_run("Jakfar Shodiq — Dokumentasi Proyek CV Web (jakfarshodiq230.github.io)")
        frun.font.name = "Calibri"
        frun.font.size = Pt(8.5)
        frun.font.color.rgb = COLOR_MUTED

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = COLOR_TEXT
    normal.paragraph_format.space_after = Pt(5)
    normal.paragraph_format.line_spacing = 1.18


def add_title_banner(doc: Document, title: str, subtitle: str) -> None:
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = table.cell(0, 0)
    cell.width = Inches(6.8)
    set_cell_shading(cell, HEX_PRIMARY)
    set_cell_margins(cell, top=220, bottom=220, left=240, right=240)

    p1 = cell.paragraphs[0]
    p1.paragraph_format.space_after = Pt(4)
    r1 = p1.add_run(title)
    r1.bold = True
    r1.font.name = "Calibri"
    r1.font.size = Pt(17)
    r1.font.color.rgb = COLOR_WHITE

    p2 = cell.add_paragraph()
    p2.paragraph_format.space_after = Pt(0)
    r2 = p2.add_run(subtitle)
    r2.font.name = "Calibri"
    r2.font.size = Pt(10)
    r2.font.color.rgb = RGBColor(0xDB, 0xEA, 0xFE)

    doc.add_paragraph()


def add_section_heading(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(12)
    p.paragraph_format.space_after = Pt(5)
    p.paragraph_format.keep_with_next = True

    pPr = p._p.get_or_add_pPr()
    pBdr = parse_xml(
        f'<w:pBdr {nsdecls("w")}>'
        f'  <w:bottom w:val="single" w:sz="8" w:space="3" w:color="{HEX_ACCENT}"/>'
        f"</w:pBdr>"
    )
    pPr.append(pBdr)

    run = p.add_run(text)
    run.bold = True
    run.font.name = "Calibri"
    run.font.size = Pt(13)
    run.font.color.rgb = COLOR_PRIMARY


def add_subheading(doc: Document, text: str) -> None:
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.keep_with_next = True
    run = p.add_run(text)
    run.bold = True
    run.font.name = "Calibri"
    run.font.size = Pt(11)
    run.font.color.rgb = COLOR_ACCENT


def add_bullet(doc: Document, lead: str, body: str) -> None:
    p = doc.add_paragraph(style="List Bullet")
    p.paragraph_format.space_after = Pt(3)
    if lead:
        r_lead = p.add_run(lead + " ")
        r_lead.bold = True
        r_lead.font.color.rgb = COLOR_TEXT
    r_body = p.add_run(body)
    r_body.font.color.rgb = COLOR_TEXT


def add_styled_table(doc: Document, headers: list[str], rows: list[list[str]], col_widths: list[float]) -> None:
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(table)

    # Header row
    hdr_cells = table.rows[0].cells
    for idx, text in enumerate(headers):
        cell = hdr_cells[idx]
        cell.width = Inches(col_widths[idx])
        cell.vertical_alignment = WD_ALIGN_VERTICAL.CENTER
        set_cell_shading(cell, HEX_PRIMARY)
        set_cell_margins(cell, top=100, bottom=100, left=120, right=120)
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(text)
        r.bold = True
        r.font.size = Pt(9.5)
        r.font.color.rgb = COLOR_WHITE

    # Body rows
    for r_idx, row_data in enumerate(rows):
        cells = table.rows[r_idx + 1].cells
        bg = HEX_ALT_ROW if r_idx % 2 == 1 else "FFFFFF"
        for c_idx, val in enumerate(row_data):
            cell = cells[c_idx]
            cell.width = Inches(col_widths[c_idx])
            cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP
            set_cell_shading(cell, bg)
            set_cell_margins(cell, top=85, bottom=85, left=120, right=120)
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            r = p.add_run(val)
            r.font.size = Pt(9.5)
            r.font.color.rgb = COLOR_TEXT
            if c_idx == 0:
                r.bold = True

    doc.add_paragraph()


def add_kv_table(doc: Document, pairs: list[tuple[str, str]]) -> None:
    table = doc.add_table(rows=len(pairs), cols=2)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(table)
    for idx, (k, v) in enumerate(pairs):
        c0, c1 = table.rows[idx].cells
        c0.width = Inches(2.1)
        c1.width = Inches(4.7)
        set_cell_shading(c0, HEX_SOFT_BG)
        set_cell_shading(c1, "FFFFFF")
        set_cell_margins(c0, top=80, bottom=80, left=120, right=120)
        set_cell_margins(c1, top=80, bottom=80, left=120, right=120)

        p0 = c0.paragraphs[0]
        p0.paragraph_format.space_after = Pt(0)
        r0 = p0.add_run(k)
        r0.bold = True
        r0.font.size = Pt(9.5)
        r0.font.color.rgb = COLOR_PRIMARY

        p1 = c1.paragraphs[0]
        p1.paragraph_format.space_after = Pt(0)
        r1 = p1.add_run(v)
        r1.font.size = Pt(9.5)
        r1.font.color.rgb = COLOR_TEXT

    doc.add_paragraph()


def build_project_documentation() -> Path:
    doc = Document()
    configure_base_document(doc, "DOKUMENTASI PROYEK & CHANGE LOG — v1.1.0")

    add_title_banner(
        doc,
        "DOKUMENTASI PROYEK & RIWAYAT PERUBAHAN",
        "Website CV & Portofolio Interaktif — Jakfar Shodiq (https://jakfarshodiq230.github.io)",
    )

    # 1. Informasi Proyek
    add_section_heading(doc, "1. Informasi Umum Proyek")
    add_kv_table(
        doc,
        [
            ("Nama Proyek", "Website CV & Portofolio Interaktif Jakfar Shodiq"),
            ("Repository GitHub", "https://github.com/jakfarshodiq230/jakfarshodiq230.github.io"),
            ("URL Produksi", "https://jakfarshodiq230.github.io"),
            ("Versi Saat Ini", "v1.1.0 (Terakhir diperbarui: 2026-12-04)"),
            ("Tech Stack", "Next.js 16 (Static Export), React 19, TypeScript, Tailwind CSS v4, Lucide React"),
            ("Deployment", "GitHub Pages otomatis melalui GitHub Actions (.github/workflows/deploy.yml)"),
            ("Pemilik / Author", "Jakfar Shodiq — Full Stack Software Engineer"),
        ],
    )

    # 2. Arsitektur & Struktur File
    add_section_heading(doc, "2. Struktur Direktori & Komponen Utama")
    add_styled_table(
        doc,
        ["Path File", "Peran / Fungsi Utama"],
        [
            ["src/data/cv.ts", "Pusat data CV dwi-bahasa (ID & EN): profil, pendidikan, keahlian, pengalaman, proyek, sertifikat."],
            ["src/components/Navbar.tsx", "Navigasi sticky, switcher bahasa ID/EN, tombol tema Light/Dark, unduh CV, dan menu mobile."],
            ["src/components/HeroSection.tsx", "Section pembuka, tombol aksi utama (Unduh PDF, Kontak, Cetak), metrik karier, kartu profil JSON."],
            ["src/components/PortfolioClient.tsx", "Orkestrator state tema/bahasa dan seluruh section utama (About, Skills, Timeline, Projects, Contact)."],
            ["src/components/BrandIcons.tsx", "Ikon SVG khusus untuk GitHub dan LinkedIn."],
            ["src/app/layout.tsx & globals.css", "Konfigurasi SEO/OpenGraph, Google Fonts, anti-flash theme script, Tailwind CSS v4, & print stylesheet."],
            ["public/cv-jakfar-shodiq.pdf", "Berkas CV ATS PDF yang diunduh pengunjung melalui tombol Unduh CV."],
            ["next.config.ts", "Konfigurasi static export (output: 'export', trailingSlash: true, images.unoptimized: true)."],
            [".github/workflows/deploy.yml", "Pipeline CI/CD otomatis: install, build static ./out, upload artifact, dan deploy ke GitHub Pages."],
            ["CHANGELOG.md & docs/", "Catatan riwayat perubahan versi, SOP dokumentasi, serta dokumen Word (.docx)."],
        ],
        [2.3, 4.5],
    )

    # 3. Riwayat Perubahan (Change Log)
    add_section_heading(doc, "3. Riwayat Perubahan (Change Log)")

    add_subheading(doc, "CHG-002 | Versi 1.1.0 — Penyempurnaan Palet Warna Ramah HRD & User (2026-12-04)")
    add_kv_table(
        doc,
        [
            ("ID Perubahan / Commit", "CHG-002 / 7a3cafb"),
            ("Jenis Perubahan", "UI/UX & Styling"),
            ("Tujuan", "Meningkatkan kenyamanan baca jangka panjang bagi HRD/recruiter maupun user di layar terang dan gelap."),
            ("Sebelum", "Default Dark Mode gelap pekat (#080d16) dengan aksen neon emerald/cyan dan ambient glow."),
            ("Sesudah", "Default Light Mode profesional (#F8FAFC) dengan teks Deep Slate (#1E293B) dan aksen Corporate Blue (#1D4ED8), plus Soft Dark Mode (#0F172A) via tombol toggle."),
            ("File Diubah", "globals.css, layout.tsx, Navbar.tsx, HeroSection.tsx, PortfolioClient.tsx"),
            ("Hasil Verifikasi", "Lolos npx tsc --noEmit, lolos npm run build static export, dan berhasil push ke origin/main."),
        ],
    )

    add_subheading(doc, "CHG-001 | Versi 1.0.0 — Inisialisasi Website CV Next.js & Deploy GitHub Pages (2026-12-04)")
    add_kv_table(
        doc,
        [
            ("ID Perubahan / Commit", "CHG-001 / d08593d"),
            ("Jenis Perubahan", "Inisialisasi Fitur Utama & Infrastruktur CI/CD"),
            ("Tujuan", "Membangun website CV online interaktif berbasis Next.js Static Export yang langsung terhubung ke GitHub Pages."),
            ("Cakupan Utama", "Konversi lengkap CV ATS PDF ke data terstruktur dwi-bahasa (ID/EN), filter 8 proyek, timeline 6 pengalaman kerja, tombol Unduh PDF, cetak CV, salin email, dan workflow GitHub Actions."),
            ("File Ditambahkan", "20 file (Next.js App Router, komponen UI, cv.ts, PDF CV, .nojekyll, deploy.yml, README.md)."),
            ("Hasil Verifikasi", "Lolos TypeScript check & static build (./out/index.html, .nojekyll, cv-jakfar-shodiq.pdf), push sukses ke origin/main."),
        ],
    )

    # 4. SOP & Standar Dokumentasi Setiap Perubahan
    add_section_heading(doc, "4. Standar Prosedur Dokumentasi Setiap Perubahan")
    add_bullet(doc, "Langkah 1 — Perbarui Kode / Data:", "Edit file terkait (misalnya src/data/cv.ts untuk pembaruan pengalaman atau proyek baru).")
    add_bullet(doc, "Langkah 2 — Uji Build Lokal:", "Jalankan 'npx tsc --noEmit' dan 'npm run build' untuk memastikan tidak ada error kompilasi maupun static export.")
    add_bullet(doc, "Langkah 3 — Catat di CHANGELOG.md:", "Tambahkan blok versi baru sesuai Semantic Versioning (MAJOR.MINOR.PATCH) di bagian paling atas CHANGELOG.md.")
    add_bullet(doc, "Langkah 4 — Dokumentasi Word (.docx):", "Salin file docs/TEMPLATE_DOKUMENTASI_PERUBAHAN.docx menjadi docs/CHG-XXX_nama-perubahan.docx atau perbarui script scripts/generate_change_docs.py lalu jalankan ulang.")
    add_bullet(doc, "Langkah 5 — Commit & Deploy:", "Gunakan pesan commit standar (feat:, fix:, style:, content:, docs:, chore:) lalu push ke branch main agar GitHub Actions men-deploy otomatis.")

    add_subheading(doc, "Panduan Singkat Penomoran Versi & Prefix Commit")
    add_styled_table(
        doc,
        ["Prefix Commit", "Dampak Versi", "Contoh Penggunaan"],
        [
            ["feat:", "MINOR (1.x.0)", "feat: tambah section testimoni atau halaman detail proyek"],
            ["style:", "MINOR / PATCH", "style: sesuaikan palet warna dan spasi kartu pengalaman"],
            ["content:", "PATCH (1.1.x)", "content: perbarui pengalaman kerja terbaru & file PDF CV"],
            ["fix:", "PATCH (1.1.x)", "fix: perbaiki tautan LinkedIn dan tampilan menu mobile"],
            ["docs:", "PATCH (1.1.x)", "docs: tambahkan dokumen CHG-003 dan perbarui CHANGELOG.md"],
            ["chore:", "PATCH (1.1.x)", "chore: perbarui versi Next.js dan workflow GitHub Actions"],
        ],
        [1.4, 1.4, 4.0],
    )

    out_path = DOCS_DIR / "DOKUMENTASI_PROYEK_CV.docx"
    doc.save(out_path)
    return out_path


def build_change_template() -> Path:
    doc = Document()
    configure_base_document(doc, "TEMPLATE FORMULIR DOKUMENTASI PERUBAHAN (CHANGE LOG)")

    add_title_banner(
        doc,
        "FORMULIR DOKUMENTASI PERUBAHAN (CHANGE LOG)",
        "Template Baku Setiap Pembaruan Proyek — jakfarshodiq230.github.io",
    )

    # Section 1: Identitas Perubahan
    add_section_heading(doc, "1. Identitas Perubahan")
    add_kv_table(
        doc,
        [
            ("ID Perubahan", "CHG-00X  (contoh: CHG-003)"),
            ("Judul Perubahan", "[Isi judul singkat & jelas]"),
            ("Tanggal Perubahan", "YYYY-MM-DD"),
            ("Versi Sebelum → Sesudah", "v1.1.0 → v1.X.X"),
            ("Author / Pelaksana", "Jakfar Shodiq"),
            ("Jenis Perubahan", "[ ] Fitur Baru   [ ] Perbaikan Bug   [ ] UI/UX   [ ] Konten CV   [ ] CI/CD & Infra"),
            ("Tingkat Dampak", "[ ] Rendah   [ ] Sedang   [ ] Tinggi"),
            ("Referensi Commit / PR", "[Hash commit GitHub, contoh: a1b2c3d]"),
            ("Status", "[ ] Draft   [ ] Review   [ ] Selesai   [ ] Deployed"),
        ],
    )

    # Section 2: Latar Belakang & Tujuan
    add_section_heading(doc, "2. Latar Belakang & Tujuan Perubahan")
    p = doc.add_paragraph(
        "[Jelaskan alasan perubahan ini diperlukan, masalah yang ditemukan, atau kebutuhan HRD/user yang ingin dipenuhi.]"
    )
    p.runs[0].font.color.rgb = COLOR_MUTED

    # Section 3: Perbandingan Sebelum vs Sesudah
    add_section_heading(doc, "3. Ringkasan Perubahan (Sebelum vs Sesudah)")
    add_styled_table(
        doc,
        ["Aspek", "Kondisi Sebelum Perubahan", "Kondisi Sesudah Perubahan"],
        [
            ["Tampilan / UI", "[Isi kondisi awal]", "[Isi kondisi baru]"],
            ["Fungsionalitas / Data", "[Isi kondisi awal]", "[Isi kondisi baru]"],
            ["Performa / SEO / Lainnya", "[Isi kondisi awal]", "[Isi kondisi baru]"],
        ],
        [1.6, 2.6, 2.6],
    )

    # Section 4: Daftar File yang Dimodifikasi
    add_section_heading(doc, "4. Daftar File yang Diubah")
    add_styled_table(
        doc,
        ["Path File", "Aksi (Tambah/Ubah/Hapus)", "Detail Perubahan Singkat"],
        [
            ["src/data/cv.ts", "Ubah", "[Contoh: Tambah proyek baru pada array projects]"],
            ["src/components/...", "Ubah / Tambah", "[Contoh: Penyesuaian layout komponen]"],
            ["CHANGELOG.md", "Ubah", "[Catat rilis versi terbaru]"],
        ],
        [2.2, 1.6, 3.0],
    )

    # Section 5: Checklist Pengujian & Verifikasi
    add_section_heading(doc, "5. Checklist Pengujian & Verifikasi")
    add_styled_table(
        doc,
        ["Status", "Item Pengujian", "Catatan Hasil"],
        [
            ["[ ]", "TypeScript Check (npx tsc --noEmit)", "0 error"],
            ["[ ]", "Static Export Build (npm run build)", "Folder ./out terbentuk lengkap"],
            ["[ ]", "Tampilan Light Mode & Dark Mode", "Kontras teks nyaman dibaca"],
            ["[ ]", "Responsif Desktop & Mobile", "Tidak ada overflow horizontal"],
            ["[ ]", "Switcher Bahasa ID / EN", "Seluruh label & isi terjemahan konsisten"],
            ["[ ]", "Tautan Unduh CV PDF, Email, GitHub, LinkedIn", "Semua link aktif & valid"],
        ],
        [0.8, 3.2, 2.8],
    )

    # Section 6: Deployment & Rollback
    add_section_heading(doc, "6. Catatan Deployment & Rencana Rollback")
    add_kv_table(
        doc,
        [
            ("Metode Deployment", "Git push ke branch main → GitHub Actions otomatis build & deploy ke GitHub Pages."),
            ("URL Verifikasi Live", "https://jakfarshodiq230.github.io"),
            ("Langkah Rollback", "Jalankan 'git revert <commit_hash>' lalu 'git push origin main' jika ditemukan kendala di produksi."),
            ("Catatan Tambahan", "[Tambahkan catatan khusus, lampiran screenshot sebelum/sesudah jika diperlukan]"),
        ],
    )

    out_path = DOCS_DIR / "TEMPLATE_DOKUMENTASI_PERUBAHAN.docx"
    doc.save(out_path)
    return out_path


if __name__ == "__main__":
    p1 = build_project_documentation()
    p2 = build_change_template()
    print(f"Generated: {p1}")
    print(f"Generated: {p2}")
