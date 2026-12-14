# CHANGELOG — BRImo-UX-Redesign

Format mengikuti Keep a Changelog. Hanya mencatat perubahan yang benar-benar terjadi.

## [2026-12-14] Pengumpulan akhir

### Ditambahkan
- `php/`: versi PHP + MySQL aplikasi (index.php, config.php, db.php, api/transaksi.php) dengan skema dan data contoh `php/database/brimo_transfer.sql`. Tampilan tetap memakai `src/index.html`; rekening dan riwayat transaksi diambil dari database, transaksi baru disimpan lewat API.
- `COMPARISON.md`: perbandingan Eksperimen A (PRD Only) dan B (PRD + UX Skill), dengan tangkapan layar berdampingan di `docs/perbandingan/`.
- `pengujian-ux/`: kuesioner (SUS + pernyataan halaman Konfirmasi), panduan bukti penyebaran, template analisa hasil kuesioner (Excel dengan rumus SUS), dan analisa UX (evaluasi heuristik). Diisi dengan 6 respons Google Form (SUS rata-rata 69,2) dan screenshot bukti penyebaran.
- README: bagian Versi PHP + MySQL dan struktur repository diperbarui.

### Pengujian
- Versi PHP diuji lokal (PHP 8.3 + MariaDB 10.11, setara MySQL di XAMPP): halaman memuat data dari database, transaksi baru tersimpan, pembaruan status Diproses → Berhasil berjalan, dan data tidak valid ditolak dengan kode 422.

## [2026-12-09] Laporan Worksheet 12

### Diubah
- `Laporan_Worksheet_12_BRImo.docx`: ditambah bagian 5 Wireframe & Prototype (Screen Architecture Flow, Wireframe Checklist, Prototype Interactivity Link, Link GitHub), struktur repository terbaru, link prototype dan WIREFRAME.md, serta status kriteria AC v1.1.

## [2026-12-09] Kelengkapan dokumen UX Skill (v1.1)

### Diubah
- UX-SPEC: PAGE-08 Riwayat Transaksi dilengkapi; flow 5.3 (perbaikan data) dan 5.4 (riwayat dan bukti); subbagian 6.1–6.4; Responsive Experience per Desktop/Tablet/Mobile; Empty States per kondisi.
- DESIGN-SYSTEM v1.1: bagian 7 dibagi menjadi 7.1 Ringkasan Konfirmasi, 7.2 Indikator Langkah, 7.3 Indikator Status Transaksi.
- INTERACTION-SPEC v1.1: 3.3 Field Interaction, 3.4 Duplicate Submission Prevention, 11 Empty State Interaction, 12 Responsive Interaction, 13 Data Consistency, 14 Interaction Completion Rules.
- ACCEPTANCE-CRITERIA v1.1: AC-023–025 (UX), AC-031–034 (Design System), AC-035/036/038 (non-fungsional), AC-039–043 (edge case), Release Acceptance, dan Test Execution Report. Kriteria baru berstatus Not Tested.

## [2026-12-09] Struktur repository

