// Dokumen uji coba sistem pelaporan Bursa Efek Indonesia, dan berita yang
// dicabut karenanya.
//
// LATAR. Antara Agustus dan November 2026 BEI menguji sistem pelaporan
// barunya di lingkungan produksi. Dokumen ujinya tayang di idx.co.id persis
// seperti keterbukaan sungguhan, dan pipeline IDX menerbitkannya sebagai
// berita. Ditemukan 10 Desember 2026: 65 artikel, di antaranya "Dividen Tunai
// DMY-SHM Rp960 per Saham" dan, lebih buruk, berita tentang emiten ASLI yang
// bersumber dari surat uji ("Saham BIMA Disetop Sementara Usai Mogok
// Karyawan", surat bernomor TEST-B007-BIMA). Datanya ikut tampil di agenda,
// rubrik, peristiwa, tema, edisi, dan dua edisi Signal Mingguan.
//
// Dua ciri yang terbukti di dokumen aslinya:
//   - kode emiten uji: DMY-SHM, DMY-OBL, DMY-DIRE, TEST, TEST-SHM, TEST-SHM3,
//     TESTDWHSHM, TESTDWHSH3, TESTSBKD, TESTDIRE03, TES-OBL3, TKS-KORSFU,
//     DUMMYPOC;
//   - nomor surat uji pada emiten asli: TEST-B007-BIMA, TEST.AADI.001,
//     TEST/B031/ubah/20260822, TESTT-B006-29082026-1.
// Kode emiten asli TIDAK pernah berawalan TEST/DUMMY atau DMY-/TES-/TKS-.
// Kode dua huruf (ZP, DR, HD, BQ) ASLI: penerbit waran terstruktur. Jangan
// menyaring menurut panjang kode.
//
// Satu aturan untuk tiga tempat: update-idx.mjs menolak dokumennya sebelum
// sampai ke model, build-pages.mjs mencabut artikel yang sudah telanjur
// terbit, dan periksa-seo.mjs memastikan tidak ada yang lolos ke halaman yang
// masuk Google.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const KODE_UJI = /^(?:DMY|TES|TKS)-|^TEST|^DUMMY/;
// Nomor surat: TEST atau TESTT lalu pemisah - . / dan huruf atau angka.
// Huruf besar saja: "fit and proper test" muncul di ratusan artikel asli.
export const NOMOR_UJI = /\bTESTT?[-.\/][A-Z0-9]/;
// Jejak di teks halaman jadi: kode uji yang tersebut di mana pun, atau nomor
// suratnya. Dipakai pemeriksa situs tayang.
export const JEJAK_UJI = /\b(?:DMY|TES|TKS)-[A-Z]{2,}[0-9]*\b|\bTEST(?:-SHM[0-9]?|DWHSH[M0-9]|SBKD|DIRE[0-9]+)\b|\bDUMMYPOC\b|\bTESTT?[-.\/][A-Z0-9]/;

export function kodeUji(kode) {
  return KODE_UJI.test(String(kode || '').trim().toUpperCase());
}
export function nomorUji(teks) {
  return NOMOR_UJI.test(String(teks || ''));
}

// Artikel yang ciri ujinya terbaca dari datanya sendiri.
export function artikelUji(a) {
  if (!a) return false;
  if (kodeUji(a.emiten)) return true;
  return nomorUji([a.title, a.deck, ...(a.body || [])].join(' '));
}

// Alasan pencabutan, tampil di halaman artikelnya. Pedoman Pemberitaan Media
// Siber Dewan Pers: pencabutan berita wajib disertai alasan dan diumumkan ke
// publik. URL-nya tetap ada; yang diganti isinya.
export const ALASAN = {
  uji: 'Berita ini disusun otomatis dari dokumen uji coba sistem pelaporan ' +
    'Bursa Efek Indonesia, bukan dari keterbukaan informasi yang sebenarnya. ' +
    'Dokumen uji coba bukan pengumuman resmi, jadi angka, tanggal, dan ' +
    'peristiwa yang sempat ditulis di sini tidak bisa dijadikan rujukan.',
  dugaan: 'Dokumen sumber berita ini adalah pengumuman bursa dari masa uji ' +
    'coba sistem pelaporan baru Bursa Efek Indonesia, Agustus sampai Oktober ' +
    '2026. Dokumen itu sudah dihapus dari situs BEI, sama seperti dokumen uji ' +
    'coba lain dari masa tersebut, sehingga isinya tidak bisa lagi dicocokkan ' +
    'dengan dokumen resmi.',
};
export const PENUTUP = 'Kami mohon maaf atas kekeliruan ini. Sejak tanggal ' +
  'pencabutan, sistem kami menolak dokumen uji coba secara otomatis.';

const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
export function labelTanggal(iso) {
  const d = new Date(String(iso).slice(0, 10) + 'T00:00:00Z');
  return isNaN(d.getTime()) ? String(iso) : d.getUTCDate() + ' ' + BULAN[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
}

// Daftar pencabutan yang diputuskan, di assets/data/dicabut.json:
//   { "artikel": [ { "slug": "...", "tanggal": "2026-12-10", "alasan": "uji" } ] }
// Mengembalikan Map slug -> { tanggal, alasan }.
export function muatDicabut() {
  const p = path.join(ROOT, 'assets/data/dicabut.json');
  if (!fs.existsSync(p)) return new Map();
  const data = JSON.parse(fs.readFileSync(p, 'utf8'));
  return new Map((data.artikel || []).filter(x => x && x.slug)
    .map(x => [x.slug, { tanggal: x.tanggal, alasan: ALASAN[x.alasan] ? x.alasan : 'uji' }]));
}
