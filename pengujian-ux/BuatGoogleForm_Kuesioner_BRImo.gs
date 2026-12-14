/**
 * Membuat Google Form "Kuesioner Usability — Redesain Konfirmasi Transfer BRImo".
 * Cara pakai: buka https://script.google.com > Proyek baru > tempel seluruh kode ini >
 * Simpan > pilih fungsi buatForm > Jalankan > izinkan akses. Link form muncul di Log eksekusi.
 * Pilihan jawaban sama persis dengan file Analisis_Kuesioner_BRImo.xlsx.
 */
function buatForm() {
  var PROTO = 'https://candid-gecko-094b06.netlify.app/#home&nopanel';
  var PROTO_PENDING = 'https://candid-gecko-094b06.netlify.app/#home&pending&nopanel';
  var SKALA = ['1', '2', '3', '4', '5'];
  var HASIL = ['Berhasil tanpa kesulitan', 'Berhasil tetapi sempat bingung', 'Tidak berhasil'];

  var form = FormApp.create('Kuesioner Usability — Redesain Konfirmasi Transfer BRImo');
  form.setDescription(
    'Terima kasih sudah bersedia membantu. Kuesioner ini menilai rancangan halaman konfirmasi transfer ' +
    'pada prototype aplikasi yang terinspirasi BRImo. Yang dinilai adalah rancangannya, bukan kemampuan Anda.\n\n' +
    '• Prototype ini hanya simulasi. Tidak ada uang sungguhan yang dikirim, dan Anda tidak perlu memasukkan PIN, password, atau data rekening asli.\n' +
    '• Jawaban dipakai hanya untuk tugas kuliah Rekayasa Interaksi (UX) dan ditampilkan tanpa nama.\n' +
    'Waktu pengisian sekitar 10–15 menit.');
  form.setCollectEmail(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('Terima kasih atas partisipasi Anda.');

  form.addCheckboxItem().setTitle('Persetujuan')
    .setChoiceValues(['Saya bersedia mengisi kuesioner ini secara sukarela.']).setRequired(true);

  // Bagian A
  form.addPageBreakItem().setTitle('Bagian A. Profil Responden');
  form.addMultipleChoiceItem().setTitle('A1. Rentang usia')
    .setChoiceValues(['< 18 tahun', '18–22 tahun', '23–30 tahun', '31–40 tahun', '> 40 tahun']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('A2. Pekerjaan')
    .setChoiceValues(['Pelajar/Mahasiswa', 'Karyawan', 'Wiraswasta']).showOtherOption(true).setRequired(true);
  form.addMultipleChoiceItem().setTitle('A3. Apakah Anda memakai aplikasi mobile banking?')
    .setChoiceValues(['BRImo', 'Mobile banking lain', 'Tidak memakai']).setRequired(true);
  form.addMultipleChoiceItem().setTitle('A4. Seberapa sering Anda melakukan transfer lewat mobile banking?')
    .setChoiceValues(['Hampir setiap hari', 'Mingguan', '1–3 kali per bulan', 'Jarang', 'Belum pernah']).setRequired(true);
  form.addMultipleChoiceItem()
    .setTitle('A5. Pernahkah Anda ragu atau salah saat memeriksa detail transfer (nama, rekening, nominal) sebelum menekan Konfirmasi?')
    .setChoiceValues(['Pernah salah transfer', 'Pernah ragu tetapi tidak salah', 'Tidak pernah']).setRequired(true);

  // Bagian B
  form.addPageBreakItem().setTitle('Bagian B. Tugas pada Prototype')
    .setHelpText('Buka link prototype di HP Anda: ' + PROTO + '\n\n' +
      'Skenario: Anda bendahara kelompok belajar dan perlu mengirim iuran kas kepada Dewi Lestari ' +
      '(nasabah BRI, rekening 0021 0100 0123 457). Kerjakan tugas berikut, lalu jawab pertanyaannya.');
  form.addSectionHeaderItem().setTitle('Tugas 1')
    .setHelpText('Kirim Rp 150.000 kepada Dewi sampai muncul halaman konfirmasi. Di halaman konfirmasi, Anda teringat ' +
      'iuran bulan ini Rp 175.000. Perbaiki nominalnya, lalu selesaikan transfer.');
  form.addMultipleChoiceItem().setTitle('B1. Apakah Anda berhasil menyelesaikan Tugas 1?')
    .setChoiceValues(HASIL).setRequired(true);
  form.addParagraphTextItem().setTitle('B2. Jika sempat bingung atau tidak berhasil, di bagian mana?');
  form.addSectionHeaderItem().setTitle('Tugas 2')
    .setHelpText('Setelah transfer berhasil, tunjukkan bukti transaksi kepada Dewi.');
  form.addMultipleChoiceItem().setTitle('B3. Apakah Anda berhasil menemukan bukti transaksi?')
    .setChoiceValues(HASIL).setRequired(true);
  form.addSectionHeaderItem().setTitle('Tugas 3')
    .setHelpText('Buka link berikut: ' + PROTO_PENDING + ' lalu kirim Rp 50.000 kepada Budi Santoso dari daftar penerima. ' +
      'Jika ada hal yang tidak biasa, lakukan apa yang menurut Anda paling tepat.');
  form.addMultipleChoiceItem().setTitle('B4. Apa yang Anda lakukan ketika status transaksi belum pasti?')
    .setChoiceValues(['Memeriksa status transaksi', 'Menghubungi bantuan', 'Ingin mengulang transfer', 'Kembali ke Beranda'])
    .showOtherOption(true).setRequired(true);

  // Bagian C: SUS
  form.addPageBreakItem().setTitle('Bagian C. Penilaian Kemudahan (SUS)')
    .setHelpText('Pilih satu angka untuk setiap pernyataan. 1 = Sangat tidak setuju, 5 = Sangat setuju.');
  var sus = [
    'C1. Saya rasa saya akan sering menggunakan fitur transfer seperti ini.',
    'C2. Saya merasa fitur ini terlalu rumit.',
    'C3. Saya merasa fitur ini mudah digunakan.',
    'C4. Saya membutuhkan bantuan orang lain untuk dapat menggunakan fitur ini.',
    'C5. Saya merasa bagian-bagian fitur ini terhubung dengan baik.',
    'C6. Saya merasa ada terlalu banyak hal yang tidak konsisten pada fitur ini.',
    'C7. Saya rasa kebanyakan orang akan cepat memahami cara menggunakan fitur ini.',
    'C8. Saya merasa fitur ini membingungkan saat digunakan.',
    'C9. Saya merasa yakin saat menggunakan fitur ini.',
    'C10. Saya perlu mempelajari banyak hal sebelum bisa menggunakan fitur ini.'
  ];
  sus.forEach(function (t) { skala(form, t); });

  // Bagian D
  form.addPageBreakItem().setTitle('Bagian D. Halaman Konfirmasi Transfer')
    .setHelpText('1 = Sangat tidak setuju, 5 = Sangat setuju.');
  var konf = [
    'D1. Nama penerima mudah saya temukan dan baca di halaman konfirmasi.',
    'D2. Nomor rekening tujuan mudah saya cocokkan.',
    'D3. Nominal transfer mudah saya baca dan periksa.',
    'D4. Saya tahu cara mengubah data yang salah sebelum konfirmasi.',
    'D5. Saya tahu bahwa transaksi belum diproses sebelum saya menekan Konfirmasi.',
    'D6. Saya yakin data transfer sudah benar sebelum menekan Konfirmasi.',
    'D7. Saya memahami arti status "Transfer Belum Pasti" dan apa yang harus dilakukan.',
    'D8. Bukti transaksi mudah saya temukan setelah transfer berhasil.'
  ];
  konf.forEach(function (t) { skala(form, t); });

  // Bagian E
  form.addPageBreakItem().setTitle('Bagian E. Pertanyaan Terbuka');
  form.addParagraphTextItem().setTitle('E1. Informasi apa yang paling Anda perhatikan di halaman konfirmasi?');
  form.addParagraphTextItem().setTitle('E2. Bagian mana yang paling membingungkan?');
  form.addParagraphTextItem().setTitle('E3. Satu hal apa yang ingin Anda ubah dari rancangan ini?');

  Logger.log('Link untuk responden: ' + form.getPublishedUrl());
  Logger.log('Link edit (untuk Anda): ' + form.getEditUrl());
}

function skala(form, judul) {
  form.addScaleItem().setTitle(judul).setBounds(1, 5)
    .setLabels('Sangat tidak setuju', 'Sangat setuju').setRequired(true);
}
