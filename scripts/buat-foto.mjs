// Menambah foto ilustrasi ke pustaka lokal.
//
// CATATAN PENTING: pipeline harian TIDAK memanggil script ini. Berita baru
// memakai ulang foto yang sudah ada lewat assign-images.mjs, jadi biaya
// hariannya nol. Script ini hanya dipakai manual saat pustaka perlu ditambah.
//
// Model default: z_image (0,15 kredit per gambar).
// Hasil uji banding 2026-08-10 dengan prompt identik:
//   gpt_image_2  7 kredit    bagus, tapi 47x lebih mahal tanpa beda berarti
//   z_image      0,15 kredit bersih, fotorealistik, tanpa teks nyasar  <-- dipakai
//   soul_2       0,12 kredit JANGAN: menempel watermark teks besar dan logo palsu
//
// Pakai:
//   node scripts/buat-foto.mjs nama-berkas "prompt lengkap"
//   node scripts/buat-foto.mjs --daftar          (lihat foto yang sudah ada)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { ROOT, log, UA, wajibAlat, dijalankanLangsung } from './lib.mjs';
import { tandaiAI } from './tanda-ai.mjs';

const MODEL = process.env.FOTO_MODEL || 'z_image';
const IMG_DIR = path.join(ROOT, 'assets/img');

// Gaya dasar supaya seluruh pustaka terlihat satu keluarga.
//
// PENTING soal teks: z_image mengacak tulisan persis seperti model lain.
// Terbukti 2026-08-11, prompt "papan kurs money changer" menghasilkan papan
// terbaca jelas berisi nama mata uang palsu (ENGNAL, DAIONAS, CARISAHA), dan
// prompt "meja registrasi RUPS" memunculkan spanduk berbunyi "Kandina Kacing
// Natanla". Keduanya tidak terpakai. Catatan lama yang bilang z_image "bersih
// tanpa teks nyasar" itu keliru: uji pertamanya kebetulan adegan tanpa teks.
//
// Larangan di prompt saja TIDAK cukup kalau adegannya memang menuntut tulisan.
// Aturan sebenarnya ada di PEMILIHAN ADEGAN: jangan minta papan pengumuman,
// spanduk, layar presentasi, atau dokumen yang menghadap kamera. Kalau
// permukaan bertulisan tidak terhindarkan, minta sudut miring, jarak jauh,
// atau di luar fokus supaya terbaca sebagai tekstur, bukan kata.
const GAYA = 'Editorial documentary photograph, Indonesia, natural light, ' +
  'photojournalistic, shallow depth of field, no text overlays, no watermarks, ' +
  'no logos, no readable signage, no lettering facing the camera';

function jalankan(args) {
  return execFileSync('higgsfield', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
}

export function buatFoto(nama, isiPrompt) {
  const tujuan = path.join(IMG_DIR, nama + '.jpg');
  if (fs.existsSync(tujuan)) { log('LEWATI (sudah ada): ' + nama); return false; }

  const prompt = GAYA + '. ' + isiPrompt;
  const tmp = path.join(process.env.TEMP || '/tmp', 'foto-' + nama);

  log('membuat ' + nama + ' dengan ' + MODEL);
  const keluaran = jalankan(['generate', 'create', MODEL,
    '--prompt', prompt, '--aspect_ratio', '4:3', '--wait', '--json']);

  const cocok = keluaran.match(/"result_url"\s*:\s*"([^"]+)"/);
  if (!cocok) throw new Error('tidak ada result_url: ' + keluaran.slice(0, 160));

  execFileSync('curl', ['-sL', cocok[1], '-o', tmp + '.png'], { encoding: 'utf8' });
  // 1200px, bukan 680 lagi. Audit 27 Agustus 2026: SEMUA 756 gambar artikel
// 680px, di bawah ambang 1200px yang disyaratkan Google Discover dan Top
// Stories untuk tampilan gambar besar - padahal situs berita berumur dua
// minggu paling butuh permukaan itu. Ilustrasi AI di-scale ke 1200 (upscale
// ringan dari ~1024 masih mulus untuk ilustrasi); foto sumber dipangkas
// min(1200,iw) - foto jurnalistik TIDAK di-upscale. Ongkos bobot per
// gambar naik ~3x dan itu ditukar sadar dengan kelayakan Discover.
// Gambar lama 680px dibiarkan; upscale merusak, dan Discover menilai
// artikel baru. Catatan lama 25% lebih ringan itu era 680:
  // ringan dari setelan lama (760px q6) tanpa artefak yang kelihatan.
  // Rasio tetap 4:3 karena kartu beranda dan thumbnail terkait memakai 4:3;
  // hanya hero artikel yang 16:9 dan itu memotong tengah, aman untuk foto
  // dokumenter. Kartu terbesar ~340px, jadi 680px cukup untuk layar 2x.
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', tmp + '.png',
    '-vf', 'scale=1200:-2', '-update', '1', '-q:v', '7',
    '-map_metadata', '-1', tujuan], { encoding: 'utf8' });
  fs.rmSync(tmp + '.png', { force: true });
  // -map_metadata -1 di atas membuang semua metadata; penanda AI ditanam
  // sesudahnya (lihat tanda-ai.mjs).
  tandaiAI(tujuan);

  const kb = Math.round(fs.statSync(tujuan).size / 1024);
  log('OK ' + nama + '.jpg (' + kb + ' KB)');
  return true;
}

