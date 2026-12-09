# ACCEPTANCE CRITERIA

## Project: BRImo UX Redesign — Konfirmasi Transfer

**Version:** 1.1
**Status:** Draft

**References:**

- [PRD.md](PRD.md) v1.0
- [UX-SPEC.md](UX-SPEC.md) v1.0
- [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) v1.0
- [INTERACTION-SPEC.md](INTERACTION-SPEC.md) v1.0

---

# 1. Purpose

Mendefinisikan kriteria penerimaan agar aplikasi:

1. Memenuhi kebutuhan pengguna di PRD (berasal dari Worksheet 8).
2. Mengikuti alur UX-SPEC.
3. Memakai komponen visual DESIGN-SYSTEM.
4. Berperilaku sesuai INTERACTION-SPEC.
5. Dapat diuji.

# 2. Acceptance Criteria Convention

Setiap kriteria memiliki ID, Requirement, Expected Result, Priority, dan Verification.

| Priority | Arti |
|---|---|
| Must Have | Wajib terpenuhi |
| Should Have | Penting, tidak menghalangi fungsi utama |
| Could Have | Peningkatan jika waktu memungkinkan |

Verification: Manual Test, Automated Test, Visual Inspection.

---

# 3. Functional Acceptance Criteria

## 3.1 Transfer Destination

### AC-001 — Navigasi ke Transfer
**Priority:** Must Have · **Verification:** Manual Test
Given pengguna di Beranda, When menekan Transfer, Then Menu Transfer terbuka.

### AC-002 — Validasi Rekening
**Priority:** Must Have · **Verification:** Manual Test, Automated Test
Given rekening kosong atau kurang dari 10 digit, When menekan Lanjutkan, Then pesan kesalahan tampil dan pengguna tetap di halaman.

## 3.2 Amount Input

### AC-003 — Validasi Nominal
**Priority:** Must Have · **Verification:** Manual Test, Automated Test
Given nominal kosong atau di bawah batas, When pengguna melihat tombol, Then tombol Lanjutkan ke Konfirmasi nonaktif.

### AC-004 — Nama Penerima Tampil
**Priority:** Must Have · **Verification:** Manual Test
Given rekening valid, When Input Detail terbuka, Then nama penerima, nomor rekening, dan bank tampil (FR-02).

## 3.3 Confirmation

### AC-005 — Ringkasan Lengkap
**Priority:** Must Have · **Verification:** Manual Test, Visual Inspection
Given pengguna di halaman Konfirmasi, Then tampil nama penerima, nomor rekening, bank, nominal, biaya, keterangan, sumber dana, dan total (FR-01).

### AC-006 — Penekanan Visual
**Priority:** Must Have · **Verification:** Visual Inspection
Then nama penerima dan nominal berukuran paling besar di halaman dan terbaca jelas (FR-03, NFR-01).

### AC-007 — Perbaikan Data
**Priority:** Must Have · **Verification:** Manual Test, Automated Test
Given pengguna di Konfirmasi, When menekan Ubah atau Ubah Data, Then kembali ke halaman terkait dan data sebelumnya tetap terisi (FR-04).

### AC-008 — Belum Diproses
**Priority:** Must Have · **Verification:** Manual Test
Then banner menyatakan transaksi belum diproses, dan transaksi baru berlanjut setelah Konfirmasi dan verifikasi.

## 3.4 Verification and Status

### AC-009 — Verifikasi Simulasi
**Priority:** Must Have · **Verification:** Manual Test
When Konfirmasi ditekan, Then tahap Verifikasi terbuka tanpa meminta PIN, OTP, atau password.

### AC-010 — Status Berhasil
**Priority:** Must Have · **Verification:** Manual Test
Given verifikasi selesai pada skenario berhasil, Then tampil penerima, nominal, rekening, bank, waktu, dan nomor referensi (FR-05).

### AC-011 — Status Belum Pasti
**Priority:** Must Have · **Verification:** Manual Test
Given skenario belum pasti, Then tampil penjelasan sederhana, peringatan agar tidak mengulang transfer, dan tombol Periksa Status Transaksi (FR-07).

### AC-012 — Tanpa Tombol Ulang
**Priority:** Must Have · **Verification:** Visual Inspection
Then halaman status belum pasti tidak memiliki tombol untuk mengulang transaksi.

### AC-013 — Bukti Transaksi
**Priority:** Must Have · **Verification:** Manual Test
When Lihat Detail ditekan, Then Bukti Transaksi menampilkan rincian lengkap dan nomor referensi.

