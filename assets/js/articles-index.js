// Indeks ramping untuk beranda dan berita.html: kartu + pencarian saja,
// tanpa badan artikel. Diturunkan dari articles.js oleh bake-root.mjs -
// jangan diedit manual, dan JANGAN memuat articles.js dari halaman mana
// pun: 45% isinya tidak pernah dipakai browser dan ukurannya tumbuh
// mengikuti arsip.
var ARTICLES = [
 {
  "slug": "kemendag-latih-umkm-pakai-ai-untuk-desain-produk-ekspor",
  "category": "UMKM",
  "title": "Kemendag Latih UMKM Pakai [AI] untuk Desain Produk Ekspor",
  "deck": "Kemendag gandeng Google dan Tokopedia melatih UMKM, desainer, dan mahasiswa memakai AI untuk riset pasar dan mempercantik tampilan produk ekspor di e-commerce dalam IDEx 2026.",
  "date": "10 Desember 2026",
  "image": "assets/img/kemendag-latih-umkm-pakai-ai-untuk-desain-produk-ekspor.jpg",
  "imageV": "mxgh953q",
  "tags": [
   "UMKM",
   "ekspor",
   "AI",
   "IDEx 2026"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kemendag-perkuat-daya-saing-ekspor-melalui-inovasi-desain-dan-teknologi",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "spklu-ultra-fast-24-jam-baru-hadir-di-bekasi",
  "category": "Energi",
  "title": "SPKLU Ultra Fast [24 Jam] Baru Hadir di Bekasi",
  "deck": "Summarecon Crown Gading mengoperasikan SPKLU dengan 18 konektor pengisian cepat yang beroperasi nonstop, hasil kolaborasi dengan PLN dan PT Listrik Anugerah Divina.",
  "date": "10 Desember 2026",
  "image": "assets/img/spklu-ultra-fast-24-jam-baru-hadir-di-bekasi.jpg",
  "imageV": "mxgh95k4",
  "tags": [],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482861-spklu-18-konektor-ultra-fast-charging-yang-beroperasi-24-jam-hadir-di-bekasi"
 },
 {
  "slug": "transaksi-afiliasi-adhi-rp723-miliar-pinjaman-dam-ke-adcp",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi ADHI Rp723 Miliar: [Pinjaman] DAM ke ADCP",
  "deck": "ADHI menerima pinjaman pemegang saham Rp723 miliar dari Danantara Asset Management pada 7 Desember 2026, seluruhnya disalurkan ke anak usaha ADCP untuk menutup kewajiban proyek properti.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "transaksi afiliasi",
   "Danantara Asset Management",
   "ADCP"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_ADHI_E025A_a8c4bd1a-a7ab-4bac-bb48-314f83ec5540-20261209234624.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "i-eu-cepa-disahkan-lewat-perpres-kejar-tenggat-gsp-2027",
  "category": "Global",
  "title": "I-EU CEPA Disahkan Lewat [Perpres], Kejar Tenggat GSP 2027",
  "deck": "Pemerintah dan DPR sepakat meratifikasi I-EU CEPA lewat Peraturan Presiden, mengejar tenggat sebelum fasilitas bebas tarif GSP Uni Eropa berakhir awal 2027.",
  "date": "9 Desember 2026",
  "image": "assets/img/i-eu-cepa-disahkan-lewat-perpres-kejar-tenggat-gsp-2027.jpg",
  "imageV": "mxgax4hw",
  "tags": [
   "I-EU CEPA",
   "Uni Eropa",
   "Kementerian Perdagangan",
   "GSP"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/i-eu-cepa-akan-disahkan-melalui-peraturan-presiden",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "lpdb-koperasi-sabet-dua-penghargaan-digital-2026",
  "category": "UMKM",
  "title": "LPDB Koperasi Sabet [Dua] Penghargaan Digital 2026",
  "deck": "LPDB Koperasi dan Direktur Utamanya Krisdianto meraih dua penghargaan TOP Digital Awards 2026 atas implementasi digital dalam layanan dana bergulir koperasi.",
  "date": "9 Desember 2026",
  "image": "assets/img/lpdb-koperasi-sabet-dua-penghargaan-digital-2026.jpg",
  "imageV": "mxgax53f",
  "tags": [
   "LPDB Koperasi",
   "TOP Digital Awards",
   "transformasi digital",
   "KDKMP"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482844-transformasi-digital-didorong-untuk-permudah-akses-layanan-koperasi"
 },
 {
  "slug": "paradoks-pangan-produsen-lokal-tak-ikut-untung",
  "category": "Makroekonomi",
  "title": "Paradoks Pangan: Produsen Lokal Tak Ikut [Untung]",
  "deck": "Forum Katadata Green Strategic Dialogue menyoroti daerah penghasil pangan yang belum menikmati nilai tambah karena rantai distribusi panjang dan pengolahan terpusat di luar wilayah.",
  "date": "9 Desember 2026",
  "image": "assets/img/paradoks-pangan-produsen-lokal-tak-ikut-untung.jpg",
  "imageV": "mxgax5jf",
  "tags": [
   "pangan",
   "ekonomi daerah",
   "ketahanan pangan",
   "WRI Indonesia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482837-transformasi-ekonomi-pangan-perkuat-nilai-tambah-dan-ekonomi-lokal"
 },
 {
  "slug": "presiden-prabowo-komitmen-investasi-ri-tembus-us-285-miliar",
  "category": "Makroekonomi",
  "title": "Presiden Prabowo: Komitmen Investasi RI [Tembus] US$285 Miliar",
  "deck": "Presiden Prabowo menyebut Indonesia mengumpulkan komitmen investasi US$285 miliar dalam tiga pekan dari KTT APEC Shenzhen dan New Asia Forum di Bali.",
  "date": "9 Desember 2026",
  "image": "assets/img/presiden-prabowo-komitmen-investasi-ri-tembus-us-285-miliar.jpg",
  "imageV": "mxgax5z8",
  "tags": [
   "komitmen investasi",
   "New Asia Forum",
   "hilirisasi nikel",
   "Danantara"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482842-prabowo-sebut-ri-kantongi-komitmen-investasi-usd-285-miliar-dalam-tiga-pekan"
 },
 {
  "slug": "waran-zp-disesuaikan-imbas-dividen-towr-rp7-81-efektif-17-des",
  "category": "Aksi Korporasi",
  "title": "Waran ZP [Disesuaikan] Imbas Dividen TOWR Rp7,81, Efektif 17 Des",
  "deck": "Harga pelaksanaan dan rasio konversi waran terstruktur TOWRZPCK7A dan TOWRZPCN7A disesuaikan menyusul dividen interim TOWR Rp7,81 per saham, efektif 17 Desember 2026.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "TOWR",
   "waran terstruktur",
   "dividen interim"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_ZP_E019_bc5f5fd3-cf23-4fa7-bedc-091f62920cfd-20261209220911.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-ptis-11-des-target-laba-2026-us-0-46-0-48-juta",
  "category": "Aksi Korporasi",
  "title": "Public Expose PTIS 11 Des: [Lokasi] Pindah ke Hotel Kelapa Gading",
  "deck": "Indo Straits mengoreksi lokasi Public Expose Tahunan 11 Desember 2026, dari kantor pusat ke Hotel All Sedayu Kelapa Gading pukul 10.30 WIB.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTIS",
   "Indo Straits",
   "Public Expose",
   "Koreksi Lokasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_PTIS_E003_30093a82-6d34-4e17-9445-5aa284d3b924-20261209220402.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "water-taxi-bali-rampung-fs-dpr-ingatkan-sinergi-moda",
  "category": "BUMN",
  "title": "Water Taxi Bali [Rampung] FS, DPR Ingatkan Sinergi Moda",
  "deck": "Studi kelayakan water taxi Bandara Ngurah Rai-Canggu rampung digarap ASDP, DPR minta proyek ini selaras dengan rencana trem dan tarifnya tetap terjangkau warga.",
  "date": "9 Desember 2026",
  "image": "assets/img/water-taxi-bali-rampung-fs-dpr-ingatkan-sinergi-moda.jpg",
  "imageV": "mxgax6fw",
  "tags": [
   "water taxi",
   "ASDP",
   "Bali",
   "DPR"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482830-soal-water-taxi-bali-dpr-ingatkan-sinergi-moda-transportasi-dan-kearifan-lokal"
 },
 {
  "slug": "buva-rights-issue-ii-rp1-54-t-utang-bank-mandiri-lunas",
  "category": "Aksi Korporasi",
  "title": "BUVA Rights Issue II Rp1,54 T: Utang Bank Mandiri [Lunas]",
  "deck": "Materi Public Expose BUVA ungkap dana rights issue II Rp1,54 triliun dipakai ekspansi lahan dan lunasi utang Bank Mandiri 20 November, sementara laba bersih 9 bulan 2026 turun 62,5 persen jadi Rp40,9 miliar.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BUVA",
   "rights issue",
   "public expose",
   "Bukit Uluwatu Villa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_BUVA_E003_da140efe-06ec-4cdc-8c51-3bf0eb7d6f29-20261209213309.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wood-jawab-bursa-tak-ada-info-material-di-balik-volatilitas-saham",
  "category": "Aksi Korporasi",
  "title": "WOOD Jawab Bursa: [Tak Ada] Info Material di Balik Volatilitas Saham",
  "deck": "WOOD menegaskan tidak ada informasi material, rencana aksi korporasi, atau perubahan kepemilikan pemegang saham utama yang melatari lonjakan volatilitas transaksi sahamnya.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WOOD",
   "Integra Indocabinet",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_WOOD_E023A_e1c501e8-33e3-4e25-8c07-64ff3b2eafa9-20261209212507.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mora-tanggapi-bursa-harga-saham-turun-tak-ada-kontrak-baru",
  "category": "Aksi Korporasi",
  "title": "MORA Tanggapi Bursa: [Harga Saham] Turun, Tak Ada Kontrak Baru",
  "deck": "MORA menjawab permintaan penjelasan Bursa: manajemen akui tren penurunan harga saham, tapi tak ada kontrak atau perkara hukum material baru yang belum diungkap.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MORA",
   "Ekamas Mora Republik",
   "Bursa Efek Indonesia",
   "Harga Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_MORA_E023A_caad0c25-314b-4006-9aa6-54e93495c110-20261209210239.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmui-rencana-pengambilalihan-gpm-oleh-tunas-binatama-batal",
  "category": "Aksi Korporasi",
  "title": "PMUI: Rencana Pengambilalihan GPM oleh Tunas Binatama [Batal]",
  "deck": "Tunas Binatama Lestari batalkan rencana ambil alih anak usaha PMUI, PT Graha Prima Mentari Tbk, efektif 9 Desember 2026, setelah negosiasi sejak Februari 2026.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PMUI",
   "akuisisi",
   "Graha Prima Mentari",
   "pembatalan akuisisi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_PMUI_E019_1c45053b-b813-4d7e-b7b1-3afda848d4a9-20261209203645.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dirut-pnm-kindaris-raih-penghargaan-cnbc-awards-2026",
  "category": "BUMN",
  "title": "Dirut PNM Kindaris Raih [Penghargaan] CNBC Awards 2026",
  "deck": "Direktur Utama PNM, Kindaris, meraih penghargaan Outstanding Leadership in Inclusive Financing di CNBC Indonesia Awards 2026 atas kontribusinya memperluas pembiayaan inklusif.",
  "date": "9 Desember 2026",
  "image": "assets/img/dirut-pnm-kindaris-raih-penghargaan-cnbc-awards-2026.jpg",
  "imageV": "mxgax6wn",
  "tags": [
   "PNM",
   "CNBC Awards 2026",
   "Kindaris",
   "Pembiayaan Inklusif"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482815-dirut-pnm-kindaris-raih-penghargaan-outstanding-leadership-di-cnbc-awards-2026"
 },
 {
  "slug": "public-expose-ibfn-laba-rp7-8-miliar-ekuitas-negatif-rp766-m",
  "category": "Aksi Korporasi",
  "title": "[Public Expose] IBFN: Laba Rp7,8 Miliar, Ekuitas Negatif Rp766 M",
  "deck": "Dalam sesi tanya jawab Public Expose Tahunan 4 Desember 2026, manajemen IBFN mengungkap laba Rp7,8 miliar per September 2026, namun ekuitas masih negatif Rp766 miliar.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IBFN",
   "Intan Baru Prana",
   "ekuitas negatif",
   "public expose"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_IBFN_E003_fefd78ca-1cfc-419e-a75b-68f7d8f70326-20261209200735.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-ke-2-gems-rp312-per-saham-cair-30-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim ke-2 GEMS Rp312 per Saham, [Cair] 30 Desember",
  "deck": "GEMS membagikan dividen interim kedua tahun buku 2026 senilai total USD100 juta atau Rp312,46 per saham, dibayar 30 Desember 2026.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GEMS",
   "dividen interim",
   "Golden Energy Mines",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_GEMS_E007_1fac6333-f1c1-4938-883c-8b7f7c25b025-20261209194714.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "gems-kuartal-iii-2026-aset-naik-34-jadi-us-1-61-miliar",
  "category": "Aksi Korporasi",
  "title": "GEMS Kuartal III 2026: [Aset] Naik 34% jadi US$1,61 Miliar",
  "deck": "Total aset Golden Energy Mines (GEMS) naik 34,5 persen jadi US$1,61 miliar per akhir September 2026, didorong kas yang melonjak dari US$112,1 juta menjadi US$401,7 juta.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GEMS",
   "Golden Energy Mines",
   "laporan keuangan",
   "batu bara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-9c3111b2-b6f9-4315-a52c-359732dc8cd7-1/FinancialStatement-2026-III-GEMS.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kuhap-baru-beri-korban-pencucian-uang-hak-ganti-rugi",
  "category": "Bisnis",
  "title": "KUHAP Baru Beri Korban Pencucian Uang Hak [Ganti Rugi]",
  "deck": "PPATK dan Kemenko Hukum mendorong pemulihan kerugian korban pencucian uang lewat sita aset dan ganti rugi berdasarkan KUHP dan KUHAP baru, walau hasil kejahatan sudah habis dipakai pelaku.",
  "date": "9 Desember 2026",
  "image": "assets/img/kuhap-baru-beri-korban-pencucian-uang-hak-ganti-rugi.jpg",
  "imageV": "mxg3dtdi",
  "tags": [
   "PPATK",
   "Pencucian Uang",
   "KUHAP",
   "Restitusi Korban"
  ],
  "kreditFoto": "Pusat Pelaporan dan Analisis Transaksi Keuangan",
  "sourceUrl": "https://www.ppatk.go.id/siaran_pers/read/1722/keadilan-tidak-berhenti-pada-pemidanaan-ppatk-dorong-pemulihan-hak-korban-kejahatan.html",
  "sourceLabel": "Pusat Pelaporan dan Analisis Transaksi Keuangan"
 },
 {
  "slug": "kppu-ingatkan-koperasi-merah-putih-jangan-gilas-umkm-lokal",
  "category": "UMKM",
  "title": "KPPU Ingatkan Koperasi Merah Putih [Jangan] Gilas UMKM Lokal",
  "deck": "KPPU mengingatkan agar program Koperasi Desa/Kelurahan Merah Putih tidak menutup kesempatan usaha UMKM, koperasi, dan BUMDes yang sudah berjalan lebih dulu.",
  "date": "9 Desember 2026",
  "image": "assets/img/batik-umkm.jpg",
  "tags": [
   "KPPU",
   "Koperasi Merah Putih",
   "UMKM",
   "Agrinas Pangan"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-dorong-program-kdkmp-tetap-jaga-persaingan-usaha-yang-sehat",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "kppu-rampungkan-pemeriksaan-kasus-akuisisi-mandala-oleh-mufg",
  "category": "Bisnis",
  "title": "KPPU Rampungkan Pemeriksaan Kasus [Akuisisi] Mandala oleh MUFG",
  "deck": "KPPU menutup tahap pemeriksaan lanjutan dugaan keterlambatan pemberitahuan akuisisi saham Mandala Multifinance oleh MUFG Bank, putusan menanti musyawarah majelis komisi.",
  "date": "9 Desember 2026",
  "image": "assets/img/wisatawan-kopi.jpg",
  "tags": [
   "KPPU",
   "MUFG",
   "Mandala Multifinance",
   "Akuisisi Saham"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-rampungkan-pemeriksaan-akuisisi-mandala-multifinance-oleh-mufg-putusan-segera-diproses",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "public-expose-gtsi-15-desember-rugi-us-1-22-juta-di-kuartal-iii",
  "category": "Aksi Korporasi",
  "title": "Public Expose GTSI 15 Desember: [Rugi] US$1,22 Juta di Kuartal III",
  "deck": "Materi Public Expose Tahunan GTSI menunjukkan laba bersih kuartal III 2026 berbalik rugi US$1,22 juta, meski pendapatan naik 2,2 persen dan kargo LNG tumbuh 34 persen.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GTSI",
   "Public Expose",
   "LNG",
   "Kinerja Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_GTSI_E003_5de645e8-ba65-49b9-8657-2a633ce1c227-20261209190136.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pengambilalihan-grpm-oleh-tunas-binatama-batal-per-9-desember",
  "category": "Aksi Korporasi",
  "title": "Pengambilalihan GRPM oleh Tunas Binatama [Batal] per 9 Desember",
  "deck": "Rencana pengambilalihan GRPM oleh PT Tunas Binatama Lestari dibatalkan pada 9 Desember 2026, mengakhiri negosiasi yang berjalan sejak Februari 2026.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GRPM",
   "pengambilalihan",
   "Tunas Binatama Lestari",
   "pembatalan akuisisi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_GRPM_E019_12c16a89-b902-4928-a8bf-acb6f7faa96c-20261209183633.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rmko-jelaskan-lonjakan-saham-20-47-tak-ada-fakta-material",
  "category": "Aksi Korporasi",
  "title": "RMKO Jelaskan Lonjakan Saham 20,47%: [Tak Ada] Fakta Material",
  "deck": "Saham RMKO melonjak 20,47% ke Rp206 pada 7 Desember 2026 dengan volume melesat tajam. Perseroan menyatakan tidak ada informasi material yang mendasarinya.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RMKO",
   "volatilitas saham",
   "UMA",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_RMKO_E023A_60122237-2695-4846-a6ce-1514ae5d3e50-20261209183203.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "92-inisiatif-bisnis-hijau-diganjar-di-ics-award-2026",
  "category": "Industri",
  "title": "92 Inisiatif Bisnis [Hijau] Diganjar di ICS Award 2026",
  "deck": "Ajang ICS Award 2026 di Bandung memberi penghargaan kepada 92 inisiatif keberlanjutan terbaik dari 435 pendaftar di 19 kategori, bagian dari dorongan ekonomi hijau Indonesia.",
  "date": "9 Desember 2026",
  "image": "assets/img/92-inisiatif-bisnis-hijau-diganjar-di-ics-award-2026.jpg",
  "imageV": "mxg3dtx6",
  "tags": [
   "ekonomi hijau",
   "ICS Award",
   "keberlanjutan",
   "Kota Bandung"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482789-mendorong-ekonomi-hijau-92-praktik-keberlanjutan-korporasi-dapat-apresiasi"
 },
 {
  "slug": "bata-public-expose-14-des-defisiensi-modal-capai-rp193-miliar",
  "category": "Aksi Korporasi",
  "title": "BATA Public Expose 14 Des: [Defisiensi Modal] Capai Rp193 Miliar",
  "deck": "Materi Public Expose 9M 2026 BATA menunjukkan rugi usaha melebar 22,81% dan defisiensi modal membesar ke Rp193,19 miliar, sementara kas tergerus tajam.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BATA",
   "Sepatu Bata",
   "Public Expose",
   "Defisiensi Modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_BATA_E003_694823c2-8c2b-4be5-82fb-d6657b5facc7-20261209174631.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pengambilalihan-udng-batal-puncak-pantai-mundur-dari-51",
  "category": "Aksi Korporasi",
  "title": "[Pengambilalihan] UDNG Batal: Puncak Pantai Mundur dari 51%",
  "deck": "Puncak Pantai Sdn Bhd membatalkan rencana mengambil alih minimal 51% atau 892,5 juta saham UDNG, setelah mengevaluasi ulang kondisi ekonomi global dan domestik.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UDNG",
   "Agro Bahari Nusantara",
   "pengambilalihan",
   "Puncak Pantai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_UDNG_E023A_fb40486f-1c5d-4b81-af19-e003ed20d4f1-20261209173303.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-bike-11-desember-pinjaman-rp1-1-triliun-dari-pmj",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BIKE 11 Desember: [Pinjaman] Rp1,1 Triliun dari PMJ",
  "deck": "Pemegang saham pengendali BIKE, PT Penajam Makmur Jaya, akan menyuntikkan pinjaman siaga hingga Rp1,1 triliun, nilainya puluhan kali lipat ekuitas BIKE sendiri.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BIKE",
   "transaksi afiliasi",
   "RUPSLB",
   "pinjaman"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_BIKE_E019_eafd0ffa-980a-467a-86bc-ebc0cbe69d2f-20261209172843.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jatuh-tempo-obligasi-pnmp-10-desember-pelunasan-pokok-rp1-triliun",
  "category": "Aksi Korporasi",
  "title": "Jatuh Tempo Obligasi PNMP 10 Desember: [Pelunasan] Pokok Rp1 Triliun",
  "deck": "Obligasi Berkelanjutan IV PNM Tahap I Seri C senilai Rp1 triliun jatuh tempo dan dilunasi penuh pada 10 Desember 2026, sekaligus didelisting dari BEI pada tanggal yang sama.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PNMP",
   "obligasi",
   "jatuh tempo",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_PNMP_B012_1beb0c30-39d0-4b11-a407-9d0fea7ede88-20261209172650.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mdiy-capai-1-500-toko-ekspansi-ke-surabaya-5-desember",
  "category": "Aksi Korporasi",
  "title": "MDIY Capai 1.500 Toko, [Ekspansi] ke Surabaya 5 Desember",
  "deck": "MR.D.I.Y. Indonesia (MDIY) membuka toko ke-1.500 di Tunjungan Plaza 3, Surabaya, sekaligus meluncurkan program 10 bulan menuju HUT ke-10 pada 2027.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDIY",
   "ritel",
   "ekspansi toko",
   "MR.D.I.Y. Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_MDIY_E019_7df6c3c2-c22b-4e19-bad4-fa3a755759ba-20261209171447.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fasilitas-kredit-bali-rp414-85-miliar-mandiri-danai-pelunasan-sukuk",
  "category": "Aksi Korporasi",
  "title": "Fasilitas Kredit BALI Rp414,85 Miliar: [Mandiri] Danai Pelunasan Sukuk",
  "deck": "BALI teken fasilitas kredit investasi Rp414,85 miliar dari Bank Mandiri untuk melunasi sukuk jatuh tempo, dijamin 511 menara telekomunikasi senilai Rp555,4 miliar.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BALI",
   "Bank Mandiri",
   "kredit investasi",
   "sukuk"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_BALI_E019_1caf7c8d-97ff-4751-a86a-5afd43415984-20261209170243.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "imfi-siapkan-rp32-285-miliar-pelunasan-obligasi-seri-c-2027",
  "category": "Aksi Korporasi",
  "title": "IMFI Siapkan Rp32,285 Miliar [Pelunasan] Obligasi Seri C 2027",
  "deck": "IMFI menyiapkan dana Rp32,285 miliar untuk pelunasan pokok dan bunga ke-20 Obligasi Berkelanjutan IV Tahap III Seri C yang jatuh tempo 25 Maret 2027.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IMFI",
   "Indomobil Finance",
   "obligasi",
   "pelunasan utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_IMFI_E019_f0423fa6-c180-40da-805f-fe093cd6d543-20261209165557.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nfcx-direktur-niko-navea-aquino-mundur-tunggu-rups",
  "category": "Aksi Korporasi",
  "title": "NFCX: Direktur Niko Navea Aquino [Mundur], Tunggu RUPS",
  "deck": "Direktur Niko Navea Aquino mengajukan pengunduran diri efektif 7 Desember 2026; keputusan final menunggu Rapat Umum Pemegang Saham NFCX terdekat.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NFCX",
   "pengunduran diri direktur",
   "tata kelola perusahaan",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_NFCX_E019_41417a8d-7935-48f5-84a9-e4599a367ba7-20261209165439.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ri-ue-genjot-harmonisasi-standar-jelang-ieu-cepa-2027",
  "category": "Global",
  "title": "RI-UE Genjot Harmonisasi Standar Jelang IEU-CEPA [2027]",
  "deck": "Pemerintah mempercepat harmonisasi standar teknis sebelum IEU-CEPA berlaku sementara mulai Januari 2027, ketika tarif ke Uni Eropa untuk sejumlah produk turun hingga nol persen.",
  "date": "9 Desember 2026",
  "image": "assets/img/global-pelabuhan.jpg",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "Tarif Ekspor",
   "Standar Teknis"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7296/jelang-implementasi-ieu-cepa-wamenko-dradjad-tekankan-transparansi-regulasi-teknis-dan-penyelarasan-standar",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pabrik-baterai-ev-senilai-us-5-7-miliar-resmi-beroperasi-di-karawang",
  "category": "Energi",
  "title": "Pabrik Baterai EV Senilai US$5,7 Miliar [Resmi] Beroperasi di Karawang",
  "deck": "Presiden Prabowo meresmikan pabrik baterai kendaraan listrik CATIB di Karawang dan memulai pembangunan fasilitas pengolahan nikel di Halmahera Timur, bagian dari ekosistem investasi US$5,7 miliar.",
  "date": "9 Desember 2026",
  "image": "assets/img/pabrik-baterai-ev-senilai-us-5-7-miliar-resmi-beroperasi-di-karawang.jpg",
  "imageV": "mxfy65su",
  "tags": [
   "baterai EV",
   "hilirisasi nikel",
   "Karawang",
   "Halmahera Timur"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/resmikan-pabrik-baterai-di-karawang-presiden-prabowo-pabrik-sudah-berdiri-produk-sudah-ada",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "pabrik-baterai-catib-karawang-diresmikan-kapasitas-15-gwh",
  "category": "Energi",
  "title": "Pabrik Baterai CATIB Karawang Diresmikan, Kapasitas [15 GWh]",
  "deck": "Presiden Prabowo meresmikan pabrik baterai CATIB di Karawang, bagian investasi US$5,7 miliar untuk kapasitas 15 gigawatt-jam baterai EV dan penyimpan energi surya.",
  "date": "9 Desember 2026",
  "image": "assets/img/pabrik-baterai-catib-karawang-diresmikan-kapasitas-15-gwh.jpg",
  "imageV": "mxfy67so",
  "tags": [
   "Baterai",
   "CATL",
   "Karawang",
   "Hilirisasi"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/rampung-1-tahun-5-bulan-sejak-groundbreaking-pabrik-baterai-catib-di-karawang-diresmikan-presiden-prabowo",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "indonesia-uni-eropa-genjot-aturan-turunan-cepa",
  "category": "Global",
  "title": "Indonesia-Uni Eropa Genjot [Aturan Turunan] CEPA",
  "deck": "Pemerintah mendorong penyelesaian aturan pelaksana dan standar teknis bersama Uni Eropa agar I-EU CEPA, yang diteken 21 November 2026, bisa segera diterapkan pelaku usaha.",
  "date": "9 Desember 2026",
  "image": "assets/img/indonesia-uni-eropa-genjot-aturan-turunan-cepa.jpg",
  "imageV": "mxfy6ad5",
  "tags": [
   "I-EU CEPA",
   "Uni Eropa",
   "Kemendag",
   "Standar Teknis"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indonesia-uni-eropa-percepat-implementasi-i-eu-cepa",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "stock-split-prda-1-5-efektif-18-desember-saham-jadi-rp20",
  "category": "Aksi Korporasi",
  "title": "Stock Split PRDA 1:5 [Efektif] 18 Desember, Saham Jadi Rp20",
  "deck": "Stock split PRDA rasio 1:5 mulai berlaku 18 Desember 2026, jumlah saham beredar naik dari 937,5 juta menjadi 4,6875 miliar lembar.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PRDA",
   "stock split",
   "pemecahan saham",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_PRDA_E019_137a1ad1-b29a-4e04-ac20-47c317917d6d-20261209162434.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "real-anak-usaha-tambah-kbli-ai-dan-perangkat-lunak",
  "category": "Aksi Korporasi",
  "title": "REAL: Anak Usaha Tambah KBLI [AI] dan Perangkat Lunak",
  "deck": "RGST, anak usaha Repower Asia Indonesia (REAL), menambah dua KBLI bidang software dan jasa IT setelah disetujui pemegang saham dan Menteri Hukum pada 9 Desember 2026.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "REAL",
   "RGST",
   "KBLI",
   "AI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_REAL_E019_7e49ad82-8512-446e-940c-c28f4312671e-20261209162308.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ppgd-pemberhentian-komisaris-mei-ling-susunan-baru-8-orang",
  "category": "Aksi Korporasi",
  "title": "PPGD: [Pemberhentian] Komisaris Mei Ling, Susunan Baru 8 Orang",
  "deck": "Pegadaian (PPGD) memberhentikan Komisaris Mei Ling efektif 4 November 2026, menyusun ulang Dewan Komisaris menjadi delapan orang, dua di antaranya masih menunggu persetujuan OJK.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPGD",
   "Pegadaian",
   "Dewan Komisaris",
   "Perubahan Pengurus"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_PPGD_E036_d0931075-5fc0-4c98-a04a-d52395c06342-20261209162100.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "durian-ekspor-jadi-andalan-ekonomi-transmigrasi",
  "category": "UMKM",
  "title": "[Durian] Ekspor Jadi Andalan Ekonomi Transmigrasi",
  "deck": "Durian dari kawasan transmigrasi Parigi Moutong mulai diekspor ke Tiongkok tahun ini, mendongkrak harga di tingkat petani hingga enam kali lipat.",
  "date": "9 Desember 2026",
  "image": "assets/img/durian-ekspor-jadi-andalan-ekonomi-transmigrasi.jpg",
  "imageV": "mxfy6aun",
  "tags": [
   "durian",
   "kawasan transmigrasi",
   "petani",
   "ekspor"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482768-ekspor-durian-dan-produk-unggulan-dorong-ekonomi-kawasan-transmigrasi"
 },
 {
  "slug": "baznas-buka-opsi-bayar-dam-haji-lewat-bsi",
  "category": "UMKM",
  "title": "BAZNAS Buka Opsi Bayar [DAM] Haji Lewat BSI",
  "deck": "BAZNAS RI menyediakan layanan pembayaran DAM haji lewat Bank Syariah Indonesia, dengan tarif Rp3,5 juta untuk penyembelihan di Indonesia atau Rp3,6 juta di Arab Saudi musim haji 1448 H/2027 M.",
  "date": "9 Desember 2026",
  "image": "assets/img/baznas-buka-opsi-bayar-dam-haji-lewat-bsi.jpg",
  "imageV": "mxfy6baa",
  "tags": [
   "BAZNAS",
   "DAM haji",
   "Bank Syariah Indonesia",
   "peternak lokal"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482765-baznas-ri-hadirkan-layanan-dam-haji-yang-praktis-dan-berdampak-sosial-luas"
 },
 {
  "slug": "bri-gelar-wealth-dialogues-bahas-warisan-lintas-generasi",
  "category": "Perbankan",
  "title": "BRI Gelar Wealth Dialogues, Bahas [Warisan] Lintas Generasi",
  "deck": "BRI menggelar forum pengelolaan kekayaan bagi nasabah premium, membahas investasi, perlindungan aset, dan perencanaan warisan lintas generasi.",
  "date": "9 Desember 2026",
  "image": "assets/img/bri-gelar-wealth-dialogues-bahas-warisan-lintas-generasi.jpg",
  "imageV": "mxfy6bpr",
  "tags": [
   "BRI",
   "Wealth Management",
   "BRI Private",
   "BRI Prioritas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482764-bri-wealth-dialogues-2026-angkat-perspektif-pengelolaan-kekayaan-lintas-generasi"
 },
 {
  "slug": "tpma-direktur-lepas-1-04-juta-saham-free-float-ke-27-30",
  "category": "Aksi Korporasi",
  "title": "TPMA: Direktur [Lepas] 1,04 Juta Saham, Free Float ke 27,30%",
  "deck": "Direktur Daniel Wardojo mengurangi kepemilikan sahamnya di TPMA sebesar 1,04 juta lembar, sementara porsi saham publik naik tipis ke 27,30 persen.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TPMA",
   "Trans Power Marine",
   "struktur pemegang saham",
   "free float"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_TPMA_E009_ff5c9e30-a37e-41d9-87cb-97f9ea7d9160-20261209154416.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "perubahan-direksi-padi-beba-hawah-ria-resmi-direktur",
  "category": "Aksi Korporasi",
  "title": "Perubahan Direksi PADI: Beba Hawah Ria Resmi [Direktur]",
  "deck": "OJK menyetujui pengangkatan Beba Hawah Ria sebagai direktur baru PADI pada 7 Desember 2026, melengkapi persetujuan RUPSLB 21 Agustus 2026.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PADI",
   "Perubahan Direksi",
   "Minna Padi Sekuritas",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_PADI_E019_de30631a-094c-40d9-8d07-652efdc007b6-20261209145129.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lppi-dana-obligasi-rp996-1-miliar-terserap-100-final",
  "category": "Aksi Korporasi",
  "title": "LPPI: Dana Obligasi Rp996,1 Miliar [Terserap] 100%, Final",
  "deck": "LPPI melaporkan seluruh dana hasil Obligasi Berkelanjutan IV Tahap IV 2026 senilai Rp996,1 miliar sudah terpakai sesuai rencana, untuk bayar utang dan modal kerja.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LPPI",
   "obligasi",
   "penggunaan dana",
   "Lontar Papyrus"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_LPPI_E022_dd9aa352-b95c-4bc8-aabb-e19fade3df6e-20261209141831.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nasa-ke-bursa-satu-dari-7-anak-usaha-hasilkan-pendapatan",
  "category": "Aksi Korporasi",
  "title": "NASA ke Bursa: [Satu] dari 7 Anak Usaha Hasilkan Pendapatan",
  "deck": "Menjawab permintaan penjelasan BEI, NASA mengakui hanya satu anak usaha pengelola hotel yang menghasilkan pendapatan, sementara dana ratusan miliar rupiah masih mengendap di lahan belum produktif.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NASA",
   "Andalan Perkasa Abadi",
   "properti",
   "Penjelasan Bursa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_NASA_E023A_f18ee38f-4b89-46e3-aa23-204bf2e4dac9-20261209140039.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupiah-melemah-lagi-ke-rp18-440-tembus-rekor-baru",
  "category": "Moneter",
  "title": "Rupiah [Melemah] Lagi ke Rp18.440, Tembus Rekor Baru",
  "deck": "Rupiah dua kali mencetak titik terendah sepanjang sejarah dalam sebulan, kini di kisaran Rp18.425-Rp18.440 per dolar AS, seiring pelemahan yang juga melanda banyak mata uang Asia lain.",
  "date": "9 Desember 2026",
  "image": "assets/img/rupiah-melemah-lagi-ke-rp18-440-tembus-rekor-baru.jpg",
  "imageV": "mxfy6c40",
  "tags": [
   "rupiah",
   "dolar AS",
   "nilai tukar",
   "Piter Abdullah Redjalam"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482745-memaknai-pelemahan-rupiah"
 },
 {
  "slug": "public-expose-atic-laba-bersih-9m2026-turun-12-5-jadi-rp221-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose ATIC: [Laba Bersih] 9M2026 Turun 12,5% Jadi Rp221 Miliar",
  "deck": "Materi Public Expose tahunan ATIC ungkap pendapatan 9M2026 naik 17,8% jadi Rp7,6 triliun, tapi laba bersih turun 12,5% akibat beban naik dan leverage melebar.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATIC",
   "Anabatic Technologies",
   "Public Expose",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_ATIC_E003_4eab4f0c-4e8b-4ff5-a970-09e3653995e4-20261209135917.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "agrs-jelaskan-lonjakan-transaksi-7-desember-tidak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "AGRS Jelaskan Lonjakan Transaksi 7 Desember: [Tidak Ada] Info Material",
  "deck": "Bursa Efek Indonesia meminta penjelasan AGRS atas lonjakan volume transaksi 11 kali lipat pada 7 Desember, namun harga saham hanya naik Rp1 menjadi Rp56.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AGRS",
   "Bank IBK Indonesia",
   "Bursa Efek Indonesia",
   "Volatilitas Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_AGRS_E023A_2d5144e5-8d7e-4fb7-af72-44c80c7639ff-20261209135738.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hong-kong-jadi-investor-asing-terbesar-kedua-ri",
  "category": "Global",
  "title": "Hong Kong Jadi Investor Asing [Terbesar Kedua] RI",
  "deck": "Wamendag Roro bertemu pejabat dagang Hong Kong, yang investasinya ke Indonesia tembus US$12,84 miliar sepanjang Januari-September 2026 dan jadi sumber modal asing terbesar kedua.",
  "date": "9 Desember 2026",
  "image": "assets/img/hong-kong-jadi-investor-asing-terbesar-kedua-ri.jpg",
  "imageV": "mxfrifuk",
  "tags": [
   "Hong Kong",
   "investasi asing",
   "Kemendag",
   "perdagangan"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/perkuat-integrasi-rantai-pasok-indonesia-hongkong-bahas-penguatan-perdagangan-dan-investasi",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "rupslb-bike-11-desember-tambah-7-kbli-ubah-jadi-holding",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BIKE 11 Desember: [Tambah] 7 KBLI, Ubah Jadi Holding",
  "deck": "BIKE ajukan tambahan keterbukaan informasi jelang RUPSLB 11 Desember 2026: rencana tambah 7 KBLI baru ubah bisnis dari dagang sepeda jadi holding investasi.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BIKE",
   "RUPSLB",
   "KBLI",
   "perubahan kegiatan usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_BIKE_E019_49af4f75-b311-47d5-b40a-9ad857d0af26-20261209120415.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pgeo-teken-hoa-lintasarta-kaji-data-center-panas-bumi-5-mw",
  "category": "Aksi Korporasi",
  "title": "PGEO Teken HoA Lintasarta: [Kaji] Data Center Panas Bumi 5 MW",
  "deck": "PGEO dan Lintasarta menandatangani Head of Agreement untuk mengkaji pengembangan pusat data berbasis panas bumi, dimulai dari kebutuhan daya 5 MW.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PGEO",
   "panas bumi",
   "data center",
   "Lintasarta"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_PGEO_E019_e5884db4-eeed-4121-983f-381c3de58688-20261209113032.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mknt-konfirmasi-kekeliruan-lk-2023-2026-revisi-terbit-9-desember",
  "category": "Aksi Korporasi",
  "title": "MKNT Konfirmasi Kekeliruan LK 2023-2026, [Revisi] Terbit 9 Desember",
  "deck": "PT Remitra Global International (MKNT) mengonfirmasi ke BEI sejumlah kekeliruan pencatatan di laporan keuangan 2023 hingga 2026, termasuk salah saji laba pelepasan anak usaha.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MKNT",
   "Remitra Global International",
   "Laporan Keuangan",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_MKNT_E023A_3b63f7df-4d05-440a-97cf-d1de1327d150-20261209110827.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-towr-rp7-81-saham-waran-dr-disesuaikan-otomatis",
  "category": "Aksi Korporasi",
  "title": "Dividen TOWR Rp7,81/Saham, Waran DR [Disesuaikan] Otomatis",
  "deck": "TOWR membagi dividen tunai Rp7,81 per saham untuk tahun buku 2025, memicu penyesuaian rasio dan harga pelaksanaan Waran Terstruktur DR yang diterbitkan RHB Sekuritas Indonesia.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "TOWR",
   "Waran Terstruktur",
   "Dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_DR_E019_e3b53aec-0cbc-437a-84bb-a4e219a039e1-20261209110610.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "demi-swasembada-sgn-satukan-42-pabrik-gula-nasional",
  "category": "BUMN",
  "title": "Demi Swasembada, SGN Satukan [42] Pabrik Gula Nasional",
  "deck": "PT Sinergi Gula Nusantara menyatukan pengelolaan 42 pabrik gula bekas PTPN, Rajawali, dan Candi Baru untuk mendukung target swasembada gula nasional sesuai Perpres 40/2023.",
  "date": "9 Desember 2026",
  "image": "assets/img/demi-swasembada-sgn-satukan-42-pabrik-gula-nasional.jpg",
  "imageV": "mxfrig8n",
  "tags": [
   "gula",
   "swasembada pangan",
   "BUMN",
   "PTPN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482711-dukung-ekonomi-nasional-42-pabrik-gula-dikonsolidasikan"
 },
 {
  "slug": "penjualan-eceran-november-diprakirakan-tumbuh-1-2-persen",
  "category": "Makroekonomi",
  "title": "Penjualan Eceran November [Diprakirakan] Tumbuh 1,2 Persen",
  "deck": "Bank Indonesia memperkirakan penjualan eceran November 2026 tumbuh 1,2 persen secara tahunan, sementara ekspektasi harga pedagang untuk Januari 2027 melonjak.",
  "date": "9 Desember 2026",
  "image": "assets/img/pedagang-bawang.jpg",
  "tags": [
   "penjualan eceran",
   "Bank Indonesia",
   "ekspektasi harga",
   "IPR"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2826826.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "mora-siapkan-dana-pelunasan-sukuk-rp267-28-miliar-jatuh-tempo-2027",
  "category": "Aksi Korporasi",
  "title": "MORA Siapkan Dana Pelunasan [Sukuk] Rp267,28 Miliar, Jatuh Tempo 2027",
  "deck": "MORA memastikan dana Rp267,28 miliar untuk melunasi pokok Sukuk Ijarah Berkelanjutan II Tahap II Seri A sudah siap sebelum jatuh tempo 16 Januari 2027.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MORA",
   "Sukuk",
   "Obligasi",
   "Pelunasan Utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_MORA_E019_3d97c02f-a29c-4c51-a063-72c65788792c-20261209095512.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-turun-lagi-ke-rp2-510-000-gram",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Turun] Lagi ke Rp2.510.000/Gram",
  "deck": "Harga emas Antam hari ini turun Rp15.000 jadi Rp2.510.000 per gram, sementara harga buyback juga melemah ke Rp2.235.000 per gram.",
  "date": "9 Desember 2026",
  "image": "assets/img/harga-emas-antam-turun-lagi-ke-rp2-510-000-gram.jpg",
  "imageV": "mxfl1q9f",
  "tags": [
   "emas antam",
   "harga emas antam",
   "antam",
   "harga emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482696-harga-emas-antam-hari-ini-9-desember-2026-turun-lagi-jadi-rp2510000-per-gram"
 },
 {
  "slug": "pkpu-pura-ditolak-gugatan-clemont-finance-kandas",
  "category": "Aksi Korporasi",
  "title": "PKPU PURA Ditolak: Gugatan Clemont Finance [Kandas]",
  "deck": "Pengadilan Niaga Surabaya menolak permohonan PKPU terhadap PURA yang diajukan PT Clemont Finance Indonesia, putusan dijatuhkan 7 Desember 2026.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PURA",
   "PKPU",
   "hukum",
   "Putra Rajawali Kencana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_PURA_E019_0d7ab9ca-82df-45f5-bc4e-5b512dadd4d1-20261209093414.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bq-waran-unvrbqcz6a-disesuaikan-ikuti-dividen-unvr-rp60-saham",
  "category": "Aksi Korporasi",
  "title": "BQ: Waran UNVRBQCZ6A [Disesuaikan] Ikuti Dividen UNVR Rp60/Saham",
  "deck": "Waran terstruktur UNVRBQCZ6A disesuaikan mengikuti dividen interim UNVR Rp60 per saham, bernilai total Rp2,28 triliun, dengan ex dividen 14 Desember 2026.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BQ",
   "UNVR",
   "Dividen",
   "Waran Terstruktur"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_BQ_E019_70f1a203-0d00-42fc-9130-a0b605b318d9-20261209092609.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fitt-dirikan-3-anak-usaha-rambah-bisnis-tambang",
  "category": "Aksi Korporasi",
  "title": "FITT Dirikan 3 Anak Usaha, [Rambah] Bisnis Tambang",
  "deck": "FITT mendirikan tiga anak usaha baru pekan ini, menandai langkah awal masuk ke bisnis pertambangan di luar usaha inti hotel dan pariwisata.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FITT",
   "anak usaha",
   "tambang",
   "ekspansi bisnis"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_FITT_E019_0fa7028c-65c1-4553-98f6-753472e2bf72-20261209084615.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "volatilitas-saham-pmui-konfirmasi-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "Volatilitas Saham PMUI: [Konfirmasi] Tak Ada Info Material",
  "deck": "Bursa Efek Indonesia minta klarifikasi atas volatilitas saham PMUI; perseroan sebut tak ada informasi material yang belum diungkap dan tak ada rencana korporasi terdekat.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PMUI",
   "volatilitas saham",
   "keterbukaan informasi",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261209_PMUI_E023A_68c7518e-1ab4-4cbf-9d3a-d145b8cfc4c8-20261209083552.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ekonomi-tumbuh-5-45-pemerintah-siapkan-stimulus-2027",
  "category": "Makroekonomi",
  "title": "Ekonomi Tumbuh 5,45%, Pemerintah Siapkan [Stimulus] 2027",
  "deck": "Ekonomi tumbuh 5,45 persen sepanjang Januari-September 2026, sementara pemerintah menyiapkan sederet subsidi dan insentif baru untuk tahun 2027.",
  "date": "9 Desember 2026",
  "image": "assets/img/sidang-dpr.jpg",
  "tags": [
   "stimulus 2027",
   "PPN DTP",
   "ketenagakerjaan",
   "pertumbuhan ekonomi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7294/jaga-momentum-pertumbuhan-ekonomi-pemerintah-siapkan-berbagai-stimulus-dan-program-prioritas-2027",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "asmi-rugi-rp115-36-miliar-ekuitas-nyaris-sentuh-batas-minimum-ojk",
  "category": "Aksi Korporasi",
  "title": "ASMI Rugi Rp115,36 Miliar, Ekuitas [Nyaris] Sentuh Batas Minimum OJK",
  "deck": "Asuransi Maximus (ASMI) membalik laba jadi rugi Rp115,36 miliar pada Januari-September 2026, dipicu anjloknya harga saham FILM dan NSSS di portofolio investasinya.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASMI",
   "asuransi",
   "rugi neto",
   "solvabilitas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_ASMI_E023A_576218fc-a374-42ec-a1f9-539373e11095-20261208233615.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-pasang-target-ekonomi-6-persen-pada-2027",
  "category": "Makroekonomi",
  "title": "Pemerintah Pasang Target Ekonomi [6 Persen] pada 2027",
  "deck": "Kemenko Perekonomian merinci empat strategi, dari ekspor bernilai tambah hingga deregulasi perizinan, untuk mengejar pertumbuhan ekonomi 6 persen pada 2027 di tengah tekanan global.",
  "date": "8 Desember 2026",
  "image": "assets/img/pemerintah-pasang-target-ekonomi-6-persen-pada-2027.jpg",
  "imageV": "mxeymsll",
  "tags": [
   "pertumbuhan ekonomi",
   "Kemenko Perekonomian",
   "CEPA",
   "stimulus daya beli"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482642-ini-dia-empat-strategi-pemerintah-kejar-pertumbuhan-ekonomi-6-persen-pada-2027"
 },
 {
  "slug": "mengenal-deposito-emas-pegadaian-dan-syaratnya",
  "category": "Perbankan",
  "title": "Mengenal [Deposito] Emas Pegadaian dan Syaratnya",
  "deck": "Pegadaian menawarkan Deposito Emas dengan tenor 6, 9, dan 12 bulan, minimal penempatan 5 gram, bagi pemilik Tabungan Emas aktif.",
  "date": "8 Desember 2026",
  "image": "assets/img/mengenal-deposito-emas-pegadaian-dan-syaratnya.jpg",
  "imageV": "mxeymsyl",
  "tags": [
   "deposito emas",
   "Pegadaian",
   "tabungan emas",
   "investasi emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482641-apa-itu-deposito-emas-kenali-cara-kerja-imbal-hasil-dan-syarat-mengajukannya"
 },
 {
  "slug": "dividen-interim-towr-rp7-81-saham-cair-23-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim TOWR Rp7,81/Saham, [Cair] 23 Desember 2026",
  "deck": "TOWR membagikan dividen interim tunai Rp7,81 per saham senilai total Rp449,76 miliar, dibayarkan 23 Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOWR",
   "dividen interim",
   "Sarana Menara Nusantara",
   "dividen tunai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_TOWR_E007_e772fb31-610f-4aa4-bbaa-ce5590cfa119-20261208225437.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmthmetd-flmc-harga-rp100-diklaim-wajar-utang-rp9-8-m-mandek",
  "category": "Aksi Korporasi",
  "title": "PMTHMETD FLMC: [Harga Rp100] Diklaim Wajar, Utang Rp9,8 M Mandek",
  "deck": "FLMC menjawab pertanyaan Bursa soal PMTHMETD, termasuk harga Rp100 per saham untuk Futura Living Investama yang lebih rendah dari rata-rata harga pasar, serta utang yang belum dibayar.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FLMC",
   "PMTHMETD",
   "Falmaco Nonwoven",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_FLMC_E023A_0249eaab-4297-4475-b582-d92ca8c5e122-20261208223943.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bsu-2026-cair-usai-14-desember-nominal-tak-dipotong",
  "category": "Ketenagakerjaan",
  "title": "BSU 2026 Cair Usai 14 Desember, Nominal [Tak Dipotong]",
  "deck": "Menko Airlangga Hartarto memastikan Bantuan Subsidi Upah 2026 mulai cair setelah 14 Desember, dengan nilai bulanan tetap Rp300 ribu meski dibayar sekaligus Rp600 ribu.",
  "date": "8 Desember 2026",
  "image": "assets/img/bsu-2026-cair-usai-14-desember-nominal-tak-dipotong.jpg",
  "imageV": "mxeymtf8",
  "tags": [
   "BSU 2026",
   "Airlangga Hartarto",
   "bantuan pangan",
   "JKP"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482624-menko-airlangga-penyaluran-bsu-2026-diharapkan-mulai-setelah-14-desember"
 },
 {
  "slug": "nfcx-esb-terbitkan-saham-baru-kepemilikan-nfcx-turun-ke-24-64",
  "category": "Aksi Korporasi",
  "title": "NFCX: ESB Terbitkan Saham Baru, [Kepemilikan] NFCX Turun ke 24,64%",
  "deck": "Entitas anak NFCX, ESB, menambah modal lewat saham baru yang seluruhnya diambil Volta Global, mendilusi saham NFCX dari 35% jadi 24,64%.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NFCX",
   "ESB",
   "dilusi saham",
   "entitas asosiasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_NFCX_E019_78dc0651-4b2a-41ad-97c5-4e1fb61de91c-20261208214436.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "direktur-rajo-rekayasa-bantah-tahu-ikut-lelang-pasar-ciparay",
  "category": "Bisnis",
  "title": "Direktur Rajo Rekayasa [Bantah] Tahu Ikut Lelang Pasar Ciparay",
  "deck": "KPPU menelusuri keterlibatan PT Rajo Rekayasa Konstruksi dalam lelang revitalisasi Pasar Ciparay, setelah keterangan direkturnya berbeda antara dokumen pemeriksaan sebelumnya dan persidangan.",
  "date": "8 Desember 2026",
  "image": "assets/img/direktur-rajo-rekayasa-bantah-tahu-ikut-lelang-pasar-ciparay.jpg",
  "imageV": "mxeta6qc",
  "tags": [
   "KPPU",
   "Persaingan Usaha",
   "Revitalisasi Pasar",
   "Kabupaten Bandung"
  ],
  "kreditFoto": "Komisi Pengawas Persaingan Usaha",
  "sourceUrl": "https://kppu.go.id/berita/kppu-dalami-keterlibatan-pt-rajo-rekayasa-konstruksi-dalam-beauty-contest-revitalisasi-pasar-ciparay",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "pemerintah-bidik-pertumbuhan-ekonomi-6-0-pada-2027",
  "category": "Makroekonomi",
  "title": "Pemerintah Bidik Pertumbuhan Ekonomi [6,0%] pada 2027",
  "deck": "Kemenko Perekonomian menargetkan pertumbuhan ekonomi 6,0 persen pada 2027, ditopang stimulus daya beli dan perluasan pasar ekspor, setelah realisasi Triwulan III 2026 tercatat 5,47 persen.",
  "date": "8 Desember 2026",
  "image": "assets/img/pasar-beras.jpg",
  "tags": [
   "pertumbuhan ekonomi 2027",
   "Kemenko Perekonomian",
   "rupiah",
   "daya beli"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7291/wamenko-dradjad-ajak-dunia-usaha-tangkap-peluang-pertumbuhan-ekonomi-2027",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pembiayaan-ekraf-diusulkan-masuk-rkp-2027",
  "category": "Industri",
  "title": "Pembiayaan Ekraf Diusulkan Masuk [RKP] 2027",
  "deck": "Kemenko Perekonomian dan Kementerian Ekraf menyusun skema pembiayaan dan hilirisasi industri kreatif berbasis kekayaan intelektual, menyusul Perpres Rindekraf 2026-2045.",
  "date": "8 Desember 2026",
  "image": "assets/img/industri-tekstil.jpg",
  "tags": [
   "ekonomi kreatif",
   "Rindekraf",
   "kekayaan intelektual",
   "RKP 2027"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7293/perkuat-sinergi-lintas-sektor-dan-hilirisasi-berbasis-kekayaan-intelektual-wamenko-dradjad-dorong-akselerasi-ekonomi-kreatif-nasional",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "kopi-difabis-buka-cabang-ke-9-di-stasiun-gambir",
  "category": "Ketenagakerjaan",
  "title": "Kopi [Difabis] Buka Cabang ke-9 di Stasiun Gambir",
  "deck": "BAZNAS (Bazis) DKI Jakarta dan Tokio Marine Life Insurance membuka gerai Kopi Difabis ke-9 di Stasiun Gambir, mempekerjakan empat penyandang disabilitas tuli.",
  "date": "8 Desember 2026",
  "image": "assets/img/kopi-difabis-buka-cabang-ke-9-di-stasiun-gambir.jpg",
  "imageV": "mxeymtu0",
  "tags": [
   "disabilitas",
   "ketenagakerjaan",
   "BAZNAS",
   "UMKM"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482628-lewat-gerai-kopi-di-gambir-kelompok-disabilitas-diberdayakan-secara-ekonomi"
 },
 {
  "slug": "public-expose-inta-11-desember-ekuitas-negatif-rugi-susut",
  "category": "Aksi Korporasi",
  "title": "Public Expose INTA 11 Desember: [Ekuitas] Negatif, Rugi Susut",
  "deck": "Materi public expose tahunan INTA menunjukkan ekuitas makin negatif ke Rp2,174 triliun per September 2026, sementara rugi bersih menyusut ke Rp52,8 miliar.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INTA",
   "Intraco Penta",
   "Public Expose",
   "Ekuitas Negatif"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_INTA_E003_0b92966e-4522-4eef-b0d3-815b0d811e38-20261208204759.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ppre-pendapatan-9-bulan-rp3-33-triliun-naik-20",
  "category": "Aksi Korporasi",
  "title": "PPRE: Pendapatan 9 Bulan Rp3,33 Triliun, [Naik] 20%",
  "deck": "Hingga kuartal III 2026, PPRE catat pendapatan konsolidasian Rp3,33 triliun, naik 20%, sementara total liabilitas turun 2% menjadi Rp4,20 triliun.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPRE",
   "PT PP Presisi Tbk",
   "kinerja keuangan",
   "Public Expose"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_PPRE_E019_d773e393-3f14-49b9-9f86-a36a6cc92bc1-20261208200705.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-bren-9m26-laba-bersih-naik-21-8-jadi-us-161-juta",
  "category": "Aksi Korporasi",
  "title": "Public Expose BREN: 9M26 [Laba Bersih] Naik 21,8% jadi US$161 Juta",
  "deck": "BREN memaparkan kinerja 9M2026 dalam Public Expose Tahunan: pendapatan naik 9,5% menjadi US$501 juta dan laba bersih naik 21,8% menjadi US$161 juta.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BREN",
   "Public Expose",
   "Panas Bumi",
   "Energi Terbarukan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_BREN_E003_437b2344-4360-48a5-a2b5-2a53ecf65bf2-20261208194950.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hipmi-garap-6-000-hektare-lahan-pangan-dan-bioetanol",
  "category": "Industri",
  "title": "HIPMI Garap [6.000] Hektare Lahan Pangan dan Bioetanol",
  "deck": "HIPMI menjajaki kerja sama dengan Agrinas Palma Nusantara untuk menggarap 6.000 hektare lahan jagung, kedelai, dan ubi kayu, sekaligus merintis hilirisasi bioetanol.",
  "date": "8 Desember 2026",
  "image": "assets/img/hipmi-garap-6-000-hektare-lahan-pangan-dan-bioetanol.jpg",
  "imageV": "mxfy6cir",
  "tags": [
   "HIPMI",
   "ketahanan pangan",
   "bioetanol",
   "Agrinas Palma Nusantara"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482602-dorong-ketahanan-pangan-bpp-hipmi-siap-garap-lahan-pertanian-bersama-agrinas"
 },
 {
  "slug": "hipmi-agrinas-kembangkan-6-000-hektare-lahan-pangan",
  "category": "BUMN",
  "title": "HIPMI-Agrinas [Kembangkan] 6.000 Hektare Lahan Pangan",
  "deck": "BPP HIPMI menjalin kemitraan dengan Agrinas Palma Nusantara untuk mengembangkan 6.000 hektare lahan jagung, kedelai, dan ubi kayu, sekaligus merintis hilirisasi bioetanol.",
  "date": "8 Desember 2026",
  "image": "assets/img/hipmi-agrinas-kembangkan-6-000-hektare-lahan-pangan.jpg",
  "imageV": "mxeta8ao",
  "tags": [
   "hipmi",
   "ketahanan pangan",
   "bioetanol",
   "agrinas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482602-dorong-ketahanan-pangan-hipmi-siap-garap-lahan-pertanian-bersama-agrinas"
 },
 {
  "slug": "pmthmetd-ii-bina-rp750-m-modal-inti-kurang-rp357-57-miliar",
  "category": "Aksi Korporasi",
  "title": "PMTHMETD II BINA Rp750 M: [Modal Inti] Kurang Rp357,57 Miliar",
  "deck": "BINA jelaskan ke Bursa: modal inti kurang Rp357,57 miliar dari syarat minimum, picu suntikan Rp750 miliar dari pihak terafiliasi, disetujui RUPS Independen 11 Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BINA",
   "PMTHMETD II",
   "Bank Ina Perdana",
   "modal inti"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_BINA_E023A_dd62d460-783c-4953-8c25-d3a7234c111f-20261208190700.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "vtny-jelaskan-ke-bursa-opini-audit-direvisi-cessie-rp147-m-disorot",
  "category": "Aksi Korporasi",
  "title": "VTNY Jelaskan ke Bursa: Opini Audit [Direvisi], Cessie Rp147 M Disorot",
  "deck": "Venteny Fortuna jawab permintaan penjelasan BEI: revisi opini auditor belum final, transaksi pengalihan piutang Rp147 miliar tanpa identitas pembeli, dan laporan dugaan kejanggalan ke polisi.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VTNY",
   "Venteny Fortuna International",
   "cessie",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_VTNY_E023A_2acac2fa-4622-462b-82bc-ed0ece2391fb-20261208185608.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-tetapkan-target-pertumbuhan-6-pada-2027",
  "category": "Makroekonomi",
  "title": "Pemerintah Tetapkan Target Pertumbuhan [6%] pada 2027",
  "deck": "Pemerintah menargetkan pertumbuhan ekonomi 6 persen pada 2027, ditopang perjanjian dagang dengan Uni Eropa dan Kanada serta sistem manajemen risiko logistik baru.",
  "date": "8 Desember 2026",
  "image": "assets/img/pelabuhan-kontainer.jpg",
  "tags": [
   "ISRM",
   "CEPA",
   "pertumbuhan ekonomi",
   "logistik"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7290/perkuat-efisiensi-logistik-dan-integrasi-manajemen-risiko-pemerintah-dorong-daya-saing-investasi-dan-ekonomi-nasional",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "buyback-budi-rp40-miliar-pembelian-9-des-30-jun-2027",
  "category": "Aksi Korporasi",
  "title": "Buyback BUDI Rp40 Miliar: [Pembelian] 9 Des-30 Jun 2027",
  "deck": "BUDI menyiapkan dana hingga Rp40 miliar untuk membeli kembali maksimal 200 juta saham, memanfaatkan kelonggaran OJK saat pasar bergejolak, mulai 9 Desember 2026 hingga 30 Juni 2027.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BUDI",
   "buyback",
   "pembelian kembali saham",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_BUDI_E006_1fda5f72-a05e-496e-8741-06828fa733fc-20261208182800.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-clay-laba-bersih-rp28-6-miliar-berbalik-dari-rugi",
  "category": "Aksi Korporasi",
  "title": "Public Expose CLAY: Laba Bersih Rp28,6 Miliar, [Berbalik] dari Rugi",
  "deck": "Laporan kuartal III 2026 CLAY menunjukkan laba bersih Rp28,6 miliar, berbalik dari rugi Rp3,3 miliar setahun sebelumnya, didorong lonjakan pendapatan dua hotelnya.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CLAY",
   "Public Expose",
   "Citra Putra Realty",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_CLAY_E003_ac2a962d-0daa-4d21-b3fb-314be5bc9e47-20261208182504.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "akku-jawab-bursa-free-float-bisa-cuma-23-55-bukan-52-75",
  "category": "Aksi Korporasi",
  "title": "AKKU Jawab Bursa: [Free Float] Bisa Cuma 23,55%, Bukan 52,75%",
  "deck": "AKKU mengakui potensi salah hitung ganda dalam laporan free float Oktober 2026, dan Direktur Utama Irwan Suryadi tercatat kehilangan 55.000 saham tanpa penjelasan sebelumnya.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AKKU",
   "free float",
   "LBRPE",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_AKKU_E023A_b1e48969-e3a3-494f-a8f9-630b9243bd37-20261208181645.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "vico-suntik-modal-vins-rp10-miliar-via-pmthmetd-tahap-ii",
  "category": "Aksi Korporasi",
  "title": "VICO Suntik Modal VINS Rp10 Miliar via [PMTHMETD] Tahap II",
  "deck": "VICO menyuntik Rp10 miliar ke anak usahanya VINS lewat penambahan modal tanpa hak memesan efek tahap II, demi penuhi syarat modal minimum OJK akhir Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VICO",
   "VINS",
   "PMTHMETD",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_VICO_E019_2d69783c-02b2-4758-bddc-c5e93602fd1e-20261208174757.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "almi-akui-sanksi-ojk-produksi-mandek-audiensi-10-desember",
  "category": "Aksi Korporasi",
  "title": "ALMI Akui Sanksi OJK: Produksi Mandek, Audiensi [10 Desember]",
  "deck": "ALMI membenarkan sanksi OJK terkait transaksi afiliasi dan fasilitas LC, mengaku sudah berhenti produksi sejak Oktober 2024 dan masih mencari investor baru.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ALMI",
   "OJK",
   "sanksi",
   "Alumindo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_ALMI_E023A_98d23aea-edf2-41b9-85b9-d82241997e47-20261208174334.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-mtsm-laba-usaha-berbalik-positif-jadi-rp797-juta",
  "category": "Aksi Korporasi",
  "title": "Public Expose MTSM: Laba Usaha [Berbalik Positif] jadi Rp797 Juta",
  "deck": "Materi public expose MTSM memaparkan laba usaha September 2026 berbalik positif jadi Rp797,2 juta, sembari perseroan masih berupaya memenuhi syarat free float saham.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MTSM",
   "Metro Realty",
   "Public Expose",
   "Free Float"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_MTSM_E003_112b1fa0-e70c-4af8-9f56-0a27e85a38c3-20261208170958.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-inpp-dijadwalkan-14-januari-2027-dps-22-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB INPP [Dijadwalkan] 14 Januari 2027, DPS 22 Desember",
  "deck": "INPP menjadwalkan RUPSLB pada 14 Januari 2027. Pemegang saham yang tercatat per 22 Desember 2026 berhak hadir, pemanggilan resmi terbit 23 Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INPP",
   "RUPSLB",
   "Indonesian Paradise Property",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_INPP_E001_df86d725-4770-47bb-ad76-608ddab461ec-20261208165405.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ppln-wakil-komisaris-utama-diganti-nurkholisoh-ibnu-aman",
  "category": "Aksi Korporasi",
  "title": "PPLN: [Wakil Komisaris Utama] Diganti, Nurkholisoh Ibnu Aman",
  "deck": "Suahasil Nazara resmi diberhentikan dari jabatan Wakil Komisaris Utama PPLN sejak 15 September 2026, digantikan Nurkholisoh Ibnu Aman mulai 8 Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPLN",
   "PLN",
   "Dewan Komisaris",
   "Perubahan Pengurus"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_PPLN_E036_d6c81404-de69-47bc-bd95-8080721487c2-20261208164541.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-tetapkan-tujuh-syarat-akuisisi-schroder-oleh-manulife",
  "category": "Pasar Modal",
  "title": "KPPU Tetapkan Tujuh [Syarat] Akuisisi Schroder oleh Manulife",
  "deck": "KPPU mewajibkan Manulife memenuhi tujuh syarat, termasuk transparansi biaya dan kemudahan nasabah pindah manajer investasi, sebelum akuisisi Schroder Indonesia disetujui penuh.",
  "date": "8 Desember 2026",
  "image": "assets/img/rapat-manajer-investasi.jpg",
  "tags": [
   "KPPU",
   "Manulife",
   "Schroder",
   "Akuisisi"
  ],
  "sourceUrl": "https://kppu.go.id/berita/manulife-setujui-tujuh-persyaratan-kppu-atas-akuisisi-schroder",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "akuisisi-tapg-rp75-78-miliar-kuasai-bm-dan-anp",
  "category": "Aksi Korporasi",
  "title": "Akuisisi TAPG Rp75,78 Miliar: [Kuasai] BM dan ANP",
  "deck": "Lewat anak usaha AMP dan PAN, TAPG mengakuisisi saham PT Buana Mudantara dan PT Andalas Nusantara Permai senilai Rp75,78 miliar pada 7 Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TAPG",
   "akuisisi",
   "Triputra Agro Persada",
   "sawit"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_TAPG_E019_900478eb-644a-404c-a601-e06a93f97f41-20261208162618.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "gems-anak-usaha-unsoco-tambah-modal-jadi-rp5-miliar-ganti-nama",
  "category": "Aksi Korporasi",
  "title": "GEMS: Anak Usaha Unsoco [Tambah Modal] jadi Rp5 Miliar, Ganti Nama",
  "deck": "Anak usaha GEMS, PT Unsoco, berganti nama jadi PT Unsoco Sejahtera Logistic dan modal disetornya naik dari Rp1 miliar menjadi Rp5 miliar.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GEMS",
   "Unsoco",
   "anggaran dasar",
   "anak usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_GEMS_E019_457b99a7-1186-4a44-8d16-1830143d1598-20261208161701.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-terstruktur-hd-kedaluwarsa-29-desember-20-produk-berakhir",
  "category": "Aksi Korporasi",
  "title": "Waran Terstruktur HD [Kedaluwarsa] 29 Desember: 20 Produk Berakhir",
  "deck": "KGI Sekuritas (HD) mengingatkan 20 waran terstruktur call atas saham-saham blue chip bakal kedaluwarsa dan diselesaikan tunai pada 29 Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HD",
   "waran terstruktur",
   "KGI Sekuritas",
   "structured warrant"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_HD_E019_16d08b73-25c5-4c3a-8fac-a169baedd86f-20261208161038.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ojk-denda-rlco-rp325-juta-transaksi-afiliasi-tak-sesuai-prosedur",
  "category": "Aksi Korporasi",
  "title": "OJK Denda RLCO Rp325 Juta: [Transaksi Afiliasi] Tak Sesuai Prosedur",
  "deck": "OJK mendenda RLCO Rp325 juta karena penambahan modal Rp44 miliar ke anak usaha RWA dinilai tak memenuhi prosedur transaksi afiliasi.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RLCO",
   "sanksi OJK",
   "transaksi afiliasi",
   "tata kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_RLCO_E023A_ca19b92c-26c9-4eb8-a666-78786a580f66-20261208160805.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "laporan-dana-sukuk-ppgd-rp299-2-miliar-tersalur-100",
  "category": "Aksi Korporasi",
  "title": "Laporan Dana Sukuk PPGD: Rp299,2 Miliar [Tersalur] 100%",
  "deck": "Pegadaian (PPGD) melaporkan dana bersih Rp299,22 miliar dari sukuk mudharabah tahap II 2026 sudah tersalur 100% untuk modal kerja, tanpa sisa dana dan menjadi laporan terakhir untuk emisi ini.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPGD",
   "Pegadaian",
   "sukuk mudharabah",
   "LRPD"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_PPGD_E022_6011b698-dbe1-4431-b8af-f1c015ca2ef3-20261208160337.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "realisasi-dana-obligasi-ppgd-rp365-27-miliar-tersalur-100",
  "category": "Aksi Korporasi",
  "title": "Realisasi Dana Obligasi PPGD Rp365,27 Miliar: [Tersalur] 100%",
  "deck": "Pegadaian melaporkan dana bersih Rp365,27 miliar dari Obligasi Berkelanjutan II Tahap III sudah disalurkan seluruhnya untuk modal kerja, sesuai rencana prospektus.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPGD",
   "Pegadaian",
   "obligasi",
   "penggunaan dana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_PPGD_E022_dd90d433-097a-4307-9f10-459e8a42f886-20261208160307.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "realisasi-dana-sukuk-ppgd-rp355-26-miliar-tersalur-100",
  "category": "Aksi Korporasi",
  "title": "Realisasi Dana Sukuk PPGD Rp355,26 Miliar: [Tersalur] 100%",
  "deck": "Pegadaian melaporkan dana bersih Rp355,26 miliar dari Sukuk Mudharabah Tahap III sudah tersalur seluruhnya untuk modal kerja, tanpa deviasi dari rencana.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPGD",
   "Pegadaian",
   "sukuk",
   "obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_PPGD_E022_eabcb1b1-d682-40ee-9e42-f51f570b526c-20261208160244.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "realisasi-dana-obligasi-ppgd-rp476-62-miliar-tersalur-100",
  "category": "Aksi Korporasi",
  "title": "Realisasi Dana Obligasi PPGD Rp476,62 Miliar: [Tersalur] 100%",
  "deck": "Pegadaian (PPGD) melaporkan dana bersih Rp476,62 miliar dari Obligasi Berkelanjutan VII Tahap III sudah tersalur 100 persen untuk modal kerja penyaluran pinjaman, tanpa sisa dana.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPGD",
   "Pegadaian",
   "obligasi",
   "realisasi dana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_PPGD_E022_57d0ebe3-520c-4621-b5fb-31164d57cea0-20261208160209.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-wika-lanjut-8-desember-gagal-bayar-kupon-ke-21",
  "category": "Aksi Korporasi",
  "title": "Suspensi WIKA Lanjut 8 Desember: [Gagal Bayar] Kupon ke-21",
  "deck": "BEI melanjutkan suspensi saham WIKA di seluruh pasar setelah perseroan menunda bunga ke-21 obligasi dan bagi hasil sukuk yang jatuh tempo 8 Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "suspensi",
   "gagal bayar obligasi",
   "sukuk mudharabah"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_WIKA_B007_5bf77730-21d1-4f64-ab31-36c092cda8b4-20261208155943.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-pipa-11-des-laba-usaha-positif-rights-issue",
  "category": "Aksi Korporasi",
  "title": "Public Expose PIPA 11 Des: Laba Usaha Positif, [Rights Issue]",
  "deck": "Oxala Energy Tbk paparkan materi Public Expose Tahunan 2026 pada 11 Desember: laba usaha kembali positif, rights issue disiapkan untuk danai akuisisi Aztech Pandu Persada.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PIPA",
   "Public Expose",
   "Rights Issue",
   "Akuisisi Aztech"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_PIPA_E003_f8bf425e-7652-4896-bf40-6f704d11524a-20261208155841.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kblv-tanggapi-permintaan-bursa-tidak-ada-informasi-material-baru",
  "category": "Aksi Korporasi",
  "title": "KBLV Tanggapi Permintaan Bursa: [Tidak Ada] Informasi Material Baru",
  "deck": "First Media (KBLV) menjawab permintaan penjelasan BEI soal volatilitas transaksi sahamnya, menyatakan tidak ada informasi material yang belum diungkap ke publik.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KBLV",
   "First Media",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_KBLV_E023A_880bf85e-050a-40d8-8eb9-c8e6559638e8-20261208154538.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dpr-sahkan-uu-kadin-dorong-umkm-naik-kelas",
  "category": "UMKM",
  "title": "DPR Sahkan [UU Kadin], Dorong UMKM Naik Kelas",
  "deck": "DPR resmi mengesahkan UU Kadin 2026 yang memberi Kadin kewenangan membina 65 juta UMKM agar naik kelas dan masuk rantai pasok usaha nasional.",
  "date": "8 Desember 2026",
  "image": "assets/img/dpr-sahkan-uu-kadin-dorong-umkm-naik-kelas.jpg",
  "imageV": "mxeij76u",
  "tags": [
   "UU Kadin",
   "UMKM",
   "DPR RI",
   "Kadin"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482552-uu-kadin-disahkan-fokus-perkuat-umkm-dan-perluas-lapangan-kerja"
 },
 {
  "slug": "sanksi-ojk-ltls-rp25-juta-denda-transaksi-afiliasi-telat-lapor",
  "category": "Aksi Korporasi",
  "title": "Sanksi OJK LTLS Rp25 Juta: [Denda] Transaksi Afiliasi Telat Lapor",
  "deck": "OJK mendenda Lautan Luas Rp25 juta karena telat melaporkan transaksi afiliasi berupa pinjaman antar anak dan asosiasi usaha sejak 2014.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LTLS",
   "OJK",
   "sanksi administratif",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_LTLS_E023A_1f23a82b-71cf-47da-8881-8dc4da74d533-20261208150939.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "paparan-publik-enrg-laba-bersih-9m26-naik-31-ke-us-72-8-juta",
  "category": "Aksi Korporasi",
  "title": "Paparan Publik ENRG: [Laba Bersih] 9M26 Naik 31% ke US$72,8 Juta",
  "deck": "Paparan publik tahunan ENRG digelar 11 Desember 2026, memuat laba bersih 9M2026 naik 31% menjadi US$72,8 juta dan investasi US$200 juta di HighPeak Energy AS.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ENRG",
   "migas",
   "paparan publik",
   "HighPeak Energy"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_ENRG_E003_27c35de8-fe25-4881-8448-1104f59bb736-20261208150922.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "unic-sewa-tangki-timbun-rp4-09-miliar-ke-kias-transaksi-afiliasi",
  "category": "Aksi Korporasi",
  "title": "UNIC Sewa Tangki Timbun Rp4,09 Miliar ke KIAS: [Transaksi Afiliasi]",
  "deck": "UNIC menyewa dua tangki timbun berkapasitas 6.200 ton dari PT Karyaindah Alam Sejahtera, pihak terafiliasi, senilai total Rp4,09 miliar untuk lima bulan.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UNIC",
   "transaksi afiliasi",
   "Unggul Indah Cahaya",
   "KIAS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_UNIC_E025A_386e29f3-af24-4230-a114-bda0b9d7e08b-20261208150635.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-kaqi-22-desember-bahas-kinerja-q3-2026",
  "category": "Aksi Korporasi",
  "title": "Public Expose KAQI 22 Desember: [Bahas] Kinerja Q3 2026",
  "deck": "PT Jantra Grupo Indonesia Tbk (KAQI) akan menggelar Public Expose Tahunan pada 22 Desember 2026 pukul 10.00 WIB, membahas kinerja operasional dan keuangan kuartal III 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KAQI",
   "Public Expose",
   "Bursa Efek Indonesia",
   "Kinerja Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_KAQI_E003_a11a179e-7ea8-40db-821d-e32aa0656531-20261208145800.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smcb-go-private-buyback-rp960-saham-total-rp114-08-m",
  "category": "Aksi Korporasi",
  "title": "SMCB [Go Private]: Buyback Rp960/Saham, Total Rp114,08 M",
  "deck": "SMCB mematok harga pembelian kembali saham publik di Rp960 per saham, nilai maksimal Rp114,08 miliar, untuk merampungkan rencana delisting dari BEI.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMCB",
   "go private",
   "delisting",
   "buyback saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_SMCB_E0X1_9cc1238c-b672-43a8-b6e2-ce3132838c6e-20261208144551.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "buyback-eraa-rp150-miliar-mulai-9-desember-8-maret-2027",
  "category": "Aksi Korporasi",
  "title": "Buyback ERAA Rp150 Miliar: [Mulai] 9 Desember-8 Maret 2027",
  "deck": "Erajaya menyiapkan dana maksimal Rp150 miliar untuk membeli kembali sahamnya sendiri selama 9 Desember 2026 hingga 8 Maret 2027, memakai kebijakan OJK untuk kondisi pasar berfluktuasi signifikan.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERAA",
   "buyback",
   "Erajaya Swasembada",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_ERAA_E006_26aa6658-0e87-444a-9339-378478b9d5de-20261208135717.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-unvrhdcz6a-hd-disesuaikan-efektif-14-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Waran UNVRHDCZ6A HD Disesuaikan: [Efektif] 14 Desember 2026",
  "deck": "KGI Sekuritas menyesuaikan harga dan rasio pelaksanaan waran terstruktur UNVRHDCZ6A akibat dividen tunai UNVR, berlaku efektif 14 Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HD",
   "waran terstruktur",
   "UNVR",
   "KGI Sekuritas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_HD_E019_c0a46cdb-d1ab-426b-af03-a7fa364c1745-20261208135417.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-pipa-oxala-energy-tak-tahu-pemicu-lonjakan-harga",
  "category": "Aksi Korporasi",
  "title": "UMA PIPA: Oxala Energy [Tak Tahu] Pemicu Lonjakan Harga",
  "deck": "PIPA menjawab permintaan penjelasan BEI atas lonjakan transaksi sahamnya: tidak ada fakta material yang belum diungkap, dan pemegang saham utama belum berencana ubah kepemilikan.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PIPA",
   "UMA",
   "Oxala Energy",
   "Keterbukaan Informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_PIPA_E023A_26373950-bb8a-47ae-a92b-8193063a9d9f-20261208132437.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "telkom-solution-raih-empat-penghargaan-idia-awards-2026",
  "category": "Teknologi",
  "title": "Telkom Solution Raih Empat [Penghargaan] IDIA Awards 2026",
  "deck": "Telkom Solution meraih empat penghargaan IDIA Awards 2026 untuk inovasi AI, keamanan siber, cloud, dan transformasi bisnis.",
  "date": "8 Desember 2026",
  "image": "assets/img/telkom-solution-raih-empat-penghargaan-idia-awards-2026.jpg",
  "imageV": "mxec1koc",
  "tags": [
   "Telkom Solution",
   "IDIA Awards",
   "Transformasi Digital",
   "Cyber Security"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482520-telkom-solution-raih-empat-penghargaan-idia-awards-2026"
 },
 {
  "slug": "131-tahun-bri-dari-lawan-rentenir-ke-andalan-umkm",
  "category": "UMKM",
  "title": "131 Tahun BRI, dari Lawan [Rentenir] ke Andalan UMKM",
  "deck": "BRI merayakan 131 tahun berdiri, bermula dari upaya Raden Aria Wirjaatmadja melawan praktik rentenir di Purwokerto pada 1895 hingga kini menjadi andalan pembiayaan UMKM.",
  "date": "8 Desember 2026",
  "image": "assets/img/131-tahun-bri-dari-lawan-rentenir-ke-andalan-umkm.jpg",
  "imageV": "mxec1l73",
  "tags": [
   "BRI",
   "UMKM",
   "sejarah bank",
   "rentenir"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482509-lahir-untuk-membantu-rakyat-kecil-melawan-rentenir-131-tahun-bri-jadi-andalan-u"
 },
 {
  "slug": "bi-indeks-keyakinan-konsumen-capai-119-7-di-november-2026",
  "category": "Makroekonomi",
  "title": "BI: Indeks Keyakinan Konsumen Capai [119,7] di November 2026",
  "deck": "Survei konsumen Bank Indonesia November 2026 menunjukkan Indeks Keyakinan Konsumen 119,7, dengan penilaian kondisi saat ini menguat namun ekspektasi enam bulan ke depan sedikit melemah.",
  "date": "8 Desember 2026",
  "image": "assets/img/pasar-tradisional-pagi.jpg",
  "tags": [
   "Survei Konsumen",
   "Bank Indonesia",
   "Keyakinan Konsumen"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2826726.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "public-expose-sstm-16-des-laba-bersih-2026-diproyeksi-rp16-88-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose SSTM 16 Des: [Laba Bersih] 2026 Diproyeksi Rp16,88 M",
  "deck": "Materi public expose SSTM memproyeksikan laba bersih 2026 Rp16,88 miliar, berbalik dari rugi Rp19,07 miliar pada 2025, meski penjualan diperkirakan turun.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SSTM",
   "Sunson Textile",
   "public expose",
   "laba bersih"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_SSTM_E003_3cccacdc-fb8d-4380-be13-9382a9baf872-20261208103318.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "moya-beli-40-saham-abhi-abhu-rp63-5-miliar-dari-pp-infra-akuisisi",
  "category": "Aksi Korporasi",
  "title": "MOYA Beli 40% Saham ABHI-ABHU Rp63,5 Miliar dari PP Infra [Akuisisi]",
  "deck": "MOYA membeli 40% saham dua anak usaha pengolahan air di Batam dari PT PP Infrastruktur senilai total Rp63,5 miliar, dibayar tunai dari kas internal.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MOYA",
   "akuisisi saham",
   "anak usaha",
   "PP Infrastruktur"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_MOYA_E019_7f5d09ce-7955-4ec8-97f1-c81831db8595-20261208102401.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-smcb-14-januari-2027-delisting-dan-go-private-dimintakan",
  "category": "Aksi Korporasi",
  "title": "RUPSLB SMCB 14 Januari 2027: [Delisting] dan Go Private Dimintakan",
  "deck": "RUPSLB SMCB dijadwalkan 14 Januari 2027 untuk meminta persetujuan pemegang saham independen atas rencana go private, delisting, dan pembelian kembali seluruh saham publik.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMCB",
   "RUPSLB",
   "Delisting",
   "Go Private"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_SMCB_E001_61be1d15-4ef7-4765-8807-b978e4e5223c-20261208101627.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bank-bjb-dan-basarnas-jalin-kerja-sama-layanan-keuangan",
  "category": "Perbankan",
  "title": "bank bjb dan BASARNAS [Jalin] Kerja Sama Layanan Keuangan",
  "deck": "bank bjb dan BASARNAS menandatangani MoU layanan perbankan untuk mendukung operasional pencarian dan pertolongan serta memperluas ekosistem keuangan bank bjb.",
  "date": "8 Desember 2026",
  "image": "assets/img/bank-bjb-dan-basarnas-jalin-kerja-sama-layanan-keuangan.jpg",
  "imageV": "mxe5o0hu",
  "tags": [
   "bank bjb",
   "BASARNAS",
   "MoU perbankan",
   "kerja sama lembaga negara"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482502-bank-bjb-dan-basarnas-jalin-kerja-sama-perkuat-ekosistem-layanan-keuangan"
 },
 {
  "slug": "ucid-presiden-komisaris-kenji-takaku-mundur-efektif-tunggu-rupslb",
  "category": "Aksi Korporasi",
  "title": "UCID: Presiden Komisaris Kenji Takaku Mundur, [Efektif] Tunggu RUPSLB",
  "deck": "Presiden Komisaris Kenji Takaku mengajukan pengunduran diri pada 7 Desember 2026; keberlakuannya menunggu keputusan RUPSLB terdekat.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UCID",
   "Uni-Charm Indonesia",
   "komisaris",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_UCID_E019_21e7a0bc-ff4e-4027-aad6-39c96865e8e2-20261208095018.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "beks-rombak-komite-pemantau-risiko-hendra-suparyadi-lepas-jabatan",
  "category": "Aksi Korporasi",
  "title": "BEKS Rombak Komite Pemantau Risiko, [Hendra Suparyadi] Lepas Jabatan",
  "deck": "Bank Banten (BEKS) mengubah susunan Komite Pemantau Risiko setelah kontrak salah satu anggotanya berakhir 3 Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BEKS",
   "Bank Banten",
   "Komite Pemantau Risiko",
   "Tata Kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_BEKS_E019_3f394815-b2bd-473a-a379-b4d9539c4999-20261208092711.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-terstruktur-zp-jatuh-tempo-30-desember-pelaksanaan-otomatis",
  "category": "Aksi Korporasi",
  "title": "Waran Terstruktur ZP Jatuh Tempo 30 Desember: [Pelaksanaan] Otomatis",
  "deck": "Maybank Sekuritas mengumumkan jatuh tempo 18 waran terstruktur berbasis saham blue chip pada 30 Desember 2026, perdagangan berhenti 28 Desember.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "waran terstruktur",
   "Maybank Sekuritas",
   "structured warrant"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_ZP_E019_63974321-e2c2-4def-9c75-ae291cf9b020-20261208091955.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pamg-jawab-bursa-akui-sanksi-ojk-utang-afiliasi-lunas",
  "category": "Aksi Korporasi",
  "title": "PAMG Jawab Bursa: Akui Sanksi OJK, Utang Afiliasi [Lunas]",
  "deck": "PAMG mengonfirmasi sanksi OJK atas pinjaman tanpa bunga dari pemegang saham pengendali dan menyatakan utang itu sudah dilunasi penuh.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PAMG",
   "sanksi OJK",
   "transaksi afiliasi",
   "tata kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_PAMG_E023A_1a95078d-8cca-4659-91fa-9ad8455010c4-20261208091848.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "shopeepay-gelar-promo-harbolnas-12-12-jajan-mulai-rp10-ribu",
  "category": "Teknologi",
  "title": "ShopeePay Gelar Promo [Harbolnas] 12.12, Jajan Mulai Rp10 Ribu",
  "deck": "ShopeePay menghadirkan voucher jajan Rp10.000, flash sale Rp1, dan cashback dalam kampanye Harbolnas 12.12 yang berlangsung 6-13 Desember 2026.",
  "date": "8 Desember 2026",
  "image": "assets/img/shopeepay-gelar-promo-harbolnas-12-12-jajan-mulai-rp10-ribu.jpg",
  "imageV": "mxe5o11x",
  "tags": [
   "shopeepay",
   "harbolnas 12.12",
   "e-wallet",
   "promo digital"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482474-jangan-lewatkan-harbolnas-1212-shopeepay-jajan-hokben-atau-chatime-rp10-ribu"
 },
 {
  "slug": "dewa-menang-tender-bukit-asam-nilai-kontrak-rp4-2-triliun",
  "category": "Aksi Korporasi",
  "title": "DEWA Menang Tender Bukit Asam, Nilai [Kontrak] Rp4,2 Triliun",
  "deck": "Darma Henwa ditetapkan sebagai pemenang tender jasa pemindahan material dan rehandling batubara dari PT Bukit Asam, dengan total nilai kontrak sekitar Rp4,2 triliun untuk periode hingga 5 tahun.",
  "date": "8 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DEWA",
   "Bukit Asam",
   "tender tambang",
   "kontrak jasa pertambangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261208_DEWA_E019_1578d8e4-548f-439f-9b52-5ded97c2a875-20261208085442.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ri-dan-uruguay-mulai-rundingkan-cepa-bidik-pasar-mercosur",
  "category": "Global",
  "title": "RI dan Uruguay Mulai Rundingkan [CEPA], Bidik Pasar Mercosur",
  "deck": "Indonesia dan Uruguay resmi memulai perundingan kemitraan ekonomi komprehensif pada 7 Desember 2026, langkah pertama Indonesia menuju blok Mercosur di Amerika Selatan.",
  "date": "8 Desember 2026",
  "image": "assets/img/ri-dan-uruguay-mulai-rundingkan-cepa-bidik-pasar-mercosur.jpg",
  "imageV": "mxdz0yee",
  "tags": [
   "CEPA",
   "Uruguay",
   "Mercosur",
   "Kemendag"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indonesia-luncurkan-perundingan-cepa-dengan-uruguay-untuk-penetrasi-pasar-amerika-latin",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "pnm-dorong-pemberdayaan-perempuan-lewat-bunga-mekaar-8",
  "category": "UMKM",
  "title": "PNM Dorong Pemberdayaan Perempuan lewat Bunga Mekaar [8%]",
  "deck": "PNM menggelar Madani Festival di Jambi untuk 1.000 nasabah perempuan, menyosialisasikan program Mekaar yang bunganya dipangkas dari 24 persen menjadi 8 persen.",
  "date": "8 Desember 2026",
  "image": "assets/img/pnm-dorong-pemberdayaan-perempuan-lewat-bunga-mekaar-8.jpg",
  "imageV": "mxdz0yv3",
  "tags": [
   "PNM",
   "Mekaar",
   "UMKM Jambi",
   "Pemberdayaan Perempuan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482484-pnm-perkuat-pemberdayaan-perempuan-lewat-madani-festival-di-jambi"
 },
 {
  "slug": "penetrasi-internet-indonesia-tembus-81-72-persen",
  "category": "Teknologi",
  "title": "Penetrasi Internet Indonesia [Tembus] 81,72 Persen",
  "deck": "Survei APJII 2026 mencatat penetrasi internet nasional naik jadi 81,72 persen, sementara industri ISP didorong fokus pada kualitas layanan dan efisiensi infrastruktur jaringan.",
  "date": "7 Desember 2026",
  "image": "assets/img/penetrasi-internet-indonesia-tembus-81-72-persen.jpg",
  "imageV": "mxdk713l",
  "tags": [
   "internet",
   "ISP",
   "infrastruktur digital",
   "APJII"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482446-optimalisasi-infrastruktur-jadi-kunci-sukses-bisnis-jasa-internet-di-indonesia"
 },
 {
  "slug": "ri-inggris-mulai-bahas-cepa-incar-pasar-baru",
  "category": "Global",
  "title": "RI-Inggris Mulai Bahas [CEPA], Incar Pasar Baru",
  "deck": "Indonesia dan Inggris sepakat memulai pembahasan perjanjian dagang CEPA, berjalan paralel dengan proses aksesi Indonesia ke kelompok dagang CPTPP.",
  "date": "7 Desember 2026",
  "image": "assets/img/ri-inggris-mulai-bahas-cepa-incar-pasar-baru.jpg",
  "imageV": "mxdk71gc",
  "tags": [
   "CEPA",
   "Indonesia-Inggris",
   "CPTPP",
   "perdagangan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482445-indonesiainggris-siapkan-perjanjian-dagang-cepa"
 },
 {
  "slug": "icic-temui-ksp-perkuat-investasi-tiongkok",
  "category": "Industri",
  "title": "ICIC Temui KSP, Perkuat Investasi [Tiongkok]",
  "deck": "Asosiasi pengusaha Tiongkok ICIC menemui Kantor Staf Presiden untuk menjembatani investor dengan sektor infrastruktur, alat berat, dan kelautan Indonesia.",
  "date": "7 Desember 2026",
  "image": "assets/img/icic-temui-ksp-perkuat-investasi-tiongkok.jpg",
  "imageV": "mxdk71sq",
  "tags": [
   "ICIC",
   "investasi Tiongkok",
   "KSP",
   "hilirisasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482444-dukung-asta-cita-icic-siap-jadi-jembatan-investasi-tiongkok-di-indonesia"
 },
 {
  "slug": "public-expose-kras-10-des-laba-tw-iii-naik-246-ke-us-83-1-juta",
  "category": "Aksi Korporasi",
  "title": "Public Expose KRAS 10 Des: [Laba] Tw-III Naik 246% ke US$83,1 Juta",
  "deck": "Krakatau Steel memaparkan materi Public Expose Tahunan 2026 pada 10 Desember di Jakarta, laba Tw-III 2026 melonjak 246% jadi US$83,1 juta.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KRAS",
   "Krakatau Steel",
   "Public Expose",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_KRAS_E003_0dade11d-5f18-43e3-a1b1-0591d8d5d123-20261207223800.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-poly-10-desember-pkpu-7-gugatan-ditolak",
  "category": "Aksi Korporasi",
  "title": "Public Expose POLY 10 Desember: [PKPU] 7 Gugatan Ditolak",
  "deck": "Materi public expose POLY 10 Desember 2026 mengungkap tujuh gugatan PKPU dan satu permohonan pailit yang ditolak pengadilan, serta opini auditor tak memberikan pendapat atas laporan keuangan 2025.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POLY",
   "Public Expose",
   "PKPU",
   "Asia Pacific Fibers"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_POLY_E003_26c63fa4-2151-4bfe-bbb6-2b469856ff66-20261207222306.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-satukan-12-layanan-persaingan-usaha-di-portal-setara",
  "category": "Bisnis",
  "title": "KPPU Satukan 12 Layanan Persaingan Usaha di Portal [SETARA]",
  "deck": "KPPU meluncurkan portal SETARA yang menggabungkan 12 layanan, dari pelaporan dugaan monopoli hingga notifikasi merger dan konsultasi kemitraan UMKM, dalam satu sistem daring.",
  "date": "7 Desember 2026",
  "image": "assets/img/warung-makan.jpg",
  "tags": [
   "KPPU",
   "SETARA",
   "persaingan usaha",
   "UMKM"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-luncurkan-setara-12-layanan-publik-kini-terintegrasi-dalam-satu-portal",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "kppu-denda-pinjaman-online-rp755-miliar-terbesar-di-2026",
  "category": "Bisnis",
  "title": "KPPU Denda Pinjaman Online Rp755 Miliar, [Terbesar] di 2026",
  "deck": "KPPU menjatuhkan total denda Rp772,7 miliar dari 12 putusan perkara sepanjang Januari-November 2026, dengan denda terbesar Rp755 miliar untuk kasus layanan pinjaman online P2P.",
  "date": "7 Desember 2026",
  "image": "assets/img/bisnis-resto.jpg",
  "tags": [
   "KPPU",
   "Persaingan Usaha",
   "Pinjaman Online",
   "Tarif Ojol"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-jatuhkan-denda-rp7272-miliar-dorong-perubahan-tarif-ojol-dan-kebijakan-daerah",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "public-expose-essa-10-des-laba-bersih-naik-140-jadi-us-51-juta",
  "category": "Aksi Korporasi",
  "title": "Public Expose ESSA 10 Des: [Laba Bersih] Naik 140% jadi US$51 Juta",
  "deck": "ESSA gelar Public Expose tahunan 10 Desember 2026. Laba bersih 9M26 melonjak 140% menjadi US$51 juta, dividen tunai naik ke Rp52 per saham.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ESSA",
   "Public Expose",
   "Laporan Keuangan",
   "Dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_ESSA_E003_72a319ef-7f4d-4476-91b6-77d0cbcd21d0-20261207220730.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kemendag-buka-idex-2026-hubungkan-desainer-muda-ke-industri",
  "category": "Industri",
  "title": "Kemendag Buka [IDEx] 2026, Hubungkan Desainer Muda ke Industri",
  "deck": "Kemendag menggelar Indonesia Design Exchange 2026 selama empat hari untuk menjodohkan desainer muda dengan pelaku industri, di tengah ekspor produk kreatif yang disebut mencapai US$5,96 miliar hingga Agustus 2026.",
  "date": "7 Desember 2026",
  "image": "assets/img/buruh-pabrik.jpg",
  "tags": [
   "ekonomi kreatif",
   "ekspor",
   "desain",
   "Kemendag"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kemendag-jembatani-talenta-muda-desain-dengan-dunia-industri",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "diskon-tarif-tol-30-persen-saat-mudik-nataru-2026",
  "category": "Bisnis",
  "title": "Diskon Tarif Tol [30] Persen Saat Mudik Nataru 2026",
  "deck": "Kementerian PU dan BPJT menyiapkan diskon tarif tol 30 persen di 27 ruas untuk libur Natal 2026 dan Tahun Baru 2027, guna menyebar arus kendaraan agar tak menumpuk di satu waktu.",
  "date": "7 Desember 2026",
  "image": "assets/img/diskon-tarif-tol-30-persen-saat-mudik-nataru-2026.jpg",
  "imageV": "mxdk725k",
  "tags": [
   "tarif tol",
   "nataru 2026",
   "bpjt",
   "mudik"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482431-sambut-nataru-2026-diskon-tarif-tol-30-persen-siap-diberlakukan"
 },
 {
  "slug": "kdtn-intan-perdana-sukses-jual-500-000-saham-suara-23-88",
  "category": "Aksi Korporasi",
  "title": "KDTN: Intan Perdana Sukses Jual 1,5 Juta Saham, Suara ke 23,88%",
  "deck": "Laporan baru OJK ungkap transaksi 27 November yang mendahului dua penjualan lain; total tiga transaksi Intan Perdana Sukses capai 1,5 juta saham, hak suara KDTN turun dari 24,00% ke 23,88%.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KDTN",
   "Laporan Kepemilikan Saham",
   "Intan Perdana Sukses",
   "Puri Sentul Permai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-07122026-6186-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-vktr-2026-penjualan-ev-naik-91-yoy",
  "category": "Aksi Korporasi",
  "title": "[Public Expose] VKTR 2026: Penjualan EV Naik 91% YoY",
  "deck": "VKTR merilis materi Public Expose Tahunan 2026: pendapatan penjualan EV naik 91% dan suku cadang naik 41% secara tahunan hingga kuartal III 2026.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VKTR",
   "Public Expose Tahunan",
   "kendaraan listrik",
   "Bakrie Group"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_VKTR_E003_854d4031-426b-4fb9-bf19-d49ba854b2ec-20261207214244.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ppgl-negosiasi-akuisisi-gagal-piutang-pemegang-saham-rp20-m",
  "category": "Aksi Korporasi",
  "title": "PPGL: Negosiasi Akuisisi [Gagal], Piutang Pemegang Saham Rp20 M",
  "deck": "PPGL jelaskan kepada Bursa bahwa negosiasi akuisisi dua perusahaan gagal karena beda pendapat soal struktur dan pendanaan, sementara piutang Rp20 miliar dari divestasi JAYA belum lunas.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPGL",
   "akuisisi",
   "piutang",
   "freight forwarding"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_PPGL_E023A_27f4047c-aa71-48d6-b0bc-9e038c7dabeb-20261207211248.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-ppgl-2-desember-saham-turun-9-87-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "UMA PPGL 2 Desember: Saham Turun 9,87%, [Tak Ada] Info Material",
  "deck": "Bursa Efek Indonesia meminta penjelasan atas lonjakan volume dan anjloknya harga saham PPGL pada 2 Desember 2026. Perseroan membantah ada informasi material yang belum diungkap.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPGL",
   "UMA",
   "volatilitas saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_PPGL_E023A_a78ae49c-776b-46c2-9d34-a328251a3992-20261207210533.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-dgns-revenue-9m26-naik-11-9-rugi-rp4-5-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose DGNS: Revenue 9M26 Naik 11,9%, [Rugi] Rp4,5 Miliar",
  "deck": "DGNS merilis materi Public Expose tahunan: pendapatan 9M2026 naik 11,9 persen jadi Rp132,4 miliar, tapi perseroan rugi Rp4,5 miliar karena beban bunga naik 284 persen.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DGNS",
   "Public Expose",
   "Diagnos Laboratorium",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_DGNS_E003_428efc57-c4a7-4a36-ba77-78f15c31cc1f-20261207204134.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inpc-rombak-komite-pemantau-risiko-dan-komite-audit-efektif-6-des",
  "category": "Aksi Korporasi",
  "title": "INPC: Rombak Komite Pemantau Risiko dan Komite Audit, [Efektif] 6 Des",
  "deck": "Bank Artha Graha mengganti susunan Komite Pemantau Risiko dan Komite Audit lewat SK Direksi yang berlaku sejak 6 Desember 2026 hingga 5 Desember 2029.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INPC",
   "Bank Artha Graha",
   "Komite Pemantau Risiko",
   "Komite Audit"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_INPC_E019_bfdd4fa3-ff38-4b8d-b385-0c27385c8a4a-20261207200649.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "divestasi-foods-unvr-ke-mccormick-rp20-5-triliun-premium-4-75",
  "category": "Aksi Korporasi",
  "title": "Divestasi Foods UNVR ke McCormick Rp20,5 Triliun: [Premium] 4,75%",
  "deck": "Unilever Indonesia merinci ke Bursa bahwa harga jual bisnis Foods ke McCormick senilai Rp20,5 triliun adalah premi 4,75% di atas nilai wajar, dengan RUPS pada 29 Januari 2027.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UNVR",
   "Unilever Indonesia",
   "McCormick",
   "transaksi material"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_UNVR_E023A_e381c800-504c-45e3-90e8-6d80f7495ee4-20261207194331.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inkp-obligasi-dan-sukuk-rp585-miliar-delisting-8-desember",
  "category": "Aksi Korporasi",
  "title": "INKP: Obligasi dan Sukuk Rp585 Miliar [Delisting] 8 Desember",
  "deck": "Obligasi Seri C senilai Rp338,34 miliar dan sukuk mudharabah Seri C senilai Rp247,09 miliar milik INKP dihapus dari perdagangan BEI mulai 8 Desember 2026 karena jatuh tempo.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INKP",
   "obligasi",
   "sukuk mudharabah",
   "jatuh tempo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_INKP_B012_95476c2b-fc25-42ed-9588-6d74510c9f3f-20261207192510.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-elsa-13-januari-2027-pemanggilan-resmi-22-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ELSA 13 Januari 2027: [Pemanggilan] Resmi 22 Desember",
  "deck": "ELSA menjadwalkan RUPSLB elektronik 13 Januari 2027; pemanggilan resmi beserta agenda rapat baru diumumkan 22 Desember 2026.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ELSA",
   "RUPSLB",
   "Elnusa Tbk",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_ELSA_E001_37c310a8-d2b7-4b5b-84b5-48fd5256213b-20261207183226.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "perubahan-dana-ipo-mdla-alihkan-rp23-98-miliar-ke-aam",
  "category": "Aksi Korporasi",
  "title": "Perubahan Dana IPO MDLA: [Alihkan] Rp23,98 Miliar ke AAM",
  "deck": "Direksi Medela Potentia mengalihkan Rp23,98 miliar dana IPO dari setoran modal GoApotik menjadi tambahan modal kerja untuk anak usaha distributor farmasi, Anugrah Argon Medica.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDLA",
   "Medela Potentia",
   "penggunaan dana IPO",
   "GoApotik"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_MDLA_E019_e9f783e4-dc25-42a2-8732-3f79a5d841fb-20261207174424.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rups-bfin-27-november-susunan-direksi-komisaris-baru-ditetapkan",
  "category": "Aksi Korporasi",
  "title": "RUPS BFIN 27 November: [Susunan] Direksi-Komisaris Baru Ditetapkan",
  "deck": "BFI Finance Indonesia menetapkan susunan baru Direksi, Komisaris, dan Dewan Pengawas Syariah menyusul RUPS 27 November 2026, dengan Sutadi sebagai Presiden Direktur dan Francis Lay Sioe Ho sebagai Presiden Komisaris.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BFIN",
   "BFI Finance",
   "Direksi",
   "Komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_BFIN_E019_4062e58a-924c-4726-9be6-a792a06c709c-20261207172949.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dgns-jawab-bursa-soal-volatilitas-tak-ada-info-material-baru",
  "category": "Aksi Korporasi",
  "title": "DGNS Jawab Bursa soal Volatilitas: [Tak Ada] Info Material Baru",
  "deck": "Diagnos Laboratorium Utama (DGNS) menegaskan tak ada fakta material yang belum diungkap di balik volatilitas sahamnya, selain laporan kepemilikan yang sudah terbit 4 Desember.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DGNS",
   "Bursa Efek Indonesia",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_DGNS_E023A_06d7918c-b58b-405c-8294-2a8b5bde2dae-20261207172401.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pamg-jawab-bursa-rugi-rp2-56-miliar-utang-afiliasi-rp43-52-m",
  "category": "Aksi Korporasi",
  "title": "PAMG Jawab Bursa: [Rugi] Rp2,56 Miliar, Utang Afiliasi Rp43,52 M",
  "deck": "PAMG menjelaskan ke Bursa Efek Indonesia soal rugi Rp2,56 miliar, pendapatan turun 10,78%, dan utang ke pemegang saham mayoritas yang naik jadi Rp43,52 miliar.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PAMG",
   "Bima Sakti Pertiwi",
   "Mal Pekanbaru",
   "Keterbukaan Informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_PAMG_E023A_4c37a6b7-26a8-4fb6-b420-5de90c0a3506-20261207171514.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "doid-produksi-tambang-tabang-pulih-ke-87-usai-force-majeure-bayan",
  "category": "Aksi Korporasi",
  "title": "DOID: Produksi Tambang Tabang [Pulih] ke 87% Usai Force Majeure Bayan",
  "deck": "Produksi di site Tabang milik Bayan Group pulih ke sekitar 87% dari level November 2025, setelah force majeure sempat menghentikan operasi BUMA pada kuartal III 2026.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOID",
   "BUMA",
   "pertambangan batu bara",
   "produksi tambang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_DOID_E019_5dadd6e2-02e7-42d6-95ee-b42fbb925453-20261207171056.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pkpu-cahaya-sampurna-adhi-sidang-kelengkapan-pihak-9-desember",
  "category": "Aksi Korporasi",
  "title": "PKPU Cahaya Sampurna ADHI: [Sidang] Kelengkapan Pihak 9 Desember",
  "deck": "ADHI menjawab permintaan penjelasan BEI soal PKPU dari CV Cahaya Sampurna, mengaku belum terima panggilan resmi pengadilan meski sidang digelar 9 Desember.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "PKPU",
   "Adhi Karya",
   "gugatan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_ADHI_E023A_45fb5973-759a-46ce-9d93-7d35ecabc4bf-20261207170948.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-mata-uang-lokal-ri-tembus-us-55-72-miliar-naik-116",
  "category": "Moneter",
  "title": "[Transaksi] Mata Uang Lokal RI Tembus US$55,72 Miliar, Naik 116%",
  "deck": "Bank Indonesia melaporkan transaksi mata uang lokal dengan tujuh negara mitra dagang naik lebih dari dua kali lipat hingga Oktober 2026, seiring perluasan QRIS lintas negara.",
  "date": "7 Desember 2026",
  "image": "assets/img/konpers-bank.jpg",
  "tags": [
   "Bank Indonesia",
   "Kerja Sama Internasional",
   "QRIS Antarnegara",
   "Transaksi Mata Uang Lokal"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2826626.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "ppri-direksi-irsyad-hanif-jual-5-juta-saham-hak-suara-3-72",
  "category": "Aksi Korporasi",
  "title": "PPRI: Direksi Irsyad Hanif [Jual] 5 Juta Saham, Hak Suara 3,72%",
  "deck": "Direktur Paperocks Indonesia, Irsyad Hanif, melepas 5 juta saham PPRI pada 1 Desember 2026 seharga Rp63 per saham, hak suaranya turun dari 4,19 persen menjadi 3,72 persen.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPRI",
   "laporan kepemilikan saham",
   "direksi",
   "divestasi saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-07122026-3166-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fpni-tanggapi-uma-bursa-harga-saham-melonjak-24-6-ke-rp486",
  "category": "Aksi Korporasi",
  "title": "FPNI Tanggapi UMA Bursa: Harga Saham [Melonjak] 24,6% ke Rp486",
  "deck": "Lotte Chemical Titan (FPNI) menegaskan tidak ada informasi material di balik lonjakan harga sahamnya 24,62 persen ke Rp486 pada 2 Desember 2026, menyusul permintaan penjelasan Bursa Efek Indonesia.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FPNI",
   "UMA",
   "Lotte Chemical Titan",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_FPNI_E023A_01d66b66-087b-49b9-a06e-2f543e282910-20261207164648.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cybr-inv-management-tambah-4-15-juta-saham-hak-suara-36-81",
  "category": "Aksi Korporasi",
  "title": "CYBR: INV Management [Tambah] 4,15 Juta Saham, Hak Suara 36,81%",
  "deck": "INV Management Pte Ltd menambah 4,15 juta saham ITSEC Asia (CYBR) lewat 16 kali pembelian pada 19 November hingga 4 Desember 2026, hak suaranya naik menjadi 36,807 persen.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CYBR",
   "ITSEC Asia",
   "kepemilikan saham",
   "INV Management"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-07122026-4688-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-irsx-10-desember-rights-issue-12-39-miliar-saham",
  "category": "Aksi Korporasi",
  "title": "Public Expose IRSX 10 Desember: [Rights Issue] 12,39 Miliar Saham",
  "deck": "Materi Public Expose IRSX memuat laba bersih 9M 2026 Rp33,85 miliar dan rencana rights issue hingga 12,39 miliar saham yang masih menunggu izin OJK.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IRSX",
   "Public Expose",
   "Rights Issue",
   "Folago Global Nusantara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_IRSX_E003_ac398512-cfd9-493e-b7b5-9a48ee68e58a-20261207163821.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-yupi-dijadwalkan-13-januari-2027-dps-21-desember-2026",
  "category": "Aksi Korporasi",
  "title": "RUPSLB YUPI Dijadwalkan 13 Januari 2027, [DPS] 21 Desember 2026",
  "deck": "YUPI menjadwalkan RUPSLB pada 13 Januari 2027. Pemegang saham berhak hadir adalah yang tercatat di daftar pemegang saham per 21 Desember 2026.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "YUPI",
   "RUPSLB",
   "Yupi Indo Jelly Gum",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_YUPI_E001_d43021ec-9b2e-419a-a81d-5ddb2bcc4644-20261207163548.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "buyback-nobu-rp50-miliar-pembelian-mulai-7-desember",
  "category": "Aksi Korporasi",
  "title": "Buyback NOBU Rp50 Miliar: [Pembelian] Mulai 7 Desember",
  "deck": "NOBU akan membeli kembali sahamnya senilai maksimal Rp50 miliar pada 7 Desember 2026 sampai 6 Maret 2027 memakai dana internal.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NOBU",
   "buyback saham",
   "Bank Nationalnobu",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_NOBU_E006_3021aae4-d176-488d-8cf9-c024b02da720-20261207162513.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jecx-same-dan-msl-berencana-tambah-kepemilikan-saham",
  "category": "Aksi Korporasi",
  "title": "JECX: SAME dan MSL Berencana [Tambah] Kepemilikan Saham",
  "deck": "Dua pemegang saham JECX, SAME (35,75%) dan MSL (9,21%), menyatakan berencana menambah kepemilikan saham, menjawab permintaan penjelasan Bursa atas volatilitas transaksi saham JECX.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JECX",
   "pemegang saham",
   "volatilitas saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_JECX_E023A_9a49a9fc-248e-444a-9cad-cf9e6f691bb7-20261207161238.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bebs-direktur-madya-yuni-santosa-mundur-rups-jadi-penentu",
  "category": "Aksi Korporasi",
  "title": "BEBS: Direktur Madya Yuni Santosa Mundur, [RUPS] Jadi Penentu",
  "deck": "Direktur BEBS Madya Yuni Santosa mengajukan pengunduran diri efektif menunggu persetujuan RUPS, jadwal rapat belum diumumkan.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BEBS",
   "pergantian direksi",
   "RUPS",
   "Berkah Beton Sadaya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_BEBS_E019_f8be1ed7-aa3e-457a-8776-73299493429e-20261207160705.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "komisaris-independen-bebs-mundur-rups-jadi-penentu",
  "category": "Aksi Korporasi",
  "title": "Komisaris Independen BEBS Mundur, [RUPS] Jadi Penentu",
  "deck": "Komisaris Independen BEBS, Gilman Pradana Nugraha, mundur sejak 4 April 2025; persetujuan menunggu RUPS yang belum dijadwalkan, baru diumumkan 19 bulan kemudian.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BEBS",
   "Komisaris Independen",
   "RUPS",
   "Tata Kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_BEBS_E019_5932b118-8a38-4d7a-8154-05cf9bf697c7-20261207160638.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "direktur-bebs-ronny-soleh-pahlevi-mundur-rups-jadi-penentu",
  "category": "Aksi Korporasi",
  "title": "Direktur BEBS Ronny Soleh Pahlevi [Mundur], RUPS Jadi Penentu",
  "deck": "Surat pengunduran diri Direktur BEBS bertanggal April 2025 baru diproses perseroan 18 bulan kemudian, Oktober 2026.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BEBS",
   "pengunduran diri direktur",
   "tata kelola perusahaan",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_BEBS_E019_574db22a-8074-4882-a432-9c89cd15225b-20261207160544.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "srtg-edwin-soeryadjaya-tambah-688-500-saham-hak-suara-36-18",
  "category": "Aksi Korporasi",
  "title": "SRTG: Edwin Soeryadjaya [Tambah] 688.500 Saham, Hak Suara 36,18%",
  "deck": "Komisaris SRTG Edwin Soeryadjaya membeli 688.500 saham lewat perjanjian repo pada 3-4 Desember 2026, hak suaranya naik tipis jadi 36,1771%.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SRTG",
   "Edwin Soeryadjaya",
   "kepemilikan saham",
   "komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-07122026-3624-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dematerialisasi-gmtd-pemegang-saham-fisik-wajib-lapor-sebelum-2030",
  "category": "Aksi Korporasi",
  "title": "[Dematerialisasi] GMTD: Pemegang Saham Fisik Wajib Lapor Sebelum 2030",
  "deck": "GMTD memulai dematerialisasi saham fisik sesuai POJK 9/2025. Pemegang saham warkat wajib mengonversi sahamnya lewat BAE PT Sharestar Indonesia sebelum 6 Mei 2030.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GMTD",
   "dematerialisasi saham",
   "POJK 9/2025",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_GMTD_E019_56cbd904-eccb-4e3c-a620-dc0b838c40bf-20261207160155.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "akuisisi-agii-7-desember-sgi-kuasai-99-9-saham-samabayu-mandala",
  "category": "Aksi Korporasi",
  "title": "Akuisisi AGII 7 Desember: SGI [Kuasai] 99,9% Saham Samabayu Mandala",
  "deck": "Anak usaha AGII, SGI, membeli 48.678 saham (39,9%) PT Samabayu Mandala dari pemegang saham minoritas, menjadikan kepemilikan SGI di SBM 99,9% dan kepemilikan tidak langsung AGII 99,81%.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AGII",
   "Samator Indo Gas",
   "akuisisi",
   "Samabayu Mandala"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_AGII_E019_45096626-8264-4125-a01b-ae2f94836e95-20261207155503.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-bull-10-des-roe-naik-ke-28-2-armada-20-kapal",
  "category": "Aksi Korporasi",
  "title": "Public Expose BULL 10 Des: [ROE] Naik ke 28,2%, Armada 20 Kapal",
  "deck": "Materi public expose BULL menunjukkan ROE naik ke 28,2 persen pada sembilan bulan pertama 2026 dan rencana armada bertambah jadi 20 kapal akhir tahun.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BULL",
   "public expose",
   "kinerja keuangan",
   "FPSO"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_BULL_E003_bdbbec18-3f70-4815-8c16-fd063442f0b1-20261207155417.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pura-cgs-international-jual-2-3-juta-saham-hak-suara-ke-5-96",
  "category": "Aksi Korporasi",
  "title": "PURA: CGS International [Jual] 2,3 Juta Saham, Hak Suara ke 5,96%",
  "deck": "CGS International Securities Singapore melepas 2,3 juta saham PURA pada 1 Desember 2026 seharga Rp26 per saham, hak suaranya turun dari 6,00% jadi 5,96%.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PURA",
   "kepemilikan saham",
   "CGS International",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-07122026-6302-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "klarifikasi-bursa-gzco-3-desember-tak-ada-fakta-material",
  "category": "Aksi Korporasi",
  "title": "Klarifikasi Bursa GZCO 3 Desember: [Tak Ada] Fakta Material",
  "deck": "Gozco menjawab permintaan Bursa soal lonjakan saham GZCO 3 Desember 2026: tak ada fakta material baru dan tak ada rencana aksi korporasi dalam 3 bulan ke depan.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GZCO",
   "Gozco Plantations",
   "unusual market activity",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_GZCO_E023A_4b676c1f-3ffe-4655-9a9b-690fee6dbe06-20261207151905.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-temukan-harga-lauk-mbg-di-balikpapan-lampaui-het",
  "category": "Bisnis",
  "title": "KPPU Temukan Harga Lauk MBG di Balikpapan Lampaui [HET]",
  "deck": "KPPU menemukan harga sejumlah bahan pangan program Makan Bergizi Gratis di Balikpapan melebihi harga eceran tertinggi, terutama saat hari besar keagamaan, karena pasokan lokal terbatas.",
  "date": "7 Desember 2026",
  "image": "assets/img/rumah-subsidi.jpg",
  "tags": [
   "MBG",
   "KPPU",
   "Balikpapan",
   "HET"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-cermati-rantai-pasok-dan-kemitraan-program-mbg-di-balikpapan",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "tpid-sumut-siapkan-lima-langkah-jaga-harga-pangan-nataru",
  "category": "Makroekonomi",
  "title": "TPID Sumut Siapkan [Lima] Langkah Jaga Harga Pangan Nataru",
  "deck": "Pemerintah pusat, Pemprov Sumatera Utara, dan Bank Indonesia menyepakati lima langkah jaga harga pangan dan empat langkah digitalisasi daerah menjelang Natal dan Tahun Baru.",
  "date": "7 Desember 2026",
  "image": "assets/img/petani-sawah.jpg",
  "tags": [
   "Inflasi",
   "Sumatera Utara",
   "TPID",
   "Digitalisasi Daerah"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7288/sinergi-tpid-tp2dd-se-sumatera-utara-menjaga-stabilitas-harga-menjelang-hbkn-serta-mendorong-perluasan-digitalisasi-pemerintah-daerah",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "uang-primer-adjusted-ri-melambat-ke-4-3-pada-november",
  "category": "Moneter",
  "title": "Uang Primer Adjusted RI Melambat ke [4,3%] pada November",
  "deck": "Pertumbuhan uang primer adjusted Bank Indonesia melambat jadi 4,3 persen pada November 2026, dari 7,0 persen bulan sebelumnya, dengan nilai Rp2.227,5 triliun.",
  "date": "7 Desember 2026",
  "image": "assets/img/ruang-dealing.jpg",
  "tags": [
   "Bank Indonesia",
   "uang primer",
   "likuiditas",
   "moneter"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2826526.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "dividen-interim-skrn-rp6-per-saham-cair-22-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim SKRN Rp6 per Saham, [Cair] 22 Desember",
  "deck": "Superkrane Mitra Utama (SKRN) membagikan dividen interim Rp6 per saham, total Rp42,7 miliar, dibayarkan 22 Desember 2026.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SKRN",
   "dividen interim",
   "aksi korporasi",
   "jadwal dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_SKRN_E007_7b129bb6-cae7-4561-97bc-12ce5d778c8d-20261207144934.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "soal-volatilitas-saham-bmbl-tidak-ada-informasi-material",
  "category": "Aksi Korporasi",
  "title": "Soal Volatilitas Saham, BMBL: [Tidak Ada] Informasi Material",
  "deck": "BEI meminta penjelasan BMBL atas lonjakan transaksi sahamnya. Perseroan menjawab tidak ada informasi atau rencana apa pun yang belum diungkapkan.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BMBL",
   "volatilitas saham",
   "keterbukaan informasi",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_BMBL_E023A_943bb21b-8347-4c54-b1c6-6206ff9e12d9-20261207143205.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pnm-raih-penghargaan-reputasi-asean-lewat-program-mekaar",
  "category": "BUMN",
  "title": "PNM Raih Penghargaan Reputasi ASEAN Lewat Program [Mekaar]",
  "deck": "PNM meraih penghargaan ASEAN Corporate Reputation Leadership 2026 atas konsistensi menjalankan program pemberdayaan perempuan prasejahtera, Mekaar.",
  "date": "7 Desember 2026",
  "image": "assets/img/pnm-raih-penghargaan-reputasi-asean-lewat-program-mekaar.jpg",
  "imageV": "mxd00qjb",
  "tags": [
   "PNM",
   "Mekaar",
   "APCR 2026",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482378-pnm-raih-penghargaan-asean-corporate-reputation-leadership-apcr-2026"
 },
 {
  "slug": "plan-direksi-antonyo-jual-2-8-juta-saham-via-repo-suara-ke-0-36",
  "category": "Aksi Korporasi",
  "title": "PLAN: Direksi Antonyo [Jual] 2,8 Juta Saham via Repo, Suara ke 0,36%",
  "deck": "Direksi PLAN lepas 2,8 juta saham via repo dua hari beruntun, hak suaranya tergerus ke 0,36 persen setelah sebelumnya juga turun akhir November.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PLAN",
   "laporan kepemilikan",
   "insider",
   "divestasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-07122026-4427-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jaringan-telkom-di-papua-pulih-bertahap-dua-titik-menyusul",
  "category": "BUMN",
  "title": "Jaringan Telkom di Papua [Pulih] Bertahap, Dua Titik Menyusul",
  "deck": "BTS Telkomsel di Jayapura, Maybrat, dan Timika sudah normal, sementara Sorong dan Manokwari ditargetkan pulih 7-8 Desember 2026.",
  "date": "7 Desember 2026",
  "image": "assets/img/jaringan-telkom-di-papua-pulih-bertahap-dua-titik-menyusul.jpg",
  "imageV": "mxd00qx7",
  "tags": [
   "Telkom",
   "Papua",
   "Telkomsel",
   "IndiHome"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482373-layanan-berangsur-pulih-telkomgroup-kebut-pemulihan-jaringan-terdampak-di-papua"
 },
 {
  "slug": "atla-direksi-yophi-iswanto-jual-34-9-juta-saham-suara-16-37",
  "category": "Aksi Korporasi",
  "title": "ATLA: Direksi Yophi Iswanto [Jual] 34,9 Juta Saham, Suara 16,37%",
  "deck": "Direksi ATLA Yophi Kurniawan Iswanto melepas 34,875 juta saham lewat perjanjian jual-beli kembali pada 4 Desember 2026, hak suaranya turun dari 16,93% menjadi 16,37%.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATLA",
   "laporan kepemilikan",
   "direksi",
   "repo saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-07122026-3380-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-ifii-10-desember-laba-bersih-9m2026-naik-2-7",
  "category": "Aksi Korporasi",
  "title": "Public Expose IFII 10 Desember: [Laba Bersih] 9M2026 Naik 2,7%",
  "deck": "Materi Paparan Publik Tahunan IFII menunjukkan laba bersih sembilan bulan 2026 naik ke Rp158,7 miliar, dengan target penjualan setahun tumbuh di atas 10 persen.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IFII",
   "public expose",
   "laba bersih",
   "ekspor MDF"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_IFII_E003_3b0a0baa-b164-44de-adc5-0131523f7a12-20261207135134.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "atla-komisaris-rudi-sutantra-jual-10-juta-saham-suara-38-27",
  "category": "Aksi Korporasi",
  "title": "ATLA: Komisaris Rudi Sutantra Jual 10 Juta Saham, Suara 38,27%",
  "deck": "Rudi Sutantra melepas 10 juta saham ATLA pada 4 Desember 2026 seharga Rp18 per saham, hak suaranya turun dari 38,43% menjadi 38,27%.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATLA",
   "komisaris",
   "penjualan saham",
   "kepemilikan saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-07122026-3954-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-baja-dicabut-7-desember-saham-aktif-lagi-di-sesi-ii",
  "category": "Aksi Korporasi",
  "title": "Suspensi BAJA Dicabut 7 Desember, Saham [Aktif] Lagi di Sesi II",
  "deck": "BEI membuka kembali perdagangan saham BAJA mulai Sesi II, Senin 7 Desember 2026, setelah Saranacentral Bajatama memenuhi kewajiban yang jadi penyebab suspensi sejak 27 November 2026.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BAJA",
   "suspensi saham",
   "BEI",
   "free float"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_BAJA_B007_399fce12-5966-4d75-a6e2-541a684cf3cb-20261207133520.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-saham-king-dicabut-7-desember-perdagangan-aktif-lagi",
  "category": "Aksi Korporasi",
  "title": "Suspensi Saham KING [Dicabut] 7 Desember, Perdagangan Aktif Lagi",
  "deck": "BEI mencabut suspensi saham PT Hoffmen Cleanindo Tbk (KING) mulai sesi II, Senin 7 Desember 2026, setelah kewajiban terkait sanksi free float dipenuhi.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KING",
   "suspensi saham",
   "BEI",
   "free float"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_KING_B007_799439eb-10b6-420f-b6a5-c12496522617-20261207133458.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-kpig-dibuka-7-desember-saham-kembali-aktif",
  "category": "Aksi Korporasi",
  "title": "Suspensi KPIG Dibuka 7 Desember: Saham Kembali [Aktif]",
  "deck": "Bursa membuka kembali perdagangan saham KPIG mulai sesi II, Senin 7 Desember 2026, setelah emiten memenuhi kewajiban terkait sanksi suspensi akibat data free float yang keliru.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KPIG",
   "suspensi saham",
   "free float",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_KPIG_B007_305ee31a-b294-47ba-a0b7-e136d2861fc0-20261207133439.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mtel-keluar-dari-indeks-msci-imbas-konsentrasi-saham",
  "category": "Aksi Korporasi",
  "title": "MTEL: [Keluar] dari Indeks MSCI Imbas Konsentrasi Saham",
  "deck": "MTEL sebut tidak ada info material baru, tapi akui sahamnya keluar dari indeks MSCI Small Cap pada 1 Desember 2026 akibat status konsentrasi pemegang saham (HSC).",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MTEL",
   "Bursa Efek Indonesia",
   "MSCI",
   "Buyback Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_MTEL_E023A_6424e959-a57e-4afd-98f5-c70c9f636a6d-20261207130129.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "revisi-lk-menn-pendapatan-rp543-3-juta-utang-tembus-rp19-7-miliar",
  "category": "Aksi Korporasi",
  "title": "Revisi LK MENN: Pendapatan Rp543,3 Juta, [Utang] Tembus Rp19,7 Miliar",
  "deck": "MENN jelaskan ke Bursa kenapa laporan keuangannya direvisi dari nihil pendapatan jadi Rp543,3 juta, sementara utang usaha melonjak ke Rp19,74 miliar dengan kas hanya Rp385,7 juta.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MENN",
   "laporan keuangan",
   "revisi LK",
   "likuiditas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_MENN_E023A_bbfb676c-d47c-48ff-8a40-92a193b586ba-20261207120633.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "petani-malang-genjot-panen-ke-18-kali-setahun",
  "category": "UMKM",
  "title": "Petani Malang Genjot Panen ke [18] Kali Setahun",
  "deck": "Program TAMENG binaan Petrokimia Gresik di Desa Tawangargo, Malang, mendorong petani panen hingga 18 kali setahun dan hemat air 65 persen, menarik perhatian tim Ketahanan Pangan.",
  "date": "7 Desember 2026",
  "image": "assets/img/petani-malang-genjot-panen-ke-18-kali-setahun.jpg",
  "imageV": "mxd00rab",
  "tags": [
   "petani",
   "TAMENG",
   "Petrokimia Gresik",
   "Malang"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482358-tameng-binaan-petrokimia-gresik-dorong-kemandirian-petani"
 },
 {
  "slug": "transaksi-valas-bali-tembus-rp6-26-triliun",
  "category": "Moneter",
  "title": "Transaksi [Valas] Bali Tembus Rp6,26 Triliun",
  "deck": "Penukaran uang asing di money changer Bali capai Rp6,26 triliun pada triwulan I-2026, turun 4,43 persen akibat gangguan penerbangan turis dari Timur Tengah.",
  "date": "7 Desember 2026",
  "image": "assets/img/transaksi-valas-bali-tembus-rp6-26-triliun.jpg",
  "imageV": "mxd00rmp",
  "tags": [
   "valas",
   "bank indonesia",
   "wisatawan",
   "bali"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482357-transaksi-penukaran-mata-uang-asing-di-bali-tembus-rp626-triliun"
 },
 {
  "slug": "dividen-interim-arci-rp6-per-saham-cair-22-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim ARCI Rp6/Saham: Cum Dividen [Direvisi] ke 15 Desember",
  "deck": "ARCI mengoreksi jadwal dividen interim Rp6 per saham: cum dividen mundur ke 15 Desember di pasar reguler dan 17 Desember di pasar tunai, pembayaran tetap 22 Desember 2026.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARCI",
   "dividen interim",
   "koreksi jadwal",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_ARCI_E007_6056dba3-e772-406a-a80f-fbecbff2fa00-20261207113353.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cadangan-devisa-ri-naik-ke-us-147-9-miliar-november",
  "category": "Moneter",
  "title": "Cadangan Devisa RI [Naik] ke US$147,9 Miliar November",
  "deck": "Cadangan devisa Indonesia naik menjadi US$147,9 miliar pada akhir November 2026, didukung penerbitan sukuk dan obligasi global pemerintah di tengah pembayaran utang luar negeri yang jatuh tempo.",
  "date": "7 Desember 2026",
  "image": "assets/img/rupiah-kurs.jpg",
  "tags": [
   "cadangan devisa",
   "Bank Indonesia",
   "rupiah",
   "utang luar negeri"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2826426.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "mrat-direksi-jodi-andrea-tambah-17-400-saham-hak-suara-0-44",
  "category": "Aksi Korporasi",
  "title": "MRAT: Direksi Jodi Andrea [Tambah] 17.400 Saham, Hak Suara 0,44%",
  "deck": "Direksi Mustika Ratu menambah kepemilikan tidak langsung sebanyak 17.400 saham dalam tiga transaksi awal Desember, hak suaranya naik dari 0,04% menjadi 0,44%.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MRAT",
   "Mustika Ratu",
   "kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-07122026-7732-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "go-private-igar-buyback-rp1-200-jadwal-bayar-4-tahap-ke-2027",
  "category": "Aksi Korporasi",
  "title": "Go Private IGAR: [Buyback] Rp1.200, Jadwal Bayar 4 Tahap ke 2027",
  "deck": "RUPSLB go private dan delisting IGAR digelar 9 Desember, buyback 155,66 juta saham publik seharga Rp1.200 per saham dibayar empat tahap hingga 2 November 2027.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IGAR",
   "go private",
   "buyback saham",
   "delisting"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_IGAR_E019_f4326e55-153b-40d8-9e3a-7fab306319bc-20261207101322.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "telkom-bidik-investasi-pusat-data-ai-di-forum-naf-2026",
  "category": "Teknologi",
  "title": "Telkom Bidik Investasi [Pusat Data] AI di Forum NAF 2026",
  "deck": "TelkomGroup menjajaki peluang investasi pusat data AI di New Asia Forum 2026 Bali, seiring arahan Danantara menjadikan bisnis ini prioritas dengan peta jalan yang terukur.",
  "date": "7 Desember 2026",
  "image": "assets/img/telkom-bidik-investasi-pusat-data-ai-di-forum-naf-2026.jpg",
  "imageV": "mxcraxka",
  "tags": [
   "Telkom",
   "Data Center",
   "AI",
   "Danantara"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482343-naf-2026-telkomgroup-bidik-peluang-investasi-data-center-siapkan-infrastruktur"
 },
 {
  "slug": "public-expose-agii-10-desember-laba-bersih-9m26-melonjak-79",
  "category": "Aksi Korporasi",
  "title": "Public Expose AGII 10 Desember: Laba Bersih 9M26 [Melonjak] 79%",
  "deck": "Materi Public Expose 2026 AGII menunjukkan laba bersih 9M26 naik 79 persen ke Rp114,3 miliar, didorong efisiensi biaya dan penurunan utang.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AGII",
   "Samator Indo Gas",
   "Public Expose",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_AGII_E003_d192a39c-ac0d-4af9-87c4-b592af36dfb3-20261207095420.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "prdl-klarifikasi-tak-ada-info-material-di-balik-lonjakan-saham",
  "category": "Aksi Korporasi",
  "title": "PRDL [Klarifikasi]: Tak Ada Info Material di Balik Lonjakan Saham",
  "deck": "PRDL menjawab permintaan penjelasan Bursa soal lonjakan harga dan transaksi sahamnya pada 2 Desember 2026, menegaskan tidak ada info material maupun rencana aksi korporasi.",
  "date": "7 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PRDL",
   "Bursa Efek Indonesia",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261207_PRDL_E023A_71271b9c-e4ce-4b9b-8c86-4fee41e5bd34-20261207071954.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pertamina-kirim-32-500-liter-air-bersih-ke-balikpapan",
  "category": "Energi",
  "title": "Pertamina Kirim [32.500] Liter Air Bersih ke Balikpapan",
  "deck": "Pertamina Patra Niaga mengirim 32.500 liter air bersih dan 200 dus air mineral untuk empat kelurahan sekitar Kilang Balikpapan yang kesulitan air bersih.",
  "date": "6 Desember 2026",
  "image": "assets/img/pertamina-kirim-32-500-liter-air-bersih-ke-balikpapan.jpg",
  "imageV": "mxc3o3h9",
  "tags": [
   "Pertamina",
   "Kilang Balikpapan",
   "air bersih",
   "CSR"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482306-pertamina-patra-niaga-salurkan-bantuan-air-bersih-bagi-warga-balikpapan"
 },
 {
  "slug": "kek-industropolis-batang-dorong-ekonomi-lewat-sport-tourism",
  "category": "Industri",
  "title": "KEK Industropolis Batang Dorong Ekonomi Lewat [Sport Tourism]",
  "deck": "Industropolis Run 2026 di KEK Batang diikuti 2.026 pelari, menandai strategi kawasan industri memadukan sport tourism dengan promosi investasi dan UMKM lokal.",
  "date": "6 Desember 2026",
  "image": "assets/img/kek-industropolis-batang-dorong-ekonomi-lewat-sport-tourism.jpg",
  "imageV": "mxc3o3ul",
  "tags": [
   "KEK Industropolis Batang",
   "sport tourism",
   "kawasan industri",
   "UMKM"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482299-industropolis-run-2026-wadah-sport-tourism-dan-promosi-investasi"
 },
 {
  "slug": "rupslb-rlco-3-desember-2026-direktur-baru-diangkat",
  "category": "Aksi Korporasi",
  "title": "RUPSLB RLCO 3 Desember 2026: [Direktur] Baru Diangkat",
  "deck": "RUPSLB RLCO pada 3 Desember 2026 menyetujui pengangkatan Chanatta Triumnack sebagai direktur baru, tanpa ada direksi atau komisaris yang mundur.",
  "date": "6 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RLCO",
   "Perubahan Direksi",
   "RUPSLB",
   "Abadi Lestari Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261206_RLCO_E036_f71626f9-2024-49f8-b6f9-b1e6caa64d96-20261206225212.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dirut-bank-bjb-raih-penghargaan-transformasi-digital",
  "category": "Perbankan",
  "title": "Dirut bank bjb Raih [Penghargaan] Transformasi Digital",
  "deck": "Direktur Utama bank bjb Ayi Subarna menerima People of The Year 2026 dari Metro TV atas inovasi digitalisasi akses pembiayaan masyarakat.",
  "date": "6 Desember 2026",
  "image": "assets/img/dirut-bank-bjb-raih-penghargaan-transformasi-digital.jpg",
  "imageV": "mxc3o4et",
  "tags": [
   "bank bjb",
   "Ayi Subarna",
   "Perbankan Digital",
   "People of The Year 2026"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482281-dirut-bank-bjb-raih-people-of-the-year-2026-perkuat-perbankan-digital-inklusif"
 },
 {
  "slug": "oecd-soroti-kesiapan-infrastruktur-chip-indonesia",
  "category": "Industri",
  "title": "OECD Soroti Kesiapan [Infrastruktur] Chip Indonesia",
  "deck": "OECD menilai ekosistem semikonduktor Indonesia masih tahap awal, dengan kontribusi ke PDB di bawah 0,1 persen, dan mendorong perbaikan infrastruktur serta talenta.",
  "date": "6 Desember 2026",
  "image": "assets/img/oecd-soroti-kesiapan-infrastruktur-chip-indonesia.jpg",
  "imageV": "mxblyyf6",
  "tags": [
   "semikonduktor",
   "OECD",
   "Airlangga Hartarto",
   "RPJMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482238-oecd-soroti-kesiapan-infrastruktur-dan-talenta-pemerintah-perkuat-ekosistem-semikonduktor-nasional"
 },
 {
  "slug": "produk-hilirisasi-sawit-jatim-tembus-pasar-arab-saudi",
  "category": "Industri",
  "title": "Produk [Hilirisasi] Sawit Jatim Tembus Pasar Arab Saudi",
  "deck": "Produk olahan sawit asal Jawa Timur dikirim ke Jeddah, Arab Saudi, awal Desember 2026, sebagai langkah memperluas pasar ekspor ke Timur Tengah.",
  "date": "6 Desember 2026",
  "image": "assets/img/produk-hilirisasi-sawit-jatim-tembus-pasar-arab-saudi.jpg",
  "imageV": "mxbh3rva",
  "tags": [
   "sawit",
   "ekspor",
   "hilirisasi",
   "arab saudi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482209-hilirisasi-sawit-jatim-produk-olahan-dikirim-ke-jeddah"
 },
 {
  "slug": "pnm-perkuat-pendanaan-jaga-bunga-mekaar-8",
  "category": "UMKM",
  "title": "PNM Perkuat Pendanaan Jaga Bunga Mekaar [8%]",
  "deck": "PNM menata ulang sumber pendanaan dari bank, pasar modal, dan pemerintah agar bunga Mekaar yang turun ke 8 persen tetap bisa dipertahankan tanpa mengganggu layanan ke nasabah.",
  "date": "6 Desember 2026",
  "image": "assets/img/pnm-perkuat-pendanaan-jaga-bunga-mekaar-8.jpg",
  "imageV": "mxbap0e3",
  "tags": [
   "PNM Mekaar",
   "KPPS",
   "UMKM",
   "pembiayaan mikro"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482196-jaga-keberlanjutan-kpps-8-pnm-perkuat-strategi-pendanaan-untuk-dukung-ekonomi"
 },
 {
  "slug": "pemerintah-siapkan-rp1-28-triliun-untuk-25-juta-warga-tanpa-rekening",
  "category": "Perbankan",
  "title": "Pemerintah Siapkan [Rp1,28 Triliun] untuk 25 Juta Warga Tanpa Rekening",
  "deck": "Survei 2025 mencatat literasi keuangan syariah baru 43 persen, sementara 25 juta warga dewasa belum punya rekening bank. Pemerintah siapkan stimulus Rp1,28 triliun untuk dorong rekening baru.",
  "date": "6 Desember 2026",
  "image": "assets/img/teller-bank.jpg",
  "tags": [
   "literasi keuangan",
   "keuangan syariah",
   "inklusi keuangan",
   "rekening bank"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7286/perkuat-literasi-keuangan-dan-kualitas-sdm-sesmenko-susiwijono-dorong-generasi-muda-siap-hadapi-masa-depan",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "dividen-interim-bsbk-rp2-per-saham-cair-23-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim BSBK Rp2 per Saham, Cair 22 Desember",
  "deck": "BSBK merevisi jadwal dividen interim Rp2 per saham: pembayaran dipercepat ke 22 Desember, recording date dimajukan ke 17 Desember, dari rencana awal 23 dan 18 Desember.",
  "date": "5 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BSBK",
   "dividen interim",
   "jadwal dividen",
   "Wulandari Bangun Laksana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261205_BSBK_E019_575aa660-5055-4ef4-983a-56b5eb0312d9-20261205234924.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pertamina-perketat-pengawasan-kilang-balikpapan",
  "category": "Energi",
  "title": "Pertamina [Perketat] Pengawasan Kilang Balikpapan",
  "deck": "Pertamina Patra Niaga memperketat pemantauan fasilitas di Kilang Balikpapan setelah situasi darurat di Tank Farm R3, sembari memastikan penyaluran BBM dan stok tetap normal.",
  "date": "5 Desember 2026",
  "image": "assets/img/pertamina-perketat-pengawasan-kilang-balikpapan.jpg",
  "imageV": "mxao7af8",
  "tags": [
   "pertamina",
   "kilang balikpapan",
   "bbm",
   "keselamatan kerja"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482158-pasca-insiden-tank-farm-pertamina-tingkatkan-pemantauan-fasilitas-kilang"
 },
 {
  "slug": "pertamina-insiden-tangki-kilang-balikpapan-tak-ada-korban",
  "category": "Energi",
  "title": "Pertamina: Insiden Tangki Kilang Balikpapan Tak Ada [Korban]",
  "deck": "Pertamina Patra Niaga memastikan insiden di Tank Farm R3 Kilang Balikpapan tidak menimbulkan korban jiwa dan warga sekitar tidak perlu dievakuasi.",
  "date": "5 Desember 2026",
  "image": "assets/img/pertamina-insiden-tangki-kilang-balikpapan-tak-ada-korban.jpg",
  "imageV": "mxaiu6kl",
  "tags": [
   "pertamina",
   "kilang balikpapan",
   "energi",
   "keselamatan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482123-insiden-tangki-r3-kilang-balikpapan-pertamina-pastikan-tidak-ada-korban-jiwa"
 },
 {
  "slug": "binawan-rayakan-usia-emas-ke-50-klaim-131-000-pekerja",
  "category": "Ketenagakerjaan",
  "title": "Binawan Rayakan Usia [Emas] ke-50, Klaim 131.000 Pekerja",
  "deck": "Binawan Group merayakan 50 tahun berdiri lewat Town Hall 2026 di Jakarta, mengklaim telah menempatkan lebih dari 131.000 tenaga kerja Indonesia ke pasar internasional.",
  "date": "5 Desember 2026",
  "image": "assets/img/binawan-rayakan-usia-emas-ke-50-klaim-131-000-pekerja.jpg",
  "imageV": "mxaiu6yz",
  "tags": [
   "Binawan Group",
   "tenaga kerja migran",
   "pendidikan vokasi",
   "SDM Indonesia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482109-menjaga-warisan-nilai-dan-inovasi-untuk-masa-depan-sdm-tanah-air"
 },
 {
  "slug": "ri-incar-ekspor-kopi-dan-furnitur-berkelanjutan-ke-eropa",
  "category": "Bisnis",
  "title": "RI Incar Ekspor Kopi dan Furnitur [Berkelanjutan] ke Eropa",
  "deck": "Wamendag Dyah Roro Esti mendorong pelaku usaha menjadikan standar ramah lingkungan sebagai peluang memperkuat ekspor kopi, furnitur, dan tekstil ke Uni Eropa, Inggris, dan Selandia Baru.",
  "date": "5 Desember 2026",
  "image": "assets/img/ri-incar-ekspor-kopi-dan-furnitur-berkelanjutan-ke-eropa.jpg",
  "imageV": "mxacfvqv",
  "tags": [
   "ekspor",
   "keberlanjutan",
   "UMKM",
   "kopi"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/keberlanjutan-jadi-peluang-strategis-ekspor-indonesia",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "winr-pemenang-nusantara-jual-30-juta-saham-suara-35-66",
  "category": "Aksi Korporasi",
  "title": "WINR: Pemenang Nusantara [Jual] 30 Juta Saham, Suara 35,66%",
  "deck": "Pemenang Nusantara Internasional melepas 30 juta saham WINR seharga Rp15 per saham, hak suara turun dari 36,23% jadi 35,66%.",
  "date": "5 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WINR",
   "laporan kepemilikan saham",
   "free float",
   "Winner Nusantara Jaya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-05122026-5014-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "telkom-dukung-infrastruktur-digital-di-new-asia-forum-2026",
  "category": "Teknologi",
  "title": "Telkom [Dukung] Infrastruktur Digital di New Asia Forum 2026",
  "deck": "Telkom jadi mitra konektivitas di New Asia Forum 2026, forum investasi Danantara di Bali yang menargetkan mobilisasi dana US$30 miliar dengan infrastruktur digital jadi sektor andalan.",
  "date": "5 Desember 2026",
  "image": "assets/img/telkom-dukung-infrastruktur-digital-di-new-asia-forum-2026.jpg",
  "imageV": "mx9zldko",
  "tags": [
   "Telkom",
   "New Asia Forum",
   "Danantara",
   "Infrastruktur Digital"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482046-telkom-dukung-new-asia-forum-2026-siapkan-fondasi-digital-indonesia"
 },
 {
  "slug": "harga-emas-antam-naik-jadi-rp2-540-000-per-gram",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Naik] Jadi Rp2.540.000 per Gram",
  "deck": "Harga jual emas Antam naik Rp15.000 ke Rp2.540.000 per gram, sementara harga buyback naik lebih tinggi ke Rp2.259.000 per gram.",
  "date": "5 Desember 2026",
  "image": "assets/img/harga-emas-antam-naik-jadi-rp2-540-000-per-gram.jpg",
  "imageV": "mx9zlduh",
  "tags": [
   "emas antam",
   "harga emas",
   "buyback emas",
   "logam mulia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482044-akhir-pekan-harga-emas-antam-hari-ini-5-desember-2026-naik-jadi-rp2540000-per-gram"
 },
 {
  "slug": "rupslb-pack-ditunda-ke-11-desember-ojk-minta-klarifikasi-tambahan",
  "category": "Aksi Korporasi",
  "title": "RUPSLB PACK Ditunda ke 11 Desember, [OJK] Minta Klarifikasi Tambahan",
  "deck": "RUPSLB PACK yang semula dijadwalkan 8 Desember ditunda lagi ke 11 Desember 2026 setelah OJK minta tambahan informasi soal rencana right issue dan transaksi afiliasi.",
  "date": "5 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PACK",
   "RUPSLB",
   "right issue",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261205_PACK_E019_f41d573c-84f6-41ac-a857-2de5cd90d8e0-20261205094536.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-cfin-rp38-per-saham-cair-22-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim CFIN Rp38 per Saham, [Cair] 22 Desember",
  "deck": "CFIN akan membagikan dividen interim Rp151,4 miliar atau Rp38 per saham, dibayarkan 22 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CFIN",
   "dividen interim",
   "Clipan Finance",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_CFIN_E007_62764691-6939-4ef2-8b40-752e33dcdca4-20261204232027.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harbolnas-2026-targetkan-transaksi-rp40-triliun",
  "category": "Bisnis",
  "title": "Harbolnas 2026 Targetkan Transaksi [Rp40 Triliun]",
  "deck": "Harbolnas 2026 digelar 10-16 Desember dengan target transaksi Rp40 triliun, naik dari realisasi Rp36,4 triliun tahun lalu, serta menyasar hingga 2.000 UMKM.",
  "date": "4 Desember 2026",
  "image": "assets/img/kemasan-produk-gudang.jpg",
  "tags": [
   "Harbolnas",
   "UMKM",
   "e-commerce",
   "daya beli"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7285/dukung-daya-beli-masyarakat-dan-perluas-pasar-produk-lokal-harbolnas-2026-resmi-dibuka-dengan-target-transaksi-rp40-triliun",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "ri-jajaki-cepa-dengan-inggris-minta-tarif-dcts-diperpanjang",
  "category": "Global",
  "title": "RI Jajaki [CEPA] dengan Inggris, Minta Tarif DCTS Diperpanjang",
  "deck": "Wamendag RI dan anggota parlemen Inggris membahas penjajakan I-UK CEPA secara paralel dengan aksesi CPTPP, serta perpanjangan tarif DCTS bagi ekspor Indonesia.",
  "date": "4 Desember 2026",
  "image": "assets/img/ri-jajaki-cepa-dengan-inggris-minta-tarif-dcts-diperpanjang.jpg",
  "imageV": "mx96dv3y",
  "tags": [
   "Indonesia-Inggris",
   "CEPA",
   "CPTPP",
   "DCTS"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indonesia-gandeng-parlemen-inggris-perluas-akses-perdagangan-bilateral",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "harbolnas-2026-bidik-transaksi-rp40-triliun",
  "category": "Bisnis",
  "title": "Harbolnas 2026 Bidik Transaksi [Rp40 Triliun]",
  "deck": "Kemendag menargetkan transaksi Harbolnas 2026 tembus Rp40 triliun dan untuk pertama kali memperluas promosi ke sektor jasa, dibarengi aturan baru soal laman produk lokal di platform digital.",
  "date": "4 Desember 2026",
  "image": "assets/img/harbolnas-2026-bidik-transaksi-rp40-triliun.jpg",
  "imageV": "mx96dyii",
  "tags": [
   "Harbolnas",
   "e-commerce",
   "UMKM",
   "Permendag PMSE"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/harbolnas-2026-bidik-transaksi-rp40-triliun",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "kaqi-jawab-permintaan-bursa-laba-naik-84-pendapatan-turun-9-7",
  "category": "Aksi Korporasi",
  "title": "KAQI Jawab Permintaan Bursa: [Laba] Naik 84% Pendapatan Turun 9,7%",
  "deck": "Jawaban KAQI atas permintaan penjelasan BEI mengungkap laba bersih naik 84,05% ke Rp11,75 miliar meski pendapatan turun 9,74%, didorong pergeseran ke sistem konsinyasi suku cadang.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KAQI",
   "Permintaan Penjelasan Bursa",
   "Laporan Keuangan",
   "Ekspansi Cabang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_KAQI_E023A_9c9feb90-097e-4acf-9ebc-70404acf3ec1-20261204223449.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tebe-bayar-rp89-95-miliar-pkkprl-untuk-ekspansi-pelabuhan",
  "category": "Aksi Korporasi",
  "title": "TEBE Bayar Rp89,95 Miliar PKKPRL untuk [Ekspansi] Pelabuhan",
  "deck": "Anak usaha TEBE, PT Pelabuhan Talenta Bumi, membayar tagihan PKKPRL Rp89,95 miliar untuk konsesi pelabuhan baru di Muara Jawa, Kalimantan Timur.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TEBE",
   "PT Pelabuhan Talenta Bumi",
   "PKKPRL",
   "konsesi pelabuhan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_TEBE_E019_ef502306-32f5-4eb5-a516-e6b8790de5b3-20261204220757.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmthmetd-ii-mbma-rencana-tambah-saham-baru-maksimal-10",
  "category": "Aksi Korporasi",
  "title": "PMTHMETD II MBMA: [Rencana] Tambah Saham Baru Maksimal 10%",
  "deck": "MBMA merilis tambahan kedua keterbukaan informasi soal rencana penambahan modal tanpa hak memesan efek terlebih dahulu (PMTHMETD II) hingga 10,79 miliar saham, maksimal 10% dari modal disetor.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MBMA",
   "PMTHMETD II",
   "Private Placement",
   "Merdeka Battery Materials"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_MBMA_E019_3f1b0691-f80f-47a0-8115-fd1caa87bedd-20261204220209.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "asli-restatement-laporan-keuangan-q3-usai-dapat-surat-bursa",
  "category": "Aksi Korporasi",
  "title": "ASLI [Restatement] Laporan Keuangan Q3 Usai Dapat Surat Bursa",
  "deck": "ASLI akan menyampaikan ulang laporan keuangan Kuartal III 2026 untuk memperbaiki penyajian akun sesuai PSAK 115, setelah Bursa menyoroti konsentrasi pendapatan dari Kemhan dan likuiditas yang menipis.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASLI",
   "Kemhan",
   "likuiditas",
   "PSAK 115"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_ASLI_E019_3f034d73-db20-485d-a161-6a3055d2de08-20261204211015.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tender-offer-wajib-idea-14-des-harga-rp66-per-saham",
  "category": "Aksi Korporasi",
  "title": "Tender Offer Wajib IDEA 14 Des: Harga [Rp66] per Saham",
  "deck": "Tender offer wajib IDEA ditetapkan Rp66 per saham, jauh di bawah harga pasar Rp494, sementara rights issue besar untuk pivot ke bisnis tambang berpotensi mendilusi pemegang saham lama.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IDEA",
   "tender offer",
   "rights issue",
   "pengambilalihan perusahaan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_IDEA_E023A_6746dfc2-2b5f-475a-8e0c-aed6b7f80373-20261204210343.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-wskt-12-januari-2027-jadwal-ditetapkan-dps-18-des",
  "category": "Aksi Korporasi",
  "title": "RUPSLB WSKT 12 Januari 2027: [Jadwal] Ditetapkan, DPS 18 Des",
  "deck": "Waskita Karya menjadwalkan RUPS Luar Biasa pada 12 Januari 2027 secara elektronik lewat eASY.KSEI, dengan pemegang saham per 18 Desember 2026 yang berhak hadir.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WSKT",
   "RUPSLB",
   "Waskita Karya",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_WSKT_E001_f3328574-1df0-4de6-a297-2ab3bad5f3b2-20261204205708.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-unvr-29-januari-2027-jadwal-rapat-dan-tenggat-usul-agenda",
  "category": "Aksi Korporasi",
  "title": "RUPSLB UNVR 29 Januari 2027: [Jadwal] Rapat dan Tenggat Usul Agenda",
  "deck": "Unilever Indonesia menjadwalkan RUPSLB 29 Januari 2027, dengan pemegang saham per 18 Desember 2026 yang berhak hadir dan memberi suara.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UNVR",
   "RUPSLB",
   "Unilever Indonesia",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_UNVR_E001_5cfe7208-695b-4a61-b9ec-0507075a426e-20261204205329.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "satgas-gagalkan-penyelundupan-619-ribu-benih-lobster",
  "category": "Industri",
  "title": "Satgas [Gagalkan] Penyelundupan 619 Ribu Benih Lobster",
  "deck": "Satgas P2BBL mengklaim menggagalkan penyelundupan sekitar 619 ribu ekor benih bening lobster senilai Rp92,65 miliar lewat 10 operasi sejak September hingga awal Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/satgas-gagalkan-penyelundupan-619-ribu-benih-lobster.jpg",
  "imageV": "mx91fk8u",
  "tags": [],
  "kreditFoto": "Kementerian Kelautan dan Perikanan",
  "sourceUrl": "https://kkp.go.id/news/news-detail/satgas-p2bbl-berhasil-gagalkan-upaya-penyelundupan-619-ribu-ekor-bbl-senilai-rp9265-m-krJY.html",
  "sourceLabel": "Kementerian Kelautan dan Perikanan"
 },
 {
  "slug": "indonesia-inggris-rintis-cepa-di-tengah-proses-aksesi-cptpp",
  "category": "Global",
  "title": "Indonesia-Inggris Rintis [CEPA] di Tengah Proses Aksesi CPTPP",
  "deck": "Indonesia dan Inggris menyepakati pembahasan paralel perjanjian dagang bilateral I-UK CEPA dan aksesi Indonesia ke CPTPP, menjelang berakhirnya skema preferensi tarif DCTS pada 2027.",
  "date": "4 Desember 2026",
  "image": "assets/img/indonesia-inggris-rintis-cepa-di-tengah-proses-aksesi-cptpp.jpg",
  "imageV": "mx91fner",
  "tags": [
   "CPTPP",
   "Inggris",
   "I-UK CEPA",
   "DCTS"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/bertemu-mendag-inggris-wamendag-roro-dorong-kemitraan-dan-aksesi-cptpp",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "wamendag-paparkan-strategi-dagang-ri-di-universitas-manchester",
  "category": "Global",
  "title": "Wamendag Paparkan [Strategi] Dagang RI di Universitas Manchester",
  "deck": "Wamendag Dyah Roro Esti memaparkan strategi dagang Indonesia dalam kuliah tamu di Manchester, sambil menyinggung surplus dagang Oktober 2026 senilai US$1,65 miliar.",
  "date": "4 Desember 2026",
  "image": "assets/img/wamendag-paparkan-strategi-dagang-ri-di-universitas-manchester.jpg",
  "imageV": "mx91fpig",
  "tags": [
   "perdagangan internasional",
   "Kementerian Perdagangan",
   "ekspor",
   "UMKM"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/strategi-indonesia-perkuat-daya-saing-perdagangan-global",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "eral-direksi-djohan-sutanto-tambah-170-000-saham-suara-0-03",
  "category": "Aksi Korporasi",
  "title": "ERAL: Direksi Djohan Sutanto [Tambah] 170.000 Saham, Suara 0,03%",
  "deck": "Direksi ERAL Djohan Sutanto menambah 170.000 saham secara tidak langsung pada 3 November 2026, hak suara tetap 0,03 persen.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERAL",
   "Djohan Sutanto",
   "kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-1315-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sdra-tippy-joesoef-efektif-jadi-presiden-komisaris-3-des",
  "category": "Aksi Korporasi",
  "title": "SDRA: Tippy Joesoef Efektif Jadi [Presiden Komisaris] 3 Des",
  "deck": "OJK menyetujui dan Direksi menetapkan Tippy Joesoef efektif menjabat Presiden Komisaris Independen SDRA sejak 3 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SDRA",
   "Bank Woori Saudara",
   "Komisaris",
   "Tata Kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_SDRA_E019_88a61501-4873-4bdf-b27d-012f8265dab1-20261204203742.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "doid-jawab-bursa-soal-gugatan-biru-rp21-8-miliar-belum-dilaporkan",
  "category": "Aksi Korporasi",
  "title": "DOID Jawab Bursa Soal Gugatan BIRU Rp21,8 Miliar [Belum Dilaporkan]",
  "deck": "DOID jelaskan ke Bursa dua gugatan Rp21,8 miliar terhadap anak usaha BIRU, belum dilaporkan ke OJK karena dinilai tidak material. Sidang lanjutan 8-9 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOID",
   "BUMA Internasional Grup",
   "perkara hukum",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_DOID_E023A_f785f4c3-1f3e-46d4-9a29-d42d3df334bc-20261204202722.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tuku-pekerjakan-12-teman-tuli-jadi-barista-di-6-toko",
  "category": "Ketenagakerjaan",
  "title": "TUKU Pekerjakan 12 [Teman Tuli] Jadi Barista di 6 Toko",
  "deck": "Toko Kopi TUKU menerima apresiasi dari Pemprov DKI Jakarta karena mempekerjakan 12 Teman Tuli sebagai barista di enam tokonya di Jabodetabek dan Bandung.",
  "date": "4 Desember 2026",
  "image": "assets/img/tuku-pekerjakan-12-teman-tuli-jadi-barista-di-6-toko.jpg",
  "imageV": "mx91fpv0",
  "tags": [
   "teman tuli",
   "disabilitas",
   "toko kopi tuku",
   "ketenagakerjaan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481954-melalui-tuku-maka-grup-terus-belajar-membangun-lingkungan-kerja-yang-inklusif"
 },
 {
  "slug": "go-private-igar-buyback-naik-ke-rp1-200-rupslb-9-desember",
  "category": "Aksi Korporasi",
  "title": "Go Private IGAR: [Buyback] Naik ke Rp1.200, RUPSLB 9 Desember",
  "deck": "IGAR merevisi harga pembelian kembali saham publik jadi Rp1.200 per saham dari sebelumnya Rp1.050, berlaku untuk 155,66 juta saham menjelang RUPSLB 9 Desember.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IGAR",
   "go private",
   "delisting",
   "buyback saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_IGAR_E019_b92c90d9-048c-4b6e-ab53-ca9c7d3cca55-20261204200142.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "futr-jawab-bei-soal-lonjakan-harga-tak-ada-fakta-material-baru",
  "category": "Aksi Korporasi",
  "title": "FUTR Jawab BEI soal Lonjakan Harga: [Tak Ada] Fakta Material Baru",
  "deck": "FUTR menyatakan tak ada fakta material baru selain pengunduran diri direksi yang sudah diumumkan, menanggapi permintaan penjelasan BEI atas lonjakan harga dan transaksi sahamnya pada 1 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FUTR",
   "volatilitas saham",
   "RUPSLB",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_FUTR_E023A_d2e9f5b9-ece6-4706-b358-667087dd0eb0-20261204200045.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jatuh-tempo-obligasi-smii-rp2-5-triliun-delisting-bei-7-desember",
  "category": "Aksi Korporasi",
  "title": "Jatuh Tempo Obligasi SMII Rp2,5 Triliun: [Delisting] BEI 7 Desember",
  "deck": "Dua seri surat utang SMII senilai total Rp2,5 triliun berhenti diperdagangkan di BEI mulai 7 Desember 2026 karena jatuh tempo.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMII",
   "obligasi",
   "sukuk",
   "jatuh tempo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_SMII_B012_7bd6216e-d5cd-4095-8ca3-e80c56b8342a-20261204193924.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hipmi-dorong-maskapai-sajikan-menu-umkm-lokal",
  "category": "UMKM",
  "title": "HIPMI Dorong Maskapai Sajikan Menu [UMKM] Lokal",
  "deck": "BPP HIPMI mengajak maskapai domestik menyajikan makanan olahan UMKM daerah di pesawat agar jadi pasar tetap dan etalase kuliner Nusantara.",
  "date": "4 Desember 2026",
  "image": "assets/img/hipmi-dorong-maskapai-sajikan-menu-umkm-lokal.jpg",
  "imageV": "mx91fq7e",
  "tags": [
   "HIPMI",
   "UMKM",
   "maskapai",
   "kuliner daerah"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481946-hipmi-dorong-maskapai-dalam-negeri-sajikan-makanan-umkm-lokal"
 },
 {
  "slug": "public-expose-arko-laba-bersih-9m26-naik-18-7-ke-rp56-6-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose ARKO: [Laba Bersih] 9M26 Naik 18,7% ke Rp56,6 Miliar",
  "deck": "Materi public expose tahunan Arkora Hydro memuat laba bersih 9M26 naik 18,7% menjadi Rp56,6 miliar meski pendapatan turun tipis akibat El Nino, serta progres proyek Tomoni dan Pongbembe.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARKO",
   "Arkora Hydro",
   "public expose",
   "energi terbarukan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_ARKO_E003_08f5537d-743b-4a4e-82ba-0db294dbc3f7-20261204185524.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "koreksi-kedua-mknt-ekuitas-jadi-positif-rp11-99-miliar",
  "category": "Aksi Korporasi",
  "title": "Koreksi Kedua MKNT: [Ekuitas] Jadi Positif Rp11,99 Miliar",
  "deck": "MKNT merevisi laporan keuangan kuartal III 2026 untuk kedua kalinya: ekuitas berbalik positif Rp11,99 miliar dan pendapatan melonjak ke Rp312,7 miliar setelah konsolidasi entitas anak baru.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MKNT",
   "laporan keuangan",
   "koreksi laporan keuangan",
   "Remitra Global International"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_MKNT_E019_21021b60-49a9-46f2-b911-4620f47d0792-20261204182159.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mdiy-direksi-michael-tambah-200-saham-hak-suara-0",
  "category": "Aksi Korporasi",
  "title": "MDIY: [Direksi] Michael Tambah 200 Saham, Hak Suara 0%",
  "deck": "Direksi MDIY, Michael, menambah 200 saham secara tidak langsung pada 3 Desember 2026 seharga Rp750 per saham; hak suara tetap 0 persen.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDIY",
   "Daya Intiguna Yasa",
   "laporan kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-5296-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-periksa-lokasi-proyek-pasar-ciparay-di-bandung",
  "category": "Bisnis",
  "title": "KPPU [Periksa] Lokasi Proyek Pasar Ciparay di Bandung",
  "deck": "KPPU meninjau langsung lokasi proyek revitalisasi Pasar Ciparay sebagai bagian penyelidikan dugaan persekongkolan dalam proses tendernya.",
  "date": "4 Desember 2026",
  "image": "assets/img/kppu-periksa-lokasi-proyek-pasar-ciparay-di-bandung.jpg",
  "imageV": "mx8vze9v",
  "tags": [
   "KPPU",
   "Pasar Ciparay",
   "Persaingan Usaha",
   "Bandung"
  ],
  "kreditFoto": "Komisi Pengawas Persaingan Usaha",
  "sourceUrl": "https://kppu.go.id/berita/kppu-dalami-fakta-lapangan-perkara-revitalisasi-pasar-ciparay-melalui-pemeriksaan-setempat",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "cpopc-terima-nigeria-ri-serahkan-keketuaan-ke-malaysia",
  "category": "Industri",
  "title": "CPOPC Terima [Nigeria], RI Serahkan Keketuaan ke Malaysia",
  "deck": "Pertemuan tingkat menteri CPOPC di Jakarta menerima Nigeria sebagai anggota keenam dan membentuk task force EUDR, sebelum Indonesia menyerahkan keketuaan ke Malaysia untuk 2027.",
  "date": "4 Desember 2026",
  "image": "assets/img/pabrik-gula.jpg",
  "tags": [
   "CPOPC",
   "sawit",
   "EUDR",
   "biodiesel"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7284/tutup-keketuaan-indonesia-di-cpopc-menko-airlangga-tegaskan-komitmen-negara-produsen-jadi-penentu-standar-sawit-global",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "area-rugi-rp3-5-m-di-9m26-meski-pendapatan-naik-25",
  "category": "Aksi Korporasi",
  "title": "AREA: [Rugi] Rp3,5 M di 9M26 meski Pendapatan Naik 25%",
  "deck": "Materi Public Expose AREA 9 Desember 2026: laba bruto turun 34%, perusahaan berbalik rugi Rp3,5 miliar di 9M26 meski pendapatan naik 25,3% dan utang berbunga turun 36%.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AREA",
   "data center",
   "public expose",
   "laba rugi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_AREA_E003_04313af6-77e7-4999-a685-2516209b7351-20261204175309.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-mcas-12-januari-2027-jadwal-dps-18-desember-2026",
  "category": "Aksi Korporasi",
  "title": "RUPSLB MCAS 12 Januari 2027: [Jadwal] DPS 18 Desember 2026",
  "deck": "MCAS menjadwalkan RUPSLB pada 12 Januari 2027, dengan pendaftaran pemegang saham ditutup 18 Desember 2026. Agenda rapat belum diungkap.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MCAS",
   "RUPSLB",
   "RUPS",
   "M Cash Integrasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_MCAS_E001_38e926a6-c8cd-4d13-860b-8f9ff69f6f1a-20261204173105.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "telkom-latih-180-fasilitator-ai-untuk-umkm-sumatera",
  "category": "UMKM",
  "title": "Telkom Latih 180 Fasilitator [AI] untuk UMKM Sumatera",
  "deck": "Program Rural Youth AI Facilitator melatih 180 mahasiswa dan 30 mentor bersertifikat untuk mendampingi 60 UMKM di Aceh, Medan, dan Padang memanfaatkan teknologi AI.",
  "date": "4 Desember 2026",
  "image": "assets/img/telkom-latih-180-fasilitator-ai-untuk-umkm-sumatera.jpg",
  "imageV": "mx8vzfed",
  "tags": [
   "Telkom Indonesia",
   "UMKM",
   "AI",
   "Sumatera"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481930-telkom-dorong-umkm-sumatera-manfaatkan-ai-lewat-rural-youth-ai-facilitator"
 },
 {
  "slug": "obligasi-palm-jatuh-tempo-26-des-dana-pelunasan-disiapkan",
  "category": "Aksi Korporasi",
  "title": "Obligasi PALM Jatuh Tempo 26 Des: [Dana Pelunasan] Disiapkan",
  "deck": "PALM menyatakan dana untuk melunasi pokok dan membayar bunga keempat Obligasi Berkelanjutan III Seri A, 5,75% per tahun, sudah siap sebelum jatuh tempo 26 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PALM",
   "obligasi",
   "Provident Investasi Bersama",
   "KSEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_PALM_E019_23c758a6-80fc-4a56-96e5-c1c48dfd5e34-20261204171000.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "asjt-jawab-bursa-soal-volatilitas-saham-tak-ada-aksi-korporasi",
  "category": "Aksi Korporasi",
  "title": "ASJT Jawab Bursa soal Volatilitas Saham: [Tak Ada] Aksi Korporasi",
  "deck": "ASJT menyatakan tidak ada informasi material baru di balik volatilitas sahamnya, namun pemegang saham utama sedang mengkaji dampak aturan permodalan baru OJK bagi perusahaan asuransi.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASJT",
   "Asuransi Jasa Tania",
   "UMA",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_ASJT_E023A_0e705e84-5dd2-4325-85f1-12dd13b2dd10-20261204170626.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "volatilitas-saham-cent-4-desember-tak-ada-informasi-material-baru",
  "category": "Aksi Korporasi",
  "title": "Volatilitas Saham CENT 4 Desember: [Tak Ada] Informasi Material Baru",
  "deck": "CENT menjawab permintaan penjelasan BEI atas volatilitas harga sahamnya, menegaskan tak ada informasi material baru dan pemegang saham utama tak berencana mengubah kepemilikan.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CENT",
   "Bursa Efek Indonesia",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_CENT_E023A_10d78e4c-68b1-425e-bc29-132005bb55da-20261204170538.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-obligasi-bold-9-des-perpanjangan-pokok-ke-2027-diusulkan",
  "category": "Aksi Korporasi",
  "title": "RUPO Obligasi BOLD 9 Des: [Perpanjangan] Pokok ke 2027 Diusulkan",
  "deck": "BUMA (BOLD) mengusulkan perpanjangan jatuh tempo pokok Obligasi I Seri B Rp200,57 miliar dari akhir 2026 ke akhir 2027, lewat RUPO 9 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "obligasi",
   "RUPO",
   "restrukturisasi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_BOLD_E019_400029dc-9c55-42ff-bdd7-c0fa74243ac0-20261204165628.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-nfcx-12-januari-2027-dps-pencatatan-saham-18-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB NFCX 12 Januari 2027: [DPS] Pencatatan Saham 18 Desember",
  "deck": "NFCX menjadwalkan RUPSLB pada 12 Januari 2027 di Jakarta. Pemegang saham yang tercatat hingga 18 Desember 2026 berhak hadir dan memberi suara lewat eASY.KSEI.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NFCX",
   "RUPSLB",
   "NFC Indonesia",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_NFCX_E001_212a56e4-939e-4849-9720-f64eb580c1e4-20261204163550.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-zp-disesuaikan-imbas-dividen-unvr-rp60-efektif-14-des",
  "category": "Aksi Korporasi",
  "title": "Waran ZP [Disesuaikan] Imbas Dividen UNVR Rp60, Efektif 14 Des",
  "deck": "Harga pelaksanaan dan rasio konversi waran UNVRZPCJ7A dan UNVRZPCM7A disesuaikan menyusul dividen interim UNVR Rp60 per saham, berlaku mulai 14 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "UNVR",
   "waran terstruktur",
   "dividen interim"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_ZP_E019_2a2fca2c-30d0-4e2c-9e1f-4d583bde0b9a-20261204163527.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-terstruktur-dr-disesuaikan-usai-unvr-bagi-dividen-rp60-saham",
  "category": "Aksi Korporasi",
  "title": "Waran Terstruktur DR [Disesuaikan] usai UNVR Bagi Dividen Rp60/Saham",
  "deck": "RHB Sekuritas menyesuaikan rasio dan harga pelaksanaan Waran Terstruktur DR berbasis UNVR, menyusul dividen tunai UNVR Rp60 per saham senilai Rp2,28 triliun.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "UNVR",
   "Waran Terstruktur",
   "Dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_DR_E019_4912911b-6f7b-428a-a256-a187c7e582ce-20261204163130.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "okas-direksi-ratno-paskalis-tambah-1-juta-saham-suara-0-042",
  "category": "Aksi Korporasi",
  "title": "OKAS: Direksi Ratno Paskalis [Tambah] 1 Juta Saham, Suara 0,042%",
  "deck": "Direksi OKAS Ratno Paskalis Hendrawan membeli 1 juta saham pada 2-3 Desember 2026, hak suaranya naik dari 0% menjadi 0,042%.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OKAS",
   "Ancora Indonesia Resources",
   "laporan kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-5153-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-cmpp-9-desember-ebitda-minus-rp530-miliar-di-q3",
  "category": "Aksi Korporasi",
  "title": "Public Expose CMPP 9 Desember: EBITDA [Minus] Rp530 Miliar di Q3",
  "deck": "Materi Public Expose tahunan CMPP: EBITDA kuartal III 2026 berbalik rugi Rp530 miliar dari untung Rp172 miliar, pesawat menyusut dari 29 ke 23 unit.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CMPP",
   "AirAsia Indonesia",
   "Public Expose",
   "EBITDA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_CMPP_E003_8a1e3881-c866-4bb8-9b2f-bf8e87ee8a02-20261204155930.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sdpc-wajibkan-dematerialisasi-saham-warkat-tenggat-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "SDPC Wajibkan Dematerialisasi Saham [Warkat], Tenggat 6 Mei 2030",
  "deck": "Millennium Pharmacon International (SDPC) mengumumkan dematerialisasi saham warkat sesuai POJK 9/2025, dengan tenggat konversi 6 Mei 2030 sebelum saham dianggap tidak diklaim.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SDPC",
   "dematerialisasi saham",
   "POJK 9/2025",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_SDPC_E019_a5f4cd0c-9f77-4809-ae2a-924fdb2d292c-20261204155308.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-bbsi-12-januari-2027-dps-pemegang-saham-18-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BBSI 12 Januari 2027: [DPS] Pemegang Saham 18 Desember",
  "deck": "Krom Bank Indonesia (BBSI) menjadwalkan RUPSLB pada 12 Januari 2027 di Jakarta Design Center. Pemegang saham yang tercatat per 18 Desember 2026 berhak hadir, pemanggilan resmi terbit 21 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBSI",
   "RUPSLB",
   "Krom Bank Indonesia",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_BBSI_E001_32455b66-033c-4ed2-b69f-db6b631a9b61-20261204155203.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bksl-samuel-sekuritas-indonesia-jual-224-1-juta-saham-suara-5-18",
  "category": "Aksi Korporasi",
  "title": "BKSL: Samuel Sekuritas Indonesia [Jual] 224,1 Juta Saham, Suara 5,18%",
  "deck": "Samuel Sekuritas Indonesia, pelapor berstatus Direksi BKSL, melepas 224,1 juta saham lewat pencairan repo pada 4 Desember 2026, hak suara turun ke 5,18%.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BKSL",
   "Sentul City",
   "kepemilikan saham",
   "repo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-3695-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-nest-sewa-kantor-dari-swiftlet-rp18-juta",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi NEST: [Sewa] Kantor dari Swiftlet Rp18 Juta",
  "deck": "NEST menyewa ruang kantor dari PT Swiftlet Life Science Industry, pemegang saham utamanya, senilai Rp18 juta, dinyatakan wajar tanpa penilai independen.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NEST",
   "transaksi afiliasi",
   "Swiftlet Life Science Industry",
   "sewa kantor"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_NEST_E025A_8aa03f64-4dc8-494b-95e4-0543d4c1c430-20261204153149.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-tugu-9-desember-laba-9m26-naik-17-4-jadi-rp495-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose TUGU 9 Desember: [Laba] 9M26 Naik 17,4% Jadi Rp495 M",
  "deck": "Public Expose virtual TUGU digelar Rabu, 9 Desember 2026 pukul 14.00-15.00 WIB, bersamaan materi yang menunjukkan laba bersih 9M26 naik 17,4% jadi Rp495 miliar.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TUGU",
   "Public Expose",
   "asuransi",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_TUGU_E003_5104a77d-b587-4af2-9bd3-983622927d2f-20261204152444.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-bnii-pinjam-pakai-kantor-aeii-rp60-juta-tahun",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi BNII: [Pinjam Pakai] Kantor AEII Rp60 Juta/Tahun",
  "deck": "BNII menandatangani perjanjian pinjam pakai dua ruang kantor cabang dengan anak usahanya, AEII, senilai Rp60 juta per tahun untuk periode lima tahun.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BNII",
   "transaksi afiliasi",
   "Maybank Indonesia",
   "AEII"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_BNII_E025A_0e07566c-b331-4604-a68f-f62677883f5d-20261204150638.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ufoe-sewa-gedung-gresik-dari-segatama-rp7-63-m-transaksi-afiliasi",
  "category": "Aksi Korporasi",
  "title": "UFOE Sewa Gedung Gresik dari Segatama Rp7,63 M [Transaksi Afiliasi]",
  "deck": "UFOE menyewa bangunan bekas pabrik di Gresik milik PT Segatama Lestari, perusahaan terafiliasi dengan komisaris utamanya, senilai Rp7,63 miliar untuk dua tahun.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UFOE",
   "transaksi afiliasi",
   "sewa properti",
   "Gresik"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_UFOE_E025A_09fb49fe-bae3-4cd8-b54b-7fa53612e1ca-20261204150530.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pembiayaan-pool-rp30-miliar-gadai-32-7-saham-pola-ke-everrise",
  "category": "Aksi Korporasi",
  "title": "Pembiayaan POOL Rp30 Miliar: [Gadai] 32,7% Saham POLA ke Everrise",
  "deck": "POOL memperoleh pembiayaan Rp30 miliar dari Everrise Asset Management dengan menjaminkan 32,7% saham anak usahanya, POLA, berbunga 12 persen per tahun hingga Mei 2027.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POOL",
   "POLA",
   "Pembiayaan Saham",
   "Everrise"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_POOL_E019_b9070a15-3b0e-49fc-b808-2bc57d707fe5-20261204150243.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "idea-direksi-riandri-prasetya-beli-87-700-saham-suara-0-01",
  "category": "Aksi Korporasi",
  "title": "IDEA: Direksi Riandri Prasetya [Beli] 87.700 Saham, Suara 0,01%",
  "deck": "Direksi IDEA Mochamad Riandri Prasetya membeli 87.700 saham pada 23 November 2026 di harga Rp380-Rp390, hak suaranya naik dari 0 menjadi 0,01 persen.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IDEA",
   "laporan kepemilikan",
   "direksi",
   "insider buying"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-8776-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lk-q3-inov-direvisi-laba-naik-ke-rp91-m-piutang-direklasifikasi",
  "category": "Aksi Korporasi",
  "title": "LK Q3 INOV [Direvisi]: Laba Naik ke Rp91 M, Piutang Direklasifikasi",
  "deck": "Inocycle merilis revisi laporan keuangan kuartal III 2026: laba bersih sembilan bulan naik ke Rp91,07 miliar, piutang direklasifikasi, dan fasilitas pinjaman bank diperpanjang ke 2027.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INOV",
   "laporan keuangan",
   "koreksi laporan",
   "pinjaman bank"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-09e14ea8-5b92-4c95-94f1-b2971c315d16-1/FinancialStatement-2026-III-INOV.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wmpp-red-dragon-capital-jual-148-juta-saham-hak-suara-jadi-5-81",
  "category": "Aksi Korporasi",
  "title": "WMPP: Red Dragon Capital [Jual] 148 Juta Saham, Hak Suara Jadi 5,81%",
  "deck": "Direksi WMPP, Red Dragon Capital Ltd, melepas 148 juta saham pada 2 Desember 2026 seharga Rp22 per saham, hak suara turun dari 6,32% menjadi 5,81%.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WMPP",
   "Widodo Makmur Perkasa",
   "kepemilikan saham",
   "Red Dragon Capital"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-3125-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-dmmx-12-januari-2027-pendaftaran-tutup-18-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB DMMX 12 Januari 2027: [Pendaftaran] Tutup 18 Desember",
  "deck": "Digital Mediatama Maxima (DMMX) menjadwalkan RUPSLB pada 12 Januari 2027; pendaftaran pemegang saham yang berhak hadir ditutup 18 Desember 2026, pemanggilan resmi terbit 21 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DMMX",
   "RUPSLB",
   "Digital Mediatama Maxima",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_DMMX_E001_d5f6275f-51cb-4947-b91d-9083d881ba47-20261204142944.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mpro-jawab-bursa-soal-volatilitas-saham-tak-ada-fakta-material",
  "category": "Aksi Korporasi",
  "title": "MPRO Jawab Bursa soal Volatilitas Saham: [Tak Ada] Fakta Material",
  "deck": "Bursa minta penjelasan soal volatilitas transaksi saham MPRO; perusahaan menyatakan belum ada fakta material maupun rencana aksi korporasi baru.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MPRO",
   "Bursa Efek Indonesia",
   "keterbukaan informasi",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_MPRO_E023A_9a4a3dda-e7dd-470f-862c-6f6c3b6a37f4-20261204134548.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tpia-anggarkan-capex-us-600-juta-2027-ca-edc-dapat-us-200-juta",
  "category": "Aksi Korporasi",
  "title": "TPIA Anggarkan CAPEX US$600 Juta 2027: [CA-EDC] Dapat US$200 Juta",
  "deck": "TPIA alokasikan CAPEX hingga US$600 juta untuk 2027, termasuk US$200 juta proyek CA-EDC senilai total US$800 juta bersama Danantara dan INA.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TPIA",
   "Chandra Asri",
   "CAPEX",
   "petrokimia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_TPIA_E019_4dae2dfa-e707-4222-9a2a-53d0bf03bc04-20261204134405.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "atic-direksi-adriansyah-tambah-37-600-saham-hak-suara-0-046",
  "category": "Aksi Korporasi",
  "title": "ATIC: Direksi Adriansyah [Tambah] 37.600 Saham, Hak Suara 0,046%",
  "deck": "Direksi ATIC Adriansyah Adnan membeli 37.600 saham pada 2 Desember 2026, menambah kepemilikannya menjadi 1.323.100 lembar.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATIC",
   "Anabatic Technologies",
   "laporan kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-0748-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uvcr-trimegah-sumber-mas-tambah-43-3-juta-saham-hak-suara-23-05",
  "category": "Aksi Korporasi",
  "title": "UVCR: Trimegah Sumber Mas [Tambah] 43,3 Juta Saham, Hak Suara 23,05%",
  "deck": "Trimegah Sumber Mas membeli 43,3 juta saham UVCR secara tidak langsung lewat repurchase agreement pada 2 Desember 2026, menaikkan hak suaranya ke 23,05 persen.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UVCR",
   "Trimegah Karya Pratama",
   "kepemilikan saham",
   "Trimegah Sumber Mas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-3648-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kri-pertahankan-peringkat-inkp-di-raa-stable-outlook-2026-2027",
  "category": "Aksi Korporasi",
  "title": "KRI Pertahankan Peringkat INKP di rAA, [Stable Outlook] 2026-2027",
  "deck": "KRI menegaskan kembali peringkat kredit INKP di rAA, outlook stabil, untuk periode 2 Desember 2026 hingga 1 Desember 2027.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INKP",
   "peringkat kredit",
   "obligasi",
   "KRI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_INKP_E019_1d17054f-d81b-4a8f-b983-aee5b825b320-20261204132334.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "psat-jawab-bursa-soal-volatilitas-saham-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "PSAT Jawab Bursa soal [Volatilitas] Saham: Tak Ada Info Material",
  "deck": "BEI meminta penjelasan PSAT soal volatilitas transaksi sahamnya; perseroan menyatakan tidak ada informasi material maupun rencana aksi korporasi yang belum diungkapkan.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PSAT",
   "volatilitas saham",
   "Bursa Efek Indonesia",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_PSAT_E023A_ca20d5f8-66f0-4517-b531-ccdb5504b847-20261204131637.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ri-arab-saudi-bentuk-komite-investasi-dan-dagang-baru",
  "category": "Global",
  "title": "RI-Arab Saudi Bentuk Komite [Investasi] dan Dagang Baru",
  "deck": "Menko Airlangga dan Menteri Investasi Arab Saudi membentuk komite bersama untuk mendorong kerja sama dagang dan investasi, dengan pertemuan tingkat menteri pertama dijadwalkan awal 2027.",
  "date": "4 Desember 2026",
  "image": "assets/img/kapal-batubara.jpg",
  "tags": [
   "Arab Saudi",
   "Investasi",
   "Airlangga Hartarto",
   "Kerja Sama Ekonomi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7280/menko-airlangga-dan-menteri-investasi-kerajaan-arab-saudi-sepakat-perkuat-kerja-sama-ekonomi-perdagangan-dan-investasi-indonesia-dan-arab-saudi",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "ica-cepa-berlaku-ekspor-ri-ke-kanada-bisa-naik-ke-us-11-8-m",
  "category": "Global",
  "title": "ICA-CEPA Berlaku, Ekspor RI ke Kanada Bisa [Naik] ke US$11,8 M",
  "deck": "ICA-CEPA yang berlaku sejak 1 Desember 2026 diproyeksikan mendongkrak ekspor Indonesia ke Kanada hingga US$11,8 miliar pada 2030, menurut Kemenko Perekonomian.",
  "date": "4 Desember 2026",
  "image": "assets/img/tambang-mineral.jpg",
  "tags": [
   "ICA-CEPA",
   "Indonesia-Kanada",
   "Airlangga Hartarto",
   "perdagangan"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7281/menko-airlangga-dorong-optimalisasi-ica-cepa-perkuat-peluang-perdagangan-dan-investasi-indonesia-kanada",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "atla-komisaris-rudi-sutantra-jual-15-juta-saham-suara-38-43",
  "category": "Aksi Korporasi",
  "title": "ATLA: Komisaris Rudi Sutantra [Jual] 15 Juta Saham, Suara 38,43%",
  "deck": "Komisaris ATLA Rudi R. Sutantra melepas 15 juta saham lewat perjanjian repo pada 3 Desember 2026, hak suaranya turun dari 38,67% menjadi 38,43%.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATLA",
   "laporan kepemilikan",
   "Dewan Komisaris",
   "repurchase agreement"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-7438-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "telkomgroup-jamin-tak-ada-pemadaman-internet-di-papua",
  "category": "Teknologi",
  "title": "TelkomGroup Jamin Tak Ada [Pemadaman] Internet di Papua",
  "deck": "TelkomGroup menyebut gangguan jaringan di sejumlah wilayah Papua akibat masalah infrastruktur dan listrik, bukan kebijakan pemadaman internet.",
  "date": "4 Desember 2026",
  "image": "assets/img/telkomgroup-jamin-tak-ada-pemadaman-internet-di-papua.jpg",
  "imageV": "mx8l0ix0",
  "tags": [
   "telkomgroup",
   "infranexia",
   "telkomsel",
   "papua"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481881-telkomgroup-perkuat-upaya-jaga-konektivitas-di-wilayah-papua"
 },
 {
  "slug": "jaff-market-2026-catat-dampak-ekonomi-rp119-84-miliar",
  "category": "Industri",
  "title": "JAFF Market 2026 Catat Dampak Ekonomi [Rp119,84] Miliar",
  "deck": "Pasar film terbesar di Indonesia ini ditutup di Yogyakarta dengan dampak ekonomi Rp119,84 miliar dan nilai kesepakatan bisnis Rp43,5 miliar.",
  "date": "4 Desember 2026",
  "image": "assets/img/jaff-market-2026-catat-dampak-ekonomi-rp119-84-miliar.jpg",
  "imageV": "mx8l0jce",
  "tags": [
   "JAFF Market 2026",
   "Amar Bank",
   "Industri Film",
   "Yogyakarta"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481857-jaff-market-2026-powered-by-amar-bank-ditutup-perputaran-ekonomi-capai-rp11984"
 },
 {
  "slug": "dkft-q3-2026-laba-bersih-tumbuh-14-5-jadi-rp506-88-miliar",
  "category": "Aksi Korporasi",
  "title": "DKFT Q3-2026: [Laba Bersih] Tumbuh 14,5% Jadi Rp506,88 Miliar",
  "deck": "Laba bersih Central Omega Resources naik 14,50% menjadi Rp506,88 miliar pada sembilan bulan 2026, ditopang penjualan yang tumbuh 17,27%.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DKFT",
   "Central Omega Resources",
   "laba bersih",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_DKFT_E019_5cc8185a-bdc2-4f7b-b9a8-4a74d20a75d0-20261204111947.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hgii-direksi-robin-sunyoto-tambah-300-000-saham-hak-suara-0-27",
  "category": "Aksi Korporasi",
  "title": "HGII: Direksi Robin Sunyoto [Tambah] 300.000 Saham, Hak Suara 0,27%",
  "deck": "Direksi HGII Robin Sunyoto membeli tambahan 300.000 saham lewat perjanjian pembelian kembali pada 1-2 Desember 2026, hak suaranya tetap 0,27%.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HGII",
   "Laporan Kepemilikan Saham",
   "Direksi",
   "Hero Global Investment"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-3486-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-kedelai-naik-25-kppu-pantau-pasokan-tahu-tempe-bandung",
  "category": "UMKM",
  "title": "Harga Kedelai [Naik] 25%, KPPU Pantau Pasokan Tahu-Tempe Bandung",
  "deck": "KPPU turun ke sentra produksi tahu di Sukahaji, Bandung, setelah harga kedelai impor naik 25 persen dalam empat bulan menjadi Rp12.000 per kilogram.",
  "date": "4 Desember 2026",
  "image": "assets/img/kopi-roasting.jpg",
  "tags": [
   "kedelai",
   "tahu tempe",
   "KPPU",
   "Jawa Barat"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-bandung-pantau-kenaikan-harga-kedelai-dan-pasokan-tahu-tempe",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "rupo-medp-2-desember-alihkan-rp493-m-dana-ke-geothermal-pltgu-batam",
  "category": "Aksi Korporasi",
  "title": "RUPO MEDP 2 Desember: [Alihkan] Rp493 M Dana ke Geothermal-PLTGU Batam",
  "deck": "RUPO Obligasi Berkelanjutan I MEDP menyetujui pengalihan total Rp493,41 miliar dana obligasi untuk proyek eksplorasi panas bumi Bonjol dan ekspansi PLTGU Batam, disetujui 2 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEDP",
   "obligasi",
   "RUPO",
   "Medco Power"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_MEDP_E019_2dbe9ada-e567-45b8-b495-7a953c076ef8-20261204103153.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-tifa-12-januari-2027-recording-date-18-desember-2026",
  "category": "Aksi Korporasi",
  "title": "RUPSLB TIFA 12 Januari 2027: [Recording Date] 18 Desember 2026",
  "deck": "KDB Tifa Finance menjadwalkan RUPSLB pada 12 Januari 2027, pemegang saham per 18 Desember 2026 yang berhak hadir dan memberi suara.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TIFA",
   "RUPSLB",
   "KDB Tifa Finance",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_TIFA_E001_17aff815-1523-43c6-aad9-c7cf5128eb87-20261204103053.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-ggrp-jadwal-rapat-12-januari-2027-pendaftaran-18-des",
  "category": "Aksi Korporasi",
  "title": "RUPSLB GGRP: [Jadwal] Rapat 12 Januari 2027, Pendaftaran 18 Des",
  "deck": "GGRP menjadwalkan RUPSLB pada 12 Januari 2027. Pendaftaran pemegang saham ditutup 18 Desember 2026, pemanggilan resmi terbit 21 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GGRP",
   "RUPSLB",
   "Gunung Raja Paksi",
   "KSEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_GGRP_E001_d0a6dbd9-0cca-4e30-b8c7-209b18bb14b7-20261204102114.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jaff-market-2026-dibuka-amar-bank-jadi-sponsor-utama",
  "category": "Bisnis",
  "title": "JAFF Market 2026 Dibuka, [Amar Bank] Jadi Sponsor Utama",
  "deck": "Pasar industri JAFF Market edisi ketiga dibuka di Jogja Expo Center, 28-30 November 2026, mempertemukan pembuat film, pemilik IP, dan mitra bisnis dari dalam dan luar negeri, disponsori Amar Bank.",
  "date": "4 Desember 2026",
  "image": "assets/img/jaff-market-2026-dibuka-amar-bank-jadi-sponsor-utama.jpg",
  "imageV": "mx8fvjqc",
  "tags": [
   "JAFF Market",
   "industri film",
   "Amar Bank",
   "Yogyakarta"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481856-jaff-market-2026-powered-by-amar-bank-dibuka-penghubung-industri-film-indonesia"
 },
 {
  "slug": "emmi-raih-tender-alkes-isdb-rp810-1-miliar-lima-paket-disetujui",
  "category": "Aksi Korporasi",
  "title": "EMMI Raih Tender Alkes ISDB Rp810,1 Miliar: [Lima] Paket Disetujui",
  "deck": "EMMI ditunjuk sebagai penyedia alat kesehatan untuk lima paket proyek rumah sakit rujukan onkologi senilai Rp810,1 miliar, setara 1,8 kali pendapatan 2025.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EMMI",
   "tender alat kesehatan",
   "IsDB",
   "Kementerian Kesehatan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_EMMI_E019_c96411cc-8ec8-439b-8000-400d5708c863-20261204095618.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-naik-ke-rp2-525-000-buyback-melonjak",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Naik] ke Rp2.525.000, Buyback Melonjak",
  "deck": "Harga emas Antam naik Rp20.000 menjadi Rp2.525.000 per gram, sementara harga buyback melonjak Rp53.000 ke Rp2.224.000 per gram.",
  "date": "4 Desember 2026",
  "image": "assets/img/harga-emas-antam-naik-ke-rp2-525-000-buyback-melonjak.jpg",
  "imageV": "mx8fvjur",
  "tags": [
   "emas antam",
   "harga emas antam",
   "buyback"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481871-harga-emas-antam-hari-ini-4-desember-2026-rp2525000-per-gram-buyback-melonjak"
 },
 {
  "slug": "suspensi-smcb-4-desember-delisting-saham-dihentikan-seluruh-pasar",
  "category": "Aksi Korporasi",
  "title": "Suspensi SMCB 4 Desember: [Delisting] Saham Dihentikan Seluruh Pasar",
  "deck": "Bursa menghentikan sementara perdagangan saham SMCB di seluruh pasar sejak sesi pra-pembukaan Jumat, 4 Desember 2026, menyusul proses delisting dan go private.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMCB",
   "suspensi",
   "delisting",
   "go private"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_SMCB_B007_1f243f60-81ad-4c40-adff-cce4b7b351b4-20261204092829.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dgns-arwin-rasyid-tambah-55-01-juta-saham-hak-suara-jadi-5",
  "category": "Aksi Korporasi",
  "title": "DGNS: Arwin Rasyid [Tambah] 55,01 Juta Saham, Hak Suara Jadi 5%",
  "deck": "Arwin Rasyid menambah kepemilikan di DGNS lewat pembelian tidak langsung sejak September, hak suaranya naik dari 1 persen menjadi 5 persen pada awal Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DGNS",
   "Diagnos Laboratorium Utama",
   "kepemilikan saham",
   "Arwin Rasyid"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-04122026-1685-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smcb-ajukan-delisting-dan-go-private-rupslb-8-desember",
  "category": "Aksi Korporasi",
  "title": "SMCB Ajukan [Delisting] dan Go Private, RUPSLB 8 Desember",
  "deck": "SMCB mengajukan rencana penghapusan pencatatan saham dan perubahan jadi perusahaan tertutup, setelah dua tahun sahamnya disuspensi. Rinciannya menyusul bersama pengumuman RUPSLB 8 Desember 2026.",
  "date": "4 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMCB",
   "delisting",
   "go private",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261204_SMCB_E019_9ab51da8-52dd-4445-8315-e9f4355ae432-20261204062806.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "presiden-prabowo-sebut-ekonomi-ri-pragmatisme-rambah-otomotif",
  "category": "Industri",
  "title": "Presiden Prabowo Sebut Ekonomi RI [Pragmatisme], Rambah Otomotif",
  "deck": "Presiden Prabowo menyebut Indonesia memadukan sisi terbaik kapitalisme dan sosialisme lewat filosofi pragmatisme, sekaligus menargetkan produksi sedan dan baterai EV nasional pada 2038.",
  "date": "4 Desember 2026",
  "image": "assets/img/presiden-prabowo-sebut-ekonomi-ri-pragmatisme-rambah-otomotif.jpg",
  "imageV": "mx7zpj5t",
  "tags": [
   "Presiden Prabowo",
   "New Asia Forum 2026",
   "Industri Otomotif",
   "Baterai EV"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481833-presiden-prabowo-indonesia-padukan-sisi-terbaik-kapitalisme-dan-sosialisme"
 },
 {
  "slug": "rupslb-tama-7-desember-penambahan-usaha-transaksi-101-77-aset",
  "category": "Aksi Korporasi",
  "title": "RUPSLB TAMA 7 Desember: [Penambahan Usaha] Transaksi 101,77% Aset",
  "deck": "TAMA menanggapi surat OJK soal rencana menambah usaha holding dan ISP, mengakui ekuitasnya negatif dan nilai transaksi capai 101,77% dari total aset.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TAMA",
   "RUPSLB",
   "ekuitas negatif",
   "ISP"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_TAMA_E019_470a8b41-da81-4643-b94e-4e2024370efa-20261203233442.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mdia-jawab-bursa-tak-ada-fakta-material-di-balik-volatilitas",
  "category": "Aksi Korporasi",
  "title": "MDIA Jawab Bursa: Tak Ada Fakta Material di Balik [Volatilitas]",
  "deck": "Intermedia Capital (MDIA) menegaskan tidak ada informasi material, rencana aksi korporasi, maupun rencana pemegang saham utama dan pengendali di balik volatilitas transaksi sahamnya.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDIA",
   "Intermedia Capital",
   "Bursa Efek Indonesia",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_MDIA_E023A_7d12fbd0-f9ef-4959-8edf-efb3b5a862e9-20261203232358.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "indonesia-temukan-cadangan-tanah-jarang-us-200-miliar",
  "category": "Energi",
  "title": "Indonesia Temukan Cadangan Tanah Jarang [US$200 Miliar]",
  "deck": "Presiden Prabowo Subianto umumkan cadangan logam tanah jarang US$200 miliar dan tembaga-emas US$300 miliar, pemerintah genjot hilirisasi mineral.",
  "date": "3 Desember 2026",
  "image": "assets/img/indonesia-temukan-cadangan-tanah-jarang-us-200-miliar.jpg",
  "imageV": "mx7p2xpj",
  "tags": [
   "hilirisasi",
   "logam tanah jarang",
   "nikel",
   "ESDM"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/temukan-cadangan-logam-tanah-jarang-lebih-dari-usd200-miliar-indonesia-bidik-kekuatan-industri-global",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "uma-smkl-saham-turun-6-53-tak-ada-fakta-material",
  "category": "Aksi Korporasi",
  "title": "UMA SMKL: Saham Turun 6,53%, [Tak Ada] Fakta Material",
  "deck": "SMKL menjawab permintaan penjelasan Bursa atas lonjakan transaksi dan penurunan harga sahamnya pada 30 November 2026, menyatakan tidak ada informasi material yang belum diungkapkan.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMKL",
   "UMA",
   "Bursa Efek Indonesia",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_SMKL_E023A_60b4bc8f-af45-4078-a27a-d1abfb0077e8-20261203213408.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-tama-7-desember-divestasi-aset-dibatalkan",
  "category": "Aksi Korporasi",
  "title": "RUPSLB TAMA 7 Desember: [Divestasi] Aset Dibatalkan",
  "deck": "TAMA membatalkan rencana divestasi dua properti investasi yang sempat jadi agenda RUPSLB, setelah ekuitas dan modal kerja bersihnya tercatat negatif per 30 Juni 2026.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TAMA",
   "RUPSLB",
   "Divestasi Aset",
   "Ekuitas Negatif"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_TAMA_E019_9998121e-0d5e-494d-8247-8d495116277f-20261203212110.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "vern-gugatan-rp10-6-m-ditolak-di-banding-2-kasus-baru-muncul",
  "category": "Aksi Korporasi",
  "title": "VERN: Gugatan Rp10,6 M [Ditolak] di Banding, 2 Kasus Baru Muncul",
  "deck": "VERN menjelaskan ke Bursa tiga gugatan: klaim Rp10,6 miliar dari mantan karyawan ditolak di banding, dua gugatan baru pemeran sinetron senilai Rp5,07 miliar masih dalam mediasi.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VERN",
   "gugatan hukum",
   "Bursa Efek Indonesia",
   "Verona Indah Pictures"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_VERN_E023A_61881ea9-b38e-48ea-bc3b-303c69c6527b-20261203202022.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "untr-transaksi-afiliasi-epn-tambah-modal-rhe-rp83-7-miliar",
  "category": "Aksi Korporasi",
  "title": "UNTR: [Transaksi Afiliasi] EPN Tambah Modal RHE Rp83,7 Miliar",
  "deck": "Anak usaha UNTR, EPN, menambah kepemilikan saham di RHE senilai Rp83,7 miliar untuk modal kerja, sehingga total kepemilikannya naik jadi Rp94,197 miliar.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UNTR",
   "transaksi afiliasi",
   "Redelong Hydro Energy",
   "energi terbarukan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_UNTR_E025A_e4515b44-b918-43bb-9ffa-f10d271f8ba9-20261203201512.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "stok-pupuk-bersubsidi-riau-5-924-ton-realisasi-77-persen",
  "category": "BUMN",
  "title": "Stok Pupuk Bersubsidi Riau [5.924] Ton, Realisasi 77 Persen",
  "deck": "Pupuk Indonesia mencatat stok pupuk bersubsidi di Riau 5.924 ton per akhir November 2026, sementara realisasi penyaluran tahun ini baru 77 persen dari alokasi 16.368 ton.",
  "date": "3 Desember 2026",
  "image": "assets/img/stok-pupuk-bersubsidi-riau-5-924-ton-realisasi-77-persen.jpg",
  "imageV": "mx7jp2mn",
  "tags": [
   "Pupuk Bersubsidi",
   "Riau",
   "Pupuk Indonesia",
   "Musim Tanam"
  ],
  "kreditFoto": "PT Pupuk Indonesia (Persero)",
  "sourceUrl": "https://www.pupuk-indonesia.com/media-info/detail/927/tinjau-gudang-pekanbaru-pupuk-indonesia-siapkan-5924-ton-pupuk-bersubsidi-di-riau",
  "sourceLabel": "PT Pupuk Indonesia (Persero)"
 },
 {
  "slug": "pmthmetd-tgra-rp10-saham-ekuitas-dinilai-rp0-ams-jadi-pengendali",
  "category": "Aksi Korporasi",
  "title": "PMTHMETD TGRA Rp10/Saham: [Ekuitas] Dinilai Rp0, AMS Jadi Pengendali",
  "deck": "Penjelasan Bursa TGRA mengungkap nilai ekuitas Perseroan ditaksir Rp0, harga pelaksanaan saham baru Rp10, dan PT AMS bakal jadi pengendali baru pasca PMTHMETD.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TGRA",
   "PMTHMETD",
   "private placement",
   "pengendali baru"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_TGRA_E023A_efcbd0f4-507f-40df-907f-4184e3ec57b2-20261203193915.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ketr-pergantian-direksi-komisaris-anak-usaha-tmi-jmp",
  "category": "Aksi Korporasi",
  "title": "KETR: [Pergantian] Direksi-Komisaris Anak Usaha TMI, JMP",
  "deck": "KETR mengganti direksi dan komisaris dua anak usaha, TMI dan Jejaring Mitra Persada, efektif 3 Desember 2026 untuk memperkuat tata kelola.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KETR",
   "Direksi",
   "Komisaris",
   "Anak Usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_KETR_E019_847e9b9a-0a1c-42eb-ab8d-874daaaa8b63-20261203192118.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nayz-jawab-bursa-saiko-kuasai-37-02-siapkan-rights-issue",
  "category": "Aksi Korporasi",
  "title": "NAYZ Jawab Bursa: Saiko Kuasai 37,02%, Siapkan [Rights Issue]",
  "deck": "NAYZ menjawab permintaan penjelasan Bursa: Saiko dan SCG kini kuasai 37,02% saham tanpa wajib refloat, serta berencana rights issue dengan suntikan aset non-tunai pada 2027.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NAYZ",
   "rights issue",
   "tender offer",
   "PMHMETD"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_NAYZ_E023A_e13b27b4-15d3-406d-8a63-cb4c712865aa-20261203190243.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-dooh-10-november-komisaris-utama-diganti-ke-hendrik-tee",
  "category": "Aksi Korporasi",
  "title": "RUPSLB DOOH 10 November: [Komisaris Utama] Diganti ke Hendrik Tee",
  "deck": "RUPSLB DOOH pada 10 November 2026 mengganti Komisaris Utama dari Muhammad Fakhri Azhari ke Hendrik Tee, susunan Direksi tak berubah.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOOH",
   "RUPSLB",
   "Dewan Komisaris",
   "Direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_DOOH_E019_f7847cf1-5f09-446b-b3ab-0cc5ea8cbad6-20261203185320.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "babp-jawab-bursa-penarikan-atm-dibatasi-rp2-juta-lcr-81-09",
  "category": "Aksi Korporasi",
  "title": "BABP Jawab Bursa: Penarikan ATM [Dibatasi] Rp2 Juta, LCR 81,09%",
  "deck": "BABP membatasi penarikan tunai dan transfer antarbank maksimal Rp2 juta per hari, sementara rasio likuiditas LCR tercatat 81,09 persen per September 2026.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BABP",
   "likuiditas perbankan",
   "LCR",
   "Bank MNC Internasional"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_BABP_E023A_fd9b8736-ba13-40bb-be66-6a21a8f20c70-20261203185143.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dooh-ganti-nama-jadi-nexora-energy-infrastructure-per-1-desember",
  "category": "Aksi Korporasi",
  "title": "DOOH Ganti Nama Jadi [Nexora Energy Infrastructure] per 1 Desember",
  "deck": "PT Era Media Sejahtera Tbk resmi berganti nama dan logo menjadi PT Nexora Energy Infrastructure Tbk setelah Kementerian Hukum menyetujui perubahan anggaran dasarnya.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOOH",
   "ganti nama perusahaan",
   "Nexora Energy Infrastructure",
   "rebranding"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_DOOH_E019_64f208d9-813c-4851-ad68-2cea9d74941d-20261203184427.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ctra-volatilitas-transaksi-30-november-nihil-info-material-baru",
  "category": "Aksi Korporasi",
  "title": "CTRA Volatilitas Transaksi 30 November: [Nihil] Info Material Baru",
  "deck": "BEI minta penjelasan atas lonjakan volume transaksi saham CTRA pada 30 November 2026; Ciputra menyatakan tidak ada informasi material baru yang belum diungkap.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CTRA",
   "Ciputra Development",
   "BEI",
   "volatilitas transaksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_CTRA_E023A_e0e639df-149d-45b9-a33d-79fbd3f64b68-20261203183636.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-depo-8-desember-laba-bersih-naik-16-4",
  "category": "Aksi Korporasi",
  "title": "Public Expose DEPO 8 Desember: [Laba Bersih] Naik 16,4%",
  "deck": "Penjualan YTD September 2026 naik tipis 0,1% menjadi Rp2,11 triliun, sementara laba bersih melonjak 16,4% menjadi Rp58,70 miliar seiring penambahan dua toko baru.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DEPO",
   "Public Expose",
   "kinerja keuangan",
   "ritel bahan bangunan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_DEPO_E003_f15f8c13-f1be-4aea-85cf-8462e80b96ed-20261203181945.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-ptpw-11-januari-2027-dps-dicatat-17-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB PTPW 11 Januari 2027: DPS [Dicatat] 17 Desember",
  "deck": "RUPSLB PTPW digelar 11 Januari 2027 di Tangerang. DPS dicatat 17 Desember 2026, pemanggilan resmi 18 Desember 2026.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPW",
   "RUPSLB",
   "RUPS",
   "Pratama Widya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_PTPW_E001_7b3a7832-b4b2-4478-b5ff-8d979692e727-20261203181735.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pelunasan-obligasi-biif-rp101-39-miliar-lunas-3-desember",
  "category": "Aksi Korporasi",
  "title": "Pelunasan Obligasi BIIF Rp101,39 Miliar: [Lunas] 3 Desember",
  "deck": "BIIF melunasi pokok Rp100 miliar dan bunga Rp1,39 miliar Obligasi Berkelanjutan IV Tahap II Seri A Ke-4 melalui KSEI pada 3 Desember 2026.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BIIF",
   "obligasi",
   "pelunasan utang",
   "Maybank Finance"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_BIIF_E019_5513f8c7-1bd4-4154-9509-9e13e024cadd-20261203181339.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mglv-jawab-bei-soal-volatilitas-saham-psp-tambah-kepemilikan",
  "category": "Aksi Korporasi",
  "title": "MGLV Jawab BEI soal Volatilitas Saham: PSP [Tambah] Kepemilikan",
  "deck": "NexAI Digital Infrastruktur menegaskan tak ada info material baru di balik volatilitas sahamnya, dan mengungkap pengendali menyerap kelebihan saham rights issue.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MGLV",
   "rights issue",
   "volatilitas saham",
   "pemegang saham pengendali"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_MGLV_E023A_b9ae7891-0137-46fb-a66b-5f6f248b4af7-20261203181157.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupst-cbmf-4-desember-ditunda-jadwal-baru-belum-ditetapkan",
  "category": "Aksi Korporasi",
  "title": "RUPST CBMF 4 Desember [Ditunda]: Jadwal Baru Belum Ditetapkan",
  "deck": "RUPST CBMF untuk tahun buku 2023, 2024, dan 2025 yang dijadwalkan 4 Desember 2026 ditunda tanpa jadwal pengganti yang pasti.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBMF",
   "RUPST",
   "Tata Kelola Perusahaan",
   "Cahaya Bintang Medan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_CBMF_E019_31251048-48f1-468e-83c7-163460ecadda-20261203180700.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-wege-8-desember-divestasi-tiga-aset-dibahas",
  "category": "Aksi Korporasi",
  "title": "Public Expose WEGE 8 Desember: [Divestasi] Tiga Aset Dibahas",
  "deck": "WEGE menggelar Public Expose Tahunan 8 Desember 2026, memaparkan rencana divestasi tiga aset dan kontrak baru yang naik 29,5% jadi Rp790,17 miliar.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WEGE",
   "Public Expose",
   "divestasi aset",
   "WIKA Gedung"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_WEGE_E003_c22a1c09-fa25-4b6b-920f-d8652522a26e-20261203173014.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bni-teken-mou-transisi-energi-di-new-asia-forum",
  "category": "Perbankan",
  "title": "BNI Teken MoU [Transisi] Energi di New Asia Forum",
  "deck": "BNI menandatangani MoU dengan PLN dan Danantara Investment Management di New Asia Forum 2026 untuk memperluas pembiayaan transisi energi dan proyek investasi nasional.",
  "date": "3 Desember 2026",
  "image": "assets/img/bni-teken-mou-transisi-energi-di-new-asia-forum.jpg",
  "imageV": "mx7jp3me",
  "tags": [
   "BNI",
   "New Asia Forum",
   "Danantara",
   "PLN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481768-bni-perluas-kerja-sama-investasi-dan-pembiayaan-di-new-asia-forum-2026"
 },
 {
  "slug": "smmt-umumkan-dematerialisasi-saham-warkat-tenggat-5-mei-2030",
  "category": "Aksi Korporasi",
  "title": "SMMT Umumkan Dematerialisasi Saham Warkat, [Tenggat] 5 Mei 2030",
  "deck": "Golden Eagle Energy (SMMT) meminta pemegang saham bersertifikat fisik mengonversi sahamnya menjadi elektronik lewat PT Adimitra Jasa Korpora, paling lambat 5 Mei 2030.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMMT",
   "dematerialisasi saham",
   "OJK",
   "Golden Eagle Energy"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_SMMT_E019_6ea67e1d-2e71-4506-82b5-760b644860b8-20261203172031.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pertamina-salurkan-431-ribu-tabung-lpg-ke-koperasi-merah-putih",
  "category": "Energi",
  "title": "Pertamina Salurkan [431 Ribu] Tabung LPG ke Koperasi Merah Putih",
  "deck": "Pertamina Patra Niaga menyalurkan sekitar 431.375 tabung LPG 3 Kg ke 5.611 Koperasi Desa/Kelurahan Merah Putih hingga 1 Desember 2026, lewat 1.461 agen penyalur.",
  "date": "3 Desember 2026",
  "image": "assets/img/pertamina-salurkan-431-ribu-tabung-lpg-ke-koperasi-merah-putih.jpg",
  "imageV": "mx7jp42j",
  "tags": [
   "Pertamina",
   "LPG 3 Kg",
   "Koperasi Merah Putih",
   "KDKMP"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481767-pertamina-salurkan-431-ribu-tabung-lpg-3-kg-ke-5611-koperasi-merah-putih"
 },
 {
  "slug": "dividen-interim-unvr-rp60-per-saham-cair-29-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim UNVR Rp60 per Saham, [Cair] 29 Desember",
  "deck": "Direksi dan Komisaris Unilever Indonesia menyetujui dividen interim Rp2,28 triliun atau Rp60 per saham, cum dividen mulai 11 Desember, dibayar 29 Desember 2026.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UNVR",
   "dividen interim",
   "Unilever Indonesia",
   "dividen tunai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_UNVR_E007_03684fd8-2b39-4956-8726-0d3a2c2884f0-20261203171541.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-yupi-8-desember-laba-rp449-16-miliar-per-september-2026",
  "category": "Aksi Korporasi",
  "title": "Public Expose YUPI 8 Desember: [Laba] Rp449,16 Miliar per September 2026",
  "deck": "YUPI menjadwalkan Public Expose Tahunan 2026 pada 8 Desember, memaparkan laba periode berjalan Rp449,16 miliar dan lima entitas anak baru di luar negeri.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "YUPI",
   "Public Expose",
   "Yupi Indo Jelly Gum",
   "ekspansi internasional"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_YUPI_E003_86bd92b6-20df-40ca-b4ba-fee686589db2-20261203170951.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "digi-q3-2026-rugi-susut-ke-rp730-juta-ekuitas-tetap-negatif",
  "category": "Aksi Korporasi",
  "title": "DIGI Q3 2026: [Rugi] Susut ke Rp730 Juta, Ekuitas Tetap Negatif",
  "deck": "Rugi bersih DIGI menyusut 73,9 persen menjadi Rp730 juta pada kuartal III 2026, tetapi ekuitas perseroan makin negatif dan kas anjlok 86 persen.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DIGI",
   "laporan keuangan",
   "ekuitas negatif",
   "kelangsungan usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-131924c4-573e-46c5-a4ed-dd4dd4124381-1/FinancialStatement-2026-III-DIGI.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kemenko-rancang-aturan-investasi-kpbpb-karimun-target-2027",
  "category": "Industri",
  "title": "Kemenko Rancang Aturan Investasi KPBPB Karimun, Target [2027]",
  "deck": "Pemerintah membahas rancangan aturan rinci pembangunan KPBPB Karimun yang ditargetkan jadi acuan izin investasi pada 2027, terintegrasi dengan sistem perizinan online dan tata ruang digital.",
  "date": "3 Desember 2026",
  "image": "assets/img/gudang-bahan-baku.jpg",
  "tags": [
   "KPBPB Karimun",
   "investasi",
   "Kepulauan Riau",
   "Kemenko Perekonomian"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7276/perkuat-pengembangan-kawasan-kemenko-perekonomian-bahas-rencana-pembangunan-kpbpb-karimun",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "ri-baru-penuhi-40-syarat-aturan-lobi-jelang-aksesi-oecd-2028",
  "category": "Makroekonomi",
  "title": "RI Baru Penuhi [40%] Syarat Aturan Lobi Jelang Aksesi OECD 2028",
  "deck": "Indonesia menargetkan jadi anggota penuh OECD pada 2028, tapi baru memenuhi 40 persen syarat aturan lobi dan 11 persen penerapannya menurut Kemenko Perekonomian.",
  "date": "3 Desember 2026",
  "image": "assets/img/bongkar-muat-truk.jpg",
  "tags": [
   "OECD",
   "regulasi lobi",
   "reformasi struktural",
   "antikorupsi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7277/bangun-ekosistem-integritas-menuju-aksesi-oecd-sesmenko-susiwijono-tekankan-pengaturan-lobi-yang-transparan",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "ri-pacu-aksesi-oecd-komite-konsumen-berkunjung-desember",
  "category": "Global",
  "title": "RI Pacu [Aksesi] OECD, Komite Konsumen Berkunjung Desember",
  "deck": "Wamendag bertemu pejabat OECD di Paris membahas proses aksesi Indonesia; tim Komite Kebijakan Konsumen OECD dijadwalkan ke Indonesia pada 8-10 Desember 2026.",
  "date": "3 Desember 2026",
  "image": "assets/img/pasar-modal.jpg",
  "tags": [
   "OECD",
   "aksesi OECD",
   "Kementerian Perdagangan",
   "perlindungan konsumen"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/perkuat-daya-saing-indonesia-akselerasi-proses-aksesi-oecd",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "bi-ubah-limbah-uang-rusak-jadi-listrik-untuk-30-624-rumah",
  "category": "Moneter",
  "title": "BI Ubah Limbah Uang Rusak Jadi Listrik untuk [30.624] Rumah",
  "deck": "Bank Indonesia mengolah limbah uang rusak menjadi listrik bersama PLN, dengan hasil yang disebut cukup memasok sekitar 30.624 rumah tangga di lima pembangkit.",
  "date": "3 Desember 2026",
  "image": "assets/img/brankas-uang-sentral.jpg",
  "tags": [
   "Bank Indonesia",
   "Limbah Uang",
   "PLN",
   "Energi Terbarukan"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2826326.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "brna-jawab-uma-bursa-lonjakan-22-77-tanpa-info-material",
  "category": "Aksi Korporasi",
  "title": "BRNA Jawab [UMA] Bursa: Lonjakan 22,77% Tanpa Info Material",
  "deck": "Harga BRNA melompat Rp115 ke Rp620 pada 1 Desember dengan volume melonjak. Perseroan menyatakan tak ada informasi material yang memicunya.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BRNA",
   "Berlina Tbk",
   "UMA",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_BRNA_E023A_07990106-4d5e-4ff7-abec-a7eca474604d-20261203170011.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sofn-direksi-christopher-presiden-direktur-nobuta-komisaris",
  "category": "Aksi Korporasi",
  "title": "SOFN [Direksi]: Christopher Presiden Direktur, Nobuta Komisaris",
  "deck": "SOFN resmi mengangkat Christopher sebagai Presiden Direktur dan Yuki Nobuta sebagai Komisaris, efektif 3 Desember 2026 setelah lolos uji kepatutan OJK.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SOFN",
   "Summit Oto Finance",
   "Direksi",
   "Komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_SOFN_E019_0b3170a5-8d5c-4b62-8a34-02c7edb51138-20261203165309.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "staa-pemegang-saham-warkat-wajib-dematerialisasi-hingga-2030",
  "category": "Aksi Korporasi",
  "title": "STAA: Pemegang Saham Warkat Wajib [Dematerialisasi] hingga 2030",
  "deck": "STAA mengumumkan pelaksanaan dematerialisasi saham warkat sesuai POJK No. 9/2025, pemegang saham diberi waktu hingga 6 Mei 2030 untuk mengonversi sahamnya.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "STAA",
   "dematerialisasi saham",
   "OJK",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_STAA_E019_ad761bc2-ab34-4d5e-825d-69afdcda7da1-20261203164614.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-bksl-pendapatan-q3-naik-47-3-rp1-2-t",
  "category": "Aksi Korporasi",
  "title": "Public Expose BKSL: Pendapatan Q3 Naik 47,3% [Rp1,2 T]",
  "deck": "Sentul City (BKSL) melaporkan pendapatan Rp1,2 triliun dan laba bersih Rp124,2 miliar hingga kuartal III 2026, masing-masing naik 47,3% dan 67,5% secara tahunan.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BKSL",
   "Sentul City",
   "Paparan Publik",
   "Properti"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_BKSL_E019_a34d8509-9830-4d87-bbbd-88d0c24b545a-20261203164348.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "private-placement-gtra-189-4-juta-saham-rups-7-desember",
  "category": "Aksi Korporasi",
  "title": "Private Placement GTRA 189,4 Juta Saham: [RUPS] 7 Desember",
  "deck": "GTRA menjadwalkan RUPS pemegang saham independen pada 7 Desember 2026 untuk menyetujui penerbitan hingga 189,4 juta saham baru guna melunasi utang.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GTRA",
   "Private Placement",
   "PMTHMETD",
   "RUPS Independen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_GTRA_E019_ca6abbd1-8160-47ca-8b2b-f71854d28471-20261203162716.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mrt-jakarta-target-bundaran-hi-monas-beroperasi-2027",
  "category": "BUMN",
  "title": "MRT Jakarta Target Bundaran HI-Monas [Beroperasi] 2027",
  "deck": "PT MRT Jakarta menargetkan rute Bundaran HI-Monas, lengkap dengan Stasiun Thamrin dan Monas, bisa dipakai publik akhir 2027 setelah pengujian pertengahan tahun itu.",
  "date": "3 Desember 2026",
  "image": "assets/img/mrt-jakarta-target-bundaran-hi-monas-beroperasi-2027.jpg",
  "imageV": "mx7egena",
  "tags": [
   "mrt jakarta",
   "bundaran hi",
   "monas",
   "infrastruktur transportasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481755-mrt-jakarta-targetkan-rute-bundaran-himonas-dapat-dinikmati-publik-pada-2027"
 },
 {
  "slug": "bbkp-hentikan-pub-obligasi-plafon-sisa-rp962-49-miliar-dibatalkan",
  "category": "Aksi Korporasi",
  "title": "BBKP Hentikan PUB Obligasi: [Plafon] Sisa Rp962,49 Miliar Dibatalkan",
  "deck": "Direksi BBKP memutuskan berhenti menghimpun sisa dana Rp962,49 miliar dari dua program obligasi berkelanjutan per 3 Desember 2026, untuk membuka program baru yang lebih fleksibel.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBKP",
   "obligasi korporasi",
   "KB Bank",
   "pendanaan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_BBKP_E019_e95b87f7-02cb-4f72-b9ae-70985641d9e5-20261203152540.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-terstruktur-dr-seri-42-berakhir-21-des-delisting-22-des",
  "category": "Aksi Korporasi",
  "title": "Waran Terstruktur DR Seri 42 [Berakhir] 21 Des, Delisting 22 Des",
  "deck": "RHB Sekuritas (DR) umumkan waran terstruktur seri ke-42 berakhir 21 Desember 2026 dan delisting 22 Desember, mencakup 14 saham acuan dari AADI hingga PTRO.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "Waran Terstruktur",
   "RHB Sekuritas",
   "Delisting"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_DR_E019_a58386c7-8c68-4d11-8c0f-0cfcc3c0e9e4-20261203151654.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-dalami-dugaan-telat-notifikasi-akuisisi-mandala-multifinance",
  "category": "Bisnis",
  "title": "KPPU Dalami Dugaan Telat Notifikasi Akuisisi [Mandala] Multifinance",
  "deck": "KPPU memeriksa alat bukti dugaan keterlambatan pemberitahuan akuisisi PT Mandala Multifinance Tbk oleh MUFG Bank Ltd, dengan sidang penyerahan simpulan dijadwalkan 9 Desember 2026.",
  "date": "3 Desember 2026",
  "image": "assets/img/negosiasi-dagang-meja.jpg",
  "tags": [
   "KPPU",
   "MUFG Bank",
   "Mandala Multifinance",
   "akuisisi"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-periksa-bukti-dugaan-keterlambatan-notifikasi-akuisisi-mandala-multifinance-oleh-mufg-bank",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "kppu-dalami-dugaan-persekongkolan-revitalisasi-pasar-ciparay",
  "category": "Bisnis",
  "title": "KPPU Dalami Dugaan [Persekongkolan] Revitalisasi Pasar Ciparay",
  "deck": "KPPU memeriksa kepala desa dan seorang pedagang Pasar Ciparay untuk menelusuri proses pemilihan mitra revitalisasi, menjelang pemeriksaan Terlapor pada 8 Desember 2026.",
  "date": "3 Desember 2026",
  "image": "assets/img/moneter-bi.jpg",
  "tags": [
   "KPPU",
   "Pasar Ciparay",
   "persekongkolan usaha",
   "revitalisasi pasar"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-dalami-proses-pemilihan-mitra-dan-kondisi-pedagang-dalam-perkara-revitalisasi-pasar-ciparay",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "mrei-direktur-keuangan-dan-sekper-mundur-rups-diagendakan",
  "category": "Aksi Korporasi",
  "title": "MREI: Direktur Keuangan dan Sekper [Mundur], RUPS Diagendakan",
  "deck": "Lukcimo Jahja mengajukan pengunduran diri dari jabatan Direktur Keuangan dan Sekretaris Perusahaan MREI pada 2 Desember 2026 karena alasan pribadi, menunggu keputusan RUPS.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MREI",
   "pengunduran diri direksi",
   "sekretaris perusahaan",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_MREI_E019_37fad73e-96dc-4223-a963-41f44f16ae55-20261203140605.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-andi-11-januari-2027-agenda-ganti-direksi-ubah-alamat",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ANDI 11 Januari 2027: Agenda Ganti Direksi, [Rombak AD]",
  "deck": "PT Andira Agro Tbk memperluas agenda RUPSLB 11 Januari 2027: perubahan Anggaran Dasar kini juga menyesuaikan seluruh AD dengan aturan OJK terbaru, bukan cuma klasifikasi usaha. Jadwal rapat tidak berubah.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ANDI",
   "RUPSLB",
   "Anggaran Dasar",
   "Tata Kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_ANDI_E001_f9737e3e-5ddd-4921-903c-5b7e5bb42acd-20261203132256.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ppri-dirut-dan-komisaris-mundur-berlaku-efektif-usai-rupslb",
  "category": "Aksi Korporasi",
  "title": "PPRI: Direktur Catur Jatiwaluyo Juga Mundur, Tunggu [RUPSLB]",
  "deck": "Direktur Catur Jatiwaluyo mengajukan pengunduran diri 7 Desember 2026, menambah daftar pejabat PPRI yang mundur setelah Dirut dan Komisaris awal bulan ini, semua menanti RUPSLB.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPRI",
   "RUPSLB",
   "pengunduran diri",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_PPRI_E019_7a5422e4-ddfe-43a5-9749-9f3edcb4d215-20261203123153.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "issp-saham-warkat-wajib-didematerialisasi-tenggat-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "ISSP: Saham Warkat Wajib Didematerialisasi, [Tenggat] 6 Mei 2030",
  "deck": "ISSP meminta pemegang saham yang masih memegang sertifikat fisik (SKS) mengurus dematerialisasi sebelum 6 Mei 2030, kalau tidak sahamnya masuk kategori aset tidak diklaim.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ISSP",
   "dematerialisasi saham",
   "POJK 9/2025",
   "administrasi efek"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_ISSP_E019_b802b678-eebb-49d1-a571-45ad6b020e85-20261203122549.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-periksa-dugaan-diskriminasi-distributor-benang-bedah-covidien",
  "category": "Industri",
  "title": "KPPU Periksa Dugaan [Diskriminasi] Distributor Benang Bedah Covidien",
  "deck": "KPPU memulai persidangan dugaan perjanjian tertutup dan diskriminasi dalam distribusi benang bedah Covidien, melibatkan empat terlapor termasuk distributor lama dan penggantinya.",
  "date": "3 Desember 2026",
  "image": "assets/img/jalur-perakitan.jpg",
  "tags": [
   "KPPU",
   "Covidien",
   "Persaingan Usaha",
   "Distribusi Alat Kesehatan"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-sidangkan-dugaan-perjanjian-tertutup-dan-diskriminasi-benang-bedah-covidien",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "telkom-dan-telkomsel-terima-lhp-pemeriksaan-bpk",
  "category": "BUMN",
  "title": "Telkom dan Telkomsel Terima [LHP] Pemeriksaan BPK",
  "deck": "Telkom dan Telkomsel menerima Laporan Hasil Pemeriksaan kinerja dari BPK RI untuk semester II 2025, bagian dari pengawasan negara atas tata kelola BUMN telekomunikasi.",
  "date": "3 Desember 2026",
  "image": "assets/img/telkom-dan-telkomsel-terima-lhp-pemeriksaan-bpk.jpg",
  "imageV": "mx73h8te",
  "tags": [
   "Telkom",
   "Telkomsel",
   "BPK RI",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481699-terima-lhp-bpk-telkomgroup-perkuat-komitmen-tata-kelola-dan-kinerja-perusahaan"
 },
 {
  "slug": "public-expose-ppre-kontrak-baru-turun-49-margin-tergerus",
  "category": "Aksi Korporasi",
  "title": "Public Expose PPRE: Kontrak Baru [Turun] 49%, Margin Tergerus",
  "deck": "Materi Public Expose Tahunan PPRE menunjukkan kontrak baru kuartal III 2026 turun 49% dan margin kotor tergerus ke 11,63%, di tengah rencana reset keuangan lima tahun.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPRE",
   "Public Expose",
   "PP Presisi",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_PPRE_E003_c1b188f3-e336-4fd0-bee9-0948f0bc070a-20261203111534.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "perpres-baru-atur-gerakan-makan-ikan-dua-kali-sepekan",
  "category": "Industri",
  "title": "Perpres Baru Atur Gerakan [Makan Ikan] Dua Kali Sepekan",
  "deck": "KKP menindaklanjuti Perpres Nomor 74 Tahun 2026 tentang Gemarikan dengan mengajak masyarakat makan ikan minimal dua kali sepekan, didukung enam program penguatan pasokan ikan nasional.",
  "date": "3 Desember 2026",
  "image": "assets/img/perpres-baru-atur-gerakan-makan-ikan-dua-kali-sepekan.jpg",
  "imageV": "mx70gz0t",
  "tags": [
   "Gemarikan",
   "KKP",
   "Perpres 74/2026",
   "konsumsi ikan"
  ],
  "kreditFoto": "Kementerian Kelautan dan Perikanan",
  "sourceUrl": "https://kkp.go.id/news/news-detail/kkp-ajak-masyarakat-makan-ikan-dua-kali-dalam-seminggu-00l7.html",
  "sourceLabel": "Kementerian Kelautan dan Perikanan"
 },
 {
  "slug": "sulsel-deflasi-0-13-kppu-awasi-tarif-bus-jelang-nataru",
  "category": "Makroekonomi",
  "title": "Sulsel Deflasi 0,13%, KPPU [Awasi] Tarif Bus Jelang Nataru",
  "deck": "BPS mencatat Sulawesi Selatan deflasi 0,13 persen pada November 2026, sementara KPPU Makassar mulai mencermati potensi kenaikan tarif bus menjelang Natal dan Tahun Baru.",
  "date": "3 Desember 2026",
  "image": "assets/img/terminal-bus.jpg",
  "tags": [
   "KPPU",
   "tarif bus",
   "deflasi Sulsel",
   "Nataru"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-makassar-cermati-potensi-kenaikan-tarif-bus-jelang-nataru",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "pasar-lada-global-diprediksi-tumbuh-2-33-per-tahun-hingga-2034",
  "category": "Industri",
  "title": "Pasar Lada Global Diprediksi Tumbuh [2,33]% per Tahun hingga 2034",
  "deck": "Indonesia memperkuat daya saing lada nasional saat Pertemuan Tahunan IPC Ke-54 digelar di Bali, di tengah proyeksi pasar lada dunia tumbuh 2,33 persen per tahun hingga 2034.",
  "date": "3 Desember 2026",
  "image": "assets/img/pasar-lada-global-diprediksi-tumbuh-2-33-per-tahun-hingga-2034.jpg",
  "imageV": "mx70h2nz",
  "tags": [
   "lada",
   "IPC",
   "Kemendag",
   "ekspor rempah"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/peningkatan-daya-saing-kunci-manfaatkan-pertumbuhan-pasar-lada-global-233-persen",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "bolt-jelaskan-ke-bursa-lonjakan-harga-2-72-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "BOLT Jelaskan ke Bursa: [Lonjakan] Harga 2,72% Tak Ada Info Material",
  "deck": "BOLT merespons permintaan Bursa terkait lonjakan volume dan harga saham pada 30 November 2026, menyatakan tidak ada informasi material yang diketahui.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLT",
   "Garuda Metalindo",
   "volatilitas saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_BOLT_E023A_b50e1312-1947-40e1-a613-299efa905943-20261203102900.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-ltls-18-januari-2027-dps-pemegang-saham-17-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB LTLS 18 Januari 2027: [DPS] Pemegang Saham 17 Desember",
  "deck": "Lautan Luas (LTLS) menjadwalkan RUPSLB pada 18 Januari 2027, dengan pencatatan pemegang saham berhak hadir per 17 Desember 2026.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LTLS",
   "RUPSLB",
   "Lautan Luas",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_LTLS_E001_1ec85706-9b0a-4a64-a7f8-ce59cc17d693-20261203102540.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-iikp-realisasi-pemulihan-masih-0-tenggat-jan-2027",
  "category": "Aksi Korporasi",
  "title": "Suspensi IIKP: Realisasi Pemulihan [Masih 0%], Tenggat Jan 2027",
  "deck": "Laporan progres pemulihan suspensi IIKP mencatat keempat rencana masih 0%, dengan tenggat berturut pada akhir Desember 2026 dan akhir Januari 2027.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IIKP",
   "Inti Agri Resources",
   "suspensi saham",
   "arwana super red"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_IIKP_E019_07b332d2-12ef-4e82-94c2-45a7441547e9-20261203101231.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bbtn-rampungkan-transfer-aset-kredit-smbci-final-rp7-47-triliun",
  "category": "Aksi Korporasi",
  "title": "BBTN Rampungkan Transfer Aset Kredit SMBCI, [Final] Rp7,47 Triliun",
  "deck": "BBTN dan SMBC Indonesia menandatangani laporan penyelesaian final pengalihan aset pinjaman pensiunan, nilai akhir Rp7,47 triliun, naik dari estimasi awal Rp7,34 triliun.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBTN",
   "SMBC Indonesia",
   "pengalihan aset pinjaman",
   "perbankan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_BBTN_E019_f1d2d892-9575-4542-828e-e41d140898a8-20261203093231.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-naik-tipis-ke-rp2-505-000-gram",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Naik] Tipis ke Rp2.505.000/Gram",
  "deck": "Harga emas batangan Antam naik Rp10.000 menjadi Rp2.505.000 per gram pada 3 Desember 2026, sementara harga buyback tercatat Rp2.171.000 per gram.",
  "date": "3 Desember 2026",
  "image": "assets/img/harga-emas-antam-naik-tipis-ke-rp2-505-000-gram.jpg",
  "imageV": "mx70h2z1",
  "tags": [],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481676-harga-emas-antam-hari-ini-3-desember-2026-naik-tipis-jadi-rp2505000-per-gram"
 },
 {
  "slug": "tifa-dapat-pinjaman-us-10-juta-dari-kdb-transaksi-afiliasi",
  "category": "Aksi Korporasi",
  "title": "TIFA Dapat Pinjaman US$10 Juta dari KDB: [Transaksi Afiliasi]",
  "deck": "KDB Tifa Finance menerima fasilitas kredit US$10 juta, sekitar Rp183,92 miliar, dari pemegang saham pengendalinya, Korea Development Bank, bertenor dua tahun.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TIFA",
   "KDB Tifa Finance",
   "transaksi afiliasi",
   "fasilitas kredit"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261203_TIFA_E019_75fd5d4a-acce-4804-8042-bc2201fab66d-20261203085221.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ombudsman-94-daerah-timur-belum-dapat-konversi-lpg",
  "category": "Energi",
  "title": "Ombudsman: 94 Daerah Timur Belum Dapat [Konversi] LPG",
  "deck": "Ombudsman menemukan 94 kabupaten/kota di Indonesia Timur belum tersentuh konversi LPG, dengan harga di sejumlah daerah jauh melampaui HET. ESDM punya waktu 30 hari untuk menanggapi rekomendasi.",
  "date": "3 Desember 2026",
  "image": "assets/img/ombudsman-94-daerah-timur-belum-dapat-konversi-lpg.jpg",
  "imageV": "mx6v3tp5",
  "tags": [
   "LPG",
   "Ombudsman",
   "ESDM",
   "Indonesia Timur"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/bermitra-dengan-ombudsman-kementerian-esdm-perkuat-tata-kelola-distribusi-lpg-dan-siapkan-peta-jalan-konversi",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "ri-as-bahas-dagang-permendag-baru-larang-produk-kerja-paksa",
  "category": "Global",
  "title": "RI-AS Bahas Dagang, Permendag Baru Larang Produk [Kerja Paksa]",
  "deck": "Kemendag menerima delegasi AS untuk membahas keseimbangan dagang kedua negara, sekaligus menegaskan aturan baru yang melarang impor barang hasil kerja paksa.",
  "date": "3 Desember 2026",
  "image": "assets/img/ri-as-bahas-dagang-permendag-baru-larang-produk-kerja-paksa.jpg",
  "imageV": "mx6v3whs",
  "tags": [
   "Perdagangan",
   "Indonesia-AS",
   "Kerja Paksa",
   "Ekspor Impor"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kemendag-intensifkan-dialog-dengan-as-pastikan-perdagangan-saling-menguntungkan",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "wskt-wki-transaksi-afiliasi-bunga-pinjaman-turun-ke-4-2",
  "category": "Aksi Korporasi",
  "title": "WSKT-WKI [Transaksi Afiliasi]: Bunga Pinjaman Turun ke 4,2%",
  "deck": "WSKT dan anak usahanya WKI memangkas bunga pinjaman pemegang saham dari 10 persen jadi 4,2 persen lewat tiga amendemen bertanggal 30 November 2026.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WSKT",
   "Waskita Karya",
   "transaksi afiliasi",
   "WKI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_WSKT_E025A_d65f3e3b-51a2-42b7-9fa3-c59b2f5c2276-20261202235110.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tlkm-ke-bei-bukan-tersangka-korupsi-kpk-2017-2018-klarifikasi",
  "category": "Aksi Korporasi",
  "title": "TLKM ke BEI: Bukan Tersangka Korupsi KPK 2017-2018 [Klarifikasi]",
  "deck": "TLKM menjawab permintaan BEI terkait pemberitaan dugaan korupsi pengadaan fiktif 2017-2018 di KPK, menegaskan tidak jadi tersangka dan belum ada dampak material.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TLKM",
   "KPK",
   "korupsi",
   "Telkom Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_TLKM_E023A_aa6fd3e8-4590-4ced-ab49-d1147f995ea2-20261202222847.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pnm-genjot-penyaluran-kredit-bunga-8-persen-untuk-perempuan",
  "category": "UMKM",
  "title": "PNM Genjot Penyaluran Kredit Bunga [8 Persen] untuk Perempuan",
  "deck": "PNM memperkuat pendampingan petugas lapangan untuk memperluas penyaluran kredit berbunga 8 persen bagi target 1,7 juta perempuan prasejahtera lewat program KPPS.",
  "date": "2 Desember 2026",
  "image": "assets/img/pnm-genjot-penyaluran-kredit-bunga-8-persen-untuk-perempuan.jpg",
  "imageV": "mx6exozj",
  "tags": [
   "PNM",
   "KPPS",
   "kredit perempuan",
   "UMKM"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481620-pnm-perkuat-pelayanan-untuk-perluas-penyaluran-kpps-8-persen"
 },
 {
  "slug": "sqmi-dirut-oktavia-mundur-plt-andrianto-gantikan-30-nov",
  "category": "Aksi Korporasi",
  "title": "SQMI: Dirut Oktavia Mundur, [Plt] Andrianto Gantikan 30 Nov",
  "deck": "RUPST Wilton Makmur Indonesia menyetujui pengunduran diri Direktur Utama efektif 30 November 2026; Andrianto D. Lawrence jadi Plt Dirut.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SQMI",
   "Wilton Makmur Indonesia",
   "pergantian direksi",
   "RUPST"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_SQMI_E036_84ae7dbc-3ddf-4897-8a90-405c572841cc-20261202220545.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "iyma-berdiri-benahi-izin-dan-marina-kapal-pesiar",
  "category": "Industri",
  "title": "IYMA Berdiri, [Benahi] Izin dan Marina Kapal Pesiar",
  "deck": "Asosiasi baru pelaku usaha yacht nasional, IYMA, resmi berdiri untuk menyatukan suara industri yang selama ini terpecah dalam urusan izin dan infrastruktur marina.",
  "date": "2 Desember 2026",
  "image": "assets/img/iyma-berdiri-benahi-izin-dan-marina-kapal-pesiar.jpg",
  "imageV": "mx69lbwd",
  "tags": [
   "kapal pesiar",
   "IYMA",
   "wisata bahari",
   "marina"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481618-asosiasi-kapal-pesiar-maritim-indonesia-resmi-berdiri"
 },
 {
  "slug": "mknt-revisi-laporan-keuangan-interim-usai-permintaan-bei",
  "category": "Aksi Korporasi",
  "title": "MKNT Revisi Laporan Keuangan [Interim] Usai Permintaan BEI",
  "deck": "MKNT menjawab permintaan penjelasan lanjutan BEI soal pemilik anak usaha energi HBEH, sekaligus menyatakan laporan keuangan kuartal III 2026 akan direvisi.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MKNT",
   "Bursa Efek Indonesia",
   "struktur kepemilikan",
   "revisi laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_MKNT_E023A_2133518d-acfd-4fb0-9c50-fdc8fb2cd414-20261202213253.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kementerian-transmigrasi-raih-opini-wtp-dari-bpk",
  "category": "Makroekonomi",
  "title": "Kementerian Transmigrasi Raih Opini [WTP] dari BPK",
  "deck": "Kementerian Transmigrasi menuntaskan 26 rekomendasi BPK dan menyetor Rp2,69 miliar ke kas negara, meraih opini WTP serta apresiasi Komisi V DPR.",
  "date": "2 Desember 2026",
  "image": "assets/img/kementerian-transmigrasi-raih-opini-wtp-dari-bpk.jpg",
  "imageV": "mx69lcbu",
  "tags": [
   "Kementerian Transmigrasi",
   "BPK",
   "DPR",
   "WTP"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481599-kementerian-transmigrasi-tuntaskan-seluruh-rekomendasi-bpk-tahun-2025"
 },
 {
  "slug": "wika-gagal-bayar-kupon-obligasi-dan-sukuk-rupo-30-desember",
  "category": "Aksi Korporasi",
  "title": "WIKA Gagal Bayar Kupon Obligasi dan Sukuk, [RUPO] 30 Desember",
  "deck": "WIKA dinyatakan lalai membayar bunga obligasi dan bagi hasil sukuk yang jatuh tempo 3 November 2026; RUPO/RUPSU empat seri surat utang digelar 30 Desember.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "obligasi",
   "sukuk",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_WIKA_E019_17562005-a97d-4dc2-851d-88469463526a-20261202200411.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-wika-30-desember-panggilan-dimuat-media-16-desember",
  "category": "Aksi Korporasi",
  "title": "RUPO WIKA 30 Desember: [Panggilan] Dimuat Media 16 Desember",
  "deck": "Wali amanat Bank Mega mengumumkan panggilan RUPO obligasi WIKA tahap I 2020 akan dimuat di koran nasional 16 Desember, rapat digelar 30 Desember di Jakarta.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "obligasi",
   "RUPO",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_WIKA_E019_06a3218d-a113-425a-9470-7328a2943f0a-20261202200402.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "airlangga-target-ekonomi-ri-tumbuh-6-tahun-2027",
  "category": "Makroekonomi",
  "title": "Airlangga Target Ekonomi RI Tumbuh [6%] Tahun 2027",
  "deck": "Pemerintah menetapkan target pertumbuhan ekonomi 6 persen pada 2027, ditopang insentif pajak pekerja, percepatan izin usaha, dan perluasan ekspor lewat perjanjian dagang baru.",
  "date": "2 Desember 2026",
  "image": "assets/img/jalan-tol-konstruksi.jpg",
  "tags": [
   "pertumbuhan ekonomi",
   "pajak penghasilan",
   "New Asia Forum",
   "izin usaha"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7275/menko-airlangga-paparkan-empat-mesin-pertumbuhan-ekonomi-6-di-new-asia-forum-bali",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "koperasi-desa-dikelola-agrinas-dua-tahun-sebelum-ke-warga",
  "category": "UMKM",
  "title": "Koperasi Desa Dikelola [Agrinas] Dua Tahun sebelum ke Warga",
  "deck": "Mendag Budi Santoso meninjau Koperasi Desa Merah Putih di Badung, Bali, bagian kunjungan serempak ke 141 titik koperasi se-Indonesia yang diatur Perpres 82/2026.",
  "date": "2 Desember 2026",
  "image": "assets/img/koperasi-desa-dikelola-agrinas-dua-tahun-sebelum-ke-warga.jpg",
  "imageV": "mx64tu25",
  "tags": [
   "KDKMP",
   "Koperasi Desa Merah Putih",
   "Kementerian Perdagangan",
   "Bali"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/mendag-busan-dorong-kdkmp-segera-berfungsi-penuh",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "pertamina-trans-kontinental-raih-bisra-lewat-desa-energi-berdikari",
  "category": "BUMN",
  "title": "Pertamina Trans Kontinental Raih BISRA Lewat [Desa Energi Berdikari]",
  "deck": "Pertamina Trans Kontinental menang penghargaan BISRA 2026 atas program Desa Energi Berdikari di Kariangau, Balikpapan, yang memadukan budidaya pangan dan energi surya untuk warga sekitar.",
  "date": "2 Desember 2026",
  "image": "assets/img/pertamina-trans-kontinental-raih-bisra-lewat-desa-energi-berdikari.jpg",
  "imageV": "mx64tuym",
  "tags": [
   "Pertamina",
   "BUMN",
   "CSR",
   "Desa Energi Berdikari"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481589-strategi-ptk-dorong-ekonomi-sirkular-dan-energi-bersih-bagi-masyarakat-kariangau"
 },
 {
  "slug": "skrn-jawab-permintaan-bursa-tidak-ada-aksi-korporasi-3-bulan",
  "category": "Aksi Korporasi",
  "title": "SKRN Jawab Permintaan Bursa: [Tidak Ada] Aksi Korporasi 3 Bulan",
  "deck": "SKRN menegaskan ke Bursa Efek Indonesia tidak ada fakta material tersembunyi, dan pemegang saham pengendali belum berencana mengubah kepemilikannya.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SKRN",
   "Superkrane Mitra Utama",
   "Bursa Efek Indonesia",
   "pemegang saham pengendali"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_SKRN_E023A_7f828179-bd68-4422-8431-9133ef67f656-20261202183003.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bmri-siapkan-rp1-triliun-untuk-pelunasan-obligasi-29-desember",
  "category": "Aksi Korporasi",
  "title": "BMRI Siapkan Rp1 Triliun untuk [Pelunasan] Obligasi 29 Desember",
  "deck": "Bank Mandiri menyatakan telah menyiapkan dana Rp1 triliun untuk melunasi pokok Obligasi Keberlanjutan Berkelanjutan I Tahap I 2025 Seri A yang jatuh tempo 29 Desember 2026.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BMRI",
   "Bank Mandiri",
   "obligasi",
   "pembayaran utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_BMRI_E019_f282f8f3-28ed-4697-bdaa-dd53a8c10364-20261202175122.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "perdagangan-hmetd-bmas-r-berakhir-3-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Perdagangan HMETD BMAS-R [Berakhir] 3 Desember 2026",
  "deck": "Masa perdagangan hak beli saham baru BMAS-R tutup 3 Desember 2026, kodenya dicabut dari bursa mulai hari berikutnya.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BMAS-R",
   "BMAS",
   "HMETD",
   "Bank Kasikorn Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/Exchange/Peng-Batas Akhir Perdagangan BMAS-R261203-No. Peng-00235BEI.POP12-2026.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pupuk-indonesia-buka-demplot-pertanian-modern-di-kulon-progo",
  "category": "BUMN",
  "title": "Pupuk Indonesia Buka [Demplot] Pertanian Modern di Kulon Progo",
  "deck": "PT Pupuk Indonesia membangun lahan percontohan pertanian modern 5 hektare di Kulon Progo, sembari penyaluran pupuk bersubsidi di DIY mencapai 78 persen dari alokasi tahun ini.",
  "date": "2 Desember 2026",
  "image": "assets/img/pupuk-indonesia-buka-demplot-pertanian-modern-di-kulon-progo.jpg",
  "imageV": "mx5z1moy",
  "tags": [
   "Pupuk Indonesia",
   "Pupuk Bersubsidi",
   "Yogyakarta",
   "Pertanian Modern"
  ],
  "kreditFoto": "PT Pupuk Indonesia (Persero)",
  "sourceUrl": "https://www.pupuk-indonesia.com/media-info/detail/925/pupuk-indonesia-dorong-modernisasi-pertanian-di-yogyakarta-melalui-demplot-pm-aas",
  "sourceLabel": "PT Pupuk Indonesia (Persero)"
 },
 {
  "slug": "pupuk-indonesia-garap-rencana-pabrik-amonia-us-500-juta-di-batam",
  "category": "BUMN",
  "title": "Pupuk Indonesia Garap Rencana Pabrik Amonia [US$500 Juta] di Batam",
  "deck": "Pupuk Indonesia menjajaki pabrik amonia senilai US$500 juta di Batam untuk mengincar bisnis bahan bakar kapal berbasis amonia yang mulai digarap Singapura.",
  "date": "2 Desember 2026",
  "image": "assets/img/pupuk-indonesia-garap-rencana-pabrik-amonia-us-500-juta-di-batam.jpg",
  "imageV": "mx5z1npi",
  "tags": [
   "Pupuk Indonesia",
   "Ammonia Hub",
   "Batam",
   "BP Batam"
  ],
  "kreditFoto": "PT Pupuk Indonesia (Persero)",
  "sourceUrl": "https://www.pupuk-indonesia.com/media-info/detail/926/bermodal-us500-juta-pupuk-indonesia-incar-pasar-ammonia-bunkering-singapura",
  "sourceLabel": "PT Pupuk Indonesia (Persero)"
 },
 {
  "slug": "esdm-baru-0-4-persen-potensi-energi-bersih-ri-tergarap",
  "category": "Energi",
  "title": "ESDM: Baru [0,4 Persen] Potensi Energi Bersih RI Tergarap",
  "deck": "Potensi energi baru terbarukan RI tercatat 3.687 gigawatt, tapi yang terbangun baru 0,4 persennya. RUPTL PLN 2025-2034 targetkan 76 persen tambahan listrik dari EBT.",
  "date": "2 Desember 2026",
  "image": "assets/img/esdm-baru-0-4-persen-potensi-energi-bersih-ri-tergarap.jpg",
  "imageV": "mx5z1p9e",
  "tags": [
   "Energi Terbarukan",
   "ESDM",
   "RUPTL",
   "PLN"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/energi-jadi-benteng-pertahanan-negara-bahlil-dorong-optimalisasi-potensi-ebt-3687-gw",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "permendag-baru-wajibkan-keterbukaan-ai-dalam-e-commerce",
  "category": "Teknologi",
  "title": "Permendag Baru Wajibkan Keterbukaan [AI] dalam E-Commerce",
  "deck": "Aturan baru Kemendag mewajibkan platform e-commerce mengungkap penggunaan AI dalam rekomendasi produk, dibahas RI di forum OECD Paris.",
  "date": "2 Desember 2026",
  "image": "assets/img/permendag-baru-wajibkan-keterbukaan-ai-dalam-e-commerce.jpg",
  "imageV": "mx5z1xak",
  "tags": [
   "AI",
   "Kementerian Perdagangan",
   "OECD",
   "Perlindungan Konsumen"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indonesia-dorong-tata-kelola-ai-yang-berorientasi-perlindungan-konsumen",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "kadi-selidiki-ulang-antidumping-serat-polyester-3-negara",
  "category": "Industri",
  "title": "KADI [Selidiki] Ulang Antidumping Serat Polyester 3 Negara",
  "deck": "KADI memulai peninjauan ulang bea masuk antidumping serat polyester (PSF) dari India, Tiongkok, dan Taiwan yang berlaku sejak 2022, di tengah lonjakan impor dari ketiga negara itu.",
  "date": "2 Desember 2026",
  "image": "assets/img/mesin-tekstil.jpg",
  "tags": [
   "antidumping",
   "polyester staple fiber",
   "KADI",
   "impor tekstil"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kadi-inisiasi-penyelidikan-sunset-review-antidumping-impor-polyester-staple-fiber-asal-india-tiongkok-dan-taiwan",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "direktur-operasional-futr-mundur-rupslb-digelar-14-desember",
  "category": "Aksi Korporasi",
  "title": "Direktur Operasional FUTR Mundur, [RUPSLB] Digelar 14 Desember",
  "deck": "Dana Wijaya mengajukan pengunduran diri dari jabatan Direktur Operasional FUTR, keputusan akhir ditentukan RUPSLB 14 Desember 2026.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FUTR",
   "pergantian direksi",
   "RUPSLB",
   "Direktur Operasional"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_FUTR_E019_cec53ac4-42cc-4585-bfc4-297f7123787b-20261202170757.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tama-akui-pinjaman-pengendali-rp142-23-m-belum-diungkap",
  "category": "Aksi Korporasi",
  "title": "TAMA Akui Pinjaman Pengendali Rp142,23 M Belum [Diungkap]",
  "deck": "TAMA akui pinjaman Rp142,23 miliar dari pengendali LTA belum diungkap sesuai aturan, sementara dana divestasi aset Rp84,22 miliar ke PNM kini diarahkan untuk melunasi utang tersebut.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TAMA",
   "Lancartama Sejati",
   "transaksi afiliasi",
   "divestasi aset"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_TAMA_E023A_841d8605-755b-4be9-aad0-b2fdda3fedc9-20261202170255.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mtmh-dematerialisasi-saham-warkat-wajib-dikonversi-tenggat-2030",
  "category": "Aksi Korporasi",
  "title": "MTMH: [Dematerialisasi] Saham Warkat Wajib Dikonversi, Tenggat 2030",
  "deck": "PT Murni Sadar Tbk mewajibkan pemegang saham berbentuk warkat mengonversi sahamnya ke bentuk elektronik sebelum 6 Mei 2030, sesuai POJK No. 9/2025.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MTMH",
   "dematerialisasi saham",
   "pemegang saham",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_MTMH_E019_713de3ea-6bad-4b56-9583-da66c89a71ab-20261202165905.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mina-tak-ada-info-material-soal-volatilitas-saham-ke-bursa",
  "category": "Aksi Korporasi",
  "title": "MINA: Tak Ada Info Material Soal [Volatilitas] Saham ke Bursa",
  "deck": "Sanurhasta Mitra menjawab permintaan penjelasan BEI atas volatilitas sahamnya, menyatakan tidak ada fakta material maupun rencana korporasi yang belum diungkap.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MINA",
   "Sanurhasta Mitra",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_MINA_E023A_b5a0238b-25f4-4aba-b2fd-315002151fa5-20261202163954.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-swat-8-januari-2027-cut-off-pemegang-saham-16-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB SWAT 8 Januari 2027: [Cut-off] Pemegang Saham 16 Desember",
  "deck": "PT Sriwahana Adityakarta Tbk (SWAT) menjadwalkan RUPSLB pada 8 Januari 2027 di Hotel Aston Surakarta, dengan batas pencatatan pemegang saham pada 16 Desember 2026 untuk menentukan hak suara.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SWAT",
   "RUPSLB",
   "RUPS",
   "Sriwahana Adityakarta"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_SWAT_E001_3659932f-e16c-466b-b86e-edd6fdb3fe91-20261202163050.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jasa-marga-raih-6-penghargaan-inovasi-nasional",
  "category": "BUMN",
  "title": "Jasa Marga Raih 6 Penghargaan [Inovasi] Nasional",
  "deck": "Jasa Marga mengantongi dua Diamond, satu Platinum, dan tiga Gold di ajang inovasi nasional TKMPN XXX 2026, lewat inovasi berbasis AI hingga pengolahan air hujan.",
  "date": "2 Desember 2026",
  "image": "assets/img/jasa-marga-raih-6-penghargaan-inovasi-nasional.jpg",
  "imageV": "mx5z1xqe",
  "tags": [
   "jasa marga",
   "jalan tol",
   "inovasi",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481541-jasa-marga-borong-6-penghargaan-lewat-inovasi-canggih-di-jalan-tol"
 },
 {
  "slug": "pesta-nasabah-mekaar-catat-transaksi-ratusan-juta",
  "category": "UMKM",
  "title": "Pesta Nasabah Mekaar Catat Transaksi [Ratusan Juta]",
  "deck": "Pesta Nasabah Mekaar 2026 di Yogyakarta membukukan transaksi ratusan juta rupiah dari puluhan usaha mikro binaan PNM, menandai perluasan program dari sekadar pembiayaan ke pendampingan pasar.",
  "date": "2 Desember 2026",
  "image": "assets/img/pesta-nasabah-mekaar-catat-transaksi-ratusan-juta.jpg",
  "imageV": "mx5z1y62",
  "tags": [
   "PNM Mekaar",
   "UMKM",
   "pemberdayaan perempuan",
   "Yogyakarta"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481539-usaha-perempuan-mekaar-catat-transaksi-ratusan-juta-begini-strategi-pnm"
 },
 {
  "slug": "runs-kalah-gugatan-bpjs-tk-bayar-rp452-64-juta-lewat-tenggat",
  "category": "Aksi Korporasi",
  "title": "RUNS Kalah Gugatan BPJS TK, [Bayar] Rp452,64 Juta Lewat Tenggat",
  "deck": "PN Sleman memutus RUNS wajib bayar Rp452,64 juta tunggakan dan denda BPJS Ketenagakerjaan, tenggat dua bulan sejak putusan sudah lewat tanpa pembayaran.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RUNS",
   "BPJS Ketenagakerjaan",
   "gugatan",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_RUNS_E019_4504996b-f5c3-4650-8722-202d7beac59d-20261202154430.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "truk-pengendalian-beralih-ke-prk-30-jika-tender-offer-tuntas",
  "category": "Aksi Korporasi",
  "title": "TRUK: [Pengendalian] Beralih ke PRK 30% Jika Tender Offer Tuntas",
  "deck": "TRUK menjelaskan ke BEI bahwa kendali akan beralih ke PT Pukul Rata Kanan dengan 30% saham jika tender offer sukarela tuntas, serta merinci biaya sengketa akses jalan di Balaraja.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRUK",
   "tender offer",
   "perubahan pengendali",
   "Guna Timur Raya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_TRUK_E023A_01d4d27a-5aca-4d84-a3d9-89aaaf40ebb0-20261202152539.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-part-pemegang-saham-utama-tak-berencana-lepas-saham",
  "category": "Aksi Korporasi",
  "title": "UMA PART: [Pemegang Saham Utama] Tak Berencana Lepas Saham",
  "deck": "Menjawab permintaan Bursa soal volatilitas saham PART 19-27 November 2026, manajemen sebut tak ada info material baru dan pemegang saham utama belum berencana ubah kepemilikan saham.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PART",
   "volatilitas saham",
   "rights issue",
   "pemegang saham utama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_PART_E023A_29464a99-60f9-4139-a137-6f1bdd9d9016-20261202150242.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-pnse-manajemen-tak-tahu-pemicu-saham-ambrol-24-6-ke-rp282",
  "category": "Aksi Korporasi",
  "title": "UMA PNSE: Manajemen [Tak Tahu] Pemicu Saham Ambrol 24,6% ke Rp282",
  "deck": "PNSE menyatakan tidak ada informasi material atau rencana aksi korporasi di balik anjloknya saham 24,6% ke Rp282 pada 19-24 November 2026.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PNSE",
   "UMA",
   "volatilitas saham",
   "Pudjiadi & Sons"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_PNSE_E023A_c505a816-9b28-46a9-8743-8b38e4314663-20261202145353.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "netv-jawab-permintaan-bursa-rups-digelar-usai-dirut-mundur",
  "category": "Aksi Korporasi",
  "title": "NETV Jawab Permintaan Bursa: [RUPS] Digelar Usai Dirut Mundur",
  "deck": "Bursa meminta penjelasan atas volatilitas transaksi saham NETV; perseroan menyatakan tak ada informasi material dan akan menggelar RUPS menyusul mundurnya Direktur Utama.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NETV",
   "RUPS",
   "volatilitas saham",
   "pergantian direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_NETV_E023A_2c5fed1d-7f7c-4784-8ef4-9e3bc0ac7044-20261202145016.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pico-umumkan-dematerialisasi-saham-warkat-sesuai-pojk-9-2025",
  "category": "Aksi Korporasi",
  "title": "PICO Umumkan [Dematerialisasi] Saham Warkat Sesuai POJK 9/2025",
  "deck": "Pemegang saham PICO yang masih memegang saham fisik (warkat) diminta menyerahkan Surat Kolektif Saham ke BAE untuk dikonversi ke bentuk elektronik.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PICO",
   "Dematerialisasi Saham",
   "POJK 9/2025",
   "Pelangi Indah Canindo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_PICO_E019_5355ba70-a7dd-4057-bb2c-f854aaa6142d-20261202143943.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-adrohdch7a-hd-disesuaikan-efektif-9-desember",
  "category": "Aksi Korporasi",
  "title": "Waran ADROHDCH7A HD [Disesuaikan]: Efektif 9 Desember",
  "deck": "Harga dan rasio pelaksanaan waran ADROHDCH7A disesuaikan karena ADRO bagi dividen, angka final diumumkan usai cum date 8 Desember, efektif 9 Desember.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HD",
   "ADRO",
   "waran terstruktur",
   "ADROHDCH7A"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_HD_E019_392b269c-6084-485c-ba52-e397c6457524-20261202143930.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-batu-bara-acuan-naik-ke-us-136-per-ton-desember",
  "category": "Energi",
  "title": "Harga Batu Bara Acuan [Naik] ke US$136 per Ton Desember",
  "deck": "Kementerian ESDM menetapkan Harga Batu Bara Acuan periode I Desember 2026 sebesar US$136,01 per ton, naik 3,98 persen dari periode sebelumnya dan jadi dasar hitung royalti tambang.",
  "date": "2 Desember 2026",
  "image": "assets/img/harga-batu-bara-acuan-naik-ke-us-136-per-ton-desember.jpg",
  "imageV": "mx5tjwqc",
  "tags": [
   "Batu Bara",
   "ESDM",
   "Royalti",
   "Harga Komoditas"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/awali-desember-2026-harga-batu-bara-acuan-menguat-jadi-usd-13601-per-ton",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "ri-kanada-ica-cepa-mulai-berlaku-tarif-ekspor-turun",
  "category": "Global",
  "title": "RI-Kanada [ICA-CEPA] Mulai Berlaku, Tarif Ekspor Turun",
  "deck": "Perjanjian dagang Indonesia-Kanada resmi berlaku 1 Desember 2026, membuka tarif preferensial untuk tekstil, alas kaki, elektronik, hingga jasa profesional ke pasar Kanada.",
  "date": "2 Desember 2026",
  "image": "assets/img/ri-kanada-ica-cepa-mulai-berlaku-tarif-ekspor-turun.jpg",
  "imageV": "mx5tjzee",
  "tags": [
   "ICA-CEPA",
   "ekspor",
   "Kanada",
   "perdagangan"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/ica-cepa-berlaku-pintu-ekspor-indonesia-ke-kanada-terbuka-lebar",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "idx-minta-inov-koreksi-lk-q3-piutang-dan-aset-rp83-37-m-keliru",
  "category": "Aksi Korporasi",
  "title": "IDX Minta INOV Koreksi LK Q3: [Piutang] dan Aset Rp83,37 M Keliru",
  "deck": "INOV akui kesalahan rumus Excel bikin piutang keliru tercatat dan reklasifikasi aset sewa Rp83,37 miliar salah dicatat. Bursa minta koreksi laporan keuangan dalam lima hari bursa.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INOV",
   "laporan keuangan",
   "Bursa Efek Indonesia",
   "restatement"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_INOV_E023A_23d4da0c-88b2-45f8-8c1a-ee918c633b1e-20261202141110.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inov-jawab-bursa-divestasi-urecel-ke-cip-capital-tuntas-2027",
  "category": "Aksi Korporasi",
  "title": "INOV Jawab Bursa: [Divestasi] Urecel ke CIP Capital, Tuntas 2027",
  "deck": "Inocycle menjelaskan ke Bursa rencana melepas 45,8% saham Urecel Indonesia ke CIP Capital Pte Ltd, sekaligus mengoreksi data piutang kuartal III-2026.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INOV",
   "divestasi",
   "Urecel Indonesia",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_INOV_E023A_39d728a7-43b4-4092-a55a-090329d94f2c-20261202140755.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kupon-obligasi-excl-rp15-4-m-step-up-0-34-usai-downgrade-fitch",
  "category": "Aksi Korporasi",
  "title": "Kupon Obligasi EXCL Rp15,4 M: [Step-Up] 0,34% Usai Downgrade Fitch",
  "deck": "EXCL membayar kupon ke-17 tiga seri obligasi senilai total Rp15,39 miliar pada 1 Desember 2026, termasuk tambahan bunga 0,34% akibat penurunan rating Fitch.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EXCL",
   "obligasi",
   "kupon",
   "Fitch Ratings"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_EXCL_E019_53d8e7e0-344d-49a4-b1b1-07501542d41a-20261202140527.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dematerialisasi-saham-widi-tenggat-warkat-dikonversi-2030",
  "category": "Aksi Korporasi",
  "title": "Dematerialisasi Saham WIDI: [Tenggat] Warkat Dikonversi 2030",
  "deck": "WIDI mengumumkan pemegang saham berbentuk warkat atau SKS wajib dikonversi lewat PT Bima Registra sebelum 6 Mei 2030, atau berisiko masuk status saham tidak diklaim.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIDI",
   "dematerialisasi saham",
   "POJK 9/2025",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_WIDI_E019_6a36b63d-0988-4265-840b-a67ecf9a8fc0-20261202133616.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-sttp-8-desember-laba-bersih-stagnan-0-43",
  "category": "Aksi Korporasi",
  "title": "Public Expose STTP 8 Desember: [Laba Bersih] Stagnan 0,43%",
  "deck": "Siantar Top menggelar Public Expose Tahunan pada 8 Desember di Surabaya, memaparkan penjualan sembilan bulan 2026 naik 11,24% tapi laba bersih cuma tumbuh 0,43%.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "STTP",
   "Siantar Top",
   "public expose",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_STTP_E003_3af6a0a5-e87c-4177-a3ae-c66a9d99a7e6-20261202132521.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "telkom-lanjutkan-perampingan-50-anak-usaha",
  "category": "BUMN",
  "title": "Telkom Lanjutkan [Perampingan] 50 Anak Usaha",
  "deck": "Telkom merampingkan 50 dari 68 anak usaha, 28 selesai dan 22 sisanya ditargetkan tuntas akhir 2026, sejalan dengan peralihan perannya jadi pengelola strategi dan modal grup.",
  "date": "2 Desember 2026",
  "image": "assets/img/telkom-lanjutkan-perampingan-50-anak-usaha.jpg",
  "imageV": "mx5tjzw3",
  "tags": [
   "Telkom",
   "BUMN",
   "restrukturisasi",
   "TelkomGroup"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481502-fokus-bangun-bisnis-yang-lebih-kompetitif-telkom-lanjutkan-streamlining"
 },
 {
  "slug": "go-private-igar-rupslb-9-desember-buyback-rp1-050-saham",
  "category": "Aksi Korporasi",
  "title": "Go Private IGAR, RUPSLB 9 Desember: [Buyback] Rp1.050/Saham",
  "deck": "IGAR berencana go private dan delisting dari BEI, membeli kembali 155,6 juta saham publik (16,78%) senilai maksimal Rp163,44 miliar pada harga Rp1.050 per saham.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IGAR",
   "go private",
   "delisting",
   "buyback saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_IGAR_E019_88c029db-78f0-4558-b7c0-b81db5069197-20261202124257.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lppi-pastikan-obligasi-seri-c-dibayar-dana-cadangan",
  "category": "Aksi Korporasi",
  "title": "LPPI Pastikan [Obligasi] Seri C Dibayar Dana Cadangan",
  "deck": "LPPI menegaskan tak berencana melunasi obligasinya dengan utang bank baru, dan akan mengandalkan dana cadangan untuk membayar Obligasi Seri C saat jatuh tempo.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LPPI",
   "obligasi",
   "Pefindo",
   "pulp dan kertas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_LPPI_E019_540f05c1-9033-4c32-8136-b0d8adb2aa80-20261202113109.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "menko-airlangga-bahas-dagang-ri-as-impor-capai-us-9-92-miliar",
  "category": "Global",
  "title": "Menko Airlangga Bahas Dagang RI-AS, Impor Capai [US$9,92] Miliar",
  "deck": "Airlangga Hartarto bertemu Dubes USTR Julie Callahan membahas tindak lanjut perjanjian dagang RI-AS, dengan fokus pada kedelai dan sawit.",
  "date": "2 Desember 2026",
  "image": "assets/img/teknologi-logistik.jpg",
  "tags": [
   "Indonesia-AS",
   "Perdagangan",
   "Kedelai",
   "Sawit"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7270/bertemu-ambassador-julie-callahan-ustr-menko-airlangga-dorong-penguatan-rantai-pasok-dan-perdagangan-indonesia-as",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pemerintah-naikkan-target-kur-2026-ke-rp325-triliun",
  "category": "Makroekonomi",
  "title": "Pemerintah Naikkan Target [KUR] 2026 ke Rp325 Triliun",
  "deck": "Menko Airlangga memaparkan sejumlah agenda ekonomi berjalan, dari kenaikan target KUR 2026 jadi Rp325 triliun hingga penandatanganan IEU-CEPA dan target aksesi OECD 2028.",
  "date": "2 Desember 2026",
  "image": "assets/img/pasar-ikan.jpg",
  "tags": [
   "IEU-CEPA",
   "KUR",
   "OECD",
   "PSPK"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7271/perkuat-tata-kelola-dan-daya-saing-ekonomi-pemerintah-dorong-kontribusi-strategis-profesi-akuntan",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "indonesia-kejar-aksesi-oecd-uu-konsumen-direvisi-untuk-2027",
  "category": "Global",
  "title": "Indonesia Kejar Aksesi OECD, UU Konsumen [Direvisi] untuk 2027",
  "deck": "Kemendag membahas kemajuan aksesi Indonesia ke OECD di Paris, seiring revisi UU Perlindungan Konsumen 1999 yang ditargetkan selesai pada 2027.",
  "date": "2 Desember 2026",
  "image": "assets/img/indonesia-kejar-aksesi-oecd-uu-konsumen-direvisi-untuk-2027.jpg",
  "imageV": "mx5my17r",
  "tags": [
   "OECD",
   "Kementerian Perdagangan",
   "Perlindungan Konsumen",
   "Ekspor"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indonesia-pastikan-aksesi-ke-oecd-seiring-dengan-perbaruan-kebijakan-perlindungan-konsumen",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "rupslb-bpfi-8-januari-2027-jadwal-dps-16-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BPFI 8 Januari 2027: [Jadwal] DPS 16 Desember",
  "deck": "BPFI menjadwalkan RUPSLB pada 8 Januari 2027, dengan tanggal pencatatan pemegang saham 16 Desember 2026 dan pemanggilan resmi 17 Desember 2026.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BPFI",
   "RUPSLB",
   "Woori Finance Indonesia",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_BPFI_E001_8132ca2d-ce96-4dc7-bd0d-fb22fc9be563-20261202111108.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-terstruktur-dr-seri-38-berakhir-21-des-delisting-22-des",
  "category": "Aksi Korporasi",
  "title": "Waran Terstruktur DR Seri 38 Berakhir 21 Des, [Delisting] 22 Des",
  "deck": "Sepuluh seri waran terstruktur terbitan RHB Sekuritas (DR) berhenti diperdagangkan 16 Desember dan dilaksanakan otomatis 21 Desember 2026, lalu didelisting sehari setelahnya.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "waran terstruktur",
   "RHB Sekuritas",
   "delisting"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_DR_E019_ccc9682a-56f7-40e4-a717-579a115bb063-20261202103923.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-bles-rp10-1-per-saham-cair-23-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim BLES Rp10,1 per Saham, [Cair] 23 Desember 2026",
  "deck": "PT Superior Prima Sukses Tbk (BLES) membagikan dividen interim Rp10,1 per saham, total Rp89,79 miliar, dibayarkan 23 Desember 2026.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BLES",
   "dividen interim",
   "Superior Prima Sukses",
   "KSEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_BLES_E007_df4e61f3-63ec-43ee-b7a5-3cf2de64cc9a-20261202100120.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pamg-jawab-bursa-utang-ke-pemegang-saham-tembus-rp43-52-miliar",
  "category": "Aksi Korporasi",
  "title": "PAMG Jawab Bursa: [Utang] ke Pemegang Saham Tembus Rp43,52 Miliar",
  "deck": "PAMG menjelaskan ke BEI bahwa utang kepada Direktur Utama Christopher Sumasto Tjia naik 64,80% menjadi Rp43,52 miliar, sementara perusahaan membukukan rugi Rp2,56 miliar pada sembilan bulan 2026.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PAMG",
   "Bima Sakti Pertiwi",
   "Mal Pekanbaru",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_PAMG_E023A_499e35f1-508c-4feb-bc5e-f704ca53b256-20261202095742.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bq-waran-aadibqcz6a-disesuaikan-ikuti-dividen-aadi-us-500-juta",
  "category": "Aksi Korporasi",
  "title": "BQ: Waran AADIBQCZ6A [Disesuaikan] Ikuti Dividen AADI US$500 Juta",
  "deck": "Harga dan rasio pelaksanaan waran AADIBQCZ6A disesuaikan setelah AADI membagikan dividen interim US$500 juta, dibayarkan 11 Desember 2026.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BQ",
   "AADI",
   "waran terstruktur",
   "dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_BQ_E019_cbb5968d-a79b-4e42-9654-c00a9955c061-20261202095303.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-dukung-new-asia-forum-2026-di-bali",
  "category": "BUMN",
  "title": "BRI [Dukung] New Asia Forum 2026 di Bali",
  "deck": "BRI menyatakan dukungan terhadap New Asia Forum 2026 yang digagas Danantara Indonesia, forum investasi di Bali untuk memperkuat posisi Indonesia menarik modal global.",
  "date": "2 Desember 2026",
  "image": "assets/img/bri-dukung-new-asia-forum-2026-di-bali.jpg",
  "imageV": "mx5my1pc",
  "tags": [
   "BRI",
   "Danantara Indonesia",
   "New Asia Forum",
   "investasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481464-bri-dukung-new-asia-forum-2026-perkuat-investasi-global-di-indonesia"
 },
 {
  "slug": "ppatk-dana-korban-scam-yang-dikembalikan-baru-22-persen",
  "category": "Perbankan",
  "title": "PPATK: Dana Korban Scam yang [Dikembalikan] Baru 22 Persen",
  "deck": "Dari dana hasil penipuan online yang rekeningnya berhasil diblokir otoritas, baru sekitar 22 persen yang kembali ke korban hingga akhir Oktober 2026, menurut data PPATK dan OJK.",
  "date": "2 Desember 2026",
  "image": "assets/img/ppatk-dana-korban-scam-yang-dikembalikan-baru-22-persen.jpg",
  "imageV": "mx5iwqon",
  "tags": [
   "PPATK",
   "pencucian uang",
   "scam online",
   "OJK"
  ],
  "kreditFoto": "Pusat Pelaporan dan Analisis Transaksi Keuangan",
  "sourceUrl": "https://www.ppatk.go.id/siaran_pers/read/1713/melalui-brew-2026-ppatk-dan-aatki-perkuat-peran-strategis-analis-dalam-memerangi-kejahatan-keuangan.html",
  "sourceLabel": "Pusat Pelaporan dan Analisis Transaksi Keuangan"
 },
 {
  "slug": "ri-revisi-uu-konsumen-kejar-aksesi-oecd",
  "category": "Global",
  "title": "RI Revisi UU Konsumen, Kejar Aksesi [OECD]",
  "deck": "Pemerintah merevisi UU Perlindungan Konsumen 1999 untuk mengatur transaksi digital seperti live shopping, seiring proses aksesi RI ke OECD yang menyasar kebijakan perdagangan dan konsumen.",
  "date": "2 Desember 2026",
  "image": "assets/img/1-050-umkm-di-20-provinsi-didampingi-raih-sertifikasi-halal.jpg",
  "tags": [
   "OECD",
   "Perlindungan Konsumen",
   "Kemendag",
   "Perdagangan Digital"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indonesia-pastikan-aksesi-ke-oecd-seiring-perbaruan-kebijakan-perlindungan-konsumen",
  "sourceLabel": "Kementerian Perdagangan"
 }
];
