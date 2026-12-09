# WIREFRAME & PROTOTYPE — Worksheet 12

## Fitur: Redesain Konfirmasi Transfer BRImo (Eksperimen B — PRD + UX Skill)

**Mata kuliah:** Rekayasa Interaksi (UX)
**Tugas:** Worksheet 12 — Wireframe & Prototype: Make It Real
**Penulis:** Muchammad Dwi Ferdi Ilham Arifin (NIM 202310370311292)
**Fidelity:** Mid-fidelity (grayscale), dirangkai sebagai prototype HTML interaktif
**Catatan:** konsep akademik yang terinspirasi BRImo, bukan aplikasi resmi BRI. Semua data fiktif; tidak ada PIN, OTP, password, atau transaksi nyata.

Fokus rancangan: mengurangi keraguan pengguna saat memeriksa detail transfer sebelum menekan **Konfirmasi** (masalah UX sejak Worksheet 1, kebutuhan dari Worksheet 8).

| Versi | Isi | Link |
|---|---|---|
| Prototype Worksheet 12 (asli, 8 layar) | [`prototype-ws12/index.html`](prototype-ws12/index.html) | https://candid-gecko-094b06.netlify.app |
| Aplikasi Eksperimen B (9 layar, + Riwayat) | [`src/index.html`](src/index.html) | https://dwiferdi-292.github.io/BRImo-UX-Redesign/ |

Kedua versi memiliki tombol **Wireframe / Visual** di panel kiri. Tambahkan `#home&wf` pada URL untuk langsung membuka mode wireframe.

---

## 1. Alur Layar (Screen Architecture Flow)

```mermaid
flowchart LR
    S1["1. Beranda"] -->|Ketuk Transfer| S2["2. Menu Transfer"]
    S2 -->|Isi rekening / pilih penerima tersimpan| S3["3. Input Detail Transfer"]
    S3 -->|Isi nominal, Lanjutkan ke Konfirmasi| S4["4. Konfirmasi Detail Transfer"]
    S4 -->|Ubah Penerima| S2
    S4 -->|Ubah Nominal| S3
    S4 -->|Konfirmasi| S5["5. Verifikasi (simulasi)"]
    S5 -->|Kembali & Periksa Lagi| S4
    S5 -->|Hasil: berhasil| S6["6. Status Berhasil"]
    S5 -->|Hasil: belum pasti| S7["7. Status Belum Pasti"]
    S7 -->|Periksa Status sampai terkonfirmasi| S6
    S6 -->|Lihat Detail| S8["8. Bukti Transaksi"]
    S1 -->|Riwayat| S9["9. Riwayat Transaksi"]
    S9 -->|Transaksi berhasil| S8
    S9 -->|Transaksi diproses| S7
```

| No | Layar | ID halaman | Isi utama | Kebutuhan WS8 / AC |
|---|---|---|---|---|
| 1 | Beranda | PAGE-01 | Saldo, menu Transfer disorot, menu Riwayat, tip "Periksa sebelum konfirmasi" | AC-001 |
| 2 | Menu Transfer (1 dari 4) | PAGE-02 | Tab Sesama BRI / Antarbank, nomor rekening (dikelompokkan 4 digit), penerima tersimpan | US2, AC-002 |
| 3 | Input Detail Transfer (2 dari 4) | PAGE-03 | Kartu penerima (nama, rekening, bank), nominal + chip cepat, keterangan, biaya, estimasi total | US2, AC-003, AC-004 |
| 4 | Konfirmasi Detail Transfer (3 dari 4) | PAGE-04 | Banner "Transaksi belum diproses", kartu Penerima, Nominal (+ terbilang), Biaya/Total, Ubah per kartu | US1, US3, AC-005–008 |
| 5 | Verifikasi (4 dari 4) | PAGE-05 | Ringkasan singkat, sidik jari simulasi, "Kembali & Periksa Lagi" | AC-009 |
| 6 | Status Berhasil | PAGE-06 | Ikon centang, nominal, penerima, waktu, no. referensi, Lihat Detail | US4, AC-010 |
| 7 | Status Belum Pasti | PAGE-06 | Peringatan "Jangan ulangi transfer dulu", 3 langkah, Periksa Status, Hubungi Bantuan | US4, AC-011, AC-012 |
| 8 | Bukti Transaksi | PAGE-07 | Rincian lengkap + no. referensi, Simpan Bukti (simulasi) | US5, AC-013 |
| 9 | Riwayat Transaksi | PAGE-08 | Daftar transaksi + status; empty state "Belum ada transaksi." | US5, AC-015 |

---

## 2. Blueprint Wireframe per Layar

### Layar 1 — Beranda

