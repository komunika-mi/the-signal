// Indeks ramping untuk beranda dan berita.html: kartu + pencarian saja,
// tanpa badan artikel. Diturunkan dari articles.js oleh bake-root.mjs -
// jangan diedit manual, dan JANGAN memuat articles.js dari halaman mana
// pun: 45% isinya tidak pernah dipakai browser dan ukurannya tumbuh
// mengikuti arsip.
var ARTICLES = [
 {
  "slug": "plts-cirata-baru-pakai-15-persen-waduk-bisa-tiga-kali-lipat",
  "category": "Energi",
  "title": "PLTS Cirata Baru Pakai 15 Persen Waduk, Bisa [Tiga] Kali Lipat",
  "deck": "Panel surya di Waduk Cirata baru menutupi 15 persen permukaan waduk, menyisakan ruang pengembangan hingga tiga kali kapasitas yang sudah terpasang menurut PLN.",
  "date": "2 Januari 2027",
  "image": "assets/img/plts-cirata-baru-pakai-15-persen-waduk-bisa-tiga-kali-lipat.jpg",
  "imageV": "myeldrej",
  "tags": [
   "PLTS Cirata",
   "Energi Terbarukan",
   "PLN",
   "Purwakarta"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/baru-15-persen-waduk-terpakai-plts-terapung-cirata-berpeluang-tumbuh-tiga-kali-lipat",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "hba-batubara-januari-naik-ke-usd140-50-tertinggi-sejak-2023",
  "category": "Energi",
  "title": "HBA Batubara Januari [Naik] ke USD140,50, Tertinggi sejak 2023",
  "deck": "Kementerian ESDM menetapkan Harga Batubara Acuan periode pertama Januari 2027 sebesar USD140,50 per ton, naik 2,95 persen dari Desember dan tertinggi sejak Agustus 2023.",
  "date": "2 Januari 2027",
  "image": "assets/img/hba-batubara-januari-naik-ke-usd140-50-tertinggi-sejak-2023.jpg",
  "imageV": "myeldtd7",
  "tags": [
   "HBA",
   "Batubara",
   "ESDM",
   "Royalti"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/hba-januari-2027-naik-ke-usd14050-per-ton-tertinggi-sejak-agustus-2023",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "pnm-padukan-modal-dan-pendampingan-bagi-nasabah-2027",
  "category": "UMKM",
  "title": "PNM Padukan Modal dan [Pendampingan] bagi Nasabah 2027",
  "deck": "PNM menargetkan pembiayaan dan pendampingan usaha berjalan beriringan pada 2027, setelah program kredit bunga 8% untuk perempuan prasejahtera melampaui target pada 2026.",
  "date": "2 Januari 2027",
  "image": "assets/img/pnm-padukan-modal-dan-pendampingan-bagi-nasabah-2027.jpg",
  "imageV": "myeldtz1",
  "tags": [
   "PNM",
   "UMKM",
   "KPPS 8%",
   "perempuan prasejahtera"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486638-bukan-sekadar-modal-pnm-siap-dampingi-perempuan-prasejahtera-tumbuh-lebih-kuat"
 },
 {
  "slug": "pemerintah-siapkan-stimulus-rp31-7-triliun-untuk-2027",
  "category": "Makroekonomi",
  "title": "Pemerintah Siapkan Stimulus [Rp31,7 Triliun] untuk 2027",
  "deck": "Kemenko Perekonomian merangkum agenda ekonomi 2027: sistem ekspor satu pintu, perluasan akses pasar Uni Eropa, dan stimulus Rp31,7 triliun untuk menjaga daya beli serta lapangan kerja.",
  "date": "2 Januari 2027",
  "image": "assets/img/pasar-beras.jpg",
  "tags": [
   "IEU-CEPA",
   "Ekspor",
   "Stimulus Ekonomi",
   "APBN 2027"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7340/pemerintah-perkuat-reformasi-2027-untuk-meningkatkan-daya-saing-global-dan-pertumbuhan-ekonomi",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "harga-emas-antam-stagnan-di-rp2-427-000-awal-tahun-2027",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Stagnan] di Rp2.427.000 Awal Tahun 2027",
  "deck": "Harga emas Antam tak berubah pada hari kedua 2027, bertahan di Rp2.427.000 per gram, sementara buyback tetap di Rp2.143.000 per gram.",
  "date": "2 Januari 2027",
  "image": "assets/img/harga-emas-antam-stagnan-di-rp2-427-000-awal-tahun-2027.jpg",
  "imageV": "mye0xap6",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "buyback emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486581-harga-emas-antam-hari-ini-2-januari-tak-bergerak-sejak-hari-pertama-2027-tetap-di-angka-rp2427000-per-gram"
 },
 {
  "slug": "keju-gppj-bel-teken-cspa-jual-beli-saham-bersyarat",
  "category": "Aksi Korporasi",
  "title": "KEJU: GPPJ-Bel Teken [CSPA] Jual Beli Saham Bersyarat",
  "deck": "GPPJ menandatangani Perjanjian Jual Beli Saham Bersyarat dengan Bel S.A untuk melepas sebagian sahamnya di KEJU, tanpa mengubah susunan pengendali perusahaan.",
  "date": "2 Januari 2027",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KEJU",
   "GOOD",
   "Bel S.A",
   "CSPA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202701/20270102_KEJU_E019_4128cf99-7da9-43f6-8df2-f30cf23cf2d5-20270102074401.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-naik-ke-rp2-427-000-per-gram-awal-2027",
  "category": "Bisnis",
  "title": "Harga Emas Antam [Naik] ke Rp2.427.000 per Gram Awal 2027",
  "deck": "Harga emas Antam naik Rp2.000 menjadi Rp2.427.000 per gram pada 1 Januari 2027, sementara harga buyback naik Rp4.000 menjadi Rp2.143.000 per gram.",
  "date": "1 Januari 2027",
  "image": "assets/img/harga-emas-antam-naik-ke-rp2-427-000-per-gram-awal-2027.jpg",
  "imageV": "myd9rpdt",
  "tags": [
   "harga emas antam",
   "harga emas hari ini",
   "buyback emas",
   "investasi emas batangan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486549-harga-emas-antam-hari-ini-1-januari-2027-naik-tembus-rp2427-juta-per-gram-cek"
 },
 {
  "slug": "pertamina-kirim-397-ribu-barel-minyak-dari-aljazair",
  "category": "Energi",
  "title": "Pertamina Kirim 397 Ribu Barel Minyak dari [Aljazair]",
  "deck": "Anak usaha Pertamina mengirim 397.179 barel minyak mentah hasil produksi sendiri dari ladang di Aljazair, bagian dari strategi memperkuat pasokan energi nasional.",
  "date": "1 Januari 2027",
  "image": "assets/img/pertamina-kirim-397-ribu-barel-minyak-dari-aljazair.jpg",
  "imageV": "myd6zuun",
  "tags": [
   "pertamina",
   "minyak mentah",
   "aljazair",
   "ketahanan energi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486546-pertamina-kirim-397-ribu-barel-minyak-dari-aljazair-ini-dampaknya-bagi-ketahana"
 },
 {
  "slug": "menhub-tinjau-posko-siaga-telkomgroup-di-yogyakarta-12",
  "category": "Teknologi",
  "title": "Menhub Tinjau Posko Siaga TelkomGroup di Yogyakarta [12%]",
  "deck": "Menteri Perhubungan Dudy Purwagandhi meninjau kesiapan jaringan TelkomGroup di Yogyakarta untuk Nataru, saat trafik internet internasional diproyeksikan naik 12 persen menjadi 29,73 Tbps.",
  "date": "1 Januari 2027",
  "image": "assets/img/menhub-tinjau-posko-siaga-telkomgroup-di-yogyakarta-12.jpg",
  "imageV": "myd6zvrc",
  "tags": [
   "TelkomGroup",
   "Nataru 2027",
   "Kementerian Perhubungan",
   "Konektivitas Internet"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486542-menteri-perhubungan-kunjungi-posko-telkomgroup-siaga-nataru-di-yogyakarta"
 },
 {
  "slug": "pupuk-indonesia-siapkan-rp125-triliun-bangun-pabrik-di-papua-maluku",
  "category": "BUMN",
  "title": "Pupuk Indonesia Siapkan [Rp125 Triliun] Bangun Pabrik di Papua-Maluku",
  "deck": "Pupuk Indonesia menyiapkan investasi Rp125 triliun untuk delapan pabrik baru, termasuk di Papua Barat dan Maluku, guna mengganti pabrik tua dan menopang ketahanan pangan di Indonesia Timur.",
  "date": "1 Januari 2027",
  "image": "assets/img/pupuk-indonesia-siapkan-rp125-triliun-bangun-pabrik-di-papua-maluku.jpg",
  "imageV": "mycw8trw",
  "tags": [
   "Pupuk Indonesia",
   "Papua Barat",
   "Maluku",
   "ketahanan pangan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486516-pupuk-indonesia-siapkan-investasi-rp125-triliun-bangun-pabrik-pupuk-baru-di-pap"
 },
 {
  "slug": "kek-batang-proyeksikan-investasi-rp87-62-triliun-hingga-2029",
  "category": "Industri",
  "title": "KEK Batang Proyeksikan Investasi [Rp87,62] Triliun hingga 2029",
  "deck": "KEK Industropolis Batang di Jawa Tengah menargetkan investasi Rp87,62 triliun hingga 2029, didukung kerja sama dengan Provinsi Fujian, Tiongkok, dan program hunian pekerja.",
  "date": "1 Januari 2027",
  "image": "assets/img/industri-tekstil.jpg",
  "tags": [
   "KEK Batang",
   "Investasi Industri",
   "TCTP Fujian",
   "Perumahan Pekerja"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7338/kek-industropolis-batang-perkuat-transformasi-industri-proyeksikan-potensi-investasi-rp8762-triliun-hingga-2029",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "kek-tanjung-sauh-catat-investasi-rp7-22-triliun-hingga-2026",
  "category": "Industri",
  "title": "KEK Tanjung Sauh [Catat] Investasi Rp7,22 Triliun hingga 2026",
  "deck": "Realisasi investasi di KEK Tanjung Sauh, Batam, mencapai Rp7,22 triliun hingga triwulan III 2026, dengan pembangkit listrik baru ditargetkan beroperasi awal 2027.",
  "date": "1 Januari 2027",
  "image": "assets/img/buruh-pabrik.jpg",
  "tags": [
   "KEK Tanjung Sauh",
   "Investasi",
   "Batam",
   "Energi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7339/pemerintah-perkuat-pengembangan-energi-dan-logistik-terintegrasi-di-kek-tanjung-sauh-dorong-investasi-2027",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pnm-catat-laba-rp1-65-triliun-layani-16-1-juta-nasabah",
  "category": "UMKM",
  "title": "[PNM] Catat Laba Rp1,65 Triliun, Layani 16,1 Juta Nasabah",
  "deck": "Sepanjang 2026, PNM mencatat laba bersih Rp1,65 triliun dan melayani 16,1 juta nasabah lewat program kredit bunga rendah bagi perempuan pengusaha ultra mikro.",
  "date": "1 Januari 2027",
  "image": "assets/img/pnm-catat-laba-rp1-65-triliun-layani-16-1-juta-nasabah.jpg",
  "imageV": "mycqf1p4",
  "tags": [
   "PNM",
   "KPPS",
   "UMKM",
   "Pembiayaan Ultra Mikro"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486498-kilas-balik-2026-pnm-terus-hadir-membuka-kesempatan-bagi-masyarakat"
 },
 {
  "slug": "pengamat-minta-kejelasan-data-migas-padang-pancuran",
  "category": "Energi",
  "title": "Pengamat Minta Kejelasan Data Migas [Padang Pancuran]",
  "deck": "Pengamat energi mendesak Pertamina menjelaskan secara teknis klaim potensi minyak di Padang Pancuran agar tidak disalahpahami sebagai cadangan siap produksi.",
  "date": "1 Januari 2027",
  "image": "assets/img/pengamat-minta-kejelasan-data-migas-padang-pancuran.jpg",
  "imageV": "mycqf23a",
  "tags": [
   "pertamina",
   "migas",
   "padang pancuran",
   "hulu migas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486494-pengamat-dorong-kejelasan-data-teknis-potensi-migas-padang-pancuran"
 },
 {
  "slug": "cabai-rawit-tembus-rp104-000-telur-rp30-150-per-kg",
  "category": "Makroekonomi",
  "title": "Cabai Rawit Tembus [Rp104.000], Telur Rp30.150 per Kg",
  "deck": "PIHPS Nasional mencatat harga sejumlah komoditas pangan pada 1 Januari 2027, termasuk cabai rawit merah Rp104.000 dan telur ayam ras Rp30.150 per kilogram.",
  "date": "1 Januari 2027",
  "image": "assets/img/cabai-rawit-tembus-rp104-000-telur-rp30-150-per-kg.jpg",
  "imageV": "mycg6r6z",
  "tags": [
   "harga pangan hari ini",
   "cabai rawit",
   "telur",
   "PIHPS"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486477-harga-pangan-1-januari-2027-cabai-rawit-merah-rp104000-per-kilogram-dan-telur-rp30150-per-kilogram-di-awal-tahun"
 },
 {
  "slug": "harga-emas-antam-naik-tipis-ke-rp2-427-000-di-awal-2027",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Naik] Tipis ke Rp2.427.000 di Awal 2027",
  "deck": "Harga emas batangan Antam naik Rp2.000 menjadi Rp2.427.000 per gram pada 1 Januari 2027, sementara harga buyback berada di Rp2.143.000 per gram.",
  "date": "1 Januari 2027",
  "image": "assets/img/harga-emas-antam-naik-tipis-ke-rp2-427-000-di-awal-2027.jpg",
  "imageV": "mycg6rb5",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486476-harga-emas-antam-hari-ini-1-januari-2027-jadi-rp2427000-per-gram-naik-tipis-di-tahun-baru"
 },
 {
  "slug": "good-teken-cspa-jual-saham-mbr-ke-bel-s-a-nilai-belum-final",
  "category": "Aksi Korporasi",
  "title": "GOOD Teken CSPA Jual Saham MBR ke Bel S.A., [Nilai] Belum Final",
  "deck": "Garudafood (GOOD) menandatangani perjanjian bersyarat untuk melepas sebagian sahamnya di PT Mulia Boga Raya Tbk kepada Bel S.A., tapi nilai dan jumlah sahamnya belum ditentukan.",
  "date": "1 Januari 2027",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GOOD",
   "Mulia Boga Raya",
   "divestasi saham",
   "Bel S.A."
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202701/20270101_GOOD_E019_c3e9b0f1-67da-48ed-b63c-94566445183d-20270101020943.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hgii-rampungkan-peralihan-saham-afiliasi-di-4-anak-usaha",
  "category": "Aksi Korporasi",
  "title": "HGII Rampungkan [Peralihan Saham] Afiliasi di 4 Anak Usaha",
  "deck": "HGII menyelesaikan peralihan saham afiliasi pada 29-30 Desember 2026, menaikkan kepemilikannya di empat anak usaha energi baru terbarukan menjadi 99,96-99,98%.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HGII",
   "transaksi afiliasi",
   "restrukturisasi internal",
   "anak usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_HGII_E019_742e8718-e71b-4c90-9198-a1ed4322ea3c-20261231234622.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-pgas-29-desember-kerja-sama-it-pertamina-rp75-m",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi PGAS 29 Desember: [Kerja Sama IT] Pertamina Rp75 M",
  "deck": "PGN meneken perjanjian jasa shared services dan IT dengan Pertamina senilai Rp75 miliar untuk periode 2027-2030, dinilai wajar oleh penilai independen.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PGAS",
   "Pertamina",
   "transaksi afiliasi",
   "shared services"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_PGAS_E025A_00c44481-2ca9-46f5-be25-48aeacc24484-20261231212825.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "merger-anak-usaha-tlkm-akta-diteken-efektif-1-januari-2027",
  "category": "Aksi Korporasi",
  "title": "Merger Anak Usaha TLKM: Akta Diteken, [Efektif] 1 Januari 2027",
  "deck": "Telkom Akses dan Telkominfra menandatangani akta penggabungan pada 31 Desember 2026, dengan target efektif 1 Januari 2027 sebagai bagian penyederhanaan anak usaha TelkomGroup.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TLKM",
   "merger",
   "Telkom Akses",
   "Telkominfra"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_TLKM_E019_2a86cfcc-045a-4aa1-98c0-966cab4441d6-20261231211304.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cabai-rp75-000-bulog-pastikan-stok-beras-aman-di-banjarmasin",
  "category": "BUMN",
  "title": "Cabai Rp75.000, BULOG Pastikan Stok [Beras] Aman di Banjarmasin",
  "deck": "Sidak Dirut BULOG di Pasar Antasari Banjarmasin mencatat harga sejumlah bahan pokok serta stok beras, minyak goreng, dan gula di gudang wilayah jelang pergantian tahun.",
  "date": "31 Desember 2026",
  "image": "assets/img/cabai-rp75-000-bulog-pastikan-stok-beras-aman-di-banjarmasin.jpg",
  "imageV": "mybm7z7v",
  "tags": [
   "BULOG",
   "harga pangan",
   "beras SPHP",
   "Banjarmasin"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/31/dirut-bulog-sidak-pasar-antasari-banjarmasin-kawal-stabilitas-harga-pangan-hingga-penghujung-2026/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "stok-beras-nasional-bulog-tembus-4-juta-ton-akhir-2026",
  "category": "BUMN",
  "title": "Stok Beras Nasional BULOG Tembus [4 Juta] Ton Akhir 2026",
  "deck": "BULOG mengklaim stok beras nasional tembus 4 juta ton pada akhir 2026, sementara stok Kalsel naik 30 persen dan realisasi distribusi SPHP di provinsi itu sudah di atas target.",
  "date": "31 Desember 2026",
  "image": "assets/img/stok-beras-nasional-bulog-tembus-4-juta-ton-akhir-2026.jpg",
  "imageV": "mybm81vs",
  "tags": [
   "BULOG",
   "Stok Beras",
   "SPHP",
   "Bantuan Pangan"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/31/bulog-jaga-kepercayaan-publik-dirut-ajak-media-saksikan-langsung-standar-pengelolaan-beras/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "harga-patokan-ekspor-emas-naik-0-42-persen",
  "category": "Industri",
  "title": "Harga Patokan Ekspor Emas [Naik] 0,42 Persen",
  "deck": "Kemendag menaikkan Harga Patokan Ekspor dan Harga Referensi emas untuk periode 1-14 Januari 2027, dasar perhitungan bea keluar ekspor emas.",
  "date": "31 Desember 2026",
  "image": "assets/img/pabrik-gula.jpg",
  "tags": [
   "emas",
   "bea keluar",
   "ekspor",
   "Kemendag"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/hpe-dan-hr-emas-periode-i-januari-2027-meningkat",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "kemendes-pdt-rangkul-10-asosiasi-desa-genjot-budi-daya-ikan",
  "category": "Industri",
  "title": "Kemendes PDT Rangkul 10 Asosiasi Desa Genjot [Budi Daya] Ikan",
  "deck": "Kemendes PDT menggandeng 10 asosiasi desa dan ribuan BUM Desa mempercepat budi daya ikan tematik, program prioritas menuju kemandirian pangan hingga 2029.",
  "date": "31 Desember 2026",
  "image": "assets/img/kemendes-pdt-rangkul-10-asosiasi-desa-genjot-budi-daya-ikan.jpg",
  "imageV": "mybrfrf5",
  "tags": [
   "Kemendes PDT",
   "kemandirian pangan",
   "Prabowo Subianto",
   "budi daya ikan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486438-kemendes-pdt-gandeng-10-asosiasi-desa-sukseskan-budi-daya-ikan-tematik"
 },
 {
  "slug": "rupslb-arci-9-februari-2027-surat-utang-us-350-juta-direncanakan",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ARCI 9 Februari 2027: [Surat Utang] US$350 Juta Direncanakan",
  "deck": "ARCI berencana menerbitkan surat utang hingga US$350 juta yang dijamin dua anak usaha tambangnya, menunggu persetujuan RUPSLB 9 Februari 2027.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARCI",
   "surat utang",
   "RUPSLB",
   "obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_ARCI_E019_8822adac-9891-4c49-81db-55b6a8c30700-20261231202133.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "coco-mundur-komisaris-dan-direktur-rups-maksimal-90-hari",
  "category": "Aksi Korporasi",
  "title": "COCO: [Mundur] Komisaris dan Direktur, RUPS Maksimal 90 Hari",
  "deck": "Komisaris Heru Winanto dan Direktur Triyanto Sulistyono mengajukan pengunduran diri pada 31 Desember 2026, efektif setelah disetujui RUPS.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "COCO",
   "pengunduran diri",
   "komisaris",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_COCO_E019_d9aecd08-3ef5-4c9a-90bd-b27b62852653-20261231195522.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-wika-30-des-restrukturisasi-obligasi-i-tahap-i-ke-2036",
  "category": "Aksi Korporasi",
  "title": "RUPO WIKA 30 Des: [Restrukturisasi] Obligasi I Tahap I ke 2036",
  "deck": "RUPO Obligasi Berkelanjutan I Tahap I WIKA setujui penundaan bunga ke-24, kupon turun jadi 5%, jatuh tempo mundur ke 2036.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "obligasi",
   "restrukturisasi utang",
   "RUPO"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_WIKA_E019_249d5403-3882-4935-b3ad-3f2852a97b3c-20261231194257.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "refleksi-2026-pertamina-pacu-kemandirian-energi",
  "category": "Energi",
  "title": "Refleksi 2026, Pertamina Pacu [Kemandirian] Energi",
  "deck": "Komisaris Utama Pertamina menyebut gejolak geopolitik 2026, termasuk penutupan Selat Hormuz dan lonjakan harga minyak, mendorong penguatan kemandirian energi nasional.",
  "date": "31 Desember 2026",
  "image": "assets/img/refleksi-2026-pertamina-pacu-kemandirian-energi.jpg",
  "imageV": "mybma772",
  "tags": [
   "Pertamina",
   "Geopolitik Energi",
   "Selat Hormuz",
   "Subsidi BBM"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486421-belajar-dari-gejolak-2026-pertamina-pacu-kemandirian-energi-nasional"
 },
 {
  "slug": "bris-ojk-restui-dua-komisaris-baru-efektif-31-desember-2026",
  "category": "Aksi Korporasi",
  "title": "BRIS: OJK Restui Dua Komisaris Baru, [Efektif] 31 Desember 2026",
  "deck": "OJK menyetujui Sigit Pramono sebagai Komisaris dan Muhammad Cholil Nafis sebagai Komisaris Independen BRIS, keduanya mulai menjabat 31 Desember 2026.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BRIS",
   "Bank Syariah Indonesia",
   "Dewan Komisaris",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_BRIS_E019_e0b565d5-0b35-43a9-a351-c7445b5f9d8a-20261231183022.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-wika-30-desember-restrukturisasi-obligasi-iii-disetujui-93",
  "category": "Aksi Korporasi",
  "title": "RUPO WIKA 30 Desember: [Restrukturisasi] Obligasi III Disetujui 93%",
  "deck": "RUPO Obligasi Berkelanjutan III WIKA Tahap I 2022 menyetujui restrukturisasi dengan 93% suara setuju, menunda bunga ke-16 ke 25 Januari 2027 dan memundurkan jatuh tempo ke 2036.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "restrukturisasi obligasi",
   "RUPO",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_WIKA_E019_75e11020-993c-43d6-8a0d-13dfe8251838-20261231182947.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-wika-30-des-restrukturisasi-sukuk-i-tahap-ii-ke-2036",
  "category": "Aksi Korporasi",
  "title": "RUPSU WIKA 30 Des: [Restrukturisasi] Sukuk I Tahap II ke 2036",
  "deck": "RUPSU WIKA setujui restrukturisasi Sukuk I Tahap II: jatuh tempo mundur ke 2036, bagi hasil dipangkas jadi 5%, pembayaran ke-23 ditunda ke 25 Januari 2027.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "Sukuk Mudharabah",
   "Restrukturisasi Utang",
   "Gagal Bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_WIKA_E019_285f26f5-6e1d-4f02-ba94-f03ab4192cc4-20261231182227.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-wika-30-desember-restrukturisasi-obligasi-i-tahap-ii-ke-2036",
  "category": "Aksi Korporasi",
  "title": "RUPO WIKA 30 Desember: [Restrukturisasi] Obligasi I Tahap II ke 2036",
  "deck": "RUPO menyetujui 95,452% suara menunda bunga ke-23 ke 25 Januari 2027, memperpanjang jatuh tempo Obligasi I Tahap II ke 30 Desember 2036, dan memangkas bunga jadi 5% per tahun.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "RUPO",
   "Restrukturisasi Obligasi",
   "Gagal Bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_WIKA_E019_4f1a7943-657f-40d3-a400-dd5178ad0124-20261231182156.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmthmetd-tcpi-maks-500-juta-saham-rupslb-6-januari-2027",
  "category": "Aksi Korporasi",
  "title": "[PMTHMETD] TCPI Maks 500 Juta Saham, RUPSLB 6 Januari 2027",
  "deck": "TCPI berencana menerbitkan maksimal 500 juta saham baru tanpa hak memesan efek terlebih dahulu, setara 10 persen modal disetor, menunggu persetujuan RUPSLB 6 Januari 2027.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TCPI",
   "PMTHMETD",
   "Private Placement",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_TCPI_E019_0465c7bd-717e-41ca-8c4b-47439f811499-20261231173238.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "petrokimia-gresik-siagakan-532-ribu-ton-pupuk-subsidi",
  "category": "BUMN",
  "title": "Petrokimia Gresik Siagakan [532 Ribu] Ton Pupuk Subsidi",
  "deck": "Petrokimia Gresik menutup 2026 dengan produksi pupuk tertinggi dalam lima tahun dan menyiapkan 531.850 ton pupuk bersubsidi untuk musim tanam 2027.",
  "date": "31 Desember 2026",
  "image": "assets/img/petrokimia-gresik-siagakan-532-ribu-ton-pupuk-subsidi.jpg",
  "imageV": "mybgej0p",
  "tags": [
   "pupuk bersubsidi",
   "Petrokimia Gresik",
   "NPK",
   "2027"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486407-tutup-2026-produksi-optimal-petrokimia-gresik-siagakan-532-ribu-ton-pupuk"
 },
 {
  "slug": "good-ganti-kepala-audit-internal-efektif-31-desember-2026",
  "category": "Aksi Korporasi",
  "title": "GOOD [Ganti] Kepala Audit Internal, Efektif 31 Desember 2026",
  "deck": "Kepala Unit Audit Internal GOOD beralih dari Herlina Setyawati ke Indra Yudhistira efektif 31 Desember 2026, disetujui Dewan Komisaris.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GOOD",
   "Garudafood",
   "audit internal",
   "tata kelola perusahaan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_GOOD_E019_081f9b32-9fe0-40c7-b5e1-aca1540ac9d0-20261231165736.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wege-akuisisi-10-saham-wegesp-rp6-3-m-kepemilikan-jadi-100",
  "category": "Aksi Korporasi",
  "title": "WEGE [Akuisisi] 10% Saham WEGESP Rp6,3 M, Kepemilikan Jadi 100%",
  "deck": "WEGE membeli 10% saham WEGESP senilai Rp6,33 miliar dari WPG, menaikkan kepemilikannya jadi 100% sebagai tahap awal sebelum merger vertikal yang ditargetkan rampung akhir Maret 2027.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WEGE",
   "WIKA",
   "transaksi afiliasi",
   "WEGESP"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_WEGE_E025A_b0ea6ba9-e015-45a8-9e09-8c61d2648ecf-20261231163613.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-arci-9-februari-2027-jadwal-dps-15-januari-2027",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ARCI 9 Februari 2027: [Jadwal] DPS 15 Januari 2027",
  "deck": "ARCI menjadwalkan RUPSLB pada 9 Februari 2027. Pemegang saham yang berhak hadir dicatat per 15 Januari 2027, rapat digelar elektronik lewat eASY.KSEI.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARCI",
   "RUPSLB",
   "Archi Indonesia",
   "Tambang Emas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_ARCI_E001_8c46089a-c58a-463b-913d-abfadb7056c1-20261231162722.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tyro-dana-sukuk-rp506-8-miliar-tuntas-dipakai-lunasi-utang",
  "category": "Aksi Korporasi",
  "title": "TYRO: Dana Sukuk Rp506,8 Miliar [Tuntas] Dipakai Lunasi Utang",
  "deck": "PT Tamaris Hidro melaporkan seluruh dana sukuk ijarah Rp506,8 miliar yang efektif November 2026 sudah 100 persen terpakai per 31 Desember 2026 untuk melunasi obligasi lama dan kredit sindikasi.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TYRO",
   "Tamaris Hidro",
   "sukuk",
   "realisasi dana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_TYRO_E022_64d2f82b-c1fc-4eec-a998-c6d820d28621-20261231162534.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "asli-realokasi-dana-ipo-rp14-1-miliar-ke-tongkang-tugboat",
  "category": "Aksi Korporasi",
  "title": "ASLI: [Realokasi] Dana IPO Rp14,1 Miliar ke Tongkang-Tugboat",
  "deck": "RUPST ASLI mengalihkan sisa dana IPO Rp14,1 miliar dari rencana beli alat berat konstruksi menjadi tongkang dan tugboat; Dekom juga menunjuk KAP Jojo Sunarjo & Rekan sebagai auditor tahun buku 2026.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASLI",
   "penggunaan dana IPO",
   "RUPST",
   "akuntan publik"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_ASLI_E019_d6c7425d-df1d-4312-918e-12f65fc28e70-20261231162107.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "merger-smgr-rp311-miliar-3-anak-usaha-beton-gabung-ke-vub",
  "category": "Aksi Korporasi",
  "title": "[Merger] SMGR Rp311 Miliar: 3 Anak Usaha Beton Gabung ke VUB",
  "deck": "SIG menggabungkan SIB, SBB, dan RCI ke PT Varia Usaha Beton senilai Rp311,38 miliar, efektif 29 Desember 2026, setara 0,65% ekuitas perseroan.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMGR",
   "merger",
   "transaksi afiliasi",
   "anak usaha beton"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_SMGR_E025A_15baddf5-99c9-4371-9cfd-535c9dd0d1e2-20261231160818.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "afiliasi-eraa-erdi-suntik-modal-ke-ein-myr26-6-juta",
  "category": "Aksi Korporasi",
  "title": "Afiliasi ERAA: ERDI [Suntik Modal] ke EIN, MYR26,6 Juta",
  "deck": "ERDI menyuntik modal tambahan MYR26,6 juta ke anak usaha EIN di Malaysia pada 30 Desember 2026, menaikkan kepemilikan tidak langsung ERAA di EIN dari 98,80% menjadi 99,50%.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERAA",
   "transaksi afiliasi",
   "Erajaya Digital",
   "Malaysia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_ERAA_E019_a651a81e-3b67-4e3b-b8fb-bb521fb0a543-20261231155512.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wins-dirikan-etuda-evolusi-karya-kepemilikan-efektif-50-49",
  "category": "Aksi Korporasi",
  "title": "WINS [Dirikan] Etuda Evolusi Karya, Kepemilikan Efektif 50,49%",
  "deck": "WINS melalui anak usahanya, Digitech Innovation Systems, mendirikan PT Etuda Evolusi Karya di bidang konsultasi sistem informasi, dengan kepemilikan efektif WINS 50,49%.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WINS",
   "Wintermar Offshore Marine",
   "anak usaha",
   "diversifikasi usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_WINS_E019_13c99e16-f8e0-4d0d-9ac4-8867d000528d-20261231153932.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wins-dirikan-onboard-tech-systems-kepemilikan-efektif-98-01",
  "category": "Aksi Korporasi",
  "title": "WINS [Dirikan] Onboard Tech Systems, Kepemilikan Efektif 98,01%",
  "deck": "WINS lewat anak usaha Digitech Innovation Systems mendirikan Onboard Tech Systems, pengembang aplikasi maritim, dengan kepemilikan efektif 98,01%.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WINS",
   "anak usaha",
   "aplikasi maritim",
   "fakta material"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_WINS_E019_d5e2086a-a3bf-4ab7-8f2a-01351dfae8ad-20261231153825.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "investasi-pariwisata-tembus-rp53-72-triliun-hingga-september-2026",
  "category": "Makroekonomi",
  "title": "Investasi Pariwisata Tembus [Rp53,72] Triliun hingga September 2026",
  "deck": "Realisasi investasi pariwisata mencapai Rp53,72 triliun dalam sembilan bulan 2026, setara 85 persen target tahun ini dan sudah melampaui total investasi sepanjang 2024.",
  "date": "31 Desember 2026",
  "image": "assets/img/terminal-bus.jpg",
  "tags": [
   "pariwisata",
   "investasi pariwisata",
   "UMKM",
   "Mandalika"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7335/pariwisata-siap-menjadi-mesin-pertumbuhan-dengan-dukungan-event-dan-investasi-yang-saling-menguatkan",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "program-kredit-rumah-pertama-untuk-kelas-menengah-bunga-6-7-persen",
  "category": "Makroekonomi",
  "title": "Program Kredit Rumah Pertama untuk Kelas Menengah, Bunga [6-7] Persen",
  "deck": "Pemerintah menyiapkan skema kredit rumah pertama bagi masyarakat berpenghasilan menengah dengan bunga tetap 6-7 persen per tahun dan tenor hingga 30 tahun, mulai Januari 2027.",
  "date": "31 Desember 2026",
  "image": "assets/img/konstruksi-perumahan.jpg",
  "tags": [
   "Perumahan",
   "KPR",
   "Stimulus Ekonomi",
   "Kelas Menengah"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7337/pemerintah-perluas-akses-pembiayaan-rumah-pertama-bagi-masyarakat-sebagai-bagian-dari-stimulus-ekonomi-2027",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "core-dukung-moratorium-smelter-nikel-setengah-jadi",
  "category": "Industri",
  "title": "CORE Dukung Moratorium Smelter Nikel [Setengah Jadi]",
  "deck": "CORE menilai moratorium smelter nikel setengah jadi bisa menyeimbangkan pasokan bijih dan mendorong investasi ke produk olahan bernilai tambah lebih tinggi.",
  "date": "31 Desember 2026",
  "image": "assets/img/core-dukung-moratorium-smelter-nikel-setengah-jadi.jpg",
  "imageV": "mybbiiaq",
  "tags": [
   "nikel",
   "smelter",
   "hilirisasi",
   "CORE Indonesia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486363-core-sependapat-dengan-bahlil-soal-moratorium-smelter-setengah-jadi"
 },
 {
  "slug": "suspensi-ptmr-negosiasi-pengambilalihan-lanjut-progres-80",
  "category": "Aksi Korporasi",
  "title": "Suspensi PTMR: [Negosiasi] Pengambilalihan Lanjut, Progres 80%",
  "deck": "PTMR melaporkan negosiasi pengambilalihan oleh Deep Source Pte Ltd mencapai progres 80% sejak September 2026, usai RUPSLB persetujuan transaksi dibatalkan pada Juni 2026.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTMR",
   "suspensi",
   "akuisisi",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_PTMR_E019_ec742481-aff7-49a9-9994-835b74820de6-20261231141106.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ikpm-tak-ada-fakta-material-di-balik-volatilitas-saham",
  "category": "Aksi Korporasi",
  "title": "IKPM: [Tak Ada] Fakta Material di Balik Volatilitas Saham",
  "deck": "IKPM menegaskan ke BEI tidak ada fakta material di balik lonjakan transaksi sahamnya, dan pemegang saham utama belum berencana mengubah kepemilikannya.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IKPM",
   "volatilitas saham",
   "keterbukaan informasi",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_IKPM_E023A_084f202e-b529-4f70-8c36-f7eb57f755a6-20261231140802.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "perubahan-pengurus-agrs-martin-resmi-direktur-komisaris-bertahan",
  "category": "Aksi Korporasi",
  "title": "Perubahan Pengurus AGRS: [Martin] Resmi Direktur, Komisaris Bertahan",
  "deck": "RUPS AGRS 30 November 2026 mengangkat R. Martin T. N. Setjadiningrat sebagai direktur baru mulai 28 Desember, dan mempertahankan tiga komisaris independen hingga 2030.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AGRS",
   "Bank IBK Indonesia",
   "perubahan pengurus",
   "komisaris independen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_AGRS_E036_4b486f61-b9b1-475a-87b9-aef45c791922-20261231140606.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "merger-smcb-29-des-sib-sbb-rci-gabung-ke-vub-64-17",
  "category": "Aksi Korporasi",
  "title": "Merger SMCB 29 Des: SIB-SBB-RCI Gabung ke VUB [64,17%]",
  "deck": "SMCB merampungkan merger SIB, SBB, dan RCI ke VUB senilai Rp199,8 miliar, efektif 29 Desember 2026. SBI kini pegang 64,17% saham VUB, namun kendali tetap di SIG.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMCB",
   "merger",
   "transaksi afiliasi",
   "anak usaha beton"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_SMCB_E025A_050cd756-b972-4a92-a353-8888d3f399b3-20261231135649.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cmpp-masih-kaji-opsi-pemulihan-ekuitas-suspensi-berlanjut",
  "category": "Aksi Korporasi",
  "title": "CMPP Masih Kaji Opsi Pemulihan Ekuitas, [Suspensi] Berlanjut",
  "deck": "AirAsia Indonesia (CMPP) belum memutuskan opsi perbaikan ekuitas negatif penyebab suspensi sahamnya; implementasi ditarget 2027.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CMPP",
   "AirAsia Indonesia",
   "suspensi saham",
   "rights issue"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_CMPP_E019_1fc0150f-362a-4aa6-8544-aaf8d80ffdd7-20261231133854.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-awasi-rantai-pasok-6-komoditas-pokok-jelang-2027",
  "category": "Bisnis",
  "title": "KPPU [Awasi] Rantai Pasok 6 Komoditas Pokok Jelang 2027",
  "deck": "KPPU memantau potensi praktik anti persaingan di rantai pasok minyak goreng, beras, gula, telur, daging, dan LPG 3 kg menjelang pergantian tahun 2027.",
  "date": "31 Desember 2026",
  "image": "assets/img/wisatawan-kopi.jpg",
  "tags": [
   "KPPU",
   "Persaingan Usaha",
   "Bapokting",
   "MinyaKita"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-cermati-potensi-perilaku-antipersaingan-dalam-rantai-pasok-bapokting-jelang-2027",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "wins-dirikan-entitas-anak-digitech-kepemilikan-99",
  "category": "Aksi Korporasi",
  "title": "WINS Dirikan [Entitas Anak] Digitech, Kepemilikan 99%",
  "deck": "Wintermar Offshore Marine (WINS) mendirikan anak usaha PT Digitech Innovation Systems dengan kepemilikan 99%, fokus aplikasi maritim, disahkan 29 Desember 2026.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WINS",
   "Wintermar Offshore Marine",
   "Entitas Anak",
   "Transformasi Digital"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_WINS_E019_2a5bc609-18f7-446b-a100-61c62811a817-20261231122810.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-laju-laba-bersih-q3-2026-naik-ke-rp7-6-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose LAJU: [Laba Bersih] Q3 2026 Naik ke Rp7,6 Miliar",
  "deck": "Dalam Public Expose Tahunan 2026, LAJU melaporkan laba bersih kuartal ketiga melonjak ke Rp7,6 miliar dari Rp530 juta, sudah melampaui proyeksi laba setahun penuh.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LAJU",
   "Public Expose",
   "kinerja keuangan",
   "logistik"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_LAJU_E003_5d00257a-1427-4584-b181-8e458385bc0e-20261231121623.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-mtps-penjualan-aset-kantor-rampung-tender-pln-35",
  "category": "Aksi Korporasi",
  "title": "Suspensi MTPS: [Penjualan] Aset Kantor Rampung, Tender PLN 35%",
  "deck": "MTPS laporkan progres pemulihan suspensi: penjualan gedung kantor di Jatinegara rampung, tender PLN dan Pertamina baru 30-35 persen.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MTPS",
   "suspensi saham",
   "rencana pemulihan",
   "penjualan aset"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_MTPS_E019_0635b497-2d47-4127-8d43-7a519f88c56b-20261231121222.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-brrc-kas-tertekan-aksi-korporasi-masih-dikaji",
  "category": "Aksi Korporasi",
  "title": "Public Expose BRRC: Kas Tertekan, [Aksi Korporasi] Masih Dikaji",
  "deck": "Public Expose Tahunan BRRC 29 Desember 2026: kas masih tertekan hingga akhir kuartal III 2026, aksi korporasi dengan Triple B sebagai lead counsel masih dikaji.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BRRC",
   "Public Expose",
   "Aksi Korporasi",
   "Kas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_BRRC_E003_ceb60105-9535-4b8a-849c-fde2f3cc2ad4-20261231114253.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "realisasi-dana-obligasi-asdf-rp2-54-triliun-terserap-100",
  "category": "Aksi Korporasi",
  "title": "Realisasi Dana Obligasi ASDF Rp2,54 Triliun: [Terserap] 100%",
  "deck": "PT Astra Sedaya Finance melaporkan seluruh dana bersih Rp2,54 triliun dari Obligasi Berkelanjutan VII Tahap IV sudah terpakai penuh, laporan ini jadi laporan realisasi terakhir untuk emisi tersebut.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASDF",
   "Astra Sedaya Finance",
   "obligasi",
   "penggunaan dana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_ASDF_E022_05421a12-72e4-498a-b862-ad93e64f41b4-20261231113016.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupst-ship-agenda-dividen-dan-jaminan-aset-di-atas-50-ekuitas",
  "category": "Aksi Korporasi",
  "title": "RUPST SHIP 6 Mei 2026: Agenda Dividen dan [Jaminan Aset]",
  "deck": "RUPST SHIP dipastikan digelar 6 Mei 2026 di Jakarta, dengan pemegang saham berhak hadir dicatat per 13 April dan pemanggilan resmi terbit 14 April 2026.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SHIP",
   "RUPST",
   "Dividen",
   "Jaminan Aset"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_SHIP_E002_489b852a-b052-4abf-9222-8e982c0a1235-20261231110158.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemulihan-suspensi-pool-kepengurusan-lengkap-audit-70",
  "category": "Aksi Korporasi",
  "title": "Pemulihan Suspensi POOL: [Kepengurusan] Lengkap, Audit 70%",
  "deck": "POOL laporkan ke BEI progres pemulihan penyebab suspensi sejak 2020: direksi-komisaris lengkap, laporan keuangan 2022 disahkan, audit 2023-2025 capai 70 persen.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POOL",
   "suspensi saham",
   "RUPSLB",
   "POLA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_POOL_E019_b389373a-9999-4f2b-93b9-a80d99155741-20261231101141.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hdfa-komisaris-utama-gottfried-tampubolon-mundur",
  "category": "Aksi Korporasi",
  "title": "HDFA: Komisaris Utama Gottfried Tampubolon [Mundur]",
  "deck": "Ir Gottfried Tampubolon mengundurkan diri sebagai Komisaris Utama merangkap Komisaris Independen HDFA, kelanjutannya akan diputuskan dalam RUPS.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HDFA",
   "pengunduran diri komisaris",
   "tata kelola perusahaan",
   "Radana Finance"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_HDFA_E019_4c5f5da9-09d1-4fd3-8a0b-130cd5abf290-20261231095921.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "asii-umumkan-dematerialisasi-saham-warkat-tenggat-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "ASII Umumkan Dematerialisasi Saham Warkat: [Tenggat] 6 Mei 2030",
  "deck": "Pemegang saham ASII yang masih memegang saham fisik (warkat) wajib mengonversinya menjadi scripless paling lambat 6 Mei 2030, atau berisiko sahamnya ditetapkan OJK sebagai aset tak diklaim.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASII",
   "Astra International",
   "Dematerialisasi Saham",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261231_ASII_E019_a356da56-440d-4e5a-9572-d272277dffae-20261231095359.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "program-kpps-jangkau-lebih-dari-2-juta-perempuan-prasejahtera",
  "category": "UMKM",
  "title": "Program [KPPS] Jangkau Lebih dari 2 Juta Perempuan Prasejahtera",
  "deck": "Lebih dari 2 juta perempuan pelaku usaha ultra mikro menikmati bunga pinjaman 8 persen flat lewat program KPPS yang disalurkan PNM sepanjang 2026, melampaui target awal 1,7 juta nasabah.",
  "date": "31 Desember 2026",
  "image": "assets/img/program-kpps-jangkau-lebih-dari-2-juta-perempuan-prasejahtera.jpg",
  "imageV": "myb4yzw8",
  "tags": [
   "KPPS",
   "PNM Mekaar",
   "UMKM perempuan",
   "subsidi bunga"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486321-menutup-2026-lebih-dari-2-juta-perempuan-prasejahtera-nikmati-program-kpps-8-pe"
 },
 {
  "slug": "harga-emas-antam-turun-tipis-ke-rp2-412-000-di-akhir-2026",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Turun] Tipis ke Rp2.412.000 di Akhir 2026",
  "deck": "Harga emas batangan Antam turun tipis ke Rp2.412.000 per gram pada 31 Desember 2026, sementara harga buyback turun lebih dalam ke Rp2.113.000 per gram.",
  "date": "31 Desember 2026",
  "image": "assets/img/harga-emas-antam-turun-tipis-ke-rp2-412-000-di-akhir-2026.jpg",
  "imageV": "myawe31x",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "buyback emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486315-di-penghujung-tahun-2026-harga-emas-antam-hari-ini-31-desember-menurun-jadi-rp2412000-per-gram"
 },
 {
  "slug": "laba-dpns-kuartal-i-2026-anjlok-67-jadi-rp782-9-juta",
  "category": "Aksi Korporasi",
  "title": "Laba DPNS Kuartal I-2026 [Anjlok] 67% Jadi Rp782,9 Juta",
  "deck": "Laporan keuangan audit yang baru terbit akhir Desember menunjukkan penjualan DPNS turun 65 persen dan laba bersih tergerus jadi Rp782,9 juta pada kuartal pertama 2026.",
  "date": "31 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DPNS",
   "laporan keuangan",
   "kuartal I 2026",
   "laba bersih"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-0603fd0e-d5d8-4372-812b-822c5e6bf07b-1/FinancialStatement-2026-I-DPNS.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "den-setujui-ruen-2026-2035-kaji-bioetanol-e50-di-papua",
  "category": "Energi",
  "title": "DEN Setujui RUEN 2026-2035, Kaji Bioetanol [E50] di Papua",
  "deck": "Dewan Energi Nasional menyetujui peta energi sepuluh tahun berisi 617 kegiatan, sekaligus menjajaki tebu, singkong, dan sagu Papua sebagai bahan baku bioetanol campuran 50 persen.",
  "date": "31 Desember 2026",
  "image": "assets/img/den-setujui-ruen-2026-2035-kaji-bioetanol-e50-di-papua.jpg",
  "imageV": "myagcr90",
  "tags": [
   "RUEN 2026-2035",
   "Bioetanol E50",
   "PLTS",
   "Papua"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/den-setujui-ruen-2026-2035-perkuat-pasokan-energi-bagi-masyarakat-dan-siapkan-kajian-bioetanol-e50",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "transaksi-afiliasi-toba-jaminan-plta-wado-us-8-82-juta",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi TOBA: [Jaminan] PLTA Wado US$8,82 Juta",
  "deck": "TOBA menjamin fasilitas US$8,82 juta lewat Bank Mandiri agar anak usahanya, TNSE, bisa penuhi syarat jaminan pelaksanaan PLTA Wado 50 MW ke PLN.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "transaksi afiliasi",
   "PLTA Wado",
   "PLN"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_TOBA_E019_d2277ac9-f494-4f38-ad5c-73e6f971f6ca-20261230235829.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "brrc-jawab-bursa-kas-anjlok-99-jadi-rp70-54-juta",
  "category": "Aksi Korporasi",
  "title": "BRRC Jawab Bursa: [Kas] Anjlok 99% jadi Rp70,54 Juta",
  "deck": "BRRC mengakui kas tinggal Rp70,54 juta dan piutang Rp8,04 miliar dari mitra yang diduga berelasi macet sebulan, menjawab permintaan penjelasan lanjutan BEI.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BRRC",
   "likuiditas",
   "pihak berelasi",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_BRRC_E023A_d2fddf46-8ef7-4bcf-836f-7683aced516f-20261230234708.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-toba-pinjaman-ke-ekb-capai-us-23-juta",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi TOBA: [Pinjaman] ke EKB Capai US$23 Juta",
  "deck": "TOBA memperpanjang jatuh tempo pinjaman ke EKB hingga paling lambat 2035 dan menambah dua fasilitas baru US$6,5 juta untuk menopang kas dan modal kerja EKB.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "transaksi afiliasi",
   "pinjaman",
   "kendaraan listrik"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_TOBA_E019_fb11368b-9357-4c04-a591-a151e5e966b8-20261230234627.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-ppro-lepas-hotel-bandung-rp133-miliar-ke-hin",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi PPRO: [Lepas] Hotel Bandung Rp133 Miliar ke HIN",
  "deck": "PPRO mengalihkan aset Prime Park Hotel Bandung senilai Rp133,01 miliar ke HIN melalui skema inbreng saham, yang kemudian dibeli tunai oleh InJourney paling lambat 31 Desember 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPRO",
   "transaksi afiliasi",
   "konsolidasi hotel BUMN",
   "Prime Park Hotel Bandung"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_PPRO_E025A_e651603c-ccec-40e7-839a-34aa1afb580e-20261230231758.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-soho-sip-dan-ppg-setor-rp525-94-miliar",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim SOHO Rp41 per Saham, [Cair] 29 Januari 2027",
  "deck": "SOHO menjadwalkan dividen interim tunai Rp520,36 miliar atau Rp41 per saham ke pemegang saham publik, dibayar paling lambat 29 Januari 2027, menyusul setoran Rp525,94 miliar dari dua anak usahanya.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SOHO",
   "dividen interim",
   "jadwal dividen",
   "Soho Global Health"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_SOHO_E019_372bca64-6593-46f8-b078-61f76515904e-20261230231751.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-adhi-restrukturisasi-utang-bank-dan-obligasi-capai-100",
  "category": "Aksi Korporasi",
  "title": "Suspensi ADHI: [Restrukturisasi] Utang Bank dan Obligasi Capai 100%",
  "deck": "ADHI laporkan dua langkah pemulihan suspensi rampung: restrukturisasi utang bank efektif sejak 23 Oktober, utang obligasi disepakati 29 Desember 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "suspensi saham",
   "restrukturisasi utang",
   "obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ADHI_E019_c7ca9061-7592-48e1-9d73-6cf24609714f-20261230231557.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cani-lapor-pemulihan-suspensi-konversi-utang-us-26-4-juta",
  "category": "Aksi Korporasi",
  "title": "CANI Lapor Pemulihan Suspensi: [Konversi Utang] US$26,4 Juta",
  "deck": "CANI lapor progres pemulihan suspensi ke BEI: utang afiliasi US$26,4 juta dikonversi jadi ekuitas, revaluasi armada rampung, ekuitas masih minus US$7,77 juta.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CANI",
   "suspensi saham",
   "restrukturisasi utang",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_CANI_E019_9b56e5f8-08b3-4cab-9520-47b8c247487e-20261230224849.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ubo-bike-30-desember-sendi-jadi-pemilik-manfaat-bersama",
  "category": "Aksi Korporasi",
  "title": "UBO BIKE 30 Desember: [Sendi] Jadi Pemilik Manfaat Bersama",
  "deck": "Pengendali BIKE, PT Penajam Makmur Jaya, menambah satu pemilik manfaat akhir sehingga kini dikendalikan bersama oleh dua orang, efektif 30 Desember 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BIKE",
   "UBO",
   "pemegang saham pengendali",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_BIKE_E019_f78f910f-2057-4841-9acf-ffd3b72a0614-20261230224734.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wika-divestasi-saham-hipro-49-rp1-2-triliun-ke-hin",
  "category": "Aksi Korporasi",
  "title": "WIKA [Divestasi] Saham HIPRO 49% Rp1,2 Triliun ke HIN",
  "deck": "WIKA melepas seluruh 49% saham anak usahanya di PT Hotel Indonesia Properti kepada PT Hotel Indonesia Natour senilai Rp1,2 triliun tunai, lunas pada 28 Desember 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "restrukturisasi",
   "divestasi",
   "HIPRO"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_WIKA_E025B_14dc2887-49fe-4958-a911-2a00a6181823-20261230223830.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "investasi-rp100-triliun-dikejar-di-kek-gresik-sampai-2029",
  "category": "Industri",
  "title": "Investasi [Rp100 Triliun] Dikejar di KEK Gresik Sampai 2029",
  "deck": "Pemerintah mendorong percepatan realisasi investasi Rp100 triliun di KEK Gresik hingga 2029, menyusul komitmen investasi tiga perusahaan Tiongkok yang diteken di Shenzhen, November 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/tambang-mineral.jpg",
  "tags": [
   "KEK Gresik",
   "Investasi",
   "Hilirisasi",
   "Airlangga Hartarto"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7330/menko-airlangga-dorong-realisasi-investasi-rp100-triliun-di-kek-gresik-hingga-2029-percepat-tindak-lanjut-komitmen-investasi-shenzhen",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "wika-divestasi-saham-spi-rp207-miliar-ke-hin-restrukturisasi",
  "category": "Aksi Korporasi",
  "title": "WIKA [Divestasi] Saham SPI Rp207 Miliar ke HIN, Restrukturisasi",
  "deck": "WIKA melepas 99,9% saham anak usahanya di PT Senggigi Pratama Indonesia (SPI) senilai Rp207,14 miliar kepada PT Hotel Indonesia Natour, bagian dari program asset recycling yang disetujui sejak 2023.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "restrukturisasi",
   "divestasi",
   "BUMN"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_WIKA_E025B_0436b17f-3aaa-4fc7-ae69-a67a143fabe6-20261230223627.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kolaborasi-undip-petani-keerom-panen-15-6-ton-jagung",
  "category": "UMKM",
  "title": "Kolaborasi Undip-Petani Keerom Panen [15,6] Ton Jagung",
  "deck": "Tim mahasiswa Undip dan petani transmigran di Distrik Senggi, Keerom, Papua, memanen 15,6 ton jagung manis dari lahan percontohan yang mulai ditanam September 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/kolaborasi-undip-petani-keerom-panen-15-6-ton-jagung.jpg",
  "imageV": "myagcro6",
  "tags": [
   "papua",
   "jagung",
   "undip",
   "transmigrasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486263-kolaborasi-petani-keerom-dan-tim-undip-sukses-panen-156-ton-jagung-manis"
 },
 {
  "slug": "adhi-jawab-bursa-pinjaman-rp723-m-ke-adcp-der-730-42",
  "category": "Aksi Korporasi",
  "title": "ADHI Jawab Bursa: Pinjaman Rp723 M ke ADCP, DER [730,42%]",
  "deck": "ADHI menjelaskan ke Bursa bahwa pinjaman Rp723 miliar dari pemegang saham diteruskan penuh ke anak usaha ADCP, sementara rasio utang terhadap modalnya sudah 730,42 persen.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "restrukturisasi utang",
   "ADCP",
   "obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ADHI_E023A_823cd339-560f-4561-8dcb-29006461fc49-20261230215622.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ksix-jawab-bursa-pendapatan-turun-39-rugi-usaha-rp1-83-miliar",
  "category": "Aksi Korporasi",
  "title": "KSIX Jawab Bursa: [Pendapatan] Turun 39%, Rugi Usaha Rp1,83 Miliar",
  "deck": "KSIX jelaskan ke Bursa: pendapatan turun 39,18% jadi Rp51,20 miliar, rugi usaha Rp1,83 miliar, dan tak ada dividen tunai dari laba 2025.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KSIX",
   "laporan keuangan",
   "properti",
   "bursa efek indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_KSIX_E023A_fb71b27b-ef0b-478d-81fa-7443244e3c8f-20261230214812.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tarif-ekspor-sawit-baru-berlaku-2027-harga-tbs-terancam-tertekan",
  "category": "Industri",
  "title": "Tarif Ekspor Sawit Baru Berlaku 2027, Harga TBS Terancam [Tertekan]",
  "deck": "Mulai 1 Januari 2027, ekspor sawit kena tarif baru DSI, Rp2,5 juta per kontrak plus 0,5 persen nilai ekspor, saat harga TBS petani sudah turun Rp300/kg dalam tiga bulan terakhir.",
  "date": "30 Desember 2026",
  "image": "assets/img/tarif-ekspor-sawit-baru-berlaku-2027-harga-tbs-terancam-tertekan.jpg",
  "imageV": "myab0npn",
  "tags": [
   "tarif ekspor sawit 2027",
   "petani",
   "TBS",
   "DSI"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486273-mulai-1-januari-2027-ekspor-sawit-kena-tarif-baru-dsi-harga-tbs-petani-teranca"
 },
 {
  "slug": "merger-kras-ksi-serap-ksp-efektif-30-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Merger KRAS: [Koreksi] Penilai KSP Jadi Erick, Rikarnadi dan Rekan",
  "deck": "Krakatau Steel mengoreksi laporan transaksi afiliasi penggabungan KSI-KSP, mengubah nama kantor penilai dan penilai independen KSP serta tanggal penilaiannya.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KRAS",
   "merger",
   "transaksi afiliasi",
   "koreksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_KRAS_E025A_a4ebdcac-4fe2-4805-9bba-0e8be931fd19-20261230214134.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tmpo-pt-jru-hibah-128-48-juta-saham-ke-yayasan-jadi-16-28",
  "category": "Aksi Korporasi",
  "title": "TMPO: PT JRU [Hibah] 128,48 Juta Saham ke Yayasan, Jadi 16,28%",
  "deck": "PT Jaya Raya Utama menghibahkan 128,48 juta saham TMPO (12,14%) ke Yayasan Museum dan Pendidikan Tempo Media, settlement 30 Desember 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TMPO",
   "pemegang saham",
   "hibah saham",
   "Tempo Inti Media"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_TMPO_E019_29802856-2e42-4777-8bc5-6995fcd3a0bc-20261230213118.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smdr-transaksi-afiliasi-suntik-modal-rp56-3-miliar-ke-anak-usaha",
  "category": "Aksi Korporasi",
  "title": "SMDR: [Transaksi Afiliasi] Suntik Modal Rp56,3 Miliar ke Anak Usaha",
  "deck": "PT Samudera Sarana Logistik menyuntik modal Rp56,3 miliar ke anak usaha PT Samudera Perdana lewat 29,3 juta saham baru, bagian dari penguatan integrasi grup SMDR.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMDR",
   "transaksi afiliasi",
   "Samudera Indonesia",
   "Samudera Perdana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_SMDR_E025A_55787941-06f6-4775-bb0f-67fbe9eb3567-20261230212213.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-smdr-suntik-modal-rp145-78-miliar-ke-anak-usaha",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi SMDR: [Suntik Modal] Rp145,78 Miliar ke Anak Usaha",
  "deck": "SMDR menyuntikkan modal Rp145,78 miliar ke anak usaha PT Samudera Perkapalan Indonesia pada 28 Desember 2026, memperbesar kepemilikannya jadi 631.748 saham (99,998 persen).",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMDR",
   "transaksi afiliasi",
   "penambahan modal",
   "Samudera Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_SMDR_E025A_c6119b8c-fe7b-4f9d-a01f-3c989d27c64f-20261230211644.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nine-rugi-bersih-semester-i-2026-melonjak-ke-rp7-79-miliar",
  "category": "Aksi Korporasi",
  "title": "NINE: [Rugi] Bersih Semester I 2026 Melonjak ke Rp7,79 Miliar",
  "deck": "Rugi bersih PT Techno9 Indonesia Tbk membengkak hampir tiga kali lipat pada semester I 2026, sementara ekuitas tergerus 30 persen dalam enam bulan.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NINE",
   "Techno9 Indonesia",
   "laporan keuangan",
   "rugi bersih"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-2d12b5b3-92ad-47e5-b387-6ba81d77643a-1/FinancialStatement-2026-II-NINE.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-material-coco-rp66-5-miliar-kredit-bri-tanpa-rups",
  "category": "Aksi Korporasi",
  "title": "Transaksi Material COCO Rp66,5 Miliar: [Kredit] BRI Tanpa RUPS",
  "deck": "COCO mengikat fasilitas kredit modal kerja Rp66,5 miliar dari BRI, setara 68,27% ekuitas, tanpa perlu persetujuan RUPS.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "COCO",
   "Wahana Interfood Nusantara",
   "transaksi material",
   "fasilitas kredit BRI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_COCO_E025B_1b05cde8-2c94-4d03-bf30-c91f3c8e29a0-20261230210757.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inpp-jawab-bursa-soal-lonjakan-saham-akui-rencana-aksi-korporasi",
  "category": "Aksi Korporasi",
  "title": "INPP Jawab Bursa soal Lonjakan Saham: Akui [Rencana Aksi Korporasi]",
  "deck": "INPP menjawab permintaan penjelasan BEI atas lonjakan volume transaksi 23 Desember, dan mengaku punya rencana aksi korporasi dalam 3 bulan ke depan tanpa merinci jenisnya.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INPP",
   "Bursa Efek Indonesia",
   "volatilitas saham",
   "aksi korporasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_INPP_E023A_cda650b3-b881-44bd-9081-a91709c13c92-20261230205848.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-tlkm-rp155-m-lepas-metra-tv-ke-danantara",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi TLKM Rp155 M: [Lepas] Metra TV ke Danantara",
  "deck": "TelkomMetra dan MDI melepas seluruh saham PT Metra TV (Mediacast) ke Danantara senilai Rp155 miliar, efektif 28 Desember 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TLKM",
   "Transaksi Afiliasi",
   "Danantara Asset Management",
   "Mediacast"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_TLKM_E025A_b1db5fa0-1e9d-4e9c-b926-67b0f103d3d2-20261230205404.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dfam-modal-disetor-anak-usaha-naik-ke-rp6-17-m-penambahan-modal",
  "category": "Aksi Korporasi",
  "title": "DFAM: Modal Disetor Anak Usaha Naik ke Rp6,17 M [Penambahan Modal]",
  "deck": "Anak usaha DFAM, PT Buana Karya Sugiartha, menambah modal disetor dari Rp1 miliar menjadi Rp6,17 miliar lewat penerbitan 10.340 saham baru yang seluruhnya diambil PT Dafam Mambo International.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DFAM",
   "modal disetor",
   "anak usaha",
   "Buana Karya Sugiartha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_DFAM_E019_341b2f7b-db7d-44ab-8a00-44f5f93b16a3-20261230204217.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dfam-modal-disetor-dafam-mambo-naik-ke-rp127-89-m-suntikan-kas",
  "category": "Aksi Korporasi",
  "title": "DFAM: Modal Disetor Dafam Mambo Naik ke Rp127,89 M [Suntikan Kas]",
  "deck": "DFAM menaikkan modal disetor anak usahanya, Dafam Mambo International, dari Rp96 miliar menjadi Rp127,89 miliar lewat akta notaris 28 Desember 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DFAM",
   "Dafam Property",
   "modal disetor",
   "entitas anak"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_DFAM_E019_544ef141-4ed7-439b-8b6c-34e019679656-20261230204121.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dfam-terima-dividen-rp9-3-m-dari-dmb-modal-disetor-susut-98",
  "category": "Aksi Korporasi",
  "title": "DFAM Terima Dividen Rp9,3 M dari DMB, [Modal] Disetor Susut 98%",
  "deck": "Anak usaha Dafam Maju Bersama membagikan dividen Rp9,4 miliar, Rp9,306 miliar mengalir ke DFAM, sembari modal disetornya dipangkas dari Rp19,5 miliar jadi Rp300 juta.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DFAM",
   "dividen",
   "modal disetor",
   "Dafam Maju Bersama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_DFAM_E019_7823ca61-7322-485d-bf33-f6dab9cfc7a2-20261230203925.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-ptpp-rupo-rupsu-keempat-keputusan-mundur-ke-2027",
  "category": "Aksi Korporasi",
  "title": "Suspensi PTPP: RUPO/RUPSu Keempat, [Keputusan] Mundur ke 2027",
  "deck": "PTPP telah menggelar rapat pemegang obligasi dan sukuk empat kali tanpa keputusan final; persetujuan skema bunga dan pokok kini ditarget molor ke kuartal I 2027.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPP",
   "suspensi saham",
   "restrukturisasi obligasi",
   "RUPO RUPSu"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_PTPP_E019_757a11e5-9440-4ea5-9070-a8ed0912add8-20261230203557.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-mbma-pinjaman-us-100-juta-dari-mdka",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi MBMA: [Pinjaman] US$100 Juta dari MDKA",
  "deck": "MBMA menerima fasilitas pinjaman senilai US$100 juta dari induk usahanya, MDKA, dan dinilai wajar oleh penilai independen.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MBMA",
   "MDKA",
   "Transaksi Afiliasi",
   "Pinjaman"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_MBMA_E025A_180c9b66-1d0c-40bf-99b1-f441a6a2d2a8-20261230203001.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "flmc-free-float-dikoreksi-ke-44-65-saham-afiliasi-terlewat",
  "category": "Aksi Korporasi",
  "title": "FLMC: [Free Float] Dikoreksi ke 44,65%, Saham Afiliasi Terlewat",
  "deck": "FLMC mengoreksi laporan free float September-November 2026 menjadi 348,8 juta saham (44,65%) setelah saham afiliasi pengendali gagal dikeluarkan dari perhitungan.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FLMC",
   "free float",
   "pemegang saham",
   "LBRPE"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_FLMC_E023A_bd492a51-1c94-4a36-b80b-40cb10275b1b-20261230201327.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rights-issue-ultj-7-88-miliar-saham-fcih-jadi-pengendali",
  "category": "Aksi Korporasi",
  "title": "Rights Issue ULTJ 7,88 Miliar Saham: [FCIH] Jadi Pengendali",
  "deck": "ULTJ menawarkan hingga 7,88 miliar saham baru di Rp2.150 lewat PMHMETD IV; FrieslandCampina jadi pengendali baru setelah menukar saham Frisian Flag Indonesia, periode pelaksanaan 14-20 Januari 2027.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ULTJ",
   "rights issue",
   "PMHMETD",
   "FrieslandCampina"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ULTJ_E021_ae014c93-b3e3-4ae5-a4fc-5dd4e2fb1e7c-20261230200812.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-kenakan-bea-masuk-pengamanan-ke-terpal-plastik-impor",
  "category": "Industri",
  "title": "Pemerintah Kenakan Bea Masuk [Pengamanan] ke Terpal Plastik Impor",
  "deck": "Pemerintah mengenakan bea masuk pengamanan atas impor terpal plastik polietilena mulai 5 Januari 2027 selama tiga tahun, menyusul temuan KPPI bahwa lonjakan impor merugikan industri dalam negeri.",
  "date": "30 Desember 2026",
  "image": "assets/img/gudang-bahan-baku.jpg",
  "tags": [
   "bea masuk pengamanan",
   "terpal plastik",
   "KPPI",
   "Kementerian Perdagangan"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/pengenaan-bea-masuk-tindakan-pengamanan-terhadap-produk-terpal-plastik-tarpaulin-dari-polietilena-pe",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "mdka-mbma-transaksi-afiliasi-pinjaman-us-100-juta",
  "category": "Aksi Korporasi",
  "title": "MDKA-MBMA Transaksi Afiliasi: [Pinjaman] US$100 Juta",
  "deck": "PT Merdeka Copper Gold (MDKA) meminjamkan US$100 juta ke anak usahanya MBMA dengan bunga SOFR tiga bulan plus 3,75 persen per tahun, dinilai wajar oleh penilai independen.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDKA",
   "MBMA",
   "Transaksi Afiliasi",
   "Merdeka Copper Gold"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_MDKA_E025A_dc368b77-096d-4c9c-925c-ee784e2a161f-20261230194433.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ertx-peroleh-fasilitas-kredit-dbs-us-10-5-juta-untuk-modal-kerja",
  "category": "Aksi Korporasi",
  "title": "ERTX Peroleh Fasilitas Kredit DBS [US$10,5 Juta] untuk Modal Kerja",
  "deck": "Eratex Djaja (ERTX) memperoleh fasilitas kredit baru senilai total US$10,5 juta dari Bank DBS Indonesia untuk mendukung transaksi ekspor impor dan modal kerja, dijamin aset Ungaran Sari Garments.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERTX",
   "Bank DBS Indonesia",
   "fasilitas perbankan",
   "modal kerja"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ERTX_E019_8f8cc7b5-c0e4-4867-86bd-6c25195e9427-20261230194339.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "buyback-mbss-rp3-44-m-realisasi-1-4-juta-saham-dibeli",
  "category": "Aksi Korporasi",
  "title": "Buyback MBSS Rp3,44 M: [Realisasi] 1,4 Juta Saham Dibeli",
  "deck": "MBSS merampungkan buyback 1,4 juta saham senilai Rp3,44 miliar pada 30 Desember 2026, harga rata-rata Rp2.456,65 per saham; realisasi baru 1,7 persen dari dana Rp200 miliar yang dialokasikan.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MBSS",
   "buyback",
   "saham treasuri",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_MBSS_E019_d98c765b-4011-4f16-baa8-eee16776ea8c-20261230193710.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pertamina-bahas-kemungkinan-kenaikan-harga-bbm-subsidi",
  "category": "Energi",
  "title": "Pertamina Bahas Kemungkinan [Kenaikan] Harga BBM Subsidi",
  "deck": "Pertamina menyebut akan berkoordinasi dengan pemerintah membahas penyesuaian harga BBM subsidi Pertalite, Solar, dan non-subsidi.",
  "date": "30 Desember 2026",
  "image": "assets/img/pertamina-bahas-kemungkinan-kenaikan-harga-bbm-subsidi.jpg",
  "imageV": "mya4tzqt",
  "tags": [
   "pertamina",
   "pertalite",
   "harga bbm",
   "solar"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486247-pertamina-ungkap-akan-bahas-penyesuaian-harga-bbm-subsidi-dan-non-subsidi"
 },
 {
  "slug": "bri-ingatkan-modus-penipuan-apk-jelang-libur-akhir-tahun",
  "category": "Perbankan",
  "title": "BRI Ingatkan Modus Penipuan [APK] Jelang Libur Akhir Tahun",
  "deck": "BRI mengimbau nasabah mewaspadai file APK palsu dan modus rekayasa sosial lain yang marak saat libur Natal dan tahun baru, demi menjaga data pribadi dan rekening.",
  "date": "30 Desember 2026",
  "image": "assets/img/bri-ingatkan-modus-penipuan-apk-jelang-libur-akhir-tahun.jpg",
  "imageV": "mya4u06e",
  "tags": [
   "BRI",
   "penipuan digital",
   "APK",
   "Nataru"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486243-bri-bagikan-tips-hindari-penipuan-file-apk-saat-liburan"
 },
 {
  "slug": "rupslb-bnba-8-februari-2027-recording-date-13-januari-2027",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BNBA 8 Februari 2027: [Recording Date] 13 Januari 2027",
  "deck": "Bank Bumi Arta menjadwalkan RUPSLB pada 8 Februari 2027 di Jakarta, dengan recording date pemegang saham 13 Januari 2027 dan pemanggilan resmi 14 Januari 2027.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BNBA",
   "RUPSLB",
   "Bank Bumi Arta",
   "perbankan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_BNBA_E019_ad1fc354-a93b-4d8c-99ba-16b75e958c5f-20261230191424.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "gzco-pinjaman-anak-usaha-tarik-rp120-miliar-dari-ksp-mcm",
  "category": "Aksi Korporasi",
  "title": "GZCO [Pinjaman]: Anak Usaha Tarik Rp120 Miliar dari KSP MCM",
  "deck": "Anak usaha GZCO, PT Suryabumi Agrolanggeng, meminjam Rp120 miliar dari koperasi KSP MCM dengan bunga 13% untuk modal kerja kebun sawit.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GZCO",
   "Pinjaman",
   "Suryabumi Agrolanggeng",
   "KSP MCM"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_GZCO_E019_6426108c-a9d6-4f74-a781-d0043b16f19e-20261230185626.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bike-akuisisi-tambang-nikel-set-rp0-utang-diambil-alih",
  "category": "Aksi Korporasi",
  "title": "BIKE Akuisisi Tambang Nikel SET [Rp0], Utang Diambil Alih",
  "deck": "BIKE ambil alih 90% saham PT Sarana Eranas Tambang lewat anak usaha PNE seharga Rp0, dengan syarat menanggung seluruh utang SET. Laporan keuangan revisi molor ke pertengahan Januari 2027.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BIKE",
   "akuisisi tambang nikel",
   "restatement laporan keuangan",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_BIKE_E023A_b7d93556-c37e-47c9-936b-1ab73dfba2c3-20261230181028.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cbdk-suntik-modal-rp104-miliar-ke-ipn-kepemilikan-99-99",
  "category": "Aksi Korporasi",
  "title": "CBDK [Suntik Modal] Rp104 Miliar ke IPN, Kepemilikan 99,99%",
  "deck": "IPN, anak usaha CBDK, menambah modal Rp103,955 miliar lewat saham baru yang seluruhnya disetor CBDK; porsi kepemilikan Perseroan tetap 99,99%.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBDK",
   "IPN",
   "peningkatan modal",
   "anak usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_CBDK_E019_24208d9e-049c-44dd-ae28-5994ce61ef95-20261230181017.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "life-jawab-bursa-soal-eksekusi-putusan-ma-nilai-belum-pasti",
  "category": "Aksi Korporasi",
  "title": "LIFE Jawab Bursa soal [Eksekusi] Putusan MA, Nilai Belum Pasti",
  "deck": "LIFE menjawab permintaan penjelasan Bursa soal putusan PK Kedua MA atas gugatan wanprestasi 2022, menegaskan belum ada dampak material meski nilai eksekusi belum pasti.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LIFE",
   "litigasi",
   "Bursa Efek Indonesia",
   "asuransi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_LIFE_E023A_cb759413-da17-44b8-90d0-5dab8c8a134b-20261230180629.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemulihan-suspensi-jmas-rampung-100-tunggu-putusan-bei",
  "category": "Aksi Korporasi",
  "title": "Pemulihan Suspensi JMAS Rampung 100%, [Tunggu] Putusan BEI",
  "deck": "JMAS melaporkan ke BEI bahwa seluruh rencana pemulihan penyebab suspensi saham, termasuk pelaporan keuangan dan pembayaran denda, telah rampung 100%.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JMAS",
   "suspensi",
   "BEI",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_JMAS_E019_9b2a0ee4-2535-44b5-8c60-d0b296dc2991-20261230180542.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "acst-pinjaman-afiliasi-rp800-miliar-dari-ksp-ekuitas-negatif",
  "category": "Aksi Korporasi",
  "title": "ACST Pinjaman [Afiliasi] Rp800 Miliar dari KSP, Ekuitas Negatif",
  "deck": "ACST menandatangani perjanjian pinjaman bergulir hingga Rp800 miliar dari pengendalinya, PT Karya Supra Perkasa, pada 28 Desember 2026, menyusul kondisi ekuitas perseroan yang negatif.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ACST",
   "Transaksi Afiliasi",
   "Pinjaman",
   "United Tractors"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ACST_E019_43a906c1-eeb3-409b-81bb-adba7f36b382-20261230175700.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mpow-direktur-matthew-tee-mundur-rupslb-digelar-27-januari",
  "category": "Aksi Korporasi",
  "title": "MPOW: Direktur Matthew Tee Mundur, [RUPSLB] Digelar 27 Januari",
  "deck": "Direktur Matthew Tee Kai Woon mengundurkan diri lewat surat 30 Desember 2026, keputusan final menunggu RUPSLB yang dijadwalkan 27 Januari 2027.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MPOW",
   "RUPSLB",
   "pergantian direksi",
   "Megapower Makmur"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_MPOW_E019_63bd4b85-5bc9-4bfb-9009-385d01ec0fe4-20261230175311.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-bnbr-22-jan-2027-pmthmetd-maks-10-saham-baru",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BNBR 22 Jan 2027: [PMTHMETD] Maks 10% Saham Baru",
  "deck": "RUPSLB dan RUPS Independen BNBR digelar 22 Januari 2027 membahas PMTHMETD maksimal 10 persen lewat saham Seri E Rp12 per saham, DPS 29 Desember 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BNBR",
   "RUPSLB",
   "PMTHMETD",
   "Bakrie & Brothers"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_BNBR_E002_b588d151-3003-4022-82a2-75e065683a91-20261230174849.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-untr-pinjaman-ksp-rp800-miliar-ke-acset",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi UNTR: [Pinjaman] KSP Rp800 Miliar ke ACSET",
  "deck": "Anak usaha UNTR, KSP, kucurkan pinjaman bergulir Rp800 miliar ke Acset Indonusa untuk belanja modal, bunga INDONIA plus 2,25 persen, tenor tiga tahun.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UNTR",
   "transaksi afiliasi",
   "ACSET",
   "pinjaman"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_UNTR_E025A_c0fe2796-7cb9-4251-82bb-8192d8860155-20261230174613.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "amin-jelaskan-transaksi-28-desember-tak-ada-informasi-material",
  "category": "Aksi Korporasi",
  "title": "AMIN Jelaskan Transaksi 28 Desember: [Tak Ada] Informasi Material",
  "deck": "Bursa meminta penjelasan setelah transaksi saham AMIN melonjak dan harganya turun 2,05% pada 28 Desember; perseroan menyatakan tak ada informasi material yang belum diungkap.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AMIN",
   "volatilitas saham",
   "keterbukaan informasi",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_AMIN_E023A_8d55c19b-7f05-4a20-ae61-25d26b9a2eee-20261230173107.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemulihan-suspensi-indx-penjualan-gedung-baru-20-dari-target",
  "category": "Aksi Korporasi",
  "title": "Pemulihan Suspensi INDX: [Penjualan Gedung] Baru 20% dari Target",
  "deck": "Tanah Laut (INDX) melaporkan progres pemulihan penyebab suspensi Desember 2026: penurunan harga jual gedung dan pemasaran sewa gedung, keduanya baru mencapai 20%.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INDX",
   "suspensi saham",
   "Tanah Laut",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_INDX_E019_989419d2-b41e-4f82-8384-a17d53d3573e-20261230172532.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wt-dr-penerbitan-ke-39-delisting-efektif-22-januari-2027",
  "category": "Aksi Korporasi",
  "title": "WT DR Penerbitan ke-39: [Delisting] Efektif 22 Januari 2027",
  "deck": "RHB Sekuritas Indonesia (DR) umumkan jadwal berakhirnya 16 seri waran terstruktur penerbitan ke-39, dilaksanakan otomatis 21 Januari 2027.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "waran terstruktur",
   "RHB Sekuritas Indonesia",
   "delisting"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_DR_E019_dd701b56-c742-4e51-a392-4710099e09d7-20261230171928.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bei-rilis-daftar-potensi-delisting-86-saham-termasuk-wika-bata",
  "category": "Aksi Korporasi",
  "title": "BEI Rilis Daftar [Potensi Delisting] 86 Saham, Termasuk WIKA-BATA",
  "deck": "BEI menetapkan 86 saham berpotensi delisting per 30 Desember 2026 karena suspensi sudah 6 bulan atau lebih, termasuk 27 saham yang baru masuk daftar sejak Juni-Juli 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "delisting",
   "suspensi saham",
   "BEI",
   "WIKA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_B009_621063b7-e2f0-4663-b5f4-78138f914d85-20261230171831.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pefindo-naikkan-peringkat-atic-ke-idbbb-stable",
  "category": "Aksi Korporasi",
  "title": "PEFINDO Naikkan Peringkat ATIC ke idBBB+ [Stable]",
  "deck": "PEFINDO menaikkan peringkat kredit Anabatic Technologies dari idBBB/Outlook Positif menjadi idBBB+/Stable, berlaku hingga 1 April 2027.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATIC",
   "peringkat kredit",
   "PEFINDO",
   "Anabatic Technologies"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ATIC_E019_a131e2d7-1b57-48a2-abb8-5c8418b20187-20261230171600.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mbss-teken-kontrak-afiliasi-rp750-32-m-bangun-92-tongkang",
  "category": "Aksi Korporasi",
  "title": "MBSS Teken Kontrak Afiliasi Rp750,32 M: [Bangun] 92 Tongkang",
  "deck": "MBSS menandatangani kontrak pembangunan 92 unit kapal tongkang senilai Rp750,32 miliar dengan dua galangan kapal terafiliasi pengendali barunya, Wibowo Group Capital.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MBSS",
   "transaksi afiliasi",
   "galangan kapal",
   "tongkang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_MBSS_E019_116ca9a3-024d-4307-ad74-204c99b72730-20261230171500.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-ii-bssr-rp423-per-saham-cair-26-januari-2027",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim II BSSR Rp423 per Saham, [Cair] 26 Januari 2027",
  "deck": "Baramulti Suksessarana (BSSR) membagikan dividen interim kedua tahun buku 2026 senilai US$60 juta, setara Rp423,27 per saham, dibayar 26 Januari 2027.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BSSR",
   "dividen interim",
   "Baramulti Suksessarana",
   "dividen tunai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_BSSR_E007_bac92faf-4e9f-4e42-8310-7df152cc840c-20261230170342.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mppa-tambah-modal-twi-kepemilikan-naik-jadi-79-08",
  "category": "Aksi Korporasi",
  "title": "MPPA [Tambah Modal] TWI: Kepemilikan Naik jadi 79,08%",
  "deck": "MPPA menyuntik tambahan modal Rp4,625 miliar ke anak usaha TWI pada 28 Desember 2026, menaikkan kepemilikannya dari 71,85% jadi 79,08%.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MPPA",
   "TWI",
   "transaksi afiliasi",
   "entitas anak"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_MPPA_E019_444af7e1-28f2-4787-87fc-0b4e0b56bef8-20261230170314.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tpia-prajogo-pangestu-akuisisi-saham-thaioil-senilai-us-900-juta",
  "category": "Aksi Korporasi",
  "title": "TPIA: Prajogo Pangestu [Akuisisi] Saham ThaiOil Senilai US$900 Juta",
  "deck": "Prajogo Pangestu membeli kepemilikan saham ThaiOil di Chandra Asri Pacific senilai US$900 juta, memperkuat posisinya di perusahaan petrokimia itu.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TPIA",
   "Chandra Asri",
   "Prajogo Pangestu",
   "ThaiOil"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_TPIA_E019_d5d92395-a47b-4319-8c53-2db2148e8691-20261230170150.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tpia-prajogo-pangestu-tambah-12-98-miliar-saham-jadi-20-03",
  "category": "Aksi Korporasi",
  "title": "TPIA: Prajogo Pangestu [Tambah] 12,98 Miliar Saham, Jadi 20,03%",
  "deck": "Kepemilikan Prajogo Pangestu di Chandra Asri Pacific naik dari 5,03% menjadi 20,03%, bertambah sekitar 12,98 miliar saham dalam satu hari.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TPIA",
   "Chandra Asri Pacific",
   "Prajogo Pangestu",
   "kepemilikan saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_TPIA_E019_5793b2b6-283b-4d40-81fe-d304481cf84e-20261230170125.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-material-rgas-po-meteran-gas-rp52-97-miliar",
  "category": "Aksi Korporasi",
  "title": "Transaksi Material RGAS: [PO] Meteran Gas Rp52,97 Miliar",
  "deck": "RGAS menerima PO Rp52,97 miliar dari KSO PP-ALS-WIKA untuk 182.665 meteran gas, total pesanan proyek ini kini Rp158,99 miliar atau 153% dari ekuitas Perseroan.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RGAS",
   "transaksi material",
   "KSO PP-ALS-WIKA",
   "jaringan gas rumah tangga"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_RGAS_E025B_86c88ac2-2dc3-4a04-b99e-f7c39b2ef7ce-20261230170116.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "akuisisi-aspi-51-18-rampung-tender-offer-wajib-menyusul",
  "category": "Aksi Korporasi",
  "title": "Akuisisi ASPI 51,18% Rampung, [Tender Offer] Wajib Menyusul",
  "deck": "GMP Group Investama resmi umumkan rampungnya pembelian 51,18% saham ASPI senilai Rp35 miliar dari PT Andalan Sakti Inti; tender offer wajib bagi pemegang saham publik akan menyusul.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASPI",
   "akuisisi",
   "tender offer",
   "GMP Group Investama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ASPI_E019_50154348-2323-47c3-9d45-43148e108202-20261230165440.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "realisasi-pemulihan-suspensi-trio-bayar-rp32-5-miliar-ke-kreditor",
  "category": "Aksi Korporasi",
  "title": "Realisasi Pemulihan Suspensi TRIO: [Bayar] Rp32,5 Miliar ke Kreditor",
  "deck": "TRIO melaporkan progres pemulihan penyebab suspensi: cicilan ke BNI dan Bank Mandiri capai Rp32,5 miliar hingga November 2026, status suspensi belum dicabut.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRIO",
   "suspensi saham",
   "restrukturisasi utang",
   "Trikomsel"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_TRIO_E019_a9e024b6-a621-45a0-b9d6-d96d0b2f2b84-20261230165350.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-pastikan-chip-nvidia-di-ri-tak-diekspor-ulang",
  "category": "Teknologi",
  "title": "Pemerintah Pastikan Chip Nvidia di RI Tak Diekspor [Ulang]",
  "deck": "Di tengah pengetatan ekspor chip AS, Pemerintah menjamin chip Nvidia di data center RI hanya dipakai untuk kebutuhan domestik, bukan untuk ekspor ulang.",
  "date": "30 Desember 2026",
  "image": "assets/img/server-data.jpg",
  "tags": [
   "data center",
   "semikonduktor",
   "Nvidia",
   "kemitraan AS"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7329/menko-airlangga-indonesia-siap-perkuat-ekosistem-data-center-dan-semikonduktor-dorong-kemitraan-strategis-dengan-amerika-serikat",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "gmfi-danantara-alihkan-82-1-miliar-saham-ke-giaa-inbreng",
  "category": "Aksi Korporasi",
  "title": "GMFI: Danantara Alihkan 82,1 Miliar Saham ke GIAA [Inbreng]",
  "deck": "Danantara Asset Management mengalihkan 82,1 miliar saham Seri B GMFI ke Garuda Indonesia lewat setoran non-tunai (inbreng), bagian dari rights issue GIAA, tanpa mengubah pengendali perseroan.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GMFI",
   "Danantara Asset Management",
   "Garuda Indonesia",
   "restrukturisasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_GMFI_E019_e0187083-4238-4ca4-bfec-fe04a16f4b42-20261230162909.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "moya-pam-jaya-ajukan-pengakhiran-sukarela-kontrak-63",
  "category": "Aksi Korporasi",
  "title": "MOYA: PAM Jaya Ajukan [Pengakhiran] Sukarela, Kontrak -63%",
  "deck": "PAM Jaya ajukan pengakhiran sukarela sebagian kontrak SPAM ke MOYA, berpotensi memangkas kapasitas kontrak 63% dan pendapatan operasional 50%, efektif 15 Juni 2027.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MOYA",
   "PAM Jaya",
   "kontrak SPAM Jakarta",
   "IPO PAM Jaya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_MOYA_E019_52663921-9b51-4793-bc47-1e0be30ebb36-20261230162629.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "glob-laporkan-progres-pemulihan-suspensi-cicilan-rp7-955-miliar",
  "category": "Aksi Korporasi",
  "title": "GLOB Laporkan Progres Pemulihan Suspensi: [Cicilan] Rp7,955 Miliar",
  "deck": "GLOB melaporkan progres pemulihan penyebab suspensi sahamnya ke BEI, termasuk cicilan utang ke Bank Mandiri yang sudah mencapai Rp7,955 miliar hingga November 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GLOB",
   "suspensi saham",
   "restrukturisasi utang",
   "Bank Mandiri"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_GLOB_E019_95e9e6ff-c38e-471d-839f-a4b89f0c782f-20261230162330.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-almi-free-float-2-calon-investor-masih-negosiasi",
  "category": "Aksi Korporasi",
  "title": "Suspensi ALMI: [Free Float] 2 Calon Investor Masih Negosiasi",
  "deck": "ALMI melapor perkembangan upaya penuhi syarat free float usai sahamnya disuspensi bursa. Satu investor asal China, satu investor lokal, keduanya belum capai kesepakatan.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ALMI",
   "suspensi saham",
   "free float",
   "Alumindo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ALMI_E019_b77456bf-d9dd-46f2-b4b5-cfb1c50e8751-20261230162309.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pack-jawab-bursa-soal-volatilitas-right-issue-tetap-jalan",
  "category": "Aksi Korporasi",
  "title": "PACK Jawab Bursa Soal Volatilitas: [Right Issue] Tetap Jalan",
  "deck": "PACK menegaskan tak ada fakta material baru selain rencana rights issue yang sudah diumumkan, dan pengendali tetap pertahankan kendalinya.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PACK",
   "Right Issue",
   "RUPSLB",
   "Eco Energi Perkasa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_PACK_E023A_2ae7f541-dfc9-49b7-beb5-e8da434538b4-20261230161719.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pengambilalihan-aspi-resmi-diumumkan-pemilik-manfaat-gmp-terungkap",
  "category": "Aksi Korporasi",
  "title": "Pengambilalihan ASPI Resmi Diumumkan: [Pemilik Manfaat] GMP Terungkap",
  "deck": "GMP Group Investama resmi mengumumkan pengambilalihan 51,18% saham ASPI senilai Rp34,99 miliar lewat koran Terbit, dan menyingkap Andy Wibowo sebagai pemilik manfaat pengendali baru.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASPI",
   "akuisisi",
   "pengambilalihan",
   "tender offer"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ASPI_E019_654bfa18-29fc-4f3c-969e-dd9d386c123a-20261230161646.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-emin-3-november-direksi-berganti-saham-seu-dialihkan",
  "category": "Aksi Korporasi",
  "title": "RUPSLB EMIN 3 November: [Direksi] Berganti, Saham SEU Dialihkan",
  "deck": "RUPSLB EMIN 3 November menyetujui Ferry Setiady gantikan Anthony Steven sebagai Direktur, dan pengalihan 13,49 juta saham PT Solar Energi Utama ke ARF2 Investment SPV3 Pte Ltd.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EMIN",
   "RUPSLB",
   "Pergantian Direksi",
   "Divestasi Anak Usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_EMIN_E036_90fc58a3-89c0-4b9f-9669-a56bd3c4e6f3-20261230161636.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rangkap-jabatan-bahlil-dinilai-perkuat-koordinasi-energi",
  "category": "Energi",
  "title": "Rangkap Jabatan Bahlil Dinilai [Perkuat] Koordinasi Energi",
  "deck": "Presiden Prabowo Subianto menyoroti rangkap jabatan Bahlil Lahadalia di dua kementerian, yang menurut sejumlah pakar justru memperkuat koordinasi kebijakan hilirisasi dan energi.",
  "date": "30 Desember 2026",
  "image": "assets/img/rangkap-jabatan-bahlil-dinilai-perkuat-koordinasi-energi.jpg",
  "imageV": "my9y5pzm",
  "tags": [
   "Bahlil Lahadalia",
   "ESDM",
   "Hilirisasi",
   "Danantara"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486212-saling-berkaitan-rangkap-jabatan-bahlil-dinilai-sebagai-kesinambungan-kerja"
 },
 {
  "slug": "subsidi-bbm-bengkak-harga-pertalite-terancam-naik",
  "category": "Energi",
  "title": "Subsidi BBM Bengkak, Harga Pertalite Terancam [Naik]",
  "deck": "Kementerian ESDM mengkaji kenaikan harga Pertalite dan Biosolar setelah realisasi subsidi energi 2026 diperkirakan tembus Rp850-900 triliun, jauh melampaui pagu APBN sekitar Rp450-470 triliun.",
  "date": "30 Desember 2026",
  "image": "assets/img/subsidi-bbm-bengkak-harga-pertalite-terancam-naik.jpg",
  "imageV": "mya4u0md",
  "tags": [
   "BBM subsidi",
   "Pertalite",
   "Biosolar",
   "Kementerian ESDM"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486208-harga-bbm-subsidi-bakal-naik-menko-bahlil-kami-sedang-kaji"
 },
 {
  "slug": "penjelasan-bei-crsn-kas-turun-38-9-utang-bank-naik-67-7",
  "category": "Aksi Korporasi",
  "title": "Penjelasan BEI CRSN: [Kas] Turun 38,9%, Utang Bank Naik 67,7%",
  "deck": "Carsurin (CRSN) merespons permintaan penjelasan BEI: kas turun 38,9% jadi Rp9,37 miliar, utang bank jangka pendek naik 67,7% jadi Rp29,27 miliar.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CRSN",
   "Carsurin",
   "likuiditas",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_CRSN_E023A_4a12db82-70cc-4b60-9d1d-a587c5b35dcb-20261230154850.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mbss-semester-i-2026-laba-bersih-turun-13-jadi-rp177-miliar",
  "category": "Aksi Korporasi",
  "title": "MBSS Semester I 2026: [Laba Bersih] Turun 13% jadi Rp177 Miliar",
  "deck": "Laba bersih MBSS semester I 2026 turun 13% jadi Rp177,1 miliar meski laba kotor anjlok 48% akibat beban pajak baru dan margin usaha tergerus.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MBSS",
   "laporan keuangan interim",
   "laba bersih",
   "utang bank"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-a4322463-ae8d-48ca-ae7c-04659c3d6e9a-1/FinancialStatement-2026-II-MBSS.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-swat-denda-rp875-9-juta-lunas-laporan-keuangan-rampung",
  "category": "Aksi Korporasi",
  "title": "Suspensi SWAT: Denda Rp875,9 Juta [Lunas], Laporan Keuangan Rampung",
  "deck": "SWAT melaporkan ke BEI bahwa seluruh laporan keuangan yang tertunggak sudah disampaikan dan denda administratif Rp875,9 juta sudah dilunasi pada 29 Desember 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SWAT",
   "suspensi",
   "BEI",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_SWAT_E019_02546086-453b-41df-afa5-eab377df12f0-20261230151249.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-msja-produk-baru-sap-sheet-topang-ekspansi",
  "category": "Aksi Korporasi",
  "title": "Public Expose MSJA: [Produk Baru] SAP Sheet Topang Ekspansi",
  "deck": "MSJA memaparkan empat sektor penggerak permintaan dan dua produk baru, SAP Sheet dan Air-through Nonwoven, dalam public expose tahunan 30 Desember 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MSJA",
   "Public Expose",
   "Non-woven",
   "Ekspansi Ekspor"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_MSJA_E003_7c1757cc-4fb9-4ae1-9e0c-370e40e6c142-20261230145802.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemulihan-suspensi-wsbp-konversi-utang-rp1-56-triliun-capai-91",
  "category": "Aksi Korporasi",
  "title": "Pemulihan Suspensi WSBP: Konversi Utang Rp1,56 Triliun [Capai] 91%",
  "deck": "WSBP melaporkan progres pemulihan penyebab suspensi: konversi utang ke saham mencapai 91% atau Rp1,56 triliun dari target Rp1,72 triliun, sisanya menyusul lewat penerbitan saham baru.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WSBP",
   "suspensi",
   "konversi utang",
   "restrukturisasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_WSBP_E019_892a168a-87a1-4987-8fcc-b0d8a8b49a73-20261230144130.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ecii-jawab-uma-bursa-treasuri-dilepas-s-d-maret-2027",
  "category": "Aksi Korporasi",
  "title": "ECII Jawab UMA Bursa: [Treasuri] Dilepas s.d. Maret 2027",
  "deck": "ECII pastikan tak ada info material baru soal volatilitas sahamnya, tapi akan melepas saham treasuri pada 30 Desember 2026 hingga 31 Maret 2027 untuk memenuhi syarat free float minimum.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ECII",
   "saham treasuri",
   "free float",
   "UMA Bursa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ECII_E023A_1cbb03fb-ddc9-4872-8dc6-3b8fe53f4e6c-20261230143420.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-flmc-28-desember-pmthmetd-78-1-juta-saham-disetujui",
  "category": "Aksi Korporasi",
  "title": "RUPSLB FLMC 28 Desember: [PMTHMETD] 78,1 Juta Saham Disetujui",
  "deck": "Pemegang saham FLMC menyetujui penerbitan 78,125 juta saham baru ke PT Futura Living Investama senilai Rp7,81 miliar untuk memperkuat posisi keuangan perseroan.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FLMC",
   "RUPSLB",
   "PMTHMETD",
   "private placement"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_FLMC_E013_e5e1a406-591e-48cb-badb-d22a42c3a824-20261230141325.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kija-divestasi-saham-lng-rp146-28-miliar-untung-rp22-76-miliar",
  "category": "Aksi Korporasi",
  "title": "KIJA Divestasi Saham LNG Rp146,28 Miliar: [Untung] Rp22,76 Miliar",
  "deck": "Jababeka Infrastruktur, anak usaha KIJA, menjual 59,99% saham PT Likuid Nusantara Gas senilai Rp87,8 miliar, bagian dari transaksi Rp146,28 miliar yang diperkirakan membukukan laba Rp22,76 miliar.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KIJA",
   "divestasi",
   "Likuid Nusantara Gas",
   "Jababeka Infrastruktur"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_KIJA_E019_c4d48e54-4f50-423f-96d4-73fe1b94e186-20261230133400.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mtsm-progres-pemulihan-suspensi-rendah-molor-ke-2027",
  "category": "Aksi Korporasi",
  "title": "MTSM: [Progres] Pemulihan Suspensi Rendah, Molor ke 2027",
  "deck": "Metro Realty (MTSM) melaporkan ke BEI bahwa realisasi rencana pemulihan penyebab suspensi sahamnya masih rendah, dengan sejumlah target yang semula dikejar 2026 kini mundur ke Januari 2027.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MTSM",
   "suspensi",
   "free float",
   "rencana pemulihan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_MTSM_E019_e90ec471-2c0c-4b06-9db1-9808cfcfff7f-20261230133235.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "as-patok-tarif-tambahan-ri-maksimal-18-persen",
  "category": "Global",
  "title": "AS Patok Tarif Tambahan RI Maksimal [18] Persen",
  "deck": "Indonesia dan Amerika Serikat menyepakati batas atas tarif tambahan 18 persen mulai 15 Desember 2026, turun dari ancaman 32 persen yang sempat diumumkan AS pada 2025.",
  "date": "30 Desember 2026",
  "image": "assets/img/global-pelabuhan.jpg",
  "tags": [
   "tarif AS",
   "ekspor Indonesia",
   "Section 301",
   "perdagangan internasional"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7325/indonesia-dan-as-sepakati-batas-tarif-tambahan-jaga-ekspor-dan-lapangan-kerja",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "rupiah-tembus-rp18-458-terlemah-sepanjang-2026",
  "category": "Moneter",
  "title": "Rupiah [Tembus] Rp18.458, Terlemah Sepanjang 2026",
  "deck": "Bank Indonesia menaikkan suku bunga acuan ke 6,25 persen dan menambah pasokan dolar untuk menahan rupiah yang sudah melemah sekitar 10 persen sepanjang 2026.",
  "date": "30 Desember 2026",
  "image": "assets/img/rupiah-kurs.jpg",
  "tags": [
   "Rupiah",
   "Bank Indonesia",
   "Suku Bunga",
   "Nilai Tukar"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7326/jaga-stabilitas-rupiah-pemerintah-terus-perkuat-bauran-kebijakan-dan-ketahanan-ekonomi-domestik",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "tldn-suntik-modal-rp65-3-miliar-ke-cdm-setoran-dana-ipo",
  "category": "Aksi Korporasi",
  "title": "TLDN Suntik Modal Rp65,3 Miliar ke CDM: [Setoran] Dana IPO",
  "deck": "TLDN menambah setoran modal ke anak usahanya, PT Cipta Davia Mandiri, senilai Rp65,285 miliar, sebagian berasal dari dana hasil IPO.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TLDN",
   "transaksi afiliasi",
   "penggunaan dana IPO",
   "entitas anak"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_TLDN_E019_884ed0e4-24e8-43dc-84c0-2d9e518640d2-20261230115417.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sinar-mas-land-luncurkan-klaster-granville-di-rancamaya",
  "category": "Bisnis",
  "title": "Sinar Mas Land Luncurkan Klaster [Granville] di Rancamaya",
  "deck": "Sinar Mas Land merilis klaster hunian baru di Rancamaya, Bogor, saat data Bank Indonesia menunjukkan penjualan properti primer mulai membaik.",
  "date": "30 Desember 2026",
  "image": "assets/img/sinar-mas-land-luncurkan-klaster-granville-di-rancamaya.jpg",
  "imageV": "my9qr9kn",
  "tags": [
   "Sinar Mas Land",
   "properti",
   "Rancamaya",
   "Bogor"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486175-sinar-mas-land-hadirkan-granville-golf-view-residence-hunian-modern-colonial-de"
 },
 {
  "slug": "rupiah-sentuh-terlemah-rp18-458-bi-naikkan-bunga-ke-6-25",
  "category": "Moneter",
  "title": "Rupiah Sentuh [Terlemah] Rp18.458, BI Naikkan Bunga ke 6,25%",
  "deck": "Kurs acuan BI sentuh Rp18.458 per dolar AS pada 28 Desember 2026, titik terlemah sejauh ini. Pemerintah dan BI perkuat sinergi jaga rupiah dan daya beli.",
  "date": "30 Desember 2026",
  "image": "assets/img/rupiah-sentuh-terlemah-rp18-458-bi-naikkan-bunga-ke-6-25.jpg",
  "imageV": "my9qr9zf",
  "tags": [
   "rupiah",
   "bank indonesia",
   "kurs dolar",
   "suku bunga"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486174-jaga-stabilitas-rupiah-dan-daya-beli-masyarakat-pemerintah-dan-bi-terus-perkuat-sinergi-kebijakan"
 },
 {
  "slug": "divestasi-ptpp-ppre-lepas-51-saham-lma-rp1-615-t",
  "category": "Aksi Korporasi",
  "title": "Divestasi PTPP: PPRE Lepas 51% Saham [LMA] Rp1,615 T",
  "deck": "PT PP Presisi Tbk, anak usaha PTPP, menjual seluruh 51% sahamnya di PT Lancarjaya Mandiri Abadi ke PT Lancarjaya Investama Abadi senilai Rp1,615 triliun.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPP",
   "PPRE",
   "divestasi saham",
   "Lancarjaya Mandiri Abadi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_PTPP_E019_35fb1e2c-0ce4-4536-856c-f264a82b122b-20261230111817.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pinjaman-ertx-us-12-juta-ke-usg-diperpanjang-hingga-2033",
  "category": "Aksi Korporasi",
  "title": "Pinjaman ERTX US$12 Juta ke USG [Diperpanjang] hingga 2033",
  "deck": "ERTX memperpanjang jatuh tempo dua pinjaman afiliasi senilai total US$12 juta dari pemegang saham pengendali PT Ungaran Sari Garments, mundur dua tahun.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERTX",
   "Eratex Djaja",
   "transaksi afiliasi",
   "restrukturisasi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_ERTX_E019_5c5f233a-4d3d-4086-ae6f-43290b2a71e2-20261230110230.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bunga-obligasi-post-23-desember-gagal-bayar-rp11-75-miliar",
  "category": "Aksi Korporasi",
  "title": "Bunga Obligasi POST 23 Desember: [Gagal Bayar] Rp11,75 Miliar",
  "deck": "PT Pos Indonesia (POST) tidak membayar bunga Obligasi I Seri B ke-16 senilai Rp11,75 miliar yang jatuh tempo 23 Desember 2026 karena kondisi kas belum memungkinkan.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POST",
   "Pos Indonesia",
   "obligasi",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_POST_E019_95a33c4f-8fb9-4751-be39-7d9a28faa4ef-20261230105417.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-nato-dpns-30-des-telat-submit-laporan-keuangan-q2",
  "category": "Aksi Korporasi",
  "title": "Suspensi NATO & DPNS 30 Des: [Telat] Submit Laporan Keuangan Q2",
  "deck": "BEI menyuspensi perdagangan saham NATO mulai 30 Desember 2026 dan melanjutkan suspensi DPNS, menyusul keterlambatan laporan keuangan interim Juni 2026 dan denda Rp150 juta yang belum dibayar.",
  "date": "30 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DPNS",
   "NATO",
   "Suspensi BEI",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261230_B007_a3b8ae8c-0bbc-4baf-8ad1-c3d5b17857fc-20261230091248.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-turun-ke-rp2-414-000-per-gram-jelang-akhir-tahun",
  "category": "Pasar Modal",
  "title": "Harga [Emas Antam] Turun ke Rp2.414.000 per Gram Jelang Akhir Tahun",
  "deck": "Harga emas batangan Antam turun Rp10.000 menjadi Rp2.414.000 per gram pada 30 Desember 2026, sementara harga buyback turun lebih dalam ke Rp2.120.000 per gram.",
  "date": "30 Desember 2026",
  "image": "assets/img/harga-emas-antam-turun-ke-rp2-414-000-per-gram-jelang-akhir-tahun.jpg",
  "imageV": "my9l8hld",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "investasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486158-harga-emas-antam-hari-ini-30-desember-2026-rp2414000-per-gram-turun-jelang-tahun-baru"
 },
 {
  "slug": "freeport-antar-logistik-natal-ke-kampung-tembagapura-papua",
  "category": "BUMN",
  "title": "Freeport Antar Logistik [Natal] ke Kampung Tembagapura Papua",
  "deck": "PTFI menyediakan bus, helikopter kargo, dan logistik darat selama 6-24 Desember agar warga kampung dataran tinggi Tembagapura bisa berbelanja dan merayakan Natal.",
  "date": "30 Desember 2026",
  "image": "assets/img/freeport-antar-logistik-natal-ke-kampung-tembagapura-papua.jpg",
  "imageV": "my9l8i14",
  "tags": [
   "Freeport Indonesia",
   "Papua Tengah",
   "Tembagapura",
   "Natal"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486145-freeport-salurkan-semangat-natal-ke-berbagai-kampung-tembagapura-dengan-bus-dan"
 },
 {
  "slug": "pengamat-nilai-ri-jaga-stabilitas-energi-sepanjang-2026",
  "category": "Energi",
  "title": "Pengamat Nilai RI [Jaga] Stabilitas Energi Sepanjang 2026",
  "deck": "Pengamat energi Kadin menilai pemerintah berhasil menjaga stabilitas dan keterjangkauan BBM, LPG, serta listrik sepanjang 2026 di tengah gejolak harga energi global.",
  "date": "30 Desember 2026",
  "image": "assets/img/pengamat-nilai-ri-jaga-stabilitas-energi-sepanjang-2026.jpg",
  "imageV": "my98d7fz",
  "tags": [
   "BBM",
   "LPG",
   "listrik",
   "subsidi energi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486133-pengamat-energi-nilai-pemerintah-berhasil-jaga-stabilitas-energi-sepanjang-2026"
 },
 {
  "slug": "ojk-siapkan-aturan-kripto-syariah-ikuti-fatwa-mui",
  "category": "Pasar Modal",
  "title": "OJK Siapkan Aturan Kripto [Syariah] Ikuti Fatwa MUI",
  "deck": "OJK menyiapkan aturan resmi untuk aset kripto berbasis syariah dengan memakai fatwa MUI soal kripto terdukung aset riil sebagai salah satu dasar hukumnya.",
  "date": "30 Desember 2026",
  "image": "assets/img/ojk-siapkan-aturan-kripto-syariah-ikuti-fatwa-mui.jpg",
  "imageV": "my91xyjj",
  "tags": [
   "kripto",
   "syariah",
   "ojk",
   "fatwa mui"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486113-ojk-siapkan-kripto-syariah-mengakomodir-fatwa-mui"
 },
 {
  "slug": "kabakom-rumah-bisa-dicicil-lewat-tokenisasi-aset",
  "category": "UMKM",
  "title": "Kabakom: Rumah Bisa Dicicil Lewat [Tokenisasi] Aset",
  "deck": "Kepala Kabakom Syahganda Nainggolan mendorong skema tokenisasi aset agar pekerja bergaji UMP bisa mencicil rumah dan UMKM lebih mudah dapat pembiayaan.",
  "date": "29 Desember 2026",
  "image": "assets/img/kabakom-rumah-bisa-dicicil-lewat-tokenisasi-aset.jpg",
  "imageV": "my91xz3s",
  "tags": [
   "tokenisasi",
   "UMKM",
   "blockchain",
   "OJK"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486122-kabakom-bagikan-cara-baru-anak-muda-bergaji-ump-punya-rumah-dalam-5-10-tahun"
 },
 {
  "slug": "cadangan-bbm-gorontalo-capai-150-hari-jelang-tahun-baru",
  "category": "Energi",
  "title": "Cadangan BBM Gorontalo [Capai] 150 Hari Jelang Tahun Baru",
  "deck": "Wamen ESDM Yuliot memastikan stok BBM dan LPG di Gorontalo bertahan 150 hari, sementara sistem kelistrikan Sulut-Gorontalo diproyeksikan punya cadangan daya 218 MW saat malam pergantian tahun.",
  "date": "29 Desember 2026",
  "image": "assets/img/cadangan-bbm-gorontalo-capai-150-hari-jelang-tahun-baru.jpg",
  "imageV": "my8wmzco",
  "tags": [
   "Energi",
   "BBM",
   "Listrik",
   "Gorontalo"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/tahun-baru-tanpa-cemas-wamen-esdm-pastikan-bbm-lpg-dan-listrik-gorontalo-cukup",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "laporan-keuangan-cbmf-ekuitas-minus-rp23-9-miliar-going-concern",
  "category": "Aksi Korporasi",
  "title": "CBMF Koreksi Laporan 2024: Pendapatan [Turun] jadi Rp2,85 Miliar",
  "deck": "CBMF mengoreksi laporan tahunan 2024: pendapatan turun jadi Rp2,85 miliar, defisit modal kerja Rp37,05 miliar terungkap, ekuitas tetap minus Rp23,66 miliar imbas banjir November 2024.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBMF",
   "laporan keuangan",
   "going concern",
   "banjir"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_CBMF_E019_6e25071e-7072-4426-81f9-2b6b6ab204be-20261229222622.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bunga-8-kpps-jadi-modal-nasabah-mekaar-hadapi-nataru",
  "category": "UMKM",
  "title": "Bunga [8%] KPPS Jadi Modal Nasabah Mekaar Hadapi Nataru",
  "deck": "Lebih dari 2 juta dari 12 juta nasabah PNM Mekaar sudah menerima pembiayaan bunga tetap 8 persen untuk modal usaha menjelang libur Natal dan Tahun Baru.",
  "date": "29 Desember 2026",
  "image": "assets/img/bunga-8-kpps-jadi-modal-nasabah-mekaar-hadapi-nataru.jpg",
  "imageV": "my8wmzu7",
  "tags": [
   "PNM Mekaar",
   "UMKM",
   "Nataru",
   "kredit mikro"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/486103-momentum-nataru-dan-bunga-8-jadi-peluang-nasabah-pnm-mekaar-kembangkan-usaha"
 },
 {
  "slug": "smmt-ke-bursa-piutang-gci-mbjt-us-20-65-juta-lunas-november",
  "category": "Aksi Korporasi",
  "title": "SMMT ke Bursa: Piutang GCI-MBJT US$20,65 Juta [Lunas] November",
  "deck": "SMMT memastikan piutang ke GCI dan MBJT senilai US$20,65 juta sudah lunas pada November 2026, sembari memaparkan cadangan batu bara 311,36 juta ton dan proyeksi tambang hingga 2051.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMMT",
   "Golden Eagle Energy",
   "Laporan Keuangan",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_SMMT_E023A_cea73800-276b-4d92-ba12-8eae14588eef-20261229213926.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jecx-klarifikasi-rp320-miliar-itu-target-ebitda-bukan-laba-bersih",
  "category": "Aksi Korporasi",
  "title": "JECX Klarifikasi: Rp320 Miliar Itu Target [EBITDA], Bukan Laba Bersih",
  "deck": "PT Nitrasanata Dharma Tbk (JECX) menegaskan angka Rp320 miliar yang disebut saat IPO 7 Juli 2026 adalah target EBITDA, bukan target laba bersih tahun buku 2026.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JECX",
   "klarifikasi",
   "EBITDA",
   "IPO"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_JECX_E019_fa94024d-70c4-4e72-8a49-f990aa6b9022-20261229210810.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "merger-smgr-rp1-62-triliun-7-anak-usaha-distribusi-gabung-ke-sid",
  "category": "Aksi Korporasi",
  "title": "Merger SMGR Rp1,62 Triliun: 7 Anak Usaha Distribusi [Gabung] ke SID",
  "deck": "SIG merampungkan penggabungan tujuh anak usaha distribusi senilai Rp1,62 triliun ke PT Semen Indonesia Distributor, efektif 23 Desember 2026, tanpa perlu persetujuan RUPS.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMGR",
   "merger",
   "transaksi afiliasi",
   "SID"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_SMGR_E025A_399aaf81-55b8-445d-9f21-43ae93343357-20261229205412.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cbdk-suntik-rp490-miliar-modal-ke-3-anak-usaha",
  "category": "Aksi Korporasi",
  "title": "CBDK [Suntik] Rp490 Miliar Modal ke 3 Anak Usaha",
  "deck": "CBDK menyuntikkan modal sebesar Rp490,2 miliar ke tiga anak usahanya, MAS, CGIC, dan CKBD, pada 29 Desember 2026, tanpa mengubah persentase kepemilikan maupun pengendalian.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBDK",
   "peningkatan modal",
   "anak usaha",
   "KBLI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_CBDK_E019_9f1f4d93-7aeb-4e56-9aa9-f834b85bd248-20261229195909.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-eraa-ear-suntik-ppp-rp100-miliar-modal-kerja",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi ERAA: EAR Suntik PPP Rp100 Miliar [Modal Kerja]",
  "deck": "EAR, anak usaha ERAA, menyuntik modal Rp100 miliar ke PPP untuk modal kerja. Kepemilikan EAR di PPP nyaris tak berubah, tetap di atas 99,99 persen.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERAA",
   "transaksi afiliasi",
   "Erafone Artha Retailindo",
   "Prima Pesona Prakarsa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ERAA_E019_d29ec888-1d06-461b-81e8-3f7dd1568ae2-20261229194102.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-eraa-ebn-suntik-eki-rp32-miliar-modal-kerja",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi ERAA: EBN [Suntik] EKI Rp32 Miliar Modal Kerja",
  "deck": "EBN, anak usaha ERAA, menambah modal kerja EKI senilai Rp32 miliar lewat penyertaan 640.000 saham baru, menaikkan kepemilikannya di EKI jadi 99,9999%.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERAA",
   "Transaksi Afiliasi",
   "Erajaya Swasembada",
   "Era Kuliner Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ERAA_E019_a3d300fc-fe58-4428-93b2-d923855aa0a1-20261229193929.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-eraa-eraa-suntik-ebn-rp79-96-miliar",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi ERAA: ERAA [Suntik] EBN Rp79,96 Miliar",
  "deck": "ERAA menyuntik modal kerja Rp79,96 miliar ke anak usaha EBN lewat 79.960 saham baru, porsi kepemilikan tetap 99,9998%.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERAA",
   "Transaksi Afiliasi",
   "Erajaya Swasembada",
   "Era Boga Nusantara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ERAA_E019_7fe3e18b-c508-4f88-a6a9-325c9ab2fbad-20261229193708.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "admg-gjtl-25-56-saham-dikoreksi-jadi-afiliasi-pengendali",
  "category": "Aksi Korporasi",
  "title": "ADMG: GJTL 25,56% Saham Dikoreksi Jadi [Afiliasi] Pengendali",
  "deck": "ADMG mengoreksi laporan bulanan pemegang saham: GJTL, pemilik 994,15 juta saham (25,56%), kini dinyatakan sebagai afiliasi pengendali perseroan, bukan non-afiliasi seperti tercatat sebelumnya.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADMG",
   "GJTL",
   "afiliasi pengendali",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ADMG_E023A_fb475d17-81cc-45bc-985a-02ffe1044e41-20261229190349.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-rupsu-ptpp-29-desember-restrukturisasi-utang-hasil-30-des",
  "category": "Aksi Korporasi",
  "title": "RUPO-RUPSu PTPP 29 Desember: [Restrukturisasi] Utang, Hasil 30 Des",
  "deck": "PTPP gelar rapat pemegang obligasi dan sukuk di tengah restrukturisasi keuangan, menjelang jatuh tempo bunga dan bagi hasil Rp17 miliar pada 2 Januari 2027. Hasil rapat diumumkan 30 Desember.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPP",
   "restrukturisasi utang",
   "obligasi",
   "sukuk mudharabah"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_PTPP_E019_cfa57313-cc4d-45d6-be21-d1393a0b086c-20261229182539.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "divestasi-ppre-atas-51-saham-lma-tuntas-nilai-rp1-615-triliun",
  "category": "Aksi Korporasi",
  "title": "Divestasi PPRE atas 51% Saham LMA [Tuntas], Nilai Rp1,615 Triliun",
  "deck": "PPRE menjual seluruh 51% saham PT Lancarjaya Mandiri Abadi ke PT Lancarjaya Investama Abadi seharga Rp1,615 triliun untuk mengurangi tekanan utang bank dan leasing.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPRE",
   "divestasi",
   "transaksi material",
   "PT Lancarjaya Mandiri Abadi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_PPRE_E019_60e16aaa-153a-43ad-a256-bd32b6b1d738-20261229181231.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-lion-konversi-utang-spj-rp60-m-jadi-saham",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi LION: [Konversi] Utang SPJ Rp60 M Jadi Saham",
  "deck": "LION mengonversi Rp60 miliar piutang dari anak usaha SPJ menjadi saham, sisa Rp12,67 miliar dilunasi tunai pada 29 Desember 2026.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LION",
   "transaksi afiliasi",
   "SPJ",
   "konversi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_LION_E025A_42d442fb-d655-40ae-813f-8de031642aaf-20261229180051.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "soss-serangan-siber-ganggu-sistem-data-pelanggan-berisiko-bocor",
  "category": "Aksi Korporasi",
  "title": "SOSS: [Serangan Siber] Ganggu Sistem, Data Pelanggan Berisiko Bocor",
  "deck": "SOSS melaporkan serangan siber yang mengganggu sebagian sistem internal sejak 28 Desember 2026, dengan potensi keamanan data pelanggan ikut terganggu.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SOSS",
   "serangan siber",
   "keamanan data",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_SOSS_E019_25a679a4-49a1-4dd2-a207-f51ddb980557-20261229175823.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "eral-suntik-modal-rp89-9-miliar-ke-ebr-transaksi-afiliasi",
  "category": "Aksi Korporasi",
  "title": "ERAL Suntik Modal Rp89,9 Miliar ke EBR, Transaksi [Afiliasi]",
  "deck": "ERAL menyuntik modal Rp89,9 miliar ke anak usahanya, PT Era Busana Retailindo, pada 28 Desember 2026 untuk mempertahankan porsi kepemilikannya di perusahaan ritel fashion itu.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERAL",
   "transaksi afiliasi",
   "penyertaan modal",
   "Era Busana Retailindo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ERAL_E019_537b45b2-5905-427a-b4e3-5c0f23ffe8d9-20261229175131.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "eral-suntik-modal-rp99-9-miliar-ke-egi-transaksi-afiliasi",
  "category": "Aksi Korporasi",
  "title": "ERAL Suntik Modal Rp99,9 Miliar ke EGI, [Transaksi] Afiliasi",
  "deck": "ERAL menambah penyertaan modal Rp99,9 miliar ke anak usaha PT Era Gaya Indonesia agar porsi kepemilikannya tetap terjaga, dibiayai dari kas internal.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERAL",
   "transaksi afiliasi",
   "EGI",
   "penyertaan modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ERAL_E019_4cac193d-1935-4a4f-b390-3c8577b28e24-20261229175107.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "akuisisi-aspi-rp35-miliar-gmp-ambil-alih-51-18-saham",
  "category": "Aksi Korporasi",
  "title": "Akuisisi ASPI Rp35 Miliar: GMP Ambil Alih [51,18%] Saham",
  "deck": "PT GMP Group Investama membeli seluruh 349,99 juta saham ASPI milik PT Andalan Sakti Inti seharga Rp100 per saham lewat crossing di Pasar Negosiasi BEI, 29 Desember 2026.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASPI",
   "akuisisi",
   "pengambilalihan",
   "tender offer"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ASPI_E019_fad90457-4c33-4be6-b847-5450a85a3e1b-20261229174554.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "itmg-ibp-jual-plts-rp33-6-miliar-ke-tcm-transaksi-afiliasi",
  "category": "Aksi Korporasi",
  "title": "ITMG: IBP Jual PLTS Rp33,6 Miliar ke TCM [Transaksi Afiliasi]",
  "deck": "Anak usaha ITMG, ITM Bhinneka Power, menjual pembangkit surya 2,2 MWp senilai Rp33,6 miliar ke sesama anak usaha, Trubaindo Coal Mining.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ITMG",
   "transaksi afiliasi",
   "anak usaha",
   "energi terbarukan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ITMG_E025A_6bc8db85-1743-4976-9dc4-af0b2f9cac27-20261229173044.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "spin-off-syariah-asrm-ojk-beri-izin-usaha-ke-pas-28-des",
  "category": "Aksi Korporasi",
  "title": "[Spin-off] Syariah ASRM: OJK Beri Izin Usaha ke PAS, 28 Des",
  "deck": "OJK menerbitkan izin usaha asuransi umum syariah untuk PT Asuransi Ramayana Syariah, hasil pemisahan unit syariah ASRM, efektif 28 Desember 2026.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASRM",
   "OJK",
   "asuransi syariah",
   "spin-off"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ASRM_E019_53f23883-62ef-4493-94a6-b6b0bd15eb61-20261229172948.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dewa-teken-non-cash-loan-rp237-2-miliar-untuk-proyek-bukit-asam",
  "category": "Aksi Korporasi",
  "title": "DEWA Teken [Non-Cash Loan] Rp237,2 Miliar untuk Proyek Bukit Asam",
  "deck": "Darma Henwa (DEWA) menambah fasilitas jaminan bank senilai Rp237,2 miliar untuk menjamin proyek bersama PT Bukit Asam Tbk, diteken 29 Desember 2026 dengan BCA dan Bank Mandiri.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DEWA",
   "Darma Henwa",
   "kredit sindikasi",
   "Bukit Asam"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_DEWA_E019_e834b274-3ba8-4590-866a-b46e72dc1ea5-20261229172713.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-pantau-kenaikan-harga-cabai-di-medan-jelang-tahun-baru",
  "category": "Bisnis",
  "title": "KPPU [Pantau] Kenaikan Harga Cabai di Medan Jelang Tahun Baru",
  "deck": "KPPU Medan ikut menelusuri penyebab kenaikan harga cabai jelang pergantian tahun, dari faktor panen dan distribusi hingga dugaan sebagian pedagang menaikkan harga.",
  "date": "29 Desember 2026",
  "image": "assets/img/kppu-pantau-kenaikan-harga-cabai-di-medan-jelang-tahun-baru.jpg",
  "imageV": "my8jtn7z",
  "tags": [
   "KPPU",
   "Harga Cabai",
   "TPID Medan",
   "Persaingan Usaha"
  ],
  "kreditFoto": "Komisi Pengawas Persaingan Usaha",
  "sourceUrl": "https://kppu.go.id/berita/kppu-cermati-kenaikan-harga-cabai-dalam-rakor-tpid-kota-medan",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "jelang-tahun-baru-bawang-murah-tapi-cabai-masih-mahal",
  "category": "Makroekonomi",
  "title": "Jelang Tahun Baru, Bawang Murah tapi Cabai Masih [Mahal]",
  "deck": "Pengecekan Mendag dan Menko Pangan di Pasar Induk Kramat Jati menunjukkan stok bapok jelang Tahun Baru 2027 cukup, harga bawang bahkan di bawah acuan, sementara cabai masih mahal akibat cuaca.",
  "date": "29 Desember 2026",
  "image": "assets/img/jelang-tahun-baru-bawang-murah-tapi-cabai-masih-mahal.jpg",
  "imageV": "my8jtwxp",
  "tags": [
   "bahan pokok",
   "harga cabai",
   "harga bawang",
   "Kemendag"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/pasokan-bapok-jelang-tahun-baru-tercukupi-harga-terkendali",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "mtsm-akui-salah-unggah-calk-revisi-lk-30-juni-2026-berjalan",
  "category": "Aksi Korporasi",
  "title": "MTSM Akui Salah Unggah CALK: [Revisi] LK 30 Juni 2026 Berjalan",
  "deck": "Metro Realty (MTSM) mengakui kesalahan unggah catatan laporan keuangan pada LK 30 Juni 2026 dan minta waktu 30 hari untuk sejumlah koreksi data ke Bursa.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MTSM",
   "Metro Realty",
   "Laporan Keuangan",
   "Suspensi Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_MTSM_E023A_02f7a0b9-c192-4bec-853c-3138bab6de7a-20261229170332.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cdia-gandeng-pam-jaya-groundbreaking-ipa-condet-semanan-1-200-lps",
  "category": "Aksi Korporasi",
  "title": "CDIA Gandeng PAM JAYA [Groundbreaking] IPA Condet-Semanan 1.200 lps",
  "deck": "Konsorsium CTK-KTI milik CDIA mulai groundbreaking revitalisasi IPA Condet dan pembangunan IPA Semanan bersama PAM JAYA, total kapasitas 1.200 liter per detik.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CDIA",
   "infrastruktur air",
   "PAM JAYA",
   "Jakarta"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_CDIA_E019_4e038276-59cd-4213-aaaa-e8c8c9b56d2a-20261229165759.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "yupi-jelaskan-ke-bursa-pinjaman-rp800-m-dipakai-bayar-dividen",
  "category": "Aksi Korporasi",
  "title": "YUPI Jelaskan ke Bursa: [Pinjaman] Rp800 M Dipakai Bayar Dividen",
  "deck": "YUPI akui pinjaman sindikasi Rp800 miliar dipakai bayar dividen, bukan modal kerja seperti janji di prospektus, sembari mengoreksi tiga angka salah di laporan penggunaan dana IPO.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "YUPI",
   "dividen",
   "pinjaman sindikasi",
   "laporan penggunaan dana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_YUPI_E023A_feadf1c6-834c-42c0-9557-5bcf62235811-20261229164159.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pengurangan-modal-goto-musnahkan-32-19-miliar-saham-treasuri",
  "category": "Aksi Korporasi",
  "title": "Pengurangan Modal GOTO: [Musnahkan] 32,19 Miliar Saham Treasuri",
  "deck": "GoTo menarik dan membatalkan 32,19 miliar saham treasuri, efektif 29 Desember 2026, memangkas total saham tercatat di bursa 2,70%.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GOTO",
   "pengurangan modal",
   "saham treasuri",
   "GoTo Gojek Tokopedia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_GOTO_E019_ff6eb02a-0ee4-46b6-bae9-2218f22cb90c-20261229163324.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-oils-ambil-alih-lahan-gudang-rp16-15-miliar",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi OILS: [Ambil Alih] Lahan-Gudang Rp16,15 Miliar",
  "deck": "OILS mengambil alih sewa lahan 14.150 m2 dan membeli gudang 8.016 m2 dari afiliasinya PT Mandalindo Tata Perkasa senilai total Rp16,15 miliar, dinyatakan wajar oleh penilai independen.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OILS",
   "transaksi afiliasi",
   "Mojokerto",
   "properti"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_OILS_E025A_6faf461e-a2f9-49ec-8802-97704dfd0ebd-20261229163232.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "trst-ubah-mata-uang-fungsional-ke-rupiah-mulai-29-desember-2026",
  "category": "Aksi Korporasi",
  "title": "TRST [Ubah] Mata Uang Fungsional ke Rupiah Mulai 29 Desember 2026",
  "deck": "Trias Sentosa (TRST) mengganti mata uang fungsional laporan keuangannya dari dolar AS menjadi rupiah, efektif 29 Desember 2026.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRST",
   "Trias Sentosa",
   "mata uang fungsional",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_TRST_E019_d9f6a6d5-eaac-4863-9df3-703d12e3d9a4-20261229163003.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "coin-ubah-target-waktu-dana-ipo-molor-ke-2027",
  "category": "Aksi Korporasi",
  "title": "COIN Ubah Target Waktu Dana IPO, Molor ke [2027]",
  "deck": "Indokripto Koin Semesta mengubah target realisasi dana IPO untuk modal kerja CFX dan ICC menjadi selambat-lambatnya tahun 2027, tanpa mengubah jumlah atau tujuan dana.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "COIN",
   "IPO",
   "POJK 40/2025",
   "Aset Kripto"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_COIN_E019_84033ddd-97fb-4ab5-ae73-995730214b01-20261229162433.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "humi-tambah-kapal-tanker-sinar-busan-target-armada-61-unit-2026",
  "category": "Aksi Korporasi",
  "title": "HUMI [Tambah] Kapal Tanker Sinar Busan, Target Armada 61 Unit 2026",
  "deck": "HUMI menambah kapal oil & chemical tanker Sinar Busan lewat anak usaha MATRANS, membawa target armada ke 61 unit akhir 2026, naik 15,1 persen dari 53 unit di 2025.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HUMI",
   "pelayaran",
   "ekspansi armada",
   "tanker"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_HUMI_E019_aada87ee-4b98-49b8-bb60-5e15be66bcd4-20261229161011.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "humi-beli-kapal-tanker-rp129-6-miliar-sinar-busan-untuk-matrans",
  "category": "Aksi Korporasi",
  "title": "HUMI Beli Kapal Tanker Rp129,6 Miliar: [Sinar Busan] untuk MATRANS",
  "deck": "HUMI lewat anak usaha MATRANS membeli kapal tanker Sinar Busan senilai Rp129,6 miliar dari PT Samudera Shipping Indonesia, dibiayai pinjaman bank dan kas internal.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HUMI",
   "pembelian kapal",
   "ekspansi armada",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_HUMI_E019_bf0fedd6-dbf3-41bb-b5b9-da9f911c3523-20261229160938.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-peha-4-februari-2027-dps-tutup-12-januari",
  "category": "Aksi Korporasi",
  "title": "RUPSLB PEHA 4 Februari 2027: [DPS] Tutup 12 Januari",
  "deck": "Phapros menjadwalkan RUPSLB pada 4 Februari 2027 di Jakarta; pemegang saham yang berhak hadir ditentukan dari catatan kepemilikan per 12 Januari 2027.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PEHA",
   "RUPSLB",
   "Phapros",
   "jadwal RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_PEHA_E001_d8a98985-bfb7-448a-a3b5-0014bf7a92a0-20261229160934.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-fasw-berlanjut-free-float-malah-turun-ke-0-17",
  "category": "Aksi Korporasi",
  "title": "[Suspensi] FASW Berlanjut, Free Float Malah Turun ke 0,17%",
  "deck": "Right issue FASW gagal tarik minat investor publik, free float turun dari 0,22% jadi 0,17%; perusahaan incar naik ke 5% pada 2027.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FASW",
   "suspensi saham",
   "free float",
   "right issue"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_FASW_E019_ebdbbd00-5052-4618-90ae-e3ac626c2988-20261229153924.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mesop-ssia-nihil-opsi-dikonversi-harga-di-bawah-strike",
  "category": "Aksi Korporasi",
  "title": "MESOP SSIA: [Nihil] Opsi Dikonversi, Harga di Bawah Strike",
  "deck": "SSIA melaporkan nihil eksekusi opsi saham karyawan dan manajemen pada periode 1 November-11 Desember 2026, karena harga saham di bursa di bawah harga pelaksanaan opsi.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SSIA",
   "MESOP",
   "opsi saham",
   "Surya Semesta Internusa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_SSIA_E019_705093f4-65cd-4481-8d26-32213d1c3e5a-20261229153858.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ptpp-inbreng-dua-hotel-ke-hin-rp546-5-miliar-afiliasi-wajar",
  "category": "Aksi Korporasi",
  "title": "PTPP Inbreng Dua Hotel ke HIN Rp546,5 Miliar: [Afiliasi] Wajar",
  "deck": "PTPP mengalihkan Hotel Prime Park Jakarta dan Lombok senilai Rp546,49 miliar ke PT Hotel Indonesia Natour melalui setoran aset, lalu sahamnya dibeli InJourney paling lambat 31 Desember 2026.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPP",
   "HIN",
   "InJourney",
   "Transaksi Afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_PTPP_E025A_651519f8-573e-414e-8814-9d919d468ce1-20261229153657.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wico-jawab-bursa-kas-anjlok-75-7-utang-usaha-naik-197",
  "category": "Aksi Korporasi",
  "title": "WICO Jawab Bursa: Kas [Anjlok] 75,7%, Utang Usaha Naik 197%",
  "deck": "Wicaksana Overseas International (WICO) menjelaskan ke Bursa penurunan kas, lonjakan piutang dan utang usaha, serta pembayaran pinjaman ke pemegang saham DKSH Holding AG.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WICO",
   "likuiditas",
   "utang usaha",
   "DKSH Holding AG"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_WICO_E023A_320a45d4-7f2c-48d9-affc-4c417b269d5b-20261229152936.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "meri-jawab-bursa-rugi-bersih-bayangi-kas-rp44-42-miliar",
  "category": "Aksi Korporasi",
  "title": "MERI Jawab Bursa: [Rugi Bersih] Bayangi Kas Rp44,42 Miliar",
  "deck": "MERI menjelaskan ke BEI bahwa beban yang naik lebih cepat dari pendapatan membuat perseroan rugi bersih, sementara utang ke yayasan terkait pendiri melonjak ke Rp818,76 juta.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MERI",
   "rugi bersih",
   "dana IPO",
   "pihak berelasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_MERI_E023A_c2ee6519-12de-4961-885e-072f047608f5-20261229151344.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-toba-pinjaman-internal-sbth-sbti-s-62-5-juta",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi TOBA: [Pinjaman] Internal SBTH-SBTI S$62,5 Juta",
  "deck": "TOBA umumkan pinjaman internal hingga S$62,5 juta dari anak usaha SBTH ke SBTI, keduanya dikendalikan penuh oleh TOBA sehingga tidak perlu persetujuan RUPS.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "transaksi afiliasi",
   "transaksi material",
   "pinjaman intra grup"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_TOBA_E019_4cd47213-2ec6-447d-b92a-7e4404aed960-20261229150640.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mktr-konversi-piutang-jadi-saham-mhl-kepemilikan-naik-ke-99-96",
  "category": "Aksi Korporasi",
  "title": "MKTR [Konversi] Piutang Jadi Saham MHL, Kepemilikan Naik ke 99,96%",
  "deck": "MKTR mengonversi piutang Rp16,75 miliar ke anak usaha MHL menjadi 16.750 saham baru, menaikkan kepemilikannya di MHL dari 99,83% menjadi 99,96%.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MKTR",
   "MHL",
   "konversi piutang",
   "penyertaan modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_MKTR_E019_4fb8d58c-fc3d-4f36-a122-e69613c1d6e5-20261229144501.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "syarat-kredit-padat-karya-dilonggarkan-plafon-naik-jadi-rp2-m",
  "category": "Perbankan",
  "title": "Syarat Kredit Padat Karya [Dilonggarkan], Plafon Naik jadi Rp2 M",
  "deck": "Pemerintah merevisi aturan Kredit Industri Padat Karya, menurunkan syarat jumlah pekerja dan uang muka agar lebih banyak usaha kecil-menengah bisa mengakses pembiayaan hingga Rp10 miliar.",
  "date": "29 Desember 2026",
  "image": "assets/img/teller-bank.jpg",
  "tags": [
   "KIPK",
   "Industri Padat Karya",
   "Bank Indonesia",
   "Kredit UMKM"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7323/sinergi-kebijakan-pemerintah-dan-bank-indonesia-perkuat-pembiayaan-industri-padat-karya-untuk-dorong-penyerapan-tenaga-kerja",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "mcol-suntik-rp127-5-miliar-ke-jv-digital-diversifikasi-bisnis",
  "category": "Aksi Korporasi",
  "title": "MCOL Suntik Rp127,5 Miliar ke JV Digital: [Diversifikasi] Bisnis",
  "deck": "Anak usaha MCOL, MDI, menyuntik modal Rp127,5 miliar mendirikan JV bernama MPD di bisnis pengolahan data dan hosting, setara 60 persen saham MPD.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MCOL",
   "Prima Andalan Mandiri",
   "Transaksi Afiliasi",
   "Diversifikasi Bisnis"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_MCOL_E025A_224b732f-8c94-4d17-939c-c51b246312ac-20261229141329.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ayls-jawab-bursa-soal-volatilitas-saham-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "AYLS Jawab Bursa soal Volatilitas Saham: [Tak Ada] Info Material",
  "deck": "AYLS menegaskan tidak ada informasi material di balik pergerakan harga sahamnya, setelah Bursa meminta penjelasan atas volatilitas transaksi pada 23 Desember 2026.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AYLS",
   "volatilitas saham",
   "Bursa Efek Indonesia",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_AYLS_E023A_fe9decfb-b585-4b9b-9d37-1e8819590244-20261229122025.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sofn-11-desember-hafid-hadeli-resmi-jadi-presiden-komisaris",
  "category": "Aksi Korporasi",
  "title": "SOFN 11 Desember: Hafid Hadeli Resmi Jadi [Presiden Komisaris]",
  "deck": "Hafid Hadeli resmi menjabat Presiden Komisaris SOFN merangkap Komisaris Independen efektif 11 Desember 2026, menggantikan Keishi Iwamoto yang mundur.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SOFN",
   "Perubahan Pengurus",
   "Komisaris Independen",
   "Summit Oto Finance"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_SOFN_E036_b3db433e-05ca-4ff2-948f-750846a5e0ca-20261229105414.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mfmi-suspensi-berlanjut-free-float-masih-di-bawah-15",
  "category": "Aksi Korporasi",
  "title": "MFMI: [Suspensi] Berlanjut, Free Float Masih di Bawah 15%",
  "deck": "MFMI masih belum penuhi syarat free float minimum 15% yang diwajibkan BEI, dengan tenggat baru 31 Maret 2029.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MFMI",
   "suspensi saham",
   "free float",
   "Multifiling Mitra Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_MFMI_E019_382a9b80-67dc-49b6-840d-d01757418885-20261229105257.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-terstruktur-bq-atas-brpt-ammn-isat-listing-14-jan-2027",
  "category": "Aksi Korporasi",
  "title": "Waran Terstruktur BQ atas BRPT/AMMN/ISAT, [Listing] 14 Jan 2027",
  "deck": "BQ menerbitkan tiga seri waran terstruktur (call warrant) atas BRPT, AMMN, dan ISAT senilai 640 juta unit, tercatat di bursa mulai 14 Januari 2027.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BQ",
   "Waran Terstruktur",
   "BRPT, AMMN, ISAT"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_BQ_E021_a2dcb826-3cbb-412f-872e-07c8486bff0c-20261229095808.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "apia-akuisisi-saham-wika-di-bib-kepemilikan-jadi-65",
  "category": "Aksi Korporasi",
  "title": "APIA [Akuisisi] Saham WIKA di BIB, Kepemilikan Jadi 65%",
  "deck": "AP Indonesia (APIA) resmi mengambil alih 8,91% saham WIKA di PT Bandara Internasional Batam, menambah kepemilikannya menjadi 65% sejak 21 Desember 2026.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "APIA",
   "WIKA",
   "akuisisi saham",
   "Bandara Internasional Batam"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_APIA_E019_0d1c0d4e-f394-49a4-8779-5752f6d651c8-20261229092910.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ksix-transaksi-afiliasi-modal-pspu-naik-jadi-rp487-6-miliar",
  "category": "Aksi Korporasi",
  "title": "KSIX [Transaksi Afiliasi]: Modal PSPU Naik Jadi Rp487,6 Miliar",
  "deck": "PT Pancasatria Putraunggul, entitas asosiasi KSIX, menambah modal dasar dan disetor dari Rp452,6 miliar menjadi Rp487,6 miliar untuk pembebasan lahan di Bekasi; porsi kepemilikan KSIX tetap 40%.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KSIX",
   "Transaksi Afiliasi",
   "PT Pancasatria Putraunggul",
   "Penambahan Modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_KSIX_E019_f0e4e6af-9246-43a0-870d-495d6abf21bf-20261229092738.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ksix-transaksi-afiliasi-modal-ibm-naik-jadi-rp410-9-miliar",
  "category": "Aksi Korporasi",
  "title": "KSIX [Transaksi Afiliasi]: Modal IBM Naik Jadi Rp410,9 Miliar",
  "deck": "Modal ditempatkan dan disetor PT Intan Buana Mandiri, asosiasi KSIX, naik dari Rp380,9 miliar menjadi Rp410,9 miliar untuk mendanai proyek Harvest City.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KSIX",
   "transaksi afiliasi",
   "penambahan modal",
   "PT Intan Buana Mandiri"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_KSIX_E019_c0893fe6-3072-4500-9e85-51b6be4372ef-20261229092720.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-arma-28-desember-dividen-interim-rp67-13-miliar-disetujui",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ARMA 28 Desember: Dividen Interim Rp67,13 Miliar [Disetujui]",
  "deck": "Para pemegang saham ARMA menyetujui dividen interim tahun buku 2026 senilai Rp67,13 miliar lewat keputusan sirkuler pengganti RUPSLB pada 28 Desember 2026.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARMA",
   "dividen interim",
   "RUPSLB",
   "Berau Coal Energy"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ARMA_E019_28210b40-49b4-4584-a6ef-222e60af86b2-20261229084412.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-adhi-28-desember-direksi-komisaris-berganti-total",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ADHI 28 Desember: [Direksi-Komisaris] Berganti Total",
  "deck": "RUPSLB ADHI 28 Desember 2026 menyetujui pergantian penuh susunan direksi dan dewan komisaris perseroan.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "RUPSLB",
   "direksi",
   "komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_ADHI_E019_3300a3ee-d283-4046-a539-f66f2a2e617e-20261229081534.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-turun-jadi-rp2-424-000-per-gram",
  "category": "Bisnis",
  "title": "Harga Emas Antam [Turun] Jadi Rp2.424.000 per Gram",
  "deck": "Harga emas Antam turun Rp18.000 menjadi Rp2.424.000 per gram pada 29 Desember 2026, sementara harga beli kembali turun lebih dalam ke Rp2.148.000 per gram.",
  "date": "29 Desember 2026",
  "image": "assets/img/harga-emas-antam-turun-jadi-rp2-424-000-per-gram.jpg",
  "imageV": "my85rh21",
  "tags": [
   "emas antam",
   "harga emas",
   "harga emas hari ini",
   "akhir tahun"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485986-harga-emas-antam-hari-ini-29-desember-2026-rp2424000-per-gram-turun-jelang-akhir-tahun"
 },
 {
  "slug": "coin-akhiri-perjanjian-saham-dengan-mig-batal-investasi-baru",
  "category": "Aksi Korporasi",
  "title": "COIN Akhiri Perjanjian Saham dengan MIG: [Batal] Investasi Baru",
  "deck": "COIN dan MIG menandatangani kesepakatan pengakhiran pada 28 Desember 2026, membatalkan rencana COIN mengambil bagian saham baru yang akan diterbitkan MIG.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "COIN",
   "MIG",
   "Aksi Korporasi",
   "Keterbukaan Informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_COIN_E019_dd130ef0-e1ea-49f4-8278-a86d7257e348-20261229081144.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "gems-dirikan-anak-usaha-pelabuhan-kml-modal-rp5-miliar",
  "category": "Aksi Korporasi",
  "title": "GEMS Dirikan Anak Usaha Pelabuhan KML, [Modal] Rp5 Miliar",
  "deck": "GEMS mendirikan anak usaha baru PT Karya Maritim Lestari (KML) bergerak di jasa pelabuhan, dengan modal disetor Rp5 miliar.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GEMS",
   "Golden Energy Mines",
   "anak usaha",
   "pelabuhan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_GEMS_E019_88bfcb07-1efc-4c7a-ab66-6b09546c9ff7-20261229071159.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "merger-towr-kin-dnt-gabung-ke-protelindo-efektif-1-januari-2027",
  "category": "Aksi Korporasi",
  "title": "Merger TOWR: KIN-DNT Gabung ke Protelindo, [Efektif] 1 Januari 2027",
  "deck": "Protelindo menyerap dua anak usaha, KIN dan DNT, lewat penggabungan yang berlaku efektif 1 Januari 2027, tanpa mengubah struktur pengendalian TOWR.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOWR",
   "Protelindo",
   "Merger",
   "Penggabungan Usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_TOWR_E019_0af2e0e1-89c0-4151-9736-2895d8e65aae-20261229070233.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penggabungan-usaha-prtl-merger-kin-dnt-efektif-2027",
  "category": "Aksi Korporasi",
  "title": "Penggabungan Usaha PRTL: [Merger] KIN-DNT Efektif 2027",
  "deck": "PRTL menggabungkan dua anak usahanya, KIN dan DNT, ke dalam dirinya sendiri mulai 1 Januari 2027 sebagai bagian penyederhanaan struktur Grup SMN.",
  "date": "29 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PRTL",
   "merger",
   "SMN",
   "penggabungan usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261229_PRTL_E019_6ef95f77-abbb-4c9b-8f15-5e5b09222fd5-20261229070043.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "laba-timah-melonjak-584-antam-tertinggi-rp9-66-t",
  "category": "BUMN",
  "title": "Laba Timah [Melonjak] 584%, Antam Tertinggi Rp9,66 T",
  "deck": "Kinerja emiten tambang BUMN seperti Antam dan Timah menguat sepanjang sembilan bulan pertama 2026, ditopang kenaikan harga komoditas dan aktivitas produksi.",
  "date": "28 Desember 2026",
  "image": "assets/img/laba-timah-melonjak-584-antam-tertinggi-rp9-66-t.jpg",
  "imageV": "my7mhjpy",
  "tags": [
   "pertambangan",
   "antam",
   "timah",
   "bumn"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485958-kinerja-keuangan-emiten-tambang-nasional-menguat-profitabilitas-melonjak"
 },
 {
  "slug": "rupslb-meja-3-feb-2027-rights-issue-danai-akuisisi-tambang-rp1-2-t",
  "category": "Aksi Korporasi",
  "title": "RUPSLB MEJA 3 Feb 2027: [Right Issue] Beri SW 59% Saham MEJA",
  "deck": "Dokumen tambahan IDX ungkap SW bakal kuasai 59,07% saham MEJA pasca rights issue Rp1,34 triliun, meski Triple Berkah tetap pengendali.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEJA",
   "RUPSLB",
   "Right Issue",
   "Akuisisi Tambang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_MEJA_E019_aa118389-9d44-4074-93fe-08c644b894dd-20261228233902.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-meja-3-feb-2027-right-issue-rp1-34-t-untuk-akuisisi-tambang",
  "category": "Aksi Korporasi",
  "title": "RUPSLB MEJA 3 Feb 2027: [Right Issue] Rp1,34 T, SW Kuasai 59%",
  "deck": "Dokumen tambahan right issue MEJA mengungkap Subagio Wirjoatmodjo bakal menguasai 59,07% saham Perseroan, meski Triple Berkah Bersama tetap pengendali. RUPSLB 3 Februari 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEJA",
   "Right Issue",
   "RUPSLB",
   "Akuisisi Tambang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_MEJA_E0X1_62fb7ba8-6015-45a3-b852-20cad782edf9-20261228233834.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "konsumsi-avtur-naik-3-3-selama-libur-nataru",
  "category": "Energi",
  "title": "Konsumsi [Avtur] Naik 3,3% Selama Libur Nataru",
  "deck": "Pertamina Patra Niaga catat kenaikan konsumsi bensin dan avtur selama libur Natal, sementara konsumsi solar justru turun akibat pembatasan truk.",
  "date": "28 Desember 2026",
  "image": "assets/img/konsumsi-avtur-naik-3-3-selama-libur-nataru.jpg",
  "imageV": "my7mhk4x",
  "tags": [
   "pertamina",
   "bbm",
   "avtur",
   "nataru"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485955-pola-konsumsi-bbm-berubah-saat-nataru-pertamina-patra-niaga-pastikan-stok-aman"
 },
 {
  "slug": "csmi-jawab-bursa-going-concern-diakui-ekuitas-rp2-92-m",
  "category": "Aksi Korporasi",
  "title": "CSMI Jawab Bursa: [Going Concern] Diakui, Ekuitas Rp2,92 M",
  "deck": "PT Cipta Selera Murni Tbk mengakui ketidakpastian material atas kelangsungan usaha di tengah akumulasi kerugian Rp69,83 miliar dan ekuitas yang tersisa Rp2,92 miliar.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CSMI",
   "going concern",
   "pihak berelasi",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_CSMI_E023A_d485c436-d392-4abf-a639-aaa02edf58d9-20261228231258.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rsup-jayapura-diresmikan-disokong-listrik-2-18-mva",
  "category": "Energi",
  "title": "RSUP Jayapura Diresmikan, Disokong Listrik [2,18] MVA",
  "deck": "Presiden Prabowo Subianto meresmikan RSUP Jayapura, rumah sakit rujukan enam provinsi Papua dengan 250 tempat tidur dan pasokan listrik 2,18 MVA plus genset cadangan 6 MW.",
  "date": "28 Desember 2026",
  "image": "assets/img/rsup-jayapura-diresmikan-disokong-listrik-2-18-mva.jpg",
  "imageV": "my7h4ckm",
  "tags": [
   "RSUP Jayapura",
   "ESDM",
   "Listrik Papua",
   "Elektrifikasi"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/dampingi-presiden-resmikan-rsup-jayapura-bahlil-pastikan-listrik-andal-untuk-layanan-kesehatan-modern-papua",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "rupslb-mkap-3-februari-2027-jadwal-dps-11-januari-2027",
  "category": "Aksi Korporasi",
  "title": "RUPSLB MKAP 3 Februari 2027: [Jadwal] DPS 11 Januari 2027",
  "deck": "MKAP menjadwalkan RUPSLB pada 3 Februari 2027, dengan pemegang saham yang berhak hadir dicatat per 11 Januari 2027. Agenda rapat belum diungkap dalam pengumuman ini.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MKAP",
   "RUPSLB",
   "Jadwal RUPS",
   "Pemegang Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_MKAP_E001_36047892-a375-4e36-825c-6569470117ee-20261228223731.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "indy-pecah-pinjaman-icpl-us-300-juta-jadi-us-248-juta-us-52-juta",
  "category": "Aksi Korporasi",
  "title": "INDY Pecah Pinjaman ICPL US$300 Juta Jadi [US$248 Juta] & US$52 Juta",
  "deck": "Indika Energy memecah fasilitas pinjaman ke anak usaha ICPL senilai US$300 juta jadi dua perjanjian terpisah: US$248 juta untuk operasional dan US$52 juta untuk proyek tambang emas Awak Mas.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INDY",
   "transaksi afiliasi",
   "Indika Energy",
   "Awak Mas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_INDY_E019_3c4ff197-7f5d-4fea-b2ed-fef68b325eb8-20261228215118.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-wika-22-desember-restrukturisasi-sukuk-i-disetujui-82-3",
  "category": "Aksi Korporasi",
  "title": "RUPSU WIKA 22 Desember: [Restrukturisasi] Sukuk I Disetujui 82,3%",
  "deck": "Pemegang Sukuk Mudharabah I WIKA Tahap I menyetujui restrukturisasi atas gagal bayar bagi hasil dua periode, dengan jatuh tempo mundur ke 2036 dan bagi hasil dipangkas jadi 5 persen.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "sukuk",
   "restrukturisasi utang",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_WIKA_E019_4bc133f3-5bfb-4827-b429-a14054c557d0-20261228212545.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-wika-22-desember-restrukturisasi-obligasi-ii-disetujui-93-5",
  "category": "Aksi Korporasi",
  "title": "RUPO WIKA 22 Desember: [Restrukturisasi] Obligasi II Disetujui 93,5%",
  "deck": "Pemegang Obligasi Berkelanjutan II WIKA Tahap I 2021 setujui restrukturisasi Seri B dan C, jatuh tempo mundur ke 30 Desember 2036.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "RUPO",
   "Obligasi",
   "Restrukturisasi Utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_WIKA_E019_60527965-6cdc-4c9f-9884-21bc176139df-20261228212520.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-wika-22-desember-bunga-obligasi-ii-turun-ke-5",
  "category": "Aksi Korporasi",
  "title": "RUPO WIKA 22 Desember: [Bunga] Obligasi II Turun ke 5%",
  "deck": "RUPO Obligasi II WIKA Tahap II 2022 menyetujui bunga Seri A, B, C dipangkas jadi 5% dan jatuh tempo mundur ke 30 Desember 2036, menyusul gagal bayar bunga ke-18 dan ke-19.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "obligasi",
   "restrukturisasi utang",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_WIKA_E019_14682919-3129-4748-a57f-4f6ce1075d9a-20261228212425.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-krya-30-desember-rugi-rp85-95-miliar-di-2025",
  "category": "Aksi Korporasi",
  "title": "Public Expose KRYA 30 Desember: [Rugi] Rp85,95 Miliar di 2025",
  "deck": "KRYA menggelar Public Expose Tahunan pada 30 Desember 2026, memaparkan pendapatan 2025 yang anjlok 58 persen dan rugi bersih Rp85,95 miliar.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KRYA",
   "Public Expose",
   "Rugi Bersih",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_KRYA_E003_6d6548d0-6649-46d5-9592-9cc09aa3b690-20261228211211.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kkp-serahkan-40-kapal-ke-nelayan-aceh-korban-bencana",
  "category": "UMKM",
  "title": "KKP Serahkan [40] Kapal ke Nelayan Aceh Korban Bencana",
  "deck": "KKP menyerahkan 40 kapal kecil dan 400 alat tangkap ke nelayan Aceh Barat yang kehilangan sarana melaut akibat bencana akhir 2025.",
  "date": "28 Desember 2026",
  "image": "assets/img/kkp-serahkan-40-kapal-ke-nelayan-aceh-korban-bencana.jpg",
  "imageV": "my7brvl8",
  "tags": [
   "KKP",
   "nelayan Aceh",
   "bencana alam",
   "bantuan kapal"
  ],
  "kreditFoto": "Kementerian Kelautan dan Perikanan",
  "sourceUrl": "https://kkp.go.id/news/news-detail/kkp-uji-coba-40-kapal-untuk-pulihkan-aktivitas-nelayan-terdampak-bencana-di-aceh-O8YB.html",
  "sourceLabel": "Kementerian Kelautan dan Perikanan"
 },
 {
  "slug": "obligasi-kaii-tahap-i-2026-terbit-rp691-5-miliar-4-seri",
  "category": "Aksi Korporasi",
  "title": "Obligasi KAII Tahap I 2026 [Terbit] Rp691,5 Miliar 4 Seri",
  "deck": "Penerbitan Rp691,5 miliar obligasi KAII dalam 4 seri dengan bunga tetap 7,40-8,10 persen per tahun, bunga pertama dibayar 30 Maret 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KAII",
   "obligasi",
   "KAI",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_KAII_E019_79991f53-59a9-4465-b771-e298031320b4-20261228201704.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-toba-konversi-utang-kbt-rp97-m-jadi-saham-ekb",
  "category": "Aksi Korporasi",
  "title": "[Transaksi Afiliasi] TOBA: Konversi Utang KBT Rp97 M jadi Saham EKB",
  "deck": "KBT mengonversi utang Rp97 miliar jadi saham EKB dan suntik tunai Rp33,7 miliar, sementara RAB tetap jadi mitra dengan 39,9 persen saham EKB.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "transaksi afiliasi",
   "KBT",
   "EKB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_TOBA_E019_1d702585-0ba5-4172-af1c-8266059a03ae-20261228200350.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmthmetd-vico-28-desember-vins-terima-suntikan-rp9-95-miliar",
  "category": "Aksi Korporasi",
  "title": "[PMTHMETD] VICO 28 Desember: VINS Terima Suntikan Rp9,95 Miliar",
  "deck": "VICO menyuntik modal Rp9,95 miliar ke anak usaha asuransinya, VINS, melalui PMTHMETD Tahap II untuk memenuhi syarat ekuitas minimum OJK sebelum 31 Desember 2026.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VICO",
   "VINS",
   "PMTHMETD",
   "asuransi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_VICO_E019_a47a68fb-bbbe-4cfc-bf89-4db32080cfb3-20261228194400.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bnbr-jelaskan-pmthmetd-xiii-bakrie-power-setor-us-18-35-juta",
  "category": "Aksi Korporasi",
  "title": "BNBR Jelaskan [PMTHMETD] XIII: Bakrie Power Setor US$18,35 Juta",
  "deck": "BNBR menjelaskan ke Bursa bahwa PMTHMETD XIII akan mendanai setoran US$18,35 juta Bakrie Power ke konsorsium proyek sampah jadi listrik Surabaya, dilusi saham 9,09%, pengendali tak berubah.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BNBR",
   "PMTHMETD",
   "Waste-to-Energy",
   "Bakrie Power"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_BNBR_E023A_7942b81d-5bde-4a6e-9566-35385141ed98-20261228191549.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "delisting-mang-w-12-jan-2027-pelaksanaan-waran-berakhir",
  "category": "Aksi Korporasi",
  "title": "Delisting MANG-W 12 Jan 2027: [Pelaksanaan] Waran Berakhir",
  "deck": "BEI mengingatkan Waran Seri I MANG-W berhenti diperdagangkan mulai 12 Januari 2027, konversi ke saham MANG masih bisa dilakukan sampai tanggal yang sama.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MANG",
   "MANG-W",
   "delisting",
   "waran"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/Exchange/Peng-Batas Akhir Perdagangan MANG-W270111-No. Peng-00248BEI.POP12-2026.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-bbtn-rp10-3-m-kontrak-renovasi-4-kcp-digital",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi BBTN Rp10,3 M: [Kontrak] Renovasi 4 KCP Digital",
  "deck": "BTN teken kontrak Rp10,328 miliar dengan PT Binayasa Putrabatara, pihak terafiliasi lewat Dana Pensiun BTN, untuk renovasi pembukaan 4 KCP Digital baru di Jakarta.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBTN",
   "Transaksi Afiliasi",
   "Bank Tabungan Negara",
   "KCP Digital"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_BBTN_E025A_a0f194ec-91d6-4db2-9036-085fc78495db-20261228183453.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-isat-10-februari-2027-pemanggilan-resmi-12-januari",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ISAT 10 Februari 2027: [Pemanggilan] Resmi 12 Januari",
  "deck": "Indosat menjadwalkan RUPSLB pada 10 Februari 2027, pemanggilan resmi berisi agenda terbit 12 Januari 2027, batas usul agenda 5 Januari 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ISAT",
   "RUPSLB",
   "Indosat",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_ISAT_E001_9b6fcb2a-0e2a-4d92-9a3e-1b1561cbb144-20261228182518.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "psat-jawab-bursa-pendapatan-turun-10-kontrak-kideco-berakhir",
  "category": "Aksi Korporasi",
  "title": "PSAT Jawab Bursa: Pendapatan Turun 10%, Kontrak Kideco [Berakhir]",
  "deck": "PSAT menjelaskan ke BEI penurunan pendapatan 10% menjadi Rp712,96 miliar, kontrak dengan Kideco Jaya Agung yang berakhir, dan piutang Rp6,27 miliar milik Gunbuster Nickel yang kini berstatus PKPU.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PSAT",
   "Pancaran Samudera Transport",
   "Pelayaran",
   "Permintaan Penjelasan Bursa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_PSAT_E023A_7064221c-0946-4d5e-9a9e-e95435a170a7-20261228181106.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mapi-pui-restrukturisasi-internal-hak-suara-jadi-51",
  "category": "Aksi Korporasi",
  "title": "MAPI: SIPL [Jual] 520,87 Juta Saham, Hak Suara Jadi 28,09%",
  "deck": "SIPL melaporkan penjualan 520.866.800 saham MAPI lewat transaksi crossing pada 22 Desember 2026 seharga Rp900 per saham, menurunkan hak suaranya dari 31,23% jadi 28,09%. SIPL bukan pengendali.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MAPI",
   "SIPL",
   "CVC Capital Partners",
   "Kepemilikan Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_MAPI_E019_13490bd8-e622-4436-a503-ba51c1f10da1-20261228180325.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smmt-ke-bursa-piutang-berelasi-melonjak-660-jadi-us-22-25-juta",
  "category": "Aksi Korporasi",
  "title": "SMMT ke Bursa: [Piutang] Berelasi Melonjak 660% Jadi US$22,25 Juta",
  "deck": "SMMT menjelaskan ke Bursa bahwa piutang usaha ke pihak berelasi melonjak 660% jadi US$22,25 juta, sementara US$21 juta dari kenaikan kas ternyata terkunci di rekening bank.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMMT",
   "piutang usaha",
   "Bursa Efek Indonesia",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_SMMT_E023A_d18ddb8b-0997-4dfc-9a6f-485e7ecd044d-20261228175343.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-womf-22-desember-paulus-presiden-direktur-johan-direktur",
  "category": "Aksi Korporasi",
  "title": "Direktur WOMF Cincin Lisa Hadi [Mundur], Efektif 31 Maret 2027",
  "deck": "Direktur WOMF Cincin Lisa Hadi mengundurkan diri pada 31 Desember 2026, efektif 31 Maret 2027, menyusul RUPSLB 22 Desember yang mempromosikan Paulus Cholot Janala jadi Presiden Direktur.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WOMF",
   "direksi",
   "pengunduran diri direktur",
   "WOM Finance"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_WOMF_E019_59e9bf6c-502d-40aa-8722-5944f3eca017-20261228174824.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-womf-22-desember-presiden-direktur-tunggu-ojk",
  "category": "Aksi Korporasi",
  "title": "RUPSLB WOMF 22 Desember: Presiden Direktur Tunggu [OJK]",
  "deck": "RUPSLB 22 Desember menetapkan Paulus Cholot Janala jadi Presiden Direktur WOMF, namun efektifnya menunggu persetujuan OJK; Johan Halim resmi jadi direktur baru.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WOMF",
   "pergantian direksi",
   "RUPSLB",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_WOMF_E036_5133fd13-4483-4795-a7ec-e5bd10e73ace-20261228174644.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ekonomi-batam-tumbuh-7-97-kalahkan-rata-rata-nasional",
  "category": "Makroekonomi",
  "title": "Ekonomi Batam Tumbuh [7,97%], Kalahkan Rata-Rata Nasional",
  "deck": "Pertumbuhan ekonomi Batam mencapai 7,97 persen pada triwulan III 2026, melampaui rata-rata nasional 5,47 persen, seiring realisasi investasi Rp59,7 triliun dari target Rp70 triliun tahun ini.",
  "date": "28 Desember 2026",
  "image": "assets/img/sidang-dpr.jpg",
  "tags": [
   "Batam",
   "Investasi",
   "BP Batam",
   "Pertumbuhan Ekonomi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7322/pertumbuhan-ekonomi-batam-capai-797-pemerintah-dorong-optimalisasi-investasi-dan-sektor-strategis",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "rupslb-meja-3-feb-2027-dps-11-jan-agenda-right-issue-tambang",
  "category": "Aksi Korporasi",
  "title": "RUPSLB MEJA 3 Feb 2027: DPS 11 Jan, Agenda [Right Issue] Tambang",
  "deck": "Pemegang saham MEJA harus tercatat per 11 Januari 2027 untuk berhak hadir di RUPSLB 3 Februari yang membahas rencana rights issue hingga 4,7 miliar saham untuk akuisisi tambang batu bara.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEJA",
   "RUPSLB",
   "rights issue",
   "akuisisi tambang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_MEJA_E001_aefae82d-4ed9-4eca-a8e6-bf335d98c908-20261228173401.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-entitas-anak-smsm-bradke-setor-myr3-2-juta",
  "category": "Aksi Korporasi",
  "title": "Dividen Entitas Anak SMSM: [Bradke] Setor MYR3,2 Juta",
  "deck": "Selamat Sempurna (SMSM) menerima pendapatan dividen MYR3,2 juta dari entitas anaknya di Malaysia, Bradke Synergies Sdn. Bhd., pada 28 Desember 2026.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMSM",
   "Selamat Sempurna",
   "Dividen",
   "Entitas Anak"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_SMSM_E019_73f502f8-ebd5-4a92-b5a5-8a5a63ac5720-20261228171548.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "agrs-ganti-direksi-jang-ji-kyu-dirut-baru-martin-direktur-bisnis",
  "category": "Aksi Korporasi",
  "title": "AGRS Ganti Direksi: Jang Ji Kyu [Dirut] Baru, Martin Direktur Bisnis",
  "deck": "AGRS menunjuk Jang Ji Kyu sebagai Direktur Utama baru, menunggu persetujuan OJK, dan resmi melantik R. Martin Tandya Nugraha Setjadiningrat sebagai Direktur Bisnis efektif 28 Desember 2026.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AGRS",
   "Bank IBK Indonesia",
   "Direksi",
   "Perbankan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_AGRS_E019_040d3b2b-5055-4722-9d5f-e517a07a6211-20261228170740.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-arti-8-9-syarat-pemulihan-rampung-denda-tersisa",
  "category": "Aksi Korporasi",
  "title": "Suspensi ARTI: [8/9] Syarat Pemulihan Rampung, Denda Tersisa",
  "deck": "ARTI melaporkan delapan dari sembilan syarat pemulihan kondisi penyebab suspensi saham sudah 100 persen rampung, hanya pelunasan denda keterlambatan yang masih diupayakan hingga akhir Desember 2026.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARTI",
   "suspensi saham",
   "Ratu Prabu Energi",
   "pemulihan kondisi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_ARTI_E019_58f30507-56fb-4e26-bc02-fe3adf28f8a7-20261228163126.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-palm-seri-a-jatuh-tempo-26-desember-pelunasan-rp100-miliar",
  "category": "Aksi Korporasi",
  "title": "Obligasi PALM Seri A Jatuh Tempo 26 Desember: [Pelunasan] Rp100 Miliar",
  "deck": "Obligasi Berkelanjutan III Provident Investasi Bersama Tahap I 2025 Seri A senilai Rp100 miliar jatuh tempo dan dilunasi penuh 26 Desember 2026; BEI hentikan pencatatan mulai 28 Desember 2026.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PALM",
   "obligasi",
   "jatuh tempo",
   "Provident Investasi Bersama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_PALM_B012_567be658-e176-4d84-a898-1d12d936d4ae-20261228162716.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "asbi-rugi-imbas-dugaan-pidana-siapkan-rights-issue-2027",
  "category": "Aksi Korporasi",
  "title": "ASBI Rugi Imbas Dugaan Pidana, Siapkan [Rights Issue] 2027",
  "deck": "Hasil bersih ASBI sampai November 2026 masih negatif akibat dugaan tindak pidana yang tengah diaudit investigatif, perseroan siapkan rights issue pada 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASBI",
   "Asuransi Bintang",
   "rights issue",
   "restatement laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_ASBI_E019_5a5c30e6-bef0-44ba-9611-b48c2e300571-20261228162417.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dewi-negosiasi-pengambilalihan-oleh-solid-capital-target-q1-2027",
  "category": "Aksi Korporasi",
  "title": "DEWI: [Negosiasi] Pengambilalihan oleh Solid Capital, Target Q1 2027",
  "deck": "PT Solid Capital Indonesia menegosiasikan pengambilalihan saham DEWI dari Aditiya Fajar Junus, Henry Saputra, dan Ferry Saputra, ditargetkan rampung kuartal I 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DEWI",
   "akuisisi",
   "pengambilalihan",
   "tender offer"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_DEWI_E019_118d3dd5-3f8d-47c5-8fcb-9bbbe53ae551-20261228161525.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemulihan-suspensi-adcp-pinjaman-rp173-m-dari-adhi-karya",
  "category": "Aksi Korporasi",
  "title": "Pemulihan Suspensi ADCP: [Pinjaman] Rp173 M dari Adhi Karya",
  "deck": "ADCP lapor progres pemulihan penyebab suspensi ke BEI: pinjaman pemegang saham Rp173 miliar dari Adhi Karya rampung, tapi permohonan keringanan janji keuangan ke kreditur dan pemegang obligasi masih dibahas.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADCP",
   "suspensi saham",
   "Adhi Karya",
   "obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_ADCP_E019_a1049100-d7a6-4c65-8170-628002b6ad9f-20261228155419.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jawaban-bursa-baik-emas-rp2-38-m-margin-gerai-tertekan",
  "category": "Aksi Korporasi",
  "title": "Jawaban Bursa BAIK: [Emas] Rp2,38 M, Margin Gerai Tertekan",
  "deck": "BAIK menjawab permintaan penjelasan BEI soal turunnya persediaan dan segmen gerai, kenaikan beban gaji 25%, serta pembelian emas batangan Rp2,38 miliar untuk manajemen kas.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BAIK",
   "Permintaan Penjelasan Bursa",
   "Laporan Keuangan",
   "Geprek Kak Rose"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_BAIK_E023A_410f8fda-0fe9-4cda-8abf-e4995f2c4a54-20261228152723.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-bssb-22-desember-plt-dirut-baru-direktur-dicopot",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BSSB 22 Desember: [Plt. Dirut] Baru, Direktur Dicopot",
  "deck": "RUPSLB BSSB menunjuk Iswadi Ayub sebagai Plt Direktur Utama efektif 29 Desember 2026, menggantikan H. Yulis Suandi, sekaligus mencopot Dirhamsyah Kadir dari kursi direktur.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BSSB",
   "Bank Sulselbar",
   "RUPSLB",
   "Pergantian Direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_BSSB_E036_88f69313-ac5e-4b84-8e31-073bbfbb7886-20261228151824.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-tira-jadwal-rapat-digelar-3-februari-2027",
  "category": "Aksi Korporasi",
  "title": "RUPSLB TIRA: [Jadwal] Rapat Digelar 3 Februari 2027",
  "deck": "Tira Austenite menjadwalkan RUPSLB pada 3 Februari 2027, dengan tanggal pencatatan pemegang saham 11 Januari dan pemanggilan resmi 12 Januari 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TIRA",
   "RUPSLB",
   "Tira Austenite",
   "jadwal RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_TIRA_E001_2a5d86a4-eb2b-4ce6-8cbe-5740bf592a21-20261228151216.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mglv-direktur-ma-da-mundur-rupslb-persetujuan-16-feb",
  "category": "Aksi Korporasi",
  "title": "MGLV: Direktur Ma Da Mundur, RUPSLB [Persetujuan] 16 Feb",
  "deck": "Direktur Ma Da mengundurkan diri sejak 28 Desember 2026 karena alasan pribadi; RUPSLB untuk menyetujui pengunduran ini dijadwalkan 16 Februari 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MGLV",
   "Direksi",
   "RUPSLB",
   "Pengunduran Diri"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_MGLV_E019_88d6c808-3e6e-49f1-8771-3ab363d92e1f-20261228151134.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tapg-dirikan-anak-usaha-nja-masuk-bisnis-kelapa-lewat-aan",
  "category": "Aksi Korporasi",
  "title": "TAPG Dirikan Anak Usaha NJA, Masuk [Bisnis Kelapa] Lewat AAN",
  "deck": "TAPG mendirikan badan hukum PT Nucifera Jaya Abadi lewat anak usahanya, PT Amerta Agro Nusantara, untuk masuk ke bisnis perkebunan kelapa dan perdagangan besar.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TAPG",
   "anak usaha",
   "ekspansi bisnis",
   "perkebunan kelapa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_TAPG_E019_440b5917-d5b7-4590-bd90-8c1bdc406c8f-20261228150931.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "koin-ungkap-rencana-pemulihan-suspensi-efek-ekuitas-negatif",
  "category": "Aksi Korporasi",
  "title": "KOIN Ungkap [Rencana Pemulihan] Suspensi Efek, Ekuitas Negatif",
  "deck": "Kokoh Inti Arebama (KOIN) memaparkan rencana pemulihan tiga tahap 2026-2028 untuk mengatasi ekuitas negatif yang membuat sahamnya disuspensi sejak 1 Juli 2026.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KOIN",
   "Suspensi Efek",
   "Ekuitas Negatif",
   "Papan Pemantauan Khusus"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_KOIN_E019_a985c405-8a16-4cf2-a695-b1ee5b88cb47-20261228150459.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-kias-free-float-5-97-opsi-pemulihan-dipilih-2027",
  "category": "Aksi Korporasi",
  "title": "Suspensi KIAS: [Free Float] 5,97%, Opsi Pemulihan Dipilih 2027",
  "deck": "Free float KIAS stagnan di 5,97%, di bawah syarat 7,5%, sejak akhir November 2026. Opsi pemulihan ditargetkan terpilih semester II 2026, dilaksanakan semester I 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KIAS",
   "suspensi saham",
   "free float",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_KIAS_E019_147dfab1-c1ec-4b24-88a3-7fe945e719e8-20261228144739.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "laporan-keuangan-jmas-kuartal-iii-2026-laba-turun-86-persen",
  "category": "Aksi Korporasi",
  "title": "Laporan Keuangan JMAS Kuartal III 2026: Laba [Turun] 86 Persen",
  "deck": "Laba bersih JMAS turun 86 persen jadi Rp763,55 juta pada sembilan bulan 2026, dari Rp5,39 miliar setahun sebelumnya, seiring pendapatan yang juga susut.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JMAS",
   "laporan keuangan",
   "asuransi syariah",
   "laba bersih"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_JMAS_E019_1ec4743a-c19f-44f3-806a-bba72363d39c-20261228144614.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-kaltim-proses-kemitraan-grab-dan-maxim-dengan-pengemudi",
  "category": "Bisnis",
  "title": "KPPU Kaltim Proses Kemitraan [Grab] dan Maxim dengan Pengemudi",
  "deck": "KPPU Wilayah V Samarinda menangani 12 perkara sepanjang 2026, dua di antaranya dugaan pelanggaran kemitraan Grab dan Maxim dengan mitra pengemudi roda empat di Kalimantan Timur.",
  "date": "28 Desember 2026",
  "image": "assets/img/warung-makan.jpg",
  "tags": [
   "KPPU",
   "Grab",
   "Maxim",
   "Kalimantan Timur"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-samarinda-tangani-12-perkara-dan-laksanakan-46-kegiatan-advokasi-sepanjang-2026",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "public-expose-tron-31-des-pendapatan-rp68-m-vs-target-rp287-9-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose TRON 31 Des: [Pendapatan] Rp68 M vs Target Rp287,9 M",
  "deck": "Materi public expose TRON menyebut pendapatan Januari-September 2026 baru Rp68,0 miliar dari target setahun Rp287,9 miliar, sambil menjajaki kemitraan swap baterai dengan Aulton dan VKTR.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRON",
   "public expose",
   "swap baterai",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_TRON_E003_d23bb38c-65c1-4a63-b831-46e95630baa4-20261228142415.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-ades-16-desember-stock-split-1-10-dan-komisaris-baru",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ADES 16 Desember: [Stock Split] 1:10 dan Komisaris Baru",
  "deck": "RUPSLB ADES menyetujui stock split rasio 1:10 dan pergantian Presiden Komisaris menjadi Julianto, efektif 16 Desember 2026.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADES",
   "stock split",
   "RUPSLB",
   "komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_ADES_E036_5d5f3fa2-a062-4aeb-b289-d1bd4473dce6-20261228141820.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pjbl-pgeo-45-mw-pln-pge-teken-kontrak-cod-desember-2028",
  "category": "Aksi Korporasi",
  "title": "[PJBL] PGEO 45 MW: PLN-PGE Teken Kontrak, COD Desember 2028",
  "deck": "PGE dan PLN menandatangani perjanjian jual beli listrik untuk tambahan 45 MW panas bumi dari Ulubelu dan Lahendong, beroperasi komersial ditargetkan Desember 2028.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PGEO",
   "PJBL",
   "PLN",
   "panas bumi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_PGEO_E019_71a88981-3c6d-4ad7-9e95-f8cc5994a15c-20261228135431.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tbms-tanggapi-permintaan-bursa-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "TBMS Tanggapi Permintaan Bursa: [Tak Ada Info Material]",
  "deck": "TBMS menyatakan tidak ada informasi material maupun rencana aksi korporasi yang mendasari volatilitas harga sahamnya, menjawab surat Bursa Efek Indonesia tanggal 22 Desember 2026.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TBMS",
   "volatilitas saham",
   "keterbukaan informasi",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_TBMS_E023A_ecd46cbb-484d-4ca7-8253-b225b594d4a3-20261228131027.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-bold01b-jatuh-tempo-perpanjangan-pokok-diajukan-ke-rupo",
  "category": "Aksi Korporasi",
  "title": "Obligasi BOLD01B Jatuh Tempo: [Perpanjangan] Pokok Diajukan ke RUPO",
  "deck": "Pokok Obligasi BOLD01B senilai Rp200,57 miliar jatuh tempo 28 Desember 2026, tapi BUMA mengajukan perpanjangan setahun ke 2027 lewat RUPO 9 Desember.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "obligasi",
   "BUMA",
   "RUPO"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_BOLD_B012_e34bee64-2dc8-4271-b086-ef4d5bf046a0-20261228115938.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-jawab-kritik-ekonomi-klaim-tumbuh-5-47-persen",
  "category": "Makroekonomi",
  "title": "Pemerintah Jawab Kritik Ekonomi, Klaim Tumbuh [5,47] Persen",
  "deck": "Kemenko Perekonomian merilis data pertumbuhan, inflasi, ketenagakerjaan, dan kemiskinan untuk merespons kritik publik soal kondisi ekonomi sepanjang 2026.",
  "date": "28 Desember 2026",
  "image": "assets/img/pelabuhan-kontainer.jpg",
  "tags": [
   "Pertumbuhan Ekonomi",
   "Ketenagakerjaan",
   "Kemiskinan",
   "Investasi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7321/optimisme-dan-kolaborasi-sebagai-bangsa-menuju-pertumbuhan-bersama-dan-pemerataan-kesejahteraan-indonesia",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "cdia-gandeng-denera-garap-psel-serang-raya-1-161-ton-hari",
  "category": "Aksi Korporasi",
  "title": "CDIA Gandeng Denera [Garap] PSEL Serang Raya 1.161 Ton/Hari",
  "deck": "Chandra Waste Energy, anak usaha CDIA, bermitra dengan Denera dan konsorsium BGE membangun fasilitas pengolahan sampah jadi listrik di Serang Raya berkapasitas 1.161 ton per hari, mulai 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CDIA",
   "PSEL",
   "Chandra Asri Group",
   "Danantara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_CDIA_E019_57c8708e-449f-40d7-8549-1acdce49ad67-20261228092222.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fmii-rp34-miliar-transaksi-afiliasi-setor-modal-ke-anak-usaha-iswp",
  "category": "Aksi Korporasi",
  "title": "FMII Rp34 Miliar [Transaksi Afiliasi]: Setor Modal ke Anak Usaha ISWP",
  "deck": "Fortune Mate Indonesia (FMII) menambah penyertaan modal Rp34 miliar ke anak usahanya, PT Indosuryo Wahyupahala, lewat konversi obligasi wajib konversi menjadi 34.000 saham baru.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FMII",
   "transaksi afiliasi",
   "penyertaan modal",
   "ISWP"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_FMII_E025A_abfd939c-84fd-4aff-a129-8b4cb726bf27-20261228091009.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smbr-rahmat-hidayat-nonaktif-dirut-rangkap-plt-direktur-keuangan",
  "category": "Aksi Korporasi",
  "title": "SMBR: Rahmat Hidayat Nonaktif, Dirut Rangkap [Plt] Direktur Keuangan",
  "deck": "Rahmat Hidayat nonaktif sebagai Direktur Keuangan dan SDM SMBR sejak 22 Desember 2026, pindah ke anak usaha SIG. Dirut Suherman Yahya merangkap jadi Plt sampai ada pejabat definitif.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMBR",
   "Semen Baturaja",
   "Direktur Keuangan",
   "Plt"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_SMBR_E019_878cc68f-57a7-4d23-aedf-cd747a8c5e98-20261228085632.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cass-suntik-casc-rp68-6-m-konversi-utang-jadi-saham",
  "category": "Aksi Korporasi",
  "title": "CASS Suntik CASC Rp68,6 M, [Konversi Utang] Jadi Saham",
  "deck": "CASS menambah modal anak usahanya, CASC, senilai Rp68,6 miliar lewat setoran tunai dan konversi utang per 24 Desember 2026, kepemilikan CASS di CASC naik jadi 99,999996 persen.",
  "date": "27 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CASS",
   "CASC",
   "konversi utang jadi saham",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261227_CASS_E019_0e016346-08d2-4f8e-b6a4-ad6c4deed118-20261227204130.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "emas-antam-stabil-buyback-tetap-rp2-17-juta",
  "category": "Bisnis",
  "title": "Emas Antam [Stabil], Buyback Tetap Rp2,17 Juta",
  "deck": "Harga emas Antam bertahan di Rp2.442.000 per gram, sementara harga beli kembali Rp2.172.000, terpaut Rp270.000 akibat spread dan pajak transaksi.",
  "date": "27 Desember 2026",
  "image": "assets/img/emas-antam-stabil-buyback-tetap-rp2-17-juta.jpg",
  "imageV": "my54wght",
  "tags": [
   "emas antam",
   "harga emas",
   "buyback emas",
   "logam mulia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485749-in-this-economy-harga-jual-kembali-emas-antam-hanya-rp21-jutaan-per-gram"
 },
 {
  "slug": "ekonom-rupiah-berpeluang-pulih-bertahap-pada-2027",
  "category": "Moneter",
  "title": "Ekonom: Rupiah Berpeluang [Pulih] Bertahap pada 2027",
  "deck": "INDEF memperkirakan rupiah dan pasar keuangan RI membaik bertahap pada 2027, ditopang arus modal asing ke surat utang negara, meski ancaman downgrade status pasar oleh MSCI masih membayangi.",
  "date": "27 Desember 2026",
  "image": "assets/img/ekonom-rupiah-berpeluang-pulih-bertahap-pada-2027.jpg",
  "imageV": "my52a37c",
  "tags": [
   "rupiah",
   "suku bunga",
   "pasar modal",
   "arus modal asing"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485736-ekonom-rupiah-berpeluang-pulih-bertahap-2027"
 },
 {
  "slug": "ptk-luncurkan-aplikasi-transkoport-untuk-layanan-pelabuhan",
  "category": "BUMN",
  "title": "PTK Luncurkan Aplikasi [TRANSKOPORT] untuk Layanan Pelabuhan",
  "deck": "PT Pertamina Trans Kontinental meluncurkan aplikasi digital TRANSKOPORT yang disambungkan ke sistem INAPORTNET Ditjen Hubla untuk menyeragamkan layanan di pelabuhan yang dikelolanya.",
  "date": "26 Desember 2026",
  "image": "assets/img/ptk-luncurkan-aplikasi-transkoport-untuk-layanan-pelabuhan.jpg",
  "imageV": "my4nvvz3",
  "tags": [
   "Pertamina",
   "maritim",
   "digitalisasi",
   "pelabuhan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485728-perkuat-layanan-maritim-pertamina-rilis-aplikasi-digital-transkoport"
 },
 {
  "slug": "pertamina-pastikan-stok-bbm-dan-lpg-aman-selama-nataru",
  "category": "Energi",
  "title": "Pertamina Pastikan Stok [BBM] dan LPG Aman Selama Nataru",
  "deck": "Pertamina Patra Niaga Jatimbalinus menyiagakan ribuan SPBU, mobil tangki, dan titik distribusi LPG di Jatim, Bali, NTB, dan NTT selama libur Natal 2026 dan Tahun Baru 2027.",
  "date": "26 Desember 2026",
  "image": "assets/img/pertamina-pastikan-stok-bbm-dan-lpg-aman-selama-nataru.jpg",
  "imageV": "my4nvwaq",
  "tags": [
   "Pertamina",
   "BBM",
   "LPG",
   "Nataru"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485727-pertamina-pastikan-bbm-lpg-aman-selama-nataru-20262027"
 },
 {
  "slug": "presiden-prabowo-berdialog-dengan-20-ekonom-bahas-ekonomi",
  "category": "Industri",
  "title": "Presiden Prabowo [Berdialog] dengan 20 Ekonom Bahas Ekonomi",
  "deck": "Wapres Andi Amran Sulaiman matangkan hilirisasi sagu Papua sebelum dampingi Presiden Prabowo Subianto berdialog dengan 20 ekonom di Hambalang.",
  "date": "26 Desember 2026",
  "image": "assets/img/presiden-prabowo-berdialog-dengan-20-ekonom-bahas-ekonomi.jpg",
  "imageV": "my4nvwmd",
  "tags": [
   "sagu Papua",
   "Wapres Amran",
   "ekonom",
   "Hambalang"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485725-tetap-kerja-saat-libur-presiden-prabowo-berdialog-dengan-20-ekonom"
 },
 {
  "slug": "harga-pangan-hari-ini-cabai-rawit-merah-rp89-700-kg",
  "category": "Makroekonomi",
  "title": "Harga Pangan Hari Ini: Cabai Rawit Merah [Rp89.700]/Kg",
  "deck": "PIHPS Bank Indonesia mencatat harga cabai, bawang, daging, beras, gula, dan minyak goreng secara nasional per 26 Desember 2026.",
  "date": "26 Desember 2026",
  "image": "assets/img/harga-pangan-hari-ini-cabai-rawit-merah-rp89-700-kg.jpg",
  "imageV": "my3zq7e7",
  "tags": [
   "harga pangan",
   "cabai rawit",
   "PIHPS",
   "Bank Indonesia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485639-harga-pangan-hari-ini-26-desember-2026-cabai-rawit-merah-rp89700-per-kilogram"
 },
 {
  "slug": "harga-emas-antam-stagnan-di-rp2-442-000-per-gram",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Stagnan] di Rp2.442.000 per Gram",
  "deck": "Harga emas Antam hari ini, 26 Desember 2026, tidak berubah dari hari sebelumnya, tetap di Rp2.442.000 per gram, sementara harga buyback juga stabil.",
  "date": "26 Desember 2026",
  "image": "assets/img/harga-emas-antam-stagnan-di-rp2-442-000-per-gram.jpg",
  "imageV": "my3u6ccq",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "investasi emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485627-harga-emas-antam-hari-ini-26-desember-2026-tak-bergerak-stagnan-di-angka-rp2442000-per-gram"
 },
 {
  "slug": "bri-imbau-warga-waspada-penipuan-digital-libur-nataru",
  "category": "Perbankan",
  "title": "BRI Imbau Warga [Waspada] Penipuan Digital Libur Nataru",
  "deck": "BRI mengingatkan nasabah mewaspadai phishing dan hadiah palsu berkedok promo liburan yang mengincar data pribadi dan kode OTP selama masa libur Natal dan Tahun Baru.",
  "date": "25 Desember 2026",
  "image": "assets/img/bri-imbau-warga-waspada-penipuan-digital-libur-nataru.jpg",
  "imageV": "my2zba6s",
  "tags": [
   "BRI",
   "keamanan digital",
   "penipuan online",
   "libur nataru"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485549-bri-imbau-masyarakat-waspadai-berbagai-modus-kejahatan-digital-saat-liburan"
 },
 {
  "slug": "rupsi-sukuk-post-standstill-cicilan-ijarah-ditunda-ke-30-juni-2027",
  "category": "Aksi Korporasi",
  "title": "RUPSI Sukuk POST: [Standstill] Cicilan Ijarah Ditunda ke 30 Juni 2027",
  "deck": "POST menunda pembayaran tujuh cicilan imbalan ijarah sukuk yang telat dibayar ke 30 Juni 2027, setelah pemegang sukuk menyetujui restrukturisasi dan standstill akibat kesulitan keuangan perusahaan.",
  "date": "25 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POST",
   "Sukuk Ijarah",
   "Standstill",
   "Restrukturisasi Utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261225_POST_E019_dbcceb17-c47d-459b-977b-4193df08a800-20261225155600.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pertamina-dorong-pge-jadi-pemain-kelas-dunia-panas-bumi",
  "category": "Energi",
  "title": "Pertamina Dorong PGE Jadi Pemain [Kelas Dunia] Panas Bumi",
  "deck": "Komisaris Utama Pertamina Mochamad Iriawan mendorong PGE memperkuat posisi di industri panas bumi, bertepatan dengan peringatan 100 tahun panas bumi di Kamojang.",
  "date": "25 Desember 2026",
  "image": "assets/img/pertamina-dorong-pge-jadi-pemain-kelas-dunia-panas-bumi.jpg",
  "imageV": "my2txyeq",
  "tags": [
   "Pertamina",
   "PGE",
   "Panas Bumi",
   "Kamojang"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485526-komut-pertamina-dorong-pge-jadi-pemain-kelas-dunia"
 },
 {
  "slug": "harga-emas-antam-naik-tipis-jadi-rp2-442-000-gram",
  "category": "Bisnis",
  "title": "Harga Emas [Antam] Naik Tipis Jadi Rp2.442.000/Gram",
  "deck": "Harga emas Antam naik tipis Rp2.000 menjadi Rp2.442.000 per gram pada 25 Desember 2026, sementara harga buyback ikut naik ke Rp2.172.000 per gram.",
  "date": "25 Desember 2026",
  "image": "assets/img/harga-emas-antam-naik-tipis-jadi-rp2-442-000-gram.jpg",
  "imageV": "my2ey5ov",
  "tags": [
   "harga emas",
   "emas antam",
   "logam mulia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485496-naik-tipis-harga-emas-antam-hari-ini-25-desember-2026-jadi-rp2442000-per-gram"
 },
 {
  "slug": "transaksi-afiliasi-adhi-rp1-triliun-dam-jamin-bank-garansi",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi ADHI Rp1 Triliun: DAM [Jamin] Bank Garansi",
  "deck": "DAM, pemegang saham mayoritas ADHI, menjamin fasilitas bank garansi senilai Rp1 triliun untuk mendukung proyek baru ADHI selama restrukturisasi.",
  "date": "25 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "Transaksi Afiliasi",
   "Danantara Asset Management",
   "Restrukturisasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261225_ADHI_E025A_0d61d18c-9378-4411-ab6a-b9bcfaa88857-20261225074246.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bulog-salurkan-5-000-kg-beras-ke-pengungsi-wamena",
  "category": "BUMN",
  "title": "BULOG Salurkan [5.000] Kg Beras ke Pengungsi Wamena",
  "deck": "BULOG, Komisi IV DPR RI, dan FKPPI menyalurkan bantuan pangan serta kebutuhan pokok bagi pengungsi dan warga Wamena yang terdampak kerusuhan 2 Desember 2026.",
  "date": "25 Desember 2026",
  "image": "assets/img/bulog-salurkan-5-000-kg-beras-ke-pengungsi-wamena.jpg",
  "imageV": "my1uyc2z",
  "tags": [
   "BULOG",
   "Wamena",
   "Papua Pegunungan",
   "Bantuan Pangan"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/24/ketua-komisi-iv-dpr-ri-selaku-ketum-fkppi-ibu-titik-soeharto-se-beserta-rommenyalurken-bantuan-kemanusiaan-di-wamena/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "produksi-perikanan-ri-capai-19-89-juta-ton-pertumbuhan-melambat",
  "category": "Industri",
  "title": "Produksi Perikanan RI Capai 19,89 Juta Ton, Pertumbuhan [Melambat]",
  "deck": "KKP mencatat produksi kelautan dan perikanan nasional 19,89 juta ton hingga triwulan III 2026, sementara pertumbuhan PDB sektor ini melambat menjadi 3,99 persen dari 4,9 persen tahun lalu.",
  "date": "25 Desember 2026",
  "image": "assets/img/produksi-perikanan-ri-capai-19-89-juta-ton-pertumbuhan-melambat.jpg",
  "imageV": "my1uydl0",
  "tags": [
   "KKP",
   "Produksi Perikanan",
   "Ekspor Perikanan",
   "PDB Perikanan"
  ],
  "kreditFoto": "Kementerian Kelautan dan Perikanan",
  "sourceUrl": "https://kkp.go.id/news/news-detail/produksi-kelautan-dan-perikanan-nasional-capai-1989-juta-ton-hingga-triwulan-iii-2026-B6B2.html",
  "sourceLabel": "Kementerian Kelautan dan Perikanan"
 },
 {
  "slug": "transaksi-afiliasi-sgro-rp170-75-miliar-suntik-modal-ke-anak-usaha",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi SGRO Rp170,75 Miliar: [Suntik Modal] ke Anak Usaha",
  "deck": "SGRO dan anak usahanya menambah modal Rp170,75 miliar ke 11 perusahaan terkendali pada 23 Desember 2026, dicatat sebagai transaksi afiliasi untuk membiayai kegiatan usaha.",
  "date": "24 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SGRO",
   "Transaksi Afiliasi",
   "Penambahan Modal",
   "Prime Agri Resources"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261224_SGRO_E025A_fae4bf2e-dcc7-4018-9e6f-88b9b4bc8381-20261224224048.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "srtg-ubah-ad-transaksi-besar-direksi-wajib-restu-komisaris",
  "category": "Aksi Korporasi",
  "title": "SRTG Ubah AD: Transaksi Besar Direksi Wajib Restu [Komisaris]",
  "deck": "Saratoga mengubah Pasal 17 ayat (1) Anggaran Dasar: transaksi besar seperti pinjaman, pendirian usaha baru, atau penjaminan kini perlu izin Dewan Komisaris jika nilainya di atas 10% ekuitas.",
  "date": "24 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SRTG",
   "anggaran dasar",
   "tata kelola",
   "Saratoga"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261224_SRTG_E019_982f80f7-f194-4828-8efe-331911d8ac5a-20261224220200.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wapres-amran-dorong-percepatan-investasi-redam-tekanan-rupiah",
  "category": "Makroekonomi",
  "title": "Wapres Amran Dorong Percepatan [Investasi] Redam Tekanan Rupiah",
  "deck": "Wapres Amran Sulaiman mendorong percepatan realisasi investasi agar devisa negara bertambah, di tengah tekanan nilai tukar rupiah, usai bertemu sejumlah ekonom membahas hambatan investasi.",
  "date": "24 Desember 2026",
  "image": "assets/img/wapres-amran-dorong-percepatan-investasi-redam-tekanan-rupiah.jpg",
  "imageV": "my1qcyjw",
  "tags": [
   "investasi",
   "devisa negara",
   "rupiah",
   "Amran Sulaiman"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485451-wapres-amran-fokus-dorong-investasi-masuk-ke-indonesia"
 },
 {
  "slug": "enak-restrukturisasi-kredit-bca-rp223-6-m-jatuh-tempo-2033",
  "category": "Aksi Korporasi",
  "title": "ENAK Restrukturisasi Kredit BCA Rp223,6 M: [Jatuh Tempo] 2033",
  "deck": "ENAK menandatangani perubahan perjanjian kredit dengan BCA senilai Rp223,575 miliar, menjadwalkan ulang pembayaran pokok dan memundurkan jatuh tempo ke 14 November 2033.",
  "date": "24 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ENAK",
   "BCA",
   "restrukturisasi kredit",
   "transaksi material"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261224_ENAK_E019_177d68a1-a7f2-45ac-a76e-82683350053c-20261224215059.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "investasi-infrastruktur-energi-jadi-kunci-ekonomi-nasional",
  "category": "Energi",
  "title": "Investasi Infrastruktur Energi Jadi [Kunci] Ekonomi Nasional",
  "deck": "RUPTL 2025-2034 disebut ekonom INDEF sebagai acuan investasi energi, bukan cuma rencana teknis pembangkit dan jaringan listrik untuk sepuluh tahun ke depan.",
  "date": "24 Desember 2026",
  "image": "assets/img/investasi-infrastruktur-energi-jadi-kunci-ekonomi-nasional.jpg",
  "imageV": "my1qcyyd",
  "tags": [
   "RUPTL",
   "investasi energi",
   "kelistrikan",
   "INDEF"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485454-ekonom-sebut-investasi-infrastruktur-energi-jadi-kunci-penggerak-ekonomi"
 },
 {
  "slug": "sorgum-jadi-uji-coba-transisi-energi-di-hutan-blora",
  "category": "Energi",
  "title": "Sorgum Jadi Uji Coba [Transisi Energi] di Hutan Blora",
  "deck": "Pertamina Foundation dan UGM menanam sorgum manis di tiga hektare hutan Blora untuk uji coba bahan bioetanol, pangan, dan pakan ternak sekaligus.",
  "date": "24 Desember 2026",
  "image": "assets/img/sorgum-jadi-uji-coba-transisi-energi-di-hutan-blora.jpg",
  "imageV": "my1qczd5",
  "tags": [
   "sorgum",
   "pertamina",
   "bioetanol",
   "Blora"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485443-bukan-sekadar-tanaman-sorgum-jadi-harapan-baru-pangan-dan-energi-hijau"
 },
 {
  "slug": "obat-divestasi-51-saham-meilis-inovasi-senilai-rp255-juta",
  "category": "Aksi Korporasi",
  "title": "OBAT [Divestasi] 51% Saham Meilis Inovasi Senilai Rp255 Juta",
  "deck": "OBAT melepas seluruh 51% saham di anak usaha PT Meilis Inovasi Bioteknologi senilai Rp255 juta sebagai bagian penyesuaian portofolio bisnis.",
  "date": "24 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OBAT",
   "divestasi",
   "anak usaha",
   "refocusing bisnis"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261224_OBAT_E019_51009372-7263-431f-8a75-c727e27dd163-20261224204903.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "anak-usaha-baru-ppgl-22-desember-fokus-komoditas-logistik",
  "category": "Aksi Korporasi",
  "title": "Anak Usaha Baru PPGL 22 Desember: [Fokus Komoditas Logistik]",
  "deck": "PPGL mendirikan anak usaha baru, PT Permata Garuda Logistik, lewat akta notaris 22 Desember 2026 untuk menggarap jasa pengurusan transportasi komoditas.",
  "date": "24 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPGL",
   "anak usaha",
   "logistik",
   "jasa pengurusan transportasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261224_PPGL_E019_efb45786-6d9b-470a-b3a8-71a5bf9af27c-20261224203731.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-setujui-perluasan-kek-galang-batang-rp166-93-t",
  "category": "Industri",
  "title": "Pemerintah [Setujui] Perluasan KEK Galang Batang Rp166,93 T",
  "deck": "Dewan Nasional KEK menyetujui perluasan KEK Galang Batang di Bintan, Kepulauan Riau, dengan proyeksi investasi Rp166,93 triliun dan 137.922 lapangan kerja dalam sepuluh tahun.",
  "date": "24 Desember 2026",
  "image": "assets/img/jalur-perakitan.jpg",
  "tags": [
   "KEK Galang Batang",
   "Bintan",
   "Hilirisasi",
   "Investasi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7319/pemerintah-setujui-usulan-perluasan-kek-galang-batang-investasi-rp16693-triliun-diproyeksikan-serap-137-ribu-tenaga-kerja",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pungutan-ekspor-sawit-ke-uni-eropa-resmi-dibebaskan-2027",
  "category": "Industri",
  "title": "Pungutan Ekspor Sawit ke Uni Eropa Resmi [Dibebaskan] 2027",
  "deck": "Pemerintah membebaskan pungutan ekspor sawit ke Uni Eropa mulai 2027 lewat skema kuota IEU-CEPA, sambil mempercepat sistem sertifikasi ISPO dan melanjutkan subsidi solar khusus nelayan.",
  "date": "24 Desember 2026",
  "image": "assets/img/mesin-tekstil.jpg",
  "tags": [
   "Sawit",
   "Ekspor",
   "Uni Eropa",
   "ISPO"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7318/komite-pengarah-bpdp-setujui-pembebasan-pungutan-ekspor-sawit-ke-uni-eropa-dan-penguatan-ispo",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pln-teken-11-kontrak-baru-kejar-target-ruptl-2034",
  "category": "Energi",
  "title": "PLN Teken [11] Kontrak Baru Kejar Target RUPTL 2034",
  "deck": "PLN menandatangani 11 kontrak baru untuk pembangkit energi terbarukan dan jaringan transmisi, melanjutkan percepatan proyek RUPTL 2025-2034.",
  "date": "24 Desember 2026",
  "image": "assets/img/pln-teken-11-kontrak-baru-kejar-target-ruptl-2034.jpg",
  "imageV": "my197n9y",
  "tags": [
   "PLN",
   "RUPTL",
   "transmisi listrik",
   "energi terbarukan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485373-percepat-realisasi-ruptl-pln-kembali-teken-11-kontrak-strategis-untuk-pembangun"
 },
 {
  "slug": "bea-cukai-sita-1-226-ton-pakaian-bekas-impor-ilegal",
  "category": "Industri",
  "title": "Bea Cukai Sita [1.226] Ton Pakaian Bekas Impor Ilegal",
  "deck": "DJBC mencatat 577 penindakan pakaian bekas impor ilegal sepanjang 2026 senilai Rp69,07 miliar, naik 49 persen dari tahun sebelumnya.",
  "date": "24 Desember 2026",
  "image": "assets/img/bea-cukai-sita-1-226-ton-pakaian-bekas-impor-ilegal.jpg",
  "imageV": "my197nnt",
  "tags": [
   "bea cukai",
   "pakaian bekas impor ilegal",
   "menteri keuangan",
   "suahasil nazara"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485368-bea-cukai-berhasil-tindak-1226-ton-pakaian-bekas-impor-ilegal-senilai-rp6907-m"
 },
 {
  "slug": "bulog-siagakan-stok-beras-4-juta-ton-jelang-nataru",
  "category": "BUMN",
  "title": "BULOG Siagakan Stok Beras [4 Juta] Ton Jelang Nataru",
  "deck": "BULOG menggelar Gerakan Pangan Murah di lebih dari 100 kabupaten/kota untuk meredam harga pangan jelang Natal dan Tahun Baru, didukung stok beras lebih dari 4 juta ton.",
  "date": "24 Desember 2026",
  "image": "assets/img/bulog-siagakan-stok-beras-4-juta-ton-jelang-nataru.jpg",
  "imageV": "my13uio5",
  "tags": [
   "BULOG",
   "Pangan Murah",
   "Nataru",
   "Stok Beras"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/24/bulog-siaga-nataru-stok-beras-lebih-dari-4-juta-ton-dan-gerakan-pangan-murah-digencarkan-di-seluruh-indonesia/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "harga-emas-antam-naik-tipis-ke-rp2-440-000-per-gram",
  "category": "Bisnis",
  "title": "Harga Emas Antam [Naik] Tipis ke Rp2.440.000 per Gram",
  "deck": "Harga emas batangan Antam naik tipis Rp10.000 jadi Rp2.440.000 per gram pada 24 Desember 2026, menjelang Natal. Harga buyback ikut naik ke Rp2.382.000 per gram.",
  "date": "24 Desember 2026",
  "image": "assets/img/harga-emas-antam-naik-tipis-ke-rp2-440-000-per-gram.jpg",
  "imageV": "my13uir8",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "investasi emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485330-harga-emas-antam-hari-ini-24-desember-2026-jadi-rp2440000-per-gram-naik-tipis-jelang-natal"
 },
 {
  "slug": "bea-cukai-sita-baju-bekas-ilegal-1-226-ton-rp69-m",
  "category": "Industri",
  "title": "Bea Cukai Sita Baju Bekas [Ilegal] 1.226 Ton, Rp69 M",
  "deck": "Menkeu Suahasil Nazara menyebut peredaran pakaian bekas impor ilegal berjalan terorganisasi, seiring sitaan Bea Cukai 1.226 ton senilai Rp69,07 miliar hingga 20 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/bea-cukai-sita-baju-bekas-ilegal-1-226-ton-rp69-m.jpg",
  "imageV": "my0g82gi",
  "tags": [
   "impor ilegal",
   "pakaian bekas",
   "bea cukai",
   "kemenkeu"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485296-menkeu-suahasil-nazara-sebut-impor-pakaian-bekas-ilegal-terorganisasi"
 },
 {
  "slug": "public-expose-ptps-30-des-laba-bersih-9m2026-rp25-6-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose PTPS 30 Des: [Dividen] Minimum 30% Laba Bersih",
  "deck": "Hasil public expose PTPS mengungkap kebijakan dividen minimum 30% dari laba bersih, rencana ekspansi lahan 800-1.000 hektare tanpa right issue, dan target pabrik kelapa sawit baru beroperasi 2027.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPS",
   "Public Expose",
   "Dividen",
   "Ekspansi Kebun"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_PTPS_E003_12113321-9553-4bf9-aa81-7a061540a590-20261223225315.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "antisipasi-nataru-pasokan-bbm-sumbar-disiapkan-jalur-cadangan",
  "category": "Energi",
  "title": "Antisipasi Nataru, Pasokan BBM Sumbar Disiapkan [Jalur Cadangan]",
  "deck": "Pemerintah menyiapkan BBM cadangan dari Siak dan Dumai serta siaga listrik 24 jam untuk mengantisipasi gangguan di jalur rawan Sitinjau Lauik dan Lembah Anai selama Nataru di Sumatera Barat.",
  "date": "23 Desember 2026",
  "image": "assets/img/antisipasi-nataru-pasokan-bbm-sumbar-disiapkan-jalur-cadangan.jpg",
  "imageV": "my0b37c4",
  "tags": [
   "BBM",
   "Listrik",
   "Nataru",
   "Sumatera Barat"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/jaga-pasokan-energi-nataru-di-sumatera-barat-pemerintah-siapkan-jalur-cadangan-bbm-dan-siaga-listrik-24-jam",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "jelang-nataru-pemerintah-tambah-stok-bbm-dan-minyak-tanah",
  "category": "Energi",
  "title": "Jelang Nataru, Pemerintah [Tambah] Stok BBM dan Minyak Tanah",
  "deck": "BPH Migas dan Pertamina Patra Niaga menambah stok BBM dan minyak tanah di berbagai terminal sejak November, seiring proyeksi kenaikan kebutuhan hingga 43 persen di sejumlah wilayah.",
  "date": "23 Desember 2026",
  "image": "assets/img/jelang-nataru-pemerintah-tambah-stok-bbm-dan-minyak-tanah.jpg",
  "imageV": "my0b39c2",
  "tags": [
   "BBM",
   "Nataru",
   "BPH Migas",
   "Minyak Tanah"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/antisipasi-kenaikan-kebutuhan-nataru-pemerintah-tambah-stok-bbm-sejak-november",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "public-expose-dpum-30-desember-pemulihan-pasca-kebakaran-pabrik",
  "category": "Aksi Korporasi",
  "title": "Public Expose DPUM 30 Desember: [Pemulihan] Pasca Kebakaran Pabrik",
  "deck": "DPUM memaparkan materi public expose tahunan pada 30 Desember 2026, mengungkap dampak kebakaran pabrik Juni lalu dan rencana pemulihan kapasitas produksi.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DPUM",
   "public expose",
   "kebakaran pabrik",
   "ekspor hasil laut"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_DPUM_E003_e0e4bf63-90c1-4616-a7ed-38d8273eea86-20261223222945.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mmix-klarifikasi-brookland-berminat-investasi-pengendali-tak-jual",
  "category": "Aksi Korporasi",
  "title": "MMIX: [Klarifikasi] Brookland Berminat Investasi, Pengendali Tak Jual",
  "deck": "MMIX mengonfirmasi investor asing Brookland Group & Partners baru menjajaki investasi saham, sementara pemegang saham pengendali menyatakan tidak berencana menjual sahamnya.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MMIX",
   "Brookland Group",
   "klarifikasi bursa",
   "investor asing"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_MMIX_E023A_2d1496d8-59c2-4ba3-8cd4-15c1b0533e4e-20261223213106.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-wika-21-desember-restrukturisasi-sukuk-ii-disetujui-98-3",
  "category": "Aksi Korporasi",
  "title": "RUPSU WIKA 21 Desember: [Restrukturisasi] Sukuk II Disetujui 98,3%",
  "deck": "Pemegang Sukuk Mudharabah II WIKA Tahap I 2021 menyetujui restrukturisasi dengan 98,32% suara, jatuh tempo mundur ke 30 Desember 2036.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "restrukturisasi utang",
   "sukuk",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_WIKA_E019_15978856-f208-4d25-83bf-564843b55bfa-20261223212203.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-wika-21-desember-jatuh-tempo-sukuk-ii-mundur-ke-2036",
  "category": "Aksi Korporasi",
  "title": "RUPSU WIKA 21 Desember: [Jatuh Tempo] Sukuk II Mundur ke 2036",
  "deck": "RUPSU Sukuk II Tahap II WIKA setujui jatuh tempo mundur ke 30 Desember 2036, kupon turun jadi 5 persen, menyusul gagal bayar bagi hasil.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "RUPSU",
   "restrukturisasi",
   "sukuk"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_WIKA_E019_0e3bb00f-f1fd-418d-8d71-30da7e943c33-20261223212154.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-wika-21-desember-restrukturisasi-sukuk-iii-disetujui-87",
  "category": "Aksi Korporasi",
  "title": "RUPSU WIKA 21 Desember: [Restrukturisasi] Sukuk III Disetujui 87%",
  "deck": "RUPSU Sukuk Mudharabah III WIKA Tahap I 2022 menyetujui restrukturisasi dengan 86,97 persen suara setuju: jatuh tempo mundur ke 30 Desember 2036, kupon turun jadi 5 persen per tahun.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "sukuk",
   "restrukturisasi utang",
   "RUPSU"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_WIKA_E019_95527726-f3b0-4c0d-be65-82ea2267385e-20261223212142.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemeringkatan-wika-pefindo-turunkan-3-seri-obligasi-ke-idd",
  "category": "Aksi Korporasi",
  "title": "Pemeringkatan WIKA: PEFINDO Turunkan 3 Seri Obligasi ke [idD]",
  "deck": "PEFINDO menurunkan peringkat tiga seri Obligasi I Tahap I WIKA senilai Rp1,4 triliun dari idCCC ke idD, menyusul gagal bayar kupon jatuh tempo 18 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "pemeringkatan",
   "obligasi",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_WIKA_E030_9bedc834-207c-4b2d-9408-75df72376514-20261223212122.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-material-wika-jual-saham-bib-ke-ap-indonesia-iiac",
  "category": "Aksi Korporasi",
  "title": "Transaksi Material WIKA: [Jual] Saham BIB ke AP Indonesia, IIAC",
  "deck": "WIKA melepas seluruh 13,91% sahamnya di PT Bandara Internasional Batam senilai Rp119,09 miliar kepada AP Indonesia dan Incheon International Airport Corporation, efektif 21 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "divestasi",
   "restrukturisasi",
   "BUMN"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_WIKA_E025B_61751329-8ad1-47dd-a7f5-122ce590bf43-20261223212108.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dfam-akta-perdamaian-kso-tiga-putra-wajib-bayar-rp32-97-m",
  "category": "Aksi Korporasi",
  "title": "DFAM: Akta Perdamaian KSO, Tiga Putra [Wajib] Bayar Rp32,97 M",
  "deck": "Entitas anak DFAM, Dafam Maju Bersama, berdamai dengan Tiga Putra Rahma Perkasa soal sengketa proyek KSO, dengan kewajiban bayar Rp32,97 miliar paling lambat 31 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DFAM",
   "KSO",
   "akta perdamaian",
   "sengketa hukum"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_DFAM_E019_67b77da8-9e66-4e11-9e0e-36be90c28588-20261223211840.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "abba-umumkan-dematerialisasi-saham-warkat-tenggat-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "ABBA Umumkan Dematerialisasi Saham: [Warkat] Tenggat 6 Mei 2030",
  "deck": "Mahaka Media (ABBA) mengumumkan pelaksanaan dematerialisasi saham sesuai POJK 9/2025; pemegang saham bentuk fisik wajib konversi sebelum 6 Mei 2030.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ABBA",
   "Mahaka Media",
   "dematerialisasi saham",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_ABBA_E019_a3934f06-5e1a-448d-9a6d-f29e75304ca3-20261223205845.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "udng-jelaskan-harga-anjlok-20-5-tak-ada-fakta-material",
  "category": "Aksi Korporasi",
  "title": "UDNG Jelaskan Harga Anjlok 20,5%: [Tak Ada] Fakta Material",
  "deck": "Saham UDNG turun kumulatif 20,5% dari Rp200 ke Rp159 pada 15-18 Desember 2026. Perseroan menyatakan tak ada informasi material atau rencana aksi korporasi di baliknya.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UDNG",
   "Agro Bahari Nusantara",
   "volatilitas saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_UDNG_E023A_d0116e1b-b803-4a94-b384-83234a3d8661-20261223205213.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pertamina-pastikan-stok-bbm-aman-selama-nataru",
  "category": "Energi",
  "title": "Pertamina [Pastikan] Stok BBM Aman Selama Nataru",
  "deck": "Komisaris Utama Pertamina Mochamad Iriawan meninjau tiga SPBU di Jawa Barat untuk memastikan stok BBM dan layanan tetap prima selama libur Natal 2026 dan Tahun Baru 2027.",
  "date": "23 Desember 2026",
  "image": "assets/img/pertamina-pastikan-stok-bbm-aman-selama-nataru.jpg",
  "imageV": "my0b39sp",
  "tags": [
   "pertamina",
   "bbm",
   "nataru",
   "spbu"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485258-momen-unik-komut-pertamina-iwan-bule-jadi-petugas-spbu-komitmen-stok-bbm-aman"
 },
 {
  "slug": "public-expose-csmi-30-desember-ekuitas-turun-27-2",
  "category": "Aksi Korporasi",
  "title": "[Public Expose] CSMI 30 Desember: Ekuitas Turun 27,2%",
  "deck": "Paparan publik tahunan CSMI digelar 30 Desember 2026 di Jakarta, menampilkan ekuitas yang turun 27,2% akibat rugi berjalan dan rencana pelunasan pinjaman ke pihak berelasi akhir 2027.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CSMI",
   "Public Expose",
   "Cipta Selera Murni",
   "NWS Chicken"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_CSMI_E003_5a27823b-0a4a-4ca9-b24b-b253c1335601-20261223194845.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-unsp-setujui-kenaikan-modal-dasar-ke-rp11-74-t",
  "category": "Pasar Modal",
  "title": "RUPSLB UNSP Setujui [Kenaikan] Modal Dasar ke Rp11,74 T",
  "deck": "UNSP menaikkan modal dasar dari Rp5,49 triliun menjadi Rp11,74 triliun lewat RUPSLB, sekaligus menyiapkan kajian perluasan usaha baru.",
  "date": "23 Desember 2026",
  "image": "assets/img/rupslb-unsp-setujui-kenaikan-modal-dasar-ke-rp11-74-t.jpg",
  "imageV": "my0b3aby",
  "tags": [
   "UNSP",
   "Bakrie Sumatera Plantations",
   "RUPSLB",
   "Modal Dasar"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485251-rupslb-unsp-setujui-kenaikan-modal-dasar-jadi-rp1174-triliun-siapkan-dua-kegia"
 },
 {
  "slug": "electronic-city-bagikan-mobil-listrik-di-usia-ke-25",
  "category": "Bisnis",
  "title": "Electronic City Bagikan [Mobil Listrik] di Usia ke-25",
  "deck": "Electronic City menyerahkan hadiah utama undian Spectacular Surprise 3, termasuk dua mobil listrik dan lima motor listrik, untuk merayakan 25 tahun beroperasi.",
  "date": "23 Desember 2026",
  "image": "assets/img/electronic-city-bagikan-mobil-listrik-di-usia-ke-25.jpg",
  "imageV": "my0b3arn",
  "tags": [
   "Electronic City",
   "PT Electronic City Indonesia Tbk",
   "Undian",
   "Mobil Listrik"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485242-rayakan-25-tahun-electronic-city-bagikan-hadiah-utama-spectacular-surprise-3"
 },
 {
  "slug": "runs-rugi-semester-i-2026-rp3-85-miliar-pendapatan-turun-37",
  "category": "Aksi Korporasi",
  "title": "RUNS: [Rugi] Semester I/2026 Rp3,85 Miliar, Pendapatan Turun 37%",
  "deck": "Laporan keuangan interim RUNS menunjukkan pendapatan semester I 2026 turun 37 persen dan rugi yang jadi beban pemegang saham melonjak lebih dari lima kali lipat dari tahun lalu.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RUNS",
   "laporan keuangan",
   "rugi bersih",
   "likuiditas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-fd095fb3-cee1-42c5-b7fe-175c68473fce-1/FinancialStatement-2026-II-RUNS.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ri-tiongkok-teken-protokol-ekspor-durian-segar-utuh",
  "category": "Bisnis",
  "title": "RI-Tiongkok Teken Protokol Ekspor Durian [Segar] Utuh",
  "deck": "Indonesia dan Tiongkok menandatangani protokol yang membuka akses ekspor durian segar utuh ke pasar Tiongkok, melengkapi akses durian beku yang sudah berjalan sejak Mei 2025.",
  "date": "23 Desember 2026",
  "image": "assets/img/bisnis-resto.jpg",
  "tags": [
   "durian",
   "ekspor",
   "Tiongkok",
   "Kemendag"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indonesia-sudah-bisa-ekspor-durian-segar-utuh-ke-tiongkok",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "indonesia-bidik-jadi-eksportir-kedelai-dunia",
  "category": "Industri",
  "title": "Indonesia Bidik Jadi [Eksportir] Kedelai Dunia",
  "deck": "Lewat varietas baru dan target tanam 1,5 juta hektare, pemerintah ingin Indonesia berhenti impor kedelai dan mulai menjualnya ke luar negeri.",
  "date": "23 Desember 2026",
  "image": "assets/img/indonesia-bidik-jadi-eksportir-kedelai-dunia.jpg",
  "imageV": "my02ebsk",
  "tags": [
   "kedelai",
   "pertanian",
   "swasembada",
   "agrilink"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485234-indonesia-bidik-swasembada-hingga-jadi-eksportir-kedelai-dunia"
 },
 {
  "slug": "wifi-rp5-89-t-konversi-piutang-jia-jadi-pengendali-tkp-87",
  "category": "Aksi Korporasi",
  "title": "WIFI Suntik JIA Rp5,89 T: [Rantai Modal] ke TKP Rampung",
  "deck": "WIFI mengonversi piutang Rp5,89 triliun jadi tambahan modal di anak usahanya, JIA, pada 21 Desember, memperbesar modal JIA yang dua hari kemudian dipakai mengambil alih 87,23% saham TKP.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIFI",
   "JIA",
   "TKP",
   "Transaksi Material"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_WIFI_E019_5034ca03-9fe2-4fa2-8ac2-49249fbdd47d-20261223182805.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bnii-penyertaan-modal-rp209-86-miliar-untuk-perkuat-ekuitas-aeii",
  "category": "Aksi Korporasi",
  "title": "BNII [Penyertaan Modal] Rp209,86 Miliar untuk Perkuat Ekuitas AEII",
  "deck": "Bank Maybank Indonesia (BNII) menyuntik dana Rp209,86 miliar ke afiliasinya, PT Asuransi Etiqa Internasional Indonesia (AEII), untuk memenuhi syarat ekuitas minimum asuransi dari OJK.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BNII",
   "Maybank Indonesia",
   "AEII",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_BNII_E019_fe698926-1d0f-4703-a6e3-903a63041780-20261223182531.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-lckm-proyek-rp26-m-batal-saham-suspensi-lanjut",
  "category": "Aksi Korporasi",
  "title": "Public Expose LCKM: [Proyek] Rp26 M Batal, Saham Suspensi Lanjut",
  "deck": "Materi Public Expose Tahunan 2026 LCKM mengungkap pendapatan semester I turun jadi Rp3,29 miliar, proyek Selangor senilai sekitar Rp26 miliar batal, dan saham masih disuspensi sejak 10 September 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LCKM",
   "Public Expose",
   "Suspensi Saham",
   "LCK Global Kedaton"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_LCKM_E003_74908309-37b6-4528-8e7e-e740a0d1f13c-20261223182413.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-pack-laba-bersih-rp294-m-di-8m26-ekuitas-50x",
  "category": "Aksi Korporasi",
  "title": "Public Expose PACK 30 Desember: [Smelter] HMN Setop Operasi",
  "deck": "Dalam paparan publik 30 Desember, PACK ungkap smelter HMN sudah tak beroperasi dan izin ESDM untuk akuisisi Bumanik diajukan November 2026, ditarget terbit 2-3 bulan.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PACK",
   "Public Expose",
   "Akuisisi Bumanik",
   "Rights Issue"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_PACK_E003_b17d770e-7a4e-464d-a803-b29299100cb7-20261223180032.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-bnba-30-desember-laba-2025-anjlok-85-ke-rp9-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose BNBA 30 Desember: Laba 2025 [Anjlok] 85% ke Rp9 M",
  "deck": "Bank Bumi Arta (BNBA) memaparkan laba bersih 2025 yang anjlok 85 persen jadi Rp9 miliar dalam materi Public Expose 30 Desember 2026, setelah 9 bulan 2026 membukukan Rp37 miliar.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BNBA",
   "Bank Bumi Arta",
   "Public Expose",
   "Laba Bersih"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_BNBA_E003_5dddf8d3-57fc-417f-bb84-7344004ab2b7-20261223174503.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dssa-kuartal-iii-2026-aset-melonjak-48-35-usai-merger-mora",
  "category": "Aksi Korporasi",
  "title": "DSSA Kuartal III 2026: [Aset] Melonjak 48,35% Usai Merger MORA",
  "deck": "Total aset DSSA naik 48,35% jadi US$6,55 miliar per September 2026, terutama akibat merger dengan MORA; liabilitas naik 50,96% karena merger dan pinjaman bank baru.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DSSA",
   "Laporan Keuangan",
   "Merger MORA",
   "Aset dan Liabilitas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-f9bedd72-12d5-4277-b615-1cd6a0e74c4d-1/FinancialStatement-2026-III-DSSA.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mrei-marein-reasuransi-syariah-kantongi-izin-usaha-ojk",
  "category": "Aksi Korporasi",
  "title": "MREI: Marein Reasuransi Syariah [Kantongi] Izin Usaha OJK",
  "deck": "Anak usaha hasil pemisahan unit syariah MREI, PT Marein Reasuransi Syariah, resmi mengantongi izin usaha dari OJK pada 22 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MREI",
   "OJK",
   "reasuransi syariah",
   "spin-off"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_MREI_E019_fd05c308-8999-4385-af00-9a1e91acd14b-20261223173540.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mknt-jelaskan-ke-bursa-rugi-kurs-rp18-m-ternyata-salah-jurnal",
  "category": "Aksi Korporasi",
  "title": "MKNT Jelaskan ke Bursa: Rugi Kurs Rp18 M [Ternyata] Salah Jurnal",
  "deck": "MKNT ungkap rugi kurs Rp18,43 miliar yang dilaporkan sebelumnya sebagian besar (Rp18,04 miliar) ternyata salah jurnal, bukan selisih kurs sungguhan, setelah Bursa minta penjelasan lanjutan.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MKNT",
   "Remitra Global International",
   "laporan keuangan",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_MKNT_E023A_799890e9-5ee2-4aa5-966a-7b03a48cf23e-20261223172814.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pengambilalihan-widi-term-sheet-diteken-adfs-incar-56-77-saham",
  "category": "Aksi Korporasi",
  "title": "Pengambilalihan WIDI: [Term Sheet] Diteken, ADFS Incar 56,77% Saham",
  "deck": "WIDI menjelaskan ke Bursa bahwa Bernard Widianto dan ADFS meneken Term Sheet 16 Desember 2026 untuk pengambilalihan hingga 56,77% saham WIDI, harga masih dinegosiasikan.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIDI",
   "Pengambilalihan",
   "ADFS",
   "Penawaran Tender Wajib"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_WIDI_E023A_bdcce3dc-f0b6-4b2a-a1f3-9071f37aec80-20261223172516.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-untr-us-25-juta-pinjaman-dtn-ke-asa",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi UNTR US$25 Juta: [Pinjaman] DTN ke ASA",
  "deck": "Anak usaha UNTR, PT Danusa Tambang Nusantara, memberi pinjaman bergulir maksimal US$25 juta ke sesama anak usaha, PT Arafura Surya Alam, untuk belanja modal dan modal kerja.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UNTR",
   "transaksi afiliasi",
   "DTN",
   "ASA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_UNTR_E025A_81f61a8a-f646-4d37-935d-96003eb1a826-20261223172514.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "iwan-bule-sidak-spbu-jelang-nataru-sopir-ogah-pakai-pertalite",
  "category": "Energi",
  "title": "Iwan Bule Sidak SPBU Jelang Nataru, Sopir Ogah Pakai [Pertalite]",
  "deck": "Komisaris Utama Pertamina Iwan Bule mengecek kesiapan SPBU di Jawa Barat jelang Natal dan Tahun Baru, sekaligus menyoroti kesadaran warga memilih BBM non-subsidi.",
  "date": "23 Desember 2026",
  "image": "assets/img/iwan-bule-sidak-spbu-jelang-nataru-sopir-ogah-pakai-pertalite.jpg",
  "imageV": "my02ecbm",
  "tags": [
   "Pertamina",
   "Pertalite",
   "SPBU",
   "Nataru"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485227-komut-pertamina-iwan-bule-tinjau-kesiapan-spbu-jelang-nataru"
 },
 {
  "slug": "transaksi-material-rgas-rp374-miliar-kontrak-pipa-transmisi-ntt",
  "category": "Aksi Korporasi",
  "title": "Transaksi Material RGAS Rp374 Miliar: [Kontrak] Pipa Transmisi NTT",
  "deck": "RGAS menandatangani subkontrak Rp374,2 miliar untuk memasok 27.000 meter pipa PVC-O ke proyek budidaya udang di Sumba Timur, NTT, periode 30 Desember 2026-30 Juni 2027.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RGAS",
   "transaksi material",
   "kontrak konstruksi",
   "Adhi Karya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_RGAS_E025B_a31883d9-22ed-4834-97d3-d1edccf25d5d-20261223172157.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-material-rgas-rp29-18-miliar-po-pipa-depok-lamongan",
  "category": "Aksi Korporasi",
  "title": "Transaksi Material RGAS Rp29,18 Miliar: [PO] Pipa Depok-Lamongan",
  "deck": "RGAS menerima PO senilai Rp29,18 miliar dari KSO Pratiwi-Nindya untuk pipa gas Depok dan Lamongan, sehingga akumulasi PO proyek ini mencapai Rp217,41 miliar atau 209,25 persen ekuitas perusahaan.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RGAS",
   "transaksi material",
   "purchase order",
   "jaringan gas bumi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_RGAS_E025B_61b271f3-2c1a-4b47-8e19-96b51b8c07fd-20261223172116.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-karw-berlanjut-rencana-pemulihan-masih-disusun",
  "category": "Aksi Korporasi",
  "title": "Suspensi KARW Berlanjut: [Rencana Pemulihan] Masih Disusun",
  "deck": "Meratus Jasa Prima (KARW) melaporkan progres pemulihan atas suspensi saham sejak 1 Juli 2026 akibat ekuitas negatif US$32,16 juta, namun rencana rinci dan target waktu belum bisa disampaikan.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KARW",
   "suspensi saham",
   "ekuitas negatif",
   "Meratus Jasa Prima"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_KARW_E019_4f36114c-40aa-4279-a1dc-94e844340bcb-20261223171322.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "coke-erwin-sundoro-diangkat-jadi-direktur-baru",
  "category": "Aksi Korporasi",
  "title": "COKE: Erwin Sundoro Diangkat jadi [Direktur] Baru",
  "deck": "PT Maruwai Coal (COKE) menambah satu direktur baru, Erwin Sundoro, sehingga jajaran direksi kini beranggotakan empat orang, efektif 23 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "COKE",
   "Direksi",
   "Pertambangan Batu Bara",
   "Pergantian Pengurus"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_COKE_E019_dc7e2c87-202b-4765-97f8-d693afc9821d-20261223165452.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-msin-30-des-laba-bersih-turun-1-7-ke-rp302-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose MSIN 30 Des: [Laba Bersih] Turun 1,7% ke Rp302 M",
  "deck": "MSIN menggelar Public Expose Tahunan pada 30 Desember 2026; materi presentasi menunjukkan laba bersih 9 bulan 2026 turun 1,7% jadi Rp302,4 miliar meski pendapatan naik 0,8%.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MSIN",
   "MNC Digital Entertainment",
   "Public Expose",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_MSIN_E003_a53d2fea-e05c-4964-b0fc-74bc63d0210e-20261223165138.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-adhi-bunga-ke-18-jatuh-tempo-24-nov-gagal-bayar",
  "category": "Aksi Korporasi",
  "title": "Obligasi ADHI Bunga Ke-18 Jatuh Tempo 24 Nov: [Gagal Bayar]",
  "deck": "Wali amanat PT Bank Mega Tbk menyatakan ADHI lalai membayar bunga ke-18 Obligasi Berkelanjutan III Tahap III Seri B dan C yang jatuh tempo 24 November 2026, setelah masa perbaikan terlewati.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "obligasi",
   "gagal bayar",
   "wali amanat"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_ADHI_E019_627601f5-c010-47e8-b2c8-331c52b15b46-20261223164338.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mppa-tambah-modal-twi-kepemilikan-dilusi-ke-71-85",
  "category": "Aksi Korporasi",
  "title": "MPPA Tambah Modal TWI: Kepemilikan [Dilusi] ke 71,85%",
  "deck": "MPPA dan afiliasinya ELII menyuntik modal ke anak usaha TWI; porsi kepemilikan MPPA di TWI turun dari 82,82% menjadi 71,85%.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MPPA",
   "Matahari Putra Prima",
   "transaksi afiliasi",
   "Tomorrow World Internasional"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_MPPA_E019_58a76391-79a5-40d2-a588-4bb7990b7efd-20261223163145.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pengambilalihan-widi-tender-offer-wajib-cspa-ditarget-2027",
  "category": "Aksi Korporasi",
  "title": "Pengambilalihan WIDI: [Tender Offer] Wajib, CSPA Ditarget 2027",
  "deck": "WIDI menjelaskan ke Bursa bahwa ADFS bisa membeli maksimal 908,34 juta saham (56,77%) via crossing di pasar negosiasi; tender offer wajib menyusul, CSPA dan penyelesaian ditarget semester I 2027.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIDI",
   "Pengambilalihan",
   "Tender Offer",
   "ADFS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_WIDI_E023A_f742926d-e3cd-4e96-9122-2ffdc7be8a95-20261223162909.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-ctth-30-desember-rugi-2026-melebar-jadi-rp34-9-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose CTTH 30 Desember: [Klaim] Beban Naik Cuma One-Time Cost",
  "deck": "Public expose CTTH 30 Desember dihadiri 4 peserta eksternal; manajemen sebut kenaikan beban usaha biaya satu kali, tegaskan target 2027 Rp123 miliar.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CTTH",
   "Public Expose",
   "Citatah",
   "Chememan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_CTTH_E003_46fc63d4-881e-4e5b-a3ce-595e4e3c8374-20261223162832.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "akad-massal-71-000-rumah-subsidi-bri-salurkan-rp14-58-t",
  "category": "Perbankan",
  "title": "Akad Massal [71.000] Rumah Subsidi, BRI Salurkan Rp14,58 T",
  "deck": "Presiden Prabowo Subianto hadiri akad massal KPR subsidi 71.000 unit rumah di 37 provinsi, dengan BRI mencatat penyaluran kredit senilai Rp14,58 triliun.",
  "date": "23 Desember 2026",
  "image": "assets/img/akad-massal-71-000-rumah-subsidi-bri-salurkan-rp14-58-t.jpg",
  "imageV": "my0b3b3d",
  "tags": [
   "bri",
   "kpr subsidi",
   "akad massal",
   "perumahan rakyat"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485217-bri-salurkan-kredit-program-perumahan-senilai-rp1458-triliun"
 },
 {
  "slug": "presiden-prabowo-resmikan-akad-71-ribu-rumah-subsidi-bri-rp1-t",
  "category": "Perbankan",
  "title": "Presiden Prabowo Resmikan Akad [71 Ribu] Rumah Subsidi, BRI Rp1 T",
  "deck": "Presiden Prabowo Subianto meresmikan akad KPR subsidi untuk 71.000 rumah di 150 titik, sementara BRI menyalurkan kredit perumahan Rp1 triliun bagi 4.265 debitur.",
  "date": "23 Desember 2026",
  "image": "assets/img/presiden-prabowo-resmikan-akad-71-ribu-rumah-subsidi-bri-rp1-t.jpg",
  "imageV": "my02ecmz",
  "tags": [
   "BRI",
   "KPR Subsidi",
   "Prabowo Subianto",
   "Perumahan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485217-bri-salurkan-kredit-program-perumahan-senilai-rp1-triliun"
 },
 {
  "slug": "jatim-siapkan-414-lokasi-budidaya-ikan-untuk-ekspor-ke-jepang",
  "category": "Industri",
  "title": "Jatim Siapkan 414 Lokasi Budidaya Ikan untuk [Ekspor] ke Jepang",
  "deck": "KKP membangun 414 unit budidaya ikan sistem RAS di Jawa Timur, menyasar desa dan pesantren, sebagai bagian target nasional 40.000 titik hingga 2029 sekaligus membuka peluang ekspor lele dan nila ke Jepang.",
  "date": "23 Desember 2026",
  "image": "assets/img/jatim-siapkan-414-lokasi-budidaya-ikan-untuk-ekspor-ke-jepang.jpg",
  "imageV": "mxzwzgdh",
  "tags": [
   "KKP",
   "Budidaya Ikan",
   "Ekspor Jepang",
   "Jawa Timur"
  ],
  "kreditFoto": "Kementerian Kelautan dan Perikanan",
  "sourceUrl": "https://kkp.go.id/news/news-detail/program-budidaya-ikan-tematik-akan-dorong-ekspor-lele-dan-nila-dari-jawa-timur-zXp5.html",
  "sourceLabel": "Kementerian Kelautan dan Perikanan"
 },
 {
  "slug": "avia-tambah-saham-dextone-rp553-36-m-kepemilikan-ke-37-5",
  "category": "Aksi Korporasi",
  "title": "AVIA Tambah Saham Dextone Rp553,36 M: [Kepemilikan] ke 37,5%",
  "deck": "AVIA menambah penyertaan modal di PT Dextone Lemindo senilai Rp553,36 miliar, sehingga kepemilikannya naik dari 16,67% menjadi 37,50%.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AVIA",
   "Dextone Lemindo",
   "penyertaan modal",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_AVIA_E019_ce926e47-f348-46c1-8520-d296f04bfaa6-20261223155546.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mcor-komisaris-independen-mohamad-hasan-mundur",
  "category": "Aksi Korporasi",
  "title": "MCOR: Komisaris Independen Mohamad Hasan [Mundur]",
  "deck": "Mohamad Hasan mundur dari kursi Komisaris Independen MCOR per 22 Desember 2026, masih menunggu restu OJK sebelum disahkan RUPS.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MCOR",
   "komisaris independen",
   "tata kelola perusahaan",
   "CCB Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_MCOR_E019_f91db9bb-ac5f-4230-adf6-8f303b6b94fb-20261223155335.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-smra-suntik-modal-rp60-5-miliar-ke-anak-usaha",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi SMRA: [Suntik Modal] Rp60,5 Miliar ke Anak Usaha",
  "deck": "SMRA menambah modal Rp60,5 miliar ke anak usaha PT Serpong Cipta Kreasi, dilaporkan ke OJK dan BEI pada 23 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMRA",
   "Transaksi Afiliasi",
   "Summarecon Agung",
   "Serpong Cipta Kreasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_SMRA_E019_aa875d67-39ea-47c3-b089-445871a827c8-20261223154137.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pnm-raih-4-pengakuan-kantongi-rating-aaa-dari-fitch",
  "category": "BUMN",
  "title": "PNM Raih 4 Pengakuan, Kantongi Rating [AAA] dari Fitch",
  "deck": "PNM meraih empat pengakuan independen sepanjang 2026, termasuk peringkat tertinggi AAA dari Fitch Ratings Indonesia, menegaskan tata kelola dan transparansi perusahaan.",
  "date": "23 Desember 2026",
  "image": "assets/img/pnm-raih-4-pengakuan-kantongi-rating-aaa-dari-fitch.jpg",
  "imageV": "mxzwzgur",
  "tags": [
   "PNM",
   "Fitch Ratings",
   "BUMN",
   "Ultra Mikro"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485214-pnm-raih-4-pengakuan-bergengsi-2026-dari-ara-hingga-fitch-rating-aaa-perusahaa"
 },
 {
  "slug": "pege-setor-rp50-miliar-ke-pgs-modal-naik-jadi-rp150-miliar",
  "category": "Aksi Korporasi",
  "title": "PEGE Setor Rp50 Miliar ke PGS: [Modal] Naik Jadi Rp150 Miliar",
  "deck": "Panca Global Kapital menyuntik modal Rp50 miliar ke anak usaha Panca Global Sekuritas, modal disetor PGS naik dari Rp100 miliar jadi Rp150 miliar memakai dana rights issue II.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PEGE",
   "Panca Global Kapital",
   "Panca Global Sekuritas",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_PEGE_E019_11396d56-6904-46b5-9bc6-43ffc2511dc9-20261223152726.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-psgo-1-februari-2027-agenda-menyusul-di-pemanggilan",
  "category": "Aksi Korporasi",
  "title": "RUPSLB PSGO 1 Februari 2027: [Agenda Menyusul] di Pemanggilan",
  "deck": "PSGO menjadwalkan RUPSLB pada 1 Februari 2027; agenda lengkap baru akan diumumkan lewat pemanggilan resmi pada 8 Januari 2027.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PSGO",
   "RUPSLB",
   "Palma Serasih",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_PSGO_E001_9dbaa7d7-3f7e-4988-9b5e-caf2815c15fb-20261223145007.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-bbkp-29-januari-2027-usulan-agenda-tutup-31-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BBKP 29 Januari 2027: [Usulan Agenda] Tutup 31 Desember",
  "deck": "Bank KB Indonesia menjadwalkan RUPSLB 29 Januari 2027 di Jakarta, dengan DPS 6 Januari dan batas usulan agenda pemegang saham 31 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBKP",
   "RUPSLB",
   "Bank KB Indonesia",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_BBKP_E001_3a52b905-502e-4200-8a54-fe000c900d58-20261223144121.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tbig-jawab-permintaan-bursa-buyback-lanjut-hingga-29-januari-2027",
  "category": "Aksi Korporasi",
  "title": "TBIG Jawab Permintaan Bursa: [Buyback] Lanjut hingga 29 Januari 2027",
  "deck": "TBIG menjelaskan ke Bursa soal volatilitas transaksi efeknya, menegaskan buyback saham periode 30 Oktober 2026-29 Januari 2027 masih berjalan dan pemegang saham utama tetap mempertahankan kepemilikannya.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TBIG",
   "buyback saham",
   "volatilitas saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_TBIG_E023A_63122835-8b18-4e21-9a5d-f7be856de9fc-20261223144115.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bapi-tower-a-green-cleosa-diubah-jadi-trauma-center",
  "category": "Aksi Korporasi",
  "title": "BAPI: [Tower A] Green Cleosa Diubah Jadi Trauma Center",
  "deck": "Direktur Utama BAPI Ahmad Surahman mengungkap rencana mengubah Tower A Apartemen Green Cleosa menjadi fasilitas kesehatan trauma center dalam Public Expose Tahunan 23 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BAPI",
   "Public Expose",
   "Properti",
   "Green Cleosa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_BAPI_E003_b24f30dc-eeb5-4676-97fb-330663146d4d-20261223143959.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tapg-dirikan-anak-usaha-baru-pt-amerta-agro-nusantara-saham-99-9",
  "category": "Aksi Korporasi",
  "title": "TAPG [Dirikan] Anak Usaha Baru PT Amerta Agro Nusantara, Saham 99,9%",
  "deck": "TAPG mendirikan anak usaha baru, PT Amerta Agro Nusantara (AAN), dengan kepemilikan saham 99,9 persen, efektif sejak 8 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TAPG",
   "anak usaha",
   "Triputra Agro Persada",
   "kelapa sawit"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_TAPG_E019_62144e19-fd08-43ca-a083-0287517b17ba-20261223142613.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "visi-jawab-bursa-soal-volatilitas-direksi-beli-saham-11-november",
  "category": "Aksi Korporasi",
  "title": "VISI Jawab Bursa Soal Volatilitas: [Direksi] Beli Saham 11 November",
  "deck": "VISI menjawab permintaan penjelasan BEI soal volatilitas sahamnya, memastikan tak ada kabar material tersembunyi namun mengonfirmasi pembelian saham oleh salah satu direksi pada 11 November 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VISI",
   "volatilitas saham",
   "kepemilikan saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_VISI_E023A_e73692b6-e94b-4484-9eca-2f6747884a30-20261223141643.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-luncurkan-aksi-antikorupsi-sda-dan-logistik-2027-2028",
  "category": "Makroekonomi",
  "title": "Pemerintah Luncurkan Aksi Antikorupsi [SDA] dan Logistik 2027-2028",
  "deck": "Kemenko Perekonomian mengemban empat aksi pencegahan korupsi 2027-2028, dari tata kelola dagang-logistik hingga integrasi data penerimaan negara sektor sumber daya alam.",
  "date": "23 Desember 2026",
  "image": "assets/img/pasar-tradisional-pagi.jpg",
  "tags": [
   "antikorupsi",
   "tata kelola SDA",
   "Kemenko Perekonomian",
   "Stranas PK"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7317/perkuat-tata-kelola-dan-penerimaan-negara-kemenko-perekonomian-komitmen-jalankan-empat-aksi-pencegahan-korupsi-tahun-20272028",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "tempe-jadi-warisan-unesco-kemendag-genjot-ekspor",
  "category": "Industri",
  "title": "Tempe Jadi Warisan UNESCO, Kemendag Genjot [Ekspor]",
  "deck": "Kemendag mendorong ekspor tempe menyusul pengakuan UNESCO atas Budaya Tempe Indonesia, dengan nilai ekspor Januari-Oktober 2026 tercatat naik 191 persen menjadi USD4,71 juta.",
  "date": "23 Desember 2026",
  "image": "assets/img/pasar-modal.jpg",
  "tags": [
   "Tempe",
   "Ekspor",
   "UNESCO",
   "Kemendag"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/tempe-jadi-warisan-budaya-unesco-kemendag-gencarkan-ekspor",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "obligasi-ii-refi-rp400-miliar-bunga-9-5-peringkat-idbbb",
  "category": "Aksi Korporasi",
  "title": "Obligasi II REFI Rp400 Miliar: [Bunga] 9,5%, Peringkat idBBB-",
  "deck": "REFI mempublikasikan prospektus ringkas Obligasi II Tahun 2027 senilai hingga Rp400 miliar, bunga tetap 9,5 persen per tahun, peringkat idBBB-.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "REFI",
   "obligasi",
   "pasar modal",
   "prospektus"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_REFI_E019_a8b15587-96df-446b-84da-a8a308baab36-20261223132948.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smru-ekuitas-negatif-rp44-8-miliar-per-kuartal-iii-2026",
  "category": "Aksi Korporasi",
  "title": "Paparan Publik SMRU: [Kontrak] Tambang Pengganti Masih Nihil ke 2027",
  "deck": "Public expose SMRU 28 Desember mengungkap manajemen belum dapat kontrak tambang pengganti dan memperkirakan kendala serupa masih berlanjut ke 2027.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMRU",
   "Paparan Publik",
   "Ekuitas Negatif",
   "Tambang Batu Bara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_SMRU_E003_d6ad6326-d08a-47b7-9f47-78b799d4fab2-20261223132938.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-rsgk-18-desember-penjelasan-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "UMA RSGK 18 Desember: [Penjelasan] Tak Ada Info Material",
  "deck": "RSGK menjawab permintaan penjelasan Bursa soal lonjakan transaksi dan penurunan harga sahamnya pada 18 Desember 2026, menegaskan tidak ada fakta material yang belum diungkap.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RSGK",
   "Unusual Market Activity",
   "RS Grha Kedoya",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_RSGK_E023A_c44f6ca5-61b6-4cb7-b320-fd75f91ff4c9-20261223132451.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-zinc-30-desember-rugi-melebar-ke-rp186-4-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose ZINC 30 Desember: [Smelter Pb] Beroperasi, Belum Untung",
  "deck": "Hasil public expose ZINC 30 Desember mengungkap smelter timbal sudah beroperasi namun belum menutup biaya modal, smelter seng belum berproduksi, dan negosiasi investor baru masih berlangsung.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZINC",
   "Public Expose",
   "Smelter Timbal",
   "Kapuas Prima Coal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_ZINC_E003_0a6c2628-3d2c-4243-bd1b-668093cd40b8-20261223130045.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "life-jawab-bursa-free-float-dikaji-pengendali-msi-ganti-nama",
  "category": "Aksi Korporasi",
  "title": "LIFE Jawab Bursa: [Free Float] Dikaji, Pengendali MSI Ganti Nama",
  "deck": "LIFE menjawab permintaan penjelasan BEI soal volatilitas sahamnya: syarat free float masih dikaji, pengendali MSI ganti nama efektif April 2027.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LIFE",
   "Free Float",
   "MSIG Life",
   "Pemegang Saham Pengendali"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_LIFE_E023A_51336902-8f23-404e-a609-ec7e30c2cb62-20261223121827.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lelang-hrme-hotel-hermitage-jakarta-dimenangkan-pt-hmj",
  "category": "Aksi Korporasi",
  "title": "Lelang HRME: Hotel Hermitage Jakarta [Dimenangkan] PT HMJ",
  "deck": "Materi Public Expose HRME ungkap Hotel The Hermitage Jakarta disita lelang oleh pemegang hak cessie Euro Tanada, dimenangkan PT HMJ.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HRME",
   "lelang aset",
   "public expose",
   "Hotel Hermitage"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_HRME_E003_1a6f45ac-b228-44f2-ac57-bb15fef2f4cc-20261223115140.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-iotf-pendapatan-naik-16-utang-turun-75",
  "category": "Aksi Korporasi",
  "title": "Public Expose IOTF: [Margin] Masih Tertekan, Akuisisi Gaia Batal",
  "deck": "Hasil Public Expose IOTF 30 Desember: manajemen pastikan belum ada aksi korporasi besar untuk 2027, meski tetap terbuka pada investor strategis baru.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IOTF",
   "Public Expose",
   "Fox Logger",
   "Akuisisi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_IOTF_E003_2356677d-3e57-42f1-b373-f69514760642-20261223110013.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ggrm-suntik-ssat-rp100-miliar-untuk-tol-kediri-tulungagung",
  "category": "Aksi Korporasi",
  "title": "GGRM Suntik SSAT Rp100 Miliar untuk [Tol] Kediri-Tulungagung",
  "deck": "Gudang Garam menyuntik modal Rp100 miliar ke anak usaha PT Surya Sapta Agung Tol untuk melanjutkan pembangunan Jalan Tol Kediri-Tulungagung.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GGRM",
   "Gudang Garam",
   "Transaksi Afiliasi",
   "Jalan Tol Kediri-Tulungagung"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_GGRM_E019_4d8b1c50-c973-491e-97e5-f7850963d133-20261223105008.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bpjs-ketenagakerjaan-cimb-niaga-permudah-akses-pmi-malaysia",
  "category": "Ketenagakerjaan",
  "title": "BPJS Ketenagakerjaan-CIMB Niaga [Permudah] Akses PMI Malaysia",
  "deck": "BPJS Ketenagakerjaan dan CIMB Niaga membuka kanal digital di Malaysia agar pekerja migran Indonesia bisa mendaftar, bayar iuran, dan klaim tanpa pulang ke Tanah Air.",
  "date": "23 Desember 2026",
  "image": "assets/img/bpjs-ketenagakerjaan-cimb-niaga-permudah-akses-pmi-malaysia.jpg",
  "imageV": "mxzrn1y7",
  "tags": [
   "BPJS Ketenagakerjaan",
   "CIMB Niaga",
   "Pekerja Migran Indonesia",
   "Malaysia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485165-bpjs-ketenagakerjaan-gandeng-cimb-niaga-permudah-akses-pelindungan-pmi-di-malay"
 },
 {
  "slug": "uang-beredar-melambat-ke-8-5-kredit-tumbuh-lebih-kencang",
  "category": "Moneter",
  "title": "Uang Beredar [Melambat] ke 8,5%, Kredit Tumbuh Lebih Kencang",
  "deck": "Bank Indonesia mencatat uang beredar (M2) tumbuh 8,5 persen pada November 2026, melambat dari 9,3 persen di Oktober, sementara kredit perbankan justru naik ke 13,3 persen.",
  "date": "23 Desember 2026",
  "image": "assets/img/konpers-bank.jpg",
  "tags": [
   "Bank Indonesia",
   "Uang Beredar",
   "Kredit Perbankan",
   "M2"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827726.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "rupslb-mtwi-2-februari-2027-rekam-pemegang-saham-8-januari",
  "category": "Aksi Korporasi",
  "title": "RUPSLB MTWI 2 Februari 2027: [Rekam] Pemegang Saham 8 Januari",
  "deck": "RUPSLB MTWI digelar 2 Februari 2027 di Jakarta. Pemegang saham yang tercatat per 8 Januari 2027 berhak hadir dan memberi suara lewat eASY.KSEI.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MTWI",
   "RUPSLB",
   "Rapat Umum Pemegang Saham",
   "Asuransi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_MTWI_E001_1734ce3d-1cbc-4b0e-a290-c324e95c8aaa-20261223095838.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "spin-off-bbri-brins-alihkan-portofolio-syariah-ke-jasindo",
  "category": "Aksi Korporasi",
  "title": "[Spin-off] BBRI: BRINS Alihkan Portofolio Syariah ke Jasindo",
  "deck": "Anak usaha BRI, BRI Asuransi Indonesia (BRINS), mengalihkan seluruh portofolio asuransi umum syariahnya ke Jasindo Syariah, efektif 23 Desember 2026, menuntaskan kewajiban spin-off sebelum tenggat 31 Desember 2026.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBRI",
   "BRINS",
   "asuransi syariah",
   "spin-off"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_BBRI_E019_4e02be0f-66c5-4401-a7c2-83098dd7337d-20261223084126.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-turun-ke-rp2-430-000-per-gram-jelang-nataru",
  "category": "Bisnis",
  "title": "Harga Emas Antam [Turun] ke Rp2.430.000 per Gram Jelang Nataru",
  "deck": "Harga emas Antam turun ke Rp2.430.000 per gram pada 23 Desember 2026, jelang libur Natal dan Tahun Baru. Harga buyback ikut melemah ke Rp2.149.000 per gram.",
  "date": "23 Desember 2026",
  "image": "assets/img/harga-emas-antam-turun-ke-rp2-430-000-per-gram-jelang-nataru.jpg",
  "imageV": "mxzklmwo",
  "tags": [
   "harga emas antam",
   "emas antam",
   "antam",
   "buyback emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485151-merosot-jelang-nataru-harga-emas-antam-hari-ini-23-desember-2026-jadi-rp2430000-per-gram"
 },
 {
  "slug": "esdm-sebut-69-dari-128-cekungan-migas-ri-belum-dieksplorasi",
  "category": "Energi",
  "title": "ESDM Sebut [69] dari 128 Cekungan Migas RI Belum Dieksplorasi",
  "deck": "Kementerian ESDM mencatat baru 20 dari 128 cekungan migas Indonesia yang berproduksi, sementara investasi hulu migas 2026 ditargetkan mencapai US$18,87 miliar.",
  "date": "23 Desember 2026",
  "image": "assets/img/esdm-sebut-69-dari-128-cekungan-migas-ri-belum-dieksplorasi.jpg",
  "imageV": "mxzfto6e",
  "tags": [
   "migas",
   "ESDM",
   "eksplorasi energi",
   "wilayah kerja"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/pacu-eksplorasi-dan-infrastruktur-gas-pemerintah-garap-69-cekungan-migas-yang-belum-terjamah",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "gems-suntik-modal-ems-rp5-29-m-wrl-rp4-46-m-bsa-rp332-5-juta",
  "category": "Aksi Korporasi",
  "title": "GEMS [Suntik Modal] EMS Rp5,29 M, WRL Rp4,46 M, BSA Rp332,5 Juta",
  "deck": "GEMS menambah modal disetor di tiga anak usaha batu baranya, EMS, WRL, dan BSA, senilai total sekitar Rp10,08 miliar lewat tiga akta notaris 22 Desember 2026, dibiayai dari kas internal grup.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GEMS",
   "modal disetor",
   "anak usaha",
   "batu bara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_GEMS_E019_13038f7c-7c7b-492b-87df-770eaa569ec0-20261223073247.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "gtra-suzuyo-rampungkan-akuisisi-519-juta-saham-jadi-27-4",
  "category": "Aksi Korporasi",
  "title": "GTRA: Suzuyo [Rampungkan] Akuisisi 519 Juta Saham, Jadi 27,4%",
  "deck": "Transaksi GTRA rampung 22 Desember 2026: Suzuyo & Co. dari Jepang resmi membeli 519.058.750 saham (27,40%) seharga Rp480 per saham dari dua pemegang saham lokal.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GTRA",
   "Suzuyo & Co.",
   "perubahan pemegang saham",
   "akuisisi saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_GTRA_E019_70184c4f-77e1-4d3e-9bd4-5289669dc70d-20261223073116.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wskt-dicabut-dari-suspensi-23-desember-saham-diperdagangkan-lagi",
  "category": "Aksi Korporasi",
  "title": "WSKT Dicabut dari Suspensi 23 Desember: Saham [Diperdagangkan] Lagi",
  "deck": "Bursa mencabut suspensi saham WSKT mulai sesi pra-pembukaan Rabu, 23 Desember 2026, setelah restrukturisasi empat obligasi disetujui dan kewajiban ke kreditur lain dilunasi.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WSKT",
   "suspensi saham",
   "restrukturisasi obligasi",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_WSKT_B009_e558d9d7-ffc4-47bb-b28a-6af94074f9b4-20261223072933.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bbni-akuisisi-67-saham-brids-rp770-5-miliar-dari-bri",
  "category": "Aksi Korporasi",
  "title": "BBNI [Akuisisi] 67% Saham BRIDS Rp770,5 Miliar dari BRI",
  "deck": "BNI menandatangani perjanjian jual beli bersyarat untuk mengambil alih 67% saham BRI Danareksa Sekuritas senilai Rp770,5 miliar dari BRI.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBNI",
   "BRI Danareksa Sekuritas",
   "Akuisisi",
   "Transaksi Afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_BBNI_E025A_c0082612-f03b-4284-a052-d7bce4868406-20261223000606.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bbri-lepas-67-saham-brids-ke-bni-rp770-5-miliar-afiliasi",
  "category": "Aksi Korporasi",
  "title": "BBRI Lepas 67% Saham BRIDS ke BNI Rp770,5 Miliar [Afiliasi]",
  "deck": "BRI menjual 402 juta saham atau 67% kepemilikannya di BRI Danareksa Sekuritas kepada BNI senilai Rp770,5 miliar, bagian dari program penggabungan sekuritas BUMN oleh Danantara.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBRI",
   "BNI",
   "BRIDS",
   "Danantara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261223_BBRI_E025A_59bfaa72-bfbf-41b3-a9c5-8563fcbaa62b-20261223000417.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ri-kejar-aksesi-oecd-progres-capai-80-persen",
  "category": "Makroekonomi",
  "title": "RI Kejar Aksesi OECD, Progres Capai [80] Persen",
  "deck": "Kemenko Perekonomian melaporkan proses aksesi RI ke OECD sudah 80 persen pada tahap pengumpulan informasi, sembari sejumlah perjanjian dagang internasional mulai berlaku akhir tahun ini.",
  "date": "22 Desember 2026",
  "image": "assets/img/petani-sawah.jpg",
  "tags": [
   "OECD",
   "Perdagangan Internasional",
   "IEU-CEPA",
   "Pertumbuhan Ekonomi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7316/kemenko-perekonomian-dorong-brin-perkuat-kajian-kebijakan-ekonomi-internasional-dan-aksesi-indonesia-ke-oecd",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "ekspor-batu-bara-sawit-dan-besi-wajib-lewat-portal-baru",
  "category": "Industri",
  "title": "Ekspor Batu Bara, Sawit, dan Besi [Wajib] Lewat Portal Baru",
  "deck": "Mulai 1 Januari 2027, dokumen ekspor batu bara, sawit, dan paduan besi wajib lewat portal baru dan diperiksa PT Danantara Sumber Daya Indonesia sebelum masuk ke bea cukai.",
  "date": "22 Desember 2026",
  "image": "assets/img/ekspor-batu-bara-sawit-dan-besi-wajib-lewat-portal-baru.jpg",
  "imageV": "mxyvjana",
  "tags": [
   "ekspor SDA",
   "batu bara",
   "kelapa sawit",
   "Danantara"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kemendag-sosialisasikan-kebijakan-tata-kelola-ekspor-sda-strategis",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "uma-mcas-tegaskan-tak-ada-info-material-ke-bursa",
  "category": "Aksi Korporasi",
  "title": "UMA MCAS: [Tegaskan] Tak Ada Info Material ke Bursa",
  "deck": "MCAS menjawab permintaan penjelasan BEI soal volatilitas sahamnya: tidak ada informasi material, rencana aksi korporasi, atau rencana pemegang saham utama yang belum diungkap.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MCAS",
   "UMA",
   "Bursa Efek Indonesia",
   "Volatilitas Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_MCAS_E023A_a2aa47c4-96c5-438a-bbc9-9c32a2ee36de-20261222223226.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "akuisisi-tmli-oleh-mlpl-dapat-restu-ojk-21-desember",
  "category": "Aksi Korporasi",
  "title": "Akuisisi TMLI oleh MLPL Dapat Restu [OJK], 21 Desember",
  "deck": "OJK menyetujui rencana perubahan kepemilikan TMLI, membuka jalan bagi dua anak usaha Multipolar mengambil alih seluruh sahamnya dari Tokio Marine Jepang dan pemegang saham individu.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MLPL",
   "akuisisi",
   "TMLI",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_MLPL_E019_09882b95-c706-494b-bf65-61496eb9233d-20261222214546.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pertamina-minta-pge-perkuat-bisnis-panas-bumi-berkelanjutan",
  "category": "Energi",
  "title": "Pertamina Minta PGE Perkuat Bisnis [Panas Bumi] Berkelanjutan",
  "deck": "Komisaris Utama Pertamina Mochamad Iriawan menetapkan empat prioritas strategis bagi PGE, dari akselerasi eksplorasi hingga bisnis panas bumi di luar sektor kelistrikan.",
  "date": "22 Desember 2026",
  "image": "assets/img/pertamina-minta-pge-perkuat-bisnis-panas-bumi-berkelanjutan.jpg",
  "imageV": "mxyvjb49",
  "tags": [
   "pertamina",
   "panas bumi",
   "PGE",
   "energi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485084-komut-pertamina-dorong-pge-perkuat-peran-dalam-industri-panas-bumi-global"
 },
 {
  "slug": "wskt-siap-bayar-kupon-obligasi-rp36-miliar-23-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Restrukturisasi Obligasi WSKT: [Jatuh Tempo] Mundur ke 2034, Bunga 5%",
  "deck": "WSKT resmi restrukturisasi obligasi Seri B senilai Rp1,36 triliun: jatuh tempo mundur ke 31 Desember 2034, bunga turun jadi 5 persen per tahun, berlaku efektif 22 Desember 2026.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WSKT",
   "restrukturisasi obligasi",
   "obligasi korporasi",
   "Waskita Karya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_WSKT_E019_37697d5e-299a-4fc4-9417-914deb32dbd7-20261222205342.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pnm-raih-rekor-muri-lewat-19-ribu-pesan-ke-nasabah-mekaar",
  "category": "UMKM",
  "title": "PNM Raih Rekor MURI Lewat [19 Ribu] Pesan ke Nasabah Mekaar",
  "deck": "PNM mencatatkan rekor MURI lewat 19 ribu pesan apresiasi untuk nasabah perempuan program Mekaar dalam rangka Hari Ibu 2026, melampaui target awal 10 ribu pesan.",
  "date": "22 Desember 2026",
  "image": "assets/img/pnm-raih-rekor-muri-lewat-19-ribu-pesan-ke-nasabah-mekaar.jpg",
  "imageV": "mxyvjbjd",
  "tags": [
   "PNM",
   "PNM Mekaar",
   "MURI",
   "Hari Ibu"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485068-rayakan-hari-ibu-pnm-raih-rekor-muri-lewat-19-ribu-pesan-apresiasi-untuk-nasaba"
 },
 {
  "slug": "public-expose-kjen-29-desember-target-pendapatan-2027-rp4-70-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose KJEN 29 Desember: [Target] Pendapatan 2027 Rp4,70 Miliar",
  "deck": "KJEN memaparkan kinerja 9 bulan 2026 dan target pendapatan Rp4,70 miliar untuk 2027 dalam Public Expose Tahunan, 29 Desember 2026.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KJEN",
   "Public Expose",
   "Logistik",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_KJEN_E003_0962a845-d220-4455-958f-6f9e6b5129bc-20261222201209.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fmfn-direktur-hery-susanto-dermawan-mundur-keputusan-di-rups",
  "category": "Aksi Korporasi",
  "title": "FMFN: Direktur Hery Susanto Dermawan Mundur, [Keputusan] di RUPS",
  "deck": "Direktur FMFN Hery Susanto Dermawan mengundurkan diri pada 22 Desember 2026. Keputusan final soal pengunduran itu akan diambil dalam RUPS yang jadwalnya belum ditentukan.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FMFN",
   "pergantian direksi",
   "KB Finansia Multi Finance",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_FMFN_E019_1ed519c0-bce9-428d-ac02-5b593a6ae856-20261222201204.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pertamina-beri-beasiswa-untuk-anak-pengemudi-ojol",
  "category": "BUMN",
  "title": "Pertamina Beri [Beasiswa] untuk Anak Pengemudi Ojol",
  "deck": "Pertamina Patra Niaga memberi beasiswa pendidikan bagi anak mitra pengemudi ojek online dalam acara MyPertamina Fair Festival 2026 di Bekasi.",
  "date": "22 Desember 2026",
  "image": "assets/img/pertamina-beri-beasiswa-untuk-anak-pengemudi-ojol.jpg",
  "imageV": "mxyvjbwe",
  "tags": [
   "Pertamina",
   "Beasiswa",
   "Ojek Online",
   "MyPertamina"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485054-pertamina-patra-niaga-berikan-beasiswa-untuk-anak-mitra-pengemudi-ojol"
 },
 {
  "slug": "bulog-hubungkan-sistem-bayar-ke-bank-rintis-atm-beras",
  "category": "BUMN",
  "title": "BULOG Hubungkan Sistem Bayar ke Bank, Rintis [ATM Beras]",
  "deck": "Perum BULOG menyambungkan sistem keuangannya langsung ke bank BRI dan BNI, lalu mulai menguji alat pembaca e-KTP yang digadang jadi cikal bakal pengambilan beras bantuan secara bertahap.",
  "date": "22 Desember 2026",
  "image": "assets/img/bulog-hubungkan-sistem-bayar-ke-bank-rintis-atm-beras.jpg",
  "imageV": "mxyq55si",
  "tags": [
   "BULOG",
   "ATM Beras",
   "digitalisasi pangan",
   "e-KTP Reader"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/22/bulog-luncurkan-host-to-host-dan-e-ktp-reader-percepat-transaksi-keuangan-hingga-gagas-atm-beras-bagi-masyarakat/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "bahlil-luncurkan-14-aksi-antikorupsi-energi-2027-2028",
  "category": "Energi",
  "title": "Bahlil Luncurkan [14 Aksi] Antikorupsi Energi 2027-2028",
  "deck": "Pemerintah meluncurkan 14 Aksi Pencegahan Korupsi 2027-2028 untuk sektor energi, tambang, dan hilirisasi, menyasar perizinan hingga penerimaan negara dari sumber daya alam.",
  "date": "22 Desember 2026",
  "image": "assets/img/bahlil-luncurkan-14-aksi-antikorupsi-energi-2027-2028.jpg",
  "imageV": "mxyq57hc",
  "tags": [
   "antikorupsi",
   "ESDM",
   "hilirisasi",
   "KPK"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/kekayaan-alam-untuk-rakyat-bahlil-perkuat-komitmen-antikorupsi-di-sektor-energi-dan-hilirisasi-",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "serikat-pekerja-pertamina-minta-tinjau-ulang-rencana-arnantara",
  "category": "BUMN",
  "title": "Serikat Pekerja Pertamina Minta [Tinjau Ulang] Rencana Arnantara",
  "deck": "FSPPB dan serikat pekerja Pertamina meminta pemerintah meninjau ulang rencana pengalihan armada PIS, PTK, dan PPN ke Arnantara agar rantai pasok BBM dan gas tidak terpecah.",
  "date": "22 Desember 2026",
  "image": "assets/img/serikat-pekerja-pertamina-minta-tinjau-ulang-rencana-arnantara.jpg",
  "imageV": "mxyq57uq",
  "tags": [
   "FSPPB",
   "Pertamina",
   "Arnantara",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/485038-fsppb-sarankan-sinergi-operasional-tanpa-pengalihan-armada-ke-arnantara"
 },
 {
  "slug": "dfam-piutang-bni-rp29-7-m-atas-buana-karya-sugiartha-dialihkan",
  "category": "Aksi Korporasi",
  "title": "DFAM: Piutang BNI Rp29,7 M atas Buana Karya Sugiartha [Dialihkan]",
  "deck": "BNI mengalihkan piutang macet PT Buana Karya Sugiartha senilai Rp29,75 miliar ke pihak ketiga lewat cessie, efektif 17 Desember 2026.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DFAM",
   "BNI",
   "cessie",
   "Buana Karya Sugiartha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_DFAM_E019_be2d8ef5-dead-4ecf-9ff8-b28b85e18af3-20261222191034.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dfam-utang-dafam-mataram-rp51-m-dialihkan-ke-cessie-edy-selamat",
  "category": "Aksi Korporasi",
  "title": "DFAM: Utang Dafam Mataram Rp51 M Dialihkan ke [Cessie] Edy Selamat",
  "deck": "BNI mengalihkan piutang macet PT Dafam Mataram International senilai Rp51,02 miliar ke Edy Selamat lewat skema cessie, menyusul tiga surat somasi sejak akhir 2024.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DFAM",
   "BNI",
   "cessie",
   "Dafam Mataram International"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_DFAM_E019_12c7f1fd-9cef-470c-8ee0-6941218c5f87-20261222191018.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "krya-direktur-dan-sekper-nadira-kamil-mundur-rups-menyusul",
  "category": "Aksi Korporasi",
  "title": "KRYA: Direktur dan Sekper Nadira Kamil [Mundur], RUPS Menyusul",
  "deck": "Direktur KRYA yang merangkap Sekretaris Perusahaan, Nadira Kamil, mengajukan pengunduran diri efektif 18 Desember 2026; RUPS akan memutuskan nasib jabatan direksinya.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KRYA",
   "pengunduran diri direktur",
   "sekretaris perusahaan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_KRYA_E019_69c69ca1-7af6-4927-a3ac-4d43ee24ccb1-20261222175418.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-mcor-digelar-28-januari-2027-agenda-menyusul",
  "category": "Aksi Korporasi",
  "title": "RUPSLB MCOR Digelar 28 Januari 2027, [Agenda] Menyusul",
  "deck": "Bank China Construction Bank Indonesia (MCOR) menjadwalkan RUPSLB pada 28 Januari 2027, tapi agenda rapat belum diungkap dalam pengumuman ini.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MCOR",
   "RUPSLB",
   "Bank China Construction Bank Indonesia",
   "perbankan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_MCOR_E001_1596688e-ef57-4e89-b341-f2af4c06b3c5-20261222174527.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-ibst-rp111-04-per-saham-cair-13-januari",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim IBST Rp150 Miliar: [Cair] 13 Januari",
  "deck": "IBST menetapkan total dividen interim tahun buku 2026 sebesar Rp150,00 miliar, setara Rp111,04 per saham, dibayarkan 13 Januari 2027.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IBST",
   "dividen interim",
   "BEI",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_IBST_E019_878e5059-8ebc-4e49-808a-4d2fdca245e2-20261222174311.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jelang-nataru-harga-beras-dan-minyak-goreng-di-cimahi-stabil",
  "category": "BUMN",
  "title": "Jelang Nataru, Harga Beras dan Minyak Goreng di Cimahi [Stabil]",
  "deck": "Direktur Utama BULOG memantau Pasar Atas Baru Cimahi dan menyebut harga beras serta minyak goreng terkendali jelang Natal dan Tahun Baru, meski harga cabai berfluktuasi akibat hujan.",
  "date": "22 Desember 2026",
  "image": "assets/img/jelang-nataru-harga-beras-dan-minyak-goreng-di-cimahi-stabil.jpg",
  "imageV": "mxyktskc",
  "tags": [
   "BULOG",
   "harga pangan",
   "Nataru",
   "cadangan beras"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/20/dirut-bulog-sidak-pasar-atas-cimahi-harga-beras-dan-minyak-goreng-stabil-jelang-nataru/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "bulog-jabar-lampaui-target-pengadaan-siap-hadapi-2027",
  "category": "BUMN",
  "title": "BULOG Jabar [Lampaui] Target Pengadaan, Siap Hadapi 2027",
  "deck": "BULOG Jawa Barat mencatat realisasi pengadaan gabah dan beras 2026 sebesar 104 persen dari target, sembari menyiapkan 32 mitra penggilingan di delapan wilayah untuk pengadaan 2027.",
  "date": "22 Desember 2026",
  "image": "assets/img/bulog-jabar-lampaui-target-pengadaan-siap-hadapi-2027.jpg",
  "imageV": "mxyktvb7",
  "tags": [
   "BULOG",
   "Beras",
   "Jawa Barat",
   "Pengadaan Pangan"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/20/bulog-jawa-barat-capai-104-target-pengadaan-perkuat-kolaborasi-mitra-makloon-hadapi-2027/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "oasa-laksanakan-private-placement-103-9-juta-saham-rp154-6-jan-2027",
  "category": "Aksi Korporasi",
  "title": "OASA Laksanakan [Private Placement] 103,9 Juta Saham Rp154/6 Jan 2027",
  "deck": "OASA akan menerbitkan 103,9 juta saham baru tanpa hak memesan efek terlebih dahulu pada 6 Januari 2027, seharga Rp154 per saham, senilai Rp16 miliar.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OASA",
   "private placement",
   "penambahan modal",
   "Maharaksa Biru Energi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_OASA_E008_df330de8-87bf-4ee7-a31b-22d9471da50d-20261222173900.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bkpm-petakan-peluang-investasi-kelautan-us-15-3-miliar",
  "category": "Industri",
  "title": "BKPM Petakan Peluang Investasi Kelautan [US$15,3 Miliar]",
  "deck": "Kementerian Investasi dan Hilirisasi/BKPM memetakan potensi investasi US$15,3 miliar di sektor kelautan-perikanan lewat peta jalan hilirisasi 28 komoditas strategis.",
  "date": "22 Desember 2026",
  "image": "assets/img/bkpm-petakan-peluang-investasi-kelautan-us-15-3-miliar.jpg",
  "imageV": "mxykty49",
  "tags": [
   "Ekonomi Biru",
   "Hilirisasi",
   "BKPM",
   "Kelautan Perikanan"
  ],
  "kreditFoto": "Kementerian Investasi dan Hilirisasi/BKPM",
  "sourceUrl": "https://bkpm.go.id/id/info/siaran-pers/wamen-todotua-dorong-ekonomi-biru-dan-hilirisasi-kelautan-perikanan-buka-peluang-investasi-usd-15-3-miliar",
  "sourceLabel": "Kementerian Investasi dan Hilirisasi/BKPM"
 },
 {
  "slug": "danantara-jadi-perantara-tunggal-ekspor-sda-2027",
  "category": "BUMN",
  "title": "Danantara Jadi Perantara [Tunggal] Ekspor SDA 2027",
  "deck": "Tiga Permendag baru mengatur ekspor batu bara, sawit, dan feroaloi mulai 2027, dengan PT Danantara Sumber Daya Indonesia sebagai perantara tunggal yang memvalidasi dan memantau transaksi ekspor.",
  "date": "22 Desember 2026",
  "image": "assets/img/danantara-jadi-perantara-tunggal-ekspor-sda-2027.jpg",
  "imageV": "mxyku0h0",
  "tags": [
   "ekspor SDA",
   "Danantara",
   "batu bara",
   "sawit"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/mendag-busan-pastikan-ekspor-sda-strategis-tahun-depan-tetap-lancar",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "pnmp-terbitkan-obligasi-sukuk-orange-rp1-22-t-efektif-8-jan-2027",
  "category": "Aksi Korporasi",
  "title": "PNMP Terbitkan Obligasi-Sukuk Orange Rp1,22 T: [Efektif] 8 Jan 2027",
  "deck": "PNM menerbitkan obligasi tahap V Rp435,03 miliar dan sukuk mudharabah tahap VI Rp787,975 miliar, dengan pencatatan di BEI dijadwalkan 18 Januari 2027.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PNMP",
   "obligasi",
   "sukuk mudharabah",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_PNMP_E021_48adf341-9db5-4164-96ab-5ea3dc45c258-20261222172916.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sukuk-bank-jatuh-tempo-18-jan-2027-pelunasan-rp500-m-siap",
  "category": "Aksi Korporasi",
  "title": "Sukuk BANK Jatuh Tempo 18 Jan 2027: [Pelunasan] Rp500 M Siap",
  "deck": "Bank Aladin Syariah menyatakan sudah menyiapkan dana Rp500 miliar dari kas internal untuk melunasi pokok Sukuk Wakalah Berkelanjutan I Tahap I 2025 yang jatuh tempo 18 Januari 2027.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BANK",
   "sukuk",
   "Bank Aladin Syariah",
   "obligasi syariah"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_BANK_E019_3fec3ec4-171a-46e5-8d62-ebb0bc4229d6-20261222172747.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupst-kedua-arti-21-des-direksi-agus-baskoro-jadi-dirut-utama",
  "category": "Aksi Korporasi",
  "title": "RUPST Kedua ARTI 21 Des: [Direksi] Agus Baskoro Jadi Dirut Utama",
  "deck": "RUPST Tahunan Kedua ARTI menyetujui susunan direksi dan komisaris baru efektif 21 Desember 2026, berlaku lima tahun hingga 2031.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARTI",
   "RUPST",
   "Pergantian Direksi",
   "Opini Audit"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_ARTI_E036_f8d50dac-058d-41bf-b624-2cc9b3d9ba3a-20261222172044.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "toba-tbae-pangkas-modal-disetor-rp1-22-triliun-restrukturisasi",
  "category": "Aksi Korporasi",
  "title": "TOBA: TBAE Pangkas Modal Disetor Rp1,22 Triliun [Restrukturisasi]",
  "deck": "Anak usaha TOBA, PT Toba Bara Energi (TBAE), memangkas modal disetornya dari Rp1,47 triliun menjadi Rp251,84 miliar, efektif 20 Desember 2026.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOBA",
   "transaksi afiliasi",
   "transaksi material",
   "TBAE"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_TOBA_E019_0550cea0-6772-488a-ba3e-ae64c22b92de-20261222171707.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-klin-29-des-rugi-pendapatan-semester-i-anjlok-76-7",
  "category": "Aksi Korporasi",
  "title": "Public Expose KLIN 29 Des: [Rugi] Pendapatan Semester I Anjlok 76,7%",
  "deck": "Materi Public Expose Tahunan 2026 KLIN menunjukkan pendapatan semester I turun 76,7% jadi Rp1,1 miliar dan laba kotor berbalik rugi Rp732,6 juta; acara publik dijadwalkan 29 Desember 2026.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KLIN",
   "Public Expose",
   "kinerja keuangan",
   "rugi bersih"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_KLIN_E003_8b93f5b4-e517-4a9f-bb5d-6b82e3caee23-20261222171606.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-alka-tidak-ada-rencana-aksi-korporasi-atau-info-material",
  "category": "Aksi Korporasi",
  "title": "UMA ALKA: [Tidak Ada] Rencana Aksi Korporasi atau Info Material",
  "deck": "ALKA menjawab surat BEI soal volatilitas transaksi sahamnya: tidak ada info material, rencana aksi korporasi, atau perubahan rencana pemegang saham utama.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ALKA",
   "UMA",
   "Bursa Efek Indonesia",
   "Volatilitas Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_ALKA_E023A_b66d47bf-39ab-4903-a815-c61c19d5228f-20261222170658.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-wisl-rp55-76-miliar-penawaran-mulai-23-desember",
  "category": "Aksi Korporasi",
  "title": "Obligasi WISL Rp55,76 Miliar: [Penawaran] Mulai 23 Desember",
  "deck": "WISL menawarkan Obligasi Berkelanjutan II Tahap I Rp55,76 miliar bunga 8,50 persen, masa penawaran 23 Desember 2026-4 Januari 2027, dana untuk melunasi utang bank anak usaha Indotruck Utama.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WISL",
   "obligasi",
   "Indotruck Utama",
   "refinancing"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_WISL_E019_ad1b5c99-5115-4627-92c2-eaf2e353276e-20261222162718.pdf",
  "sourceLabel": "IDX"
 }
];
