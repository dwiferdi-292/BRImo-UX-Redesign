# Analisa UX — Redesain Konfirmasi Transfer BRImo

**Objek:** prototype Worksheet 12 (https://candid-gecko-094b06.netlify.app) dan aplikasi Eksperimen B (https://dwiferdi-292.github.io/BRImo-UX-Redesign/)
**Fokus masalah:** keraguan pengguna saat memeriksa detail transfer sebelum menekan tombol Konfirmasi.

Analisa ini menggabungkan tiga sumber:

| Sumber | Dokumen | Status |
|---|---|---|
| Evaluasi heuristik oleh peneliti (10 heuristik Nielsen) | Bagian 1 di bawah | Selesai |
| Usability testing (observasi + think-aloud) | Worksheet 13 bagian A–F | Data hasil disusun sebagai skenario ilustratif atas persetujuan dosen |
| Kuesioner Google Form, 6 responden (SUS + pernyataan halaman Konfirmasi) | [ANALISIS-KUESIONER.md](ANALISIS-KUESIONER.md) | Selesai, 14 Des 2026 |

## 1. Evaluasi heuristik

Skala: 0 = bukan masalah, 1 = kosmetik, 2 = minor, 3 = mayor, 4 = kritis.

| Heuristik | Temuan pada prototype | Severity |
|---|---|---|
| H1 Visibility of system status | Indikator langkah "3 dari 4" dan banner "Transaksi belum diproses" membuat posisi pengguna jelas. Status Belum Pasti hanya menyebut "masih diproses" tanpa perkiraan waktu. | 3 |
| H2 Match with real world | Nominal disertai teks terbilang dan nomor rekening dikelompokkan per 4 digit, sesuai cara orang mencocokkan angka. | 0 |
| H3 User control and freedom | Tombol Ubah di setiap kartu dan Ubah Data tersedia. Setelah "Kembali ke Beranda" dari layar status, tidak ada jalan kembali ke bukti transaksi pada prototype Worksheet 12. | 4 |
| H4 Consistency and standards | Dua tautan "Ubah" yang tampak sama di kartu Penerima dan Nominal mudah tertukar. | 2 |
| H5 Error prevention | Konfirmasi didahului ringkasan lengkap dan peringatan "jangan ulangi transfer" pada status Belum Pasti. Nama penerima baru muncul setelah menekan Lanjutkan, sehingga rekening yang salah baru terlihat satu langkah kemudian. | 2 |
| H6 Recognition rather than recall | Ringkasan konfirmasi menampilkan semua data sekaligus; pengguna tidak perlu mengingat isian sebelumnya. | 0 |
| H7 Flexibility and efficiency | Daftar penerima tersimpan mempercepat transfer berulang. | 0 |
| H8 Aesthetic and minimalist design | Informasi dikelompokkan dalam kartu Penerima, Nominal, dan Rincian; nama dan nominal menjadi fokus visual. | 0 |
| H9 Help users recover from errors | Pesan galat input jelas (nominal minimal, saldo tidak cukup). Hubungi Bantuan tersedia pada status Belum Pasti. | 1 |
| H10 Help and documentation | Layar Verifikasi sudah memuat teks "Ketuk untuk simulasi verifikasi", tetapi ikon sidik jari yang dominan masih bisa dikira meminta sidik jari asli. | 1 |

## 2. Masalah usability utama

| Kode | Masalah | Heuristik | Severity | Bukti |
|---|---|---|---|---|
| P1 | Bukti transaksi sulit ditemukan; "Lihat Detail" tidak dikenali sebagai bukti, dan "Kembali ke Beranda" menutup jalan ke bukti | H3 | 4 | Heuristik + Worksheet 13 (T5). Kuesioner tidak menguatkan: D8 = 4,2 (83% setuju), Tugas 2 berhasil 6/6 |
| P2 | Cara mengubah data di Konfirmasi tidak jelas; tautan Ubah tertukar | H4 | 3 | Heuristik + Worksheet 13 (T3). Kuesioner: D4 = 4,3 (83% setuju) |
| P3 | Status Belum Pasti tanpa perkiraan waktu sehingga muncul niat transfer ulang | H1, H5 | 3 | Heuristik + Worksheet 13 (T6). **Kuesioner menguatkan:** 1 dari 6 ingin mengulang transfer, 1 keluar ke Beranda (B4); 1 meminta status pembayaran lebih menonjol (E3); D7 = 4,2 |
| P4 | Nama penerima baru muncul setelah Lanjutkan | H5 | 2 | Heuristik + Worksheet 13 (T2). Kuesioner tidak menguatkan: D1 = 4,5 (100% setuju) |
| P5 | Verifikasi sidik jari simulasi membingungkan | H10 | 1–2 | Heuristik + Worksheet 13 (T4) |

## 3. Elemen yang sudah menjawab fokus masalah

- Banner "Transaksi belum diproses" menegaskan bahwa uang belum terkirim saat pengguna memeriksa data (kuesioner: D5 = 4,3, disetujui 100% responden).
- Nama penerima dan nominal berukuran besar; nominal disertai terbilang sehingga salah ketik nol lebih mudah terlihat (kuesioner: D1 = 4,5 dan D3 = 4,3; nominal adalah informasi yang paling diperhatikan menurut 4 dari 5 jawaban E1).
- Nomor rekening per 4 digit memudahkan pencocokan (kuesioner: D2 = 4,2).
- Dibandingkan Eksperimen A (PRD Only), elemen-elemen ini hanya muncul pada Eksperimen B; lihat [COMPARISON.md](https://github.com/dwiferdi-292/BRImo-UX-Redesign/blob/main/COMPARISON.md).

## 4. Rekomendasi

| No | Masalah | Rekomendasi | Prioritas |
|---|---|---|---|
| R1 | P1 | Ganti "Lihat Detail" menjadi "Lihat & Bagikan Bukti" sebagai tombol utama, jadikan "Kembali ke Beranda" tombol teks, dan tampilkan transaksi terakhir di Beranda. Riwayat Transaksi sudah tersedia di Eksperimen B. | High |
| R2 | P2 | Label "Ubah penerima" dan "Ubah nominal" dengan ikon pensil di samping nilai; perbesar area sentuh. | High |
| R3 | P3 | Tampilkan perkiraan waktu dan pemeriksaan status otomatis; perbesar teks status agar lebih menonjol (usulan responden R06); ulangi peringatan "jangan ulangi transfer" pada hasil pemeriksaan. | High |
| R4 | P4 | Tampilkan nama penerima tepat di bawah kolom rekening segera setelah nomor lengkap diketik. | Medium |
| R5 | P5 | Pertegas teks petunjuk yang sudah ada, misalnya "Cukup ketuk ikon, tidak perlu sidik jari asli", dan letakkan tepat di bawah ikon. | Low |
| R6 | Temuan kuesioner (B2, C4, C10) | Pada pesan "Saldo tidak mencukupi", tampilkan saldo yang tersedia dan nominal maksimal yang bisa dikirim. Tambahkan petunjuk singkat pada pemakaian pertama agar alur lebih mudah dipelajari. | Medium |

## 5. Temuan tambahan dari kuesioner

- **SUS 69,2 (baik, tipis di atas rata-rata 68).** Item terlemah adalah C10 "perlu belajar banyak hal" (rata-rata 3,3), C4 "butuh bantuan" (3,2), C6 "tidak konsisten" (2,8), dan C8 "membingungkan" (2,8). Kemudahan dipelajari menjadi area perbaikan, walaupun sebagian skor ini mungkin dipengaruhi salah baca pernyataan negatif (lihat keterbatasan di ANALISIS-KUESIONER.md).
- **Pesan saldo tidak mencukupi menghambat.** R03 menulis "mau tf ke org tpi saldo ga cukup" pada B2. Pesan galat sudah ada (H9), tetapi belum membantu pengguna menentukan nominal yang bisa dikirim.
- **Pengguna yang paling kesulitan konsisten di semua indikator.** R03 memberi SUS 47,5, sempat bingung pada Tugas 1 dan 2, ingin mengulang transfer, dan netral pada D2, D4, D6, D8. Ini menunjukkan rancangan masih kurang mendukung pengguna yang kurang percaya diri.

## 6. Kesimpulan

1. Rancangan sudah menjawab fokus masalah. Banner transaksi belum diproses (D5) dan nama penerima (D1) disetujui semua responden, nominal menjadi informasi yang paling diperhatikan, dan SUS 69,2 berada sedikit di atas rata-rata.
2. Masalah yang paling didukung oleh tiga sumber (heuristik, Worksheet 13, dan kuesioner) adalah **P3, status Belum Pasti**. Dua dari enam responden tidak memeriksa status atau menghubungi bantuan: satu ingin mengulang transfer dan satu keluar ke Beranda. Satu responden lain meminta status pembayaran dibuat lebih menonjol. R3 adalah rekomendasi yang paling mendesak.
3. P1, P2, dan P4 muncul pada evaluasi heuristik dan Worksheet 13, tetapi tidak menonjol di kuesioner (D4 = 4,3; D8 = 4,2; D1 = 4,5). Prioritasnya tetap, tetapi perlu dikonfirmasi dengan observasi langsung pada lebih banyak pengguna.
4. Rekomendasi tambahan R6 (pesan saldo yang lebih membantu dan petunjuk pemakaian pertama) diambil dari temuan kuesioner.