// Ambil foto ASLI dari halaman sumber, bukan membuat ilustrasi.
//
// Ini jalur yang didahulukan sejak 12 Agustus 2026. Foto rapat Mendag dengan
// Toyota adalah dokumentasi peristiwanya; ilustrasi AI cuma mewakili topiknya.
// Selain lebih jujur, ini juga menghemat kredit: sekitar 70 persen arsip
// berasal dari tvOneNews yang selalu menyertakan foto.
//
// Melewati model gambar sepenuhnya, tapi tetap lewat ffmpeg yang sama supaya
// ukuran, kualitas, dan pembuangan metadata seragam dengan foto lainnya.
export function unduhFoto(nama, url) {
  const tujuan = path.join(IMG_DIR, nama + '.jpg');
  if (fs.existsSync(tujuan)) { log('LEWATI (sudah ada): ' + nama); return false; }

  const tmp = path.join(process.env.TEMP || '/tmp', 'unduh-' + nama);
  try {
    execFileSync('curl', ['-sL', '--max-time', '40', '-A', UA, '-o', tmp, url], { encoding: 'utf8' });
    if (!fs.existsSync(tmp) || fs.statSync(tmp).size < 3000) {
      throw new Error('berkas terlalu kecil, kemungkinan bukan foto');
    }

    // UKURAN GAMBAR diperiksa, bukan ekstensi alamatnya.
    //
    // Ini pengganti syarat ekstensi yang dicabut dari cariFotoUtama pada
    // 14 Agustus 2026. Syarat itu menolak foto sungguhan yang disajikan tanpa
    // akhiran berkas, misalnya /download/33488 milik Kemenperin yang ternyata
    // JPEG 1950x1299. Setelah dicabut, yang perlu ditolak justru perabot
    // halaman: ikon, bendera bahasa, tombol berbagi.
    //
    // Sebagian namanya sudah tersaring BUKAN_FOTO, tapi nama berkas bisa apa
    // saja sedangkan UKURAN tidak bisa berbohong. Ikon memang kecil dan foto
    // berita memang besar, jadi ambang 400 piksel memisahkan keduanya tanpa
    // perlu menebak dari ejaan alamat.
    const ukuran = execFileSync(wajibAlat('ffprobe'), ['-v', 'error',
      '-select_streams', 'v:0', '-show_entries', 'stream=width,height',
      '-of', 'csv=p=0', tmp], { encoding: 'utf8' }).trim();
    const [lebar, tinggi] = ukuran.split(',').map(Number);
    if (!lebar || !tinggi) throw new Error('bukan gambar yang bisa dibaca');
    if (lebar < 400) {
      throw new Error('gambar cuma ' + lebar + 'x' + tinggi +
        ', kemungkinan ikon atau hiasan halaman, bukan foto berita');
    }

    execFileSync(wajibAlat('ffmpeg'), ['-y', '-loglevel', 'error', '-i', tmp,
      '-vf', 'scale=' + String.raw`min(1200\,iw)` + ':-2', '-update', '1', '-q:v', '7',
      '-map_metadata', '-1', tujuan], { encoding: 'utf8' });

    const kb = Math.round(fs.statSync(tujuan).size / 1024);
    log('FOTO ASLI ' + nama + '.jpg (' + kb + ' KB)');
    return true;
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

if (dijalankanLangsung(import.meta.url)) {
  const [arg1, arg2] = process.argv.slice(2);

  if (!arg1 || arg1 === '--daftar') {
    const daftar = fs.readdirSync(IMG_DIR).filter(f => f.endsWith('.jpg')).sort();
    console.log('Pustaka foto (' + daftar.length + '):');
    daftar.forEach(f => console.log('  ' + f.replace('.jpg', '')));
    console.log('\nMenambah: node scripts/buat-foto.mjs nama-berkas "deskripsi adegan"');
    console.log('Setelah menambah, daftarkan namanya di POOL scripts/assign-images.mjs');
    process.exit(0);
  }

  if (!arg2) { console.error('Prompt belum diisi.'); process.exit(1); }
  buatFoto(arg1, arg2);
  console.log('\nJangan lupa daftarkan "' + arg1 + '" ke POOL di scripts/assign-images.mjs,');
  console.log('lalu jalankan: npm run build');
}
