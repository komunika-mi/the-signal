// Indeks ramping untuk beranda dan berita.html: kartu + pencarian saja,
// tanpa badan artikel. Diturunkan dari articles.js oleh bake-root.mjs -
// jangan diedit manual, dan JANGAN memuat articles.js dari halaman mana
// pun: 45% isinya tidak pernah dipakai browser dan ukurannya tumbuh
// mengikuti arsip.
var ARTICLES = [
 {
  "slug": "harbolnas-2026-targetkan-transaksi-rp40-triliun",
  "category": "Bisnis",
  "title": "Harbolnas 2026 Targetkan Transaksi [Rp40 Triliun]",
  "deck": "Harbolnas 2026 digelar 10-16 Desember dengan target transaksi Rp40 triliun, naik dari realisasi Rp36,4 triliun tahun lalu, serta menyasar hingga 2.000 UMKM.",
  "date": "4 Desember 2026",
  "image": "assets/img/wisatawan-kopi.jpg",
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
  "image": "assets/img/buruh-pabrik.jpg",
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
  "image": "assets/img/global-pelabuhan.jpg",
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
  "image": "assets/img/kapal-batubara.jpg",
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
  "slug": "harga-kedelai-naik-25-kppu-pantau-pasokan-tahu-tempe-bandung",
  "category": "UMKM",
  "title": "Harga Kedelai [Naik] 25%, KPPU Pantau Pasokan Tahu-Tempe Bandung",
  "deck": "KPPU turun ke sentra produksi tahu di Sukahaji, Bandung, setelah harga kedelai impor naik 25 persen dalam empat bulan menjadi Rp12.000 per kilogram.",
  "date": "4 Desember 2026",
  "image": "assets/img/batik-umkm.jpg",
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
  "image": "assets/img/pabrik-gula.jpg",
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
  "image": "assets/img/tambang-mineral.jpg",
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
  "image": "assets/img/konpers-bank.jpg",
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
  "image": "assets/img/warung-makan.jpg",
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
  "image": "assets/img/negosiasi-dagang-meja.jpg",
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
  "title": "PPRI: Dirut dan Komisaris [Mundur], Berlaku Efektif Usai RUPSLB",
  "deck": "Direktur Utama Irsyad Hanif dan Komisaris Budi Aditya Erna Mulyanto mengajukan pengunduran diri awal Desember 2026, efektif setelah RUPSLB.",
  "date": "3 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PPRI",
   "Paperocks Indonesia",
   "pengunduran diri direksi",
   "RUPSLB"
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
  "image": "assets/img/industri-tekstil.jpg",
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
  "image": "assets/img/sidang-dpr.jpg",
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
  "image": "assets/img/pasar-modal.jpg",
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
  "image": "assets/img/jalan-tol-konstruksi.jpg",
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
  "image": "assets/img/moneter-bi.jpg",
  "tags": [
   "OECD",
   "Perlindungan Konsumen",
   "Kemendag",
   "Perdagangan Digital"
  ],
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/indonesia-pastikan-aksesi-ke-oecd-seiring-perbaruan-kebijakan-perlindungan-konsumen",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "harga-emas-antam-turun-lagi-ke-rp2-495-000-gram",
  "category": "Pasar Modal",
  "title": "Harga Emas Antam [Turun] Lagi ke Rp2.495.000/Gram",
  "deck": "Harga emas Antam turun Rp2.000 menjadi Rp2.495.000 per gram pada 2 Desember 2026, sementara harga buyback tercatat Rp2.146.000 per gram.",
  "date": "2 Desember 2026",
  "image": "assets/img/harga-emas-antam-turun-lagi-ke-rp2-495-000-gram.jpg",
  "imageV": "mx5iwr53",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "buyback emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481462-harga-emas-antam-hari-ini-2-desember-2026-turun-lagi-jadi-rp2495000-per-gram"
 },
 {
  "slug": "nisp-ptos-batalkan-akuisisi-99-99-saham-esi",
  "category": "Aksi Korporasi",
  "title": "NISP: PTOS Batalkan [Akuisisi] 99,99% Saham ESI",
  "deck": "Anak usaha Bank OCBC NISP, PTOS, membatalkan rencana pengambilalihan 99,99% saham PT Ekuator Swarna Investama yang baru disepakati dua pekan sebelumnya.",
  "date": "2 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "NISP",
   "OCBC NISP",
   "akuisisi",
   "PTOS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261202_NISP_E019_d8e6648f-4940-47e4-bd1a-7c1a9ec1e8c6-20261202085605.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kek-singhasari-gandeng-kampus-india-latih-insinyur-ai",
  "category": "Teknologi",
  "title": "KEK Singhasari Gandeng Kampus India [Latih] Insinyur AI",
  "deck": "KEK Singhasari dan IIM Bangalore India menjalin kerja sama melatih insinyur AI, menyusul target ARM mencetak 15.000 insinyur semikonduktor dalam tiga tahun.",
  "date": "2 Desember 2026",
  "image": "assets/img/server-data.jpg",
  "tags": [
   "AI",
   "IIM Bangalore",
   "KEK Singhasari",
   "QRIS"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7269/kolaborasi-dengan-iim-bangalore-indonesia-perkuat-kapasitas-sdm-dan-ekosistem-ai",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "digi-akui-salah-saji-lk-koreksi-wajib-rampung-5-hari-bursa",
  "category": "Aksi Korporasi",
  "title": "DIGI Akui Salah Saji LK, [Koreksi] Wajib Rampung 5 Hari Bursa",
  "deck": "DIGI mengoreksi kesalahan pembulatan penyusutan dan mengakui keterlambatan menanggapi BEI, dengan tenggat revisi laporan keuangan kuartal III 2026 dalam lima hari bursa.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DIGI",
   "Arkadia Digital Media",
   "BEI",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_DIGI_E019_0a00959b-22fd-4223-9538-928d9e732b16-20261201234813.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "perjanjian-dagang-ri-kanada-i-ca-cepa-resmi-berlaku",
  "category": "Global",
  "title": "Perjanjian Dagang RI-Kanada I-CA CEPA Resmi [Berlaku]",
  "deck": "Perjanjian kemitraan ekonomi Indonesia-Kanada mulai berlaku 1 Desember 2026. Kemendag membuka dialog dengan pelaku usaha Kanada untuk memuluskan penerapannya.",
  "date": "1 Desember 2026",
  "image": "assets/img/perjanjian-dagang-ri-kanada-i-ca-cepa-resmi-berlaku.jpg",
  "imageV": "mx4wfqcz",
  "tags": [
   "I-CA CEPA",
   "Indonesia-Kanada",
   "Perdagangan Bilateral",
   "Kemendag"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/dialog-dengan-pelaku-usaha-kanada-muluskan-implementasi-i-ca-cepa",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "kemendag-kirim-cabai-dan-minyak-antardaerah-redam-harga",
  "category": "Makroekonomi",
  "title": "Kemendag Kirim [Cabai] dan Minyak Antardaerah Redam Harga",
  "deck": "Kemendag memfasilitasi pengiriman cabai, jagung, dan Minyakita antardaerah untuk meratakan harga, sementara harga sejumlah bapok turun menjelang Nataru 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/kemendag-kirim-cabai-dan-minyak-antardaerah-redam-harga.jpg",
  "imageV": "mx4wfxv7",
  "tags": [
   "Kemendag",
   "Harga Pangan",
   "Nataru 2026",
   "Distribusi Antardaerah"
  ],
  "kreditFoto": "Kementerian Perdagangan",
  "sourceUrl": "https://www.kemendag.go.id/berita/siaran-pers/daerah-surplus-produksi-persempit-kesenjangan-harga-bapok",
  "sourceLabel": "Kementerian Perdagangan"
 },
 {
  "slug": "surplus-dagang-oktober-menyusut-jadi-us-1-65-miliar",
  "category": "Makroekonomi",
  "title": "Surplus Dagang Oktober [Menyusut] Jadi US$1,65 Miliar",
  "deck": "Neraca dagang Oktober 2026 surplus US$1,65 miliar, turun dari US$3,36 miliar pada September, karena defisit minyak dan gas melebar akibat harga minyak dunia naik.",
  "date": "1 Desember 2026",
  "image": "assets/img/pelabuhan-kontainer.jpg",
  "tags": [
   "Neraca Dagang",
   "Ekspor Impor",
   "Migas",
   "Bank Indonesia"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2826126.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "inflasi-tahunan-november-melandai-ke-3-01-persen",
  "category": "Makroekonomi",
  "title": "Inflasi Tahunan November [Melandai] ke 3,01 Persen",
  "deck": "Inflasi tahunan turun ke 3,01 persen pada November 2026, dari 3,23 persen bulan sebelumnya, didorong turunnya harga pangan bergejolak dan harga emas global.",
  "date": "1 Desember 2026",
  "image": "assets/img/pasar-beras.jpg",
  "tags": [
   "Inflasi",
   "Bank Indonesia",
   "IHK",
   "Harga Pangan"
  ],
  "sourceUrl": "https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2826226.aspx",
  "sourceLabel": "Bank Indonesia"
 },
 {
  "slug": "real-masuk-bisnis-ai-soft-launching-repowerhub-ai-lewat-rgst",
  "category": "Aksi Korporasi",
  "title": "REAL Masuk Bisnis AI: [Soft Launching] Repowerhub.AI Lewat RGST",
  "deck": "Lewat anak usaha RGST, REAL memperkenalkan platform Repowerhub.AI di Jakarta sebagai langkah awal masuk ke industri kecerdasan buatan dan data center.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "REAL",
   "Repowerhub.AI",
   "kecerdasan buatan",
   "data center"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_REAL_E019_67bdf4aa-48d5-42be-a5d5-5dc9d631de96-20261201220041.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "beasiswa-s2-karyawan-jasa-marga-diganjar-penghargaan-ui",
  "category": "BUMN",
  "title": "Beasiswa S2 Karyawan, Jasa Marga Diganjar [Penghargaan] UI",
  "deck": "Jasa Marga diapresiasi Universitas Indonesia atas program beasiswa magister bagi karyawan; 48 pegawai telah mengikuti program itu hingga November 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/beasiswa-s2-karyawan-jasa-marga-diganjar-penghargaan-ui.jpg",
  "imageV": "mx4wfz0b",
  "tags": [
   "Jasa Marga",
   "Universitas Indonesia",
   "Beasiswa",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481394-jasa-marga-investasikan-pendidikan-s2-demi-transformasi-sdm-perusahaan"
 },
 {
  "slug": "kppu-ingatkan-risiko-monopoli-dalam-rencana-bank-multi-lisensi",
  "category": "Perbankan",
  "title": "KPPU Ingatkan [Risiko] Monopoli dalam Rencana Bank Multi-Lisensi",
  "deck": "KPPU mengingatkan rencana penerapan bank berlisensi ganda (universal banking) berisiko memicu konsentrasi pasar, penguasaan data berlebih, dan hambatan bagi pesaing baru.",
  "date": "1 Desember 2026",
  "image": "assets/img/teller-bank.jpg",
  "tags": [
   "KPPU",
   "universal banking",
   "persaingan usaha",
   "LPS"
  ],
  "sourceUrl": "https://kppu.go.id/berita/kppu-soroti-risiko-konsentrasi-pasar-dalam-implementasi-universal-banking",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "kppu-dalami-beauty-contest-di-kasus-pasar-ciparay",
  "category": "Bisnis",
  "title": "KPPU Dalami [Beauty Contest] di Kasus Pasar Ciparay",
  "deck": "KPPU memeriksa ahli dari LKPP soal mekanisme beauty contest dalam perkara dugaan pelanggaran persaingan usaha pada proyek revitalisasi Pasar Ciparay, Kabupaten Bandung.",
  "date": "1 Desember 2026",
  "image": "assets/img/kppu-dalami-beauty-contest-di-kasus-pasar-ciparay.jpg",
  "imageV": "mx4r0vvz",
  "tags": [
   "KPPU",
   "Pasar Ciparay",
   "Persaingan Usaha",
   "LKPP"
  ],
  "kreditFoto": "Komisi Pengawas Persaingan Usaha",
  "sourceUrl": "https://kppu.go.id/berita/kppu-dalami-mekanisme-beauty-contest-dalam-perkara-revitalisasi-pasar-ciparay-hadirkan-ahli-lkpp",
  "sourceLabel": "Komisi Pengawas Persaingan Usaha"
 },
 {
  "slug": "laporan-keuangan-pray-semester-i-2026-laba-bersih-turun-32",
  "category": "Aksi Korporasi",
  "title": "Laporan Keuangan PRAY Semester I 2026: [Laba Bersih] Turun 32%",
  "deck": "Laba bersih PRAY turun 32 persen menjadi Rp55,92 miliar pada semester I 2026 meski pendapatan naik 30 persen, akibat lonjakan beban pajak.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PRAY",
   "laporan keuangan",
   "rumah sakit",
   "laba bersih"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-d49cadf3-6946-4a84-bd30-a23a334bc0aa-1/FinancialStatement-2026-II-PRAY.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupo-ptpp-29-desember-pemegang-3-obligasi-sukuk-diundang",
  "category": "Aksi Korporasi",
  "title": "RUPO PTPP 29 Desember: Pemegang 3 Obligasi-Sukuk [Diundang]",
  "deck": "PTPP menjadwalkan rapat pemegang obligasi dan sukuk untuk tiga seri surat utang pada 29 Desember 2026, agenda baru diumumkan lewat pemanggilan 15 Desember.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPP",
   "RUPO",
   "obligasi",
   "sukuk"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_PTPP_E019_71ea88ff-3723-4cfc-bd76-6acdbe4be27b-20261201201553.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "menteri-pu-target-jalan-flores-fungsional-sebelum-2028",
  "category": "Industri",
  "title": "Menteri PU Target Jalan Flores [Fungsional] Sebelum 2028",
  "deck": "Menteri PU Dody Hanggodo meninjau proyek Jalan Lintas Utara Flores dan menggandeng TNI mengejar sisa 22 km yang belum terbuka, menargetkan rute 472 km ini bisa dilalui sebelum 2028.",
  "date": "1 Desember 2026",
  "image": "assets/img/menteri-pu-target-jalan-flores-fungsional-sebelum-2028.jpg",
  "imageV": "mx4r0wd9",
  "tags": [
   "flores",
   "dody hanggodo",
   "ntt",
   "labuan bajo"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481385-menteri-pu-tinjau-progres-jalan-lintas-utara-flores-target-rampung-2028"
 },
 {
  "slug": "doid-bold-restrukturisasi-obligasi-rp2-8-t-rupo-rupsu-9-10-des",
  "category": "Aksi Korporasi",
  "title": "DOID: BOLD [Restrukturisasi] Obligasi Rp2,8 T, RUPO-RUPSU 9-10 Des",
  "deck": "DOID menjawab permintaan BEI soal penurunan rating anak usaha BOLD, sekaligus mengungkap rencana reprofiling obligasi-sukuk Rp2,8 triliun lewat RUPO-RUPSU 9-10 Desember 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOID",
   "BOLD",
   "restrukturisasi utang",
   "rating kredit"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_DOID_E019_16e284a8-1ed3-4ffa-9418-b71764159cb5-20261201200129.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "doid-direktur-dian-paramita-mundur-per-30-november-2026",
  "category": "Aksi Korporasi",
  "title": "DOID: Direktur Dian Paramita [Mundur] per 30 November 2026",
  "deck": "Direktur PT BUMA Internasional Grup Tbk (DOID), Dian Paramita, mengajukan pengunduran diri pada 30 November 2026; perseroan sebut tidak ada dampak material.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DOID",
   "BUMA Internasional Grup",
   "Direksi",
   "Pengunduran Diri"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_DOID_E019_b8cedcc1-7e6a-4d79-a867-5da9ce143522-20261201200039.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "gzco-hgu-pt-skm-terancam-dicabut-area-terbakar-40",
  "category": "Aksi Korporasi",
  "title": "GZCO: [HGU] PT SKM Terancam Dicabut, Area Terbakar 40%",
  "deck": "Gozco klaim kebakaran di lahan PT SKM hanya bakar kurang dari 40% HGU, sementara Kabareskrim Polri rekomendasikan pencabutan izin lahan tersebut ke ATR/BPN.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "GZCO",
   "Gozco Plantations",
   "kebakaran lahan",
   "HGU"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_GZCO_E023A_c40538cb-6e22-4c21-a3dc-acefea7d41b5-20261201195802.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ifsh-tambah-modal-pjm-rp27-2-miliar-saham-tetap-90",
  "category": "Aksi Korporasi",
  "title": "IFSH Tambah Modal PJM Rp27,2 Miliar: [Saham] Tetap 90%",
  "deck": "Ifishdeco menambah penyertaan modal Rp27,24 miliar di anak usahanya PT Patrindo Jaya Makmur lewat penerbitan saham baru, mempertahankan kepemilikan 90 persen.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "IFSH",
   "Patrindo Jaya Makmur",
   "penyertaan modal",
   "transaksi afiliasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_IFSH_E019_f2eda706-a72a-4d34-a82f-286c75cb2cb0-20261201195711.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "uma-arci-obligasi-sukuk-target-desember-2026-lonjakan-harga-pasar",
  "category": "Aksi Korporasi",
  "title": "UMA ARCI: [Obligasi-Sukuk] Target Desember 2026, Lonjakan Harga Pasar",
  "deck": "ARCI menjelaskan ke BEI bahwa lonjakan transaksi sahamnya pada 27 Oktober-3 November murni mekanisme pasar, sembari mengungkap progres rencana penerbitan obligasi dan sukuk Desember 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARCI",
   "Archi Indonesia",
   "Obligasi Sukuk",
   "UMA Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_ARCI_E023A_b9798ba1-8a73-4f98-a3ca-11a743f2e336-20261201193721.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "divestasi-ptpp-rp63-5-miliar-lepas-saham-air-batam-ke-moya",
  "category": "Aksi Korporasi",
  "title": "Divestasi PTPP Rp63,5 Miliar: [Lepas] Saham Air Batam ke MOYA",
  "deck": "PTPP melepas seluruh 40% saham anak usahanya di dua perusahaan air Batam senilai Rp63,5 miliar kepada PT MOYA Indonesia, bagian dari strategi back to core business.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPP",
   "divestasi",
   "Air Batam",
   "MOYA Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_PTPP_E019_d2ca8f2e-4289-4220-9c15-bc3121828ddf-20261201190633.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "ptk-raih-terbanyak-penghargaan-di-forum-inovasi-pertamina",
  "category": "BUMN",
  "title": "PTK Raih [Terbanyak] Penghargaan di Forum Inovasi Pertamina",
  "deck": "PTK Group meraih gelar Best of The Best di Forum CIP 2026 Pertamina, dengan 157 dari 223 inovasi yang masuk lolos sebagai finalis.",
  "date": "1 Desember 2026",
  "image": "assets/img/ptk-raih-terbanyak-penghargaan-di-forum-inovasi-pertamina.jpg",
  "imageV": "mx4r0wsd",
  "tags": [
   "Pertamina",
   "PTK Group",
   "BUMN",
   "Inovasi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481363-ptk-dominasi-forum-inovasi-cip-2026-dengan-157-karya-finalis"
 },
 {
  "slug": "transaksi-material-ketr-rp248-miliar-kredit-dari-bank-ccb",
  "category": "Aksi Korporasi",
  "title": "Transaksi Material KETR Rp248 Miliar: [Kredit] dari Bank CCB",
  "deck": "KETR mengambil fasilitas kredit investasi dan installment loan senilai Rp248 miliar dari Bank CCB Indonesia pada 27 November 2026, setara 21,24 persen ekuitas perusahaan.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "KETR",
   "transaksi material",
   "fasilitas kredit",
   "Bank CCB Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_KETR_E025B_29c32d07-8f9c-4305-af29-cc8e1e05b900-20261201181927.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "okupansi-hotel-bintang-naik-jadi-53-84-di-oktober",
  "category": "Bisnis",
  "title": "Okupansi Hotel Bintang Naik Jadi [53,84%] di Oktober",
  "deck": "Tingkat hunian hotel bintang nasional naik 2,09 poin dibanding bulan sebelumnya, tapi masih di bawah level Juli 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/bisnis-resto.jpg",
  "tags": [
   "bps",
   "hotel",
   "pariwisata",
   "statistik"
  ],
  "sourceUrl": "https://www.bps.go.id/id/statistics-table",
  "sourceLabel": "Badan Pusat Statistik"
 },
 {
  "slug": "wisatawan-asing-oktober-1-33-juta-turun-lagi",
  "category": "Bisnis",
  "title": "Wisatawan Asing Oktober 1,33 Juta, [Turun Lagi]",
  "deck": "Jumlah turis asing ke Indonesia turun dua bulan berturut-turut, dari 1,60 juta pada Agustus menjadi 1,33 juta pada Oktober 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/rumah-subsidi.jpg",
  "tags": [
   "bps",
   "wisatawan",
   "pariwisata",
   "ekonomi"
  ],
  "sourceUrl": "https://www.bps.go.id/id/statistics-table",
  "sourceLabel": "Badan Pusat Statistik"
 },
 {
  "slug": "ekonomi-ri-tumbuh-5-47-persen-tertinggi-kedua-di-g20",
  "category": "Makroekonomi",
  "title": "Ekonomi RI Tumbuh [5,47] Persen, Tertinggi Kedua di G20",
  "deck": "Wamenko Dradjad Hari Wibowo memaparkan empat mesin pertumbuhan menuju target 6 persen pada 2027, saat ekonomi triwulan III 2026 tumbuh 5,47 persen, tertinggi kedua di G20.",
  "date": "1 Desember 2026",
  "image": "assets/img/pasar-tradisional-pagi.jpg",
  "tags": [
   "pertumbuhan ekonomi",
   "perjanjian dagang",
   "investasi",
   "G20"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7264/wamenko-dradjad-paparkan-empat-mesin-pertumbuhan-ekonomi-menuju-2027",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pemerintah-dan-bi-siapkan-lima-jurus-perkuat-industri-padat-karya",
  "category": "Industri",
  "title": "Pemerintah dan BI Siapkan [Lima] Jurus Perkuat Industri Padat Karya",
  "deck": "Pemerintah dan Bank Indonesia menyepakati lima langkah memperkuat sektor padat karya, dari insentif pajak tekstil hingga target kredit Rp600 miliar pada 2027.",
  "date": "1 Desember 2026",
  "image": "assets/img/gudang-bahan-baku.jpg",
  "tags": [
   "padat karya",
   "Bank Indonesia",
   "Rakorpusda",
   "QRIS"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7265/perkuat-sinergi-pusat-dan-daerah-pemerintah-dan-bank-indonesia-sepakati-lima-langkah-pengembangan-sektor-padat-karya",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "adhi-hadapi-pkpu-baru-dari-cv-cahaya-sampurna-di-pn-surabaya",
  "category": "Aksi Korporasi",
  "title": "ADHI Hadapi [PKPU Baru] dari CV Cahaya Sampurna di PN Surabaya",
  "deck": "CV Cahaya Sampurna mendaftarkan permohonan PKPU terhadap ADHI di Pengadilan Niaga PN Surabaya pada 26 November 2026. Perseroan belum menerima pemberitahuan resmi dari pengadilan.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ADHI",
   "PKPU",
   "Adhi Karya",
   "Pengadilan Niaga"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_ADHI_E019_f2cf0297-4283-41c0-85e8-940a0c9efcbc-20261201180230.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-ptpw-2026-akuisisi-anak-usaha-rp7-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose PTPW 2026: [Akuisisi] Anak Usaha Rp7 Miliar",
  "deck": "PTPW menyerahkan materi Public Expose 2026 ke BEI, memuat aset Rp785,5 miliar per September 2026 dan akuisisi entitas anak baru senilai Rp7,02 miliar.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPW",
   "public expose",
   "laporan keuangan",
   "akuisisi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_PTPW_E003_4d9b8787-0ae2-4093-bfda-54ba43ea80eb-20261201172907.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-terstruktur-dr-disesuaikan-usai-adro-bagi-dividen-us-350-juta",
  "category": "Aksi Korporasi",
  "title": "Waran Terstruktur DR [Disesuaikan] usai ADRO Bagi Dividen US$350 Juta",
  "deck": "RHB Sekuritas Indonesia menyesuaikan rasio dan harga pelaksanaan waran terstruktur DR beracuan ADRO, menyusul dividen tunai ADRO senilai US$350 juta yang dibayar 17 Desember 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DR",
   "ADRO",
   "waran terstruktur",
   "dividen"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_DR_E019_428d3aeb-a13e-49e7-9e8f-8de406b58b1d-20261201171126.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "jasa-marga-raih-rating-platinum-di-asrrat-2026",
  "category": "BUMN",
  "title": "Jasa Marga Raih Rating [Platinum] di ASRRAT 2026",
  "deck": "Jasa Marga naik dari rating Gold ke Platinum dalam ASRRAT 2026 atas laporan keberlanjutan 2025, menyusul penerapan tata kelola ESG yang lebih ketat.",
  "date": "1 Desember 2026",
  "image": "assets/img/jasa-marga-raih-rating-platinum-di-asrrat-2026.jpg",
  "imageV": "mx4lncvk",
  "tags": [
   "Jasa Marga",
   "ESG",
   "ASRRAT",
   "BUMN"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481344-jasa-marga-raih-platinum-rating-dalam-ajang-asrrat-2026"
 },
 {
  "slug": "dematerialisasi-lpli-batas-konversi-sks-warkat-hingga-6-mei-2030",
  "category": "Aksi Korporasi",
  "title": "Dematerialisasi LPLI: [Batas] Konversi SKS Warkat hingga 6 Mei 2030",
  "deck": "Star Pacific Tbk mewajibkan pemegang saham berbentuk warkat mengembalikan Surat Kolektif Saham ke PT Sharestar Indonesia untuk dikonversi jadi saham tanpa warkat, batas waktu 6 Mei 2030.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "LPLI",
   "dematerialisasi saham",
   "POJK 9/2025",
   "pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_LPLI_E019_a0e5099c-f163-4ed0-a7d5-98f9b3619f79-20261201164320.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "waran-zp-disesuaikan-imbas-dividen-interim-adro-efektif-9-des",
  "category": "Aksi Korporasi",
  "title": "Waran ZP [Disesuaikan] Imbas Dividen Interim ADRO, Efektif 9 Des",
  "deck": "Harga pelaksanaan dan rasio konversi waran ADROZPCG7A dan ADROZPCM7A disesuaikan menyusul dividen interim ADRO senilai US$350 juta, efektif 9 Desember 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ZP",
   "ADRO",
   "waran terstruktur",
   "dividen interim"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_ZP_E019_a142c226-421a-42c7-9cf5-6d58ba0b5bf7-20261201163203.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penjelasan-volatilitas-cbpe-tak-ada-aksi-korporasi-baru",
  "category": "Aksi Korporasi",
  "title": "Penjelasan Volatilitas CBPE: [Tak Ada] Aksi Korporasi Baru",
  "deck": "Merespons surat Bursa soal lonjakan harga dan transaksi saham 18-26 November, CBPE sebut tidak ada informasi material baru dan pemegang saham utama belum berencana melepas sahamnya.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CBPE",
   "Citra Buana Prasida",
   "Bursa Efek Indonesia",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_CBPE_E023A_0924f534-67b6-4e76-8140-54c1781cd9b7-20261201161133.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-fast-pendapatan-naik-16-ekuitas-susut-40",
  "category": "Aksi Korporasi",
  "title": "Public Expose FAST: Pendapatan Naik 16%, [Ekuitas] Susut 40%",
  "deck": "Materi public expose PT Fast Food Indonesia Tbk (FAST) mencatat pendapatan 9M 2026 naik 16% menjadi Rp4,13 triliun, sementara ekuitas tergerus 39,9% menjadi Rp262 miliar.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FAST",
   "Fast Food Indonesia",
   "public expose",
   "kinerja keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_FAST_E003_d033a277-2c84-4f21-8e72-97438d5d1b48-20261201160111.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-fire-7-desember-laba-balik-positif-rp2-56-miliar",
  "category": "Aksi Korporasi",
  "title": "Public Expose FIRE 7 Desember: [Laba] Balik Positif Rp2,56 Miliar",
  "deck": "FIRE membalik rugi Rp7,92 miliar jadi laba Rp2,56 miliar di sembilan bulan 2026, meski pendapatan turun dan kas menyusut tajam, materi dipaparkan dalam public expose 7 Desember.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FIRE",
   "batu bara",
   "public expose",
   "laporan keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_FIRE_E003_8f16d1c4-9e79-42c9-8142-bfeacd065055-20261201154858.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "surplus-dagang-ri-oktober-susut-jadi-us-1-65-miliar",
  "category": "Perdagangan",
  "title": "Surplus Dagang RI Oktober Susut Jadi [US$1,65 Miliar]",
  "deck": "Surplus turun dari US$3,36 miliar di September menjadi US$1,65 miliar di Oktober, melanjutkan penurunan dua bulan beruntun.",
  "date": "1 Desember 2026",
  "image": "assets/img/teknologi-logistik.jpg",
  "tags": [
   "bps",
   "neraca-dagang",
   "ekspor-impor",
   "ekonomi"
  ],
  "sourceUrl": "https://www.bps.go.id/id/statistics-table",
  "sourceLabel": "Badan Pusat Statistik"
 },
 {
  "slug": "impor-ri-oktober-tembus-us-26-2-miliar",
  "category": "Perdagangan",
  "title": "Impor RI Oktober Tembus [US$26,2 Miliar]",
  "deck": "Nilai impor Oktober 2026 naik 8,03% dari September dan melonjak 20,03% dibanding Oktober tahun lalu.",
  "date": "1 Desember 2026",
  "image": "assets/img/1-050-umkm-di-20-provinsi-didampingi-raih-sertifikasi-halal.jpg",
  "tags": [
   "impor",
   "bps",
   "perdagangan",
   "ekonomi"
  ],
  "sourceUrl": "https://www.bps.go.id/id/statistics-table",
  "sourceLabel": "Badan Pusat Statistik"
 },
 {
  "slug": "akpi-public-expose-4-desember-laba-bersih-naik-ke-rp110-7-miliar",
  "category": "Aksi Korporasi",
  "title": "AKPI [Public Expose] 4 Desember: Laba Bersih Naik ke Rp110,7 Miliar",
  "deck": "Materi paparan publik AKPI menunjukkan laba bersih sembilan bulan 2026 melonjak ke Rp110,7 miliar dari Rp3,2 miliar setahun sebelumnya, menjelang paparan publik 4 Desember 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AKPI",
   "Argha Karya Prima",
   "public expose",
   "kemasan fleksibel"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_AKPI_E003_5f9609eb-4592-4591-a5f4-5b8fd3afedb0-20261201152548.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dividen-interim-bnga-rp53-59-per-saham-cair-16-desember",
  "category": "Aksi Korporasi",
  "title": "Dividen Interim BNGA Rp53,59 per Saham, [Cair] 16 Desember",
  "deck": "CIMB Niaga membagikan dividen interim Rp53,59 per saham senilai sekitar Rp1,35 triliun, dibayarkan 16 Desember 2026 kepada pemegang saham per 11 Desember.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BNGA",
   "dividen interim",
   "CIMB Niaga",
   "dividen tunai"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_BNGA_E007_35776ce5-710d-4a5c-a78b-1f2b5658f552-20261201151351.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inru-opini-tidak-wajar-rugi-semester-i-us-125-6-juta",
  "category": "Aksi Korporasi",
  "title": "INRU: Opini [Tidak Wajar], Rugi Semester I US$125,6 Juta",
  "deck": "Auditor menyatakan opini tidak wajar atas laporan keuangan interim Toba Pulp Lestari karena ekuitasnya berubah jadi defisiensi modal US$105,7 juta.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INRU",
   "Toba Pulp Lestari",
   "opini tidak wajar",
   "going concern"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-f203f829-b1fd-480f-a27c-115083a0696e-1/FinancialStatement-2026-II-INRU.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-mdln-rugi-bersih-rp908-69-miliar-di-9m26",
  "category": "Aksi Korporasi",
  "title": "Public Expose MDLN: [Rugi] Bersih Rp908,69 Miliar di 9M26",
  "deck": "Materi Public Expose Tahunan 2026 MDLN menunjukkan ekuitas turun dari Rp3,74 triliun ke Rp2,95 triliun dan rugi bersih Rp908,69 miliar pada sembilan bulan 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MDLN",
   "Modernland Realty",
   "Public Expose",
   "Laporan Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_MDLN_E003_f14b725d-924b-4b7f-b841-bc5d2e5431ed-20261201145633.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "saham-psdn-melonjak-34-ke-rp141-perseroan-tak-ada-info-material",
  "category": "Aksi Korporasi",
  "title": "Saham PSDN [Melonjak] 34% ke Rp141, Perseroan: Tak Ada Info Material",
  "deck": "Saham PSDN naik 34,29 persen ke Rp141 pada 27 November 2026 dengan volume transaksi melonjak hampir 13 kali lipat; manajemen sebut tak ada info material.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PSDN",
   "volatilitas saham",
   "UMA",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_PSDN_E023A_305167ee-7a0a-4398-8def-8ff83435016d-20261201142904.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "laporan-keuangan-bapi-kuartal-iii-rugi-melonjak-ke-rp11-7-miliar",
  "category": "Aksi Korporasi",
  "title": "Laporan Keuangan BAPI Kuartal III: [Rugi] Melonjak ke Rp11,7 Miliar",
  "deck": "Rugi bersih BAPI melonjak jadi Rp11,7 miliar dalam sembilan bulan 2026, terutama karena beban bunga baru setelah utang bank Rp40 miliar dialihkan ke utang pihak berelasi.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BAPI",
   "laporan keuangan",
   "properti",
   "utang pihak berelasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-147aeec7-3477-4bfc-aa87-0047ff1da25b-1/FinancialStatement-2026-III-BAPI.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "sukuk-post-tahap-ii-seri-a-c6-gagal-bayar-kupon-rp11-66-miliar",
  "category": "Aksi Korporasi",
  "title": "Sukuk POST Tahap II Seri A-C6: [Gagal Bayar] Kupon Rp11,66 Miliar",
  "deck": "Pos Indonesia menunda pembayaran kupon ke-6 Sukuk Ijarah Tahap II senilai Rp11,66 miliar yang jatuh tempo 27 November 2026 karena kondisi kas belum memungkinkan.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POST",
   "Pos Indonesia",
   "sukuk",
   "gagal bayar"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_POST_E019_65414118-77fb-497b-a877-b5adbc4ad9bf-20261201134305.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "laporan-keuangan-post-2025-ekuitas-anjlok-95-jadi-rp85-6-miliar",
  "category": "Aksi Korporasi",
  "title": "LK 2023 POST Diterbitkan Ulang: [Modal Kerja] Defisit Rp2,57 Triliun",
  "deck": "Pos Indonesia menerbitkan ulang laporan keuangan 2023, kali ini diaudit kantor akuntan berbeda. Auditor temukan modal kerja negatif Rp2,57 triliun dan arus kas operasi minus Rp1,33 triliun di tahun itu.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POST",
   "restatement",
   "laporan keuangan",
   "Pos Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_POST_E019_2b2947a2-f1e4-48b8-a701-610438ea327b-20261201134237.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bps-catat-deflasi-0-04-di-november-2026",
  "category": "Makroekonomi",
  "title": "BPS Catat Deflasi [-0,04%] di November 2026",
  "deck": "Angka ini turun dari 0,22% pada Oktober dan menjadi deflasi kedua dalam enam bulan terakhir, setelah terjadi juga pada Juli 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/petani-sawah.jpg",
  "tags": [
   "inflasi",
   "bps",
   "deflasi",
   "ekonomi"
  ],
  "sourceUrl": "https://www.bps.go.id/id/statistics-table",
  "sourceLabel": "Badan Pusat Statistik"
 },
 {
  "slug": "penumpang-kereta-api-oktober-naik-jadi-51-24-juta",
  "category": "Bisnis",
  "title": "Penumpang Kereta Api Oktober Naik Jadi [51,24 Juta]",
  "deck": "Jumlah penumpang kereta api naik 5,55% dari September dan 3,88% dari Oktober 2025, mendekati rekor Juli yang capai 52,12 juta orang.",
  "date": "1 Desember 2026",
  "image": "assets/img/kemasan-produk-gudang.jpg",
  "tags": [
   "bps",
   "kereta api",
   "transportasi",
   "mobilitas"
  ],
  "sourceUrl": "https://www.bps.go.id/id/statistics-table",
  "sourceLabel": "Badan Pusat Statistik"
 },
 {
  "slug": "ekspor-oktober-tembus-27-8-miliar-us",
  "category": "Perdagangan",
  "title": "Ekspor Oktober Tembus [27,8 Miliar US$]",
  "deck": "Nilai ekspor Indonesia naik tipis dari bulan sebelumnya, tapi melonjak 15,08% dibanding Oktober tahun lalu",
  "date": "1 Desember 2026",
  "image": "assets/img/10-merek-kuliner-ri-teken-mou-ekspansi-ke-5-negara.jpg",
  "tags": [
   "ekspor",
   "bps",
   "perdagangan",
   "ekonomi"
  ],
  "sourceUrl": "https://www.bps.go.id/id/statistics-table",
  "sourceLabel": "Badan Pusat Statistik"
 },
 {
  "slug": "indonesia-ue-teken-cepa-tarif-ekspor-nol-mulai-2027",
  "category": "Global",
  "title": "Indonesia-UE Teken CEPA, Tarif Ekspor [Nol] Mulai 2027",
  "deck": "Indonesia dan Uni Eropa menandatangani CEPA dan perjanjian investasi pada 21 November, menargetkan tarif ekspor nol untuk sebagian besar produk mulai Januari 2027.",
  "date": "1 Desember 2026",
  "image": "assets/img/10-produk-umkm-pangan-tembus-rak-ritel-aeon.jpg",
  "tags": [
   "IEU-CEPA",
   "Uni Eropa",
   "Perdagangan",
   "Investasi"
  ],
  "sourceUrl": "https://ekon.go.id/publikasi/detail/7262/menko-airlangga-pacu-dunia-usaha-maksimalkan-peluang-ieu-cepa-jadi-manfaat-ekonomi-konkret",
  "sourceLabel": "Kementerian Koordinator Bidang Perekonomian"
 },
 {
  "slug": "pnm-turunkan-bunga-kredit-perempuan-ke-8-per-tahun",
  "category": "UMKM",
  "title": "PNM Turunkan Bunga Kredit Perempuan ke [8%] per Tahun",
  "deck": "Lewat program KPPS, PNM memangkas bunga pinjaman ultra mikro bagi perempuan prasejahtera menjadi 8 persen per tahun tanpa jaminan, menyusul arahan Presiden Prabowo Subianto.",
  "date": "1 Desember 2026",
  "image": "assets/img/pnm-turunkan-bunga-kredit-perempuan-ke-8-per-tahun.jpg",
  "imageV": "mx49yjr8",
  "tags": [
   "PNM",
   "UMKM",
   "KPPS",
   "Pembiayaan Perempuan"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481277-lewat-kpps-8-presiden-prabowo-dorong-kemajuan-ekonomi-rakyat"
 },
 {
  "slug": "avia-beli-tanah-gresik-rp26-75-miliar-dari-afiliasi-pabrik-mortar",
  "category": "Aksi Korporasi",
  "title": "AVIA Beli Tanah Gresik Rp26,75 Miliar dari Afiliasi [Pabrik Mortar]",
  "deck": "AVIA membeli tanah 16.776,95 m2 di Gresik dari PT Wotanindo Industrial Nusantara, perusahaan terafiliasi, seharga Rp26,75 miliar untuk pabrik mortar baru.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "AVIA",
   "transaksi afiliasi",
   "akuisisi tanah",
   "Gresik"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_AVIA_E025A_752d0c70-f819-489c-9bb7-ae6db9b28430-20261201121336.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "bni-dan-pertamina-sepakat-kemitraan-esg-di-cop31",
  "category": "BUMN",
  "title": "BNI dan Pertamina [Sepakat] Kemitraan ESG di COP31",
  "deck": "BNI dan Pertamina menandatangani MoU kemitraan ESG dan layanan ESG Advisory di sela COP31 Antalya, bagian dari sinergi BUMN di ekosistem Danantara menuju ekonomi rendah karbon.",
  "date": "1 Desember 2026",
  "image": "assets/img/bni-dan-pertamina-sepakat-kemitraan-esg-di-cop31.jpg",
  "imageV": "mx49ykz6",
  "tags": [
   "BNI",
   "Pertamina",
   "ESG",
   "COP31"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481270-bni-gandeng-pertamina-di-cop31-dorong-transisi-ekonomi-rendah-karbon"
 },
 {
  "slug": "pico-tegaskan-tak-ada-info-material-di-volatilitas-saham",
  "category": "Aksi Korporasi",
  "title": "PICO: [Tegaskan] Tak Ada Info Material di Volatilitas Saham",
  "deck": "PICO menjawab surat permintaan penjelasan Bursa Efek Indonesia soal volatilitas transaksi sahamnya, menegaskan tidak ada informasi material maupun rencana aksi korporasi dalam waktu dekat.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PICO",
   "Pelangi Indah Canindo",
   "Bursa Efek Indonesia",
   "volatilitas saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_PICO_E023A_25e52c09-57aa-43e0-bd01-e00304158e67-20261201111013.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "cuan-jawab-bursa-volatilitas-saham-tanpa-informasi-material-baru",
  "category": "Aksi Korporasi",
  "title": "CUAN Jawab Bursa: [Volatilitas] Saham Tanpa Informasi Material Baru",
  "deck": "CUAN menegaskan tak ada fakta material baru yang menjelaskan gejolak harga sahamnya, menjawab surat permintaan penjelasan BEI tertanggal 24 November 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "CUAN",
   "Petrindo Jaya Kreasi",
   "Volatilitas Saham",
   "Permintaan Penjelasan Bursa"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_CUAN_E023A_4c9b6862-1902-4ce1-972a-483471f26a79-20261201104034.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "byan-komisaris-independen-nurfaizi-suwandi-mundur-29-november",
  "category": "Aksi Korporasi",
  "title": "BYAN: Komisaris Independen Nurfaizi Suwandi [Mundur] 29 November",
  "deck": "Nurfaizi Suwandi mengajukan surat pengunduran diri dari jabatan Komisaris Independen Bayan Resources tertanggal 29 November 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BYAN",
   "Bayan Resources",
   "Komisaris Independen",
   "Tata Kelola"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_BYAN_E019_cd3f0347-cecd-44fc-963d-5957b40691ea-20261201095822.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "smra-kurangi-modal-3-anak-usaha-transaksi-afiliasi-rp31-m",
  "category": "Aksi Korporasi",
  "title": "SMRA Kurangi Modal 3 Anak Usaha [Transaksi Afiliasi] Rp31 M",
  "deck": "Tiga anak usaha SMRA, dua di antaranya patungan dengan Sumitomo Forestry, memangkas modal disetor senilai total Rp31 miliar yang disetujui akhir November 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMRA",
   "transaksi afiliasi",
   "pengurangan modal",
   "Summarecon"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_SMRA_E019_895329d0-6a82-4674-a341-1161bbca1f93-20261201095740.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "inds-transaksi-afiliasi-sewa-7-forklift-listrik-rp1-2-m-tahun",
  "category": "Aksi Korporasi",
  "title": "INDS: [Transaksi Afiliasi] Sewa 7 Forklift Listrik Rp1,2 M/Tahun",
  "deck": "Anak usaha INDS, PT Sinar Indra Nusajaya, menyewa 7 unit forklift listrik dari PT Bagaskoro Mega Langgeng senilai Rp1,2 miliar per tahun, mulai 1 Desember 2026.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "INDS",
   "transaksi afiliasi",
   "Indospring",
   "sewa forklift"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_INDS_E025A_6c2ce110-158a-4a74-bb69-e329c0018cad-20261201095643.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "dart-ke-bursa-tak-ada-informasi-material-di-balik-lonjakan-saham",
  "category": "Aksi Korporasi",
  "title": "DART ke Bursa: [Tak Ada] Informasi Material di Balik Lonjakan Saham",
  "deck": "DART menjawab permintaan penjelasan Bursa atas volatilitas sahamnya: tidak ada informasi material, aktivitas pemegang saham tertentu, atau aksi korporasi yang mendasarinya.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DART"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_DART_E023A_e490a4dd-024e-4e70-9b46-8937ab1d021e-20261201095030.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "harga-emas-antam-turun-rp22-000-ke-rp2-497-000",
  "category": "Bisnis",
  "title": "Harga [Emas Antam] Turun Rp22.000 ke Rp2.497.000",
  "deck": "Harga emas Antam turun Rp22.000 menjadi Rp2.497.000 per gram pada 1 Desember 2026, sementara harga buyback tercatat Rp2.150.000 per gram.",
  "date": "1 Desember 2026",
  "image": "assets/img/harga-emas-antam-turun-rp22-000-ke-rp2-497-000.jpg",
  "imageV": "mx49yl2m",
  "tags": [
   "emas antam",
   "harga emas",
   "logam mulia",
   "buyback emas"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481256-anjlok-di-awal-bulan-harga-emas-antam-hari-ini-1-desember-2026-rp2497000-per-gram"
 },
 {
  "slug": "baja-dematerialisasi-saham-warkat-wajib-dikonversi-ke-bae",
  "category": "Aksi Korporasi",
  "title": "BAJA: [Dematerialisasi] Saham, Warkat Wajib Dikonversi ke BAE",
  "deck": "Saranacentral Bajatama (BAJA) meminta pemegang saham berbentuk warkat atau SKS mengonversi ke saham tanpa warkat lewat BAE, sesuai aturan OJK No. 9/2025.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BAJA",
   "Saranacentral Bajatama",
   "dematerialisasi saham",
   "OJK"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_BAJA_E019_fd654fb7-85fd-42d5-8e12-94609f78999a-20261201091307.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "pemeliharaan-terjadwal-tpia-april-2027-tam-60-90-hari-3-fasilitas",
  "category": "Aksi Korporasi",
  "title": "Pemeliharaan Terjadwal TPIA April 2027: [TAM] 60-90 Hari, 3 Fasilitas",
  "deck": "Chandra Asri Pacific (TPIA) akan menghentikan sementara fasilitas Ethylene, Butadiene, dan sebagian Utility di Cilegon selama 60-90 hari mulai April 2027 untuk pemeliharaan terjadwal rutin.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TPIA",
   "Chandra Asri Pacific",
   "petrokimia",
   "pemeliharaan terjadwal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/20261201_TPIA_E019_1e663121-5b77-4281-8002-0d54dcaf5e18-20261201084829.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "medc-laba-bersih-9-bulan-2026-melonjak-ke-us-424-5-juta",
  "category": "Aksi Korporasi",
  "title": "MEDC: Laba Bersih 9 Bulan 2026 [Melonjak] ke US$424,5 Juta",
  "deck": "Laba bersih MEDC sembilan bulan 2026 naik hampir lima kali lipat menjadi US$424,5 juta, didorong kenaikan pendapatan dan efisiensi operasional.",
  "date": "1 Desember 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MEDC",
   "laporan keuangan",
   "laba bersih",
   "migas"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202612/f-fc525f79-924f-4477-beb2-0b6fbea57335-1/FinancialStatement-2026-III-MEDC.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "penumpang-angkutan-laut-dan-udara-oktober-naik",
  "category": "Makroekonomi",
  "title": "Penumpang Angkutan Laut dan Udara Oktober [Naik]",
  "deck": "BPS mencatat penumpang angkutan laut domestik naik 11,28 persen dan udara domestik naik 10,88 persen pada Oktober 2026, meski data kumulatif Januari-Oktober masih bervariasi antar moda.",
  "date": "1 Desember 2026",
  "image": "assets/img/bendungan.jpg",
  "tags": [
   "BPS",
   "Transportasi",
   "Angkutan Laut",
   "Angkutan Udara"
  ],
  "sourceUrl": "https://www.bps.go.id/id/pressrelease/171626",
  "sourceLabel": "Badan Pusat Statistik"
 },
 {
  "slug": "impor-ri-oktober-naik-20-persen-lampaui-laju-ekspor",
  "category": "Makroekonomi",
  "title": "Impor RI Oktober Naik [20] Persen, Lampaui Laju Ekspor",
  "deck": "Impor Indonesia Oktober 2026 naik 20,03 persen, lebih cepat dari ekspor yang naik 15,08 persen, sehingga surplus dagang kumulatif Januari-Oktober tertahan di US$12,26 miliar.",
  "date": "1 Desember 2026",
  "image": "assets/img/koperasi-desa.jpg",
  "tags": [
   "ekspor",
   "impor",
   "neraca dagang",
   "BPS"
  ],
  "sourceUrl": "https://www.bps.go.id/id/pressrelease/171219",
  "sourceLabel": "Badan Pusat Statistik"
 },
 {
  "slug": "true-jawab-permintaan-bursa-kas-tipis-rp7-64-miliar-site-visit",
  "category": "Aksi Korporasi",
  "title": "TRUE Jawab Permintaan Bursa: Kas Tipis Rp7,64 Miliar [Site Visit]",
  "deck": "TRUE akui pinjaman pemegang saham lampaui plafon tanpa surat komitmen dukungan dana, sementara kas per akhir Oktober 2026 cuma Rp7,64 miliar.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "TRUE",
   "Triniti Dinamik",
   "District East",
   "utang pemegang saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_TRUE_E019_1d7e1296-f420-4bb2-beb3-5d203ae9d7f5-20261130233941.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "runs-lelang-aset-kantor-pusat-tidak-laku-utang-rp11-1-m",
  "category": "Aksi Korporasi",
  "title": "RUNS: Lelang Aset Kantor Pusat [Tidak Laku], Utang Rp11,1 M",
  "deck": "BEI minta penjelasan RUNS soal lelang eksekusi kantor pusat yang gagal terjual, gagal bayar ke BCA, dan gugatan BPJS Ketenagakerjaan.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "RUNS",
   "gagal bayar",
   "BCA",
   "lelang eksekusi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_RUNS_E023A_8d6c5f96-f5c0-4b15-9a37-26126e20146b-20261130233002.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "kur-perumahan-bunga-turun-jadi-6-persen",
  "category": "UMKM",
  "title": "KUR Perumahan Bunga [Turun] Jadi 6 Persen",
  "deck": "Pemerintah memastikan bunga KUR Perumahan turun dari 12 persen menjadi 6 persen per tahun dan penyalurannya bebas pungutan liar.",
  "date": "30 November 2026",
  "image": "assets/img/kur-perumahan-bunga-turun-jadi-6-persen.jpg",
  "imageV": "mx3m8com",
  "tags": [
   "KUR Perumahan",
   "UMKM",
   "Suku Bunga",
   "Perumahan Subsidi"
  ],
  "kreditFoto": "tvOneNews",
  "sourceUrl": "https://www.tvonenews.com/ekonomi/481209-bunga-kur-perumahan-6-persen-pemerintah-dorong-pertumbuhan-umkm"
 },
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
  "slug": "fmfn-wakil-dirut-kisup-wi-mundur-rups-tentukan-nasib",
  "category": "Aksi Korporasi",
  "title": "FMFN: Wakil Dirut Kisup Wi Mundur, [RUPS] Tentukan Nasib",
  "deck": "Wakil Direktur Utama FMFN, Kisup Wi, mengajukan pengunduran diri pada 30 November 2026; keputusan final menunggu RUPS yang tanggalnya belum ditetapkan.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FMFN",
   "pengunduran diri direksi",
   "KB Finansia Multi Finance",
   "RUPS"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_FMFN_E019_2d9ae2f6-1f86-452c-b81d-805bf3de7889-20261130230445.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "wege-9m2026-rugi-bersih-rp108-5-miliar-pendapatan-turun-51",
  "category": "Aksi Korporasi",
  "title": "WEGE 9M2026: [Rugi] Bersih Rp108,5 Miliar, Pendapatan Turun 51%",
  "deck": "Laporan keuangan interim WEGE per September 2026 menunjukkan pendapatan turun separuh dan rugi bersih melebar menjadi Rp108,5 miliar.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "WEGE",
   "laporan keuangan",
   "rugi bersih",
   "konstruksi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/f-f68f5645-92e3-4466-8b72-7f40c344ec0b-1/FinancialStatement-2026-III-WEGE.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "public-expose-pjaa-3-desember-laba-bersih-turun-51-96-yoy",
  "category": "Aksi Korporasi",
  "title": "Public Expose PJAA 3 Desember: Laba Bersih [Turun] 51,96% YoY",
  "deck": "Materi public expose PJAA: laba bersih YTD Oktober 2026 turun 51,96% YoY jadi Rp35,5 miliar, reklamasi Ancol Barat 65 hektar mulai pemilihan mitra.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PJAA",
   "Ancol",
   "kinerja keuangan",
   "reklamasi"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_PJAA_E003_0bd121d0-f59d-4d2b-adab-af26ff012f6d-20261130221253.pdf",
  "sourceLabel": "IDX"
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
  "image": "assets/img/jalur-perakitan.jpg",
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
  "image": "assets/img/kopi-roasting.jpg",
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
  "title": "ASBI Perkuat Modal: [Pinjaman Subordinasi] Rp23 Miliar Tunggu OJK",
  "deck": "ASBI konfirmasi terima Rp85 miliar dari penjualan 99,83% saham BGL ke SIT senilai Rp145,33 miliar, serta ungkap pinjaman subordinasi Rp23 miliar dari pengendali Srihana Utama yang menunggu OJK.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ASBI",
   "BGL",
   "SIT",
   "pinjaman subordinasi"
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
  "slug": "obligasi-sukuk-bwpt-tahap-ii-rp515-7-m-terbit-27-november",
  "category": "Aksi Korporasi",
  "title": "Obligasi & Sukuk BWPT Tahap II Rp515,7 M: [Terbit] 27 November",
  "deck": "BWPT merampungkan penerbitan obligasi Rp161,76 miliar dan sukuk mudharabah Rp353,98 miliar pada 27 November 2026, kupon 9,5-12 persen setahun.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "BWPT",
   "Eagle High Plantations",
   "obligasi",
   "sukuk mudharabah"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_BWPT_E019_6e80de55-1130-4ac6-886e-c6a79dc3f033-20261130170951.pdf",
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
  "slug": "pgun-klarifikasi-uma-tak-ada-rencana-aksi-korporasi",
  "category": "Aksi Korporasi",
  "title": "PGUN Klarifikasi [UMA]: Tak Ada Rencana Aksi Korporasi",
  "deck": "PGUN menyatakan tidak ada fakta material yang belum diungkap dan tidak berencana aksi korporasi dalam tiga bulan ke depan, menanggapi permintaan penjelasan Bursa atas volatilitas sahamnya.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PGUN",
   "Pradiksi Gunatama",
   "UMA",
   "Bursa Efek Indonesia"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_PGUN_E023A_f23243a6-7968-4063-9352-53e634a2c439-20261130160130.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "transaksi-afiliasi-foru-rp555-miliar-pinjaman-ke-borneo-prima",
  "category": "Aksi Korporasi",
  "title": "Transaksi Afiliasi FORU Rp555 Miliar: [Pinjaman] ke Borneo Prima",
  "deck": "FORU meminjamkan hingga Rp555 miliar dana hasil rights issue ke afiliasi Borneo Prima, setara 47,87% ekuitas, tanpa perlu persetujuan RUPS.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "FORU",
   "Transaksi Afiliasi",
   "Transaksi Material",
   "Rights Issue"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_FORU_E019_6bd5d727-2d62-4b1e-9cb7-eda9cf51f791-20261130155434.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "obligasi-sukuk-smii-rp4-61-triliun-dicatatkan-di-bei-21-desember",
  "category": "Aksi Korporasi",
  "title": "Obligasi-Sukuk SMII Rp4,61 Triliun: [Dicatatkan] di BEI 21 Desember",
  "deck": "SMI menerbitkan obligasi tahap III Rp3,37 triliun dan sukuk mudharabah tahap II Rp1,24 triliun, kupon 7,40-8,25 persen per tahun, rating AAA dari Pefindo.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SMII",
   "obligasi",
   "sukuk mudharabah",
   "pasar modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_SMII_E021_cbc20e0b-4e45-4fe0-bbba-7650b26ccd1d-20261130154118.pdf",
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
  "slug": "mlia-tanggapi-bursa-soal-volatilitas-saham-nihil-info-material",
  "category": "Aksi Korporasi",
  "title": "MLIA Tanggapi Bursa soal Volatilitas Saham: [Nihil] Info Material",
  "deck": "MLIA menjawab surat Bursa soal lonjakan volatilitas transaksi sahamnya: tidak ada informasi material, rencana aksi korporasi, maupun perubahan kepemilikan pemegang saham utama atau pengendali.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "MLIA",
   "Mulia Industrindo",
   "Bursa Efek Indonesia",
   "Volatilitas Saham"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_MLIA_E023A_b84dbf98-024b-4b94-b140-2f759981345e-20261130150311.pdf",
  "sourceLabel": "IDX"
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
  "slug": "paparan-publik-sgro-3-desember-laba-bersih-naik-9-ke-rp951-miliar",
  "category": "Aksi Korporasi",
  "title": "Paparan Publik SGRO 3 Desember: [Laba Bersih] Naik 9% ke Rp951 Miliar",
  "deck": "SGRO menjadwalkan paparan publik tahunan 3 Desember 2026, memuat laba bersih 9M26 naik 9% menjadi Rp951 miliar dan rasio utang yang turun tajam.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "SGRO",
   "Paparan Publik",
   "Prime Agri Resources",
   "Kinerja Keuangan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_SGRO_E003_9aed4799-311d-44c8-ba9a-46c9f13b8f84-20261130145702.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "mesop-arto-tahap-i-ii-89-9-juta-opsi-rp2-150-mulai-7-des",
  "category": "Aksi Korporasi",
  "title": "[MESOP] ARTO Tahap I-II: 89,9 Juta Opsi Rp2.150, Mulai 7 Des",
  "deck": "Bank Jago membuka periode pelaksanaan opsi saham karyawan Tahap I dan II Periode II 2026 pada harga Rp2.150 per saham, berlangsung 7 Desember 2026 hingga 25 Januari 2027.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ARTO",
   "Bank Jago",
   "MESOP",
   "Opsi Saham Karyawan"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_ARTO_E019_be5e4d48-8c25-4b6e-a335-dc006347177e-20261130141555.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "rupslb-atic-6-januari-2027-pemanggilan-15-desember",
  "category": "Aksi Korporasi",
  "title": "RUPSLB ATIC 6 Januari 2027: [Pemanggilan] 15 Desember",
  "deck": "ATIC akan menggelar RUPSLB pada 6 Januari 2027. Pemegang saham per 14 Desember 2026 berhak hadir, agenda resmi baru diumumkan 15 Desember 2026.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "ATIC",
   "RUPSLB",
   "Anabatic Technologies",
   "Pasar Modal"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_ATIC_E001_20c03f37-8b24-48d8-9eb2-5220b0acce0d-20261130141351.pdf",
  "sourceLabel": "IDX"
 },
 {
  "slug": "post-koreksi-susunan-pengurus-komisaris-baru-yoedhi-swastanto",
  "category": "Aksi Korporasi",
  "title": "POST Koreksi Susunan Pengurus: [Komisaris] Baru Yoedhi Swastanto",
  "deck": "Pos Indonesia mengoreksi laporan pengurus dan menegaskan Yoedhi Swastanto jadi komisaris baru sejak 7 September 2026, setelah tiga kali ganti Direktur Utama dalam 14 bulan.",
  "date": "30 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "POST",
   "Pos Indonesia",
   "Direksi",
   "Komisaris"
  ],
  "sourceUrl": "https://www.idx.co.id/StaticData/NewsAndAnnouncement/ANNOUNCEMENTSTOCK/From_EREP/202611/20261130_POST_E036_0be70200-0d96-45c9-9671-7ead8e136914-20261130141127.pdf",
  "sourceLabel": "IDX"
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
  "image": "assets/img/100-umkm-pangan-jabar-dilatih-ekspor-taiwan-jadi-target-baru.jpg",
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
  "image": "assets/img/12-proyek-lrt-city-dilanjutkan-danantara-kucurkan-rp456-m.jpg",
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
  "title": "DGIK: Tokyu 25% Tak Wajibkan [Tender Offer], GDK Tetap Pengendali",
  "deck": "Public Expose Tahunan DGIK 2 Desember memastikan Tokyu Construction 25% tak picu tender offer karena GDK tetap pengendali, dan menargetkan kontrak baru Rp2,1-2,3 triliun pada 2027.",
  "date": "27 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "DGIK",
   "Tokyu Construction",
   "Tender Offer",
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
  "image": "assets/img/14-produsen-pangan-ri-teken-mou-ekspor-potensi-us-25-2-juta.jpg",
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
  "image": "assets/img/168-mou-senilai-us-13-2-miliar-diteken-di-tei-ke-41.jpg",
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
  "title": "Public Expose PTPP: [MRA] Rp19 T Efektif, RUPO Lanjutan Desember",
  "deck": "Laporan hasil public expose PTPP mengungkap MRA restrukturisasi utang Rp19 triliun resmi efektif 21 Oktober, RUPO-RUPSU lanjutan digelar akhir Desember untuk upaya cabut suspensi saham.",
  "date": "26 November 2026",
  "image": "assets/img/penanda-keterbukaan-bursa.jpg",
  "tags": [
   "PTPP",
   "Public Expose",
   "MRA",
   "Suspensi Saham"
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
  "image": "assets/img/pedagang-bawang.jpg",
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
 }
];
