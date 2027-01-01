// Rapor Sinyal: buku besar pembacaan arah yang BISA DITAGIH.
//
// Tiap benang Signal Harian menyebut penanda ujinya sendiri (rilis apa, kapan,
// yang membedakan skenario). File ini mencatat tiap klaim itu beserta
// tenggatnya, lalu scripts/rapor-tagih.mjs menagihnya begitu jatuh tempo:
// terkonfirmasi, patah, atau kedaluwarsa, selalu dengan bukti berupa artikel
// arsip sendiri. Yang tidak pernah boleh terjadi: mengubah bunyi klaim setelah
// dicatat. Klaim dikutip apa adanya dari edisinya, salah ya salah.
//
// Entri ber-"isu" datang dari scripts/klaim-arah.mjs: taruhan arah yang
// dicatat SEBELUM tanggal putusannya, bukan dari edisi harian.
//
// JANGAN diedit manual; diisi dan ditagih scripts/rapor-tagih.mjs.
var RAPOR = {
 "diperbarui": "2027-01-02T04:33:32.762+07:00",
 "entri": [
  {
   "id": "2027-01-01-2",
   "edisi": "2027-01-01",
   "benang": "Pasokan minyak diperkuat, klaim cadangan disorot",
   "klaim": "Klarifikasi resmi nanti lebih mungkin hanya menegaskan bahwa selisih angka Padang Pancuran adalah soal istilah reservoir versus sumber daya kontingen seperti sudah dipublikasikan sejak Februari 2025, ketimbang membuka selisih baru yang lebih besar antara klaim yang beredar dan angka yang bisa diambil secara ekonomis.",
   "penanda": "Penjelasan teknis resmi dari Pertamina atau SKK Migas soal Padang Pancuran",
   "tenggat": null,
   "tenggatLabel": "begitu Pertamina atau SKK Migas merilis penjelasan teknis resmi soal Padang Pancuran",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2027-01-01-1",
   "edisi": "2027-01-01",
   "benang": "Target investasi jumbo, realisasi masih tertinggal",
   "klaim": "Pola investasi proyek besar akan terus berulang, yaitu target dan komitmen investasi jumbo (KEK Batang, KEK Tanjung Sauh, delapan pabrik baru Pupuk Indonesia) diumumkan lebih cepat daripada dananya benar-benar mengalir, sehingga sebagian besar realisasi baru akan terjadi beberapa tahun ke depan.",
   "penanda": "Laporan realisasi KEK Batang tahun 2027 senilai Rp9,87 triliun dan progres pembangunan pabrik Pupuk Indonesia di Papua Barat dan Maluku",
   "tenggat": "2027-12-31",
   "tenggatLabel": "laporan realisasi KEK Batang tahun 2027 senilai Rp9,87 triliun",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-30-3",
   "edisi": "2026-12-30",
   "benang": "Restrukturisasi BUMN karya, tuntas di atas kertas",
   "klaim": "Restrukturisasi administratif yang sudah rampung lebih mungkin memulihkan kepercayaan dan membuka jalan keluar suspensi bagi emiten seperti ADHI, sementara beban utang riil yang belum membaik membuat masalah PTPP dan POST berlanjut ke 2027.",
   "penanda": "Keputusan RUPO/RUPSu PTPP serta keputusan BEI atas status suspensi saham dalam daftar 86 saham berpotensi delisting",
   "tenggat": "2027-03-31",
   "tenggatLabel": "ditarget kuartal I 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-30-2",
   "edisi": "2026-12-30",
   "benang": "Aset BUMN mengalir ke Danantara dan InJourney",
   "klaim": "Arah konsolidasi aset non inti BUMN ke Danantara dan InJourney kemungkinan berlanjut hingga awal 2027.",
   "penanda": "Ada tidaknya transaksi pelepasan aset serupa dari BUMN karya lain yang masih dalam proses pemulihan suspensi",
   "tenggat": null,
   "tenggatLabel": "berlanjut ke awal 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-30-1",
   "edisi": "2026-12-30",
   "benang": "Rupiah terlemah, tekanan naikkan harga BBM menguat",
   "klaim": "Pelemahan rupiah ke titik terendah 2026 dan membengkaknya realisasi subsidi energi mengarahkan situasi ke penyesuaian harga BBM bersubsidi seperti Pertalite dan Solar dalam waktu dekat.",
   "penanda": "Keputusan resmi pemerintah soal harga baru Pertalite dan Solar, atau besaran pagu subsidi energi dalam APBN 2027",
   "tenggat": null,
   "tenggatLabel": "keputusan resmi pemerintah soal harga baru Pertalite dan Solar atau besaran pagu subsidi energi dalam APBN 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-29-3",
   "edisi": "2026-12-29",
   "benang": "Energi aman, pangan segar masih bergejolak",
   "klaim": "Kenaikan harga cabai lebih mungkin mereda karena penyebabnya gangguan distribusi musiman akibat libur, bukan kerusakan struktural pasokan.",
   "penanda": "Pemantauan harga pangan strategis oleh Bapanas atau Kemendag serta rilis inflasi Desember dari BPS",
   "tenggat": null,
   "tenggatLabel": "awal Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-29-2",
   "edisi": "2026-12-29",
   "benang": "Pembiayaan kecil terus diperlonggar jelang Nataru",
   "klaim": "Akses pembiayaan untuk pekerja berpenghasilan rendah dan UMKM terus diperlonggar menjelang tahun baru.",
   "penanda": "Angka realisasi penyaluran Kredit Industri Padat Karya setelah aturan baru berlaku",
   "tenggat": null,
   "tenggatLabel": "setelah aturan baru berlaku pada awal 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-29-1",
   "edisi": "2026-12-29",
   "benang": "Aset dijual, bukan utang yang dilunasi",
   "klaim": "Kewajiban utang PTPP ditangani lewat restrukturisasi dan penjualan aset, bukan pelunasan dari kas operasional.",
   "penanda": "Hasil RUPO-RUPSu PTPP yang diumumkan 30 Desember dan rampung-tidaknya pembelian saham dua hotel oleh InJourney dari Hotel Indonesia Natour",
   "tenggat": "2026-12-31",
   "tenggatLabel": "InJourney merampungkan pembelian saham hotel paling lambat 31 Desember, sebelum tahun berganti",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "arah-go-private-emiten-2026-12-31",
   "edisi": null,
   "isu": "go-private-emiten",
   "isuNama": "Gelombang Go Private",
   "benang": "Apakah gelombang emiten keluar dari bursa berlanjut?",
   "cabang": "Mereda",
   "klaim": "Gelombang go private di Bursa Efek Indonesia mereda pada akhir Desember 2026, karena proses yang sudah berjalan seperti SMCB, IGAR, HITS, OCAP, dan EPAC mendekati penyelesaian tanpa disusul pengajuan rencana go private sukarela baru dari emiten lain.",
   "penanda": "Yang perlu dipantau berikutnya adalah rampungnya proses tender offer wajib oleh PT Triple Berkah Bersama yang belum punya tenggat pasti di dokumen ini, efektifnya penghentian segmen kemasan konvensional pada 31 Desember 2026, dan realisasi…",
   "tenggat": "2026-12-31",
   "tenggatLabel": "31 Desember 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "arah-gagal-bayar-emiten-2026-12-31",
   "edisi": null,
   "isu": "gagal-bayar-emiten",
   "isuNama": "Gagal Bayar dan Restrukturisasi Utang",
   "benang": "Apakah gagal bayar surat utang emiten meluas, atau tetap kasus per kasus?",
   "cabang": "Meluas ke lebih banyak emiten",
   "klaim": "Hingga akhir Desember 2026, gagal bayar surat utang korporasi meluas ke lebih banyak emiten, bukan lagi terbatas pada segelintir penerbit yang sudah lama bermasalah.",
   "penanda": "Namun untuk pokoknya, perseroan mengajukan perpanjangan jadwal pelunasan dari 28 Desember 2026 menjadi 28 Desember 2027, perubahan tingkat bunga, serta permohonan pengesampingan ketentuan rasio keuangan untuk tahun buku yang berakhir 31…",
   "tenggat": "2026-12-31",
   "tenggatLabel": "31 Desember 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-28-3",
   "edisi": "2026-12-28",
   "benang": "Pertumbuhan daerah jadi argumen jawab kritik",
   "klaim": "Pertumbuhan dan investasi daerah, seperti Batam, dipakai pemerintah sebagai argumen utama untuk menjawab kritik publik soal kondisi ekonomi.",
   "penanda": "Realisasi sisa target investasi Batam Rp10,3 triliun dari total Rp70 triliun di triwulan IV, lewat rilis realisasi investasi tahunan BKPM",
   "tenggat": "2027-01-31",
   "tenggatLabel": "rilis realisasi investasi tahunan BKPM, biasanya awal akhir Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-28-2",
   "edisi": "2026-12-28",
   "benang": "Komoditas tambang topang surplus dagang",
   "klaim": "Arahnya menguat, dengan sektor tambang menjadi salah satu penopang utama surplus perdagangan yang terus naik enam periode beruntun.",
   "penanda": "Rilis data ekspor November dari BPS",
   "tenggat": "2027-01-10",
   "tenggatLabel": "rilis data ekspor November dari BPS awal Januari",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-28-1",
   "edisi": "2026-12-28",
   "benang": "Utang jatuh tempo diperpanjang, bukan dilunasi",
   "klaim": "Restrukturisasi utang WIKA, BUMA, dan ADCP menunjukkan arah penundaan berjenjang alih-alih pelunasan, menandakan tekanan arus kas di segmen konstruksi dan jasa tambang belum mereda.",
   "penanda": "Keputusan kreditur ADCP atas permohonan keringanan covenant",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-24-3",
   "edisi": "2026-12-24",
   "benang": "Komoditas Primer: Volume Naik, Nilai Tertahan",
   "klaim": "Skenario yang lebih mungkin dalam jangka pendek adalah deselerasi nilai tambah sektor primer berlanjut, karena kuota sawit baru baru efektif 2027 dan verifikasi ISPO perlu waktu, sementara data KKP sampai triwulan III 2026 sudah menunjukkan tren turun nyata.",
   "penanda": "Rilis PDB sektor perikanan triwulan IV 2026 oleh BPS serta data realisasi ekspor sawit berkuota baru",
   "tenggat": "2027-02-10",
   "tenggatLabel": "rilis PDB sektor perikanan triwulan IV 2026 oleh BPS awal Februari 2027 serta data realisasi ekspor sawit berkuota baru pada awal 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-24-2",
   "edisi": "2026-12-24",
   "benang": "Kontrak Energi Terbarukan Melaju Cepat",
   "klaim": "Jarak dua belas hari antar gelombang kontrak PLN menunjukkan percepatan kontrak energi terbarukan sudah berjalan nyata.",
   "penanda": "Tanggal commercial operation date pembangkit 95 megawatt tersebut serta hasil awal uji tanam sorgum di Blora",
   "tenggat": null,
   "tenggatLabel": "tanggal commercial operation date pembangkit 95 megawatt tersebut serta hasil awal uji tanam sorgum di Blora",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-24-1",
   "edisi": "2026-12-24",
   "benang": "Investasi Jadi Tumpuan Redam Tekanan Rupiah",
   "klaim": "Arah ke depan sudah jelas mengarah pada akselerasi proyek investasi berskala besar seperti KEK Galang Batang sebagai jalur utama meredam tekanan rupiah, ketimbang mengandalkan ekspor atau belanja negara.",
   "penanda": "Laporan realisasi investasi riil KEK Galang Batang pada periode berikutnya, apakah mendekati skala Rp166,93 triliun atau masih tertahan seperti rasio sekarang",
   "tenggat": null,
   "tenggatLabel": "periode berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-23-3",
   "edisi": "2026-12-23",
   "benang": "Ekspor Pertanian Digenjot, Buktinya Masih Tahap Awal",
   "klaim": "Dorongan diversifikasi ekspor pertanian terus disuarakan, sementara pembuktian riil berupa volume dan nilai kirim baru akan terlihat beberapa bulan mendatang.",
   "penanda": "Realisasi volume ekspor durian segar begitu pengiriman pertama ke Tiongkok berjalan, serta hasil panen kedelai varietas baru pada akhir musim tanam Juni-September 2027",
   "tenggat": "2027-09-30",
   "tenggatLabel": "akhir musim tanam Juni-September 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-23-2",
   "edisi": "2026-12-23",
   "benang": "Kredit Perbankan Tumbuh Lebih Kencang dari Simpanan",
   "klaim": "Skenario pertama yang lebih mungkin saat ini adalah laju kredit yang banyak ditopang program berpenjaminan pemerintah tetap aman bagi likuiditas perbankan, dibanding skenario kedua berupa rasio kredit terhadap simpanan yang kian ketat dan mendorong kenaikan bunga dana pihak ketiga tahun depan.",
   "penanda": "Rilis data uang beredar dan kredit Desember 2026 dari Bank Indonesia",
   "tenggat": "2027-01-10",
   "tenggatLabel": "biasanya awal Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-23-1",
   "edisi": "2026-12-23",
   "benang": "Restrukturisasi Utang BUMN Karya Terus Berjalan",
   "klaim": "Jalur restrukturisasi bertahap sebagai penyelesaian gagal bayar BUMN karya terus berjalan dan punya titik keluar, seperti yang baru dibuktikan WSKT.",
   "penanda": "Apakah WIKA mampu membayar kupon pertama sesuai jadwal baru pasca-restrukturisasi, dan apakah ADHI menempuh langkah restrukturisasi serupa untuk obligasinya yang telat bayar",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-22-3",
   "edisi": "2026-12-22",
   "benang": "Stok Pangan Aman, Tapioka Jadi Pengecualian",
   "klaim": "Arahnya cenderung stabil secara umum menjelang Nataru, dengan tekanan yang masih bersifat lokal dan musiman alih-alih meluas ke komoditas pangan utama.",
   "penanda": "Pergerakan harga riil di pasar selama libur Natal dan Tahun Baru.",
   "tenggat": null,
   "tenggatLabel": "selama libur Natal dan Tahun Baru dalam beberapa hari ke depan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-22-2",
   "edisi": "2026-12-22",
   "benang": "Jurang Kas Emiten Kian Lebar",
   "klaim": "Pola ini melanjutkan benang kemarin soal jurang kas yang melebar, dengan emiten mapan makin leluasa memenuhi kewajiban sementara emiten kecil menumpuk tanda tekanan.",
   "penanda": "Laporan keuangan penuh 2026 KLIN dan perkembangan RUPS di DFAM maupun KRYA.",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-22-1",
   "edisi": "2026-12-22",
   "benang": "Kendali Negara atas Ekspor SDA Diperketat",
   "klaim": "Arahnya jelas menuju kontrol negara yang lebih ketat atas komoditas ekspor strategis, melanjutkan pola pengetatan ekspor yang sudah terlihat kemarin.",
   "penanda": "Respons eksportir batu bara, sawit, dan feroaloi begitu portal Danantara benar-benar berjalan pada 1 Januari 2027.",
   "tenggat": "2027-01-01",
   "tenggatLabel": "portal Danantara benar-benar berjalan pada 1 Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-21-2",
   "edisi": "2026-12-21",
   "benang": "Kendali ekspor diperketat di tengah bayang tekanan migas",
   "klaim": "NADI dan jalur transaksi langsung Rupiah-Renminbi lebih bersifat memperkuat kendali lebih awal, bukan respons atas krisis yang sudah terjadi, kecuali harga minyak dunia terus naik dan defisit transaksi berjalan melebar signifikan, yang akan mengubahnya jadi instrumen pertahanan aktif terhadap tekanan rupiah dan arus modal keluar.",
   "penanda": "Rilis neraca transaksi berjalan triwulan IV 2026 oleh Bank Indonesia serta laporan kepatuhan eksportir ke Portal NADI.",
   "tenggat": "2027-02-10",
   "tenggatLabel": "rilis neraca transaksi berjalan triwulan IV 2026 oleh Bank Indonesia yang biasanya terbit awal Februari 2027, serta laporan kepatuhan eksportir ke NADI yang mulai berlaku 1 Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-21-1",
   "edisi": "2026-12-21",
   "benang": "Jurang kas emiten besar dan kecil melebar",
   "klaim": "Kesenjangan antara emiten besar yang mapan secara kas dan emiten kecil-menengah yang kian tertekan akan terus melebar.",
   "penanda": "Pelunasan obligasi BUMA pada 28 Desember sebagai ukuran pertama apakah tekanan kas berhenti di situ atau meluas ke laporan kuartal IV awal tahun depan.",
   "tenggat": "2026-12-28",
   "tenggatLabel": "pelunasan obligasi BUMA pada 28 Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "arah-gagal-bayar-emiten-2026-12-28",
   "edisi": null,
   "isu": "gagal-bayar-emiten",
   "isuNama": "Gagal Bayar dan Restrukturisasi Utang",
   "benang": "Apakah gagal bayar surat utang emiten meluas, atau tetap kasus per kasus?",
   "cabang": "Tetap kasus per kasus",
   "klaim": "Hingga keputusan RUPO dan RUPSU pada 28 Desember 2026, gagal bayar surat utang korporasi tetap terbatas pada emiten yang sudah lama bermasalah seperti WIKA dan BUMA, tanpa ada penerbit baru yang ikut gagal bayar untuk pertama kalinya.",
   "penanda": "Yang perlu dipantau berikutnya adalah pelunasan Obligasi I BUMA Tahun 2023 Seri B pada 28 Desember 2026 sebagai ujian terdekat, hasil pembahasan penjadwalan ulang pinjaman perbankan yang ditargetkan selesai tahun depan, dan pelunasan…",
   "tenggat": "2026-12-28",
   "tenggatLabel": "28 Desember 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "obligasi-bold01b-jatuh-tempo-perpanjangan-pokok-diajukan-ke-rupo",
    "judul": "Obligasi BOLD01B Jatuh Tempo: Perpanjangan Pokok Diajukan ke RUPO",
    "tanggal": "28 Desember 2026",
    "alasan": "Pada 28 Desember 2026 BUMA (BOLD01B) gagal melunasi penuh pokok obligasi dan mengajukan perpanjangan ke RUPO, sejalan dengan rangkaian gagal bayar WIKA (RUPO/RUPSU 22 Desember), sementara tidak ada artikel arsip yang menunjukkan penerbit baru di luar WIKA dan BUMA ikut gagal bayar untuk pertama kalinya."
   }
  },
  {
   "id": "2026-12-18-3",
   "edisi": "2026-12-18",
   "benang": "Tekanan keuangan emiten kecil-menengah berlanjut",
   "klaim": "Tekanan keuangan masih menumpuk di lapisan emiten kecil dan menengah dan berlanjut dari hari-hari sebelumnya.",
   "penanda": "Apakah pelunasan obligasi BUMA oleh DOID berjalan sesuai jadwal pada 28 Desember 2026 atau butuh langkah tambahan menjelang jatuh tempo utang 2027.",
   "tenggat": "2026-12-28",
   "tenggatLabel": "pelunasan obligasi BUMA pada 28 Desember 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "obligasi-bold01b-jatuh-tempo-perpanjangan-pokok-diajukan-ke-rupo",
    "judul": "Obligasi BOLD01B Jatuh Tempo: Perpanjangan Pokok Diajukan ke RUPO",
    "tanggal": "28 Desember 2026",
    "alasan": "Artikel ini melaporkan BUMA (penerbit BOLD01B) tidak langsung melunasi pokok Rp200,57 miliar yang jatuh tempo dan malah mengajukan perpanjangan ke RUPO, menunjukkan butuh langkah tambahan sesuai penanda uji."
   }
  },
  {
   "id": "2026-12-18-2",
   "edisi": "2026-12-18",
   "benang": "Target pertumbuhan 6 persen versus proyeksi luar",
   "klaim": "Stimulus Rp31,7 triliun dan lima agenda reformasi struktural akan mendorong momentum yang sudah naik enam periode berturut-turut sehingga pertumbuhan 2027 mendekati target pemerintah 6 persen, bukan mentok di kisaran proyeksi internasional 5,3-5,4 persen.",
   "penanda": "Rilis pertumbuhan ekonomi triwulan IV 2026 oleh BPS, serta kecepatan realisasi belanja stimulus Rp31,7 triliun dan progres lima agenda reformasi struktural.",
   "tenggat": "2027-02-10",
   "tenggatLabel": "awal Februari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-18-1",
   "edisi": "2026-12-18",
   "benang": "Investasi dan integrasi dagang asing makin cepat",
   "klaim": "Proses masuknya modal dan kendali asing ke pasar Indonesia berjalan lebih cepat dan lebih sering dibanding sebelumnya.",
   "penanda": "Rampungnya syarat-syarat transaksi Suzuyo-GTRA dan ratifikasi IEU-CEPA oleh parlemen nasional negara anggota Uni Eropa lainnya.",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "arah-pembatasan-pertalite-2026-12-31",
   "edisi": null,
   "isu": "pembatasan-pertalite",
   "isuNama": "Pembatasan Subsidi BBM",
   "benang": "Apakah pembatasan pembelian BBM subsidi benar-benar berlaku pada jadwal yang diumumkan?",
   "cabang": "Ditunda",
   "klaim": "Pembatasan pembelian Pertalite bagi kelompok desil 9-10 batal berlaku pada 31 Desember 2026 karena rencana itu tertahan di tahap validasi data sejak September dan pemerintah malah mengalihkannya ke rencana pemangkasan kuota BBM subsidi yang baru dijadwalkan mulai 2027, sementara pola pembelian subsidi tetap berjalan seperti biasa.",
   "penanda": "Pemerintah sendiri sudah menetapkan bahwa harga BBM bersubsidi tidak akan dinaikkan setidaknya sampai 31 Desember 2026.",
   "tenggat": "2026-12-31",
   "tenggatLabel": "31 Desember 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-17-3",
   "edisi": "2026-12-17",
   "benang": "Celah Akses dan Perlindungan Keuangan Digital",
   "klaim": "Akses ke layanan keuangan dan transaksi digital sudah meluas lebih cepat daripada pemahaman dan perlindungan penggunanya.",
   "penanda": "Respons resmi OJK atas desakan evaluasi bunga pinjaman daring",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-17-2",
   "edisi": "2026-12-17",
   "benang": "Tekanan Keuangan di Emiten Kecil Kian Menumpuk",
   "klaim": "Sinyal tekanan keuangan di emiten kecil yang muncul pada edisi kemarin berlanjut dan makin tajam, arahnya konsisten menebal ke tekanan yang makin berat.",
   "penanda": "Hasil public expose 22 Desember, saat ADCP, DOOH, dan DPNS memaparkan rencana lanjutan mereka",
   "tenggat": "2026-12-22",
   "tenggatLabel": "public expose 22 Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-17-1",
   "edisi": "2026-12-17",
   "benang": "Investasi Asing dan Proyek Masela Menuju Keputusan Final",
   "klaim": "Arus investasi asing ke Indonesia terus bergerak lewat beberapa jalur sekaligus, melanjutkan pola yang sudah terlihat pada edisi kemarin.",
   "penanda": "Kabar resmi keputusan investasi akhir (final investment decision) proyek gas Masela oleh INPEX",
   "tenggat": "2027-01-31",
   "tenggatLabel": "paling lambat Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-16-2",
   "edisi": "2026-12-16",
   "benang": "Klarifikasi Bursa: Dua Emiten Pastikan Status Tak Berubah",
   "klaim": "Status dasar DKFT dan ANJT tetap seperti semula di atas kertas, karena klarifikasi keduanya ke bursa hanya berisi koreksi administratif dan pernyataan menunggu, bukan perubahan posisi keuangan atau kepemilikan yang sesungguhnya, sampai ada bukti sebaliknya.",
   "penanda": "Laporan bulanan DKFT periode Desember 2026 yang menunjukkan konsistensi data yang dikoreksi, serta laporan penjualan First Resources Limited berikutnya yang menunjukkan dampak hilangnya Nestlé dan Bunge terhadap angka penjualan ANJT",
   "tenggat": null,
   "tenggatLabel": "laporan bulanan DKFT periode Desember 2026 serta laporan penjualan First Resources Limited berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-16-1",
   "edisi": "2026-12-16",
   "benang": "Kepastian Tarif AS Berhadapan dengan Tekanan ESG Sawit",
   "klaim": "Isu tudingan deforestasi dan ESG yang membuat Nestlé dan Bunge menyetop pembelian dari First Resources Limited kemungkinan besar akan tetap terkonsentrasi pada First Resources Limited sendiri dan tidak menjalar ke eksportir sawit Indonesia lainnya.",
   "penanda": "Data ekspor November 2026 yang dirilis BPS, atau pernyataan rantai pasok dari pembeli global lain soal penjauhan dari kelompok usaha yang disorot Rainforest Action Network",
   "tenggat": "2027-01-10",
   "tenggatLabel": "data ekspor November 2026 yang biasanya dirilis BPS awal Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-15-3",
   "edisi": "2026-12-15",
   "benang": "KPPU Percepat Tiga Perkara Persaingan Usaha Sekaligus",
   "klaim": "Naiknya status tiga perkara berbeda ke tahap lanjutan pada hari yang sama menunjukkan pola intensitas pengawasan KPPU yang meningkat serentak di beberapa sektor, bukan soal siapa benar atau salah dalam perkara itu sendiri.",
   "penanda": "Putusan pertama dari salah satu ketiga perkara itu begitu Pemeriksaan Lanjutan rampung.",
   "tenggat": null,
   "tenggatLabel": "begitu Pemeriksaan Lanjutan rampung",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-15-2",
   "edisi": "2026-12-15",
   "benang": "Dolar Menguat, Harga Emas Tertekan di Dua Front",
   "klaim": "Tekanan dolar AS yang menguat sedang menjalar dari acuan harga ekspor ke harga pasar domestik emas, menekan harga emas di dua front sekaligus.",
   "penanda": "Pergerakan imbal hasil obligasi AS dalam beberapa hari ke depan serta penetapan HPE emas periode awal Januari 2027.",
   "tenggat": "2027-01-01",
   "tenggatLabel": "penetapan HPE emas periode awal Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-15-1",
   "edisi": "2026-12-15",
   "benang": "Koperasi Didorong Jadi Infrastruktur Ekonomi Mikro",
   "klaim": "Dua kebijakan yang berjalan sekaligus hari ini menunjukkan arah yang sama, yaitu menjadikan koperasi tulang punggung ekonomi mikro, baik lewat unit baru Kopdes Merah Putih maupun jaringan koperasi aktif yang sudah berjalan sebagai agregator ekspor UMKM.",
   "penanda": "Laporan Kemenkop berikutnya soal berapa banyak dari sekitar 19.000 unit Kopdes yang tersisa akhirnya ikut beroperasi.",
   "tenggat": null,
   "tenggatLabel": "laporan Kemenkop berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-12-3",
   "edisi": "2026-12-12",
   "benang": "Klaim Sentimen Positif Belum Terbukti di Data Pasar",
   "klaim": "Pelemahan IHSG dan rupiah hari ini lebih mungkin masih dipengaruhi faktor lain ketimbang ketidakpastian politik, sehingga efek sentimen positif dari terpilihnya Wapres baru lewat aklamasi MPR baru akan terlihat setelah proses pelantikan berjalan penuh, dibuktikan jika IHSG dan rupiah berbalik menguat begitu pelantikan selesai.",
   "penanda": "Penutupan IHSG pada hari-hari perdagangan pekan depan",
   "tenggat": "2026-12-19",
   "tenggatLabel": "pekan depan, 15 sampai 19 Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-12-2",
   "edisi": "2026-12-12",
   "benang": "Penjualan Mobil Nyaris Capai Target, SPKLU Tertinggal",
   "klaim": "Pertumbuhan pasar mobil nasional secara total tampak akan mencapai target tahunan GAIKINDO 850.000 unit, sementara transisi ke kendaraan listrik tertahan karena rasio SPKLU terhadap mobil listrik masih jauh dari target pemerintah 1:17.",
   "penanda": "Data penambahan jumlah SPKLU dan penjualan mobil listrik pada akhir tahun",
   "tenggat": "2026-12-31",
   "tenggatLabel": "akhir tahun",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-12-1",
   "edisi": "2026-12-12",
   "benang": "WIKA Tambah Gagal Bayar di Tengah Tenggat Desember",
   "klaim": "Tekanan arus kas WIKA terus berlanjut, ditandai bertambahnya pos gagal bayar (kelalaian bagi hasil ke-21 Seri C menyusul kelalaian ke-20 dan Dana Sukuk Seri B), dan arah selanjutnya akan ditentukan oleh apakah pemegang sukuk menyepakati restrukturisasi atau perpanjangan waktu bayar dalam RUPSU.",
   "penanda": "Hasil RUPSU pemegang sukuk WIKA soal restrukturisasi atau perpanjangan waktu bayar",
   "tenggat": "2026-12-21",
   "tenggatLabel": "RUPSU 21 Desember 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "rupsu-wika-21-desember-restrukturisasi-sukuk-ii-disetujui-98-3",
    "judul": "RUPSU WIKA 21 Desember: Restrukturisasi Sukuk II Disetujui 98,3%",
    "tanggal": "23 Desember 2026",
    "alasan": "RUPSU 21 Desember mengonfirmasi pemegang sukuk menyetujui restrukturisasi (98,3% dan 87%) sekaligus perpanjangan jatuh tempo hingga 2036, sesuai penanda uji klaim."
   }
  },
  {
   "id": "arah-gagal-bayar-emiten-2026-12-14",
   "edisi": null,
   "isu": "gagal-bayar-emiten",
   "isuNama": "Gagal Bayar dan Restrukturisasi Utang",
   "benang": "Apakah gagal bayar surat utang emiten meluas, atau tetap kasus per kasus?",
   "cabang": "Meluas ke lebih banyak emiten",
   "klaim": "Gagal bayar surat utang emiten meluas, tidak lagi terbatas pada WIKA, karena penerbit lain seperti BUMA, DOID, Pos Indonesia, dan RUNS juga mencatat gagal bayar kupon atau gagal dalam upaya restrukturisasi menjelang 14 Desember 2026.",
   "penanda": "Jadwal rapat yang semula ditetapkan Senin, 14 Desember 2026 pukul 14.00 WIB, diubah menjadi Senin, 21 Desember 2026 pukul 11.00 WIB.",
   "tenggat": "2026-12-14",
   "tenggatLabel": "14 Desember 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "doid-lunasi-obligasi-28-desember-dana-2027-diproyeksi-kurang",
    "judul": "DOID Lunasi Obligasi 28 Desember, Dana 2027 Diproyeksi Kurang",
    "tanggal": "18 Desember 2026",
    "alasan": "Artikel ini dan fitch-bold-16-des-turunkan-peringkat-ke-cc-obligasi-ke-c-idn menunjukkan pemegang obligasi/sukuk terkait DOID-BUMA (BOLD) menolak mayoritas usulan restrukturisasi utang sehingga peringkat kreditnya diturunkan ke CC/C, mengonfirmasi gagal bayar/gagal restrukturisasi meluas di luar WIKA."
   }
  },
  {
   "id": "2026-12-11-2",
   "edisi": "2026-12-11",
   "benang": "Bursa Pelototi Volatilitas MRAT dan EKAD",
   "klaim": "Lonjakan harga saham MRAT dan EKAD berasal dari aktivitas transaksi pasar, bukan perubahan fundamental yang sedang disembunyikan perusahaan.",
   "penanda": "Tindak lanjut BEI berupa notasi khusus atau Unusual Market Activity jika volatilitas berlanjut setelah surat balasan resmi 9 Desember 2026",
   "tenggat": null,
   "tenggatLabel": "jika volatilitas berlanjut setelah bantahan resmi ini",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-11-1",
   "edisi": "2026-12-11",
   "benang": "CBRE dan NIRO Hadapi Tenggat Modal Desember",
   "klaim": "Tekanan modal yang membesar pada CBRE dan NIRO akan terjawab arahnya, mereda atau justru melebar, lewat hasil RUPSLB ketiga CBRE dan kelancaran pembayaran MTN NIRO.",
   "penanda": "Hasil RUPSLB ketiga CBRE pada 16 Desember 2026 dan kelancaran pembayaran MTN Rp750 miliar NIRO yang jatuh tempo 21 Desember 2026",
   "tenggat": "2026-12-21",
   "tenggatLabel": "RUPSLB ketiga CBRE pada 16 Desember 2026 dan jatuh tempo MTN NIRO pada 21 Desember 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-10-2",
   "edisi": "2026-12-10",
   "benang": "Diversifikasi Pasar Ekspor Makin Konkret",
   "klaim": "Pasar ekspor Indonesia tidak lagi bersandar pada tujuan tradisional saja, sebagaimana ditunjukkan oleh kenaikan 16,26 persen ekspor rempah ke Taiwan dan target pemberlakuan I-EU CEPA, dan momentum diversifikasi ini akan berlanjut dengan rampungnya ratifikasi I-EU CEPA sebelum tenggatnya.",
   "penanda": "Rampung atau tidaknya ratifikasi I-EU CEPA sebelum berlaku",
   "tenggat": "2027-01-01",
   "tenggatLabel": "tenggat 1 Januari 2027 yang disebut pemerintah sendiri",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-10-1",
   "edisi": "2026-12-10",
   "benang": "Validasi Eksternal Perkuat Optimisme Pertumbuhan",
   "klaim": "Optimisme terhadap pertumbuhan ekonomi RI 2026, yang disokong oleh revisi naik proyeksi ADB (5,2 ke 5,4 persen) dan Bank Dunia (5,0 ke 5,3 persen) serta melebarnya kewajiban neto investasi internasional RI akibat derasnya modal asing masuk, akan terus berlanjut dan terkonfirmasi.",
   "penanda": "Rilis pertumbuhan ekonomi triwulan IV 2026 oleh BPS",
   "tenggat": "2027-02-10",
   "tenggatLabel": "diperkirakan terbit awal Februari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-08-2",
   "edisi": "2026-12-08",
   "benang": "Pasar Ekspor Melebar, Arus Komoditas Tetap Jalan",
   "klaim": "Perluasan pasar ekspor Indonesia akan terus berlanjut sambil ditopang kinerja dagang yang masih menguat.",
   "penanda": "Jadwal putaran pertama perundingan RI-Uruguay dan data neraca dagang November dari BPS",
   "tenggat": "2026-12-15",
   "tenggatLabel": "pertengahan Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-08-1",
   "edisi": "2026-12-08",
   "benang": "Konsumsi Kecil Jalan, Ekspektasi ke Depan Melemah",
   "klaim": "Belanja musiman Desember akan bergerak lewat kebutuhan kecil dan harian, sementara belanja besar masih tertahan oleh ekspektasi konsumen yang melemah, dan arah ini hanya akan berbalik jika ekspektasi konsumen membaik serta tren deflasi berhenti.",
   "penanda": "Rilis Survei Konsumen BI Desember 2026",
   "tenggat": "2027-01-10",
   "tenggatLabel": "awal Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-04-3",
   "edisi": "2026-12-04",
   "benang": "Tekanan Rupiah Terasa di Bawah, Belum di Data Inflasi",
   "klaim": "Tekanan rupiah yang untuk sekarang masih bersifat sektoral akan mulai menyebar lebih luas ke angka inflasi agregat nasional.",
   "penanda": "Data inflasi Desember yang dirilis BPS",
   "tenggat": "2027-01-15",
   "tenggatLabel": "data inflasi Desember yang dirilis BPS awal Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-04-2",
   "edisi": "2026-12-04",
   "benang": "RI Buka Banyak Jalur Pasar Ekspor Sekaligus",
   "klaim": "Momentum diversifikasi pasar ekspor Indonesia lewat banyak jalur sekaligus akan berlanjut, sejalan dengan tren surplus dagang yang naik enam periode berturut-turut.",
   "penanda": "Rilis neraca dagang November dari BPS",
   "tenggat": "2027-01-15",
   "tenggatLabel": "rilis neraca dagang November dari BPS awal Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-04-1",
   "edisi": "2026-12-04",
   "benang": "Emiten Kecil Kian Pilih Keluar dari Bursa",
   "klaim": "Gelombang delisting dan go private pada emiten kecil akan terus berlanjut ke emiten-emiten kecil lain.",
   "penanda": "Hasil RUPSLB SMCB 8 Desember serta RUPSLB IGAR 9 Desember",
   "tenggat": "2026-12-09",
   "tenggatLabel": "hasil RUPSLB SMCB 8 Desember serta IGAR 9 Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-03-3",
   "edisi": "2026-12-03",
   "benang": "Distribusi Subsidi Energi dan Pupuk Belum Merata",
   "klaim": "Kesenjangan pasokan pupuk bersubsidi di Riau dan konversi LPG di Indonesia Timur lebih mungkin belum terkejar sampai tutup tahun anggaran, sebab waktu yang tersisa di Desember jauh lebih singkat dibanding kekurangan yang terkumpul sepanjang tahun.",
   "penanda": "Laporan realisasi pupuk bersubsidi saat tutup tahun anggaran akhir Desember dan respons resmi ESDM atas rekomendasi Ombudsman",
   "tenggat": "2027-01-10",
   "tenggatLabel": "tutup tahun anggaran akhir Desember dan respons resmi ESDM atas rekomendasi Ombudsman yang jatuh sekitar awal Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-03-2",
   "edisi": "2026-12-03",
   "benang": "Aturan Investasi Baru Menyasar Komoditas dan Standar",
   "klaim": "Pemerintah tetap konsisten membuka pintu investasi di sektor komoditas sambil menambah lapisan aturan dan standar baru di baliknya, sejalan dengan arah yang sama pada edisi kemarin.",
   "penanda": "Hasil kunjungan Komite Kebijakan Konsumen OECD ke Indonesia",
   "tenggat": "2026-12-10",
   "tenggatLabel": "kunjungan Komite Kebijakan Konsumen OECD ke Indonesia pada 8 sampai 10 Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-03-1",
   "edisi": "2026-12-03",
   "benang": "Defisit Ekuitas dan Likuiditas Menumpuk di Emiten Kecil",
   "klaim": "Tekanan modal yang merambat dari defisit ekuitas di atas kertas ke likuiditas kas pada TGRA, DIGI, BABP, TAMA, dan IIKP menandakan tekanan yang lebih luas di emiten kecil, bukan sekadar kasus per kasus yang berdiri sendiri.",
   "penanda": "Respons Bursa dan OJK terhadap defisit arus kas BABP",
   "tenggat": null,
   "tenggatLabel": "dalam waktu dekat",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-02-3",
   "edisi": "2026-12-02",
   "benang": "Transisi Energi Masih Wacana, Royalti Fosil Naik",
   "klaim": "Proyek energi bersih dan rendah karbon masih di tahap rencana dan bergantung pada prasyarat yang belum terpenuhi, sementara penerimaan negara dari energi fosil justru bergerak naik lebih dulu.",
   "penanda": "Kepastian lahan dan jaminan pasokan gas dari BP Batam untuk proyek amonia Pupuk Indonesia",
   "tenggat": null,
   "tenggatLabel": "Kepastian pasokan gas dari BP Batam untuk proyek amonia itu akan jadi penanda apakah rencana ini bergerak ke tahap konstruksi",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-02-2",
   "edisi": "2026-12-02",
   "benang": "Pola Tata Kelola Lemah Berulang di Emiten Kecil",
   "klaim": "Pola keterbukaan tata kelola yang lemah di TAMA, INOV, dan PAMG akan berlanjut ke tindakan korektif, bukan berhenti sekadar di pengungkapan.",
   "penanda": "Koreksi laporan keuangan kuartal ketiga INOV dan persetujuan RUPS TAMA atas pinjaman dari pengendalinya",
   "tenggat": "2026-12-09",
   "tenggatLabel": "Tenggat lima hari bursa untuk koreksi laporan INOV dan langkah TAMA meminta persetujuan RUPS atas pinjaman itu",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-02-1",
   "edisi": "2026-12-02",
   "benang": "Liberalisasi Dagang Jalan, Proteksi Tak Ditinggalkan",
   "klaim": "Indonesia memperluas akses pasar dagang ke luar negeri sembari tetap menjaga pos proteksi tertentu di dalam negeri.",
   "penanda": "Hasil peninjauan ulang KADI atas penyelidikan antidumping serat polyester dari India, Tiongkok, dan Taiwan",
   "tenggat": null,
   "tenggatLabel": "Hasil peninjauan ulang KADI nanti akan jadi penentu apakah pos proteksi itu dipertahankan atau dilonggarkan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-01-2",
   "edisi": "2026-12-01",
   "benang": "Laba Medco Melonjak, Neraca Dagang Terus Surplus",
   "klaim": "Performa emiten energi dan komoditas bergerak selaras dengan tren ekspor nasional yang terus menguat.",
   "penanda": "Data ekspor Oktober dari BPS menunjukkan surplus beruntun masih berlanjut",
   "tenggat": "2027-01-10",
   "tenggatLabel": "data ekspor Oktober dari BPS, yang terbit awal Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-12-01-1",
   "edisi": "2026-12-01",
   "benang": "Lima Emiten Rilis Keterbukaan Tata Kelola Serentak",
   "klaim": "Keterbukaan informasi administratif lima emiten ini melanjutkan arah pengetatan keterbukaan bursa yang sudah terlihat pada edisi lalu, bersifat rutin administratif dan bukan sinyal perubahan fundamental.",
   "penanda": "Bursa kembali meminta konfirmasi serupa ke emiten lain menjelang rebalancing bobot MSCI Desember",
   "tenggat": "2026-12-31",
   "tenggatLabel": "menjelang rebalancing bobot MSCI Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-27-3",
   "edisi": "2026-11-27",
   "benang": "Diversifikasi Ekspor Dikejar Sebelum GSP Usai",
   "klaim": "Pemerintah mengejar perjanjian dagang baru seperti I-EU CEPA dan peningkatan hubungan dagang dengan UEA untuk memperluas pasar ekspor sebelum fasilitas keringanan bea masuk sepihak GSP dicabut Uni Eropa.",
   "penanda": "Ratifikasi dan implementasi I-EU CEPA, serta realisasi investasi UEA setelah perjanjian dagangnya berjalan.",
   "tenggat": "2027-01-01",
   "tenggatLabel": "GSP dicabut Uni Eropa pada awal 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-27-2",
   "edisi": "2026-11-27",
   "benang": "Tekanan Utang Masih Terpusat di BUMN Karya",
   "klaim": "Tekanan utang emiten lapis dua paling berat terpusat di konstruksi BUMN Karya, bukan merata ke semua sektor.",
   "penanda": "Hasil RUPO Adhi Karya dan kelanjutan proses pembukaan suspensi saham Waskita yang kini masuk tahap syarat administratif ke BEI.",
   "tenggat": "2026-12-11",
   "tenggatLabel": "RUPO Adhi Karya pada 11 Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-27-1",
   "edisi": "2026-11-27",
   "benang": "Bursa Ketatkan Data Saham Jelang Bobot MSCI",
   "klaim": "Suspensi lima saham (AKKU, BAJA, FIRE, KING, KPIG) menandakan Bursa sedang merapikan basis data kepemilikan saham menjelang periode yang menentukan bobot saham Indonesia di indeks global MSCI.",
   "penanda": "Apakah kelima emiten yang disuspensi bisa memenuhi syarat administratif dan kembali diperdagangkan, atau daftar saham yang disuspensi justru bertambah panjang.",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-26-3",
   "edisi": "2026-11-26",
   "benang": "Tekanan Utang Emiten Lapis Dua Melebar",
   "klaim": "Modal kerja emiten lapis dua kian rapuh dan makin bergantung pada pos non-operasional seperti revaluasi aset atau penyuntikan modal baru, bukan dari hasil usaha.",
   "penanda": "Hasil voting RUPO dan RUPSI BUMA",
   "tenggat": "2026-12-10",
   "tenggatLabel": "RUPO dan RUPSI BUMA pada 10 Desember 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-26-2",
   "edisi": "2026-11-26",
   "benang": "Lapis Stimulus Menjaga Daya Beli Jelang Nataru",
   "klaim": "Pemerintah menambah lapis demi lapis instrumen untuk menjaga daya beli kelompok bawah menjelang akhir tahun.",
   "penanda": "Rilis inflasi November dari BPS",
   "tenggat": "2026-12-01",
   "tenggatLabel": "awal Desember",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "pemerintah-jamin-harga-bbm-listrik-tak-naik-saat-nataru",
    "judul": "Pemerintah Jamin Harga BBM-Listrik Tak Naik Saat Nataru",
    "tanggal": "18 Desember 2026",
    "alasan": "Arsip menunjukkan pemerintah terus menambah instrumen menjelang akhir tahun—menahan harga BBM/listrik saat Nataru, menyalurkan BSU Rp1,96 triliun ke 3,25 juta pekerja, dan menyiapkan stimulus Rp31,7 triliun—sejalan dengan arah klaim, meski rilis inflasi November BPS sendiri tidak ada di arsip."
   }
  },
  {
   "id": "2026-11-26-1",
   "edisi": "2026-11-26",
   "benang": "OECD Menarik Reformasi Aturan Persaingan Usaha",
   "klaim": "Kerangka pengawasan merger Indonesia bergerak mendekati standar notifikasi pratransaksi yang lazim di negara anggota OECD.",
   "penanda": "Pengesahan revisi UU Persaingan Usaha sebagai salah satu syarat terakhir sebelum keanggotaan OECD 2028 diputuskan",
   "tenggat": null,
   "tenggatLabel": "sebelum keanggotaan 2028 diputuskan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-25-3",
   "edisi": "2026-11-25",
   "benang": "Margin Bunga Bank Menengah Mulai Tergerus",
   "klaim": "Tekanan margin bunga mulai meluas ke bank-bank menengah dan kecil, bukan sekadar soal spesifik per bank, menyusul laba Bank Sinarmas turun 14,92 persen dan Bank Bukopin berbalik rugi Rp197 miliar akibat tekanan margin bunga.",
   "penanda": "apakah bank-bank besar juga melaporkan margin bunga tergerus pada periode yang sama dalam laporan keuangan kuartal IV 2026",
   "tenggat": "2027-02-10",
   "tenggatLabel": "laporan keuangan kuartal IV 2026 yang biasanya terbit akhir Januari hingga awal Februari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-25-2",
   "edisi": "2026-11-25",
   "benang": "Jalur Dagang ke Tenggat 2027 Makin Konkret",
   "klaim": "Jalur dagang Indonesia menuju pembukaan pasar awal 2027, dimulai dari IEU-CEPA yang ditandatangani 21 November 2026 dengan target berlaku 1 Januari 2027.",
   "penanda": "proses ratifikasi IEU-CEPA di parlemen Indonesia dan Uni Eropa sebelum tanggal berlaku tiba",
   "tenggat": "2027-01-01",
   "tenggatLabel": "target berlaku 1 Januari 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-25-1",
   "edisi": "2026-11-25",
   "benang": "Target Pertumbuhan 6% Ditopang Dana di Luar APBN",
   "klaim": "Pemerintah mengandalkan pembiayaan swasta dan asing, bukan APBN, untuk mengejar target pertumbuhan 6 persen sambil menahan defisit anggaran di bawah 1,5 persen PDB.",
   "penanda": "RUPSLB TOBA pada 27 November apakah meloloskan pencairan dana penerbitan saham preferen dan waran senilai hingga SGD555 juta",
   "tenggat": "2026-11-27",
   "tenggatLabel": "RUPSLB 27 November",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-24-3",
   "edisi": "2026-11-24",
   "benang": "Mesin Ekspor Bergeser dari Barang Jadi ke Komponen",
   "klaim": "Konsumsi domestik dan rantai pasok komponen menggantikan ekspor barang jadi sebagai mesin utama pertumbuhan, menggeser pendorong ekspor dari barang jadi ke komponen.",
   "penanda": "Data ekspor Oktober dari BPS, khususnya rincian ekspor kendaraan versus komponen",
   "tenggat": "2026-12-10",
   "tenggatLabel": "data ekspor Oktober dari BPS yang terbit awal Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-24-2",
   "edisi": "2026-11-24",
   "benang": "Tiga Jalur Dagang Global Menuju Tenggat 2027",
   "klaim": "Tiga jalur dagang global ini menunjuk ke arah yang sama, yaitu tumpukan tenggat integrasi ekonomi global yang jatuh hampir bersamaan di awal 2027.",
   "penanda": "Jadwal ratifikasi CEPA di parlemen Eropa dan hasil konkret kunjungan Sekjen OECD Mathias Cormann ke Jakarta",
   "tenggat": "2026-11-26",
   "tenggatLabel": "hasil konkret kunjungan Cormann pekan ini (25-26 November)",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-24-1",
   "edisi": "2026-11-24",
   "benang": "Utang Emiten Terbelah: Gagal Bayar vs Lunas Dini",
   "klaim": "Arah tekanan utang emiten bukan krisis yang merata, melainkan jurang yang melebar antara emiten dengan arus kas sehat dan yang kian tersudut.",
   "penanda": "Apakah ADHI mengajukan proposal restrukturisasi formal atau menyusul ke PKPU sebelum kupon berikutnya jatuh tempo",
   "tenggat": null,
   "tenggatLabel": "sebelum kupon berikutnya jatuh tempo",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-23-3",
   "edisi": "2026-11-23",
   "benang": "Pertumbuhan Makro Kuat, Pendorongnya Bergeser",
   "klaim": "Pertumbuhan agregat uang beredar dan penjualan mobil terlihat kuat, tapi pendorongnya bukan dari ekspansi kredit domestik atau permintaan ritel murni, melainkan dari sisi eksternal dan pengisian stok diler.",
   "penanda": "Data penjualan ritel mobil GAIKINDO bulan November dan data pertumbuhan kredit Bank Indonesia periode yang sama",
   "tenggat": null,
   "tenggatLabel": "data penjualan ritel mobil GAIKINDO bulan November dan data pertumbuhan kredit Bank Indonesia periode yang sama",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-23-2",
   "edisi": "2026-11-23",
   "benang": "Dua Kesepakatan Dagang Diteken, Implementasi Menanti",
   "klaim": "Penandatanganan IEU-CEPA dan 35 kesepakatan Indonesia-Tiongkok hari ini baru mengubah status hukum kedua kerja sama ini, bukan dampak langsung ke lapangan.",
   "penanda": "Proses ratifikasi IEU-CEPA di parlemen kedua pihak menjelang awal 2027 dan progres 30 proyek Tiongkok dari nota kesepahaman ke tahap konstruksi",
   "tenggat": "2027-02-28",
   "tenggatLabel": "menjelang awal 2027, saat IEU-CEPA ditargetkan berlaku efektif",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-23-1",
   "edisi": "2026-11-23",
   "benang": "Gagal Bayar Meluas ke WIKA, Pos Indonesia, ADHI, BOLD",
   "klaim": "Tekanan gagal bayar ini meluas ke lebih banyak entitas dalam waktu bersamaan, bukan mereda ke satu kasus yang terisolasi.",
   "penanda": "Hasil rapat RUPO WIKA 14-16 Desember dan RUPO/RUPSI Pos Indonesia 7 Desember, apakah kreditor menyetujui restrukturisasi atau menolak seperti pada ADHI",
   "tenggat": "2026-12-16",
   "tenggatLabel": "RUPO WIKA 14-16 Desember dan RUPO/RUPSI Pos Indonesia 7 Desember",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "rupsu-wika-21-desember-restrukturisasi-sukuk-ii-disetujui-98-3",
    "judul": "RUPSU WIKA 21 Desember: Restrukturisasi Sukuk II Disetujui 98,3%",
    "tanggal": "23 Desember 2026",
    "alasan": "Arsip menunjukkan WIKA ikut resmi gagal bayar pada tiga kewajiban sukuk sekaligus (diperkuat pemeringkatan-wika-pefindo-turunkan-3-seri-obligasi-ke-idd), sehingga tekanan gagal bayar meluas ke entitas baru di luar ADHI, bukan mereda jadi kasus terisolasi."
   }
  },
  {
   "id": "2026-11-19-3",
   "edisi": "2026-11-19",
   "benang": "Konsumsi Makro Naik, Pendapatan Mikro Dipertanyakan",
   "klaim": "Pendapatan riil pengemudi ojol akan tertekan karena hilangnya subsidi promo akibat pemangkasan komisi aplikator dari 20 persen menjadi 8 persen, bukan tertutup oleh insentif langsung atau penyesuaian tarif dari aplikator.",
   "penanda": "Data pendapatan pengemudi atau evaluasi Kemenhub atas aturan komisi 8 persen ini",
   "tenggat": null,
   "tenggatLabel": "evaluasi Kemenhub atas aturan komisi 8 persen ini",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-19-2",
   "edisi": "2026-11-19",
   "benang": "Dana Publik Mengendap, Rencana Meleset dari Jadwal",
   "klaim": "Dana besar hasil penggalangan dana publik di HGII dan MINA mengendap idle lebih lama dari yang dijanjikan ke pemegang saham dibandingkan rencana ekspansi yang dijanjikan saat penggalangan dana.",
   "penanda": "Penjelasan lanjutan ke BEI soal target penyerapan baru pada kuartal berikutnya",
   "tenggat": null,
   "tenggatLabel": "pada kuartal berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-19-1",
   "edisi": "2026-11-19",
   "benang": "Tekanan Utang Meluas ke Emiten Lebih Besar",
   "klaim": "Tekanan utang yang sebelumnya terlihat pada emiten kecil kini merambat ke emiten yang lebih besar, sebagaimana ditunjukkan oleh gugatan PKPU terhadap ADHI, pelebaran rugi bersih dan arus kas negatif Link Net, serta permintaan penjaminan aset besar oleh Atlas Resources (ARII).",
   "penanda": "Tanggapan resmi ADHI begitu menerima pemberitahuan pengadilan soal PKPU tersebut",
   "tenggat": null,
   "tenggatLabel": "begitu menerima pemberitahuan pengadilan soal PKPU tersebut",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-18-3",
   "edisi": "2026-11-18",
   "benang": "Dagang dengan Eropa Memasuki Tahap Mengikat",
   "klaim": "Hubungan dagang dan investasi Indonesia dengan Uni Eropa sudah jelas menuju pengikatan yang lebih formal.",
   "penanda": "Penandatanganan IEU-CEPA di Brussels pada 21 November",
   "tenggat": "2026-11-21",
   "tenggatLabel": "penandatanganan di Brussels pada 21 November",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "ri-dan-uni-eropa-teken-perjanjian-dagang-cepa",
    "judul": "RI dan Uni Eropa Teken Perjanjian Dagang CEPA",
    "tanggal": "20 November 2026",
    "alasan": "Artikel ini melaporkan penandatanganan resmi I-EU CEPA beserta perjanjian perlindungan investasi (IPA), menunjukkan pengikatan formal hubungan dagang-investasi RI-UE benar terjadi."
   }
  },
  {
   "id": "2026-11-18-2",
   "edisi": "2026-11-18",
   "benang": "Tekanan Utang Melebar ke Emiten Lebih Kecil",
   "klaim": "Tekanan utang bukan lagi soal satu dua emiten besar, melainkan sudah menjalar ke emiten kecil dan menengah lintas sektor.",
   "penanda": "Hasil RUPSLB ARII pada 20 November serta proses PKPU MSKY dan ADES di Pengadilan Niaga Jakarta Pusat",
   "tenggat": "2026-11-20",
   "tenggatLabel": "RUPSLB ARII pada 20 November",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-18-1",
   "edisi": "2026-11-18",
   "benang": "Bunga Naik, Rupiah Tetap Tertekan",
   "klaim": "Kenaikan BI-Rate 25 basis poin ke 6,00 persen belum cukup menahan pelemahan rupiah dalam jangka pendek.",
   "penanda": "Pergerakan kurs rupiah dalam sepekan setelah kenaikan BI-Rate ini berlaku efektif",
   "tenggat": null,
   "tenggatLabel": "sepekan setelah kenaikan BI-Rate berlaku efektif",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-17-3",
   "edisi": "2026-11-17",
   "benang": "Potensi Ekspor Jauh Lebih Besar dari Realisasi",
   "klaim": "Angka potensi transaksi besar yang dipajang di SMEXPO 2026, business matching ekspor UMKM, Hajj Expo Jeddah, dan paviliun bumbu Tokyo kemungkinan besar tidak akan berubah penuh menjadi uang masuk atau kontrak konkret, sebagaimana lazim terjadi pada pameran dagang.",
   "penanda": "Data realisasi ekspor UMKM dan performa SMEXPO pada edisi-edisi mendatang",
   "tenggat": null,
   "tenggatLabel": "edisi-edisi mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-17-2",
   "edisi": "2026-11-17",
   "benang": "Tekanan Utang Merambat ke Emiten Baru",
   "klaim": "Tekanan utang yang merambat ke WEGE (PKPU baru dari dua kreditur), ADCP (obligasi jatuh tempo yang belum pasti sumber pelunasannya), dan TGRA (defisit yang melebar) menunjukkan daftar emiten bermasalah yang terus bertambah lintas sektor, bukan sekadar tekanan pada satu perusahaan.",
   "penanda": "Hasil sidang PKPU WEGE dari PT Jaya Hamparan Alam dan PT Dutakreasi Bersama Realtindo di Pengadilan Niaga Jakarta Pusat, serta apakah ADCP melunasi obligasinya",
   "tenggat": "2026-12-08",
   "tenggatLabel": "sebelum obligasi ADCP jatuh tempo 8 Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-17-1",
   "edisi": "2026-11-17",
   "benang": "Repo Saham Jadi Pilihan Pemegang Saham Pengendali",
   "klaim": "Pelepasan saham lewat skema repurchase agreement oleh pemegang saham pengendali di ATLA, AKPI, PLAN, ASRI, dan INET lebih mencerminkan kebutuhan dana jangka pendek ketimbang pelepasan kendali permanen, kecuali pada INET yang kini dibayangi risiko peralihan kepemilikan yang benar-benar permanen.",
   "penanda": "Laporan kepemilikan susulan di keterbukaan informasi BEI",
   "tenggat": null,
   "tenggatLabel": "minggu-minggu mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-16-3",
   "edisi": "2026-11-16",
   "benang": "Dilusi MBMA Jalan Terus, Detail Masih Buram",
   "klaim": "Dilusi pemegang saham MBMA sudah pasti terjadi melalui private placement hingga 10 persen modal disetor, hanya besaran dampaknya yang belum final.",
   "penanda": "hasil RUPSLB 8 Desember, saat harga pelaksanaan dan pihak penyerap saham baru diumumkan",
   "tenggat": "2026-12-08",
   "tenggatLabel": "RUPSLB 8 Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-16-2",
   "edisi": "2026-11-16",
   "benang": "Tekanan Utang Meluas ke Banyak Sektor",
   "klaim": "Tekanan utang yang muncul sebelumnya berlanjut dan melebar lintas sektor, dari tambang emas, konsumen, sampai energi.",
   "penanda": "laporan keuangan kuartal berikutnya, terutama apakah rasio cakupan bunga DAAZ terus turun mendekati ambang batas perjanjian utangnya",
   "tenggat": null,
   "tenggatLabel": "laporan keuangan kuartal berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-16-1",
   "edisi": "2026-11-16",
   "benang": "Harga Batu Bara Naik, Pemain Tambang Pecah Arah",
   "klaim": "Harga batu bara masih dalam tren naik, tetapi sebagian pemain tambang justru mulai keluar dari bisnis batu bara pada saat harga sedang tinggi.",
   "penanda": "HBA periode akhir November tetap naik, dan ada tidaknya emiten tambang lain yang mengumumkan pelepasan aset batu bara serupa",
   "tenggat": "2026-11-30",
   "tenggatLabel": "HBA periode akhir November",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-13-3",
   "edisi": "2026-11-13",
   "benang": "Belanja Negara Melaju, Subsidi Energi Tertekan Kurs",
   "klaim": "Skenario penyerapan anggaran yang cepat dan pemutihan sanksi pajak menambal penerimaan sehingga subsidi tetap tertangani sedikit lebih mungkin terjadi dibanding skenario pelemahan rupiah membuat beban subsidi membengkak lebih cepat dari perkiraan.",
   "penanda": "Data realisasi APBN November yang dirilis Kementerian Keuangan",
   "tenggat": "2026-12-10",
   "tenggatLabel": "data realisasi APBN November yang biasa dirilis Kementerian Keuangan pada awal Desember 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-13-2",
   "edisi": "2026-11-13",
   "benang": "Tekanan Utang dan Tata Kelola Emiten Meluas",
   "klaim": "Tekanan utang dan masalah tata kelola emiten mengarah ke pola yang makin menyebar ke lebih banyak emiten, bukan lagi kasus yang terisolasi.",
   "penanda": "Sidang lanjutan PKPU WIKON",
   "tenggat": "2026-11-17",
   "tenggatLabel": "Sidang lanjutan PKPU WIKON pada 17 November",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-13-1",
   "edisi": "2026-11-13",
   "benang": "Ekspor Tumbuh dari Harga, Devisa Diperketat",
   "klaim": "Arah kebijakan bergerak ke penguatan kendali negara atas aliran devisa hasil ekspor komoditas sumber daya alam.",
   "penanda": "Isi revisi aturan devisa hasil ekspor tambang soal porsi dana yang wajib mengendap di bank dalam negeri, yang disebut sedang disiapkan pemerintah",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-12-3",
   "edisi": "2026-11-12",
   "benang": "Posisi Dagang Eksternal Menguat",
   "klaim": "Posisi dagang eksternal Indonesia akan terus menguat, ditegaskan oleh surplus dagang Oktober yang dirilis BPS awal Desember yang melanjutkan tren naik ini.",
   "penanda": "surplus dagang Oktober yang dirilis BPS",
   "tenggat": "2026-12-10",
   "tenggatLabel": "surplus dagang Oktober yang dirilis BPS awal Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-12-2",
   "edisi": "2026-11-12",
   "benang": "Tekanan Utang Korporasi Meluas",
   "klaim": "Tekanan utang korporasi yang sudah menyebar ke lebih banyak emiten akan terus melebar alih-alih mereda, yang akan ditentukan oleh hasil RUPO dan RUPSI BUMA.",
   "penanda": "hasil RUPO dan RUPSI BUMA",
   "tenggat": "2026-12-10",
   "tenggatLabel": "RUPO dan RUPSI BUMA yang dijadwalkan 10 Desember",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "rupo-bold-9-des-perpanjangan-bunga-obligasi-i-ditolak",
    "judul": "RUPO BOLD 9 Des: Perpanjangan & Bunga Obligasi I Ditolak",
    "tanggal": "11 Desember 2026",
    "alasan": "RUPO BOLD (BUMA) 9 Desember menolak proposal perpanjangan jatuh tempo dan pemangkasan bunga Obligasi I, serta RUPO lain menolak perpanjangan pokok Obligasi II, menunjukkan restrukturisasi utang BUMA gagal dan tekanan belum mereda."
   }
  },
  {
   "id": "2026-11-12-1",
   "edisi": "2026-11-12",
   "benang": "Pasar Modal Menata Ulang Kepercayaan",
   "klaim": "Kepercayaan terhadap pasar modal akan terus menguat, ditandai dengan penguatan IHSG yang bertahan di sesi-sesi berikutnya setelah proses pengisian jabatan wakil presiden pengganti mulai berjalan.",
   "penanda": "bertahannya penguatan IHSG di sesi-sesi berikutnya seiring proses pengisian jabatan wakil presiden pengganti",
   "tenggat": null,
   "tenggatLabel": "sesi-sesi berikutnya begitu proses pengisian jabatan wakil presiden pengganti mulai berjalan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-11-3",
   "edisi": "2026-11-11",
   "benang": "Pameran Dagang: Potensi Besar, Kontrak Tipis",
   "klaim": "Klaim potensi besar dari ajang-ajang dagang seperti Trade Expo Indonesia, CIIE Shanghai, dan Hajj Conference Jeddah cenderung menjadi angka pipeline jangka panjang, bukan penambah langsung angka ekspor bulanan.",
   "penanda": "Data realisasi kontrak dari Kementerian Perdagangan dalam beberapa bulan mendatang, khususnya untuk MoU Shanghai dan Jeddah",
   "tenggat": "2027-02-11",
   "tenggatLabel": "dalam beberapa bulan mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-11-2",
   "edisi": "2026-11-11",
   "benang": "Arus Kas Jadi Garis Pemisah di Bursa",
   "klaim": "Celah antara emiten dengan arus kas kuat dan arus kas lemah di bursa makin melebar.",
   "penanda": "Apakah PTPP akhirnya membayar bunga ke-18 setelah dua kali permintaan keringanannya ditolak",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-11-1",
   "edisi": "2026-11-11",
   "benang": "Kredit Murah Mengalir ke Lapisan Bawah",
   "klaim": "Biaya dana akan terus makin murah baik bagi bank maupun bagi peminjam mikro, sejalan dengan kenaikan plafon KUR, naiknya porsi dana murah BRI, dan bunga rendah PNM untuk nasabah Mekaar.",
   "penanda": "Realisasi penyaluran KUR sampai akhir tahun dibandingkan dengan plafon baru Rp325 triliun",
   "tenggat": "2026-12-31",
   "tenggatLabel": "sampai akhir tahun",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "arah-danantara-2026-12-11",
   "edisi": null,
   "isu": "danantara",
   "isuNama": "Langkah Danantara",
   "benang": "Apakah penambahan modal yang diumumkan untuk BUMN benar-benar disetujui dan cair, bukan berhenti di rencana?",
   "cabang": "Disetujui dan cair",
   "klaim": "Penambahan modal Garuda Indonesia lewat rights issue senilai Rp6,2 triliun yang disokong suntikan saham GMF AeroAsia dari Danantara disetujui RUPSLB dan dieksekusi sesuai jadwal yang diumumkan pada awal November 2026.",
   "penanda": "Yang perlu dipantau berikutnya adalah tanggal efektif pernyataan pendaftaran dari OJK pada 11 Desember 2026, serta penetapan harga pelaksanaan dan rasio HMETD final sebelum periode perdagangan dimulai 29 Desember 2026.",
   "tenggat": "2026-12-11",
   "tenggatLabel": "11 Desember 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "rights-issue-giaa-dilusi-maks-37-92-efektif-ojk-11-des",
    "judul": "Rights Issue GIAA: Dilusi Maks 37,92%, Efektif OJK 11 Des",
    "tanggal": "10 Desember 2026",
    "alasan": "Artikel ini melaporkan rights issue GIAA dengan dilusi maksimal 37,92% dan pernyataan pendaftaran OJK efektif 11 Desember 2026 sesuai yang dipantau, serta mengonfirmasi setoran mayoritas berbentuk saham (terkait GMF AeroAsia), menunjukkan proses berjalan sesuai jadwal yang diklaim."
   }
  },
  {
   "id": "arah-go-private-emiten-2026-11-12",
   "edisi": null,
   "isu": "go-private-emiten",
   "isuNama": "Gelombang Go Private",
   "benang": "Apakah gelombang emiten keluar dari bursa berlanjut?",
   "cabang": "Berlanjut dan bertambah",
   "klaim": "Gelombang keluarnya emiten dari Bursa Efek Indonesia berlanjut dan bertambah, dengan papan pencatatan kehilangan lebih banyak emiten lewat delisting dan tender wajib baru dibanding penambahan pencatatan saham baru pada periode setelah 12 November 2026.",
   "penanda": "Yang perlu dipantau adalah hasil RUPSLB pada 12 November 2026, terutama siapa yang dikonfirmasi sebagai pengendali baru dan siapa susunan direksi-komisaris yang disetujui, karena dokumen pemanggilan ini belum mengungkap nama-namanya.",
   "tenggat": "2026-11-12",
   "tenggatLabel": "12 November 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-11-10-3",
   "edisi": "2026-11-10",
   "benang": "Laba Kuartal III Melebar, Arus Kas Jadi Pembeda",
   "klaim": "Arah besar laba emiten kuartal III dan sembilan bulan 2026 tetap melebar di berbagai sektor, namun apakah ini kualitas laba yang solid atau sekadar di atas kertas (seperti terlihat pada arus kas operasi ITMG yang menyusut) baru akan teruji oleh laporan arus kas kuartal IV emiten-emiten ini.",
   "penanda": "Laporan arus kas kuartal IV emiten-emiten ini",
   "tenggat": "2027-01-31",
   "tenggatLabel": "awal tahun depan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-10-2",
   "edisi": "2026-11-10",
   "benang": "Koreksi Laporan Keuangan Berulang di Dua Emiten",
   "klaim": "Koreksi berulang laporan keuangan Cashlez (tiga kali dalam sepekan) dan BIKE (tiga kali dalam sebulan) menunjukkan lemahnya pengendalian pencatatan akuntansi di kedua emiten, bukan sekadar insiden sekali terjadi.",
   "penanda": "Kemunculan koreksi keempat dari salah satu emiten ini",
   "tenggat": "2026-11-17",
   "tenggatLabel": "dalam beberapa hari ke depan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-10-1",
   "edisi": "2026-11-10",
   "benang": "Bursa Tuntaskan Pembersihan 18 Emiten Bermasalah",
   "klaim": "Pencabutan serentak 18 emiten (termasuk saham SKYB, SUGI, serta saham dan obligasi TDPM dan TELE) menegaskan bahwa arah pembersihan emiten bermasalah oleh BEI benar-benar tuntas dan akan berlanjut, bukan berhenti setelah edisi delisting sebelumnya.",
   "penanda": "Daftar suspensi BEI berikutnya yang mendekati ambang 24 bulan sesuai aturan delisting paksa",
   "tenggat": null,
   "tenggatLabel": "daftar suspensi BEI berikutnya yang mendekati ambang 24 bulan sesuai aturan delisting paksa",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-09-3",
   "edisi": "2026-11-09",
   "benang": "Harga Energi Naik, Daya Beli Belum Jelas Arahnya",
   "klaim": "Daya beli masyarakat secara agregat lebih mungkin masih terjaga, dengan konsumen hanya berpindah ke BBM bersubsidi yang lebih murah tanpa mengurangi total belanja, selama Indeks Keyakinan Konsumen terus naik.",
   "penanda": "data penjualan eceran dan konsumsi BBM bersubsidi bulan-bulan berikutnya, serta rilis Indeks Keyakinan Konsumen November oleh Bank Indonesia awal Desember 2026",
   "tenggat": "2026-12-05",
   "tenggatLabel": "rilis Indeks Keyakinan Konsumen November oleh Bank Indonesia awal Desember 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-09-2",
   "edisi": "2026-11-09",
   "benang": "Kredit Bank Tumbuh Sejalan Ekonomi yang Menguat",
   "klaim": "Ekspansi kredit perbankan akan terus berlanjut selama ekonomi tumbuh, dengan pola kecepatan laba mendahului kredit seperti yang terjadi di BRI juga akan terjadi di bank-bank besar lain.",
   "penanda": "laporan keuangan triwulan IV bank-bank besar lain awal tahun depan, yang akan menunjukkan apakah pola kecepatan laba mendahului kredit ini juga terjadi di luar BRI",
   "tenggat": "2027-02-28",
   "tenggatLabel": "laporan keuangan triwulan IV bank-bank besar lain awal tahun depan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-09-1",
   "edisi": "2026-11-09",
   "benang": "Bursa Rampungkan Pembersihan Emiten Bermasalah",
   "klaim": "Bursa terus menyempitkan ruang bagi emiten yang lama bermasalah secara keuangan dan tata kelola, sehingga proses pembersihan emiten bermasalah ini akan terus berlanjut.",
   "penanda": "RUPSLB kedua BOSS pada 16 November dan RUPSLB VTNY pada 23 November, yang akan menunjukkan apakah masalah-masalah itu mulai terbuka atau makin tertutup",
   "tenggat": "2026-11-23",
   "tenggatLabel": "RUPSLB kedua BOSS pada 16 November dan RUPSLB VTNY pada 23 November",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-06-2",
   "edisi": "2026-11-06",
   "benang": "Likuiditas dan Properti Melambat, Devisa Ditopang Utang",
   "klaim": "Likuiditas dan sektor riil domestik mengarah ke pendinginan sementara angka makro seperti cadangan devisa hanya dijaga lewat instrumen utang dan kebijakan devisa, bukan oleh ekspor.",
   "penanda": "Data penyaluran KPR atau uang primer November dari Bank Indonesia",
   "tenggat": null,
   "tenggatLabel": "data penyaluran KPR atau uang primer November dari Bank Indonesia",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-06-1",
   "edisi": "2026-11-06",
   "benang": "Dari Tekanan Utang ke Gagal Bayar Resmi",
   "klaim": "Arah kredit emiten kecil-menengah sudah bergerak dari tekanan menjadi realisasi risiko kredit dan kualitas pengungkapan yang memburuk, lewat status gagal bayar resmi WIKA, dan langkah selanjutnya akan menentukan apakah masalah ini berhenti di WIKA atau menjalar ke emiten lain.",
   "penanda": "Langkah restrukturisasi atau standstill yang diumumkan WIKA pascastatus idD",
   "tenggat": null,
   "tenggatLabel": "pascastatus idD ini",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-05-3",
   "edisi": "2026-11-05",
   "benang": "Pengendali Perkuat Kendali Lewat Skema Nontunai",
   "klaim": "Posisi pengendali di sejumlah emiten semakin menguat lewat instrumen saham dan aset, bukan dana tunai segar dari publik.",
   "penanda": "Hasil RUPSLB DOOH dan LAPD mendatang, termasuk apakah pemegang saham publik menyetujui skema dilusi tersebut",
   "tenggat": null,
   "tenggatLabel": "RUPSLB DOOH dan LAPD mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-05-2",
   "edisi": "2026-11-05",
   "benang": "Tekanan Utang Melebar ke Emiten Kecil-Menengah",
   "klaim": "Tekanan utang tidak lagi terbatas pada satu dua nama besar, melainkan melebar ke berbagai sektor dan skala perusahaan.",
   "penanda": "Proses PKPU WIKON di pengadilan niaga dan RUPSLB DOOH akhir bulan ini yang menentukan rencana rights issue",
   "tenggat": "2026-11-30",
   "tenggatLabel": "RUPSLB DOOH akhir bulan ini",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-05-1",
   "edisi": "2026-11-05",
   "benang": "Belanja Pemerintah Jadi Mesin Utama Pertumbuhan",
   "klaim": "Pertumbuhan ekonomi saat ini lebih ditopang suntikan dan intervensi negara di berbagai sektor ketimbang daya beli masyarakat sendiri.",
   "penanda": "Data realisasi belanja APBN kuartal IV dan angka konsumsi rumah tangga berikutnya dari BPS",
   "tenggat": null,
   "tenggatLabel": "data realisasi belanja APBN kuartal IV dan angka konsumsi rumah tangga berikutnya dari BPS",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-04-3",
   "edisi": "2026-11-04",
   "benang": "Laba Kuartal III Konsumen Tumbuh, Sejalan Ekonomi",
   "klaim": "Kenaikan laba kuat sejumlah perusahaan konsumen pada kuartal III 2026 menunjuk ke arah permintaan domestik yang masih terjaga sejalan dengan tren pertumbuhan ekonomi yang naik.",
   "penanda": "Rilis pertumbuhan ekonomi kuartal III 2026 dari BPS",
   "tenggat": "2026-11-10",
   "tenggatLabel": "rilis pertumbuhan ekonomi kuartal III 2026 dari BPS yang biasanya keluar awal November",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-11-04-2",
   "edisi": "2026-11-04",
   "benang": "Tekanan Utang Menjalar ke Emiten Menengah",
   "klaim": "Tekanan utang yang menjalar dari BUMN karya ke emiten berbagai sektor ini masih berlanjut, dan yang paling menentukan adalah apakah BUMA mampu membayar obligasinya yang jatuh tempo Desember 2026 tanpa perlu relaksasi tambahan.",
   "penanda": "Pembayaran Obligasi III BUMA senilai Rp503,15 miliar yang jatuh tempo",
   "tenggat": "2026-12-31",
   "tenggatLabel": "obligasi lain yang jatuh tempo Desember 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-04-1",
   "edisi": "2026-11-04",
   "benang": "Pengendali Memperbesar Porsi, Publik Tergerus",
   "klaim": "Pola penambahan modal yang mengalihkan kendali ke pengendali atau pihak terafiliasi ini menunjukkan arah menuju konsolidasi kendali yang makin terpusat dengan porsi publik yang makin tergerus.",
   "penanda": "Hasil rangkaian RUPS Independen BIKE, BINA, dan PKPK serta HERO dan EMAS, yang mensyaratkan restu pemegang saham non-afiliasi",
   "tenggat": "2026-12-11",
   "tenggatLabel": "RUPS Independen BIKE, BINA, dan PKPK pada 11 Desember serta HERO dan EMAS pada 26 November",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "arah-danantara-2026-11-06",
   "edisi": null,
   "isu": "danantara",
   "isuNama": "Langkah Danantara",
   "benang": "Apakah penambahan modal yang diumumkan untuk BUMN benar-benar disetujui dan cair, bukan berhenti di rencana?",
   "cabang": "Disetujui dan cair",
   "klaim": "RUPSLB Garuda Indonesia pada 6 November 2026 menyetujui penambahan modal lewat setoran saham GMF AeroAsia dari Danantara dan prosesnya berjalan sesuai jadwal yang diumumkan, tanpa penundaan atau perubahan skema.",
   "penanda": "Yang perlu dipantau berikutnya adalah hasil RUPSLB pada 6 November 2026, termasuk rincian jumlah dan harga saham baru yang biasanya baru diumumkan setelah rapat menyetujui rencana ini, serta batas akhir pemegang saham menyampaikan…",
   "tenggat": "2026-11-06",
   "tenggatLabel": "6 November 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "giaa-luncurkan-rights-issue-rp6-2-triliun-dilusi-37-9",
    "judul": "GIAA Luncurkan Rights Issue Rp6,2 Triliun, Dilusi 37,9%",
    "tanggal": "10 November 2026",
    "alasan": "Artikel ini melaporkan rights issue Garuda senilai Rp6,2 triliun dengan dilusi 37,9% lewat suntikan aset dari Danantara, menunjukkan proses penambahan modal memang berjalan dan rinciannya sudah terungkap sesuai arah klaim."
   }
  },
  {
   "id": "2026-11-03-3",
   "edisi": "2026-11-03",
   "benang": "Tekanan utang BUMN karya berubah jadi kejadian nyata",
   "klaim": "Tekanan utang di emiten BUMN karya yang sebelumnya cuma terlihat di rasio keuangan kini muncul sebagai kejadian konkret, berupa gagal bayar dan penurunan peringkat.",
   "penanda": "Hasil audit Pos Indonesia dan langkah OJK atau BEI selanjutnya terhadap WIKA.",
   "tenggat": null,
   "tenggatLabel": "hasil audit Pos Indonesia dan langkah OJK atau BEI selanjutnya terhadap WIKA",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-03-2",
   "edisi": "2026-11-03",
   "benang": "Tambang direm, izin dialihkan ke pengusaha daerah",
   "klaim": "Pemerintah memegang kendali lebih besar atas siapa yang boleh berproduksi dan berapa banyak, baik di hulu tambang maupun di smelter.",
   "penanda": "Aturan final soal kewajiban smelter produk akhir dan realisasi jatah RKAB 2027.",
   "tenggat": null,
   "tenggatLabel": "aturan final soal kewajiban smelter produk akhir dan realisasi jatah RKAB 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-03-1",
   "edisi": "2026-11-03",
   "benang": "Defisit migas melebar, pemerintah genjot cadangan energi",
   "klaim": "Pemerintah memperkuat lapis pertahanan energi domestik sebagai respons atas tekanan impor migas, bukan menunggu neraca dagang membaik sendiri.",
   "penanda": "Realisasi peninjauan lokasi storage minyak di Sumatra yang dijadwalkan akhir tahun ini, serta data neraca dagang Oktober dari BPS.",
   "tenggat": "2026-12-31",
   "tenggatLabel": "peninjauan lokasi storage dijadwalkan akhir tahun ini; data neraca dagang Oktober dari BPS biasanya terbit awal bulan berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-02-3",
   "edisi": "2026-11-02",
   "benang": "Impor tumbuh lebih cepat dari ekspor, surplus menipis",
   "klaim": "Penguatan aktivitas manufaktur (PMI Oktober 2026 naik ke 54,0) akan terus mendorong kebutuhan bahan baku dan barang modal dari luar negeri sehingga surplus dagang Indonesia terus menipis meski ekspor juga tumbuh.",
   "penanda": "komposisi data impor Oktober yang dirilis BPS, khususnya apakah kenaikannya didominasi bahan baku dan barang modal industri bukan barang konsumsi",
   "tenggat": "2026-12-05",
   "tenggatLabel": "data impor Oktober yang dirilis BPS awal Desember",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-02-2",
   "edisi": "2026-11-02",
   "benang": "Investigasi karhutla Singapura melebar di grup agribisnis",
   "klaim": "Investigasi karhutla Singapura terhadap tujuh emiten agribisnis (INDF, SIMP, LSIP, ANJT, CEKA, TKIM, PIDL) lebih condong berhenti di tahap administratif tanpa menyentuh laporan keuangan perusahaan tercatat, kecuali rencana amendemen undang-undang haze Singapura benar mengkriminalisasi ketidakkooperatifan korporasi sehingga tekanan membesar.",
   "penanda": "klarifikasi resmi dari Indofood Agri Resources Ltd kepada SIMP dan Lonsum, serta kejelasan amendemen undang-undang haze Singapura",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-11-02-1",
   "edisi": "2026-11-02",
   "benang": "Utang naik lebih cepat dari kas yang masuk",
   "klaim": "Kenaikan pendapatan dan laba sejumlah emiten (NPGF, KBLI, ADMR, SICO) pada kuartal III 2026 makin ditopang oleh utang baru ketimbang kas dari bisnis inti, sehingga gejala arus kas operasi negatif meluas ke berbagai sektor setelah sebelumnya beban bunga mulai menggerus laba.",
   "penanda": "arus kas operasional dan rasio utang bank emiten pada laporan kuartal berikutnya",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-30-3",
   "edisi": "2026-10-30",
   "benang": "Laba besar, tapi sebagian disokong pos sekali waktu",
   "klaim": "Sejumlah lonjakan laba kuartal ini sebagian besar disokong pos nonoperasional sekali waktu, bukan perbaikan bisnis inti, sehingga angka laba di permukaan perlu dibaca lebih dalam untuk melihat sumbernya.",
   "penanda": "Rencana Unilever Indonesia mengaudit penuh, bukan sekadar menelaah terbatas, laporan keuangan interim kuartal III-nya",
   "tenggat": "2026-12-31",
   "tenggatLabel": "disetor paling lambat 31 Desember 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-30-2",
   "edisi": "2026-10-30",
   "benang": "Sokongan harga sawit mulai mengecil memasuki kuartal IV",
   "klaim": "Pertumbuhan laba emiten sawit berikutnya akan lebih mengandalkan volume dan efisiensi ketimbang harga jual, karena sokongan harga CPO yang menopang laba kuartal ketiga mulai mengecil begitu kuartal keempat dimulai.",
   "penanda": "Penetapan harga referensi CPO untuk Desember oleh Kementerian Perdagangan",
   "tenggat": "2026-11-05",
   "tenggatLabel": "awal bulan depan",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "hpe-kakao-turun-5-4-persen-harga-acuan-cpo-juga-turun",
    "judul": "HPE Kakao Turun 5,4 Persen, Harga Acuan CPO Juga Turun",
    "tanggal": "30 November 2026",
    "alasan": "Artikel ini melaporkan Kemendag menurunkan harga acuan CPO (turun 2,83%) bersamaan penetapan HPE akhir November, menunjukkan sokongan harga CPO yang menopang laba sawit mulai mengecil begitu kuartal keempat dimulai, sesuai arah klaim."
   }
  },
  {
   "id": "2026-10-30-1",
   "edisi": "2026-10-30",
   "benang": "Beban bunga jadi penggerus utama laba, bukan cuma kas",
   "klaim": "Beban bunga yang terus membesar akan tetap menjadi penggerus utama penurunan laba emiten lintas sektor pada kuartal-kuartal mendatang, ditandai oleh kemungkinan makin banyak emiten menyusul menunda pembayaran utang seperti WIKA, kecuali laba kuartal IV mulai membaik seiring pelonggaran suku bunga.",
   "penanda": "Apakah emiten lain menyusul menunda pembayaran utang pada kuartal mendatang, atau laba kuartal IV mulai membaik seiring pelonggaran suku bunga",
   "tenggat": null,
   "tenggatLabel": "kuartal mendatang / laba kuartal IV",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-28-3",
   "edisi": "2026-10-28",
   "benang": "Emiten Kecil Beres-beres Tata Kelola yang Molor",
   "klaim": "Skenario bursa berhasil mendorong emiten bermasalah membenahi administrasi lebih mungkin benar dibanding skenario backlog yang terus menumpuk, karena masing-masing emiten sudah memegang tenggat konkret.",
   "penanda": "RUPST CBMF terlaksana pada 4 Desember 2026 dan audit laporan keuangan POOL yang ditargetkan rampung Desember 2026",
   "tenggat": "2026-12-31",
   "tenggatLabel": "RUPST CBMF terlaksana pada 4 Desember 2026 dan audit POOL yang ditargetkan rampung Desember 2026",
   "status": "patah",
   "bukti": {
    "slug": "pemulihan-suspensi-pool-kepengurusan-lengkap-audit-70",
    "judul": "Pemulihan Suspensi POOL: Kepengurusan Lengkap, Audit 70%",
    "tanggal": "31 Desember 2026",
    "alasan": "Artikel tertanggal 31 Desember 2026 menyebut audit laporan keuangan POOL baru rampung 70%, sehingga tenggat rampung Desember 2026 tidak tercapai dan arah klaim tidak terbukti untuk bagian ini."
   }
  },
  {
   "id": "2026-10-28-2",
   "edisi": "2026-10-28",
   "benang": "Kendali Migas Pindah dari Pertamina ke Lembaga Baru",
   "klaim": "Pemerintah bergerak menata ulang kelembagaan migas menjadi lebih terpusat dan terspesialisasi, bukan lagi bertumpu pada satu entitas seperti Pertamina.",
   "penanda": "Proses konsolidasi Lemigas-Pertamina serta pengesahan RUU Migas di DPR",
   "tenggat": null,
   "tenggatLabel": "seberapa cepat proses konsolidasi Lemigas-Pertamina serta kapan RUU Migas disahkan di DPR",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-28-1",
   "edisi": "2026-10-28",
   "benang": "Laba Naik, Kas dan Utang Jangka Pendek Ikut Naik",
   "klaim": "Pertumbuhan laba kuartal ini di banyak emiten ditopang pembiayaan jangka pendek dan penumpukan piutang atau persediaan, bukan uang tunai yang benar-benar masuk dari bisnis inti.",
   "penanda": "Laporan arus kas operasi kuartal IV 2026, untuk melihat apakah piutang dan persediaan mulai mengecil atau terus menumpuk",
   "tenggat": "2027-02-28",
   "tenggatLabel": "laporan arus kas operasi kuartal IV 2026 awal tahun depan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-27-3",
   "edisi": "2026-10-27",
   "benang": "Tekanan Utang Mulai Terlihat sebagai Gagal Bayar",
   "klaim": "Arahnya sudah jelas bergerak dari sekadar pembiayaan utang menuju insiden gagal bayar yang konkret.",
   "penanda": "Hasil RUPS pemegang sukuk PTPP",
   "tenggat": "2026-11-10",
   "tenggatLabel": "hasil RUPS pemegang sukuk PTPP pada 10 November mendatang",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "ptpp-pemegang-sukuk-tolak-usulan-penundaan-bagi-hasil",
    "judul": "PTPP: Pemegang Sukuk Tolak Usulan Penundaan Bagi Hasil",
    "tanggal": "11 November 2026",
    "alasan": "Artikel ini menunjukkan PTPP sudah terlambat membayar bagi hasil sukuk ke-18 dan pemegang sukuk menolak usulan penundaan, yang merupakan insiden gagal bayar konkret, bukan sekadar pembiayaan utang biasa."
   }
  },
  {
   "id": "2026-10-27-2",
   "edisi": "2026-10-27",
   "benang": "Laba Emiten Komoditas Melesat di Kuartal III",
   "klaim": "Arah laba emiten komoditas sudah jelas menguat, mengikuti harga komoditas yang bertahan tinggi sepanjang kuartal ini.",
   "penanda": "Data ekspor komoditas BPS untuk September-Oktober serta pergerakan harga sawit dan batu bara",
   "tenggat": "2026-12-31",
   "tenggatLabel": "data ekspor komoditas BPS untuk September-Oktober serta pergerakan harga sawit dan batu bara di kuartal IV",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-27-1",
   "edisi": "2026-10-27",
   "benang": "Pertumbuhan Ekonomi Ditopang Konsumsi dan Dagang",
   "klaim": "Arah penguatan ekonomi sudah jelas, dengan konsumsi domestik, penyerapan tenaga kerja, dan permintaan luar negeri yang sama-sama menguat.",
   "penanda": "Rilis pertumbuhan ekonomi kuartal III 2026 serta data inflasi Oktober dari BPS",
   "tenggat": "2026-11-05",
   "tenggatLabel": "rilis pertumbuhan ekonomi kuartal III 2026 serta data inflasi Oktober dari BPS awal November",
   "status": "patah",
   "bukti": {
    "slug": "ekonomi-ri-tumbuh-5-47-persen-pada-triwulan-iii-2026",
    "judul": "Ekonomi RI Tumbuh 5,47 Persen pada Triwulan III 2026",
    "tanggal": "5 November 2026",
    "alasan": "Artikel ini menunjukkan penopang utama pertumbuhan 5,47% triwulan III 2026 adalah belanja pemerintah yang melonjak 8,95%, bukan konsumsi domestik/masyarakat seperti yang diklaim menguat bersamaan."
   }
  },
  {
   "id": "2026-10-26-3",
   "edisi": "2026-10-26",
   "benang": "Buyback Darurat Mereda Jadi Rutinitas Kecil",
   "klaim": "Buyback saham bergeser arah dari sinyal darurat di tengah gejolak pasar menjadi langkah administratif rutin dengan nilai kecil.",
   "penanda": "Ada atau tidaknya emiten besar baru yang mengajukan buyback skala besar, atau berhenti di tiga nama kecil ini",
   "tenggat": "2026-11-02",
   "tenggatLabel": "dalam sepekan mendatang",
   "status": "patah",
   "bukti": {
    "slug": "itmg-siapkan-buyback-saham-senilai-rp2-31-triliun",
    "judul": "ITMG Siapkan Buyback Saham Senilai Rp2,31 Triliun",
    "tanggal": "4 November 2026",
    "alasan": "ITMG mengajukan buyback baru senilai Rp2,31 triliun, menunjukkan ada emiten besar baru dengan buyback skala besar, bukan sekadar administratif bernilai kecil seperti klaim."
   }
  },
  {
   "id": "2026-10-26-2",
   "edisi": "2026-10-26",
   "benang": "Ekspansi Kuartal Ini Banyak Dibayar Utang",
   "klaim": "Pembiayaan ekspansi dan akuisisi emiten lintas sektor tahun ini lebih banyak ditopang utang baru ketimbang kas internal, dan pola ini akan berlanjut.",
   "penanda": "Rasio utang terhadap ekuitas di laporan keuangan tahunan 2026 masing-masing perusahaan",
   "tenggat": null,
   "tenggatLabel": "terbit awal tahun depan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-26-1",
   "edisi": "2026-10-26",
   "benang": "Negara Perketat Kendali Rantai Energi",
   "klaim": "Negara akan semakin mengambil kendali langsung atas siapa boleh mengelola dan siapa boleh membeli sumber energi strategis, menggeser mekanisme tender dan pasar terbuka ke penugasan serta negosiasi langsung antarpemerintah.",
   "penanda": "Badan layanan umum hasil Perpres 107/2026 benar-benar mulai beroperasi menggantikan tender Pertamina",
   "tenggat": null,
   "tenggatLabel": "dalam beberapa bulan mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "arah-pembatasan-pertalite-2026-11-01",
   "edisi": null,
   "isu": "pembatasan-pertalite",
   "isuNama": "Pembatasan Subsidi BBM",
   "benang": "Apakah pembatasan pembelian BBM subsidi benar-benar berlaku pada jadwal yang diumumkan?",
   "cabang": "Ditunda",
   "klaim": "Pembatasan pembelian Pertalite untuk rumah tangga desil 9 dan 10 tidak jadi berlaku pada 1 November 2026 karena validasi data penerima belum selesai, sehingga penyaluran Pertalite bersubsidi tetap berjalan seperti sebelumnya.",
   "penanda": "Yang berubah konkret adalah pemerintah menambah pengawas manusia langsung di titik akhir distribusi BBM, dengan menempatkan petugas muda di 3.679 SPBU di seluruh Indonesia, dan pendaftarannya dibuka 24 Oktober sampai 1 November.",
   "tenggat": "2026-11-01",
   "tenggatLabel": "1 November 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-23-3",
   "edisi": "2026-10-23",
   "benang": "Dilusi Saham Non-Proporsional Terus Muncul",
   "klaim": "Arahnya sudah jelas, pola penambahan modal yang menggerus porsi pemegang saham publik ini terus berjalan meski pengawasan pasar modal sedang disorot.",
   "penanda": "",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-23-2",
   "edisi": "2026-10-23",
   "benang": "Buyback Darurat Meluas ke Emiten Besar",
   "klaim": "Arah pola buyback darurat sudah jelas meluas, dari sekadar respons darurat menjadi semacam cara baku memakai kas perusahaan besar.",
   "penanda": "Sikap OJK menjelang akhir tahun, apakah kelonggaran aturan buyback tanpa RUPS ini diperpanjang atau dicabut begitu volatilitas pasar mengendur.",
   "tenggat": "2026-12-31",
   "tenggatLabel": "menjelang akhir tahun (periode buyback 26 Oktober hingga 31 Desember 2026)",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-23-1",
   "edisi": "2026-10-23",
   "benang": "Tekanan Utang BUMN Karya Melebar",
   "klaim": "Arah tekanan utang di sektor konstruksi BUMN Karya sudah terlihat jelas memburuk.",
   "penanda": "Apakah WIKA berhasil menjadwalkan ulang RUPSU berikutnya atau PTPP bisa melunasi kupon susulan sebelum jatuh ke status gagal bayar penuh.",
   "tenggat": null,
   "tenggatLabel": "RUPSU berikutnya / sebelum jatuh ke status gagal bayar penuh (tidak ada tanggal pasti disebutkan)",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "arah-gagal-bayar-emiten-2026-10-26",
   "edisi": null,
   "isu": "gagal-bayar-emiten",
   "isuNama": "Gagal Bayar dan Restrukturisasi Utang",
   "benang": "Apakah gagal bayar surat utang emiten meluas, atau tetap kasus per kasus?",
   "cabang": "Meluas ke lebih banyak emiten",
   "klaim": "Gagal bayar surat utang emiten meluas ke lebih banyak penerbit di luar kelompok BUMN karya yang sudah lama bermasalah, sehingga pada keputusan RUPO dan RUPSU per 26 Oktober 2026 masalah ini tidak lagi berhenti pada kasus per kasus.",
   "penanda": "Laporan ini negatif bagi ADCP karena PEFINDO mempertahankan status pengawasan ketat dengan kecenderungan turun, menilai ada probabilitas tinggi perusahaan gagal membayar kupon Sukuk Ijarah yang jatuh tempo 26 Oktober 2026, sejalan dengan…",
   "tenggat": "2026-10-26",
   "tenggatLabel": "26 Oktober 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-22-3",
   "edisi": "2026-10-22",
   "benang": "Dividen Jumbo Berjalan Berdampingan dengan Gagal Bayar",
   "klaim": "Jarak antara emiten dengan kas berlebih dan emiten yang masih berkutat dengan kewajiban lama semakin melebar.",
   "penanda": "Apakah WIKA mengajukan proposal penyelesaian baru ke pemegang sukuk setelah RUPSU kali ini gagal",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-22-2",
   "edisi": "2026-10-22",
   "benang": "Sorotan Tata Kelola Emiten Kecil Terus Melebar",
   "klaim": "Sorotan tata kelola emiten kecil ini konsisten, bukan insiden tunggal, karena pertanyaan soal kewajaran harga dan waktu pengungkapan muncul di lebih dari satu emiten pada hari yang sama.",
   "penanda": "Jawaban lanjutan BYAN ke bursa serta hasil RUPSLB MTPS",
   "tenggat": "2026-11-03",
   "tenggatLabel": "hasil RUPSLB MTPS pada 3 November",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-22-1",
   "edisi": "2026-10-22",
   "benang": "Buyback Darurat Marak Saat IHSG Justru Menguat",
   "klaim": "Buyback darurat AMMN dan BBRI lebih mungkin sekadar pemanfaatan kelonggaran aturan OJK untuk buyback rutin, mengingat ukurannya kecil dan indeks sendiri menguat, dibanding langkah antisipasi menjelang tekanan yang belum terlihat di angka indeks harian.",
   "penanda": "Laporan realisasi buyback periodik emiten serta apakah permintaan penjelasan serupa dari BEI terus bertambah menjelang penyesuaian bobot MSCI",
   "tenggat": "2026-11-30",
   "tenggatLabel": "menjelang penyesuaian bobot MSCI akhir November",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "arah-go-private-emiten-2026-11-02",
   "edisi": null,
   "isu": "go-private-emiten",
   "isuNama": "Gelombang Go Private",
   "benang": "Apakah gelombang emiten keluar dari bursa berlanjut?",
   "cabang": "Berlanjut dan bertambah",
   "klaim": "Hingga 2 November 2026, gelombang emiten yang keluar dari Bursa Efek Indonesia lewat go private dan delisting terus berlanjut dan bertambah, ditandai permohonan baru seperti IGAR yang muncul di tengah rentetan tender sukarela dan delisting emiten lain yang masih berjalan.",
   "penanda": "Yang perlu dipantau berikutnya adalah batas akhir partisipasi pada 21 Oktober 2026 pukul 16.00 WIB, pembayaran kepada peserta yang paling lambat dilakukan 2 November 2026, serta kelanjutan proses persetujuan OJK dan Bursa Efek Indonesia…",
   "tenggat": "2026-11-02",
   "tenggatLabel": "2 November 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "skyb-resmi-delisting-dari-bei-gabung-17-emiten-lain",
    "judul": "SKYB Resmi Delisting dari BEI, Gabung 17 Emiten Lain",
    "tanggal": "10 November 2026",
    "alasan": "Artikel ini menunjukkan SKYB resmi delisting dan bergabung dengan 17 emiten lain yang sudah tersingkir dari bursa, diperkuat juga oleh delisting SUGI dan pencabutan obligasi TDPM/TELE pada tanggal yang sama, membuktikan gelombang keluar dari BEI memang masih berlanjut dan bertambah."
   }
  },
  {
   "id": "2026-10-21-3",
   "edisi": "2026-10-21",
   "benang": "Data capaian ekonomi serentak jelang evaluasi dua tahun",
   "klaim": "Realisasi investasi di 25 kawasan ekonomi khusus baru diragukan bisa mengejar sisa sekitar Rp23 triliun dari target setahun Rp69 triliun dalam tiga bulan terakhir tahun ini.",
   "penanda": "Realisasi investasi di kawasan ekonomi khusus (KEK) hingga akhir tahun",
   "tenggat": "2026-12-31",
   "tenggatLabel": "tiga bulan terakhir tahun ini",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-21-2",
   "edisi": "2026-10-21",
   "benang": "Pasar menguat, buyback marak, MSCI jadi sorotan",
   "klaim": "Penguatan IHSG dan rupiah sudah cukup konsisten dan akan diuji oleh hasil peninjauan status pasar RI oleh MSCI yang memicu volatilitas saham-saham besar.",
   "penanda": "Hasil peninjauan status pasar Indonesia oleh MSCI",
   "tenggat": null,
   "tenggatLabel": "peninjauan status pasar RI oleh MSCI",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-21-1",
   "edisi": "2026-10-21",
   "benang": "Dilusi emiten kecil melebar, bukan lagi sekadar tren",
   "klaim": "Restrukturisasi modal di emiten kecil berlangsung dengan ongkos dilusi yang makin besar bagi pemegang saham lama.",
   "penanda": "Hasil RUPSLB PPGL dan RUPSLB LAPD",
   "tenggat": "2026-10-29",
   "tenggatLabel": "RUPSLB PPGL pada 23 Oktober dan LAPD pada 29 Oktober",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-20-3",
   "edisi": "2026-10-20",
   "benang": "Tunggakan dan Suspensi Emiten Kecil Menumpuk",
   "klaim": "Ketiganya menunjukkan pola yang sama, yaitu masalah keuangan yang dibiarkan berlarut tanpa penyelesaian cepat, bukan kendala sesaat.",
   "penanda": "Hasil rapat pemegang obligasi dan sukuk Pos Indonesia (rapat kreditur) pada 17 November",
   "tenggat": "2026-11-17",
   "tenggatLabel": "rapat pemegang obligasi dan sukuk pada 17 November",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "rupo-rupsi-post-7-desember-standstill-dan-shl-dimintakan",
    "judul": "RUPO/RUPSI POST 7 Desember: Standstill dan SHL Dimintakan",
    "tanggal": "23 November 2026",
    "alasan": "Artikel ini menunjukkan Pos Indonesia masih gagal bayar tiga instrumen utang dan meminta standstill, dengan rapat kreditur baru mundur ke 7 Desember, membuktikan masalah keuangan dibiarkan berlarut tanpa penyelesaian cepat."
   }
  },
  {
   "id": "2026-10-20-2",
   "edisi": "2026-10-20",
   "benang": "Gelombang Dilusi Lewat Rights Issue Tanpa HMETD",
   "klaim": "Arahnya mengarah pada porsi kepemilikan publik yang kian tergerus di emiten-emiten ini.",
   "penanda": "Harga pelaksanaan serta tingkat partisipasi pemegang saham publik begitu masing-masing rights issue ini resmi digelar",
   "tenggat": null,
   "tenggatLabel": "begitu masing-masing rights issue ini resmi digelar",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-20-1",
   "edisi": "2026-10-20",
   "benang": "Bursa Menata Ulang Saham Terkonsentrasi, IHSG Melesat",
   "klaim": "Arahnya sudah mengarah pada penataan struktur kepemilikan saham yang lebih transparan.",
   "penanda": "Daftar resmi lengkap saham HSC (haircut saham terkonsentrasi) yang dikeluarkan serta apakah pola transaksi repo semacam ini mereda setelah aturan baru berjalan penuh",
   "tenggat": null,
   "tenggatLabel": "setelah aturan baru berjalan penuh",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-19-3",
   "edisi": "2026-10-19",
   "benang": "Cadangan BBM Luar Jawa Pas di Ambang Minimum",
   "klaim": "Jaringan distribusi BBM ke luar Jawa memiliki kerentanan struktural dengan margin yang tipis, bukan sekadar kejadian satu kali, yang akan terbukti jika skema ganjil genap SPBU di Bali tidak benar-benar berakhir sesuai jadwal 23 Oktober tanpa perpanjangan lagi.",
   "penanda": "Apakah skema ganjil genap SPBU di Bali berakhir sesuai jadwal tanpa perpanjangan lagi",
   "tenggat": "2026-10-23",
   "tenggatLabel": "23 Oktober",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-19-2",
   "edisi": "2026-10-19",
   "benang": "Grup Barito Disorot OJK, Tetap Jalan Buyback",
   "klaim": "Sorotan OJK dan BEI terhadap BREN, CUAN, dan DSSA akan berhenti di ranah administratif dan reputasi saja, tanpa rincian resmi jenis pelanggaran atau nilai sanksi yang dipublikasikan.",
   "penanda": "Rilis resmi OJK yang merinci jenis pelanggaran dan nilai sanksi, atau permintaan keterbukaan informasi lanjutan dari BEI kepada ketiga emiten",
   "tenggat": null,
   "tenggatLabel": "pekan-pekan mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-19-1",
   "edisi": "2026-10-19",
   "benang": "Lima Emiten Besar Serentak Buyback Rp4,6 Triliun",
   "klaim": "Buyback serentak lima emiten (TPIA, BREN, BRPT, DSSA, CUAN, PBSA) senilai sekitar Rp4,6 triliun dipakai untuk menahan harga saham di tengah tekanan pasar, bukan untuk ekspansi usaha, dan IHSG akan mulai stabil setelah buyback-buyback ini efektif berjalan mulai 20 Oktober.",
   "penanda": "Pergerakan IHSG apakah melanjutkan penurunan atau mulai stabil setelah buyback-buyback efektif berjalan",
   "tenggat": null,
   "tenggatLabel": "beberapa hari ke depan setelah buyback-buyback ini efektif berjalan mulai 20 Oktober",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "arah-go-private-emiten-2026-10-20",
   "edisi": null,
   "isu": "go-private-emiten",
   "isuNama": "Gelombang Go Private",
   "benang": "Apakah gelombang emiten keluar dari bursa berlanjut?",
   "cabang": "Berlanjut dan bertambah",
   "klaim": "Gelombang emiten keluar dari bursa di Indonesia masih berlanjut dan bertambah hingga 20 Oktober 2026, karena permohonan go private baru terus masuk ke BEI, seperti IGAR dan IPAC, bahkan ketika proses-proses sebelumnya seperti MBSS, KETR, AUTO, AADI, dan TEST satu demi satu tuntas menjadi delisting.",
   "penanda": "Yang perlu dipantau berikutnya adalah hasil RUPSLB pada 20 Oktober 2026 yang memerlukan persetujuan pemegang saham independen, serta harga penawaran tender sukarela yang belum diumumkan dalam dokumen ini dan akan menentukan nilai yang…",
   "tenggat": "2026-10-20",
   "tenggatLabel": "20 Oktober 2026",
   "status": "patah",
   "bukti": {
    "slug": "aadi-trinugraha-thohir-tambah-saham-102-600-lembar",
    "judul": "AADI: Trinugraha Thohir tambah saham 102.600 lembar",
    "tanggal": "20 Oktober 2026",
    "alasan": "Artikel tanggal 20 Oktober 2026 melaporkan transaksi penambahan saham AADI oleh Trinugraha Thohir melalui mekanisme pelaporan saham emiten tercatat, yang berarti AADI masih aktif diperdagangkan di bursa dan belum tuntas delisting seperti diklaim."
   }
  },
  {
   "id": "arah-gagal-bayar-emiten-2026-10-20",
   "edisi": null,
   "isu": "gagal-bayar-emiten",
   "isuNama": "Gagal Bayar dan Restrukturisasi Utang",
   "benang": "Apakah gagal bayar surat utang emiten meluas, atau tetap kasus per kasus?",
   "cabang": "Meluas ke lebih banyak emiten",
   "klaim": "Gagal bayar dan tekanan pembayaran surat utang korporasi meluas ke lebih banyak emiten di luar klaster BUMN karya, seperti Pos Indonesia, VIVA, CPRI, WSBP, MDLN, dan LAPD, sehingga pada putusan RUPO dan RUPSU 20 Oktober 2026 masalah ini tidak lagi sekadar kasus per kasus di emiten yang sudah lama berat.",
   "penanda": "Yang perlu dipantau adalah hasil RUPO pada 20 Oktober 2026, terutama apakah pemegang obligasi yang hadir, minimal tiga per empat dari total obligasi beredar, menyetujui usulan penyelesaian WIKA atau justru menyatakan perusahaan gagal bayar…",
   "tenggat": "2026-10-20",
   "tenggatLabel": "20 Oktober 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "wika-gagal-penuhi-kuorum-rupsu-usulan-penyelesaian-sukuk-ditolak",
    "judul": "WIKA Gagal Penuhi Kuorum RUPSU, Usulan Penyelesaian Sukuk Ditolak",
    "tanggal": "22 Oktober 2026",
    "alasan": "Artikel ini menunjukkan RUPSU WIKA gagal kuorum dan 71,7% suara menolak usulan penyelesaian sukuk, sehingga tekanan gagal bayar tidak terselesaikan sesuai penanda uji yang diminta."
   }
  },
  {
   "id": "arah-rebalancing-msci-2026-11-11",
   "edisi": null,
   "isu": "rebalancing-msci",
   "isuNama": "Rebalancing MSCI",
   "benang": "Apakah Indonesia tetap berstatus emerging market di klasifikasi pasar MSCI?",
   "cabang": "Bertahan, tapi masuk daftar pantau",
   "klaim": "Pada peninjauan 11 November 2026, MSCI tetap mempertahankan status Indonesia sebagai pasar berkembang, namun menempatkannya dalam status pengawasan sembari pengelola dana bersiap menghadapi kemungkinan penurunan peringkat.",
   "penanda": "Untuk memastikan apakah ini tren berkelanjutan atau sekadar penyesuaian satu periode, peninjauan berikutnya pada 11 November 2026 akan jadi penanda paling jelas.",
   "tenggat": "2026-11-11",
   "tenggatLabel": "11 November 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-16-3",
   "edisi": "2026-10-16",
   "benang": "Gelombang Obligasi Jatuh Tempo Berjalan Terkendali",
   "klaim": "Gelombang jatuh tempo obligasi pekan ini terkendali, bukan menambah risiko gagal bayar.",
   "penanda": "Kabar resmi pelunasan obligasi dari BEI saat efek-efek tersebut berhenti diperdagangkan",
   "tenggat": "2026-10-19",
   "tenggatLabel": "18-19 Oktober nanti",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "bold-lunasi-obligasi-rp503-15-m-dan-kupon-rp9-43-m",
    "judul": "BOLD Lunasi Obligasi Rp503,15 M dan Kupon Rp9,43 M",
    "tanggal": "19 Oktober 2026",
    "alasan": "Artikel ini mengonfirmasi BOLD melunasi obligasi Rp503,15 M beserta kupon Rp9,43 M tepat waktu sesuai jadwal, sesuai penanda uji kabar resmi pelunasan obligasi tanpa indikasi gagal bayar."
   }
  },
  {
   "id": "2026-10-16-2",
   "edisi": "2026-10-16",
   "benang": "Reformasi Transparansi Berbarengan Gelombang Go Private",
   "klaim": "Bukti yang ada sekarang condong ke arah bahwa gelombang go private tetap berlanjut karena pendorongnya murni keputusan strategi masing-masing pengendali, bukan tertahan oleh reformasi transparansi pasar modal.",
   "penanda": "Jumlah permohonan go private baru yang tercatat BEI serta hasil resmi konsultasi klasifikasi MSCI",
   "tenggat": "2026-12-31",
   "tenggatLabel": "kuartal IV 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-16-1",
   "edisi": "2026-10-16",
   "benang": "Ekspor Baru Masih Didominasi Surat Niat",
   "klaim": "Momentum ekspor saat ini masih ditopang aktivitas yang sudah berjalan, bukan kesepakatan baru dari pameran seperti TEI ke-41.",
   "penanda": "Laporan realisasi LoI menjadi kontrak jual beli yang biasanya dirilis Kemendag",
   "tenggat": null,
   "tenggatLabel": "beberapa bulan setelah pameran selesai",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-15-3",
   "edisi": "2026-10-15",
   "benang": "Substitusi Impor Energi Meluas, Nikel Melandai",
   "klaim": "Arahnya terbaca sebagai perluasan substitusi impor ke komoditas baru seperti bauksit dan gas, sementara hilirisasi nikel yang basisnya sudah besar mulai memasuki fase pertumbuhan yang lebih moderat.",
   "penanda": "Realisasi investasi RUPTL EBT serta data ekspor nikel pada kuartal mendatang",
   "tenggat": "2027-03-31",
   "tenggatLabel": "kuartal mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-15-2",
   "edisi": "2026-10-15",
   "benang": "Tekanan Utang dan Ekuitas Negatif Berlanjut",
   "klaim": "Tekanan utang dan ekuitas negatif pada Pos Indonesia, ADHI, LAPD, CANI, dan DIGI melanjutkan pola yang sama dengan edisi kemarin dan arahnya belum berbalik.",
   "penanda": "Keputusan pemegang sukuk Pos Indonesia soal restrukturisasi dan hasil RUPSLB ADHI serta LAPD mengenai rencana penyehatan keuangan masing-masing",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-15-1",
   "edisi": "2026-10-15",
   "benang": "Gelombang Klarifikasi Karhutla ke Puluhan Emiten",
   "klaim": "Klaim seragam puluhan emiten yang diklarifikasi BEI soal karhutla, bahwa dampaknya tidak material, masih sepihak dari manajemen dan keandalannya baru akan teruji lewat ada tidaknya verifikasi independen atau koreksi susulan seperti yang terjadi pada Jaya Agra Wattie (JAWA).",
   "penanda": "Ada tidaknya verifikasi independen atau koreksi susulan atas klaim tidak ada dampak material, seperti kasus koreksi keterangan Jaya Agra Wattie (JAWA)",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-14-3",
   "edisi": "2026-10-14",
   "benang": "Ekonomi Syariah Mendekati Tenggat Sertifikasi Halal",
   "klaim": "Begitu kewajiban sertifikasi halal berlaku, skenario transisi longgar dengan sanksi bertahap lebih mungkin terjadi dibanding penegakan tegas yang menarik produk tanpa sertifikat dari pasar.",
   "penanda": "Data serapan sertifikat halal gratis UMKM yang dirilis Kementerian Koordinator Perekonomian atau BPJPH",
   "tenggat": "2026-10-17",
   "tenggatLabel": "mendekati tanggal berlakunya aturan, 17 Oktober 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-14-2",
   "edisi": "2026-10-14",
   "benang": "Tekanan Utang BUMN dan Emiten Besar Berlanjut",
   "klaim": "Tekanan utang pada BUMN karya dan emiten besar masih terus memberat tanpa tanda pembalikan.",
   "penanda": "Hasil rapat umum pemegang sukuk (RUPSU) PTPP untuk dua seri sukuk",
   "tenggat": "2026-11-11",
   "tenggatLabel": "RUPSU PTPP pada 11 November",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "ptpp-pemegang-sukuk-tolak-usulan-penundaan-bagi-hasil",
    "judul": "PTPP: Pemegang Sukuk Tolak Usulan Penundaan Bagi Hasil",
    "tanggal": "11 November 2026",
    "alasan": "RUPSu PTPP menolak permintaan penundaan bagi hasil sukuk padahal bagi hasil ke-18 sudah terlambat dibayar, menunjukkan tekanan utang masih memberat tanpa pembalikan."
   }
  },
  {
   "id": "2026-10-14-1",
   "edisi": "2026-10-14",
   "benang": "Ekspor dan TEI Jadi Penopang Pertumbuhan",
   "klaim": "Ekspor sedang menjadi andalan baru penopang pertumbuhan ekonomi Indonesia.",
   "penanda": "Total akhir nilai kesepakatan (MoU) Trade Expo Indonesia ke-41 saat pameran ditutup",
   "tenggat": "2026-10-18",
   "tenggatLabel": "ketika pameran ditutup 18 Oktober",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-13-3",
   "edisi": "2026-10-13",
   "benang": "Akses Dibangun, Kapasitas Pakai Masih Tertinggal",
   "klaim": "Perhatian pemerintah bergeser dari sekadar membangun akses atau bangunan menjadi memastikan kapasitas mengelola dan memakai layanan keuangan serta koperasi itu benar-benar berjalan.",
   "penanda": "Hasil evaluasi menyeluruh terhadap 107 Koperasi Desa Merah Putih dan kelanjutan fase baru program keuangan UMKM pasca PROMISE II",
   "tenggat": null,
   "tenggatLabel": "evaluasi menyeluruh terhadap 107 koperasi tersebut dan kelanjutan fase baru program keuangan UMKM pasca PROMISE II",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-13-2",
   "edisi": "2026-10-13",
   "benang": "Tiga Jalur Baru Dipacu untuk Genjot Ekspor",
   "klaim": "Fokus pemerintah bergeser dari sekadar menandatangani kesepakatan dagang menjadi memastikan kesepakatan dengan Uni Eropa, Kanada, dan Uni Ekonomi Eurasia itu benar-benar dipakai eksportir.",
   "penanda": "Nilai transaksi riil yang diumumkan begitu Trade Expo Indonesia 2026 selesai pekan ini",
   "tenggat": "2026-10-18",
   "tenggatLabel": "begitu Trade Expo Indonesia 2026 selesai pekan ini",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-13-1",
   "edisi": "2026-10-13",
   "benang": "Tekanan Utang BUMN Karya Melebar ke Emiten Besar",
   "klaim": "Tekanan kas dan tata kelola yang sebelumnya terlihat pada emiten kecil kini melebar dan merambat sekaligus ke tiga perusahaan konstruksi pelat merah besar (PTPP, WIKA, dan Waskita Karya).",
   "penanda": "Hasil RUPSU WIKA 28 Oktober dan RUPSU PTPP 10 November soal persetujuan pemegang sukuk, serta apakah suspensi PTPP bisa dicabut",
   "tenggat": "2026-11-10",
   "tenggatLabel": "RUPSU WIKA 28 Oktober dan PTPP 10 November",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "ptpp-pemegang-sukuk-tolak-usulan-penundaan-bagi-hasil",
    "judul": "PTPP: Pemegang Sukuk Tolak Usulan Penundaan Bagi Hasil",
    "tanggal": "11 November 2026",
    "alasan": "RUPSu PTPP 10 November menunjukkan pemegang sukuk menolak mentah-mentah usulan penundaan bagi hasil setelah PTPP terlambat bayar bagi hasil ke-18, membuktikan tekanan kas memang berlanjut di PTPP seperti diklaim, meski arsip tidak memuat hasil RUPSU WIKA 28 Oktober untuk memastikan arah yang sama di WIKA."
   }
  },
  {
   "id": "2026-10-12-3",
   "edisi": "2026-10-12",
   "benang": "Pariwisata dan Ekonomi Event Terus Menanjak",
   "klaim": "Tren kenaikan pariwisata kini mengarah pada investasi infrastruktur yang bertahan lebih lama dari durasi acara itu sendiri.",
   "penanda": "Data hunian hotel serta jumlah wisatawan asing periode September yang dirilis BPS",
   "tenggat": "2026-11-01",
   "tenggatLabel": "data hunian hotel serta jumlah wisatawan asing periode September yang dirilis BPS awal November",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-12-2",
   "edisi": "2026-10-12",
   "benang": "Harga Minyak Melonjak, Dorong Substitusi dan Ekspansi Energi",
   "klaim": "Lonjakan harga minyak Indonesia mengarahkan kebijakan dan korporasi domestik menuju ekspansi produksi dan substitusi impor energi.",
   "penanda": "Angka ICP Oktober serta progres konkret mandatori etanol menuju E50",
   "tenggat": null,
   "tenggatLabel": "angka ICP Oktober serta progres konkret mandatori etanol menuju E50",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-12-1",
   "edisi": "2026-10-12",
   "benang": "Tekanan Kas dan Tata Kelola Emiten Kecil Melebar",
   "klaim": "Pola tekanan kas dan tata kelola yang pekan lalu masih terbatas pada BUMN Karya kini melebar menjadi pola yang lebih luas pada emiten kecil secara umum.",
   "penanda": "Hasil RUPSLB Falmaco dan INPS serta kemampuan Pos Indonesia memenuhi kewajiban utang berikutnya tepat waktu",
   "tenggat": "2026-11-18",
   "tenggatLabel": "hasil RUPSLB Falmaco dan INPS pada 18 November",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-09-3",
   "edisi": "2026-10-09",
   "benang": "Pemegang Saham Signifikan Ramai Lepas Porsi",
   "klaim": "Pelepasan saham oleh pemegang saham signifikan di PPRI, HELI, dan LUCY lebih mungkin merupakan transaksi yang berdiri sendiri-sendiri karena kebutuhan likuiditas masing-masing pihak, bukan sinyal bersama soal melemahnya keyakinan terhadap saham lapis dua.",
   "penanda": "Apakah pelepasan di emiten yang sama diikuti pihak lain, bukan cuma satu pemegang saham, dan apakah harga sahamnya terus melemah setelah transaksi.",
   "tenggat": "2026-10-17",
   "tenggatLabel": "laporan kepemilikan saham BEI pekan 13 sampai 17 Oktober",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-09-2",
   "edisi": "2026-10-09",
   "benang": "Koreksi Laporan Dana Publik Terus Melebar",
   "klaim": "Melebarnya koreksi laporan realisasi dana publik ke enam emiten sekaligus (SMLE, SMKM, PACK, CNMA, AVIA, LPPI) menandai penyisiran menyeluruh OJK atas laporan realisasi dana publik, bukan kasus per kasus.",
   "penanda": "Apakah pekan depan masih bermunculan koreksi laporan realisasi dana publik serupa dari emiten lain, atau mulai mereda.",
   "tenggat": "2026-10-18",
   "tenggatLabel": "pekan depan",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "iiff-koreksi-laporan-realisasi-dana-obligasi-tahap-i-2026",
    "judul": "IIFF Koreksi Laporan Realisasi Dana Obligasi Tahap I 2026",
    "tanggal": "22 Oktober 2026",
    "alasan": "Pekan ini muncul lagi koreksi laporan realisasi dana (obligasi) dari emiten lain (IIFF) di luar enam yang disebut, menunjukkan pola koreksi masih meluas, bukan mereda."
   }
  },
  {
   "id": "2026-10-09-1",
   "edisi": "2026-10-09",
   "benang": "BUMN Karya: Tekanan Kas Makin Menajam",
   "klaim": "Tekanan kas tiga BUMN Karya (PTPP, WIKA, WSKT) sudah memburuk, naik satu tingkat dari sekadar koreksi laporan administratif menjadi penurunan rating dan pelepasan kendali anak usaha, dibanding pola hari sebelumnya yang masih bertumpu pada koreksi laporan rutin.",
   "penanda": "Apakah WIKA menuntaskan pembayaran kupon obligasi serta bagi hasil sukuknya pekan ini tanpa tambahan gagal bayar.",
   "tenggat": "2026-10-11",
   "tenggatLabel": "pekan ini",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "wika-panggil-rupsu-minta-penundaan-bayar-bagi-hasil-sukuk",
    "judul": "WIKA Panggil RUPSU, Minta Penundaan Bayar Bagi Hasil Sukuk",
    "tanggal": "13 Oktober 2026",
    "alasan": "Artikel ini menunjukkan WIKA meminta pemegang sukuk menyetujui penundaan pembayaran bagi hasil, bukan menuntaskannya tanpa gagal bayar tambahan, sehingga memenuhi penanda uji ke arah memburuk seperti diklaim."
   }
  },
  {
   "id": "2026-10-08-3",
   "edisi": "2026-10-08",
   "benang": "Pertumbuhan Naik di Atas Kertas, Keyakinan Kini Melemah",
   "klaim": "Pelemahan penilaian kondisi ekonomi saat ini dalam survei konsumen BI lebih merupakan koreksi sementara di tengah ekspektasi jangka menengah yang tetap kuat, bukan sinyal awal bahwa syarat investasi tumbuh lebih cepat dari ekonomi mulai sulit tercapai, karena komponen ekspektasi enam bulan ke depan dalam survei yang sama justru naik.",
   "penanda": "Data penjualan eceran dan belanja riil yang akan dirilis Bank Indonesia, serta data investasi kuartal III dari BKPM",
   "tenggat": "2026-11-10",
   "tenggatLabel": "awal November (rilis data penjualan eceran dan belanja riil BI, serta data investasi kuartal III BKPM)",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-08-2",
   "edisi": "2026-10-08",
   "benang": "BUMN Karya Lanjut Rapikan Kas, Hasil Belum Seragam",
   "klaim": "Konsolidasi BUMN karya terus berjalan, tapi dengan kecepatan yang berbeda antara satu perusahaan dengan yang lain.",
   "penanda": "Apakah realisasi divestasi ADHI ke SMI rampung sesuai rencana, dan apakah outlook Waskita Karya berubah pada evaluasi pemeringkatan berikutnya",
   "tenggat": null,
   "tenggatLabel": "realisasi divestasi ADHI ke SMI sesuai rencana, dan evaluasi pemeringkatan berikutnya atas Waskita Karya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-08-1",
   "edisi": "2026-10-08",
   "benang": "Gelombang Koreksi Laporan Dana Publik Emiten Melebar",
   "klaim": "Koreksi laporan realisasi dana publik oleh delapan emiten (PGEO, ANTM, COIN, BUMI, TLDN, CRAB, NTBK, KOCI) hari ini menunjukkan pola yang konsisten dan meluas, yakni otoritas bursa makin rutin meminta emiten merapikan jejak penggunaan dana publik, bukan sekadar kejadian satu dua perusahaan saja.",
   "penanda": "Apakah BEI mengeluarkan aturan tertulis baru soal format pelaporan dana publik, atau pola koreksi ini berhenti dengan sendirinya",
   "tenggat": "2026-10-15",
   "tenggatLabel": "pekan depan",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-07-3",
   "edisi": "2026-10-07",
   "benang": "Obligasi Korporasi Ramai di Tengah Likuiditas Ketat",
   "klaim": "Permintaan pendanaan korporasi tetap kuat, belum terganggu oleh pengetatan likuiditas di level moneter.",
   "penanda": "lelang surat utang negara atau penerbitan korporasi besar berikutnya tetap oversubscribed seperti hari ini",
   "tenggat": null,
   "tenggatLabel": "penerbitan korporasi besar berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-07-2",
   "edisi": "2026-10-07",
   "benang": "BUMN Karya Lanjut Rapikan Kas dan Utang",
   "klaim": "BUMN karya bergerak aktif memperkuat likuiditas dan menunda jadwal pembayaran, melanjutkan tekanan kas yang mulai terlihat sebelumnya.",
   "penanda": "PTPP atau WIKA mengumumkan langkah serupa, atau muncul kasus gagal bayar baru",
   "tenggat": null,
   "tenggatLabel": "pekan-pekan mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-07-1",
   "edisi": "2026-10-07",
   "benang": "Gelombang Koreksi Laporan Dana Publik Emiten",
   "klaim": "Pengawasan OJK atas laporan realisasi dana rights issue dan IPO sedang diperketat.",
   "penanda": "OJK mengumumkan sanksi resmi atau aturan baru soal kewajiban pelaporan dana publik",
   "tenggat": null,
   "tenggatLabel": "dalam waktu dekat",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-06-3",
   "edisi": "2026-10-06",
   "benang": "Surplus Dagang Naik, tapi dari Impor yang Mengerut",
   "klaim": "Lebih mungkin pelaku usaha menahan belanja modal sambil menunggu kejelasan aturan insentif pajak pengganti tax holiday, ketimbang penurunan impor barang modal ini hanya koreksi sesaat.",
   "penanda": "Data impor barang modal September dari BPS, apakah kembali naik tanpa menunggu kepastian aturan insentif pajak baru",
   "tenggat": "2026-11-10",
   "tenggatLabel": "dirilis BPS awal November",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-06-2",
   "edisi": "2026-10-06",
   "benang": "Laba dan Penjualan Naik, Kas Justru Menipis",
   "klaim": "Tekanan kas di balik kenaikan laba DEWA dan penjualan GULA lebih mungkin menjadi awal masalah yang lebih dalam seperti pada PTPP dan WIKA, bukan sekadar fase investasi wajar.",
   "penanda": "Apakah arus kas operasi membalik positif pada laporan keuangan kuartal III 2026",
   "tenggat": "2026-11-10",
   "tenggatLabel": "saat laporan keuangan kuartal III 2026 terbit akhir Oktober atau awal November",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-06-1",
   "edisi": "2026-10-06",
   "benang": "Gagal Bayar Meluas dari PTPP ke WIKA dan Pos Indonesia",
   "klaim": "Arah gagal bayar ini sudah jelas memburuk dan menyebar dari PTPP ke WIKA dan Pos Indonesia, bukan lagi kasus satu perusahaan.",
   "penanda": "Hasil RUPSU dan RUPO WIKA, yaitu apakah pemegang sukuk dan obligasi menyetujui restrukturisasi atau menolak",
   "tenggat": "2026-10-21",
   "tenggatLabel": "RUPSU dan RUPO WIKA pada 19 sampai 21 Oktober",
   "status": "patah",
   "bukti": {
    "slug": "wika-gagal-bayar-sukuk-rupsu-tak-capai-keputusan",
    "judul": "WIKA Gagal Bayar Sukuk, RUPSU Tak Capai Keputusan",
    "tanggal": "21 Oktober 2026",
    "alasan": "Artikel ini menunjukkan RUPSU WIKA tidak mencapai keputusan karena usulan penyelesaian ditolak mayoritas pemegang sukuk, bukan disetujui, sehingga menandakan penolakan bukan restrukturisasi yang berhasil disepakati."
   }
  },
  {
   "id": "2026-10-05-3",
   "edisi": "2026-10-05",
   "benang": "Pembelian Orang Dalam Marak di Tengah Pasar Tertekan",
   "klaim": "Pembelian saham oleh direksi/komisaris di DRMA, VKTR, dan CYBR dalam sepekan terakhir mencerminkan pola keyakinan orang dalam yang meluas, bukan sekadar tiga transaksi yang berdiri sendiri.",
   "penanda": "Apakah muncul lagi pembelian saham serupa oleh orang dalam di emiten lain pekan depan, sebagaimana tercermin dalam laporan kepemilikan saham mingguan Bursa Efek Indonesia.",
   "tenggat": "2026-10-12",
   "tenggatLabel": "laporan kepemilikan saham mingguan Bursa Efek Indonesia pekan depan, sekitar 12 Oktober 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "jecx-direksi-johan-hutauruk-beli-10-000-saham",
    "judul": "JECX Direksi Johan Hutauruk Beli 10.000 Saham",
    "tanggal": "12 Oktober 2026",
    "alasan": "Arsip menunjukkan pembelian saham oleh orang dalam berlanjut ke emiten lain pekan berikutnya, seperti direksi JECX (Johan Hutauruk) dan komisaris SRTG (Edwin Soeryadjaya) yang membeli tambahan saham, sesuai penanda uji yang diajukan klaim."
   }
  },
  {
   "id": "2026-10-05-2",
   "edisi": "2026-10-05",
   "benang": "Pengawasan Bursa Tetap Ketat atas Gejolak Saham",
   "klaim": "Otoritas pasar modal (BEI dan OJK) akan konsisten menahan proses korporasi dan meminta klarifikasi begitu ada pergerakan harga saham atau rencana aksi korporasi di luar kebiasaan, seperti yang terjadi pada ARTA, DEWI, KJEN, UNIQ, dan KOTA.",
   "penanda": "Apakah salah satu dari ARTA, DEWI, KJEN, atau UNIQ kembali bergerak tidak wajar pekan ini, yang biasanya memicu tindakan lanjutan seperti suspensi.",
   "tenggat": "2026-10-11",
   "tenggatLabel": "pekan ini",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-05-1",
   "edisi": "2026-10-05",
   "benang": "Jalur Pendanaan Korporasi Makin Terbelah",
   "klaim": "Akses pendanaan korporasi mengetat lebih dulu dan lebih keras bagi emiten dengan rekam jejak kredit yang goyah seperti PTPP, sementara emiten berperingkat kuat seperti TPIA, ASDF, dan BAFI tetap lancar mendapat dana baru.",
   "penanda": "Apakah PTPP mampu melunasi kewajiban bunga obligasi dan sukuknya dalam masa tenggang sebelum berubah menjadi default penuh.",
   "tenggat": null,
   "tenggatLabel": "masa tenggang sebelum PTPP berubah menjadi default penuh",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-02-3",
   "edisi": "2026-10-02",
   "benang": "Akses Ekspor Diperlebar, Syarat Impor Diperketat",
   "klaim": "Pemerintah bergerak memperlebar pintu ekspor sekaligus memperketat syarat masuk produk impor.",
   "penanda": "Realisasi penandatanganan I-EU CEPA serta jumlah UMKM perikanan yang benar-benar terdaftar di InaExport",
   "tenggat": "2027-03-31",
   "tenggatLabel": "target penandatanganan I-EU CEPA agar berlaku awal 2027, dan jumlah UMKM terdaftar InaExport dalam beberapa bulan mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-10-02-2",
   "edisi": "2026-10-02",
   "benang": "Rollover Utang Mendominasi, Sebagian Terpaksa Lewat Saham",
   "klaim": "Mayoritas korporasi masih mampu menata ulang jadwal utang lewat penerbitan obligasi berbunga 7,5 sampai 10 persen, tetapi sebagian kecil sudah kehabisan opsi tunai dan menyerahkan kendali lewat penerbitan saham baru seperti yang dilakukan MKNT dan Apexindo.",
   "penanda": "Berapa banyak lagi perusahaan yang menempuh skema konversi utang-saham seperti MKNT dan Apexindo",
   "tenggat": "2026-12-31",
   "tenggatLabel": "pada sisa tahun ini",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "cani-lapor-pemulihan-suspensi-konversi-utang-us-26-4-juta",
    "judul": "CANI Lapor Pemulihan Suspensi: Konversi Utang US$26,4 Juta",
    "tanggal": "30 Desember 2026",
    "alasan": "Artikel ini melaporkan kreditor afiliasi CANI mengonversi kewajiban utang US$26,4 juta menjadi instrumen ekuitas sebagai bagian pemulihan suspensi, menambah satu kasus skema konversi utang-saham setelah MKNT dan Apexindo."
   }
  },
  {
   "id": "2026-10-02-1",
   "edisi": "2026-10-02",
   "benang": "Tekanan Jual Bursa Belum Reda, Pengawasan Mengetat",
   "klaim": "Penghapusan batas bawah harga oleh BEI akan membuka ruang fluktuasi yang lebih liar di saham-saham berkapitalisasi kecil dan memaksa bursa merespons dengan permintaan klarifikasi berantai kepada emiten yang volatilitas transaksinya dianggap tidak wajar.",
   "penanda": "Apakah BEI mengkaji ulang kebijakan tanpa batas bawah harga itu atau membiarkannya terus berjalan",
   "tenggat": "2026-10-30",
   "tenggatLabel": "dalam beberapa pekan mendatang",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-01-3",
   "edisi": "2026-10-01",
   "benang": "Tekanan Jual Meluas di Bursa, Mekanisme Darurat Diaktifkan",
   "klaim": "Arahnya mengarah ke tekanan jual yang meluas dan direspons dengan mekanisme defensif oleh emiten besar maupun regulator.",
   "penanda": "Pergerakan IHSG dan realisasi buyback pada pekan pertama Oktober.",
   "tenggat": "2026-10-07",
   "tenggatLabel": "pekan pertama Oktober",
   "status": "patah",
   "bukti": {
    "slug": "ihsg-rebound-4-16-persen-dipicu-buyback-dan-aturan-msci",
    "judul": "IHSG Rebound 4,16 Persen, Dipicu Buyback dan Aturan MSCI",
    "tanggal": "20 Oktober 2026",
    "alasan": "Artikel arsip menunjukkan IHSG justru rebound 4,16 persen dipicu buyback dan aturan MSCI/BEI, bukan tekanan jual yang meluas, sehingga arah klaim berbalik dari yang diprediksi."
   }
  },
  {
   "id": "2026-10-01-2",
   "edisi": "2026-10-01",
   "benang": "Ekspor dan Pariwisata Kuat, Dapur Tertekan",
   "klaim": "Polanya mengarah ke indikator yang berorientasi luar negeri, yaitu ekspor, manufaktur, dan wisman, tetap kuat, sementara tekanan di belanja harian dan mobilitas domestik mulai terlihat di harga pangan dan okupansi hotel.",
   "penanda": "Data inflasi dan penjualan eceran Oktober dari Bank Indonesia, untuk melihat apakah tekanan pangan ini mereda atau menjalar lebih jauh.",
   "tenggat": "2026-11-10",
   "tenggatLabel": "data inflasi dan penjualan eceran Oktober dari Bank Indonesia",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-10-01-1",
   "edisi": "2026-10-01",
   "benang": "Pajak Digital Dipungut Otomatis Lewat Pihak Ketiga",
   "klaim": "Arahnya jelas menuju basis pajak digital yang terpungut otomatis dan lebih sulit dihindari.",
   "penanda": "Realisasi penerimaan pajak digital pada laporan APBN bulan berikutnya, yang menunjukkan apakah skema pemungutan lewat pihak ketiga ini benar-benar mendongkrak setoran dibanding cara lama.",
   "tenggat": "2026-11-30",
   "tenggatLabel": "laporan APBN bulan berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-30-3",
   "edisi": "2026-09-30",
   "benang": "Emiten Besar Gencar Bagi Dividen dan Buyback",
   "klaim": "Pola pembagian dividen dan buyback besar-besaran ini konsisten menunjukkan arus kas yang kuat di emiten komoditas dan infrastruktur besar.",
   "penanda": "Laporan keuangan kuartal III yang mulai terbit Oktober, sebagai penanda apakah kekuatan arus kas ini juga tercermin di laba operasional",
   "tenggat": "2026-10-31",
   "tenggatLabel": "laporan keuangan kuartal III yang mulai terbit Oktober",
   "status": "patah",
   "bukti": {
    "slug": "tlkm-cetak-laba-rp14-4-triliun-di-kuartal-iii-buyback-naik-tajam",
    "judul": "TLKM Cetak Laba Rp14,4 Triliun di Kuartal III, Buyback Naik Tajam",
    "tanggal": "30 Oktober 2026",
    "alasan": "Laporan kuartal III TLKM menunjukkan buyback naik tajam, tetapi laba usaha inti hanya hampir stabil dan laba bersih ke pemegang saham justru tergerus, sehingga kekuatan arus kas/buyback itu tidak tercermin pada laba operasional seperti yang diklaim."
   }
  },
  {
   "id": "2026-09-30-2",
   "edisi": "2026-09-30",
   "benang": "Gelombang Dilusi Saham Meluas ke Bank dan Maskapai",
   "klaim": "Dilusi saham lewat rights issue semakin menjadi jalan utama memperkuat modal dan arahnya makin konsisten dengan pola hari sebelumnya, kini meluas ke sektor bank dan maskapai.",
   "penanda": "Agenda resmi RUPSLB BRIS serta GIAA yang terbit pertengahan Oktober, yang akan memastikan besaran akhir penerbitan saham baru",
   "tenggat": "2026-10-15",
   "tenggatLabel": "agenda resmi RUPSLB BRIS serta GIAA yang terbit pertengahan Oktober",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-09-30-1",
   "edisi": "2026-09-30",
   "benang": "Tekanan Utang BUMN Karya Terus Memburuk",
   "klaim": "Tekanan utang di lingkaran BUMN Karya masih terus memburuk, konsisten dengan arah yang terlihat sehari sebelumnya.",
   "penanda": "Hasil RUPSLB WSBP 2 Oktober soal skema konversi utang menjadi saham serta realisasi pembayaran kupon ADCP berikutnya",
   "tenggat": "2026-10-02",
   "tenggatLabel": "RUPSLB WSBP 2 Oktober serta realisasi pembayaran kupon ADCP berikutnya",
   "status": "patah",
   "bukti": {
    "slug": "wskt-peringkat-naik-ke-idb-obligasi-garansi-tetap-aaa",
    "judul": "WSKT: Peringkat Naik ke idB, Obligasi Garansi Tetap AAA",
    "tanggal": "1 Oktober 2026",
    "alasan": "Artikel ini menunjukkan peringkat Waskita Karya (BUMN Karya) justru dinaikkan PEFINDO dari idCCC ke idB dengan obligasi garansi tetap AAA, bertentangan dengan klaim tekanan utang terus memburuk, sementara arsip tidak memuat artikel soal RUPSLB WSBP 2 Oktober atau kupon ADCP yang disebut dalam penanda uji."
   }
  },
  {
   "id": "2026-09-29-3",
   "edisi": "2026-09-29",
   "benang": "Anggaran dan Energi Disiapkan untuk 2027",
   "klaim": "Sinyal kebijakan anggaran, energi, dan dagang hari ini mengarah pada satu agenda yang sama, yakni mengejar pertumbuhan ekonomi di atas 5 menuju 6 persen pada 2027.",
   "penanda": "Revisi RUPTL yang dijanjikan menyesuaikan proyeksi kebutuhan listrik 2030 sebesar 700-800 TWh",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-29-2",
   "edisi": "2026-09-29",
   "benang": "Gelombang Rights Issue Perbesar Dilusi",
   "klaim": "Arah pelemahan porsi kepemilikan minoritas akibat gelombang rights issue di berbagai sektor kemungkinan berlanjut, mengingat proses VKTR dan ENRG masih berjalan.",
   "penanda": "Hasil penyerapan publik pada rights issue VKTR, karena BCI dan BIS baru berperan sebagai pembeli siaga untuk porsi yang tidak terserap",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-29-1",
   "edisi": "2026-09-29",
   "benang": "Tekanan Kredit BUMN Karya Berlanjut",
   "klaim": "Tekanan kredit yang mulai terlihat pada WIKA pekan lalu berlanjut sebagai pola pelemahan kualitas kredit korporasi, terutama di sektor konstruksi BUMN, dengan Waskita Karya dan PTPP kini turut terdampak.",
   "penanda": "Apakah PTPP mendapat restu pemegang obligasi untuk menunda bunga enam instrumen senilai Rp44,68 miliar sebelum jatuh tempo pertama",
   "tenggat": "2026-10-02",
   "tenggatLabel": "sebelum jatuh tempo pertama pada 2 Oktober",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "ptpp-gagal-bayar-kupon-obligasi-saham-disuspensi-lanjut",
    "judul": "PTPP Gagal Bayar Kupon Obligasi, Saham Disuspensi Lanjut",
    "tanggal": "23 Oktober 2026",
    "alasan": "Artikel ini menunjukkan PTPP justru gagal bayar kupon obligasi dan bagi hasil sukuk yang jatuh tempo 22 Oktober 2026 (bukan mendapat restu penundaan), sehingga sahamnya disuspensi lanjut, membuktikan tekanan kredit memang menjalar dan memburuk di PTPP."
   }
  },
  {
   "id": "2026-09-25-3",
   "edisi": "2026-09-25",
   "benang": "Kendali Emiten Berpindah lewat Tender Offer",
   "klaim": "Arahnya menuju konsolidasi kepemilikan oleh investor strategis di berbagai sektor, dari menara telekomunikasi, data center, susu, migas, hingga logistik.",
   "penanda": "Hasil akhir masa tender sukarela saham SUPR",
   "tenggat": "2026-10-21",
   "tenggatLabel": "masa tender SUPR pada 21 Oktober",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-09-25-2",
   "edisi": "2026-09-25",
   "benang": "WIKA Default, Status Bursa Justru Membaik",
   "klaim": "Status administratif WIKA di bursa membaik pada saat yang sama peringkat utangnya justru turun ke level default, dua sinyal yang bergerak berlawanan arah.",
   "penanda": "Kemampuan WIKA melunasi atau merestrukturisasi bagi hasil sukuk yang tertunda dalam masa tenggang mendatang",
   "tenggat": null,
   "tenggatLabel": "masa tenggang mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-25-1",
   "edisi": "2026-09-25",
   "benang": "Sektor Tambang Pulih, Dibiayai Ekspansi Utang",
   "klaim": "Sektor tambang bergerak menuju fase ekspansi yang dibiayai utang setelah gangguan izin produksi awal tahun teratasi, tecermin dari laba MDKA dan MBMA yang membaik bersamaan dengan liabilitas keduanya yang naik masing-masing 21,1 persen dan 27,9 persen untuk membiayai ekspansi.",
   "penanda": "Laporan keuangan kuartal III 2026, khususnya apakah kenaikan pendapatan tetap mengungguli beban bunga dari utang baru",
   "tenggat": null,
   "tenggatLabel": "laporan keuangan kuartal III 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-24-3",
   "edisi": "2026-09-24",
   "benang": "Dilusi dan Keterlambatan Tata Kelola Emiten Kecil",
   "klaim": "Sorotan bursa dan otoritas terhadap tata kelola emiten kecil akan terus berulang, dan hasilnya akan mulai terlihat saat pemegang saham independen menentukan menyetujui atau menolak rencana yang diajukan dalam RUPSLB HRTA dan IBOS.",
   "penanda": "RUPSLB HRTA dan IBOS saat pemegang saham independen menentukan menyetujui atau menolak rencana yang diajukan",
   "tenggat": "2026-10-16",
   "tenggatLabel": "RUPSLB HRTA dan IBOS yang sama-sama dijadwalkan 16 Oktober 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-09-24-2",
   "edisi": "2026-09-24",
   "benang": "Rupiah dan IHSG Tertekan Bersamaan",
   "klaim": "Arah rupiah dan IHSG masih condong melemah selama dua pemicu, harga minyak dunia dan ekspektasi The Fed menaikkan suku bunga, belum berbalik.",
   "penanda": "perkembangan ketegangan Iran-AS dan sikap resmi The Fed",
   "tenggat": null,
   "tenggatLabel": "dalam waktu dekat",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-24-1",
   "edisi": "2026-09-24",
   "benang": "Gagal Bayar BUMN Karya Meluas",
   "klaim": "Gagal bayar BUMN karya akan meluas ke entitas BUMN karya lain, yang terkonfirmasi jika Waskita Beton Precast benar menunda pembayaran kupon ke-8 Obligasi I dan II 2022 besok.",
   "penanda": "Waskita Beton Precast benar menunda pembayaran kupon ke-8 Obligasi I dan II 2022 senilai 2 persen dari pokok yang jatuh tempo",
   "tenggat": "2026-09-25",
   "tenggatLabel": "besok, 25 September 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "wsbp-pefindo-turunkan-outlook-jadi-negatif-tegaskan-rating-idb",
    "judul": "WSBP: PEFINDO Turunkan Outlook Jadi Negatif, Tegaskan Rating idB",
    "tanggal": "30 September 2026",
    "alasan": "Artikel ini menyebutkan PEFINDO menurunkan outlook WSBP jadi negatif setelah perusahaan gagal membayar kupon obligasi yang jatuh tempo, mengkonfirmasi arah klaim bahwa WSBP menunda pembayaran kupon obligasinya."
   }
  },
  {
   "id": "2026-09-23-3",
   "edisi": "2026-09-23",
   "benang": "Pemerintah Pacu Perjanjian Dagang Kejar Target Pertumbuhan",
   "klaim": "Pemerintah menumpuk lebih banyak akses pasar dagang sebagai salah satu tumpuan untuk mengejar target pertumbuhan ekonomi yang lebih tinggi pada 2027.",
   "penanda": "Rampungnya reviu AITIGA dan tuntasnya perundingan FTA ASEAN-Kanada sebelum KTT ASEAN",
   "tenggat": "2026-12-31",
   "tenggatLabel": "reviu AITIGA ditargetkan rampung tahun ini, dan FTA ASEAN-Kanada digadang tuntas sebelum KTT ASEAN awal November 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-23-2",
   "edisi": "2026-09-23",
   "benang": "Utang Jatuh Tempo Kian Berat bagi BUMN Karya",
   "klaim": "Tekanan pembayaran utang pada BUMN karya mencerminkan pola kas jangka pendek yang tidak cukup memenuhi jadwal kewajiban di lebih dari satu perusahaan, dan tekanan ini belum tentu mereda.",
   "penanda": "Hasil klaim penjaminan obligasi Waskita dan realisasi pembayaran PTPP setelah tenggat baru",
   "tenggat": null,
   "tenggatLabel": "hasil klaim penjaminan obligasi Waskita dan realisasi pembayaran PTPP setelah tenggat baru di 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-23-1",
   "edisi": "2026-09-23",
   "benang": "Rupiah dan Pasar Saham Tertekan Meski Bunga Ditahan",
   "klaim": "Tekanan eksternal terhadap rupiah dan keluarnya dana asing masih akan berlanjut, sementara Bank Indonesia tetap memilih instrumen non-bunga ketimbang menaikkan BI-Rate untuk meredamnya.",
   "penanda": "Data aliran modal asing pekan berikutnya dan arah suku bunga The Fed selanjutnya",
   "tenggat": null,
   "tenggatLabel": "pekan berikutnya (data aliran modal asing) dan arah suku bunga The Fed selanjutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-22-3",
   "edisi": "2026-09-22",
   "benang": "Pemerintah Buka Banyak Pintu Perdagangan Sekaligus",
   "klaim": "Arah kebijakan pemerintah konsisten menata ulang jalur masuk bahan baku industri tekstil di dalam negeri sambil memperluas dan mempercepat akses pasar ekspor lewat IEU-CEPA, RCEP, dan InaExport.",
   "penanda": "Realisasi konkret seperti revisi aturan Pertek atau hasil kunjungan Presiden Komisi Eropa Ursula von der Leyen",
   "tenggat": "2026-11-01",
   "tenggatLabel": "akhir Oktober hingga awal November",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "indonesia-uni-eropa-teken-cepa-ekspor-diproyeksi-naik-30-7",
    "judul": "Indonesia-Uni Eropa Teken CEPA, Ekspor Diproyeksi Naik 30,7%",
    "tanggal": "24 November 2026",
    "alasan": "Artikel ini mengonfirmasi realisasi konkret perluasan akses pasar ekspor lewat IEU-CEPA karena perjanjian sudah diteken dengan target bea masuk ke Uni Eropa untuk tekstil dan produk lain turun ke nol persen."
   }
  },
  {
   "id": "2026-09-22-2",
   "edisi": "2026-09-22",
   "benang": "Restrukturisasi Utang BUMN Mulai Terbelah",
   "klaim": "Hasil negosiasi restrukturisasi utang BUMN kini terbelah, dengan Waskita berhasil mendapat persetujuan pemegang obligasi sementara Pos Indonesia gagal dan ditolak seluruh proposalnya oleh pemegang sukuk dan obligasi.",
   "penanda": "Penyusunan proposal restrukturisasi baru Pos Indonesia atau pencarian sumber lain untuk memenuhi kewajiban yang jatuh tempo",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-22-1",
   "edisi": "2026-09-22",
   "benang": "Tekanan Pasar Berlanjut Jelang Keputusan RDG BI",
   "klaim": "Tekanan pelemahan rupiah dan IHSG yang terus membesar sepanjang sesi ini akan berlanjut dan belum mereda menjelang keputusan Bank Indonesia.",
   "penanda": "Hasil Rapat Dewan Gubernur (RDG) Bank Indonesia",
   "tenggat": null,
   "tenggatLabel": "akan diumumkan dalam beberapa hari ke depan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-21-3",
   "edisi": "2026-09-21",
   "benang": "Laba Tambang-Migas Tinggi, Negara Perketat Ekspor",
   "klaim": "Negara memperbesar kendali atas rente dari windfall sektor tambang dan migas lewat penataan ulang tata kelola batu bara dan nikel melalui bursa komoditas domestik BMKS dan ekspor satu pintu Danantara SDI.",
   "penanda": "Realisasi transaksi pertama lewat BMKS serta volume ekspor yang benar-benar melalui skema satu pintu Danantara SDI",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-21-2",
   "edisi": "2026-09-21",
   "benang": "Restrukturisasi Utang BUMN Karya Berlanjut",
   "klaim": "Pola penyelesaian gagal bayar di BUMN Karya tampak mengikuti jejak yang sama seperti Waskita, yaitu perpanjangan tenor dan pemotongan kupon, sehingga WIKA diperkirakan akan menempuh pola restrukturisasi serupa.",
   "penanda": "Hasil rapat-rapat pemegang utang WIKA (RUPSU Sukuk Mudharabah Tahap I 2021 dan RUPO Obligasi Berkelanjutan II Tahap I 2021 pada 19 Oktober, RUPO Obligasi Berkelanjutan II Tahap II 2022 pada 20 Oktober, serta RUPSU Sukuk Mudharabah Tahap I 2022 pada 21 Oktober)",
   "tenggat": "2026-10-21",
   "tenggatLabel": "19 sampai 21 Oktober",
   "status": "patah",
   "bukti": {
    "slug": "wika-gagal-bayar-sukuk-rupsu-tak-capai-keputusan",
    "judul": "WIKA Gagal Bayar Sukuk, RUPSU Tak Capai Keputusan",
    "tanggal": "21 Oktober 2026",
    "alasan": "Artikel 21 Oktober menunjukkan RUPSU Sukuk Mudharabah WIKA justru gagal bayar dan usulan penyelesaiannya ditolak mayoritas pemegang sukuk sehingga tak capai keputusan, bukan mengikuti pola mulus restrukturisasi perpanjangan tenor dan pemotongan kupon seperti Waskita."
   }
  },
  {
   "id": "2026-09-21-1",
   "edisi": "2026-09-21",
   "benang": "Rupiah dan IHSG Tertekan Jelang Keputusan BI",
   "klaim": "Pelaku pasar condong memperkirakan Bank Indonesia akan menahan suku bunga acuan pekan ini meski tekanan eksternal terhadap rupiah dan IHSG masih berlanjut.",
   "penanda": "Hasil resmi Rapat Dewan Gubernur BI pekan ini",
   "tenggat": "2026-09-27",
   "tenggatLabel": "pekan ini",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "bi-tahan-suku-bunga-5-75-perkuat-insentif-jaga-rupiah",
    "judul": "BI Tahan Suku Bunga 5,75%, Perkuat Insentif Jaga Rupiah",
    "tanggal": "21 Oktober 2026",
    "alasan": "Artikel ini melaporkan BI resmi menahan suku bunga acuan di 5,75% sambil memperkuat insentif untuk menjaga rupiah, sesuai arah yang diklaim."
   }
  },
  {
   "id": "2026-09-18-3",
   "edisi": "2026-09-18",
   "benang": "Gelombang Tambah Modal Non-HMETD Menyebar",
   "klaim": "Aksi tambah modal sedang marak menjelang klaster RUPSLB akhir Oktober, dan penentu arahnya adalah bagaimana penggunaan dana masing-masing diungkap setelah rapat-rapat itu digelar.",
   "penanda": "Pengungkapan penggunaan dana masing-masing emiten setelah klaster RUPSLB akhir Oktober digelar",
   "tenggat": "2026-10-31",
   "tenggatLabel": "klaster RUPSLB akhir Oktober",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-09-18-2",
   "edisi": "2026-09-18",
   "benang": "Pengawasan Bursa Meluas ke Free Float",
   "klaim": "Melanjutkan pola dari edisi kemarin, jumlah emiten yang terjaring masalah kepatuhan dan pelaporan di bursa terus bertambah, dan arah ini akan terkonfirmasi lebih jauh saat PTSN dan DMND benar-benar merealisasikan aksi korporasi yang mereka sebut untuk memenuhi syarat free float.",
   "penanda": "PTSN dan DMND merealisasikan aksi korporasi yang mereka sebut untuk memenuhi syarat minimum saham beredar publik",
   "tenggat": null,
   "tenggatLabel": "saat PTSN dan DMND benar-benar merealisasikan aksi korporasi yang mereka sebut",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-18-1",
   "edisi": "2026-09-18",
   "benang": "Tekanan Gagal Bayar Menjalar di BUMN Karya",
   "klaim": "Tekanan likuiditas menjalar di sektor konstruksi pelat merah dan tidak lagi terbatas pada satu emiten, dengan arah ini akan makin terlihat dari apakah ADHI dan WIKA mampu menuntaskan restrukturisasi kupon dan bagi hasil yang tertunda sebelum jatuh tempo pembayaran berikutnya.",
   "penanda": "Apakah ADHI dan WIKA mampu menuntaskan restrukturisasi kupon dan bagi hasil yang tertunda",
   "tenggat": null,
   "tenggatLabel": "sebelum jatuh tempo pembayaran berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-17-3",
   "edisi": "2026-09-17",
   "benang": "Pemerintah Turun Tangan di Rantai Energi",
   "klaim": "Pemerintah kian mengambil peran operasional langsung di titik distribusi energi, dari lelang ulang blok migas hulu hingga pengawalan langsung Dirjen Minerba atas pengadaan batu bara ke PLN, justru ketika minat investor di sisi hulu belum sepenuhnya pulih.",
   "penanda": "Hasil lelang ulang tiga blok migas (Rombebai, Maratua II, Jayapura) dan apakah pengawalan langsung Dirjen Minerba mencegah pemadaman listrik pada bulan-bulan mendatang",
   "tenggat": null,
   "tenggatLabel": "hasil lelang ulang tiga blok migas tadi dan apakah pengawalan langsung Dirjen Minerba benar mencegah pemadaman pada bulan-bulan mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-17-2",
   "edisi": "2026-09-17",
   "benang": "Pengawasan Emiten Bermasalah Menajam",
   "klaim": "Pengawasan Bursa terhadap emiten kecil dan menengah yang menunjukkan tekanan keuangan nyata (seperti ADHI, UNTD, MGLV, VICI, dan BJBS) akan terus menajam, dengan langkah berikutnya yang layak dipantau adalah public expose WIKA.",
   "penanda": "Public expose WIKA, forum publik pertama sejak peringkat empat obligasinya diturunkan ke status gagal bayar",
   "tenggat": "2026-10-01",
   "tenggatLabel": "public expose WIKA pada 1 Oktober",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-09-17-1",
   "edisi": "2026-09-17",
   "benang": "Kepatuhan Free Float Masih Molor",
   "klaim": "Bursa akan terus memberi perpanjangan waktu ketimbang menuntut kepatuhan segera kepada delapan emiten yang belum memenuhi syarat free float 15 persen, sehingga tidak satu pun dari mereka bakal dikenai sanksi langsung soal free float dalam waktu dekat, berbeda dengan penegakan keras yang justru datang lewat jalur pemantauan khusus seperti kasus suspensi INPS.",
   "penanda": "Pencapaian target free float YUPI sebesar 12,5 persen",
   "tenggat": "2027-03-31",
   "tenggatLabel": "target YUPI mencapai 12,5 persen pada Maret 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-16-3",
   "edisi": "2026-09-16",
   "benang": "Belanja energi diarahkan ke infrastruktur dasar",
   "klaim": "Belanja dan kontrak konkret di sektor energi diarahkan untuk memperkuat ketahanan energi dan pemerataan akses listrik, bukan sekadar wacana.",
   "penanda": "Realisasi penyerapan anggaran Rp22,51 triliun untuk jaringan listrik desa dan gas rumah tangga, termasuk pencapaian target 400 ribu rumah tangga penerima bantuan pasang listrik",
   "tenggat": "2027-12-31",
   "tenggatLabel": "sepanjang 2027",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-16-2",
   "edisi": "2026-09-16",
   "benang": "Ekspansi pasar ekspor di tengah temuan kebocoran",
   "klaim": "Arah kebijakan pemerintah menuju perluasan pasar tujuan ekspor lewat sejumlah perjanjian dagang seperti ICA-CEPA, MoU investasi dengan Tiongkok, dan perundingan dengan Sri Lanka.",
   "penanda": "ICA-CEPA dengan Kanada berlaku penuh",
   "tenggat": "2026-12-31",
   "tenggatLabel": "akhir 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-16-1",
   "edisi": "2026-09-16",
   "benang": "Pengawasan bursa ke emiten kecil makin ketat",
   "klaim": "Pengawasan dan pengetatan sanksi Bursa Efek Indonesia terhadap emiten kecil akan terus menguat, dengan cakupan yang melebar ke lebih banyak emiten dan jenis pelanggaran.",
   "penanda": "Jumlah emiten yang masuk pemantauan khusus atau kena sanksi keterlambatan terus bertambah",
   "tenggat": null,
   "tenggatLabel": "pekan-pekan mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-15-3",
   "edisi": "2026-09-15",
   "benang": "Pengawasan Bursa ke emiten kecil terus diperketat",
   "klaim": "Bursa Efek Indonesia diperkirakan terus memperpanjang tenggat sekaligus memperluas cakupan pengawasan terhadap emiten kecil dengan struktur kepemilikan atau riwayat perdagangan bermasalah, seperti terlihat pada kasus PURI, CEKA, TRUK, dan LCKM.",
   "penanda": "Jawaban resmi LCKM dan realisasi rencana CEKA memenuhi syarat free float",
   "tenggat": "2026-09-30",
   "tenggatLabel": "jawaban resmi LCKM yang jatuh tempo 30 September",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-09-15-2",
   "edisi": "2026-09-15",
   "benang": "Gejolak saham kecil meluas, rupiah ikut melemah",
   "klaim": "Volatilitas saham kecil dan pelemahan rupiah kemungkinan mereda jika konferensi pers ALCo Kementerian Keuangan menunjukkan defisit APBN terkendali, tetapi berpotensi berlanjut jika data realisasi APBN tertunda lagi atau defisit melebar.",
   "penanda": "Konferensi pers ALCo Kementerian Keuangan",
   "tenggat": null,
   "tenggatLabel": "begitu konferensi pers ALCo Kementerian Keuangan digelar",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-15-1",
   "edisi": "2026-09-15",
   "benang": "Tekanan utang korporasi melebar, ULN pemerintah naik",
   "klaim": "Tekanan utang korporasi diperkirakan terus melebar, dengan swasta menahan diri menambah pinjaman luar negeri sementara emiten yang sudah terbebani utang memilih melepas saham atau aset dibanding kas, sejalan dengan kenaikan ULN pemerintah menjadi US$454,8 miliar pada Juli 2026.",
   "penanda": "Data ULN Agustus dari Bank Indonesia dan langkah lembaga pemeringkat lain terhadap obligasi korporasi",
   "tenggat": null,
   "tenggatLabel": "dalam beberapa pekan mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-14-3",
   "edisi": "2026-09-14",
   "benang": "BEI kejar kepatuhan free float emiten kecil",
   "klaim": "Bursa lebih mungkin kembali memberi ruang waktu seperti preseden KOCI ketimbang mengambil langkah lebih tegas terhadap emiten yang belum memenuhi syarat free float dalam jangka pendek.",
   "penanda": "Realisasi rencana pelepasan sebagian saham pengendali oleh RODA dan UANG, terlihat dari langkah konkret dan keterbukaan informasi lanjutan ke bursa",
   "tenggat": "2026-12-14",
   "tenggatLabel": "beberapa bulan ke depan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-14-2",
   "edisi": "2026-09-14",
   "benang": "Tekanan kredit korporasi kian melebar",
   "klaim": "Tekanan pembiayaan yang mulanya terlihat pada BUMN karya kini melebar ke lebih banyak emiten di luar sektor konstruksi.",
   "penanda": "Sidang PKPU ADCP dan realisasi restrukturisasi utang ADHI",
   "tenggat": "2026-09-30",
   "tenggatLabel": "sidang PKPU ADCP pada 17 September dan restrukturisasi utang ADHI yang ditargetkan rampung bulan ini",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-09-14-1",
   "edisi": "2026-09-14",
   "benang": "Menkeu baru redam gejolak, sorotan geser ke minyak",
   "klaim": "Sorotan pasar akan berpindah dari isu personalia menteri keuangan ke langkah kebijakan fiskal konkret dari Menteri Keuangan Suahasil Nazara, terutama soal subsidi energi.",
   "penanda": "Pernyataan atau kebijakan resmi pertama Suahasil Nazara soal asumsi harga minyak dan subsidi BBM, serta pergerakan harga minyak dunia",
   "tenggat": "2026-09-21",
   "tenggatLabel": "dalam sepekan ke depan",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-09-11-3",
   "edisi": "2026-09-11",
   "benang": "Musim public expose: laba tumbuh, kas tak selalu ikut",
   "klaim": "Kesenjangan antara laba di atas kertas dan arus kas riil emiten masih akan berpola sama, dengan arah yang bisa melebar atau menyempit.",
   "penanda": "Laporan keuangan kuartal III yang mulai terbit",
   "tenggat": "2026-10-31",
   "tenggatLabel": "akhir Oktober",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "sdpc-catat-laba-melonjak-49-arus-kas-operasi-negatif",
    "judul": "SDPC catat laba melonjak 49%, arus kas operasi negatif",
    "tanggal": "30 Oktober 2026",
    "alasan": "Laporan kuartal III SDPC menunjukkan laba bersih melonjak 49% namun arus kas operasi negatif, membuktikan kesenjangan laba di atas kertas dengan arus kas riil masih berlanjut seperti diklaim."
   }
  },
  {
   "id": "2026-09-11-2",
   "edisi": "2026-09-11",
   "benang": "Lonjakan minyak dunia terus menekan rupiah dan IHSG",
   "klaim": "Tekanan pelemahan rupiah dan IHSG akibat lonjakan harga minyak dan kenaikan yield obligasi AS masih akan berlanjut, dengan arah yang bisa mereda atau justru meluas.",
   "penanda": "Perkembangan gangguan pelayaran di Selat Hormuz dan Laut Merah",
   "tenggat": "2026-09-18",
   "tenggatLabel": "dalam beberapa hari mendatang",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "rupiah-tertekan-ke-rp17-847-bi-sebut-penyebabnya",
    "judul": "Rupiah Tertekan ke Rp17.847, BI Sebut Penyebabnya",
    "tanggal": "21 September 2026",
    "alasan": "Artikel ini melaporkan rupiah melemah ke Rp17.847 dan BI mengaitkannya dengan lonjakan harga minyak dunia di atas US$100 per barel akibat gejolak yang mengindikasikan tekanan berlanjut sesuai arah klaim."
   }
  },
  {
   "id": "2026-09-11-1",
   "edisi": "2026-09-11",
   "benang": "Tekanan utang BUMN karya makin dalam",
   "klaim": "Tekanan utang di sektor konstruksi pelat merah masih akan berlanjut dan belum mereda, menyusul gagal bayar WIKA dan pemangkasan peringkat PTPP meski restrukturisasi sudah masuk tahap implementasi.",
   "penanda": "Apakah PTPP bisa merealisasikan pembayaran sesuai skema restrukturisasi baru tanpa penundaan lanjutan pada tahap berikutnya",
   "tenggat": null,
   "tenggatLabel": "pada tahap berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-10-3",
   "edisi": "2026-09-10",
   "benang": "Laba semester satu naik di kertas, margin tergerus",
   "klaim": "Pola laba bersih semester satu yang terlihat tumbuh di kertas pada SMDR, ISEA, dan ANHI (PACK) namun ditopang faktor non operasional sementara bisnis inti tertekan beban bunga, penyusutan, atau biaya produksi, akan terlihat berlanjut atau mereda pada laporan kuartal tiga 2026, khususnya lewat apakah margin kotor mereka membaik.",
   "penanda": "Laporan kuartal tiga 2026 dari SMDR, ISEA, dan ANHI (PACK), khususnya perubahan margin kotor mereka",
   "tenggat": null,
   "tenggatLabel": "laporan kuartal tiga 2026 dari emiten-emiten ini",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-10-2",
   "edisi": "2026-09-10",
   "benang": "Lonjakan minyak tekan rupiah dan IHSG",
   "klaim": "Tekanan eksternal dari harga minyak yang melonjak (Brent tembus US$100 per barel) tampak lebih mungkin mendominasi pelemahan rupiah dan koreksi IHSG dalam jangka pendek dibanding sinyal domestik penopang seperti penjualan ritel dan keyakinan konsumen, yang justru melemah.",
   "penanda": "Pergerakan harga minyak dan rupiah dalam beberapa hari ke depan, serta rilis final survei penjualan eceran Agustus dari Bank Indonesia",
   "tenggat": null,
   "tenggatLabel": "pergerakan harga minyak dan rupiah dalam beberapa hari ke depan, serta rilis final survei penjualan eceran Agustus dari Bank Indonesia",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-10-1",
   "edisi": "2026-09-10",
   "benang": "Alat berat dan pembiayaan tambang mengerem",
   "klaim": "Tekanan yang menghantam United Tractors, Astra, dan HDFA lebih disebabkan oleh sisi alat berat dan pembiayaan ketimbang oleh harga komoditas batu bara itu sendiri, sebagaimana ditunjukkan lonjakan laba Bukit Asam 218 persen di tengah anjloknya laba United Tractors, Astra, dan HDFA.",
   "penanda": "Laporan kinerja kuartal tiga 2026 dari United Tractors dan realisasi belanja modal tambang yang didorong Kadin ESDM untuk lebih hati-hati",
   "tenggat": null,
   "tenggatLabel": "laporan kinerja kuartal tiga 2026 dari United Tractors dan realisasi belanja modal tambang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-09-3",
   "edisi": "2026-09-09",
   "benang": "Ruang fiskal terjepit di tengah kenaikan transfer daerah",
   "klaim": "Skenario yang lebih mungkin saat ini adalah skema bunga cicilan pinjaman program Koperasi Desa Merah Putih senilai Rp13,4 triliun tetap berjalan seperti sekarang tanpa penyesuaian struktur bunga, sehingga belum pasti apakah kenaikan pagu Transfer ke Daerah 2027 benar-benar menambah ruang gerak daerah.",
   "penanda": "Apakah pemerintah menyesuaikan struktur bunga skema KDMP atau membiarkannya berjalan seperti sekarang.",
   "tenggat": null,
   "tenggatLabel": "saat pembahasan RAPBN 2027 berlanjut menuju pengesahan di DPR",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-09-2",
   "edisi": "2026-09-09",
   "benang": "Data domestik kuatkan rupiah dan keyakinan konsumen",
   "klaim": "Arah rupiah dan keyakinan konsumen condong menguat, ditopang data cadangan devisa, penjualan eceran, dan Indeks Keyakinan Konsumen yang kali ini bergerak searah.",
   "penanda": "Apakah IHSG mampu menembus resistance 6.700 yang belum tertembus di tengah pelemahan Wall Street.",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-09-1",
   "edisi": "2026-09-09",
   "benang": "BUMN karya kembali tertekan likuiditas",
   "klaim": "Arah tekanan likuiditas pada klaster BUMN karya seperti WIKA, WSBP, dan ADHI condong memburuk, seiring melebarnya jarak antara korporasi besar dan kecil.",
   "penanda": "Apakah WIKA bisa menuntaskan pembayaran susulan pokok, bunga obligasi, dan bagi hasil sukuk mudharabah setelah suspensi sahamnya diperpanjang BEI.",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-08-3",
   "edisi": "2026-09-08",
   "benang": "Pemerintah rapatkan identitas dengan rekening bank",
   "klaim": "Pemerintah bergerak menyatukan data kependudukan (NIK Dukcapil), rekening bank, dan infrastruktur pembayaran QRIS menjadi satu sistem identitas-keuangan.",
   "penanda": "Tanggal mulai konkret penerbitan KTP yang otomatis menyertakan nomor rekening bank",
   "tenggat": null,
   "tenggatLabel": "tanggal mulai konkret penerbitan KTP yang otomatis menyertakan nomor rekening bank",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-08-2",
   "edisi": "2026-09-08",
   "benang": "Optimisme resmi vs data yang masih beragam",
   "klaim": "Klaim Menkeu Purbaya bahwa aliran uang ke ekonomi mulai pulih sejak Juli lebih merupakan ekspektasi yang dibangun lebih dulu daripada tercermin dalam data resmi.",
   "penanda": "Rilis data uang beredar serta penyaluran kredit Agustus oleh Bank Indonesia",
   "tenggat": "2026-10-07",
   "tenggatLabel": "begitu Bank Indonesia merilis data uang beredar serta penyaluran kredit Agustus, yang biasanya terbit awal bulan berikutnya",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-09-08-1",
   "edisi": "2026-09-08",
   "benang": "Jarak korporasi besar dan kecil kian lebar",
   "klaim": "Jarak arus kas antara korporasi besar dan korporasi kecil-menengah akan terus melebar.",
   "penanda": "Hasil rapat pemegang obligasi dan sukuk Pos Indonesia pada 21 September",
   "tenggat": "2026-09-21",
   "tenggatLabel": "begitu hasil rapat pemegang obligasi dan sukuk Pos Indonesia pada 21 September keluar",
   "status": "patah",
   "bukti": {
    "slug": "post-akui-gagal-bayar-bunga-obligasi-likuiditas-tekan-rp83-m",
    "judul": "POST Akui Gagal Bayar Bunga Obligasi, Likuiditas Tekan Rp83 M",
    "tanggal": "6 Oktober 2026",
    "alasan": "Artikel arsip menunjukkan Pos Indonesia, korporasi besar, justru gagal bayar bunga obligasi dan likuiditasnya tertekan Rp83 M, berlawanan dengan klaim bahwa korporasi besar makin unggul arus kasnya dibanding korporasi kecil-menengah."
   }
  },
  {
   "id": "2026-09-07-3",
   "edisi": "2026-09-07",
   "benang": "Penindakan ekonomi ilegal terus menanjak",
   "klaim": "Total penindakan ekonomi ilegal sepanjang 2026 kemungkinan besar akan melampaui capaian penuh sepanjang 2025.",
   "penanda": "Data penindakan Bea Cukai bulan berikutnya atau rekapitulasi akhir tahun.",
   "tenggat": "2026-12-31",
   "tenggatLabel": "rekapitulasi akhir tahun",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-07-2",
   "edisi": "2026-09-07",
   "benang": "Laba bank tumbuh, napas pendanaan memendek",
   "klaim": "Tekanan pendanaan sudah mulai terasa di bawah permukaan laba perbankan yang masih tumbuh, meski BTN, ARTO, dan AMOR masih membukukan kenaikan laba yang solid.",
   "penanda": "Data pertumbuhan kredit perbankan Agustus dari Bank Indonesia dan margin bunga bersih pada laporan kuartal berikutnya.",
   "tenggat": null,
   "tenggatLabel": "data pertumbuhan kredit perbankan Agustus dari Bank Indonesia dan margin bunga bersih pada laporan kuartal berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-07-1",
   "edisi": "2026-09-07",
   "benang": "Jarak kas korporasi besar dan kecil melebar",
   "klaim": "Korporasi besar masih punya bantalan kas yang kuat sementara makin banyak emiten kecil dan menengah yang kasnya tergerus, sehingga jarak keduanya akan terus melebar.",
   "penanda": "Apakah ADCP akhirnya melunasi bunga obligasi Rp10,29 miliar setelah lewat jatuh tempo 8 September.",
   "tenggat": "2026-09-08",
   "tenggatLabel": "setelah jatuh tempo besok",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "adcp-tunda-kupon-obligasi-ke-2027-suspensi-belum-pulih",
    "judul": "ADCP Tunda Kupon Obligasi ke 2027, Suspensi Belum Pulih",
    "tanggal": "30 September 2026",
    "alasan": "Artikel ini menunjukkan ADCP gagal melunasi bunga obligasi setelah jatuh tempo dan malah menunda pembayarannya ke 2027 sementara suspensi sahamnya belum pulih, sesuai arah klaim bahwa tekanan kas pada emiten kecil-menengah terus berlanjut."
   }
  },
  {
   "id": "2026-09-04-3",
   "edisi": "2026-09-04",
   "benang": "Kas dan solvabilitas emiten kecil mulai retak",
   "klaim": "Arah tekanan solvabilitas pada emiten-emiten kecil seperti TGRA, INCF, PEVE, dan BATR sudah cukup jelas dan berpotensi berlanjut.",
   "penanda": "Apakah INCF dan PEVE mendapat suntikan dana atau restrukturisasi utang sebelum laporan keuangan kuartal III terbit",
   "tenggat": null,
   "tenggatLabel": "sebelum laporan keuangan kuartal III terbit",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-04-2",
   "edisi": "2026-09-04",
   "benang": "Saham beredar bebas terus menyempit",
   "klaim": "Porsi saham publik yang beredar bebas di sejumlah emiten kecil hingga menengah terus mengecil lewat mekanisme tender offer, seperti terlihat pada PNGO, SAFE, SUPR, dan EDGE.",
   "penanda": "Kepastian jadwal dan jumlah refloat PNGO, atau tuntasnya proses delisting EDGE",
   "tenggat": null,
   "tenggatLabel": "kepastian jadwal dan jumlah refloat PNGO, atau tuntasnya proses delisting EDGE",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-04-1",
   "edisi": "2026-09-04",
   "benang": "Margin dan pendanaan bank mulai terasa tertekan",
   "klaim": "Tekanan pendanaan perbankan sedang meluas ke banyak bank, bukan cuma isu satu bank, seperti terlihat dari susutnya margin bunga bersih BBCA dan menyusutnya aset serta simpanan nasabah di entitas induk Bank Jatim.",
   "penanda": "Data pertumbuhan kredit dan dana pihak ketiga perbankan nasional pada rilis BI berikutnya",
   "tenggat": null,
   "tenggatLabel": "rilis BI berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-03-3",
   "edisi": "2026-09-03",
   "benang": "Ekspansi Emiten, Ditopang Utang atau Mulai Berbuah",
   "klaim": "Tekanan neraca akibat ekspansi emiten seperti BLOG, HEAL, dan MGLV lebih mungkin berlanjut dulu sebelum membaik, karena ekspansi BLOG dan HEAL masih tahap awal beroperasi dan rights issue MGLV baru berupa rencana.",
   "penanda": "Apakah lokasi cold storage baru BLOG dan rumah sakit baru HEAL sudah mulai berkontribusi penuh ke pendapatan.",
   "tenggat": "2026-09-08",
   "tenggatLabel": "rangkaian public expose semester satu 2026 yang dijadwalkan 8 September 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-09-03-2",
   "edisi": "2026-09-03",
   "benang": "APBN Ditekan dari Sisi Belanja dan Penerimaan",
   "klaim": "Belanja APBN ditekan lewat efisiensi anggaran Makan Bergizi Gratis sementara pengumpulan pajak diperketat lewat pembersihan internal Ditjen Pajak dan Bea Cukai, dua front yang bergerak bersamaan menjelang tutup tahun anggaran.",
   "penanda": "Realisasi anggaran MBG akhir tahun dibandingkan target di bawah Rp200 triliun, dan capaian penerimaan Ditjen Pajak terhadap target Rp806 triliun.",
   "tenggat": "2026-12-31",
   "tenggatLabel": "menjelang tutup tahun anggaran / akhir tahun",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-03-1",
   "edisi": "2026-09-03",
   "benang": "Likuiditas Perbankan Makin Terkoordinasi",
   "klaim": "Otoritas likuiditas perbankan bergerak dari sekadar menambah ruang likuiditas ke penataan jadwal dan pencarian investor yang lebih terencana.",
   "penanda": "Kecepatan penyerapan insentif KLM baru mendekati batas 6,0 persen dari DPK, dan keberhasilan kerja sama LPS-Kadin DKI Jakarta mempertemukan investor nyata untuk BPR/BPRS bermasalah.",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-01-3",
   "edisi": "2026-09-01",
   "benang": "Sejumlah Emiten Tunjukkan Tekanan Utang dan Tata Kelola",
   "klaim": "Pola tekanan likuiditas dan kepatuhan keterbukaan yang muncul bersamaan di berbagai sektor, konstruksi, properti, dan perkebunan, akan semakin sering berulang.",
   "penanda": "Jadwal ulang RUPSU sukuk WIKA Tahap I dan hasil rights issue CBRE",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-09-01-2",
   "edisi": "2026-09-01",
   "benang": "Defisit Migas Terus Menggerus Surplus Dagang",
   "klaim": "Tekanan defisit migas terhadap neraca dagang kemungkinan akan berlanjut dalam jangka pendek karena skala substitusi energi domestik lewat program PLTS masih kecil.",
   "penanda": "Data ekspor-impor Agustus dari BPS",
   "tenggat": "2026-10-05",
   "tenggatLabel": "awal Oktober",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "surplus-perdagangan-ri-september-menyusut-ke-us-3-36-miliar",
    "judul": "Surplus Perdagangan RI September Menyusut ke US$3,36 Miliar",
    "tanggal": "3 November 2026",
    "alasan": "Artikel ini melaporkan defisit migas melebar ke US$2,31 miliar sehingga menggerus surplus dagang, menunjukkan tekanan defisit migas terhadap neraca dagang memang masih berlanjut."
   }
  },
  {
   "id": "2026-09-01-1",
   "edisi": "2026-09-01",
   "benang": "Dana Asing Masuk, Pasar Merespons Positif",
   "klaim": "Sentimen makro Indonesia sedang menuju penguatan, tecermin dari derasnya dana asing masuk, turunnya yield SBN, menguatnya IHSG dan rupiah, serta naiknya proyeksi pertumbuhan BI, dan pola ini akan diuji oleh keputusan suku bunga acuan berikutnya.",
   "penanda": "Keputusan suku bunga acuan pada rapat dewan gubernur BI berikutnya",
   "tenggat": "2026-09-15",
   "tenggatLabel": "rapat dewan gubernur BI berikutnya di pertengahan September",
   "status": "patah",
   "bukti": {
    "slug": "bi-tahan-suku-bunga-acuan-5-75-di-tengah-rupiah-tertekan",
    "judul": "BI Tahan Suku Bunga Acuan 5,75% di Tengah Rupiah Tertekan",
    "tanggal": "23 September 2026",
    "alasan": "Pada rapat dewan gubernur BI berikutnya, rupiah justru dilaporkan tertekan (melemah 0,78%) dan inflasi naik dari 2,88% ke 3,19%, berlawanan dengan arah penguatan rupiah dan sentimen makro yang diklaim."
   }
  },
  {
   "id": "2026-08-31-3",
   "edisi": "2026-08-31",
   "benang": "Anggaran 2027 Melebar dari Pertahanan ke Infrastruktur",
   "klaim": "Belanja dan target investasi negara untuk 2027 sudah bergerak ke atas sebelum pembahasan resmi dimulai, dan kenaikan pagu indikatif ini akan bertahan sampai pengesahan akhir.",
   "penanda": "Pembahasan RAPBN 2027 di DPR",
   "tenggat": null,
   "tenggatLabel": "dalam beberapa pekan mendatang",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-31-2",
   "edisi": "2026-08-31",
   "benang": "Musim Laporan Semester I: Laba Kop, Inti Retak",
   "klaim": "Pola laba besar yang menutupi keretakan bisnis inti dan struktur utang, seperti terlihat pada DOOH, UNTR, TAMA, CASH, dan DEWI, akan makin meluas di kalangan emiten.",
   "penanda": "Sisa laporan keuangan emiten lain yang belum rilis serta tindak lanjut Bursa Efek Indonesia atas emiten yang sudah diminta penjelasan seperti KMDS dan LIFE",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-31-1",
   "edisi": "2026-08-31",
   "benang": "Dolar dan Minyak Menekan, Rupiah Sempat Pulih",
   "klaim": "Tekanan dolar dan minyak terhadap rupiah lebih mungkin berlanjut daripada mereda, kecuali inflasi AS turun mendekati target 2 persen sebelum rapat FOMC September atau serangan balasan di Hormuz berhenti.",
   "penanda": "Data inflasi AS dan perkembangan konflik AS-Iran di Selat Hormuz",
   "tenggat": "2026-09-30",
   "tenggatLabel": "sebelum rapat FOMC September / dalam beberapa pekan mendatang",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "rupiah-diprediksi-melemah-imbas-panasnya-as-iran",
    "judul": "Rupiah Diprediksi Melemah Imbas Panasnya AS-Iran",
    "tanggal": "2 Oktober 2026",
    "alasan": "Artikel 2 Oktober 2026 menunjukkan konflik AS-Iran di Hormuz justru memanas (bukan berhenti) dan harga minyak naik, sehingga rupiah diperkirakan terus melemah—persis arah tekanan berlanjut yang diklaim, tanpa bukti syarat pengecualian (inflasi AS ke target atau Hormuz mereda) terpenuhi."
   }
  },
  {
   "id": "2026-08-28-3",
   "edisi": "2026-08-28",
   "benang": "Bursa Bertahan di Rentang Sempit, Pengawasan Berlanjut",
   "klaim": "Arah yang terlihat adalah pasar bertahan di rentang sempit, dengan IHSG diperkirakan tetap sideways di kisaran 6.450 sampai 6.580 hingga akhir pekan.",
   "penanda": "Apakah IHSG keluar dari kisaran 6.450-6.580 sebelum penutupan pekan ini.",
   "tenggat": "2026-08-28",
   "tenggatLabel": "sebelum penutupan pekan ini",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "ihsg-turun-tipis-ke-6-509-77-bank-besar-justru-menguat",
    "judul": "IHSG Turun Tipis ke 6.509,77, Bank Besar Justru Menguat",
    "tanggal": "31 Agustus 2026",
    "alasan": "Artikel ini mencatat IHSG di 6.509,77 (turun tipis 0,13%), masih berada dalam kisaran 6.450-6.580 yang diklaim, tanpa tanda keluar dari rentang tersebut."
   }
  },
  {
   "id": "2026-08-28-2",
   "edisi": "2026-08-28",
   "benang": "Diplomasi Dagang Melebar ke Pasar dan Standar Baru",
   "klaim": "Kedua berita ini mengarah ke hal yang sama, yaitu perluasan pasar ekspor ke luar tujuan tradisional sekaligus penyesuaian standar produk ke tingkat yang dituntut pasar maju.",
   "penanda": "Rampungnya dua perjanjian yang sedang diratifikasi atau kemajuan konkret dalam perundingan dengan Uni Eropa dalam beberapa bulan ke depan.",
   "tenggat": null,
   "tenggatLabel": "beberapa bulan ke depan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-28-1",
   "edisi": "2026-08-28",
   "benang": "Kas Emiten Kecil Kian Terbelah, Bukan Seragam",
   "klaim": "Bukti yang ada saat ini condong ke arah kasus per emiten, bukan tren makro tunggal, karena TUFI dan OLIV membaik lewat pelunasan utang dan penjualan persediaan sementara tekanan MTFN berasal dari biaya bahan baku yang spesifik pada bisnis migasnya.",
   "penanda": "Laporan keuangan kuartal III 2026 yang terbit Oktober-November 2026, apakah tekanan margin seperti MTFN meluas ke emiten migas dan komoditas lain atau tetap terbatas.",
   "tenggat": "2026-11-30",
   "tenggatLabel": "laporan keuangan kuartal III 2026 yang terbit Oktober-November",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "paparan-publik-enrg-laba-bersih-9m26-naik-31-ke-us-72-8-juta",
    "judul": "Paparan Publik ENRG: Laba Bersih 9M26 Naik 31% ke US$72,8 Juta",
    "tanggal": "8 Desember 2026",
    "alasan": "Laporan 9M26 ENRG, emiten migas lain, menunjukkan laba bersih naik 31% dan rasio utang mengecil (bukan tertekan margin bahan baku seperti MTFN), mendukung bahwa tekanan tersebut bersifat kasus per emiten dan tidak meluas ke migas lain."
   }
  },
  {
   "id": "2026-08-27-2",
   "edisi": "2026-08-27",
   "benang": "BEI Perketat Pengawasan Saham Tanpa Pemicu Jelas",
   "klaim": "Volatilitas harga saham yang memicu permintaan penjelasan BEI berturut-turut ini belum tentu bersandar pada perubahan fundamental emiten.",
   "penanda": "Public expose insidentil DOOH",
   "tenggat": "2026-09-04",
   "tenggatLabel": "public expose DOOH pada 4 September nanti",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "dooh-paparkan-visi-jadi-holding-ekosistem-ai-usai-sii-masuk",
    "judul": "DOOH Paparkan Visi Jadi Holding Ekosistem AI Usai SII Masuk",
    "tanggal": "3 September 2026",
    "alasan": "Public expose insidentil DOOH didominasi visi besar dan proyeksi pasar pihak ketiga, tanpa langkah bisnis konkret, sehingga tidak mencerminkan perubahan fundamental emiten."
   }
  },
  {
   "id": "2026-08-27-1",
   "edisi": "2026-08-27",
   "benang": "Tekanan Arus Kas Meluas ke Berbagai Sektor Emiten",
   "klaim": "Tekanan pembiayaan jangka pendek yang semula terpusat di BUMN Karya kini meluas ke berbagai sektor emiten lain di luar konstruksi.",
   "penanda": "Hasil rapat pemegang obligasi PTPP yang menentukan skema restrukturisasi kupon dan jatuh tempo obligasi/sukuknya",
   "tenggat": null,
   "tenggatLabel": "hasil rapat pemegang obligasi PTPP yang menentukan skema restrukturisasi kupon dan jatuh temponya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-26-3",
   "edisi": "2026-08-26",
   "benang": "Pencairan Dana Pemerintah Tersendat Proses Administrasi",
   "klaim": "Proses administratif antar-lembaga, bukan ketiadaan anggaran, akan menunda pembayaran gaji 31.000 karyawan Pos Indonesia karena tagihan ke Kementerian Sosial belum cair.",
   "penanda": "Pencairan tagihan Kemensos ke Pos Indonesia sebelum tenggat gaji karyawan",
   "tenggat": "2026-09-01",
   "tenggatLabel": "tenggat gaji karyawan Pos Indonesia pada 1 September 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-08-26-2",
   "edisi": "2026-08-26",
   "benang": "Volatilitas Pasar Tanpa Pemicu Fundamental yang Jelas",
   "klaim": "Pergerakan pasar hari ini lebih banyak didorong arus jual beli jangka pendek ketimbang perubahan fundamental perusahaan.",
   "penanda": "Isi public expose insidentil CSMI dan YPAS",
   "tenggat": "2026-08-28",
   "tenggatLabel": "public expose insidentil CSMI dan YPAS pada 28 Agustus",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "csmi-utang-ke-pihak-terkait-dan-merek-nws-terganjal-2-tahun",
    "judul": "CSMI: utang ke pihak terkait dan merek NWS terganjal 2 tahun",
    "tanggal": "12 Oktober 2026",
    "alasan": "Public expose CSMI mengakui pertumbuhan pendapatan kecil dan masih merugi, sementara kenaikan harga sahamnya sendiri tidak bisa dijelaskan oleh kondisi fundamental tersebut, menunjukkan pergerakan harga lebih didorong faktor nonfundamental seperti arus jual beli jangka pendek."
   }
  },
  {
   "id": "2026-08-26-1",
   "edisi": "2026-08-26",
   "benang": "BUMN Karya Makin Dalam di Tekanan Arus Kas Sukuk",
   "klaim": "Tekanan arus kas di sektor konstruksi BUMN karya belum mereda dan malah menyebar ke lebih banyak instrumen utang.",
   "penanda": "Hasil kuorum RUPSU WIKA yang menentukan apakah pemegang sukuk menyetujui penundaan pokok dan bagi hasil berjalan tertib atau berubah menjadi gagal bayar resmi",
   "tenggat": "2026-09-15",
   "tenggatLabel": "empat RUPSU WIKA dalam rentang 9 sampai 15 September",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "wika-suspensi-berlanjut-usai-gagal-bayar-sukuk-mudharabah",
    "judul": "WIKA Suspensi Berlanjut Usai Gagal Bayar Sukuk Mudharabah",
    "tanggal": "18 September 2026",
    "alasan": "Artikel ini melaporkan WIKA gagal bayar sukuk mudharabah dan suspensi berlanjut, menunjukkan hasil RUPSU/proses restrukturisasi berujung status gagal bayar resmi, bukan penundaan yang tertib disetujui."
   }
  },
  {
   "id": "2026-08-25-2",
   "edisi": "2026-08-25",
   "benang": "Keputusan Korporasi Menanti Kuorum Pemegang Saham",
   "klaim": "Peluang kuorum tercapai pada RUPO lanjutan ADHI putaran kedua lebih kecil ketimbang skenario gagal lagi, sementara nasib akuisisi rumah sakit HMBC oleh VISI baru akan ketahuan dari hasil RUPS independen yang mensyaratkan suara pemegang saham tanpa kepentingan pribadi atau afiliasi dengan direksi dan komisaris.",
   "penanda": "RUPO lanjutan ADHI dan RUPS independen VISI",
   "tenggat": "2026-09-30",
   "tenggatLabel": "RUPO lanjutan digeser ke 11 September 2026 dan RUPS independen VISI pada 30 September 2026",
   "status": "patah",
   "bukti": {
    "slug": "akuisisi-visi-rampung-kuasai-72-91-saham-hmbc-per-30-okt",
    "judul": "Akuisisi VISI Rampung: Kuasai 72,91% Saham HMBC per 30 Okt",
    "tanggal": "12 November 2026",
    "alasan": "Artikel ini menunjukkan akuisisi HMBC oleh VISI sudah rampung dengan kepemilikan 72,91% per 30 Oktober, bukan masih menunggu kepastian dari RUPS independen seperti yang diklaim."
   }
  },
  {
   "id": "2026-08-25-1",
   "edisi": "2026-08-25",
   "benang": "Transisi Surya: Klaim Besar, Realisasi Baru 5 Persen",
   "klaim": "Program PLTS 100 gigawatt-peak berjalan menuju penggantian pembangkit diesel secara bertahap, dan klaim manfaat penghematan subsidi serta lapangan kerja yang disampaikan Menteri ESDM akan menguat atau patah tergantung laporan realisasi tahap berikutnya menuju target tersebut.",
   "penanda": "laporan realisasi tahap berikutnya menuju target 100 gigawatt-peak",
   "tenggat": null,
   "tenggatLabel": "target 100 gigawatt-peak yang dipatok Presiden Prabowo Subianto untuk rampung dalam tiga tahun",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-24-3",
   "edisi": "2026-08-24",
   "benang": "Kredit Korporasi di Luar Sektor Bermasalah Tetap Jalan",
   "klaim": "Tekanan utang saat ini masih terkonsentrasi di BUMN karya dan belum menjalar menjadi pengetatan kredit yang lebih luas.",
   "penanda": "Data pertumbuhan kredit perbankan Agustus dari Bank Indonesia dan langkah Fitch berikutnya jika leverage EXCL terus naik",
   "tenggat": null,
   "tenggatLabel": "data pertumbuhan kredit perbankan Agustus dari Bank Indonesia",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-24-2",
   "edisi": "2026-08-24",
   "benang": "Bursa Naik Level dari Tanya ke Sanksi Nyata",
   "klaim": "Bursa Efek Indonesia semakin cepat berpindah dari klarifikasi rutin menjadi sanksi begitu ada pelanggaran konkret.",
   "penanda": "Apakah REFI menyampaikan laporan keuangannya sebelum sanksi naik ke Peringatan Tertulis II",
   "tenggat": null,
   "tenggatLabel": "sebelum sanksi naik ke Peringatan Tertulis II",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-24-1",
   "edisi": "2026-08-24",
   "benang": "Distres Utang BUMN Karya Terus Menajam",
   "klaim": "ADHI dan PTPP bergerak searah dari indikasi tekanan kas menjadi langkah restrukturisasi dan gagal bayar utang yang nyata.",
   "penanda": "Hasil pemungutan suara RUPSLB PTPP atas Master Restructuring Agreement",
   "tenggat": "2026-09-15",
   "tenggatLabel": "RUPSLB PTPP pada 15 September 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-08-21-3",
   "edisi": "2026-08-21",
   "benang": "Dua Jalur Beda Membereskan Ekuitas Bermasalah",
   "klaim": "Pola dilusi besar seperti yang dialami pemegang saham lama MKNT berpotensi berulang di emiten bermasalah lain yang membereskan ekuitas negatif lewat konversi utang menjadi saham.",
   "penanda": "Hasil RUPS yang menyetujui skema konversi utang menjadi saham tersebut dan respons harga sahamnya begitu saham baru resmi terbit.",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-21-2",
   "edisi": "2026-08-21",
   "benang": "Bursa Naikkan Level dari Bertanya Menjadi Sanksi",
   "klaim": "Arah pola pengawasan bursa jelas bergeser dari sekadar permintaan penjelasan menjadi tindakan pengawasan nyata seperti Papan Pemantauan Khusus terhadap saham yang gejolaknya berlanjut tanpa penjelasan material.",
   "penanda": "Apakah OKAS, FPNI, MRAT, atau PGUN menyusul MDIA masuk papan pemantauan khusus bila volatilitasnya berlanjut.",
   "tenggat": null,
   "tenggatLabel": null,
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-21-1",
   "edisi": "2026-08-21",
   "benang": "Utang BUMN Konstruksi Bergerak ke Status Gagal Bayar",
   "klaim": "Arah pola gagal bayar utang BUMN konstruksi sudah jelas menuju perluasan kasus gagal bayar yang terkonfirmasi di segmen ini.",
   "penanda": "Apakah ADHI benar-benar menunda pembayaran bunga obligasinya pada 24 Agustus atau berhasil melunasi seperti PPGD.",
   "tenggat": "2026-08-24",
   "tenggatLabel": "24 Agustus",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "bei-suspensi-saham-adhi-usai-gagal-bayar-kupon-obligasi",
    "judul": "BEI Suspensi Saham ADHI usai Gagal Bayar Kupon Obligasi",
    "tanggal": "24 Agustus 2026",
    "alasan": "Artikel arsip menunjukkan ADHI benar-benar gagal bayar kupon obligasi (bukan sekadar potensi) sehingga sahamnya disuspensi BEI, diperkuat artikel RUPO ADHI yang menyetujui penundaan bunga obligasi ke Juli 2027."
   }
  },
  {
   "id": "2026-08-20-3",
   "edisi": "2026-08-20",
   "benang": "Sejumlah Emiten Perkuat Kas Lewat Dividen dan Pelunasan",
   "klaim": "Arahnya jelas ke penguatan posisi kas jangka pendek di sektor-sektor YUPI, AVIA, dan RATU karena kas yang sudah terealisasi dari laba dan penerbitan surat utang sebelumnya, bukan proyeksi baru.",
   "penanda": "Laporan arus kas kuartal ketiga dari masing-masing perusahaan (YUPI, AVIA, RATU)",
   "tenggat": "2026-11-30",
   "tenggatLabel": "laporan arus kas kuartal ketiga dari masing-masing perusahaan yang terbit Oktober hingga November",
   "status": "patah",
   "bukti": {
    "slug": "yupi-jelaskan-ke-bursa-pinjaman-rp800-m-dipakai-bayar-dividen",
    "judul": "YUPI Jelaskan ke Bursa: Pinjaman Rp800 M Dipakai Bayar Dividen",
    "tanggal": "29 Desember 2026",
    "alasan": "Artikel ini menunjukkan penguatan kas YUPI justru berasal dari pinjaman baru Rp800 miliar yang dialihkan untuk bayar dividen, bukan dari kas yang sudah terealisasi dari laba atau penerbitan utang sebelumnya seperti diklaim, sementara AVIA dan RATU sama sekali tidak muncul di arsip."
   }
  },
  {
   "id": "2026-08-20-2",
   "edisi": "2026-08-20",
   "benang": "Tekanan Utang BUMN Merambat ke WEGE dan Pos Indonesia",
   "klaim": "Arahnya konsisten melebar sejak kemarin, dari WIKA dan ADHI ke WEGE dan kini ke sektor logistik pelat merah lewat Pos Indonesia, menambah daftar BUMN yang tahun ini perlu bernegosiasi ulang dengan kreditor atau pemegang surat utang.",
   "penanda": "Hasil RUPS pemegang Sukuk Ijarah Berkelanjutan I Tahap II 2025 Pos Indonesia, yakni apakah pemegang sukuk menyetujui atau menolak permintaan waiver",
   "tenggat": "2026-09-04",
   "tenggatLabel": "rapat 4 September 2026",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "post-pemegang-sukuk-tolak-restrukturisasi-pos-indonesia",
    "judul": "POST: Pemegang Sukuk Tolak Restrukturisasi Pos Indonesia",
    "tanggal": "8 September 2026",
    "alasan": "Artikel ini menunjukkan RUPS pemegang Sukuk Ijarah Pos Indonesia menolak baik restrukturisasi utang maupun permintaan waiver atas pelanggaran syarat keuangan, mengonfirmasi Pos Indonesia masuk daftar BUMN yang tersandung negosiasi ulang dengan kreditor/pemegang surat utang."
   }
  },
  {
   "id": "2026-08-20-1",
   "edisi": "2026-08-20",
   "benang": "Bursa Tanya Delapan Emiten, Pasar Tetap Menguat",
   "klaim": "Arahnya sejauh ini tetap ke rutinitas pengawasan bursa dan bukan sinyal aksi korporasi baru, kecuali penjualan saham TRJA oleh direksi R Hesthi Sambodo yang menyimpang dari pola jawaban standar lainnya dan layak ditunggu keterbukaan informasi susulannya.",
   "penanda": "Keterbukaan informasi susulan terkait penjualan 500.000 saham TRJA oleh direksi R Hesthi Sambodo",
   "tenggat": null,
   "tenggatLabel": "layak ditunggu keterbukaan informasi susulannya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-19-3",
   "edisi": "2026-08-19",
   "benang": "Pola Transaksi Menguntungkan Pihak Terafiliasi",
   "klaim": "Pola aksi korporasi besar yang jalur dananya berputar di lingkaran pihak terafiliasi dengan pengendali atau direksi, seperti terlihat pada BIPP, HATM, dan BIKE, akan terus berlanjut.",
   "penanda": "Keputusan pemegang saham independen pada RUPSLB BIPP",
   "tenggat": "2026-09-25",
   "tenggatLabel": "RUPSLB BIPP tanggal 25 September mendatang",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-08-19-2",
   "edisi": "2026-08-19",
   "benang": "Spekulasi Saham Kecil Lepas dari Arah IHSG",
   "klaim": "Aktivitas spekulatif pada saham-saham kecil dan menengah (seperti TRJA, TRUK, dan saham terkait Haji Isam) berjalan lepas dari fundamental dan dari arah IHSG yang justru melemah.",
   "penanda": "Apakah Bursa mengeluarkan permintaan penjelasan atau status Unusual Market Activity susulan pada saham-saham ini",
   "tenggat": null,
   "tenggatLabel": "beberapa hari ke depan",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-19-1",
   "edisi": "2026-08-19",
   "benang": "Tekanan Utang BUMN Karya Meluas ke WIKA dan ADHI",
   "klaim": "Tekanan likuiditas di sektor konstruksi BUMN karya akan terus meluas, setelah menjalar dari PTPP ke WIKA dan ADHI dalam satu hari yang sama.",
   "penanda": "Apakah ADHI berhasil membayar kupon obligasi yang jatuh tempo",
   "tenggat": "2026-08-24",
   "tenggatLabel": "kupon yang jatuh tempo 24 Agustus mendatang",
   "status": "terkonfirmasi",
   "bukti": {
    "slug": "bei-suspensi-saham-adhi-usai-gagal-bayar-kupon-obligasi",
    "judul": "BEI Suspensi Saham ADHI usai Gagal Bayar Kupon Obligasi",
    "tanggal": "24 Agustus 2026",
    "alasan": "Artikel arsip menyebut ADHI gagal membayar kupon obligasi hingga sahamnya disuspensi BEI, dan RUPO ADHI baru menyetujui penundaan bunga ke Juli 2027, menunjukkan tekanan likuiditas memang meluas dan ADHI tidak berhasil membayar kupon sesuai jadwal."
   }
  },
  {
   "id": "2026-08-18-3",
   "edisi": "2026-08-18",
   "benang": "Tekanan Utang PTPP Menjalar ke Tiga Instrumen",
   "klaim": "Arah tekanan pembayaran utang di PTPP tergolong jelas, menjalar ke lebih dari satu instrumen sekaligus dalam satu hari.",
   "penanda": "Hasil RUPO dan RUPSu mengenai persetujuan permohonan restrukturisasi tiga instrumen utang PTPP",
   "tenggat": "2026-09-01",
   "tenggatLabel": "RUPO dan RUPSu pada 1 September 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-08-18-2",
   "edisi": "2026-08-18",
   "benang": "Emas Menguat di Semua Jalur Sekaligus",
   "klaim": "Arah kenaikan permintaan emas sudah jelas terlihat sekaligus dari tiga jalur, yaitu harga fisik, harga acuan ekspor, dan minat pada produk investasi.",
   "penanda": "Harga acuan ekspor Kemendag periode 1-15 September serta arus masuk unit ETF emas pekan depan",
   "tenggat": "2026-09-01",
   "tenggatLabel": "harga acuan ekspor Kemendag periode 1-15 September serta arus masuk unit ETF emas pekan depan",
   "status": "patah",
   "bukti": {
    "slug": "harga-emas-antam-hari-ini-turun-tipis-jadi-rp2-637-000-gram",
    "judul": "Harga Emas Antam Hari Ini Turun Tipis Jadi Rp2.637.000/Gram",
    "tanggal": "7 September 2026",
    "alasan": "Arsip menunjukkan harga emas fisik (Antam) justru turun, bukan naik, sehingga bertentangan dengan klaim kenaikan permintaan lewat jalur harga fisik, sementara tidak ada artikel soal HPE Kemendag atau arus masuk ETF emas."
   }
  },
  {
   "id": "2026-08-18-1",
   "edisi": "2026-08-18",
   "benang": "Rupiah Tertekan, BI Intervensi Jelang RDG",
   "klaim": "Arah tekanan pelemahan pada rupiah masih akan berlanjut, dengan Bank Indonesia mempertahankan pola intervensinya.",
   "penanda": "Keputusan BI Rate dalam Rapat Dewan Gubernur BI, yang diperkirakan bertahan di 5,75 persen",
   "tenggat": "2026-08-19",
   "tenggatLabel": "keputusan BI Rate yang dijadwalkan Rabu besok, 19 Agustus",
   "status": "patah",
   "bukti": {
    "slug": "rupiah-menguat-tipis-ke-rp17-695-ikuti-asia",
    "judul": "Rupiah Menguat Tipis ke Rp17.695, Ikuti Asia",
    "tanggal": "26 Agustus 2026",
    "alasan": "Alih-alih tekanan pelemahan berlanjut, rupiah pada 26 Agustus 2026 justru menguat ke Rp17.695 mengikuti pola apresiasi mayoritas mata uang Asia lainnya."
   }
  },
  {
   "id": "2026-08-17-2",
   "edisi": "2026-08-17",
   "benang": "UMKM Serentak Dapat Sokongan Biaya dan Kredit",
   "klaim": "Kebijakan Bank Indonesia dan perbankan bergerak searah memperluas akses pembiayaan sekaligus menekan biaya transaksi bagi pelaku usaha kecil menjelang implementasi aturan bebas biaya QRIS pada Oktober 2026, dan arah ini akan terkonfirmasi oleh data volume transaksi QRIS UMKM setelah aturan itu resmi berlaku.",
   "penanda": "Data volume transaksi QRIS UMKM setelah aturan bebas biaya MDR resmi berlaku",
   "tenggat": "2026-10-01",
   "tenggatLabel": "resmi berlaku Oktober mendatang",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-08-17-1",
   "edisi": "2026-08-17",
   "benang": "Pemulihan Gempa NTT: Cepat di Atas, Lambat di Bawah",
   "klaim": "Pola pemulihan pascagempa NTT akan tetap timpang, infrastruktur besar dan terpusat seperti gardu induk PLN pulih cepat dalam hitungan hari, sementara titik-titik kecil dan wilayah terpencil seperti 29 desa yang tertutup longsor masih menunggu giliran, dan bertahannya pola ini bergantung pada apakah akses jalan ke desa-desa itu bisa dibuka dalam beberapa hari ke depan.",
   "penanda": "Terbukanya akses jalan ke 29 desa yang tertutup longsor",
   "tenggat": "2026-08-24",
   "tenggatLabel": "dalam beberapa hari ke depan",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-08-14-3",
   "edisi": "2026-08-14",
   "benang": "Klaim capaian pidato kenegaraan versus realisasi lapangan",
   "klaim": "Angka-angka capaian dalam pidato kenegaraan Presiden Prabowo menggambarkan skala rencana atau tahap awal, bukan hasil yang sudah berjalan, dan yang akan menunjukkan apakah jarak antara klaim dan realisasi ini menyempit adalah data checkpoint berikutnya seperti jumlah koperasi aktif atau progres RUPTL PLTA-PLTM menjelang akhir 2026.",
   "penanda": "data checkpoint berikutnya seperti jumlah koperasi desa aktif atau progres RUPTL PLTA-PLTM",
   "tenggat": "2026-12-31",
   "tenggatLabel": "menjelang akhir 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-14-2",
   "edisi": "2026-08-14",
   "benang": "Konsolidasi BUMN meluas lewat Danantara",
   "klaim": "Peran Danantara mengarah meluas dari sekadar pengelola investasi menjadi pengawas operasional dan restrukturisasi BUMN, dan penentunya adalah apakah jumlah BUMN benar-benar tersisa maksimal 300 pada akhir 2026.",
   "penanda": "jumlah BUMN tersisa maksimal 300 pada akhir 2026",
   "tenggat": "2026-12-31",
   "tenggatLabel": "akhir 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-14-1",
   "edisi": "2026-08-14",
   "benang": "Pasar sambut RAPBN 2027, rating bertahan bukan naik",
   "klaim": "Sentimen pasar terhadap RAPBN 2027 mengarah positif dalam jangka pendek, dan yang akan menentukan apakah sentimen ini bertahan adalah data realisasi investasi pada periode berikutnya, bukan lagi pergerakan indeks harian.",
   "penanda": "data realisasi investasi pada periode berikutnya",
   "tenggat": null,
   "tenggatLabel": "periode berikutnya",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-13-1",
   "edisi": "2026-08-13",
   "benang": "Subsidi BBM Menyempit ke Atas, Pembiayaan ke UMKM",
   "klaim": "Dukungan pembiayaan formal makin terkonsentrasi ke usaha kecil dan menengah, sementara subsidi energi berangsur ditarik dari kelompok mampu, dan pola ini berlanjut.",
   "penanda": "Uji coba pembatasan Pertalite dan realisasi KUR pada semester kedua 2026.",
   "tenggat": "2026-12-31",
   "tenggatLabel": "sepanjang semester II 2026",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-13-2",
   "edisi": "2026-08-13",
   "benang": "Rupiah Tertekan Sentimen MSCI, Bukan Data Domestik",
   "klaim": "Tekanan pada rupiah bersifat teknis akibat penyesuaian indeks MSCI, bukan cerminan pelemahan fundamental ekonomi domestik, sehingga mereda setelah rebalancing efektif.",
   "penanda": "Pergerakan rupiah menjelang dan sesudah rebalancing MSCI efektif 1 September 2026.",
   "tenggat": "2026-09-08",
   "tenggatLabel": "pekan pertama September 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-08-13-3",
   "edisi": "2026-08-13",
   "benang": "Harga Acuan Energi Melandai dari Puncak Tinggi",
   "klaim": "Penerimaan negara dari royalti energi tetap relatif terjaga dalam waktu dekat, karena HBA masih 21 persen lebih tinggi dibanding tahun lalu meski turun dari periode sebelumnya.",
   "penanda": "Arah HBA periode kedua Agustus (rilis ESDM akhir Agustus) dan ICP Agustus (awal September 2026).",
   "tenggat": "2026-09-07",
   "tenggatLabel": "awal September 2026",
   "status": "kedaluwarsa",
   "bukti": null
  },
  {
   "id": "2026-08-12-1",
   "edisi": "2026-08-12",
   "benang": "Kursi-kursi kunci sektor keuangan mulai terisi",
   "klaim": "Tokoh dan entitas dari lingkaran pemerintah mengisi posisi strategis di lembaga keuangan yang sebelumnya lebih independen, dan arah ini berlanjut sampai posisinya resmi terisi.",
   "penanda": "DPR menuntaskan uji kelayakan Destry Damayanti dan Danantara resmi mengambil porsi saham di BEI.",
   "tenggat": null,
   "tenggatLabel": "menunggu jadwal uji kelayakan DPR",
   "status": "menunggu",
   "bukti": null
  },
  {
   "id": "2026-08-12-2",
   "edisi": "2026-08-12",
   "benang": "Permintaan domestik: normalisasi atau mulai melambat",
   "klaim": "Pelemahan permintaan domestik Juli lebih condong ke normalisasi musiman pasca libur ketimbang pelemahan struktural, sehingga keyakinan konsumen dan penjualan eceran kembali naik begitu efek libur usai.",
   "penanda": "Survei Konsumen BI dan data penjualan eceran Agustus 2026, dirilis akhir Agustus hingga awal September.",
   "tenggat": "2026-09-10",
   "tenggatLabel": "awal September 2026",
   "status": "patah",
   "bukti": {
    "slug": "pertumbuhan-penjualan-eceran-agustus-diprakirakan-melambat",
    "judul": "Pertumbuhan Penjualan Eceran Agustus Diprakirakan Melambat",
    "tanggal": "10 September 2026",
    "alasan": "Artikel ini memprakirakan penjualan eceran Agustus hanya tumbuh 0,5% (melambat lagi), berlawanan dengan klaim bahwa penjualan eceran akan kembali naik setelah efek libur usai."
   }
  },
  {
   "id": "2026-08-12-3",
   "edisi": "2026-08-12",
   "benang": "Ekspor digenjot ke pasar baru, mamin masih tertinggal",
   "klaim": "Besaran nyata dorongan diversifikasi ekspor ke Timur Tengah belum terlihat dari angka; hasil signifikannya baru teruji lewat perundingan dagang GCC.",
   "penanda": "Rampungnya perundingan kerja sama dagang dengan negara-negara Teluk (GCC), ditargetkan paling lambat November 2026.",
   "tenggat": "2026-11-30",
   "tenggatLabel": "paling lambat November 2026",
   "status": "menunggu",
   "bukti": null
  }
 ]
};
