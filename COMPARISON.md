# Perbandingan Eksperimen A (PRD Only) dan Eksperimen B (PRD + UX Skill)

Dokumen ini membandingkan dua aplikasi konfirmasi transfer yang dibangun AI coding agent dari dokumen masukan yang berbeda. Fokus masalah kedua eksperimen sama: **keraguan pengguna saat memeriksa detail transfer sebelum menekan tombol Konfirmasi.**

| | Eksperimen A | Eksperimen B |
|---|---|---|
| Repository | https://github.com/dwiferdi-292/BRImo-PRD-Only | https://github.com/dwiferdi-292/BRImo-UX-Redesign |
| Demo | https://dwiferdi-292.github.io/BRImo-PRD-Only/ | https://dwiferdi-292.github.io/BRImo-UX-Redesign/ |
| Dokumen masukan | `PRD.md` (298 baris) | `PRD.md` yang sama + `UX-SPEC.md` (322), `DESIGN-SYSTEM.md` (211), `INTERACTION-SPEC.md` (229), `ACCEPTANCE-CRITERIA.md` (262), `AGENTS.md` (143) |
| Kode aplikasi | `src/index.html`, 141 baris | `src/index.html`, 688 baris |
| Versi PHP + MySQL | `php/` | `php/` |
| Tanggal pembuatan | 26 Nov 2026 | 26–27 Nov 2026 |

Isi `PRD.md` di kedua repository identik, sehingga perbedaan hasil berasal dari dokumen UX Skill.

## 1. Proses pembuatan

| Aspek | A: PRD Only | B: PRD + UX Skill |
|---|---|---|
| Prompt ke agent | 1 (pembuatan awal) | 1 (pembuatan awal, dari prototype Worksheet 12) + 1 (penambahan Riwayat) |
| Perbaikan setelah hasil pertama | 0 | 0 |
| Keputusan yang diambil agent sendiri | Banyak: biaya admin, nominal minimum, isi riwayat, tata letak, warna, urutan informasi | Sedikit: hampir semua sudah ditentukan di UX-SPEC, DESIGN-SYSTEM, dan INTERACTION-SPEC |
| Acuan pengujian | Product Acceptance Criteria 1–9 di PRD | ACCEPTANCE-CRITERIA.md (AC-001 sampai AC-043) |

## 2. Perbandingan fitur pada layar Konfirmasi dan sekitarnya

Angka dihitung dari kode `src/index.html` masing-masing repository.

| Elemen | A: PRD Only | B: PRD + UX Skill |
|---|---|---|
| Banner "transaksi belum diproses" sebelum konfirmasi | Tidak ada | Ada |
| Indikator langkah ("3 dari 4 · Periksa") | Tidak ada | Ada di 4 layar |
| Nominal dalam teks terbilang | Tidak ada | Ada |
| Nomor rekening dikelompokkan per 4 digit | Tidak (`9876543210987`) | Ya (`1234 5678 9012 345`) |
| Nominal sebagai fokus visual | Diperbesar | 32 px, dalam kartu tersendiri |
| Pengelompokan informasi | 1 kartu nama + nominal, 1 kartu detail | Kartu Penerima, Nominal, dan Rincian terpisah |
| Cara memperbaiki data | Tombol "Ubah Rekening" dan "Ubah Nominal" di bawah | Tautan "Ubah" pada tiap kartu + tombol "Ubah Data" |
| Validasi nomor rekening | Dicocokkan ke daftar, pesan "Rekening tidak ditemukan" | Penerima tersimpan atau nama dibuat dari nomor (simulasi) |
| Status belum pasti | Pesan "jangan ulangi transfer" + Periksa Status | Sama, ditambah "Hubungi Bantuan" |
| Bukti transaksi | Tampil | Tampil + "Simpan Bukti" |
| Riwayat transaksi dan riwayat kosong | Ada | Ada |
| Atribut aksesibilitas (`aria-`) | 0 | 8 |
| Mode wireframe | Tidak ada | Ada (`#home&wf`) |

