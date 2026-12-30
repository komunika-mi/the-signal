// Indeks ramping untuk beranda dan berita.html: kartu + pencarian saja,
// tanpa badan artikel. Diturunkan dari articles.js oleh bake-root.mjs -
// jangan diedit manual, dan JANGAN memuat articles.js dari halaman mana
// pun: 45% isinya tidak pernah dipakai browser dan ukurannya tumbuh
// mengikuti arsip.
var ARTICLES = [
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
  "title": "RUPSLB MEJA 3 Feb 2027: [Rights Issue] Danai Akuisisi Tambang Rp1,2 T",
  "deck": "MEJA akan menerbitkan hingga 4,7 miliar saham baru senilai Rp1,34 triliun untuk mengambil alih 45% saham tambang batu bara TCP senilai Rp1,2 triliun. RUPSLB digelar 3 Februari 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEJA",
   "rights issue",
   "transaksi material",
   "akuisisi tambang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261228_MEJA_E019_aa118389-9d44-4074-93fe-08c644b894dd-20261228233902.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-meja-3-feb-2027-right-issue-rp1-34-t-untuk-akuisisi-tambang",
  "category": "Aksi Korporasi",
  "title": "RUPSLB MEJA 3 Feb 2027: [Right Issue] Rp1,34 T untuk Akuisisi Tambang",
  "deck": "MEJA berencana right issue sebanyak-banyaknya 4,7 miliar saham senilai Rp1,34 triliun untuk mengambil alih 45% PT Trimata Coal Perkasa senilai Rp1,2 triliun, RUPSLB digelar 3 Februari 2027.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEJA",
   "right issue",
   "RUPSLB",
   "akuisisi tambang"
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
  "title": "RUPSLB WOMF 22 Desember: Paulus [Presiden Direktur], Johan Direktur",
  "deck": "RUPSLB WOMF 22 Desember 2026 menyetujui Ir. Paulus Cholot Janala naik dari Direktur menjadi Presiden Direktur, efektif setelah izin OJK, dan mengangkat Johan Halim sebagai direktur baru hingga 2029.",
  "date": "28 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WOMF",
   "RUPSLB",
   "Direksi",
   "Pergantian Direksi"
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
  "image": "assets/img/wisatawan-kopi.jpg",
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
  "image": "assets/img/buruh-pabrik.jpg",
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
  "image": "assets/img/pabrik-gula.jpg",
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
  "title": "Public Expose PTPS 30 Des: [Laba Bersih] 9M2026 Rp25,6 Miliar",
  "deck": "Materi public expose tahunan PTPS memuat laba bersih 9M2026 naik 7,7% jadi Rp25,6 miliar, arus kas operasi melonjak 37,5%, tanpa utang bank.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPS",
   "sawit",
   "public expose",
   "laporan keuangan"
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
  "image": "assets/img/warung-makan.jpg",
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
  "title": "Public Expose PACK: Laba Bersih [Rp294 M] di 8M26, Ekuitas 50x",
  "deck": "Materi public expose PACK ungkap laba bersih Rp294,1 miliar pada 8 bulan 2026, berbalik dari rugi Rp18,1 miliar, serta rincian penggunaan dana rights issue Rp8,18 triliun.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PACK",
   "rights issue",
   "nikel",
   "laporan keuangan"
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
  "title": "Public Expose CTTH 30 Desember: Rugi 2026 [Melebar] jadi Rp34,9 M",
  "deck": "Materi Public Expose Tahunan 2026 CTTH memproyeksikan rugi bersih Rp34,86 miliar, melebar dari Rp20,74 miliar pada 2025, dengan penjualan baru 60 persen dari target.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CTTH",
   "Citatah Tbk",
   "Public Expose",
   "kinerja keuangan"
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
  "image": "assets/img/pasar-beras.jpg",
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
  "image": "assets/img/tambang-mineral.jpg",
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
  "title": "SMRU: [Ekuitas Negatif] Rp44,8 Miliar per Kuartal III 2026",
  "deck": "Materi paparan publik SMRU 30 Desember 2026 menyebut ekuitas negatif Rp44,8 miliar di kuartal III 2026, setelah kontrak tambang terhenti sejak September 2025 belum tergantikan dan pendapatan anjlok.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMRU",
   "ekuitas negatif",
   "public expose",
   "pertambangan"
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
  "title": "Public Expose ZINC 30 Desember: [Rugi] Melebar ke Rp186,4 M",
  "deck": "Materi public expose 2026 ZINC menunjukkan penjualan 9M26 naik ke Rp106 miliar, namun rugi bersih melebar ke Rp186,4 miliar dan ekuitas tergerus ke Rp175,5 miliar.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZINC",
   "Kapuas Prima Coal",
   "Public Expose",
   "Smelter"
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
  "title": "Public Expose IOTF: Pendapatan Naik 16%, [Utang] Turun 75%",
  "deck": "Materi Public Expose IOTF ungkap pendapatan 9M 2026 tumbuh 16% dan utang susut 75%, tapi beban operasional melonjak hingga memangkas laba usaha hampir separuh.",
  "date": "23 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IOTF",
   "Public Expose",
   "kinerja keuangan",
   "Fox Logger"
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
  "image": "assets/img/pasar-tradisional-pagi.jpg",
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
 },
 {
  "slug": "inkp-teken-ajb-37-bidang-tanah-karawang-afiliasi-sejak-2023",
  "category": "Aksi Korporasi",
  "title": "INKP Teken AJB 37 Bidang Tanah Karawang, [Afiliasi] Sejak 2023",
  "deck": "INKP menandatangani akta jual beli 37 bidang tanah di Karawang pada 21 Desember 2026, bagian dari transaksi afiliasi yang sudah diumumkan sejak Maret 2023.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INKP",
   "transaksi afiliasi",
   "akuisisi tanah",
   "Karawang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_INKP_E019_4809f625-59ce-4588-91d6-cbfdc9dcaf3d-20261222161817.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "divestasi-sbg-bipi-rp1-79-triliun-tenggat-diperpanjang-ke-2027",
  "category": "Aksi Korporasi",
  "title": "Divestasi SBG BIPI Rp1,79 Triliun: Tenggat [Diperpanjang] ke 2027",
  "deck": "BIPI amendemen perjanjian jual beli 99,90% saham SBG ke BMB: tenggat penyelesaian mundur ke 21 Juni 2027, jumlah saham disesuaikan jadi 1.781.217 lembar, nilai transaksi tetap Rp1,79 triliun.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BIPI",
   "divestasi",
   "SBG",
   "BMB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_BIPI_E019_0e122c65-4ce6-47ed-aef3-95daf6d4544a-20261222160109.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "area-jawab-bursa-soal-volatilitas-saham-tidak-ada-aksi-korporasi",
  "category": "Aksi Korporasi",
  "title": "AREA Jawab Bursa soal Volatilitas Saham: [Tidak Ada] Aksi Korporasi",
  "deck": "Menanggapi permintaan penjelasan Bursa atas volatilitas transaksi saham, AREA menyatakan tidak ada informasi material baru dan tidak ada rencana aksi korporasi dalam tiga bulan ke depan.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AREA",
   "UMA",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_AREA_E023A_a4c7846b-edfb-483f-a462-383bf0614967-20261222153011.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ranc-jawab-permintaan-bursa-tak-ada-fakta-material-baru",
  "category": "Aksi Korporasi",
  "title": "RANC Jawab Permintaan Bursa: [Tak Ada] Fakta Material Baru",
  "deck": "Supra Boga Lestari menegaskan tak ada informasi material tersembunyi di balik volatilitas sahamnya, menyusul RUPSLB 9 Desember yang menyetujui perluasan bidang usaha.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RANC",
   "Supra Boga Lestari",
   "Volatilitas Saham",
   "Keterbukaan Informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_RANC_E023A_d08425c3-2170-44ae-b3d8-e410ad6ab0f5-20261222152906.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lion-teken-perubahan-kredit-bca-limit-rp35-miliar",
  "category": "Aksi Korporasi",
  "title": "LION Teken Perubahan Kredit BCA: [Limit] Rp35 Miliar",
  "deck": "Lion Metal Works menandatangani perubahan fasilitas kredit multiguna dengan BCA senilai Rp35 miliar untuk memperkuat arus kas, berlaku hingga November 2027.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LION",
   "Bank BCA",
   "fasilitas kredit",
   "likuiditas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_LION_E019_125ae396-cb3c-45e1-ad4e-dca9dc7c2154-20261222151331.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "merger-jsmr-rp4-18-triliun-lmj-tol-digabung-ke-jtt",
  "category": "Aksi Korporasi",
  "title": "[Merger] JSMR Rp4,18 Triliun: LMJ-TOL Digabung ke JTT",
  "deck": "JTT menggabungkan dua anak usahanya, LMJ dan TOL, dalam transaksi afiliasi senilai Rp4,18 triliun berdasarkan nilai ekuitas per 30 November 2026.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JSMR",
   "Transaksi Afiliasi",
   "Merger",
   "Jasa Marga"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_JSMR_E025A_b2f8cc38-fd86-4aac-835f-68e55434869b-20261222143622.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pengawasan-kemendag-baru-47-persen-usaha-patuh-aturan-dagang",
  "category": "Bisnis",
  "title": "Pengawasan Kemendag: Baru [47] Persen Usaha Patuh Aturan Dagang",
  "deck": "Kemendag memberi penghargaan ke daerah dan UMK, tapi data pengawasannya sendiri menunjukkan kepatuhan pelaku usaha dan barang beredar masih di bawah separuh.",
  "date": "22 Desember 2026",
  "image": "assets/img/pengawasan-kemendag-baru-47-persen-usaha-patuh-aturan-dagang.jpg",
  "imageV": "mxye8hwb",
  "tags": [
   "Kemendag",
   "pengawasan pasar",
   "sertifikat halal",
   "perlindungan konsumen"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/perkuat-perlindungan-konsumen-kemendag-apresiasi-daerah-dan-umk",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "uma-klas-22-desember-tak-ada-informasi-material-baru",
  "category": "Aksi Korporasi",
  "title": "UMA KLAS 22 Desember: [Tak Ada] Informasi Material Baru",
  "deck": "Merespons surat BEI soal lonjakan transaksi saham periode 11-21 Desember 2026, KLAS menyatakan tak ada informasi material tersembunyi maupun rencana aksi korporasi dalam waktu dekat.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KLAS",
   "UMA",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_KLAS_E023A_016703e4-5aa9-499c-97ad-422db94d45e0-20261222134751.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tender-wajib-andi-pjs-tawar-rp30-saham-maks-rp120-m-mto",
  "category": "Aksi Korporasi",
  "title": "Tender Wajib ANDI: PJS Tawar Rp30/Saham, Maks Rp120 M [MTO]",
  "deck": "PT Puncak Jaya Sejahtera wajib menawar beli saham publik ANDI sebanyak-banyaknya 4 miliar lembar seharga Rp30 per saham, mulai 23 Desember 2026 hingga 21 Januari 2027.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ANDI",
   "tender offer",
   "akuisisi",
   "Puncak Jaya Sejahtera"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_ANDI_E019_27dfa3e8-57b3-45b6-8921-f4056d9af3d9-20261222134337.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "doss-dematerialisasi-saham-warkat-tenggat-konversi-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "DOSS: [Dematerialisasi] Saham Warkat, Tenggat Konversi 6 Mei 2030",
  "deck": "PT Global Sukses Digital Tbk (DOSS) mewajibkan pemegang saham berbentuk sertifikat fisik mengembalikan dan mengonversinya, dengan batas waktu 6 Mei 2030.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOSS",
   "dematerialisasi saham",
   "pemegang saham",
   "POJK 9/2025"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_DOSS_E019_fdb9c4c6-5a22-45bd-ad57-511a8cd95117-20261222132220.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemeringkatan-fore-pefindo-tetapkan-ida-stabil",
  "category": "Aksi Korporasi",
  "title": "Pemeringkatan FORE: PEFINDO Tetapkan [idA] Stabil",
  "deck": "PEFINDO menetapkan peringkat korporasi idA dengan prospek stabil untuk FORE, berlaku 10 September 2026 hingga 1 September 2027.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FORE",
   "PEFINDO",
   "pemeringkatan korporasi",
   "rating idA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_FORE_E019_602699d1-c464-4899-84c0-900dcdb28cae-20261222131716.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-kdsi-rp25-per-saham-cair-20-januari-2027",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim KDSI Rp25 per Saham, [Cair] 20 Januari 2027",
  "deck": "KDSI membagikan dividen interim Rp40,5 miliar atau Rp25 per saham untuk tahun buku berjalan hingga September 2026, dibayarkan 20 Januari 2027.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KDSI",
   "dividen interim",
   "dividen tunai",
   "jadwal corporate action"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_KDSI_E007_fa09ae0d-ef9c-4dfa-a598-242f4c43c142-20261222131359.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "indonesia-siapkan-portal-data-untuk-tinjauan-dagang-wto-2028",
  "category": "Global",
  "title": "Indonesia Siapkan [Portal] Data untuk Tinjauan Dagang WTO 2028",
  "deck": "Kemendag meluncurkan portal digital untuk menyiapkan Tinjauan Kebijakan Perdagangan Indonesia ke-8 di WTO pada 2028, delapan tahun setelah peninjauan terakhir pada 2020.",
  "date": "22 Desember 2026",
  "image": "assets/img/indonesia-siapkan-portal-data-untuk-tinjauan-dagang-wto-2028.jpg",
  "imageV": "mxya0db0",
  "tags": [
   "WTO",
   "Kemendag",
   "Trade Policy Review",
   "Perdagangan Internasional"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/perkuat-transparansi-indonesia-di-wto-kemendag-luncurkan-portal-tpr-indonesia-ke-8",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "kontrak-peledakan-okas-us-13-juta-diperpanjang-hingga-2028",
  "category": "Aksi Korporasi",
  "title": "Kontrak Peledakan OKAS US$13 Juta: [Diperpanjang] hingga 2028",
  "deck": "OKAS memperpanjang kontrak jasa peledakan tambang senilai sekitar US$13 juta hingga akhir 2028, sembari menyiapkan pabrik booster baru yang ditargetkan beroperasi kuartal II 2027.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OKAS",
   "Ancora Indonesia Resources",
   "kontrak pertambangan",
   "pabrik booster"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_OKAS_E019_4c5fa829-5eb6-44c0-bd92-79f88f606cd4-20261222115924.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kkgi-rp129-miliar-transaksi-afiliasi-sewa-plts-ke-pts-15-tahun",
  "category": "Aksi Korporasi",
  "title": "KKGI Rp129 Miliar: [Transaksi Afiliasi] Sewa PLTS ke PTS 15 Tahun",
  "deck": "KHE, anak usaha KKGI, menyewakan pembangkit surya ke PT Prakarsa Tani Sejati senilai Rp86,82 miliar selama 15 tahun, dibiayai pinjaman Rp17,5 miliar dari PTS sendiri.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KKGI",
   "transaksi afiliasi",
   "PLTS",
   "Khatulistiwa Hidro Energi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_KKGI_E025A_2817fe26-3dd5-481f-a65c-252779fc79aa-20261222103045.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-kias-28-januari-2027-jadwal-ditetapkan-agenda-menyusul",
  "category": "Aksi Korporasi",
  "title": "RUPSLB KIAS 28 Januari 2027: [Jadwal] Ditetapkan, Agenda Menyusul",
  "deck": "KIAS menjadwalkan RUPSLB pada 28 Januari 2027, pemegang saham berhak hadir adalah yang tercatat per 4 Januari 2027. Agenda rapat belum diumumkan.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KIAS",
   "RUPSLB",
   "Keramika Indonesia Assosiasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_KIAS_E001_024be089-40fc-4df2-b98a-041743741a71-20261222100930.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-bltz-28-januari-2027-jadwal-ditetapkan-dps-4-januari",
  "category": "Aksi Korporasi",
  "title": "RUPSLB BLTZ 28 Januari 2027: [Jadwal] Ditetapkan, DPS 4 Januari",
  "deck": "Graha Layar Prima (BLTZ) menjadwalkan RUPSLB 28 Januari 2027, dengan tanggal pencatatan pemegang saham 4 Januari dan batas usulan agenda 30 Desember 2026.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BLTZ",
   "RUPSLB",
   "Graha Layar Prima",
   "CGV"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261222_BLTZ_E001_3969774b-0a2a-4a60-a373-3cd3f158eb09-20261222094109.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-stagnan-di-rp2-458-000-per-gram",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Stagnan] di Rp2.458.000 per Gram",
  "deck": "Harga emas Antam tak bergerak dari kemarin, tetap Rp2.458.000 per gram, sementara harga buyback juga stagnan di Rp2.187.000 per gram.",
  "date": "22 Desember 2026",
  "image": "assets/img/harga-emas-antam-stagnan-di-rp2-458-000-per-gram.jpg",
  "imageV": "mxy3k1g8",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "buyback emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484930-harga-emas-antam-hari-ini-22-desember-2026-tak-bergerak-tetap-di-angka-rp2458000-per-gram"
 },
 {
  "slug": "harga-pangan-jelang-natal-telur-rp30-600-per-kg",
  "category": "Makroekonomi",
  "title": "Harga Pangan Jelang Natal, Telur [Rp30.600] per Kg",
  "deck": "PIHPS Nasional Bank Indonesia mencatat harga telur ayam ras Rp30.600 dan bawang merah Rp42.500 per kilogram pada 22 Desember 2026, jelang Natal.",
  "date": "22 Desember 2026",
  "image": "assets/img/harga-pangan-jelang-natal-telur-rp30-600-per-kg.jpg",
  "imageV": "mxy3k1t5",
  "tags": [
   "harga pangan",
   "PIHPS",
   "Natal 2026",
   "harga telur"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484927-harga-pangan-hari-ini-22-desember-2026-jelang-natal-telur-rp30600-per-kilogram-hingga-bawang-merah-rp42500-per-kilogram"
 },
 {
  "slug": "runs-direksi-suhartono-jual-6-66-juta-saham-hak-suara-0-61",
  "category": "Aksi Korporasi",
  "title": "RUNS: Direksi Suhartono [Jual] 6,66 Juta Saham, Hak Suara 0,61%",
  "deck": "Direktur RUNS Suhartono melepas 6.665.400 saham seharga Rp50 per lembar, menurunkan hak suaranya dari 1,29% menjadi 0,61%.",
  "date": "22 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RUNS",
   "Global Sukses Solusi",
   "laporan kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-22122026-9401-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-tapioka-mahal-zulhas-janji-normal-usai-panen-raya",
  "category": "Industri",
  "title": "Harga Tapioka [Mahal], Zulhas Janji Normal Usai Panen Raya",
  "deck": "Lonjakan harga tepung tapioka dipicu kelangkaan singkong akibat kemarau panjang. Menko Pangan Zulkifli Hasan memperkirakan harga kembali normal dalam satu hingga dua bulan begitu panen raya tiba.",
  "date": "22 Desember 2026",
  "image": "assets/img/harga-tapioka-mahal-zulhas-janji-normal-usai-panen-raya.jpg",
  "imageV": "mxxtv4w3",
  "tags": [
   "tapioka",
   "singkong",
   "zulkifli hasan",
   "amran sulaiman"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484901-harga-tapioka-meroket-menko-pangan-ungkap-penyebabnya"
 },
 {
  "slug": "investasi-kek-tembus-rp382-triliun-serap-330-ribu-pekerja",
  "category": "Industri",
  "title": "Investasi KEK Tembus [Rp382] Triliun, Serap 330 Ribu Pekerja",
  "deck": "Pemerintah memaparkan capaian 25 Kawasan Ekonomi Khusus senilai Rp382,1 triliun investasi dan 330 ribu tenaga kerja, sembari menyiapkan dorongan baru menjelang 2027.",
  "date": "21 Desember 2026",
  "image": "assets/img/industri-tekstil.jpg",
  "tags": [
   "KEK",
   "Investasi",
   "Hilirisasi",
   "IEU-CEPA"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7315/perkuat-pemerataan-ekonomi-dan-daya-saing-industri-pemerintah-dorong-akselerasi-investasi-di-kek",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "udang-impor-ekuador-tekan-petambak-babel-harga-diminta-stabil",
  "category": "Industri",
  "title": "Udang Impor Ekuador Tekan Petambak Babel, Harga Diminta [Stabil]",
  "deck": "Banjir udang impor Ekuador sejak 2025 menekan harga udang lokal di Bangka Belitung, memaksa sebagian tambak berhenti beroperasi akibat biaya produksi yang tak lagi tertutup.",
  "date": "21 Desember 2026",
  "image": "assets/img/udang-impor-ekuador-tekan-petambak-babel-harga-diminta-stabil.jpg",
  "imageV": "mxxj0asd",
  "tags": [
   "udang",
   "Bangka Belitung",
   "impor",
   "petambak"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484891-petambak-babel-minta-pemerintah-stabilkan-harga-udang"
 },
 {
  "slug": "public-expose-bsml-28-desember-target-pendapatan-naik-20-di-2027",
  "category": "Aksi Korporasi",
  "title": "Public Expose BSML 28 Desember: [Target] Pendapatan Naik 20% di 2027",
  "deck": "BSML menyampaikan materi Public Expose Tahunan ke BEI untuk acara 28 Desember 2026, memuat kinerja 9 bulan 2026 dan target pertumbuhan pendapatan 20 persen pada 2027.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BSML",
   "Public Expose",
   "Pelayaran",
   "Kinerja Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_BSML_E003_0e3c65a8-71f4-4c1a-805d-7662e1581f0b-20261221233226.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ekonom-indef-phe-perlu-perluas-teknologi-migas-ke-blok-lain",
  "category": "Energi",
  "title": "Ekonom INDEF: PHE Perlu Perluas Teknologi [Migas] ke Blok Lain",
  "deck": "Ekonom INDEF mendorong PHE memperluas teknologi tepat guna dari Sanga-Sanga ke wilayah kerja lain untuk mendongkrak produksi migas dan menekan impor.",
  "date": "21 Desember 2026",
  "image": "assets/img/ekonom-indef-phe-perlu-perluas-teknologi-migas-ke-blok-lain.jpg",
  "imageV": "mxxj0bbm",
  "tags": [
   "migas",
   "Pertamina Hulu Energi",
   "Kalimantan Timur",
   "impor energi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484888-ekonom-dorong-phe-terapkan-inovasi-teknologi-di-seluruh-wilayah-kerja"
 },
 {
  "slug": "ibst-perbarui-fasilitas-kredit-rp2-triliun-jaminan-protelindo",
  "category": "Aksi Korporasi",
  "title": "IBST Perbarui Fasilitas Kredit Rp2 Triliun, [Jaminan] Protelindo",
  "deck": "IBST memperoleh sub-limit pinjaman Rp1 triliun dari total fasilitas kelompok usaha Rp2 triliun ke Bank SMBC Indonesia, dijamin penuh oleh induk usaha Protelindo tanpa perlu persetujuan RUPS.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IBST",
   "Transaksi Material",
   "Protelindo",
   "Transaksi Afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_IBST_E025B_65488600-2314-4ff0-b576-64551c17ed5e-20261221230548.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pege-direksi-tambah-2-92-juta-saham-suara-jadi-7-46",
  "category": "Aksi Korporasi",
  "title": "PEGE: Direksi Tambah 4,72 Juta Saham Dua Tahap, Suara jadi 7,46%",
  "deck": "Dokumen baru mengungkap Optimus Vision Global lebih dulu menambah 1,8 juta saham pada 3 Desember 2026, sebelum tambahan 2,92 juta saham pada 18 Desember; hak suara naik dari 7,34% jadi 7,46%.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PEGE",
   "laporan kepemilikan saham",
   "Optimus Vision Global",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-21122026-9704-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "supr-perpanjang-fasilitas-mufg-rp2-5-triliun-jatuh-tempo-2027",
  "category": "Aksi Korporasi",
  "title": "SUPR Perpanjang Fasilitas MUFG Rp2,5 Triliun, [Jatuh Tempo] 2027",
  "deck": "SUPR, Protelindo, Iforte, dan IBST memperpanjang fasilitas pinjaman Rp2,5 triliun dari MUFG Bank hingga 30 November 2027, dengan jaminan perusahaan dari Protelindo.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SUPR",
   "transaksi material",
   "MUFG Bank",
   "Protelindo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_SUPR_E025B_455d4c51-4800-4c23-a73e-187534eeed32-20261221215603.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-rayakan-hut-ke-131-soroti-keberlanjutan-bisnis",
  "category": "BUMN",
  "title": "BRI Rayakan HUT ke-131, Soroti [Keberlanjutan] Bisnis",
  "deck": "BRI genap 131 tahun pada 16 Desember 2026 dan menegaskan kembali komitmen membuka akses keuangan bagi rakyat kecil sejak berdiri di Purwokerto tahun 1895.",
  "date": "21 Desember 2026",
  "image": "assets/img/bri-rayakan-hut-ke-131-soroti-keberlanjutan-bisnis.jpg",
  "imageV": "mxxew83r",
  "tags": [
   "BRI",
   "BBRI",
   "HUT BRI",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484878-131-tahun-bersama-rakyat-bri-terus-tumbuh-dan-berkontribusi-memajukan-negeri"
 },
 {
  "slug": "wins-direksi-nely-layanto-tambah-2-22-juta-saham-hak-suara-0-947",
  "category": "Aksi Korporasi",
  "title": "WINS: Direksi Nely Layanto [Tambah] 2,22 Juta Saham, Hak Suara 0,947%",
  "deck": "Direksi WINS Nely Layanto menambah kepemilikan 2.228.200 saham lewat reinvestasi dividen, hak suara naik dari 0,898% menjadi 0,947%.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WINS",
   "Laporan Kepemilikan Saham",
   "Direksi",
   "Wintermar Offshore Marine"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-21122026-9043-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "crab-gugat-bank-mandiri-soal-dugaan-54-cek-tanda-tangan-palsu",
  "category": "Aksi Korporasi",
  "title": "CRAB [Gugat] Bank Mandiri Soal Dugaan 54 Cek Tanda Tangan Palsu",
  "deck": "CRAB mendaftarkan gugatan ke PN Jakarta Selatan terkait penagihan kredit Rp124,4 miliar yang disebut berasal dari 54 cek bertandatangan palsu.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CRAB",
   "Toba Surimi Industries",
   "Bank Mandiri",
   "gugatan hukum"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_CRAB_E019_6fb1447c-04b9-4131-bc5c-3b296b1410c4-20261221204128.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sqmi-cgs-international-tambah-43-8-juta-saham-suara-16-02",
  "category": "Aksi Korporasi",
  "title": "SQMI: CGS International [Tambah] 43,8 Juta Saham, Suara 16,02%",
  "deck": "CGS International Securities Singapore menambah kepemilikan di SQMI 43,8 juta saham pada 15 Desember 2026, hak suaranya naik dari 15,74% menjadi 16,02%.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SQMI",
   "Wilton Makmur Indonesia",
   "kepemilikan saham",
   "CGS International"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-21122026-2368-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-futr-23-desember-kbli-rencana-jadi-holding-energi",
  "category": "Aksi Korporasi",
  "title": "RUPSLB FUTR 23 Desember: [KBLI] Rencana Jadi Holding Energi",
  "deck": "FUTR mengajukan penambahan dua klasifikasi usaha baru, Aktivitas Perusahaan Induk dan Administrasi Kantor, untuk disetujui dalam RUPSLB 23 Desember 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FUTR",
   "RUPSLB",
   "KBLI",
   "energi terbarukan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_FUTR_E019_a9eb094f-f954-4de5-916e-509547d265bb-20261221193831.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bcap-siapkan-dana-rp24-4-miliar-lunasi-obligasi-19-jan-2027",
  "category": "Aksi Korporasi",
  "title": "BCAP Siapkan [Dana] Rp24,4 Miliar Lunasi Obligasi 19 Jan 2027",
  "deck": "MNC Kapital Indonesia (BCAP) menyatakan telah menyiapkan dana Rp24,375 miliar untuk melunasi Obligasi Berkelanjutan IV Tahap I 2023 Seri B yang jatuh tempo 19 Januari 2027.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BCAP",
   "obligasi",
   "MNC Kapital Indonesia",
   "pelunasan obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_BCAP_E019_21cb754d-8b90-4ccc-ae00-66c2f4c9b619-20261221184755.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jatuh-tempo-obligasi-iiff-22-desember-pelunasan-rp245-06-miliar",
  "category": "Aksi Korporasi",
  "title": "Jatuh Tempo Obligasi IIFF 22 Desember: [Pelunasan] Rp245,06 Miliar",
  "deck": "Obligasi IIFF02BCN1 senilai Rp245,06 miliar jatuh tempo 22 Desember 2026. IIF akan melunasinya lewat refinancing atau fasilitas kredit cadangan.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IIFF",
   "obligasi jatuh tempo",
   "IIF",
   "pasar obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_IIFF_B012_91f24ae5-d452-4f7a-a45c-15a266a3cd39-20261221183148.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "agii-obligasi-rp63-3-miliar-jatuh-tempo-22-desember-dana-siap",
  "category": "Aksi Korporasi",
  "title": "AGII: Obligasi Rp63,3 Miliar [Jatuh Tempo] 22 Desember, Dana Siap",
  "deck": "PT Samator Indo Gas Tbk memastikan dana Rp63,3 miliar sudah tersedia untuk melunasi obligasi dan sukuk ijarah yang jatuh tempo 22 Desember 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AGII",
   "obligasi",
   "sukuk ijarah",
   "Samator Indo Gas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_AGII_B012_dca60b35-e64c-455f-9481-357bf3a1d3c8-20261221183140.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pengalihan-saham-treasuri-ecii-8-95-dijual-30-des-31-mar-2027",
  "category": "Aksi Korporasi",
  "title": "Pengalihan Saham Treasuri ECII 8,95%: [Dijual] 30 Des-31 Mar 2027",
  "deck": "ECII berencana menjual seluruh atau sebagian 119,45 juta saham treasuri (8,95%) mulai 30 Desember 2026 hingga 31 Maret 2027 untuk memenuhi syarat free float minimum.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ECII",
   "saham treasuri",
   "free float",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_ECII_E019_36d89bba-c51c-4f74-a376-447835655ef0-20261221180400.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "divestasi-tlkm-telkomsigma-lepas-collega-rp304-9-m-ke-vela",
  "category": "Aksi Korporasi",
  "title": "Divestasi TLKM: Telkomsigma Lepas Collega [Rp304,9 M] ke Vela",
  "deck": "Telkomsigma, anak usaha Telkom, menuntaskan penjualan 70% saham PT Collega Inti Pratama senilai Rp304,9 miliar kepada Vela Indonesia One pada 21 Desember 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TLKM",
   "Telkomsigma",
   "divestasi",
   "Vela Software"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_TLKM_E019_2b2d7ebb-4b60-412e-b666-950e117e23b1-20261221180205.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sapx-dirikan-anak-usaha-baru-modal-rp100-juta",
  "category": "Aksi Korporasi",
  "title": "SAPX Dirikan [Anak Usaha] Baru, Modal Rp100 Juta",
  "deck": "SAPX mendirikan anak usaha baru, PT Satria Antaran Prima Express, dengan modal disetor Rp100 juta untuk memperluas bisnis kurir dan logistik.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SAPX",
   "anak usaha",
   "transaksi afiliasi",
   "ekspansi usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_SAPX_E019_9e6b8335-3e51-43f4-bc7f-aa27599e7c52-20261221180010.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupst-krya-28-desember-panggilan-ketiga-usai-kuorum-gagal-2-kali",
  "category": "Aksi Korporasi",
  "title": "RUPST KRYA 28 Desember: [Kuorum Tercapai] Laporan Tahunan Disahkan",
  "deck": "RUPST Ketiga KRYA akhirnya mencapai kuorum 30,66 persen pada 28 Desember 2026 setelah dua kali gagal, menyetujui bulat laporan tahunan 2025 dan remunerasi direksi-komisaris Rp200 juta untuk 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KRYA",
   "RUPST",
   "Kuorum",
   "Remunerasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_KRYA_E002_a7a074bf-8862-417d-94b8-9f1e563afc2d-20261221175137.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-tgra-ekuitas-turun-47-8-imbas-impairment-aset",
  "category": "Aksi Korporasi",
  "title": "RUPSLB TGRA 11 Januari 2027: [Private Placement] Rp210 Miliar",
  "deck": "RUPSLB TGRA dijadwalkan 11 Januari 2027 membahas private placement Rp10 per saham senilai Rp210 miliar untuk melunasi utang bank dan direksi perseroan.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TGRA",
   "private placement",
   "RUPSLB",
   "public expose"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_TGRA_E003_44a6052b-1c1e-4685-b9b2-9a42c4d96d23-20261221175122.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kontrak-pltmg-itma-rp315-3-miliar-menang-tender-10-tahun",
  "category": "Aksi Korporasi",
  "title": "Kontrak PLTMG ITMA Rp315,3 Miliar: [Menang] Tender 10 Tahun",
  "deck": "ITMA lewat anak usaha IEA memenangkan tender sewa PLTMG dari PT Imbang Tata Alam senilai Rp315,3 miliar untuk 10 tahun, mulai 23 Desember 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ITMA",
   "kontrak",
   "PLTMG",
   "tender"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_ITMA_E019_e29ad89c-d069-4012-a4e5-ac0379b0ecad-20261221174324.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "voks-jawab-bursa-laba-9m26-rp14-66-m-berbalik-dari-rugi",
  "category": "Aksi Korporasi",
  "title": "VOKS Jawab Bursa: Laba 9M26 Rp14,66 M, [Berbalik] dari Rugi",
  "deck": "VOKS jelaskan ke BEI: laba 9M-2026 Rp14,66 miliar, berbalik dari rugi Rp18,36 miliar tahun lalu, menanggapi permintaan penjelasan bursa soal pergerakan harga saham.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VOKS",
   "Voksel Electric",
   "Permintaan Penjelasan Bursa",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_VOKS_E023A_a14a5737-d888-45a9-b3a4-826e30f75446-20261221174247.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tender-wajib-idea-nawasena-tawar-355-juta-saham-rp66-lembar",
  "category": "Aksi Korporasi",
  "title": "Tender Wajib IDEA: Nawasena [Tawar] 355 Juta Saham Rp66/Lembar",
  "deck": "PT Nawasena Nugra Investama, pengendali baru IDEA, menawarkan beli maksimal 355,1 juta saham publik (33,42%) seharga Rp66 per saham mulai 22 Desember 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IDEA",
   "tender offer",
   "pengambilalihan",
   "Nawasena Nugra Investama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_IDEA_E010_a844e21b-4462-4d3e-ac18-2d4aacb7b1a8-20261221174149.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fasilitas-kredit-cbre-us-6-5-juta-lunasi-utang-ke-superkrane",
  "category": "Aksi Korporasi",
  "title": "Fasilitas Kredit CBRE US$6,5 Juta: [Lunasi] Utang ke Superkrane",
  "deck": "CBRE meneken fasilitas kredit revolving senilai US$6,5 juta dari Maybank untuk melunasi promissory note ke PT Superkrane Mitra Utama Tbk dan modal kerja.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBRE",
   "fasilitas kredit",
   "Maybank",
   "Superkrane"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_CBRE_E019_7385d889-7fc2-467a-ae56-884d56d7cad8-20261221174121.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "laporan-kuartal-iii-hrme-rugi-melonjak-ke-rp294-6-miliar",
  "category": "Aksi Korporasi",
  "title": "Laporan Kuartal III HRME: [Rugi] Melonjak ke Rp294,6 Miliar",
  "deck": "Rugi bersih HRME melonjak jadi Rp294,59 miliar pada kuartal III 2026, dari Rp5,7 miliar tahun lalu, seiring beban lain-lain besar dan penjualan aset tetap untuk melunasi utang bank.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HRME",
   "laporan keuangan",
   "rugi bersih",
   "properti"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-90154418-60b2-43e8-82a2-8ff802770bf6-1/FinancialStatement-2026-III-HRME.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "arko-teken-pinjaman-rp50-miliar-dari-bank-permata-modal-kerja",
  "category": "Aksi Korporasi",
  "title": "ARKO Teken Pinjaman Rp50 Miliar dari Bank Permata [Modal Kerja]",
  "deck": "Arkora Hydro menandatangani perjanjian pembiayaan senilai Rp50 miliar dengan Bank Permata untuk modal kerja, efektif 21 Desember 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARKO",
   "Arkora Hydro",
   "pinjaman",
   "Bank Permata"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_ARKO_E019_b370efb9-18dd-4cdd-8ed6-848cedc0bcca-20261221171204.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "r-i-pertahankan-peringkat-utang-indonesia-di-bbb",
  "category": "Makroekonomi",
  "title": "R&I Pertahankan Peringkat Utang Indonesia di [BBB+]",
  "deck": "Lembaga pemeringkat R&I asal Jepang mempertahankan peringkat utang Indonesia di BBB+, outlook stabil, di tengah proyeksi defisit transaksi berjalan yang melebar karena harga minyak dunia naik.",
  "date": "21 Desember 2026",
  "image": "assets/img/jalan-tol-konstruksi.jpg",
  "tags": [
   "R&I",
   "peringkat kredit",
   "Bank Indonesia",
   "BBB+"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827526.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "paparan-publik-cnma-28-desember-laba-bersih-9m26-turun-17-4",
  "category": "Aksi Korporasi",
  "title": "Paparan Publik CNMA: [Free Float] Cuma 8%, Syarat 12,5%",
  "deck": "Hasil Paparan Publik CNMA 28 Desember mengungkap porsi saham publik perseroan baru 8%, di bawah syarat minimum 12,5% yang berlaku Maret 2027, tanpa kejelasan langkah penyelesaian.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CNMA",
   "Cinema XXI",
   "Free Float",
   "Paparan Publik"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_CNMA_E003_4eec27c9-9f9e-4ba4-b8ed-37aa9372a2fa-20261221165139.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pico-akuisisi-aset-rp30-3-miliar-kapasitas-drum-plastik-bertambah",
  "category": "Aksi Korporasi",
  "title": "PICO Akuisisi Aset Rp30,3 Miliar: [Kapasitas] Drum Plastik Bertambah",
  "deck": "PICO membeli mesin blow moulding, moulding, dan bangunan pabrik senilai total Rp30,3 miliar dari dua pemasok, salah satunya distributor afiliasi, untuk menambah kapasitas produksi drum plastik.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PICO",
   "Pembelian Aset",
   "Transaksi Afiliasi",
   "Kapasitas Produksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_PICO_E019_30085e5b-dc50-4aba-8430-b384a52dee40-20261221164615.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penurunan-modal-dmlp-rp40-miliar-best-terima-rp4-miliar",
  "category": "Aksi Korporasi",
  "title": "Penurunan Modal DMLP Rp40 Miliar: BEST [Terima] Rp4 Miliar",
  "deck": "DMLP memangkas modal disetor dari Rp857,76 miliar menjadi Rp817,76 miliar. BEST yang memegang 10% saham menerima pengembalian Rp4 miliar tanpa ada perubahan porsi kepemilikan.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BEST",
   "DMLP",
   "penurunan modal",
   "fakta material"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_BEST_E019_0656578b-d675-4556-9dd3-5cade70db5f8-20261221163112.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ship-jawab-permintaan-bursa-17-desember-tak-ada-fakta-material",
  "category": "Aksi Korporasi",
  "title": "SHIP Jawab Permintaan Bursa 17 Desember: [Tak Ada] Fakta Material",
  "deck": "Manajemen SHIP menyatakan tidak ada fakta material atau rencana aksi korporasi yang memicu lonjakan volatilitas transaksi sahamnya, merespons permintaan penjelasan BEI tertanggal 17 Desember 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SHIP",
   "volatilitas saham",
   "keterbukaan informasi",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_SHIP_E023A_f8af7f73-cfee-4046-8df9-8c3b8a79b0ed-20261221161425.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmhmetd-i-inet-target-ftth-mundur-ke-akhir-2031",
  "category": "Aksi Korporasi",
  "title": "PMHMETD I INET: Target FTTH [Mundur] ke Akhir 2031",
  "deck": "INET menggeser target penyelesaian jaringan FTTH 2 juta homepass di Bali dan Lombok dari akhir 2027 menjadi akhir 2031, akibat kendala pengadaan perangkat.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INET",
   "PMHMETD I",
   "FTTH",
   "realisasi dana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_INET_E019_9791faa4-0d1c-43cc-8e43-4ab56e17dab3-20261221161126.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "srtg-edwin-soeryadjaya-tambah-3-1-juta-saham-suara-jadi-36-23",
  "category": "Aksi Korporasi",
  "title": "SRTG: Edwin Soeryadjaya [Tambah] 3,1 Juta Saham, Suara Jadi 36,23%",
  "deck": "Komisaris SRTG Edwin Soeryadjaya membeli 3.100.800 saham lewat dua transaksi tidak langsung pada 17-18 Desember 2026, hak suaranya naik jadi 36,2262%.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SRTG",
   "Saratoga Investama Sedaya",
   "Edwin Soeryadjaya",
   "laporan kepemilikan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-21122026-7569-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tapg-george-oetomo-tambah-150-000-saham-suara-jadi-0-2713",
  "category": "Aksi Korporasi",
  "title": "TAPG: George Oetomo [Tambah] 150.000 Saham, Suara Jadi 0,2713%",
  "deck": "Direksi TAPG George Oetomo membeli 150.000 saham tidak langsung pada 16 Desember 2026 seharga Rp1.645 per saham, hak suara naik tipis ke 0,2713%.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TAPG",
   "Triputra Agro Persada",
   "laporan kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-21122026-3090-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sukuk-ijarah-inet-target-ftth-mundur-dari-2027-ke-2031",
  "category": "Aksi Korporasi",
  "title": "Obligasi I INET: Target [FTTH] Juga Mundur ke Akhir 2031",
  "deck": "INET menegaskan penundaan target 800.000 homepass FTTH di Kalimantan Barat dari akhir 2027 ke akhir 2031 turut berlaku atas dana hasil Obligasi I, setelah sebelumnya dilaporkan untuk Sukuk Ijarah I.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INET",
   "Obligasi I",
   "Sukuk Ijarah",
   "FTTH"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_INET_E019_3846fdfc-6841-4317-bb1f-f0af06944f88-20261221155501.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "epmt-jawab-bursa-harga-turun-4-53-opsi-free-float-dikaji",
  "category": "Aksi Korporasi",
  "title": "EPMT Jawab Bursa: Harga Turun [4,53%], Opsi Free Float Dikaji",
  "deck": "Saham EPMT turun ke Rp2.530 di tengah lonjakan transaksi pada 17 Desember, emiten sebut tak ada info material baru dan masih mengkaji opsi aksi korporasi untuk penuhi aturan free float.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EPMT",
   "Enseval Putera Megatrading",
   "Free Float",
   "Volatilitas Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_EPMT_E023A_b7cea85d-1da1-49a2-9325-7133d13b4288-20261221154141.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wbsa-suntik-modal-rp82-5-miliar-ke-bil-lanjut-ke-bmi-rp80-m",
  "category": "Aksi Korporasi",
  "title": "WBSA [Suntik Modal] Rp82,5 Miliar ke BIL, Lanjut ke BMI Rp80 M",
  "deck": "WBSA menambah penyertaan modal Rp82,5 miliar ke anak usaha PT BIL, yang kemudian menyuntik Rp80 miliar ke PT BMI untuk memperkuat modal kerja keduanya.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WBSA",
   "penyertaan modal",
   "anak usaha",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_WBSA_E019_36a97982-d634-4e9f-9afb-e4388715a5b7-20261221152836.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "doid-rencana-tambang-2027-187-juta-bcm-produksi-pulih-75",
  "category": "Aksi Korporasi",
  "title": "DOID: Rencana Tambang 2027 187 Juta Bcm, [Produksi] Pulih 75%",
  "deck": "BUMA menetapkan Rencana Tambang 2027 sekitar 187 juta bcm ekuivalen, target semester I 2027 naik 12,3 persen dari 2026, seiring pemulihan produksi kuartal IV 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOID",
   "BUMA Internasional Grup",
   "rencana tambang 2027",
   "pertambangan batu bara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_DOID_E019_a671605a-0886-48b7-b690-74e79d0aab73-20261221143043.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inai-jelaskan-ke-bursa-free-float-turun-haiyanto-8-96",
  "category": "Aksi Korporasi",
  "title": "INAI Jelaskan ke Bursa: [Free Float] Turun, Haiyanto 8,96%",
  "deck": "INAI menjelaskan ke BEI bahwa saham beredar bebas turun karena reklasifikasi kepemilikan Haiyanto 8,96%, dan mengoreksi laporan bulanan Maret-Oktober 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INAI",
   "free float",
   "kepemilikan saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_INAI_E023A_70d42b49-1df8-4ef9-83a5-711252b9e39c-20261221142545.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-perkuat-peran-mantri-untuk-umkm-di-usia-ke-131",
  "category": "UMKM",
  "title": "BRI Perkuat Peran [Mantri] untuk UMKM di Usia ke-131",
  "deck": "Di usia ke-131, BRI memperkuat peran Mantri sebagai ujung tombak pembiayaan mikro, seiring kredit UMKM tembus Rp1.250 triliun atau 75,9 persen dari total kredit per September 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/bri-perkuat-peran-mantri-untuk-umkm-di-usia-ke-131.jpg",
  "imageV": "mxx48ecy",
  "tags": [
   "BRI",
   "UMKM",
   "Mantri",
   "kredit mikro"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484834-131-tahun-melayani-masyarakat-bri-tingkatkan-peran-mantri-untuk-kemajuan-umkm"
 },
 {
  "slug": "ekspor-batu-bara-sawit-paduan-besi-wajib-lapor-via-nadi",
  "category": "Bisnis",
  "title": "Ekspor Batu Bara, Sawit, Paduan Besi Wajib Lapor via [NADI]",
  "deck": "Kemendag mewajibkan eksportir batu bara, sawit, dan paduan besi melapor lewat Portal NADI mulai 1 Januari 2027, dengan Danantara sebagai perantara tunggal ekspor.",
  "date": "21 Desember 2026",
  "image": "assets/img/bisnis-resto.jpg",
  "tags": [
   "Kemendag",
   "Ekspor SDA",
   "Portal NADI",
   "Danantara"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kemendag-terbitkan-tiga-aturan-perubahan-ekspor-sda-strategis",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "bi-dan-hong-kong-resmikan-transaksi-rupiah-renminbi-langsung",
  "category": "Moneter",
  "title": "BI dan Hong Kong Resmikan Transaksi [Rupiah]-Renminbi Langsung",
  "deck": "Bank Indonesia dan otoritas moneter Hong Kong meresmikan kerangka transaksi memakai Rupiah dan Renminbi offshore, melibatkan 17 bank di Indonesia dan 19 bank di Hong Kong.",
  "date": "21 Desember 2026",
  "image": "assets/img/rupiah-kurs.jpg",
  "tags": [
   "Bank Indonesia",
   "Hong Kong Monetary Authority",
   "Transaksi Mata Uang Lokal",
   "QRIS"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827426.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "psdn-paparan-publik-29-des-private-placement-1-08-miliar-saham",
  "category": "Aksi Korporasi",
  "title": "PSDN Paparan Publik 29 Des: [Private Placement] 1,08 Miliar Saham",
  "deck": "PSDN berencana menerbitkan 1,08 miliar saham baru tanpa HMETD untuk restrukturisasi utang, dibahas dalam paparan publik di Hotel Millennium Jakarta, 29 Desember 2026.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PSDN",
   "Paparan Publik",
   "Restrukturisasi Utang",
   "Private Placement"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_PSDN_E003_ccfd723b-5459-40f9-96e4-13e81819ce06-20261221134419.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pnm-perkuat-perlindungan-data-nasabah-kpps-8",
  "category": "UMKM",
  "title": "PNM Perkuat [Perlindungan] Data Nasabah KPPS 8%",
  "deck": "PNM menegaskan komitmen menjaga data pribadi lebih dari 2 juta nasabah program pembiayaan perempuan prasejahtera KPPS bersuku bunga 8 persen, seiring penguatan tata kelola perusahaan.",
  "date": "21 Desember 2026",
  "image": "assets/img/pnm-perkuat-perlindungan-data-nasabah-kpps-8.jpg",
  "imageV": "mxwwo41i",
  "tags": [
   "PNM",
   "KPPS",
   "UMKM",
   "data pribadi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484830-jaga-kepercayaan-jutaan-nasabah-kpps-8-pnm-perkuat-sistem-perlindungan-data"
 },
 {
  "slug": "dooh-jawab-bursa-usai-saham-anjlok-22-55-right-issue-jalan-terus",
  "category": "Aksi Korporasi",
  "title": "DOOH Jawab Bursa Usai Saham Anjlok 22,55%: [Right Issue] Jalan Terus",
  "deck": "DOOH menjelaskan ke BEI bahwa anjloknya saham 22,55% sejak 8 Desember bukan dipicu info tersembunyi; rencana right issue dan konversi utang SII tetap berjalan.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOOH",
   "right issue",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_DOOH_E023A_fbc93476-9c44-459b-ba38-d53dc19373a2-20261221131856.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lmsh-fasilitas-kredit-maybank-diperpanjang-hingga-21-januari-2027",
  "category": "Aksi Korporasi",
  "title": "LMSH: Fasilitas Kredit Maybank [Diperpanjang] hingga 21 Januari 2027",
  "deck": "Lionmesh Prima (LMSH) memperpanjang fasilitas kredit LC/SKBDN Rp20 miliar dan rekening koran Rp2 miliar dari Maybank selama satu bulan, berlaku sampai 21 Januari 2027.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LMSH",
   "Lionmesh Prima",
   "kredit perbankan",
   "Maybank"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_LMSH_E019_b5a08299-3774-4dbf-9963-826ea96cc6e5-20261221115616.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hbat-jawab-permintaan-bursa-tidak-ada-info-material-baru",
  "category": "Aksi Korporasi",
  "title": "HBAT Jawab Permintaan Bursa: [Tidak Ada] Info Material Baru",
  "deck": "PT Minahasa Membangun Hebat Tbk (HBAT) menegaskan tak ada informasi material yang disembunyikan maupun rencana aksi korporasi, menjawab permintaan penjelasan BEI atas volatilitas transaksi sahamnya.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HBAT",
   "UMA",
   "Bursa Efek Indonesia",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_HBAT_E023A_09935293-9499-4250-af2f-59639176bc16-20261221115435.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nsss-samuel-sekuritas-jual-383-13-juta-saham-hak-suara-ke-40-21",
  "category": "Aksi Korporasi",
  "title": "NSSS: Samuel Sekuritas [Jual] 383,13 Juta Saham, Hak Suara ke 40,21%",
  "deck": "Samuel Sekuritas Indonesia, pelapor berstatus direksi NSSS, menjual 383,13 juta saham pada 18 Desember 2026 seharga Rp675 per saham untuk pencairan repo, hak suara turun ke 40,21%.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NSSS",
   "kepemilikan saham",
   "repo saham",
   "Samuel Sekuritas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-21122026-8282-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "doid-jawab-bei-arus-kas-2027-kurang-obligasi-lunas-28-desember",
  "category": "Aksi Korporasi",
  "title": "DOID Jawab BEI: Arus Kas 2027 [Kurang], Obligasi Lunas 28 Desember",
  "deck": "Penjelasan resmi BOLD ke Bursa: kas tahun 2027 diproyeksikan tak cukup menutup seluruh pokok utang jatuh tempo, namun pelunasan obligasi 28 Desember dipastikan tepat waktu.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOID",
   "BOLD",
   "obligasi",
   "going concern"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_DOID_E023A_8c268931-7c4e-40b9-bd07-fda448648e34-20261221105629.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sukuk-medp-jatuh-tempo-18-jan-2027-pelunasan-rp176-miliar-siap",
  "category": "Aksi Korporasi",
  "title": "Sukuk MEDP Jatuh Tempo 18 Jan 2027: [Pelunasan] Rp176 Miliar Siap",
  "deck": "PT Medco Power Indonesia (MEDP) menyatakan dana pelunasan pokok dan kupon Sukuk Wakalah senilai Rp175,995 miliar yang jatuh tempo 18 Januari 2027 sudah tersedia di rekening giro perusahaan.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEDP",
   "Sukuk Wakalah",
   "Medco Power Indonesia",
   "Obligasi Jatuh Tempo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_MEDP_E019_3958abef-59c4-411e-ba2f-abc326a98f18-20261221100457.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "drma-komisaris-noel-jual-650-000-saham-hak-suara-jadi-1-94",
  "category": "Aksi Korporasi",
  "title": "DRMA: Komisaris Noel [Jual] 650.000 Saham, Hak Suara Jadi 1,94%",
  "deck": "Komisaris DRMA Noel Aelyo Laras Kusuma Negara menjual 650.000 saham secara bertahap pada kisaran harga Rp920-Rp940, hak suaranya turun tipis ke 1,94 persen.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DRMA",
   "kepemilikan saham",
   "komisaris",
   "divestasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-21122026-5313-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mglv-hentikan-layanan-ke-pelanggan-ikuti-aturan-ekspor-as",
  "category": "Aksi Korporasi",
  "title": "MGLV: [Hentikan] Layanan ke Pelanggan Ikuti Aturan Ekspor AS",
  "deck": "NexAI (MGLV) menegaskan kepatuhan terhadap aturan ekspor AS dan menghentikan layanan ke sejumlah pelanggan pusat data sesuai aturan itu, tanpa merinci identitas maupun dampak keuangannya.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MGLV",
   "pengendalian ekspor AS",
   "pusat data AI",
   "kepatuhan regulasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_MGLV_E019_7bfae84e-889e-4587-97cc-1a39968d4b52-20261221085911.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-inds-tpf-sewa-gedung-rp2-1-miliar-tahun",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi INDS-TPF: [Sewa] Gedung Rp2,1 Miliar/Tahun",
  "deck": "Indospring (INDS) menyewakan lahan dan bangunan seluas 5.976 m2 ke afiliasinya, PT Toshin Prima Fine Blanking, senilai Rp2,1 miliar per tahun mulai 1 Januari 2027.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INDS",
   "Transaksi Afiliasi",
   "Indospring",
   "Toshin Prima Fine Blanking"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_INDS_E025A_ca967352-6923-4154-b5ab-2b5ab151aa6b-20261221085200.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inds-sewa-kantor-ke-indoprima-afiliasi-rp120-juta-2-tahun",
  "category": "Aksi Korporasi",
  "title": "INDS Sewa Kantor ke Indoprima [Afiliasi] Rp120 Juta/2 Tahun",
  "deck": "Indospring menyewa ruang kantor 66 m2 di Gresik dari induk usahanya, PT Indoprima Investama, senilai Rp120 juta untuk masa dua tahun mulai 2027.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INDS",
   "transaksi afiliasi",
   "sewa kantor",
   "Indoprima Investama"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_INDS_E025A_75bfdec4-e015-46ca-9edb-82262a609eb5-20261221085138.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "perpanjangan-fasilitas-kredit-sdpc-rp360-miliar-dari-cimb-niaga",
  "category": "Aksi Korporasi",
  "title": "[Perpanjangan] Fasilitas Kredit SDPC Rp360 Miliar dari CIMB Niaga",
  "deck": "CIMB Niaga memperpanjang tiga fasilitas kredit SDPC senilai total Rp360 miliar untuk jangka satu tahun, menunjang kegiatan usaha perusahaan distribusi farmasi ini.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SDPC",
   "fasilitas kredit",
   "CIMB Niaga",
   "Millennium Pharmacon"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_SDPC_E019_a9c2d077-fd86-436b-a666-314c78ee0eec-20261221083519.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fasilitas-towr-dipangkas-jadi-rp2-triliun-amendemen-18-desember",
  "category": "Aksi Korporasi",
  "title": "Fasilitas TOWR Dipangkas Jadi Rp2 Triliun: [Amendemen] 18 Desember",
  "deck": "Protelindo dan enam anak usaha grup TOWR memangkas plafon fasilitas pinjaman dari Bank SMBC Indonesia dari Rp4 triliun jadi Rp2 triliun lewat amendemen keempat perjanjian fasilitas.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOWR",
   "Protelindo",
   "fasilitas kredit",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_TOWR_E019_8f5e5e21-80d6-4eb4-8a33-4662a66a996c-20261221081751.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "supr-teken-addendum-fasilitas-smbc-total-turun-ke-rp2-triliun",
  "category": "Aksi Korporasi",
  "title": "SUPR Teken Addendum Fasilitas SMBC, [Total] Turun ke Rp2 Triliun",
  "deck": "Batas total fasilitas pinjaman SUPR dan enam afiliasinya di Bank SMBC Indonesia direvisi jadi Rp2 triliun, sub-limit SUPR tetap Rp1,4 triliun, dijamin Protelindo.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SUPR",
   "Solusi Tunas Pratama",
   "fasilitas kredit",
   "Bank SMBC Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_SUPR_E019_2163b2bb-6209-4cc6-864f-ba5aca736777-20261221080727.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "gems-suntik-modal-tks-rp19-miliar-modal-disetor-naik-jadi-rp449-2-m",
  "category": "Aksi Korporasi",
  "title": "GEMS Suntik Modal TKS Rp19 Miliar: [Modal Disetor] Naik Jadi Rp449,2 M",
  "deck": "GEMS menambah modal disetor anak usahanya, TKS, sebesar Rp19,02 miliar dari kas internal, sehingga total modal disetor TKS naik jadi Rp449,2 miliar.",
  "date": "21 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GEMS",
   "Trisula Kencana Sakti",
   "penambahan modal",
   "emiten batu bara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261221_GEMS_E019_6b953c97-cb46-478e-95ce-a9276584f6d8-20261221080050.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fmfn-tambah-modal-rp600-miliar-saham-preferen-untuk-kbc",
  "category": "Aksi Korporasi",
  "title": "FMFN Tambah Modal Rp600 Miliar: [Saham Preferen] untuk KBC",
  "deck": "Modal dasar dan disetor FMFN naik Rp600 miliar menjadi Rp1,03 triliun lewat penerbitan 600 juta saham preferen baru yang seluruhnya diserap KB Kookmin Card Corp (KBC).",
  "date": "20 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FMFN",
   "Penambahan Modal",
   "KB Kookmin Card",
   "Saham Preferen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261220_FMFN_E019_01d377e8-ff7f-4650-9522-b0c06dfd4b53-20261220234714.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "asbi-paparkan-kasus-fraud-rp85-m-dari-samudera-buka-opsi-hmetd",
  "category": "Aksi Korporasi",
  "title": "ASBI Paparkan Kasus Fraud, Rp85 M dari Samudera Buka Opsi [HMETD]",
  "deck": "Materi public expose ASBI tahun 2026 memuat perkembangan kasus dugaan fraud dan rencana penambahan modal lewat kerja sama dengan PT Samudera Indonesia Tangguh senilai Rp85 miliar.",
  "date": "20 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASBI",
   "dugaan fraud",
   "HMETD",
   "restatement laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261220_ASBI_E003_a00b5e82-d123-41fc-b2de-2189a45afbec-20261220221745.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "alwi-farhan-tembus-peringkat-7-dunia-bni-pbsi-lanjut-bina",
  "category": "BUMN",
  "title": "Alwi Farhan Tembus [Peringkat] 7 Dunia, BNI-PBSI Lanjut Bina",
  "deck": "Alwi Farhan naik ke peringkat 7 dunia usai jadi runner-up BWF World Tour Finals 2026, seiring kerja sama lebih dari lima tahun antara BNI dan PBSI dalam pembinaan bulu tangkis nasional.",
  "date": "20 Desember 2026",
  "image": "assets/img/alwi-farhan-tembus-peringkat-7-dunia-bni-pbsi-lanjut-bina.jpg",
  "imageV": "mxw81i89",
  "tags": [
   "BNI",
   "PBSI",
   "Alwi Farhan",
   "BWF"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484735-bni-dan-pbsi-perkuat-pembinaan-berkelanjutan-bulu-tangkis-indonesia"
 },
 {
  "slug": "wamenkeu-jaringan-bri-ke-pelosok-jadi-andalan",
  "category": "Perbankan",
  "title": "Wamenkeu: Jaringan BRI ke [Pelosok] Jadi Andalan",
  "deck": "Wamenkeu Luky Alfirman menyebut jaringan BRI yang menjangkau pelosok, termasuk lebih dari 1 juta agen BRILink, sebagai kekuatan utama perluasan akses keuangan masyarakat.",
  "date": "20 Desember 2026",
  "image": "assets/img/wamenkeu-jaringan-bri-ke-pelosok-jadi-andalan.jpg",
  "imageV": "mxvyd2mf",
  "tags": [
   "BRI",
   "inklusi keuangan",
   "BRILink",
   "perbankan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484721-wamenkeu-ungkap-keunggulan-bri-yang-menjangkau-hingga-pelosok-negeri"
 },
 {
  "slug": "pantauan-nataru-harga-bapok-medan-stabil-ayam-di-bawah-acuan",
  "category": "Makroekonomi",
  "title": "Pantauan Nataru: Harga Bapok Medan [Stabil], Ayam di Bawah Acuan",
  "deck": "Wamendag Dyah Roro Esti memantau Pasar Sukaramai Medan jelang Nataru; harga bapok secara umum stabil, ayam dan bawang merah bahkan di bawah harga acuan.",
  "date": "19 Desember 2026",
  "image": "assets/img/pantauan-nataru-harga-bapok-medan-stabil-ayam-di-bawah-acuan.jpg",
  "imageV": "mxum7y6x",
  "tags": [
   "Harga Bapok",
   "Nataru 2026",
   "Kota Medan",
   "Epic Sale"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/jelang-nataru-harga-dan-stok-bapok-kota-medan-terkendali",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "baterai-nikel-bisa-hemat-subsidi-solar-rp5-4-triliun",
  "category": "Energi",
  "title": "Baterai Nikel Bisa Hemat Subsidi [Solar] Rp5,4 Triliun",
  "deck": "Baterai nikel nasional berpotensi mengelektrifikasi kapal nelayan dan menghemat subsidi solar hingga Rp5,4 triliun per tahun, memperluas pasar industri baterai di luar kendaraan listrik.",
  "date": "19 Desember 2026",
  "image": "assets/img/baterai-nikel-bisa-hemat-subsidi-solar-rp5-4-triliun.jpg",
  "imageV": "mxum7yvw",
  "tags": [
   "baterai",
   "nikel",
   "subsidi solar",
   "kapal nelayan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484611-berkembangnya-industri-baterai-nasional-buka-peluang-elektrifikasi-kapal-nelayan"
 },
 {
  "slug": "bulog-sidak-pasar-bogor-pastikan-stok-beras-4-1-juta-ton",
  "category": "BUMN",
  "title": "BULOG Sidak Pasar Bogor, Pastikan Stok Beras [4,1 Juta Ton]",
  "deck": "BULOG sidak Pasar Kebun Kembang di Bogor jelang Nataru, pastikan stok 4,1 juta ton beras dan gandakan distribusi ke Jabodetabek jadi dua kali sepekan.",
  "date": "19 Desember 2026",
  "image": "assets/img/bulog-sidak-pasar-bogor-pastikan-stok-beras-4-1-juta-ton.jpg",
  "imageV": "mxug38l9",
  "tags": [
   "BULOG",
   "Pangan",
   "Nataru",
   "Harga Pangan"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/19/sidak-ke-pasar-bogor-naik-krl-dirut-bulog-pastikan-pangan-stabil-jelang-nataru/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "g20-sepakati-doral-declaration-ri-tegaskan-target-tutup-1-000-bumn",
  "category": "Global",
  "title": "G20 Sepakati Doral Declaration, RI Tegaskan Target Tutup [1.000] BUMN",
  "deck": "Pemimpin G20 di Miami sepakati Doral Declaration soal pertumbuhan ekonomi, energi, dan inovasi, sementara Presiden Prabowo Subianto memaparkan target penutupan 1.000 BUMN hingga Agustus 2027.",
  "date": "19 Desember 2026",
  "image": "assets/img/global-pelabuhan.jpg",
  "tags": [
   "G20",
   "Doral Declaration",
   "BUMN",
   "Deregulasi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7314/ktt-g20-miami-2026-hasilkan-doral-declaration-dorong-pertumbuhan-ekonomi-ketahanan-energi-dan-inovasi",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "ri-rampungkan-kesepakatan-dagang-dengan-as-dan-uni-eropa",
  "category": "Global",
  "title": "RI Rampungkan Kesepakatan Dagang dengan AS dan [Uni Eropa]",
  "deck": "Indonesia menandatangani amendemen perjanjian dagang dengan AS dan mendapat persetujuan Parlemen Eropa untuk IEU-CEPA dan IEU-IPA, membuka tarif 0 persen bagi 90,4 persen produk ekspor ke Uni Eropa mulai 2027.",
  "date": "19 Desember 2026",
  "image": "assets/img/kapal-batubara.jpg",
  "tags": [
   "IEU-CEPA",
   "tarif AS",
   "Uni Eropa",
   "ekspor"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7313/amankan-dua-kesepakatan-strategis-dengan-as-dan-uni-eropa-indonesia-perluas-akses-pasar-dan-perkuat-daya-saing-ekonomi",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "bri-imbau-waspada-akun-palsu-di-media-sosial",
  "category": "Perbankan",
  "title": "BRI Imbau Waspada Akun [Palsu] di Media Sosial",
  "deck": "BRI mengingatkan nasabah agar tidak mudah percaya akun medsos yang mencatut nama BRImo Festival, layanan bantuan nasabah, dan KUR untuk menipu korban.",
  "date": "19 Desember 2026",
  "image": "assets/img/bri-imbau-waspada-akun-palsu-di-media-sosial.jpg",
  "imageV": "mxu7a1qs",
  "tags": [
   "BRI",
   "penipuan digital",
   "media sosial",
   "KUR"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484545-bri-imbau-masyarakat-waspadai-akun-palsu-dan-penipuan-di-media-sosial"
 },
 {
  "slug": "syarat-free-float-saham-naik-jadi-15-persen",
  "category": "Pasar Modal",
  "title": "Syarat Free Float Saham Naik Jadi [15] Persen",
  "deck": "Pemerintah menaikkan ketentuan free float emiten dari 7,5 persen menjadi 15 persen sebagai bagian reformasi pasar modal, sembari menyiapkan program baru untuk kelompok kelas menengah pada 2027.",
  "date": "19 Desember 2026",
  "image": "assets/img/pasar-modal.jpg",
  "tags": [
   "pasar modal",
   "free float",
   "investasi",
   "kelas menengah"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7312/pemerintah-perkuat-investasi-reformasi-pasar-modal-dan-perlindungan-kelas-menengah-menuju-2027",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pendapatan-vktr-naik-49-jadi-rp1-06-triliun-di-9m26",
  "category": "Bisnis",
  "title": "Pendapatan VKTR [Naik] 49% Jadi Rp1,06 Triliun di 9M26",
  "deck": "VKTR bukukan pendapatan Rp1,06 triliun pada 9M26, naik 49 persen dibanding tahun lalu, ditopang penjualan EV dan manufaktur komponen.",
  "date": "19 Desember 2026",
  "image": "assets/img/pendapatan-vktr-naik-49-jadi-rp1-06-triliun-di-9m26.jpg",
  "imageV": "mxtzpm4s",
  "tags": [
   "VKTR",
   "kendaraan listrik",
   "laporan keuangan",
   "manufaktur otomotif"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484515-kontribusi-kendaraan-listrik-meningkat-vktr-bukukan-pendapatan-rp106-triliun-pada-9m26"
 },
 {
  "slug": "harga-emas-antam-turun-rp15-000-jadi-rp2-458-000-gram",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Turun] Rp15.000 Jadi Rp2.458.000/Gram",
  "deck": "Harga emas Antam turun Rp15.000 jadi Rp2.458.000 per gram akhir pekan ini, sementara harga buyback turun lebih dalam Rp18.000 menjadi Rp2.187.000 per gram.",
  "date": "19 Desember 2026",
  "image": "assets/img/harga-emas-antam-turun-rp15-000-jadi-rp2-458-000-gram.jpg",
  "imageV": "mxtubyf2",
  "tags": [
   "emas antam",
   "harga emas",
   "buyback emas",
   "logam mulia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484496-turun-rp15000-di-akhir-pekan-harga-emas-antam-hari-ini-19-desember-2026-jadi-rp2458000-per-gram"
 },
 {
  "slug": "pemerintah-pastikan-harga-bbm-dan-lpg-tidak-naik-saat-nataru",
  "category": "Energi",
  "title": "Pemerintah Pastikan Harga BBM dan LPG [Tidak Naik] Saat Nataru",
  "deck": "Pemerintah menjamin harga BBM, LPG, dan tarif listrik tidak naik hingga 31 Desember 2026, seiring kesiapan stok dan infrastruktur energi menjelang libur Natal dan Tahun Baru.",
  "date": "19 Desember 2026",
  "image": "assets/img/pemerintah-pastikan-harga-bbm-dan-lpg-tidak-naik-saat-nataru.jpg",
  "imageV": "mxte723j",
  "tags": [
   "BBM",
   "LPG",
   "Energi Nataru",
   "ESDM"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/menteri-bahlil-buka-posko-nataru-pemerintah-jamin-pasokan-energi-dan-stabilitas-harga",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "obmd-komisaris-utama-tambah-2-21-juta-saham-hak-suara-11-62",
  "category": "Aksi Korporasi",
  "title": "OBMD: Komisaris Utama [Tambah] 2,21 Juta Saham, Hak Suara 11,62%",
  "deck": "Mohamad As'ad, Komisaris Utama sekaligus pengendali OBMD, menambah 2,21 juta saham pada 15-16 Desember 2026, hak suaranya naik dari 11,34% jadi 11,62%.",
  "date": "19 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OBMD",
   "kepemilikan saham",
   "komisaris utama",
   "pemegang saham pengendali"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261219_OBMD_E012_888e8b0a-e833-4a98-a6d1-5417df8a95b9-20261219000022.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pertamina-trans-kontinental-raih-gelar-esg-laut-2026",
  "category": "Energi",
  "title": "Pertamina Trans Kontinental Raih Gelar ESG [Laut] 2026",
  "deck": "Pertamina Trans Kontinental meraih lima penghargaan di ESG Initiative Awards 2026, termasuk gelar utama atas program energi baru terbarukan dan dekarbonisasi di armada kapalnya.",
  "date": "18 Desember 2026",
  "image": "assets/img/pertamina-trans-kontinental-raih-gelar-esg-laut-2026.jpg",
  "imageV": "mxt7wifq",
  "tags": [
   "ESG",
   "Pertamina",
   "maritim",
   "dekarbonisasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484470-bukti-nyata-transisi-energi-ptk-sabet-gelar-esg-initiative-of-the-year"
 },
 {
  "slug": "primacom-pakai-teknologi-laser-untuk-perluas-jaringan",
  "category": "Teknologi",
  "title": "Primacom Pakai Teknologi [Laser] untuk Perluas Jaringan",
  "deck": "Primacom Interbuana gandeng Transcelestial dari Singapura, menghadirkan komunikasi laser sebagai pelengkap fiber optik di kawasan padat.",
  "date": "18 Desember 2026",
  "image": "assets/img/primacom-pakai-teknologi-laser-untuk-perluas-jaringan.jpg",
  "imageV": "mxt7witt",
  "tags": [
   "komunikasi laser",
   "fiber optik",
   "Primacom",
   "Transcelestial"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484465-teknologi-komunikasi-laser-jadi-solusi-kendala-pembangunan-fiber-optik"
 },
 {
  "slug": "ieu-cepa-diratifikasi-cuma-enam-pekan-rekor-tercepat-di-ue",
  "category": "Global",
  "title": "IEU-CEPA Diratifikasi Cuma Enam Pekan, [Rekor] Tercepat di UE",
  "deck": "Parlemen Eropa mengesahkan IEU-CEPA dan perjanjian perlindungan investasi hanya enam pekan setelah diteken, rekor ratifikasi dagang tercepat UE dalam sedekade terakhir.",
  "date": "18 Desember 2026",
  "image": "assets/img/ieu-cepa-diratifikasi-cuma-enam-pekan-rekor-tercepat-di-ue.jpg",
  "imageV": "mxt7wj87",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "Airlangga Hartarto",
   "perdagangan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484461-ratifikasi-ieu-cepa-tembus-enam-pekan-cetak-rekor-tercepat-di-eropa"
 },
 {
  "slug": "transaksi-material-rgas-rp106-miliar-po-setara-ekuitas-2025",
  "category": "Aksi Korporasi",
  "title": "Transaksi Material RGAS Rp106 Miliar: [PO] Setara Ekuitas 2025",
  "deck": "RGAS menerima dua purchase order dari KSO PP-ALS-WIKA senilai Rp106,03 miliar untuk proyek jaringan gas rumah tangga, setara 102% ekuitas 2025.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RGAS",
   "transaksi material",
   "purchase order",
   "jaringan gas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_RGAS_E025B_6c525537-4813-4e6c-baef-447334e78563-20261218215107.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "coco-alihkan-dana-rights-issue-rp1-158-triliun-ke-akuisisi-metaside",
  "category": "Aksi Korporasi",
  "title": "COCO Alihkan Dana Rights Issue Rp1,158 Triliun ke [Akuisisi] Metaside",
  "deck": "COCO mengubah skema penggunaan dana rights issue Rp1,158 triliun: dari akuisisi langsung 51% Sari Murni Abadi menjadi penyertaan saham preferen di Metaside, induk usahanya.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "COCO",
   "rights issue",
   "akuisisi",
   "Metaside"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_COCO_E019_e6436937-d22e-4eb5-becb-3048d75e604e-20261218212915.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-pgeo-digelar-27-januari-2027-dps-30-desember-2026",
  "category": "Aksi Korporasi",
  "title": "RUPSLB PGEO Digelar 27 Januari 2027, [DPS] 30 Desember 2026",
  "deck": "PGEO menjadwalkan RUPSLB pada 27 Januari 2027. Pemegang saham yang tercatat di DPS per 30 Desember 2026 berhak hadir dan memberi suara.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PGEO",
   "RUPSLB",
   "Pertamina Geothermal Energy",
   "jadwal RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_PGEO_E001_1394a864-fa5f-44a6-8a13-367f41c275e2-20261218204850.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "realisasi-dana-ipo-bach-rp259-87-miliar-utang-lunas",
  "category": "Aksi Korporasi",
  "title": "Realisasi Dana IPO BACH Rp259,87 Miliar: [Utang Lunas]",
  "deck": "BACH melaporkan seluruh dana IPO Rp259,87 miliar sudah terpakai: Rp91,02 miliar melunasi utang Bank Permata, sisanya jadi modal kerja.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BACH",
   "IPO",
   "penggunaan dana IPO",
   "Bach Multi Global"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_BACH_E022_b13acf1e-6e27-425c-92a0-368c915a23c1-20261218202444.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "vktr-q3-2026-liabilitas-naik-25-6-laba-pemilik-nyaris-flat",
  "category": "Aksi Korporasi",
  "title": "VKTR Q3 2026: [Liabilitas] Naik 25,6%, Laba Pemilik Nyaris Flat",
  "deck": "Penjualan VKTR naik 48,5% dan laba konsolidasi naik 44% di kuartal III 2026, tapi laba hak pemegang saham VKTR cuma naik 4,3% karena untung lebih banyak dinikmati pemegang minoritas anak usaha.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VKTR",
   "laporan keuangan",
   "kuartal III 2026",
   "liabilitas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-f2553b6d-bd2d-4211-bb88-7ad4bf75282d-1/FinancialStatement-2026-III-VKTR.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smgr-divestasi-saham-smor-52-senilai-rp3-5-miliar",
  "category": "Aksi Korporasi",
  "title": "SMGR [Divestasi] Saham SMOR 52% Senilai Rp3,5 Miliar",
  "deck": "Anak usaha SMGR, PT Semen Gresik, melepas seluruh 52% sahamnya di PT Sinergi Mitra Operasi Rembang kepada enam BUMDes dan koperasi karyawan senilai Rp3,52 miliar pada 17 Desember 2026.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMGR",
   "Semen Gresik",
   "divestasi",
   "BUMN"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_SMGR_E019_f5591661-595a-4a1b-9e0b-21bc5a6fb422-20261218192904.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-ppri-27-januari-2027-cut-off-pemegang-saham-30-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB PPRI 27 Januari 2027: [Cut-off] Pemegang Saham 30 Desember",
  "deck": "PPRI akan menggelar RUPSLB pada 27 Januari 2027, dengan pencatatan pemegang saham yang berhak hadir ditutup 30 Desember 2026.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPRI",
   "RUPSLB",
   "Paperocks Indonesia",
   "Jadwal RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_PPRI_E001_3f0c5429-af66-4242-92bd-972be7be0856-20261218191256.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-setujui-akuisisi-schroder-manulife-dengan-tujuh-syarat",
  "category": "Pasar Modal",
  "title": "KPPU Setujui Akuisisi Schroder-Manulife dengan [Tujuh] Syarat",
  "deck": "KPPU memberi izin bersyarat atas pengambilalihan 99 persen saham Schroder Investment Management Indonesia oleh Manulife, dengan tujuh syarat yang harus dipenuhi selama dua tahun.",
  "date": "18 Desember 2026",
  "image": "assets/img/rapat-manajer-investasi.jpg",
  "tags": [
   "KPPU",
   "Manulife",
   "Schroder",
   "Manajer Investasi"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-tetapkan-persetujuan-bersyarat-atas-akuisisi-schroder-oleh-manulife",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "kppu-resmi-jadi-anggota-komite-kewirausahaan-nasional",
  "category": "UMKM",
  "title": "KPPU Resmi Jadi Anggota [Komite] Kewirausahaan Nasional",
  "deck": "KPPU bergabung dalam Pelaksana Komite Pengembangan Kewirausahaan Nasional sesuai Perpres 38/2026, ikut merumuskan kebijakan wirausaha lintas kementerian.",
  "date": "18 Desember 2026",
  "image": "assets/img/batik-umkm.jpg",
  "tags": [
   "KPPU",
   "UMKM",
   "kewirausahaan",
   "Perpres 38/2026"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-bergabung-dalam-pelaksana-komite-pkn-kawal-pengembangan-kewirausahaan-nasional",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "pemerintah-siapkan-stimulus-rp31-7-t-kejar-pertumbuhan-6",
  "category": "Makroekonomi",
  "title": "Pemerintah Siapkan Stimulus Rp31,7 T Kejar Pertumbuhan [6%]",
  "deck": "Pemerintah menargetkan pertumbuhan ekonomi 6 persen pada 2027 dan menyiapkan stimulus Rp31,7 triliun plus lima agenda reformasi struktural, meski proyeksi internasional lebih rendah.",
  "date": "18 Desember 2026",
  "image": "assets/img/bongkar-muat-truk.jpg",
  "tags": [
   "pertumbuhan ekonomi 2027",
   "stimulus fiskal",
   "reformasi struktural",
   "Kemenko Perekonomian"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7311/pemerintah-padukan-stimulus-rp317-triliun-dan-reformasi-struktural-untuk-perkuat-pertumbuhan-ekonomi-2027",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pemerintah-jamin-harga-bbm-listrik-tak-naik-saat-nataru",
  "category": "Energi",
  "title": "Pemerintah Jamin Harga BBM-Listrik [Tak Naik] Saat Nataru",
  "deck": "Kementerian ESDM membuka Posko Nataru dan memastikan stok BBM, LPG, serta listrik aman hingga awal Januari, tanpa kenaikan harga sampai akhir tahun.",
  "date": "18 Desember 2026",
  "image": "assets/img/pemerintah-jamin-harga-bbm-listrik-tak-naik-saat-nataru.jpg",
  "imageV": "mxsyctdm",
  "tags": [
   "Posko Nataru",
   "BBM",
   "LPG",
   "ESDM"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/menteri-bahlil-buka-posko-nataru-pemerintah-jamin-pasokan-energi-dan-stabiitas-harga",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "rupslb-coco-27-januari-2027-cum-saham-30-desember-2026",
  "category": "Aksi Korporasi",
  "title": "RUPSLB COCO 27 Januari 2027: [Cum] Saham 30 Desember 2026",
  "deck": "Wahana Interfood Nusantara menjadwalkan RUPSLB pada 27 Januari 2027, dengan batas pencatatan pemegang saham pada 30 Desember 2026.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "COCO",
   "RUPSLB",
   "Wahana Interfood",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_COCO_E001_ba86af7c-9118-4114-8444-2c062453513b-20261218183036.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-mkap-laba-bersih-9m2026-turun-63-4",
  "category": "Aksi Korporasi",
  "title": "Public Expose MKAP 23 Desember: Direksi Tanpa [Target] Laba 2027",
  "deck": "MKAP gelar Public Expose Tahunan 23 Desember dihadiri 19 peserta. Direksi belum pasang target laba 2027, pastikan integrated machining center beroperasi penuh awal 2027 dan kontrak terjaga sampai 2027.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MKAP",
   "Public Expose",
   "Kinerja Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_MKAP_E003_9f211fb0-37d4-4e91-8d3a-c965ba5d42db-20261218182700.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cssa-coco-metaside-rp1-158-triliun-dana-rights-issue-dialihkan",
  "category": "Aksi Korporasi",
  "title": "CSSA COCO-Metaside Rp1,158 Triliun: [Dana] Rights Issue Dialihkan",
  "deck": "COCO menandatangani CSSA senilai Rp1,158 triliun untuk mengambil saham preferen Metaside, didanai dari rights issue PMHMETD III yang rencana penggunaannya akan diubah via RUPS.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "COCO",
   "Wahana Interfood",
   "Metaside",
   "rights issue"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_COCO_E019_a029c398-9fc7-4ccc-8b48-e12192e01e98-20261218182247.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tol-cimanggis-cibitung-diskon-30-persen-saat-nataru-2027",
  "category": "Bisnis",
  "title": "Tol Cimanggis-Cibitung [Diskon] 30 Persen Saat Nataru 2027",
  "deck": "PT Cimanggis Cibitung Tollways memberi diskon tarif tol 30 persen untuk perjalanan menerus pada libur Natal 25-26 Desember dan Tahun Baru 1-2 Januari 2027, berlaku semua golongan kendaraan.",
  "date": "18 Desember 2026",
  "image": "assets/img/tol-cimanggis-cibitung-diskon-30-persen-saat-nataru-2027.jpg",
  "imageV": "mxsyctsp",
  "tags": [
   "Tol Cimanggis-Cibitung",
   "Diskon Tarif Tol",
   "Nataru 2026/2027"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484410-cct-berikan-diskon-tarif-tol-30-persen-untuk-perjalanan-menerus-jatikarya-utama"
 },
 {
  "slug": "doid-kontrak-goonyella-diperpanjang-hingga-2028-aud107-juta",
  "category": "Aksi Korporasi",
  "title": "DOID: Kontrak Goonyella [Diperpanjang] hingga 2028, AUD107 Juta",
  "deck": "BUMA Australia, anak usaha DOID, memperpanjang kontrak jasa pertambangan dengan BHP Mitsubishi Alliance di tambang Goonyella Riverside senilai sekitar AUD107 juta hingga Juni 2028.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOID",
   "BUMA Australia",
   "kontrak pertambangan",
   "Goonyella Riverside"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_DOID_E019_bf1ae2c1-17c3-4e4a-b392-22fff58389c6-20261218181415.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bsde-ekum-alihkan-25-63-saham-ke-mdu-pengendali-tetap",
  "category": "Aksi Korporasi",
  "title": "BSDE: EKUM Alihkan 25,63% Saham ke MDU [Pengendali Tetap]",
  "deck": "EKUM mengalihkan 5.425.964.486 saham BSDE, setara 25,63% modal disetor, ke MDU pada 17 Desember 2026. Perseroan sebut pengendali dan pemilik manfaat tidak berubah.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BSDE",
   "pemegang saham",
   "pengalihan saham",
   "Bumi Serpong Damai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_BSDE_E019_67ea342d-2f41-49cf-8b95-4be838637a32-20261218181103.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lpkr-pengurangan-modal-bei-setujui-penghapusan-20-7-juta-saham",
  "category": "Aksi Korporasi",
  "title": "LPKR [Pengurangan Modal]: BEI Setujui Penghapusan 20,7 Juta Saham",
  "deck": "BEI menyetujui pembatalan pencatatan 20.700.600 saham treasuri LPKR, total saham beredar turun jadi 70.877.317.769 lembar.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LPKR",
   "pengurangan modal",
   "saham treasuri",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_LPKR_E019_77075c76-c870-4806-a366-987414835d3a-20261218180512.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bbmd-direktur-harun-ansari-lepas-100-saham-di-lbre-desember",
  "category": "Aksi Korporasi",
  "title": "BBMD: Direktur Harun Ansari [Lepas] 100 Saham di LBRE Desember",
  "deck": "Laporan bulanan registrasi pemegang efek BBMD per 15 Desember 2026 mencatat kepemilikan Direktur Harun Ansari turun 100 lembar saham, sementara porsi saham publik tetap 9,07 persen.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBMD",
   "struktur pemegang saham",
   "free float",
   "Bank Mestika Dharma"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_BBMD_E009_1122b69a-2ef2-4f5f-bec6-773826b5c122-20261218175244.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-emas-pinjaman-anak-usaha-capai-83-79-ekuitas",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi EMAS: [Pinjaman] Anak Usaha Capai 83,79% Ekuitas",
  "deck": "EMAS mengamendemen tiga perjanjian utang US$300 juta ke anak usaha dan menambah pinjaman Rp3,6 triliun ke MMI, efektif 16 Desember 2026.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EMAS",
   "Transaksi Afiliasi",
   "Transaksi Material",
   "Merdeka Gold Resources"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_EMAS_E025B_53f9611d-5a54-43ed-808a-b41546cb4226-20261218174513.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pyfa-alihkan-97-842-saham-avch-ke-meranti-kepemilikan-jadi-8-97",
  "category": "Aksi Korporasi",
  "title": "PYFA Alihkan 97.842 Saham AVCH ke Meranti: [Kepemilikan] Jadi 8,97%",
  "deck": "Pyridam Farma sepakati pengalihan 97.842 saham di anak usaha Singapura AVCH ke Meranti senilai Rp121,3 miliar, menggantikan kewajiban pelunasan transaksi Maret 2026.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PYFA",
   "Pyridam Farma",
   "Asia Venture Capital Holdings",
   "Meranti Global Investment"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_PYFA_E019_27a5302a-c152-45cf-baf9-79d72f8d2a70-20261218174348.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-sukuk-inkp-rp1-32-t-tercatat-di-bei-mulai-18-desember",
  "category": "Aksi Korporasi",
  "title": "Obligasi-Sukuk INKP Rp1,32 T [Tercatat] di BEI Mulai 18 Desember",
  "deck": "INKP mencatatkan tiga instrumen utang baru di BEI hari ini: obligasi dan sukuk senilai gabungan Rp1,32 triliun serta obligasi dolar US$5,49 juta.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INKP",
   "obligasi",
   "sukuk",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_INKP_B011_korporasi_7045301b-969a-497c-8ed2-1239b5544191-20261218172959.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "koka-siapkan-kantor-cabang-di-sudan-registrasi-sudah-terbit",
  "category": "Aksi Korporasi",
  "title": "KOKA Siapkan Kantor Cabang di Sudan: [Registrasi] Sudah Terbit",
  "deck": "KOKA menerima bukti registrasi kantor cabang di Sudan pada 17 Desember 2026, tapi operasional komersialnya belum dimulai.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KOKA",
   "ekspansi usaha",
   "kantor cabang",
   "Sudan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_KOKA_E019_07b20321-a738-4dc9-b984-fbc50df39e97-20261218171458.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-tambahan-srtg-rp147-47-saham-cair-13-januari-2027",
  "category": "Aksi Korporasi",
  "title": "Dividen Tambahan SRTG Rp147,47/Saham, [Cair] 13 Januari 2027",
  "deck": "RUPSLB SRTG 16 Desember 2026 menyetujui dividen tunai final tambahan Rp2 triliun atau Rp147,47 per saham, dibayarkan 13 Januari 2027.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SRTG",
   "dividen",
   "RUPSLB",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_SRTG_E0X3_f142ab0d-b6bd-4d69-aa2c-b7a446574a8b-20261218171325.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "koreksi-lrpd-mpro-dana-ipo-97-44-terserap-sisa-rp4-m",
  "category": "Aksi Korporasi",
  "title": "Koreksi LRPD MPRO: Dana IPO [97,44%] Terserap, Sisa Rp4 M",
  "deck": "MPRO mengoreksi LRPD periode 30 Juni 2026: dari dana bersih IPO Rp156,35 miliar, sudah terealisasi Rp152,34 miliar (97,44%), sisa Rp4,01 miliar disimpan di deposito Bank Mayapada.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MPRO",
   "LRPD",
   "penggunaan dana IPO",
   "properti"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_MPRO_E022_36764da8-c851-4fc0-a431-825e87520296-20261218170225.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-zp-disesuaikan-imbas-dividen-bbri-rp140-efektif-4-jan",
  "category": "Aksi Korporasi",
  "title": "Waran ZP [Disesuaikan] Imbas Dividen BBRI Rp140, Efektif 4 Jan",
  "deck": "Maybank Sekuritas (ZP) menyesuaikan harga pelaksanaan dan rasio konversi waran BBRIZPCH7A dan BBRIZPCM7A menyusul dividen interim BBRI Rp140 per saham, efektif 4-7 Januari 2026.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "BBRI",
   "waran terstruktur",
   "dividen interim"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_ZP_E019_bd7fe116-0fc8-4d0c-a1b7-43b97f97320f-20261218170001.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-bmri-rp129-saham-waran-dr-disesuaikan-otomatis",
  "category": "Aksi Korporasi",
  "title": "Dividen BMRI Rp129/Saham, Waran DR [Disesuaikan] Otomatis",
  "deck": "RHB Sekuritas menyesuaikan rasio dan harga pelaksanaan Waran Terstruktur BMRI menyusul dividen tunai BMRI Rp129 per saham senilai Rp12,04 triliun, dibayar 15 Januari 2027.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "BMRI",
   "dividen",
   "waran terstruktur"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_DR_E019_d4828251-49b8-4388-a39b-4b926412ff74-20261218163854.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-bbri-rp140-saham-waran-dr-disesuaikan-otomatis",
  "category": "Aksi Korporasi",
  "title": "Dividen BBRI Rp140/Saham, Waran DR [Disesuaikan] Otomatis",
  "deck": "BBRI bagikan dividen Rp140 per saham tahun buku 2026, memicu penyesuaian otomatis rasio dan harga pelaksanaan waran terstruktur BBRI milik RHB Sekuritas (DR).",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "BBRI",
   "dividen",
   "waran terstruktur"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_DR_E019_e684171b-610b-4792-bbba-70e5a235e874-20261218163742.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppi-selidiki-perpanjangan-kedua-bea-pengaman-karpet-impor",
  "category": "Industri",
  "title": "KPPI Selidiki [Perpanjangan] Kedua Bea Pengaman Karpet Impor",
  "deck": "KPPI membuka penyelidikan untuk menentukan apakah bea masuk tambahan atas impor karpet dan tekstil penutup lantai diperpanjang kedua kalinya, menyusul permohonan produsen tekstil dalam negeri.",
  "date": "18 Desember 2026",
  "image": "assets/img/gudang-bahan-baku.jpg",
  "tags": [
   "KPPI",
   "tindakan pengamanan",
   "impor karpet",
   "bea masuk"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kppi-selidiki-perpanjangan-kedua-tindakan-pengamanan-karpet",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "liabilitas-bumi-naik-31-jadi-us-418-juta-danai-akuisisi-tambang",
  "category": "Aksi Korporasi",
  "title": "Liabilitas BUMI Naik 31% jadi US$418 Juta: [Danai] Akuisisi Tambang",
  "deck": "Total liabilitas Bumi Resources per September 2026 naik US$418 juta atau 31 persen, sebagian besar untuk mendanai akuisisi tambang emas dan modal kerja anak usaha batu bara.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BUMI",
   "Bumi Resources",
   "liabilitas",
   "obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_BUMI_E019_aeaa1e99-b2d8-452f-b49f-53f9f090e39b-20261218162623.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-siap-bagikan-dividen-interim-rp140-per-saham",
  "category": "Pasar Modal",
  "title": "BRI Siap Bagikan Dividen Interim [Rp140] per Saham",
  "deck": "BRI membagikan dividen interim tahun buku 2026 sebesar Rp140 per saham, berdasarkan laporan keuangan per 30 September 2026.",
  "date": "18 Desember 2026",
  "image": "assets/img/bri-siap-bagikan-dividen-interim-rp140-per-saham.jpg",
  "imageV": "mxsstgdh",
  "tags": [
   "bri",
   "bbri",
   "dividen interim",
   "pemegang saham"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484378-bri-beri-nilai-tambah-bagi-pemegang-saham-siap-bagikan-dividen-interim-rp140"
 },
 {
  "slug": "waran-zp-disesuaikan-imbas-dividen-bmri-rp129-efektif-4-jan",
  "category": "Aksi Korporasi",
  "title": "Waran ZP [Disesuaikan] Imbas Dividen BMRI Rp129, Efektif 4 Jan",
  "deck": "Harga pelaksanaan dan rasio konversi warrant BMRIZPCH7A dan BMRIZPCQ7A disesuaikan menyusul dividen interim BMRI Rp129 per saham, efektif 4 Januari 2027.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "BMRI",
   "warrant terstruktur",
   "dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_ZP_E019_33277e41-addc-4635-bbf5-e3f84b8a6389-20261218160934.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ecii-dematerialisasi-saham-warkat-wajib-rampung-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "ECII: [Dematerialisasi] Saham Warkat Wajib Rampung 6 Mei 2030",
  "deck": "Perseroan mewajibkan pemegang saham bentuk warkat mengembalikan Surat Kolektif Saham untuk dikonversi jadi saham elektronik, sesuai POJK 9/2025, paling lambat 6 Mei 2030.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ECII",
   "dematerialisasi saham",
   "POJK 9/2025",
   "pemegang saham warkat"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_ECII_E019_f0166733-ce81-4162-a68b-bdaa9d484952-20261218160927.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "doid-lunasi-obligasi-28-desember-dana-2027-diproyeksi-kurang",
  "category": "Aksi Korporasi",
  "title": "DOID Lunasi Obligasi 28 Desember, [Dana 2027] Diproyeksi Kurang",
  "deck": "BUMA (DOID) pastikan lunasi Obligasi I BUMA 2023 Seri B pada 28 Desember 2026, tapi akui arus kas 2027 diproyeksi belum cukup menutup seluruh utang pokok jatuh tempo.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOID",
   "BUMA",
   "obligasi",
   "going concern"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_DOID_E023A_785207a6-286f-4c4f-9e16-337dab28887f-20261218160535.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-jati-revenue-2026f-rp1-1-triliun-naik-79",
  "category": "Aksi Korporasi",
  "title": "Public Expose JATI 23 Des: [Hasil] Trafik Messaging 2 Miliar, +64,2%",
  "deck": "JATI mengonfirmasi volume messaging Oktober 2026 tembus 2 miliar pesan, naik 64,2% secara tahunan, dan menjawab pertanyaan investor soal OPEX dan margin dalam laporan hasil Public Expose 23 Desember.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JATI",
   "Public Expose",
   "Jatis AI",
   "Messaging"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_JATI_E003_b69b2c5f-87b6-4d9c-a5d3-6dc81a3de764-20261218160052.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "widi-jawab-bursa-rugi-naik-20-9-piutang-macet-rp3-1-m",
  "category": "Aksi Korporasi",
  "title": "WIDI Jawab Bursa: [Rugi] Naik 20,9%, Piutang Macet Rp3,1 M",
  "deck": "WIDI menjawab permintaan penjelasan BEI: rugi bersih semester I 2026 naik 20,9% menjadi Rp2,30 miliar, piutang macet tembus Rp3,12 miliar, investasi sahamnya di BEI merugi tajam.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIDI",
   "rugi bersih",
   "piutang macet",
   "pengambilalihan saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_WIDI_E023A_875420bc-fb6c-4a7d-85c5-7033beb279b7-20261218155932.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bei-sanksi-43-emiten-telat-lapor-keuangan-q3-denda-rp50-juta",
  "category": "Aksi Korporasi",
  "title": "BEI Sanksi 43 Emiten Telat Lapor Keuangan Q3 [Denda Rp50 Juta]",
  "deck": "BEI menjatuhkan Peringatan Tertulis II dan denda Rp50 juta ke 43 emiten yang belum menyampaikan laporan keuangan interim per 30 September 2026 hingga batas akhir 30 November 2026.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BEI",
   "sanksi emiten",
   "laporan keuangan interim",
   "BTEL"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_B009_698589ef-5c9a-4df7-a4f6-7d4eac41c92e-20261218151912.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-sukuk-kaii-efektif-penawaran-21-23-desember-rp1-1-t",
  "category": "Aksi Korporasi",
  "title": "Obligasi-Sukuk KAII Efektif: [Penawaran] 21-23 Desember Rp1,1 T",
  "deck": "OJK nyatakan efektif PUB III KAI Tahap I senilai Rp1,1 triliun, terdiri obligasi Rp800 miliar dan sukuk ijarah Rp300 miliar, masa penawaran 21-23 Desember 2026.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KAII",
   "obligasi",
   "sukuk ijarah",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_KAII_E019_2de73079-96e0-40c7-8795-18d3b5692a25-20261218151030.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smle-jelaskan-ke-bursa-piutang-lewat-jatuh-tempo-capai-46",
  "category": "Aksi Korporasi",
  "title": "SMLE Jelaskan ke Bursa: [Piutang] Lewat Jatuh Tempo Capai 46%",
  "deck": "SMLE menjelaskan ke BEI bahwa piutang lewat jatuh tempo lebih dari 90 hari melonjak dari Rp1,24 miliar jadi Rp9,99 miliar, sementara penjualan sembilan bulan turun 9,6 persen.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMLE",
   "piutang usaha",
   "laporan keuangan",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_SMLE_E023A_c28d3c31-68d7-4713-ba91-229d399e83be-20261218150950.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fitch-bold-16-des-turunkan-peringkat-ke-cc-obligasi-ke-c-idn",
  "category": "Aksi Korporasi",
  "title": "Fitch BOLD 16 Des: [Turunkan] Peringkat ke CC, Obligasi ke C(idn)",
  "deck": "Fitch menurunkan peringkat nasional jangka panjang BOLD jadi CC(idn) dan obligasi/sukuknya jadi C(idn), sekaligus mencabut status Rating Watch Negative.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "Fitch Ratings",
   "peringkat kredit",
   "obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_BOLD_E019_7e8f828d-bb5e-41b0-acd4-f72070c5b30f-20261218150317.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-smdr-suntik-modal-rp6-5-miliar-ke-cumawis",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi SMDR: [Suntik Modal] Rp6,5 Miliar ke Cumawis",
  "deck": "SMDR menyuntikkan modal Rp6,5 miliar ke anak usaha PT Perusahaan Pelayaran Cumawis lewat penerbitan 6.500 saham baru seharga Rp1 juta per lembar.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMDR",
   "transaksi afiliasi",
   "Samudera Indonesia",
   "penambahan modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_SMDR_E025A_fedac583-9ec7-4005-8543-6d5d67124b31-20261218145928.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-smdr-suntik-modal-rp115-8-miliar-ke-sslog",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi SMDR: [Suntik Modal] Rp115,8 Miliar ke SSLog",
  "deck": "SMDR menyuntik modal Rp115,8 miliar ke anak usaha PT Samudera Sarana Logistik lewat penerbitan saham baru pada 16 Desember 2026.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMDR",
   "transaksi afiliasi",
   "Samudera Sarana Logistik",
   "penambahan modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_SMDR_E025A_cdf85b31-2ed4-4096-81d5-1a6066a73b21-20261218145902.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmthmetd-gtra-rp90-9-miliar-lunasi-utang-ke-6-kreditur",
  "category": "Aksi Korporasi",
  "title": "PMTHMETD GTRA Rp90,9 Miliar: [Dilusi] Free Float ke 18,18%",
  "deck": "Perubahan keterbukaan informasi PMTHMETD GTRA mengungkap free float terdilusi ke 18,18% dan profil keuangan terbaru, rencana pelunasan utang Rp90,93 miliar tetap berjalan.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GTRA",
   "PMTHMETD",
   "Free Float",
   "Pengendali Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_GTRA_E008_fc9a5052-3cfa-4a97-b201-9cf4223495bc-20261218145815.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suntik-modal-smdr-rp6-2-miliar-ke-samudera-perdana-jadi-19-74",
  "category": "Aksi Korporasi",
  "title": "[Suntik Modal] SMDR Rp6,2 Miliar ke Samudera Perdana, Jadi 19,74%",
  "deck": "SMDR menambah modal Rp6,2 miliar ke anak usaha PT Perusahaan Angkutan Darat Samudera Perdana pada 16 Desember 2026, kepemilikan langsungnya naik jadi 19,74 persen.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMDR",
   "transaksi afiliasi",
   "Samudera Indonesia",
   "penambahan modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_SMDR_E025A_9e0dab54-e907-4085-9984-2307d9872861-20261218145641.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-arko-27-januari-2027-right-issue-i-maks-450-juta-saham",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ARKO 27 Januari 2027: [Right Issue] I Maks 450 Juta Saham",
  "deck": "Arkora Hydro berencana menerbitkan maksimal 450 juta saham baru lewat rights issue, menunggu persetujuan RUPSLB pada 27 Januari 2027.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARKO",
   "rights issue",
   "RUPSLB",
   "PMHMETD"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_ARKO_E019_cac33b3b-f001-45c6-a14b-96eaa27b20d3-20261218143730.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-arko-27-januari-2027-pencatatan-pemegang-saham-30-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ARKO 27 Januari 2027: [Pencatatan] Pemegang Saham 30 Desember",
  "deck": "Arkora Hydro menjadwalkan RUPSLB 27 Januari 2027. Pemegang saham harus tercatat per 30 Desember 2026 untuk berhak hadir dan memberi suara.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARKO",
   "RUPSLB",
   "Arkora Hydro"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_ARKO_E001_aca7c254-ab4d-46c4-8c38-1113b877e084-20261218143153.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-fire-dicabut-18-desember-perdagangan-aktif-lagi",
  "category": "Aksi Korporasi",
  "title": "Suspensi FIRE Dicabut 18 Desember, [Perdagangan] Aktif Lagi",
  "deck": "BEI mencabut suspensi saham FIRE mulai sesi II Jumat, 18 Desember 2026, setelah emiten memenuhi kewajiban terkait data saham free float yang tidak sesuai.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FIRE",
   "suspensi saham",
   "BEI",
   "free float"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_FIRE_B007_e5089718-f008-4591-8137-5953f3c798bb-20261218140004.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-akku-dibuka-18-desember-perdagangan-saham-kembali-aktif",
  "category": "Aksi Korporasi",
  "title": "Suspensi AKKU Dibuka 18 Desember: [Perdagangan] Saham Kembali Aktif",
  "deck": "BEI membuka kembali perdagangan saham AKKU mulai sesi II, 18 Desember 2026, setelah emiten memenuhi kewajiban terkait sanksi soal data free float.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AKKU",
   "suspensi saham",
   "BEI",
   "free float"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_AKKU_B007_aa3650ec-d3f3-43c0-b2f1-2a6192fe52a7-20261218135941.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "suspensi-ss-18-desember-suspensi-aktivitas-broker-dihentikan",
  "category": "Aksi Korporasi",
  "title": "Suspensi SS 18 Desember: [Suspensi] Aktivitas Broker Dihentikan",
  "deck": "BEI menghentikan seluruh aktivitas perdagangan PT Supra Sekuritas Indonesia (SS) di bursa sejak Sesi II, 18 Desember 2026, menyusul sanksi OJK.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SS",
   "suspensi",
   "OJK",
   "broker saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/Exchange/pabPush20261218064947/Pengumuman Suspensi kepada PT Supra Sekuritas Indonesia (SS) [SS].pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kemendag-bawa-delapan-eksportir-furnitur-ke-seoul",
  "category": "Bisnis",
  "title": "Kemendag Bawa [Delapan] Eksportir Furnitur ke Seoul",
  "deck": "Delapan eksportir furnitur dan dekorasi rumah Indonesia tampil di pameran Home·Table Deco Fair 2026 di Seoul, didukung Kemendag untuk memperluas pasar Korea Selatan.",
  "date": "18 Desember 2026",
  "image": "assets/img/kemendag-bawa-delapan-eksportir-furnitur-ke-seoul.jpg",
  "imageV": "mxsmg4q1",
  "tags": [
   "ekspor furnitur",
   "Korea Selatan",
   "Kemendag",
   "pameran dagang"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kemendag-bawa-delapan-eksportir-ke-hometable-deco-fair-2026-di-korea-selatan",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "apex-9m2026-laba-bersih-naik-ke-us-5-09-juta-pendapatan-turun-31",
  "category": "Aksi Korporasi",
  "title": "APEX 9M2026: [Laba Bersih] Naik ke US$5,09 Juta, Pendapatan Turun 31%",
  "deck": "Pendapatan APEX turun 31% jadi US$43,71 juta dalam sembilan bulan 2026, tapi laba bersih melonjak ke US$5,09 juta dari US$1,52 juta seiring utang jangka panjang yang berkurang.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "APEX",
   "Apexindo Pratama Duta",
   "laporan keuangan",
   "emiten migas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-a886537f-1955-4b32-ac95-1f6e30ceb140-1/FinancialStatement-2026-III-APEX.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-salurkan-bsu-2026-ke-3-25-juta-pekerja-rp1-96-triliun",
  "category": "Ketenagakerjaan",
  "title": "BRI Salurkan BSU 2026 ke [3,25] Juta Pekerja, Rp1,96 Triliun",
  "deck": "BRI menyalurkan bantuan subsidi upah 2026 senilai Rp1,96 triliun kepada 3,25 juta pekerja lewat ATM, agen, dan kantor cabangnya di seluruh Indonesia.",
  "date": "18 Desember 2026",
  "image": "assets/img/bri-salurkan-bsu-2026-ke-3-25-juta-pekerja-rp1-96-triliun.jpg",
  "imageV": "mxsmg54q",
  "tags": [
   "BRI",
   "BSU 2026",
   "bank penyalur",
   "subsidi upah"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484354-dukung-program-pemerintah-bri-salurkan-bsu-2026-senilai-rp196-triliun"
 },
 {
  "slug": "dividen-interim-ipcm-rp4-40-saham-cair-15-januari-2027",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim IPCM Rp4,40/Saham: [Cair] 15 Januari 2027",
  "deck": "IPCM akan membagikan dividen interim Rp4,40 per saham, total Rp23,25 miliar, dibayarkan 15 Januari 2027 kepada pemegang saham yang tercatat pada 6 Januari 2027.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IPCM",
   "dividen interim",
   "Jasa Armada Indonesia",
   "Pelindo Group"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_IPCM_E007_b9bd618d-fb4f-46db-85fc-5509185bda41-20261218113330.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pefindo-tegaskan-peringkat-ida-obligasi-inkp-rp10-triliun",
  "category": "Aksi Korporasi",
  "title": "PEFINDO [Tegaskan] Peringkat idA+ Obligasi INKP Rp10 Triliun",
  "deck": "PEFINDO menegaskan peringkat idA+ untuk tiga instrumen utang berkelanjutan INKP senilai total Rp10 triliun dan US$100 juta, berlaku hingga Desember 2027.",
  "date": "18 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INKP",
   "PEFINDO",
   "peringkat obligasi",
   "sukuk mudharabah"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261218_INKP_E019_245be57c-5c9a-497b-9eda-dbc378b878b5-20261218113042.pdf",
  "sourceLabel": "IDX"
 }
];