### Diubah
- Dokumen dipindah ke halaman depan repository: `PRD/PRD_BRImo.md` → `PRD.md`; `UX-Skill/UX-SPEC.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `ACCEPTANCE-CRITERIA.md` → root. Isi dokumen tidak berubah; tautan antardokumen disesuaikan.

## [2026-12-09] Dokumentasi Worksheet 12

### Ditambahkan
- `WIREFRAME.md`: alur 9 layar (mermaid), blueprint wireframe per layar, wireframe checklist, dan interaktivitas prototype.
- `prototype-ws12/`: kode prototype Worksheet 12 versi asli (versi Netlify yang dipakai pada usability testing Worksheet 13).
- README: bagian Worksheet 12 dan peta dokumen diperbarui.

## [Belum dirilis]

### Ditambahkan
- 2026-11-26: PRD BRImo UX Redesign v1.0 (draft) pada PRD/PRD_BRImo.md dan README.md, isi sama dengan Eksperimen A.
- 2026-11-26: UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md v1.0 (draft) pada UX-Skill/.
- 2026-11-26: AGENTS.md v1.0 (instruksi AI coding agent).
- 2026-11-26: Struktur repository awal (folder src/).

### Catatan sumber
- Nilai desain, alur, dan perilaku interaksi diturunkan dari prototype Worksheet 12 yang dibuat sebelumnya.

### Ditambahkan (implementasi, 2026-11-26)
- Aplikasi statis `src/index.html` (HTML/CSS/JS satu berkas) mengikuti AGENTS.md, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC: 8 layar sesuai spesifikasi ditambah Riwayat Transaksi, mode Wireframe/Visual dan panel simulasi untuk demo.
- Halaman Riwayat Transaksi (PAGE-08) ditambahkan; perilakunya belum didefinisikan di INTERACTION-SPEC (baris 158), jadi memakai asumsi sederhana di bawah.
- `index.html` di root dan `.nojekyll` untuk GitHub Pages; `docs/screenshots/` (visual) dan `docs/wireframe/` (mode wireframe).
- Perbaikan teks: nama persona pada beranda diselaraskan menjadi "Dimas Pratama" sesuai PRD.
- Prompt iterasi ke agent: 1 (pembuatan awal, dari prototype Worksheet 12) + 1 (penambahan Riwayat). Perbaikan setelah hasil pertama: 0.

### Asumsi yang diambil pada bagian yang belum pasti
- Biaya admin Rp 0 ke Bank BRI, Rp 2.500 ke bank lain; minimum Rp 10.000 (sesuai UX-SPEC/prototype).
- Riwayat: 3 transaksi contoh + transaksi baru; ketuk transaksi berhasil membuka Bukti, transaksi diproses membuka Status Belum Pasti.

### Temuan inkonsistensi dokumen (tidak diubah, perlu keputusan penulis)
- DESIGN-SYSTEM menetapkan nomor rekening 20 px dan nama penerima 19 px, sedangkan AC-006 menyatakan nama dan nominal berukuran paling besar. Aplikasi mengikuti DESIGN-SYSTEM; AC-006 terpenuhi untuk nominal (32 px) tetapi nama (19 px) lebih kecil dari nomor rekening (20 px).
- AC-005 mensyaratkan "sumber dana"; PRD FR-01 tidak mencantumkannya.

### Pengujian (Playwright + Chrome, lokal)
- Lulus otomatis: AC-001, 002, 003, 004, 005, 007, 008, 009, 010, 011, 012, 013, 014, 015, 022 (lebar 390 px tanpa scroll horizontal), dan tidak ada input password pada kode (AC-030). Tanpa error JavaScript.
- AC-006: lulus untuk nominal, tidak sepenuhnya untuk nama (lihat temuan).
- AC-020, AC-021 (konsistensi desain, bahasa sederhana): hanya ditinjau visual manual, belum diukur.
- Belum diuji: perangkat nyata, browser selain Chrome, deployment.

### Keterbatasan eksperimen
- Aplikasi B berasal dari prototype Worksheet 12 yang sama dengan sumber UX Skill, sehingga kesesuaiannya dengan dokumen tinggi secara alami. Waktu pengembangan: sesi 2026-11-26 hingga 2026-11-27 (jam mulai/selesai tidak dicatat).

### Diperbarui (dokumen v1.1, 2026-11-27)
- Seluruh tanda yang sebelumnya menandai informasi belum pasti telah diputuskan penulis dan diisi di PRD, README, dan (pada repo B) AGENTS.md serta UX-Skill. Keputusan mengikuti Worksheet 1–8: wawancara tetap berstatus simulasi, riwayat masuk scope (User Story 5), biaya dan batas nominal ditulis sebagai asumsi proyek akademik.
- Catatan: aplikasi pada src/ dibangun dari dokumen v1.0. Perubahan v1.1 menyelaraskan teks dengan keputusan yang sudah dipakai aplikasi dan tidak mengubah kodenya.
- Tanggal unggah ke GitHub: 2026-11-27. Demo GitHub Pages aktif pada hari yang sama.

### Belum dikerjakan
- Deployment.
- Pengujian pada pengguna nyata dan usability test.
