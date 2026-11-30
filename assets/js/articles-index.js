// Indeks ramping untuk beranda dan berita.html: kartu + pencarian saja,
// tanpa badan artikel. Diturunkan dari articles.js oleh bake-root.mjs -
// jangan diedit manual, dan JANGAN memuat articles.js dari halaman mana
// pun: 45% isinya tidak pernah dipakai browser dan ukurannya tumbuh
// mengikuti arsip.
var ARTICLES = [
 {
  "slug": "kemendag-dan-bi-perpanjang-kerja-sama-ekspor-umkm",
  "category": "UMKM",
  "title": "Kemendag dan BI Perpanjang Kerja Sama [Ekspor] UMKM",
  "deck": "Kemendag dan Bank Indonesia memperpanjang MoU sinergi pengembangan UMKM, menyasar perluasan pasar ekspor hingga pemerataan harga pangan antarwilayah.",
  "date": "30 November 2026",
  "image": "assets/img/kemendag-dan-bi-perpanjang-kerja-sama-ekspor-umkm.jpg",
  "imageV": "mx3h3p6d",
  "tags": [
   "UMKM",
   "Kemendag",
   "Bank Indonesia",
   "Ekspor"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kemendag-dan-bank-indonesia-terus-memperkuat-sinergi-mengembangkan-umkm",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "ri-ue-incar-dagang-us-50-miliar-saat-cepa-berlaku-2027",
  "category": "Global",
  "title": "RI-UE Incar Dagang [US$50] Miliar Saat CEPA Berlaku 2027",
  "deck": "Kemendag menargetkan nilai dagang Indonesia-Uni Eropa naik dari sekitar US$30 miliar menjadi US$50 miliar dalam lima tahun usai I-EU CEPA berlaku awal 2027.",
  "date": "30 November 2026",
  "image": "assets/img/ri-ue-incar-dagang-us-50-miliar-saat-cepa-berlaku-2027.jpg",
  "imageV": "mx3h3sep",
  "tags": [
   "I-EU CEPA",
   "Uni Eropa",
   "Kemendag",
   "perdagangan internasional"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/mendag-busan-optimistis-perdagangan-indonesia-ue-capai-usd-50-miliar-dalam-lima-tahun",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "hut-ke-62-golkar-bazar-umkm-gandeng-150-tenant-di-bogor",
  "category": "UMKM",
  "title": "HUT ke-62 Golkar, Bazar [UMKM] Gandeng 150 Tenant di Bogor",
  "deck": "Partai Golkar menggelar bazar UMKM dengan 150 tenant dan 30.000 porsi makanan di puncak HUT ke-62 di Bogor, didukung Kementerian UMKM.",
  "date": "30 November 2026",
  "image": "assets/img/hut-ke-62-golkar-bazar-umkm-gandeng-150-tenant-di-bogor.jpg",
  "imageV": "mx3h3sx9",
  "tags": [
   "UMKM",
   "Golkar",
   "Bogor"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481187-dukung-umkm-partai-golkar-sediakan-30-ribu-porsi-makanan-di-puncak-hut-ke-62"
 },
 {
  "slug": "obligasi-berkelanjutan-vi-inkp-tahap-iv-penawaran-rp1-5-triliun",
  "category": "Aksi Korporasi",
  "title": "Obligasi Berkelanjutan VI INKP Tahap IV: [Penawaran] Rp1,5 Triliun",
  "deck": "INKP menawarkan obligasi Rp1,5 triliun, sukuk mudharabah Rp500 miliar, dan obligasi dolar AS US$25 juta tahap baru; masa penawaran 11-14 Desember 2026.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INKP",
   "Obligasi",
   "Sukuk Mudharabah",
   "Obligasi USD"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_INKP_E019_d83cb235-1ac5-4f25-9329-74d8fda5aca6-20261130213834.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nest-bentuk-jv-swiftlet-life-science-setor-rp1-8-miliar-49",
  "category": "Aksi Korporasi",
  "title": "NEST Bentuk [JV] Swiftlet Life Science, Setor Rp1,8 Miliar (49%)",
  "deck": "PT Esta Indonesia Tbk menyetor Rp1,837 miliar untuk 49% saham di perusahaan patungan baru, PT Swiftlet Life Science Industry, bersama mitra dari luar negeri.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NEST",
   "joint venture",
   "walet",
   "ekspansi bisnis"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_NEST_E019_d8bc47f5-a91f-4bf7-bd8f-0866c970d283-20261130212733.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "proyek-gas-mako-bidik-produksi-perdana-kuartal-iv-2027",
  "category": "Energi",
  "title": "Proyek Gas Mako Bidik Produksi [Perdana] Kuartal IV 2027",
  "deck": "SKK Migas dan mitra memulai konversi rig menjadi fasilitas produksi gas untuk Lapangan Mako, menyasar produksi perdana kuartal IV 2027 guna memasok listrik Batam.",
  "date": "30 November 2026",
  "image": "assets/img/proyek-gas-mako-bidik-produksi-perdana-kuartal-iv-2027.jpg",
  "imageV": "mx3h3tdd",
  "tags": [
   "gas",
   "Batam",
   "SKK Migas",
   "energi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481184-siapkan-pasokan-gas-batam-proyek-lapangan-mako-mulai-konversi-mopu"
 },
 {
  "slug": "rupslb-gmfi-8-desember-right-issue-22-miliar-saham-diajukan",
  "category": "Aksi Korporasi",
  "title": "RUPSLB GMFI 8 Desember: [Right Issue] 22 Miliar Saham Diajukan",
  "deck": "GMFI menjadwalkan RUPSLB pada 8 Desember 2026 untuk menyetujui penerbitan maksimal 22,03 miliar saham Seri B baru dengan nilai nominal Rp19 per saham guna mendanai ekspansi usaha.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GMFI",
   "rights issue",
   "RUPSLB",
   "Danantara Asset Management"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_GMFI_E019_12428104-7451-484f-ba8d-b5b0f08eb080-20261130203515.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "esdm-kirim-108-pengawas-ke-1-400-spbu-jaga-subsidi-bbm",
  "category": "Energi",
  "title": "ESDM Kirim 108 Pengawas ke [1.400] SPBU Jaga Subsidi BBM",
  "deck": "Kementerian ESDM menerjunkan 108 peserta Program Pengawal Energi 2026 untuk mengawasi penyaluran BBM bersubsidi di 1.400 SPBU di 31 provinsi mulai pekan ini.",
  "date": "30 November 2026",
  "image": "assets/img/esdm-kirim-108-pengawas-ke-1-400-spbu-jaga-subsidi-bbm.jpg",
  "imageV": "mx3atr6l",
  "tags": [
   "BBM subsidi",
   "ESDM",
   "SPBU",
   "Pengawal Energi"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/kawal-1400-spbu-di-31-provinsi-wamen-yuliot-ingatkan-pengawal-energi-jaga-subsidi-tepat-sasaran",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "hpe-kakao-turun-5-4-persen-harga-acuan-cpo-juga-turun",
  "category": "Industri",
  "title": "HPE Kakao Turun 5,4 Persen, Harga Acuan [CPO] Juga Turun",
  "deck": "Kemendag menetapkan harga patokan ekspor kakao turun 5,38 persen dan harga referensi sawit turun 2,83 persen untuk Desember 2026, sementara harga getah pinus justru naik.",
  "date": "30 November 2026",
  "image": "assets/img/buruh-pabrik.jpg",
  "tags": [
   "CPO",
   "Kakao",
   "Bea Keluar",
   "Kemendag"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/hr-cpo-dan-hpe-biji-kakao-terkoreksi-hpe-getah-pinus-naik-hpe-produk-kulit-tetap-dan-hpe-produk-kayu-bervariasi",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "bi-dan-kemendag-perpanjang-mou-umkm-insentif-bank-naik-jadi-3",
  "category": "UMKM",
  "title": "BI dan Kemendag Perpanjang MoU UMKM, Insentif Bank [Naik] jadi 3%",
  "deck": "BI dan Kemendag memperbarui MoU dukungan UMKM untuk lima tahun, sementara insentif likuiditas bank penyalur kredit UMKM naik jadi 3 persen dari simpanan nasabah mulai 1 Desember 2026.",
  "date": "30 November 2026",
  "image": "assets/img/batik-umkm.jpg",
  "tags": [
   "UMKM",
   "Bank Indonesia",
   "Kemendag",
   "Kredit UMKM"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825926.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "obmd-laba-kuartal-iii-2026-anjlok-92-arus-kas-operasi-negatif",
  "category": "Aksi Korporasi",
  "title": "OBMD: Laba Kuartal III 2026 Anjlok 92%, [Arus Kas Operasi Negatif]",
  "deck": "Laba bersih OBM Drilchem turun dari Rp33,12 miliar jadi Rp2,45 miliar dalam sembilan bulan, penjualan merosot 45 persen dan arus kas operasi berbalik negatif.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OBMD",
   "laporan keuangan",
   "laba bersih",
   "arus kas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/f-cb2180a4-8287-417d-a269-2319e3e8d905-1/FinancialStatement-2026-III-OBMD.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-adro-us-350-juta-cair-17-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim ADRO US$350 Juta, [Cair] 17 Desember",
  "deck": "Alamtri Resources Indonesia membagikan dividen tunai interim US$350 juta dari laba sembilan bulan 2026, dibayar 17 Desember.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADRO",
   "Alamtri Resources",
   "dividen interim",
   "dividen tunai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_ADRO_E007_27bd585d-c1dd-4ba0-bdab-785424ecbe25-20261130200316.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmthmetd-tcpi-500-juta-saham-rupslb-6-januari-investor-belum-ada",
  "category": "Aksi Korporasi",
  "title": "[PMTHMETD] TCPI 500 Juta Saham, RUPSLB 6 Januari: Investor Belum Ada",
  "deck": "TCPI berencana menerbitkan maksimal 500 juta saham baru (10% modal) tanpa hak memesan efek lebih dulu; RUPSLB penentu 6 Januari 2027, calon investor belum ada.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TCPI",
   "PMTHMETD",
   "Private Placement",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_TCPI_E019_582f08d4-b5a1-493d-908c-624e2d646671-20261130193608.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "asbi-jual-saham-bgl-rp145-6-miliar-ke-sit-afiliasi",
  "category": "Aksi Korporasi",
  "title": "ASBI Jual Saham BGL Rp145,6 Miliar ke SIT, [Afiliasi]",
  "deck": "ASBI sepakat menjual 99,83% saham PT Bintang Graha Loka ke PT Samudera Indonesia Tangguh, pihak terafiliasi, senilai Rp145,57 miliar; Rp85 miliar sudah cair.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASBI",
   "transaksi afiliasi",
   "HMETD",
   "divestasi aset"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_ASBI_E019_bea88059-2315-4334-8903-b45f0d76b934-20261130192812.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nelayan-usul-ekspor-benih-lobster-lewat-danantara",
  "category": "Bisnis",
  "title": "Nelayan Usul Ekspor Benih Lobster Lewat [Danantara]",
  "deck": "Asosiasi nelayan minta larangan ekspor benih lobster dicabut, dengan usul urusan bisnisnya dikelola BUMN di bawah Danantara.",
  "date": "30 November 2026",
  "image": "assets/img/nelayan-usul-ekspor-benih-lobster-lewat-danantara.jpg",
  "imageV": "mx3ats0g",
  "tags": [
   "benih lobster",
   "nelayan",
   "Danantara",
   "ekspor"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481167-asosiasi-nelayan-meminta-pemerintah-membuka-kembali-keran-ekspor-benih-lobster"
 },
 {
  "slug": "kino-suntik-modal-rp1-miliar-ke-anak-usaha-rli-afiliasi",
  "category": "Aksi Korporasi",
  "title": "KINO Suntik Modal Rp1 Miliar ke Anak Usaha RLI [Afiliasi]",
  "deck": "Kino Indonesia menyuntik modal Rp1 miliar ke anak usahanya, PT Ristra Laboratoris Indonesia, lewat penerbitan 1.000 saham baru.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KINO",
   "Kino Indonesia",
   "transaksi afiliasi",
   "Ristra Laboratoris Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_KINO_E025A_b3758eaa-bc1d-430b-a255-fa4000ee7dcd-20261130190903.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-kino-30-november-suntik-modal-rp12-miliar-ke-rki",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi KINO 30 November: [Suntik Modal] Rp12 Miliar ke RKI",
  "deck": "KINO menyuntikkan modal Rp12 miliar ke anak usaha PT Ristra Klinik Indonesia lewat penerbitan 12.000 lembar saham baru, sebagai transaksi afiliasi internal grup.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KINO",
   "transaksi afiliasi",
   "penyertaan modal",
   "RKI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_KINO_E025A_6d378437-d2c5-48e7-8da1-d6ce0d530090-20261130190720.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bbri-obligasi-rp2-35-triliun-jatuh-tempo-1-desember-2026",
  "category": "Aksi Korporasi",
  "title": "BBRI: Obligasi Rp2,35 Triliun [Jatuh Tempo] 1 Desember 2026",
  "deck": "Obligasi Berkelanjutan II Bank BRI Tahap I Seri E senilai Rp2,35 triliun jatuh tempo dan berhenti diperdagangkan di BEI mulai 1 Desember 2026.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBRI",
   "obligasi",
   "jatuh tempo",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_BBRI_B012_85ab94e6-d01b-46c0-8ebc-8d46a999d9ba-20261130190456.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kadin-bpkn-ri-ganjar-penghargaan-ke-omedi-di-icc-100",
  "category": "Teknologi",
  "title": "KADIN-BPKN RI [Ganjar] Penghargaan ke OMEDI di ICC 100",
  "deck": "KADIN Indonesia dan BPKN-RI menobatkan penyedia sistem rumah sakit OMEDI sebagai pemenang kategori transparansi layanan dalam ajang ICC 100 Expo & Awards 2026.",
  "date": "30 November 2026",
  "image": "assets/img/kadin-bpkn-ri-ganjar-penghargaan-ke-omedi-di-icc-100.jpg",
  "imageV": "mx3atslz",
  "tags": [
   "kadin",
   "bpkn-ri",
   "icc 100",
   "simrs"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481159-kadin-dan-bpkn-ri-gelar-icc-100-expo-awards-2026"
 },
 {
  "slug": "dirut-bri-raih-gelar-digital-banker-of-the-year-2026",
  "category": "Perbankan",
  "title": "Dirut BRI Raih Gelar [Digital Banker] of the Year 2026",
  "deck": "Hery Gunardi dinobatkan sebagai Digital Banker of the Year 2026, BRI juga raih Best Digital Banking Award kategori bank bermodal inti terbesar.",
  "date": "30 November 2026",
  "image": "assets/img/dirut-bri-raih-gelar-digital-banker-of-the-year-2026.jpg",
  "imageV": "mx3atsz6",
  "tags": [
   "BRI",
   "Hery Gunardi",
   "perbankan digital",
   "Digital Banking Awards"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481157-sukses-dorong-digitalisasi-direktur-utama-bri-hery-gunardi-raih-penghargaan-dig"
 },
 {
  "slug": "rupslb-gjtl-26-nov-ubah-anggaran-dasar-disetujui-94-7",
  "category": "Aksi Korporasi",
  "title": "RUPSLB GJTL 26 Nov: [Ubah Anggaran Dasar] Disetujui 94,7%",
  "deck": "RUPSLB Gajah Tunggal menyetujui perubahan Pasal 3 Anggaran Dasar untuk menyesuaikan kegiatan usaha dengan KBLI 2025, dengan 94,668% suara setuju dan 5,193% menolak.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GJTL",
   "RUPSLB",
   "Anggaran Dasar",
   "Gajah Tunggal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_GJTL_E013_cabe7e34-57ce-4f8b-9c74-fc9e73036244-20261130174437.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-btpn-6-jan-2027-go-private-tender-rp4-500-saham",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BTPN 6 Jan 2027: [Go Private], Tender Rp4.500/Saham",
  "deck": "Bank SMBC Indonesia (BTPN) menjadwalkan RUPSLB 6 Januari 2027 untuk menyetujui go private dan delisting saham dari BEI, dengan tender SMBC di Rp4.500 per saham.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BTPN",
   "Go Private",
   "Delisting",
   "Tender Offer"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_BTPN_E019_75365e00-ca47-47ec-b847-006f3df90be2-20261130174322.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-btpn-6-januari-2027-kuorum-keputusan-di-tangan-independen",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BTPN 6 Januari 2027: [Kuorum] Keputusan di Tangan Independen",
  "deck": "BTPN jadwalkan RUPSLB 6 Januari 2027. Keputusan sahnya ditentukan khusus suara pemegang saham independen, bukan pengendali SMBC.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BTPN",
   "RUPSLB",
   "go private",
   "pemegang saham independen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_BTPN_E001_eda61a2a-4afa-4d34-923f-cb80589e777d-20261130174257.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "laporan-keuangan-q3-sini-aset-melonjak-ke-rp5-9-triliun",
  "category": "Aksi Korporasi",
  "title": "Laporan Keuangan Q3 SINI: Aset [Melonjak] ke Rp5,9 Triliun",
  "deck": "Total aset SINI naik hampir empat kali lipat jadi Rp5,9 triliun per September 2026, kas melonjak dan utang bank jangka pendek lunas.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SINI",
   "laporan keuangan",
   "pertambangan batu bara",
   "neraca perusahaan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/f-21aacbbf-aee6-4511-9c1a-4e6c37ca88a2-1/FinancialStatement-2026-III-SINI.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-dvla-rp80-per-saham-cair-30-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim DVLA Rp80 per Saham, [Cair] 30 Desember 2026",
  "deck": "DVLA akan membagikan dividen interim Rp80 per saham, total Rp89,6 miliar, dibayarkan 30 Desember 2026.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DVLA",
   "dividen interim",
   "Darya-Varia",
   "aksi korporasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_DVLA_E007_cb2a729d-23b5-4b26-996d-c67e118adbb2-20261130170155.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jast-dematerialisasi-saham-warkat-tenggat-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "JAST: [Dematerialisasi] Saham Warkat, Tenggat 6 Mei 2030",
  "deck": "JAST mewajibkan pemegang saham berbentuk warkat mengonversi sertifikat fisiknya ke bentuk elektronik sebelum 6 Mei 2030, sesuai aturan OJK.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JAST",
   "dematerialisasi saham",
   "OJK",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_JAST_E019_8e2859ed-345d-4448-a021-4ae9a4d04c51-20261130170029.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "true-revisi-laporan-realisasi-dana-ipo-2022",
  "category": "Aksi Korporasi",
  "title": "TRUE [Revisi] Laporan Realisasi Dana IPO 2022",
  "deck": "TRUE mengoreksi laporan realisasi penggunaan dana IPO untuk periode Juni dan Desember 2022, mengganti laporan yang sebelumnya disampaikan ke OJK.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRUE",
   "Triniti Dinamik",
   "penggunaan dana IPO",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_TRUE_E019_d2406d88-0cbd-4641-b04c-7f8331c0529f-20261130170009.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "true-revisi-laporan-dana-ipo-koreksi-periode-juni-des-2023",
  "category": "Aksi Korporasi",
  "title": "TRUE Revisi Laporan Dana IPO: [Koreksi] Periode Juni-Des 2023",
  "deck": "Triniti Dinamik mengoreksi laporan realisasi dana IPO periode 30 Juni dan 31 Desember 2023, dengan sisa dana tak terpakai hanya Rp43,09 juta.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRUE",
   "Triniti Dinamik",
   "laporan realisasi dana IPO",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_TRUE_E019_35353445-33f2-4a23-890a-6f74be009f82-20261130165951.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "true-revisi-laporan-dana-ipo-koreksi-ketiga-dalam-sehari",
  "category": "Aksi Korporasi",
  "title": "TRUE Revisi Laporan Dana IPO: [Koreksi] Ketiga dalam Sehari",
  "deck": "Triniti Dinamik mengoreksi laporan realisasi dana IPO periode Juni dan Desember 2024, revisi ketiga dalam sehari setelah dua koreksi laporan dana IPO 2022 dan 2023.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRUE",
   "Triniti Dinamik",
   "Realisasi Dana IPO",
   "Tata Kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_TRUE_E019_1ea3daa1-ad07-44dc-a545-08e9a56789d5-20261130165919.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "buyback-mtel-rp500-miliar-pembelian-mulai-30-november",
  "category": "Aksi Korporasi",
  "title": "Buyback MTEL Rp500 Miliar: [Pembelian] Mulai 30 November",
  "deck": "Mitratel (MTEL) berencana membeli kembali saham senilai maksimal Rp500 miliar atau hingga 3,06 persen modal disetor, mulai 30 November 2026 hingga 26 Februari 2027.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MTEL",
   "buyback",
   "Mitratel",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_MTEL_E006_355caa95-8d5b-4931-81b2-279e4d3d5fcb-20261130164954.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "delisting-edge-1-desember-go-private-disetujui-bei",
  "category": "Aksi Korporasi",
  "title": "Delisting EDGE 1 Desember: [Go Private] Disetujui BEI",
  "deck": "BEI resmi menghapus pencatatan saham EDGE efektif 1 Desember 2026, menyusul proses voluntary delisting dan go private PT Indointernet Tbk.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EDGE",
   "delisting",
   "go private",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_EDGE_B006_429ea6c3-57c0-4bac-a616-b9845348de34-20261130164831.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-rlco-laba-9m-2026-naik-19-1-garap-fish-maw",
  "category": "Aksi Korporasi",
  "title": "Public Expose RLCO: [Laba] 9M-2026 Naik 19,1%, Garap Fish Maw",
  "deck": "RLCO paparkan laba 9M-2026 naik 19,1% jadi Rp24,09 miliar, rasio utang-ekuitas turun ke 1,50x, dan anak usaha baru Marinova mulai ekspor fish maw 2027.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RLCO",
   "public expose",
   "sarang walet",
   "fish maw"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_RLCO_E003_caeec45c-7546-46aa-9f6e-4b7ed70f37c8-20261130162835.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-pnse-19-24-november-tanggapan-saham-turun-24-6-ke-rp282",
  "category": "Aksi Korporasi",
  "title": "UMA PNSE 19-24 November: [Tanggapan] Saham Turun 24,6% ke Rp282",
  "deck": "BEI meminta penjelasan PNSE setelah harga sahamnya turun 24,60 persen ke Rp282 dan volume transaksi melonjak dalam sepekan terakhir.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PNSE",
   "UMA",
   "volatilitas saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_PNSE_E019_980116a8-08e7-49f7-ace9-b16ab28723c8-20261130162157.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-tcpi-6-januari-private-placement-maks-10-saham-baru",
  "category": "Aksi Korporasi",
  "title": "RUPSLB TCPI 6 Januari: [Private Placement] Maks 10% Saham Baru",
  "deck": "TCPI menggelar RUPSLB 6 Januari 2027 untuk meminta restu pemegang saham independen atas private placement hingga 10 persen saham baru, memperbarui rencana 2025 yang belum terealisasi.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TCPI",
   "RUPSLB",
   "Private Placement",
   "PMTHMETD"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_TCPI_E001_4e084c6c-0975-4c09-9283-036f1489bb12-20261130161749.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penggabungan-ppln-pln-nd-resmi-gabung-ke-pln-es-efektif-1-november",
  "category": "Aksi Korporasi",
  "title": "[Penggabungan] PPLN: PLN ND Resmi Gabung ke PLN ES Efektif 1 November",
  "deck": "PLN menggabungkan anak usahanya, PLN Nusa Daya, ke dalam PLN ES. Entitas hasil gabungan berganti nama jadi PLN Services, efektif 1 November 2026.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPLN",
   "penggabungan usaha",
   "anak usaha",
   "subholding O&M"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_PPLN_E017B_fa93a7c5-acbb-4e00-9d68-3593765ed5b0-20261130161723.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kkp-dan-polri-luncurkan-program-blue-policing-untuk-nelayan",
  "category": "Industri",
  "title": "KKP dan Polri Luncurkan Program [Blue Policing] untuk Nelayan",
  "deck": "KKP dan Polri menandatangani komitmen aksi pengamanan laut dan perlindungan nelayan bernama Blue Policing, diresmikan di Kampung Nelayan Merah Putih Tanjung Banun, Batam.",
  "date": "30 November 2026",
  "image": "assets/img/kkp-dan-polri-luncurkan-program-blue-policing-untuk-nelayan.jpg",
  "imageV": "mx2zrp2x",
  "tags": [
   "KKP",
   "Polri",
   "Blue Policing",
   "Nelayan"
  ],
  "kreditFoto": "Kementerian Kelautan dan Perikanan",
  "sourceUrl": "https://kkp.go.id/news/news-detail/kkp-polri-perkuat-ekonomi-biru-lewat-program-blue-policing-27nJ.html",
  "sourceLabel": "Kementerian Kelautan dan Perikanan"
 },
 {
  "slug": "petrokimia-gresik-borong-12-penghargaan-inovasi-pupuk",
  "category": "Industri",
  "title": "Petrokimia Gresik [Borong] 12 Penghargaan Inovasi Pupuk",
  "deck": "Sembilan gugus inovasi Petrokimia Gresik raih Diamond di TKMPN 2026, naikkan produksi pupuk SP-26 dan asam fosfat, serta tekan konsumsi energi pabrik amoniak.",
  "date": "30 November 2026",
  "image": "assets/img/petrokimia-gresik-borong-12-penghargaan-inovasi-pupuk.jpg",
  "imageV": "mx2zrpi3",
  "tags": [
   "petrokimia gresik",
   "pupuk",
   "tkmpn",
   "inovasi industri"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481133-petrokimia-gresik-borong-12-penghargaan-tkmpn-2026"
 },
 {
  "slug": "post-rombak-direksi-komisaris-iskandar-resmi-dirut-utama",
  "category": "Aksi Korporasi",
  "title": "POST Rombak Direksi-Komisaris, [Iskandar] Resmi Dirut Utama",
  "deck": "Pos Indonesia melaporkan susunan direksi dan komisaris baru berdasarkan akta notaris 7 September 2026: Muhammad Iskandar jadi Direktur Utama, didampingi lima direktur dan tujuh komisaris baru.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POST",
   "Direksi",
   "Dewan Komisaris",
   "Pos Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_POST_E019_3efddc90-be12-4e1c-9d36-531f162351a5-20261130140034.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "impc-tunggal-jaya-investama-tambah-4-01-juta-saham-suara-38-93",
  "category": "Aksi Korporasi",
  "title": "IMPC: Tunggal Jaya Investama [Tambah] 4,01 Juta Saham, Suara 38,93%",
  "deck": "Tunggal Jaya Investama menambah 4,01 juta saham IMPC lewat tiga transaksi tidak langsung pada 25-27 November, hak suara naik tipis ke 38,93%.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IMPC",
   "laporan kepemilikan saham",
   "Tunggal Jaya Investama",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-30112026-1890-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tirt-sewa-kantor-dari-hjr-rp25-juta-bulan-transaksi-afiliasi",
  "category": "Aksi Korporasi",
  "title": "TIRT Sewa Kantor dari HJR Rp25 Juta/Bulan, [Transaksi Afiliasi]",
  "deck": "Tirta Mahakam Resources (TIRT) menyewa ruang kantor dari pemegang saham pengendalinya, PT Harita Jayaraya, senilai Rp25 juta per bulan selama setahun.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TIRT",
   "transaksi afiliasi",
   "sewa kantor",
   "Harita Jayaraya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_TIRT_E019_567b1370-a589-4312-9c19-757c10a3b62c-20261130134243.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-humi-laba-9m26-us-3-55-juta-target-2027-us-8-39-juta",
  "category": "Aksi Korporasi",
  "title": "Public Expose HUMI: Laba 9M26 US$3,55 Juta, [Target] 2027 US$8,39 Juta",
  "deck": "Dalam Public Expose Tahunan 25 November 2026, HUMI melaporkan laba bersih US$3,55 juta dan pendapatan US$102,54 juta hingga September 2026, serta menargetkan laba US$8,39 juta pada 2027.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HUMI",
   "public expose",
   "laporan keuangan",
   "kinerja kapal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_HUMI_E003_b9eb1bda-cbf6-4b0e-95ca-bc7367a97baa-20261130131642.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "avia-transaksi-afiliasi-beli-tanah-rp46-75-miliar-di-palembang",
  "category": "Aksi Korporasi",
  "title": "AVIA [Transaksi Afiliasi] Beli Tanah Rp46,75 Miliar di Palembang",
  "deck": "AVIA menandatangani perjanjian jual beli tanah 36.000 meter persegi di Palembang senilai Rp46,75 miliar dengan PT Tunas Triasa Tangguh, perusahaan terafiliasi, untuk membangun pabrik mortar baru.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AVIA",
   "transaksi afiliasi",
   "Avia Avian",
   "ekspansi pabrik"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_AVIA_E025A_99c9ffeb-3957-431a-a3be-966535b796e5-20261130125732.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "avia-dematerialisasi-saham-warkat-wajib-tuntas-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "AVIA: [Dematerialisasi] Saham Warkat Wajib Tuntas 6 Mei 2030",
  "deck": "AVIA mengumumkan pelaksanaan dematerialisasi saham. Pemegang saham fisik (warkat/SKS) wajib menukarnya ke format elektronik paling lambat 6 Mei 2030.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AVIA",
   "dematerialisasi saham",
   "pemegang saham",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_AVIA_E019_e03b442e-6959-4dca-8ef8-6e3b5e5d1cac-20261130125658.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-avia-2-desember-pengurangan-modal-lewat-saham-treasuri",
  "category": "Aksi Korporasi",
  "title": "RUPSLB AVIA 2 Desember: [Pengurangan] Modal Lewat Saham Treasuri",
  "deck": "RUPSLB AVIA pada 2 Desember 2026 akan membahas pengalihan seluruh saham treasuri lewat pengurangan modal, yang akan mengubah Anggaran Dasar perseroan.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AVIA",
   "RUPSLB",
   "saham treasuri",
   "pengurangan modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_AVIA_E019_aa6cbe6b-c0e8-4613-bc26-1ee902be49b1-20261130125639.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "soci-dematerialisasi-saham-fisik-wajib-dikonversi-sebelum-2030",
  "category": "Aksi Korporasi",
  "title": "SOCI: [Dematerialisasi] Saham Fisik Wajib Dikonversi Sebelum 2030",
  "deck": "SOCI mengumumkan pelaksanaan dematerialisasi saham: pemegang saham dengan sertifikat fisik (SKS) wajib mengonversi sahamnya sebelum 6 Mei 2030.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SOCI",
   "dematerialisasi saham",
   "POJK 9/2025",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_SOCI_E019_6c05d9ca-9074-480b-a590-5f0abefc4cea-20261130120434.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-ucid-22-desember-agenda-perubahan-susunan-komisaris",
  "category": "Aksi Korporasi",
  "title": "RUPSLB UCID 22 Desember: [Agenda] Perubahan Susunan Komisaris",
  "deck": "Uni-Charm Indonesia memanggil RUPSLB 22 Desember 2026 untuk membahas satu agenda, yakni persetujuan perubahan susunan Dewan Komisaris.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UCID",
   "RUPSLB",
   "Dewan Komisaris",
   "Uni-Charm Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_UCID_E002_2fd8cf19-e188-4475-bebb-e96f29d69e94-20261130113636.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kemendag-latih-ulang-pengelola-56-pasar-pascabencana-sumatra",
  "category": "UMKM",
  "title": "Kemendag Latih Ulang Pengelola [56] Pasar Pascabencana Sumatra",
  "deck": "Kemendag melatih kembali pengelola 56 pasar rakyat yang rusak akibat bencana Sumatra 2025, menjelang pasar-pasar itu rampung direvitalisasi akhir 2026.",
  "date": "30 November 2026",
  "image": "assets/img/kemendag-latih-ulang-pengelola-56-pasar-pascabencana-sumatra.jpg",
  "imageV": "mx2r4z40",
  "tags": [
   "pasar rakyat",
   "bencana Sumatra",
   "Kemendag",
   "revitalisasi pasar"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kemendag-latih-kembali-pengelola-56-pasar-terdampak-bencana-sumatra",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "plan-direksi-antonyo-jual-9-09-juta-saham-via-repo-suara-ke-1-19",
  "category": "Aksi Korporasi",
  "title": "PLAN: Direksi Antonyo [Jual] 9,09 Juta Saham via Repo, Suara ke 1,19%",
  "deck": "Direksi PT Planet Properindo Jaya Tbk menjual 9,09 juta saham lewat repurchase agreement pada 23-27 November, hak suara turun dari 2,21% menjadi 1,19%.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PLAN",
   "Antonyo Hartono Tanujaya",
   "Laporan Kepemilikan Saham",
   "Repurchase Agreement"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-30112026-2472-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hexa-dematerialisasi-saham-warkat-tenggat-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "HEXA: Dematerialisasi Saham Warkat, [Tenggat] 6 Mei 2030",
  "deck": "Hexindo Adiperkasa (HEXA) mengumumkan proses dematerialisasi saham fisik milik pemegang saham, dengan tenggat konversi 6 Mei 2030 sebelum berstatus aset tak diklaim.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HEXA",
   "dematerialisasi saham",
   "OJK",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_HEXA_E019_0280248c-39ef-4451-bdd7-64de8ff9bf2e-20261130103858.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-ijee-27-november-direktur-utama-baru-shannedy-ong",
  "category": "Aksi Korporasi",
  "title": "RUPSLB IJEE 27 November: [Direktur Utama] Baru Shannedy Ong",
  "deck": "RUPSLB sirkuler IJEE 27 November 2026 menyetujui Shannedy Ong sebagai Direktur Utama baru, menggantikan Hendrik Tee yang mundur sejak 20 November 2026.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IJEE",
   "Direksi",
   "RUPSLB",
   "Pergantian Direktur Utama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_IJEE_E019_8b395a60-e957-46d3-bc8e-20ea797dbcf0-20261130103526.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inci-terima-ruko-rp4-73-miliar-lunasi-piutang-wtupi",
  "category": "Aksi Korporasi",
  "title": "INCI Terima Ruko Rp4,73 Miliar [Lunasi] Piutang WTUPI",
  "deck": "WTUPI melunasi sebagian utang dagangnya ke INCI senilai Rp4,735 miliar lewat satu unit ruko di Jakarta Pusat, bukan uang tunai.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INCI",
   "transaksi afiliasi",
   "piutang usaha",
   "WTUPI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_INCI_E025A_024d6114-820c-4c50-ba52-bbc5c6fc5e23-20261130102325.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dgik-gdk-tambah-464-900-saham-hak-suara-tetap-75-70",
  "category": "Aksi Korporasi",
  "title": "DGIK: GDK [Tambah] 464.900 Saham, Hak Suara Tetap 75,70%",
  "deck": "GDK membeli 464.900 saham DGIK secara tidak langsung pada 27 November 2026 seharga Rp166 per saham untuk investasi, hak suaranya tetap 75,70 persen.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DGIK",
   "Laporan Kepemilikan Saham",
   "GDK",
   "Nusa Konstruksi Enjiniring"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-30112026-6039-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "brrc-jawab-permintaan-bursa-tak-ada-informasi-material-baru",
  "category": "Aksi Korporasi",
  "title": "BRRC Jawab Permintaan Bursa: [Tak Ada] Informasi Material Baru",
  "deck": "Menjawab surat Bursa 27 November soal lonjakan transaksi sahamnya, BRRC menyatakan tidak ada informasi material tersembunyi dan tidak ada rencana aksi korporasi dalam tiga bulan ke depan.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BRRC",
   "Unusual Market Activity",
   "Permintaan Penjelasan Bursa",
   "Volatilitas Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_BRRC_E023A_dd06a7a3-935d-441d-903f-ac842968db40-20261130095153.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-naik-tembus-rp2-519-000-per-gram",
  "category": "Makroekonomi",
  "title": "Harga Emas Antam Naik, Tembus [Rp2.519.000] per Gram",
  "deck": "Harga emas batangan Antam naik Rp5.000 menjadi Rp2.519.000 per gram pada Senin, sementara harga buyback tercatat Rp2.188.000 per gram.",
  "date": "30 November 2026",
  "image": "assets/img/harga-emas-antam-naik-tembus-rp2-519-000-per-gram.jpg",
  "imageV": "mx2r4zjs",
  "tags": [
   "emas antam",
   "harga emas",
   "Logam Mulia",
   "pajak emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481085-harga-emas-antam-senin-30-november-2026-tembus-rp2519-juta-per-gram"
 },
 {
  "slug": "wgsh-jamin-kredit-tumbara-target-rp100-m-di-2027",
  "category": "Aksi Korporasi",
  "title": "WGSH [Jamin] Kredit Tumbara, Target Rp100 M di 2027",
  "deck": "Tumbara, portofolio 20% milik WGSH, meraih fasilitas kredit multifinance dengan penjaminan Perseroan; Tumbara bidik pendapatan di atas Rp100 miliar tahun 2027.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WGSH",
   "Tumbara",
   "penjaminan kredit",
   "investasi holding"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_WGSH_E019_74c108d4-1747-4719-9f2b-8782da61883d-20261130093620.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-inru-berlanjut-30-november-denda-rp150-juta-belum-lunas",
  "category": "Aksi Korporasi",
  "title": "Suspensi INRU Berlanjut 30 November: [Denda] Rp150 Juta Belum Lunas",
  "deck": "BEI melanjutkan suspensi saham INRU sejak sesi I, 30 November 2026, karena Toba Pulp Lestari belum menyerahkan laporan keuangan interim Juni 2026 dan/atau belum membayar denda Rp150 juta.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INRU",
   "Toba Pulp Lestari",
   "suspensi saham",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_INRU_B007_4fbda390-2d5e-4896-959c-24019ef50551-20261130092126.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "coco-bubarkan-3-anak-usaha-dorman-lewat-likuidasi-27-november",
  "category": "Aksi Korporasi",
  "title": "COCO Bubarkan 3 Anak Usaha Dorman lewat [Likuidasi] 27 November",
  "deck": "PT Wahana Interfood Nusantara (COCO) membubarkan tiga anak usaha yang sejak awal tidak beroperasi, BKI, BKK, dan WNC, efektif 27 November 2026.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "COCO",
   "likuidasi",
   "anak usaha",
   "restrukturisasi korporasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_COCO_E019_1e25134c-5596-4cba-a184-76ed1f92dfa8-20261130085927.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "assa-teken-fasilitas-syariah-rp300-miliar-modal-kerja-beli-armada",
  "category": "Aksi Korporasi",
  "title": "ASSA Teken Fasilitas Syariah Rp300 Miliar: [Modal Kerja] Beli Armada",
  "deck": "ASSA menandatangani perjanjian pembiayaan syariah Rp300 miliar dengan Bank Nano Syariah untuk modal kerja dan pembelian unit kendaraan sewa.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASSA",
   "pembiayaan syariah",
   "modal kerja",
   "sewa kendaraan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_ASSA_E019_3387779a-9e3f-40e9-8a1d-309a2c30dd0e-20261130081816.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "menperin-usul-mobil-hybrid-bebas-ganjil-genap-jakarta",
  "category": "Industri",
  "title": "Menperin Usul Mobil [Hybrid] Bebas Ganjil-Genap Jakarta",
  "deck": "Menteri Perindustrian Sarmuji mendorong mobil hybrid dibebaskan dari ganjil-genap di Jakarta, menyusul fasilitas serupa yang sudah berlaku untuk mobil listrik.",
  "date": "30 November 2026",
  "image": "assets/img/menperin-usul-mobil-hybrid-bebas-ganjil-genap-jakarta.jpg",
  "imageV": "mx2gd8xb",
  "tags": [
   "mobil hybrid",
   "ganjil-genap",
   "Kementerian Perindustrian",
   "kendaraan rendah emisi"
  ],
  "kreditFoto": "Gabungan Industri Kendaraan Bermotor Indonesia",
  "sourceUrl": "https://www.gaikindo.or.id/menteri-perindustrian-dorong-mobil-hybrid-bebas-ganjil-genap-di-jakarta/",
  "sourceLabel": "Gabungan Industri Kendaraan Bermotor Indonesia"
 },
 {
  "slug": "ri-didorong-jadi-bagian-rantai-pasok-konstruksi-global",
  "category": "Industri",
  "title": "RI Didorong Jadi Bagian Rantai Pasok [Konstruksi] Global",
  "deck": "LPJK Kementerian PU mendorong industri konstruksi nasional naik kelas dari sekadar pasar menjadi pemain rantai pasok global, saat membuka BDExpo 2026 di Jakarta.",
  "date": "29 November 2026",
  "image": "assets/img/ri-didorong-jadi-bagian-rantai-pasok-konstruksi-global.jpg",
  "imageV": "mx23jlhu",
  "tags": [
   "konstruksi",
   "pameran dagang",
   "rantai pasok",
   "LPJK"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481037-lpjk-kementerian-pu-ajak-industri-konstruksi-nasional-masuk-rantai-pasok-global"
 },
 {
  "slug": "1-050-umkm-di-20-provinsi-didampingi-raih-sertifikasi-halal",
  "category": "UMKM",
  "title": "1.050 UMKM di 20 Provinsi Didampingi Raih [Sertifikasi] Halal",
  "deck": "Maybank Syariah dan LPPOM meluncurkan program pendampingan sertifikasi halal bagi 1.050 UMKM di 20 provinsi, didanai zakat Maybank Islamic Berhad, sekaligus memberi literasi keuangan usaha.",
  "date": "29 November 2026",
  "image": "assets/img/1-050-umkm-di-20-provinsi-didampingi-raih-sertifikasi-halal.jpg",
  "imageV": "mx23jlz6",
  "tags": [
   "UMKM",
   "sertifikasi halal",
   "Maybank Syariah",
   "LPPOM"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481026-dorong-umkm-go-global-1050-pelaku-usaha-dapat-bantuan-sertifikasi-halal"
 },
 {
  "slug": "toba-teken-jv-energi-terbarukan-dengan-pln-nr-saham-65-35",
  "category": "Aksi Korporasi",
  "title": "TOBA Teken [JV] Energi Terbarukan dengan PLN NR, Saham 65:35",
  "deck": "TBS Energi Utama lewat anak usaha PT WWE mendirikan perusahaan patungan bersama PLN NR untuk bisnis energi terbarukan, dengan kepemilikan saham 65 persen dan 35 persen.",
  "date": "29 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "energi terbarukan",
   "joint venture",
   "PLN"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261129_TOBA_E019_fc17cf79-f81e-4fd9-9bd3-fde3808277e2-20261129161205.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "baru-6-hari-dilantik-komisaris-independen-bayan-mundur",
  "category": "Energi",
  "title": "Baru 6 Hari Dilantik, Komisaris Independen Bayan [Mundur]",
  "deck": "Nurfaizi Suwandi mengundurkan diri dari kursi komisaris independen PT Bayan Resources Tbk, hanya enam hari setelah dilantik lewat RUPSLB.",
  "date": "29 November 2026",
  "image": "assets/img/baru-6-hari-dilantik-komisaris-independen-bayan-mundur.jpg",
  "imageV": "mx1lx7js",
  "tags": [
   "Bayan Resources",
   "komisaris independen",
   "Polri",
   "RUPSLB"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480988-baru-dilantik-6-hari-nurfaizi-suwandi-mundur-dari-komisaris-independen-bayan"
 },
 {
  "slug": "bni-tawarkan-promo-nataru-hemat-hingga-rp2-6-juta",
  "category": "Perbankan",
  "title": "BNI Tawarkan Promo Nataru, Hemat hingga [Rp2,6 Juta]",
  "deck": "BNI menghadirkan promo QRIS wondr dan Kartu BNI selama Natal 2026 dan Tahun Baru 2027, dengan potensi hemat hingga Rp2,6 juta per nasabah.",
  "date": "29 November 2026",
  "image": "assets/img/bni-tawarkan-promo-nataru-hemat-hingga-rp2-6-juta.jpg",
  "imageV": "mx1al4r2",
  "tags": [
   "BNI",
   "wondr by BNI",
   "QRIS",
   "promo Nataru"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480945-bni-hadirkan-promo-qris-wondr-dan-kartu-bni-dengan-penghematan-hingga-rp26-juta"
 },
 {
  "slug": "kawasan-industri-terintegrasi-dongkrak-ekspor-ri",
  "category": "Industri",
  "title": "Kawasan Industri [Terintegrasi] Dongkrak Ekspor RI",
  "deck": "Kawasan industri terintegrasi seperti KEK JIIPE dan Jababeka menopang ekspor manufaktur Indonesia lewat efisiensi logistik dan konektivitas pelabuhan.",
  "date": "29 November 2026",
  "image": "assets/img/kawasan-industri-terintegrasi-dongkrak-ekspor-ri.jpg",
  "imageV": "mx0uivp2",
  "tags": [
   "kawasan industri",
   "ekspor manufaktur",
   "KEK JIIPE",
   "hilirisasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480923-mengapa-kawasan-industri-terintegrasi-jadi-kunci-ekspor-indonesia"
 },
 {
  "slug": "airlangga-tarif-as-percepat-penyelesaian-ieu-cepa",
  "category": "Global",
  "title": "Airlangga: Tarif AS [Percepat] Penyelesaian IEU-CEPA",
  "deck": "Menko Airlangga sebut tarif AS ikut mempercepat penyelesaian IEU-CEPA, sejalan dengan ratifikasi domestik sebelum fasilitas GSP Indonesia berakhir akhir tahun ini.",
  "date": "28 November 2026",
  "image": "assets/img/airlangga-tarif-as-percepat-penyelesaian-ieu-cepa.jpg",
  "imageV": "mx0hn8c4",
  "tags": [
   "IEU-CEPA",
   "Airlangga Hartarto",
   "tarif AS",
   "GSP Uni Eropa"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480861-menko-airlangga-sebut-kebijakan-tarif-as-dorong-percepatan-penyelesaian-ieu-cepa"
 },
 {
  "slug": "ri-uni-eropa-kejar-tenggat-ieu-cepa-sebelum-gsp-berakhir",
  "category": "Global",
  "title": "RI-Uni Eropa Kejar Tenggat [IEU-CEPA] Sebelum GSP Berakhir",
  "deck": "Pemerintah menargetkan kesepakatan dagang IEU-CEPA berlaku 1 Januari 2027, menyusul berakhirnya fasilitas tarif preferensi GSP akhir tahun ini, dengan target nilai dagang naik ke US$60 miliar dalam tiga tahun.",
  "date": "28 November 2026",
  "image": "assets/img/global-pelabuhan.jpg",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "GSP",
   "Perdagangan"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7259/menko-airlangga-dinamika-perdagangan-global-perkuat-momentum-penyelesaian-ieu-cepa",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "harga-emas-antam-hari-ini-rp2-514-000-per-gram",
  "category": "Bisnis",
  "title": "Harga Emas Antam Hari Ini [Rp2.514.000] per Gram",
  "deck": "Harga emas batangan Antam tercatat Rp2.514.000 per gram pada Sabtu (28/11), sementara harga buyback berada di Rp2.171.000 per gram.",
  "date": "28 November 2026",
  "image": "assets/img/harga-emas-antam-hari-ini-rp2-514-000-per-gram.jpg",
  "imageV": "mx06m5m5",
  "tags": [
   "emas batangan",
   "antam",
   "harga emas",
   "pajak emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480816-harga-emas-antam-hari-ini-di-angka-rp2514000-per-gram"
 },
 {
  "slug": "dividen-interim-avia-rp5-miliar-dari-dextone-lemindo",
  "category": "Aksi Korporasi",
  "title": "[Dividen Interim] AVIA Rp5 Miliar dari Dextone Lemindo",
  "deck": "PT Avia Avian Tbk menerima dividen interim Rp5 miliar dari Dextone Lemindo, perusahaan asosiasi yang 16,67 persen sahamnya dimiliki AVIA.",
  "date": "28 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AVIA",
   "dividen interim",
   "Dextone Lemindo",
   "fakta material"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261128_AVIA_E019_bfcda6b3-efe1-4d59-af69-7fbbe322d0d4-20261128094438.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-konsolidasi-5-kementerian-buka-jalan-bebas-tarif-ke-ue",
  "category": "Global",
  "title": "Pemerintah Konsolidasi 5 Kementerian, Buka Jalan [Bebas Tarif] ke UE",
  "deck": "Kemenko Perekonomian mengonsolidasikan lima kementerian menyusul Perpres 98/2026, sembari mengamankan bebas tarif ekspor ke Uni Eropa dan pengecualian tarif AS untuk ribuan produk.",
  "date": "28 November 2026",
  "image": "assets/img/kapal-batubara.jpg",
  "tags": [
   "IEU-CEPA",
   "Tarif AS",
   "CPTPP",
   "Perpres 98/2026"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7258/tindak-lanjuti-perpres-no-982026-menko-airlangga-konsolidasikan-lima-kementerian-percepat-transformasi-ekonomi-dan-perluas-akses-pasar-global",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "kemendag-gandeng-ui-latih-mahasiswa-jadi-eksportir",
  "category": "UMKM",
  "title": "Kemendag Gandeng UI Latih Mahasiswa Jadi [Eksportir]",
  "deck": "Kemendag dan Universitas Indonesia menandatangani kerja sama Campuspreneur untuk mendampingi mahasiswa dan UMKM binaan kampus menembus pasar ekspor.",
  "date": "28 November 2026",
  "image": "assets/img/kemendag-gandeng-ui-latih-mahasiswa-jadi-eksportir.jpg",
  "imageV": "mwz9q5iu",
  "tags": [
   "Kemendag",
   "Universitas Indonesia",
   "Campuspreneur",
   "Ekspor UMKM"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/campuspreneur-kemendag-ajak-mahasiswa-ui-jadi-eksportir",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "obligasi-brpt-rp700-m-jatuh-tempo-delisting-bursa-30-november",
  "category": "Aksi Korporasi",
  "title": "Obligasi BRPT Rp700 M Jatuh Tempo: [Delisting] Bursa 30 November",
  "deck": "Obligasi BRPT03ACN2 senilai Rp700 miliar jatuh tempo dan dilunasi penuh 28 November 2026; perdagangannya di BEI berhenti mulai 30 November 2026.",
  "date": "28 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BRPT",
   "obligasi",
   "jatuh tempo obligasi",
   "Barito Pacific"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261128_BRPT_B012_9abb17e5-c713-4a80-ba2b-6814f27c504a-20261128001938.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dgik-gdk-alihkan-25-saham-ke-tokyu-construction-akuisisi",
  "category": "Aksi Korporasi",
  "title": "DGIK: GDK Alihkan 25% Saham ke Tokyu Construction [Akuisisi]",
  "deck": "GDK resmi mengalihkan 25 persen saham DGIK ke Tokyu Construction Co., Ltd. melalui CSPA yang efektif 27 November 2026, mengubah susunan pemegang saham utama perseroan.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DGIK",
   "Tokyu Construction",
   "CSPA",
   "Public Expose"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_DGIK_E003_d89a5fb0-0431-44aa-b048-a27e3b072f97-20261127233622.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "winr-pemenang-nusantara-internasional-jual-saham-suara-ke-37-83",
  "category": "Aksi Korporasi",
  "title": "WINR: Pemenang Nusantara Internasional [Jual] Saham, Suara ke 37,83%",
  "deck": "Pemenang Nusantara Internasional melepas 66,4 juta saham WINR secara tidak langsung pada 25 November 2026 seharga Rp15 per saham, menurunkan hak suaranya dari 39,10% menjadi 37,83%.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WINR",
   "kepemilikan saham",
   "free float",
   "laporan kepemilikan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-2401-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-wskt-2-des-suspensi-tunggu-syarat-administratif-bei",
  "category": "Aksi Korporasi",
  "title": "Public Expose WSKT [Diundur] ke 15 Desember dari 2 Desember",
  "deck": "Waskita mengundurkan jadwal Public Expose Tahunan 2026 dari 2 Desember menjadi 15 Desember 2026, sementara proses pembukaan suspensi saham masih menunggu syarat administratif ke BEI.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WSKT",
   "Public Expose",
   "Suspensi Saham",
   "Waskita Karya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_WSKT_E003_f65016ca-0aba-480b-9939-e0193b3e3a13-20261127230122.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cass-kuartal-iii-2026-laba-bersih-naik-7-5-jadi-rp680-miliar",
  "category": "Aksi Korporasi",
  "title": "CASS Kuartal III 2026: [Laba] Bersih Naik 7,5% Jadi Rp680 Miliar",
  "deck": "Laba bersih CASS naik 7,5 persen jadi Rp680,1 miliar pada sembilan bulan 2026, tapi laba untuk pemegang saham induk nyaris stagnan di Rp173 per saham.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CASS",
   "laporan keuangan",
   "kuartal III 2026",
   "dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/f-ee042733-8b83-46e5-8d1c-684ae1eb18b4-1/FinancialStatement-2026-III-CASS.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ekspor-ri-ke-uni-eropa-masih-terpusat-di-tiga-negara",
  "category": "Global",
  "title": "Ekspor RI ke Uni Eropa Masih [Terpusat] di Tiga Negara",
  "deck": "Mendag sebut 57 persen ekspor RI ke Uni Eropa masih terpusat di Belanda, Italia, dan Jerman; I-EU CEPA disiapkan buka akses ke 24 negara lain sebelum fasilitas GSP berakhir 2027.",
  "date": "27 November 2026",
  "image": "assets/img/ekspor-ri-ke-uni-eropa-masih-terpusat-di-tiga-negara.jpg",
  "imageV": "mwz3dj7p",
  "tags": [
   "I-EU CEPA",
   "Uni Eropa",
   "ekspor",
   "Kemendag"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/ekspor-indonesia-ke-uni-eropa-masih-terkonsentrasi-ke-tiga-negara",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "bi-proyeksi-ekonomi-ri-tumbuh-5-7-persen-pada-2026",
  "category": "Makroekonomi",
  "title": "BI Proyeksi Ekonomi RI Tumbuh [5,7] Persen pada 2026",
  "deck": "Bank Indonesia memproyeksikan ekonomi tumbuh 4,9-5,7 persen pada 2026 dan 5,2-6,0 persen pada 2027, dengan target pertumbuhan kredit perbankan 9-13 persen.",
  "date": "27 November 2026",
  "image": "assets/img/pasar-ikan.jpg",
  "tags": [
   "Bank Indonesia",
   "Pertumbuhan Ekonomi",
   "Kredit Perbankan",
   "Proyeksi 2027"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825726.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "smgr-direktur-keuangan-mundur-plt-diisi-wakil-dirut",
  "category": "Aksi Korporasi",
  "title": "SMGR: Direktur Keuangan Mundur, [Plt] Diisi Wakil Dirut",
  "deck": "Sigit Prastowo mundur dari Direktur Keuangan dan Risk Management SMGR untuk pindah ke Jasa Marga; Wakil Dirut Andriano Hosny Panangian ditunjuk sebagai pelaksana tugas.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMGR",
   "Semen Indonesia",
   "Direksi",
   "Jasa Marga"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_SMGR_E019_23519406-e2f6-4200-912f-2639226c4d24-20261127213623.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "prtl-siapkan-rp755-3-miliar-bayar-pokok-bunga-obligasi-ke-20",
  "category": "Aksi Korporasi",
  "title": "PRTL Siapkan Rp755,3 Miliar: [Bayar] Pokok-Bunga Obligasi Ke-20",
  "deck": "PRTL menyatakan siap membayar pokok dan bunga ke-20 Obligasi Berkelanjutan II Tahap II 2021 Seri C senilai Rp755,3 miliar.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PRTL",
   "obligasi",
   "Protelindo",
   "pembayaran kupon"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_PRTL_E019_5d806d68-aaee-4068-9f13-d2ed92c00537-20261127205506.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bunga-kpps-mekaar-turun-jadi-8-1-3-juta-perempuan-dapat-kredit",
  "category": "UMKM",
  "title": "Bunga KPPS Mekaar [Turun] Jadi 8%, 1,3 Juta Perempuan Dapat Kredit",
  "deck": "PNM menurunkan bunga pembiayaan KPPS Mekaar dari 17,3-25% menjadi 8% per tahun bagi lebih dari 1,3 juta perempuan prasejahtera pelaku usaha ultra mikro.",
  "date": "27 November 2026",
  "image": "assets/img/bunga-kpps-mekaar-turun-jadi-8-1-3-juta-perempuan-dapat-kredit.jpg",
  "imageV": "mwz3dk49",
  "tags": [
   "KPPS Mekaar",
   "PNM",
   "UMKM perempuan",
   "subsidi bunga"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480716-bunga-kpps-mekaar-turun-jadi-8-13-juta-perempuan-prasejahtera"
 },
 {
  "slug": "bnba-wapres-komisaris-dan-direktur-kepatuhan-mundur",
  "category": "Aksi Korporasi",
  "title": "BNBA: Wapres Komisaris dan Direktur Kepatuhan [Mundur]",
  "deck": "Wapres Komisaris dan Direktur Kepatuhan BNBA mengajukan mundur 26 November 2026, RUPS wajib memutuskan paling lambat 90 hari kemudian.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BNBA",
   "Bank Bumi Arta",
   "Komisaris",
   "Direktur Kepatuhan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_BNBA_E019_47c2f250-5d4f-40b1-a0e2-8d3f10a3412b-20261127202558.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bafi-lunasi-obligasi-rp100-m-delisting-efektif-30-november",
  "category": "Aksi Korporasi",
  "title": "BAFI [Lunasi] Obligasi Rp100 M, Delisting Efektif 30 November",
  "deck": "BAFI melunasi pokok Rp100 miliar dan bunga terakhir obligasi BAFI03ACN4 pada 27 November, dua hari lebih cepat dari jatuh tempo. Obligasi ini berhenti diperdagangkan di BEI mulai 30 November.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BAFI",
   "obligasi",
   "pelunasan utang",
   "KSEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_BAFI_E019_9ae2b636-6369-445a-9050-4d934f82f69b-20261127194119.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dpr-sisir-tiga-uu-agar-ri-mulus-masuk-oecd",
  "category": "Makroekonomi",
  "title": "DPR Sisir [Tiga] UU Agar RI Mulus Masuk OECD",
  "deck": "DPR mengidentifikasi tiga undang-undang yang perlu disinkronkan dengan standar OECD, salah satunya aturan merger dan akuisisi perusahaan.",
  "date": "27 November 2026",
  "image": "assets/img/dpr-sisir-tiga-uu-agar-ri-mulus-masuk-oecd.jpg",
  "imageV": "mwyxzn3y",
  "tags": [
   "OECD",
   "DPR RI",
   "Persaingan Usaha",
   "UU Statistik"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480692-dpr-identifikasi-3-uu-yang-perlu-disinkronkan-untuk-aksesi-indonesia-ke-oecd"
 },
 {
  "slug": "ihsg-menguat-1-84-persen-ke-5-338-46-di-tengah-sanksi-bei",
  "category": "Pasar Modal",
  "title": "IHSG [Menguat] 1,84 Persen ke 5.338,46 di Tengah Sanksi BEI",
  "deck": "IHSG ditutup naik 1,84 persen ke 5.338,46, didorong optimisme investor atas sanksi BEI ke lima emiten yang belum membenahi data saham free float.",
  "date": "27 November 2026",
  "image": "assets/img/ihsg-menguat-1-84-persen-ke-5-338-46-di-tengah-sanksi-bei.jpg",
  "imageV": "mwyxznks",
  "tags": [
   "IHSG",
   "BEI",
   "MSCI",
   "Free Float"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480683-ihsg-hari-ini-ditutup-menguat-184-persen-ke-posisi-533846"
 },
 {
  "slug": "transaksi-afiliasi-bmas-27-november-pinjaman-us-5-juta-dari-kbank",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi BMAS 27 November: [Pinjaman] US$5 Juta dari KBank",
  "deck": "BMAS menerima fasilitas pinjaman bilateral senilai US$5 juta dari pemegang saham pengendalinya, KASIKORNBANK, untuk menopang likuiditas jangka pendek.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BMAS",
   "transaksi afiliasi",
   "pinjaman bilateral",
   "KASIKORNBANK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_BMAS_E025A_c1873df7-fe52-48e0-8138-7bc758b611ad-20261127180717.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cdia-tanggapi-bei-klarifikasi-tak-ada-info-material-baru",
  "category": "Aksi Korporasi",
  "title": "CDIA Tanggapi BEI: [Klarifikasi] Tak Ada Info Material Baru",
  "deck": "Merespons permintaan BEI atas volatilitas sahamnya, CDIA menyatakan seluruh informasi material sudah diungkap dan pemegang saham utama tetap mempertahankan kepemilikannya.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CDIA",
   "volatilitas saham",
   "BEI",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_CDIA_E019_c5a56eb9-aa1c-4ccf-bce7-3bda9243b9a3-20261127175041.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cybr-jual-100-000-saham-direksi-doni-mora-hak-suara-0-03",
  "category": "Aksi Korporasi",
  "title": "CYBR: [Jual] 100.000 Saham Direksi Doni Mora, Hak Suara 0,03%",
  "deck": "Direksi ITSEC Asia Doni Mora melepas 100.000 saham CYBR pada 26 November 2026 seharga Rp350 per saham, setara 2,38 persen dari kepemilikannya.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CYBR",
   "ITSEC Asia",
   "Kepemilikan Saham",
   "Direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-7235-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dewa-bca-sekuritas-tambah-473-88-juta-saham-hak-suara-ke-5-41",
  "category": "Aksi Korporasi",
  "title": "DEWA: BCA Sekuritas [Tambah] 473,88 Juta Saham, Hak Suara ke 5,41%",
  "deck": "BCA Sekuritas menambah 473,88 juta saham DEWA lewat top up repo pada 24 November 2026, menaikkan hak suaranya dari 4,245 persen menjadi 5,41 persen.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DEWA",
   "Darma Henwa",
   "kepemilikan saham",
   "repo saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-1955-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nayz-asia-intrainvesta-jual-4-2-juta-saham-hak-suara-ke-19-11",
  "category": "Aksi Korporasi",
  "title": "NAYZ: Asia Intrainvesta [Jual] 4,2 Juta Saham, Hak Suara ke 19,11%",
  "deck": "Asia Intrainvesta menjual 4.195.900 saham NAYZ secara tidak langsung pada 25 November 2026, hak suaranya turun dari 19,27% jadi 19,11%.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NAYZ",
   "Hassana Boga Sejahtera",
   "Laporan Kepemilikan Saham",
   "Asia Intrainvesta"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-7378-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "buyback-cbdk-rp150-miliar-pembelian-mulai-30-november-2026",
  "category": "Aksi Korporasi",
  "title": "Buyback CBDK Rp150 Miliar: [Pembelian] Mulai 30 November 2026",
  "deck": "CBDK akan membeli kembali saham senilai maksimal Rp150 miliar mulai 30 November 2026 hingga 28 Februari 2027, merespons penurunan harga sahamnya yang mencapai 73,79 persen tahun ini.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBDK",
   "buyback",
   "pembelian kembali saham",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_CBDK_E019_596a1a89-f04c-476c-9dce-1df8589f01c4-20261127170643.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nsss-samuel-sekuritas-tambah-315-9-juta-saham-hak-suara-46-21",
  "category": "Aksi Korporasi",
  "title": "NSSS: Samuel Sekuritas Tambah 555,0 Juta Saham Lewat Repo, 46,21%",
  "deck": "Dokumen baru menunjukkan sehari sebelum hak suaranya mencapai 46,21%, Samuel Sekuritas Indonesia merotasi posisi repo NSSS: menjual 75,3 juta saham lalu membeli 314,4 juta saham pada 26 November.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NSSS",
   "Samuel Sekuritas Indonesia",
   "repo saham",
   "kepemilikan saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-8131-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-zp-bbcazpcz6a-ch7a-tidak-disesuaikan-imbas-dividen-bbca",
  "category": "Aksi Korporasi",
  "title": "Waran ZP BBCAZPCZ6A-CH7A: [Tidak Disesuaikan] Imbas Dividen BBCA",
  "deck": "Maybank Sekuritas (ZP) memastikan tidak ada penyesuaian syarat dan ketentuan untuk waran terstruktur BBCAZPCZ6A dan BBCAZPCH7A terkait dividen tunai PT Bank Central Asia Tbk.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "Maybank Sekuritas",
   "waran terstruktur",
   "BBCA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_ZP_E019_56d0b55f-f951-4b4b-b09d-29d3436cfecc-20261127170224.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rlco-samuel-sekuritas-tambah-24-6-juta-saham-suara-13-50",
  "category": "Aksi Korporasi",
  "title": "RLCO: Samuel Sekuritas [Rotasi Repo], Hak Suara Tetap 13,50%",
  "deck": "Direksi RLCO, Samuel Sekuritas Indonesia, mencairkan 24,85 juta saham repo pada 26 November, lalu membeli kembali 24,6 juta saham sehari berikutnya; hak suaranya berakhir tetap di 13,50%.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RLCO",
   "laporan kepemilikan",
   "repo",
   "Samuel Sekuritas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-8328-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "relf-komisaris-sadat-tambah-57-29-juta-saham-jadi-3-34",
  "category": "Aksi Korporasi",
  "title": "RELF: Komisaris Sadat [Tambah] 57,29 Juta Saham, Jadi 3,34%",
  "deck": "Komisaris RELF Achmad Machlus Sadat membeli 57,29 juta saham secara tidak langsung pada 23-25 November 2026, hak suaranya naik dari 2,34% menjadi 3,34%.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RELF",
   "kepemilikan saham",
   "komisaris",
   "insider buying"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-0304-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "idea-komisaris-yukki-tambah-6-18-juta-saham-suara-jadi-1-08",
  "category": "Aksi Korporasi",
  "title": "IDEA: Komisaris Yukki [Tambah] 6,18 Juta Saham, Suara jadi 1,08%",
  "deck": "Komisaris IDEA, Yukki Nugrahawan Hanafi, membeli 6,18 juta saham tambahan pada 16-26 November 2026, menaikkan hak suaranya dari 0,50% menjadi 1,08%.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IDEA",
   "laporan kepemilikan",
   "komisaris",
   "Yukki Nugrahawan Hanafi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-1742-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-terstruktur-dr-tak-disesuaikan-usai-bbca-bagi-dividen-rp35",
  "category": "Aksi Korporasi",
  "title": "Waran Terstruktur DR [Tak Disesuaikan] usai BBCA Bagi Dividen Rp35",
  "deck": "RHB Sekuritas Indonesia (DR) menyatakan tidak ada penyesuaian syarat waran terstruktur BBCADRCH7A menyusul pembagian dividen tunai BBCA.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "waran terstruktur",
   "BBCA",
   "dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_DR_E019_b54303de-4b9b-4148-89b2-3874ebeb46aa-20261127164439.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "arko-direksi-aldo-henry-beli-740-700-saham-suara-ke-0-51",
  "category": "Aksi Korporasi",
  "title": "ARKO: Direksi Aldo Henry [Beli] 740.700 Saham, Suara ke 0,51%",
  "deck": "Direksi Arkora Hydro Aldo Henry Artoko menambah 740.700 saham ARKO senilai sekitar Rp904,4 juta pada 26 November 2026, hak suaranya naik ke 0,51%.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARKO",
   "Arkora Hydro",
   "laporan kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-0515-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "film-samuel-sekuritas-jual-270-5-juta-saham-suara-ke-8-78",
  "category": "Aksi Korporasi",
  "title": "FILM: Samuel Sekuritas [Jual] 270,5 Juta Saham, Suara ke 8,78%",
  "deck": "Direksi FILM yang tercatat atas nama Samuel Sekuritas Indonesia melepas 270,5 juta saham lewat pencairan repo, hak suara turun dari 11,27% jadi 8,78%.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FILM",
   "MD Entertainment",
   "laporan kepemilikan saham",
   "repo saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-3463-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "igar-dematerialisasi-saham-warkat-wajib-konversi-sebelum-2030",
  "category": "Aksi Korporasi",
  "title": "IGAR [Dematerialisasi] Saham: Warkat Wajib Konversi Sebelum 2030",
  "deck": "Champion Pacific Indonesia (IGAR) meminta pemegang saham berbentuk warkat mengonversi sahamnya menjadi scripless sebelum 6 Mei 2030, sesuai POJK Dematerialisasi.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IGAR",
   "Dematerialisasi Saham",
   "Champion Pacific Indonesia",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_IGAR_E019_f23f9230-3ee0-4164-8000-6c6cf35f2e96-20261127162310.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-adhi-11-desember-perpanjangan-jatuh-tempo-obligasi-dibahas",
  "category": "Aksi Korporasi",
  "title": "RUPO ADHI 11 Desember: [Perpanjangan] Jatuh Tempo Obligasi Dibahas",
  "deck": "RUPO pertama Obligasi Berkelanjutan III Tahap III ADHI digelar 11 Desember, membahas pengesampingan pembayaran utang jatuh tempo serta perubahan bunga dan tenor.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "obligasi",
   "RUPO",
   "restrukturisasi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_ADHI_E019_4ef79d70-9044-46f0-9cf9-ba407a590211-20261127161853.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "srtg-edwin-soeryadjaya-tambah-453-900-saham-hak-suara-36-16",
  "category": "Aksi Korporasi",
  "title": "SRTG: Edwin Soeryadjaya [Tambah] 453.900 Saham, Hak Suara 36,16%",
  "deck": "Komisaris SRTG Edwin Soeryadjaya menambah 453.900 saham lewat dua transaksi pembelian tidak langsung pada 25-26 November 2026, menaikkan hak suaranya ke 36,1558%.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SRTG",
   "Edwin Soeryadjaya",
   "kepemilikan saham",
   "komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-3553-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dagang-ri-uea-tembus-us-5-1-miliar-naik-14-persen",
  "category": "Global",
  "title": "Dagang RI-UEA Tembus US$5,1 Miliar, [Naik] 14 Persen",
  "deck": "Di usia 50 tahun hubungan diplomatik, nilai dagang Indonesia-UEA naik ditopang perjanjian dagang CEPA, sementara investasi UEA ke Indonesia masih tergolong kecil.",
  "date": "27 November 2026",
  "image": "assets/img/tambang-mineral.jpg",
  "tags": [
   "Indonesia-UEA",
   "CEPA",
   "Perdagangan Bilateral",
   "Investasi Asing"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7256/pemerintah-jaga-kemitraan-dinamis-dengan-uni-emirat-arab-untuk-tingkatkan-kemakmuran-masyarakat-kedua-negara",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "gold-trimegah-sekuritas-jual-65-64-juta-saham-suara-jadi-0",
  "category": "Aksi Korporasi",
  "title": "GOLD: Trimegah Sekuritas [Jual] 65,64 Juta Saham, Suara Jadi 0%",
  "deck": "Trimegah Sekuritas melepas seluruh 65,64 juta saham GOLD yang dimilikinya pada 24 November 2026, menghapus statusnya sebagai pemegang saham di atas 5 persen.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GOLD",
   "Trimegah Sekuritas",
   "kepemilikan saham",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-3163-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmjs-dematerialisasi-saham-warkat-tenggat-konversi-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "PMJS: Dematerialisasi Saham Warkat, [Tenggat] Konversi 6 Mei 2030",
  "deck": "PMJS mewajibkan pemegang saham berbentuk fisik (warkat) mengonversi ke saham elektronik lewat BAE Sharestar Indonesia, paling lambat 6 Mei 2030.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PMJS",
   "dematerialisasi saham",
   "Sharestar Indonesia",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_PMJS_E019_7011a239-c378-4a5b-a202-4e6d35d608b4-20261127154545.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "aspr-jawab-bursa-soal-volatilitas-tak-ada-aksi-korporasi",
  "category": "Aksi Korporasi",
  "title": "ASPR Jawab Bursa soal Volatilitas: Tak Ada [Aksi Korporasi]",
  "deck": "PT Asia Pramulia Tbk (ASPR) menyatakan tidak ada informasi material atau rencana korporasi di balik volatilitas sahamnya, menanggapi surat Bursa tertanggal 24 November 2026.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASPR",
   "Bursa Efek Indonesia",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_ASPR_E023A_85a4ef42-ceb1-484c-9899-e214377cc6ab-20261127150317.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "folk-sumber-garam-pratama-jual-82-5-juta-saham-suara-ke-11",
  "category": "Aksi Korporasi",
  "title": "FOLK: Sumber Garam Pratama [Jual] 82,5 Juta Saham, Suara ke 11%",
  "deck": "Sumber Garam Pratama menjual 82,5 juta saham FOLK secara tidak langsung pada 24 November 2026 seharga Rp101 per saham, hak suaranya turun dari 13,02 persen menjadi 11,00 persen.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FOLK",
   "Multi Garam Utama",
   "kepemilikan saham",
   "divestasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-27112026-9886-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kkgi-kuartal-iii-2026-laba-bersih-naik-ke-us-11-6-juta-laba",
  "category": "Aksi Korporasi",
  "title": "KKGI Kuartal III 2026: Laba Bersih Naik ke US$11,6 Juta [Laba]",
  "deck": "Laba bersih sembilan bulan 2026 naik hampir 14 kali lipat jadi US$11,61 juta, ditopang efisiensi biaya pokok dan arus kas operasi yang berbalik positif.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KKGI",
   "Resource Alam Indonesia",
   "laporan keuangan",
   "laba bersih"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/f-42b6bfd6-a3b1-45a1-8e48-9c493f20f891-1/FinancialStatement-2026-III-KKGI.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bp-batam-perkuat-regulasi-jadi-gerbang-investasi-global",
  "category": "Industri",
  "title": "BP Batam Perkuat Regulasi Jadi [Gerbang] Investasi Global",
  "deck": "BP Batam memperkuat regulasi, perizinan, dan layanan agar jadi gerbang investasi, manufaktur, data center, dan logistik regional, didukung empat aturan baru 2025.",
  "date": "27 November 2026",
  "image": "assets/img/bp-batam-perkuat-regulasi-jadi-gerbang-investasi-global.jpg",
  "imageV": "mwyrlev2",
  "tags": [
   "BP Batam",
   "investasi",
   "KPBPB",
   "Batam"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480636-bidik-jadi-gerbang-investasi-global-bp-batam-perkuat-regulasi-hingga-layanan"
 },
 {
  "slug": "penjelasan-bursa-mdln-27-november-tak-ada-informasi-material",
  "category": "Aksi Korporasi",
  "title": "Penjelasan Bursa MDLN 27 November: [Tak Ada] Informasi Material",
  "deck": "MDLN menjawab permintaan penjelasan Bursa soal volatilitas sahamnya: tak ada info material baru, dan pemegang saham utama tak berencana ubah kepemilikan.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDLN",
   "Modernland Realty",
   "volatilitas saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_MDLN_E023A_ae244d48-414e-4731-8ea1-1cbaa67f1fe0-20261127144357.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penggabungan-brins-jasindo-jrp-bbri-25-nov-disepakati-wajar",
  "category": "Aksi Korporasi",
  "title": "Penggabungan BRINS-Jasindo-JRP BBRI 25 Nov: [Disepakati] Wajar",
  "deck": "BRINS, anak usaha 90% milik BBRI, akan bergabung ke Jasindo bersama JRP sebagai bagian program konsolidasi asuransi BUMN oleh Danantara.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBRI",
   "BRINS",
   "Jasindo",
   "Danantara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_BBRI_E025A_706eb596-fd35-4898-8269-b6076b773345-20261127143320.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-trin-8-desember-batal-agenda-baru-menyusul",
  "category": "Aksi Korporasi",
  "title": "RUPSLB TRIN 8 Desember: [Batal], Agenda Baru Menyusul",
  "deck": "TRIN membatalkan panggilan RUPSLB yang sedianya digelar 8 Desember 2026 untuk menambah agenda rapat, jadwal baru belum ditentukan.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRIN",
   "RUPSLB",
   "Triniti Properti",
   "jadwal rapat"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_TRIN_E019_0e0027cd-64bb-4afb-b319-f53dc7301612-20261127142313.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-gelar-jambore-apresiasi-1-220-mantri-di-bali",
  "category": "Perbankan",
  "title": "BRI Gelar Jambore, [Apresiasi] 1.220 Mantri di Bali",
  "deck": "BRI mengumpulkan 1.220 peserta dalam Jambore Mantri Nasional 2026 di Bali untuk mengapresiasi peran mantri mendampingi pelaku usaha mikro di seluruh Indonesia.",
  "date": "27 November 2026",
  "image": "assets/img/bri-gelar-jambore-apresiasi-1-220-mantri-di-bali.jpg",
  "imageV": "mwyrlfhl",
  "tags": [
   "BRI",
   "Mantri BRI",
   "UMKM",
   "Jambore Mantri 2026"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480630-bri-gelar-jambore-mantri-nasional-2026"
 },
 {
  "slug": "mang-jawab-bei-soal-volatilitas-saham-tidak-ada-informasi-material",
  "category": "Aksi Korporasi",
  "title": "MANG Jawab BEI soal Volatilitas Saham: [Tidak] Ada Informasi Material",
  "deck": "Manajemen MANG membantah ada info material yang belum dibuka dan belum punya rencana aksi korporasi dalam tiga bulan ke depan, menjawab permintaan penjelasan BEI atas volatilitas sahamnya.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MANG",
   "Manggung Polahraya",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_MANG_E023A_d49b5c58-c280-47ae-99dc-75ae41b8bc6d-20261127135417.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mesop-mtel-tahap-iii-berakhir-26-67-juta-opsi-kadaluwarsa",
  "category": "Aksi Korporasi",
  "title": "MESOP MTEL Tahap III Berakhir, [26,67 Juta] Opsi Kadaluwarsa",
  "deck": "Opsi saham karyawan dan manajemen Tahap III MTEL berakhir 22 November 2026 tanpa ada opsi yang dieksekusi; 26,67 juta opsi hangus.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MTEL",
   "MESOP",
   "Mitratel",
   "opsi saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_MTEL_E019_0bd7575e-4672-4d8f-8c12-076722d2b56d-20261127134006.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-zyrx-penjelasan-tak-ada-info-material-sejak-24-november",
  "category": "Aksi Korporasi",
  "title": "UMA ZYRX: [Penjelasan] Tak Ada Info Material Sejak 24 November",
  "deck": "ZYRX menegaskan ke Bursa tidak ada fakta material baru di balik volatilitas transaksi sahamnya sejak 24 November 2026.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZYRX",
   "Zyrexindo",
   "UMA",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_ZYRX_E023A_3b6bdd35-d68d-42bc-ae20-940c1cd6612a-20261127133416.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "karyawan-telkom-tanam-1-000-mangrove-di-pesisir-gresik",
  "category": "BUMN",
  "title": "Karyawan Telkom [Tanam] 1.000 Mangrove di Pesisir Gresik",
  "deck": "Karyawan TelkomGroup lewat program TESA menanam 1.000 bibit mangrove bersama warga Desa Banyuurip, Gresik, sebagai bagian pemulihan ekosistem pesisir Jawa Timur.",
  "date": "27 November 2026",
  "image": "assets/img/karyawan-telkom-tanam-1-000-mangrove-di-pesisir-gresik.jpg",
  "imageV": "mwyl2zs5",
  "tags": [
   "Telkom",
   "Mangrove",
   "Gresik",
   "Lingkungan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480619-karyawan-telkom-tanam-1000-mangrove-di-pesisir-gresik-bentuk-jaga-lingkungan"
 },
 {
  "slug": "amin-kuartal-iii-2026-laba-naik-36-7-jadi-rp28-2-miliar",
  "category": "Aksi Korporasi",
  "title": "AMIN Kuartal III 2026: [Laba] Naik 36,7% Jadi Rp28,2 Miliar",
  "deck": "Laba bersih AMIN naik 36,7 persen jadi Rp28,23 miliar meski pendapatan turun, sementara aset dan utang melonjak lebih dari 20 persen.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AMIN",
   "ATMINDO",
   "laporan keuangan",
   "boiler"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/f-81891415-9b64-4f16-81ad-fa471fa106a9-1/FinancialStatement-2026-III-AMIN.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bnli-pemegang-saham-warkat-wajib-dematerialisasi-sebelum-mei-2030",
  "category": "Aksi Korporasi",
  "title": "BNLI: Pemegang Saham Warkat Wajib [Dematerialisasi] Sebelum Mei 2030",
  "deck": "Bank Permata (BNLI) meminta pemegang saham bersertifikat fisik menukar surat kolektif saham ke bentuk elektronik sebelum 6 Mei 2030, sesuai POJK 9/2025.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BNLI",
   "Bank Permata",
   "dematerialisasi saham",
   "POJK 9/2025"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_BNLI_E019_671c47b1-60ee-461d-ba11-3535af098948-20261127110753.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-duga-geo-energy-terlambat-lapor-akuisisi-golden-eagle",
  "category": "Energi",
  "title": "KPPU Duga Geo Energy [Terlambat] Lapor Akuisisi Golden Eagle",
  "deck": "KPPU menduga PT Geo Energy Investama terlambat 41 hari kerja melaporkan pengambilalihan 58,65 persen saham PT Golden Eagle Energy Tbk; sidang lanjutan dijadwalkan 15 Desember 2026.",
  "date": "27 November 2026",
  "image": "assets/img/spbu-bbm.jpg",
  "tags": [
   "KPPU",
   "akuisisi",
   "Geo Energy Investama",
   "Golden Eagle Energy"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-duga-geo-energy-investama-terlambat-41-hari-kerja-laporkan-akuisisi-golden-eagle-energy",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "public-expose-tcpi-11-desember-registrasi-ditutup-10-desember",
  "category": "Aksi Korporasi",
  "title": "Public Expose TCPI 11 Desember: [Registrasi] Ditutup 10 Desember",
  "deck": "TCPI menjadwalkan Public Expose Tahunan secara daring pada 11 Desember 2026 pukul 14.00 WIB, pendaftaran ditutup 10 Desember 2026 pukul 17.00 WIB.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TCPI",
   "Public Expose",
   "Transcoal Pacific",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_TCPI_E003_eb06c225-066a-4e18-bf9b-3d9585043e2f-20261127101631.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-sukuk-bwpt-tahap-ii-rp550-m-bunga-9-5-12",
  "category": "Aksi Korporasi",
  "title": "Obligasi & Sukuk BWPT Tahap II Rp550 M: [Bunga] 9,5%-12%",
  "deck": "Eagle High Plantations menawarkan obligasi dan sukuk mudharabah tahap II senilai total Rp550 miliar berbunga 9,5-12 persen per tahun, pencatatan di BEI dijadwalkan 3 Desember 2026.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BWPT",
   "Eagle High Plantations",
   "Obligasi",
   "Sukuk Mudharabah"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_BWPT_E019_bf0f3629-d4ba-4551-81f5-847b8ed7409e-20261127100211.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-hari-ini-stabil-di-rp2-501-000-gram",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam Hari Ini [Stabil] di Rp2.501.000/Gram",
  "deck": "Harga emas Antam 27 November 2026 bertahan di Rp2.501.000 per gram, sementara harga buyback naik tipis Rp3.000 per gram.",
  "date": "27 November 2026",
  "image": "assets/img/harga-emas-antam-hari-ini-stabil-di-rp2-501-000-gram.jpg",
  "imageV": "mwyfvdf5",
  "tags": [
   "emas antam",
   "harga emas",
   "buyback emas",
   "pajak emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480597-harga-emas-antam-hari-ini-27-november-2026-stabil-di-angka-rp2501000-per-gram"
 },
 {
  "slug": "akku-baja-fire-king-kpig-disuspensi-27-november-free-float",
  "category": "Aksi Korporasi",
  "title": "AKKU, BAJA, FIRE, KING, KPIG Disuspensi 27 November: [Free Float]",
  "deck": "BEI menghentikan sementara perdagangan lima saham mulai sesi 27 November 2026 karena laporan kepemilikan saham soal free float dinilai tidak sesuai aturan.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "suspensi saham",
   "AKKU, BAJA, FIRE, KING, KPIG",
   "free float",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_B007_7cff2303-8e28-4c31-8a10-567d887a604c-20261127090220.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "volatilitas-saham-lion-tak-ada-rencana-aksi-korporasi",
  "category": "Aksi Korporasi",
  "title": "Volatilitas Saham LION: [Tak Ada] Rencana Aksi Korporasi",
  "deck": "Merespons surat Bursa soal volatilitas sahamnya, Lion Metal Works (LION) menyatakan tidak ada fakta material baru dan belum berencana aksi korporasi dalam tiga bulan ke depan.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LION",
   "Lion Metal Works",
   "volatilitas saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261127_LION_E023A_b550fb46-6d18-4a9f-b649-995ddf304d98-20261127082632.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "foru-right-issue-pmhmetd-i-perbesar-saham-ke-168-3-miliar",
  "category": "Aksi Korporasi",
  "title": "FORU: [Right Issue] PMHMETD I Perbesar Saham ke 168,3 Miliar",
  "deck": "Saham beredar FORU melonjak ke 168,3 miliar lembar lewat rights issue PMHMETD I, sementara pendapatan kuartal III 2026 tumbuh hampir dua kali lipat.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FORU",
   "rights issue",
   "laporan keuangan interim",
   "Fortune Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/f-d72b3010-3481-492e-b8ba-f42a0ca17323-1/FinancialStatement-2026-III-FORU.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kemendag-integrasikan-sistem-izin-ekspor-impor-lewat-inatrade",
  "category": "Bisnis",
  "title": "Kemendag [Integrasikan] Sistem Izin Ekspor-Impor Lewat Inatrade",
  "deck": "Kemendag menyambungkan sistem izin ekspor-impor Inatrade dengan layanan sejumlah instansi lewat SINSW untuk memangkas duplikasi dokumen pelaku usaha.",
  "date": "27 November 2026",
  "image": "assets/img/wisatawan-kopi.jpg",
  "tags": [
   "logistik",
   "ekspor",
   "Kemendag",
   "Inatrade"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/logistik-efisien-perkuat-daya-saing-ekspor-2027",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "pln-usulkan-gasifikasi-dan-fsru-untuk-industri-hijau-kalbar",
  "category": "Energi",
  "title": "PLN Usulkan Gasifikasi dan [FSRU] untuk Industri Hijau Kalbar",
  "deck": "Komisaris Utama PLN Energi Gas mengusulkan gasifikasi dan FSRU pengganti diesel mahal di Kalimantan Barat, demi listrik stabil bagi industri hilirisasi mineral.",
  "date": "26 November 2026",
  "image": "assets/img/pln-usulkan-gasifikasi-dan-fsru-untuk-industri-hijau-kalbar.jpg",
  "imageV": "mwxuatoe",
  "tags": [
   "PLN",
   "FSRU",
   "Kalimantan Barat",
   "gasifikasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480557-pln-energi-gas-dorong-gasifikasi-fsru-untuk-hilirisasi-industri-di-kalbar"
 },
 {
  "slug": "rlco-jelaskan-ke-bursa-laba-naik-meski-penjualan-turun-q3-2026",
  "category": "Aksi Korporasi",
  "title": "RLCO Jelaskan ke Bursa: [Laba Naik] Meski Penjualan Turun Q3 2026",
  "deck": "RLCO menjawab permintaan penjelasan BEI soal laba sembilan bulan yang naik meski penjualan turun, terutama di kuartal III 2026.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RLCO",
   "sarang burung walet",
   "laporan keuangan",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_RLCO_E023A_d06a001b-d4dd-43ae-a0ba-4912e6e11979-20261126223507.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penarikan-surat-byan-26-november-komite-audit-dibatalkan",
  "category": "Aksi Korporasi",
  "title": "Penarikan Surat BYAN 26 November: [Komite Audit] Dibatalkan",
  "deck": "Bayan Resources menarik suratnya sendiri soal perubahan Komite Audit hanya beberapa jam setelah surat itu terbit, tanpa menjelaskan alasan atau susunan terbaru komite tersebut.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BYAN",
   "Bayan Resources",
   "Komite Audit",
   "Keterbukaan Informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_BYAN_E019_af8b61bb-5022-43b0-920e-bb92df6e6ba2-20261126221546.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "laporan-keuangan-kras-1h2026-laba-us-6-3-juta-balik-dari-rugi",
  "category": "Aksi Korporasi",
  "title": "Laporan Keuangan KRAS 9M2026: Laba Bersih US$83,1 Juta, Naik 246%",
  "deck": "Krakatau Steel membukukan laba bersih US$83,1 juta hingga September 2026, melonjak 246 persen, didorong pendapatan naik 30 persen, meski bisnis inti baja masih merugi secara operasional.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KRAS",
   "Krakatau Steel",
   "laporan keuangan",
   "laba bersih"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/f-e20508cb-7200-4d8a-b878-1606dd7b2dcb-1/FinancialStatement-2026-II-KRAS.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "telur-dan-bawang-di-yogyakarta-lebih-murah-dari-harga-acuan",
  "category": "Makroekonomi",
  "title": "Telur dan Bawang di Yogyakarta [Lebih Murah] dari Harga Acuan",
  "deck": "Pemantauan Kemendag di Pasar Beringharjo Yogyakarta menemukan bawang merah, bawang putih, dan telur ayam ras dijual di bawah harga acuan jelang Nataru, meski daging sapi masih di atasnya.",
  "date": "26 November 2026",
  "image": "assets/img/telur-dan-bawang-di-yogyakarta-lebih-murah-dari-harga-acuan.jpg",
  "imageV": "mwxo0xb6",
  "tags": [
   "harga pangan",
   "Nataru",
   "Kemendag",
   "Yogyakarta"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/nataru-sejumlah-bapok-di-yogyakarta-terpantau-di-bawah-harga-acuan",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "resi-gudang-bantul-diklaim-lipatgandakan-produksi-kedelai",
  "category": "UMKM",
  "title": "Resi Gudang Bantul Diklaim [Lipatgandakan] Produksi Kedelai",
  "deck": "Petani pengguna sistem resi gudang di Bantul mengklaim produksi kedelai naik hingga dua kali lipat dalam lima tahun, dan pemerintah kini mendorong perluasan skema ini.",
  "date": "26 November 2026",
  "image": "assets/img/resi-gudang-bantul-diklaim-lipatgandakan-produksi-kedelai.jpg",
  "imageV": "mwxo131b",
  "tags": [
   "resi gudang",
   "petani kedelai",
   "Kementerian Perdagangan",
   "Bantul"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/sistem-resi-gudang-bantul-berhasil-lipat-gandakan-produktivitas-petani",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "rupslb-pack-ditunda-ke-8-desember-ojk-minta-tambahan-informasi",
  "category": "Aksi Korporasi",
  "title": "RUPSLB PACK Ditunda ke 8 Desember: [OJK] Minta Tambahan Informasi",
  "deck": "RUPSLB PACK yang semula digelar 30 November diundur ke 8 Desember 2026 setelah OJK meminta tambahan informasi soal rencana perubahan usaha, penambahan modal, dan transaksi dengan pihak terafiliasi.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PACK",
   "RUPSLB",
   "OJK",
   "rights issue"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_PACK_E019_75985530-789c-426c-90b2-8af40e1a1bce-20261126212931.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mekaar-pnm-capai-1-2-juta-nasabah-bunga-turun-8",
  "category": "UMKM",
  "title": "Mekaar PNM Capai 1,2 Juta Nasabah, Bunga Turun [8%]",
  "deck": "PNM memperluas program Mekaar dengan bunga baru 8 persen, kini menjangkau 1,2 juta nasabah perempuan prasejahtera dari Aceh hingga Denpasar.",
  "date": "26 November 2026",
  "image": "assets/img/mekaar-pnm-capai-1-2-juta-nasabah-bunga-turun-8.jpg",
  "imageV": "mwxo13lb",
  "tags": [
   "PNM",
   "Mekaar",
   "UMKM",
   "KPPS"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480541-pnm-perluas-penyaluran-mekaar-hingga-denpasar-12-juta-nasabah-nikmati-bunga-8"
 },
 {
  "slug": "public-expose-ptpp-kontrak-baru-turun-11-8-ke-rp13-11-t",
  "category": "Aksi Korporasi",
  "title": "Public Expose PTPP: [Kontrak Baru] Turun 11,8% ke Rp13,11 T",
  "deck": "Materi public expose PTPP menunjukkan kontrak baru, pendapatan, dan laba operasional kuartal III 2026 turun dibanding tahun lalu, acara digelar 1 Desember 2026.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPP",
   "Public Expose",
   "Kontrak Baru",
   "Divestasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_PTPP_E003_92487199-36d1-4a46-b7ac-0e96cf764924-20261126204145.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lrna-jawab-bei-kas-tipis-rp384-juta-revaluasi-topang-92-ekuitas",
  "category": "Aksi Korporasi",
  "title": "LRNA Jawab BEI: Kas Tipis Rp384 Juta, [Revaluasi] Topang 92% Ekuitas",
  "deck": "Dalam tanggapan ke BEI atas laporan keuangan kuartal III 2026, LRNA mengungkap kas hanya Rp384 juta sementara surplus revaluasi aset menyumbang 92% dari ekuitasnya.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LRNA",
   "laporan keuangan",
   "BEI",
   "likuiditas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_LRNA_E019_93e66ad7-ac43-4d18-9508-316f7abe1fd0-20261126191847.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-kaji-pergeseran-notifikasi-merger-ke-pratransaksi",
  "category": "Bisnis",
  "title": "KPPU Kaji Pergeseran Notifikasi Merger ke [Pratransaksi]",
  "deck": "KPPU dan Asosiasi Konsultan Hukum Indonesia membahas rencana pengalihan pelaporan merger dari setelah transaksi menjadi sebelum transaksi, sekaligus mengevaluasi aturan notifikasi yang berlaku.",
  "date": "26 November 2026",
  "image": "assets/img/kppu-kaji-pergeseran-notifikasi-merger-ke-pratransaksi.jpg",
  "imageV": "mwxiozbh",
  "tags": [
   "KPPU",
   "merger dan akuisisi",
   "AKHI",
   "persaingan usaha"
  ],
  "kreditFoto": "Komisi Pengawas Persaingan Usaha",
  "sourceUrl": "https://kppu.go.id/berita/kppu-serap-masukan-praktisi-hukum-untuk-penyempurnaan-kebijakan-merger-dan-akuisisi",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "kppu-sebut-penguasaan-data-ancam-persaingan-iklan-digital",
  "category": "Industri",
  "title": "KPPU Sebut Penguasaan [Data] Ancam Persaingan Iklan Digital",
  "deck": "KPPU menyoroti penguasaan akses audiens dan data pengguna oleh platform digital sebagai tantangan baru dalam pengawasan persaingan usaha di industri periklanan.",
  "date": "26 November 2026",
  "image": "assets/img/kppu-sebut-penguasaan-data-ancam-persaingan-iklan-digital.jpg",
  "imageV": "mwxiozla",
  "tags": [
   "KPPU",
   "periklanan digital",
   "persaingan usaha",
   "data pengguna"
  ],
  "kreditFoto": "Komisi Pengawas Persaingan Usaha",
  "sourceUrl": "https://kppu.go.id/berita/kppu-penguasaan-akses-audiens-dan-data-jadi-tantangan-persaingan-industri-periklanan-digital",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "indonesia-incar-keanggotaan-oecd-pertama-dari-asean-2028",
  "category": "Makroekonomi",
  "title": "Indonesia Incar Keanggotaan OECD [Pertama] dari ASEAN 2028",
  "deck": "Indonesia menargetkan keanggotaan penuh OECD pada 2028, setelah penilaian teknis rampung sekitar 80 persen pada 24 dari 25 komite organisasi tersebut.",
  "date": "26 November 2026",
  "image": "assets/img/sidang-dpr.jpg",
  "tags": [
   "OECD",
   "aksesi OECD",
   "Airlangga Hartarto",
   "ASEAN"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7254/terima-kunjungan-sekjen-oecd-di-jakarta-presiden-prabowo-subianto-dorong-indonesia-jadi-anggota-pertama-dari-asean-pada-2028",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "jasa-marga-sederhanakan-struktur-anak-usaha-tol",
  "category": "BUMN",
  "title": "Jasa Marga [Sederhanakan] Struktur Anak Usaha Tol",
  "deck": "Jasa Marga melebur dua anak usaha, LMJ dan TOL, ke dalam Jasamarga Transjawa Tol yang kini memegang saham langsung di lima ruas tol Trans Jawa.",
  "date": "26 November 2026",
  "image": "assets/img/jasa-marga-sederhanakan-struktur-anak-usaha-tol.jpg",
  "imageV": "mwxo142d",
  "tags": [
   "Jasa Marga",
   "Tol Trans Jawa",
   "Restrukturisasi BUMN",
   "Investasi Infrastruktur"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480519-jasa-marga-rampingkan-struktur-bisnis-lewat-penggabungan-anak-perusahaan"
 },
 {
  "slug": "sola-jelaskan-dana-ipo-pabrik-xbi-tuban-molor-ke-kuartal-ii-2027",
  "category": "Aksi Korporasi",
  "title": "SOLA Jelaskan Dana IPO: Pabrik XBI Tuban [Molor] ke Kuartal II 2027",
  "deck": "SOLA menjelaskan ke Bursa bahwa pembangunan pabrik anak usahanya, XBI, di Tuban tertunda hingga akhir kuartal II 2027 akibat kendala izin, dengan kelebihan biaya ditanggung kas internal perusahaan.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SOLA",
   "Xolare RCR Energy",
   "Xolabit Bitumen Industri",
   "dana IPO"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_SOLA_E023A_6f90aad9-ac72-40dd-932d-084617e319d7-20261126180352.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rgas-peroleh-sp3mk-pertamina-rp72-68-miliar-kontrak-2-zona-lpg",
  "category": "Aksi Korporasi",
  "title": "RGAS Peroleh SP3MK Pertamina Rp72,68 Miliar: [Kontrak] 2 Zona LPG",
  "deck": "RGAS kantongi dua SP3MK dari Pertamina Patra Niaga senilai total Rp72,68 miliar, setara 69,95 persen ekuitas, untuk distribusi LPG ke petani di dua zona.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RGAS",
   "SP3MK",
   "Pertamina Patra Niaga",
   "LPG"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_RGAS_E019_1b290731-65cf-4caa-95f7-e45de3af76ad-20261126175245.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pbrx-tanggapi-bei-owk-rp97-saham-26-24-miliar-saham-baru",
  "category": "Aksi Korporasi",
  "title": "PBRX Tanggapi BEI: [OWK] Rp97/Saham, 26,24 Miliar Saham Baru",
  "deck": "Pan Brothers menjelaskan ke BEI bahwa utang yang dikonversi jadi obligasi wajib konversi turun tipis ke US$156,27 juta, menghasilkan maksimal 26,24 miliar saham baru di harga Rp97 per saham.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PBRX",
   "Pan Brothers",
   "obligasi wajib konversi",
   "PKPU"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_PBRX_E019_3177d3c1-74da-4dec-a4d0-80d71f9ea666-20261126174055.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "menuju-oecd-airlangga-libatkan-dunia-usaha-dan-pekerja",
  "category": "Global",
  "title": "Menuju [OECD], Airlangga Libatkan Dunia Usaha dan Pekerja",
  "deck": "Proses aksesi Indonesia ke OECD masuk tahap penilaian teknis, dan pemerintah memperluas pelibatan dunia usaha, akademisi, serikat pekerja, serta masyarakat sipil untuk mengamankannya.",
  "date": "26 November 2026",
  "image": "assets/img/menuju-oecd-airlangga-libatkan-dunia-usaha-dan-pekerja.jpg",
  "imageV": "mwxip0y6",
  "tags": [
   "OECD",
   "Airlangga Hartarto",
   "Kemenko Perekonomian",
   "aksesi OECD"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480499-airlangga-perkuat-kolaborasi-lintas-sektor-untuk-dukung-aksesi-indonesia-ke-oecd"
 },
 {
  "slug": "dividen-interim-amp-rp1-34-triliun-tapg-terima-94-93",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim AMP Rp1,34 Triliun: TAPG [Terima] 94,93%",
  "deck": "AMP, anak usaha yang 94,93% sahamnya dimiliki TAPG, membagikan dividen interim Rp1,34 triliun pada 25 November 2026; bagian TAPG diperkirakan sekitar Rp1,27 triliun.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TAPG",
   "dividen interim",
   "transaksi afiliasi",
   "AMP"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_TAPG_E019_b7f040ac-d933-426d-b880-4e80478452ba-20261126172128.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bei-minta-penjelasan-volatilitas-saham-humi-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "BEI Minta Penjelasan Volatilitas Saham HUMI: [Tak Ada] Info Material",
  "deck": "HUMI menjawab surat BEI 20 November 2026 soal volatilitas transaksi sahamnya: perseroan tidak mengetahui informasi material dan tak ada rencana aksi korporasi dalam tiga bulan ke depan.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HUMI",
   "BEI",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_HUMI_E019_17a92c4f-fed2-4387-9e6d-2d2f6cfa1afc-20261126165816.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "roti-ubah-fasilitas-kredit-bca-pbmm-naik-jadi-rp550-miliar",
  "category": "Aksi Korporasi",
  "title": "ROTI Ubah Fasilitas Kredit BCA: [PBMM] Naik Jadi Rp550 Miliar",
  "deck": "ROTI mengonversi fasilitas Time Loan BCA Rp500 miliar jadi Rp300 miliar plus Installment Loan Rp200 miliar, dan menambah PBMM Rp50 miliar jadi Rp550 miliar untuk modal kerja.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ROTI",
   "kredit",
   "BCA",
   "modal kerja"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_ROTI_E019_33c88a0a-aeb1-4e40-b846-821ba91e6c6f-20261126165508.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ntbk-tanggapi-permintaan-bursa-tak-ada-informasi-material-baru",
  "category": "Aksi Korporasi",
  "title": "NTBK Tanggapi Permintaan Bursa: [Tak Ada] Informasi Material Baru",
  "deck": "NTBK menegaskan tidak ada informasi material yang disembunyikan terkait volatilitas transaksi sahamnya, dan belum ada rencana aksi korporasi dalam tiga bulan ke depan.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NTBK",
   "Bursa Efek Indonesia",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_NTBK_E023A_4b68ceff-d14b-4dff-a713-925b771fe623-20261126164004.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mufg-dipanggil-kppu-soal-telat-lapor-akuisisi-mandala-multifinance",
  "category": "Bisnis",
  "title": "MUFG [Dipanggil] KPPU soal Telat Lapor Akuisisi Mandala Multifinance",
  "deck": "KPPU memanggil Presiden Direktur MUFG Bank sebagai terlapor dalam perkara dugaan keterlambatan notifikasi akuisisi PT Mandala Multifinance Tbk; sidang berikutnya dijadwalkan 3 Desember 2026.",
  "date": "26 November 2026",
  "image": "assets/img/warung-makan.jpg",
  "tags": [
   "KPPU",
   "MUFG",
   "Mandala Multifinance",
   "akuisisi"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-panggil-pimpinan-mufg-dalam-perkara-keterlambatan-notifikasi-akuisisi-mandala-multifinance",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "public-expose-nsss-laba-bersih-9m26-turun-9-5-jadi-rp501-3-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose NSSS: [Laba Bersih] 9M26 Turun 9,5% jadi Rp501,3 M",
  "deck": "Pendapatan NSSS naik 16,8% pada 9M26 jadi Rp1.742,6 miliar, tapi laba bersih turun 9,5% akibat kenaikan biaya pupuk dan pajak efektif yang lebih tinggi.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NSSS",
   "CPO",
   "kinerja keuangan",
   "public expose"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_NSSS_E003_c1676b59-2102-4543-b521-9a610a81717e-20261126161933.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "diva-klarifikasi-volatilitas-saham-tak-ada-informasi-material",
  "category": "Aksi Korporasi",
  "title": "DIVA Klarifikasi Volatilitas Saham: [Tak Ada] Informasi Material",
  "deck": "Merespons surat Bursa soal volatilitas transaksi efeknya, DIVA menyatakan tak ada informasi material maupun rencana pemegang saham utama mengubah kepemilikan.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DIVA",
   "UMA",
   "Bursa Efek Indonesia",
   "Keterbukaan Informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_DIVA_E023A_fa1551a5-77a9-4663-8a6d-19380d168bb5-20261126160834.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-terstruktur-zp-ke-22-penawaran-30-nov-2-des-2026",
  "category": "Aksi Korporasi",
  "title": "Waran Terstruktur ZP Ke-22: [Penawaran] 30 Nov-2 Des 2026",
  "deck": "Maybank Sekuritas (ZP) menawarkan 14 seri waran terstruktur baru pada 30 November-2 Desember 2026, dengan saham acuan mulai dari AALI hingga WIFI dan harga pelaksanaan Rp57-Rp27.975.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "waran terstruktur",
   "Maybank Sekuritas",
   "penawaran umum"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_ZP_E019_b74331c9-d0bf-480d-b527-1ef083fa871c-20261126160739.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-zp-disesuaikan-imbas-dividen-aadi-efektif-4-desember",
  "category": "Aksi Korporasi",
  "title": "Waran ZP [Disesuaikan] Imbas Dividen AADI, Efektif 4 Desember",
  "deck": "Harga pelaksanaan dan rasio konversi waran ZP atas AADI disesuaikan menyusul dividen interim AADI senilai US$500 juta, berlaku 4 Desember 2026.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "AADI",
   "waran terstruktur",
   "dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_ZP_E019_6c61c640-f8bf-4132-9845-3b4049629002-20261126160716.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-flmc-28-desember-pmthmetd-atasi-ekuitas-negatif-rp2-6-m",
  "category": "Aksi Korporasi",
  "title": "RUPSLB FLMC 28 Desember: [PMTHMETD] Atasi Ekuitas Negatif Rp2,6 M",
  "deck": "RUPSLB 28 Desember akan menentukan rencana FLMC terbitkan 78,1 juta saham baru Rp100/saham untuk investor baru, setelah ekuitas Perseroan negatif Rp2,59 miliar per Juni 2026.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FLMC",
   "PMTHMETD",
   "RUPSLB",
   "ekuitas negatif"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_FLMC_E019_44c28028-d726-4c84-a3e2-b64d201665c1-20261126160306.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ratu-komisaris-merly-ajukan-mundur-rups-putuskan-90-hari",
  "category": "Aksi Korporasi",
  "title": "RATU: Komisaris Merly Ajukan [Mundur], RUPS Putuskan 90 Hari",
  "deck": "Komisaris RATU, Merly, mengajukan pengunduran diri pada 24 November 2026. RUPS akan memutuskan permohonan itu paling lambat 90 hari ke depan.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RATU",
   "Komisaris",
   "Pengunduran Diri",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_RATU_E019_28abfa30-62a0-471f-b1ca-484ee3a687f4-20261126153943.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ltls-likuidasi-anak-usaha-lautan-jasaindo-disetujui",
  "category": "Aksi Korporasi",
  "title": "LTLS: [Likuidasi] Anak Usaha Lautan Jasaindo Disetujui",
  "deck": "Lautan Luas membubarkan anak usahanya, PT Lautan Jasaindo, yang 99,06 persen sahamnya dimiliki Perseroan; proses likuidasi masih berjalan.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LTLS",
   "Lautan Luas",
   "likuidasi",
   "anak usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_LTLS_E019_104caa90-9a45-4aa8-825c-9e7527a5082e-20261126153623.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dematerialisasi-tkim-warkat-wajib-konversi-sebelum-5-mei-2030",
  "category": "Aksi Korporasi",
  "title": "Dematerialisasi TKIM: [Warkat] Wajib Konversi Sebelum 5 Mei 2030",
  "deck": "TKIM mengumumkan pemegang saham berbentuk warkat (SKS) wajib mengonversi ke saham tanpa warkat sebelum masa dematerialisasi berakhir 5 Mei 2030, sesuai POJK No. 9/2025.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TKIM",
   "Dematerialisasi Saham",
   "POJK 9/2025",
   "Pemegang Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_TKIM_E019_cd377274-09ad-4f66-af1f-1c1f6f66563f-20261126145847.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bni-jadi-bank-mitra-resmi-imbex-2026-gelar-promo",
  "category": "Perbankan",
  "title": "BNI Jadi Bank Mitra Resmi [IMBEX] 2026, Gelar Promo",
  "deck": "BNI kembali menjadi bank mitra resmi IMBEX 2026 dan menghadirkan beragam promo transaksi lewat wondr by BNI, kartu kredit, serta kartu debit bagi pengunjung pameran.",
  "date": "26 November 2026",
  "image": "assets/img/bni-jadi-bank-mitra-resmi-imbex-2026-gelar-promo.jpg",
  "imageV": "mwxd4y9y",
  "tags": [],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480472-jadi-official-bank-partner-imbex-2026-bni-hadirkan-banyak-promo"
 },
 {
  "slug": "home-aset-hotel-goodway-batam-kembali-usai-disita-kejaksaan",
  "category": "Aksi Korporasi",
  "title": "HOME: Aset Hotel Goodway Batam [Kembali] Usai Disita Kejaksaan",
  "deck": "Kejaksaan Negeri Jakarta Timur mengembalikan tiga bidang tanah dan bangunan Hotel Goodway di Batam yang disita sejak 2021, kini kembali dikuasai penuh oleh HOME.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HOME",
   "Hotel Goodway",
   "aset sitaan",
   "Kejaksaan Agung"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_HOME_E019_88c8d00d-ffa9-4c6f-aa0f-7630b8fe45de-20261126143909.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-aadi-hd-disesuaikan-efektif-4-desember",
  "category": "Aksi Korporasi",
  "title": "Waran AADI HD Disesuaikan: [Efektif] 4 Desember",
  "deck": "KGI Sekuritas (HD) menyesuaikan harga dan rasio pelaksanaan waran terstruktur AADIHDCH7A akibat dividen tunai AADI, efektif 4 Desember 2026.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HD",
   "AADI",
   "waran terstruktur",
   "KGI Sekuritas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_HD_E019_6dc28365-5052-4c8a-ac31-48724e8a8ed2-20261126142659.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mppa-dematerialisasi-saham-warkat-wajib-dikonversi-sebelum-2030",
  "category": "Aksi Korporasi",
  "title": "MPPA: [Dematerialisasi] Saham Warkat Wajib Dikonversi Sebelum 2030",
  "deck": "MPPA mewajibkan pemegang saham berbentuk warkat (SKS) mengonversi ke saham elektronik lewat PT Sharestar Indonesia, paling lambat 6 Mei 2030.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MPPA",
   "dematerialisasi saham",
   "OJK",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_MPPA_E019_547042df-8f0f-4464-af98-afc7b9baaa18-20261126135715.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-bold-10-desember-restrukturisasi-tiga-agenda-obligasi-iii",
  "category": "Aksi Korporasi",
  "title": "RUPO BOLD 10 Desember: [Restrukturisasi] Tiga Agenda Obligasi III",
  "deck": "BUMA (BOLD) memanggil pemegang Obligasi III Tahun 2025 untuk RUPO 10 Desember 2026, membahas perpanjangan jatuh tempo pokok, perubahan bunga, dan pengesampingan rasio keuangan dua tahun buku.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "RUPO",
   "Obligasi",
   "Restrukturisasi Utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_BOLD_E019_1e84bb39-d218-4a96-91e0-346fc4880864-20261126120452.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsi-bold-10-desember-restrukturisasi-tiga-agenda-sukuk-ijarah",
  "category": "Aksi Korporasi",
  "title": "RUPSI BOLD 10 Desember: [Restrukturisasi] Tiga Agenda Sukuk Ijarah",
  "deck": "BUMA memanggil pemegang Sukuk Ijarah I untuk menyetujui perpanjangan jatuh tempo pokok, perubahan imbalan, dan pengesampingan rasio keuangan 2026-2027.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "sukuk ijarah",
   "RUPSI",
   "restrukturisasi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_BOLD_E019_a7be659d-262c-43bb-8bc5-7e5b9406822d-20261126120121.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-tunai-asgr-rp297-saham-cair-11-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Dividen Tunai ASGR Rp297/Saham, [Cair] 11 Desember 2026",
  "deck": "ASGR memperbaiki jadwal dividen tunai Rp297 per saham: cum dividen 30 November, dibayar 11 Desember 2026.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASGR",
   "dividen",
   "RUPSLB",
   "Astra Graphia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_ASGR_E019_48febe68-cfb2-4e2d-8d5a-8041318cdec5-20261126115854.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-rilis-stimulus-akhir-tahun-kejar-pertumbuhan-8-2029",
  "category": "Makroekonomi",
  "title": "Pemerintah Rilis Stimulus Akhir Tahun, Kejar Pertumbuhan [8%] 2029",
  "deck": "Pemerintah menyiapkan stimulus daya beli akhir tahun dan mendorong investasi AI serta semikonduktor demi pertumbuhan 8 persen pada 2029, usai ekonomi tumbuh 5,47 persen di triwulan III 2026.",
  "date": "26 November 2026",
  "image": "assets/img/pelabuhan-kontainer.jpg",
  "tags": [
   "pertumbuhan ekonomi",
   "stimulus akhir tahun",
   "IEU-CEPA",
   "Airlangga Hartarto"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7252/dorong-akselerasi-pertumbuhan-ekonomi-menuju-8-pemerintah-perkuat-stimulus-dan-peran-dunia-usaha",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "restrukturisasi-utang-bltz-pinjaman-bukopin-jadi-rp100-m",
  "category": "Aksi Korporasi",
  "title": "Restrukturisasi Utang BLTZ: Pinjaman Bukopin Jadi [Rp100 M]",
  "deck": "BLTZ merombak perjanjian kredit dengan KB Bukopin: saldo pinjaman turun jadi Rp100 miliar setelah pelunasan Rp20 miliar, jatuh tempo diperpanjang satu tahun ke 5 Desember 2027.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BLTZ",
   "restrukturisasi utang",
   "KB Bukopin",
   "CGV"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_BLTZ_E019_9e233eae-7d0d-472a-82be-17a6248c9b5e-20261126093238.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "restrukturisasi-utang-bltz-pinjaman-bukopin-turun-ke-rp40-m",
  "category": "Aksi Korporasi",
  "title": "Restrukturisasi Utang BLTZ: Pinjaman Bukopin [Turun] ke Rp40 M",
  "deck": "BLTZ memangkas fasilitas pinjaman Bank KB Bukopin dari Rp90 miliar menjadi Rp40 miliar setelah melunasi Rp50 miliar, sekaligus memperpanjang jatuh tempo satu tahun ke 25 November 2027.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BLTZ",
   "restrukturisasi utang",
   "KB Bukopin",
   "CGV"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_BLTZ_E019_cc7cb7ad-a22b-4569-b6be-cbbb9b78ca91-20261126090450.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "snlk-tak-ada-aksi-korporasi-di-balik-volatilitas-saham",
  "category": "Aksi Korporasi",
  "title": "SNLK: [Tak Ada] Aksi Korporasi di Balik Volatilitas Saham",
  "deck": "Menjawab permintaan penjelasan Bursa soal volatilitas saham, SNLK menyatakan tak ada informasi material, rencana aksi korporasi, atau perubahan kepemilikan dari pemegang saham utama dan pengendali.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SNLK",
   "volatilitas saham",
   "keterbukaan informasi",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_SNLK_E023A_f28e6de7-c3e9-4819-94a4-97777acfa72a-20261126090037.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-jsmr-25-november-direksi-rivan-achmad-jadi-dirut-baru",
  "category": "Aksi Korporasi",
  "title": "RUPSLB JSMR 25 November: [Direksi] Rivan Achmad Jadi Dirut Baru",
  "deck": "RUPSLB Jasa Marga pada 25 November 2026 menyetujui susunan baru Direksi dan Dewan Komisaris, dengan Rivan Achmad Purwantono sebagai Direktur Utama.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JSMR",
   "RUPSLB",
   "Direksi",
   "Jasa Marga"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261126_JSMR_E019_0b50e65d-46fb-4ce0-9fe1-cf6004ae8d79-20261126084401.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pembina-umkm-naik-kelas-raih-icc100-award-dari-bpkn",
  "category": "UMKM",
  "title": "Pembina UMKM Naik Kelas Raih [ICC100] Award dari BPKN",
  "deck": "Willy Lesmana Putra, Ketua Dewan Pembina UMKM Naik Kelas, menerima penghargaan ICC100 Award 2026 dari BPKN-RI atas perannya mendampingi pelaku usaha kecil secara hukum dan bisnis.",
  "date": "26 November 2026",
  "image": "assets/img/pembina-umkm-naik-kelas-raih-icc100-award-dari-bpkn.jpg",
  "imageV": "mwwl9f10",
  "tags": [
   "UMKM",
   "BPKN RI",
   "Kadin Indonesia",
   "Pendampingan Hukum"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480377-unggul-dalam-pendampingan-umkm-naik-kelas-terima-penghargaan-dari-bpkn-ri"
 },
 {
  "slug": "kereta-trans-kalimantan-digarap-swasta-tanpa-apbn",
  "category": "Bisnis",
  "title": "Kereta Trans-Kalimantan Digarap Swasta, Tanpa [APBN]",
  "deck": "Menhub Dudy Purwagandhi mendukung proyek kereta Trans-Kalimantan yang digarap PT Nusa Investama Utama bersama perusahaan China CREC tanpa menggunakan dana APBN.",
  "date": "25 November 2026",
  "image": "assets/img/kereta-trans-kalimantan-digarap-swasta-tanpa-apbn.jpg",
  "imageV": "mwwfzdc7",
  "tags": [
   "kereta",
   "trans-kalimantan",
   "apbn",
   "prabowo"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480369-menhub-dudy-sambut-proyek-kereta-trans-kalimantan-tanpa-apbn"
 },
 {
  "slug": "rights-issue-ii-bris-hmetd-6-8-miliar-saham-dilusi-maks-12-85",
  "category": "Aksi Korporasi",
  "title": "Rights Issue II BRIS: [HMETD] 6,8 Miliar Saham, Dilusi Maks 12,85%",
  "deck": "BSI (BRIS) akan menerbitkan sebanyak-banyaknya 6,8 miliar saham baru Seri B lewat PMHMETD II, setara 12,85% modal setelah rights issue, untuk mendanai penyaluran pembiayaan.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BRIS",
   "rights issue",
   "HMETD",
   "Bank Syariah Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_BRIS_E019_aefefa5e-5f6c-4068-a1e0-8be014dd3696-20261125225433.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "toba-rencanakan-transaksi-material-sgd555-juta-rupslb-27-november",
  "category": "Aksi Korporasi",
  "title": "TOBA Rencanakan Transaksi Material SGD555 Juta, [RUPSLB] 27 November",
  "deck": "Anak usaha TOBA di Singapura, SBTH, akan menerbitkan saham preferen dan waran sintetis senilai hingga SGD555 juta ke investor global, RUPSLB 27 November 2026.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "transaksi material",
   "RUPSLB",
   "SBTH"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_TOBA_E019_1a444f1b-5879-4b7f-881a-93d340d1cb11-20261125224429.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "delegasi-animasi-indonesia-ke-siggraph-asia-2026-malaysia",
  "category": "Industri",
  "title": "Delegasi Animasi Indonesia ke [SIGGRAPH] Asia 2026 Malaysia",
  "deck": "Kemendag memfasilitasi enam pelaku industri animasi tampil di SIGGRAPH Asia 2026 di Kuala Lumpur, 1-5 Desember, sembari menyorot ekspor jasa gim dan animasi RI yang terus tumbuh sejak 2019.",
  "date": "25 November 2026",
  "image": "assets/img/industri-tekstil.jpg",
  "tags": [
   "SIGGRAPH Asia 2026",
   "ekspor animasi",
   "industri kreatif",
   "AINAKI"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/industri-kreatif-indonesia-unjuk-karya-di-negeri-jiran-melalui-siggraph-asia-2026",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "asdm-laba-naik-13-1-meski-underwriting-negatif-rp0-8-m",
  "category": "Aksi Korporasi",
  "title": "ASDM: Laba Naik 13,1% meski [Underwriting] Negatif Rp0,8 M",
  "deck": "Laba Asuransi Dayin Mitra naik 13,1% jadi Rp15,59 miliar, tapi bisnis inti asuransinya negatif Rp0,80 miliar dan laba ditopang penuh hasil investasi.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASDM",
   "Asuransi Dayin Mitra",
   "reasuransi",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_ASDM_E023A_c3f3b8b8-3f90-4ad2-b3e5-2028f5589353-20261125220537.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "true-revisi-lk-kuartal-iii-rugi-bertambah-jadi-rp33-54-miliar",
  "category": "Aksi Korporasi",
  "title": "TRUE [Revisi] LK Kuartal III: Rugi Bertambah Jadi Rp33,54 Miliar",
  "deck": "Triniti Dinamik merevisi laporan keuangan interim, rugi neto sembilan bulan 2026 naik jadi Rp33,54 miliar, sementara dua pinjaman pemegang saham melampaui plafon.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRUE",
   "Triniti Dinamik",
   "laporan keuangan",
   "going concern"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_TRUE_E023A_128de09c-d8b3-4edb-b02f-f4c22c66d827-20261125202004.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ekonomi-ri-tumbuh-5-47-pemerintah-incar-6-di-2027",
  "category": "Makroekonomi",
  "title": "Ekonomi RI Tumbuh 5,47%, Pemerintah Incar [6%] di 2027",
  "deck": "Kemenko Perekonomian melaporkan pertumbuhan ekonomi triwulan III 2026 capai 5,47 persen, sembari memasang target 6 persen pada 2027 lewat empat strategi.",
  "date": "25 November 2026",
  "image": "assets/img/pasar-beras.jpg",
  "tags": [
   "pertumbuhan ekonomi",
   "Kemenko Perekonomian",
   "Kawasan Ekonomi Khusus",
   "target 2027"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7250/pemerintah-perkuat-komunikasi-berbasis-data-dan-optimisme-pasar-menuju-pertumbuhan-60-di-2027",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "indonesia-korea-bangun-sistem-uji-charger-ev-senilai-us-8-juta",
  "category": "Industri",
  "title": "Indonesia-Korea Bangun Sistem Uji Charger EV Senilai [US$8 Juta]",
  "deck": "Kemendag dan Korea Selatan memperkuat sistem pengujian dan sertifikasi alat pengisi daya kendaraan listrik lewat hibah US$8 juta dari KOICA untuk periode 2025-2029.",
  "date": "25 November 2026",
  "image": "assets/img/indonesia-korea-bangun-sistem-uji-charger-ev-senilai-us-8-juta.jpg",
  "imageV": "mww48pqv",
  "tags": [
   "Kendaraan Listrik",
   "Metrologi Legal",
   "Kemendag",
   "KOICA"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indonesia-korea-selatan-perkuat-kerja-sama-sistem-metrologi-legal-evse-1795601582",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "ri-korea-siapkan-aturan-tera-alat-pengisi-daya-mobil-listrik",
  "category": "Energi",
  "title": "RI-Korea Siapkan Aturan [Tera] Alat Pengisi Daya Mobil Listrik",
  "deck": "Kemendag dan Korea Selatan membangun sistem pengujian dan tera alat pengisi daya kendaraan listrik, didukung hibah US$8 juta dari KOICA untuk periode 2025-2029.",
  "date": "25 November 2026",
  "image": "assets/img/ri-korea-siapkan-aturan-tera-alat-pengisi-daya-mobil-listrik.jpg",
  "imageV": "mww48zqs",
  "tags": [
   "metrologi legal",
   "EVSE",
   "kendaraan listrik",
   "KOICA"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indonesia-korea-selatan-perkuat-kerja-sama-sistem-metrologi-legal-evse",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "pnm-raih-annual-report-award-2025-dari-knkg",
  "category": "BUMN",
  "title": "PNM Raih [Annual Report Award] 2025 dari KNKG",
  "deck": "PNM meraih Annual Report Award 2025 dari KNKG untuk kategori BUMN non-listed sektor keuangan, sebagai pengakuan atas transparansi laporan dan tata kelola perusahaan.",
  "date": "25 November 2026",
  "image": "assets/img/pnm-raih-annual-report-award-2025-dari-knkg.jpg",
  "imageV": "mww4905n",
  "tags": [
   "PNM",
   "BUMN",
   "KNKG",
   "Tata Kelola Perusahaan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480330-raih-annual-report-award-2025-pnm-konsisten-jaga-transparansi-dan-akuntabilitas"
 },
 {
  "slug": "rupslb-byan-23-november-direksi-diganti-usai-akuisisi-jhonlin",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BYAN 23 November: [Direksi] Diganti Usai Akuisisi Jhonlin",
  "deck": "Bayan Resources mengganti hampir seluruh direksi dan komisaris lewat RUPSLB 23 November 2026 setelah PT Jhonlin Baratama membeli saham perseroan, tapi pengendali tetap Dato' Low Tuck Kwong.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BYAN",
   "Bayan Resources",
   "pergantian direksi",
   "Jhonlin Baratama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_BYAN_E023A_5fcba8c1-8061-4197-8316-70502c1676bc-20261125182729.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-byan-23-nov-direksi-komisaris-diganti-total",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BYAN 23 Nov: [Direksi] & Komisaris Diganti Total",
  "deck": "RUPSLB Bayan Resources 23 November mengganti seluruh direksi dan empat dari lima komisaris. Ary Bastari jadi Direktur Utama baru, Budi Waseso pimpin Dewan Komisaris.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BYAN",
   "RUPSLB",
   "Direksi",
   "Komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_BYAN_E019_0732c568-be53-486a-827a-adebc03801b5-20261125182625.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-vtny-23-nov-direktur-utama-baru-tri-ismardiko-widyawan",
  "category": "Aksi Korporasi",
  "title": "RUPSLB VTNY 23 Nov: [Direktur Utama] Baru Tri Ismardiko Widyawan",
  "deck": "RUPSLB VTNY 23 November mengangkat Tri Ismardiko Widyawan sebagai Direktur Utama baru menggantikan Junichiro Waide, sementara Hosea Sanjaya jadi Komisaris Utama baru.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VTNY",
   "Venteny Fortuna International",
   "perubahan pengurus",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_VTNY_E036_2fbe5c56-d836-4408-aaf0-79b6aa310ba2-20261125181850.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "perubahan-anggaran-dasar-vici-wakil-direksi-jadi-2-orang",
  "category": "Aksi Korporasi",
  "title": "Perubahan Anggaran Dasar VICI: [Wakil Direksi] Jadi 2 Orang",
  "deck": "VICI mengubah anggaran dasar lewat akta 29 Oktober 2026: direksi dapat wewenang baru melepas merek atau paten, dan jumlah direksi yang mewakili perusahaan naik dari satu jadi dua orang.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VICI",
   "anggaran dasar",
   "corporate governance",
   "Victoria Care Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_VICI_E019_ac36a885-dce7-4f76-883b-8480591017a4-20261125180726.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dmmx-direktur-supardi-tan-mundur-keputusan-di-rups-terdekat",
  "category": "Aksi Korporasi",
  "title": "DMMX: Direktur Supardi Tan Mundur, [Keputusan] di RUPS Terdekat",
  "deck": "Direktur Supardi Tan mengundurkan diri pada 25 November 2026, keputusan final menunggu RUPS terdekat DMMX.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMMX",
   "pengunduran diri direksi",
   "tata kelola perusahaan",
   "Digital Mediatama Maxima"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_DMMX_E019_71cc6568-a501-427c-9b7d-7d924354836d-20261125175600.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-agrs-30-november-laba-bersih-naik-21-25",
  "category": "Aksi Korporasi",
  "title": "Public Expose AGRS 30 November: [Laba Bersih] Naik 21,25%",
  "deck": "Bank IBK Indonesia (AGRS) memaparkan laba bersih sembilan bulan 2026 naik 21,25 persen menjadi Rp194 miliar dalam materi Public Expose 30 November 2026.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AGRS",
   "Public Expose",
   "Bank IBK Indonesia",
   "Laporan Keuangan Q3 2026"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_AGRS_E003_879ebfa0-7460-48e5-b983-e834ea575e50-20261125174516.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rups-smcb-27-november-aktivasi-bisnis-dagang-bahan-konstruksi",
  "category": "Aksi Korporasi",
  "title": "RUPS SMCB 27 November: [Aktivasi] Bisnis Dagang Bahan Konstruksi",
  "deck": "SMCB minta persetujuan RUPS 27 November 2026 untuk mengaktifkan izin dagang bahan konstruksi (KBLI 46733), menyusul anak usahanya SBB dimerger ke VUB milik Semen Indonesia.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMCB",
   "RUPS",
   "KBLI 46733",
   "Semen Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_SMCB_E019_cff9ca87-0beb-4690-827d-961cc33894fc-20261125173346.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pupuk-indonesia-mulai-desain-pabrik-amurea-fakfak",
  "category": "BUMN",
  "title": "Pupuk Indonesia Mulai Desain Pabrik Amurea [Fakfak]",
  "deck": "Pupuk Indonesia menggandeng Topsoe dan Toyo Engineering merancang pabrik amonia-urea di Fakfak, Papua Barat, dengan target kapasitas 825 ribu ton amonia dan 1,15 juta ton urea per tahun.",
  "date": "25 November 2026",
  "image": "assets/img/pupuk-indonesia-mulai-desain-pabrik-amurea-fakfak.jpg",
  "imageV": "mwvyyh4o",
  "tags": [
   "Pupuk Indonesia",
   "Pupuk Kaltim",
   "Fakfak",
   "Amurea"
  ],
  "kreditFoto": "PT Pupuk Indonesia (Persero)",
  "sourceUrl": "https://www.pupuk-indonesia.com/media-info/detail/923/babak-baru-industrialisasi-indonesia-timur-pupuk-indonesia-gandeng-mitra-global-kembangkan-pabrik-amurea-fakfak",
  "sourceLabel": "PT Pupuk Indonesia (Persero)"
 },
 {
  "slug": "pupuk-indonesia-klaim-inovasi-internal-untung-rp625-miliar",
  "category": "BUMN",
  "title": "Pupuk Indonesia Klaim Inovasi Internal Untung [Rp625] Miliar",
  "deck": "Pupuk Indonesia Grup mengklaim program inovasi karyawan hasilkan nilai tambah Rp625 miliar pada 2026, dengan 33 inovasi akan direplikasi ke anak usaha lain pada 2027.",
  "date": "25 November 2026",
  "image": "assets/img/pupuk-indonesia-klaim-inovasi-internal-untung-rp625-miliar.jpg",
  "imageV": "mwvyyiid",
  "tags": [
   "Pupuk Indonesia",
   "BUMN",
   "Inovasi",
   "PIQI"
  ],
  "kreditFoto": "PT Pupuk Indonesia (Persero)",
  "sourceUrl": "https://www.pupuk-indonesia.com/media-info/detail/924/inovasi-pupuk-indonesia-grup-hasilkan-nilai-tambah-rp625-miliar-pada-tahun-2026",
  "sourceLabel": "PT Pupuk Indonesia (Persero)"
 },
 {
  "slug": "waran-terstruktur-dr-disesuaikan-usai-aadi-bagi-dividen-us-500-juta",
  "category": "Aksi Korporasi",
  "title": "Waran Terstruktur DR [Disesuaikan] usai AADI Bagi Dividen US$500 Juta",
  "deck": "RHB Sekuritas menyesuaikan rasio dan harga pelaksanaan waran terstruktur DR setelah AADI mengumumkan dividen tunai US$500 juta, efektif 25 November 2026.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "AADI",
   "waran terstruktur",
   "dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_DR_E019_8b3230da-f006-4ea3-92a8-812131261745-20261125171105.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-pantau-harga-pangan-makassar-jelang-nataru-2027",
  "category": "Bisnis",
  "title": "KPPU [Pantau] Harga Pangan Makassar Jelang Nataru 2027",
  "deck": "KPPU Makassar memantau harga cabai, bawang, beras, minyak goreng, gula, hingga daging di dua pasar tradisional menjelang Natal 2026 dan Tahun Baru 2027.",
  "date": "25 November 2026",
  "image": "assets/img/bisnis-resto.jpg",
  "tags": [
   "KPPU",
   "Harga Pangan",
   "Nataru",
   "Makassar"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-makassar-pantau-harga-pangan-jelang-nataru-2027",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "indonesia-dan-oecd-rilis-laporan-industri-semikonduktor",
  "category": "Industri",
  "title": "Indonesia dan OECD Rilis Laporan Industri [Semikonduktor]",
  "deck": "Kemenko Perekonomian dan OECD meluncurkan laporan asesmen ekosistem semikonduktor Indonesia, berisi rekomendasi kebijakan menjelang proses aksesi RI ke organisasi tersebut.",
  "date": "25 November 2026",
  "image": "assets/img/pabrik-gula.jpg",
  "tags": [
   "semikonduktor",
   "OECD",
   "industri",
   "aksesi OECD"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7249/indonesia-dan-oecd-luncurkan-laporan-penguatan-ekosistem-semikonduktor-nasional",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "xmgb-unit-beredar-susut-jadi-41-juta-redemption-hari-ketiga",
  "category": "Aksi Korporasi",
  "title": "XMGB: Unit Beredar Susut Jadi 41 Juta, [Redemption] Hari Ketiga",
  "deck": "Unit penyertaan ETF XMGB turun 4 juta jadi 41 juta pada 25 November, penyusutan harian ketiga beruntun sejak 23 November.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "XMGB",
   "ETF",
   "reksa dana",
   "obligasi pemerintah"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_XMGB_E019_325b401e-f490-4f25-9607-bce563486ff4-20261125164725.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-cmnp-30-nov-ekspansi-tol-rp74-65-triliun",
  "category": "Aksi Korporasi",
  "title": "Public Expose CMNP 30 Nov: [Ekspansi] Tol Rp74,65 Triliun",
  "deck": "Materi Public Expose Tahunan CMNP memuat rencana investasi lima proyek tol baru senilai Rp74,65 triliun hingga 2035, didanai Rp28,74 triliun ekuitas dan Rp45,92 triliun utang.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CMNP",
   "Public Expose",
   "Jalan Tol",
   "Capex"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_CMNP_E003_937635a0-b2fa-4f6f-9fe7-3f04e3b816c1-20261125163422.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-aadi-us-500-juta-cair-11-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim AADI US$500 Juta: [Cair] 11 Desember 2026",
  "deck": "AADI akan membagikan dividen tunai interim senilai US$500 juta dari laba sembilan bulan 2026, dibayar 11 Desember 2026 setelah tanggal pencatatan 7 Desember.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AADI",
   "dividen interim",
   "Adaro Andalan Indonesia",
   "dividen tunai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_AADI_E007_1f170c87-6c6f-4843-8b2f-8745130f9c4a-20261125162326.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "andi-ubo-berganti-dari-anne-patricia-sutanto-ke-erik-setiawan",
  "category": "Aksi Korporasi",
  "title": "ANDI: [UBO] Berganti dari Anne Patricia Sutanto ke Erik Setiawan",
  "deck": "Pencatatan pemilik manfaat akhir (UBO) Andira Agro beralih dari Anne Patricia Sutanto ke Ir. Erik Setiawan per 23 November 2026, tanpa dampak operasional menurut perusahaan.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ANDI",
   "UBO",
   "Pemegang Saham",
   "Andira Agro"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_ANDI_E019_e747722c-90fa-491f-8c13-9ca4b5167132-20261125161619.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-mdki-30-november-pangsa-pasar-tergerus-impor",
  "category": "Aksi Korporasi",
  "title": "Public Expose MDKI 30 November: [Pangsa Pasar] Tergerus Impor",
  "deck": "MDKI menjadwalkan Public Expose Tahunan 2026 pada 30 November di Gresik, memaparkan pendapatan yang terus menyusut sejak 2023 dan pangsa pasar domestik yang tergerus impor ke 30 persen.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDKI",
   "Public Expose",
   "Karbit",
   "Emdeki Utama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_MDKI_E003_729e0ddc-8846-4438-91bd-ea8f254c30a4-20261125154222.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-bsim-1-desember-laba-9m26-turun-14-9",
  "category": "Aksi Korporasi",
  "title": "Public Expose BSIM 1 Desember: [Laba] 9M26 Turun 14,9%",
  "deck": "Materi Public Expose Tahunan Bank Sinarmas memuat kinerja 9 bulan 2026: laba sebelum pajak turun 14,92% jadi Rp320 miliar akibat tekanan margin bunga, meski kualitas kredit membaik.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BSIM",
   "Bank Sinarmas",
   "Public Expose",
   "Laba Bank"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_BSIM_E003_0283858d-19f4-4b51-b1c4-84658eeb2c57-20261125154144.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-bbkp-30-november-rugi-rp197-miliar-di-9m26",
  "category": "Aksi Korporasi",
  "title": "Public Expose BBKP 30 November: [Rugi] Rp197 Miliar di 9M26",
  "deck": "Materi public expose BBKP untuk periode Januari-September 2026 menunjukkan rugi bersih Rp197 miliar, berbalik dari laba periode sama tahun lalu, meski pendapatan bunga bersih tumbuh 28,9 persen.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBKP",
   "KB Bank",
   "Public Expose",
   "Kinerja Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_BBKP_E003_c94a1536-cd1f-4132-8716-9b2889cf5088-20261125152749.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dmmx-direktur-niko-navea-aquino-mundur-keputusan-di-rups",
  "category": "Aksi Korporasi",
  "title": "DMMX: Direktur Niko Navea Aquino [Mundur], Keputusan di RUPS",
  "deck": "Direktur PT Digital Mediatama Maxima Tbk, Niko Navea Aquino, mengajukan pengunduran diri efektif 20 November 2026. Keputusan final menunggu RUPS terdekat.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMMX",
   "pengunduran diri direksi",
   "Digital Mediatama Maxima",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_DMMX_E019_ff0a84d3-5516-4dc1-abb4-6d76ad5795b9-20261125152615.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-smma-laba-9-bulan-rp2-33-triliun-roe-10-81",
  "category": "Aksi Korporasi",
  "title": "[Public Expose] SMMA: Laba 9 Bulan Rp2,33 Triliun, ROE 10,81%",
  "deck": "Materi Public Expose Tahunan 2026 SMMA menunjukkan laba sembilan bulan ke SMMA naik jadi Rp2,33 triliun, dengan ROE melonjak dari 2,44 persen ke 10,81 persen.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMMA",
   "Public Expose",
   "Sinar Mas Multiartha",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_SMMA_E003_cb31c214-7bd4-402c-8411-337de804ba11-20261125152515.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inet-akun-jual-29-87-saham-ke-cni-pengendali-tak-berubah",
  "category": "Aksi Korporasi",
  "title": "INET: AKUN Jual 29,87% Saham ke CNI, [Pengendali] Tak Berubah",
  "deck": "AKUN melepas 29,87 persen saham INET ke CNI senilai Rp2,01 triliun, namun status pengendali tak berubah karena selisih kepemilikan hanya 0,02 persen.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INET",
   "AKUN",
   "CNI",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_INET_E023A_573c6595-d382-40b1-8dde-94cf1599352c-20261125150546.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "telkom-brin-garap-riset-ai-satelit-dan-komputasi-kuantum",
  "category": "Teknologi",
  "title": "Telkom-BRIN Garap Riset [AI], Satelit, dan Komputasi Kuantum",
  "deck": "Telkom dan BRIN menandatangani intensi kolaborasi riset satelit, AI, dan komputasi kuantum untuk mendorong kedaulatan digital Indonesia.",
  "date": "25 November 2026",
  "image": "assets/img/telkom-brin-garap-riset-ai-satelit-dan-komputasi-kuantum.jpg",
  "imageV": "mwvyyjru",
  "tags": [
   "Telkom",
   "BRIN",
   "Kecerdasan Artifisial",
   "Satelit"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480295-telkom-brin-kolaborasi-kembangkan-ai-dan-satelit-untuk-kedaulatan-digital"
 },
 {
  "slug": "rupo-bold-9-desember-restrukturisasi-obligasi-diajukan-emiten",
  "category": "Aksi Korporasi",
  "title": "RUPO BOLD 9 Desember: [Restrukturisasi] Obligasi Diajukan Emiten",
  "deck": "BUMA mengundang pemegang Obligasi I BUMA 2023 ke RUPO 9 Desember untuk menyetujui perpanjangan jatuh tempo, perubahan bunga, dan pengesampingan rasio keuangan.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "RUPO",
   "Restrukturisasi Obligasi",
   "Obligasi I BUMA 2023"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_BOLD_E019_cc8bcc9c-4218-4f1d-bd0c-37209025920b-20261125144052.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "talf-jawab-permintaan-bursa-soal-volatilitas-saham-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "TALF Jawab Permintaan Bursa soal Volatilitas Saham: [Tak Ada] Info Material",
  "deck": "TALF menegaskan tidak ada informasi material di balik volatilitas perdagangan sahamnya, menanggapi permintaan penjelasan BEI tertanggal 24 November 2026.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TALF",
   "Tunas Alfin",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_TALF_E023A_513b6109-296c-4565-971f-2a206759b70c-20261125143026.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-opms-beli-ruko-komisaris-rp3-7-miliar",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi OPMS Rp3,7 Miliar: [Rampung] 27 November",
  "deck": "OPMS merealisasikan pembelian ruko milik Komisaris Utama Sumardi Wijaya senilai Rp3,7 miliar pada 27 November 2026, sehari dari jadwal semula, sesuai harga wajar dua penilai independen.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OPMS",
   "transaksi afiliasi",
   "Sumardi Wijaya",
   "ruko"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_OPMS_E025A_fab68654-e243-4fe0-a332-0d6c27e260a1-20261125132139.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-vast-rp1-64-per-saham-cair-21-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim VAST Rp1,64 per Saham, [Cair] 21 Desember",
  "deck": "VAST akan membagikan dividen interim Rp1,64 per saham atau total Rp5 miliar dari laba kuartal III 2026, dibayar 21 Desember 2026.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VAST",
   "dividen interim",
   "Vastland Indonesia",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_VAST_E007_9dc99495-03e6-4fa0-ab40-b39f6c3ca86d-20261125132054.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smsm-terima-dividen-rp34-125-miliar-dari-anak-usaha-pjm",
  "category": "Aksi Korporasi",
  "title": "SMSM Terima [Dividen] Rp34,125 Miliar dari Anak Usaha PJM",
  "deck": "Selamat Sempurna mencatat pendapatan dividen interim ketiga tahun buku 2026 senilai Rp34,125 miliar dari anak usahanya, PT Panata Jaya Mandiri.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMSM",
   "dividen",
   "Panata Jaya Mandiri",
   "entitas anak"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_SMSM_E019_a1a3c5d8-1ced-4320-adf4-90128515e2c7-20261125131841.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ri-uni-eropa-teken-ieu-cepa-berlaku-2027",
  "category": "Makroekonomi",
  "title": "RI-Uni Eropa Teken IEU-CEPA, Berlaku [2027]",
  "deck": "Wamenko Dradjad membekali calon duta besar dengan data ekonomi terbaru dan progres IEU-CEPA yang diteken di Brussels, menjelang berlaku Januari 2027.",
  "date": "25 November 2026",
  "image": "assets/img/pasar-tradisional-pagi.jpg",
  "tags": [
   "IEU-CEPA",
   "diplomasi ekonomi",
   "investasi",
   "pertumbuhan ekonomi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7247/wamenko-dradjad-dorong-penguatan-diplomasi-ekonomi-untuk-memperluas-peluang-kerja-sama-indonesia",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "wifi-jawab-bursa-isb-sgk-terafiliasi-transaksi-bukan-repo",
  "category": "Aksi Korporasi",
  "title": "WIFI Jawab Bursa: ISB-SGK Terafiliasi, Transaksi Bukan [Repo]",
  "deck": "Solusi Sinergi Digital menjelaskan ke BEI bahwa jual beli 1,42 miliar saham WIFI oleh ISB dan SGK pada harga sama bukan skema repo atau perjanjian beli kembali.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIFI",
   "Solusi Sinergi Digital",
   "BEI",
   "pemegang saham terafiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_WIFI_E023A_c3c227cc-0e48-4765-988e-129173ed7803-20261125110656.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "esti-jelaskan-volatilitas-saham-ke-bei-tak-ada-informasi-material",
  "category": "Aksi Korporasi",
  "title": "ESTI Jelaskan Volatilitas Saham ke BEI: [Tak Ada] Informasi Material",
  "deck": "BEI minta klarifikasi atas pergerakan harga saham ESTI; perseroan menyatakan tak ada informasi material, rencana aksi korporasi, maupun perubahan pemegang saham utama.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ESTI",
   "Ever Shine Textile",
   "UMA",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_ESTI_E023A_c268f6a0-6035-4bb4-bd4d-e807082aa664-20261125110148.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "agii-pelunasan-dana-rp63-3-miliar-untuk-obligasi-sukuk-22-des",
  "category": "Aksi Korporasi",
  "title": "AGII: [Pelunasan] Dana Rp63,3 Miliar untuk Obligasi-Sukuk 22 Des",
  "deck": "PT Samator Indo Gas Tbk (AGII) menyatakan dana sudah siap untuk melunasi obligasi dan sukuk ijarah senilai total Rp63,3 miliar yang jatuh tempo 22 Desember 2026.",
  "date": "25 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AGII",
   "obligasi",
   "sukuk ijarah",
   "pelunasan utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261125_AGII_E019_826e8413-3c82-4f15-b89e-0d86a89b2fee-20261125103605.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-syaratkan-akuisisi-schroder-oleh-manulife",
  "category": "Pasar Modal",
  "title": "KPPU [Syaratkan] Akuisisi Schroder oleh Manulife",
  "deck": "KPPU menggelar sidang penilaian menyeluruh atas pengambilalihan 99 persen saham Schroder Investment Management Indonesia oleh Manulife, setelah ditemukan potensi kenaikan biaya di pasar KPD dan Tapera.",
  "date": "25 November 2026",
  "image": "assets/img/pasar-modal.jpg",
  "tags": [
   "KPPU",
   "Manulife",
   "Schroder",
   "akuisisi"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-gelar-sidang-perdana-penilaian-menyeluruh-akuisisi-manulife-atas-schroder",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "ri-uni-eropa-teken-cepa-tarif-ekspor-turun-nol-persen",
  "category": "Global",
  "title": "RI-Uni Eropa Teken CEPA, Tarif Ekspor Turun [Nol Persen]",
  "deck": "Indonesia dan Uni Eropa resmi menandatangani I-EU CEPA pada 21 November 2026, membuka akses pasar 449 juta penduduk di 27 negara dengan sebagian besar pos tarif turun jadi nol persen mulai 2027.",
  "date": "25 November 2026",
  "image": "assets/img/ri-uni-eropa-teken-cepa-tarif-ekspor-turun-nol-persen.jpg",
  "imageV": "mwviur5q",
  "tags": [
   "I-EU CEPA",
   "Uni Eropa",
   "Ekspor",
   "Tarif Preferensi"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/i-eu-cepa-buka-pasar-449-juta-jiwa-di-uni-eropa",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "bni-pertahankan-peringkat-ketiga-di-ara-2025",
  "category": "Perbankan",
  "title": "BNI [Pertahankan] Peringkat Ketiga di ARA 2025",
  "deck": "BNI mempertahankan peringkat ketiga Annual Report Award 2025 kategori BUMN sektor keuangan berpendapatan di atas Rp18 triliun.",
  "date": "25 November 2026",
  "image": "assets/img/bni-pertahankan-peringkat-ketiga-di-ara-2025.jpg",
  "imageV": "mwviurnn",
  "tags": [
   "BNI",
   "ARA 2025",
   "tata kelola",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480232-bni-pertahankan-prestasi-raih-penghargaan-annual-report-award-2025"
 },
 {
  "slug": "plts-pertamina-di-kariangau-hemat-rp400-ribu-bulan",
  "category": "Energi",
  "title": "PLTS Pertamina di Kariangau [Hemat] Rp400 Ribu/Bulan",
  "deck": "Program solar panel Desa Energi Berdikari Pertamina di Kariangau memasuki tahun kedua, memangkas biaya listrik warga dan menambah penghasilan dari budidaya ikan serta hidroponik.",
  "date": "25 November 2026",
  "image": "assets/img/plts-pertamina-di-kariangau-hemat-rp400-ribu-bulan.jpg",
  "imageV": "mwv1l2yo",
  "tags": [
   "pertamina",
   "energi surya",
   "desa energi berdikari",
   "kariangau"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480183-lewat-energi-surya-pertamina-bantu-warga-kariangau-hemat-biaya-dan-tambah-cuan"
 },
 {
  "slug": "esdm-cek-langsung-ujung-kulon-tak-ada-tambang",
  "category": "Energi",
  "title": "ESDM Cek Langsung Ujung Kulon, [Tak] Ada Tambang",
  "deck": "Tim ESDM menyusuri Taman Nasional Ujung Kulon dengan kapal dan drone untuk mengecek kabar tambang di kawasan habitat badak jawa, dan tidak menemukan aktivitas pertambangan.",
  "date": "24 November 2026",
  "image": "assets/img/esdm-cek-langsung-ujung-kulon-tak-ada-tambang.jpg",
  "imageV": "mwuwbmwp",
  "tags": [
   "ESDM",
   "Ujung Kulon",
   "Tambang",
   "Konservasi"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/susuri-ujung-kulon-dengan-kapal-dan-drone-kementerian-esdm-pastikan-tak-ada-tambang-di-taman-nasional",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "hipmi-perkuat-kaderisasi-pengusaha-muda-lewat-bidang-okk",
  "category": "Bisnis",
  "title": "HIPMI Perkuat [Kaderisasi] Pengusaha Muda Lewat Bidang OKK",
  "deck": "Satrio Rama Widyowicaksono memimpin bidang Organisasi, Kaderisasi, dan Keanggotaan di kepengurusan HIPMI 2026-2029 untuk menata ulang regenerasi pengusaha muda.",
  "date": "24 November 2026",
  "image": "assets/img/hipmi-perkuat-kaderisasi-pengusaha-muda-lewat-bidang-okk.jpg",
  "imageV": "mwuwbnct",
  "tags": [
   "HIPMI",
   "kaderisasi",
   "pengusaha muda",
   "organisasi bisnis"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480158-hipmi-perkuat-regenerasi-pengusaha-muda-satrio-rama-pimpin-bidang-okk"
 },
 {
  "slug": "pertamina-dampingi-umk-dari-ambon-hingga-ntt",
  "category": "UMKM",
  "title": "Pertamina Dampingi UMK dari [Ambon] hingga NTT",
  "deck": "Pertamina membina pelaku usaha kecil di Ambon dan NTT lewat pelatihan pengelolaan bisnis serta membukakan akses pasar melalui pameran SMEXPO.",
  "date": "24 November 2026",
  "image": "assets/img/pertamina-dampingi-umk-dari-ambon-hingga-ntt.jpg",
  "imageV": "mwuwbnsx",
  "tags": [
   "pertamina",
   "umkm",
   "ambon",
   "ntt"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480151-memberdayakan-umk-pertamina-perkuat-bisnis-lokal-dari-ambon-hingga-ntt"
 },
 {
  "slug": "pnm-kantongi-rating-aaa-tertinggi-dari-fitch-ratings",
  "category": "BUMN",
  "title": "PNM Kantongi Rating [AAA] Tertinggi dari Fitch Ratings",
  "deck": "Fitch Ratings Indonesia memberi PNM peringkat nasional AAA(idn) dengan outlook stabil, melengkapi rating setara yang sebelumnya diberikan PEFINDO.",
  "date": "24 November 2026",
  "image": "assets/img/pnm-kantongi-rating-aaa-tertinggi-dari-fitch-ratings.jpg",
  "imageV": "mwuwbo84",
  "tags": [
   "PNM",
   "Fitch Ratings",
   "BUMN",
   "PNM Mekaar"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480142-raih-peringkat-tertinggi-fitch-rating-pnm-perkuat-pemberdayaan-nasabah"
 },
 {
  "slug": "sekjen-oecd-kunjungi-indonesia-genjot-proses-aksesi",
  "category": "Global",
  "title": "Sekjen OECD Kunjungi Indonesia, Genjot Proses [Aksesi]",
  "deck": "Sekjen OECD Mathias Cormann ke Jakarta 25-26 November, saat tinjauan teknis aksesi Indonesia sudah mencakup 25 bidang kebijakan.",
  "date": "24 November 2026",
  "image": "assets/img/sekjen-oecd-kunjungi-indonesia-genjot-proses-aksesi.jpg",
  "imageV": "mwuwbomx",
  "tags": [],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480139-percepat-aksesi-oecd-sekjen-mathias-cormann-kunjungi-indonesia"
 },
 {
  "slug": "indonesia-uni-eropa-teken-cepa-ekspor-diproyeksi-naik-30-7",
  "category": "Global",
  "title": "Indonesia-Uni Eropa Teken [CEPA], Ekspor Diproyeksi Naik 30,7%",
  "deck": "Kemendag memproyeksikan ekspor ke Uni Eropa naik hingga US$5,78 miliar per tahun setelah I-EU CEPA diteken, dengan implementasi ditargetkan mulai 1 Januari 2027.",
  "date": "24 November 2026",
  "image": "assets/img/indonesia-uni-eropa-teken-cepa-ekspor-diproyeksi-naik-30-7.jpg",
  "imageV": "mwuqxsvy",
  "tags": [
   "I-EU CEPA",
   "Ekspor",
   "Uni Eropa",
   "Kementerian Perdagangan"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/ekspor-ke-uni-eropa-diproyeksi-bertambah-usd-3-5-miliar-setahun",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "pialang-berjangka-valbury-luncurkan-asisten-ai-gpt",
  "category": "Pasar Modal",
  "title": "Pialang Berjangka Valbury Luncurkan Asisten [AI] GPT",
  "deck": "Valbury tutup roadshow nasional dengan nasabah naik 70 persen jadi 180.000 lebih dan asisten AI berbasis GPT pertama di industri berjangka Indonesia.",
  "date": "24 November 2026",
  "image": "assets/img/pialang-berjangka-valbury-luncurkan-asisten-ai-gpt.jpg",
  "imageV": "mwuwbp14",
  "tags": [
   "perdagangan berjangka",
   "Valbury",
   "Bappebti",
   "AI trading"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480136-perkuat-ekosistem-industri-perdagangan-berjangka-siap-hadapi-tantangan-2027"
 },
 {
  "slug": "public-expose-kota-2026-balik-laba-ke-rp51-7-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose KOTA 2026: [Balik Laba] ke Rp51,7 Miliar",
  "deck": "Materi public expose KOTA ungkap laba bersih Rp51,7 miliar per September 2026, membalik rugi tahun sebelumnya, sambil memaparkan investasi Rp218 miliar untuk proyek golf di Kemayoran.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KOTA",
   "Public Expose",
   "Properti",
   "Hotel"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_KOTA_E003_0fb6446a-1fb1-4655-a9d4-b68f7b5f8524-20261124200352.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bni-raih-penghargaan-transformasi-perbankan-di-usia-80-tahun",
  "category": "Perbankan",
  "title": "BNI Raih Penghargaan [Transformasi] Perbankan di Usia 80 Tahun",
  "deck": "BNI menerima penghargaan Transformasi Perbankan dari detikcom Awards 2026, bertepatan dengan usianya yang menginjak 80 tahun.",
  "date": "24 November 2026",
  "image": "assets/img/bni-raih-penghargaan-transformasi-perbankan-di-usia-80-tahun.jpg",
  "imageV": "mwuqxtaf",
  "tags": [
   "BNI",
   "transformasi digital",
   "wondr by BNI",
   "BNIdirect"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480120-80-tahun-mengabdi-bni-raih-penghargaan-transformasi-perbankan"
 },
 {
  "slug": "mdka-siapkan-dana-pelunasan-obligasi-jatuh-tempo-15-des-2026",
  "category": "Aksi Korporasi",
  "title": "MDKA Siapkan Dana [Pelunasan] Obligasi, Jatuh Tempo 15 Des 2026",
  "deck": "MDKA memastikan dana pelunasan pokok dan bunga kedua belas Obligasi IV Tahap IV 2023 Seri B sudah siap sebelum jatuh tempo 15 Desember 2026, bunga tetap 9,50% per tahun.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDKA",
   "obligasi",
   "Merdeka Copper Gold",
   "pelunasan obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_MDKA_E019_f9240f2c-782f-4bbf-83ed-8f986e2d3d25-20261124194339.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pnse-terima-dividen-interim-rp49-5-miliar-dari-anak-usaha",
  "category": "Aksi Korporasi",
  "title": "PNSE Terima [Dividen Interim] Rp49,5 Miliar dari Anak Usaha",
  "deck": "Anak usaha PNSE, PT Bali Realtindo Benoa, membagikan dividen interim Rp50 miliar untuk tahun buku 2026; bagian PNSE sebesar Rp49,5 miliar dibayar paling lambat 23 November 2026.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PNSE",
   "dividen interim",
   "Bali Realtindo Benoa",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_PNSE_E019_b8e682c1-1f39-442c-874b-9a7707f3a321-20261124194316.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "buva-lunasi-kredit-mandiri-rp420-4-miliar-dipercepat",
  "category": "Aksi Korporasi",
  "title": "BUVA Lunasi Kredit Mandiri Rp420,4 Miliar: [Dipercepat]",
  "deck": "BUVA melunasi dipercepat seluruh kredit investasi Rp420,4 miliar ke Bank Mandiri pada 20 November 2026, dibiayai dari dana rights issue II.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BUVA",
   "Bank Mandiri",
   "rights issue",
   "pelunasan kredit"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_BUVA_E019_9a42b7b4-d1e4-46d2-bb61-999a35b3b97d-20261124193733.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "telkom-raih-platinum-award-lacp-2025-untuk-laporan-tahunan",
  "category": "BUMN",
  "title": "Telkom Raih [Platinum Award] LACP 2025 untuk Laporan Tahunan",
  "deck": "Annual Report Telkom 2025 meraih Platinum Award kategori telekomunikasi dan masuk Top 100 Reports Worldwide di ajang LACP 2025 Vision Awards.",
  "date": "24 November 2026",
  "image": "assets/img/telkom-raih-platinum-award-lacp-2025-untuk-laporan-tahunan.jpg",
  "imageV": "mwuqxtpy",
  "tags": [
   "telkom",
   "telkom indonesia",
   "LACP 2025",
   "laporan tahunan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480116-telkom-kembali-raih-platinum-award-lacp-2025-untuk-annual-report"
 },
 {
  "slug": "sengketa-cmnp-bhit-kasasi-bunga-6-dan-rp50-m-ganti-rugi-ditolak",
  "category": "Aksi Korporasi",
  "title": "Sengketa CMNP-BHIT [Kasasi]: Bunga 6% dan Rp50 M Ganti Rugi Ditolak",
  "deck": "BHIT ajukan kasasi atas putusan banding yang menolak kewajiban bunga 6 persen sejak 2002 dan ganti rugi Rp50 miliar dalam perkara melawan CMNP.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BHIT",
   "CMNP",
   "Hukum",
   "Kasasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_BHIT_E019_70ed2b54-b303-456b-94d6-1e9ebbad5ed0-20261124180547.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nest-klarifikasi-uma-tak-ada-informasi-material-baru",
  "category": "Aksi Korporasi",
  "title": "NEST Klarifikasi [UMA]: Tak Ada Informasi Material Baru",
  "deck": "PT Esta Indonesia Tbk (NEST) menyatakan tidak ada fakta material baru yang memicu volatilitas sahamnya, menyusul surat permintaan penjelasan BEI tanggal 20 November 2026.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NEST",
   "UMA",
   "BEI",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_NEST_E023A_383f3b6f-9ca1-4ccb-8443-a6dcbe157330-20261124180055.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-ades-16-desember-komisaris-utama-baru-diusulkan",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ADES 16 Desember: [Komisaris Utama] Baru Diusulkan",
  "deck": "ADES mengajukan dua calon Komisaris baru untuk RUPSLB 16 Desember 2026, Julianto diusulkan naik jadi Presiden Komisaris merangkap Komisaris Independen.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADES",
   "RUPSLB",
   "Dewan Komisaris",
   "Akasha Wira International"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_ADES_E019_1afc65b0-911f-442b-a739-4a6c97101324-20261124175907.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ri-kejar-keanggotaan-oecd-sekjen-cormann-ke-jakarta",
  "category": "Global",
  "title": "RI Kejar Keanggotaan [OECD], Sekjen Cormann ke Jakarta",
  "deck": "Sekretaris Jenderal OECD Mathias Cormann berkunjung ke Jakarta 25-26 November untuk mengecek proses aksesi Indonesia yang kini memasuki pembahasan teknis di 25 bidang.",
  "date": "24 November 2026",
  "image": "assets/img/moneter-bi.jpg",
  "tags": [
   "OECD",
   "Aksesi OECD",
   "Kemenko Perekonomian",
   "Mathias Cormann"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7246/percepat-keanggotaan-penuh-oecd-sekjen-oecd-kunjungi-indonesia",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "itic-refinancing-rp146-24-miliar-ke-bca-lunasi-woori-saudara",
  "category": "Aksi Korporasi",
  "title": "ITIC Refinancing Rp146,24 Miliar ke BCA, [Lunasi] Woori Saudara",
  "deck": "ITIC teken perjanjian kredit baru Rp146,24 miliar dengan BCA, sebagian besar untuk melunasi utang ke Bank Woori Saudara dan sisanya modal kerja.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ITIC",
   "refinancing",
   "kredit bank",
   "transaksi material"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_ITIC_E019_a08beba9-9e10-493b-ae9e-2f1700cd413a-20261124173952.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "xmgb-unit-penyertaan-berkurang-4-juta-jadi-45-juta-redemption",
  "category": "Aksi Korporasi",
  "title": "XMGB: Unit Penyertaan Berkurang 4 Juta Jadi 45 Juta [Redemption]",
  "deck": "Reksa Dana Majoris Government Bonds ETF Indonesia melaporkan unit beredarnya turun dari 49 juta jadi 45 juta per 24 November 2026, hari kedua berturut-turut unitnya menyusut.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "XMGB",
   "ETF",
   "Reksa Dana Majoris Government Bonds",
   "unit penyertaan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_XMGB_E019_1976d1cd-9d6b-46f8-bf61-a8077954a673-20261124173520.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupst-rupslb-elty-gagal-kuorum-kehadiran-cuma-4-9",
  "category": "Aksi Korporasi",
  "title": "RUPSLB Ketiga ELTY 26 Oktober: [Perubahan Anggaran Dasar] Disetujui",
  "deck": "Setelah dua kali gagal kuorum, RUPSLB ketiga ELTY pada 26 Oktober 2026 memenuhi kuorum yang ditetapkan OJK dan menyetujui perubahan Pasal 3 anggaran dasar soal klasifikasi usaha.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ELTY",
   "RUPSLB",
   "Anggaran Dasar",
   "Bakrieland"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_ELTY_E013_704a75ec-f267-435c-a48f-1ca2a99594cf-20261124172446.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ihsg-ditutup-menguat-0-49-persen-ke-5-241-59",
  "category": "Pasar Modal",
  "title": "IHSG Ditutup [Menguat] 0,49 Persen ke 5.241,59",
  "deck": "IHSG naik 0,49 persen ke 5.241,59 ditopang sentimen sektor AI global, sementara MSCI menegaskan proses downgrade status pasar saham Indonesia belum berubah.",
  "date": "24 November 2026",
  "image": "assets/img/ihsg-ditutup-menguat-0-49-persen-ke-5-241-59.jpg",
  "imageV": "mwul721t",
  "tags": [
   "IHSG",
   "MSCI",
   "saham AI",
   "bursa Asia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480087-ihsg-sore-ini-ditutup-menguat-049-persen-ke-level-524159-terdorong-sektor-ai"
 },
 {
  "slug": "dividen-interim-baik-rp1-1-per-saham-cair-22-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim BAIK Rp1,1 per Saham, [Cair] 22 Desember",
  "deck": "BAIK membagikan dividen interim Rp1,24 miliar atau Rp1,1 per saham dari laba sembilan bulan 2026, dibayar 22 Desember.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BAIK",
   "dividen interim",
   "aksi korporasi",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_BAIK_E007_ab90bfb5-db27-4a97-aaf8-1fcd1351ffec-20261124172327.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kemenko-polkam-dan-telkom-garap-keamanan-kuantum",
  "category": "Teknologi",
  "title": "Kemenko Polkam dan Telkom Garap Keamanan [Kuantum]",
  "deck": "Kemenko Polkam, BSSN, Komdigi, OJK, dan lembaga lain menandatangani komitmen bersama Telkom untuk menyiapkan kriptografi tahan kuantum guna melindungi data pemerintah dan keuangan.",
  "date": "24 November 2026",
  "image": "assets/img/kemenko-polkam-dan-telkom-garap-keamanan-kuantum.jpg",
  "imageV": "mwul72fz",
  "tags": [
   "keamanan digital",
   "komputasi kuantum",
   "Telkom Indonesia",
   "BSSN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480085-kemenko-polkam-dan-telkom-perkuat-kesiapan-keamanan-digital-hadapi-era-kuantum"
 },
 {
  "slug": "post-direktur-utama-kini-m-iskandar-kunaefi-gantikan-daud-joseph",
  "category": "Aksi Korporasi",
  "title": "POST: [Direktur Utama] Kini M. Iskandar Kunaefi Gantikan Daud Joseph",
  "deck": "Pos Indonesia merombak direksi dan komisaris sepanjang 2026: Daud Joseph mundur dari Direktur Utama pada Juni, digantikan M. Iskandar Kunaefi sejak 15 Juli 2026.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POST",
   "Pos Indonesia",
   "Direksi",
   "Dewan Komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_POST_E036_811703be-ce9b-4aaa-9e29-08b2956b536c-20261124165253.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tama-ekuitas-negatif-rupslb-7-desember-agenda-divestasi-ke-pnm",
  "category": "Aksi Korporasi",
  "title": "TAMA: Ekuitas Negatif, RUPSLB 7 Desember [Agenda] Divestasi ke PNM",
  "deck": "TAMA menjelaskan ke BEI: ekuitas negatif Rp62,54 miliar, utang pemegang saham naik ke Rp142,23 miliar, RUPSLB 7 Desember putuskan divestasi Rp84,22 miliar ke PNM.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TAMA",
   "RUPSLB",
   "divestasi aset",
   "utang pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_TAMA_E023A_fb372ce7-d49b-45a5-a028-5e612bbeac96-20261124165048.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jast-klarifikasi-tak-ada-info-material-di-balik-volatilitas",
  "category": "Aksi Korporasi",
  "title": "JAST [Klarifikasi]: Tak Ada Info Material di Balik Volatilitas",
  "deck": "JAST menjawab permintaan penjelasan Bursa soal lonjakan transaksi sahamnya, menyatakan tak ada info material dan pemegang saham utama belum berencana mengubah kepemilikan.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JAST",
   "Jasnita Telekomindo",
   "UMA Bursa",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_JAST_E023A_a60f0aea-c256-46c1-b666-2949eb6aba94-20261124164913.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-ades-16-desember-stock-split-rasio-1-10-diusulkan",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ADES 16 Desember: [Stock Split] Rasio 1:10 Diusulkan",
  "deck": "Direksi ADES memanggil RUPSLB 16 Desember 2026 dengan agenda stock split 1:10 dan perubahan komisaris; saham beredar bakal naik dari 589,9 juta jadi 5,9 miliar lembar.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADES",
   "RUPSLB",
   "stock split",
   "Akasha Wira International"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_ADES_E019_69d3abf9-2745-407e-9564-bf2816952ac4-20261124164358.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-dlta-19-nov-laba-naik-5-9-ekuitas-4-7",
  "category": "Aksi Korporasi",
  "title": "[Public Expose] DLTA 19 Nov: Laba Naik 5,9%, Ekuitas -4,7%",
  "deck": "Public Expose DLTA 19 November mengungkap penjualan naik 16,6% jadi Rp564,6 miliar, laba bersih naik 5,9%, tapi ekuitas turun 4,7%.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DLTA",
   "Delta Djakarta",
   "Public Expose",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_DLTA_E003_215c890c-ddfb-45e2-a0f8-d59128795996-20261124163952.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-tolak-saksi-terlapor-i-dalam-sidang-pasar-ciparay",
  "category": "Bisnis",
  "title": "KPPU [Tolak] Saksi Terlapor I dalam Sidang Pasar Ciparay",
  "deck": "KPPU menolak saksi yang diajukan Terlapor I dalam sidang dugaan persekongkolan pemilihan mitra revitalisasi Pasar Desa Ciparay, karena dianggap tidak independen.",
  "date": "24 November 2026",
  "image": "assets/img/rumah-subsidi.jpg",
  "tags": [
   "KPPU",
   "Pasar Ciparay",
   "Persaingan Usaha",
   "Bandung"
  ],
  "sourceUrl": "https://kppu.go.id/berita/majelis-kppu-tolak-saksi-terlapor-i-dalam-sidang-perkara-beauty-contest-pasar-ciparay",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "tnca-jawab-permintaan-bursa-pengendali-tambah-investasi-saham",
  "category": "Aksi Korporasi",
  "title": "TNCA Jawab Permintaan Bursa: Pengendali [Tambah] Investasi Saham",
  "deck": "TNCA menegaskan tak ada informasi material yang disembunyikan terkait volatilitas transaksi sahamnya, tapi menyebut pemegang saham pengendali berencana menambah investasi saham di perseroan.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TNCA",
   "UMA",
   "pemegang saham pengendali",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_TNCA_E023A_2233699f-34c1-4bf8-ade6-9f2f683186a9-20261124163657.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bfin-djemi-suhenda-resmi-jadi-komisaris-independen-baru",
  "category": "Aksi Korporasi",
  "title": "BFIN: Djemi Suhenda Resmi Jadi [Komisaris Independen] Baru",
  "deck": "OJK menyetujui Djemi Suhenda sebagai Komisaris Independen BFIN, efektif menggantikan Johanes Sutrisno sesuai keputusan RUPSLB 20 Mei 2026.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BFIN",
   "komisaris independen",
   "tata kelola",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_BFIN_E019_a4f44510-b321-4add-b203-74def29f632e-20261124163257.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-kota-27-nov-right-issue-100-miliar-saham-akuisisi-rp4-4-t",
  "category": "Aksi Korporasi",
  "title": "RUPSLB KOTA 27 Nov: [Right Issue] 100 Miliar Saham, Akuisisi Rp4,4 T",
  "deck": "KOTA berencana menerbitkan maksimal 100 miliar saham baru lewat HMETD untuk membiayai akuisisi dua perusahaan senilai Rp4,4 triliun.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KOTA",
   "rights issue",
   "HMETD",
   "akuisisi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_KOTA_E0X1_e6d55a15-a708-4b4c-9d6b-4c7fe171a51e-20261124160957.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pelunasan-obligasi-inkp-23-november-rampung-rp1-04-triliun",
  "category": "Aksi Korporasi",
  "title": "Pelunasan Obligasi INKP 23 November: [Rampung] Rp1,04 Triliun",
  "deck": "INKP melunasi pokok obligasi, sukuk mudharabah, dan obligasi dolar AS senilai total sekitar Rp1,04 triliun plus US$900 ribu pada 23 November 2026.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INKP",
   "obligasi",
   "sukuk mudharabah",
   "pelunasan utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_INKP_E019_725d5f7e-06bb-45b1-b6b7-a4bd9f29b579-20261124160623.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-sage-16-desember-agenda-ubah-susunan-direksi-komisaris",
  "category": "Aksi Korporasi",
  "title": "RUPSLB SAGE 16 Desember: [Agenda] Ubah Susunan Direksi-Komisaris",
  "deck": "Direksi SAGE memanggil RUPSLB pada 16 Desember 2026 dengan agenda tunggal mengubah susunan Direksi dan Dewan Komisaris Perseroan.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SAGE",
   "RUPSLB",
   "Direksi",
   "Dewan Komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_SAGE_E002_ea4b547c-3105-4c29-8872-e088df48c96b-20261124160243.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bali-siapkan-dana-rp414-85-miliar-sukuk-jatuh-tempo-15-des-2026",
  "category": "Aksi Korporasi",
  "title": "BALI Siapkan Dana Rp414,85 Miliar, Sukuk [Jatuh Tempo] 15 Des 2026",
  "deck": "BALI menyatakan kesiapan dana Rp414,85 miliar untuk melunasi pokok Sukuk Ijarah Seri A yang jatuh tempo 15 Desember 2026.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BALI",
   "sukuk",
   "pelunasan utang",
   "obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_BALI_E019_05f19eb0-bbac-4cac-8c94-592449f1a708-20261124155644.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pkpu-adhi-24-november-sidang-pertama-klaim-0-06-ekuitas",
  "category": "Aksi Korporasi",
  "title": "PKPU ADHI 24 November: Sidang Pertama, Klaim [0,06%] Ekuitas",
  "deck": "Sidang pertama digelar 24 November setelah dua vendor ajukan PKPU senilai Rp2,1 miliar, ADHI sebut nilainya cuma 0,06 persen dari ekuitas perseroan.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "PKPU",
   "Adhi Karya",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_ADHI_E023A_9656909b-85c8-44c6-b551-6b0f0e72b8fc-20261124152029.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "totl-divestasi-saham-anak-usaha-di-lkp-rp3-85-miliar",
  "category": "Aksi Korporasi",
  "title": "TOTL [Divestasi] Saham Anak Usaha di LKP Rp3,85 Miliar",
  "deck": "Anak usaha TOTL, PT Total Persada Development, menjual seluruh 2.450 saham di PT Lestari Kirana Persada ke PT Anugrah Cahaya Solusindo senilai Rp3,85 miliar untuk fokus ke bisnis konstruksi inti.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOTL",
   "Total Bangun Persada",
   "divestasi",
   "anak usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_TOTL_E019_8905694d-7ac9-46c3-8609-1e29da9e24a2-20261124151231.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-bess-17-desember-perubahan-pasal-3-ad-ikuti-kbli-2025",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BESS 17 Desember: [Perubahan] Pasal 3 AD Ikuti KBLI 2025",
  "deck": "RUPSLB BESS dijadwalkan 17 Desember 2026 untuk menyetujui perubahan Pasal 3 Anggaran Dasar demi menyesuaikan kode klasifikasi usaha dengan KBLI 2025.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BESS",
   "RUPSLB",
   "Anggaran Dasar",
   "KBLI 2025"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_BESS_E002_8f17d499-040e-4fa4-bd9f-5150369e7053-20261124151222.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tcid-liandhajani-jadi-komisaris-independen-baru-19-november-2026",
  "category": "Aksi Korporasi",
  "title": "TCID: Liandhajani Jadi [Komisaris Independen] Baru, 19 November 2026",
  "deck": "RUPS Mandom Indonesia menyetujui Liandhajani sebagai komisaris independen baru, efektif 19 November 2026, menambah jumlah komisaris independen jadi tiga dari dua sebelumnya.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TCID",
   "Mandom Indonesia",
   "komisaris independen",
   "perubahan pengurus"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_TCID_E036_77a88aae-d248-4cbe-b07f-b46d3ba181bf-20261124150553.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bpfi-direktur-jasin-hermawan-mundur-tunggu-rupslb",
  "category": "Aksi Korporasi",
  "title": "BPFI: Direktur Jasin Hermawan [Mundur], Tunggu RUPSLB",
  "deck": "Direktur PT Woori Finance Indonesia Tbk (BPFI), Jasin Hermawan, mengajukan pengunduran diri pada 24 November 2026, efektif setelah disahkan RUPSLB.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BPFI",
   "Woori Finance Indonesia",
   "pergantian direksi",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_BPFI_E019_fb04623c-0123-4afa-a7a8-f6ec4fdce2bf-20261124145941.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "buyback-gpra-rp40-miliar-beli-maksimal-333-3-juta-saham",
  "category": "Aksi Korporasi",
  "title": "Buyback GPRA Rp40 Miliar: [Beli] Maksimal 333,3 Juta Saham",
  "deck": "GPRA berencana membeli kembali maksimal 333,33 juta saham atau 7,79% saham beredar senilai hingga Rp40 miliar, periode 23 November 2026 sampai 23 Februari 2027.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GPRA",
   "buyback saham",
   "Perdana Gapura Prima",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_GPRA_E006_bdc70493-5f8f-4a90-ad78-7fc078a35300-20261124142543.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ades-presiden-komisaris-mundur-efektif-usai-rupslb-16-des",
  "category": "Aksi Korporasi",
  "title": "ADES: Presiden Komisaris Mundur, [Efektif] Usai RUPSLB 16 Des",
  "deck": "Hanjaya Limanto mundur dari jabatan Presiden Komisaris ADES per 20 November 2026, efektif setelah disetujui RUPSLB 16 Desember 2026.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADES",
   "pengunduran diri komisaris",
   "RUPSLB",
   "tata kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_ADES_E019_fd3f6952-6af3-4509-adff-7200c6754714-20261124141948.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-fasw-27-nov-laba-9m-2026-rp230-miliar-balik-untung",
  "category": "Aksi Korporasi",
  "title": "Public Expose FASW 27 Nov: [Laba] 9M-2026 Rp230 Miliar, Balik Untung",
  "deck": "FASW menyampaikan materi Public Expose Tahunan untuk acara 27 November 2026, memuat laporan keuangan 9M-2026 yang berbalik untung dari rugi tahun lalu.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FASW",
   "Fajar Surya Wisesa",
   "Public Expose",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_FASW_E003_1a77e247-2334-4fa9-ab85-b5fdef2705c6-20261124130821.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "indonesia-inggris-jajaki-perjanjian-dagang-komprehensif",
  "category": "Global",
  "title": "Indonesia-Inggris Jajaki [Perjanjian] Dagang Komprehensif",
  "deck": "Indonesia mendorong perjanjian dagang komprehensif dengan Inggris menjelang berakhirnya fasilitas tarif preferensi UK-DCTS pada 2027.",
  "date": "24 November 2026",
  "image": "assets/img/teknologi-logistik.jpg",
  "tags": [
   "Indonesia-Inggris",
   "Perdagangan",
   "Airlangga Hartarto",
   "UK-DCTS"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7245/menko-airlangga-tegaskan-komitmen-indonesia-untuk-memperkuat-kemitraan-ekonomi-dengan-inggris",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "bursa-berjangka-komoditi-tumbuh-54-pajak-final-disiapkan",
  "category": "Pasar Modal",
  "title": "Bursa Berjangka Komoditi Tumbuh 54%, Pajak [Final] Disiapkan",
  "deck": "Transaksi bursa berjangka komoditi melonjak 54,28 persen dalam 10 bulan 2026, sementara pemerintah menyiapkan skema pajak final baru bagi industri ini.",
  "date": "24 November 2026",
  "image": "assets/img/bursa-layar.jpg",
  "tags": [
   "Bappebti",
   "PPh Final",
   "Perdagangan Berjangka Komoditi",
   "Aspebtindo"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/bappebti-perkuat-perlindungan-masyarakat-dan-dorong-penerapan-pph-final",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "fatwa-baru-akui-jual-beli-emas-digital-sah-secara-syariah",
  "category": "Bisnis",
  "title": "Fatwa Baru Akui Jual Beli Emas Digital [Sah] Secara Syariah",
  "deck": "DSN-MUI menerbitkan fatwa yang mengatur syarat jual beli emas fisik secara digital, melengkapi aturan teknis Bappebti yang sudah berlaku sejak 2025.",
  "date": "24 November 2026",
  "image": "assets/img/kemasan-produk-gudang.jpg",
  "tags": [
   "emas digital",
   "Bappebti",
   "fatwa DSN-MUI",
   "syariah"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/perdagangan-emas-fisik-secara-digital-diperbolehkan-sepanjang-penuhi-ketentuan-dan-batasan",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "komisaris-independen-brrc-mundur-per-23-november-2026",
  "category": "Aksi Korporasi",
  "title": "Komisaris Independen BRRC [Mundur] per 23 November 2026",
  "deck": "Leo Herlambang mengundurkan diri sebagai Komisaris Independen PT Raja Roti Cemerlang Tbk per 23 November 2026, perusahaan sebut tidak ada dampak material.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BRRC",
   "Komisaris Independen",
   "Tata Kelola Perusahaan",
   "Pengunduran Diri"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_BRRC_E019_906b5078-7413-4758-a238-ccaa6197e1b7-20261124123951.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-adhi-lanjut-24-november-gagal-bayar-kupon-obligasi",
  "category": "Aksi Korporasi",
  "title": "Suspensi ADHI Lanjut 24 November: [Gagal Bayar] Kupon Obligasi",
  "deck": "ADHI menunda pembayaran bunga ke-18 obligasi Seri B dan C yang jatuh tempo 24 November 2026, BEI lanjutkan suspensi saham di seluruh pasar.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "suspensi saham",
   "obligasi",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_ADHI_B007_82ce797e-9e1b-4013-a309-6a9259ba5e8a-20261124121827.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mpmf-angkat-direktur-baru-sewaka-ramadhani-c-efektif-23-nov",
  "category": "Aksi Korporasi",
  "title": "MPMF Angkat [Direktur Baru] Sewaka Ramadhani C., Efektif 23 Nov",
  "deck": "MPMF mengangkat Sewaka Ramadhani C. sebagai direktur baru untuk masa jabatan tiga tahun, efektif 23 November 2026, menambah susunan direksi menjadi empat orang.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MPMF",
   "Direksi",
   "Multifinance",
   "Keterbukaan Informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_MPMF_E019_4e06fd96-f107-454c-878d-0725ec568bb6-20261124113804.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "yoii-komisaris-independen-banua-p-sianturi-meninggal-dunia",
  "category": "Aksi Korporasi",
  "title": "YOII: Komisaris Independen Banua P Sianturi [Meninggal Dunia]",
  "deck": "Komisaris Independen YOII, Banua P Sianturi, meninggal dunia pada 24 November 2026; perseroan menyatakan tidak ada dampak operasional maupun keuangan.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "YOII",
   "Komisaris Independen",
   "Tata Kelola Perusahaan",
   "Asuransi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_YOII_E019_e7d67dca-1b16-439e-922c-88f57c6c2ff9-20261124113207.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-naik-tipis-ke-rp2-507-000-per-gram-hari-ini",
  "category": "Bisnis",
  "title": "Harga Emas Antam [Naik] Tipis ke Rp2.507.000 per Gram Hari Ini",
  "deck": "Harga emas Antam naik tipis Rp2.000 menjadi Rp2.507.000 per gram pada 24 November 2026, sementara harga buyback naik ke Rp2.150.000 per gram.",
  "date": "24 November 2026",
  "image": "assets/img/harga-emas-antam-naik-tipis-ke-rp2-507-000-per-gram-hari-ini.jpg",
  "imageV": "mwuav80n",
  "tags": [
   "emas",
   "harga emas antam",
   "antam",
   "logam mulia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480016-naik-tipis-harga-emas-antam-hari-ini-24-november-2026-jadi-rp2507000-per-gram"
 },
 {
  "slug": "obligasi-apic-tahap-i-rp1-triliun-ditawarkan-mulai-30-nov",
  "category": "Aksi Korporasi",
  "title": "Obligasi APIC Tahap I: [Rp1 Triliun] Ditawarkan Mulai 30 Nov",
  "deck": "Pacific Strategic Financial (APIC) membuka masa penawaran awal Obligasi Berkelanjutan I Tahap I senilai maksimal Rp1 triliun pada 30 November, bagian dari program senilai Rp2 triliun.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "APIC",
   "obligasi",
   "Pacific Strategic Financial",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_APIC_E019_5b2797c4-8019-42d5-a7e9-6aed9de099ed-20261124110201.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penjualan-mobil-diproyeksi-lampaui-target-850-ribu-unit",
  "category": "Industri",
  "title": "Penjualan Mobil Diproyeksi [Lampaui] Target 850 Ribu Unit",
  "deck": "GAIKINDO memproyeksikan penjualan mobil nasional 2026 melampaui target 850 ribu unit, didorong pertumbuhan penjualan domestik dua digit sepanjang Januari-Oktober.",
  "date": "24 November 2026",
  "image": "assets/img/penjualan-mobil-diproyeksi-lampaui-target-850-ribu-unit.jpg",
  "imageV": "mwu5jhat",
  "tags": [
   "otomotif",
   "GAIKINDO",
   "penjualan mobil",
   "ekspor otomotif"
  ],
  "kreditFoto": "Gabungan Industri Kendaraan Bermotor Indonesia",
  "sourceUrl": "https://www.gaikindo.or.id/permata-bank-gaikindo-auto-week-2026-kebut-penjualan-mobil-di-akhir-tahun/",
  "sourceLabel": "Gabungan Industri Kendaraan Bermotor Indonesia"
 },
 {
  "slug": "kppu-sulsel-awasi-tarif-transportasi-jelang-nataru",
  "category": "Bisnis",
  "title": "KPPU Sulsel Awasi Tarif Transportasi Jelang [Nataru]",
  "deck": "KPPU Makassar berkoordinasi dengan Dishub Sulsel dan sejumlah instansi transportasi untuk mencegah pengaturan tarif saat lonjakan permintaan Natal dan Tahun Baru.",
  "date": "24 November 2026",
  "image": "assets/img/negosiasi-dagang-meja.jpg",
  "tags": [
   "KPPU",
   "Transportasi",
   "Nataru",
   "Sulawesi Selatan"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-makassar-kawal-persaingan-sehat-di-sektor-transportasi-jelang-nataru",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "bank-bjb-juara-umum-fkijk-jabar-2026",
  "category": "Perbankan",
  "title": "bank bjb [Juara Umum] FKIJK Jabar 2026",
  "deck": "bank bjb memborong tujuh penghargaan dan menyabet gelar juara umum FOBS FKIJK Jawa Barat 2026, hasil kontingen 90 pegawai di cabang olahraga, seni, dan budaya.",
  "date": "24 November 2026",
  "image": "assets/img/bank-bjb-juara-umum-fkijk-jabar-2026.jpg",
  "imageV": "mwu5jhpp",
  "tags": [
   "bank bjb",
   "FKIJK Jabar 2026",
   "OJK Jawa Barat",
   "perbankan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/480002-borong-7-penghargaan-bank-bjb-raih-juara-umum-fkijk-jabar-2026"
 },
 {
  "slug": "suspensi-inps-dicabut-24-november-perdagangan-dibuka-lagi",
  "category": "Aksi Korporasi",
  "title": "Suspensi INPS Dicabut 24 November, [Perdagangan] Dibuka Lagi",
  "deck": "Bursa mencabut suspensi saham INPS mulai sesi I Call Auction, Selasa 24 November 2026, setelah syarat Papan Pemantauan Khusus dipenuhi.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INPS",
   "suspensi saham",
   "BEI",
   "private placement"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_INPS_B007_c039d07c-68c4-4038-a0cd-3fd2b5276b6e-20261124085932.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ppgl-negosiasi-ekspansi-usaha-dengan-dua-mitra-gagal",
  "category": "Aksi Korporasi",
  "title": "PPGL: Negosiasi Ekspansi Usaha dengan Dua Mitra [Gagal]",
  "deck": "Negosiasi pengembangan usaha PPGL dengan PT Natadana Solusi Pratama dan PT Wani Piro Rek gagal disepakati 23 November 2026, perseroan fokus kembali ke freight forwarding.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPGL",
   "freight forwarding",
   "negosiasi bisnis",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_PPGL_E019_8825634d-9280-4af1-9a7f-8b03280208a2-20261124084853.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jensen-huang-kembali-pimpin-nvidia-beri-apresiasi-ke-jajaran",
  "category": "Teknologi",
  "title": "Jensen Huang [Kembali] Pimpin Nvidia, Beri Apresiasi ke Jajaran",
  "deck": "Jensen Huang resmi kembali menjabat CEO dan Presiden Nvidia, lalu berterima kasih kepada dewan direksi, Harvey Jones, Colette Kress, karyawan, dan keluarganya.",
  "date": "24 November 2026",
  "image": "assets/img/jensen-huang-kembali-pimpin-nvidia-beri-apresiasi-ke-jajaran.jpg",
  "imageV": "mwtwy3r9",
  "tags": [
   "Nvidia",
   "Jensen Huang",
   "CEO Nvidia",
   "Pergantian Pemimpin"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479966-kembali-menjadi-ceo-nvidia-jensen-huang-berterima-kasih-kepada-orang-ini"
 },
 {
  "slug": "xmes-2-etf-danareksa-terancam-bubar-nab-di-bawah-rp10-m",
  "category": "Aksi Korporasi",
  "title": "XMES: 2 ETF Danareksa Terancam [Bubar], NAB di Bawah Rp10 M",
  "deck": "Dua ETF kelolaan Danareksa Investment Management, Mandiri ETF LQ45 dan BRI MI Gold ETF Syariah, memiliki NAB di bawah Rp10 miliar per 30 Oktober 2026, ambang wajib bubar OJK.",
  "date": "24 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "XMES",
   "Danareksa Investment Management",
   "Reksa Dana ETF",
   "NAB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261124_XMES_E023A_2f55597b-701f-43ef-ab99-23374618e35e-20261124045019.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "xmlf-nab-di-bawah-rp10-m-bubar-mengancam-jika-120-hari-bursa",
  "category": "Aksi Korporasi",
  "title": "XMLF: NAB di Bawah Rp10 M, [Bubar] Mengancam jika 120 Hari Bursa",
  "deck": "Danareksa Investment Management menjawab permintaan penjelasan Bursa: NAB ETF LQ45 dan Gold ETF Syariah di bawah Rp10 miliar per 30 Oktober 2026, berisiko wajib bubar.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "XMLF",
   "Danareksa Investment Management",
   "ETF",
   "NAB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_XMLF_E023A_31ffd676-1726-4fc4-8b31-d93b99964e47-20261123231709.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "xmsk-2-etf-grup-danareksa-im-nav-di-bawah-rp10-m-risiko-bubar",
  "category": "Aksi Korporasi",
  "title": "XMSK: 2 ETF Grup Danareksa IM NAV di Bawah Rp10 M [Risiko Bubar]",
  "deck": "Danareksa Investment Management melaporkan dua ETF di grupnya, LQ45 dan Gold ETF Syariah BRI MI, NAB-nya di bawah Rp10 miliar per akhir Oktober, berisiko dibubarkan jika berlanjut 120 hari bursa.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "XMSK",
   "Danareksa Investment Management",
   "ETF",
   "merger manajer investasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_XMSK_E023A_0246b571-a294-4762-9ebf-64f2d8950ade-20261123230554.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "xmlf-danareksa-pastikan-5-etf-lanjut-pasca-merger-direksi-berubah",
  "category": "Aksi Korporasi",
  "title": "XMLF: Danareksa Pastikan 5 ETF Lanjut Pasca Merger, [Direksi] Berubah",
  "deck": "Danareksa Investment Management menjelaskan ke Bursa bahwa penggabungan manajer investasi tidak mengganggu lima produk ETF, meski NAB dua produk masih di bawah Rp10 miliar dan susunan direksi berubah.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "XMLF",
   "ETF",
   "Danareksa Investment Management",
   "merger manajer investasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_XMLF_E023A_911a8e47-f768-4876-bc7a-10999e737f74-20261123230231.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "xdif-danareksa-im-jelaskan-merger-nab-2-etf-berisiko-bubar",
  "category": "Aksi Korporasi",
  "title": "XDIF: Danareksa IM Jelaskan Merger, [NAB] 2 ETF Berisiko Bubar",
  "deck": "Danareksa IM menjelaskan ke Bursa bahwa merger manajer investasi tak mengganggu 5 ETF yang dikelola, tapi NAB ETF LQ45 Mandiri dan Gold Syariah BRI MI sudah di bawah Rp10 miliar.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "XDIF",
   "Danareksa Investment Management",
   "ETF",
   "merger manajer investasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_XDIF_E023A_2c43571d-61db-4251-83dd-8e864a58a87f-20261123224513.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "xdes-nab-di-bawah-rp10-m-per-30-okt-risiko-bubar-jika-berlanjut",
  "category": "Aksi Korporasi",
  "title": "XDES: NAB di Bawah Rp10 M per 30 Okt, [Risiko] Bubar jika Berlanjut",
  "deck": "Manajer investasi menyatakan NAB reksa dana ETF emas syariah XDES sudah di bawah Rp10 miliar per 30 Oktober 2026, memicu risiko pembubaran wajib jika berlanjut 120 hari bursa.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "XDES",
   "ETF Emas Syariah",
   "Danareksa Investment Management",
   "NAB Reksa Dana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_XDES_E023A_566ec473-2d47-4f83-bf0f-88f0741ed305-20261123223437.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-asha-19-nov-direksi-komisaris-diangkat-kembali-5-tahun",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ASHA 19 Nov: Direksi-Komisaris [Diangkat Kembali] 5 Tahun",
  "deck": "RUPSLB ASHA menyetujui dispensasi keterlambatan dan pengangkatan kembali direksi-komisaris lama untuk 5 tahun, serta penyesuaian anggaran dasar soal klasifikasi usaha.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASHA",
   "RUPSLB",
   "pengangkatan kembali direksi",
   "anggaran dasar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_ASHA_E019_a20957d2-0eb6-47dd-a7cd-746ef52329c3-20261123213038.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-pgjo-digelar-30-desember-pemanggilan-8-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB PGJO Digelar 30 Desember, [Pemanggilan] 8 Desember",
  "deck": "PGJO menjadwalkan RUPSLB pada 30 Desember 2026, dengan pemanggilan resmi 8 Desember dan batas usul agenda pemegang saham 1 Desember 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PGJO",
   "RUPSLB",
   "Bahtera Bumi Raya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_PGJO_E001_7bc944b5-7208-4aa9-ba11-8e70540e790d-20261123201820.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dgwg-jaminan-perusahaan-rp279-m-ke-bank-mandiri-untuk-anak-usaha",
  "category": "Aksi Korporasi",
  "title": "DGWG: [Jaminan Perusahaan] Rp279 M ke Bank Mandiri untuk Anak Usaha",
  "deck": "DGWG memberi jaminan perusahaan maksimum Rp279,315 miliar ke Bank Mandiri untuk fasilitas modal kerja dua anak usahanya, DGW dan FIT, setara 25,6% dari ekuitas Perseroan.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DGWG",
   "transaksi material",
   "corporate guarantee",
   "Bank Mandiri"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_DGWG_E025B_a343e29e-34c0-4d04-a874-e5cd617e10df-20261123195725.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jaminan-perusahaan-dgwg-rp60-m-ke-bank-danamon-untuk-anak-usaha-fit",
  "category": "Aksi Korporasi",
  "title": "Jaminan Perusahaan DGWG Rp60 M ke [Bank Danamon] untuk Anak Usaha FIT",
  "deck": "DGWG memberi jaminan perusahaan hingga Rp60 miliar ke Bank Danamon untuk mendukung fasilitas modal kerja anak usahanya, PT Fertilizer Inti Technology.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DGWG",
   "jaminan perusahaan",
   "transaksi afiliasi",
   "Bank Danamon"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_DGWG_E025B_0f397381-f7fd-4aa4-a3e2-e192ecfd14d9-20261123195612.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nano-public-expose-26-november-pendapatan-430-laba-rp3-25-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose NANO 26 November: Direksi Akui [Margin] Laba Tipis",
  "deck": "Laporan hasil Public Expose 26 November: direksi NANO akui margin laba bersih masih jadi PR, sementara angka laba neto dalam sesi tanya jawab berbeda dari materi resmi sebelumnya.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NANO",
   "Public Expose",
   "Laba Bersih",
   "Margin"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_NANO_E003_5387254d-825c-4dd9-bfb2-940d69d6278f-20261123195014.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ri-uni-eropa-teken-ieu-cepa-berlaku-sementara-2027",
  "category": "Global",
  "title": "RI-Uni Eropa Teken [IEU-CEPA], Berlaku Sementara 2027",
  "deck": "Indonesia dan Uni Eropa menandatangani IEU-CEPA dan perjanjian investasi di Brussels, membuka tarif nol persen untuk 90,4 persen produk Indonesia ke pasar 450 juta penduduk Eropa.",
  "date": "23 November 2026",
  "image": "assets/img/10-merek-kuliner-ri-teken-mou-ekspansi-ke-5-negara.jpg",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "perdagangan",
   "investasi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7242/menko-airlangga-bertemu-komisioner-perdagangan-komisi-eropa-matangkan-penandatanganan-dan-implementasi-ieu-cepa",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "obligasi-mbma-tahap-vi-rampung-terbit-rp600-9-miliar",
  "category": "Aksi Korporasi",
  "title": "Obligasi MBMA Tahap VI Rampung: [Terbit] Rp600,9 Miliar",
  "deck": "Penawaran Obligasi Berkelanjutan I Tahap VI MBMA resmi ditutup dengan total Rp600,905 miliar diterbitkan dalam tiga seri berbunga 9-10,75 persen.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MBMA",
   "Obligasi",
   "Merdeka Battery Materials",
   "Pasar Modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_MBMA_E019_f28b96f8-25fe-409b-b3c1-a856e91be251-20261123193543.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dgik-realisasi-400-2-juta-saham-treasuri-dialihkan-ke-gdk",
  "category": "Aksi Korporasi",
  "title": "DGIK: [Realisasi] 400,2 Juta Saham Treasuri Dialihkan ke GDK",
  "deck": "DGIK merampungkan penjualan 400.214.500 saham treasuri kepada pengendali GDK pada 19 November 2026, menuntaskan rencana yang diumumkan 4 November.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DGIK",
   "saham treasuri",
   "Global Dinamika Kencana",
   "struktur permodalan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_DGIK_E019_d40ae391-454e-4ee5-82f4-f2c0bbb27767-20261123193206.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-toba-19-november-perubahan-kovenan-rasio-keuangan-disetujui",
  "category": "Aksi Korporasi",
  "title": "RUPO TOBA 19 November: [Perubahan] Kovenan Rasio Keuangan Disetujui",
  "deck": "RUPO pemegang obligasi TOBA menyetujui perubahan kovenan rasio keuangan dan penggunaan dana, didukung 99,79 persen suara pada 19 November 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "RUPO",
   "obligasi",
   "TBS Energi Utama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_TOBA_E019_22868d16-744c-4c91-94ac-91d65f07c03b-20261123191506.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-toba-19-november-perubahan-penggunaan-dana-disetujui",
  "category": "Aksi Korporasi",
  "title": "RUPO TOBA 19 November: [Perubahan] Penggunaan Dana Disetujui",
  "deck": "RUPO TOBA menyetujui perubahan penggunaan dana obligasi Rp125 miliar: Rp89 miliar untuk modal kerja dan Rp24,07 miliar untuk pelunasan sebagian obligasi 2023 Seri A yang jatuh tempo 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "obligasi",
   "RUPO",
   "TBS Energi Utama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_TOBA_E019_b71eeae2-ced5-43fa-ac50-b571c46ada80-20261123191233.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-toba-27-november-ebitda-naik-39-rugi-menyusut",
  "category": "Aksi Korporasi",
  "title": "Public Expose TOBA 27 November: [EBITDA] Naik 39%, Rugi Menyusut",
  "deck": "TBS Energi Utama memaparkan kinerja: pendapatan turun 10,7% menjadi US$257,3 juta, namun EBITDA disesuaikan naik 39,3% dan rugi bersih menyusut 72,3% di tengah divestasi bisnis batu bara.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "TBS Energi Utama",
   "Public Expose",
   "Kinerja Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_TOBA_E003_2c2eb5de-4220-4e3b-a7aa-386358f8513f-20261123191124.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tbig-akuisisi-edotco-indonesia-pjb-100-saham-diteken",
  "category": "Aksi Korporasi",
  "title": "TBIG Akuisisi EDOTCO Indonesia: [PJB] 100% Saham Diteken",
  "deck": "TBIG menandatangani Perjanjian Jual Beli dengan Axiata Group Berhad dan EDOTCO Group untuk mengambil alih 100% saham PT EDOTCO Infrastruktur Indonesia, 23 November 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TBIG",
   "akuisisi",
   "EDOTCO",
   "menara telekomunikasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_TBIG_E019_5e608351-6ef0-4339-89e6-67e220382136-20261123190524.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-toba-tahap-iii-19-nov-kovenan-rasio-keuangan-disetujui",
  "category": "Aksi Korporasi",
  "title": "RUPO TOBA Tahap III 19 Nov: [Kovenan Rasio Keuangan] Disetujui",
  "deck": "Pemegang obligasi TOBA Tahap III senilai Rp175 miliar menyetujui 100 persen perubahan syarat rasio keuangan dalam RUPO 19 November 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "obligasi",
   "RUPO",
   "kovenan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_TOBA_E019_ee4e0034-371b-485b-8f5b-9269efd9a0c5-20261123190325.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-i-toba-19-nov-kovenan-rasio-keuangan-disetujui-100",
  "category": "Aksi Korporasi",
  "title": "RUPO I TOBA 19 Nov: [Kovenan Rasio Keuangan] Disetujui 100%",
  "deck": "Pemegang Obligasi I TBS Energi Utama Tahun 2023 menyetujui bulat perubahan syarat rasio keuangan dalam RUPO 19 November, tanpa satu pun suara menolak.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "RUPO",
   "obligasi",
   "kovenan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_TOBA_E019_438fc7a4-e1e0-49d6-a497-4fb461814d9d-20261123185944.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-sudah-salurkan-843-ambulans-sejak-2022",
  "category": "BUMN",
  "title": "BRI Sudah Salurkan [843] Ambulans Sejak 2022",
  "deck": "BRI Peduli menyalurkan 843 ambulans ke berbagai daerah sejak 2022 dan menggelar cek kesehatan gratis untuk lebih dari 20 ribu orang, bertepatan dengan Hari Kesehatan Nasional ke-62.",
  "date": "23 November 2026",
  "image": "assets/img/bri-sudah-salurkan-843-ambulans-sejak-2022.jpg",
  "imageV": "mwt998y0",
  "tags": [
   "BRI",
   "TJSL",
   "ambulans",
   "kesehatan masyarakat"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479919-bri-peduli-salurkan-843-ambulans-dan-hadirkan-pemeriksaan-kesehatan-gratis"
 },
 {
  "slug": "netv-direktur-utama-surya-hadiwinata-mundur-rups-dalam-90-hari",
  "category": "Aksi Korporasi",
  "title": "NETV: Direktur Utama Surya Hadiwinata [Mundur], RUPS dalam 90 Hari",
  "deck": "Direktur Utama NETV Surya Hadiwinata mengundurkan diri sejak 19 November 2026; RUPS penentu pengganti digelar paling lambat 90 hari sesuai POJK 33/2014.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NETV",
   "pengunduran diri direksi",
   "direktur utama",
   "tata kelola perusahaan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_NETV_E019_d5cd3c8c-0bdb-46fe-8d95-ca7793ffd95d-20261123185912.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-meta-26-november-kepemilikan-mptis-capai-97-14",
  "category": "Aksi Korporasi",
  "title": "Public Expose META 26 November: [Kepemilikan] MPTIS Capai 97,14%",
  "deck": "Materi Public Expose Tahunan 2026 META mengungkap kepemilikan MPTIS naik ke 97,14% (99,32% termasuk treasury), sementara pemegang saham minoritas tersisa 5.685 pihak per September 2025.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "META",
   "Nusantara Infrastructure",
   "Public Expose",
   "Kepemilikan Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_META_E003_280b1409-6732-412c-93bd-fc27372a95ff-20261123183019.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "buyback-cbdk-agustus-november-beli-36-3-juta-saham-lagi",
  "category": "Aksi Korporasi",
  "title": "Buyback CBDK Agustus-November: [Beli] 36,3 Juta Saham Lagi",
  "deck": "Realisasi buyback CBDK periode 20 Agustus-19 November 2026 capai 36,3 juta saham senilai Rp117,03 miliar, naikkan capaian ke 53,48% dari rencana total.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBDK",
   "buyback saham",
   "PIK2",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_CBDK_E019_8669992b-d0ae-42fb-aad8-f3eba209a7c0-20261123182950.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "akuisisi-atap-dbs-teken-ppjb-ambil-51-saham-dari-tp",
  "category": "Aksi Korporasi",
  "title": "Akuisisi ATAP: DBS Teken [PPJB] Ambil 51% Saham dari TP",
  "deck": "DBS dan PT Trimitra Prawara menandatangani Perjanjian Pengikatan Jual Beli atas 637,5 juta saham ATAP, setara 51% modal disetor, pada 20 November 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATAP",
   "akuisisi",
   "Dana Berguna Sejahtera",
   "Trimitra Prawara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_ATAP_E019_14304a2f-a5a1-4d59-a2ab-c5f56ea1eea1-20261123180738.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-wows-2026-target-pendapatan-rp228-74-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose WOWS 2026: [Target] Pendapatan Rp228,74 Miliar",
  "deck": "Materi Public Expose Tahunan PT Ginting Jaya Energi Tbk menargetkan pendapatan Rp228,74 miliar dan laba usaha Rp13,5 miliar pada 2026, naik dari realisasi 2025.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WOWS",
   "Public Expose",
   "Ginting Jaya Energi",
   "Jasa Migas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_WOWS_E003_21fe562a-500b-4f46-839d-9883ec11bff9-20261123175908.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "okas-soal-volatilitas-saham-tak-ada-informasi-material",
  "category": "Aksi Korporasi",
  "title": "OKAS Soal Volatilitas Saham: [Tak Ada] Informasi Material",
  "deck": "Bursa Efek Indonesia meminta penjelasan OKAS soal volatilitas transaksi sahamnya. Perseroan menyatakan tidak mengetahui informasi material maupun rencana pemegang saham utama.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OKAS",
   "Ancora Indonesia Resources",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_OKAS_E023A_5e8e1c24-19c1-46d4-9b5b-8f31f0876ac4-20261123175630.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "okas-9m26-laba-bersih-pulih-jadi-us-2-5-juta-ebitda-20",
  "category": "Aksi Korporasi",
  "title": "OKAS 9M26: Laba Bersih [Pulih] jadi US$2,5 Juta, EBITDA -20%",
  "deck": "OKAS catat laba bersih US$2,5 juta pada 9M26, berbalik dari rugi, meski EBITDA turun 20 persen akibat margin tergerus.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OKAS",
   "Ancora Indonesia Resources",
   "kinerja keuangan",
   "blasting services"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_OKAS_E019_12d67962-5647-4598-bc66-72e3c535d4d2-20261123175520.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "xmgb-unit-penyertaan-berkurang-5-juta-jadi-49-juta",
  "category": "Aksi Korporasi",
  "title": "XMGB: Unit Penyertaan [Berkurang] 5 Juta Jadi 49 Juta",
  "deck": "Unit penyertaan Reksa Dana Majoris Government Bonds ETF Indonesia (XMGB) turun dari 54 juta menjadi 49 juta unit pada 23 November 2026 setelah penarikan 5 juta unit.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "XMGB",
   "ETF",
   "reksa dana",
   "obligasi pemerintah"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_XMGB_E019_e2cd0d89-ada6-42e8-8181-9e1b493a4e6d-20261123174758.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ccsi-dirikan-anak-usaha-telekomunikasi-modal-disetor-rp9-miliar",
  "category": "Aksi Korporasi",
  "title": "CCSI Dirikan [Anak Usaha] Telekomunikasi, Modal Disetor Rp9 Miliar",
  "deck": "CCSI membentuk anak usaha PT Varuna Konektivitas Digital di bidang infrastruktur telekomunikasi, modal disetor Rp9 miliar, 99,99 persen dimiliki CCSI.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CCSI",
   "anak usaha",
   "telekomunikasi",
   "korporasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_CCSI_E019_b1379a91-7f29-48c8-8c53-25acfeca7e07-20261123174620.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-lion-26-nov-revisi-penjualan-2026-turun-44-5",
  "category": "Aksi Korporasi",
  "title": "Public Expose LION 26 Nov: [Revisi] Penjualan 2026 Turun 44,5%",
  "deck": "Lion Metal Works (LION) memangkas target penjualan 2026 dari Rp468 miliar jadi Rp259,6 miliar dan kini memproyeksikan rugi tahun berjalan, bukan laba seperti target awal.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LION",
   "Lion Metal Works",
   "Public Expose",
   "Revisi Target Usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_LION_E003_5d8e38e4-4790-41a8-b976-d29be27d71d1-20261123173924.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-rupsu-wika-mundur-ke-14-16-desember-bahas-gagal-bayar",
  "category": "Aksi Korporasi",
  "title": "RUPO-RUPSU WIKA Mundur ke 14-16 Desember, Bahas [Gagal Bayar]",
  "deck": "WIKA menjadwalkan ulang rapat pemegang obligasi dan sukuk ke 14-16 Desember 2026 untuk membahas gagal bayar bunga dan bagi hasil di beberapa seri surat utang.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "obligasi",
   "sukuk mudharabah",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_WIKA_E019_59c4055c-0619-416a-86f8-e9c3800c3a6a-20261123173601.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-wika-obligasi-ii-tahap-i-ralat-mundur-ke-16-desember",
  "category": "Aksi Korporasi",
  "title": "RUPO WIKA Obligasi II Tahap I [Ralat]: Mundur ke 16 Desember",
  "deck": "WIKA mengubah jadwal RUPO pemegang Obligasi Berkelanjutan II Tahap I 2021 dari 7 menjadi 16 Desember 2026, membahas kelalaian bayar bunga dan pokok Seri B dan C.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "obligasi",
   "gagal bayar",
   "RUPO"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_WIKA_E019_60169934-ece7-4783-b7a2-de878bbcb1e0-20261123173446.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-sukuk-i-wika-15-desember-ralat-mundur-dari-9-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSU Sukuk I WIKA 15 Desember: [Ralat] Mundur dari 9 Desember",
  "deck": "RUPSU pemegang Sukuk Mudharabah WIKA Tahap I 2020 diundur dari 9 ke 15 Desember 2026, membahas kelalaian pembayaran bagi hasil seri B dan C.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "sukuk",
   "gagal bayar",
   "RUPSU"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_WIKA_E019_e1c4fbfa-b977-4829-b81c-2beea955f56b-20261123173422.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-sukuk-iii-wika-15-desember-ralat-mundur-dari-9-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSU Sukuk III WIKA 15 Desember: [Ralat] Mundur dari 9 Desember",
  "deck": "RUPSU pemegang Sukuk Mudharabah III WIKA Tahap I 2022 diundur dari 9 ke 15 Desember 2026, membahas gagal bayar bagi hasil dua periode berturut-turut di tiga seri sukuk.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "sukuk mudharabah",
   "gagal bayar",
   "RUPSU"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_WIKA_E019_5bfd8880-6e42-4e63-ae49-1b932f1b24c5-20261123173350.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-sukuk-ii-wika-14-desember-mundur-dari-8-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSU Sukuk II WIKA 14 Desember: [Mundur] dari 8 Desember",
  "deck": "RUPSU pemegang Sukuk Mudharabah Berkelanjutan II WIKA Tahap II Tahun 2022 diundur dari 8 ke 14 Desember 2026 untuk membahas gagal bayar bagi hasil di tiga seri sukuk.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "sukuk mudharabah",
   "gagal bayar",
   "RUPSU"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_WIKA_E019_fd8fbb29-ec66-4b7d-86ea-d47004b05095-20261123173247.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ijee-direktur-utama-hendrik-tee-mundur-rups-90-hari",
  "category": "Aksi Korporasi",
  "title": "IJEE: Direktur Utama Hendrik Tee [Mundur], RUPS 90 Hari",
  "deck": "Direktur Utama IJEE Hendrik Tee mengajukan pengunduran diri lewat surat 20 November 2026. Perseroan wajib memutuskannya lewat RUPS atau keputusan sirkuler dalam 90 hari.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IJEE",
   "pengunduran diri direksi",
   "RUPS",
   "tata kelola perusahaan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_IJEE_E019_7514f554-64ad-4b3f-812b-0f700aaeb132-20261123172506.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "akuisisi-atap-dana-berguna-sejahtera-umumkan-progres-negosiasi",
  "category": "Aksi Korporasi",
  "title": "[Akuisisi] ATAP: Dana Berguna Sejahtera Umumkan Progres Negosiasi",
  "deck": "PT Dana Berguna Sejahtera mengumumkan perkembangan negosiasi rencana pengambilalihan PT Trimitra Prawara Goldland Tbk (ATAP), namun rincian harga dan persentase saham belum diungkap.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATAP",
   "akuisisi",
   "Trimitra Prawara Goldland",
   "pengambilalihan saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_ATAP_E019_6a44af48-abac-406a-b4b7-84db1d856428-20261123171636.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-ades-16-desember-2026-agenda-menyusul-24-november",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ADES 16 Desember: [Stock Split] 1:10 dan Pergantian Komisaris",
  "deck": "Surat pemanggilan resmi RUPSLB ADES 24 November 2026 mengungkap agenda: pergantian susunan Dewan Komisaris dan stock split saham rasio 1:10, menjelang rapat 16 Desember 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADES",
   "RUPSLB",
   "Stock Split",
   "Dewan Komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_ADES_E001_dcc2d903-f145-4b2a-83e3-c0671cda2f10-20261123171510.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bunga-obligasi-adhi-24-november-berpotensi-tertunda",
  "category": "Aksi Korporasi",
  "title": "Bunga Obligasi ADHI 24 November: [Berpotensi Tertunda]",
  "deck": "ADHI menyatakan berpotensi menunda bunga ke-18 obligasi Rp60,82 miliar jatuh tempo 24 November 2026, setelah dua RUPO sebelumnya menolak usulan penjadwalan ulang.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "obligasi korporasi",
   "restrukturisasi utang",
   "BUMN karya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_ADHI_E019_16e78524-42bc-4004-9eef-f9379d935df3-20261123171442.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ppro-marketing-sales-rp383-miliar-lampaui-realisasi-2025",
  "category": "Aksi Korporasi",
  "title": "PPRO: Marketing Sales Rp383 Miliar [Lampaui] Realisasi 2025",
  "deck": "PPRO membukukan marketing sales Rp383 miliar hingga September 2026, melampaui realisasi sepanjang 2025, didukung divestasi lahan di Wiyung, Surabaya.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPRO",
   "PP Properti",
   "marketing sales",
   "divestasi aset"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_PPRO_E019_6c3b1425-52cc-4d5d-80aa-547c161b53e5-20261123170944.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-dalami-dugaan-persekongkolan-tender-pasar-ciparay",
  "category": "Bisnis",
  "title": "KPPU Dalami Dugaan [Persekongkolan] Tender Pasar Ciparay",
  "deck": "KPPU memeriksa saksi dari pemerintah Kabupaten Bandung terkait dugaan persekongkolan dalam pemilihan mitra revitalisasi Pasar Ciparay, menyoroti dokumen perencanaan yang tak lengkap.",
  "date": "23 November 2026",
  "image": "assets/img/kppu-dalami-dugaan-persekongkolan-tender-pasar-ciparay.jpg",
  "imageV": "mwt42caz",
  "tags": [],
  "kreditFoto": "Komisi Pengawas Persaingan Usaha",
  "sourceUrl": "https://kppu.go.id/berita/kppu-dalami-transparansi-pemilihan-mitra-revitalisasi-pasar-ciparay-soroti-dokumen-perencanaan-dan-skema-bgs",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "dematerialisasi-saham-smsm-tenggat-serahkan-sks-sebelum-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "Dematerialisasi Saham SMSM: [Tenggat] Serahkan SKS Sebelum 6 Mei 2030",
  "deck": "Selamat Sempurna meminta pemegang saham warkat menyerahkan SKS ke BAE paling lambat 6 Mei 2030 sesuai POJK 9/2025, atau sahamnya terancam jadi aset tidak diklaim.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMSM",
   "Selamat Sempurna",
   "Dematerialisasi Saham",
   "POJK 9/2025"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_SMSM_E019_91ccf1fb-568e-4d4f-a98b-f8902220dc2e-20261123170831.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "35-kesepakatan-ri-tiongkok-diteken-di-shenzhen-rp274-triliun",
  "category": "Bisnis",
  "title": "35 Kesepakatan RI-Tiongkok Diteken di Shenzhen, [Rp274 Triliun]",
  "deck": "Presiden Prabowo Subianto menyaksikan penandatanganan 35 kesepakatan bisnis Indonesia-Tiongkok di Shenzhen dengan rencana investasi US$15,76 miliar dan proyeksi 30.461 tenaga kerja.",
  "date": "23 November 2026",
  "image": "assets/img/35-kesepakatan-ri-tiongkok-diteken-di-shenzhen-rp274-triliun.jpg",
  "imageV": "mwt42dm8",
  "tags": [
   "Investasi",
   "Tiongkok",
   "BKPM",
   "Shenzhen"
  ],
  "kreditFoto": "Kementerian Investasi dan Hilirisasi/BKPM",
  "sourceUrl": "https://bkpm.go.id/id/info/siaran-pers/35-kesepakatan-bisnis-indonesia-tiongkok-diteken-di-shenzhen-rencana-investasi-tembus-rp274-triliun",
  "sourceLabel": "Kementerian Investasi dan Hilirisasi/BKPM"
 },
 {
  "slug": "esdm-pastikan-tidak-ada-izin-tambang-di-ujung-kulon",
  "category": "Energi",
  "title": "ESDM Pastikan [Tidak] Ada Izin Tambang di Ujung Kulon",
  "deck": "Menteri ESDM Bahlil Lahadalia menegaskan tidak akan ada izin pertambangan di Taman Nasional Ujung Kulon, menanggapi isu yang beredar di masyarakat.",
  "date": "23 November 2026",
  "image": "assets/img/esdm-pastikan-tidak-ada-izin-tambang-di-ujung-kulon.jpg",
  "imageV": "mwt42f74",
  "tags": [
   "Ujung Kulon",
   "ESDM",
   "Pertambangan",
   "Konservasi"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/rumah-badak-jawa-tetap-terlindungi-bahlil-pastikan-tak-ada-izin-tambang-di-ujung-kulon",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "pemerintah-rumuskan-skema-70-persen-tambang-untuk-negara",
  "category": "Energi",
  "title": "Pemerintah Rumuskan Skema [70 Persen] Tambang untuk Negara",
  "deck": "Pemerintah merumuskan skema agar 70 persen manfaat sektor tambang menjadi bagian negara, mengacu pada Pasal 33 UUD 1945 dan arahan Presiden Prabowo Subianto.",
  "date": "23 November 2026",
  "image": "assets/img/pemerintah-rumuskan-skema-70-persen-tambang-untuk-negara.jpg",
  "imageV": "mwt42gxo",
  "tags": [
   "tambang",
   "ESDM",
   "Pasal 33 UUD 1945",
   "Bahlil Lahadalia"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/hasil-tambang-untuk-sekolah-hingga-air-bersih-pemerintah-rumuskan-skema-70-persen-bagi-negara",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "bris-laba-bersih-9m2026-naik-10-jadi-rp6-13-triliun-car-turun",
  "category": "Aksi Korporasi",
  "title": "BRIS: Laba Bersih 9M2026 [Naik] 10% jadi Rp6,13 Triliun, CAR Turun",
  "deck": "Laporan keuangan interim auditan Kuartal III 2026 BRIS mencatat laba bersih Rp6,13 triliun, naik dari Rp5,57 triliun, sementara rasio kecukupan modal turun ke 20,84 persen.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BRIS",
   "Bank Syariah Indonesia",
   "laporan keuangan",
   "CAR"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/f-8cf3dc75-a89b-4d4f-9549-4284c3f65c40-1/FinancialStatement-2026-III-BRIS.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-vici-rp7-7-per-saham-cair-16-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim VICI Rp7,7 per Saham, [Cair] 16 Desember 2026",
  "deck": "VICI membagikan dividen interim Rp51,65 miliar atau Rp7,7 per saham, dibayar 16 Desember 2026, dengan batas pencatatan pemegang saham 3 Desember 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VICI",
   "dividen interim",
   "aksi korporasi",
   "Victoria Care Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_VICI_E007_67390ca1-e9fd-409b-96f2-ebce5948036f-20261123165103.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-bbca-milik-hd-disesuaikan-penyesuaian-efektif-30-november",
  "category": "Aksi Korporasi",
  "title": "Waran BBCA Milik HD Disesuaikan: [Penyesuaian] Efektif 30 November",
  "deck": "Tiga waran terstruktur BBCA yang diterbitkan KGI Sekuritas (HD) disesuaikan harga dan rasio pelaksanaannya akibat dividen tunai BBCA, efektif 30 November 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HD",
   "BBCA",
   "waran terstruktur",
   "dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_HD_E019_c91aa92f-3a35-467a-be4c-22a1ad4d937e-20261123164736.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bbtn-kuartal-iii-2026-laba-bersih-naik-22-6-jadi-rp2-82-t",
  "category": "Aksi Korporasi",
  "title": "BBTN Kuartal III 2026: Laba Bersih [Naik] 22,6% jadi Rp2,82 T",
  "deck": "Laba bersih BTN naik 22,6 persen jadi Rp2,82 triliun pada sembilan bulan pertama 2026, meski ROA, ROE, dan laba komprehensif justru menurun.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBTN",
   "Bank BTN",
   "laba kuartal III",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/f-74ee5b0f-efbb-4c3c-b615-d147aa28025d-1/FinancialStatement-2026-III-BBTN.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pefindo-pangkas-peringkat-bold-ke-idb-restrukturisasi-9-des",
  "category": "Aksi Korporasi",
  "title": "PEFINDO Pangkas Peringkat BOLD ke idB, [Restrukturisasi] 9 Des",
  "deck": "PEFINDO menurunkan peringkat BOLD dari idBBB ke idB akibat tekanan likuiditas; rapat pemegang obligasi dan sukuk digelar 9-10 Desember 2026 untuk minta persetujuan restrukturisasi utang.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "PEFINDO",
   "peringkat kredit",
   "restrukturisasi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_BOLD_E019_4610af82-ede0-4574-be18-e8748d34fb45-20261123164608.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-rupsi-post-7-desember-gagal-bayar-bunga-obligasi-dan-sukuk",
  "category": "Aksi Korporasi",
  "title": "RUPO/RUPSI POST 7 Desember: [Gagal Bayar] Bunga Obligasi dan Sukuk",
  "deck": "Pos Indonesia memanggil pemegang obligasi dan sukuknya untuk RUPO/RUPSI 7 Desember 2026, membahas gagal bayar bunga serta rencana pinjaman pemegang saham.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POST",
   "RUPO",
   "RUPSI",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_POST_E019_b2db618b-ff77-4f40-bd52-ba6067789d8c-20261123164316.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-rupsi-post-7-desember-default-3-instrumen-utang-dibahas",
  "category": "Aksi Korporasi",
  "title": "RUPO/RUPSI POST 7 Desember: [Default] 3 Instrumen Utang Dibahas",
  "deck": "Pos Indonesia memanggil pemegang obligasi 2022 dan dua tahap sukuk ijarah untuk rapat 7 Desember 2026 soal gagal bayar bunga dan permohonan pinjaman pemegang saham.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POST",
   "RUPO",
   "RUPSI",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_POST_E019_2893c538-9b0d-4b11-bb1d-73728b3b2418-20261123164304.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-rupsi-post-7-desember-standstill-dan-shl-dimintakan",
  "category": "Aksi Korporasi",
  "title": "RUPO/RUPSI POST 7 Desember: [Standstill] dan SHL Dimintakan",
  "deck": "Pos Indonesia memanggil pemegang obligasi dan sukuk ke RUPO/RUPSI 7 Desember 2026, minta persetujuan standstill dan pinjaman pemegang saham setelah gagal bayar kupon tiga instrumen utang.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POST",
   "RUPO",
   "RUPSI",
   "gagal bayar obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_POST_E019_8e934e43-d12b-49f8-860a-644166bf55ad-20261123164246.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-zp-disesuaikan-imbas-dividen-bfin-rp35-efektif-1-desember",
  "category": "Aksi Korporasi",
  "title": "Waran ZP [Disesuaikan] Imbas Dividen BFIN Rp35, Efektif 1 Desember",
  "deck": "Maybank Sekuritas menyesuaikan harga pelaksanaan dan rasio konversi waran BFINZPCM7A dan BFINZPCQ7A menyusul dividen interim BFI Finance Rp35 per saham, efektif 1 Desember 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "BFIN",
   "waran terstruktur",
   "dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_ZP_E019_1fe69d44-0b1d-436b-a798-ce63647f27a8-20261123163549.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-yelo-26-november-pendapatan-9m26-turun-41-1",
  "category": "Aksi Korporasi",
  "title": "Public Expose YELO 26 November: [Pengendali] Kurangi Saham ke 36,53%",
  "deck": "Manajemen YELO memastikan belum ada dividen karena saldo laba masih negatif Rp11,37 miliar, sementara pengendali Artalindo Semesta Nusantara mengurangi kepemilikan dari 37,40% menjadi 36,53%.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "YELO",
   "Public Expose",
   "Dividen",
   "Pengendali"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_YELO_E003_13c3d167-4dcb-4df6-a3c9-4eadfab137d1-20261123163454.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "paparan-publik-jspt-laba-bersih-9m-2026-naik-73-ke-rp399-m",
  "category": "Aksi Korporasi",
  "title": "Paparan Publik JSPT: [Laba Bersih] 9M-2026 Naik 73% ke Rp399 M",
  "deck": "Materi paparan publik tahunan JSPT yang digelar 26 November 2026 di Bali memuat kinerja keuangan Januari-September 2026 dan rencana ekspansi proyek baru.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JSPT",
   "paparan publik",
   "kinerja keuangan",
   "properti"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_JSPT_E003_32f7073c-7bb4-4bdf-850e-d63d94178e05-20261123162133.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-nobu-27-november-laba-bersih-naik-52-88-ke-rp550-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose NOBU 27 November: [Laba Bersih] Naik 52,88% ke Rp550 M",
  "deck": "Materi Public Expose Tahunan NOBU untuk acara 27 November 2026 memuat laba bersih sembilan bulan 2026 Rp550,18 miliar, naik 52,88 persen, dan aset tumbuh ke Rp44,97 triliun.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NOBU",
   "Bank Nationalnobu",
   "Public Expose",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_NOBU_E003_fe37a78d-370c-4a52-b44d-f71a4e448376-20261123160449.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kemendes-dorong-pemuda-desa-garap-melon-hidroponik",
  "category": "UMKM",
  "title": "Kemendes Dorong Pemuda Desa Garap [Melon Hidroponik]",
  "deck": "Staf ahli Kementerian Desa mendorong pemuda Probolinggo yang putus kuliah beralih ke budi daya melon hidroponik sebagai jalan ekonomi baru bagi desa.",
  "date": "23 November 2026",
  "image": "assets/img/kemendes-dorong-pemuda-desa-garap-melon-hidroponik.jpg",
  "imageV": "mwt42hbl",
  "tags": [
   "melon hidroponik",
   "Kementerian Desa",
   "ekonomi desa",
   "pertanian modern"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479897-bantu-pemuda-desa-staf-ahli-kemendes-dukung-pertanian-modern-melon-hidroponik"
 },
 {
  "slug": "dividen-final-xcis-rp0-005-per-unit-cair-18-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Final XCIS Rp0,005/Unit: [Koreksi] Cum Tunai 4 Desember",
  "deck": "Surat koreksi XCIS menambahkan tanggal cum dividen di pasar tunai, 4 Desember 2026. Jumlah dividen dan tanggal pembayaran 18 Desember tidak berubah.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "XCIS",
   "dividen",
   "DIRE",
   "koreksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_XCIS_E062_e1588538-d30c-43c1-9771-641d81b70b1f-20261123155346.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "paparan-publik-spma-26-november-laba-9-bulan-turun-7-4",
  "category": "Aksi Korporasi",
  "title": "Paparan Publik SPMA 26 November: Laba 9 Bulan [Turun] 7,4%",
  "deck": "Suparma (SPMA) gelar paparan publik 26 November 2026. Laba 9 bulan 2026 turun 7,4% jadi Rp63,4 miliar akibat rugi kurs, saham beredar melonjak 30%.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SPMA",
   "Suparma Tbk",
   "Paparan Publik",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_SPMA_E003_25b19e11-1d6d-4897-9bbe-22e014c3e418-20261123155314.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-prda-23-november-stock-split-1-5-disetujui",
  "category": "Aksi Korporasi",
  "title": "RUPSLB PRDA 23 November: [Stock Split] 1:5 Disetujui",
  "deck": "RUPSLB Prodia menyetujui stock split 1:5, menambah saham beredar dari 937,5 juta jadi 4,69 miliar lembar, efektif 18 Desember 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PRDA",
   "Stock Split",
   "RUPSLB",
   "Prodia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_PRDA_E019_4082e5d8-f271-475a-ab39-947744d8b4f1-20261123152842.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "golf-tanggapi-permintaan-bei-tak-ada-informasi-material",
  "category": "Aksi Korporasi",
  "title": "GOLF Tanggapi Permintaan BEI: [Tak Ada] Informasi Material",
  "deck": "BEI meminta penjelasan GOLF atas volatilitas transaksi sahamnya; perseroan menyatakan tidak ada informasi material tersembunyi dan belum ada rencana aksi korporasi dalam tiga bulan ke depan.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GOLF",
   "Volatilitas Saham",
   "BEI",
   "Intra GolfLink Resorts"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_GOLF_E023A_18ce1e4d-574a-4559-8969-4dfa2f01bb97-20261123151035.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bvic-chemical-asia-jual-283-18-juta-saham-suara-jadi-7-26",
  "category": "Aksi Korporasi",
  "title": "BVIC: Chemical Asia [Jual] 283,18 Juta Saham, Suara Jadi 7,26%",
  "deck": "Chemical Asia Corporation, direktur asing Bank Victoria International, melepas 283,18 juta saham pada 20 November 2026, hak suaranya turun dari 8,80% menjadi 7,26%.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BVIC",
   "Bank Victoria",
   "kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-23112026-8851-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pola-kmi-cioud-indonesia-tambah-124-55-juta-saham-suara-5-66",
  "category": "Aksi Korporasi",
  "title": "POLA: KMI Cioud Indonesia [Tambah] 124,55 Juta Saham, Suara 5,66%",
  "deck": "KMI Cioud Indonesia menambah kepemilikan di POLA lewat transaksi repurchase agreement, dari 1,94% jadi 5,66% hak suara, usai membeli 125 juta saham seharga Rp80 per saham pada 21 Oktober 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POLA",
   "laporan kepemilikan",
   "hak suara",
   "repurchase agreement"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-23112026-9041-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-mgro-26-november-laba-bersih-naik-184-42",
  "category": "Aksi Korporasi",
  "title": "Public Expose MGRO 26 November: [Laba Bersih] Naik 184,42%",
  "deck": "MGRO menggelar Public Expose tahunan secara daring pada 26 November 2026, memaparkan laba bersih Rp45,66 miliar hingga September 2026, berbalik dari rugi Rp54,09 miliar setahun sebelumnya.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MGRO",
   "Public Expose",
   "kelapa sawit",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_MGRO_E003_c7bf6b03-ee0a-4194-9b62-c011f15043b7-20261123145016.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-east-15-desember-pemanggilan-resmi-dps-20-november",
  "category": "Aksi Korporasi",
  "title": "RUPSLB EAST 15 Desember: [Dividen Interim] Jadi Mata Acara",
  "deck": "Pemanggilan resmi RUPSLB Eastparc Hotel mengungkap agendanya: persetujuan pembagian dividen interim tahun buku 2026, rapat digelar 15 Desember 2026.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EAST",
   "RUPSLB",
   "Dividen Interim",
   "Eastparc Hotel"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_EAST_E001_7143e533-c8ff-4d6b-8eb6-7a4e20e4ece0-20261123144237.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dprd-sulsel-minta-maxim-hentikan-program-fokus-berbayar",
  "category": "Ketenagakerjaan",
  "title": "DPRD Sulsel Minta Maxim Hentikan Program [Fokus] Berbayar",
  "deck": "Komisi D DPRD Sulsel keluarkan lima rekomendasi untuk Maxim, termasuk setop program Fokus berbayar dan serahkan dokumen kemitraan ke KPPU, usai RDP soal BPJS pengemudi.",
  "date": "23 November 2026",
  "image": "assets/img/bursa-kerja.jpg",
  "tags": [
   "KPPU",
   "Maxim",
   "mitra pengemudi",
   "BPJS Ketenagakerjaan"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-makassar-dalami-isu-kemitraan-maxim-dan-pengemudi-online",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "kppu-soroti-usulan-moratorium-pbm-baru-di-tanjung-perak",
  "category": "Industri",
  "title": "KPPU [Soroti] Usulan Moratorium PBM Baru di Tanjung Perak",
  "deck": "KPPU Surabaya mendalami usulan moratorium penerimaan perusahaan bongkar muat baru di Jawa Timur, sembari mengingatkan bahwa pembatasan pasar berisiko mengurangi persaingan usaha.",
  "date": "23 November 2026",
  "image": "assets/img/gudang-bahan-baku.jpg",
  "tags": [
   "KPPU",
   "APBMI",
   "Tanjung Perak",
   "bongkar muat"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-surabaya-cermati-usulan-moratorium-pbm-baru-di-jawa-timur",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "ri-uni-eropa-tandatangani-cepa-setelah-10-tahun-berunding",
  "category": "Global",
  "title": "RI-Uni Eropa [Tandatangani] CEPA Setelah 10 Tahun Berunding",
  "deck": "Indonesia dan Uni Eropa resmi menandatangani perjanjian dagang I-EU CEPA di Brussels, membuka tarif nol persen untuk 90,4 persen pos tarif ekspor Indonesia ke Eropa.",
  "date": "23 November 2026",
  "image": "assets/img/ri-uni-eropa-tandatangani-cepa-setelah-10-tahun-berunding.jpg",
  "imageV": "mwsyps43",
  "tags": [
   "I-EU CEPA",
   "Uni Eropa",
   "Kementerian Perdagangan",
   "ekspor"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/i-eu-cepa-ditandatangani-mendag-busan-optimistis-pasar-uni-eropa-makin-terbuka",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "ppre-kontrak-baru-rp1-7-triliun-hingga-triwulan-iii-2026",
  "category": "Aksi Korporasi",
  "title": "PPRE Kontrak Baru [Rp1,7 Triliun] hingga Triwulan III 2026",
  "deck": "Kontrak baru konsolidasian PPRE mencapai Rp1,7 triliun hingga triwulan III 2026, sementara pendapatan naik 20,1 persen menjadi Rp3,33 triliun.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPRE",
   "kontrak baru",
   "pendapatan",
   "konstruksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_PPRE_E019_dafc5a63-e571-4aec-bb0a-ec699f6482b7-20261123141618.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-asjt-16-desember-2026-e-proxy-via-easy-ksei",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ASJT 16 Desember: [Agenda] Ubah AD dan Pengurus",
  "deck": "Pemanggilan resmi RUPSLB ASJT 16 Desember 2026 membuka agendanya: perubahan anggaran dasar menyesuaikan klasifikasi usaha dan pergantian susunan direksi-komisaris.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASJT",
   "RUPSLB",
   "Perubahan Anggaran Dasar",
   "Pergantian Pengurus"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_ASJT_E001_529aa6f8-68a2-4b3a-a0da-29d82a517d0c-20261123132807.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kkp-targetkan-40-000-kolam-budi-daya-ikan-hingga-2029",
  "category": "Industri",
  "title": "KKP Targetkan [40.000] Kolam Budi Daya Ikan hingga 2029",
  "deck": "KKP membangun 1.500 kolam budi daya ikan tematik tahun ini menuju target 40.000 lokasi pada 2029, dengan progres di Pekalongan baru 36,99 persen.",
  "date": "23 November 2026",
  "image": "assets/img/kkp-targetkan-40-000-kolam-budi-daya-ikan-hingga-2029.jpg",
  "imageV": "mwss64nl",
  "tags": [
   "KKP",
   "budi daya ikan",
   "ketahanan pangan",
   "lapangan kerja"
  ],
  "kreditFoto": "Kementerian Kelautan dan Perikanan",
  "sourceUrl": "https://kkp.go.id/news/news-detail/program-budi-daya-tematik-hadirkan-lapangan-kerja-hingga-jaga-ketahanan-pangan-7plw.html",
  "sourceLabel": "Kementerian Kelautan dan Perikanan"
 },
 {
  "slug": "uang-beredar-ri-tumbuh-9-3-persen-pada-oktober-2026",
  "category": "Moneter",
  "title": "Uang Beredar RI [Tumbuh] 9,3 Persen pada Oktober 2026",
  "deck": "Bank Indonesia mencatat uang beredar luas (M2) tumbuh 9,3 persen secara tahunan pada Oktober 2026, naik dari 8,5 persen bulan sebelumnya, mencapai Rp10.698,0 triliun.",
  "date": "23 November 2026",
  "image": "assets/img/konpers-bank.jpg",
  "tags": [
   "uang beredar",
   "M2",
   "Bank Indonesia",
   "likuiditas"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2825626.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "hrum-bara-sejahtera-abadi-borong-6-76-miliar-saham-suara-50-09",
  "category": "Aksi Korporasi",
  "title": "HRUM: Karunia Bara Perkasa Jual 6,76 Miliar Saham, Suara ke 29,79%",
  "deck": "Karunia Bara Perkasa menjual 6,76 miliar saham HRUM pada 19 November 2026 seharga Rp660, jumlah dan tanggal yang sama dengan pembelian Bara Sejahtera Abadi, hak suaranya turun dari 79,79% ke 29,79%.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HRUM",
   "Harum Energy",
   "Karunia Bara Perkasa",
   "Bara Sejahtera Abadi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-23112026-4089-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "gmfi-direksi-tri-hartono-tambah-500-000-saham-suara-0-00",
  "category": "Aksi Korporasi",
  "title": "GMFI: Direksi Tri Hartono [Tambah] 500.000 Saham, Suara 0,00%",
  "deck": "Direksi GMFI Tri Hartono membeli 500.000 saham di harga Rp39 per saham, menambah kepemilikannya dari 1,5 juta jadi 2 juta lembar untuk portofolio pribadi.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GMFI",
   "laporan kepemilikan",
   "direksi",
   "saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-23112026-3796-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "infomedia-luncurkan-ai-learning-ecosystem-untuk-kampus",
  "category": "Teknologi",
  "title": "Infomedia Luncurkan [AI] Learning Ecosystem untuk Kampus",
  "deck": "Anak usaha Telkom Indonesia ini memperkenalkan sistem AI tiga tingkat untuk kelas, kampus, dan evaluasi pendidikan tinggi secara nasional.",
  "date": "23 November 2026",
  "image": "assets/img/infomedia-luncurkan-ai-learning-ecosystem-untuk-kampus.jpg",
  "imageV": "mwss65mq",
  "tags": [
   "Infomedia",
   "Telkom Indonesia",
   "AI",
   "Pendidikan Tinggi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479855-infomedia-hadirkan-ai-learning-ecosystem-untuk-pendidikan-tinggi"
 },
 {
  "slug": "transaksi-material-enrg-beli-saham-preferen-highpeak-us-200-juta",
  "category": "Aksi Korporasi",
  "title": "Transaksi Material ENRG: [Beli] Saham Preferen HighPeak US$200 Juta",
  "deck": "THP, anak usaha ENRG, membeli 200.000 saham preferen konversi HighPeak Energy senilai US$200 juta, transaksi material tanpa perlu persetujuan RUPS.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ENRG",
   "Transaksi Material",
   "HighPeak Energy",
   "Investasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_ENRG_E019_34ea6a11-85b1-4943-97e8-31b6d35b0811-20261123110341.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "enrg-rampungkan-investasi-us-200-juta-di-highpeak-energy-as",
  "category": "Aksi Korporasi",
  "title": "ENRG [Rampungkan] Investasi US$200 Juta di HighPeak Energy AS",
  "deck": "EMP melalui anak usahanya merampungkan investasi US$200 juta di HighPeak Energy AS, menambah eksposur cadangan migas sekitar 47 juta barel setara minyak.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ENRG",
   "HighPeak Energy",
   "investasi migas",
   "ekspansi luar negeri"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_ENRG_E019_84f2fcb0-71b8-4e31-9f96-9ad1e60fc596-20261123110123.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nick-indovest-central-jual-103-6-juta-saham-hak-suara-jadi-38",
  "category": "Aksi Korporasi",
  "title": "NICK: Indovest Central [Jual] 103,6 Juta Saham, Hak Suara Jadi 38%",
  "deck": "Indovest Central menjual 103,6 juta saham NICK pada 19-20 November 2026, memangkas hak suaranya dari 53,92% menjadi 38%, melepas status mayoritas.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NICK",
   "Charnic Capital",
   "kepemilikan saham",
   "Indovest Central"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-23112026-8762-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jast-uob-kay-hian-jual-38-juta-saham-hak-suara-jadi-3-85",
  "category": "Aksi Korporasi",
  "title": "JAST: UOB Kay Hian Jual 38 Juta Saham, [Hak Suara] Jadi 3,85%",
  "deck": "UOB Kay Hian Pte Ltd melepas 38 juta saham JAST, kepemilikan turun dari 4,08% menjadi 3,85% hak suara.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JAST",
   "Jasnita Telekomindo",
   "kepemilikan saham",
   "UOB Kay Hian"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-23112026-3416-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "emtk-komisaris-independen-marianna-sutadi-meninggal-dunia",
  "category": "Aksi Korporasi",
  "title": "EMTK: Komisaris Independen Marianna Sutadi [Meninggal Dunia]",
  "deck": "Marianna Sutadi, Komisaris Independen Elang Mahkota Teknologi (EMTK), wafat 20 November 2026. Perseroan sebut susunan direksi-komisaris masih sesuai aturan OJK.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EMTK",
   "Komisaris Independen",
   "Tata Kelola Perusahaan",
   "Elang Mahkota Teknologi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_EMTK_E019_ffce93cb-51cd-4709-bbcd-086e5b2ec21d-20261123103317.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-btpn-23-november-delisting-perdagangan-dihentikan",
  "category": "Aksi Korporasi",
  "title": "Suspensi BTPN 23 November: [Delisting] Perdagangan Dihentikan",
  "deck": "BEI menghentikan sementara perdagangan saham BTPN di seluruh pasar sejak sesi pra-pembukaan Senin, 23 November 2026, menyusul rencana go private dan delisting sukarela bank itu.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BTPN",
   "suspensi",
   "go private",
   "delisting"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_BTPN_B007_1e94fc58-e061-4c2e-9827-c81eb80e948e-20261123091645.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inco-direksi-abu-ashar-tambah-300-000-saham-hak-suara-0-00",
  "category": "Aksi Korporasi",
  "title": "INCO: Direksi Abu Ashar [Tambah] 300.000 Saham, Hak Suara 0,00%",
  "deck": "Direksi INCO Abu Ashar membeli 300.000 saham tidak langsung pada 19 November 2026, kepemilikannya naik jadi 322.000 lembar, hak suara tetap 0,00%.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INCO",
   "Vale Indonesia",
   "kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-23112026-1310-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penjualan-mobil-nasional-naik-19-7-persen-hingga-oktober",
  "category": "Industri",
  "title": "Penjualan Mobil Nasional [Naik] 19,7 Persen hingga Oktober",
  "deck": "Penjualan mobil dari pabrik ke diler tembus 760.476 unit sepanjang Januari-Oktober 2026, naik 19,7 persen dari tahun sebelumnya, menurut data GAIKINDO.",
  "date": "23 November 2026",
  "image": "assets/img/penjualan-mobil-nasional-naik-19-7-persen-hingga-oktober.jpg",
  "imageV": "mwslqbru",
  "tags": [
   "GAIKINDO",
   "Penjualan Mobil",
   "Industri Otomotif",
   "GAW 2026"
  ],
  "kreditFoto": "Gabungan Industri Kendaraan Bermotor Indonesia",
  "sourceUrl": "https://www.gaikindo.or.id/ketua-gaikindo-penjualan-mobil-nasional-tembus-760-ribu-unit-hingga-oktober-2026/",
  "sourceLabel": "Gabungan Industri Kendaraan Bermotor Indonesia"
 },
 {
  "slug": "indonesia-uni-eropa-teken-perjanjian-dagang-dan-investasi",
  "category": "Global",
  "title": "Indonesia-Uni Eropa [Teken] Perjanjian Dagang dan Investasi",
  "deck": "Indonesia dan Uni Eropa menandatangani IEU-CEPA dan IEU-IPA, perjanjian dagang dan investasi yang ditargetkan berlaku efektif 1 Januari 2027.",
  "date": "23 November 2026",
  "image": "assets/img/indonesia-uni-eropa-teken-perjanjian-dagang-dan-investasi.jpg",
  "imageV": "mwslqdd9",
  "tags": [
   "IEU-CEPA",
   "IEU-IPA",
   "investasi Uni Eropa",
   "BKPM"
  ],
  "kreditFoto": "Kementerian Investasi dan Hilirisasi/BKPM",
  "sourceUrl": "https://bkpm.go.id/id/info/siaran-pers/indonesia-uni-eropa-tandatangani-ieu-cepa-dan-ieu-ipa-perkuat-perlindungan-investasi-dan-perluas-akses-pasar",
  "sourceLabel": "Kementerian Investasi dan Hilirisasi/BKPM"
 },
 {
  "slug": "buyback-cdia-rp1-triliun-pembelian-maksimal-4-miliar-saham",
  "category": "Aksi Korporasi",
  "title": "Buyback CDIA Rp1 Triliun: [Pembelian] Maksimal 4 Miliar Saham",
  "deck": "CDIA berencana membeli kembali maksimal 4 miliar saham (3,2% dari total saham) senilai hingga Rp1 triliun dengan harga tertinggi Rp800 per saham, periode 23 November 2026 hingga 22 Februari 2027.",
  "date": "23 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CDIA",
   "buyback",
   "Chandra Daya Investasi",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261123_CDIA_E019_2efa8ca5-4d55-4676-be95-c597c84f80f9-20261123080259.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bunga-kpps-turun-ke-8-angsuran-mekaar-makin-ringan",
  "category": "UMKM",
  "title": "Bunga KPPS Turun ke 8%, Angsuran Mekaar Makin [Ringan]",
  "deck": "Penurunan bunga pembiayaan KPPS ke 8 persen per tahun meringankan angsuran nasabah PNM Mekaar, termasuk perempuan pengusaha ultra mikro yang menabung untuk pendidikan anak.",
  "date": "23 November 2026",
  "image": "assets/img/bunga-kpps-turun-ke-8-angsuran-mekaar-makin-ringan.jpg",
  "imageV": "mws7p9dk",
  "tags": [
   "PNM Mekaar",
   "KPPS",
   "UMKM",
   "kredit perempuan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479808-angsuran-lebih-ringan-nasabah-pnm-mekaar-sisihkan-penghasilan-untuk-pendidikan"
 },
 {
  "slug": "ekonom-nilai-dasco-punya-modal-jadi-wapres",
  "category": "Makroekonomi",
  "title": "Ekonom Nilai Dasco Punya [Modal] Jadi Wapres",
  "deck": "Ekonom INDEF menilai Wakil Ketua DPR Sufmi Dasco Ahmad punya modal strategis sebagai Wakil Presiden mendampingi Presiden Prabowo Subianto, berdasar rekam jejaknya di sejumlah isu ekonomi.",
  "date": "22 November 2026",
  "image": "assets/img/ekonom-nilai-dasco-punya-modal-jadi-wapres.jpg",
  "imageV": "mwrx0fsq",
  "tags": [
   "Dasco",
   "Wapres",
   "DPR",
   "INDEF"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479766-ekonom-dasco-punya-modal-strategis-jadi-wapres-jaga-stabilitas-makroekonomi"
 },
 {
  "slug": "indonesia-ue-teken-ieu-cepa-tarif-ekspor-turun-ke-nol-persen",
  "category": "Global",
  "title": "Indonesia-UE Teken IEU-CEPA, Tarif Ekspor Turun ke [Nol] Persen",
  "deck": "Indonesia dan Uni Eropa menandatangani perjanjian dagang IEU-CEPA yang menghapus tarif atas lebih dari 90 persen produk, berlaku efektif 1 Januari 2027 jika ratifikasi rampung tepat waktu.",
  "date": "22 November 2026",
  "image": "assets/img/10-produk-umkm-pangan-tembus-rak-ritel-aeon.jpg",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "tarif perdagangan",
   "ratifikasi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7239/ieu-cepa-bebaskan-tarif-lebih-dari-90-komoditas-dagang-produk-padat-karya-nikmati-bea-masuk-0-ke-uni-eropa",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "lada-motasa-tertahan-di-taiwan-bukan-lewat-ekspor-resmi",
  "category": "Industri",
  "title": "Lada Motasa [Tertahan] di Taiwan, Bukan Lewat Ekspor Resmi",
  "deck": "PT Motasa Indonesia menjelaskan 24 kilogram produk Ladaku Merica Bubuk yang tertahan di Taiwan dikirim lewat trader, bukan jalur ekspor resmi perusahaan, sehingga tidak dilengkapi dokumen ekspor.",
  "date": "22 November 2026",
  "image": "assets/img/lada-motasa-tertahan-di-taiwan-bukan-lewat-ekspor-resmi.jpg",
  "imageV": "mwrbntqh",
  "tags": [
   "ekspor lada",
   "Taiwan",
   "Motasa",
   "keamanan pangan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479704-produk-olahan-lada-tertahan-di-taiwan-motasa-jelaskan-persoalan-residu"
 },
 {
  "slug": "ri-ue-kejar-target-penerapan-sementara-ieu-cepa-2027",
  "category": "Global",
  "title": "RI-UE Kejar Target [Penerapan Sementara] IEU-CEPA 2027",
  "deck": "Menko Airlangga Hartarto bertemu Komisioner Dagang UE Maroš Šefčovič di Brussels untuk mengawal implementasi IEU-CEPA, termasuk target penerapan sementara awal 2027.",
  "date": "22 November 2026",
  "image": "assets/img/ri-ue-kejar-target-penerapan-sementara-ieu-cepa-2027.jpg",
  "imageV": "mwrbnu45",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "Airlangga Hartarto",
   "perdagangan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479689-menko-airlangga-dan-komisioner-uni-eropa-bahas-pengawalan-implementasi-ieu-cepa"
 },
 {
  "slug": "ri-ue-teken-ieu-cepa-bea-masuk-ekspor-turun",
  "category": "Global",
  "title": "RI-UE Teken IEU-CEPA, Bea Masuk Ekspor [Turun]",
  "deck": "Indonesia dan Uni Eropa menandatangani IEU-CEPA dan IPA di Brussels, membuka bea masuk nol persen untuk 90,4 persen pos tarif ekspor RI ke pasar Eropa.",
  "date": "22 November 2026",
  "image": "assets/img/ri-ue-teken-ieu-cepa-bea-masuk-ekspor-turun.jpg",
  "imageV": "mwrbnuis",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "ekspor",
   "investasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479686-indonesia-dan-uni-eropa-resmi-teken-ieu-cepa-dan-ipa-ekspor-ri-makin-terbuka"
 },
 {
  "slug": "pnm-kokohkan-bunga-mekaar-8-persen-di-yogyakarta",
  "category": "UMKM",
  "title": "PNM Kokohkan Bunga Mekaar [8 Persen] di Yogyakarta",
  "deck": "PNM merealisasikan pembiayaan Mekaar berbunga 8 persen bagi perempuan prasejahtera di Yogyakarta, dipamerkan lewat Pesta Nasabah Mekaar 2026 yang melibatkan puluhan pelaku UMKM binaan.",
  "date": "21 November 2026",
  "image": "assets/img/pnm-kokohkan-bunga-mekaar-8-persen-di-yogyakarta.jpg",
  "imageV": "mwqr7dv0",
  "tags": [
   "PNM",
   "Mekaar",
   "UMKM",
   "Yogyakarta"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479652-pnm-kokohkan-pembiayaan-mekaar-8-persen-untuk-kemandirian-perempuan-yogyakarta"
 },
 {
  "slug": "indonesia-uni-eropa-resmi-teken-ieu-cepa",
  "category": "Global",
  "title": "Indonesia-Uni Eropa Resmi Teken [IEU-CEPA]",
  "deck": "Indonesia dan Uni Eropa menandatangani IEU-CEPA dan IPA di Brussels, membuka 90,4 persen pos tarif ekspor Indonesia ke Eropa menjadi nol persen.",
  "date": "21 November 2026",
  "image": "assets/img/100-umkm-pangan-jabar-dilatih-ekspor-taiwan-jadi-target-baru.jpg",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "perdagangan",
   "investasi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7238/indonesia-dan-uni-eropa-resmi-tanda-tangani-ieu-cepa-dan-ipa-perkuat-kerja-sama-perdagangan-dan-investasi-berkelanjutan",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "ri-uni-eropa-tandatangani-cepa-98-tarif-dagang-dipangkas",
  "category": "Global",
  "title": "RI-Uni Eropa Tandatangani [CEPA], 98% Tarif Dagang Dipangkas",
  "deck": "Setelah satu dekade perundingan, Indonesia dan Uni Eropa menandatangani perjanjian dagang yang memangkas hampir seluruh tarif ekspor Indonesia ke Eropa.",
  "date": "21 November 2026",
  "image": "assets/img/ri-uni-eropa-tandatangani-cepa-98-tarif-dagang-dipangkas.jpg",
  "imageV": "mwqm1yc4",
  "tags": [
   "I-EU CEPA",
   "Uni Eropa",
   "Ekspor",
   "Tarif Dagang"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/eu-cepa-ditandatangani-mendag-busan-optimistis-pasar-uni-eropa-makin-terbuka",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "pertamina-patra-niaga-diapresiasi-jaga-ketahanan-energi",
  "category": "Energi",
  "title": "Pertamina Patra Niaga Diapresiasi Jaga Ketahanan [Energi]",
  "deck": "Pertamina Patra Niaga meraih penghargaan dari Detikcom Awards 2026 atas distribusi BBM dan LPG ke wilayah terpencil Indonesia.",
  "date": "21 November 2026",
  "image": "assets/img/pertamina-patra-niaga-diapresiasi-jaga-ketahanan-energi.jpg",
  "imageV": "mwqm1z8s",
  "tags": [
   "pertamina",
   "bbm",
   "lpg",
   "energi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479640-jaga-ketahanan-energi-pertamina-patra-niaga-raih-apresiasi-nasional"
 },
 {
  "slug": "ashari-nakhodai-bidang-pertanian-hipmi-2026-2029",
  "category": "Bisnis",
  "title": "Ashari Nakhodai Bidang [Pertanian] HIPMI 2026-2029",
  "deck": "Ashari Wahyu Budi Aji resmi memimpin Bidang Pertanian, Perkebunan, Peternakan, dan Ketahanan Pangan di BPP HIPMI periode 2026-2029.",
  "date": "21 November 2026",
  "image": "assets/img/ashari-nakhodai-bidang-pertanian-hipmi-2026-2029.jpg",
  "imageV": "mwqm1zn2",
  "tags": [
   "hipmi",
   "pertanian",
   "ketahanan pangan",
   "pengusaha muda"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479639-perkuat-ketahanan-pangan-ashari-wahyu-budi-aji-nakhodai-bidang-pertanian-hipmi"
 },
 {
  "slug": "pnm-perluas-mekaar-bunga-8-persen-berlaku-nasional",
  "category": "UMKM",
  "title": "PNM Perluas Mekaar, Bunga [8 Persen] Berlaku Nasional",
  "deck": "PNM memperluas Program Mekaar dengan bunga flat 8 persen per tahun bagi perempuan prasejahtera ke seluruh Indonesia, menyusul arahan Presiden Prabowo Subianto dan uji coba di Jakarta.",
  "date": "21 November 2026",
  "image": "assets/img/pnm-perluas-mekaar-bunga-8-persen-berlaku-nasional.jpg",
  "imageV": "mwqm200s",
  "tags": [
   "PNM",
   "Mekaar",
   "UMKM",
   "perempuan prasejahtera"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479631-tindak-lanjut-arahan-presiden-pnm-perluas-program-mekaar-bunga-8-persen-flat"
 },
 {
  "slug": "indonesia-tiongkok-teken-35-kesepakatan-investasi-us-15-miliar",
  "category": "Energi",
  "title": "Indonesia-Tiongkok Teken [35] Kesepakatan Investasi US$15 Miliar",
  "deck": "Presiden Prabowo Subianto menyaksikan penandatanganan 35 kesepakatan investasi RI-Tiongkok senilai US$15 miliar di forum bisnis Shenzhen, mencakup kawasan industri hingga energi terbarukan.",
  "date": "21 November 2026",
  "image": "assets/img/indonesia-tiongkok-teken-35-kesepakatan-investasi-us-15-miliar.jpg",
  "imageV": "mwqc7nvd",
  "tags": [
   "Hilirisasi",
   "Investasi",
   "Tiongkok",
   "ESDM"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/menteri-bahlil-dorong-investasi-ri-tiongkok-perkuat-hilirisasi-dan-ketahanan-energi-nasional",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "potensi-delisting-dmy-shm-suspensi-genap-24-bulan-21-november",
  "category": "Aksi Korporasi",
  "title": "Suspensi DMY-SHM Dibuka 21 November: [Perdagangan] Aktif Lagi",
  "deck": "Bursa membuka kembali perdagangan saham DMY-SHM pada 21 November 2026, tepat saat suspensinya genap 24 bulan, ambang yang sebelumnya membuka opsi delisting.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "suspensi",
   "delisting",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_B009_94be8c27-f875-4947-8c99-308cdbed56c4-20261121123358.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "amortisasi-tes-obl3-19-nov-2027-rp100-m-pokok-obligasi-dipangkas",
  "category": "Aksi Korporasi",
  "title": "Obligasi TES-OBL3 Rp800 Miliar [Tercatat] di BEI Mulai 20 November",
  "deck": "TES-OBL3 resmi tercatat di Bursa Efek Indonesia mulai 20 November 2026 senilai total Rp800 miliar lewat dua seri obligasi bertenor 2029 dan 2031, dengan rating idAA dari Pefindo.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TES-OBL3",
   "obligasi korporasi",
   "pencatatan BEI",
   "PEFINDO"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_TES-OBL3_E033_07407b0f-004b-4feb-abfe-4d6372d64fcb-20261121123216.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rups-dmy-shm-30-november-right-issue-100-000-saham-disetujui",
  "category": "Aksi Korporasi",
  "title": "RUPS DMY-SHM 21 November: Right Issue 221 Saham Disetujui",
  "deck": "RUPS DMY-SHM finalkan rights issue: 221 saham baru, rasio 480:786, harga Rp43, mengganti rencana awal 100.000 saham di Rp100. Proses rampung 21 November 2026.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "Right Issue",
   "HMETD",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E0X3_ba68b244-e226-4ac4-8568-6600c0957b55-20261121121705.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-tunai-dmy-shm-rp199-per-saham-cair-30-november",
  "category": "Aksi Korporasi",
  "title": "Dividen Tunai DMY-SHM Rp199 per Saham, [Cair] 30 November",
  "deck": "DMY-SHM akan membagikan dividen tunai Rp199 per saham, total Rp19,99 juta, untuk tahun buku 2025, dibayarkan 30 November 2026 setelah persetujuan RUPS Tahunan.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "dividen tunai",
   "RUPS Tahunan",
   "PKPU"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E0X3_84a59e34-de31-4fbd-95f3-08ffeb7c0b55-20261121121032.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rups-dmy-shm-30-desember-transaksi-material-ditolak",
  "category": "Aksi Korporasi",
  "title": "RUPST DMY-SHM 18 Desember: Dividen Disetujui, DPS [Direvisi] 10 Des",
  "deck": "DPS RUPST DMY-SHM direvisi jadi 10 Desember 2026, pemanggilan resmi dimajukan ke 25 November 2026; hasil rapat 18 Desember yang menyetujui dividen tetap berlaku.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "RUPST",
   "Dividen",
   "PMTHMETD"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E013_6fdaaab2-576e-4e04-98ca-48ceec7cba30-20261121120630.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "private-placement-dmy-shm-30-des-90-000-saham-baru-dilusi-90",
  "category": "Aksi Korporasi",
  "title": "[Private Placement] DMY-SHM 30 Des: 90.000 Saham Baru, Dilusi 90%",
  "deck": "DMY-SHM berencana menerbitkan 90.000 saham baru lewat private placement tanpa hak memesan efek terlebih dahulu, menaikkan saham beredar 90 persen. RUPS digelar 30 Desember 2026.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "private placement",
   "dilusi saham",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E0X2_66b2bb73-6dd5-47e4-abbb-cb1b66477cf4-20261121115908.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-tunai-dmy-shm-rp960-per-saham-cair-21-november",
  "category": "Aksi Korporasi",
  "title": "Dividen Tunai DMY-SHM Rp960 per Saham, [Cair] 21 November",
  "deck": "RUPST DMY-SHM menyetujui dividen tunai tahun buku 2026 Rp960 per saham, total Rp701, nyaris menyamai seluruh ekuitas perusahaan.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "dividen tunai",
   "RUPST",
   "ekuitas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E0X3_5e02f4c2-a928-4a74-9ac9-c5ebc7c0dcbd-20261121112045.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-tunai-dmy-shm-rp1-per-saham-cair-5-februari-2027",
  "category": "Aksi Korporasi",
  "title": "Dividen Tunai DMY-SHM Rp1 per Saham, [Cair] 5 Februari 2027",
  "deck": "RUPS Tahunan DMY-SHM 6 Januari 2027 menyetujui dividen tunai tahun buku 2026 Rp1 per saham, total Rp1 juta, dibayar 5 Februari 2027.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "dividen tunai",
   "RUPST",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E0X3_ddcdce6d-f15f-4ce7-9fa0-c1e61094dd68-20261121111535.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "buyback-dmy-shm-21-november-harga-limit-rp2-876-biaya-rp3-514",
  "category": "Aksi Korporasi",
  "title": "Buyback DMY-SHM 21 November: [Harga Limit] Rp2.876, Biaya Rp3.514",
  "deck": "DMY-SHM berencana membeli kembali sahamnya pada 21 November 2026 lewat mekanisme Bursa Efek Indonesia, dengan batas harga Rp2.876 per saham dan perkiraan biaya Rp3.514.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "buyback",
   "pembelian kembali saham",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E006_903031af-2bc3-49b9-b5e0-45bddab5b324-20261121111136.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupst-dmy-shm-6-januari-dividen-disetujui-direksi-baru",
  "category": "Aksi Korporasi",
  "title": "RUPST DMY-SHM 6 Januari: [Dividen] Disetujui, Direksi Baru",
  "deck": "RUPS Tahunan DMY-SHM yang digelar 6 Januari 2027 menyetujui pembagian dividen tunai dan menetapkan susunan direksi serta komisaris baru hingga 31 Juli 2027.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "RUPST",
   "dividen tunai",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E013_91dcd57e-ea36-407d-a576-72dd239aeb2a-20261121111234.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "perubahan-pengurus-dmy-shm-direktur-utama-baru-gantikan-arif",
  "category": "Aksi Korporasi",
  "title": "Perubahan Pengurus DMY-SHM: [Direktur Utama] Baru Gantikan Arif",
  "deck": "RUPS 20 November 2026 mengesahkan pergantian jajaran direksi dan komisaris DMY-SHM, Budi jadi Direktur Utama baru, efektif 23 November 2026.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "Perubahan Pengurus",
   "Direksi",
   "Komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E036_ec6dce12-a6aa-4036-b721-6dcc6525938e-20261121110936.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ri-tiongkok-perkuat-kerja-sama-hilirisasi-mineral-dan-energi",
  "category": "Energi",
  "title": "RI-Tiongkok Perkuat Kerja Sama [Hilirisasi] Mineral dan Energi",
  "deck": "Bahlil Lahadalia mendorong alih teknologi dan peningkatan keterampilan pekerja dalam kerja sama mineral dan energi RI-Tiongkok, menyusul pertemuan Presiden Prabowo Subianto dan Presiden Xi Jinping di Shenzhen.",
  "date": "21 November 2026",
  "image": "assets/img/ri-tiongkok-perkuat-kerja-sama-hilirisasi-mineral-dan-energi.jpg",
  "imageV": "mwpv9fxr",
  "tags": [
   "Hilirisasi",
   "ESDM",
   "RI-Tiongkok",
   "Energi"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/kemitraan-ri-tiongkok-makin-erat-menteri-bahlil-tekankan-hilirisasi-dan-alih-teknologi",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "presiden-prabowo-temui-presiden-xi-jinping-soroti-investasi",
  "category": "Global",
  "title": "Presiden Prabowo Temui Presiden Xi Jinping, Soroti [Investasi]",
  "deck": "Presiden Prabowo dan Presiden Xi Jinping bertemu di Shenzhen membahas dagang dan investasi, di tengah neraca dagang RI yang masih defisit terhadap Tiongkok.",
  "date": "21 November 2026",
  "image": "assets/img/presiden-prabowo-temui-presiden-xi-jinping-soroti-investasi.jpg",
  "imageV": "mwpv9mk3",
  "tags": [
   "Indonesia-Tiongkok",
   "Kemendag",
   "Investasi",
   "Perdagangan"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/dampingi-presiden-ri-bertemu-presiden-xi-jinping-mendag-busan-momentum-penguatan-hubungan-dagang-dan-investasi",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "100-umkm-pangan-jabar-dilatih-ekspor-taiwan-jadi-target-baru",
  "category": "UMKM",
  "title": "100 UMKM Pangan Jabar Dilatih Ekspor, [Taiwan] Jadi Target Baru",
  "deck": "Kemendag melatih 100 pelaku UMKM pangan olahan Jawa Barat agar siap ekspor, dengan Amerika Serikat, Filipina, Malaysia, dan kini Taiwan sebagai pasar yang disasar.",
  "date": "21 November 2026",
  "image": "assets/img/100-umkm-pangan-jabar-dilatih-ekspor-taiwan-jadi-target-baru.jpg",
  "imageV": "mwpv9nyi",
  "tags": [
   "UMKM",
   "Ekspor",
   "Pangan Olahan",
   "Taiwan"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kemendag-dorong-umkm-pangan-olahan-go-global-lewat-bimtek-citra-produk-ekspor",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "harga-emas-antam-turun-lagi-jadi-rp2-495-000-gram",
  "category": "Bisnis",
  "title": "Harga Emas Antam [Turun] Lagi Jadi Rp2.495.000/Gram",
  "deck": "Harga emas batangan Antam turun Rp5.000 menjadi Rp2.495.000 per gram, sementara harga buyback ikut turun ke Rp2.095.000 per gram.",
  "date": "21 November 2026",
  "image": "assets/img/harga-emas-antam-turun-lagi-jadi-rp2-495-000-gram.jpg",
  "imageV": "mwpv9o7g",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "investasi emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/479535-harga-emas-antam-hari-ini-21-november-2026-rp2495000-per-gram-lagi-lagi-turun"
 },
 {
  "slug": "rating-dmy-obl-pefindo-tahan-idaa-stable-untuk-3-seri-obligasi",
  "category": "Aksi Korporasi",
  "title": "Rating DMY-OBL: PEFINDO [Tahan] idAA/Stable untuk 3 Seri Obligasi",
  "deck": "PEFINDO menegaskan peringkat idAA stabil untuk tiga seri obligasi senilai total Rp1,2 triliun milik emiten berkode DMY-OBL, satu seri dicatat berbeda dari periode sebelumnya.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-OBL",
   "obligasi",
   "pemeringkatan",
   "PEFINDO"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-OBL_E030_0156e3f5-0c55-4b08-a235-efb8238c74a6-20261121100147.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dmy-shm-realisasi-dana-ipo-baru-44-6-target-molor-ke-2027",
  "category": "Aksi Korporasi",
  "title": "DMY-SHM: [Realisasi] Dana IPO Baru 44,6%, Target Molor ke 2027",
  "deck": "Dari Rp118,2 miliar dana bersih IPO, DMY-SHM baru memakai Rp52,7 miliar. Ekspansi pabrik meleset 38% dari target dan molor ke akhir 2027.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "realisasi dana IPO",
   "ekspansi pabrik",
   "PKPU"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E022_e8f613c8-96c4-4674-bd92-b534dddbb66a-20261121091949.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penggabungan-usaha-dmy-shm-serap-dummy-distribusi-pangan",
  "category": "Aksi Korporasi",
  "title": "Penggabungan Usaha DMY-SHM: [Serap] Dummy Distribusi Pangan",
  "deck": "DMY-SHM mengajukan tambahan informasi rencana penggabungan usaha dengan PT Dummy Distribusi Pangan Uji, perusahaan tertutup, tanpa mengubah nama hasil penggabungan.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "penggabungan usaha",
   "korporasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E017A_8ea84cd4-6106-41df-9753-0760643af87d-20261121091729.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pkpu-dmy-shm-tagihan-rp805-material-setara-100-total-aset",
  "category": "Aksi Korporasi",
  "title": "PKPU DMY-SHM: Tagihan Rp805, [Material] Setara 100% Total Aset",
  "deck": "Gugatan PKPU dari PT Asuransi Kredit Indonesia terhadap DMY-SHM disebut perseroan setara 100 persen dari total aset, memicu usulan restrukturisasi senilai Rp119.436.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "PKPU",
   "restrukturisasi utang",
   "kepailitan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E018_93b239c4-f4fc-4729-9623-c26ac44d7bf0-20261121055617.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tender-wajib-dmy-shm-21-november-pengendali-baru-pegang-9-22",
  "category": "Aksi Korporasi",
  "title": "Tender Wajib DMY-SHM 21 November: [Pengendali Baru] Pegang 9,22%",
  "deck": "Pengendali baru DMY-SHM merampungkan penawaran tender wajib pada 21 November 2026 dengan membeli 621.938.106 saham, namun persentase kepemilikannya justru turun dari 11,14% menjadi 9,22%.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "tender wajib",
   "pengendali baru",
   "perubahan kepemilikan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E010_1e4a899f-c20e-4423-a304-529514e12440-20261121055422.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dmy-shm-komisaris-kurangi-1-32-juta-saham-hak-suara-2-17",
  "category": "Aksi Korporasi",
  "title": "DMY-SHM: Komisaris [Kurangi] 1,32 Juta Saham, Hak Suara 2,17%",
  "deck": "Komisaris DMY-SHM Siti Uji Coba mengurangi saham dari 4,98 juta jadi 3,66 juta lembar, sementara total saham tercatat perseroan melonjak hampir lima kali lipat.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "pemegang saham",
   "LBRE",
   "komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E009_49835db2-6104-4b6a-acfe-dd7916799de6-20261121055352.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-dmy-dire-rp100-unit-cair-20-november-2026",
  "category": "Aksi Korporasi",
  "title": "Dividen DMY-DIRE Rp100/Unit, [Cair] 20 November 2026",
  "deck": "DMY-DIRE memutuskan membagikan dividen tunai final maksimum Rp100 per unit penyertaan, dengan total dana maksimum Rp1 juta, dibayarkan 20 November 2026.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-DIRE",
   "dividen",
   "DIRE",
   "distribusi keuntungan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-DIRE_E062_c4a0512c-ee1f-4adf-b694-ae62a531a54c-20261121054934.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemantauan-khusus-dmy-shm-21-november-masuk-imbas-anak-usaha-pkpu",
  "category": "Aksi Korporasi",
  "title": "[Pemantauan Khusus] DMY-SHM 21 November: Penuhi Semua 11 Kriteria",
  "deck": "Dokumen resmi BEI menunjukkan DMY-SHM ternyata memenuhi seluruh 11 kriteria pemantauan khusus, bukan hanya kriteria anak usaha PKPU seperti pemberitaan sebelumnya.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "pemantauan khusus",
   "PKPU",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_B031_737e4579-2350-45bf-b539-0c5d84ec744e-20261121023843.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jelang-teken-ieu-cepa-ri-ue-bahas-implementasi",
  "category": "Global",
  "title": "Jelang Teken IEU-CEPA, RI-UE Bahas [Implementasi]",
  "deck": "Indonesia dan Uni Eropa memastikan kesiapan implementasi IEU-CEPA menjelang penandatanganan perjanjian di Brussels, 21 November 2026, termasuk target penerapan sementara awal 2027.",
  "date": "21 November 2026",
  "image": "assets/img/12-proyek-lrt-city-dilanjutkan-danantara-kucurkan-rp456-m.jpg",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "Airlangga Hartarto",
   "perdagangan"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7237/jelang-penandatanganan-ieu-cepa-menko-airlangga-bahas-percepatan-implementasi-dengan-uni-eropa",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "rups-dmy-shm-18-november-direksi-yoga-gantikan-teguh-yang-mundur",
  "category": "Aksi Korporasi",
  "title": "RUPS DMY-SHM 18 November: [Direksi] Yoga Gantikan Teguh yang Mundur",
  "deck": "RUPS DMY-SHM 18 November 2026 menetapkan direksi dan komisaris baru, termasuk direktur baru pengganti Teguh Uji Dummy yang mengundurkan diri.",
  "date": "21 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMY-SHM",
   "Perubahan Pengurus",
   "RUPS",
   "Direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261121_DMY-SHM_E036_6555dd7f-eb12-484a-8b3d-6ea2e48201de-20261121015941.pdf",
  "sourceLabel": "IDX"
 }
];
