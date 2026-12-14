<?php
// Versi PHP + MySQL dari aplikasi Eksperimen B (PRD + UX Skill).
// Tampilan tetap memakai ../src/index.html. Penerima tersimpan dan riwayat diambil dari database,
// dan setiap transaksi (Berhasil atau Diproses) disimpan lewat api/transaksi.php.
require __DIR__ . '/db.php';

try {
    $tersimpan = [];
    foreach (ambil_rekening() as $r) {
        if ((int) $r['tersimpan'] === 1) {
            $tersimpan[] = ['name' => $r['nama'], 'acc' => $r['nomor'], 'bank' => $r['bank'], 't' => $r['jenis']];
        }
    }
    $riwayat = ambil_transaksi();
} catch (Throwable $e) {
    http_response_code(500);
    exit('Koneksi database gagal. Periksa config.php dan pastikan database/brimo_transfer.sql sudah diimpor. Detail: '
        . htmlspecialchars($e->getMessage()));
}

$html = file_get_contents(__DIR__ . '/../src/index.html');

$simpan = "__save({ref:S.ref,name:S.name,acc:S.acc,bank:S.bank,type:S.type,amount:S.amount,"
    . "fee:(S.type==='bri'?0:2500),note:S.note,time:S.time,status:st});";
$ganti = [
    '/const SAVED=\[.*?\}\];/s'       => 'const SAVED=window.__DB.saved;',
    '/const HIST=\[.*?\}\];/s'        => 'const HIST=window.__DB.history;',
    '/function recordTx\(st\)\{/'     => 'function recordTx(st){' . $simpan,
];
foreach ($ganti as $pola => $baru) {
    $html = preg_replace($pola, str_replace('$', '\\$', $baru), $html, 1, $n);
    if ($n !== 1) {
        http_response_code(500);
        exit('src/index.html tidak cocok dengan versi PHP ini (pola tidak ditemukan: ' . htmlspecialchars($pola) . ').');
    }
}

$data = json_encode(['saved' => $tersimpan, 'history' => $riwayat], JSON_UNESCAPED_UNICODE | JSON_HEX_TAG);
$inject = "<script>window.__DB=$data;\n"
    . "function __save(t){fetch('api/transaksi.php',{method:'POST',headers:{'Content-Type':'application/json'},"
    . "body:JSON.stringify(t)}).catch(()=>{})}</script>\n";
echo str_replace('</head>', $inject . '</head>', $html);