### AC-014 — Kembali ke Beranda
**Priority:** Must Have · **Verification:** Manual Test
When Kembali ke Beranda ditekan dari halaman status atau bukti, Then Beranda terbuka.

## 3.5 History

### AC-015 — Riwayat Transaksi
**Priority:** Should Have · **Verification:** Manual Test
Then riwayat menampilkan status dan detail transaksi sebelumnya (FR-06). Riwayat masuk scope (keputusan penulis).

---

# 4. UX and UI Criteria

### AC-020 — Konsistensi Desain
**Priority:** Must Have · **Verification:** Visual Inspection
Warna, huruf, dan komponen mengikuti DESIGN-SYSTEM.

### AC-021 — Bahasa Sederhana
**Priority:** Must Have · **Verification:** Manual Test
Pesan status dan kesalahan menggunakan bahasa mudah dipahami (NFR-02).

### AC-022 — Mobile
**Priority:** Must Have · **Verification:** Manual Test
Aplikasi dapat digunakan pada layar smartphone (NFR-03).

### AC-023 — Feedback
**Priority:** Must Have · **Verification:** Manual Test
Setiap tindakan utama (Lanjutkan, Ubah, Konfirmasi, Periksa Status, Simpan Bukti) memberi respons yang terlihat: perpindahan halaman, pesan, atau toast.

### AC-024 — Empty State
**Priority:** Should Have · **Verification:** Manual Test
Given riwayat tidak berisi transaksi, When Riwayat Transaksi dibuka, Then tampil pesan "Belum ada transaksi." dan tombol Kembali ke Beranda.

### AC-025 — Pemulihan Kesalahan Input
**Priority:** Must Have · **Verification:** Manual Test
Given pesan kesalahan rekening atau nominal tampil, When pengguna memperbaiki isian, Then pesan hilang dan tombol lanjut kembali aktif tanpa memuat ulang halaman.

---

# 5. Design System Acceptance Criteria

### AC-031 — Konsistensi Warna
**Priority:** Must Have · **Verification:** Visual Inspection
Warna primer, netral, dan semantik memakai token DESIGN-SYSTEM; tidak ada warna di luar token.

### AC-032 — Konsistensi Tipografi
**Priority:** Must Have · **Verification:** Visual Inspection
Ukuran dan ketebalan huruf mengikuti skala DESIGN-SYSTEM; nominal di Konfirmasi memakai ukuran terbesar.

### AC-033 — Konsistensi Komponen
**Priority:** Must Have · **Verification:** Visual Inspection
Tombol, input, kartu, banner, dan toast memakai gaya yang sama di semua halaman.

### AC-034 — Indikator Status
**Priority:** Must Have · **Verification:** Visual Inspection
Status Berhasil dan Belum Pasti dibedakan dengan ikon, warna, dan teks, tidak hanya dengan warna.

---

# 6. Non-Functional Criteria

### AC-030 — Tanpa Data Perbankan Asli
**Priority:** Must Have · **Verification:** Manual Test
Aplikasi tidak memproses transaksi nyata, tidak mengakses API bank, dan tidak meminta data rahasia (NFR-04).

### AC-035 — Performa
**Priority:** Should Have · **Verification:** Manual Test
Perpindahan antarhalaman terasa instan (tanpa jeda yang terlihat) kecuali animasi verifikasi simulasi sekitar 1,5 detik.

### AC-036 — Konsistensi Data Antarhalaman
**Priority:** Must Have · **Verification:** Automated Test
Rekening, nama, nominal, dan keterangan yang tampil di Konfirmasi, Status, Bukti, dan Riwayat selalu sama dengan data yang diisi.

### AC-038 — Aksesibilitas Dasar
**Priority:** Should Have · **Verification:** Visual Inspection
Teks utama memiliki kontras cukup, area sentuh tombol minimal 44 px, dan tombol ikon memiliki label aksesibel.

---

# 7. Edge Case Acceptance Criteria

### AC-039 — Saldo Tidak Mencukupi
**Priority:** Must Have · **Verification:** Manual Test
Given nominal ditambah biaya melebihi saldo, Then pesan "Saldo tidak mencukupi" tampil dan tombol Lanjutkan ke Konfirmasi nonaktif.

### AC-040 — Transfer Antarbank
**Priority:** Must Have · **Verification:** Manual Test
Given pengguna memilih Antarbank, Then bank tujuan wajib dipilih dan biaya administrasi Rp 2.500 tampil di Detail, Konfirmasi, dan Bukti.