```text
+---------------------------------------------+
| Redesain Konfirmasi Transfer           (?)  |
| Selamat datang, Dimas Pratama               |
| +-----------------------------------------+ |
| | Saldo Tabungan BRI • 0000 0000 4821     | |
| | Rp 12.450.000                     (eye) | |
| +-----------------------------------------+ |
| [TRANSFER]* [Riwayat] [BRIVA]  [E-Wallet]   |
| [Pulsa]     [Setor]   [QRIS]   [Lainnya]    |
| +-----------------------------------------+ |
| | (i) Periksa sebelum konfirmasi          | |
| +-----------------------------------------+ |
|---------------------------------------------|
| Beranda | Mutasi | QRIS | Riwayat | Akun    |
+---------------------------------------------+
```

![Wireframe Beranda](docs/wireframe/wf_1_home.png)

### Layar 2 — Menu Transfer (langkah 1 dari 4)

```text
+---------------------------------------------+
| <  Transfer                                 |
| [====----------------]       1 dari 4       |
| [ Sesama BRI ] [ Antarbank ]                |
| Nomor rekening tujuan                       |
| [ 1234 5678 9012 345                     ]  |
| ! pesan error inline bila kosong/pendek     |
| Penerima tersimpan                          |
| (AP) ANDI PRATAMA   Bank BRI · 1234 ...     |
| (SR) SITI RAHMAWATI Bank Mandiri · ...      |
| (BS) BUDI SANTOSO   Bank BRI · ...          |
|---------------------------------------------|
| [               Lanjutkan               ]   |
+---------------------------------------------+
```

![Wireframe Menu Transfer](docs/wireframe/wf_2_transfer.png)

### Layar 3 — Input Detail Transfer (langkah 2 dari 4)

```text
+---------------------------------------------+
| <  Detail Transfer                          |
| [========------------]       2 dari 4       |
| +- Rekening penerima ---------- [Ubah] ---+ |
| | (AP) ANDI PRATAMA                       | |
| |      1234 5678 9012 345 · Bank BRI      | |
| +-----------------------------------------+ |
| Nominal transfer                            |
| [ Rp 250.000                             ]  |
| [50 rb] [100 rb] [500 rb] [1 jt]            |
| Keterangan (opsional) [ Patungan makan ]    |
| Biaya administrasi            Gratis (Rp 0) |
| Estimasi total                   Rp 250.000 |
|---------------------------------------------|
| [       Lanjutkan ke Konfirmasi         ]   |
+---------------------------------------------+
```

![Wireframe Detail Transfer](docs/wireframe/wf_3_detail.png)

### Layar 4 — Konfirmasi Detail Transfer (langkah 3 dari 4)

```text
+---------------------------------------------+
| (1)<  Konfirmasi Transfer                   |
| [============--------]       3 dari 4       |
| (2)(i) Transaksi BELUM DIPROSES sebelum     |
|        Anda memverifikasi.                  |
| +- PENERIMA -------------------- [Ubah] --+ |
| | (3) ANDI PRATAMA          (besar, tebal)| |
| | (4) 1234 5678 9012 345    (per 4 digit) | |
| | (5) Bank tujuan                Bank BRI | |
| +-----------------------------------------+ |
| +- NOMINAL TRANSFER ------------ [Ubah] --+ |
| | (6) Rp 250.000            (paling besar)| |
| |     Dua ratus lima puluh ribu rupiah    | |
| +-----------------------------------------+ |
| +-(7)-------------------------------------+ |
| | Biaya administrasi        Gratis (Rp 0) | |
| | Keterangan               Patungan makan | |
| | Sumber dana        Tabungan BRI •• 4821 | |
| | TOTAL TRANSAKSI              Rp 250.000 | |
| +-----------------------------------------+ |
|---------------------------------------------|
| (8)[ Ubah Data ]      (9)[  KONFIRMASI  ]   |
+---------------------------------------------+
```

Anotasi: (1) kembali, (2) banner belum diproses, (3) nama penerima, (4) nomor rekening dikelompokkan, (5) bank, (6) nominal + terbilang, (7) biaya dan total, (8) aksi sekunder, (9) CTA utama.

![Wireframe Konfirmasi](docs/wireframe/wf_4_confirm.png)

### Layar 5 — Verifikasi (langkah 4 dari 4)

```text
+---------------------------------------------+
| <  Verifikasi Transaksi                     |
| [====================]       4 dari 4       |
|        (shield) Verifikasi untuk            |
|                 menyelesaikan               |
| Penerima / Rekening / Total                 |
|            ( sidik jari )                   |
|     Ketuk untuk simulasi verifikasi         |
| ! Mode simulasi: tidak meminta PIN/OTP      |
|---------------------------------------------|
| [        Kembali & Periksa Lagi         ]   |
+---------------------------------------------+
```

![Wireframe Verifikasi](docs/wireframe/wf_5_auth.png)

### Layar 6 — Status Berhasil