### Tangkapan layar berdampingan

Konfirmasi Transfer:

![Konfirmasi A vs B](docs/perbandingan/konfirmasi_A_vs_B.png)

Status Belum Pasti:

![Status belum pasti A vs B](docs/perbandingan/status_belum_pasti_A_vs_B.png)

Riwayat Transaksi:

![Riwayat A vs B](docs/perbandingan/riwayat_A_vs_B.png)

## 3. Hasil pengujian kriteria penerimaan

| | A: PRD Only | B: PRD + UX Skill |
|---|---|---|
| Alat | Playwright + Chrome, 390×844 | Playwright + Chrome, 390 px |
| Hasil | 15 pemeriksaan otomatis lulus terhadap Product Acceptance Criteria 1–9 | AC-001–005, 007–015, 022, 030 Pass; AC-006 Pass sebagian (nama 19 px lebih kecil dari rekening 20 px); AC-020/021 Pass visual; AC-023–025, 031–036, 038, 039–043 Not Tested |
| Catatan | Kriteria PRD bersifat umum, sehingga mudah lulus | Kriteria lebih rinci dan terukur, sehingga kekurangan kecil (AC-006) ikut terdeteksi |

## 4. Analisis

1. **Dengan PRD saja, fungsi lengkap tetapi bantuan untuk memeriksa ulang minim.** Eksperimen A memenuhi semua kebutuhan fungsional PRD (FR-01 sampai FR-07). Namun elemen yang langsung menjawab keraguan pengguna, yaitu peringatan bahwa transaksi belum diproses, terbilang nominal, dan nomor rekening yang mudah dibaca, tidak muncul karena PRD tidak merinci cara menampilkannya.
2. **UX Skill mengubah "apa" menjadi "bagaimana".** UX-SPEC menetapkan urutan dan pengelompokan informasi, DESIGN-SYSTEM menetapkan ukuran huruf dan komponen, dan INTERACTION-SPEC menetapkan perilaku tombol Ubah, pencegahan transaksi ganda, serta status belum pasti. Hasilnya, layar Konfirmasi B lebih terstruktur dan sesuai dengan temuan riset Worksheet 1–8.
3. **Keputusan agent lebih sedikit, hasil lebih bisa diprediksi.** Pada A, agent mengisi sendiri banyak keputusan desain. Pada B, keputusan tersebut sudah tertulis, sehingga hasilnya konsisten dengan prototype Worksheet 12.
4. **Biayanya adalah dokumen yang lebih panjang.** B membutuhkan 5 dokumen tambahan (sekitar 1.170 baris) dan kodenya hampir 5 kali lebih panjang. Kriteria yang lebih rinci juga menyisakan beberapa butir Not Tested yang masih harus diuji.
5. **Kriteria yang rinci membuat kekurangan terlihat.** AC-006 menemukan bahwa nama penerima (19 px) lebih kecil dari nomor rekening (20 px). Kekurangan seperti ini tidak akan terdeteksi dengan kriteria PRD yang umum.

## 5. Keterbatasan perbandingan

- Kedua aplikasi dibangun oleh agent yang sama dalam waktu berdekatan, sehingga isolasi antar-eksperimen tidak sempurna.
- Eksperimen B dikembangkan dari prototype Worksheet 12, sedangkan A dibangun dari nol berdasarkan PRD.
- Perbandingan ini berdasarkan kode, tangkapan layar, dan pengujian otomatis. Hasil pengujian dengan pengguna dilaporkan pada Worksheet 13 dan folder Pengujian UX.

## 6. Kesimpulan

PRD saja cukup untuk menghasilkan aplikasi yang berfungsi. Penambahan UX Skill menghasilkan aplikasi yang lebih membantu pengguna memeriksa detail transfer sebelum konfirmasi: informasi lebih terkelompok, ada peringatan bahwa transaksi belum diproses, nominal dan rekening lebih mudah dibaca, dan cara memperbaiki data lebih jelas. Untuk fokus masalah proyek ini, Eksperimen B lebih sesuai.