### AC-041 — Pemeriksaan Status Berulang
**Priority:** Must Have · **Verification:** Manual Test
Given status Belum Pasti, When Periksa Status ditekan pertama kali, Then tampil hasil "masih diproses" beserta jam pemeriksaan; When ditekan lagi, Then status berubah menjadi Berhasil. Tidak ada transaksi baru yang dibuat.

### AC-042 — Ketukan Ganda
**Priority:** Must Have · **Verification:** Manual Test
Given verifikasi atau pemeriksaan status sedang berjalan, When tombol ditekan lagi, Then ketukan diabaikan sehingga tidak terjadi transaksi ganda.

### AC-043 — Transaksi Diproses di Riwayat
**Priority:** Should Have · **Verification:** Manual Test
Given transaksi berstatus diproses di Riwayat, When diketuk, Then halaman Status Belum Pasti terbuka, bukan Bukti Transaksi.

---

# 8. Test Scenarios and Verification

| Skenario | Langkah | Hasil yang diharapkan |
|---|---|---|
| Alur berhasil | Beranda → Transfer → isi rekening → nominal → Konfirmasi → Verifikasi | Status Berhasil lalu Bukti |
| Perbaikan | Konfirmasi → Ubah → ubah nominal → kembali | Data baru tampil di Konfirmasi |
| Belum pasti | Pilih skenario belum pasti → ulangi alur | Status Belum Pasti tanpa tombol ulang |
| Validasi | Rekening pendek, nominal kecil | Pesan kesalahan, tombol nonaktif |
| Antarbank | Pilih Antarbank → bank → rekening → nominal | Biaya Rp 2.500 tampil hingga Bukti |
| Riwayat | Beranda → Riwayat → ketuk transaksi | Bukti (berhasil) atau Status Belum Pasti (diproses) |

---

# 9. Release Acceptance

Aplikasi dinyatakan memenuhi versi 1.0 apabila:

1. Seluruh kriteria Must Have lulus pengujian.
2. Tidak ada bug kritis yang menghalangi alur transfer utama.
3. Data yang tampil di Konfirmasi, Status, Bukti, dan Riwayat konsisten.
4. Status Belum Pasti tidak pernah menawarkan pengulangan transaksi.
5. Tidak ada input PIN, OTP, password, atau data perbankan asli.
6. Tampilan konsisten dengan DESIGN-SYSTEM pada layar smartphone.

Kriteria Should Have dan Could Have yang belum terpenuhi dicatat sebagai pekerjaan lanjutan dan tidak diklaim selesai.

# 10. Release Acceptance Sign-off

| Item | Status |
|---|---|
| Seluruh kriteria Must Have terpenuhi | Lulus pada pengujian otomatis lokal 27 November 2026, kecuali AC-006 sebagian (lihat catatan isu) |
| Hasil pengujian | Pengujian otomatis Playwright pada Chrome, lebar 390 px; belum ada pengujian pada pengguna nyata |
| Catatan isu | AC-006: DESIGN-SYSTEM menetapkan nomor rekening 20 px dan nama penerima 19 px sehingga nama lebih kecil dari nomor rekening; perlu diselaraskan pada revisi berikutnya |

---

# 11. Test Execution Report

| Criteria ID | Test Status | Test Evidence | Notes |
|---|---|---|---|
| AC-001 – AC-005 | Pass | Pengujian otomatis Playwright, Chrome 390 px (27 Nov 2026) | — |
| AC-006 | Pass (sebagian) | Pengukuran ukuran huruf otomatis | Nominal 32 px lulus; nama 19 px lebih kecil dari rekening 20 px |
| AC-007 – AC-015 | Pass | Pengujian otomatis Playwright | — |
| AC-020, AC-021 | Pass (visual) | Tinjauan visual manual | Belum diukur formal |
| AC-022 | Pass | Lebar 390 px tanpa scroll horizontal | — |
| AC-023 – AC-025 | Not Tested | — | Kriteria ditambahkan 9 Des 2026 |
| AC-031 – AC-034 | Not Tested | — | Kriteria ditambahkan 9 Des 2026 |
| AC-030 | Pass | Pemeriksaan kode: tidak ada input password | — |
| AC-035, AC-036, AC-038 | Not Tested | — | Kriteria ditambahkan 9 Des 2026 |
| AC-039 – AC-043 | Not Tested | — | Kriteria ditambahkan 9 Des 2026 |

Status: Pass (terpenuhi), Fail (belum terpenuhi), Blocked (tidak dapat diuji karena dependensi), Not Tested (belum diuji).

Usability testing dengan pengguna dilaporkan terpisah pada Worksheet 13.

**End of ACCEPTANCE-CRITERIA v1.1**
