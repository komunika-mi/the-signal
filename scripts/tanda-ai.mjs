// Penanda "dibuat AI" di dalam berkas gambar ilustrasi.
//
// Halaman artikel sudah menulis "Foto ilustrasi dibuat dengan AI", tapi
// keterangan itu hilang begitu gambarnya disalin, dibagikan, atau dibaca
// Google Gambar. Standar yang dibaca Google untuk label "Dibuat dengan AI"
// adalah metadata IPTC Digital Source Type bernilai trainedAlgorithmicMedia,
// disimpan sebagai XMP di dalam JPEG. Disetujui pemilik 10 Desember 2026.
//
// Ditulis tanpa pustaka: satu segmen APP1 XMP disisipkan sesudah segmen
// JFIF, gambar sendiri tidak disentuh. Aman diulang: berkas yang sudah
// bertanda dilewati.
//
// Pakai:
//   node scripts/tanda-ai.mjs --arsip     tandai ilustrasi AI yang sudah ada
//   node scripts/tanda-ai.mjs --periksa   hitung yang bertanda / belum
// Ilustrasi baru ditandai otomatis oleh buatFoto() di buat-foto.mjs.
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, log, dijalankanLangsung } from './lib.mjs';

export const SUMBER_AI = 'http://cv.iptc.org/newscodes/digitalsourcetype/trainedAlgorithmicMedia';
const NS_XMP = 'http://ns.adobe.com/xap/1.0/\0';

const XMP =
  '<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>' +
  '<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">' +
  '<rdf:Description rdf:about=""' +
  ' xmlns:Iptc4xmpExt="http://iptc.org/std/Iptc4xmpExt/2008-02-29/"' +
  ' xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"' +
  ' Iptc4xmpExt:DigitalSourceType="' + SUMBER_AI + '"' +
  ' photoshop:Credit="Ilustrasi AI, The Signal"/>' +
  '</rdf:RDF></x:xmpmeta><?xpacket end="w"?>';

// Daftar segmen penanda sampai awal data gambar (SOS).
function segmen(buf) {
  if (buf[0] !== 0xFF || buf[1] !== 0xD8) throw new Error('bukan JPEG');
  const hasil = [];
  let i = 2;
  while (i + 4 <= buf.length && buf[i] === 0xFF) {
    const kode = buf[i + 1];
    if (kode === 0xDA) break;
    const panjang = buf.readUInt16BE(i + 2);
    hasil.push({ kode, awal: i, akhir: i + 2 + panjang });
    i += 2 + panjang;
  }
  return hasil;
}

export function bertandaAI(berkas) {
  const buf = fs.readFileSync(berkas);
  return segmen(buf).some(s => s.kode === 0xE1 &&
    buf.subarray(s.awal + 4, s.akhir).toString('latin1').includes(SUMBER_AI));
}

// true kalau berkas baru ditandai, false kalau sudah bertanda.
export function tandaiAI(berkas) {
  const buf = fs.readFileSync(berkas);
  const seg = segmen(buf);
  if (seg.some(s => s.kode === 0xE1 &&
    buf.subarray(s.awal + 4, s.akhir).toString('latin1').includes(SUMBER_AI))) return false;
  const isi = Buffer.concat([Buffer.from(NS_XMP, 'latin1'), Buffer.from(XMP, 'utf8')]);
  const kepala = Buffer.alloc(4);
  kepala[0] = 0xFF; kepala[1] = 0xE1;
  kepala.writeUInt16BE(isi.length + 2, 2);
  const app0 = seg.find(s => s.kode === 0xE0);
  const di = app0 ? app0.akhir : 2;
  fs.writeFileSync(berkas, Buffer.concat([buf.subarray(0, di), kepala, isi, buf.subarray(di)]));
  return true;
}

// Ilustrasi AI di arsip: gambar artikel yang tidak dikreditkan ke sumber
// mana pun. Halaman artikelnya menulis "Foto ilustrasi dibuat dengan AI"
// untuk gambar persis ini, jadi penandanya mengikuti label yang sudah tayang.
// Berkas yang juga dipakai artikel lain sebagai foto sumber TIDAK ditandai.
export function daftarIlustrasiAI() {
  const s = fs.readFileSync(path.join(ROOT, 'assets/js/articles.js'), 'utf8');
  const artikel = JSON.parse(s.slice(s.indexOf('['), s.lastIndexOf(']') + 1));
  const ai = new Set(), asli = new Set();
  for (const a of artikel) {
    if (!a.image) continue;
    (a.kreditFoto ? asli : ai).add(a.image);
  }
  return [...ai].filter(f => !asli.has(f) && /\.jpe?g$/i.test(f) && fs.existsSync(path.join(ROOT, f)));
}

if (dijalankanLangsung(import.meta.url)) {
  const daftar = daftarIlustrasiAI();
  if (process.argv.includes('--arsip')) {
    let baru = 0;
    for (const f of daftar) if (tandaiAI(path.join(ROOT, f))) baru++;
    log('ilustrasi AI: ' + daftar.length + ', baru ditandai ' + baru);
  } else {
    const ada = daftar.filter(f => bertandaAI(path.join(ROOT, f))).length;
    log('ilustrasi AI: ' + daftar.length + ', bertanda ' + ada + ', belum ' + (daftar.length - ada));
  }
}