```text
+---------------------------------------------+
|                 ( ✓ )                       |
|           Transfer Berhasil                 |
|     Dana telah dikirim ke ANDI PRATAMA      |
|              Rp 250.000                     |
| Penerima / Rekening / Bank / Waktu          |
| No. referensi                SIM-XXXXXXXXXX |
| Simpan nomor referensi sebagai bukti.       |
|---------------------------------------------|
| [             Lihat Detail              ]   |
| [          Kembali ke Beranda           ]   |
+---------------------------------------------+
```

![Wireframe Berhasil](docs/wireframe/wf_6_success.png)

### Layar 7 — Status Belum Pasti

```text
+---------------------------------------------+
|                 ( ⏱ )                       |
|      Status Transfer Belum Pasti            |
| ! Jangan ulangi transfer dulu. Mengulang    |
|   dapat menyebabkan transaksi ganda.        |
| Yang perlu Anda lakukan                     |
|  1. Periksa status dengan tombol di bawah   |
|  2. Catat nomor referensi                   |
|  3. Jika tetap belum jelas, hubungi bantuan |
| Penerima / Nominal / No. referensi          |
| [hasil pemeriksaan + jam]                   |
|---------------------------------------------|
| [       Periksa Status Transaksi        ]   |
| [            Hubungi Bantuan            ]   |
|            Kembali ke Beranda               |
+---------------------------------------------+
```

![Wireframe Belum Pasti](docs/wireframe/wf_7_pending.png)

### Layar 8 — Bukti Transaksi

```text
+---------------------------------------------+
| <  Bukti Transaksi                          |
| +-----------------------------------------+ |
| |        ( ✓ ) Transfer Berhasil          | |
| |             Rp 250.000                  | |
| +-----------------------------------------+ |
| Nama penerima / Rekening / Bank / Nominal   |
| Biaya / Keterangan / Total / Waktu          |
| No. referensi                               |
| Bukti simulasi — bukan dokumen resmi.       |
|---------------------------------------------|
| [        Simpan Bukti (simulasi)        ]   |
| [          Kembali ke Beranda           ]   |
+---------------------------------------------+
```

![Wireframe Bukti](docs/wireframe/wf_8_receipt.png)

### Layar 9 — Riwayat Transaksi

```text
+---------------------------------------------+
| <  Riwayat Transaksi                        |
| Ketuk transaksi untuk melihat bukti/status. |
| +-----------------------------------------+ |
| | SITI RAHMAWATI          Rp 150.000      | |
| | 20 Nov 2026, 14:05      [Berhasil]      | |
| +-----------------------------------------+ |
| | BUDI SANTOSO            Rp 75.000       | |
| +-----------------------------------------+ |
| (empty state: "Belum ada transaksi.")       |
|---------------------------------------------|
| [          Kembali ke Beranda           ]   |
+---------------------------------------------+
```

![Wireframe Riwayat](docs/wireframe/wf_9_history.png)

---

## 3. Wireframe Checklist

| Komponen | Status | Bukti pada wireframe |
|---|---|---|
| Navigation | ✅ | Topbar + tombol kembali di setiap layar, indikator "1–4 dari 4", bottom navigation, Kembali ke Beranda |
| Hierarchy | ✅ | Nominal ukuran terbesar, nama dan rekening tebal, label kecil abu-abu, informasi dikelompokkan dalam kartu |
| CTA | ✅ | Satu tombol utama lebar di bawah setiap layar; aksi sekunder berupa outline/teks |
| Content | ✅ | Nama, rekening per 4 digit, bank, nominal + terbilang, biaya, keterangan, sumber dana, total, waktu, no. referensi |
| Feedback | ✅ | Progress langkah, banner "belum diproses", ikon status, hasil Periksa Status dengan jam, toast |
| Error state | ✅ | Pesan inline: rekening wajib/terlalu pendek, nominal minimum Rp 10.000, saldo tidak mencukupi; tombol nonaktif; status Belum Pasti |
| Empty state | ✅ | Placeholder contoh format pada kolom kosong; Riwayat menampilkan "Belum ada transaksi." |

## 4. Prototype Interactivity

**Flow utama:** Start Screen (Beranda) → Action (Transfer → isi rekening → isi nominal → periksa → Konfirmasi → verifikasi simulasi) → Task Screen (Konfirmasi Detail Transfer) → Result Screen (Transfer Berhasil → Bukti Transaksi).

**Alur koreksi:** Konfirmasi → Ubah Penerima / Ubah Nominal → perbaiki → kembali ke Konfirmasi dengan data terbaru.

**Alur alternatif:** Verifikasi → Status Belum Pasti → Periksa Status → Transfer Berhasil.

**Panel peneliti** (sisi kiri) dapat dipakai untuk berpindah mode Wireframe/Visual, memilih hasil simulasi (Berhasil / Belum Pasti), dan lompat ke layar tertentu. Tambahkan `&nopanel` pada URL untuk menyembunyikannya saat pengujian.
