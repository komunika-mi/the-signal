// Indeks ramping untuk beranda dan berita.html: kartu + pencarian saja,
// tanpa badan artikel. Diturunkan dari articles.js oleh bake-root.mjs -
// jangan diedit manual, dan JANGAN memuat articles.js dari halaman mana
// pun: 45% isinya tidak pernah dipakai browser dan ukurannya tumbuh
// mengikuti arsip.
var ARTICLES = [
 {
  "slug": "penjualan-mobil-ri-dekati-target-850-ribu-unit-di-2026",
  "category": "Industri",
  "title": "Penjualan Mobil RI [Dekati] Target 850 Ribu Unit di 2026",
  "deck": "Distribusi mobil dari pabrik ke dealer sepanjang Januari-November 2026 mencapai 845.539 unit, mendekati target tahunan GAIKINDO sebesar 850 ribu unit.",
  "date": "17 Desember 2026",
  "image": "assets/img/penjualan-mobil-ri-dekati-target-850-ribu-unit-di-2026.jpg",
  "imageV": "mxra9aml",
  "tags": [
   "GAIKINDO",
   "Otomotif",
   "Penjualan Mobil",
   "ASEAN"
  ],
  "kreditFoto": "Gabungan Industri Kendaraan Bermotor Indonesia",
  "sourceUrl": "https://www.gaikindo.or.id/kerjasama-dan-dukungan-pemerintah-dorong-industri-otomotif-ri-tumbuh-positif-di-2026/",
  "sourceLabel": "Gabungan Industri Kendaraan Bermotor Indonesia"
 },
 {
  "slug": "menteri-esdm-ke-tokyo-desak-percepatan-fid-proyek-masela",
  "category": "Energi",
  "title": "Menteri ESDM ke Tokyo Desak Percepatan [FID] Proyek Masela",
  "deck": "Menteri ESDM Bahlil Lahadalia mendesak percepatan keputusan investasi akhir proyek gas Masela senilai Rp385 triliun, yang ditargetkan membuka 12.000 lapangan kerja saat puncak konstruksi.",
  "date": "17 Desember 2026",
  "image": "assets/img/menteri-esdm-ke-tokyo-desak-percepatan-fid-proyek-masela.jpg",
  "imageV": "mxra9c6g",
  "tags": [
   "Masela",
   "LNG",
   "FID",
   "INPEX"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/bahlil-ke-tokyo-dorong-percepatan-fid-masela-proyek-rp385-triliun-siap-buka-12000-lapangan-kerja",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "pnm-pangkas-bunga-kredit-perempuan-prasejahtera-ke-8",
  "category": "UMKM",
  "title": "PNM Pangkas Bunga Kredit Perempuan Prasejahtera ke [8%]",
  "deck": "PNM menghadirkan pembiayaan KPPS dengan bunga 8 persen flat per tahun bagi perempuan pengusaha ultra mikro, tanpa mengurangi layanan pendampingan usaha.",
  "date": "17 Desember 2026",
  "image": "assets/img/pnm-pangkas-bunga-kredit-perempuan-prasejahtera-ke-8.jpg",
  "imageV": "mxra9cl0",
  "tags": [
   "PNM",
   "KPPS",
   "UMKM",
   "Pembiayaan Mikro"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484187-pnm-ringankan-bunga-kpps-layanan-dan-program-pemberdayaan-tetap-berjalan-optima"
 },
 {
  "slug": "rupslb-flmc-18-november-pindah-domisili-dan-rencana-anak-usaha",
  "category": "Aksi Korporasi",
  "title": "RUPSLB FLMC 18 November: [Pindah Domisili] dan Rencana Anak Usaha",
  "deck": "FLMC memanggil RUPSLB pada 18 November 2026 di Bandung dengan agenda penyesuaian KBLI, rencana anak usaha, dan perubahan domisili perseroan.",
  "date": "17 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FLMC",
   "RUPSLB",
   "anak usaha",
   "domisili perseroan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261217_FLMC_E002_ea669eca-033f-4fde-9755-2b1689fa3f02-20261217121908.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "indeks-anti-pencucian-uang-ri-lampaui-target-rpjmn",
  "category": "Makroekonomi",
  "title": "Indeks Anti Pencucian Uang RI [Lampaui] Target RPJMN",
  "deck": "Skor efektivitas rezim anti pencucian uang Indonesia 2026 mencapai 5,91 dari skala 10, melampaui target RPJMN 5,60, meski kapasitas SDM dan pelaksanaan di lapangan masih lemah.",
  "date": "17 Desember 2026",
  "image": "assets/img/indeks-anti-pencucian-uang-ri-lampaui-target-rpjmn.jpg",
  "imageV": "mxr3uzs2",
  "tags": [
   "PPATK",
   "Pencucian Uang",
   "FATF",
   "APUPPT"
  ],
  "kreditFoto": "Pusat Pelaporan dan Analisis Transaksi Keuangan",
  "sourceUrl": "https://www.ppatk.go.id/siaran_pers/read/1731/lampaui-target-rpjmn-indeks-efektivitas-rezim-apuppt-2026-capai-591.html",
  "sourceLabel": "Pusat Pelaporan dan Analisis Transaksi Keuangan"
 },
 {
  "slug": "kppu-setop-perkara-lpg-tegal-usai-hibarnas-penuhi-pakta",
  "category": "Energi",
  "title": "KPPU Setop Perkara LPG Tegal Usai Hibarnas [Penuhi] Pakta",
  "deck": "KPPU menghentikan pemeriksaan distributor LPG PT Hibarnas Jaya di Tegal usai 63 pangkalannya mengubah kontrak agar tak lagi mewajibkan pembelian LPG nonsubsidi untuk mendapat jatah LPG subsidi 3 kg.",
  "date": "17 Desember 2026",
  "image": "assets/img/tabung-lpg.jpg",
  "tags": [
   "KPPU",
   "LPG",
   "Persaingan Usaha",
   "Tegal"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-hentikan-pemeriksaan-perkara-lpg-di-tegal-setelah-pt-hibarnas-jaya-penuhi-pakta-integritas",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "ri-kejar-fid-proyek-gas-masela-paling-lambat-januari-2027",
  "category": "Energi",
  "title": "RI Kejar FID Proyek Gas Masela Paling Lambat [Januari] 2027",
  "deck": "Pemerintah mendorong INPEX ambil keputusan investasi akhir Masela paling lambat Januari 2027, sembari menimbang permintaan subkontraktor asing untuk pekerjaan berteknologi tinggi.",
  "date": "17 Desember 2026",
  "image": "assets/img/ri-kejar-fid-proyek-gas-masela-paling-lambat-januari-2027.jpg",
  "imageV": "mxr3v1hp",
  "tags": [
   "Masela",
   "INPEX",
   "ESDM",
   "LNG"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/dorong-fid-masela-paling-lambat-januari-2027-pemerintah-siap-fasilitasi-inpex-dan-perkuat-industri-jasa-migas-nasional",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "esdm-kebut-fid-lng-masela-rp385-t-di-tokyo",
  "category": "Energi",
  "title": "ESDM Kebut [FID] LNG Masela Rp385 T di Tokyo",
  "deck": "Menteri ESDM Bahlil Lahadalia temui INPEX Masela di Tokyo untuk kebut keputusan investasi final proyek LNG Masela Rp385 triliun yang disebut berpotensi buka 12.000 lapangan kerja.",
  "date": "17 Desember 2026",
  "image": "assets/img/esdm-kebut-fid-lng-masela-rp385-t-di-tokyo.jpg",
  "imageV": "mxra9cts",
  "tags": [
   "LNG Masela",
   "Bahlil Lahadalia",
   "FID",
   "ESDM"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484176-bahlil-kebut-proyek-lng-masela-rp385-triliun-siap-buka-12000-lapangan-kerja"
 },
 {
  "slug": "bahlil-kebut-fid-lng-masela-investasi-rp368-triliun",
  "category": "Energi",
  "title": "Bahlil Kebut [FID] LNG Masela, Investasi Rp368 Triliun",
  "deck": "Menteri ESDM Bahlil Lahadalia mendorong percepatan keputusan investasi akhir proyek LNG Abadi Blok Masela senilai Rp368,1 triliun saat bertemu manajemen INPEX Masela di Tokyo.",
  "date": "17 Desember 2026",
  "image": "assets/img/bahlil-kebut-fid-lng-masela-investasi-rp368-triliun.jpg",
  "imageV": "mxr3v21e",
  "tags": [
   "LNG Masela",
   "Bahlil Lahadalia",
   "ESDM",
   "INPEX"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484176-bahlil-kebut-proyek-lng-masela-rp368-triliun-siap-buka-12000-lapangan-kerja"
 },
 {
  "slug": "buyback-folk-18-desember-pembelian-maksimal-200-juta-saham",
  "category": "Aksi Korporasi",
  "title": "Buyback FOLK 18 Desember: [Pembelian] Maksimal 200 Juta Saham",
  "deck": "FOLK akan membeli kembali maksimal 200 juta saham (4,89% saham beredar) seharga maksimal Rp113 per saham, periode 18 Desember 2026-17 Maret 2027, didanai Rp20 miliar dari kas internal.",
  "date": "17 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FOLK",
   "buyback",
   "pasar modal",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261217_FOLK_E006_a1a9509f-9cab-412d-a1a6-89e6e000760a-20261217110913.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tyre-tanggapi-permintaan-bursa-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "TYRE Tanggapi Permintaan Bursa: [Tak Ada] Info Material",
  "deck": "TYRE menjawab permintaan penjelasan Bursa soal volatilitas sahamnya: tidak ada informasi material tersembunyi dan tidak ada rencana aksi korporasi dalam tiga bulan ke depan.",
  "date": "17 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TYRE",
   "Bursa Efek Indonesia",
   "Volatilitas Saham",
   "Keterbukaan Informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261217_TYRE_E023A_2be5cdec-85f1-473c-9850-c3f7e6546228-20261217102730.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "produksi-mobil-listrik-dan-hybrid-ri-naik-116-persen",
  "category": "Industri",
  "title": "Produksi Mobil Listrik dan Hybrid RI [Naik] 116 Persen",
  "deck": "Kemenperin catat produksi kendaraan listrik dan hybrid RI naik 116,6 persen jadi 227.606 unit sepanjang Januari-Oktober 2026, seiring pangsa pasarnya melonjak ke 28,9 persen.",
  "date": "17 Desember 2026",
  "image": "assets/img/produksi-mobil-listrik-dan-hybrid-ri-naik-116-persen.jpg",
  "imageV": "mxqwudn4",
  "tags": [
   "mobil listrik",
   "industri otomotif",
   "Kemenperin",
   "TKDN"
  ],
  "kreditFoto": "Gabungan Industri Kendaraan Bermotor Indonesia",
  "sourceUrl": "https://www.gaikindo.or.id/kementerian-perindustrian-produksi-mobil-listrik-dan-hybrid-ri-naik-116-persen/",
  "sourceLabel": "Gabungan Industri Kendaraan Bermotor Indonesia"
 },
 {
  "slug": "parlemen-eropa-sahkan-perjanjian-dagang-ri-ue-berlaku-2027",
  "category": "Global",
  "title": "Parlemen Eropa [Sahkan] Perjanjian Dagang RI-UE, Berlaku 2027",
  "deck": "Parlemen Eropa meloloskan IEU-CEPA dan IPA dengan dukungan mayoritas, membuka jalan perjanjian dagang dan investasi RI-UE berlaku mulai 1 Januari 2027.",
  "date": "17 Desember 2026",
  "image": "assets/img/global-pelabuhan.jpg",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "investasi",
   "perdagangan"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7310/tonggak-sejarah-satu-dekade-diplomasi-ekonomi-parlemen-eropa-resmi-sahkan-ieu-cepa-dan-ipa-berlaku-efektif-mulai-1-januari-2027",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "investasi-proyek-gas-masela-rp368-t-dipercepat-ke-fid",
  "category": "Energi",
  "title": "Investasi Proyek Gas Masela Rp368 T [Dipercepat] ke FID",
  "deck": "Menteri ESDM Bahlil Lahadalia menemui manajemen INPEX Masela di Tokyo untuk mendorong percepatan keputusan investasi akhir proyek gas Masela senilai US$20 miliar.",
  "date": "17 Desember 2026",
  "image": "assets/img/investasi-proyek-gas-masela-rp368-t-dipercepat-ke-fid.jpg",
  "imageV": "mxqwugpg",
  "tags": [
   "Blok Masela",
   "LNG",
   "ESDM",
   "Maluku"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/bahlil-ke-tokyo-dorong-percepatan-fid-masela-proyek-rp3681-triliun-siap-buka-12000-lapangan-kerja",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "harga-emas-antam-turun-rp25-000-jadi-rp2-458-000-gram",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Turun] Rp25.000 Jadi Rp2.458.000/Gram",
  "deck": "Harga emas batangan Antam turun Rp25.000 menjadi Rp2.458.000 per gram pada 17 Desember 2026, sementara harga buyback ikut turun ke Rp2.186.000 per gram.",
  "date": "17 Desember 2026",
  "image": "assets/img/harga-emas-antam-turun-rp25-000-jadi-rp2-458-000-gram.jpg",
  "imageV": "mxqwugvf",
  "tags": [
   "emas antam",
   "harga emas antam",
   "logam mulia",
   "buyback emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484152-saatnya-borong-harga-emas-antam-hari-ini-17-desember-2026-anjlok-jadi-rp2458000-per-gram"
 },
 {
  "slug": "dnet-teken-kredit-rp1-triliun-ke-bank-danamon-bunga-7-15",
  "category": "Aksi Korporasi",
  "title": "DNET Teken [Kredit] Rp1 Triliun ke Bank Danamon, Bunga 7,15%",
  "deck": "Indoritel Makmur (DNET) menandatangani perjanjian kredit berjangka Rp1 triliun dengan Bank Danamon, tanpa agunan, tenor 12 bulan untuk kebutuhan korporasi umum.",
  "date": "17 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DNET",
   "Indoritel Makmur",
   "Bank Danamon",
   "Perjanjian Kredit"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261217_DNET_E019_e6e10ea7-461a-44ae-b60c-2393fa24627c-20261217083939.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "boss-kuartal-iii-2026-defisit-modal-melebar-rp269-miliar",
  "category": "Aksi Korporasi",
  "title": "BOSS Kuartal III 2026: [Defisit Modal] Melebar Rp269 Miliar",
  "deck": "Laporan keuangan interim Kuartal III 2026 menunjukkan defisiensi modal BOSS melebar menjadi Rp269,07 miliar dari Rp260,16 miliar akhir 2025, sementara penjualan tetap nihil.",
  "date": "17 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOSS",
   "laporan keuangan interim",
   "defisiensi modal",
   "batu bara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-76174028-8646-41e8-b0f0-60d8cae04fed-1/FinancialStatement-2026-III-BOSS.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "arci-catatkan-obligasi-sukuk-rp668-5-miliar-di-bei-17-desember",
  "category": "Aksi Korporasi",
  "title": "ARCI [Catatkan] Obligasi-Sukuk Rp668,5 Miliar di BEI 17 Desember",
  "deck": "ARCI mencatatkan obligasi dan sukuk tahap I senilai Rp668,5 miliar di BEI mulai 17 Desember 2026, dengan rating idA+ dari Pefindo.",
  "date": "17 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARCI",
   "Obligasi Korporasi",
   "Sukuk",
   "Archi Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261217_ARCI_B011_korporasi_85ad2c27-a420-4f72-92ce-2fc78ab77338-20261217005425.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-prtl-jatuh-tempo-17-desember-pelunasan-rp755-miliar",
  "category": "Aksi Korporasi",
  "title": "Obligasi PRTL Jatuh Tempo 17 Desember: [Pelunasan] Rp755 Miliar",
  "deck": "Obligasi Protelindo (PRTL) seri C senilai pokok Rp744 miliar jatuh tempo 17 Desember 2026, dan perusahaan menyatakan dana pelunasan Rp755,3 miliar sudah siap.",
  "date": "17 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PRTL",
   "obligasi",
   "jatuh tempo",
   "Protelindo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261217_PRTL_B012_f15714e5-6e8a-481a-a0b8-f51605d4e2d2-20261217005336.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pertamina-sulap-perpustakaan-sd-di-bali-jadi-ruang-baca-laut",
  "category": "BUMN",
  "title": "Pertamina [Sulap] Perpustakaan SD di Bali Jadi Ruang Baca Laut",
  "deck": "Pertamina Trans Kontinental menyulap perpustakaan SDN 4 Manggis, Bali, jadi ruang baca bertema laut lewat program Ocean LiteraSEA, bagian dari target revitalisasi 58 sekolah.",
  "date": "16 Desember 2026",
  "image": "assets/img/pertamina-sulap-perpustakaan-sd-di-bali-jadi-ruang-baca-laut.jpg",
  "imageV": "mxqg7yh7",
  "tags": [
   "pertamina",
   "perpustakaan",
   "csr",
   "literasi laut"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484097-sulap-perpustakaan-pertamina-trans-kontinental-dorong-literasi-di-sdn-4-manggis"
 },
 {
  "slug": "bmas-teken-transaksi-afiliasi-jasa-ti-senilai-thb10-01-juta",
  "category": "Aksi Korporasi",
  "title": "BMAS Teken Transaksi Afiliasi [Jasa TI] Senilai THB10,01 Juta",
  "deck": "BMAS teken transaksi afiliasi jasa konsultasi TI senilai THB10,01 juta dengan KSoft, KInfra, dan KBTGSec untuk periode 2027.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BMAS",
   "transaksi afiliasi",
   "Kasikorn",
   "teknologi informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_BMAS_E025A_28241b5c-5b83-4187-9562-8256c9e3bad7-20261216225924.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tambang-batu-bara-kecil-incar-pasar-ekspor-ke-asia",
  "category": "Energi",
  "title": "Tambang Batu Bara Kecil Incar Pasar [Ekspor] ke Asia",
  "deck": "Program swasta menargetkan serapan awal 60 juta ton batu bara dari tambang kecil-menengah senilai Rp110 triliun per tahun, di tengah menyusutnya jumlah izin tambang aktif.",
  "date": "16 Desember 2026",
  "image": "assets/img/tambang-batu-bara-kecil-incar-pasar-ekspor-ke-asia.jpg",
  "imageV": "mxqg7yx9",
  "tags": [
   "batu bara",
   "tambang kecil",
   "ekspor",
   "izin tambang"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484094-upaya-perluas-jangkauan-pasar-internasional-batu-bara-bagi-pertambangan-kecil"
 },
 {
  "slug": "kemendag-ditjen-bea-cukai-teken-kerja-sama-integrasi-data",
  "category": "Bisnis",
  "title": "Kemendag-Ditjen Bea Cukai Teken Kerja Sama [Integrasi] Data",
  "deck": "Kementerian Perdagangan dan Ditjen Bea Cukai menandatangani kerja sama lima tahun untuk mempertukarkan data ekspor, impor, dan asal barang lewat sistem INSW.",
  "date": "16 Desember 2026",
  "image": "assets/img/kemendag-ditjen-bea-cukai-teken-kerja-sama-integrasi-data.jpg",
  "imageV": "mxqb2csu",
  "tags": [
   "Kemendag",
   "Bea Cukai",
   "ekspor impor",
   "INSW"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/integrasi-data-ditjen-daglu-ditjen-bea-dan-cukai-optimalkan-perdagangan-luar-negeri",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "cek-keaslian-laporan-audit-lewat-qr-code",
  "category": "Bisnis",
  "title": "Cek Keaslian Laporan Audit Lewat [QR Code]",
  "deck": "IAPI mengimbau pelaku usaha, investor, dan bank memverifikasi laporan auditor independen lewat QR Code agar terhindar dari laporan audit palsu atau pencatutan identitas akuntan publik.",
  "date": "16 Desember 2026",
  "image": "assets/img/cek-keaslian-laporan-audit-lewat-qr-code.jpg",
  "imageV": "mxqg84se",
  "tags": [
   "Laporan Auditor Independen",
   "IAPI",
   "QR Code",
   "Akuntan Publik"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484101-cukup-pindai-qr-code-ini-3-cara-memastikan-laporan-audit-perusahaan-asli"
 },
 {
  "slug": "kebun-sawit-wakaf-di-aceh-jalan-garap-potensi-rp180-triliun",
  "category": "Makroekonomi",
  "title": "Kebun Sawit Wakaf di Aceh, Jalan Garap Potensi [Rp180 Triliun]",
  "deck": "Kebun sawit wakaf perantau Aceh Singkil-Subulussalam tumbuh dari 6,7 ke 20 hektare, jadi contoh di tengah realisasi wakaf nasional yang baru Rp3,5 triliun dari potensi Rp180 triliun per tahun.",
  "date": "16 Desember 2026",
  "image": "assets/img/kebun-sawit-wakaf-di-aceh-jalan-garap-potensi-rp180-triliun.jpg",
  "imageV": "mxqg85e8",
  "tags": [
   "wakaf",
   "Badan Wakaf Indonesia",
   "sawit",
   "ekonomi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484100-potensi-wakaf-nasional-rp180-triliun-dapat-menjadi-penggerak-ekonomi"
 },
 {
  "slug": "mind-id-dan-brin-perpanjang-kerja-sama-riset-tambang",
  "category": "BUMN",
  "title": "MIND ID dan BRIN Perpanjang Kerja Sama Riset [Tambang]",
  "deck": "MIND ID memperbarui nota kesepahaman lima tahun dengan BRIN untuk riset dan pemanfaatan hasil inovasi di industri pertambangan, melanjutkan kolaborasi yang berjalan sejak 2023.",
  "date": "16 Desember 2026",
  "image": "assets/img/mind-id-dan-brin-perpanjang-kerja-sama-riset-tambang.jpg",
  "imageV": "mxqb2da0",
  "tags": [
   "MIND ID",
   "BRIN",
   "pertambangan",
   "riset"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484093-upaya-pengembangan-industri-pertambangan-mind-id-gandeng-brin"
 },
 {
  "slug": "csis-modal-di-oih-susut-rp1-25-miliar-saham-tetap-25",
  "category": "Aksi Korporasi",
  "title": "CSIS: Modal di OIH [Susut] Rp1,25 Miliar, Saham Tetap 25%",
  "deck": "RUPS entitas asosiasi OIH pada 16 Desember memangkas modal ditempatkan, nilai kepemilikan CSIS turun jadi Rp40 miliar namun persentasenya tetap 25%.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CSIS",
   "entitas asosiasi",
   "OIH",
   "modal ditempatkan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_CSIS_E019_00632081-27fe-4261-9dd4-38e75ee1e5fd-20261216214733.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "indonesia-teken-amendemen-tarif-dagang-dengan-as",
  "category": "Global",
  "title": "Indonesia Teken Amendemen [Tarif] Dagang dengan AS",
  "deck": "Indonesia dan Amerika Serikat menandatangani amendemen Perjanjian Dagang Resiprokal di sela KTT G20 Miami, memperkuat perlindungan ekspor dan industri padat karya dari risiko tarif tambahan.",
  "date": "16 Desember 2026",
  "image": "assets/img/indonesia-teken-amendemen-tarif-dagang-dengan-as.jpg",
  "imageV": "mxqb2dms",
  "tags": [
   "perdagangan",
   "Amerika Serikat",
   "tarif ekspor"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484089-indonesia-resmi-amendemen-perjanjian-dagang-dengan-as"
 },
 {
  "slug": "esdm-ajak-mahasiswa-ikut-jaga-ketahanan-energi-nasional",
  "category": "Energi",
  "title": "ESDM Ajak Mahasiswa Ikut Jaga [Ketahanan] Energi Nasional",
  "deck": "Kementerian ESDM mengajak mahasiswa dan akademisi ikut berkontribusi menjaga ketahanan energi nasional, dari riset terapan hingga magang di industri migas.",
  "date": "16 Desember 2026",
  "image": "assets/img/esdm-ajak-mahasiswa-ikut-jaga-ketahanan-energi-nasional.jpg",
  "imageV": "mxqb2e04",
  "tags": [
   "ketahanan energi",
   "esdm",
   "migas",
   "sumatera utara"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484085-generasi-muda-diminta-ikut-andil-realisasi-ketahanan-energi-nasional"
 },
 {
  "slug": "diplomasi-ekonomi-ri-raih-investasi-us-3-4-miliar",
  "category": "Global",
  "title": "Diplomasi Ekonomi RI Raih Investasi [US$3,4 Miliar]",
  "deck": "Pemerintah merampungkan amendemen perjanjian dagang dengan AS dan mencatat tujuh kesepakatan investasi senilai US$3,4 miliar menjelang akhir 2026.",
  "date": "16 Desember 2026",
  "image": "assets/img/diplomasi-ekonomi-ri-raih-investasi-us-3-4-miliar.jpg",
  "imageV": "mxqb2eel",
  "tags": [
   "diplomasi ekonomi",
   "tarif AS",
   "investasi",
   "ekspor sawit"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484081-diplomasi-ekonomi-prabowo-akhir-2026-investasi-usd-34-miliar-dan-akses-pasar"
 },
 {
  "slug": "pemerintah-bangun-jaringan-gas-untuk-959-ribu-rumah-di-jawa",
  "category": "Energi",
  "title": "Pemerintah Bangun [Jaringan Gas] untuk 959 Ribu Rumah di Jawa",
  "deck": "Kementerian ESDM mempercepat pembangunan 959.232 sambungan jaringan gas rumah tangga di delapan kabupaten dan kota di Pulau Jawa dalam 2,5 tahun untuk menekan ketergantungan pada elpiji subsidi.",
  "date": "16 Desember 2026",
  "image": "assets/img/pemerintah-bangun-jaringan-gas-untuk-959-ribu-rumah-di-jawa.jpg",
  "imageV": "mxqb2eq3",
  "tags": [
   "jargas",
   "gas bumi",
   "elpiji",
   "Kementerian ESDM"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484078-tak-perlu-antre-tabung-lagi-959-ribu-rumah-tangga-di-jawa-bakal-nikmati-jargas"
 },
 {
  "slug": "bank-bjb-raih-bumd-terbaik-di-bumd-awards-2026",
  "category": "Perbankan",
  "title": "Bank BJB Raih [BUMD] Terbaik di BUMD Awards 2026",
  "deck": "Bank bjb dan Pemprov Jawa Barat meraih penghargaan tertinggi di BUMD Awards 2026 dari Kemendagri, menegaskan peran sebagai bank pembangunan daerah.",
  "date": "16 Desember 2026",
  "image": "assets/img/bank-bjb-raih-bumd-terbaik-di-bumd-awards-2026.jpg",
  "imageV": "mxqb2f28",
  "tags": [
   "bank bjb",
   "bumd awards 2026",
   "jawa barat",
   "perbankan daerah"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484074-raih-predikat-terbaik-bumd-awards-2026-bank-bjb-nilai-capaian-sebagai-motivasi"
 },
 {
  "slug": "magma-indonesia-tambah-fitur-deteksi-lokasi-rawan-bencana",
  "category": "Teknologi",
  "title": "MAGMA Indonesia Tambah Fitur [Deteksi] Lokasi Rawan Bencana",
  "deck": "Badan Geologi memperbarui aplikasi MAGMA Indonesia dengan fitur yang mengirim notifikasi otomatis saat pengguna mendekati kawasan rawan gunung api, gempa, dan longsor.",
  "date": "16 Desember 2026",
  "image": "assets/img/magma-indonesia-tambah-fitur-deteksi-lokasi-rawan-bencana.jpg",
  "imageV": "mxqb2few",
  "tags": [
   "MAGMA Indonesia",
   "Kementerian ESDM",
   "bencana geologi",
   "gunung api"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484069-magma-indonesia-bisa-deteksi-lokasi-rawan-bencana-hingga-pantau-gunung-api"
 },
 {
  "slug": "endeecomm-luncurkan-teori-a-pie-untuk-strategi-pemasaran",
  "category": "Bisnis",
  "title": "Endeecomm Luncurkan Teori [A-PIE] untuk Strategi Pemasaran",
  "deck": "Endeecomm Group memperkenalkan kerangka Theory of A-PIE, empat pilar komunikasi pemasaran untuk menata strategi brand di tengah fragmentasi media digital.",
  "date": "16 Desember 2026",
  "image": "assets/img/endeecomm-luncurkan-teori-a-pie-untuk-strategi-pemasaran.jpg",
  "imageV": "mxqb2frl",
  "tags": [
   "Endeecomm",
   "A-PIE",
   "komunikasi pemasaran",
   "branding"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484067-endeecomm-perkenalkan-a-pie-empat-pilar-komunikasi-pemasaran"
 },
 {
  "slug": "dfam-2025-going-concern-diragukan-rugi-kso-rp32-miliar",
  "category": "Aksi Korporasi",
  "title": "DFAM 2025: [Going Concern] Diragukan, Rugi KSO Rp32 Miliar",
  "deck": "Auditor meragukan kelangsungan usaha DFAM usai rugi Rp11,1 miliar, defisit Rp83,4 miliar, dan dugaan kecurangan KSO anak usaha senilai Rp32 miliar.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DFAM",
   "laporan keuangan tahunan",
   "going concern",
   "kerja sama operasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-43ef9298-c109-4b87-8d24-3dce8b7740cb-1/FinancialStatement-2025-Tahunan-DFAM.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bank-bjb-raih-predikat-badan-publik-informatif-dari-ki-jabar",
  "category": "Perbankan",
  "title": "bank bjb Raih Predikat Badan Publik [Informatif] dari KI Jabar",
  "deck": "bank bjb meraih predikat Badan Publik Informatif 2026 dari Komisi Informasi Jawa Barat atas penilaian keterbukaan informasi publik.",
  "date": "16 Desember 2026",
  "image": "assets/img/bank-bjb-raih-predikat-badan-publik-informatif-dari-ki-jabar.jpg",
  "imageV": "mxqb2gd9",
  "tags": [
   "bank bjb",
   "keterbukaan informasi",
   "BUMD",
   "Jawa Barat"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484060-bank-bjb-raih-predikat-badan-publik-informatif-2026-dari-komisi-informasi-jabar"
 },
 {
  "slug": "bahlil-dorong-percepatan-fid-proyek-gas-masela-rp364-triliun",
  "category": "Energi",
  "title": "Bahlil Dorong Percepatan [FID] Proyek Gas Masela Rp364 Triliun",
  "deck": "Menteri ESDM Bahlil Lahadalia mendorong percepatan keputusan investasi akhir proyek gas Blok Masela senilai Rp364 triliun saat bertemu INPEX Masela di Tokyo, dengan tender konstruksi utama dijadwalkan April 2027.",
  "date": "16 Desember 2026",
  "image": "assets/img/bahlil-dorong-percepatan-fid-proyek-gas-masela-rp364-triliun.jpg",
  "imageV": "mxq5fxdo",
  "tags": [
   "Blok Masela",
   "LNG",
   "FID",
   "ESDM"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/bahlil-ke-tokyo-dorong-percepatan-fid-masela-proyek-rp364-triliun-siap-buka-12000-lapangan-kerja",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "guna-jawab-surat-bursa-16-desember-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "GUNA Jawab Surat Bursa 16 Desember: [Tak Ada] Info Material",
  "deck": "BEI minta penjelasan atas volatilitas saham GUNA, perseroan memastikan tak ada info material tersembunyi dan tak ada rencana aksi korporasi tiga bulan ke depan.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GUNA",
   "keterbukaan informasi",
   "volatilitas saham",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_GUNA_E023A_bc63abb6-b292-4389-a30b-2839082b29c6-20261216195135.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "byan-jawab-permintaan-bursa-soal-volatilitas-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "BYAN Jawab Permintaan Bursa soal Volatilitas: [Tak Ada] Info Material",
  "deck": "BEI minta klarifikasi atas volatilitas transaksi saham BYAN; manajemen bantah ada info material yang belum diungkap atau rencana aksi korporasi tiga bulan ke depan.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BYAN",
   "Bayan Resources",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_BYAN_E023A_62031ff4-b849-4863-83cf-6288656d8428-20261216191217.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-data-21-des-laba-bersih-q3-naik-42",
  "category": "Aksi Korporasi",
  "title": "Public Expose DATA 21 Des: [Laba Bersih] Q3 Naik 42%",
  "deck": "Remala Abadi (DATA) menggelar Public Expose Tahunan pada 21 Desember 2026, memaparkan laba bersih kuartal III 2026 naik 42 persen menjadi Rp92,5 miliar.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DATA",
   "Public Expose",
   "Remala Abadi",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_DATA_E003_194b5885-a730-4d41-9c5d-8c04afaff156-20261216190827.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "medc-teken-fasilitas-kredit-mizuho-us-100-juta-tenor-5-tahun",
  "category": "Aksi Korporasi",
  "title": "MEDC Teken [Fasilitas Kredit] Mizuho US$100 Juta, Tenor 5 Tahun",
  "deck": "Medco Energi menandatangani fasilitas kredit baru maksimum US$100 juta dengan Bank Mizuho Indonesia, bertenor lima tahun, untuk membiayai ulang utang lama dan belanja modal.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEDC",
   "fasilitas kredit",
   "Bank Mizuho Indonesia",
   "utang korporasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_MEDC_E019_d7ba2069-b7ce-4b4e-ba00-650f992753c1-20261216190447.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "eraa-erablue-gandeng-cdh-investments-modal-naik-rp805-56-m",
  "category": "Aksi Korporasi",
  "title": "ERAA: Erablue Gandeng CDH Investments, Modal [Naik] Rp805,56 M",
  "deck": "Erablue, afiliasi ERAA, menerima investasi CDH Investments Rp80,56 miliar untuk 80.556 saham baru, modal disetor naik jadi Rp805,56 miliar dan saham Erajaya Digital terdilusi.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ERAA",
   "Erablue",
   "CDH Investments",
   "investasi strategis"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_ERAA_E019_b336998f-a7c2-45c1-a84a-e96ab12651f3-20261216185922.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hilirisasi-batu-bara-ri-diperluas-ke-metanol-etanol",
  "category": "Energi",
  "title": "Hilirisasi Batu Bara RI [Diperluas] ke Metanol-Etanol",
  "deck": "Pemerintah memperluas hilirisasi batu bara dari sekadar pengganti elpiji ke metanol dan etanol, dengan proyek Indonesia-Tiongkok senilai US$1,8 miliar sebagai salah satu buktinya.",
  "date": "16 Desember 2026",
  "image": "assets/img/hilirisasi-batu-bara-ri-diperluas-ke-metanol-etanol.jpg",
  "imageV": "mxq5fxrz",
  "tags": [
   "batu bara",
   "hilirisasi",
   "energi",
   "coal-to-ethanol"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484038-pemerintah-semakin-serius-garap-hilirisasi-perkuat-ketahanan-energi-nasional"
 },
 {
  "slug": "bike-terima-pinjaman-pmj-15-desember-usai-dua-kali-tertunda",
  "category": "Aksi Korporasi",
  "title": "BIKE Terima [Pinjaman] PMJ 15 Desember, Usai Dua Kali Tertunda",
  "deck": "BIKE menerima pinjaman dari PMJ pada 15 Desember 2026, merampungkan rencana utang berelasi yang sempat dua kali ditunda di RUPSLB sejak November.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BIKE",
   "pinjaman",
   "PMJ",
   "utang afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_BIKE_E019_05b1f9fa-5e51-4838-9b45-0a9ec4a60cc6-20261216183944.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-vrna-21-desember-laba-balik-untung-npf-naik-ke-3-94",
  "category": "Aksi Korporasi",
  "title": "[Public Expose] VRNA 21 Desember: Laba Balik Untung, NPF Naik ke 3,94%",
  "deck": "VRNA gelar public expose tahunan 21 Desember 2026; laba bersih berbalik untung tipis, rasio piutang bermasalah melonjak jadi 3,94 persen.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "VRNA",
   "Mizuho Leasing",
   "Public Expose",
   "NPF"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_VRNA_E003_ba1d8cf4-f118-4dd1-a8f2-836abd23c2b1-20261216183852.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mknt-koreksi-utang-usaha-ke-bursa-ekuitas-positif-rp11-6-m",
  "category": "Aksi Korporasi",
  "title": "MKNT Koreksi Utang Usaha ke Bursa: Ekuitas [Positif] Rp11,6 M",
  "deck": "MKNT menjelaskan ke Bursa bahwa koreksi pencatatan utang usaha membuat ekuitasnya berbalik dari minus Rp6,44 miliar menjadi positif Rp11,59 miliar per 30 September 2026.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MKNT",
   "Laporan Keuangan",
   "Restatement",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_MKNT_E023A_06e48fe2-2db0-4a2a-8b9e-f91edf453ed3-20261216181914.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-wika-sukuk-tahap-ii-2022-restrukturisasi-masuk-agenda",
  "category": "Aksi Korporasi",
  "title": "RUPSU WIKA Sukuk Tahap II 2022: [Restrukturisasi] Masuk Agenda",
  "deck": "Ralat panggilan RUPSU Sukuk Mudharabah II WIKA Tahap II 2022 memperluas agenda rapat dengan usulan ubah jatuh tempo, nisbah bagi hasil, dan rasio keuangan.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "sukuk mudharabah",
   "gagal bayar",
   "restrukturisasi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_WIKA_E019_29770a53-fffe-44bd-a4ce-3e9af5ff41c6-20261216180748.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ralat-rupsu-wika-sukuk-iii-tahap-i-restrukturisasi-masuk-agenda",
  "category": "Aksi Korporasi",
  "title": "Ralat RUPSU WIKA Sukuk III Tahap I: [Restrukturisasi] Masuk Agenda",
  "deck": "WIKA memperluas agenda rapat pemegang Sukuk Mudharabah III Tahap I 2022, kini mencakup usulan ubah jatuh tempo, bagi hasil, dan rasio keuangan, bukan sekadar penjelasan gagal bayar.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "sukuk mudharabah",
   "RUPSU",
   "restrukturisasi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_WIKA_E019_725f46ea-695b-433f-9cfc-178edc3f4171-20261216180526.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-amar-rp2-28-per-saham-cair-15-januari",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim AMAR Rp2,28 per Saham, [Cair] 15 Januari",
  "deck": "Bank Amar Indonesia membagikan dividen interim Rp41,07 miliar atau Rp2,28 per saham, dibayar 15 Januari 2027 setelah recording date 30 Desember 2026.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AMAR",
   "dividen interim",
   "Bank Amar Indonesia",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_AMAR_E007_84be3e93-7c31-43ea-a02e-1f08115d905a-20261216174221.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-inet-14-januari-2027-penggantian-wali-amanat-obligasi",
  "category": "Aksi Korporasi",
  "title": "RUPO INET 14 Januari 2027: [Penggantian] Wali Amanat Obligasi",
  "deck": "Wali Amanat Obligasi I INET, PT Bank KB Indonesia Tbk, menggelar RUPO 14 Januari 2027 di Jakarta dengan agenda penggantian Wali Amanat, atas permintaan INET.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INET",
   "RUPO",
   "Obligasi",
   "Wali Amanat"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_INET_E019_9abb0f06-ccba-4031-a1b9-097be8613db3-20261216173517.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hbat-jawab-bursa-penjualan-turun-12-49-arus-kas-minus-rp3-33-m",
  "category": "Aksi Korporasi",
  "title": "HBAT Jawab Bursa: [Penjualan] Turun 12,49%, Arus Kas Minus Rp3,33 M",
  "deck": "Menjawab permintaan penjelasan BEI atas laporan keuangan semester I 2026, HBAT mengonfirmasi penjualan turun 12,49% dan arus kas operasi negatif Rp3,33 miliar.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HBAT",
   "properti",
   "laporan keuangan",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_HBAT_E023A_a924e87b-ee07-422a-b758-31e4d90d9efd-20261216173147.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-pngo-21-des-laba-bersih-9m2026-naik-28-2",
  "category": "Aksi Korporasi",
  "title": "Public Expose PNGO 21 Des: [Laba Bersih] 9M2026 Naik 28,2%",
  "deck": "PT AEP Pinago Plantations (PNGO) catat laba bersih Rp273 miliar pada 9M2026, naik 28,2 persen, dipaparkan dalam Public Expose Tahunan 21 Desember 2026.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PNGO",
   "Public Expose",
   "Kelapa Sawit",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_PNGO_E003_94ad2f8b-66d6-4552-ba67-1abdc7d38de7-20261216172616.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-untr-rp8-84-triliun-tambah-modal-ke-dtn",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi UNTR Rp8,84 Triliun: [Tambah] Modal ke DTN",
  "deck": "UNTR dan anak usahanya PAMA menyuntik modal Rp8,84 triliun ke PT Danusa Tambang Nusantara, menambah saham tanpa mengubah rasio kendali 60:40.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UNTR",
   "transaksi afiliasi",
   "DTN",
   "PAMA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_UNTR_E025A_49643179-7907-4c01-80ab-d43109bf54e8-20261216171456.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bbkp-transaksi-afiliasi-rp23-24-miliar-kontrak-ke-kbdsi",
  "category": "Aksi Korporasi",
  "title": "BBKP Transaksi Afiliasi Rp23,24 Miliar: [Kontrak] ke KBDSI",
  "deck": "BBKP menandatangani kontrak transaksi afiliasi senilai Rp23,24 miliar dengan PT KB Data Systems Indonesia untuk layanan digital dan keamanan TI 2026.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BBKP",
   "transaksi afiliasi",
   "KB Data Systems Indonesia",
   "KB Financial Group"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_BBKP_E025A_537e8502-d534-414e-a636-6a5afeefb48a-20261216171136.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmthmetd-heli-29-desember-pelaksanaan-harga-rp185-dilusi-10",
  "category": "Aksi Korporasi",
  "title": "PMTHMETD HELI 29 Desember: [Pelaksanaan] Harga Rp185, Dilusi 10%",
  "deck": "HELI jelaskan ke BEI bahwa dana PMTHMETD Rp15,4 miliar dipakai beli 60% saham PEAR Rp14,4 miliar, dengan Alta Internasional sebagai pemodal tunggal.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HELI",
   "PMTHMETD",
   "Akuisisi PEAR",
   "Dilusi Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_HELI_E023A_5f9b381c-c695-4047-88dc-46a1f9379058-20261216171002.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smcb-vub-teken-transaksi-afiliasi-rp705-miliar-maklon-beton",
  "category": "Aksi Korporasi",
  "title": "SMCB-VUB Teken Transaksi Afiliasi Rp705 Miliar: [Maklon] Beton",
  "deck": "SMCB menjalin perjanjian maklon produksi beton senilai sekitar Rp705,45 miliar per tahun dengan VUB, afiliasinya sesama anak usaha Semen Indonesia.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMCB",
   "Transaksi Afiliasi",
   "Varia Usaha Beton",
   "Semen Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_SMCB_E025A_4a038f00-5415-4a48-8aa1-c5f6fcb054fc-20261216165702.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-kios-21-desember-penjualan-anjlok-55-di-9m-2026",
  "category": "Aksi Korporasi",
  "title": "Public Expose KIOS 21 Desember: [Penjualan] Anjlok 55% di 9M 2026",
  "deck": "Kioson menggelar public expose tahunan Senin, 21 Desember 2026 pukul 14.00 WIB, memaparkan penjualan neto yang turun 55 persen namun rugi menyusut 63 persen pada sembilan bulan pertama 2026.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KIOS",
   "public expose",
   "laporan keuangan",
   "Kioson"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_KIOS_E003_dfe6a71b-f732-420e-8213-9be094124e76-20261216165559.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-kras-22-januari-2027-jadwal-diumumkan-dps-30-des",
  "category": "Aksi Korporasi",
  "title": "RUPSLB KRAS 22 Januari 2027: [Jadwal] Diumumkan, DPS 30 Des",
  "deck": "Krakatau Steel menjadwalkan RUPSLB pada 22 Januari 2027 di Jakarta, dengan DPS 30 Desember 2026 dan pemanggilan resmi 31 Desember 2026.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KRAS",
   "RUPSLB",
   "Krakatau Steel"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_KRAS_E001_ba7705a3-18a4-49ca-8f59-8bf589606874-20261216164908.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-bpfi-tak-ada-informasi-material-di-balik-volatilitas-saham",
  "category": "Aksi Korporasi",
  "title": "UMA BPFI: [Tak Ada] Informasi Material di Balik Volatilitas Saham",
  "deck": "Menjawab surat permintaan penjelasan Bursa soal volatilitas transaksi sahamnya, Woori Finance Indonesia (BPFI) menyatakan tidak ada informasi material yang belum diungkap, termasuk dari pemegang saham utamanya.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BPFI",
   "Woori Finance Indonesia",
   "Unusual Market Activity",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_BPFI_E023A_335c833b-8905-4077-a22f-f3a55c5363e0-20261216164542.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-cbre-harga-anjlok-22-78-pmhmetd-masih-menunggu-rupslb",
  "category": "Aksi Korporasi",
  "title": "UMA CBRE: Harga Anjlok 22,78%, [PMHMETD] Masih Menunggu RUPSLB",
  "deck": "CBRE menjawab permintaan penjelasan BEI atas anjloknya harga saham 22,78% pada 7-11 Desember 2026, menegaskan tak ada info material baru dan rencana rights issue masih menunggu RUPSLB serta izin OJK.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBRE",
   "UMA",
   "PMHMETD",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_CBRE_E023A_d56e5f5c-d46e-479f-aca6-e67ad751f7ba-20261216164421.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-koka-pendapatan-9m2026-naik-278-rugi-menyempit",
  "category": "Aksi Korporasi",
  "title": "Public Expose KOKA: Pendapatan 9M2026 [Naik 278%], Rugi Menyempit",
  "deck": "Paparan publik tahunan KOKA 21 Desember 2026: pendapatan 9M2026 naik 278% jadi Rp102,33 miliar, rugi bersih menyempit jadi Rp9,37 miliar.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KOKA",
   "Public Expose",
   "Konstruksi",
   "Kinerja Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_KOKA_E003_5b6413c1-2e1c-4f1e-9de3-5fbd98ad870b-20261216163726.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-gdst-rp5-2-per-saham-cair-15-januari-2027",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim GDST Rp5,2 per Saham, [Cair] 15 Januari 2027",
  "deck": "GDST akan membagikan dividen interim tunai Rp5,2 per saham, total Rp48,06 miliar, dibayarkan 15 Januari 2027.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GDST",
   "dividen interim",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_GDST_E007_1162117d-d96e-4c61-90d5-4f3eb9529f7d-20261216162303.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-lpin-rp68-per-saham-cair-13-januari-2027",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim LPIN Rp68 per Saham, [Cair] 13 Januari 2027",
  "deck": "Multi Prima Sejahtera mengoreksi jadwal dividen interim 2026: Rp68 per saham, total Rp28,9 miliar, dibayar 13 Januari 2027.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LPIN",
   "dividen interim",
   "Multi Prima Sejahtera",
   "corporate action"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_LPIN_E007_986c33b8-ed0b-4b66-82fb-b0c45549c962-20261216161830.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fast-volume-transaksi-melonjak-5-kali-tanpa-fakta-material",
  "category": "Aksi Korporasi",
  "title": "FAST: Volume Transaksi Melonjak 5 Kali, [Tanpa] Fakta Material",
  "deck": "BEI minta penjelasan FAST soal volume transaksi melonjak ke 83,4 juta saham meski harga tertutup tetap Rp312; Perseroan membantah ada aksi korporasi atau rencana pelepasan saham pengendali.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FAST",
   "Bursa Efek Indonesia",
   "volatilitas transaksi",
   "Fast Food Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_FAST_E023A_e92893ec-eefa-4c08-a8c6-96f9e81f399f-20261216160538.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-enak-25-januari-2027-pmthmetd-terbitkan-10-saham-baru",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ENAK 25 Januari 2027: [PMTHMETD] Terbitkan 10% Saham Baru",
  "deck": "ENAK berencana terbitkan maksimal 216,67 juta saham baru lewat PMTHMETD tanpa hak memesan efek terlebih dahulu; RUPSLB digelar 25 Januari 2027.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ENAK",
   "PMTHMETD",
   "RUPSLB",
   "Champ Resto Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_ENAK_E019_db0ad020-4a33-4337-bf74-c88094a39ebe-20261216155551.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-enak-25-januari-2027-dps-pemegang-saham-30-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ENAK 25 Januari 2027: [DPS] Pemegang Saham 30 Desember",
  "deck": "ENAK menetapkan 30 Desember 2026 sebagai batas pencatatan pemegang saham berhak hadir di RUPSLB 25 Januari 2027 yang akan memutuskan penambahan modal tanpa hak memesan efek terlebih dahulu hingga 10 persen.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ENAK",
   "RUPSLB",
   "PMTHMETD",
   "Champ Resto"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_ENAK_E001_7953d2a7-36ff-4120-a483-3c895b9da431-20261216155531.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "investasi-rp114-5-triliun-mengalir-ke-industropolis-batang",
  "category": "Industri",
  "title": "Investasi [Rp114,5 Triliun] Mengalir ke Industropolis Batang",
  "deck": "Dalam enam tahun sejak berdiri, kawasan industri di Batang ini mengantongi komitmen investasi setara US$6,4 miliar dan menyerap 19 ribu tenaga kerja hingga November 2026.",
  "date": "16 Desember 2026",
  "image": "assets/img/investasi-rp114-5-triliun-mengalir-ke-industropolis-batang.jpg",
  "imageV": "mxq017oo",
  "tags": [
   "Industropolis Batang",
   "KEK",
   "Investasi Industri",
   "Jawa Tengah"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/484012-industropolis-batang-raup-komitmen-investasi-rp1145-triliun"
 },
 {
  "slug": "transaksi-afiliasi-jaya-rp7-miliar-suntik-modal-ke-anak-usaha-abs",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi JAYA Rp7 Miliar: [Suntik Modal] ke Anak Usaha ABS",
  "deck": "JAYA menyuntik modal kerja Rp7 miliar ke anak usahanya, PT Aman Bae Sentosa, pada 14 Desember 2026, transaksi afiliasi yang dikecualikan dari persetujuan RUPS.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JAYA",
   "transaksi afiliasi",
   "anak usaha",
   "modal kerja"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_JAYA_E019_2b254a94-749a-4b17-8c43-3b9b4c2af290-20261216144041.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pada-jawab-uma-bei-saham-turun-21-98-ke-rp71",
  "category": "Aksi Korporasi",
  "title": "PADA Jawab [UMA] BEI: Saham Turun 21,98% ke Rp71",
  "deck": "PT Personel Alih Daya Tbk menanggapi permintaan penjelasan BEI atas anjloknya harga saham 21,98 persen ke Rp71 dalam sepekan, menyatakan tidak ada informasi material yang disembunyikan.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PADA",
   "UMA",
   "volatilitas saham",
   "INET"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_PADA_E023A_c48100ef-903f-4ae3-86cc-c38ac0799d2d-20261216143708.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bi-naikkan-suku-bunga-acuan-ke-6-25-di-tengah-tekanan-rupiah",
  "category": "Moneter",
  "title": "BI [Naikkan] Suku Bunga Acuan ke 6,25% di Tengah Tekanan Rupiah",
  "deck": "Bank Indonesia menaikkan suku bunga acuan 25 basis poin menjadi 6,25% untuk menahan pelemahan rupiah dan mengantisipasi lonjakan inflasi pada 2027.",
  "date": "16 Desember 2026",
  "image": "assets/img/rupiah-kurs.jpg",
  "tags": [
   "BI-Rate",
   "Suku Bunga",
   "Rupiah",
   "Inflasi"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827126.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "131-tahun-bri-dari-bank-negara-ke-ekonomi-kerakyatan",
  "category": "Perbankan",
  "title": "131 Tahun BRI, dari Bank Negara ke [Ekonomi Kerakyatan]",
  "deck": "Sejak ditetapkan sebagai bank pemerintah pertama RI pada 1946, BRI membiayai petani, koperasi, dan nelayan lewat program Bimas hingga ikut mengantarkan swasembada beras pada 1984.",
  "date": "16 Desember 2026",
  "image": "assets/img/131-tahun-bri-dari-bank-negara-ke-ekonomi-kerakyatan.jpg",
  "imageV": "mxptmkbx",
  "tags": [
   "BRI",
   "bank pemerintah",
   "sejarah perbankan",
   "swasembada pangan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483992-berawal-sebagai-bank-pemerintah-pertama-ri-bri-kini-jadi-penggerak-ekonomi-kera"
 },
 {
  "slug": "bafi-komisaris-naotaka-takeshita-mundur-keputusan-via-rups-sirkuler",
  "category": "Aksi Korporasi",
  "title": "BAFI: Komisaris Naotaka Takeshita Mundur [Keputusan] via RUPS Sirkuler",
  "deck": "Komisaris BAFI Naotaka Takeshita mengajukan pengunduran diri efektif 14 Desember 2026, keputusan akhir menunggu persetujuan RUPS lewat skema sirkuler.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BAFI",
   "Komisaris",
   "Pengunduran Diri",
   "Bussan Auto Finance"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_BAFI_E019_8d3d9937-677e-4c23-8190-b68438ec8b92-20261216141706.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "argo-jawab-permintaan-bei-tidak-ada-info-material-baru",
  "category": "Aksi Korporasi",
  "title": "ARGO Jawab Permintaan BEI: [Tidak] Ada Info Material Baru",
  "deck": "BEI meminta penjelasan ARGO soal volatilitas transaksi sahamnya; perseroan menjawab tidak ada info material tersembunyi dan tidak ada rencana aksi korporasi tiga bulan ke depan.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARGO",
   "Argo Pantes",
   "Permintaan Penjelasan Bursa",
   "Volatilitas Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_ARGO_E023A_709c7ea6-3646-4910-a7f9-532d3cf1f00e-20261216140035.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-scpi-pendapatan-2026-turun-ke-rp3-73-triliun",
  "category": "Aksi Korporasi",
  "title": "Public Expose SCPI: [Pendapatan] 2026 Turun ke Rp3,73 Triliun",
  "deck": "Materi Public Expose Tahunan SCPI memperkirakan pendapatan 2026 turun jadi Rp3,73 triliun dari Rp4,12 triliun pada 2025, dengan segmen komersial anjlok 35 persen.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SCPI",
   "Organon Pharma Indonesia",
   "Public Expose",
   "Farmasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_SCPI_E003_09db7084-7768-48d3-ab55-f785b745bc3f-20261216135903.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-mpow-dijadwalkan-27-januari-2027-pemanggilan-4-januari",
  "category": "Aksi Korporasi",
  "title": "RUPSLB MPOW Dijadwalkan 27 Januari 2027, [Pemanggilan] 4 Januari",
  "deck": "Megapower Makmur (MPOW) akan gelar RUPSLB 27 Januari 2027 di Jakarta. Pemegang saham per 30 Desember 2026 yang berhak hadir, agenda baru terbuka lewat pemanggilan 4 Januari.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MPOW",
   "RUPSLB",
   "Megapower Makmur",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_MPOW_E001_311c8b3e-4f84-4335-9534-e03a931cfaa8-20261216133509.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-ikai-laba-operasi-rp38-9-m-2027-ditarget-rp48-8-m",
  "category": "Aksi Korporasi",
  "title": "Public Expose IKAI: [Laba Operasi] Rp38,9 M, 2027 Ditarget Rp48,8 M",
  "deck": "Laba operasi IKAI naik dari rugi Rp50,3 miliar jadi untung Rp38,9 miliar pada 2026, dan manajemen menargetkan laba operasi Rp48,8 miliar pada 2027 lewat ekspansi dua lini produksi baru di INKA.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IKAI",
   "Public Expose",
   "INKA",
   "Intikeramik Alamasri"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_IKAI_E003_dce77e15-9162-4de0-9d4a-f1d49fe2322f-20261216130924.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "strk-dana-ipo-terserap-74-6-modal-kerja-molor-ke-2028",
  "category": "Aksi Korporasi",
  "title": "STRK: Dana IPO Terserap 74,6%, Modal Kerja [Molor] ke 2028",
  "deck": "Realisasi dana IPO STRK capai Rp84,93 miliar dari Rp113,78 miliar per akhir Juni 2026, modal kerja induk molor dan target rampung mundur ke akhir 2028.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "STRK",
   "penggunaan dana IPO",
   "Lovina Beach Brewery",
   "laporan keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_STRK_E022_2c7d87ea-04dc-45d0-8c1b-dd0ae2b8a661-20261216115945.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "volatilitas-saham-jarr-15-desember-bantah-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "Volatilitas Saham JARR 15 Desember: [Bantah] Ada Info Material",
  "deck": "JARR menjawab permintaan penjelasan Bursa soal lonjakan transaksi sahamnya, menegaskan tidak ada informasi material yang belum diungkap ke publik.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JARR",
   "Volatilitas Saham",
   "Keterbukaan Informasi",
   "Jhonlin Agro Raya"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_JARR_E023A_85dda252-c904-4968-8d74-50ca566ed33d-20261216115800.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wgsh-teken-term-sheet-investasi-15-juta-dari-timur-tengah",
  "category": "Aksi Korporasi",
  "title": "WGSH Teken [Term Sheet] Investasi €15 Juta dari Timur Tengah",
  "deck": "WGSH menandatangani term sheet investasi non-definitif senilai €15 juta dari investor Timur Tengah, dana ditarget cair semester I 2027 untuk modal kerja dan ekspansi.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WGSH",
   "Investment Term Sheet",
   "PMHMETD",
   "Investor Timur Tengah"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_WGSH_E019_3a695e46-ce24-41a2-84ae-293af9c0d3a2-20261216114910.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "semarang-10k-2026-cetak-rekor-peserta-bank-bjb-jadi-sponsor",
  "category": "Bisnis",
  "title": "Semarang 10K 2026 Cetak [Rekor] Peserta, bank bjb Jadi Sponsor",
  "deck": "Semarang 10K 2026 menutup The Ultimate 10K Series dengan 3.500 pelari, rekor peserta terbanyak, didukung bank bjb untuk mendorong sport tourism daerah.",
  "date": "16 Desember 2026",
  "image": "assets/img/semarang-10k-2026-cetak-rekor-peserta-bank-bjb-jadi-sponsor.jpg",
  "imageV": "mxpodw1o",
  "tags": [
   "bank bjb",
   "Semarang 10K",
   "sport tourism",
   "lari"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483962-the-ultimate-10k-series-2026-resmi-berakhir-di-semarang-bank-bjb-dorong-sport-tourism-dan-ekonomi-daerah"
 },
 {
  "slug": "public-expose-arti-ekuitas-minus-rp204-7-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose ARTI: [Ekuitas Minus] Rp204,7 Miliar",
  "deck": "Materi public expose tahunan ARTI mengungkap ekuitas negatif Rp204,7 miliar dan pendapatan anjlok 50%, sementara anak usaha masih berstatus PKPU.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARTI",
   "Ratu Prabu Energi",
   "Public Expose",
   "PKPU"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_ARTI_E003_93704d22-c085-446f-8a24-8c152c80d2b8-20261216111246.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jejak-kas-masjid-purwokerto-di-balik-usia-131-tahun-bri",
  "category": "Perbankan",
  "title": "Jejak Kas Masjid Purwokerto di Balik Usia [131] Tahun BRI",
  "deck": "BRI menandai 131 tahun berdiri, bermula dari inisiatif seorang patih di Purwokerto pada 1895 yang sempat ingin memakai kas masjid sebelum akhirnya berkembang jadi bank rakyat.",
  "date": "16 Desember 2026",
  "image": "assets/img/jejak-kas-masjid-purwokerto-di-balik-usia-131-tahun-bri.jpg",
  "imageV": "mxpodwh1",
  "tags": [
   "BRI",
   "HUT BRI ke-131",
   "Purwokerto",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483951-berawal-dari-kas-masjid-di-purwokerto-bri-pertahankan-komitmen-selama-131-tahun"
 },
 {
  "slug": "ri-as-teken-amendemen-perjanjian-dagang-di-g20-miami",
  "category": "Global",
  "title": "RI-AS Teken [Amendemen] Perjanjian Dagang di G20 Miami",
  "deck": "Indonesia dan AS menandatangani amendemen Perjanjian Perdagangan Resiprokal di sela KTT G20 Miami, memperkuat kepastian tarif ekspor Indonesia ke AS.",
  "date": "16 Desember 2026",
  "image": "assets/img/ri-as-teken-amendemen-perjanjian-dagang-di-g20-miami.jpg",
  "imageV": "mxpodwvl",
  "tags": [
   "Indonesia-AS",
   "tarif",
   "G20",
   "perdagangan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483948-indonesia-as-teken-amendemen-perjanjian-perdagangan-perkuat-kepastian-pasar-ekspor-indonesia"
 },
 {
  "slug": "harga-emas-antam-naik-rp12-000-ke-rp2-483-000-gram",
  "category": "Bisnis",
  "title": "Harga Emas Antam [Naik] Rp12.000 ke Rp2.483.000/Gram",
  "deck": "Harga emas batangan Antam naik Rp12.000 menjadi Rp2.483.000 per gram pada 16 Desember 2026, sementara harga buyback di Rp2.211.000 per gram.",
  "date": "16 Desember 2026",
  "image": "assets/img/harga-emas-antam-naik-rp12-000-ke-rp2-483-000-gram.jpg",
  "imageV": "mxpodx62",
  "tags": [
   "emas antam",
   "harga emas antam",
   "antam",
   "harga emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483943-naik-rp12000-harga-emas-antam-hari-ini-16-desember-2026-jadi-rp2483000-per-gram"
 },
 {
  "slug": "dematerialisasi-saham-ultj-tenggat-pemegang-warkat-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "Dematerialisasi Saham ULTJ: [Tenggat] Pemegang Warkat 6 Mei 2030",
  "deck": "ULTJ mengumumkan pelaksanaan dematerialisasi saham fisik sesuai POJK No. 9/2025, dengan batas waktu konversi hingga 6 Mei 2030.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ULTJ",
   "dematerialisasi saham",
   "Ultrajaya",
   "POJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_ULTJ_E019_5fbc68c9-a051-4616-b373-02453e1b2348-20261216092700.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lppom-mui-riset-label-halal-sebagai-strategi-pemasaran",
  "category": "Industri",
  "title": "LPPOM MUI Riset Label Halal Sebagai [Strategi] Pemasaran",
  "deck": "LPPOM MUI memaparkan riset soal potensi label halal sebagai strategi pemasaran merek dalam forum industri halal di Bangkok, berdasarkan survei ke ratusan rumah tangga dan pelaku usaha di Indonesia.",
  "date": "16 Desember 2026",
  "image": "assets/img/lppom-mui-riset-label-halal-sebagai-strategi-pemasaran.jpg",
  "imageV": "mxpiwmld",
  "tags": [
   "LPPOM MUI",
   "label halal",
   "sertifikasi halal",
   "strategi pemasaran"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483936-bisakah-label-halal-jadi-strategi-brand-positioning-lppom-mui-lakukan-riset"
 },
 {
  "slug": "anjt-tanggapi-bursa-nestl-bunge-setop-beli-dari-frl-klarifikasi",
  "category": "Aksi Korporasi",
  "title": "ANJT Tanggapi Bursa: Nestlé-Bunge Setop Beli dari FRL [Klarifikasi]",
  "deck": "ANJT menyatakan belum ada dampak material atas setopnya pembelian Nestlé dan Bunge dari First Resources Limited, pengendali Perseroan, di tengah tudingan deforestasi dan penyelidikan kebakaran lahan di Kalimantan Barat.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ANJT",
   "First Resources Limited",
   "deforestasi",
   "EUDR"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_ANJT_E023A_2f159edf-d1ef-4fd1-b49f-61ece0c07ec4-20261216084508.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "totl-likuidasi-anak-usaha-tpf-subagyo-jadi-likuidator-15-des",
  "category": "Aksi Korporasi",
  "title": "TOTL [Likuidasi] Anak Usaha TPF, Subagyo Jadi Likuidator 15 Des",
  "deck": "TOTL membubarkan dan melikuidasi anak usahanya, PT Total Pola Formwork, efektif 15 Desember 2026 sebagai bagian penyederhanaan struktur usaha, dengan Bapak Subagyo sebagai likuidator.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TOTL",
   "likuidasi anak usaha",
   "restrukturisasi korporasi",
   "jasa konstruksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_TOTL_E019_e2036190-4121-44fd-9911-fb578fd315d5-20261216083123.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hgii-sse-gagal-lolos-lelang-plta-350-mw-lanjut-ke-ronde-2027",
  "category": "Aksi Korporasi",
  "title": "HGII: SSE [Gagal] Lolos Lelang PLTA 350 MW, Lanjut ke Ronde 2027",
  "deck": "Anak usaha HGII, PT Siantar Sitanduk Energi, dinyatakan tak lolos lelang pengadaan listrik PLTA 350 MW dari PLN dan akan ikut proses baru yang diperkirakan digelar semester I 2027.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HGII",
   "PLTA",
   "PLN",
   "penggunaan dana IPO"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_HGII_E019_bd00778d-74db-4d5d-9a8b-b620a3ed4c43-20261216064341.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pangsa-pasar-mobil-listrik-diproyeksi-capai-20-pada-2027",
  "category": "Industri",
  "title": "Pangsa Pasar Mobil [Listrik] Diproyeksi Capai 20% pada 2027",
  "deck": "GAIKINDO memperkirakan pangsa pasar mobil listrik naik ke sekitar 20 persen pada 2027, dari posisi 18-19 persen saat ini, didorong insentif dan kenaikan harga BBM.",
  "date": "16 Desember 2026",
  "image": "assets/img/pangsa-pasar-mobil-listrik-diproyeksi-capai-20-pada-2027.jpg",
  "imageV": "mxpcihse",
  "tags": [
   "GAIKINDO",
   "mobil listrik",
   "TKDN",
   "otomotif"
  ],
  "kreditFoto": "Gabungan Industri Kendaraan Bermotor Indonesia",
  "sourceUrl": "https://www.gaikindo.or.id/proyeksi-gaikindo-pangsa-pasar-mobil-listrik-mencapai-20-persen-pada-2027/",
  "sourceLabel": "Gabungan Industri Kendaraan Bermotor Indonesia"
 },
 {
  "slug": "indonesia-as-tandatangani-amendemen-perjanjian-dagang",
  "category": "Global",
  "title": "Indonesia-AS Tandatangani [Amendemen] Perjanjian Dagang",
  "deck": "Di sela KTT G20 Miami, Indonesia dan AS merevisi perjanjian dagang resiprokal untuk merespons ancaman tarif tambahan yang diusulkan USTR akhir November 2026.",
  "date": "16 Desember 2026",
  "image": "assets/img/kapal-batubara.jpg",
  "tags": [
   "perdagangan",
   "tarif",
   "Amerika Serikat",
   "ekspor"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7308/indonesia-dan-amerika-serikat-tandatangani-amendemen-perjanjian-perdagangan-perkuat-kepastian-pasar-bagi-ekspor-indonesia",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "ri-pangkas-145-regulasi-pupuk-kejar-tutup-1-000-bumn-2027",
  "category": "Makroekonomi",
  "title": "RI Pangkas [145] Regulasi Pupuk, Kejar Tutup 1.000 BUMN 2027",
  "deck": "Di KTT G20 Miami, Presiden Prabowo memaparkan pemangkasan 145 aturan distribusi pupuk dan target menutup 1.000 BUMN pada Agustus 2027 sebagai bagian reformasi struktural Indonesia.",
  "date": "16 Desember 2026",
  "image": "assets/img/bongkar-muat-truk.jpg",
  "tags": [
   "G20 Miami",
   "Deregulasi",
   "BUMN",
   "Reformasi Struktural"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7307/ktt-g20-miami-2026-indonesia-dorong-pertumbuhan-ekonomi-inklusif-melalui-deregulasi-dan-reformasi-struktural",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "dkft-jelaskan-ke-bursa-data-pengendali-dan-sid-dikoreksi",
  "category": "Aksi Korporasi",
  "title": "DKFT Jelaskan ke Bursa: Data Pengendali dan SID [Dikoreksi]",
  "deck": "Central Omega Resources menjawab permintaan penjelasan Bursa soal kesalahan pencatatan kategori pemegang saham pengendali dan jumlah pemegang SID di laporan bulanan September-November 2026.",
  "date": "16 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DKFT",
   "Central Omega Resources",
   "LBRPE",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261216_DKFT_E023A_bdbe05aa-4605-4b26-b004-f8023054e6a8-20261216003448.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "perubahan-penggunaan-dana-buva-rp32-m-batalkan-jual-beli-tanah-blv",
  "category": "Aksi Korporasi",
  "title": "Perubahan Penggunaan Dana BUVA: [Rp32 M] Batalkan Jual Beli Tanah BLV",
  "deck": "BUVA mengalihkan Rp32 miliar dana rights issue II untuk bayar kompensasi pembatalan jual beli tanah BLV ke PT SAS, Rp118 miliar sisanya tetap untuk pembangunan Bintan.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BUVA",
   "rights issue",
   "penggunaan dana",
   "Bintan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BUVA_E019_183688b3-cc75-426b-9dab-e682b784a7ba-20261215231333.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-longgarkan-syarat-kredit-industri-padat-karya",
  "category": "Perbankan",
  "title": "Pemerintah [Longgarkan] Syarat Kredit Industri Padat Karya",
  "deck": "Pemerintah merevisi aturan Kredit Industri Padat Karya untuk memperluas akses modal kerja dan menurunkan syarat bagi industri kecil-menengah serta sektor logistik.",
  "date": "15 Desember 2026",
  "image": "assets/img/teller-bank.jpg",
  "tags": [
   "KIPK",
   "Kredit Padat Karya",
   "Logistik",
   "Industri Kecil Menengah"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7306/perkuat-daya-saing-industri-dan-efisiensi-logistik-pemerintah-dorong-optimalisasi-kredit-industri-padat-karya",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "27-kontainer-minyakita-ke-indonesia-timur-harga-masih-di-atas-het",
  "category": "Bisnis",
  "title": "27 Kontainer MinyaKita ke Indonesia Timur, Harga Masih di Atas [HET]",
  "deck": "Kemendag mengirim 27 kontainer minyak goreng MinyaKita ke delapan kabupaten di Papua dan Maluku jelang Nataru, meski harga di sana masih di atas harga eceran tertinggi Rp15.700 per liter.",
  "date": "15 Desember 2026",
  "image": "assets/img/27-kontainer-minyakita-ke-indonesia-timur-harga-masih-di-atas-het.jpg",
  "imageV": "mxowmnvr",
  "tags": [
   "MinyaKita",
   "Gerai Maritim",
   "Indonesia Timur",
   "Nataru"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/nataru-kemendag-kirim-27-kontainer-minyakita-ke-indonesia-timur",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "rupslb-kblv-11-desember-rusbianto-wijaya-presiden-direktur-baru",
  "category": "Aksi Korporasi",
  "title": "RUPSLB KBLV 11 Desember: Rusbianto Wijaya [Presiden Direktur] Baru",
  "deck": "RUPSLB First Media menetapkan Rusbianto Wijaya sebagai Presiden Direktur baru, sementara Harianda Noerlan pindah ke kursi komisaris menggantikan Ganesh Grover yang mundur.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KBLV",
   "First Media",
   "Perubahan Direksi",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_KBLV_E036_03cde51d-ca4f-4369-82cc-c669375dbf1e-20261215230401.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "klarifikasi-rans-kerja-sama-kementerian-bumn-capai-rp45-m",
  "category": "Aksi Korporasi",
  "title": "Klarifikasi RANS: [Kerja Sama] Kementerian-BUMN Capai Rp45 M",
  "deck": "RANS merinci nilai kerja sama dengan KKP, Kemendikbud, dan anak usaha Telkom senilai total sekitar Rp45 miliar, serta menegaskan Raffi Ahmad sudah tidak menjabat di perseroan sejak Maret 2026.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RANS",
   "Raffi Ahmad",
   "Keterbukaan Informasi",
   "Konflik Kepentingan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_RANS_E019_1a81ee66-b438-47e1-89b0-e79ff03ade2e-20261215224447.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "presiden-prabowo-paparkan-pembubaran-450-bumn-di-g20-miami",
  "category": "Makroekonomi",
  "title": "Presiden Prabowo Paparkan [Pembubaran] 450 BUMN di G20 Miami",
  "deck": "Di forum G20 Miami, Presiden Prabowo Subianto memaparkan deregulasi sektor pupuk dan rencana menyisakan hanya 70 dari 1.074 BUMN pada 2027.",
  "date": "15 Desember 2026",
  "image": "assets/img/presiden-prabowo-paparkan-pembubaran-450-bumn-di-g20-miami.jpg",
  "imageV": "mxowmokg",
  "tags": [
   "BUMN",
   "deregulasi",
   "G20",
   "pupuk"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483878-presiden-prabowo-paparkan-agenda-efisiensi-ekonomi-indonesia-di-forum-g20-miami"
 },
 {
  "slug": "mina-laba-9m26-rp1-28-m-realisasi-dana-hmetd-baru-10-51",
  "category": "Aksi Korporasi",
  "title": "MINA: Laba 9M26 Rp1,28 M, [Realisasi Dana HMETD] Baru 10,51%",
  "deck": "Public expose tahunan MINA ungkap laba bersih kuartal III 2026 berbalik positif Rp1,28 miliar, sementara dana hasil rights issue 2025 senilai Rp161,77 miliar baru terserap 10,51%.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MINA",
   "Public Expose",
   "Rights Issue",
   "Realisasi Dana"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_MINA_E003_bc9996fd-f010-496c-b867-8504abe391ee-20261215223643.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wakaf-sawit-di-aceh-kian-luas-topang-ekonomi-warga",
  "category": "Bisnis",
  "title": "Wakaf [Sawit] di Aceh Kian Luas, Topang Ekonomi Warga",
  "deck": "Lahan wakaf kebun sawit di Aceh Singkil berkembang dari 6,7 jadi 20 hektare dalam enam tahun, menyalurkan manfaat sekitar Rp100 juta ke warga.",
  "date": "15 Desember 2026",
  "image": "assets/img/wakaf-sawit-di-aceh-kian-luas-topang-ekonomi-warga.jpg",
  "imageV": "mxowmp2d",
  "tags": [
   "wakaf produktif",
   "sawit",
   "Aceh Singkil",
   "ekonomi daerah"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483873-wakaf-sawit-di-aceh-turut-perkuat-ekonomi-wilayah"
 },
 {
  "slug": "kementerian-transmigrasi-dorong-satu-data-lahan-transmigrasi",
  "category": "Bisnis",
  "title": "Kementerian Transmigrasi Dorong [Satu Data] Lahan Transmigrasi",
  "deck": "Wamentrans Viva Yoga Mauladi mendorong penyatuan data pertanahan lintas kementerian untuk mencegah konflik lahan di kawasan transmigrasi.",
  "date": "15 Desember 2026",
  "image": "assets/img/kementerian-transmigrasi-dorong-satu-data-lahan-transmigrasi.jpg",
  "imageV": "mxowmqan",
  "tags": [
   "kementerian transmigrasi",
   "viva yoga mauladi",
   "data pertanahan",
   "transmigrasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483868-transmigration-executive-dialogue-wamen-viva-yoga-pentingnya-satu-data-pertana"
 },
 {
  "slug": "public-expose-mdrn-28-desember-penjualan-turun-20-9",
  "category": "Aksi Korporasi",
  "title": "Public Expose MDRN 28 Desember: [Penjualan] Turun 20,9%",
  "deck": "Materi public expose MDRN untuk acara 28 Desember 2026 memuat penjualan sembilan bulan 2026 turun 20,9% jadi Rp22,4 miliar serta kerja sama strategis dengan Genertec China.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDRN",
   "Modern Internasional",
   "Genertec",
   "Public Expose"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_MDRN_E003_4aa26a0e-f64b-458f-8095-6b3e571524b1-20261215214353.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "awan-public-expose-21-desember-cloud-topang-laba-rp2-2-m",
  "category": "Aksi Korporasi",
  "title": "AWAN Public Expose 21 Desember: [Cloud] Topang Laba Rp2,2 M",
  "deck": "Materi public expose AWAN menunjukkan laba bersih kembali positif Rp2,2 miliar pada sembilan bulan 2026, ditopang bisnis cloud Eranyacloud yang tumbuh dan mulai untung.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AWAN",
   "Eranyacloud",
   "Public Expose",
   "Data Center"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_AWAN_E003_645caf89-0f86-4108-a0e6-dedd09e6e28e-20261215212746.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tugu-alihkan-portofolio-uus-ke-jasindo-syariah-tuntas-31-des-2026",
  "category": "Aksi Korporasi",
  "title": "TUGU Alihkan Portofolio UUS ke Jasindo Syariah, [Tuntas] 31 Des 2026",
  "deck": "OJK menyetujui pengalihan portofolio kepesertaan Unit Usaha Syariah TUGU ke PT Asuransi Jasindo Syariah, proses rampung paling lambat 31 Desember 2026.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TUGU",
   "asuransi syariah",
   "pengalihan portofolio",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_TUGU_E019_d2e549d7-7854-4520-a110-91723c3ba5fb-20261215212556.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bakom-ri-ekonomi-tumbuh-5-47-persen-di-triwulan-iii-2026",
  "category": "Makroekonomi",
  "title": "Bakom RI: Ekonomi Tumbuh [5,47] Persen di Triwulan III 2026",
  "deck": "Bakom RI menyebut ekonomi Indonesia tumbuh 5,47 persen pada triwulan III 2026, bagian refleksi dua tahun pemerintahan Presiden Prabowo Subianto.",
  "date": "15 Desember 2026",
  "image": "assets/img/bakom-ri-ekonomi-tumbuh-5-47-persen-di-triwulan-iii-2026.jpg",
  "imageV": "mxowmqoz",
  "tags": [
   "Bakom RI",
   "Pertumbuhan Ekonomi",
   "Presiden Prabowo Subianto",
   "Ketenagakerjaan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483853-refleksi-2-tahun-pemerintahan-ekonomi-indonesia-tumbuh-positif-547-persen"
 },
 {
  "slug": "esdm-raih-opini-kualitas-tertinggi-pelayanan-publik",
  "category": "Energi",
  "title": "ESDM Raih Opini Kualitas [Tertinggi] Pelayanan Publik",
  "deck": "Kementerian ESDM masuk kelompok 79 dari 573 instansi yang meraih opini kualitas tertinggi dalam penilaian maladministrasi Ombudsman RI 2026.",
  "date": "15 Desember 2026",
  "image": "assets/img/esdm-raih-opini-kualitas-tertinggi-pelayanan-publik.jpg",
  "imageV": "mxowmr29",
  "tags": [
   "kementerian esdm",
   "pelayanan publik",
   "ombudsman ri",
   "maladministrasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483844-kementerian-esdm-raih-predikat-kualitas-tertinggi-pelayanan-publik-dari-ombudsma"
 },
 {
  "slug": "harga-acuan-batu-bara-tembus-us-136-48-per-ton-tertinggi-3-tahun",
  "category": "Energi",
  "title": "Harga Acuan Batu Bara [Tembus] US$136,48 per Ton, Tertinggi 3 Tahun",
  "deck": "Harga patokan batu bara periode kedua Desember 2026 naik jadi US$136,48 per ton, tertinggi dalam tiga tahun terakhir, didorong kenaikan harga transaksi ekspor.",
  "date": "15 Desember 2026",
  "image": "assets/img/harga-acuan-batu-bara-tembus-us-136-48-per-ton-tertinggi-3-tahun.jpg",
  "imageV": "mxoqrbea",
  "tags": [
   "HBA",
   "batu bara",
   "ESDM",
   "harga komoditas"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/hba-desember-2026-tembus-usd13648-per-ton-tertinggi-dalam-tiga-tahun-terakhir",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "gtsi-jawab-bursa-kas-turun-44-7-jadi-us-16-77-juta",
  "category": "Aksi Korporasi",
  "title": "GTSI Jawab Bursa: [Kas] Turun 44,7% jadi US$16,77 Juta",
  "deck": "GTSI menjelaskan ke BEI bahwa kasnya turun 44,7% akibat uang muka pengedokan kapal, sambil menyiapkan belanja modal US$100-150 juta pada 2027.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GTSI",
   "LNG",
   "likuiditas",
   "capex"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_GTSI_E023A_70d572e2-b8c8-433c-b807-0ccb5e63b433-20261215194550.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bmas-terima-pinjaman-afiliasi-us-4-juta-dari-kbank",
  "category": "Aksi Korporasi",
  "title": "BMAS Terima [Pinjaman] Afiliasi US$4 Juta dari KBank",
  "deck": "BMAS menerima pinjaman bilateral US$4 juta dari pengendali utamanya, KasikornBank, untuk menopang likuiditas jangka pendek.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BMAS",
   "transaksi afiliasi",
   "KasikornBank",
   "pinjaman bilateral"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BMAS_E025A_93332dc2-78cc-41d8-88d7-f85c1ceb8d1f-20261215194345.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-buva-rp150-miliar-suntik-modal-ke-blv",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi BUVA Rp150 Miliar: [Suntik Modal] ke BLV",
  "deck": "BUVA menambah modal disetor anak usaha PT Bukit Lagoi Villa Rp150 miliar, kepemilikannya naik tipis jadi 99,96%.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BUVA",
   "transaksi afiliasi",
   "BLV",
   "penambahan modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BUVA_E025A_eb4bb549-b145-40ed-97ff-8d5015a58609-20261215194244.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-buva-rp390-34-miliar-suntik-modal-ke-bpp",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi BUVA Rp390,34 Miliar: [Suntik Modal] ke BPP",
  "deck": "BUVA menyuntik modal Rp390,34 miliar ke anak usaha BPP, menambah saham BUVA di sana dari 478,8 juta menjadi 869,2 juta lembar.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BUVA",
   "transaksi afiliasi",
   "penyertaan modal",
   "anak usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BUVA_E025A_cf46af5e-2f37-4870-b17b-ab16b5038831-20261215194232.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-buva-rp227-08-miliar-suntik-modal-ke-bbp",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi BUVA Rp227,08 Miliar: [Suntik Modal] ke BBP",
  "deck": "BUVA menambah modal disetor di anak usahanya, PT Bukit Bali Permai, senilai Rp227,08 miliar pada 11 Desember 2026, bagian dari rangkaian suntikan serupa ke beberapa entitas anak sepekan terakhir.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BUVA",
   "transaksi afiliasi",
   "Bukit Bali Permai",
   "penambahan modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BUVA_E025A_843e90ce-4d58-4f52-9581-db973fbb3436-20261215194221.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "paparan-publik-dkhh-18-desember-marjin-usaha-ke-8-6",
  "category": "Aksi Korporasi",
  "title": "[Paparan Publik] DKHH 18 Desember: Marjin Usaha ke 8,6%",
  "deck": "Materi Paparan Publik Tahunan DKHH menunjukkan marjin usaha 9M2026 naik ke 8,6% dari 5,9%, tapi marjin laba bersih justru turun ke 5,1% dari 6,1%.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DKHH",
   "Paparan Publik",
   "Rumah Sakit",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_DKHH_E003_c214f26b-a02a-420d-95a3-551180aa74df-20261215192603.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bnbr-private-placement-26-3-miliar-saham-rupslb-22-jan-2027",
  "category": "Aksi Korporasi",
  "title": "BNBR Private Placement [26,3 Miliar Saham]: RUPSLB 22 Jan 2027",
  "deck": "BNBR berencana private placement maksimal 26,33 miliar saham, dilusi 9,09%, untuk mendanai proyek listrik dari sampah di Surabaya. RUPSLB digelar 22 Januari 2027.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BNBR",
   "Private Placement",
   "PMTHMETD",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BNBR_E0X1_c39ce7c0-dcdd-4639-a84c-72e0555c6beb-20261215191415.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lelang-aset-wsbp-29-set-cetakan-terjual-rp794-8-juta",
  "category": "Aksi Korporasi",
  "title": "Lelang Aset WSBP: 29 Set Cetakan [Terjual] Rp794,8 Juta",
  "deck": "WSBP melepas 29 set cetakan beton non-produktif di Plant Cibitung lewat lelang KPKNL Bekasi, laku Rp794,8 juta, jauh di atas harga limit Rp344,8 juta.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WSBP",
   "lelang aset",
   "Waskita Beton Precast",
   "aset non-produktif"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_WSBP_E019_ded1456c-8c7e-4815-bf6b-fb3cf4ee1ab1-20261215190402.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "msti-komisaris-lepas-99-juta-saham-ke-dua-direktur-kendali-tetap",
  "category": "Aksi Korporasi",
  "title": "MSTI: Komisaris [Lepas] 99 Juta Saham ke Dua Direktur, Kendali Tetap",
  "deck": "Komisaris Jupri Wijaya melepas 99 juta saham MSTI ke dua direktur di harga Rp1.075 per saham, kepemilikan gabungan kelompok pengendali tetap 84,98 persen.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MSTI",
   "Kepemilikan Saham",
   "Pemegang Saham Pengendali",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_MSTI_E019_ec0a3d38-d2b5-4691-94bc-ca321d2c8e9e-20261215181105.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kppu-lanjutkan-perkara-benang-bedah-covidien-ke-tahap-lanjutan",
  "category": "Bisnis",
  "title": "KPPU Lanjutkan Perkara Benang Bedah Covidien ke Tahap [Lanjutan]",
  "deck": "Empat perusahaan Terlapor membantah dugaan pelanggaran persaingan usaha soal distribusi benang bedah Covidien; KPPU lanjutkan perkara ke Pemeriksaan Lanjutan.",
  "date": "15 Desember 2026",
  "image": "assets/img/wisatawan-kopi.jpg",
  "tags": [
   "KPPU",
   "Persaingan Usaha",
   "Covidien",
   "Alat Kesehatan"
  ],
  "sourceUrl": "https://kppu.go.id/berita/empat-perusahaan-bantah-dugaan-pelanggaran-dalam-perkara-distribusi-benang-bedah-covidien",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "kontrak-baru-ptpp-rp4-19-triliun-jargas-520-745-rumah-tangga",
  "category": "Aksi Korporasi",
  "title": "Kontrak Baru PTPP Rp4,19 Triliun: [Jargas] 520.745 Rumah Tangga",
  "deck": "PTPP menangkan kontrak jaringan gas rumah tangga dari Ditjen Migas ESDM senilai Rp4,19 triliun, melayani 520.745 sambungan di empat kabupaten.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPP",
   "kontrak baru",
   "jaringan gas bumi",
   "konstruksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_PTPP_E019_3fd220c7-e5b5-4788-b071-5512974373e9-20261215175555.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-atap-proyeksi-pendapatan-2027-naik-70",
  "category": "Aksi Korporasi",
  "title": "Public Expose ATAP: [Proyeksi] Pendapatan 2027 Naik 70%",
  "deck": "Materi public expose tahunan ATAP memproyeksikan pendapatan 2027 Rp34,62 miliar, naik 70 persen, ditopang sejumlah klaster perumahan baru.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATAP",
   "Trimitra Prawara Goldland",
   "public expose",
   "properti"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_ATAP_E003_a209f6db-7050-4cfa-92e4-1c199bd4d05a-20261215175351.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lucy-public-expose-pendapatan-turun-32-3-rugi-rp4-63-m",
  "category": "Aksi Korporasi",
  "title": "LUCY Public Expose: Pendapatan [Turun] 32,3%, Rugi Rp4,63 M",
  "deck": "Materi public expose LUCY mengungkap pendapatan semester I 2026 turun 32,3% jadi Rp28,15 miliar, rugi bersih menyempit ke Rp4,63 miliar, dan utang ke afiliasi DWB membengkak jadi Rp29,22 miliar.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LUCY",
   "public expose",
   "kinerja keuangan",
   "utang afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_LUCY_E003_ee96f050-1cac-41ae-907a-848fb6128a2b-20261215175153.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ptpn-iii-raih-predikat-informatif-dari-kip-skor-99-44",
  "category": "BUMN",
  "title": "PTPN III Raih Predikat [Informatif] dari KIP, Skor 99,44",
  "deck": "Holding BUMN perkebunan ini naik ke peringkat ke-7 nasional dalam penilaian Keterbukaan Informasi Publik 2026 oleh Komisi Informasi Pusat.",
  "date": "15 Desember 2026",
  "image": "assets/img/ptpn-iii-raih-predikat-informatif-dari-kip-skor-99-44.jpg",
  "imageV": "mxols568",
  "tags": [
   "PTPN III",
   "BUMN",
   "Komisi Informasi Pusat",
   "Keterbukaan Informasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483810-ptpn-iii-raih-skor-9944-dalam-penilaian-keterbukaan-informasi-publik-2026"
 },
 {
  "slug": "13-ribu-kopdes-merah-putih-beroperasi-transaksi-rp529-69-m",
  "category": "UMKM",
  "title": "13 Ribu Kopdes Merah Putih [Beroperasi], Transaksi Rp529,69 M",
  "deck": "Kemenkop catat 13.000 dari 32.000 unit Kopdes Merah Putih sudah beroperasi dengan transaksi Rp529,69 miliar hingga 15 Desember 2026.",
  "date": "15 Desember 2026",
  "image": "assets/img/13-ribu-kopdes-merah-putih-beroperasi-transaksi-rp529-69-m.jpg",
  "imageV": "mxols5k6",
  "tags": [
   "koperasi desa",
   "kopdes merah putih",
   "kemenkop",
   "subsidi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483808-13-ribu-koperasi-desa-merah-putih-beroperasi-bukukan-transaksi-rp529-miliar"
 },
 {
  "slug": "rupslb-trin-digelar-21-januari-2027-pendaftaran-tutup-29-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB TRIN Digelar 21 Januari 2027: [Pendaftaran] Tutup 29 Desember",
  "deck": "TRIN menjadwalkan RUPSLB pada 21 Januari 2027, dengan pemegang saham yang berhak hadir dicatat per 29 Desember 2026 dan pemanggilan resmi 30 Desember 2026.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRIN",
   "RUPSLB",
   "Pasar Modal",
   "Properti"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_TRIN_E001_37790aaf-f0fb-4210-9d4b-5b2da3e2bcca-20261215170712.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ratu-teken-jasa-konsultasi-ke-pjuc-rp1-2-m-wajar",
  "category": "Aksi Korporasi",
  "title": "RATU Teken Jasa Konsultasi ke PJUC Rp1,2 M: [Wajar]",
  "deck": "RATU menandatangani kontrak jasa konsultasi manajemen senilai Rp1,2 miliar setahun dengan afiliasinya, PJUC, dan penilai independen menyatakan harganya wajar.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RATU",
   "transaksi afiliasi",
   "PJUC",
   "Blok Cepu"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_RATU_E025A_12e4c325-e371-445e-90f1-3dfe8ea4192d-20261215165442.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-ratu-us-5-44-juta-ke-pjuc-cash-call-wajar",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi RATU US$5,44 Juta ke PJUC: [Cash Call] Wajar",
  "deck": "RATU mengucurkan fasilitas pembiayaan cash call US$5,44 juta kepada PJUC, perusahaan afiliasi yang 49 persen sahamnya dimiliki RATU, dan penilai independen menyatakan transaksi ini wajar.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RATU",
   "Transaksi Afiliasi",
   "PJUC",
   "Blok Cepu"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_RATU_E025A_f25e67df-ed76-46dd-9598-d7d2acd27b3a-20261215164802.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hero-crossing-2-66-miliar-saham-ke-dfi-investments-63-59",
  "category": "Aksi Korporasi",
  "title": "HERO: [Crossing] 2,66 Miliar Saham ke DFI Investments, 63,59%",
  "deck": "Mulgrave Corporation B.V. mengalihkan 2,66 miliar saham HERO (63,59%) ke DFI Investments Limited lewat crossing, penyelesaian paling lambat 17 Desember 2026.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HERO",
   "Jardine Matheson",
   "Pemegang Saham",
   "Crossing Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_HERO_E019_72138370-f8e0-47d7-a2b8-c87395f1eb99-20261215164715.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inru-pindah-ke-papan-pemantauan-khusus-mulai-16-desember",
  "category": "Aksi Korporasi",
  "title": "INRU [Pindah] ke Papan Pemantauan Khusus Mulai 16 Desember",
  "deck": "Bursa memindahkan saham INRU dari Papan Pengembangan ke Papan Pemantauan Khusus mulai 16 Desember 2026, setelah menambahkan kriteria tidak ada pendapatan ke status ekuitas negatif yang sudah melekat.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INRU",
   "Pemantauan Khusus",
   "Toba Pulp Lestari",
   "Papan Pencatatan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_INRU_B031_943aba58-8f3b-451c-9c11-aba5266c1d8d-20261215164405.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kementrans-ingin-transmigrasi-jadi-pusat-ekonomi-baru",
  "category": "Makroekonomi",
  "title": "Kementrans Ingin Transmigrasi Jadi [Pusat] Ekonomi Baru",
  "deck": "Wamentrans Viva Yoga Mauladi menyebut keberhasilan transmigrasi harus diukur dari peningkatan kesejahteraan, bukan sekadar jumlah penduduk yang dipindahkan.",
  "date": "15 Desember 2026",
  "image": "assets/img/kementrans-ingin-transmigrasi-jadi-pusat-ekonomi-baru.jpg",
  "imageV": "mxols5yn",
  "tags": [
   "transmigrasi",
   "kementerian transmigrasi",
   "wamentrans",
   "viva yoga mauladi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483801-tak-sekadar-pindahkan-penduduk-wamentrans-viva-yoga-ingin-transmigrasi-ciptakan"
 },
 {
  "slug": "pola-jawab-bursa-soal-volatilitas-rupslb-direncanakan-segera",
  "category": "Aksi Korporasi",
  "title": "POLA Jawab Bursa Soal Volatilitas: [RUPSLB] Direncanakan Segera",
  "deck": "PT Pool Advista Finance Tbk pastikan tak ada informasi material baru di balik gejolak sahamnya, sembari menyiapkan RUPSLB dalam waktu dekat.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POLA",
   "RUPSLB",
   "Pool Advista Finance",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_POLA_E023A_2445eb19-9e0e-40de-b67f-cf25850315cd-20261215162215.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mppa-suntik-modal-twi-rp4-miliar-kepemilikan-jadi-82-82",
  "category": "Aksi Korporasi",
  "title": "MPPA [Suntik Modal] TWI Rp4 Miliar, Kepemilikan Jadi 82,82%",
  "deck": "MPPA menambah setoran modal Rp4 miliar ke anak usaha TWI pada 11 Desember 2026, menaikkan kepemilikannya dari 73% menjadi 82,82%.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MPPA",
   "transaksi afiliasi",
   "anak usaha",
   "Tomorrow World Internasional"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_MPPA_E019_4731fb99-49eb-4502-a9de-7a95ee161c19-20261215161653.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-bqcz6a-bq-berakhir-30-des-eksekusi-otomatis-56-seri",
  "category": "Aksi Korporasi",
  "title": "Waran BQCZ6A BQ Berakhir 30 Des: [Eksekusi] Otomatis 56 Seri",
  "deck": "KISI (BQ) umumkan 56 seri waran terstruktur BQCZ6A berakhir dan dieksekusi otomatis 30 Desember 2026, dana penyelesaian cair 3 hari bursa setelahnya.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BQ",
   "waran terstruktur",
   "KISI",
   "delisting"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BQ_E019_0021855e-6459-4871-981d-7511cde73e69-20261215160854.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "epac-public-expose-18-desember-mto-berlanjut-ke-right-issue",
  "category": "Aksi Korporasi",
  "title": "EPAC Public Expose 18 Desember: [MTO] Berlanjut ke Right Issue",
  "deck": "Materi Public Expose Tahunan EPAC mengungkap rencana penguatan modal lewat tender offer wajib dan rights issue, serta penutupan segmen kemasan konvensional akhir tahun ini.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EPAC",
   "Public Expose",
   "Tender Offer Wajib",
   "Rights Issue"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_EPAC_E003_649a980b-86f6-4d9a-8136-a1a687a0d453-20261215160548.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ocap-proses-go-private-ekuitas-negatif-rp302-8-miliar",
  "category": "Aksi Korporasi",
  "title": "OCAP Proses [Go Private], Ekuitas Negatif Rp302,8 Miliar",
  "deck": "Materi public expose tahunan OCAP mengungkap rugi bersih Rp25,34 miliar per September 2026 dan proses perubahan status dari perusahaan terbuka menjadi tertutup.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OCAP",
   "Onix Capital",
   "Go Private",
   "Ekuitas Negatif"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_OCAP_E003_a7ac788b-1ce4-4268-91a5-4c5dc50ab948-20261215152617.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bulog-kirim-1-920-ton-beras-ke-papua-pegunungan-pascakerusuhan",
  "category": "BUMN",
  "title": "BULOG Kirim [1.920] Ton Beras ke Papua Pegunungan Pascakerusuhan",
  "deck": "BULOG menyalurkan 1.920 ton beras dan 13.000 paket sembako untuk pemulihan Papua Pegunungan pascakerusuhan, bersamaan kunjungan kerja Wakil Presiden Amran Sulaiman.",
  "date": "15 Desember 2026",
  "image": "assets/img/bulog-kirim-1-920-ton-beras-ke-papua-pegunungan-pascakerusuhan.jpg",
  "imageV": "mxofemk6",
  "tags": [
   "BULOG",
   "Papua Pegunungan",
   "Bantuan Pangan",
   "Wapres Amran"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/14/wapres-amran-dan-bulog-turun-langsung-percepat-pemulihan-papua-pegunungan-melalui-bantuan-beras-dan-sembako/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "bulog-salurkan-1-920-ton-beras-untuk-pemulihan-wamena",
  "category": "BUMN",
  "title": "BULOG Salurkan [1.920] Ton Beras untuk Pemulihan Wamena",
  "deck": "BULOG mengalokasikan total 1.920 ton beras darurat dan reguler bagi korban kerusuhan Wamena, dengan realisasi tahap darurat baru 55,63 persen per 13 Desember.",
  "date": "15 Desember 2026",
  "image": "assets/img/bulog-salurkan-1-920-ton-beras-untuk-pemulihan-wamena.jpg",
  "imageV": "mxofepfm",
  "tags": [
   "BULOG",
   "Wamena",
   "Papua Pegunungan",
   "Bantuan Pangan"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/14/dipimpin-wapres-amran-dirut-bulog-ikuti-rapat-percepatan-pemulihan-wamena/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "kasus-akuisisi-golden-eagle-energy-masuk-pemeriksaan-lanjutan",
  "category": "Bisnis",
  "title": "Kasus Akuisisi Golden Eagle Energy Masuk Pemeriksaan [Lanjutan]",
  "deck": "KPPU melanjutkan perkara dugaan keterlambatan notifikasi akuisisi saham Golden Eagle Energy oleh Geo Energy Investama ke tahap Pemeriksaan Lanjutan, setelah Terlapor membantah tuduhan tersebut.",
  "date": "15 Desember 2026",
  "image": "assets/img/warung-makan.jpg",
  "tags": [
   "KPPU",
   "akuisisi",
   "Golden Eagle Energy",
   "Geo Energy Investama"
  ],
  "sourceUrl": "https://kppu.go.id/berita/terlapor-bantah-dugaan-keterlambatan-notifikasi-akuisisi-golden-eagle-energy",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "polu-lepas-70-saham-omi-divestasi-senilai-rp100-juta",
  "category": "Aksi Korporasi",
  "title": "POLU Lepas 70% Saham OMI: [Divestasi] Senilai Rp100 Juta",
  "deck": "PT Golden Flower Tbk (POLU) melepas 70% saham anak usaha non-aktif OMI ke dua individu senilai total Rp100 juta sesuai nilai nominal saham.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POLU",
   "divestasi",
   "anak usaha",
   "Golden Flower"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_POLU_E019_b68e45a6-6ea4-4e80-aeb9-6d3eda157f23-20261215145143.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "anda-resmi-melantai-di-bei-himpun-dana-rp316-76-miliar",
  "category": "Pasar Modal",
  "title": "ANDA Resmi Melantai di BEI, Himpun Dana [Rp316,76] Miliar",
  "deck": "Perusahaan jasa pertambangan Andalan Artha Primanusa resmi IPO di BEI dengan dana Rp316,76 miliar, sahamnya langsung menyentuh batas kenaikan maksimum pada hari pertama.",
  "date": "15 Desember 2026",
  "image": "assets/img/anda-resmi-melantai-di-bei-himpun-dana-rp316-76-miliar.jpg",
  "imageV": "mxofepw4",
  "tags": [
   "IPO",
   "BEI",
   "ANDA",
   "jasa pertambangan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483785-anda-resmi-melantai-di-bei-raup-dana-ipo-rp31676-miliar"
 },
 {
  "slug": "polu-lepas-99-saham-gfa-divestasi-senilai-rp100-juta",
  "category": "Aksi Korporasi",
  "title": "POLU Lepas 99% Saham GFA: [Divestasi] Senilai Rp100 Juta",
  "deck": "PT Golden Flower Tbk (POLU) melepas 99% saham anak usahanya, GFA Sentosa Indonesia, ke PT Nakula Investama Indonesia senilai hampir Rp100 juta.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POLU",
   "divestasi",
   "anak usaha",
   "Golden Flower"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_POLU_E019_ee419ffc-4957-4ad9-ba80-caf14a5cff83-20261215144314.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kementrans-gandeng-kampus-atasi-konflik-lahan-transmigrasi",
  "category": "Bisnis",
  "title": "Kementrans Gandeng Kampus Atasi [Konflik] Lahan Transmigrasi",
  "deck": "Lewat forum TED, Kementerian Transmigrasi mengajak kementerian lain dan kalangan akademisi merumuskan penyelesaian sengketa lahan, termasuk masalah data HPL dan SHM yang tumpang tindih.",
  "date": "15 Desember 2026",
  "image": "assets/img/kementrans-gandeng-kampus-atasi-konflik-lahan-transmigrasi.jpg",
  "imageV": "mxofeq9p",
  "tags": [
   "transmigrasi",
   "sengketa lahan",
   "Viva Yoga Mauladi",
   "Kementrans"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483784-lewat-ted-kementrans-perkuat-kolaborasi-global-untuk-atasi-konflik-lahan-transm"
 },
 {
  "slug": "direksi-bike-berubah-presiden-direktur-baru-per-11-desember",
  "category": "Aksi Korporasi",
  "title": "Direksi BIKE Berubah: [Presiden Direktur] Baru per 11 Desember",
  "deck": "RUPS BIKE pada 14 Desember 2026 mengangkat Reymondus W Triseptoari sebagai Direktur Utama baru menggantikan Erick Kusuma, disertai pergantian direktur dan komisaris lainnya.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BIKE",
   "perubahan pengurus",
   "direksi",
   "komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BIKE_E036_68b08dc7-be17-4249-a1f4-3a9cfdd2e9a6-20261215144229.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wbsa-anak-usaha-beli-4-kapal-rp44-miliar",
  "category": "Aksi Korporasi",
  "title": "WBSA: Anak Usaha Beli 4 Kapal [Rp44 Miliar]",
  "deck": "PT Beruang Maritim Indonesia, anak usaha tidak langsung WBSA, merampungkan pembelian 2 tugboat dan 2 tongkang senilai tidak kurang dari Rp44 miliar untuk menunjang operasional.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WBSA",
   "akuisisi kapal",
   "PT Beruang Maritim Indonesia",
   "logistik maritim"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_WBSA_E019_ebbd2383-4ffe-4469-b302-580b04304cba-20261215142057.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "trin-mettadc-bentuk-jv-data-center-di-karawang-dan-serpong",
  "category": "Aksi Korporasi",
  "title": "TRIN-MettaDC Bentuk [JV] Data Center di Karawang dan Serpong",
  "deck": "TRINLAND dan MettaDC membentuk perusahaan patungan dengan kepemilikan saham 50-50 untuk menggarap bisnis data center, diawali dua proyek di Karawang dan Serpong.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRIN",
   "data center",
   "joint venture",
   "MettaDC"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_TRIN_E019_561c2e47-8311-48bb-a0f7-c2a496ab77d5-20261215141131.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-trgu-22-januari-2027-pemanggilan-resmi-30-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB TRGU 22 Januari 2027: [Pemanggilan] Resmi 30 Desember",
  "deck": "TRGU menjadwalkan RUPSLB pada 22 Januari 2027 di Jakarta, dengan pemanggilan resmi terbit 30 Desember 2026 dan pemegang saham tercatat 29 Desember 2026 berhak hadir.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRGU",
   "RUPSLB",
   "Cerestar Indonesia",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_TRGU_E001_7b3fa9a8-ca2d-4c95-8ccc-e4e82c5f2738-20261215135811.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bukk-terima-dividen-rp122-56-miliar-dari-malea-energy",
  "category": "Aksi Korporasi",
  "title": "BUKK Terima [Dividen] Rp122,56 Miliar dari Malea Energy",
  "deck": "BUKK menerima dividen tunai Rp122,56 miliar dari asosiasinya PT Malea Energy, setelah Malea membagikan dividen total Rp265 miliar pada 11 Desember 2026.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BUKK",
   "dividen",
   "Malea Energy",
   "perusahaan asosiasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BUKK_E019_f6ba0dce-c94e-4256-8558-365df142ff4b-20261215130144.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "meds-peroleh-fasilitas-kredit-rp10-miliar-dari-bpr-ks",
  "category": "Aksi Korporasi",
  "title": "MEDS Peroleh [Fasilitas Kredit] Rp10 Miliar dari BPR KS",
  "deck": "MEDS menandatangani fasilitas kredit Rp10 miliar dari BPR Karyajatnika Sadaya pada 11 Desember 2026, terbagi Rp8 miliar investasi mesin dan Rp2 miliar modal kerja, bunga 11 persen per tahun.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEDS",
   "fasilitas kredit",
   "BPR Karyajatnika Sadaya",
   "Hetzer Medical Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_MEDS_E019_39a3ec81-59e7-4707-a41c-c2d6ec29241e-20261215123820.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hpe-dan-hr-emas-turun-4-5-persen-di-periode-kedua-desember",
  "category": "Industri",
  "title": "HPE dan HR Emas [Turun] 4,5 Persen di Periode Kedua Desember",
  "deck": "Kemendag menetapkan HPE dan HR emas periode 15-31 Desember 2026 turun 4,5 persen, dipicu penguatan dolar AS dan naiknya imbal hasil obligasi global yang menekan permintaan emas.",
  "date": "15 Desember 2026",
  "image": "assets/img/buruh-pabrik.jpg",
  "tags": [
   "HPE emas",
   "harga referensi emas",
   "Kemendag",
   "bea keluar ekspor"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/hpe-dan-hr-emas-periode-ii-desember-2026-masih-terus-lanjutkan-pelemahan",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "utang-luar-negeri-ri-naik-jadi-us-461-3-miliar-di-oktober",
  "category": "Makroekonomi",
  "title": "Utang Luar Negeri RI [Naik] Jadi US$461,3 Miliar di Oktober",
  "deck": "Posisi utang luar negeri Indonesia naik tipis ke US$461,3 miliar pada Oktober 2026, didorong kenaikan utang pemerintah dan bank sentral, sementara utang swasta relatif stabil.",
  "date": "15 Desember 2026",
  "image": "assets/img/pasar-ikan.jpg",
  "tags": [
   "utang luar negeri",
   "Bank Indonesia",
   "SBN",
   "SRBI"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2827026.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "lelang-aset-wsbp-275-unit-peralatan-terjual-rp1-12-miliar",
  "category": "Aksi Korporasi",
  "title": "Lelang Aset WSBP: 275 Unit Peralatan [Terjual] Rp1,12 Miliar",
  "deck": "WSBP melepas 275 unit peralatan dan cetakan non-produktif lewat lelang KPKNL Purwakarta senilai Rp1,12 miliar, serah terima rampung 14 Desember 2026.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WSBP",
   "lelang aset",
   "asset disposal",
   "likuiditas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_WSBP_E019_74dc021d-dc2f-49c3-bd01-dfd399f78f53-20261215103835.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-jmas-laba-rugi-rp965-juta-di-semester-i-2026",
  "category": "Aksi Korporasi",
  "title": "Public Expose JMAS: Laba [Rugi] Rp965 Juta di Semester I 2026",
  "deck": "Materi Public Expose Tahunan 2026 JMAS menunjukkan laba bersih anjlok 85,92% menjadi Rp398 juta sepanjang 2025, lalu berbalik rugi Rp965 juta pada semester I 2026.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "JMAS",
   "Asuransi Jiwa Syariah",
   "Laba Bersih",
   "Public Expose"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_JMAS_E003_94c7600c-5038-4279-94d1-9e68437e4b02-20261215103642.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "beks-deden-apriandhi-resmi-jabat-komisaris-efektif-14-desember",
  "category": "Aksi Korporasi",
  "title": "BEKS: Deden Apriandhi Resmi Jabat Komisaris, [Efektif] 14 Desember",
  "deck": "Deden Apriandhi resmi menjabat Komisaris Non Independen Bank Banten (BEKS) sejak 14 Desember 2026 setelah lolos uji kelayakan OJK.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BEKS",
   "Bank Banten",
   "Dewan Komisaris",
   "Tata Kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BEKS_E019_edf1a936-1f89-49c8-a270-41cbcc73849d-20261215103443.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-turun-ke-rp2-471-000-per-gram-hari-ini",
  "category": "Bisnis",
  "title": "Harga [Emas Antam] Turun ke Rp2.471.000 per Gram Hari Ini",
  "deck": "Harga emas batangan Antam turun Rp24.000 menjadi Rp2.471.000 per gram pada 15 Desember 2026, sementara harga buyback turun jadi Rp2.189.000 per gram.",
  "date": "15 Desember 2026",
  "image": "assets/img/harga-emas-antam-turun-ke-rp2-471-000-per-gram-hari-ini.jpg",
  "imageV": "mxo9zhb0",
  "tags": [],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483742-harga-emas-antam-hari-ini-15-desember-2026-merosot-jadi-rp2471000-per-gram"
 },
 {
  "slug": "bvic-tegaskan-tak-ada-informasi-material-baru-ke-bursa",
  "category": "Aksi Korporasi",
  "title": "BVIC Tegaskan [Tak Ada] Informasi Material Baru ke Bursa",
  "deck": "BVIC menjawab permintaan penjelasan BEI: tidak ada informasi material baru dan belum ada rencana aksi korporasi dalam tiga bulan ke depan.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BVIC",
   "Bank Victoria",
   "Bursa Efek Indonesia",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BVIC_E023A_62168208-e510-45b0-8625-bcd1b8707130-20261215100902.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dgns-investasi-nss-rp10-miliar-via-promes-konvertibel",
  "category": "Aksi Korporasi",
  "title": "DGNS Investasi NSS Rp10 Miliar via [Promes Konvertibel]",
  "deck": "Diagnos Laboratorium (DGNS) teken perjanjian investasi Rp10 miliar ke PT Nusantara Sehat Senantiasa, dicairkan bertahap mulai Rp5 miliar Februari 2027.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DGNS",
   "Nusantara Sehat Senantiasa",
   "convertible note",
   "investasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_DGNS_E019_ca73358a-49d9-4f12-b652-bf6365f9460a-20261215100714.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bino-turun-7-9-desember-bursa-minta-penjelasan-refloat-tertunda",
  "category": "Aksi Korporasi",
  "title": "BINO Turun 7% 9 Desember, Bursa Minta Penjelasan: [Refloat] Tertunda",
  "deck": "Saham BINO turun 7 persen ke Rp93 dengan volume melonjak drastis pada 9 Desember 2026. Bursa minta penjelasan, dan rencana refloat pemegang saham utama masih tertunda.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BINO",
   "Perma Plasindo",
   "refloat",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BINO_E023A_08237b79-14aa-48c9-8a4c-f1987213ff4c-20261215094145.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "saksi-cabut-keterangan-di-sidang-kppu-tender-pasar-ciparay",
  "category": "Bisnis",
  "title": "Saksi [Cabut] Keterangan di Sidang KPPU Tender Pasar Ciparay",
  "deck": "Direktur PT Inti Karunia Alam mencabut keterangannya dalam sidang KPPU soal dugaan persekongkolan tender revitalisasi Pasar Ciparay, mengaku sempat mengikuti arahan terlapor lain.",
  "date": "15 Desember 2026",
  "image": "assets/img/bisnis-resto.jpg",
  "tags": [
   "KPPU",
   "Pasar Ciparay",
   "Persekongkolan Tender",
   "Persaingan Usaha"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-dalami-penggunaan-dokumen-perusahaan-dalam-perkara-pasar-ciparay",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "kemendag-dorong-koperasi-jadi-agregator-ekspor-umkm",
  "category": "UMKM",
  "title": "Kemendag Dorong Koperasi Jadi [Agregator] Ekspor UMKM",
  "deck": "Wamendag menyebut koperasi berpotensi memperluas akses pasar UMKM lewat konsolidasi produk dan ekspor digital, di tengah 222.462 koperasi aktif yang mayoritas berskala mikro.",
  "date": "15 Desember 2026",
  "image": "assets/img/kemendag-dorong-koperasi-jadi-agregator-ekspor-umkm.jpg",
  "imageV": "mxo3krel",
  "tags": [
   "koperasi",
   "UMKM",
   "ekspor",
   "Kemendag"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/koperasi-berpotensi-ambil-peran-lebih-besar-dalam-perdagangan-domestik-dan-global",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "csis-anak-usaha-ubah-anggaran-dasar-izinkan-dividen-interim",
  "category": "Aksi Korporasi",
  "title": "CSIS: Anak Usaha Ubah Anggaran Dasar, [Izinkan] Dividen Interim",
  "deck": "Entitas anak CSIS, Bogorindo Cemerlang, mengubah nilai nominal saham, klasifikasi saham, dan aturan dividen interim setelah disahkan Kemenkumham 14 Desember 2026.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CSIS",
   "Bogorindo Cemerlang",
   "anggaran dasar",
   "dividen interim"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_CSIS_E019_47f9aa9c-de09-4cbe-a518-a18c4e6d363b-20261215073856.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smra-sulisman-graha-tambah-183-66-juta-saham-suara-jadi-6-63",
  "category": "Aksi Korporasi",
  "title": "SMRA: Sulisman Graha [Tambah] 183,66 Juta Saham, Suara Jadi 6,63%",
  "deck": "Sulisman Graha membeli 183,66 juta saham SMRA pada 9-14 Desember 2026, menaikkan hak suaranya dari 5,52% menjadi 6,63%.",
  "date": "15 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMRA",
   "Summarecon Agung",
   "kepemilikan saham",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-15122026-1273-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pnm-siapkan-program-disabilitas-siap-kerja-2027",
  "category": "Ketenagakerjaan",
  "title": "PNM Siapkan Program Disabilitas [Siap Kerja] 2027",
  "deck": "PNM bersama INDISI memperluas pemberdayaan penyandang disabilitas lewat pelatihan keterampilan, menuju program Disabilitas Siap Kerja pada 2027.",
  "date": "14 Desember 2026",
  "image": "assets/img/pnm-siapkan-program-disabilitas-siap-kerja-2027.jpg",
  "imageV": "mxnmcdck",
  "tags": [
   "PNM",
   "disabilitas",
   "ketenagakerjaan",
   "INDISI"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483692-perkuat-kolaborasi-pemberdayaan-disabilitas-pnm-akan-hadirkan-program-siap"
 },
 {
  "slug": "runs-jual-kantor-pusat-rp13-14-m-rekening-diblokir-pajak",
  "category": "Aksi Korporasi",
  "title": "RUNS: [Jual] Kantor Pusat Rp13-14 M, Rekening Diblokir Pajak",
  "deck": "RUNS menjawab permintaan penjelasan lanjutan Bursa soal rencana penjualan gedung kantor pusat Rp13-14 miliar ke pihak yang diperkenalkan BCA, sembari rekening banknya diblokir otoritas pajak.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RUNS",
   "penjualan kantor pusat",
   "penyitaan pajak",
   "BCA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_RUNS_E023A_a016d95e-bd7d-447f-8fc7-6eb44fc33081-20261214233112.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "biaya-tersembunyi-transaksi-digital-gerus-margin-usaha",
  "category": "UMKM",
  "title": "Biaya Tersembunyi Transaksi Digital [Gerus] Margin Usaha",
  "deck": "Pelaku usaha diminta memetakan lima komponen biaya payment gateway, dari QRIS sampai e-wallet, agar biaya transaksi tidak diam-diam menggerus untung.",
  "date": "14 Desember 2026",
  "image": "assets/img/biaya-tersembunyi-transaksi-digital-gerus-margin-usaha.jpg",
  "imageV": "mxnmcdxd",
  "tags": [
   "transaksi digital",
   "QRIS",
   "payment gateway",
   "UMKM"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483685-tips-efisiensi-bisnis-evaluasi-biaya-transaksi-digital-agar-tidak-boncos"
 },
 {
  "slug": "pertamina-temukan-cadangan-gas-baru-di-indramayu",
  "category": "Energi",
  "title": "Pertamina Temukan Cadangan [Gas] Baru di Indramayu",
  "deck": "PHE menemukan cadangan gas dan kondensat di sumur eksplorasi Indramayu dengan potensi sekitar 6 juta kaki kubik gas per hari.",
  "date": "14 Desember 2026",
  "image": "assets/img/pertamina-temukan-cadangan-gas-baru-di-indramayu.jpg",
  "imageV": "mxngcqh9",
  "tags": [
   "gas bumi",
   "Pertamina",
   "ketahanan energi",
   "Indramayu"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483680-temuan-cadangan-gas-bumi-sokong-program-ketahanan-energi-nasional"
 },
 {
  "slug": "alii-jawab-bursa-piutang-macet-rp415-8-m-dari-2-pelanggan-tambang",
  "category": "Aksi Korporasi",
  "title": "ALII Jawab Bursa: Piutang [Macet] Rp415,8 M dari 2 Pelanggan Tambang",
  "deck": "Ancara Logistics menjelaskan ke BEI bahwa piutang Rp415,8 miliar yang jatuh tempo berasal dari dua pelanggan tambang batu bara yang tengah kesulitan arus kas.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ALII",
   "Ancara Logistics",
   "piutang usaha",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_ALII_E023A_4f26ac67-14e1-4a5e-8ff4-665657c733dc-20261214224628.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-dewa-17-desember-laba-bersih-9m26-naik-114-5",
  "category": "Aksi Korporasi",
  "title": "Public Expose DEWA 17 Desember: [Materi] Bukit Asam Rp4,2 Triliun",
  "deck": "Materi lengkap Public Expose DEWA 17 Desember 2026 mengungkap kontrak baru PT Bukit Asam senilai Rp4,2 triliun mulai 2027, selain laba bersih 9M26 yang naik 114,5 persen jadi Rp513,1 miliar.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DEWA",
   "Darma Henwa",
   "Public Expose",
   "Bukit Asam"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_DEWA_E003_cac6061a-79b8-4d79-8686-339954ec0945-20261214221515.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "icp-november-turun-ke-us-95-11-per-barel",
  "category": "Energi",
  "title": "ICP November [Turun] ke US$95,11 per Barel",
  "deck": "Pemerintah menetapkan ICP November 2026 sebesar US$95,11 per barel, turun 18,88 persen dari bulan sebelumnya seiring redanya ketegangan geopolitik dan prospek surplus pasokan minyak global.",
  "date": "14 Desember 2026",
  "image": "assets/img/icp-november-turun-ke-us-95-11-per-barel.jpg",
  "imageV": "mxnettr6",
  "tags": [
   "ICP",
   "Harga Minyak",
   "ESDM",
   "Migas"
  ],
  "kreditFoto": "Kementerian Energi dan Sumber Daya Mineral",
  "sourceUrl": "https://www.esdm.go.id/id/media-center/arsip-berita/icp-november-2026-turun-1888-persen-ke-us9511-per-barel-seiring-meredanya-ketegangan-geopolitik",
  "sourceLabel": "Kementerian Energi dan Sumber Daya Mineral"
 },
 {
  "slug": "okas-direksi-tambah-1-juta-saham-hak-suara-ke-0-211",
  "category": "Aksi Korporasi",
  "title": "OKAS: Direksi [Tambah] 1 Juta Saham, Hak Suara ke 0,211%",
  "deck": "Direksi OKAS, Gian Putra Wirjawan, membeli 1 juta saham tambahan pada 11-14 Desember 2026, menaikkan kepemilikannya ke 5 juta lembar dan hak suara ke 0,211%.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OKAS",
   "Ancora Indonesia Resources",
   "laporan kepemilikan",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-3323-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "den-ingatkan-tiga-tekanan-ancam-ekonomi-ri-pada-2027",
  "category": "Makroekonomi",
  "title": "DEN Ingatkan [Tiga] Tekanan Ancam Ekonomi RI pada 2027",
  "deck": "Wakil Ketua Dewan Ekonomi Nasional Mari Elka Pangestu menyebut Indonesia akan menghadapi tiga tekanan sekaligus pada 2027: pergeseran politik global, ketidakpastian ekonomi, dan ancaman iklim El Nino.",
  "date": "14 Desember 2026",
  "image": "assets/img/den-ingatkan-tiga-tekanan-ancam-ekonomi-ri-pada-2027.jpg",
  "imageV": "mxnetu7w",
  "tags": [
   "Dewan Ekonomi Nasional",
   "Mari Elka Pangestu",
   "El Nino",
   "ekonomi 2027"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483669-ekonomi-indonesia-hadapi-tantangan-berlapis-pada-2027-el-nino-hingga-disrupsi-t"
 },
 {
  "slug": "tpia-proyek-ca-edc-capai-90-operasi-komersial-ditarget-2027",
  "category": "Aksi Korporasi",
  "title": "TPIA: Proyek CA-EDC Capai 90%, [Operasi] Komersial Ditarget 2027",
  "deck": "Menteri Perindustrian meninjau proyek CA-EDC Chandra Asri Group di Cilegon yang telah rampung 90% per Desember 2026, dengan nilai investasi lebih dari US$800 juta dan target operasi komersial 2027.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TPIA",
   "Chandra Asri",
   "CA-EDC",
   "hilirisasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_TPIA_E019_40a3306e-55cc-4516-ae7d-1faaa955a2f0-20261214203948.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-untr-rp5-triliun-pinjaman-pama-ke-induk",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi UNTR Rp5 Triliun: [Pinjaman] PAMA ke Induk",
  "deck": "UNTR meneken perjanjian pinjaman modal kerja senilai Rp5 triliun dari anak usahanya, PAMA, dengan bunga INDONIA+2,25 persen per tahun selama 3 tahun.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "UNTR",
   "transaksi afiliasi",
   "PAMA",
   "pinjaman"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_UNTR_E025A_d4e70068-2e94-4f84-8f36-4990f0269fae-20261214200036.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "free-float-anjt-belum-putuskan-opsi-penuhi-15",
  "category": "Aksi Korporasi",
  "title": "Free Float ANJT: [Belum] Putuskan Opsi Penuhi 15%",
  "deck": "ANJT jawab permintaan penjelasan BEI soal rencana penuhi syarat free float minimum 15%, namun belum ada keputusan final soal bentuk aksi korporasi.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ANJT",
   "free float",
   "First Resources",
   "tender wajib"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_ANJT_E023A_0256bf12-84f8-4b5d-86e1-813f6f8aeee5-20261214195537.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pgeo-gandeng-pln-igeo-dirikan-jv-modal-us-22-5-juta-pltp-45-mw",
  "category": "Aksi Korporasi",
  "title": "PGEO Gandeng PLN IGEO Dirikan [JV], Modal US$22,5 Juta PLTP 45 MW",
  "deck": "PGEO menyuntik modal US$22,5 juta mendirikan dua perusahaan patungan dengan PLN IGEO untuk membangun PLTP binary 45 MW yang listriknya dijual ke PLN selama 30 tahun.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PGEO",
   "panas bumi",
   "PLN IGEO",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_PGEO_E025A_538d26a4-a311-4255-b8be-918250df7e4b-20261214195405.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bulog-kirim-150-ton-beras-untuk-warga-wamena",
  "category": "BUMN",
  "title": "BULOG Kirim [150] Ton Beras untuk Warga Wamena",
  "deck": "Perum BULOG mengirim 150 ton beras darurat dan menyiapkan ribuan paket bantuan pangan lain untuk warga Jayawijaya yang terdampak kerusuhan di Wamena.",
  "date": "14 Desember 2026",
  "image": "assets/img/bulog-kirim-150-ton-beras-untuk-warga-wamena.jpg",
  "imageV": "mxn9kwlc",
  "tags": [
   "BULOG",
   "Wamena",
   "Bantuan Pangan",
   "Papua Pegunungan"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/13/tindak-lanjuti-agenda-wapres-amran-bulog-gerak-cepat-turun-ke-wamena/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "ri-as-sepakati-kerja-sama-usd3-4-miliar-di-g20-miami",
  "category": "Global",
  "title": "RI-AS Sepakati Kerja Sama [USD3,4 Miliar] di G20 Miami",
  "deck": "Indonesia dan Amerika Serikat menyepakati tujuh proyek kerja sama senilai USD3,4 miliar di sela KTT G20 Miami, mencakup energi, teknologi, siber, SDM, dan pertahanan.",
  "date": "14 Desember 2026",
  "image": "assets/img/tambang-mineral.jpg",
  "tags": [
   "G20 Miami",
   "Indonesia-AS",
   "Investasi",
   "Hilirisasi Mineral"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7304/diplomasi-ekonomi-ktt-g20-miami-hasilkan-tujuh-komitmen-kerja-sama-indonesiaas-senilai-usd34-miliar",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "harga-ayam-di-kupang-lampaui-acuan-jelang-nataru",
  "category": "Bisnis",
  "title": "Harga [Ayam] di Kupang Lampaui Acuan Jelang Nataru",
  "deck": "Harga bapok di Kupang umumnya terkendali jelang Nataru, tapi daging ayam dan gula pasir masih di atas harga acuan pemerintah akibat ketergantungan pasokan luar daerah.",
  "date": "14 Desember 2026",
  "image": "assets/img/harga-ayam-di-kupang-lampaui-acuan-jelang-nataru.jpg",
  "imageV": "mxn9l10q",
  "tags": [
   "Kemendag",
   "harga pangan",
   "NTT",
   "Nataru"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/harga-bapok-di-kupang-terkendali-kemendag-optimalkan-perdagangan-antarpulau",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "mtdl-komisaris-ben-aristarchus-tambah-20-000-saham-suara-0-004",
  "category": "Aksi Korporasi",
  "title": "MTDL: Komisaris Ben Aristarchus [Tambah] 20.000 Saham, Suara 0,004%",
  "deck": "Komisaris MTDL Ben Aristarchus W membeli 20.000 saham pada 11 Desember 2026 seharga Rp410 per saham, namun hak suaranya di perusahaan tetap 0,004%.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MTDL",
   "Metrodata Electronics",
   "laporan kepemilikan saham",
   "komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-8823-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "taxi-kontrak-sewa-kendaraan-avi-berlaku-hingga-13-desember-2031",
  "category": "Aksi Korporasi",
  "title": "TAXI Kontrak Sewa Kendaraan AVI: [Berlaku] hingga 13 Desember 2031",
  "deck": "Express Transindo Utama (TAXI) teken perjanjian sewa menyewa kendaraan dengan PT Asia Vehicle Rental Indonesia, berlaku sampai 13 Desember 2031.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TAXI",
   "kontrak",
   "sewa kendaraan",
   "Express Transindo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_TAXI_E019_9d2bcd85-eb65-4bc6-a507-75a7ba87732a-20261214190148.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rights-issue-bmas-rampung-rp1-01-t-modal-baru-masuk-10-desember",
  "category": "Aksi Korporasi",
  "title": "Rights Issue BMAS Rampung, [Rp1,01 T] Modal Baru Masuk 10 Desember",
  "deck": "BMAS tuntaskan rights issue senilai sekitar Rp1,01 triliun pada 10 Desember 2026, sementara pengendali KVF bersiap melepas sebagian sahamnya demi penuhi syarat free float.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BMAS",
   "rights issue",
   "free float",
   "Bank Kasikorn Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_BMAS_E023A_93472adc-f1b9-49d1-9f86-1e711fa70188-20261214184837.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-netv-20-januari-2027-dps-per-28-desember-2026",
  "category": "Aksi Korporasi",
  "title": "RUPSLB NETV 20 Januari 2027: [DPS] per 28 Desember 2026",
  "deck": "MDTV Media Technologies (NETV) menjadwalkan RUPSLB 20 Januari 2027 di Jakarta Selatan. Pemegang saham per 28 Desember 2026 yang berhak hadir dan mengusulkan agenda.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NETV",
   "RUPSLB",
   "MDTV Media Technologies",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_NETV_E001_082056b3-b139-4e79-a407-aa4bfebcdf4f-20261214183910.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "atla-komisaris-rudi-sutantra-jual-30-juta-saham-suara-37-62",
  "category": "Aksi Korporasi",
  "title": "ATLA: Komisaris Rudi Sutantra [Jual] 30 Juta Saham, Suara 37,62%",
  "deck": "Komisaris ATLA Rudi R Sutantra melepas 30 juta saham lewat perjanjian repo pada 11 Desember 2026, hak suaranya turun dari 38,11% menjadi 37,62%.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATLA",
   "Atlantis Subsea Indonesia",
   "Kepemilikan Saham",
   "Komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-0252-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pani-tanggapi-bursa-keluar-dari-ihsg-dan-daftar-margin",
  "category": "Aksi Korporasi",
  "title": "PANI Tanggapi Bursa: [Keluar] dari IHSG dan Daftar Margin",
  "deck": "PANI menjawab permintaan penjelasan Bursa: saham perseroan keluar dari penghitungan IHSG sejak 13 November dan dari daftar margin sejak 26 November 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PANI",
   "IHSG",
   "saham margin",
   "free float"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_PANI_E023A_7db9244d-a086-4bd9-b09e-89437323bd4c-20261214180606.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bmri-komisaris-yuliot-beli-15-000-saham-hak-suara-0-0003",
  "category": "Aksi Korporasi",
  "title": "BMRI: Komisaris Yuliot [Beli] 15.000 Saham, Hak Suara 0,0003%",
  "deck": "Komisaris Bank Mandiri Yuliot membeli 15.000 saham tambahan pada 11 Desember 2026 seharga Rp3.830 per lembar, menambah kepemilikannya jadi 250.000 saham.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BMRI",
   "Bank Mandiri",
   "kepemilikan saham",
   "komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-7289-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sukuk-bali-jatuh-tempo-15-desember-pelunasan-rp414-85-miliar-siap",
  "category": "Aksi Korporasi",
  "title": "Sukuk BALI Jatuh Tempo 15 Desember: [Pelunasan] Rp414,85 Miliar Siap",
  "deck": "BALI menyatakan dana pelunasan pokok sukuk Seri A senilai Rp414,85 miliar sudah siap, obligasi berhenti diperdagangkan di bursa mulai 15 Desember 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BALI",
   "sukuk",
   "obligasi",
   "jatuh tempo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_BALI_B012_df7ed1d0-6a69-4907-adfa-846fae11b611-20261215000001.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-mdka-jatuh-tempo-15-desember-pelunasan-rp1-29-triliun",
  "category": "Aksi Korporasi",
  "title": "Obligasi MDKA04BCN4 Lunas: [Pelunasan] Rp1,32 Triliun ke Pemegang",
  "deck": "MDKA melunasi pokok Rp1,29 triliun dan bunga Rp30,69 miliar Obligasi MDKA04BCN4, total Rp1,32 triliun, dibayarkan ke pemegang obligasi lewat KSEI pada 15 Desember 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDKA",
   "obligasi",
   "pelunasan obligasi",
   "KSEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_MDKA_B012_7a68631d-49a6-4dfc-a975-e18af943af29-20261214175332.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bksl-samuel-sekuritas-jual-1-53-miliar-saham-suara-jadi-4-27",
  "category": "Aksi Korporasi",
  "title": "BKSL: Samuel Sekuritas [Jual] 1,53 Miliar Saham, Suara jadi 4,27%",
  "deck": "Samuel Sekuritas Indonesia melepas 1,53 miliar saham BKSL melalui pencairan repo seharga Rp42 per saham, hak suara turun dari 5,18% menjadi 4,27%.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BKSL",
   "Sentul City Tbk",
   "Laporan Kepemilikan Saham",
   "Repo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-2987-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-soss-22-desember-rugi-bersih-2025-rp25-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose SOSS 22 Desember: [Rugi] Bersih 2025 Rp25 Miliar",
  "deck": "Materi Public Expose ALSOK Indonesia (SOSS) ungkap pendapatan naik 8,9% tapi laba bersih berbalik rugi Rp25 miliar; acara digelar 22 Desember 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SOSS",
   "Public Expose",
   "Laporan Keuangan",
   "ALSOK Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_SOSS_E003_cadb1418-7ee7-4981-a3fa-1da68487000a-20261214171736.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "reli-reliance-capital-jual-4-17-juta-saham-hak-suara-84-21",
  "category": "Aksi Korporasi",
  "title": "RELI: Reliance Capital [Jual] 4,17 Juta Saham, Hak Suara 84,21%",
  "deck": "PT Reliance Capital Management melepas 4.165.000 saham RELI pada 10 Desember 2026 seharga Rp482 per saham demi menambah porsi saham beredar bebas, hak suaranya turun tipis ke 84,21%.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RELI",
   "Reliance Sekuritas",
   "kepemilikan saham",
   "free float"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-8875-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kemendag-gelar-pasar-murah-di-kupang-jelang-natal",
  "category": "Makroekonomi",
  "title": "Kemendag Gelar Pasar [Murah] di Kupang Jelang Natal",
  "deck": "Kemendag dan Pemkot Kupang menggelar pasar murah dengan diskon bahan pokok Rp5.000 hingga Rp20.000 untuk menjaga keterjangkauan harga jelang Natal dan Tahun Baru.",
  "date": "14 Desember 2026",
  "image": "assets/img/kemendag-gelar-pasar-murah-di-kupang-jelang-natal.jpg",
  "imageV": "mxn43pj3",
  "tags": [
   "pasar murah",
   "Kemendag",
   "Nataru",
   "NTT"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/kemendag-dan-pemkot-kupang-sinergikan-pasar-murah-sambut-natal",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "oasa-direksi-gafur-jual-11-4-juta-saham-suara-29-67",
  "category": "Aksi Korporasi",
  "title": "OASA: Direksi Gafur [Jual] 11,4 Juta Saham, Suara 29,67%",
  "deck": "Direksi Maharaksa Biru Energi (OASA) Gafur Sulistyo Umar melepas 11,42 juta saham pada 11 Desember 2026, hak suaranya turun jadi 29,67%.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OASA",
   "laporan kepemilikan saham",
   "direksi",
   "Maharaksa Biru Energi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-3018-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-bkdp-17-desember-okupansi-fairway-nine-37",
  "category": "Aksi Korporasi",
  "title": "Public Expose BKDP 17 Desember: [Okupansi] Fairway Nine 37%",
  "deck": "BKDP memaparkan materi Public Expose Tahunan 2026 pada 17 Desember, mengungkap okupansi Fairway Nine Mall baru 37% dan proyek hotel Hyatt Centric 210 kamar.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BKDP",
   "Public Expose",
   "Fairway Nine",
   "Hyatt Centric"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_BKDP_E003_cd6aa829-7859-4f07-b80d-cd58bda89865-20261214165912.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-wico-20-jan-2027-jual-gudang-rp52-m-ke-taka-hydrocore",
  "category": "Aksi Korporasi",
  "title": "RUPSLB WICO 20 Jan 2027: [Jual Gudang] Rp52 M ke Taka Hydrocore",
  "deck": "WICO akan menjual tanah dan gudang non-operasional di Bandung seluas 13.555 m² ke PT Taka Hydrocore Indonesia seharga Rp52 miliar, menunggu persetujuan RUPSLB 20 Januari 2027.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WICO",
   "Transaksi Material",
   "RUPSLB",
   "Penjualan Aset"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_WICO_E0X1_45678824-b91d-463d-a01a-f01aa795521d-20261214160808.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "btel-pemantauan-khusus-15-desember-tambah-kriteria-pendapatan-nihil",
  "category": "Aksi Korporasi",
  "title": "BTEL Pemantauan Khusus 15 Desember: [Tambah] Kriteria Pendapatan Nihil",
  "deck": "BEI menambahkan kriteria pemantauan khusus bagi BTEL karena tidak mencatatkan pendapatan atau tidak ada perubahan pendapatan pada laporan keuangan terakhir, efektif 15 Desember 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BTEL",
   "Bakrie Telecom",
   "Pemantauan Khusus",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_BTEL_B031_dd8569fc-b46e-478a-b57a-af78611e5841-20261214155750.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "efek-pemantauan-khusus-mknt-inru-masuk-imbas-ekuitas-negatif",
  "category": "Aksi Korporasi",
  "title": "Efek Pemantauan Khusus: MKNT, INRU [Masuk] Imbas Ekuitas Negatif",
  "deck": "Bursa memasukkan PT Remitra Global International (MKNT) dan Toba Pulp Lestari (INRU) ke papan pemantauan khusus karena ekuitas negatif, efektif 15 Desember 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MKNT",
   "INRU",
   "pemantauan khusus",
   "BEI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261215_B031_8b12024c-0a40-4b19-b670-6b1ffc047786-20261215000008.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemantauan-khusus-bei-15-desember-inru-mknt-ekuitas-negatif",
  "category": "Aksi Korporasi",
  "title": "Pemantauan Khusus BEI 15 Desember: INRU, MKNT [Ekuitas Negatif]",
  "deck": "Bursa Efek Indonesia memasukkan INRU dan MKNT ke papan pemantauan khusus mulai 15 Desember 2026 karena ekuitas keduanya tercatat negatif pada laporan keuangan terakhir.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INRU",
   "MKNT",
   "pemantauan khusus",
   "ekuitas negatif"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_B031_8b12024c-0a40-4b19-b670-6b1ffc047786-20261214155727.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "lopi-tjeuw-heryanto-tambah-12-5-juta-saham-suara-ke-6-11",
  "category": "Aksi Korporasi",
  "title": "LOPI: Tjeuw Heryanto [Tambah] 12,5 Juta Saham, Suara ke 6,11%",
  "deck": "Tjeuw Heryanto membeli bersih 12,54 juta saham LOPI pada 13 Oktober 2026, mendorong hak suaranya dari 4,97% menjadi 6,11% dan melewati ambang pemegang saham utama.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LOPI",
   "Logisticsplus International",
   "kepemilikan saham",
   "Tjeuw Heryanto"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-5721-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-rdtx-rp11-5-per-saham-cair-13-januari-2027",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim RDTX Rp11,5 per Saham, [Cair] 13 Januari 2027",
  "deck": "RDTX membagikan dividen interim Rp11,5 per saham senilai total Rp61,8 miliar untuk tahun buku 2026, dibayar 13 Januari 2027.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RDTX",
   "dividen interim",
   "Roda Vivatex",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_RDTX_E007_c3b9510f-d0ce-4c93-9eec-8d0d28785437-20261214153416.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penjelasan-bursa-inru-selisih-us-1-000-pembulatan-pabrik-berhenti",
  "category": "Aksi Korporasi",
  "title": "Penjelasan Bursa INRU: Selisih US$1.000 [Pembulatan], Pabrik Berhenti",
  "deck": "INRU menjelaskan ke Bursa bahwa selisih US$1.000 di laporan keuangan semester I 2026 cuma pembulatan, bukan penjualan baru, dan operasional pabrik masih terhenti sejak izin hutan dicabut Januari 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INRU",
   "Toba Pulp Lestari",
   "PBPH",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_INRU_E023A_a8cef85a-70c1-4d70-a2fa-8279310a951e-20261214153324.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pool-prodana-indo-investa-tambah-36-4-juta-saham-suara-5-89",
  "category": "Aksi Korporasi",
  "title": "POOL: Prodana Indo Investa [Tambah] 36,4 Juta Saham, Suara 5,89%",
  "deck": "Direksi Pool Advista Indonesia lewat PT Prodana Indo Investa membeli 36,39 juta saham POOL pada 3 Desember 2026, hak suaranya naik dari 4,34% jadi 5,89%.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POOL",
   "Laporan Kepemilikan Saham",
   "Direksi",
   "Pool Advista Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-9313-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "hdfa-jawab-bursa-soal-uma-tak-ada-aksi-korporasi-3-bulan",
  "category": "Aksi Korporasi",
  "title": "HDFA Jawab Bursa soal [UMA]: Tak Ada Aksi Korporasi 3 Bulan",
  "deck": "Radana Bhaskara Finance (HDFA) merespons permintaan penjelasan BEI atas volatilitas sahamnya, menegaskan tak ada informasi material tersembunyi dan belum ada rencana aksi korporasi dalam tiga bulan ke depan.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HDFA",
   "UMA",
   "volatilitas saham",
   "Radana Bhaskara Finance"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_HDFA_E023A_6db05858-7931-4f99-a5ef-d5eca6d0cf97-20261214151322.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bni-pertahankan-predikat-informatif-4-tahun-beruntun",
  "category": "BUMN",
  "title": "BNI Pertahankan Predikat [Informatif] 4 Tahun Beruntun",
  "deck": "BNI kembali meraih predikat tertinggi keterbukaan informasi publik dari Komisi Informasi Pusat, konsisten sejak 2023.",
  "date": "14 Desember 2026",
  "image": "assets/img/bni-pertahankan-predikat-informatif-4-tahun-beruntun.jpg",
  "imageV": "mxn43q00",
  "tags": [
   "BNI",
   "Keterbukaan Informasi Publik",
   "BUMN",
   "Komisi Informasi Pusat"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483622-bni-pertahankan-predikat-tertinggi-keterbukaan-informasi-publik-selama-4-tahun"
 },
 {
  "slug": "rupsi-sukuk-bold-10-des-perpanjangan-ditolak-covenant-disetujui",
  "category": "Aksi Korporasi",
  "title": "RUPSI Sukuk BOLD 10 Des: [Perpanjangan] Ditolak, Covenant Disetujui",
  "deck": "Pemegang Sukuk Ijarah I BUMA menolak perpanjangan jatuh tempo dan penurunan cicilan, tapi meloloskan pengesampingan rasio utang untuk 2026 dan 2027.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "Sukuk Ijarah",
   "RUPSI",
   "restrukturisasi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_BOLD_E019_c0f3b42a-88e7-46e4-ab15-97711eb1223f-20261214143317.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-bold-obligasi-iii-10-des-perpanjangan-bunga-ditolak",
  "category": "Aksi Korporasi",
  "title": "RUPO BOLD Obligasi III 10 Des: Perpanjangan & Bunga [Ditolak]",
  "deck": "RUPO Obligasi III BUMA Tahun 2025 menolak perpanjangan jatuh tempo pokok dan penurunan bunga, namun menyetujui pengesampingan rasio utang untuk tahun buku 2026-2027.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "RUPO",
   "obligasi",
   "restrukturisasi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_BOLD_E019_0b1a6223-e369-4dab-b962-d90a72cc83d4-20261214142700.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-nckl-rp29-35-saham-waran-dr-disesuaikan-otomatis",
  "category": "Aksi Korporasi",
  "title": "Dividen NCKL Rp29,35/Saham, Waran DR [Disesuaikan] Otomatis",
  "deck": "RHB Sekuritas Indonesia (DR) menyesuaikan rasio dan harga pelaksanaan Waran Terstruktur NCKL menyusul dividen tunai NCKL Rp29,35 per saham, cum dividen 18 Desember 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "NCKL",
   "waran terstruktur",
   "dividen tunai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_DR_E019_1c02f379-e359-4e8a-bd84-c298c63aecbd-20261214141236.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-epmt-penjualan-naik-10-9-jadi-rp27-1-triliun",
  "category": "Aksi Korporasi",
  "title": "Public Expose EPMT: [Penjualan] Naik 10,9% jadi Rp27,1 Triliun",
  "deck": "EPMT: penjualan 9 bulan 2026 naik 10,9% jadi Rp27,1 triliun, laba bersih naik 15,8% jadi Rp0,7 triliun, menjelang Public Expose 17 Desember.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EPMT",
   "Public Expose",
   "Enseval",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_EPMT_E003_cc1f040f-a555-4e19-a34c-4497ed5967d7-20261214133337.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-wico-20-januari-2027-agendakan-jual-gudang-ganti-direksi",
  "category": "Aksi Korporasi",
  "title": "RUPSLB WICO 20 Januari 2027: [Agendakan] Jual Gudang & Ganti Direksi",
  "deck": "RUPSLB WICO digelar 20 Januari 2027 dengan agenda pergantian direksi-komisaris dan penjualan gudang di Bandung yang bisa melebihi 50 persen kekayaan bersih perseroan.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WICO",
   "RUPSLB",
   "Penjualan Aset",
   "Pergantian Direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_WICO_E001_015f3240-94a5-406e-887f-20f5b2e8a921-20261214133031.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pelunasan-obligasi-bssb-rp620-miliar-siap-jatuh-tempo-29-desember",
  "category": "Aksi Korporasi",
  "title": "Pelunasan Obligasi BSSB Rp620 Miliar: [Siap] Jatuh Tempo 29 Desember",
  "deck": "Bank Sulselbar (BSSB) menyatakan siap melunasi pokok obligasi Rp620 miliar yang jatuh tempo 29 Desember 2026, didukung dana likuid Rp5,59 triliun.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BSSB",
   "obligasi",
   "Bank Sulselbar",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_BSSB_E019_0bb48515-a7c6-48fe-bd00-4899568dba3e-20261214132008.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pjhb-luncurkan-lct-cjh-99-berkapasitas-2-500-dwt",
  "category": "Aksi Korporasi",
  "title": "PJHB Luncurkan LCT CJH 99 Berkapasitas [2.500 DWT]",
  "deck": "PJHB meluncurkan kapal LCT Cipta Jaya Harapan 99 berkapasitas 2.500 DWT pada 12 Desember 2026 untuk menambah kapasitas armada angkutan laut.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PJHB",
   "pelayaran",
   "armada kapal",
   "angkutan laut"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_PJHB_E019_bbeb98a5-da0f-4f8a-99da-1461a40b27e3-20261214122022.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pmui-anak-usaha-grpm-teken-fasilitas-rp19-miliar-dari-bsi",
  "category": "Aksi Korporasi",
  "title": "PMUI: Anak Usaha GRPM Teken [Fasilitas] Rp19 Miliar dari BSI",
  "deck": "Entitas anak PMUI, PT Graha Prima Mentari Tbk, menandatangani fasilitas pembiayaan rekening koran syariah Rp19 miliar dari Bank Syariah Indonesia untuk modal kerja.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PMUI",
   "GRPM",
   "fasilitas pinjaman",
   "Bank Syariah Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_PMUI_E019_252b9f30-a1d1-4849-8186-7ac2f2d472bc-20261214121452.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "fasilitas-kredit-grpm-rp19-miliar-dari-bsi-modal-kerja",
  "category": "Aksi Korporasi",
  "title": "Fasilitas Kredit GRPM Rp19 Miliar dari BSI: [Modal Kerja]",
  "deck": "GRPM menandatangani fasilitas pembiayaan rekening koran syariah Rp19 miliar dengan Bank Syariah Indonesia untuk menopang modal kerja.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GRPM"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_GRPM_E019_d456cba3-f406-4eb7-ab0d-b7a854da7749-20261214115824.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pcar-pool-advista-beli-5-juta-saham-hak-suara-jadi-5-06",
  "category": "Aksi Korporasi",
  "title": "PCAR: Pool Advista [Beli] 5 Juta Saham, Hak Suara Jadi 5,06%",
  "deck": "PT Pool Advista Indonesia, direksi PCAR, membeli 5 juta saham PCAR seharga Rp75 per saham pada 11 Desember 2026, menaikkan hak suaranya dari 4,63% menjadi 5,06%.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PCAR",
   "kepemilikan saham",
   "direksi",
   "Pool Advista"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-8250-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pefindo-pertahankan-peringkat-inkp-di-ida",
  "category": "Aksi Korporasi",
  "title": "Obligasi Tahap IV INKP: [Hasil] Rp1,15 Triliun, di Bawah Pagu Rp1,5 T",
  "deck": "Penawaran Obligasi, Sukuk Mudharabah, dan Obligasi USD Tahap IV/III INKP ditutup: realisasi Rp1,153 triliun, Rp165,2 miliar, dan US$5,485 juta, di bawah pagu maksimal sebelumnya.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INKP",
   "Obligasi Korporasi",
   "Sukuk Mudharabah",
   "Obligasi USD"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_INKP_E019_a14205e4-ab28-4301-802b-857bdb0351b9-20261214114349.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bulog-kirim-bantuan-pangan-ke-papua-wamena-jalur-darurat",
  "category": "BUMN",
  "title": "BULOG Kirim Bantuan Pangan ke Papua, Wamena Jalur [Darurat]",
  "deck": "Perum BULOG mengirim 14 ton beras dan bahan pokok ke komunitas Papua di sembilan kota, dengan pengiriman khusus ke Wamena lewat pesawat TNI AU.",
  "date": "14 Desember 2026",
  "image": "assets/img/bulog-kirim-bantuan-pangan-ke-papua-wamena-jalur-darurat.jpg",
  "imageV": "mxmrd9vl",
  "tags": [
   "BULOG",
   "Papua",
   "Wamena",
   "bantuan pangan"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/04/bulog-hadir-untuk-papua-satukan-kepedulian-di-9-kota-indonesia/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "bulog-kirim-bantuan-pangan-ke-dapur-umum-wamena",
  "category": "BUMN",
  "title": "BULOG Kirim Bantuan Pangan ke Dapur Umum [Wamena]",
  "deck": "Perum BULOG mengirim beras, minyak goreng, dan bahan pokok lain ke Jayawijaya untuk mendukung dapur umum darurat di Wamena, Papua.",
  "date": "14 Desember 2026",
  "image": "assets/img/bulog-kirim-bantuan-pangan-ke-dapur-umum-wamena.jpg",
  "imageV": "mxmrdbhl",
  "tags": [
   "BULOG",
   "Wamena",
   "Jayawijaya",
   "Bantuan Pangan"
  ],
  "kreditFoto": "Perum BULOG",
  "sourceUrl": "https://www.bulog.co.id/2026/12/04/bulog-wamena-bergerak-untuk-kemanusiaan-salurkan-beras-dan-sembako-melalui-dapur-umum/",
  "sourceLabel": "Perum BULOG"
 },
 {
  "slug": "vktr-kirim-bus-listrik-perdana-ke-transjakarta",
  "category": "Industri",
  "title": "VKTR [Kirim] Bus Listrik Perdana ke Transjakarta",
  "deck": "VKTR mulai mengirim bus listrik 12 meter pertama dari pesanan 52 unit untuk Transjakarta lewat Mayasari Bakti, dengan target 30 unit rampung akhir 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/vktr-kirim-bus-listrik-perdana-ke-transjakarta.jpg",
  "imageV": "mxmrdbyj",
  "tags": [
   "VKTR",
   "bus listrik",
   "Transjakarta",
   "Mayasari Bakti"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483589-vktr-mulai-pengiriman-bus-listrik-untuk-transjakarta-melalui-mayasari-bakti"
 },
 {
  "slug": "rupslb-mapi-20-januari-2027-jadwal-dps-28-desember-2026",
  "category": "Aksi Korporasi",
  "title": "RUPSLB MAPI 20 Januari 2027: [Jadwal] DPS 28 Desember 2026",
  "deck": "MAPI menjadwalkan RUPSLB pada 20 Januari 2027 di Jakarta, dengan batas pencatatan pemegang saham yang berhak hadir pada 28 Desember 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MAPI",
   "RUPSLB",
   "Mitra Adiperkasa",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_MAPI_E001_5add192a-205d-4bd2-8f8a-2fe80b274481-20261214105708.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "arko-direksi-tambah-1-51-juta-saham-hak-suara-ke-0-61",
  "category": "Aksi Korporasi",
  "title": "ARKO: Direksi [Tambah] 1,51 Juta Saham, Hak Suara ke 0,61%",
  "deck": "Direksi Arkora Hydro, Aldo Henry Artoko, membeli 1.513.300 saham ARKO pada 9-11 Desember 2026, mengangkat hak suaranya dari 0,56% menjadi 0,61%.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARKO",
   "Arkora Hydro",
   "laporan kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-0200-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "akpi-komisaris-henry-liem-jual-994-000-saham-suara-jadi-0-047",
  "category": "Aksi Korporasi",
  "title": "AKPI: Komisaris Henry Liem [Jual] 994.000 Saham, Suara Jadi 0,047%",
  "deck": "Komisaris AKPI Henry Liem menjual 994.000 saham pada 11 Desember 2026, memangkas kepemilikannya dari 1,28 juta menjadi 288.359 lembar.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AKPI",
   "Argha Karya Prima Industry",
   "kepemilikan saham",
   "komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-14122026-8268-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-sukuk-smii-rp4-6-triliun-penawaran-14-15-desember",
  "category": "Aksi Korporasi",
  "title": "Obligasi & Sukuk SMII Rp4,6 Triliun: [Penawaran] 14-15 Desember",
  "deck": "SMII menawarkan obligasi Rp3,37 triliun dan sukuk mudharabah Rp1,24 triliun pada 14-15 Desember 2026, dengan peringkat tertinggi idAAA dari Pefindo.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMII",
   "obligasi",
   "sukuk mudharabah",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_SMII_E021_bae95e92-b497-4856-8a8d-0dec70a61661-20261214100628.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bold-fitch-tempatkan-peringkat-ke-rating-watch-negative",
  "category": "Aksi Korporasi",
  "title": "BOLD: Fitch Tempatkan Peringkat ke [Rating Watch Negative]",
  "deck": "Fitch menempatkan peringkat kredit BUMA dan obligasi/sukuknya ke status Rating Watch Negative pada 3 Desember 2026, menyusul proposal restrukturisasi utang yang sebagian ditolak kreditor.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "Fitch Ratings",
   "Rating Watch Negative",
   "obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_BOLD_E019_ee255cc7-293a-41e3-a4e1-b31ab9eb0fac-20261214093058.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bq-waran-towrbqcz6a-disesuaikan-ikuti-dividen-towr-rp7-81-saham",
  "category": "Aksi Korporasi",
  "title": "BQ: Waran TOWRBQCZ6A [Disesuaikan] Ikuti Dividen TOWR Rp7,81/Saham",
  "deck": "BQ menyesuaikan rasio dan harga pelaksanaan waran terstruktur TOWRBQCZ6A menyusul dividen interim TOWR Rp7,81 per saham yang cum dividen 16 Desember 2026.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BQ",
   "TOWR",
   "waran terstruktur",
   "dividen interim"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_BQ_E019_995ebbb2-be7d-4611-a80e-8454afba6585-20261214091736.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-hari-ini-rp2-495-000-per-gram",
  "category": "Bisnis",
  "title": "Harga Emas [Antam] Hari Ini Rp2.495.000 per Gram",
  "deck": "Harga emas Antam Senin (14/12) tercatat Rp2.495.000 per gram, dengan harga buyback Rp2.223.000 per gram menurut Logam Mulia.",
  "date": "14 Desember 2026",
  "image": "assets/img/harga-emas-antam-hari-ini-rp2-495-000-per-gram.jpg",
  "imageV": "mxmxpq49",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "buyback emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483574-harga-emas-antam-hari-ini-senin-14-desember-2026-1-gram-rp2495-juta"
 },
 {
  "slug": "obligasi-konversi-atic-rp560-miliar-lunas-kewajiban-berakhir",
  "category": "Aksi Korporasi",
  "title": "Obligasi Konversi ATIC Rp560 Miliar [Lunas], Kewajiban Berakhir",
  "deck": "Anabatic Technologies melunasi pokok Obligasi Konversi 2018 senilai Rp559,99 miliar pada 11 Desember 2026, mengakhiri seluruh kewajiban terkait obligasi tersebut.",
  "date": "14 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATIC",
   "Obligasi Konversi",
   "Anabatic Technologies",
   "Pelunasan Utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261214_ATIC_E019_65009a04-4b38-4d9d-9f02-57ed3debbedc-20261214073159.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemerintah-minta-perusahaan-beri-wfa-saat-nataru",
  "category": "Ketenagakerjaan",
  "title": "Pemerintah Minta Perusahaan Beri [WFA] Saat Nataru",
  "deck": "Pemerintah mengimbau perusahaan swasta memberi opsi kerja dari luar kantor pada 23 Desember dan 4 Januari agar pekerja leluasa menikmati libur Natal dan Tahun Baru 2026/2027.",
  "date": "14 Desember 2026",
  "image": "assets/img/pemerintah-minta-perusahaan-beri-wfa-saat-nataru.jpg",
  "imageV": "mxmjrmsz",
  "tags": [
   "nataru",
   "wfa",
   "ketenagakerjaan",
   "tahun baru 2027"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483558-libur-nataru-pemerintah-dorong-sektor-swasta-terapkan-wfa-bagi-pekerja"
 },
 {
  "slug": "harga-kedelai-naik-tempe-bekasi-mengecil-demi-bertahan",
  "category": "UMKM",
  "title": "Harga Kedelai Naik, Tempe Bekasi [Mengecil] demi Bertahan",
  "deck": "Perajin tempe rumahan di Kabupaten Bekasi mengecilkan ukuran produk untuk menahan harga jual, setelah harga kedelai naik ke Rp12.000 per kilogram dalam empat bulan terakhir.",
  "date": "14 Desember 2026",
  "image": "assets/img/harga-kedelai-naik-tempe-bekasi-mengecil-demi-bertahan.jpg",
  "imageV": "mxmeevfc",
  "tags": [
   "tempe",
   "harga kedelai",
   "bekasi",
   "umkm"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483546-perajin-tempe-di-bekasi-terpaksa-perkecil-ukuran-demi-bertahan"
 },
 {
  "slug": "batara-grup-rintis-jalur-dagang-batu-bara-ke-enam-negara",
  "category": "Energi",
  "title": "Batara Grup Rintis Jalur Dagang Batu Bara ke [Enam] Negara",
  "deck": "Batara Grup meluncurkan gagasan ekspedisi pasar batu bara ke enam negara Asia Tenggara dan China, dengan skema yang menjaga produksi dan pajak tetap di Indonesia.",
  "date": "13 Desember 2026",
  "image": "assets/img/batara-grup-rintis-jalur-dagang-batu-bara-ke-enam-negara.jpg",
  "imageV": "mxm3paga",
  "tags": [
   "batu bara",
   "ekspor",
   "pertambangan",
   "perdagangan internasional"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483537-program-ekspedisi-ini-sokong-pasar-internasional-batu-bara-indonesia"
 },
 {
  "slug": "rans-bantah-konflik-kepentingan-kontrak-kementerian-bumn",
  "category": "Aksi Korporasi",
  "title": "RANS: [Bantah] Konflik Kepentingan Kontrak Kementerian-BUMN",
  "deck": "Manajemen RANS menegaskan kerja sama dengan Kementerian dan BUMN memakai prosedur resmi, dan membantah kabar tarif Instagram Story Rp500 juta per detik, dalam konferensi pers 13 Desember 2026.",
  "date": "13 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RANS",
   "konferensi pers",
   "konflik kepentingan",
   "media dan hiburan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261213_RANS_E019_ec5d62a4-07ff-4d6b-bdfb-0b04866a0380-20261213220837.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-raih-skor-tertinggi-tata-kelola-2025",
  "category": "Perbankan",
  "title": "BRI Raih Skor [Tertinggi] Tata Kelola 2025",
  "deck": "BRI meraih skor tertinggi 95,44 dan peringkat pertama CGPI 2025, mengungguli 40 perusahaan peserta program pemeringkatan tata kelola dari IICG dan Majalah SWA.",
  "date": "13 Desember 2026",
  "image": "assets/img/bri-raih-skor-tertinggi-tata-kelola-2025.jpg",
  "imageV": "mxlmlm4m",
  "tags": [
   "BRI",
   "BBRI",
   "tata kelola",
   "CGPI"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483485-bri-raih-peringkat-pertama-cgpi-2025-dengan-skor-tertinggi"
 },
 {
  "slug": "gen-z-paling-bangga-produk-lokal-indeks-bbi-naik",
  "category": "UMKM",
  "title": "Gen Z Paling Bangga Produk Lokal, Indeks BBI [Naik]",
  "deck": "Survei Kemendag: Gen Z paling bangga pada produk dalam negeri, indeks BBI nasional naik ke 80,19 poin, dan aturan baru wajibkan e-commerce utamakan produk lokal.",
  "date": "13 Desember 2026",
  "image": "assets/img/batik-umkm.jpg",
  "tags": [
   "Bangga Buatan Indonesia",
   "UMKM",
   "e-commerce",
   "survei konsumen"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indeks-bbi-naik-gen-z-paling-bangga-produk-dalam-negeri",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "airlangga-dampingi-presiden-prabowo-di-ktt-g20-miami",
  "category": "Global",
  "title": "Airlangga Dampingi Presiden Prabowo di KTT [G20] Miami",
  "deck": "Menko Airlangga Hartarto mendampingi Presiden Prabowo Subianto di KTT G20 Miami untuk memperjuangkan investasi, ketahanan energi, dan akses pasar bagi Indonesia.",
  "date": "13 Desember 2026",
  "image": "assets/img/airlangga-dampingi-presiden-prabowo-di-ktt-g20-miami.jpg",
  "imageV": "mxle0147",
  "tags": [
   "G20",
   "Airlangga Hartarto",
   "Presiden Prabowo Subianto",
   "Diplomasi Ekonomi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483457-jelang-ktt-g20-miami-menko-airlangga-dampingi-presiden-prabowo-perkuat-diplomasi-ekonomi-indonesia"
 },
 {
  "slug": "pnm-pertahankan-predikat-most-trusted-dua-tahun-beruntun",
  "category": "BUMN",
  "title": "PNM Pertahankan Predikat [Most Trusted] Dua Tahun Beruntun",
  "deck": "PNM kembali masuk kategori Sangat Terpercaya dalam penilaian tata kelola CGPI 2025, mempertahankan predikat yang sama untuk tahun kedua berturut-turut.",
  "date": "13 Desember 2026",
  "image": "assets/img/pnm-pertahankan-predikat-most-trusted-dua-tahun-beruntun.jpg",
  "imageV": "mxle01hc",
  "tags": [
   "PNM",
   "CGPI",
   "Tata Kelola Perusahaan",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483448-dua-tahun-beruntun-pnm-pertahankan-predikat-indonesia-most-trusted-company-di-c"
 },
 {
  "slug": "btel-gelar-public-expose-tahunan-30-desember-2026",
  "category": "Aksi Korporasi",
  "title": "BTEL Gelar [Public Expose] Tahunan 30 Desember 2026",
  "deck": "Bakrie Telecom menjadwalkan paparan publik tahunan secara daring pada 30 Desember 2026 pukul 11.00, membahas kinerja dan rencana usaha.",
  "date": "12 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BTEL",
   "Bakrie Telecom",
   "Public Expose",
   "Corporate Secretary"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261212_BTEL_E003_227785cf-7319-4447-932a-6595fc109844-20261212234112.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "genpro-kumpulkan-500-pengusaha-bahas-daya-beli",
  "category": "Bisnis",
  "title": "GENPRO Kumpulkan 500 Pengusaha Bahas [Daya Beli]",
  "deck": "Sekitar 500 pengusaha dari berbagai daerah berkumpul di Yogyakarta membahas cara bertahan di tengah naiknya biaya produksi dan lemahnya daya beli, menjelang ekspansi organisasi 2027.",
  "date": "12 Desember 2026",
  "image": "assets/img/genpro-kumpulkan-500-pengusaha-bahas-daya-beli.jpg",
  "imageV": "mxkoaevb",
  "tags": [
   "GENPRO",
   "UMKM",
   "daya beli",
   "Yogyakarta"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483400-sekitar-500-pengusaha-hadiri-genpro-presidential-summit-2026"
 },
 {
  "slug": "pertamina-bagikan-50-motor-ke-driver-ojol-loyal",
  "category": "Energi",
  "title": "Pertamina Bagikan [50] Motor ke Driver Ojol Loyal",
  "deck": "Lewat program BOOM periode ketiga, Pertamina mengundi 50 motor dan 20 beasiswa untuk mitra ojek online pengguna MyPertamina, total 100 motor sejak Februari 2026.",
  "date": "12 Desember 2026",
  "image": "assets/img/pertamina-bagikan-50-motor-ke-driver-ojol-loyal.jpg",
  "imageV": "mxkoafa0",
  "tags": [
   "Pertamina",
   "ojek online",
   "MyPertamina",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483391-total-100-motor-dibagi-pertamina-untuk-mitra-ojol-lewat-program-boom"
 },
 {
  "slug": "dewan-pengarah-insw-tetapkan-tiga-fokus-ekspor-impor-2027",
  "category": "Bisnis",
  "title": "Dewan Pengarah INSW Tetapkan [Tiga] Fokus Ekspor-Impor 2027",
  "deck": "Rapat Dewan Pengarah INSW menetapkan penguatan sistem penilai risiko pelaku usaha, integrasi surat keterangan asal, dan pengendalian ekspor barang dual-use sebagai agenda 2027.",
  "date": "12 Desember 2026",
  "image": "assets/img/negosiasi-dagang-meja.jpg",
  "tags": [
   "INSW",
   "ekspor-impor",
   "ISRM",
   "perdagangan internasional"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7303/perkuat-integrasi-layanan-ekspor-impor-dewan-pengarah-insw-fokuskan-tiga-isu-strategis-pada-2027",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "btel-auditor-ragukan-kelangsungan-usaha-defisiensi-rp5-97-t",
  "category": "Aksi Korporasi",
  "title": "BTEL: Auditor Ragukan [Kelangsungan Usaha], Defisiensi Rp5,97 T",
  "deck": "Auditor Heliantono & Rekan memberi opini wajar dengan pengecualian dan meragukan kelangsungan usaha BTEL, dengan defisiensi modal Rp5,97 triliun per akhir 2025.",
  "date": "12 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BTEL",
   "Bakrie Telecom",
   "opini audit",
   "kelangsungan usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-47ac5c54-9760-488b-a0d5-1c20b214d14e-1/FinancialStatement-2025-Tahunan-BTEL.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "winr-didenda-ojk-rp650-juta-transaksi-afiliasi-tak-dilaporkan",
  "category": "Aksi Korporasi",
  "title": "WINR Didenda OJK Rp650 Juta: [Transaksi Afiliasi] Tak Dilaporkan",
  "deck": "OJK menjatuhkan denda Rp650 juta dan peringatan tertulis ke WINR atas transaksi afiliasi pinjaman yang tak dilalui prosedur serta RUPS Tahunan 2021 yang telat digelar.",
  "date": "12 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WINR",
   "Sanksi OJK",
   "Transaksi Afiliasi",
   "RUPST"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261212_WINR_E023A_f0cc474c-d5eb-462f-9241-6f366f72c80d-20261212194117.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-rayakan-131-tahun-perluas-layanan-ke-pelosok-negeri",
  "category": "Perbankan",
  "title": "BRI Rayakan 131 Tahun, Perluas Layanan ke [Pelosok] Negeri",
  "deck": "Menjelang usia ke-131 tahun, BRI menegaskan strategi memperluas layanan lewat BRImo, agen BRILink, dan Teras Kapal hingga wilayah perbatasan negara.",
  "date": "12 Desember 2026",
  "image": "assets/img/bri-rayakan-131-tahun-perluas-layanan-ke-pelosok-negeri.jpg",
  "imageV": "mxkdjxtc",
  "tags": [
   "BRI",
   "BRImo",
   "BRILink",
   "Perbankan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483347-selama-131-tahun-hadir-bri-kian-dekat-dengan-rakyat"
 },
 {
  "slug": "penjualan-mobil-ri-naik-lagi-di-november-2026",
  "category": "Industri",
  "title": "Penjualan Mobil RI [Naik] Lagi di November 2026",
  "deck": "Penjualan mobil baru di Indonesia naik secara bulanan dan tahunan pada November 2026, dengan Toyota, Daihatsu, dan Suzuki tetap mendominasi pasar menurut data GAIKINDO.",
  "date": "12 Desember 2026",
  "image": "assets/img/penjualan-mobil-ri-naik-lagi-di-november-2026.jpg",
  "imageV": "mxk87hzi",
  "tags": [
   "penjualan mobil",
   "GAIKINDO",
   "Toyota",
   "industri otomotif"
  ],
  "kreditFoto": "Gabungan Industri Kendaraan Bermotor Indonesia",
  "sourceUrl": "https://www.gaikindo.or.id/10-merek-mobil-paling-laris-di-ri-november-2026/",
  "sourceLabel": "Gabungan Industri Kendaraan Bermotor Indonesia"
 },
 {
  "slug": "jasa-marga-buka-fungsional-tol-jogja-bawen-saat-nataru",
  "category": "BUMN",
  "title": "Jasa Marga Buka [Fungsional] Tol Jogja-Bawen Saat Nataru",
  "deck": "Dua ruas Tol Yogyakarta-Bawen dibuka gratis secara situasional pada 18 Desember 2026 hingga 5 Januari 2027 untuk mengurai kepadatan libur akhir tahun.",
  "date": "12 Desember 2026",
  "image": "assets/img/jasa-marga-buka-fungsional-tol-jogja-bawen-saat-nataru.jpg",
  "imageV": "mxk87igc",
  "tags": [
   "jasa marga",
   "tol jogja-bawen",
   "nataru",
   "mudik"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483332-jasa-marga-siapkan-dua-seksi-jalur-fungsional-tol-jogja-bawen-untuk-nataru"
 },
 {
  "slug": "penjualan-mobil-november-naik-target-gaikindo-nyaris-tercapai",
  "category": "Industri",
  "title": "Penjualan Mobil November [Naik], Target GAIKINDO Nyaris Tercapai",
  "deck": "Penjualan mobil nasional naik 4,3 persen pada November, membuat industri otomotif hanya butuh sekitar 5 ribu unit lagi untuk menyentuh target 850 ribu unit sepanjang 2026.",
  "date": "12 Desember 2026",
  "image": "assets/img/penjualan-mobil-november-naik-target-gaikindo-nyaris-tercapai.jpg",
  "imageV": "mxk2ur14",
  "tags": [
   "GAIKINDO",
   "industri otomotif",
   "penjualan mobil",
   "wholesale"
  ],
  "kreditFoto": "Gabungan Industri Kendaraan Bermotor Indonesia",
  "sourceUrl": "https://www.gaikindo.or.id/penjualan-mobil-november-2026-naik-target-gaikindo-makin-dekat/",
  "sourceLabel": "Gabungan Industri Kendaraan Bermotor Indonesia"
 },
 {
  "slug": "business-matching-kemendag-capai-us-364-72-juta-hingga-november",
  "category": "UMKM",
  "title": "Business Matching Kemendag Capai [US$364,72] Juta hingga November",
  "deck": "Kemendag mencatat hasil business matching dan pitching UMKM senilai US$364,72 juta sepanjang Januari-November 2026, dengan US$77,46 juta sudah berupa pesanan pembelian nyata.",
  "date": "12 Desember 2026",
  "image": "assets/img/kopi-roasting.jpg",
  "tags": [
   "Kemendag",
   "UMKM",
   "ekspor",
   "business matching"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/hingga-november-2026-business-matching-kemendag-bukukan-usd-36472-juta",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "spklu-masih-timpang-satu-unit-layani-43-mobil-listrik",
  "category": "Energi",
  "title": "SPKLU Masih [Timpang], Satu Unit Layani 43 Mobil Listrik",
  "deck": "Rasio SPKLU terhadap mobil listrik di Indonesia baru satu banding 43, jauh dari target pemerintah satu banding 17, menurut WRI Indonesia.",
  "date": "12 Desember 2026",
  "image": "assets/img/spklu-masih-timpang-satu-unit-layani-43-mobil-listrik.jpg",
  "imageV": "mxjwo4du",
  "tags": [
   "SPKLU",
   "kendaraan listrik",
   "WRI Indonesia",
   "infrastruktur"
  ],
  "kreditFoto": "Gabungan Industri Kendaraan Bermotor Indonesia",
  "sourceUrl": "https://www.gaikindo.or.id/rasio-jumlah-spklu-dan-populasi-mobil-listrik-143-di-bawah-target-pemerintah/",
  "sourceLabel": "Gabungan Industri Kendaraan Bermotor Indonesia"
 },
 {
  "slug": "harga-emas-antam-naik-ke-rp2-495-000-per-gram",
  "category": "Bisnis",
  "title": "Harga Emas Antam [Naik] ke Rp2.495.000 per Gram",
  "deck": "Harga emas batangan Antam naik Rp10.000 menjadi Rp2.495.000 per gram pada Sabtu, 12 Desember 2026, buyback juga naik ke Rp2.223.000 per gram.",
  "date": "12 Desember 2026",
  "image": "assets/img/harga-emas-antam-naik-ke-rp2-495-000-per-gram.jpg",
  "imageV": "mxjwo4iu",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "investasi emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483307-akhir-pekan-harga-emas-antam-12-desember-2026-naik-jadi-2495000-per-gram"
 },
 {
  "slug": "rupo-obligasi-wika-diundur-ke-22-desember-dari-16-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSU WIKA 21 Desember: Sukuk II Tahap I 2021 Ikut [Ubah Tempo]",
  "deck": "Ralat panggilan RUPSU Sukuk Mudharabah II WIKA Tahap I 2021 memperluas agenda 21 Desember, kini juga usulkan ubah jatuh tempo, bagi hasil, jadwal bayar, dan rasio keuangan, mengikuti pola seri lain.",
  "date": "12 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "RUPSU",
   "restrukturisasi utang",
   "sukuk"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261212_WIKA_E019_c647c232-7b0b-4faf-8214-f6a64b88a6fc-20261212105942.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-sukuk-wika-diundur-ke-22-desember-dari-15-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSU Sukuk WIKA [Diundur] ke 22 Desember dari 15 Desember",
  "deck": "RUPSU pemegang Sukuk Mudharabah WIKA Tahap I 2020 diundur dari 15 ke 22 Desember 2026, jam mulai juga berubah dari 14.00 ke 09.00 WIB.",
  "date": "12 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "RUPSU",
   "sukuk mudharabah",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261212_WIKA_E019_79fd7343-5fff-43c5-873c-b3f8f5d85038-20261212105850.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-sukuk-wika-diralat-mundur-ke-21-desember-14-00-wib",
  "category": "Aksi Korporasi",
  "title": "RUPSU Sukuk WIKA [Diralat]: Mundur ke 21 Desember, 14.00 WIB",
  "deck": "Wali amanat Bank Mega meralat jadwal RUPSU Sukuk Mudharabah III WIKA Tahap I: mundur dari 15 Desember menjadi Senin, 21 Desember 2026 pukul 14.00 WIB.",
  "date": "12 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "RUPSU",
   "Sukuk Mudharabah",
   "wali amanat"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261212_WIKA_E019_f884b793-5dba-4400-9ade-2eb68ca4bdcb-20261212105820.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-sukuk-wika-diralat-rapat-mundur-ke-21-desember-11-00-wib",
  "category": "Aksi Korporasi",
  "title": "RUPSU Sukuk WIKA [Diralat]: Rapat Mundur ke 21 Desember, 11.00 WIB",
  "deck": "Wali amanat Bank Mega mengoreksi jadwal RUPSU Sukuk Mudharabah II Tahap II WIKA, dari semula 14 Desember pukul 14.00 WIB menjadi 21 Desember pukul 11.00 WIB.",
  "date": "12 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "RUPSU",
   "Sukuk Mudharabah",
   "Wali Amanat"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261212_WIKA_E019_6dd32ee8-376a-4eb7-a973-ce4ec68d17c6-20261212105745.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupsu-sukuk-wika-mundur-ke-21-desember-tambah-gagal-bayar-ke-21",
  "category": "Aksi Korporasi",
  "title": "RUPSU Sukuk WIKA Mundur ke 21 Desember, [Tambah] Gagal Bayar ke-21",
  "deck": "RUPSU pemegang sukuk WIKA diundur dari 14 ke 21 Desember 2026; agenda bertambah dengan kelalaian bagi hasil ke-21 Seri C, selain kelalaian ke-20 dan Dana Sukuk Seri B yang sudah ada.",
  "date": "12 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "sukuk mudharabah",
   "gagal bayar",
   "RUPSU"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261212_WIKA_E019_53ec8ad4-e4d4-4268-a591-de3b2a69aaed-20261212105628.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "danantara-sebut-e-commerce-motor-ekonomi-digital-2030",
  "category": "Teknologi",
  "title": "Danantara Sebut [E-commerce] Motor Ekonomi Digital 2030",
  "deck": "Danantara memproyeksikan ekonomi digital jadi penopang utama perekonomian nasional pada 2030, dengan e-commerce sebagai penyumbang terbesar.",
  "date": "12 Desember 2026",
  "image": "assets/img/danantara-sebut-e-commerce-motor-ekonomi-digital-2030.jpg",
  "imageV": "mxjmqfvj",
  "tags": [],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483259-danantara-bocorkan-sektor-ekonomi-yang-bakal-jadi-motor-utama-ekonomian-nasional"
 },
 {
  "slug": "amran-jadi-wapres-analis-nilai-beri-sentimen-positif",
  "category": "Pasar Modal",
  "title": "Amran Jadi Wapres, Analis Nilai Beri Sentimen [Positif]",
  "deck": "Analis pasar modal menilai terpilihnya Andi Amran Sulaiman sebagai Wapres bisa meredakan ketidakpastian politik dan memicu aksi beli saham murah, meski penguatan IHSG diperkirakan masih terbatas.",
  "date": "12 Desember 2026",
  "image": "assets/img/amran-jadi-wapres-analis-nilai-beri-sentimen-positif.jpg",
  "imageV": "mxjhe19u",
  "tags": [
   "Amran Sulaiman",
   "Wakil Presiden",
   "IHSG",
   "Pasar Saham"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483254-terpilihnya-amran-sulaiman-jadi-wapres-beri-sentimen-positif-ke-pasar-saham"
 },
 {
  "slug": "public-expose-asmi-ekuitas-rp268-1-m-solvabilitas-151",
  "category": "Aksi Korporasi",
  "title": "Public Expose ASMI: [Ekuitas] Rp268,1 M, Solvabilitas 151%",
  "deck": "Public Expose Tahunan ASMI digelar 16 Desember 2026; ekuitas interim per September tercatat Rp268,1 miliar dengan rasio solvabilitas 151,08 persen.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASMI",
   "asuransi",
   "public expose",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_ASMI_E003_0d034780-30f9-4f8c-9b8e-953e015acb99-20261211235658.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nfcx-setor-rp370-juta-ke-idd-saham-naik-ke-6-250-lembar-25-tetap",
  "category": "Aksi Korporasi",
  "title": "NFCX Setor Rp370 Juta ke IDD: [Saham] Naik ke 6.250 Lembar, 25% Tetap",
  "deck": "NFCX menyetor tambahan modal Rp370 juta ke anak usaha IDD, menambah saham dari 2.550 ke 6.250 lembar tanpa mengubah porsi kepemilikan 25%.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NFCX",
   "Inova Duapuluh Duapuluh",
   "penambahan modal",
   "anak usaha"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_NFCX_E019_ff6ebeb5-a43a-47fa-a140-4366d30666e4-20261211234037.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "tebe-public-expose-laba-turun-24-pkkprl-pelabuhan-baru-terbit",
  "category": "Aksi Korporasi",
  "title": "TEBE Public Expose: Laba Turun 24%, [PKKPRL] Pelabuhan Baru Terbit",
  "deck": "Materi Public Expose Tahunan TEBE: laba bersih kuartal III 2026 turun 24% jadi Rp61,98 miliar, izin pelabuhan baru di Muara Jawa terbit 9 Desember 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TEBE",
   "Public Expose",
   "Kinerja Keuangan",
   "Pelabuhan Muara Jawa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_TEBE_E003_2dd21696-cfa0-4f17-a043-092c62b68884-20261211230113.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "gotom-melissa-siska-juminto-jual-1-09-juta-saham-hak-suara-ke-0",
  "category": "Aksi Korporasi",
  "title": "GOTOM: Melissa Siska Juminto [Jual] 1,09 Juta Saham, Hak Suara ke 0%",
  "deck": "Melissa Siska Juminto menjual seluruh 1.087.292 saham GOTOM miliknya pada 11 Desember 2026, hak suara turun dari 1,26% menjadi 0%.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GOTOM",
   "kepemilikan saham",
   "repurchase agreement",
   "hak suara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-11122026-6074-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bank-bjb-dukung-penghargaan-guru-linuhung-jabar-2026",
  "category": "Perbankan",
  "title": "Bank bjb Dukung [Penghargaan] Guru Linuhung Jabar 2026",
  "deck": "Bank bjb turut mendukung Anugerah Guru Linuhung Jawa Barat 2026 di Bandung, sekaligus menyerahkan penghargaan program Tabungan Pelajar bjb KEJAR Istimewa.",
  "date": "11 Desember 2026",
  "image": "assets/img/bank-bjb-dukung-penghargaan-guru-linuhung-jabar-2026.jpg",
  "imageV": "mxj6rwic",
  "tags": [
   "bank bjb",
   "Anugerah Guru Linuhung",
   "Jawa Barat",
   "Tabungan Pelajar"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483240-bank-bjb-dorong-kemajuan-pendidikan-dan-penghargaan-bagi-guru"
 },
 {
  "slug": "tlkm-investigasi-sec-doj-transaksi-fiktif-belum-rampung",
  "category": "Aksi Korporasi",
  "title": "TLKM: Investigasi SEC-DOJ [Transaksi Fiktif] Belum Rampung",
  "deck": "Telkom menjawab permintaan penjelasan BEI bahwa investigasi SEC dan DOJ atas dugaan transaksi fiktif belum bisa diprediksi waktu maupun hasilnya, sambil membentuk direktorat compliance baru.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TLKM",
   "SEC",
   "investigasi",
   "tata kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_TLKM_E023A_5f54d2af-9b0d-49f8-8487-de282ba0babc-20261211215939.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mandiri-mikro-fest-2026-rambah-5-kota-dampingi-300-umkm",
  "category": "UMKM",
  "title": "Mandiri Mikro Fest 2026 Rambah [5 Kota], Dampingi 300 UMKM",
  "deck": "Program pendampingan UMKM dari Bank Mandiri ini menjaring 1.730 pelaku usaha di lima kota dan memilih 300 untuk pelatihan, pemasaran digital, dan akses pembiayaan.",
  "date": "11 Desember 2026",
  "image": "assets/img/mandiri-mikro-fest-2026-rambah-5-kota-dampingi-300-umkm.jpg",
  "imageV": "mxj6rwz9",
  "tags": [
   "UMKM",
   "Mandiri Mikro Fest 2026",
   "Pemasaran Digital UMKM",
   "Kredit Usaha Mikro"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483235-mandiri-mikro-fest-2026-dampingi-umkm-naik-kelas-dan-perluas-pasar-di-5-kota"
 },
 {
  "slug": "okas-direksi-tambah-600-000-saham-hak-suara-ke-0-11",
  "category": "Aksi Korporasi",
  "title": "OKAS: Direksi [Tambah] 600.000 Saham, Hak Suara ke 0,11%",
  "deck": "Direksi OKAS, Ratno Paskalis Hendrawan, menambah 600.000 saham pada 10 Desember 2026 seharga Rp117 per saham, hak suaranya naik dari 0,084% menjadi 0,11%.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OKAS",
   "Ancora Indonesia Resources",
   "laporan kepemilikan saham",
   "direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-11122026-4703-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-salurkan-kur-rp211-triliun-ke-3-98-juta-debitur",
  "category": "UMKM",
  "title": "BRI Salurkan [KUR] Rp211 Triliun ke 3,98 Juta Debitur",
  "deck": "BRI merealisasikan KUR Rp211,07 triliun kepada 3,98 juta debitur UMKM sepanjang Januari-November 2026, setara 93,81 persen dari target tahunan Rp225 triliun.",
  "date": "11 Desember 2026",
  "image": "assets/img/bri-salurkan-kur-rp211-triliun-ke-3-98-juta-debitur.jpg",
  "imageV": "mxj6rxhp",
  "tags": [
   "BRI",
   "KUR",
   "UMKM",
   "ekonomi kerakyatan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483229-bri-salurkan-kur-rp21107-triliun-kepada-398-juta-debitur-di-pelosok-negeri"
 },
 {
  "slug": "kredit-bni-soho-diperpanjang-plafon-jaminan-tender-rp600-m",
  "category": "Aksi Korporasi",
  "title": "Kredit BNI-SOHO [Diperpanjang], Plafon Jaminan Tender Rp600 M",
  "deck": "BNI menyetujui perpanjangan dua fasilitas kredit untuk SOHO, Soho Industri Pharmasi, dan Parit Padang Global, dengan plafon jaminan tender hingga Rp600 miliar.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SOHO",
   "kredit bank",
   "BNI",
   "transaksi material"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_SOHO_E019_80f5c082-14f6-43e5-8508-0175b23d15dc-20261211211626.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "medc-teken-fasilitas-pinjaman-dbs-us-300-juta-tenor-5-tahun",
  "category": "Aksi Korporasi",
  "title": "MEDC Teken Fasilitas Pinjaman DBS US$300 Juta, [Tenor] 5 Tahun",
  "deck": "Medco Energi menandatangani perjanjian fasilitas perbankan dengan Bank DBS Indonesia senilai maksimum US$300 juta pada 9 Desember 2026, bertenor lima tahun.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEDC",
   "Medco Energi",
   "pinjaman bank",
   "DBS Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_MEDC_E019_c9cac683-8c45-490b-a597-ee98bd82ea24-20261211203837.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ekonomi-ri-tumbuh-5-47-persen-di-kuartal-iii-2026",
  "category": "Makroekonomi",
  "title": "Ekonomi RI Tumbuh [5,47] Persen di Kuartal III 2026",
  "deck": "Mendag Budi Santoso mengajak investor asing berdagang dan berinvestasi di Indonesia, sembari memaparkan pertumbuhan ekonomi 5,47 persen dan surplus dagang yang kembali pulih sejak Juli 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/ekonomi-ri-tumbuh-5-47-persen-di-kuartal-iii-2026.jpg",
  "imageV": "mxj1cwr7",
  "tags": [
   "Perdagangan",
   "Investasi",
   "Pertumbuhan Ekonomi",
   "KADIN"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/di-pertemuan-kadin-mendag-busan-ajak-dunia-berdagang-dengan-indonesia",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "public-expose-wsbp-ekuitas-negatif-rp2-37-triliun-per-september",
  "category": "Aksi Korporasi",
  "title": "Public Expose WSBP: [Ekuitas Negatif] Rp2,37 Triliun per September",
  "deck": "Materi public expose WSBP menunjukkan defisiensi modal melebar ke Rp2,37 triliun pada September 2026, sementara pendapatan turun 7,7 persen dari tahun sebelumnya.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WSBP",
   "Waskita Beton Precast",
   "Public Expose",
   "Ekuitas Negatif"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_WSBP_E003_b125f4cc-f7d4-4a47-9d62-1d6ad3b5de09-20261211202626.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "nsss-samuel-sekuritas-jual-564-5-juta-saham-hak-suara-ke-41-56",
  "category": "Aksi Korporasi",
  "title": "NSSS: Samuel Sekuritas Beli 162,94 Juta Saham, Hak Suara ke 42,25%",
  "deck": "Samuel Sekuritas Indonesia, direksi NSSS, membeli 162,94 juta saham pada 14 Desember 2026 seharga Rp630 per lembar untuk ditempatkan sebagai jaminan repo, menaikkan hak suaranya dari 41,56% menjadi 42,25%.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NSSS",
   "laporan kepemilikan",
   "repo",
   "Samuel Sekuritas Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-11122026-5743-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sini-deli-indonesia-raya-tambah-754-000-saham-suara-7-78",
  "category": "Aksi Korporasi",
  "title": "SINI: Deli Indonesia Raya [Tambah] 754.000 Saham, Suara 7,78%",
  "deck": "PT Deli Indonesia Raya menambah 754.000 saham SINI pada 9-11 Desember 2026, menaikkan hak suaranya dari 7,72% menjadi 7,78%.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SINI",
   "Singaraja Putra",
   "kepemilikan saham",
   "hak suara"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_KSEI/LK-11122026-2272-00.pdf-0.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bank-bjb-raih-penghargaan-kontribusi-dividen-daerah",
  "category": "Perbankan",
  "title": "Bank BJB Raih [Penghargaan] Kontribusi Dividen Daerah",
  "deck": "Bank BJB menerima penghargaan Excellence in Regional Dividend Contribution di STAR CF 2026 atas kontribusinya memperkuat pendapatan daerah.",
  "date": "11 Desember 2026",
  "image": "assets/img/bank-bjb-raih-penghargaan-kontribusi-dividen-daerah.jpg",
  "imageV": "mxj1cx65",
  "tags": [
   "Bank BJB",
   "STAR CF 2026",
   "dividen daerah",
   "bank pembangunan daerah"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483204-perkuat-kontribusi-terhadap-pendapatan-daerah-bank-bjb-raih-apresiasi-star-cf"
 },
 {
  "slug": "public-expose-asjt-2026-rugi-rp3-93-miliar-per-oktober",
  "category": "Aksi Korporasi",
  "title": "Public Expose ASJT 2026: [Rugi] Rp3,93 Miliar per Oktober",
  "deck": "Materi Public Expose ASJT per Oktober 2026 menunjukkan laba sebelum pajak berbalik jadi rugi Rp3,93 miliar, turun 155,13% dari untung Rp7,13 miliar setahun sebelumnya.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASJT",
   "Public Expose",
   "Asuransi Jasa Tania",
   "Kinerja Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_ASJT_E003_bcc2a3f4-d7f0-448f-aab5-4dd1dce3067c-20261211192533.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sanf-pefindo-pertahankan-rating-perusahaan-dan-obligasi-idaa",
  "category": "Aksi Korporasi",
  "title": "SANF: PEFINDO Pertahankan Rating Perusahaan dan Obligasi [idAA+]",
  "deck": "PEFINDO menegaskan peringkat idAA+ outlook stabil untuk SANF dan enam seri obligasinya, berlaku 9 Desember 2026 hingga 1 Desember 2027, tanpa perubahan dari tahun lalu.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SANF",
   "PEFINDO",
   "peringkat obligasi",
   "multifinance"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_SANF_E030_46f18da9-f2a6-407a-806a-e1861e643133-20261211190947.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "go-private-hits-ojk-diminta-tetapkan-pemegang-saham-putusan-17-des",
  "category": "Aksi Korporasi",
  "title": "[Go Private] HITS: OJK Diminta Tetapkan Pemegang Saham, Putusan 17 Des",
  "deck": "Perseroan mengajukan permohonan penetapan jumlah pemegang saham ke OJK pada 10 Desember 2026, salah satu syarat go private dan delisting, dengan keputusan OJK ditargetkan terbit 17 Desember 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HITS",
   "go private",
   "delisting",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_HITS_E003_932d863d-e353-4971-9989-1c89d3106bf5-20261211185459.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cbdk-klarifikasi-kebakaran-pik2-bukan-area-operasional",
  "category": "Aksi Korporasi",
  "title": "CBDK Klarifikasi Kebakaran PIK2: [Bukan Area Operasional]",
  "deck": "CBDK menegaskan ke Bursa Efek Indonesia bahwa kebakaran dekat kawasan PIK2 pada 9 Desember 2026 bukan di area operasionalnya, berjarak sekitar 318 meter dan tidak berdampak material.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBDK",
   "kebakaran",
   "PIK2",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_CBDK_E023A_990fa4be-db98-4b67-8bda-a4ed0d1ff129-20261211181126.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "laporan-keuangan-revisi-asli-q3-2026-laba-bersih-rp5-8-m-revisi",
  "category": "Aksi Korporasi",
  "title": "Laporan Keuangan Revisi ASLI Q3 2026: Laba Bersih Rp5,8 M [Revisi]",
  "deck": "ASLI merilis revisi laporan keuangan kuartal III 2026, laba bersih Rp5,8 miliar setelah rugi Rp27 miliar tahun lalu, tapi tagihan belum tertagih melonjak 15 kali lipat.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASLI",
   "laporan keuangan",
   "restatement",
   "pemegang saham pengendali"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-f85e5474-6d23-40b7-a0e8-00eb679c2c9b-1/FinancialStatement-2026-III-ASLI.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kkp-targetkan-5-000-kampung-nelayan-hingga-2029",
  "category": "UMKM",
  "title": "KKP Targetkan [5.000] Kampung Nelayan hingga 2029",
  "deck": "KKP menggandeng Aspeksindo mengejar target 5.000 Kampung Nelayan Merah Putih pada 2029, dengan 1.269 titik dan 1.500 lokasi budidaya ditargetkan rampung akhir Desember 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/kkp-targetkan-5-000-kampung-nelayan-hingga-2029.jpg",
  "imageV": "mxivqd0i",
  "tags": [
   "KKP",
   "Kampung Nelayan Merah Putih",
   "Aspeksindo",
   "Perikanan"
  ],
  "kreditFoto": "Kementerian Kelautan dan Perikanan",
  "sourceUrl": "https://kkp.go.id/news/news-detail/kkp-gandeng-aspeksindo-percepat-pembangunan-5000-kampung-nelayan-merah-putih-LJ6W.html",
  "sourceLabel": "Kementerian Kelautan dan Perikanan"
 },
 {
  "slug": "indonesia-bawa-agenda-investasi-dan-energi-ke-g20-miami",
  "category": "Global",
  "title": "Indonesia Bawa Agenda [Investasi] dan Energi ke G20 Miami",
  "deck": "Menko Airlangga mendampingi Presiden Prabowo Subianto ke KTT G20 Miami pada 14-15 Desember 2026, membawa agenda investasi, energi, dan dagang sebelum deklarasi pemimpin diadopsi.",
  "date": "11 Desember 2026",
  "image": "assets/img/pasar-modal.jpg",
  "tags": [
   "G20 Miami",
   "Airlangga Hartarto",
   "Prabowo Subianto",
   "Diplomasi Ekonomi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7302/jelang-ktt-g20-miami-menko-airlangga-dampingi-presiden-prabowo-perkuat-agenda-ekonomi-global-indonesia",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pijak-bumi-sandal-daur-ulang-juara-desain-indonesia-2026",
  "category": "UMKM",
  "title": "[Pijak] Bumi, Sandal Daur Ulang, Juara Desain Indonesia 2026",
  "deck": "Kemendag menobatkan sandal ramah lingkungan Pijak Bumi sebagai Design of the Year 2026, sekaligus mengarahkan produk desain lokal menembus pasar Uni Eropa lewat I-EU CEPA.",
  "date": "11 Desember 2026",
  "image": "assets/img/pijak-bumi-sandal-daur-ulang-juara-desain-indonesia-2026.jpg",
  "imageV": "mxivqm91",
  "tags": [
   "GDI 2026",
   "Ekspor UMKM",
   "I-EU CEPA",
   "Kemendag"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/pemerintah-terus-perkuat-daya-saing-produk-melalui-desain-berkualitas",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "pani-kebakaran-dekat-pik2-bukan-wilayah-operasional-klarifikasi",
  "category": "Aksi Korporasi",
  "title": "PANI: Kebakaran Dekat PIK2 Bukan Wilayah Operasional [Klarifikasi]",
  "deck": "PANI menegaskan lokasi kebakaran 9 Desember dekat PIK2 bukan bagian kawasan pengembangan atau bisnisnya, dan tidak ada dampak material.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PANI",
   "kebakaran",
   "PIK2",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_PANI_E023A_d0cab123-431a-47dd-9722-9721a726fedb-20261211172207.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "almi-ke-bursa-utang-ke-maspion-us-20-19-juta-rasio-lancar-0-37x",
  "category": "Aksi Korporasi",
  "title": "ALMI ke Bursa: [Utang] ke Maspion US$20,19 Juta, Rasio Lancar 0,37x",
  "deck": "ALMI mengaku utang ke Maspion US$20,19 juta tanpa jangka waktu, rasio lancar cuma 0,37 kali, dan belum ada aksi korporasi dalam tiga bulan ke depan.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ALMI",
   "suspensi",
   "Maspion",
   "likuiditas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_ALMI_E023A_2b5061ae-c773-4ffe-846b-48d963c98990-20261211171250.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "umkm-subang-sulap-limbah-kelapa-jadi-produk-ekspor",
  "category": "UMKM",
  "title": "UMKM Subang Sulap Limbah Kelapa Jadi Produk [Ekspor]",
  "deck": "Dakey House, UMKM binaan Rumah BUMN BRI di Subang, mengolah sabut dan tempurung kelapa menjadi produk ramah lingkungan yang menembus pasar Singapura dan Malaysia.",
  "date": "11 Desember 2026",
  "image": "assets/img/umkm-subang-sulap-limbah-kelapa-jadi-produk-ekspor.jpg",
  "imageV": "mxivqmmx",
  "tags": [
   "UMKM",
   "ekspor",
   "limbah kelapa",
   "Rumah BUMN BRI"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483180-limbah-kelapa-disulap-jadi-produk-ekspor-umkm-subang-ini-tembus-pasar-global"
 },
 {
  "slug": "akta-perdamaian-hrme-10-desember-perkara-gugatan-batam-selesai",
  "category": "Aksi Korporasi",
  "title": "Akta Perdamaian HRME 10 Desember: [Perkara] Gugatan Batam Selesai",
  "deck": "Pengadilan Negeri Batam menerbitkan Akta Perdamaian 10 Desember 2026, mengakhiri gugatan terkait pengalihan hak tagih Bank Mandiri ke PT Euro Tanada dengan jaminan dua sertifikat HGB di Menteng.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HRME",
   "Akta Perdamaian",
   "Pengadilan Negeri Batam",
   "gugatan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_HRME_E019_93a23de5-7e67-4cb3-bf30-0a982790ce7c-20261211171220.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-psab-akuisisi-jrbm-rampung-kepemilikan-99-99",
  "category": "Aksi Korporasi",
  "title": "Public Expose PSAB: [Akuisisi] JRBM Rampung, Kepemilikan 99,99%",
  "deck": "PSAB merampungkan akuisisi sisa saham minoritas JRBM dari PT Lebong Tandai, menaikkan kepemilikan J Resources Nusantara jadi 99,99%, dengan estimasi utang turun jadi US$102 juta akhir 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PSAB",
   "Public Expose",
   "Akuisisi JRBM",
   "Utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_PSAB_E003_72062dda-8f19-4571-882f-9c4c4f9b9561-20261211170939.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-zp-disesuaikan-imbas-dividen-nckl-rp29-35-efektif-21-des",
  "category": "Aksi Korporasi",
  "title": "Waran ZP [Disesuaikan] Imbas Dividen NCKL Rp29,35, Efektif 21 Des",
  "deck": "Maybank Sekuritas menyesuaikan harga pelaksanaan dan rasio konversi waran NCKLZPCG7A dan NCKLZPCN7A imbas dividen interim NCKL Rp29,35, efektif 21 Desember 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "NCKL",
   "waran terstruktur",
   "dividen interim"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_ZP_E019_c16e8816-edc7-4c6f-ae12-5b995b34ce66-20261211170715.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "buyback-aces-rp200-miliar-berlangsung-14-des-12-maret-2027",
  "category": "Aksi Korporasi",
  "title": "Buyback ACES Rp200 Miliar, [Berlangsung] 14 Des-12 Maret 2027",
  "deck": "ACES merencanakan buyback saham senilai maksimal Rp200 miliar atau hingga 514 juta lembar (3 persen modal), berlangsung 14 Desember 2026 sampai 12 Maret 2027.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ACES",
   "buyback",
   "pasar modal",
   "Aspirasi Hidup Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_ACES_E006_9d20ec4f-5175-4120-a79a-e1d585e155ad-20261211164617.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "byan-ganti-direktur-utama-ary-bastari-gantikan-low-tuck-kwong",
  "category": "Aksi Korporasi",
  "title": "BYAN Ganti Direktur Utama: [Ary Bastari] Gantikan Low Tuck Kwong",
  "deck": "RUPSLB BYAN 23 November 2026 merombak hampir seluruh direksi dan komisaris, Ary Bastari jadi Direktur Utama baru menggantikan pendiri Dato' Dr. Low Tuck Kwong.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BYAN",
   "Bayan Resources",
   "Perubahan Direksi",
   "RUPSLB"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_BYAN_E036_2d2b6128-a2df-43c0-a6e1-fb6eb2b78aa9-20261211164331.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jatuh-tempo-obligasi-oppm-12-desember-delisting-rp970-miliar",
  "category": "Aksi Korporasi",
  "title": "Pelunasan Obligasi OPPM 14 Desember: [Pokok] Rp970 Miliar Lunas",
  "deck": "OPPM melunasi pokok empat seri obligasi dan sukuk senilai sekitar Rp970 miliar plus US$5,7 juta via KSEI pada 14 Desember 2026, sehari sebelum efek ini resmi delisting dari BEI.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "OPPM",
   "obligasi",
   "pelunasan utang",
   "delisting"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_OPPM_B012_8df2f348-7f44-47bb-925c-1063c0da6d24-20261211163751.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jatuh-tempo-obligasi-smii-rp600-miliar-delisting-bei-14-desember",
  "category": "Aksi Korporasi",
  "title": "Jatuh Tempo Obligasi SMII Rp600 Miliar: [Delisting] BEI 14 Desember",
  "deck": "Obligasi Berkelanjutan III Sarana Multi Infrastruktur Tahap IV 2023 Seri B senilai Rp600 miliar jatuh tempo 14 Desember 2026 dan berhenti diperdagangkan di BEI.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMII",
   "obligasi",
   "jatuh tempo",
   "delisting"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_SMII_B012_8d68252d-6ebc-4c10-97cb-89039b15665b-20261211163740.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "humi-ekspansi-armada-target-61-kapal-di-2026-naik-15-1",
  "category": "Aksi Korporasi",
  "title": "HUMI [Ekspansi] Armada: Target 61 Kapal di 2026, Naik 15,1%",
  "deck": "HUMI menambah kapal Sinar Agra lewat MATRANS, menargetkan 61 unit armada pada akhir 2026, naik 15,1% dari 53 unit pada 2025.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HUMI",
   "ekspansi armada",
   "oil and chemical tanker",
   "Humpuss Maritim"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_HUMI_E019_756759df-6fdf-4e57-ab4a-10a684d35b57-20261211154940.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-pnlf-17-desember-laba-bersih-naik-4-63-ke-q3-2026",
  "category": "Aksi Korporasi",
  "title": "Public Expose PNLF 17 Desember: [Laba Bersih] Naik 4,63% ke Q3 2026",
  "deck": "Panin Financial memaparkan kinerja Januari-September 2026 dalam Public Expose 17 Desember 2026: aset turun 1,67% tapi laba bersih naik 4,63% menjadi Rp2,68 triliun.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PNLF",
   "Panin Financial",
   "Public Expose",
   "Laporan Keuangan Q3 2026"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_PNLF_E003_62104fb0-c2fa-4547-b135-d5e237637fda-20261211154936.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-miti-16-des-laba-bersih-turun-98-jadi-rp0-18-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose MITI 16 Des: [Laba Bersih] Turun 98% Jadi Rp0,18 Miliar",
  "deck": "Laba bersih Mitra Investindo turun 98% jadi Rp0,18 miliar pada kuartal III 2026, materi public expose tahunan dipaparkan 16 Desember.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MITI",
   "Mitra Investindo",
   "Public Expose",
   "Proyek Silika"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_MITI_E003_33d35737-2e54-4133-86bf-cad11b15688f-20261211154901.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-bold-9-des-ditolak-perpanjangan-pokok-obligasi-ii",
  "category": "Aksi Korporasi",
  "title": "RUPO BOLD 9 Des: [Ditolak] Perpanjangan Pokok Obligasi II",
  "deck": "Pemegang Obligasi II BUMA Tahun 2024 menolak usulan perpanjangan jatuh tempo pokok dan penurunan bunga, hanya menyetujui pengesampingan rasio utang untuk tahun buku 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "Obligasi",
   "RUPO",
   "BUMA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_BOLD_E019_7aa80064-3782-4f89-b4e0-eba84d39928e-20261211154254.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "imfi-siapkan-rp2-18-triliun-pelunasan-obligasi-jatuh-tempo-4-maret-2027",
  "category": "Aksi Korporasi",
  "title": "IMFI Siapkan Rp2,18 Triliun, [Pelunasan] Obligasi Jatuh Tempo 4 Maret 2027",
  "deck": "Perseroan menyatakan sudah menyiapkan dana Rp2,18 triliun untuk melunasi pokok dan bunga ke-4 Obligasi Berkelanjutan VI Seri A yang jatuh tempo 4 Maret 2027.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IMFI",
   "Indomobil Finance",
   "obligasi",
   "pelunasan utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_IMFI_E019_4ee9cfef-e610-4639-a5a8-c05fd5215105-20261211154240.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "port-jawab-bursa-soal-volatilitas-saham-tak-ada-informasi-material",
  "category": "Aksi Korporasi",
  "title": "PORT Jawab Bursa soal Volatilitas Saham: [Tak Ada] Informasi Material",
  "deck": "Menjawab surat BEI No. S-15096/BEI.PP2/12-2026, PT Nusantara Pelabuhan Handal menyatakan tidak ada fakta material, rencana aksi korporasi, maupun rencana pemegang saham utama yang bisa menjelaskan gejolak harga sahamnya.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PORT",
   "Bursa Efek Indonesia",
   "volatilitas saham",
   "keterbukaan informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_PORT_E023A_627eea9a-07f9-43e3-b3f3-18d9f82e5a8b-20261211150946.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "iwan-bule-pelaporan-dirut-phe-keputusan-kolektif",
  "category": "BUMN",
  "title": "Iwan Bule: Pelaporan Dirut PHE [Keputusan] Kolektif",
  "deck": "Komisaris Utama Pertamina menegaskan pelaporan Dirut PHE ke Polda Metro Jaya adalah keputusan bersama Dewan Komisaris, bukan inisiatif pribadi.",
  "date": "11 Desember 2026",
  "image": "assets/img/iwan-bule-pelaporan-dirut-phe-keputusan-kolektif.jpg",
  "imageV": "mxiqtm4w",
  "tags": [],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483151-tanggapi-soal-pelaporan-dirut-phe-komut-iwan-bule-itu-keputusan-kolektif"
 },
 {
  "slug": "inci-umumkan-dematerialisasi-saham-warkat-tenggat-5-mei-2030",
  "category": "Aksi Korporasi",
  "title": "INCI Umumkan [Dematerialisasi] Saham Warkat, Tenggat 5 Mei 2030",
  "deck": "Intanwijaya (INCI) meminta pemegang saham berbentuk warkat menukar sertifikat fisiknya menjadi saham tanpa warkat sebelum 5 Mei 2030, sesuai POJK No. 9/2025.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INCI",
   "dematerialisasi saham",
   "POJK 9/2025",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_INCI_E019_b464a14d-6c8a-4a2d-a649-d0db75c7572c-20261211143502.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "taspen-integrasikan-simgaji-dengan-sipd-ri",
  "category": "BUMN",
  "title": "TASPEN [Integrasikan] SIMGAJI dengan SIPD-RI",
  "deck": "TASPEN menyambungkan aplikasi gaji ASN, SIMGAJI Web, dengan sistem keuangan daerah SIPD-RI milik Kemendagri untuk mempercepat rekonsiliasi gaji dan iuran pegawai negeri.",
  "date": "11 Desember 2026",
  "image": "assets/img/taspen-integrasikan-simgaji-dengan-sipd-ri.jpg",
  "imageV": "mxiqtml7",
  "tags": [
   "TASPEN",
   "SIMGAJI",
   "SIPD-RI",
   "ASN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483142-dorong-akurasi-data-gaji-asn-taspen-integrasikan-simgaji-web-dengan-sipd-ri"
 },
 {
  "slug": "iiff-bayar-imbal-hasil-surat-berharga-perpetual-30-des-2026",
  "category": "Aksi Korporasi",
  "title": "IIFF Bayar Imbal Hasil [Surat Berharga Perpetual] 30 Des 2026",
  "deck": "Pemegang saham IIFF menyetujui pembayaran pertama imbal bagi hasil surat berharga perpetual tahap I 2026, dicairkan 30 Desember 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IIFF",
   "surat berharga perpetual",
   "Indonesia Infrastructure Finance",
   "obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_IIFF_E019_4f70a20d-f680-47f9-b3bb-b725045850d1-20261211142609.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-rupsi-doid-10-des-covenant-diwaive-reprofiling-tenor-gagal",
  "category": "Aksi Korporasi",
  "title": "RUPO-RUPSI DOID 10 Des: Covenant Diwaive, [Reprofiling] Tenor Gagal",
  "deck": "Pengesampingan rasio keuangan disetujui untuk empat instrumen utang BUMA, tapi usulan perpanjangan tenor dan perubahan bunga obligasi serta sukuk tidak lolos.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOID",
   "obligasi",
   "restrukturisasi utang",
   "BUMA"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_DOID_E019_e964edc3-9982-48f7-adec-421ce2c0dead-20261211142413.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "trgu-jawab-permintaan-bursa-tak-ada-fakta-material-baru",
  "category": "Aksi Korporasi",
  "title": "TRGU Jawab Permintaan Bursa: [Tak Ada] Fakta Material Baru",
  "deck": "Merespons surat BEI soal volatilitas sahamnya, TRGU menyatakan tidak ada fakta material yang disembunyikan dan pemegang saham utama belum berencana mengubah kepemilikannya.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRGU",
   "Volatilitas Saham",
   "BEI",
   "Cerestar Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_TRGU_E023A_8c0f4c50-f263-4173-aba7-0b607e877af6-20261211142216.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-pnin-17-desember-laba-induk-naik-27-71",
  "category": "Aksi Korporasi",
  "title": "Public Expose PNIN 17 Desember: [Laba] Induk Naik 27,71%",
  "deck": "Paninvest (PNIN) gelar public expose tahunan 17 Desember 2026; laba induk naik 27,71% jadi Rp805,64 miliar, meski pendapatan turun 4,55%.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PNIN",
   "Paninvest",
   "Public Expose",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_PNIN_E003_aa1f28e0-9689-4e07-a755-6c47c95feeb2-20261211141749.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-cani-rugi-neto-susut-68-ekuitas-minus-us-34-juta",
  "category": "Aksi Korporasi",
  "title": "Public Expose CANI: [Rugi Neto] Susut 68%, Ekuitas Minus US$34 Juta",
  "deck": "Materi public expose CANI tahun buku 2025 menunjukkan rugi neto susut jadi US$724.004, namun ekuitas perseroan tetap negatif US$34,25 juta dan pendapatan turun hampir 30 persen.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CANI",
   "Public Expose",
   "rugi neto",
   "ekuitas negatif"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_CANI_E003_20dbfb89-dc18-488d-996f-0ccb74d8ccc1-20261211140152.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-bold-9-des-perpanjangan-bunga-obligasi-i-ditolak",
  "category": "Aksi Korporasi",
  "title": "RUPO BOLD 9 Des: Perpanjangan & Bunga Obligasi I [Ditolak]",
  "deck": "RUPO Obligasi I BUMA menolak perpanjangan pokok dan penurunan bunga, hanya meloloskan pelonggaran rasio keuangan untuk tahun buku 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BOLD",
   "RUPO",
   "obligasi",
   "restrukturisasi utang"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_BOLD_E019_ad8ed123-67e3-4137-b92f-88f9852c9f6f-20261211135321.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "program-lansia-pnm-raih-anugerah-csr-2026",
  "category": "BUMN",
  "title": "Program Lansia PNM Raih [Anugerah] CSR 2026",
  "deck": "PNM Lansiapreneur, program budidaya ayam petelur dan ikan nila untuk lansia di panti wreda, meraih penghargaan IDX Channel Anugerah CSR 2026 kategori Social Development Initiatives.",
  "date": "11 Desember 2026",
  "image": "assets/img/program-lansia-pnm-raih-anugerah-csr-2026.jpg",
  "imageV": "mxiqtmzs",
  "tags": [
   "PNM",
   "Lansiapreneur",
   "CSR",
   "lansia"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483135-pnm-lansiapreneur-raih-anugerah-csr-2026-dorong-lansia-tetap-produktif"
 },
 {
  "slug": "buyback-scpi-rp100-000-saham-fpks-dibuka-14-desember",
  "category": "Aksi Korporasi",
  "title": "Buyback SCPI Rp100.000: [Premium] 3x Harga Pasar, FPKS 14 Desember",
  "deck": "Dokumen resmi SCPI mengungkap harga buyback Rp100.000 per saham tiga kali lipat rata-rata harga pasar 90 hari terakhir, sementara pengajuan FPKS tetap dibuka 14 Desember 2026 - 12 Januari 2027.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SCPI",
   "buyback",
   "go private",
   "delisting"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_SCPI_E019_6e45032a-5572-4503-9f86-5702a027ce58-20261211130221.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bank-bjb-raih-penghargaan-jawa-pos-innovation-award",
  "category": "Perbankan",
  "title": "bank bjb Raih [Penghargaan] Jawa Pos Innovation Award",
  "deck": "bank bjb meraih penghargaan Inovasi Pembiayaan Cerdas Sektor Publik di ajang 77th Jawa Pos Innovation Award atas pengembangan layanan pembiayaan untuk pemerintah daerah.",
  "date": "11 Desember 2026",
  "image": "assets/img/bank-bjb-raih-penghargaan-jawa-pos-innovation-award.jpg",
  "imageV": "mxiqtnkl",
  "tags": [
   "bank bjb",
   "Jawa Pos",
   "perbankan",
   "pembiayaan sektor publik"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483132-bank-bjb-raih-77th-jawa-pos-innovation-award-melalui-inovasi-pembiayaan-cerdas-sektor-publik"
 },
 {
  "slug": "cbre-public-expose-ekuitas-negatif-pmhmetd-tertunda-ke-2027",
  "category": "Aksi Korporasi",
  "title": "CBRE Public Expose: Ekuitas Negatif, PMHMETD [Tertunda] ke 2027",
  "deck": "Ekuitas CBRE berbalik negatif Rp144,86 miliar akibat rugi Rp191,77 miliar, sementara rencana rights issue PMHMETD I gagal efektif dua kali dan menunggu RUPSLB ketiga 16 Desember 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBRE",
   "Public Expose",
   "PMHMETD I",
   "Ekuitas Negatif"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_CBRE_E003_a6146174-ba34-4cbe-8619-423de2523990-20261211124846.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "niro-kri-afirmasi-rating-bbb-mtn-rp750-m-jatuh-tempo-21-des",
  "category": "Aksi Korporasi",
  "title": "NIRO: KRI Afirmasi Rating [BBB+], MTN Rp750 M Jatuh Tempo 21 Des",
  "deck": "KRI mengafirmasi peringkat NIRO di level BBB+ dengan outlook stabil, sembari menyoroti rasio utang yang naik dan MTN Rp750 miliar yang jatuh tempo 21 Desember 2026.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NIRO",
   "Pemeringkatan Efek",
   "MTN",
   "Refinancing"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_NIRO_E019_86a020e2-bcf5-45f9-be14-020b29e76467-20261211113108.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mrat-jawab-bei-soal-volatilitas-saham-nihil-info-material",
  "category": "Aksi Korporasi",
  "title": "MRAT Jawab BEI soal Volatilitas Saham: [Nihil] Info Material",
  "deck": "BEI minta MRAT jelaskan volatilitas transaksi sahamnya; perseroan menjawab tak ada info material tersembunyi maupun rencana aksi korporasi.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MRAT",
   "Mustika Ratu",
   "BEI",
   "Volatilitas Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_MRAT_E023A_368ae708-30b6-46d8-afdd-2499cf741a53-20261211103304.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cpin-dematerialisasi-saham-lapor-sks-ke-bae-hingga-2030",
  "category": "Aksi Korporasi",
  "title": "CPIN [Dematerialisasi] Saham: Lapor SKS ke BAE hingga 2030",
  "deck": "Pemegang saham CPIN yang masih memegang sertifikat fisik (SKS) harus mengonversinya lewat BAE sebelum 6 Mei 2030, atau sahamnya berisiko masuk kategori aset tak diklaim.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CPIN",
   "dematerialisasi saham",
   "POJK 9/2025",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_CPIN_E019_487e0b89-8c55-4932-bcf7-f3fbee745423-20261211100221.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "volatilitas-saham-ekad-tak-ada-info-material-baru",
  "category": "Aksi Korporasi",
  "title": "Volatilitas Saham EKAD: [Tak Ada] Info Material Baru",
  "deck": "Ekadharma International (EKAD) menjawab surat Bursa 9 Desember 2026 soal volatilitas transaksi sahamnya: tidak ada informasi material atau rencana aksi korporasi yang disembunyikan.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "EKAD",
   "Ekadharma International",
   "Bursa Efek Indonesia",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_EKAD_E023A_399f73d2-a678-48a9-be20-c9284fa26465-20261211100120.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "humi-beli-kapal-tanker-rp131-4-miliar-ekspansi-armada-matrans",
  "category": "Aksi Korporasi",
  "title": "HUMI Beli Kapal Tanker Rp131,4 Miliar: [Ekspansi] Armada MATRANS",
  "deck": "HUMI lewat anak usaha MATRANS membeli satu kapal Oil/Chemical Tanker senilai Rp131,39 miliar dari PT Samudera Shipping Indonesia, dibiayai pinjaman bank dan kas internal.",
  "date": "11 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HUMI",
   "Humpuss Maritim",
   "Pembelian Kapal",
   "MATRANS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261211_HUMI_E019_933abf96-d2ab-43ac-93a0-9ed3b17aa5d2-20261211064449.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bi-siapkan-dua-fokus-kebijakan-pembayaran-2027",
  "category": "Moneter",
  "title": "BI Siapkan Dua Fokus Kebijakan Pembayaran [2027]",
  "deck": "BI menetapkan akselerasi ekosistem digital dan penguatan manajemen risiko sebagai fokus kebijakan sistem pembayaran 2027, di tengah lonjakan transaksi digital.",
  "date": "11 Desember 2026",
  "image": "assets/img/bi-siapkan-dua-fokus-kebijakan-pembayaran-2027.jpg",
  "imageV": "mxi7aybo",
  "tags": [
   "Bank Indonesia",
   "sistem pembayaran",
   "digital",
   "keamanan siber"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483084-bank-indonesia-siapkan-dua-fokus-kebijakan-sistem-pembayaran-2027"
 },
 {
  "slug": "brrc-jawab-bursa-akui-salah-saji-lk-piutang-gfl-mundur-ke-2027",
  "category": "Aksi Korporasi",
  "title": "BRRC Jawab Bursa: [Akui] Salah Saji LK, Piutang GFL Mundur ke 2027",
  "deck": "BRRC mengakui kesalahan penyajian uang muka dan piutang usaha, memperpanjang tenggat piutang GFL ke 31 Maret 2027, dan menyambut rencana site visit BEI.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BRRC",
   "laporan keuangan",
   "piutang usaha",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_BRRC_E023A_df045ccf-1807-4030-9653-467f89500b69-20261210235706.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "futr-ajukan-penambahan-kbli-holding-energi-rupslb-14-desember",
  "category": "Aksi Korporasi",
  "title": "FUTR Ajukan Penambahan KBLI Holding Energi, [RUPSLB] 14 Desember",
  "deck": "FUTR merevisi studi kelayakan rencana penambahan KBLI Aktivitas Perusahaan Induk dan Administrasi Kantor setelah diminta OJK; RUPSLB 14 Desember 2026 akan memutuskan persetujuannya.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FUTR",
   "RUPSLB",
   "KBLI",
   "energi hijau"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_FUTR_E019_b2571c2a-1f73-44a6-a728-1c71ec83dbf9-20261210235117.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "soul-laporan-keuangan-auditan-2025-molor-ke-akhir-desember",
  "category": "Aksi Korporasi",
  "title": "SOUL: Laporan Keuangan Auditan 2025 [Molor] ke Akhir Desember",
  "deck": "Menjawab permintaan Bursa, Mitra Tirta Buwana (SOUL) mengakui LK Auditan 2025 yang dijanjikan rampung 14 Agustus 2026 belum terbit, kini mundur ke akhir Desember karena status tanah pabrik belum bersertifikat HGB.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SOUL",
   "Mitra Tirta Buwana",
   "laporan keuangan auditan",
   "going concern"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_SOUL_E023A_d5dece84-63f0-430d-a0ed-39b9d23101c6-20261210234555.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pnm-jangkau-1-7-juta-nasabah-lewat-bunga-8-persen",
  "category": "UMKM",
  "title": "PNM Jangkau [1,7 Juta] Nasabah Lewat Bunga 8 Persen",
  "deck": "PNM merealisasikan target penyaluran KPPS 8 persen pada 2026, dengan 1,7 juta nasabah perempuan prasejahtera kini menikmati bunga pembiayaan yang lebih ringan untuk usaha mereka.",
  "date": "10 Desember 2026",
  "image": "assets/img/pnm-jangkau-1-7-juta-nasabah-lewat-bunga-8-persen.jpg",
  "imageV": "mxhulm47",
  "tags": [
   "PNM",
   "KPPS",
   "UMKM",
   "perempuan prasejahtera"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483076-pnm-lebarkan-akses-pembiayaan-tembus-17-juta-nasabah-penerima-kpps-8-persen"
 },
 {
  "slug": "rights-issue-giaa-dilusi-maks-37-92-efektif-ojk-11-des",
  "category": "Aksi Korporasi",
  "title": "Rights Issue GIAA: [Dilusi] Maks 37,92%, Efektif OJK 11 Des",
  "deck": "Materi public expose GIAA memuat pembaruan rights issue hingga 248,71 miliar saham baru dengan dilusi maksimal 37,92%, serta kinerja 9M 2026 di mana rugi bersih menyusut 3%.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GIAA",
   "Garuda Indonesia",
   "rights issue",
   "GMF AeroAsia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_GIAA_E003_8aa04bbc-19f0-40c9-80fb-3644e25c7326-20261210233913.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "shareholder-loan-adhi-ke-adcp-rp173-m-bunga-7-31",
  "category": "Aksi Korporasi",
  "title": "Shareholder Loan ADHI ke ADCP Rp173 M: [Bunga] 7,31%",
  "deck": "ADHI menyalurkan pinjaman pemegang saham hingga Rp173 miliar ke ADCP berbunga 7,31% per tahun untuk membiayai refund konsumen dan penyelesaian proyek LRT City.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADCP",
   "ADHI",
   "transaksi afiliasi",
   "shareholder loan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_ADCP_E019_3ac4d7db-1834-4303-9902-9a4ce975177f-20261210232913.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-buva-rp199-26-miliar-suntik-modal-ke-bbp",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi BUVA Rp199,26 Miliar: [Suntik] Modal ke BBP",
  "deck": "BUVA menambah penyertaan modal Rp199,259 miliar ke anak usahanya, PT Bukit Bali Permai, menaikkan kepemilikannya jadi 99,9998%.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BUVA",
   "Transaksi Afiliasi",
   "Bukit Bali Permai",
   "Penambahan Modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_BUVA_E025A_a3b3d416-8f68-468f-a675-770baeefab43-20261210230507.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "desa-di-bogor-mulai-ekspor-ikan-hias-ke-tiga-negara",
  "category": "UMKM",
  "title": "Desa di Bogor Mulai [Ekspor] Ikan Hias ke Tiga Negara",
  "deck": "Desa Jampang di Bogor melepas ekspor ikan hias US$524 ribu ke Mesir, Pakistan, dan Kanada, menyusul penetapannya sebagai desa binaan ekspor Kemendag.",
  "date": "10 Desember 2026",
  "image": "assets/img/desa-di-bogor-mulai-ekspor-ikan-hias-ke-tiga-negara.jpg",
  "imageV": "mxhp78zl",
  "tags": [
   "ekspor",
   "ikan hias",
   "Kemendag",
   "desa binaan"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/desa-bisa-ekspor-bawa-ikan-hias-desa-jampang-tembus-tiga-negara",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "ahy-apresiasi-inovasi-kampus-untuk-transmigrasi-papua",
  "category": "Bisnis",
  "title": "AHY [Apresiasi] Inovasi Kampus untuk Transmigrasi Papua",
  "deck": "AHY mengapresiasi hasil riset 10 perguruan tinggi dalam program Tim Ekspedisi Patriot untuk pengembangan kawasan transmigrasi di Papua.",
  "date": "10 Desember 2026",
  "image": "assets/img/ahy-apresiasi-inovasi-kampus-untuk-transmigrasi-papua.jpg",
  "imageV": "mxhulmmv",
  "tags": [
   "transmigrasi papua",
   "tim ekspedisi patriot",
   "ahy",
   "kementerian transmigrasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483055-ahy-apresiasi-inovasi-tim-ekspedisi-patriot-untuk-kemajuan-kawasan-transmigrasi"
 },
 {
  "slug": "kiai-baja-jalin-mou-1-000-pekerja-ri-dibidik-ke-jepang",
  "category": "Ketenagakerjaan",
  "title": "Kiai BAJA Jalin MoU, [1.000] Pekerja RI Dibidik ke Jepang",
  "deck": "Dewan Pakar BAJA Indonesia Raya meneken MoU dengan perusahaan Jepang TSK Reseneo, membuka potensi penempatan 1.000 tenaga kerja RI di sektor pertanian dan pengolahan makanan.",
  "date": "10 Desember 2026",
  "image": "assets/img/kiai-baja-jalin-mou-1-000-pekerja-ri-dibidik-ke-jepang.jpg",
  "imageV": "mxhp79g0",
  "tags": [
   "tenaga kerja",
   "Jepang",
   "KH M Fajar Laksana",
   "pertanian"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483044-kh-fajar-laksana-buka-peluang-kerja-bagi-1000-pemuda-ri-di-jepang"
 },
 {
  "slug": "wika-pefindo-pangkas-rating-obligasi-tahap-ii-ke-idd",
  "category": "Aksi Korporasi",
  "title": "WIKA: Pefindo [Pangkas] Rating Obligasi Tahap II ke idD",
  "deck": "Pefindo menurunkan rating Obligasi dan Sukuk Berkelanjutan I Tahap II WIKA dari idCCC jadi idD, menyusul gagal bayar pokok dan kupon jatuh tempo 3 Desember 2026.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIKA",
   "gagal bayar",
   "obligasi",
   "Pefindo"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_WIKA_E030_fc569e32-dcdc-467c-ba2d-856fbc2332c7-20261210202308.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kementerian-pu-rampungkan-irigasi-di-194-lokasi-sulut",
  "category": "Makroekonomi",
  "title": "Kementerian PU Rampungkan Irigasi di [194] Lokasi Sulut",
  "deck": "Kementerian PU merampungkan program irigasi P3-TGAI di 194 lokasi, tujuh kabupaten/kota Sulawesi Utara, untuk mendukung produktivitas pertanian.",
  "date": "10 Desember 2026",
  "image": "assets/img/kementerian-pu-rampungkan-irigasi-di-194-lokasi-sulut.jpg",
  "imageV": "mxhp7a05",
  "tags": [
   "irigasi",
   "pertanian",
   "sulawesi utara",
   "kementerian pu"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483033-kemen-pu-perkuat-irigasi-di-194-lokasi-sulawesi-utara-lewat-program-p3-tgai"
 },
 {
  "slug": "dividen-interim-nckl-rp29-35-per-saham-cair-30-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim NCKL Rp29,35 per Saham, [Cair] 30 Desember",
  "deck": "NCKL membagikan dividen interim Rp1,85 triliun atau Rp29,35 per saham, dibayar 30 Desember 2026.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NCKL",
   "dividen interim",
   "Trimegah Bangun Persada",
   "dividen tunai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_NCKL_E007_0df0379c-ca0d-4f48-ad47-157fbc26d857-20261210195241.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "vktr-catat-penjualan-kendaraan-listrik-melonjak-235",
  "category": "Industri",
  "title": "VKTR Catat Penjualan Kendaraan Listrik [Melonjak] 235%",
  "deck": "Penjualan kendaraan listrik VKTR naik 235 persen pada sembilan bulan pertama 2026, ditopang permintaan bus listrik dan sasis komersial.",
  "date": "10 Desember 2026",
  "image": "assets/img/vktr-catat-penjualan-kendaraan-listrik-melonjak-235.jpg",
  "imageV": "mxhjrizg",
  "tags": [
   "VKTR",
   "kendaraan listrik",
   "EV komersial",
   "bus listrik"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/483013-vktr-catat-lonjakan-penjualan-kendaraan-listrik-235-persen-pada-9m26"
 },
 {
  "slug": "public-expose-smbr-15-desember-laba-semester-i-turun-72",
  "category": "Aksi Korporasi",
  "title": "Public Expose SMBR 15 Desember: [Pasokan] Batu Bara Mulai Teratasi",
  "deck": "Paparan publik SMBR pada 15 Desember 2026 mengungkap pasokan batu bara mulai pulih lewat angkutan kereta api sejak September, sementara rasio pembagian dividen tetap menunggu keputusan RUPS.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMBR",
   "Public Expose",
   "Batu Bara",
   "Dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_SMBR_E003_bcc19882-d892-480b-ac62-69fcd91d4433-20261210184042.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-adro-kurs-rp18-391-us-rp223-52-saham",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim ADRO: [Kurs] Rp18.391/US$, Rp223,52/Saham",
  "deck": "ADRO menetapkan kurs tengah BI 10 Desember 2026 sebesar Rp18.391 per dolar AS untuk dividen interim, setara Rp223,52 per saham atau total Rp6,44 triliun.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADRO",
   "dividen interim",
   "kurs dividen",
   "Alamtri Resources"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_ADRO_E019_a8d13efe-e7d4-402b-80a0-267989036cd6-20261210183336.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "akuisisi-bull-us-52-75-juta-caplok-operator-fpso-di-uea",
  "category": "Aksi Korporasi",
  "title": "Akuisisi BULL US$52,75 Juta: [Caplok] Operator FPSO di UEA",
  "deck": "Anak usaha BULL, PT Anjasmoro Maritime, mengakuisisi 100% saham Saras Investment FZE senilai US$52,75 juta untuk masuk bisnis FPSO, tanpa perlu persetujuan RUPS.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BULL",
   "akuisisi",
   "FPSO",
   "transaksi material"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_BULL_E025B_6a4db01a-cf21-448f-86aa-78358bcab04c-20261210183249.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-bswd-10-desember-laba-bersih-melonjak-145-58",
  "category": "Aksi Korporasi",
  "title": "Public Expose BSWD 10 Desember: Laba Bersih [Melonjak] 145,58%",
  "deck": "Materi public expose BSWD mengungkap laba bersih Rp81,62 miliar hingga November 2026, naik 145,58% dibanding setahun sebelumnya, didorong turunnya beban pencadangan kredit.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BSWD",
   "Bank of India Indonesia",
   "Public Expose",
   "Kinerja Bank"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_BSWD_E003_8372d7d6-9cb9-4b6f-be44-a3412f088bb1-20261210183221.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "shid-jelaskan-volatilitas-saham-ke-bursa-tidak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "SHID Jelaskan Volatilitas Saham ke Bursa: [Tidak Ada] Info Material",
  "deck": "Bursa Efek Indonesia meminta Hotel Sahid Jaya International Tbk (SHID) menjelaskan pergerakan tak wajar sahamnya; perseroan menyatakan tidak ada informasi material yang belum diungkap.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SHID",
   "Hotel Sahid Jaya",
   "volatilitas saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_SHID_E023A_58d50397-5d92-4ad9-8528-a91bf965dfd1-20261210180312.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "aldo-jawab-bursa-piutang-naik-29-48-siklus-kas-112-hari",
  "category": "Aksi Korporasi",
  "title": "ALDO Jawab Bursa: [Piutang] Naik 29,48%, Siklus Kas 112 Hari",
  "deck": "ALDO menjelaskan ke BEI, piutang usaha naik 29,48% melebihi pertumbuhan penjualan, siklus konversi kas memanjang ke 112 hari dari 96 hari.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ALDO",
   "piutang usaha",
   "siklus konversi kas",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_ALDO_E023A_fe204c96-486b-403b-89aa-a7ec6fcb1c60-20261210173443.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "gems-gei-tambah-modal-ke-rp5-miliar-ekspansi-ke-sawit-dan-properti",
  "category": "Aksi Korporasi",
  "title": "GEMS: GEI Tambah Modal ke Rp5 Miliar, [Ekspansi] ke Sawit dan Properti",
  "deck": "Anak usaha GEMS, PT GEMS Energy Indonesia, menaikkan modal disetor jadi Rp5 miliar dan menambah izin usaha ke sektor sawit serta properti, tanpa mengubah porsi kepemilikan 99% GEMS.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GEMS",
   "GEI",
   "Anggaran Dasar",
   "KBLI"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_GEMS_E019_a90a351e-2c4b-45a7-8043-a946c4fd348c-20261210172944.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "maxi-public-expose-target-penjualan-rp200-miliar-tanpa-dividen",
  "category": "Aksi Korporasi",
  "title": "MAXI Public Expose: Target Penjualan Rp200 Miliar, [Tanpa] Dividen",
  "deck": "Paparan publik tahunan MAXI pada 4 Juni 2026 mengungkap target penjualan Rp200 miliar untuk 2026, capex Rp10 miliar di dua pabrik, dan tanpa pembagian dividen.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MAXI",
   "Public Expose",
   "Capex",
   "Target Penjualan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_MAXI_E003_0a5c5e0f-0b50-462b-a95c-e652b224e3be-20261210171520.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "goto-melissa-dan-kevin-alihkan-saham-seri-b-ke-andre-soelistyo",
  "category": "Aksi Korporasi",
  "title": "GOTO: Melissa dan Kevin [Alihkan] Saham Seri B ke Andre Soelistyo",
  "deck": "Melissa Siska Juminto dan Kevin Bryan Aluwi akan mengalihkan seluruh saham Seri B berhak suara multipel mereka, 4,36 miliar lembar, ke Andre Soelistyo. Rasio hak suara 30:1 tidak berubah.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GOTO",
   "saham seri B",
   "hak suara multipel",
   "corporate governance"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_GOTO_E019_706ce106-923f-497f-92de-dd76c3fcffd1-20261210171252.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jasa-marga-naik-ke-peringkat-2-keterbukaan-informasi",
  "category": "BUMN",
  "title": "Jasa Marga Naik ke Peringkat [2] Keterbukaan Informasi",
  "deck": "Jasa Marga meraih peringkat kedua kategori BUMN pada Anugerah Keterbukaan Informasi Publik 2026 dengan skor 99,76, mempertahankan status Informatif empat tahun berturut-turut.",
  "date": "10 Desember 2026",
  "image": "assets/img/jasa-marga-naik-ke-peringkat-2-keterbukaan-informasi.jpg",
  "imageV": "mxhjrjcc",
  "tags": [
   "Jasa Marga",
   "BUMN",
   "Travoy",
   "Keterbukaan Informasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482995-jasa-marga-perkuat-layanan-informasi-real-time-bagi-pengguna-jalan-tol"
 },
 {
  "slug": "target-pertumbuhan-6-pemerintah-genjot-ekspor-dan-investasi",
  "category": "Makroekonomi",
  "title": "Target Pertumbuhan [6%], Pemerintah Genjot Ekspor dan Investasi",
  "deck": "Airlangga Hartarto memaparkan data ekonomi dan rencana dagang baru untuk mengejar target pertumbuhan 6 persen, didukung akses pasar Eropa dan AS.",
  "date": "10 Desember 2026",
  "image": "assets/img/pasar-beras.jpg",
  "tags": [
   "pertumbuhan ekonomi",
   "investasi",
   "IEU-CEPA",
   "ekspor"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7301/menko-airlangga-dorong-kolaborasi-dunia-usaha-untuk-perkuat-sumber-pertumbuhan-ekonomi-baru",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "waran-towrhdcz6a-hd-disesuaikan-efektif-17-desember-2026",
  "category": "Aksi Korporasi",
  "title": "Waran TOWRHDCZ6A HD Disesuaikan: [Efektif] 17 Desember 2026",
  "deck": "Harga dan rasio pelaksanaan waran terstruktur TOWRHDCZ6A disesuaikan menyusul dividen tunai saham acuan TOWR, hasil final diumumkan setelah pasar tutup 16 Desember 2026.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "HD",
   "TOWR",
   "waran terstruktur",
   "structured warrant"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_HD_E019_d84bf076-c5a3-4b68-ad93-506e3b7bb9f7-20261210163507.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "baby-jawab-permintaan-bursa-mayoritas-tak-ubah-kepemilikan",
  "category": "Aksi Korporasi",
  "title": "BABY Jawab Permintaan Bursa: [Mayoritas] Tak Ubah Kepemilikan",
  "deck": "BABY menjawab permintaan penjelasan BEI, memastikan tak ada fakta material baru dan pemegang saham mayoritas Blooming Years Pte Ltd tetap berkomitmen tanpa rencana mengubah kepemilikan.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BABY",
   "Multitrend Indo",
   "Bursa Efek Indonesia",
   "Keterbukaan Informasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_BABY_E023A_af4d7c3b-7090-479e-ab9f-a25e0eb0f65f-20261210163334.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-kdsi-16-desember-laba-bersih-q3-melonjak-3-8x",
  "category": "Aksi Korporasi",
  "title": "Public Expose KDSI 16 Desember: [Laba Bersih] Q3 Melonjak 3,8x",
  "deck": "Materi public expose Kedawung Setia Industrial menunjukkan laba bersih kuartal III 2026 melonjak 3,8 kali lipat menjadi Rp52,6 miliar, paparan publik digelar 16 Desember.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KDSI",
   "Public Expose",
   "Laba Bersih",
   "Dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_KDSI_E003_b6cabf97-ede8-4b94-a6e5-3150ba662937-20261210163119.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kblv-presiden-direktur-harianda-noerlan-mundur-tunggu-rups",
  "category": "Aksi Korporasi",
  "title": "KBLV: Presiden Direktur Harianda Noerlan [Mundur], Tunggu RUPS",
  "deck": "Presiden Direktur First Media, Harianda Noerlan, mengajukan pengunduran diri sejak 8 Desember 2026, menanti persetujuan RUPS berikutnya.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KBLV",
   "First Media",
   "Presiden Direktur",
   "Pengunduran Diri"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_KBLV_E019_2d2409a5-c6d1-4b19-bcb4-d39bfba07799-20261210162931.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "taspen-gelar-seminar-antikorupsi-hakordia-2026",
  "category": "BUMN",
  "title": "TASPEN Gelar Seminar [Antikorupsi] HAKORDIA 2026",
  "deck": "TASPEN menggelar seminar Hari Antikorupsi Sedunia 2026 untuk memperkuat budaya integritas di kalangan karyawan, anak usaha, dan mitra bisnis.",
  "date": "10 Desember 2026",
  "image": "assets/img/taspen-gelar-seminar-antikorupsi-hakordia-2026.jpg",
  "imageV": "mxhefjpl",
  "tags": [
   "TASPEN",
   "HAKORDIA 2026",
   "antikorupsi",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482985-peringati-hakordia-2026-taspen-perkuat-gerakan-antikorupsi"
 },
 {
  "slug": "public-expose-pmjs-15-desember-laba-bersih-naik-187-5",
  "category": "Aksi Korporasi",
  "title": "Public Expose PMJS 15 Desember: [Laba Bersih] Naik 187,5%",
  "deck": "Materi public expose tahunan PMJS memuat laba bersih kuartal III 2026 Rp267,35 miliar, melonjak 187,5% dari Rp92,99 miliar setahun sebelumnya.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PMJS",
   "Public Expose",
   "kinerja keuangan",
   "otomotif"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_PMJS_E003_895ad134-a2e4-4db1-8115-d134bb4d4ba6-20261210162204.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-cita-rp116-per-saham-cair-30-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim CITA Rp116 per Saham, [Cair] 30 Desember",
  "deck": "Cita Mineral Investindo (CITA) membagikan dividen interim Rp116 per saham, total Rp459,4 miliar, dibayar 30 Desember 2026.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CITA",
   "dividen interim",
   "Cita Mineral Investindo",
   "dividen tunai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_CITA_E007_6fc82031-137d-452e-9a6d-7ba6c6d145c0-20261210161952.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kblv-komisaris-independen-ganesh-grover-mundur-tunggu-rups",
  "category": "Aksi Korporasi",
  "title": "KBLV: Komisaris Independen Ganesh Grover Mundur, [Tunggu] RUPS",
  "deck": "Ganesh Chander Grover mengundurkan diri dari Presiden Komisaris Independen First Media per 8 Desember 2026, menunggu persetujuan RUPS terdekat.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KBLV",
   "First Media",
   "komisaris independen",
   "pergantian direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_KBLV_E019_b30854d5-3805-42cd-99d2-b3b1dc131ceb-20261210161749.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kur-bri-rp50-juta-omzet-pengepul-matoa-tembus-rp1-miliar",
  "category": "UMKM",
  "title": "KUR BRI Rp50 Juta, Omzet Pengepul Matoa Tembus [Rp1 Miliar]",
  "deck": "Berkat pinjaman KUR BRI Rp50 juta, pengepul buah matoa di Pati, Jawa Tengah melebarkan pasar hingga luar Jawa dan menaikkan omzet bulanan lebih dari 100 persen.",
  "date": "10 Desember 2026",
  "image": "assets/img/kur-bri-rp50-juta-omzet-pengepul-matoa-tembus-rp1-miliar.jpg",
  "imageV": "mxhefk6x",
  "tags": [
   "KUR BRI",
   "UMKM",
   "buah matoa",
   "Pati"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482984-kisah-petani-buah-matoa-rasakan-peningkatan-omzet-penjualan-berkat-kur-bri"
 },
 {
  "slug": "klarifikasi-volatilitas-ptmp-rencana-korporasi-tertunda-ojk",
  "category": "Aksi Korporasi",
  "title": "Klarifikasi Volatilitas PTMP: Rencana Korporasi Tertunda, [OJK]",
  "deck": "PTMP menjawab permintaan penjelasan Bursa soal fluktuasi sahamnya, mengungkap aksi korporasi tertunda karena perseroan sedang diperiksa OJK.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTMP",
   "UMA",
   "OJK",
   "Mitra Pack"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_PTMP_E023A_a196b7fc-f0ee-481b-9b39-dd23e461a1bb-20261210143529.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-srsn-8-desember-direksi-baru-komisaris-tetap",
  "category": "Aksi Korporasi",
  "title": "RUPSLB SRSN 8 Desember: [Direksi] Baru, Komisaris Tetap",
  "deck": "RUPSLB Indo Acidatama (SRSN) pada 8 Desember 2026 menyetujui direksi baru dipimpin Budhi Moeljono sebagai Presiden Direktur, komisaris tidak berubah.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SRSN",
   "Indo Acidatama",
   "RUPSLB",
   "Direksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_SRSN_E019_08b6c971-f211-4e86-aa04-8c2e16f53c8b-20261210143004.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "direksi-padi-resmi-ojk-setujui-beba-hawah-ria-per-7-desember",
  "category": "Aksi Korporasi",
  "title": "Direksi PADI Resmi: [OJK] Setujui Beba Hawah Ria per 7 Desember",
  "deck": "OJK resmi menyetujui Beba Hawah Ria sebagai Direktur PADI efektif 7 Desember 2026, melengkapi pengangkatan yang sudah disetujui RUPSLB sejak Agustus lalu.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PADI",
   "Minna Padi Investama Sekuritas",
   "Perubahan Direksi",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_PADI_E036_9b8326d8-9a46-4613-813d-30f6aaf6274a-20261210142230.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "belanja-akhir-tahun-ditarget-rp45-triliun-lewat-program-bina",
  "category": "Bisnis",
  "title": "Belanja Akhir Tahun Ditarget [Rp45 Triliun] Lewat Program BINA",
  "deck": "Pemerintah menargetkan transaksi Rp45 triliun dari program belanja BINA Indonesia Great Sale 2026 untuk mendorong konsumsi domestik menjelang libur akhir tahun.",
  "date": "10 Desember 2026",
  "image": "assets/img/rumah-subsidi.jpg",
  "tags": [
   "BINA Indonesia Great Sale",
   "Konsumsi Domestik",
   "Airlangga Hartarto",
   "UMKM"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7300/dorong-konsumsi-domestik-dan-perkuat-aktivitas-perdagangan-bina-indonesia-great-sale-2026-targetkan-transaksi-rp45-triliun",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "public-expose-mang-16-desember-target-pendapatan-2026-rp60-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose MANG 16 Desember: [Target] Pendapatan 2026 Rp60 Miliar",
  "deck": "PT Manggung Polahraya menargetkan pendapatan Rp60 miliar pada 2026 dan Rp80 miliar pada 2027, saat pendapatan sembilan bulan 2026 turun 33,7 persen dari realisasi penuh tahun 2025.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MANG",
   "Public Expose",
   "Manggung Polahraya",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_MANG_E003_dbb53668-5d8f-4ca4-99f9-6e082e35c4a6-20261210140328.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-trgu-16-desember-laba-bersih-9m26-naik-100",
  "category": "Aksi Korporasi",
  "title": "[Public Expose] TRGU 16 Desember: Laba Bersih 9M26 Naik 100%",
  "deck": "TRGU gelar Public Expose Tahunan pada 16 Desember, materinya tunjukkan laba bersih sembilan bulan 2026 melonjak 100% dibanding periode sama tahun lalu.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRGU",
   "Cerestar Indonesia",
   "Public Expose",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_TRGU_E003_38f4e1ab-d15f-471a-85fd-916e19022fc3-20261210131714.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bri-peduli-latih-dan-magangkan-disabilitas-di-makassar",
  "category": "BUMN",
  "title": "BRI Peduli Latih dan Magangkan [Disabilitas] di Makassar",
  "deck": "BRI Peduli menggelar pelatihan dan pemagangan bagi 90 penyandang disabilitas di Makassar dan sekitarnya, lalu menyalurkan mereka ke 44 mitra magang dari delapan sektor usaha.",
  "date": "10 Desember 2026",
  "image": "assets/img/bri-peduli-latih-dan-magangkan-disabilitas-di-makassar.jpg",
  "imageV": "mxh7zqrd",
  "tags": [
   "BRI Peduli",
   "disabilitas",
   "TJSL",
   "BBRI"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482944-bri-peduli-buka-peluang-kerja-bagi-penyandang-disabilitas"
 },
 {
  "slug": "trja-jelaskan-lonjakan-transaksi-tak-ada-info-material-baru",
  "category": "Aksi Korporasi",
  "title": "TRJA Jelaskan Lonjakan Transaksi: [Tak Ada] Info Material Baru",
  "deck": "Transaksi saham TRJA melonjak dari 218.400 jadi 7,9 juta lembar sehari, harga naik Rp4 ke Rp102. Perseroan dan pengendali MYOH memastikan tidak ada informasi atau rencana baru yang mendasarinya.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRJA",
   "Transkon Jaya",
   "Volatilitas Saham",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_TRJA_E023A_ab445e91-bdd2-468e-8d84-fd04bb551fd7-20261210125519.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "peringkat-bjtm-2026-pefindo-tegaskan-idaa-outlook-stabil",
  "category": "Aksi Korporasi",
  "title": "Peringkat BJTM 2026: PEFINDO Tegaskan [idAA-] Outlook Stabil",
  "deck": "PEFINDO mempertahankan peringkat idAA- dengan outlook stabil untuk Bank Jatim dan obligasi berkelanjutannya, berlaku 2 Juli 2026 hingga 1 Juli 2027.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BJTM",
   "Pemeringkatan",
   "PEFINDO",
   "Obligasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_BJTM_E030_25081a7a-8990-4841-9999-cbee8afcceaf-20261210124934.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "adb-dan-bank-dunia-naikkan-proyeksi-ekonomi-ri-2026",
  "category": "Makroekonomi",
  "title": "ADB dan Bank Dunia [Naikkan] Proyeksi Ekonomi RI 2026",
  "deck": "ADB dan Bank Dunia merevisi naik proyeksi pertumbuhan ekonomi Indonesia 2026, sejalan dengan data manufaktur dan inflasi domestik terbaru.",
  "date": "10 Desember 2026",
  "image": "assets/img/jalan-tol-konstruksi.jpg",
  "tags": [
   "ADB",
   "Bank Dunia",
   "pertumbuhan ekonomi",
   "proyeksi 2026"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7298/outlook-adb-dan-bank-dunia-sama-sama-naikkan-proyeksi-ekonomi-indonesia-pertumbuhan-di-atas-5-inflasi-terjaga-manufaktur-ekspansi",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "posisi-investasi-neto-ri-ke-luar-negeri-melebar",
  "category": "Makroekonomi",
  "title": "Posisi Investasi Neto RI ke Luar Negeri [Melebar]",
  "deck": "Kewajiban neto investasi internasional Indonesia naik ke US$202,9 miliar pada triwulan III 2026, didorong derasnya modal asing ke saham, obligasi, dan investasi langsung.",
  "date": "10 Desember 2026",
  "image": "assets/img/sidang-dpr.jpg",
  "tags": [
   "Bank Indonesia",
   "Investasi Asing",
   "Neraca Eksternal",
   "Triwulan III 2026"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2826926.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "realisasi-dana-ipo-kbag-rp23-4-miliar-molor-ke-2027",
  "category": "Aksi Korporasi",
  "title": "Realisasi Dana IPO KBAG: Rp23,4 Miliar [Molor] ke 2027",
  "deck": "KBAG melaporkan sisa Rp23,41 miliar dana modal kerja hasil IPO 2020 belum terealisasi, target penyelesaiannya diundur ke akhir 2027.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KBAG",
   "IPO",
   "penggunaan dana",
   "laporan keterbukaan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_KBAG_E022_a04b992e-3c86-4b03-bfe7-89bb6f68dfa6-20261210101002.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-kedelai-naik-pasokan-tahu-tempe-bandung-barat-seret",
  "category": "Industri",
  "title": "Harga Kedelai Naik, Pasokan Tahu Tempe Bandung Barat [Seret]",
  "deck": "KPPU Bandung memantau Pasar Tagog Padalarang karena pasokan tahu dan tempe menyusut akibat kenaikan harga kedelai, menjelang libur Natal dan Tahun Baru.",
  "date": "10 Desember 2026",
  "image": "assets/img/harga-kedelai-naik-pasokan-tahu-tempe-bandung-barat-seret.jpg",
  "imageV": "mxgygbur",
  "tags": [
   "tahu tempe",
   "kedelai",
   "KPPU",
   "Bandung Barat"
  ],
  "kreditFoto": "Komisi Pengawas Persaingan Usaha",
  "sourceUrl": "https://kppu.go.id/berita/kppu-bandung-pantau-dampak-kenaikan-harga-kedelai-terhadap-pasokan-tahu-dan-tempe",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "i-eu-cepa-ditarget-berlaku-1-januari-2027",
  "category": "Global",
  "title": "I-EU CEPA Ditarget Berlaku [1 Januari 2027]",
  "deck": "Pemerintah mengejar ratifikasi I-EU CEPA agar berlaku 1 Januari 2027, saat tarif nol berlaku untuk 90,4 persen pos tarif Uni Eropa dan 78,7 persen pos tarif Indonesia.",
  "date": "10 Desember 2026",
  "image": "assets/img/i-eu-cepa-ditarget-berlaku-1-januari-2027.jpg",
  "imageV": "mxgyggf5",
  "tags": [
   "I-EU CEPA",
   "Uni Eropa",
   "tarif ekspor",
   "Kemendag"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/pelaku-usaha-kunci-sukses-indonesia-eu-cepa",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "ekspor-rempah-ri-ke-taiwan-naik-16-26-persen-sepanjang-2026",
  "category": "Bisnis",
  "title": "Ekspor Rempah RI ke Taiwan [Naik] 16,26 Persen Sepanjang 2026",
  "deck": "PT Indoniaga Makmur Sejahtera kembali ekspor rempah senilai Rp1,12 miliar ke Taiwan, menyusul kenaikan ekspor rempah Indonesia ke Taiwan 16,26 persen pada Januari-Oktober 2026.",
  "date": "10 Desember 2026",
  "image": "assets/img/ekspor-rempah-ri-ke-taiwan-naik-16-26-persen-sepanjang-2026.jpg",
  "imageV": "mxgygi1v",
  "tags": [
   "Ekspor",
   "Rempah",
   "Taiwan",
   "Perdagangan"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/permintaan-berlanjut-pelaku-usaha-rempah-teruskan-ekspor-ke-taiwan",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "emas-antam-naik-rp20-000-jadi-rp2-530-000-gram",
  "category": "Pasar Modal",
  "title": "Emas Antam [Naik] Rp20.000, Jadi Rp2.530.000/Gram",
  "deck": "Harga emas batangan Antam naik Rp20.000 menjadi Rp2.530.000 per gram pada 10 Desember 2026, sementara harga beli kembali naik lebih besar lagi.",
  "date": "10 Desember 2026",
  "image": "assets/img/emas-antam-naik-rp20-000-jadi-rp2-530-000-gram.jpg",
  "imageV": "mxh1qxsl",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "buyback emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482905-melonjak-harga-emas-antam-hari-ini-10-desember-2026-jadi-rp2530000-per-gram"
 },
 {
  "slug": "pnm-polda-metro-jaya-buka-akses-lewat-poliran",
  "category": "UMKM",
  "title": "PNM-Polda Metro Jaya Buka Akses Lewat [POLIRAN]",
  "deck": "PNM dan Polda Metro Jaya menjalankan program POLIRAN untuk membuka pelatihan kerja dan pembiayaan usaha bagi penyandang disabilitas, lansia, dan masyarakat marginal.",
  "date": "10 Desember 2026",
  "image": "assets/img/pnm-polda-metro-jaya-buka-akses-lewat-poliran.jpg",
  "imageV": "mxgygiiv",
  "tags": [
   "PNM",
   "Polda Metro Jaya",
   "POLIRAN",
   "Mekaar"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/482900-pnm-gandeng-polda-metro-jaya-perluas-peluang-ekonomi-bagi-masyarakat-marginal"
 },
 {
  "slug": "uma-widi-saham-naik-75-ke-rp42-emiten-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "[UMA] WIDI: Saham Naik 75% ke Rp42, Emiten Tak Ada Info Material",
  "deck": "Bursa minta penjelasan setelah saham WIDI melonjak 75% ke Rp42 dengan volume transaksi naik hampir empat kali lipat dalam sepekan.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WIDI",
   "UMA",
   "Bursa Efek Indonesia",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_WIDI_E023A_3cd9e4bf-711b-468b-862b-29082c64b357-20261210084640.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-material-rgas-rp164-miliar-po-dari-kso-pratiwi-nindya",
  "category": "Aksi Korporasi",
  "title": "Transaksi Material RGAS Rp188 Miliar: [Tahap 2] Tambah Rp24,2 Miliar",
  "deck": "RGAS menerima PO tahap kedua Rp24,25 miliar dari KSO Pratiwi-Nindya pada 14 Desember 2026, sehingga total pesanan proyek jaringan gas rumah tangga ini menjadi Rp188,23 miliar, setara 181,16 persen ekuitas perseroan.",
  "date": "10 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RGAS",
   "Transaksi Material",
   "KSO Pratiwi-Nindya",
   "Jaringan Gas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261210_RGAS_E025B_6fc13d24-d064-4500-9558-57d56c0d19b1-20261210083409.pdf",
  "sourceLabel": "IDX"
 },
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
  "title": "Transaksi Afiliasi ADHI Rp173 Miliar: [Pinjaman] Tahap I ke ADCP",
  "deck": "ADHI menandatangani pinjaman pemegang saham tahap pertama Rp173 miliar ke ADCP pada 8 Desember 2026, transaksi afiliasi non-material yang dinilai wajar oleh penilai independen.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "ADCP",
   "Transaksi Afiliasi",
   "Danantara Asset Management"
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
  "title": "Public Expose PTIS 11 Desember: [Rampung] Tanpa Tanya Jawab",
  "deck": "Indo Straits melaporkan Public Expose Tahunan 2026 sudah berlangsung 11 Desember di Hotel All Sedayu Kelapa Gading, dihadiri 20 media dan investor, tanpa satu pun pertanyaan.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTIS",
   "Indo Straits",
   "Public Expose",
   "Laporan Keterbukaan Informasi"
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
  "image": "assets/img/gula-merah.jpg",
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
  "image": "assets/img/kemasan-produk-gudang.jpg",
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
  "title": "Public Expose GTSI: [Rugi] Kuartal III Dipicu BBM, 2027 Naik 20%",
  "deck": "Manajemen GTSI menjelaskan rugi kuartal III dipicu lonjakan biaya bahan bakar, bukan pelemahan bisnis, dan menargetkan pendapatan 2027 naik minimal 20 persen lewat ekspansi kargo LNG dan FSRU.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GTSI",
   "Public Expose",
   "Laporan Keuangan Kuartal III",
   "Capex 2027"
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
  "title": "Public Expose BATA 14 Desember: [Target 2027] Pendapatan +17%",
  "deck": "Manajemen BATA menargetkan pendapatan tumbuh 17% dan ekuitas kembali positif mulai 2027, menyusul defisiensi modal Rp193,19 miliar pada kuartal III 2026.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BATA",
   "Public Expose",
   "Sepatu Bata",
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
  "title": "RUPSLB BIKE 11 Desember: [Ditunda] Pinjaman PMJ Rp1,1 Triliun",
  "deck": "RUPSLB BIKE digelar 11 Desember, tetapi agenda persetujuan pinjaman Rp1,1 triliun dari PMJ dan perubahan kegiatan usaha ditunda menyusul arahan OJK, tiga agenda lain tetap berjalan.",
  "date": "9 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BIKE",
   "RUPSLB",
   "Transaksi Material",
   "Pinjaman Afiliasi"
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
  "image": "assets/img/moneter-bi.jpg",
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
 }
];
