// Video ekonomi dari kanal YouTube resmi tvOneNews, dikurasi otomatis.
// Dibuat otomatis oleh scripts/update-all.mjs - jangan diedit manual.
var VIDEOS = [
 {
  "id": "6PlaNa5LpHw",
  "title": "Tarif Transjakarta Naik Jadi Rp5.000 per Tiga Jam",
  "category": "Bisnis",
  "program": "Kabar Utama",
  "summary": "Tarif baru Transjakarta sebesar Rp5.000 per tiga jam resmi berlaku mulai 2 Januari 2027, menggantikan tarif lama Rp3.500 per perjalanan sesuai Pergub DKI Jakarta.",
  "takeaway": "Kenaikan tarif transportasi publik ini berpengaruh langsung pada biaya hidup harian dan daya beli warga Jakarta.",
  "terbit": "2027-01-02T14:50:00+00:00"
 },
 {
  "id": "cllznMZEgcQ",
  "title": "Wapres: Indonesia Diprediksi Jadi Kekuatan Ekonomi Keempat Dunia",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Wakil Presiden Andi Amran Sulaiman menghadiri pelantikan Pengurus Pusat Ikatan Alumni Universitas Hasanuddin sekaligus menyampaikan proyeksi bahwa Indonesia akan menjadi kekuatan ekonomi keempat terbesar dunia.",
  "takeaway": "Proyeksi posisi ekonomi Indonesia di panggung global ini penting bagi pembaca yang ingin memahami arah dan target pertumbuhan ekonomi nasional ke depan.",
  "terbit": "2027-01-02T10:58:31+00:00"
 },
 {
  "id": "yBLHhbkA7tI",
  "title": "Warga Tolak Kenaikan Tarif Transjakarta Jadi Rp5.000",
  "category": "Bisnis",
  "program": "Kabar Utama",
  "summary": "Penolakan warga mengemuka menjelang pemberlakuan tarif baru Transjakarta sebesar Rp5.000 mulai 2 Januari 2027, karena dinilai menambah beban pengeluaran rutin dan berpotensi menekan daya beli.",
  "takeaway": "Kenaikan tarif transportasi publik menyentuh biaya hidup dan pola belanja masyarakat, sehingga relevan dipantau dari sisi dampak ekonominya.",
  "terbit": "2027-01-01T15:58:39+00:00"
 },
 {
  "id": "mhgmXRya0bI",
  "title": "Proyeksi Ekonomi 2027: Subsidi, Rupiah, dan Kelas Menengah",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Mayoritas lembaga memproyeksikan ekonomi Indonesia tumbuh 5,2-5,4 persen pada 2027, sementara isu subsidi, nilai tukar rupiah, dan tekanan pada kelas menengah menjadi sorotan.",
  "takeaway": "Proyeksi ini penting bagi pembaca karena memberi gambaran arah kebijakan ekonomi dan daya beli sepanjang tahun 2027.",
  "terbit": "2027-01-01T15:20:21+00:00"
 },
 {
  "id": "Yh66NCfRy2g",
  "title": "Wamenko Perekonomian: UMP Naik, tapi Pengusaha Menjerit",
  "category": "Ketenagakerjaan",
  "program": "Indonesia Business Forum",
  "summary": "Wakil Menteri Koordinator Perekonomian menyebut kenaikan upah riil membutuhkan UMP yang lebih tinggi, namun kalangan pengusaha menilai kebijakan itu memberatkan dunia usaha.",
  "takeaway": "Topik ini relevan karena menyangkut keseimbangan antara daya beli pekerja dan daya tahan dunia usaha.",
  "terbit": "2027-01-01T15:17:28+00:00"
 },
 {
  "id": "Jqbl8fUwT6M",
  "title": "Ancaman Siber ke Perbankan Meningkat Saat Libur Akhir Tahun",
  "category": "Perbankan",
  "program": "AKIM",
  "summary": "Ancaman serangan siber terhadap industri perbankan meningkat selama libur Natal 2026 dan Tahun Baru 2027, seiring perkembangan kecerdasan buatan yang mempercepat pencarian celah keamanan.",
  "takeaway": "Penting bagi nasabah dan pelaku industri keuangan untuk mewaspadai risiko keamanan digital di sektor perbankan.",
  "terbit": "2027-01-01T14:51:52+00:00"
 },
 {
  "id": "taA6Qop7t3U",
  "title": "Waketum Kadin: Dua Hal yang Dibutuhkan Pengusaha di 2027",
  "category": "Bisnis",
  "program": "Indonesia Business Forum",
  "summary": "Wakil Ketua Umum Kadin Indonesia memaparkan dua hal utama yang dibutuhkan pelaku usaha untuk menghadapi tantangan ekonomi sepanjang 2027.",
  "takeaway": "Pandangan pelaku usaha ini memberi konteks bagi pembaca tentang kesiapan dunia bisnis menyambut tahun baru.",
  "terbit": "2027-01-01T14:49:53+00:00"
 },
 {
  "id": "hJK2ZHWddjc",
  "title": "INDEF: Kebijakan Fiskal RI Tertekan, Inflasi Pangan Tinggi",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "INDEF menilai kebijakan fiskal Indonesia menghadapi tekanan berat, dengan inflasi yang didorong oleh harga pangan tercatat cukup besar.",
  "takeaway": "Analisis ini membantu pembaca memahami risiko fiskal dan tekanan harga pangan yang memengaruhi ekonomi rumah tangga.",
  "terbit": "2027-01-01T14:44:14+00:00"
 },
 {
  "id": "v7AdvpIvOBs",
  "title": "Wamenko Perekonomian Akui Birokrasi Investasi Kurang Kondusif",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Wakil Menteri Koordinator Perekonomian mengakui regulasi dan birokrasi investasi di Indonesia masih kurang kondusif bagi iklim usaha.",
  "takeaway": "Pengakuan pejabat ini relevan bagi investor dan pelaku usaha yang menilai kemudahan berinvestasi di dalam negeri.",
  "terbit": "2027-01-01T14:33:23+00:00"
 },
 {
  "id": "PB86sSEuKK0",
  "title": "LPEM FEB UI: Pertumbuhan Ekonomi Tak Sejalan dengan Daya Beli",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Peneliti LPEM FEB UI menyebut pertumbuhan ekonomi Indonesia belum sejalan dengan daya beli masyarakat yang masih tertekan.",
  "takeaway": "Temuan ini penting karena menyoroti kesenjangan antara angka pertumbuhan makro dan kondisi ekonomi riil masyarakat.",
  "terbit": "2027-01-01T14:00:33+00:00"
 },
 {
  "id": "WYoO6QW0y2M",
  "title": "Proyeksi Ekonomi 2027: Subsidi, Rupiah dan Kelas Menengah",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Diskusi membahas proyeksi ekonomi Indonesia 2027 dari sisi subsidi, nilai tukar rupiah, dan daya beli kelas menengah. Mayoritas lembaga memperkirakan pertumbuhan 5,2 hingga 5,4 persen, sementara pemerintah menargetkan 6 persen.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyajikan angka proyeksi pertumbuhan yang jadi acuan dunia usaha dan investor di awal tahun.",
  "terbit": "2026-12-30T06:58:48+00:00"
 },
 {
  "id": "ybejtVCoUAk",
  "title": "AS Larang Jual Mobil China, Beijing Siapkan Balasan",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Amerika Serikat melarang penjualan mobil asal China ke pasarnya hingga batas waktu tertentu, dan China menyatakan akan mengambil langkah balasan atas kebijakan tersebut.",
  "takeaway": "Ketegangan dagang AS-China berpotensi mengganggu rantai pasok industri otomotif global, termasuk arus investasi kendaraan listrik ke negara lain.",
  "terbit": "2027-01-01T10:30:09+00:00"
 },
 {
  "id": "MrD1DDPO_hg",
  "title": "Alokasi KUR Perumahan Jakarta Sebesar Rp2 Triliun",
  "category": "Perbankan",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Perumahan dan Kawasan Permukiman Maruarar Sirait mengalokasikan dana Kredit Usaha Rakyat (KUR) Perumahan sebesar Rp2 triliun untuk wilayah Jakarta pada 2027.",
  "takeaway": "Kebijakan ini relevan karena menyangkut akses pembiayaan perumahan bagi masyarakat berpenghasilan terbatas di Jakarta.",
  "terbit": "2027-01-01T09:30:46+00:00"
 },
 {
  "id": "fvTSV06hdUU",
  "title": "Presiden Trump Larang Mobil China Masuk AS 15 Tahun",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Presiden Trump resmi menandatangani undang-undang yang melarang kendaraan buatan China dipasarkan di Amerika Serikat hingga 15 tahun ke depan sebagai bentuk proteksi bagi industri otomotif domestik.",
  "takeaway": "Kebijakan proteksionis ini layak disimak pembaca ekonomi karena berpotensi mengubah peta perdagangan dan persaingan industri otomotif global, termasuk produsen kendaraan listrik China.",
  "terbit": "2026-12-31T14:00:26+00:00"
 },
 {
  "id": "4nnLPWTosaM",
  "title": "BBM Subsidi Dipastikan Aman hingga Akhir Tahun, Bagaimana 2027?",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Menteri ESDM Bahlil menyatakan pasokan BBM bersubsidi aman hingga akhir tahun, sesuai arahan Presiden Prabowo Subianto agar kebutuhan BBM dalam negeri tetap terjaga memasuki 2027.",
  "takeaway": "Kepastian stok dan subsidi BBM berpengaruh langsung pada daya beli masyarakat dan beban anggaran energi negara.",
  "terbit": "2026-12-31T10:38:55+00:00"
 },
 {
  "id": "umCvbfSuQGw",
  "title": "Lahan Bekas Rob Disulap Jadi Sawah Produktif dengan Teknologi Biosalin",
  "category": "Industri",
  "program": "Kabar Jawa Tengah",
  "summary": "Petani di Pekalongan, Jawa Tengah, kembali memanfaatkan lahan bekas rob berkadar garam tinggi untuk bertani padi berkat penerapan teknologi biosalin.",
  "takeaway": "Inovasi ini relevan bagi pembaca ekonomi karena menunjukkan jalan keluar bagi produktivitas pertanian dan penghidupan petani pesisir yang terdampak rob.",
  "terbit": "2026-12-30T16:03:23+00:00"
 },
 {
  "id": "ehm61finRhA",
  "title": "Cadangan BBM Tinggal 9 Hari, Bahlil Ungkap Kapal Impor Dibelokkan",
  "category": "Energi",
  "program": "tvOneNews",
  "summary": "Menteri ESDM Bahlil Lahadalia mengungkapkan cadangan BBM nasional tersisa untuk sembilan hari, sementara kapal impor BBM sempat dibelokkan oleh negara lain di tengah gejolak pasar minyak dunia.",
  "takeaway": "Informasi soal cadangan BBM relevan bagi pembaca karena menyangkut ketahanan energi dan potensi dampaknya pada harga bahan bakar di dalam negeri.",
  "terbit": "2026-12-30T15:22:46+00:00"
 },
 {
  "id": "uKubsH6xgQA",
  "title": "Ketahanan Energi Indonesia di Tengah Gejolak Dunia",
  "category": "Energi",
  "program": "One On One tvOne",
  "summary": "Program ini membahas upaya pemerintah menjaga ketahanan energi nasional saat permintaan bahan bakar minyak melonjak selama libur Natal dan Tahun Baru, di tengah ketidakpastian harga minyak dunia.",
  "takeaway": "Pembahasan ini penting karena ketahanan energi berkaitan langsung dengan stabilitas harga dan pasokan BBM yang dirasakan masyarakat.",
  "terbit": "2026-12-30T15:09:17+00:00"
 },
 {
  "id": "RpdB4WOtdv8",
  "title": "Bahlil: Multi-Effect B50 Bisa Buka Lapangan Pekerjaan",
  "category": "Energi",
  "program": "One On One tvOne",
  "summary": "Menteri ESDM Bahlil Lahadalia memaparkan dampak berganda penerapan biodiesel B50 terhadap perekonomian, termasuk potensi pembukaan lapangan pekerjaan baru dalam agenda transisi energi 2026 hingga 2027.",
  "takeaway": "Kebijakan B50 penting diikuti karena menyangkut arah transisi energi dan dampaknya pada penyerapan tenaga kerja domestik.",
  "terbit": "2026-12-30T14:34:28+00:00"
 },
 {
  "id": "npNCXqONjPQ",
  "title": "Presiden Prabowo Perintahkan Setop Ekspor Bahan Baku Nikel",
  "category": "Industri",
  "program": "One On One tvOne",
  "summary": "Presiden Prabowo Subianto memerintahkan penghentian ekspor bahan baku nikel, kebijakan yang berpotensi mengubah peta industri pengolahan nikel dalam negeri.",
  "takeaway": "Larangan ekspor nikel mentah berdampak langsung pada agenda hilirisasi industri dan investasi smelter di Indonesia.",
  "terbit": "2026-12-30T14:28:40+00:00"
 },
 {
  "id": "kQcLxL8Tmfo",
  "title": "Perintah Presiden Prabowo Saat Geopolitik Dunia Memanas",
  "category": "Energi",
  "program": "One On One tvOne",
  "summary": "Menteri ESDM Bahlil Lahadalia menyebut 2026 sebagai tahun terberat akibat konflik geopolitik di Timur Tengah yang sempat mengganggu jalur distribusi minyak dunia.",
  "takeaway": "Gangguan jalur distribusi minyak akibat ketegangan geopolitik berpotensi memengaruhi pasokan dan harga energi di Indonesia.",
  "terbit": "2026-12-30T14:14:21+00:00"
 },
 {
  "id": "AxPB32xxHsk",
  "title": "Lika-Liku Pemerintah Jaga Stabilitas Harga BBM",
  "category": "Energi",
  "program": "One On One tvOne",
  "summary": "Program ini mengulas upaya pemerintah menstabilkan harga bahan bakar minyak di tengah lonjakan permintaan saat libur Natal dan Tahun Baru serta ketidakpastian harga minyak dunia.",
  "takeaway": "Stabilitas harga BBM menjadi perhatian karena berpengaruh langsung pada biaya hidup dan daya beli masyarakat.",
  "terbit": "2026-12-30T14:03:20+00:00"
 },
 {
  "id": "lEugXsj2A-g",
  "title": "Bahlil Lahadalia Bahas Ketahanan Energi Nasional",
  "category": "Energi",
  "program": "One on One",
  "summary": "Menko Hilirisasi dan Transisi Energi sekaligus Menteri ESDM, Bahlil Lahadalia, memaparkan strategi pemerintah menjaga ketahanan energi di tengah dinamika geopolitik global.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan energi dan hilirisasi yang berdampak pada iklim investasi dan industri dalam negeri.",
  "terbit": "2026-12-30T12:16:14+00:00"
 },
 {
  "id": "-Jb8tQv4vu4",
  "title": "BEI Tutup Perdagangan 2026, Jumlah Investor Meningkat",
  "category": "Pasar Modal",
  "program": "Kabar Merah Putih",
  "summary": "Bursa Efek Indonesia resmi menutup perdagangan pasar modal 2026 pada 30 Desember, dengan jumlah investor tercatat naik menjadi sekitar 35,92 juta.",
  "takeaway": "Data penutupan tahunan ini jadi acuan investor menilai pertumbuhan pasar modal domestik selama setahun terakhir.",
  "terbit": "2026-12-30T08:58:54+00:00"
 },
 {
  "id": "he3WjMmjD_0",
  "title": "Wapres Amran Kumpulkan Direktur BUMN Bahas Investasi",
  "category": "BUMN",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Presiden Andi Amran Sulaiman mengumpulkan pimpinan BP BUMN dan direktur utama perusahaan pelat merah di Istana Wakil Presiden untuk membahas percepatan realisasi investasi.",
  "takeaway": "Pertemuan ini menunjukkan upaya pemerintah mendorong BUMN merealisasikan komitmen investasi yang masih tertunda.",
  "terbit": "2026-12-30T08:52:14+00:00"
 },
 {
  "id": "U1S5dL8IBHA",
  "title": "Bakom RI: Belum Ada Pembahasan Penyesuaian Harga BBM",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Badan Komunikasi Pemerintah menegaskan belum ada rencana resmi menyesuaikan harga BBM subsidi untuk 2027, di tengah sorotan terhadap anggaran subsidi energi.",
  "takeaway": "Kepastian harga BBM subsidi penting bagi pelaku usaha dan masyarakat dalam menyusun rencana biaya operasional tahun depan.",
  "terbit": "2026-12-30T08:49:43+00:00"
 },
 {
  "id": "UlmTKEB4078",
  "title": "OJK dan Polri Ungkap Tindak Pidana Pasar Modal",
  "category": "Pasar Modal",
  "program": "Breaking News",
  "summary": "OJK mengapresiasi kinerja Bareskrim Polri dalam mengungkap tindak pidana di pasar modal, hasil sinergi penegakan hukum antara kedua lembaga.",
  "takeaway": "Penegakan hukum di pasar modal berperan menjaga kepercayaan investor terhadap integritas perdagangan saham di bursa.",
  "terbit": "2026-12-30T08:32:21+00:00"
 },
 {
  "id": "2kS106C8Dxg",
  "title": "PT DSSA Diduga Lakukan Manipulasi Saham",
  "category": "Pasar Modal",
  "program": "Breaking News",
  "summary": "Bareskrim Polri membongkar dugaan praktik goreng saham yang melibatkan PT Dian Swastatika Sentosa (DSSA), lengkap dengan modus yang digunakan.",
  "takeaway": "Kasus dugaan manipulasi saham emiten besar ini relevan bagi investor yang memegang saham DSSA di pasar modal.",
  "terbit": "2026-12-30T08:22:51+00:00"
 },
 {
  "id": "5S_HRsPrRJk",
  "title": "Posko Nataru BRI Hadirkan Kemudahan Layanan Perbankan",
  "category": "Perbankan",
  "program": "Kabar Petang",
  "summary": "BRI membuka Posko Nataru BRImo 2026-2027 di rest area KM 260B Banjaratma, Brebes, pada 24-31 Desember 2026 dan 1-3 Januari 2027, dilengkapi fasilitas istirahat seperti foot massage bagi pemudik.",
  "takeaway": "Layak disimak karena memperlihatkan langkah bank pelat merah menjaga kelancaran layanan transaksi digital nasabah di tengah lonjakan mobilitas selama libur Nataru.",
  "terbit": "2026-12-29T11:09:44+00:00"
 },
 {
  "id": "Cx0WEzhXsYU",
  "title": "Konser BTS Beri Dampak Perputaran Ekonomi di Indonesia",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Konser BTS di Gelora Bung Karno turut menggerakkan roda ekonomi di berbagai sektor, termasuk peluang usaha merchandise dan jasa foto yang dimanfaatkan para penggemar.",
  "takeaway": "Menunjukkan bagaimana gelaran hiburan berskala besar bisa memicu perputaran usaha kecil di sekitarnya, relevan bagi pembaca yang mengikuti dinamika ekonomi kreatif.",
  "terbit": "2026-12-29T08:56:51+00:00"
 },
 {
  "id": "IbRv5xUfcUY",
  "title": "Tarif TransJakarta Bakal Naik per 2 Januari 2027",
  "category": "Bisnis",
  "program": "Apa Kabar Indonesia Pagi",
  "summary": "Rencana kenaikan tarif TransJakarta dari Rp3.500 menjadi Rp5.000 mulai Januari 2027 menuai keberatan sejumlah pengguna karena dinilai menambah beban pengeluaran harian.",
  "takeaway": "Kenaikan tarif transportasi publik ini berdampak langsung pada biaya hidup dan daya beli warga kota, sehingga relevan bagi pembaca ekonomi.",
  "terbit": "2026-12-29T02:13:47+00:00"
 },
 {
  "id": "dp73lEehKDE",
  "title": "Wapres Amran Pimpin Rakor Percepatan Investasi",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "Wakil Presiden Andi Amran memimpin rapat koordinasi percepatan investasi di Istana Wapres, Jakarta, pada Senin pagi.",
  "takeaway": "Rapat ini relevan karena menyangkut arah kebijakan pemerintah untuk mempercepat realisasi investasi yang berdampak pada iklim bisnis nasional.",
  "terbit": "2026-12-29T01:02:35+00:00"
 },
 {
  "id": "ODn0a2GjESo",
  "title": "Wapres Pimpin Rapat Koordinasi Investasi Indonesia",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Presiden memimpin rapat koordinasi di Istana Wapres untuk membahas percepatan realisasi investasi di Indonesia.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan pemerintah dalam mendorong masuknya investasi yang berpengaruh pada pertumbuhan ekonomi nasional.",
  "terbit": "2026-12-28T09:31:33+00:00"
 },
 {
  "id": "5Vk7i9NgxrQ",
  "title": "Presiden Prabowo Berdialog dengan 20 Akademisi Ekonomi",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "Presiden Prabowo Subianto menggelar dialog dengan sekitar 20 akademisi bidang ekonomi dari sejumlah perguruan tinggi di Indonesia.",
  "takeaway": "Dialog dengan kalangan akademisi ini bisa memberi gambaran arah kebijakan ekonomi pemerintah ke depan, sehingga layak disimak pembaca.",
  "terbit": "2026-12-28T00:59:36+00:00"
 },
 {
  "id": "tAncv6-srZ4",
  "title": "Iran Tetap Ekspor Minyak dan Gas di Tengah Blokade Hormuz",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Di tengah blokade Selat Hormuz, Iran disebut tetap menjalankan ekspor komoditas energinya, termasuk minyak dan gas, ke pasar luar negeri.",
  "takeaway": "Relevan bagi pembaca ekonomi karena dinamika ekspor energi Iran dapat memengaruhi pasokan dan harga minyak dunia.",
  "terbit": "2026-12-27T11:30:32+00:00"
 },
 {
  "id": "9ITQHH9Rv0U",
  "title": "DEN Bantah Isu Kenaikan Harga Pertalite ke Rp14.000 per Liter",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Dewan Energi Nasional meluruskan kabar yang menyebut harga Pertalite akan naik menjadi Rp14.000 per liter dan menyatakan isu tersebut tidak benar.",
  "takeaway": "Penting bagi pembaca karena harga BBM bersubsidi berdampak langsung pada daya beli masyarakat dan biaya transportasi sehari hari.",
  "terbit": "2026-12-27T10:29:15+00:00"
 },
 {
  "id": "jN7db4NUkLY",
  "title": "Uang Rakyat dalam Sorotan Parlemen Sepanjang 2026",
  "category": "Makroekonomi",
  "program": "AKAP",
  "summary": "Rangkuman akhir tahun tentang pengawasan DPR RI terhadap pelaksanaan APBN 2026 berdasarkan UU Nomor 17 Tahun 2025, termasuk pembahasan fungsi anggaran dan penggunaan uang negara sepanjang tahun.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut akuntabilitas pelaksanaan APBN yang berdampak pada kebijakan fiskal dan alokasi anggaran negara.",
  "terbit": "2026-12-27T09:13:45+00:00"
 },
 {
  "id": "YIB1LzmNt1k",
  "title": "388 Ribu Tiket Kereta Terjual di KAI Daop 6 Yogyakarta",
  "category": "BUMN",
  "program": "AKIM",
  "summary": "Penjualan tiket kereta api di wilayah KAI Daop 6 Yogyakarta menembus 388 ribu tiket menjelang libur Natal dan Tahun Baru, menunjukkan tingginya minat masyarakat menggunakan transportasi kereta.",
  "takeaway": "Angka penjualan tiket ini jadi indikator permintaan jasa transportasi BUMN dan geliat konsumsi masyarakat pada musim libur akhir tahun.",
  "terbit": "2026-12-26T13:50:46+00:00"
 },
 {
  "id": "5Vg9lQEpOVU",
  "title": "UMKM Raup Berkah dari Konser BTS di GBK",
  "category": "UMKM",
  "program": "Breaking News",
  "summary": "Pelaku usaha mikro, kecil, dan menengah menjajakan produk dan jasa di sekitar kawasan GBK, Jakarta, bertepatan dengan hari pertama konser BTS World Tour Arirang pada Sabtu, 26 Desember 2026.",
  "takeaway": "Relevan karena memperlihatkan efek berganda ekonomi dari event hiburan berskala besar terhadap pelaku usaha kecil di sekitar lokasi acara.",
  "terbit": "2026-12-26T08:12:03+00:00"
 },
 {
  "id": "e7qx0kY5TAA",
  "title": "Bahlil Pastikan Harga BBM, LPG, dan Listrik Tak Naik Saat Nataru",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Menteri ESDM Bahlil Lahadalia memastikan tidak ada kenaikan harga BBM, terutama BBM bersubsidi, LPG, dan tarif listrik di Indonesia hingga 31 Desember 2026 selama periode libur Nataru.",
  "takeaway": "Kepastian harga energi selama masa libur Nataru relevan bagi pembaca karena menyangkut daya beli masyarakat dan biaya operasional yang langsung terasa di sektor rumah tangga maupun industri.",
  "terbit": "2026-12-25T15:23:35+00:00"
 },
 {
  "id": "5EcQWFsoWKQ",
  "title": "Kementerian ESDM Pastikan Stok BBM Nasional Aman Jelang Nataru",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Kementerian ESDM memastikan pasokan BBM nasional dalam kondisi aman selama libur Natal 2026 dan Tahun Baru 2027, dengan satuan tugas yang disiagakan selama 24 jam di berbagai daerah.",
  "takeaway": "Kepastian pasokan energi saat musim liburan relevan bagi konsumen dan pelaku usaha yang bergantung pada kelancaran distribusi BBM.",
  "terbit": "2026-12-25T14:42:58+00:00"
 },
 {
  "id": "weqZqT3s3G8",
  "title": "Presiden Prabowo Gelar Ratas Tertutup Bahas Ekonomi",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "Presiden Prabowo Subianto menggelar rapat terbatas secara tertutup di kediamannya, Padepokan Garuda Yaksa, Hambalang, Bogor, pada Kamis sore hingga malam untuk membahas kondisi perekonomian.",
  "takeaway": "Rapat ini layak disimak karena menyangkut arah kebijakan ekonomi pemerintah menjelang pergantian tahun.",
  "terbit": "2026-12-25T01:48:20+00:00"
 },
 {
  "id": "sXpsJWrHhSg",
  "title": "Wapres Dorong Industri Pengolahan Sagu Modern di Papua",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Presiden Andi Amran Sulaiman mendorong pengembangan industri pengolahan sagu modern di Papua, dengan studi kelayakan awal ditargetkan rampung dalam waktu dekat.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut upaya hilirisasi komoditas lokal yang bisa membuka lapangan kerja dan menggerakkan ekonomi daerah Papua.",
  "terbit": "2026-12-24T09:16:28+00:00"
 },
 {
  "id": "Ch2fh9962q0",
  "title": "Wapres Diskusi Pemulihan Ekonomi Papua dengan 20 Ekonom",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "Wakil Presiden Andi Amran Sulaiman bertemu 20 ekonom di Jakarta untuk menghimpun masukan percepatan pembangunan dan pemulihan ekonomi Papua.",
  "takeaway": "Pertemuan ini penting bagi pembaca ekonomi karena memberi gambaran arah kebijakan pemerintah dalam mempercepat pembangunan ekonomi Papua.",
  "terbit": "2026-12-24T01:27:43+00:00"
 },
 {
  "id": "0dN_O9XqVIw",
  "title": "Akad Massal 71.000 Rumah Subsidi Senilai Rp1 Triliun",
  "category": "Perbankan",
  "program": "Kabar Pagi",
  "summary": "Presiden Prabowo Subianto meresmikan akad massal 71.000 unit KPR rumah subsidi dan KUR perumahan senilai Rp1 triliun di Indonesia.",
  "takeaway": "Skala pembiayaan KPR subsidi dan KUR ini relevan bagi pembaca ekonomi karena mencerminkan dampaknya terhadap sektor perbankan dan properti.",
  "terbit": "2026-12-24T01:24:19+00:00"
 },
 {
  "id": "JDAZ2oAiaUw",
  "title": "Komisi XI DPR dan AFPI Beda Pandangan soal Pinjol dan Pindar",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Komisi XI DPR dan Asosiasi Fintech Pendanaan Bersama Indonesia (AFPI) berbeda pandangan soal risiko pinjaman online dan pinjaman daring yang kerap menjerat masyarakat yang butuh dana cepat.",
  "takeaway": "Perdebatan ini penting bagi pembaca karena menyangkut arah pengawasan industri pinjaman daring yang makin banyak digunakan masyarakat.",
  "terbit": "2026-12-23T16:58:16+00:00"
 },
 {
  "id": "1AOgHt33HaU",
  "title": "Komisi XI DPR: Pindar Jangan Hanya Tawarkan Utang",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Komisi XI DPR menegaskan penyelenggara pinjaman daring semestinya memperbanyak akses pembiayaan produktif, bukan sekadar menawarkan utang konsumtif kepada masyarakat.",
  "takeaway": "Kritik ini relevan karena menyoroti arah kebijakan pengawasan industri pinjol yang berdampak pada akses keuangan masyarakat.",
  "terbit": "2026-12-23T16:39:04+00:00"
 },
 {
  "id": "eJoHGt9-Ilk",
  "title": "Simalakama Pinjol, Solusi Cepat yang Bisa Menjerat",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Industri pinjaman online dipandang sebagai solusi cepat bagi masalah keuangan, namun kemudahan pencairan dananya menyimpan risiko yang bisa menjerat peminjam.",
  "takeaway": "Topik ini penting karena menggambarkan dilema antara akses pembiayaan cepat dan risiko utang yang membebani konsumen.",
  "terbit": "2026-12-23T16:27:19+00:00"
 },
 {
  "id": "D0RVauVlEnI",
  "title": "Wakil Ketua Komisi XI DPR Kritik Model Bisnis Pinjol",
  "category": "Perbankan",
  "program": "tvOneNews",
  "summary": "Wakil Ketua Komisi XI DPR RI mengkritik model bisnis pinjaman online yang dinilai lebih menonjolkan kemudahan utang ketimbang perlindungan bagi peminjam.",
  "takeaway": "Kritik dari DPR ini signifikan karena berpotensi mendorong perubahan regulasi terhadap industri pinjaman daring.",
  "terbit": "2026-12-23T16:18:31+00:00"
 },
 {
  "id": "koDxSKcbTMU",
  "title": "AFPI: Momentum untuk Berbenah di Tengah Sorotan Pinjol",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Asosiasi Fintech Pendanaan Bersama Indonesia (AFPI) menyatakan sorotan terhadap pinjaman online menjadi momentum bagi industri untuk berbenah.",
  "takeaway": "Pernyataan AFPI penting dipantau karena menunjukkan respons pelaku industri terhadap tekanan pengawasan pinjol.",
  "terbit": "2026-12-23T15:42:02+00:00"
 },
 {
  "id": "RIZQSXk_D9Y",
  "title": "Ekonom: Pemerintah Harus Siapkan Alternatif Pinjaman",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Ekonom menilai pemerintah perlu menyiapkan alternatif pinjaman yang lebih aman agar masyarakat tidak terus bergantung pada pinjaman online yang berisiko tinggi.",
  "takeaway": "Penting bagi pembaca untuk memahami usulan kebijakan pembiayaan alternatif di tengah maraknya jerat pinjaman online.",
  "terbit": "2026-12-23T15:30:11+00:00"
 },
 {
  "id": "Uyy-Efamr3I",
  "title": "Komisi XI: Industrinya Gendut, Masyarakatnya Makin Kurus",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Anggota Komisi XI DPR menyoroti industri pinjaman online yang dinilai terus meraup untung besar, sementara kondisi keuangan masyarakat justru makin tertekan.",
  "takeaway": "Relevan sebagai sorotan DPR terhadap ketimpangan keuntungan industri fintech lending dan beban yang ditanggung konsumen.",
  "terbit": "2026-12-23T15:04:12+00:00"
 },
 {
  "id": "lbYSDPkO5G0",
  "title": "Literasi Keuangan Jadi Kunci Cegah Jerat Pinjol Ilegal",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Peningkatan literasi keuangan disebut jadi kunci agar masyarakat tidak terjebak pinjaman online ilegal, dengan Presiden Prabowo Subianto disebut memberi perhatian khusus pada isu ini.",
  "takeaway": "Edukasi literasi keuangan relevan karena menjadi salah satu solusi struktural untuk menekan korban pinjaman online ilegal.",
  "terbit": "2026-12-23T14:51:14+00:00"
 },
 {
  "id": "zIqwPiuDLd8",
  "title": "Simalakama Pinjaman Online, Solusi Cepat atau Jerat Utang?",
  "category": "Perbankan",
  "program": "Indonesia Business Forum",
  "summary": "Pinjaman online kerap jadi pilihan saat kebutuhan keuangan mendesak, namun di balik kemudahan pencairan dana, ada risiko jerat utang bagi peminjam.",
  "takeaway": "Relevan bagi pembaca karena menyangkut literasi keuangan dan risiko utang di tengah pesatnya pertumbuhan layanan pinjaman digital di Indonesia.",
  "terbit": "2026-12-23T11:43:24+00:00"
 },
 {
  "id": "gbGikn4KwKs",
  "title": "Wapres Andi Amran Terima 20 Ekonom Bahas Papua",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Wakil Presiden Andi Amran Sulaiman mengumpulkan sekitar 20 ekonom untuk membahas percepatan pembangunan Papua sekaligus mencari solusi atas investasi yang selama ini belum terealisasi.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan investasi dan percepatan pembangunan di salah satu wilayah prioritas pemerintah.",
  "terbit": "2026-12-23T10:23:06+00:00"
 },
 {
  "id": "hSedKX5e9o0",
  "title": "Pemerintah Genjot Realisasi KPR Rumah Subsidi",
  "category": "Perbankan",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto menghadiri akad massal 71.000 unit KPR rumah subsidi skema FLPP di Perumahan Graha Pesona Lawang, Kabupaten Malang, Jawa Timur.",
  "takeaway": "Program KPR subsidi dalam skala besar ini berkaitan langsung dengan sektor pembiayaan perumahan dan daya beli masyarakat berpenghasilan rendah.",
  "terbit": "2026-12-23T08:49:21+00:00"
 },
 {
  "id": "nTlyFpCG0l8",
  "title": "Pemerintah Berikan Akses Kemudahan Pembiayaan Rumah",
  "category": "Perbankan",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto menghadiri akad massal 71.000 unit KPR rumah subsidi skema FLPP di Perumahan Graha Pesona Lawang, Kabupaten Malang, Jawa Timur, Rabu (23/12/2026).",
  "takeaway": "Perluasan akses pembiayaan FLPP relevan bagi pembaca ekonomi karena menyangkut likuiditas perbankan dan pergerakan sektor properti.",
  "terbit": "2026-12-23T08:28:04+00:00"
 },
 {
  "id": "RCnY6DK120Q",
  "title": "MPR: Kenaikan BBM Berpotensi Picu Gejolak",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Ketua MPR Eddy Soeparno meminta pemerintah berhati hati mengevaluasi kebijakan harga BBM subsidi untuk 2027, dengan potensi kenaikan sekitar Rp1.000 per liter.",
  "takeaway": "Rencana penyesuaian harga BBM subsidi berdampak langsung pada inflasi dan daya beli masyarakat sehingga penting dipantau pembaca ekonomi.",
  "terbit": "2026-12-23T08:44:33+00:00"
 },
 {
  "id": "r0FpEWRlJUs",
  "title": "Capaian Positif Kementerian Ekonomi Kreatif Sepanjang 2026",
  "category": "Industri",
  "program": "Kabar Pagi",
  "summary": "Kementerian Ekonomi Kreatif mencatat realisasi investasi sektor ekonomi kreatif mencapai Rp178,8 triliun hingga triwulan ketiga 2026.",
  "takeaway": "Angka realisasi investasi ini menjadi indikator pertumbuhan sektor ekonomi kreatif yang relevan untuk dipantau pelaku usaha dan investor.",
  "terbit": "2026-12-23T00:59:36+00:00"
 },
 {
  "id": "_tKM2lLJhuw",
  "title": "Presiden Prabowo Terima Rp23,9 Triliun Denda Kawasan Hutan",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Satgas Penertiban Kawasan Hutan menyerahkan denda administratif Rp23,9 triliun kepada negara, disaksikan Presiden Prabowo Subianto, serta menyerahkan lahan hasil penguasaan kembali.",
  "takeaway": "Angka ini relevan karena menunjukkan tambahan penerimaan negara dari sektor kehutanan yang bisa memperkuat kas negara menjelang tahun anggaran baru.",
  "terbit": "2026-12-22T18:17:42+00:00"
 },
 {
  "id": "r_XGoiXNatY",
  "title": "Kejagung Serahkan Denda Administratif Rp23,97 Triliun ke Negara",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Kejaksaan Agung bersama Satgas Penertiban Kawasan Hutan menyerahkan dana Rp23,97 triliun ke kas negara melalui Kementerian Keuangan, hasil denda administratif penertiban kawasan hutan.",
  "takeaway": "Rincian nilai denda hingga satuan rupiah penting bagi pembaca yang mengikuti arus penerimaan negara bukan pajak dari sektor sumber daya alam.",
  "terbit": "2026-12-22T16:33:04+00:00"
 },
 {
  "id": "CWqaUC7nGDQ",
  "title": "Presiden Prabowo Apresiasi Kinerja Satgas PKH",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Presiden Prabowo Subianto mengapresiasi kinerja Satgas Penertiban Kawasan Hutan yang menyerahkan Rp23,97 triliun kepada negara dan melaporkan penguasaan kembali 7,06 juta hektare kawasan hutan.",
  "takeaway": "Data luas lahan yang dikuasai kembali memberi gambaran skala pemulihan aset negara di sektor kehutanan yang berdampak pada ekonomi daerah.",
  "terbit": "2026-12-22T16:00:10+00:00"
 },
 {
  "id": "6wqAQu46sbo",
  "title": "Presiden Prabowo Soroti HGU dan Laporan Ekspor Sawit yang Tak Sesuai",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menyoroti dugaan manipulasi laporan volume ekspor kelapa sawit terkait hak guna usaha lahan, bersamaan dengan penyerahan Rp23,97 triliun dan 7,06 juta hektare kawasan hutan oleh Satgas PKH kepada negara.",
  "takeaway": "Isu validitas laporan ekspor sawit dan HGU menyentuh tata kelola industri perkebunan serta penerimaan negara dari sektor kehutanan.",
  "terbit": "2026-12-22T10:49:05+00:00"
 },
 {
  "id": "2GNUQgGeIkg",
  "title": "Presiden Prabowo Subianto Puji Kinerja Satgas Penertiban Kawasan Hutan",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto mengapresiasi kinerja Satgas Penertiban Kawasan Hutan yang berhasil mengembalikan Rp23,97 triliun kepada negara serta menata kembali penguasaan 7,06 juta hektare kawasan hutan.",
  "takeaway": "Pemulihan aset negara senilai triliunan rupiah dan jutaan hektare lahan hutan berdampak langsung pada penerimaan negara dan tata kelola sumber daya alam.",
  "terbit": "2026-12-22T10:45:10+00:00"
 },
 {
  "id": "tzGUCOMTpUo",
  "title": "Satgas PKH Serahkan Rp23,97 Triliun ke Kas Negara",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Satgas Penertiban Kawasan Hutan menyerahkan dana Rp23,97 triliun ke kas negara dan melaporkan pemulihan kawasan hutan seluas lebih dari 7 juta hektare yang sebelumnya dikuasai tanpa izin.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut tambahan penerimaan negara dari penertiban penguasaan lahan hutan yang tidak berizin.",
  "terbit": "2026-12-22T08:07:58+00:00"
 },
 {
  "id": "BYT0VBLIKLQ",
  "title": "Tol Fungsional Yogya-Bawen Dibuka Jelang Nataru",
  "category": "Industri",
  "program": "Kabar Siang",
  "summary": "Ruas tol fungsional Yogyakarta-Bawen seksi satu sepanjang 8,8 km mulai dibuka saat libur Natal dan Tahun Baru hingga 5 Januari 2027.",
  "takeaway": "Pembukaan ruas tol ini relevan bagi pembaca ekonomi karena berpotensi memperlancar arus logistik dan mobilitas selama musim libur.",
  "terbit": "2026-12-22T05:59:47+00:00"
 },
 {
  "id": "YLbHF_R7xKM",
  "title": "Harga Bahan Pangan di Sejumlah Pasar Daerah Naik",
  "category": "Makroekonomi",
  "program": "Kabar Siang",
  "summary": "Harga sejumlah bahan pangan di berbagai daerah terus merangkak naik menjelang Natal dan Tahun Baru, membebani konsumen dan menekan omzet pedagang.",
  "takeaway": "Pemantauan harga pangan ini penting bagi pembaca ekonomi untuk melihat tekanan inflasi musiman menjelang Nataru.",
  "terbit": "2026-12-22T05:54:11+00:00"
 },
 {
  "id": "CI_F3p7cAWI",
  "title": "Surabaya Genjot Inovasi Parkir Digital untuk Tingkatkan PAD",
  "category": "Teknologi",
  "program": "Inspirasi Pagi",
  "summary": "Pemkot Surabaya mempercepat penerapan sistem parkir digital dengan pembayaran non-tunai pada 2026 untuk meningkatkan transparansi Pendapatan Asli Daerah sekaligus menata kota.",
  "takeaway": "Relevan karena menyangkut optimalisasi pendapatan daerah lewat digitalisasi layanan publik.",
  "terbit": "2026-12-22T05:27:54+00:00"
 },
 {
  "id": "u-O_OfSRi_A",
  "title": "Presiden Prabowo Bahas Isu Ekonomi dengan Kabinet di Hambalang",
  "category": "Makroekonomi",
  "program": "Kabar Siang",
  "summary": "Presiden Prabowo Subianto memanggil jajaran menteri bidang ekonomi dalam rapat terbatas di kediamannya, Hambalang, Jawa Barat, untuk membahas perkembangan terkini perekonomian nasional.",
  "takeaway": "Penting untuk memantau arah kebijakan ekonomi pemerintah yang dibahas langsung oleh kepala negara bersama kabinetnya.",
  "terbit": "2026-12-22T05:05:36+00:00"
 },
 {
  "id": "IfCsTdbnIHI",
  "title": "Penumpang Kereta Cepat Whoosh Meningkat Jelang Nataru",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Jumlah penumpang Kereta Cepat Whoosh mulai meningkat menjelang libur Natal 2026 dan Tahun Baru 2027, seiring tingginya mobilitas masyarakat di masa liburan.",
  "takeaway": "Tren kenaikan penumpang ini jadi indikator permintaan transportasi publik yang relevan untuk menilai kinerja industri perkeretaapian menjelang akhir tahun.",
  "terbit": "2026-12-21T14:22:15+00:00"
 },
 {
  "id": "1CzcgnNK21w",
  "title": "Petani Tambak Tolak Rencana Impor Udang Vaname",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Ratusan petambak udang berunjuk rasa di sejumlah daerah menolak masuknya impor udang vaname, terutama dari Ekuador, yang dinilai merugikan pasar domestik.",
  "takeaway": "Penolakan ini menyoroti ketegangan antara kebijakan impor dan perlindungan pendapatan petambak lokal di sektor perikanan.",
  "terbit": "2026-12-21T14:16:39+00:00"
 },
 {
  "id": "2cNLbdftdH0",
  "title": "Stok Beras Nasional Dipastikan Aman Jelang Nataru",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Pemerintah memastikan stok beras nasional dalam kondisi aman dan mencukupi menjelang libur Natal 2026 dan Tahun Baru 2027.",
  "takeaway": "Kepastian stok pangan pokok ini penting untuk menjaga stabilitas harga beras dan daya beli masyarakat di akhir tahun.",
  "terbit": "2026-12-21T14:13:13+00:00"
 },
 {
  "id": "PmHsahNJQBM",
  "title": "Jelang Nataru, Wapres Amran Minta Pemerintah Jaga Harga Pangan",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Wakil Presiden Andi Amran Sulaiman meminta Perum Bulog dan Kementerian Pertanian menjaga pasokan dan stabilitas harga pangan menjelang Natal 2026 dan Tahun Baru 2027.",
  "takeaway": "Stabilitas harga pangan jelang Nataru jadi penanda penting bagi inflasi dan daya beli masyarakat yang relevan dipantau pelaku usaha.",
  "terbit": "2026-12-21T10:45:48+00:00"
 },
 {
  "id": "6trsEyWhrKk",
  "title": "Presiden Prabowo Pastikan Pasokan Energi Aman Jelang Nataru",
  "category": "Energi",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto memimpin rapat bersama Wakil Presiden dan sejumlah menteri di Hambalang, Bogor, untuk memastikan kesiapan pasokan energi nasional menjelang libur Natal dan tahun baru.",
  "takeaway": "Penting bagi pembaca ekonomi karena kelancaran pasokan energi saat Nataru berpengaruh langsung pada stabilitas harga dan aktivitas ekonomi masyarakat.",
  "terbit": "2026-12-21T08:46:37+00:00"
 },
 {
  "id": "4keGoNYSa4I",
  "title": "Wamendag Pastikan Harga Bahan Pokok Terkendali",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Menteri Perdagangan memastikan harga bahan pokok tetap terkendali menjelang Natal dan tahun baru sebagai bagian dari upaya pemerintah menjaga stabilitas pasokan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena stabilitas harga bahan pokok menjadi indikator daya beli masyarakat dan tekanan inflasi menjelang akhir tahun.",
  "terbit": "2026-12-21T08:45:57+00:00"
 },
 {
  "id": "uCmoNggl8FI",
  "title": "Presiden Prabowo Pastikan Kesiapan Pasokan Energi Jelang Nataru",
  "category": "Energi",
  "program": "Kabar Siang",
  "summary": "Presiden Prabowo Subianto bersama Wakil Presiden Andi Amran Sulaiman dan sejumlah menteri membahas kesiapan pasokan energi nasional menjelang libur Natal dan Tahun Baru di Hambalang, Bogor.",
  "takeaway": "Kesiapan pasokan energi selama libur panjang layak disimak karena menyangkut kelancaran distribusi BBM dan listrik yang berdampak pada aktivitas ekonomi masyarakat.",
  "terbit": "2026-12-21T05:17:16+00:00"
 },
 {
  "id": "FJItshtPjRg",
  "title": "Pemerintah Siapkan Rp1,2 Triliun Perbaiki RS dan Sekolah di Papua",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "Pemerintah mengalokasikan Rp1,2 triliun untuk memperbaiki rumah sakit dan sekolah di Papua sebagai bagian dari percepatan pembangunan infrastruktur yang dibahas Wakil Presiden Andi Amran Sulaiman.",
  "takeaway": "Alokasi belanja infrastruktur pusat untuk Papua ini relevan bagi pembaca ekonomi karena menyangkut arah prioritas APBN dan upaya pemerataan pembangunan di luar Jawa.",
  "terbit": "2026-12-20T01:11:52+00:00"
 },
 {
  "id": "n6rgrZAUj8M",
  "title": "Kesiapsiagaan Posko Nataru ESDM 2026/2027",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Menteri ESDM Bahlil Lahadalia meresmikan posko nasional sektor energi untuk mengamankan pasokan BBM dan listrik selama periode Natal 2026 dan Tahun Baru 2027.",
  "takeaway": "Relevan bagi pembaca ekonomi karena kesiapan pasokan energi memengaruhi kelancaran mobilitas dan aktivitas bisnis selama musim liburan.",
  "terbit": "2026-12-19T13:57:38+00:00"
 },
 {
  "id": "L7QIc6dnwD0",
  "title": "Penumpang Bandara Soekarno-Hatta Diprediksi Naik 3,2 Persen",
  "category": "Industri",
  "program": "AKIM",
  "summary": "Jelang libur Natal 2026 dan Tahun Baru 2027, pergerakan penumpang pesawat di Bandara Internasional Soekarno-Hatta mulai meningkat dan diperkirakan naik hingga 3,2 persen.",
  "takeaway": "Data kenaikan arus penumpang ini jadi indikator awal aktivitas bisnis transportasi udara dan sektor pariwisata selama musim libur akhir tahun.",
  "terbit": "2026-12-19T13:16:23+00:00"
 },
 {
  "id": "r659zymmdTs",
  "title": "Perlengkapan Koperasi Desa Merah Putih Tiba di Banjarmasin",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Kapal TNI Angkatan Darat mengangkut perlengkapan untuk Koperasi Desa/Kelurahan Merah Putih tiba di Banjarmasin guna mendukung program koperasi di Kalimantan Selatan dan Kalimantan Tengah.",
  "takeaway": "Menunjukkan progres distribusi fasilitas program koperasi desa yang menjadi salah satu andalan kebijakan ekonomi kerakyatan pemerintah.",
  "terbit": "2026-12-19T06:15:27+00:00"
 },
 {
  "id": "gooHZatOsvA",
  "title": "Harga Tepung Tapioka di Surabaya Terus Melonjak",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Harga tepung tapioka di Surabaya terus naik dan dikeluhkan warga karena dinilai mengganggu stabilitas usaha mikro, kecil, dan menengah setempat.",
  "takeaway": "Kenaikan harga bahan baku ini penting dipantau karena berdampak langsung pada biaya produksi pelaku UMKM.",
  "terbit": "2026-12-19T06:10:06+00:00"
 },
 {
  "id": "wS1IpfkEoS8",
  "title": "Bahlil Beri Sinyal Harga BBM Disesuaikan pada 2027",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Menteri ESDM Bahlil Lahadalia memberi sinyal adanya peluang penyesuaian harga bahan bakar minyak pada 2027.",
  "takeaway": "Sinyal penyesuaian harga BBM relevan bagi pembaca ekonomi karena berpotensi memengaruhi biaya hidup dan ongkos produksi industri.",
  "terbit": "2026-12-19T06:00:38+00:00"
 },
 {
  "id": "Z9mMhARnYEQ",
  "title": "Pangdam Bukit Barisan Tinjau Koperasi Desa Merah Putih",
  "category": "UMKM",
  "program": "Kabar Pagi",
  "summary": "Pangdam I/Bukit Barisan Mayjen TNI Hendy Antariksa meninjau operasional Koperasi Desa/Kelurahan Merah Putih di Nagori Marjandi, Kecamatan Panei, yang diharapkan dapat menggerakkan ekonomi desa.",
  "takeaway": "Program koperasi desa menjadi salah satu instrumen pemerintah untuk mendorong ekonomi kerakyatan dan UMKM di wilayah pedesaan.",
  "terbit": "2026-12-19T01:55:32+00:00"
 },
 {
  "id": "UU87oMmLCQw",
  "title": "Selat Hormuz Memanas, Delapan Kapal Tanker Diserang",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Delapan kapal tanker minyak di kawasan Timur Tengah menjadi sasaran serangan dalam kurun waktu 24 jam, seiring eskalasi ketegangan di jalur pelayaran Selat Hormuz.",
  "takeaway": "Relevan bagi pembaca ekonomi karena Selat Hormuz merupakan jalur distribusi minyak dunia yang vital, sehingga gangguan di kawasan itu berisiko memengaruhi pasokan dan harga energi global.",
  "terbit": "2026-12-18T15:06:50+00:00"
 },
 {
  "id": "JsO8Glb6YsU",
  "title": "Posko Nasional ESDM Periode Nataru 2026-2027 Dibuka",
  "category": "Energi",
  "program": "Indonesia Terkini",
  "summary": "Menteri ESDM Bahlil Lahadalia membuka Posko Nasional Sektor ESDM untuk mengawal pasokan energi selama periode Natal 2026 dan Tahun Baru 2027.",
  "takeaway": "Relevan karena menyangkut jaminan pasokan BBM, listrik, dan LPG bagi masyarakat selama musim libur akhir tahun.",
  "terbit": "2026-12-18T16:32:55+00:00"
 },
 {
  "id": "_wilIGFrM8o",
  "title": "80 Ribu Pekerja Kena PHK, Wamenko Jelaskan Faktanya",
  "category": "Ketenagakerjaan",
  "program": "tvOneNews",
  "summary": "Wakil menteri koordinator menjelaskan data di balik laporan 80 ribu pekerja terkena PHK, di tengah pertumbuhan ekonomi 5,45 persen pada Januari-September 2026.",
  "takeaway": "Data PHK ini penting untuk menguji kualitas pertumbuhan ekonomi yang diklaim pemerintah.",
  "terbit": "2026-12-18T16:31:28+00:00"
 },
 {
  "id": "BkT3eNRr1K4",
  "title": "Ekonomi Melejit, Indonesia Bangkit",
  "category": "Makroekonomi",
  "program": "One On One",
  "summary": "Pertumbuhan ekonomi Indonesia pada Januari hingga September 2026 tercatat 5,45 persen, didorong penguatan industri manufaktur dan realisasi investasi.",
  "takeaway": "Angka pertumbuhan ini jadi acuan penting untuk menilai arah kebijakan ekonomi menjelang akhir tahun.",
  "terbit": "2026-12-18T16:30:18+00:00"
 },
 {
  "id": "rpT79DF5_A4",
  "title": "Presiden Prabowo Difitnah Anti Bisnis, Wamenko Perekonomian Buka Suara",
  "category": "Makroekonomi",
  "program": "One On One",
  "summary": "Wakil Menteri Koordinator Perekonomian merespons tudingan bahwa Presiden Prabowo antibisnis, sembari memaparkan pertumbuhan ekonomi yang mencapai 5,45 persen pada Januari-September 2026.",
  "takeaway": "Pernyataan resmi pejabat ekonomi ini penting untuk menjernihkan persepsi pelaku usaha terhadap arah kebijakan pemerintah.",
  "terbit": "2026-12-18T15:46:52+00:00"
 },
 {
  "id": "JBo8dV9ObGA",
  "title": "Angka Pengangguran Turun, Ini Penjelasan Wamenko Perekonomian",
  "category": "Ketenagakerjaan",
  "program": "One On One",
  "summary": "Wakil Menteri Koordinator Perekonomian menjelaskan faktor di balik penurunan angka pengangguran, seiring pertumbuhan ekonomi yang ditopang sektor manufaktur dan realisasi investasi.",
  "takeaway": "Data ketenagakerjaan menjadi indikator penting untuk menilai kualitas pertumbuhan ekonomi, bukan sekadar angka di atas kertas.",
  "terbit": "2026-12-18T15:46:11+00:00"
 },
 {
  "id": "q-geMa9JmTE",
  "title": "Wamenko Perekonomian: Pemerintah Siapkan Program untuk Kelas Menengah",
  "category": "Makroekonomi",
  "program": "One On One",
  "summary": "Pemerintah tengah menyiapkan sejumlah program untuk menjaga daya beli dan mendukung kelompok kelas menengah, di tengah pertumbuhan ekonomi yang mencapai 5,45 persen.",
  "takeaway": "Kebijakan untuk kelas menengah relevan karena kelompok ini menjadi penggerak utama konsumsi domestik.",
  "terbit": "2026-12-18T15:23:01+00:00"
 },
 {
  "id": "CEt3zGn5mLY",
  "title": "Wamenko Perekonomian: Pelaku Usaha Kecilkan Badan karena Takut Pajak",
  "category": "UMKM",
  "program": "One On One",
  "summary": "Wakil Menteri Koordinator Perekonomian mengungkap fenomena pelaku usaha yang sengaja memperkecil skala bisnisnya karena enggan berurusan dengan kewajiban pajak.",
  "takeaway": "Fenomena ini menunjukkan perlunya evaluasi kebijakan pajak agar tidak menghambat pertumbuhan UMKM.",
  "terbit": "2026-12-18T15:14:19+00:00"
 },
 {
  "id": "-sQOJ077kFs",
  "title": "Aktivitas Ekonomi Menggeliat, Pernak-Pernik Natal Diburu Pembeli",
  "category": "Bisnis",
  "program": "Kabar Utama",
  "summary": "Jelang Natal dan tahun baru, pusat perbelanjaan ramai oleh pembeli pernak-pernik, menandakan geliat aktivitas ekonomi musiman di sektor ritel.",
  "takeaway": "Lonjakan belanja musiman seperti ini biasa menjadi penopang konsumsi rumah tangga menjelang akhir tahun.",
  "terbit": "2026-12-18T15:05:48+00:00"
 },
 {
  "id": "IfEVcAcoewc",
  "title": "Presiden Prabowo Bawa Pulang Kesepakatan Bisnis Rp62,9 Triliun dari G20",
  "category": "Bisnis",
  "program": "OneNews Update",
  "summary": "Lawatan Presiden Prabowo Subianto ke KTT G20 di Miami, Amerika Serikat, menghasilkan sejumlah kesepakatan bisnis senilai Rp62,9 triliun yang disebut memperkuat hubungan ekonomi Indonesia dengan mitra dagang.",
  "takeaway": "Nilai kesepakatan ini penting diikuti karena menunjukkan arah kerja sama dagang dan investasi Indonesia dengan negara mitra G20.",
  "terbit": "2026-12-18T13:20:01+00:00"
 },
 {
  "id": "Nt2_CpXp034",
  "title": "Wamenko Perekonomian Dradjad Hari Wibowo Bahas Pertumbuhan Ekonomi",
  "category": "Makroekonomi",
  "program": "One on One",
  "summary": "Wakil Menteri Koordinator Bidang Perekonomian Dradjad Hari Wibowo memaparkan pertumbuhan ekonomi Januari hingga September 2026 yang mencapai 5,45 persen, didorong industri manufaktur dan realisasi investasi.",
  "takeaway": "Data pertumbuhan ekonomi dan faktor pendorongnya relevan bagi pembaca yang ingin memahami arah kebijakan ekonomi pemerintah menjelang akhir tahun.",
  "terbit": "2026-12-18T13:02:58+00:00"
 },
 {
  "id": "Clb-KDv0foM",
  "title": "Mensesneg Tegaskan Pemerintah Perkuat Swasembada Pangan",
  "category": "Industri",
  "program": "AKIM tvOne",
  "summary": "Menteri Sekretaris Negara Prasetyo Hadi menegaskan pemerintah berkomitmen mempertahankan dan memperkuat capaian swasembada pangan nasional di tengah dinamika geopolitik global.",
  "takeaway": "Komitmen menjaga swasembada pangan penting diikuti karena berdampak langsung pada ketahanan pangan dan stabilitas harga komoditas dalam negeri.",
  "terbit": "2026-12-18T13:00:19+00:00"
 },
 {
  "id": "t6mcIQEfB5k",
  "title": "Presiden Prabowo Bawa Pulang Kesepakatan Bisnis Rp62,95 Triliun",
  "category": "Global",
  "program": "tvOneNews",
  "summary": "Kunjungan Presiden Prabowo Subianto ke KTT G20 di Miami menghasilkan sejumlah kesepakatan ekonomi senilai US$3,4 miliar atau setara Rp62,95 triliun.",
  "takeaway": "Nilai kesepakatan bisnis dari forum internasional ini penting untuk melihat arah investasi dan kerja sama ekonomi Indonesia ke depan.",
  "terbit": "2026-12-18T11:24:43+00:00"
 },
 {
  "id": "cFN-_iMYvGs",
  "title": "Negeriku Terus Bergerak: Denyut Ekonomi, Nadi Daya Beli",
  "category": "Makroekonomi",
  "program": "Benang Merah",
  "summary": "Program ini mengulas bagaimana aktivitas pasar, geliat usaha, dan roda perdagangan bertumpu pada daya beli masyarakat sebagai penopang pergerakan ekonomi nasional.",
  "takeaway": "Daya beli masyarakat jadi indikator kunci untuk membaca kesehatan ekonomi dalam negeri saat ini.",
  "terbit": "2026-12-18T11:10:32+00:00"
 },
 {
  "id": "OnDLnWaQT24",
  "title": "Presiden Prabowo Bentuk Badan Pengadaan Belanja Negara",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto menyiapkan pembentukan Badan Pengadaan Belanja Negara untuk memusatkan pembelian barang dan jasa pemerintah lewat skema satu badan, satu harga.",
  "takeaway": "Sentralisasi pengadaan negara berpotensi mengubah efisiensi belanja anggaran publik yang relevan bagi pelaku usaha penyedia barang dan jasa pemerintah.",
  "terbit": "2026-12-18T10:55:49+00:00"
 },
 {
  "id": "2aQR25Zlq0Q",
  "title": "Iran Diduga Impor 65 Ton Emas untuk Akali Sanksi AS",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Iran disebut mengimpor sekitar 65 ton emas senilai US$5,8 miliar atau setara Rp106,8 triliun secara diam-diam sepanjang Januari hingga Agustus 2025, diduga untuk mengakali sanksi Amerika Serikat.",
  "takeaway": "Arus emas dalam jumlah besar ini penting disimak karena berkaitan dengan dampak sanksi internasional terhadap perdagangan komoditas global.",
  "terbit": "2026-12-18T09:27:16+00:00"
 },
 {
  "id": "xbGLBTHnKFk",
  "title": "Pemerintah Bentuk Komite Kewirausahaan Nasional Kawal UMKM",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah resmi membentuk Komite Pengembangan Kewirausahaan Nasional lewat Perpres Nomor 38 Tahun 2026 untuk memperkuat ekosistem UMKM di Indonesia.",
  "takeaway": "Pembentukan komite ini relevan bagi pelaku UMKM karena menandai arah kebijakan baru pemerintah dalam mendukung kewirausahaan nasional.",
  "terbit": "2026-12-18T08:58:15+00:00"
 },
 {
  "id": "ckeDKoOSC-8",
  "title": "Omzet Peternak Ayam Lokal Naik Berkat Program MBG",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Program Makan Bergizi Gratis mendorong kenaikan omzet peternak ayam di Kabupaten Pandeglang lewat peningkatan serapan telur dan daging ayam.",
  "takeaway": "Dampak program MBG terhadap omzet peternak lokal menunjukkan efek ekonomi program sosial pemerintah terhadap pelaku usaha kecil.",
  "terbit": "2026-12-18T08:57:32+00:00"
 },
 {
  "id": "7lEq56l02to",
  "title": "Kapal Survei Geomarin V Mulai Dibangun di PT PAL Indonesia",
  "category": "BUMN",
  "program": "Kabar Merah Putih",
  "summary": "Pembangunan kapal survei geologi dan kelautan Geomarin V memasuki tahap peletakan lunas di galangan PT PAL Indonesia, Surabaya, untuk memperkuat eksplorasi kekayaan laut nasional.",
  "takeaway": "Proyek ini relevan secara ekonomi karena melibatkan investasi industri perkapalan BUMN dan mendukung eksplorasi sumber daya kelautan Indonesia.",
  "terbit": "2026-12-18T08:41:34+00:00"
 },
 {
  "id": "M-VaR92yso4",
  "title": "Bandara Soetta Bersiap Hadapi Lonjakan Penumpang Jelang Nataru",
  "category": "Bisnis",
  "program": "Kabar Utama",
  "summary": "Pergerakan penumpang di Bandara Soekarno-Hatta diperkirakan naik hingga 190 ribu orang per hari menjelang libur Natal dan Tahun Baru, sehingga pengelola bandara menyiapkan langkah antisipasi.",
  "takeaway": "Lonjakan penumpang musim liburan ini relevan bagi pembaca ekonomi karena menggambarkan dampak musiman terhadap sektor transportasi dan pariwisata.",
  "terbit": "2026-12-17T14:02:50+00:00"
 },
 {
  "id": "uNEo551xz8k",
  "title": "Gerai Desa, Geliat Ekonomi Warga",
  "category": "UMKM",
  "program": "Kabar Petang",
  "summary": "Koperasi Desa dan Kelurahan Merah Putih memasuki babak baru, dari sekadar membangun infrastruktur dan kelembagaan menjadi mulai beroperasi melayani transaksi warga di ribuan desa.",
  "takeaway": "Menarik bagi pembaca ekonomi karena memperlihatkan perkembangan nyata program koperasi desa dari tahap pembangunan menuju operasional yang menyentuh ekonomi warga langsung.",
  "terbit": "2026-12-17T10:58:32+00:00"
 },
 {
  "id": "_BbXqpZQ9FA",
  "title": "Pegawai Bank Sentral Korea Selatan Demo Tolak Pemindahan Kantor",
  "category": "Moneter",
  "program": "OneNews Update",
  "summary": "Ratusan pegawai Bank of Korea turun ke jalan menolak rencana pemindahan kantor pusat bank sentral tersebut dari Seoul.",
  "takeaway": "Dinamika internal bank sentral ini relevan untuk memantau stabilitas kelembagaan otoritas moneter di kawasan.",
  "terbit": "2026-12-17T09:30:14+00:00"
 },
 {
  "id": "Vzo-Xh-vzFo",
  "title": "Diplomasi Investasi dan Hilirisasi Jadi Sorotan Peluncuran Buku",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Buku Diplomasi Investasi karya Prof. Dr. Tirta Nugraha Mursitama mengulas peran diplomasi investasi dan hilirisasi bagi ketahanan energi Indonesia.",
  "takeaway": "Topik hilirisasi dan diplomasi investasi berkaitan langsung dengan strategi ekonomi dan energi nasional.",
  "terbit": "2026-12-17T09:07:32+00:00"
 },
 {
  "id": "MM-sFrX4S3g",
  "title": "64 Wirausaha Muda Lulus Program Rocket Acceleration 2026",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Sebanyak 64 wirausaha muda atau Rocket Priners diwisuda dalam acara Graduation Rocket Acceleration 2026 di Bursa Efek Indonesia.",
  "takeaway": "Program akselerasi wirausaha muda ini mencerminkan penguatan ekosistem UMKM dan pasar modal dalam negeri.",
  "terbit": "2026-12-17T09:06:27+00:00"
 },
 {
  "id": "KLTjid1xD0U",
  "title": "Pemerintah Buka Opsi Penyesuaian Harga BBM Subsidi 2027",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah membuka peluang penyesuaian harga BBM bersubsidi pada 2027 di tengah meningkatnya beban subsidi dan kompensasi energi dalam APBN.",
  "takeaway": "Wacana penyesuaian harga BBM subsidi berdampak langsung pada beban fiskal negara dan daya beli masyarakat.",
  "terbit": "2026-12-17T09:05:50+00:00"
 },
 {
  "id": "-_1xQswEjmI",
  "title": "Indonesia Kantongi Komitmen Investasi Hampir US$300 Miliar",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto menyebut komitmen investasi yang dikantongi Indonesia telah menembus lebih dari US$300 miliar, setara sekitar Rp5.500 triliun, dari berbagai forum internasional.",
  "takeaway": "Besaran komitmen investasi ini menjadi indikator kepercayaan investor global terhadap perekonomian Indonesia.",
  "terbit": "2026-12-17T09:03:09+00:00"
 },
 {
  "id": "yKTJslKu4i8",
  "title": "Pemerintah Percepat Proyek LNG Abadi Blok Masela",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah menegaskan komitmen mempercepat proyek strategis nasional LNG Abadi Blok Masela dalam pertemuan dengan Menteri Ekonomi, Perdagangan, dan Perindustrian Jepang.",
  "takeaway": "Percepatan proyek gas strategis ini penting bagi ketahanan energi dan investasi industri hulu migas Indonesia.",
  "terbit": "2026-12-17T09:01:11+00:00"
 },
 {
  "id": "iifW9xAre7I",
  "title": "KAI Luncurkan Layanan Baru KA Borobudur Relasi Lempuyangan",
  "category": "BUMN",
  "program": "AKIS",
  "summary": "PT KAI membuka layanan baru KA Borobudur relasi Lempuyangan jelang libur Nataru, seiring penjualan tiket KA jarak jauh Daop 6 yang sudah mencapai 61 persen dari kapasitas lebih dari 400.000 tempat duduk.",
  "takeaway": "Data penjualan tiket dan okupansi ini menggambarkan kinerja bisnis angkutan BUMN KAI menjelang puncak musim libur akhir tahun.",
  "terbit": "2026-12-17T06:54:56+00:00"
 },
 {
  "id": "E56yaWjpNsE",
  "title": "Perlinsos Digital, Solusi Bansos Tepat Sasaran dan Transparan",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Dewan Ekonomi Nasional mendorong digitalisasi sistem perlindungan sosial untuk mengatasi masalah bansos salah sasaran dan pungutan liar yang selama ini kerap terjadi.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut efektivitas dan akuntabilitas belanja anggaran negara untuk program perlindungan sosial.",
  "terbit": "2026-12-16T15:01:31+00:00"
 },
 {
  "id": "uMalWaixVr4",
  "title": "Perlinsos Digital Dinilai Lebih Tepat Sasaran dan Transparan",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Digitalisasi penyaluran bantuan sosial pemerintah diharapkan memperbaiki akurasi data penerima sekaligus meningkatkan transparansi distribusi dana bansos.",
  "takeaway": "Isu ini penting bagi pembaca ekonomi karena berkaitan dengan efisiensi belanja sosial dan tata kelola anggaran negara.",
  "terbit": "2026-12-16T08:34:59+00:00"
 },
 {
  "id": "ycCTP9LwkTo",
  "title": "Tirta Nugraha Luncurkan Buku Diplomasi Investasi",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Staf Ahli Menteri Investasi dan Hilirisasi, Tirta Nugraha Mursitama, meluncurkan buku yang membahas strategi hilirisasi dan ketahanan energi di tengah turbulensi ekonomi global.",
  "takeaway": "Buku ini relevan bagi pembaca yang ingin memahami arah kebijakan investasi dan hilirisasi industri nasional.",
  "terbit": "2026-12-16T14:25:30+00:00"
 },
 {
  "id": "BbFigvPMl-8",
  "title": "Antrean Volume Kendaraan di Pelabuhan Merak Mulai Melonjak",
  "category": "Bisnis",
  "program": "Kabar Petang",
  "summary": "Antrean truk logistik menuju Pelabuhan Merak meningkat menjelang pembatasan angkutan barang selama libur Nataru 2026-2027, sehingga petugas menerapkan sistem buka tutup jalan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut kelancaran arus distribusi barang jelang libur akhir tahun.",
  "terbit": "2026-12-16T11:45:52+00:00"
 },
 {
  "id": "aYKuF-q2OCo",
  "title": "Wapres Andi Amran Rapat Bahas Pembangunan di Wamena",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Wapres Andi Amran Sulaiman memimpin rapat percepatan pemulihan Wamena, Papua Pegunungan, dengan anggaran Rp796 miliar dan melibatkan Kadin Indonesia untuk pengembangan ekonomi daerah.",
  "takeaway": "Penting bagi pembaca ekonomi karena menyangkut alokasi anggaran negara dan rencana pengembangan ekonomi daerah bersama Kadin.",
  "terbit": "2026-12-16T11:37:06+00:00"
 },
 {
  "id": "NuoEcSRCBss",
  "title": "Indonesia dan AS Teken Amendemen Perjanjian Dagang Resiprokal",
  "category": "Global",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah Indonesia menandatangani amendemen Perjanjian Perdagangan Resiprokal dengan Amerika Serikat untuk mengamankan kepastian akses pasar ekspor Indonesia ke AS.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut kepastian akses ekspor Indonesia ke salah satu pasar tujuan dagang terbesarnya.",
  "terbit": "2026-12-16T09:28:59+00:00"
 },
 {
  "id": "rl8QcwhXWbE",
  "title": "Wamen ESDM Luncurkan Kapal Survei Geomarin V",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Menteri ESDM meresmikan tahap peletakan lunas kapal survei Geomarin V yang akan digunakan untuk eksplorasi sumber daya energi dan mineral di perairan Indonesia.",
  "takeaway": "Penting bagi sektor energi karena kapal ini mendukung pemetaan potensi energi dan mineral nasional untuk kebutuhan investasi ke depan.",
  "terbit": "2026-12-16T09:27:57+00:00"
 },
 {
  "id": "c5GRAyBsI3Q",
  "title": "Pertamina Patra Niaga Pastikan Pasokan BBM Saat Nataru Aman",
  "category": "Energi",
  "program": "Kabar Pagi",
  "summary": "PT Pertamina Patra Niaga memastikan ketersediaan BBM dan LPG dalam kondisi aman untuk memenuhi kebutuhan masyarakat selama libur Natal 2026 dan Tahun Baru 2027.",
  "takeaway": "Relevan bagi pembaca karena menyangkut kesiapan distribusi energi nasional menjelang periode mobilitas tinggi akhir tahun.",
  "terbit": "2026-12-16T01:54:02+00:00"
 },
 {
  "id": "0aKrF5Tq7r8",
  "title": "PT Andalan Artha Primanusa Resmi Melantai di Bursa Efek Indonesia",
  "category": "Pasar Modal",
  "program": "Kabar Pagi",
  "summary": "PT Andalan Artha Primanusa Tbk dengan kode saham ANDA resmi mencatatkan saham perdana di Papan Pengembangan Bursa Efek Indonesia pada 15 Desember 2026.",
  "takeaway": "Informasi ini penting bagi investor sebagai penambahan emiten baru di pasar modal domestik.",
  "terbit": "2026-12-16T01:37:25+00:00"
 },
 {
  "id": "EG0mo-U8mlQ",
  "title": "Percepatan Operasional Koperasi Desa Merah Putih di Sumatera Utara",
  "category": "UMKM",
  "program": "Kabar Pagi",
  "summary": "Operasional Koperasi Desa dan Kelurahan Merah Putih di Sumatera Utara terus didorong lewat dukungan logistik, koordinasi lintas sektor, dan kesiapan infrastruktur.",
  "takeaway": "Perkembangan program koperasi desa ini layak dipantau sebagai upaya pemerintah memperkuat ekonomi dan UMKM di tingkat lokal.",
  "terbit": "2026-12-16T01:30:58+00:00"
 },
 {
  "id": "iVm9iAu4rvM",
  "title": "Fasilitas PSEL Palembang Jadi Solusi Atasi Sampah",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Fasilitas Pengolahan Sampah menjadi Energi Listrik (PSEL) di Keramasan, Sumatera Selatan, mulai beroperasi sebagai solusi baru pengelolaan sampah Kota Palembang.",
  "takeaway": "Beroperasinya fasilitas PSEL relevan bagi pembaca ekonomi karena menyangkut investasi infrastruktur energi berbasis pengolahan limbah di daerah.",
  "terbit": "2026-12-15T16:03:46+00:00"
 },
 {
  "id": "kU4umEb7fSg",
  "title": "Kemenkeu: Pemerintah Belum Ambil Alih Utang Whoosh",
  "category": "BUMN",
  "program": "OneNews Update",
  "summary": "Kementerian Keuangan menyatakan masih mengkaji sejumlah alternatif restrukturisasi utang proyek Kereta Cepat Jakarta-Bandung (Whoosh) dan belum mengambil alih utang tersebut.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut beban fiskal negara dan keberlanjutan proyek infrastruktur strategis berstatus BUMN.",
  "terbit": "2026-12-15T10:21:19+00:00"
 },
 {
  "id": "RKm5o5wypVY",
  "title": "Presiden Prabowo Bawa Misi Diplomasi Ekonomi ke KTT G20",
  "category": "Global",
  "program": "Kabar Pagi",
  "summary": "Presiden Prabowo Subianto menghadiri KTT G20 di Miami, Amerika Serikat, pada 14-15 Desember 2026, membawa agenda diplomasi ekonomi, ketahanan energi, dan penguatan investasi bagi Indonesia.",
  "takeaway": "Penting bagi pembaca ekonomi karena menyangkut posisi tawar Indonesia dalam isu investasi dan energi di forum ekonomi global.",
  "terbit": "2026-12-15T00:46:34+00:00"
 },
 {
  "id": "k9Q0suuXV3k",
  "title": "Momen Presiden Prabowo Hadiri KTT G20 di Miami",
  "category": "Global",
  "program": "AKIP",
  "summary": "Liputan momen Presiden Prabowo Subianto mengikuti rangkaian KTT G20 di Miami, Amerika Serikat, yang menjadi ajang diplomasi ekonomi dan penguatan investasi bagi Indonesia.",
  "takeaway": "Relevan untuk pembaca ekonomi karena menggambarkan langkah diplomasi ekonomi Presiden Prabowo yang berpotensi memengaruhi arus investasi ke Indonesia.",
  "terbit": "2026-12-15T00:43:56+00:00"
 },
 {
  "id": "NbGC4itL1X4",
  "title": "Ngawi Jadi Salah Satu Penopang Produksi Pangan Nasional",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Kabupaten Ngawi, Jawa Timur, disebut sebagai salah satu daerah penyangga produksi pangan nasional dengan kemampuan panen padi hingga tiga kali dalam setahun.",
  "takeaway": "Kinerja produksi pangan daerah seperti Ngawi relevan bagi pembaca ekonomi karena berkaitan langsung dengan ketahanan pangan dan stabilitas harga di tingkat nasional.",
  "terbit": "2026-12-14T14:12:32+00:00"
 },
 {
  "id": "nbs7h9YxVok",
  "title": "Merintis Bisnis dan Membangun Mimpi dari Nol",
  "category": "UMKM",
  "program": "Inspirasi Pagi",
  "summary": "Segmen ini membahas bahwa merintis bisnis dari nol membutuhkan keberanian mengambil langkah kecil, konsistensi, serta perencanaan matang agar usaha bisa bertahan dan memberi dampak.",
  "takeaway": "Relevan bagi pembaca yang ingin memulai usaha karena memaparkan prinsip dasar membangun bisnis secara bertahap.",
  "terbit": "2026-12-14T11:57:42+00:00"
 },
 {
  "id": "IdvnlS20Q6c",
  "title": "KAI Daop 3 Cirebon Siapkan 76 Ribu Lebih Tiket Nataru",
  "category": "BUMN",
  "program": "Kabar Petang",
  "summary": "PT KAI Daop 3 Cirebon menyiapkan 76.680 tempat duduk untuk melayani penumpang selama masa Angkutan Natal 2026 dan Tahun Baru 2027.",
  "takeaway": "Penting bagi pembaca karena menggambarkan kesiapan BUMN transportasi menghadapi lonjakan mobilitas masyarakat saat libur akhir tahun.",
  "terbit": "2026-12-14T11:14:20+00:00"
 },
 {
  "id": "r4jppHItOoU",
  "title": "Pertumbuhan Ekonomi di Tengah Tantangan Daya Beli Masyarakat",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Segmen ini membahas kondisi pertumbuhan ekonomi nasional yang masih dibayangi pelemahan daya beli masyarakat.",
  "takeaway": "Isu daya beli penting bagi pembaca untuk menilai arah kebijakan ekonomi ke depan.",
  "terbit": "2026-12-14T09:20:24+00:00"
 },
 {
  "id": "wxYeBqgO2yg",
  "title": "KNMP Gebang Mekar Kembangkan Kemitraan Usaha Perikanan",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Koperasi Kampung Nelayan Merah Putih di Desa Gebang Mekar, Cirebon, mulai mengembangkan kemitraan usaha perikanan untuk menggerakkan ekonomi pesisir.",
  "takeaway": "Menunjukkan bagaimana model koperasi nelayan bisa menjadi penggerak ekonomi lokal di sektor perikanan.",
  "terbit": "2026-12-14T09:05:47+00:00"
 },
 {
  "id": "g19ESdIcoa4",
  "title": "Amalia: Pertumbuhan Ekonomi Nasional Dibentuk dari Ekonomi Lokal",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Kepala BPS Amalia Adininggar Widyasanti menjelaskan bahwa pertumbuhan ekonomi nasional dibentuk oleh aktivitas ekonomi di tingkat daerah.",
  "takeaway": "Pernyataan resmi BPS ini memberi konteks data makro yang relevan bagi pembaca yang mengikuti arah ekonomi daerah.",
  "terbit": "2026-12-14T08:53:15+00:00"
 },
 {
  "id": "VhZ6xV3SQGs",
  "title": "Pelindo Siapkan Infrastruktur Pelabuhan Ciwandan Jelang Nataru",
  "category": "BUMN",
  "program": "AKIS",
  "summary": "Pelindo Regional 2 Banten menyiapkan Pelabuhan Ciwandan menghadapi libur Natal dan Tahun Baru, dengan 11 kapal disiagakan serta penguatan dermaga dan akses jalan.",
  "takeaway": "Kesiapan infrastruktur pelabuhan ini penting untuk menjaga kelancaran distribusi logistik dan rantai pasok nasional menjelang masa liburan panjang.",
  "terbit": "2026-12-14T07:05:55+00:00"
 },
 {
  "id": "Cvz2q1zY_Zs",
  "title": "Pemerintah Pastikan Pasokan Pangan Aman Jelang Nataru",
  "category": "Makroekonomi",
  "program": "AKIS",
  "summary": "Pemerintah memastikan stok pangan nasional aman menjelang Natal 2026 dan Tahun Baru 2027, dengan cadangan beras Bulog mencapai 4,36 juta ton per 9 Desember 2026.",
  "takeaway": "Data ketersediaan stok pangan ini jadi indikator penting bagi stabilitas harga dan tekanan inflasi menjelang musim liburan.",
  "terbit": "2026-12-14T06:55:17+00:00"
 },
 {
  "id": "J-tyUUAhVB4",
  "title": "Program Kampung Nelayan Merah Putih Bawa Asa di Bone",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Program Kampung Nelayan Merah Putih dari Kementerian Kelautan dan Perikanan mulai memberi harapan baru bagi nelayan di Kabupaten Bone, termasuk warga Desa Angkue, Kecamatan Kajuara.",
  "takeaway": "Program ini relevan bagi pembaca ekonomi karena menyangkut upaya pemerintah meningkatkan kesejahteraan ekonomi nelayan di daerah.",
  "terbit": "2026-12-13T13:47:07+00:00"
 },
 {
  "id": "2GfKZJNtaKc",
  "title": "Panen Potensi Investasi, Indonesia Menanti Realisasi",
  "category": "Makroekonomi",
  "program": "Ulas Utas",
  "summary": "Realisasi investasi Indonesia mencapai Rp1.539,2 triliun pada Januari-September 2026, naik 7,3 persen secara tahunan dan menyerap 2,19 juta tenaga kerja, sementara komitmen investasi lanjutan masih menanti realisasi.",
  "takeaway": "Data ini penting bagi pembaca ekonomi untuk memantau tren pertumbuhan investasi dan penyerapan tenaga kerja nasional.",
  "terbit": "2026-12-13T13:12:18+00:00"
 },
 {
  "id": "c0J4e8oVKwU",
  "title": "Pemerintah Siapkan Aceh Tengah Jadi Sentra Bawang Putih",
  "category": "Industri",
  "program": "Kabar Petang",
  "summary": "Pemerintah pusat menetapkan Kabupaten Aceh Tengah sebagai salah satu daerah pengembangan bawang putih nasional untuk mengejar target swasembada pada 2029.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut upaya pemerintah menekan ketergantungan impor bawang putih yang selama ini membebani neraca perdagangan.",
  "terbit": "2026-12-13T10:50:31+00:00"
 },
 {
  "id": "bzHuJ18TyQ0",
  "title": "Indonesia Innovation Summit and Expo 2026",
  "category": "Teknologi",
  "program": "Kabar Siang",
  "summary": "Badan Riset dan Inovasi Nasional (BRIN) menggelar Indonesia Innovation Summit and Expo 2026 di ICE BSD, Tangerang, pada 10 hingga 13 Desember, mengusung tema percepatan inovasi.",
  "takeaway": "Ajang ini relevan bagi pembaca ekonomi karena menggambarkan arah kebijakan riset dan inovasi yang berpotensi mendorong daya saing industri dalam negeri.",
  "terbit": "2026-12-13T06:36:07+00:00"
 },
 {
  "id": "ZDlkBRJd2VQ",
  "title": "382 Ribu Tiket KA Daop 1 Jakarta Terjual Jelang Nataru",
  "category": "BUMN",
  "program": "AKIP",
  "summary": "PT KAI Daop 1 Jakarta mencatat 382.700 tiket kereta jarak jauh terjual untuk masa Angkutan Nataru 2026/2027, atau sekitar 45 persen dari total kapasitas yang disediakan.",
  "takeaway": "Data penjualan tiket ini menjadi indikator awal permintaan transportasi publik jelang libur akhir tahun sekaligus kinerja bisnis BUMN perkeretaapian.",
  "terbit": "2026-12-13T02:40:41+00:00"
 },
 {
  "id": "IDgxNb-55lk",
  "title": "Koperasi Merah Putih Giwangan Jadi Proyek Percontohan",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Pemerintah Kota Yogyakarta menjadikan Koperasi Kelurahan Merah Putih Giwangan sebagai proyek percontohan pengembangan koperasi di tingkat kelurahan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut model penguatan koperasi dan UMKM berbasis kelurahan yang bisa direplikasi daerah lain.",
  "terbit": "2026-12-12T15:00:28+00:00"
 },
 {
  "id": "B3dvHfUMjoE",
  "title": "Senat AS Sepakati Anggaran Sementara, Cegah Penutupan Pemerintah",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Senat Amerika Serikat menyepakati anggaran sementara untuk mencegah penghentian operasional pemerintah yang sempat membayangi negara itu.",
  "takeaway": "Kebijakan fiskal AS lazim memengaruhi arus modal dan pasar keuangan global, termasuk Indonesia.",
  "terbit": "2026-12-12T13:30:29+00:00"
 },
 {
  "id": "vvHkVfCqzOM",
  "title": "Krisis Energi, Iran Kembali Tutup Sekolah dan Kantor Pemerintah",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Pemerintah Iran kembali meliburkan sekolah dan kantor pemerintahan hingga 21 Desember 2026 guna menekan konsumsi energi di tengah krisis pasokan.",
  "takeaway": "Krisis energi di Iran relevan sebagai indikator tekanan pasokan yang bisa berdampak pada harga energi global.",
  "terbit": "2026-12-12T13:00:18+00:00"
 },
 {
  "id": "Setu7l3qNRg",
  "title": "Harga Sejumlah Bahan Pangan di Berbagai Daerah Terus Naik",
  "category": "Makroekonomi",
  "program": "AKAP",
  "summary": "Harga sejumlah bahan pangan di berbagai daerah masih tinggi. Badan Pangan Nasional menyebut kenaikan harga di tingkat konsumen bukan karena masalah produksi, melainkan faktor lain dalam rantai distribusi.",
  "takeaway": "Pergerakan harga pangan berkaitan langsung dengan inflasi dan daya beli masyarakat, dua indikator yang selalu dipantau pembaca ekonomi.",
  "terbit": "2026-12-12T08:47:49+00:00"
 },
 {
  "id": "9VI37YHEYs0",
  "title": "Indonesia Kumpulkan Investasi US$285 Miliar",
  "category": "Makroekonomi",
  "program": "AKIP",
  "summary": "Indonesia mencatatkan nilai investasi yang terkumpul mencapai US$285 miliar, mencerminkan tingkat kepercayaan investor terhadap perekonomian nasional.",
  "takeaway": "Angka investasi sebesar ini penting bagi pembaca ekonomi karena menjadi indikator daya tarik Indonesia di mata investor global.",
  "terbit": "2026-12-12T03:09:13+00:00"
 },
 {
  "id": "Su-sODYr4uU",
  "title": "Investortrust Gelar Forum Outlook Investasi 2027",
  "category": "Pasar Modal",
  "program": "Kabar Pagi",
  "summary": "Investortrust menggelar forum Investment Outlook 2027 di Jakarta pada 10 Desember 2026, membahas strategi investasi saham, reksa dana, dan kripto di tengah tekanan pasar.",
  "takeaway": "Forum ini relevan bagi pembaca yang ingin memahami proyeksi dan strategi investasi di pasar modal menjelang tahun 2027.",
  "terbit": "2026-12-12T02:20:38+00:00"
 },
 {
  "id": "hfiRhr_ZFiE",
  "title": "APINDO Ajukan 10 Agenda Strategis ke Pemerintah",
  "category": "Bisnis",
  "program": "Kabar Pagi",
  "summary": "APINDO menyampaikan 10 agenda strategis kepada pemerintah untuk memperkuat daya saing dunia usaha dan menjaga momentum pertumbuhan ekonomi pada 2027.",
  "takeaway": "Agenda APINDO penting diikuti pelaku usaha karena menggambarkan prioritas dunia usaha dalam merespons tantangan ekonomi tahun mendatang.",
  "terbit": "2026-12-12T02:17:01+00:00"
 },
 {
  "id": "H3eBDkhTURU",
  "title": "Ekspor Ikan Hias dari Desa di Bogor Menargetkan Tiga Negara",
  "category": "Bisnis",
  "program": "Kabar Pagi",
  "summary": "Menteri Perdagangan Budi Santoso melepas ekspor ikan hias dari Desa Jampang, Kabupaten Bogor, senilai US$524 ribu atau setara Rp9,64 miliar, dengan tujuan antara lain Mesir dan Pakistan.",
  "takeaway": "Menunjukkan potensi ekspor produk UMKM berbasis desa sebagai sumber devisa baru di luar komoditas utama.",
  "terbit": "2026-12-12T01:59:34+00:00"
 },
 {
  "id": "Mk_yXMNLOpI",
  "title": "BPJS Kesehatan Gandeng tvOne dan JIEP Lindungi Pekerja",
  "category": "Ketenagakerjaan",
  "program": "Kabar Utama",
  "summary": "BPJS Kesehatan berkolaborasi dengan tvOne dan PT JIEP menggelar program pemberdayaan sekaligus perlindungan sosial bagi pekerja dan warga di kawasan industri Pulogadung.",
  "takeaway": "Program ini relevan bagi isu ketenagakerjaan karena menyangkut perluasan jaminan sosial bagi pekerja di kawasan industri.",
  "terbit": "2026-12-11T16:33:07+00:00"
 },
 {
  "id": "xjzft1f9crc",
  "title": "Strategi Pemerintah Jaga Daya Beli Kelas Menengah ke Bawah",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Pemimpin redaksi tvOne mempertanyakan strategi pemerintah dalam menjaga daya beli masyarakat kelas menengah bawah di tengah tantangan ekonomi domestik saat ini.",
  "takeaway": "Daya beli kelas menengah bawah adalah indikator penting kesehatan ekonomi rumah tangga yang relevan dipantau pembaca The Signal.",
  "terbit": "2026-12-11T15:16:19+00:00"
 },
 {
  "id": "EBuDnmdIkZ8",
  "title": "Presiden Prabowo: Jangan Ada Manipulasi Bisnis",
  "category": "Bisnis",
  "program": "AKIM",
  "summary": "Presiden Prabowo Subianto menyoroti praktik kartel, oligopoli, dan manipulasi laporan ekspor yang disebut menguntungkan tengkulak hingga Rp300 triliun per tahun, serta pentingnya mekanisme pasar yang adil.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti praktik bisnis curang yang bisa memengaruhi harga pangan dan daya saing ekspor nasional.",
  "terbit": "2026-12-11T13:09:28+00:00"
 },
 {
  "id": "152KvghuLRY",
  "title": "VKTR Catat Lonjakan Pendapatan Penjualan EV",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "PT VKTR Teknologi Mobilitas Tbk mencatat pertumbuhan penjualan kendaraan listrik sebesar 91 persen secara tahunan hingga September 2026, sementara pendapatan dari penjualan suku cadang tumbuh 41 persen.",
  "takeaway": "Angka pertumbuhan ini jadi indikator penting bagi investor dan pelaku industri otomotif untuk menilai arah pasar kendaraan listrik di dalam negeri.",
  "terbit": "2026-12-10T14:10:16+00:00"
 },
 {
  "id": "JtbrJg0nOFg",
  "title": "Bulog Sidak Pasar dan Gudang Jelang Nataru",
  "category": "BUMN",
  "program": "Kabar Petang",
  "summary": "Perum Bulog menggelar inspeksi mendadak di pasar dan gudang di seluruh Indonesia untuk memastikan stok pangan aman, harga terjangkau, dan distribusi lancar menjelang libur Natal dan Tahun Baru.",
  "takeaway": "Kesiapan stok dan harga pangan BUMN pangan menjadi indikator penting stabilitas ekonomi rumah tangga menjelang periode konsumsi tinggi akhir tahun.",
  "terbit": "2026-12-10T11:04:14+00:00"
 },
 {
  "id": "9AMH3Iea0FU",
  "title": "Indonesia Raih Komitmen Investasi US$285 Miliar dalam 3 Minggu",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto menyatakan Indonesia mengumpulkan komitmen investasi senilai US$285 miliar, setara sekitar Rp5.240 triliun, hanya dalam tiga pekan terakhir.",
  "takeaway": "Angka komitmen investasi sebesar ini menjadi indikator penting kepercayaan investor terhadap arah kebijakan ekonomi pemerintah saat ini.",
  "terbit": "2026-12-10T09:15:11+00:00"
 },
 {
  "id": "PA2Hf65Dm0w",
  "title": "Program Swasembada Pangan, Ratusan Petani Terima Pompa Air BBG",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Ratusan kelompok tani di Kabupaten Kuningan, Jawa Barat menerima pompa air berbahan bakar gas sebagai bagian konversi BBM ke BBG dalam program swasembada pangan.",
  "takeaway": "Konversi bahan bakar pada alat pertanian ini berpotensi menekan biaya produksi petani dan mendukung target swasembada pangan nasional.",
  "terbit": "2026-12-10T09:12:00+00:00"
 },
 {
  "id": "UWTgDamsnsE",
  "title": "BPH Migas Komitmen Jaga Ketahanan Energi Nasional",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "BPH Migas memperkuat sinergi dengan para pemangku kepentingan di sektor hilir minyak dan gas bumi untuk menjaga pasokan serta distribusi energi nasional.",
  "takeaway": "Kelancaran pasokan dan distribusi BBM serta gas menyangkut langsung stabilitas harga energi yang dirasakan dunia usaha dan masyarakat.",
  "terbit": "2026-12-10T09:03:47+00:00"
 },
 {
  "id": "HfN62Lu2DCE",
  "title": "Penghargaan Perempuan Berdaya 2026 Dorong Kemandirian Ekonomi",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Yayasan Indonesia Setara mendampingi lebih dari 1.000 perempuan melalui program inkubasi Perempuan Berdaya sepanjang 2026 untuk memperkuat kemandirian ekonomi mereka.",
  "takeaway": "Program pemberdayaan ekonomi perempuan seperti ini relevan sebagai indikator perluasan partisipasi perempuan dalam kegiatan usaha skala kecil.",
  "terbit": "2026-12-10T09:10:20+00:00"
 },
 {
  "id": "udUOTg1UjMc",
  "title": "GAPASDAP Gelar Musyawarah Nasional Ke-10",
  "category": "Industri",
  "program": "Kabar Pagi",
  "summary": "Gabungan Pengusaha Angkutan Sungai, Danau, dan Penyeberangan (GAPASDAP) menggelar Musyawarah Nasional ke-10 sebagai forum konsolidasi dan evaluasi organisasi para pelaku usaha penyeberangan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut tata kelola asosiasi pengusaha transportasi penyeberangan yang menjadi penunjang konektivitas dan distribusi barang antarwilayah.",
  "terbit": "2026-12-10T01:56:31+00:00"
 },
 {
  "id": "MP4rLB3gCwM",
  "title": "Nataru 2026, Liburan Semarak Ekonomi Bergerak",
  "category": "Makroekonomi",
  "program": "IBF tvOne",
  "summary": "Pemerintah mengalokasikan sekitar Rp883,37 miliar untuk stimulus tarif dan angkutan gratis selama libur Natal 2026 dan Tahun Baru 2027, dengan proyeksi 127,78 juta orang melakukan perjalanan.",
  "takeaway": "Stimulus transportasi Nataru berdampak langsung pada mobilitas masyarakat dan perputaran ekonomi musim liburan.",
  "terbit": "2026-12-09T16:08:57+00:00"
 },
 {
  "id": "DkbO2b6in1Q",
  "title": "ASITA Imbau Jangan Pilih Travel Hanya karena Harga Murah",
  "category": "Bisnis",
  "program": "IBF tvOne",
  "summary": "ASITA mengimbau masyarakat tidak memilih jasa travel hanya berdasarkan harga murah menjelang libur Nataru 2026, di tengah stimulus transportasi senilai Rp883,37 miliar dari pemerintah.",
  "takeaway": "Imbauan ini relevan bagi konsumen dan pelaku industri pariwisata yang menghadapi lonjakan permintaan jasa perjalanan saat Nataru.",
  "terbit": "2026-12-09T15:56:58+00:00"
 },
 {
  "id": "6X4jtNdt8YM",
  "title": "Respons BAKOM RI Soal Stimulus Ekonomi Jelang Libur Nataru",
  "category": "Makroekonomi",
  "program": "IBF tvOne",
  "summary": "BAKOM RI memberikan tanggapan terkait kebijakan stimulus ekonomi pemerintah berupa anggaran Rp883,37 miliar untuk tarif dan angkutan gratis menjelang libur Nataru 2026/2027.",
  "takeaway": "Tanggapan otoritas atas kebijakan ini penting untuk menilai efektivitas belanja negara dalam mendorong konsumsi masyarakat.",
  "terbit": "2026-12-09T15:47:48+00:00"
 },
 {
  "id": "Td_zd7xqs0Q",
  "title": "INDEF: Dibutuhkan Stimulus untuk Dunia Usaha",
  "category": "Makroekonomi",
  "program": "IBF",
  "summary": "INDEF menilai dunia usaha masih memerlukan stimulus tambahan di tengah alokasi anggaran Rp883,37 miliar untuk subsidi tarif dan angkutan gratis Nataru 2026/2027 yang diproyeksikan dipakai 127,78 juta pemudik.",
  "takeaway": "Masukan INDEF ini penting bagi pembaca yang ingin memahami arah kebijakan stimulus ekonomi pemerintah menjelang akhir tahun.",
  "terbit": "2026-12-09T15:26:20+00:00"
 },
 {
  "id": "606CNHPCSZE",
  "title": "Kadin: Perputaran Uang Nataru Capai Rp126 Triliun",
  "category": "Makroekonomi",
  "program": "IBF",
  "summary": "Kadin memperkirakan perputaran uang selama periode Natal dan Tahun Baru mencapai Rp126 triliun, sejalan dengan proyeksi 127,78 juta orang yang akan melakukan perjalanan pada libur Nataru 2026/2027.",
  "takeaway": "Angka perputaran uang ini jadi indikator penting bagi pembaca untuk melihat dampak musim liburan terhadap konsumsi domestik.",
  "terbit": "2026-12-09T15:17:06+00:00"
 },
 {
  "id": "JGtVjHTghrw",
  "title": "Peresmian Pabrik Baterai Listrik dan Smelter HPAL",
  "category": "Industri",
  "program": "Indonesia Terkini",
  "summary": "Presiden Prabowo Subianto meresmikan pabrik baterai kendaraan listrik di Karawang, sementara Bahlil Lahadalia menyebut proyek smelter HPAL ini memperkuat ekosistem industri baterai nasional.",
  "takeaway": "Proyek ini relevan bagi pembaca ekonomi karena menandai perluasan investasi hilirisasi nikel dan rantai pasok kendaraan listrik di Indonesia.",
  "terbit": "2026-12-09T14:58:27+00:00"
 },
 {
  "id": "yh3U5KqpKZY",
  "title": "Koperasi Desa Merah Putih, Harapan Baru Ekonomi Desa",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Koperasi Desa Merah Putih telah menyerap 39.000 tenaga kerja dengan total omzet lebih dari Rp403 miliar hingga awal Desember 2026, menjadi salah satu penggerak ekonomi di tingkat desa.",
  "takeaway": "Data penyerapan tenaga kerja dan omzet ini penting untuk melihat efektivitas program koperasi desa dalam menggerakkan ekonomi lokal.",
  "terbit": "2026-12-09T14:13:16+00:00"
 },
 {
  "id": "_pGm3hyg5lA",
  "title": "Kadin Buka Layanan Pengajuan Paspor Pekerja Migran",
  "category": "Ketenagakerjaan",
  "program": "Kabar Utama",
  "summary": "Kadin Indonesia menggandeng Kementerian Imigrasi mempercepat pengurusan paspor bagi calon pekerja migran ke Turki, dari 500 calon yang lulus wawancara, hampir 300 orang belum mengurus dokumen tersebut.",
  "takeaway": "Kemudahan administrasi ini berpengaruh pada kelancaran pengiriman tenaga kerja migran, salah satu sumber devisa dan penyerapan tenaga kerja Indonesia.",
  "terbit": "2026-12-09T14:11:09+00:00"
 },
 {
  "id": "8SYHO1H8BJs",
  "title": "Nataru 2026, Momentum Liburan dan Ekonomi Bergerak",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Pemerintah mengalokasikan sekitar Rp883,37 miliar untuk stimulus tarif dan angkutan gratis selama libur Natal 2026 dan Tahun Baru 2027, dengan proyeksi 127,78 juta orang melakukan perjalanan.",
  "takeaway": "Stimulus libur Nataru berdampak langsung pada mobilitas masyarakat serta perputaran ekonomi di sektor transportasi dan pariwisata.",
  "terbit": "2026-12-09T12:00:58+00:00"
 },
 {
  "id": "EF17pKoxI4s",
  "title": "Presiden Prabowo Resmikan Pabrik Baterai Kendaraan Listrik",
  "category": "Industri",
  "program": "AKIM",
  "summary": "Presiden Prabowo Subianto meresmikan pabrik baterai kendaraan listrik terintegrasi di Karawang, Jawa Barat, hasil kerja sama Indonesia dan China.",
  "takeaway": "Peresmian ini menandai langkah hilirisasi industri baterai dan investasi asing di sektor manufaktur kendaraan listrik nasional.",
  "terbit": "2026-12-09T11:39:31+00:00"
 },
 {
  "id": "nKfKxC-phaw",
  "title": "Presiden Prabowo Apresiasi Cepatnya Pembangunan Pabrik Baterai",
  "category": "Industri",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto memuji kecepatan pembangunan pabrik baterai kendaraan listrik terintegrasi di Karawang, Jawa Barat, yang diresmikan pada Rabu, 9 Desember 2026.",
  "takeaway": "Apresiasi pemerintah menegaskan dukungan kebijakan terhadap pengembangan industri baterai dan kendaraan listrik di dalam negeri.",
  "terbit": "2026-12-09T11:16:28+00:00"
 },
 {
  "id": "wLpB6ooUfW8",
  "title": "Presiden Prabowo Resmikan Pabrik Baterai Kendaraan Listrik",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto meresmikan pabrik baterai kendaraan listrik di Karawang, Jawa Barat, sekaligus melakukan groundbreaking smelter nikel yang mendukung ekosistem industri kendaraan listrik nasional.",
  "takeaway": "Proyek ini menandai kelanjutan investasi hilirisasi nikel dan pengembangan ekosistem kendaraan listrik di Indonesia.",
  "terbit": "2026-12-09T09:06:06+00:00"
 },
 {
  "id": "fj6PEHRJJy4",
  "title": "Pemerintah Pastikan Stok BBM dan Elpiji Aman Jelang Nataru",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah memastikan pasokan bahan bakar minyak dan elpiji mencukupi untuk memenuhi kebutuhan masyarakat selama periode Natal 2026 dan Tahun Baru.",
  "takeaway": "Kepastian stok energi menjelang Nataru berpengaruh langsung pada stabilitas harga dan daya beli masyarakat.",
  "terbit": "2026-12-09T09:02:35+00:00"
 },
 {
  "id": "4edjHSXgeXs",
  "title": "Airlangga: Tingkat Kemiskinan Turun 0,16 Poin per Maret 2026",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Menko Perekonomian Airlangga Hartarto melaporkan kepada Presiden Prabowo Subianto bahwa tingkat kemiskinan nasional turun 0,16 poin per Maret 2026, menandakan perbaikan kinerja ekonomi.",
  "takeaway": "Data kemiskinan terbaru menjadi indikator penting kinerja kebijakan ekonomi pemerintah menjelang akhir tahun.",
  "terbit": "2026-12-09T08:59:35+00:00"
 },
 {
  "id": "Wmt6zbw5yxo",
  "title": "Kadin Gelar Syukuran Usai UU Kadin Disahkan DPR",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Kadin Indonesia menggelar syukuran di Jakarta setelah DPR RI menyetujui RUU Kamar Dagang dan Industri menjadi undang-undang dalam Rapat Paripurna.",
  "takeaway": "Pengesahan UU Kadin berpotensi memperkuat landasan hukum organisasi pengusaha dalam mendukung aktivitas dunia usaha.",
  "terbit": "2026-12-09T08:55:23+00:00"
 },
 {
  "id": "th78rGDJUAw",
  "title": "Baznas dan BSI Luncurkan Fitur Pembayaran DAM Haji",
  "category": "Perbankan",
  "program": "Kabar Merah Putih",
  "summary": "Baznas RI berkolaborasi dengan Bank Syariah Indonesia menghadirkan fitur pembayaran kurban dan DAM haji pada aplikasi BYOND BSI.",
  "takeaway": "Kolaborasi ini menunjukkan perluasan layanan digital perbankan syariah untuk kebutuhan ibadah masyarakat.",
  "terbit": "2026-12-09T08:48:13+00:00"
 },
 {
  "id": "8hgkzphEc54",
  "title": "Presiden Prabowo Resmikan Pabrik Baterai Kendaraan Listrik",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto meresmikan pabrik ekosistem baterai kendaraan listrik terintegrasi ketiga di Indonesia yang berlokasi di Karawang, Jawa Barat.",
  "takeaway": "Peresmian ini menandai perluasan investasi industri kendaraan listrik nasional yang berdampak pada rantai pasok baterai dalam negeri.",
  "terbit": "2026-12-09T06:14:03+00:00"
 },
 {
  "id": "1qihzZNPodw",
  "title": "Presiden Prabowo Resmikan Pabrik Baterai EV di Karawang",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto dijadwalkan meresmikan pabrik ekosistem baterai kendaraan listrik terintegrasi di Kabupaten Karawang, Jawa Barat, sebagai bagian dari pengembangan industri kendaraan listrik nasional.",
  "takeaway": "Video ini memberi konteks jadwal dan lokasi peresmian pabrik yang menjadi tonggak pengembangan ekosistem baterai EV di Indonesia.",
  "terbit": "2026-12-09T05:36:30+00:00"
 },
 {
  "id": "Fa0ipSnnzIA",
  "title": "Peresmian Pabrik Baterai Kendaraan Listrik Dimulai",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Pabrik baterai kendaraan listrik diresmikan sebagai bagian dari pengembangan industri kendaraan listrik di Indonesia, menjadi salah satu langkah penguatan ekosistem EV dalam negeri.",
  "takeaway": "Peresmian ini relevan bagi pembaca yang mengikuti perkembangan investasi dan rantai pasok industri kendaraan listrik di Indonesia.",
  "terbit": "2026-12-09T05:26:22+00:00"
 },
 {
  "id": "RtyxkKSpL2Y",
  "title": "Penampakan Pabrik Baterai Kendaraan Listrik di Karawang",
  "category": "Industri",
  "program": "Kabar Siang",
  "summary": "Pabrik ekosistem baterai kendaraan listrik terintegrasi di Kabupaten Karawang, Jawa Barat, bersiap diresmikan oleh Presiden Prabowo Subianto pada Rabu, 9 Desember 2026.",
  "takeaway": "Gambaran fasilitas pabrik ini membantu pembaca memahami skala investasi industri baterai EV yang sedang dibangun di Karawang.",
  "terbit": "2026-12-09T04:40:44+00:00"
 },
 {
  "id": "swwZubDfitU",
  "title": "Penjualan Motor dan Mobil Meningkat, Presiden Prabowo: Rakyat Punya Uang",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menyoroti peningkatan penjualan motor dan mobil sebagai indikasi membaiknya daya beli masyarakat.",
  "takeaway": "Data penjualan kendaraan menjadi salah satu indikator yang dipantau untuk membaca kondisi konsumsi rumah tangga dan daya beli masyarakat.",
  "terbit": "2026-12-09T06:05:08+00:00"
 },
 {
  "id": "cufUsstu29E",
  "title": "Kasus Penyadapan Presiden Berdampak ke Ekonomi, Investor Lari?",
  "category": "Makroekonomi",
  "program": "AKIP tvOne",
  "summary": "Dugaan penyadapan terhadap Presiden Prabowo Subianto memunculkan kekhawatiran soal stabilitas politik dan berpotensi mengganggu iklim investasi di Indonesia.",
  "takeaway": "Relevan bagi pembaca ekonomi karena risiko politik semacam ini bisa memengaruhi sentimen investor dan arah pasar keuangan domestik.",
  "terbit": "2026-12-09T02:48:21+00:00"
 },
 {
  "id": "xSkuicYczy8",
  "title": "RUU Kadin Resmi Disahkan Jadi Undang-Undang",
  "category": "Bisnis",
  "program": "Kabar Utama",
  "summary": "DPR RI mengesahkan Rancangan Undang-Undang tentang Kamar Dagang dan Industri menjadi undang-undang pada 8 Desember 2026, menggantikan regulasi lama yang telah berusia 39 tahun.",
  "takeaway": "Pengesahan ini penting bagi pembaca ekonomi karena mengubah dasar hukum organisasi yang menaungi pelaku usaha di seluruh Indonesia.",
  "terbit": "2026-12-08T16:32:51+00:00"
 },
 {
  "id": "W60o_oGo_CQ",
  "title": "Presiden Prabowo Kumpulkan Kabinet Bahas Ekonomi Nasional",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto mengumpulkan sejumlah menteri dan pimpinan lembaga bidang ekonomi di Kompleks Istana Kepresidenan Jakarta, Selasa (8/12), untuk membahas langkah kebijakan ekonomi nasional.",
  "takeaway": "Pertemuan ini layak disimak pembaca ekonomi karena bisa menjadi sinyal arah kebijakan fiskal dan ekonomi pemerintah ke depan.",
  "terbit": "2026-12-08T11:09:26+00:00"
 },
 {
  "id": "4XPoOCru5Wk",
  "title": "DPR Sahkan RUU Kamar Dagang dan Industri",
  "category": "Industri",
  "program": "Kabar Petang",
  "summary": "DPR RI resmi mengesahkan Rancangan Undang-Undang Kamar Dagang dan Industri menjadi undang-undang dalam Rapat Paripurna ke-14 Masa Sidang II Tahun Sidang 2026-2027 di Kompleks Parlemen.",
  "takeaway": "Pengesahan UU Kadin ini penting bagi pelaku usaha karena menata ulang kelembagaan representasi dunia dagang dan industri nasional.",
  "terbit": "2026-12-08T10:39:37+00:00"
 },
 {
  "id": "taOtQ5m4dNg",
  "title": "Bapisus Kunjungi Koperasi Merah Putih di Boyolali",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Kepala Bapisus Aris Marsudiyanto mengunjungi Koperasi Desa Merah Putih di Boyolali dan mendorong manajer koperasi memperbaiki kinerja, di tengah lebih dari 30 ribu koperasi serupa yang kini beroperasi di berbagai daerah.",
  "takeaway": "Perkembangan ribuan koperasi desa ini penting bagi pembaca karena menyangkut penguatan ekonomi berbasis desa dan akses permodalan bagi pelaku usaha kecil.",
  "terbit": "2026-12-08T09:14:39+00:00"
 },
 {
  "id": "FqC6z6B2F90",
  "title": "Wamenperin Tinjau Produk UMKM Lokal di Kulon Progo",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Menteri UMKM Helvi Moraza meninjau produk pelaku UMKM di Pusat Layanan Usaha, Kulon Progo, Yogyakarta, dalam kunjungan kerja pada Juli 2026.",
  "takeaway": "Kunjungan ini relevan bagi pembaca karena menyoroti upaya pemerintah memperluas akses pasar dan daya saing produk UMKM di daerah.",
  "terbit": "2026-12-08T09:13:19+00:00"
 },
 {
  "id": "U9PhS-C-ysw",
  "title": "DPR Sahkan UU Kadin, Perluas Akses Pasar UMKM",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "DPR resmi mengesahkan Undang-Undang tentang Kamar Dagang dan Industri (Kadin) dalam Rapat Paripurna. Pengesahan ini diharapkan memperluas peluang usaha serta akses pasar bagi pelaku UMKM.",
  "takeaway": "Perubahan aturan kelembagaan Kadin ini layak disimak karena berpotensi mengubah tata kelola organisasi pengusaha sekaligus membuka ruang gerak baru bagi UMKM di pasar domestik.",
  "terbit": "2026-12-08T04:51:25+00:00"
 },
 {
  "id": "TY2DA7V1b-A",
  "title": "TicketHub Nusantara, Platform Wisata AI Karya Anak Bangsa, Diluncurkan",
  "category": "Teknologi",
  "program": "tvOneNews",
  "summary": "TicketHub Nusantara resmi melakukan soft launching di Grand City Surabaya pada 4 Desember 2026, memperkenalkan platform perjalanan digital berbasis kecerdasan buatan karya anak bangsa.",
  "takeaway": "Peluncuran ini relevan bagi pembaca yang mengikuti perkembangan industri teknologi dan bisnis pariwisata digital dalam negeri.",
  "terbit": "2026-12-07T18:23:46+00:00"
 },
 {
  "id": "b8fN8KCDPS0",
  "title": "Presiden Prabowo Resmikan Proyek Sampah Jadi Listrik di Palembang",
  "category": "Energi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto meresmikan proyek pengolahan sampah menjadi energi listrik (PSEL) berkapasitas 21 megawatt di Palembang.",
  "takeaway": "Proyek ini relevan bagi pembaca ekonomi karena menandai investasi infrastruktur energi baru berbasis pengolahan limbah perkotaan.",
  "terbit": "2026-12-07T09:10:15+00:00"
 },
 {
  "id": "o97Wb_W58wc",
  "title": "Presiden Prabowo: Sampah Jadi Masalah Nasional",
  "category": "Energi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menyebut pengelolaan sampah sebagai masalah nasional saat meresmikan proyek sampah menjadi energi listrik berkapasitas 21 megawatt di Palembang.",
  "takeaway": "Pernyataan ini menunjukkan arah kebijakan pemerintah mendorong investasi energi alternatif sebagai solusi masalah limbah perkotaan.",
  "terbit": "2026-12-07T08:59:18+00:00"
 },
 {
  "id": "E8EwHEWotUk",
  "title": "Presiden Prabowo Resmikan Pabrik Sampah Jadi Energi Listrik",
  "category": "Energi",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto meresmikan pabrik pengolahan sampah menjadi energi listrik saat kunjungan kerja ke Sumatra Selatan, Senin (7/12/2026).",
  "takeaway": "Proyek ini relevan bagi pembaca ekonomi karena menyangkut diversifikasi sumber energi dari limbah, yang berpotensi membuka peluang investasi di sektor energi terbarukan daerah.",
  "terbit": "2026-11-27T10:14:23+00:00"
 },
 {
  "id": "OttXfr8F7ZU",
  "title": "Blokade AS Bikin Iran Terancam Kehilangan Pendapatan Minyak",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Iran diperkirakan kehilangan seluruh pendapatan dari ekspor minyak pada akhir Desember 2026 akibat blokade laut yang diberlakukan Amerika Serikat.",
  "takeaway": "Hilangnya pendapatan minyak Iran berpotensi mengubah pasokan energi global dan ikut memengaruhi pergerakan harga minyak dunia.",
  "terbit": "2026-12-06T13:20:25+00:00"
 },
 {
  "id": "KkrA9ubdSEU",
  "title": "Pemprov Jateng Beri Modal dan Akses Pemasaran untuk UMKM",
  "category": "UMKM",
  "program": "AKAP",
  "summary": "Pemerintah Provinsi Jawa Tengah menyalurkan modal dan membuka akses pemasaran bagi kelompok usaha bersama melalui kolaborasi dengan dunia usaha.",
  "takeaway": "Relevan karena menunjukkan upaya pemerintah daerah mendorong pertumbuhan usaha mikro dan kecil lewat dukungan permodalan.",
  "terbit": "2026-12-05T08:59:34+00:00"
 },
 {
  "id": "W5UBzR2YwjY",
  "title": "Kadin Soroti Pentingnya Ekosistem Kendaraan Listrik",
  "category": "Industri",
  "program": "AKAP",
  "summary": "Ketua Umum Kadin Indonesia Anindya Novian Bakrie menekankan pentingnya kolaborasi investasi asing dan industri lokal untuk membangun ekosistem kendaraan listrik di Indonesia.",
  "takeaway": "Penting karena menyangkut arah kebijakan investasi dan daya saing industri otomotif listrik nasional.",
  "terbit": "2026-12-05T08:49:40+00:00"
 },
 {
  "id": "zAFyYtXLQBc",
  "title": "Mobil Terbang China Berpeluang Diproduksi di Indonesia",
  "category": "Industri",
  "program": "OneNews Update",
  "summary": "Teknologi mobil terbang asal China yang didemonstrasikan dalam ajang New Asia Forum 2026 di Bali disebut berpeluang diproduksi di Indonesia ke depan.",
  "takeaway": "Relevan bagi pembaca karena menyangkut peluang investasi dan pengembangan industri manufaktur kendaraan masa depan di dalam negeri.",
  "terbit": "2026-12-05T08:30:17+00:00"
 },
 {
  "id": "jI-ktEU4ydw",
  "title": "Negara Produsen Sawit Gelar Pertemuan Menteri ke-14 di Jakarta",
  "category": "Industri",
  "program": "Kabar Siang",
  "summary": "Council of Palm Oil Producing Countries menggelar pertemuan tingkat menteri ke-14 di Jakarta, membahas kerja sama negara produsen sawit termasuk Indonesia.",
  "takeaway": "Pertemuan ini penting bagi pembaca ekonomi karena menyangkut posisi tawar Indonesia sebagai salah satu produsen sawit terbesar dunia di pasar global.",
  "terbit": "2026-12-05T05:13:00+00:00"
 },
 {
  "id": "cWkK1rKEHUo",
  "title": "Kadin Indonesia Tandatangani Dua MoU Kemitraan Global",
  "category": "Bisnis",
  "program": "Kabar Siang",
  "summary": "Kadin Indonesia menandatangani dua MoU kemitraan internasional dalam rangkaian New Asia Forum 2026 di Bali untuk memperkuat hubungan ekonomi dan bisnis.",
  "takeaway": "Kerja sama ini mencerminkan upaya pelaku usaha Indonesia memperluas akses pasar dan investasi di tingkat global.",
  "terbit": "2026-12-05T05:12:09+00:00"
 },
 {
  "id": "NK0wR9rts_k",
  "title": "Presiden Prabowo Subianto Perintahkan Percepatan Proyek PSEL",
  "category": "Energi",
  "program": "Kabar Siang",
  "summary": "Presiden Prabowo Subianto meminta percepatan pembangunan proyek pengolahan sampah menjadi energi listrik untuk mengatasi penumpukan sampah di sejumlah daerah.",
  "takeaway": "Proyek PSEL relevan bagi pembaca ekonomi karena menyangkut investasi infrastruktur energi berbasis sampah di Indonesia.",
  "terbit": "2026-12-05T05:07:23+00:00"
 },
 {
  "id": "Jl5qd03ramU",
  "title": "Pemerintah Percepat Pengelolaan Sampah Jadi Listrik",
  "category": "Energi",
  "program": "Kabar Pagi",
  "summary": "Pemerintah mempercepat program pengolahan sampah menjadi energi listrik di sejumlah wilayah, sementara pakar menjelaskan alur teknologi di balik proses tersebut.",
  "takeaway": "Proyek sampah jadi listrik menyangkut investasi infrastruktur energi dan kebijakan pengelolaan limbah yang berdampak pada anggaran daerah.",
  "terbit": "2026-12-05T02:08:48+00:00"
 },
 {
  "id": "4jXMyxn9bHk",
  "title": "Kadin Indonesia Perluas Kemitraan Internasional",
  "category": "Bisnis",
  "program": "Kabar Pagi",
  "summary": "Kadin Indonesia menandatangani dua nota kesepahaman dengan mitra internasional dalam rangkaian New Asia Forum 2026 di Nusa Dua, Bali.",
  "takeaway": "Perluasan kemitraan Kadin menunjukkan upaya memperkuat posisi dunia usaha Indonesia di pasar global.",
  "terbit": "2026-12-05T01:51:50+00:00"
 },
 {
  "id": "nphWOA0-yvo",
  "title": "Presiden Prabowo Instruksikan Percepatan Proyek PSEL",
  "category": "Energi",
  "program": "Kabar Pagi",
  "summary": "Presiden Prabowo Subianto memimpin rapat terbatas di sela New Era Forum Bali untuk membahas percepatan proyek pembangkit sampah jadi listrik di berbagai wilayah.",
  "takeaway": "Akselerasi proyek PSEL berpotensi membuka peluang investasi infrastruktur energi berbasis limbah.",
  "terbit": "2026-12-05T01:34:53+00:00"
 },
 {
  "id": "APcQIBz2d0E",
  "title": "Indonesia Susul China Kelola Sampah Jadi Energi",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Pemerintah melalui Kementerian Koordinator Bidang Pangan mengembangkan teknologi pengolahan sampah menjadi energi untuk mengurangi penumpukan di tempat pembuangan akhir, mengikuti langkah yang telah diterapkan China.",
  "takeaway": "Teknologi pengolahan sampah jadi energi berpotensi membuka sumber energi baru sekaligus menekan biaya pengelolaan limbah perkotaan.",
  "terbit": "2026-12-04T11:01:21+00:00"
 },
 {
  "id": "Qlk-HSmX4D0",
  "title": "Potensi Panas Bumi RI Capai 23,2 Gigawatt, Dongkrak Ekonomi Rakyat",
  "category": "Energi",
  "program": "tvOneNews",
  "summary": "Indonesia memiliki potensi panas bumi sekitar 23.202,77 megawatt, namun kapasitas pembangkit listrik tenaga panas bumi yang terpasang baru sekitar 2.770 megawatt.",
  "takeaway": "Pemanfaatan panas bumi yang masih jauh dari potensinya menyimpan peluang investasi energi dan dampak ekonomi bagi masyarakat sekitar.",
  "terbit": "2026-12-04T10:59:05+00:00"
 },
 {
  "id": "IPNcxtJfmAw",
  "title": "Bos Nvidia Yakini Cip AI Diselundupkan ke China",
  "category": "Teknologi",
  "program": "OneNews Update",
  "summary": "CEO Nvidia Jensen Huang menyebut kemungkinan cip kecerdasan buatan buatan perusahaannya diselundupkan ke China, meski menegaskan Nvidia tidak terlibat langsung dalam praktik tersebut.",
  "takeaway": "Isu ini menyangkut rantai pasok industri semikonduktor global dan ketegangan dagang teknologi antara Amerika Serikat dan China.",
  "terbit": "2026-12-04T09:30:18+00:00"
 },
 {
  "id": "VpmbbYiYQvA",
  "title": "Mentan Amran Uji Metode PM-AAS untuk Genjot Produksi Padi",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Pertanian Andi Amran Sulaiman mendorong penerapan metode Pertanian Modern Advanced Agriculture System untuk melipatgandakan produktivitas padi hingga 10-13 ton per hektare.",
  "takeaway": "Peningkatan produktivitas padi berpotensi memperkuat ketahanan pangan dan menekan ketergantungan pada impor beras.",
  "terbit": "2026-12-04T09:19:29+00:00"
 },
 {
  "id": "ukXtak4g2u8",
  "title": "Tarif Transjakarta Naik Mulai Januari 2027",
  "category": "Bisnis",
  "program": "AKIS tvOne",
  "summary": "Pemprov DKI Jakarta akan menaikkan tarif Transjakarta mulai 1 Januari 2027. Gubernur Pramono Anung memastikan 21 golongan penumpang, termasuk pencari kerja, tetap mendapat layanan gratis.",
  "takeaway": "Kenaikan tarif transportasi publik ini relevan bagi pembaca karena langsung memengaruhi biaya hidup warga dan arah kebijakan subsidi anggaran daerah.",
  "terbit": "2026-12-04T07:21:44+00:00"
 },
 {
  "id": "ccoIiCx1CXc",
  "title": "Sektor Industri Menyumbang 35-40 Persen PDB Nasional",
  "category": "Industri",
  "program": "Kabar Siang",
  "summary": "Sektor industri tercatat menyumbang 35 sampai 40 persen dari produk domestik bruto nasional, dengan industri obat dan makanan diperkirakan berkontribusi sekitar Rp10 ribu triliun per tahun terhadap perekonomian.",
  "takeaway": "Data kontribusi sektor industri terhadap PDB ini penting bagi pembaca untuk memahami peran manufaktur sebagai penopang utama pertumbuhan ekonomi nasional.",
  "terbit": "2026-12-04T05:59:33+00:00"
 },
 {
  "id": "bv8iW-mT0lM",
  "title": "PSEL Bantargebang Olah Sampah Jadi Listrik 40 Megawatt",
  "category": "Energi",
  "program": "Garis Batas",
  "summary": "Proyek pengolahan sampah menjadi energi listrik di Bantargebang, Bekasi, ditargetkan mengolah 2.000 ton sampah per hari dan menghasilkan listrik hingga 40 megawatt dengan nilai investasi sekitar Rp3 triliun.",
  "takeaway": "Proyek ini layak diikuti sebagai contoh investasi energi berskala besar yang sekaligus menjawab masalah pengelolaan sampah di kawasan perkotaan.",
  "terbit": "2026-12-04T05:53:34+00:00"
 },
 {
  "id": "Uq0HGL3LRKE",
  "title": "Harga Kedelai Melonjak, Perajin Tahu Kulon Progo Tertekan",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Kenaikan tajam harga kedelai sebagai bahan baku utama membuat usaha tahu skala kecil di Kulon Progo mengalami tekanan biaya produksi yang cukup berat.",
  "takeaway": "Lonjakan harga komoditas kedelai penting diikuti karena berdampak langsung pada kelangsungan usaha mikro dan kecil berbasis pangan.",
  "terbit": "2026-12-04T05:52:06+00:00"
 },
 {
  "id": "pmyvPAlO_9g",
  "title": "Kadin DKI Jakarta Beri Penghargaan ke 30 Perusahaan",
  "category": "Bisnis",
  "program": "Kabar Pagi",
  "summary": "Kadin DKI Jakarta memberikan penghargaan kepada sekitar 30 perusahaan yang lolos seleksi Kadin DKI Jakarta Award 2026 atas kinerja yang produktif dan berdampak.",
  "takeaway": "Ajang ini memberi gambaran pelaku usaha di Jakarta yang dinilai berkinerja baik, relevan bagi pembaca yang mengikuti dinamika dunia bisnis ibu kota.",
  "terbit": "2026-12-04T01:32:10+00:00"
 },
 {
  "id": "STPbvers8-Q",
  "title": "Perang AS-Iran Guncang Ekonomi Global, Dua Negara Jatuh ke Resesi",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Konflik militer Amerika Serikat dan Iran disebut memicu guncangan ekonomi global, dengan setidaknya dua negara yang kini jatuh ke jurang resesi menjelang akhir 2026.",
  "takeaway": "Penting dipantau karena menggambarkan bagaimana rambatan konflik geopolitik bisa menyeret stabilitas ekonomi dunia menjelang 2027.",
  "terbit": "2026-12-03T15:00:40+00:00"
 },
 {
  "id": "z8iz0hX4CMI",
  "title": "Danantara Targetkan Investasi US$194 Miliar lewat New Asia Forum",
  "category": "BUMN",
  "program": "Kabar Utama",
  "summary": "Danantara Indonesia menyatakan ajang New Asia Forum membahas rencana investasi dengan nilai total mencapai US$194 miliar.",
  "takeaway": "Angka investasi sebesar ini layak dicermati karena berpotensi memengaruhi arus modal asing dan arah pembangunan ekonomi nasional.",
  "terbit": "2026-12-03T14:20:51+00:00"
 },
 {
  "id": "SMl4pjgyETI",
  "title": "Presiden Prabowo Bangun Giant Sea Wall Senilai Rp1.843 Triliun",
  "category": "Industri",
  "program": "OneNews Update",
  "summary": "Presiden Prabowo Subianto mengungkapkan pemerintah sedang mematangkan rencana proyek tanggul laut raksasa atau giant sea wall di pantai utara dengan nilai investasi mencapai Rp1.843 triliun.",
  "takeaway": "Proyek infrastruktur senilai triliunan rupiah ini penting diikuti karena berpotensi mendorong investasi dan pertumbuhan ekonomi kawasan pesisir.",
  "terbit": "2026-12-03T14:15:09+00:00"
 },
 {
  "id": "Ez3u4d7FcgI",
  "title": "Harga Pangan Iran Melonjak Lebih dari 100 Persen",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Harga pangan di Iran naik lebih dari 100 persen dan membebani kehidupan masyarakat hingga memicu ancaman kekurangan gizi, seiring melemahnya nilai tukar rial dan inflasi yang terus meningkat.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menunjukkan bagaimana depresiasi mata uang dan inflasi tinggi bisa berdampak langsung pada ketahanan pangan sebuah negara.",
  "terbit": "2026-12-03T12:00:04+00:00"
 },
 {
  "id": "1LlOyuhNbyo",
  "title": "Platform Ojek Online Lokal Tanpa Potongan Komisi Per-Perjalanan",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Sebuah platform ojek online lokal disebut tidak mengenakan potongan komisi per perjalanan kepada pengemudi, berbeda dari model bisnis platform ride-hailing pada umumnya.",
  "takeaway": "Isu potongan komisi menjadi perhatian dalam ekonomi digital karena menyangkut langsung pendapatan dan kesejahteraan pengemudi ojek online.",
  "terbit": "2026-12-03T09:11:30+00:00"
 },
 {
  "id": "OR_KpgXomlk",
  "title": "Sandiaga Uno Jadi Pembicara di Event 1T Summit",
  "category": "Global",
  "program": "Kabar Merah Putih",
  "summary": "Sandiaga Uno menjadi pembicara di 1T Summit 2026 bertema The New Race for Global Capital in Southeast Asia di Ho Chi Minh City, Vietnam, pada 3 Desember 2026.",
  "takeaway": "Forum ini relevan bagi pembaca ekonomi karena membahas persaingan menarik aliran modal global ke kawasan Asia Tenggara.",
  "terbit": "2026-12-03T09:09:46+00:00"
 },
 {
  "id": "oYpknhCj2TQ",
  "title": "Presiden Prabowo Bidik Investasi US$30 Miliar di New Asia Forum",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menegaskan tekad Indonesia menjadi negara mandiri dengan membidik komitmen investasi hingga US$30 miliar dalam ajang New Asia Forum 2026 di Bali.",
  "takeaway": "Target investasi sebesar ini layak disimak karena menyangkut arah kebijakan dan daya tarik investasi asing ke Indonesia.",
  "terbit": "2026-12-03T04:52:07+00:00"
 },
 {
  "id": "hpjKXJt0who",
  "title": "Presiden Prabowo Paparkan Progres Koperasi Merah Putih",
  "category": "UMKM",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto memaparkan perkembangan program Koperasi Desa Merah Putih di New Asia Forum 2026, dengan target 25 ribu koperasi beroperasi pada akhir tahun ini.",
  "takeaway": "Target jumlah koperasi desa ini menjadi indikator perkembangan ekonomi berbasis UMKM di tingkat desa.",
  "terbit": "2026-12-03T04:36:25+00:00"
 },
 {
  "id": "pbs4WJrtwps",
  "title": "Presiden Prabowo: Danantara Catat Profit dalam Satu Tahun",
  "category": "BUMN",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menyebut sejumlah BUMN di bawah Danantara mengalami kenaikan laba hingga ratusan persen, termasuk perusahaan tambang timah.",
  "takeaway": "Kinerja Danantara penting diikuti karena menyangkut pengelolaan aset negara dan profitabilitas BUMN.",
  "terbit": "2026-12-03T04:30:30+00:00"
 },
 {
  "id": "J6iM0Xtm4Ho",
  "title": "Presiden Prabowo Bahas MBG dan Penghapusan Regulasi Petani",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto memaparkan perjalanan program makan bergizi gratis serta rencana menghapus regulasi yang menghambat petani di hadapan investor dalam New Asia Forum 2026.",
  "takeaway": "Rencana deregulasi bagi petani berpotensi berdampak langsung pada rantai pasok dan biaya produksi pangan.",
  "terbit": "2026-12-03T03:54:15+00:00"
 },
 {
  "id": "_swa6yjYIe4",
  "title": "Presiden Prabowo Hadiri New Asia Forum 2026 di Bali",
  "category": "Global",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto menghadiri dan meresmikan New Asia Forum 2026 di Nusa Dua, Bali, forum investasi global yang mempertemukan pemimpin negara dan investor.",
  "takeaway": "Forum ini relevan bagi pembaca ekonomi karena dapat memengaruhi arah investasi asing dan kerja sama ekonomi Indonesia dengan mitra global.",
  "terbit": "2026-11-27T10:10:46+00:00"
 },
 {
  "id": "Q9lN_1OIaWI",
  "title": "BPJS Kesehatan Defisit Rp2 Triliun, PDIP Soroti Program JKN",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "PDIP menyoroti defisit Rp2 triliun yang dialami BPJS Kesehatan dan mendesak perbaikan sistem pendataan desil kesejahteraan agar hak warga atas layanan kesehatan tidak hilang.",
  "takeaway": "Defisit BPJS Kesehatan menyangkut keberlanjutan pembiayaan program jaminan kesehatan nasional yang berdampak pada anggaran negara.",
  "terbit": "2026-12-03T00:52:07+00:00"
 },
 {
  "id": "q_E9ZfDrV_A",
  "title": "INDEF: Pencabutan Subsidi BBM Bisa Tingkatkan Kemiskinan",
  "category": "Energi",
  "program": "tvOneNews",
  "summary": "Kepala Pusat Energi dan Pangan INDEF menilai usulan OECD mencabut subsidi BBM sejak 2027 berisiko menambah kemiskinan jika bantuan tunai pengganti tidak tepat sasaran.",
  "takeaway": "Relevan karena menyoroti dampak sosial dari rencana reformasi subsidi energi yang diusulkan OECD.",
  "terbit": "2026-12-02T16:26:54+00:00"
 },
 {
  "id": "49jXDoAu4TQ",
  "title": "Sampai Kapan Subsidi BBM Bisa Bertahan?",
  "category": "Energi",
  "program": "Indonesia Business Forum",
  "summary": "Diskusi Indonesia Business Forum membahas usulan OECD agar subsidi BBM dikurangi bertahap mulai 2027 dan dialihkan ke bantuan tunai yang lebih tepat sasaran.",
  "takeaway": "Memberi gambaran arah kebijakan subsidi energi yang berdampak langsung pada APBN dan daya beli masyarakat.",
  "terbit": "2026-12-02T15:52:02+00:00"
 },
 {
  "id": "jODZfxbS9cU",
  "title": "INDEF: Jangan Bermain-main dengan Harga BBM Subsidi",
  "category": "Energi",
  "program": "Indonesia Business Forum",
  "summary": "Kepala Pusat Energi dan Pangan INDEF mengingatkan pemerintah agar tidak gegabah mengubah harga BBM subsidi, menyusul usulan OECD memangkas subsidi secara bertahap sejak 2027.",
  "takeaway": "Menyajikan pandangan ekonom soal risiko kebijakan harga energi bersubsidi bagi stabilitas ekonomi.",
  "terbit": "2026-12-02T15:35:40+00:00"
 },
 {
  "id": "T_E2ZumUeaQ",
  "title": "Pengamat: Subsidi Energi Jangan Jadi Beban, Tapi Penghormatan",
  "category": "Energi",
  "program": "Indonesia Business Forum",
  "summary": "Pengamat ketahanan energi menilai subsidi BBM semestinya dipandang sebagai bentuk penghormatan negara kepada rakyat, bukan sekadar beban anggaran, di tengah usulan pengurangan subsidi oleh OECD.",
  "takeaway": "Menambah perspektif soal filosofi kebijakan subsidi energi di tengah tekanan efisiensi anggaran.",
  "terbit": "2026-12-02T15:25:10+00:00"
 },
 {
  "id": "qvbKRJXKPFo",
  "title": "Jika Beban Subsidi BBM Tembus Rp500 Triliun, APBN Kuat?",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Indonesia Business Forum mengulas kemampuan APBN menanggung beban subsidi BBM jika angkanya menembus Rp500 triliun, menyusul usulan OECD memangkas subsidi bertahap mulai 2027.",
  "takeaway": "Menyoroti tekanan fiskal dari subsidi energi yang berpotensi membengkak dan memengaruhi kesehatan APBN.",
  "terbit": "2026-12-02T15:12:49+00:00"
 },
 {
  "id": "27VoHd2HTc8",
  "title": "Anggota DEN RI Soroti Beban Subsidi BBM Lebih dari Rp500 Triliun",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Anggota Dewan Ekonomi Nasional menyoroti beban subsidi BBM yang berpotensi melebihi Rp500 triliun. OECD mengusulkan pengurangan subsidi BBM secara bertahap mulai 2027 dan mengalihkannya ke bantuan langsung.",
  "takeaway": "Beban subsidi energi langsung memengaruhi postur APBN dan arah kebijakan fiskal, sehingga relevan bagi pembaca yang mengikuti isu ekonomi makro.",
  "terbit": "2026-12-02T15:01:14+00:00"
 },
 {
  "id": "qcWgi0ZaUYI",
  "title": "Ekonomi Iran Anjlok, Riyal Tembus 3 Juta per Dolar AS",
  "category": "Global",
  "program": "Onenews Update",
  "summary": "Nilai tukar riyal Iran terus merosot hingga menembus level 3 juta riyal per dolar AS, mencerminkan tekanan ekonomi yang makin berat bagi negara tersebut.",
  "takeaway": "Pelemahan ekstrem mata uang Iran jadi indikator risiko ekonomi yang relevan bagi pembaca yang mengamati dinamika pasar global.",
  "terbit": "2026-12-02T12:00:36+00:00"
 },
 {
  "id": "kFHq_-MeorM",
  "title": "Sampai Kapan Subsidi BBM Bisa Bertahan?",
  "category": "Energi",
  "program": "Indonesia Business Forum",
  "summary": "OECD mengusulkan agar Indonesia mengurangi subsidi BBM secara bertahap mulai 2027 dan mengalihkannya ke bantuan tunai yang lebih tepat sasaran.",
  "takeaway": "Arah kebijakan subsidi BBM penting diikuti karena berdampak langsung pada anggaran negara dan daya beli masyarakat.",
  "terbit": "2026-12-02T11:50:05+00:00"
 },
 {
  "id": "-XekwMmQ9v8",
  "title": "Pandu Sjahrir Mundur dari Danantara Indonesia",
  "category": "BUMN",
  "program": "AKIS",
  "summary": "Danantara Indonesia mengumumkan pengunduran diri Pandu Sjahrir dari jabatan Chief Investment Officer BPI Danantara, efektif per 30 November 2026, dengan alasan ingin fokus kepada keluarga.",
  "takeaway": "Pergantian pucuk pimpinan investasi di BPI Danantara relevan bagi pembaca ekonomi karena menyangkut arah pengelolaan kekayaan investasi negara ke depan.",
  "terbit": "2026-12-02T06:28:05+00:00"
 },
 {
  "id": "1eekMMSvVrQ",
  "title": "Presiden Prabowo Hadiri Panen Raya Bawang Putih di Lombok",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menghadiri panen raya 1.935 ton bawang putih di Desa Sembalun Bumbung, Lombok Timur, sebagai bagian dari program swasembada pangan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut target swasembada bawang putih yang berpotensi menekan impor dan menstabilkan harga komoditas pangan.",
  "terbit": "2026-12-02T04:35:20+00:00"
 },
 {
  "id": "o_um0e3KjyQ",
  "title": "Polri Jadi Penggerak Swasembada Bawang Putih, Target 4.093 Ton",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Kapolri Jenderal Pol. Suyudi Ario Seto memaparkan capaian budi daya bawang putih dengan target produksi 4.093 ton di hadapan Presiden Prabowo Subianto saat panen raya di Sembalun, Lombok Timur.",
  "takeaway": "Keterlibatan institusi negara dalam program swasembada bawang putih menunjukkan upaya pemerintah menekan ketergantungan impor komoditas pangan.",
  "terbit": "2026-12-02T04:09:38+00:00"
 },
 {
  "id": "9hldR-yhAno",
  "title": "Presiden Prabowo Hadiri Panen Raya Bawang Putih di Lombok",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto mengunjungi Desa Sembalun Bumbung, Lombok Timur, untuk menghadiri panen raya bawang putih bersama petani sebagai bagian dari program swasembada pangan.",
  "takeaway": "Panen raya ini menjadi indikator kemajuan target swasembada pangan yang berpotensi mengurangi beban impor nasional.",
  "terbit": "2026-12-02T03:38:14+00:00"
 },
 {
  "id": "bIYDuXMGKwE",
  "title": "Pandu Sjahrir Mundur dari Jabatan CIO Danantara",
  "category": "BUMN",
  "program": "Kabar Pagi",
  "summary": "Pandu Sjahrir resmi mengundurkan diri dari jabatan Chief Investment Officer Danantara Indonesia efektif 30 November 2026 setelah hampir dua tahun menjabat.",
  "takeaway": "Pergantian pucuk pimpinan investasi di Danantara relevan bagi pembaca ekonomi karena menyangkut arah pengelolaan dana investasi negara ke depan.",
  "terbit": "2026-12-02T01:14:35+00:00"
 },
 {
  "id": "vrc8hYQybhM",
  "title": "Prancis Resmi Masuk Resesi, Ekonomi Terkontraksi Dua Kuartal",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Prancis resmi memasuki resesi teknikal setelah ekonominya menyusut dua kuartal berturut-turut, di tengah tekanan utang dan defisit anggaran yang makin membengkak.",
  "takeaway": "Perlambatan ekonomi Prancis penting dipantau karena mencerminkan risiko perlambatan yang lebih luas di kawasan Eropa, mitra dagang penting Indonesia.",
  "terbit": "2026-12-01T13:56:09+00:00"
 },
 {
  "id": "px9JAeE9L_8",
  "title": "Pandu Sjahrir Mundur dari Danantara, Airlangga Beri Penjelasan",
  "category": "BUMN",
  "program": "Kabar Merah Putih",
  "summary": "Pandu Sjahrir resmi mengundurkan diri sebagai Chief Investment Officer BPI Danantara efektif 30 November 2026 dengan alasan ingin fokus pada keluarga. Menteri Airlangga Hartarto memberikan tanggapan atas keputusan tersebut.",
  "takeaway": "Pergantian pucuk pimpinan investasi di BPI Danantara relevan bagi pembaca ekonomi karena menyangkut arah pengelolaan dana investasi negara.",
  "terbit": "2026-12-01T08:26:00+00:00"
 },
 {
  "id": "52vwMhUQMo4",
  "title": "Pandu Sjahrir Mundur dari Danantara",
  "category": "BUMN",
  "program": "Breaking News",
  "summary": "Pandu Sjahrir mengundurkan diri dari jabatan Chief Investment Officer dan CEO PT Danantara Investment Management efektif 30 November 2026 untuk fokus pada keluarga.",
  "takeaway": "Perubahan kepemimpinan di lembaga investasi negara ini berpotensi memengaruhi kelangsungan strategi investasi BPI Danantara ke depan.",
  "terbit": "2026-12-01T08:10:52+00:00"
 },
 {
  "id": "IZrkgQxZy_g",
  "title": "Kemandirian Alat Kesehatan Nasional Lewat Kolaborasi Strategis",
  "category": "Industri",
  "program": "Inspirasi Sehat",
  "summary": "PT Endo Medical menjalin kolaborasi strategis untuk mendorong kemandirian industri alat kesehatan nasional, demi mendukung peningkatan kualitas layanan kesehatan di Indonesia.",
  "takeaway": "Topik ini relevan bagi pembaca ekonomi karena menyangkut penguatan industri alat kesehatan dalam negeri dan upaya mengurangi ketergantungan pada produk impor.",
  "terbit": "2026-12-01T04:33:17+00:00"
 },
 {
  "id": "HCBbrLGhV8s",
  "title": "Pemprov Jakarta Dorong Sinergi Perusahaan dan RS Tekan Kecelakaan Kerja",
  "category": "Ketenagakerjaan",
  "program": "Kabar Pagi",
  "summary": "Pemprov DKI Jakarta mendorong sinergi antara BUMN, BUMD, dan perusahaan swasta dengan rumah sakit serta puskesmas untuk menekan angka kecelakaan kerja di wilayah Jakarta.",
  "takeaway": "Relevan bagi pelaku usaha karena menyangkut biaya kesehatan pekerja dan upaya menjaga produktivitas tenaga kerja.",
  "terbit": "2026-12-01T01:45:23+00:00"
 },
 {
  "id": "m3Pp0HJ9ii8",
  "title": "Kaleidoskop 2026: Uang Rakyat dalam Sorotan Parlemen",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Sepanjang 2026, DPR RI memperkuat fungsi anggaran dan pengawasan terhadap pelaksanaan APBN 2026 sesuai UU Nomor 17 Tahun 2025.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti pengawasan pelaksanaan APBN, instrumen utama kebijakan fiskal pemerintah.",
  "terbit": "2026-11-30T16:26:15+00:00"
 },
 {
  "id": "nSh_ywO2hw0",
  "title": "Token Kripto Keluarga Presiden Trump Anjlok Tajam",
  "category": "Pasar Modal",
  "program": "OneNews Update",
  "summary": "Token kripto milik keluarga Presiden Amerika Serikat Donald Trump anjlok lebih dari 50 persen dalam waktu singkat, memicu kekhawatiran investor atas potensi kerugian besar.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menunjukkan volatilitas tinggi di pasar aset kripto yang terhubung dengan tokoh politik berpengaruh.",
  "terbit": "2026-11-30T16:06:18+00:00"
 },
 {
  "id": "_M7bF59QeDQ",
  "title": "Kaleidoskop 2026: Pengawasan DPR atas Uang Rakyat dan APBN",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Sepanjang 2026, fungsi anggaran dan pengawasan DPR RI berfokus pada pengawalan pelaksanaan APBN 2026 serta penggunaan uang negara.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut pengawasan anggaran negara yang berdampak pada kebijakan fiskal dan belanja publik.",
  "terbit": "2026-11-30T14:49:28+00:00"
 },
 {
  "id": "uy5sMmaxx5A",
  "title": "BP Batam Groundbreaking Proyek SWRO Kabil Rp600 Miliar",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "BP Batam bersama Citramas Group memulai pembangunan fasilitas Sea Water Reverse Osmosis di Kabil senilai Rp600 miliar untuk menopang pasokan air bagi kawasan industri dan data center di Batam.",
  "takeaway": "Proyek ini relevan bagi pembaca karena menunjukkan arah investasi infrastruktur yang menopang pertumbuhan industri data center di Batam.",
  "terbit": "2026-11-30T09:31:26+00:00"
 },
 {
  "id": "YBbQuAIs-WI",
  "title": "YIA Gelar Pertemuan dengan 33 Maskapai Asing demi Konektivitas Global",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Bandara Internasional Yogyakarta menggelar pertemuan dengan 33 perwakilan maskapai asing pada 25-27 November 2026 untuk memperluas konektivitas penerbangan internasional.",
  "takeaway": "Pertemuan ini penting bagi pembaca karena berpotensi membuka rute penerbangan baru yang mendorong sektor pariwisata dan bisnis penerbangan di Yogyakarta.",
  "terbit": "2026-11-30T09:27:03+00:00"
 },
 {
  "id": "gnQyxK2QB-o",
  "title": "Presiden Prabowo Minta Konglomerat Bawa Pulang Kekayaan ke RI",
  "category": "Bisnis",
  "program": "AKIS tvOne",
  "summary": "Presiden Prabowo Subianto meminta para pemilik korporasi dan konglomerat membawa pulang kekayaan mereka dari luar negeri serta ikut membangun perekonomian dalam negeri.",
  "takeaway": "Seruan repatriasi kekayaan dan investasi domestik ini penting bagi pembaca ekonomi karena menyangkut arah kebijakan terhadap pelaku usaha besar dan aliran modal nasional.",
  "terbit": "2026-11-30T07:35:32+00:00"
 },
 {
  "id": "kjEOdGtoVKs",
  "title": "Batam: Pusat Investasi Indonesia, Simpul Ekonomi Sumatera",
  "category": "Bisnis",
  "program": "Inspirasi Pagi",
  "summary": "Batam disebut berperan strategis sebagai gerbang investasi berorientasi global sekaligus simpul rantai pasok dan ekonomi utama di koridor barat Indonesia, yakni Sumatera.",
  "takeaway": "Relevan bagi pembaca ekonomi karena mengangkat posisi Batam sebagai simpul investasi dan rantai pasok di kawasan Sumatera.",
  "terbit": "2026-11-30T03:40:39+00:00"
 },
 {
  "id": "IpWMGo4z3e8",
  "title": "Presiden Prabowo Ungkap Dugaan Kebocoran Rp15.000 Triliun",
  "category": "Makroekonomi",
  "program": "Kabar Khusus",
  "summary": "Presiden Prabowo Subianto mengkritik keras penyimpangan sistem ekonomi dan politik Indonesia, termasuk dugaan kebocoran anggaran negara yang disebut mencapai Rp15.000 triliun selama 34 tahun terakhir.",
  "takeaway": "Klaim kebocoran anggaran dalam jumlah sebesar ini relevan bagi pembaca ekonomi karena menyangkut skala persoalan tata kelola fiskal negara, meski angka tersebut masih perlu ditelusuri sumber dan dasar hitungannya.",
  "terbit": "2026-11-29T17:14:42+00:00"
 },
 {
  "id": "-zjywxvG_z4",
  "title": "PT Bhineka Usada Raya Perluas Distribusi Obat ke 38 Provinsi",
  "category": "Industri",
  "program": "Inspirasi Pagi",
  "summary": "PT Bhineka Usada Raya mengembangkan produk farmasi, termasuk obat antimalaria, dan memperluas jaringan distribusinya ke hampir 38 provinsi di Indonesia setiap tahun.",
  "takeaway": "Menggambarkan dinamika industri farmasi dalam negeri dan upaya perluasan rantai distribusi obat yang berdampak pada akses kesehatan masyarakat.",
  "terbit": "2026-11-29T01:57:38+00:00"
 },
 {
  "id": "ezWMNA2SFaw",
  "title": "Elon Musk Bagi-Bagi Saham SpaceX ke Anak-Anak di AS",
  "category": "Pasar Modal",
  "program": "OneNews Update",
  "summary": "Elon Musk menjanjikan setiap anak di Amerika Serikat akan menerima dua lembar saham SpaceX. Pengumuman itu disampaikan lewat platform X pada Rabu, seperti dilaporkan Reuters.",
  "takeaway": "Rencana pembagian saham oleh pendiri perusahaan swasta sebesar SpaceX relevan bagi pembaca ekonomi karena menyangkut struktur kepemilikan dan valuasi perusahaan tersebut.",
  "terbit": "2026-11-28T11:30:33+00:00"
 },
 {
  "id": "3VEkJbT_kY0",
  "title": "Menteri Pertanian Tinjau Panen Beras Basmati di Bekasi",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Menteri Pertanian Andi Amran Sulaiman meninjau langsung panen komoditas beras basmati di Kabupaten Bekasi, Jawa Barat, sebagai bagian dari pemantauan produksi pangan dalam negeri.",
  "takeaway": "Panen komoditas pangan seperti beras berkaitan erat dengan ketahanan pangan dan stabilitas harga yang relevan bagi pembaca ekonomi.",
  "terbit": "2026-11-28T08:23:28+00:00"
 },
 {
  "id": "niyloO50EX8",
  "title": "Pengiriman Server Nvidia ke Indonesia Tertahan",
  "category": "Teknologi",
  "program": "OneNews Update",
  "summary": "Pengiriman server bertenaga chip Nvidia ke Indonesia dilaporkan tertahan setelah Nvidia meminta mitra manufakturnya menghentikan sementara distribusi ke sejumlah negara Asia.",
  "takeaway": "Hambatan distribusi chip Nvidia berpotensi memengaruhi rencana investasi teknologi dan pembangunan infrastruktur digital di Indonesia.",
  "terbit": "2026-11-28T07:00:03+00:00"
 },
 {
  "id": "MOnlTCXe47c",
  "title": "Presiden Prabowo Subianto Hadiri Pertemuan Tahunan BI",
  "category": "Moneter",
  "program": "Kabar Pagi",
  "summary": "Presiden Prabowo Subianto menghadiri Pertemuan Tahunan Bank Indonesia di kompleks Kantor Pusat BI, forum yang biasa menjadi acuan arah kebijakan moneter dan proyeksi ekonomi ke depan.",
  "takeaway": "Kehadiran Presiden Prabowo Subianto di PTBI relevan bagi pembaca yang ingin membaca sinyal kebijakan moneter dan ekonomi makro tahun mendatang.",
  "terbit": "2026-11-28T01:38:21+00:00"
 },
 {
  "id": "c5CGQcf6PxY",
  "title": "Kadin Perkuat Digitalisasi UMKM di Jakarta Timur",
  "category": "UMKM",
  "program": "Kabar Pagi",
  "summary": "Kadin Indonesia Jakarta Timur memperkuat digitalisasi UMKM agar pelaku usaha lebih mudah memperkenalkan produknya kepada masyarakat.",
  "takeaway": "Upaya digitalisasi UMKM ini penting diikuti karena berkaitan langsung dengan daya saing usaha kecil di era ekonomi digital.",
  "terbit": "2026-11-28T01:27:13+00:00"
 },
 {
  "id": "XhxUgzEwn3c",
  "title": "AS-China Tegang soal Rencana Tarif Impor Baru Trump",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Pemerintah China menilai rencana Amerika Serikat mengenakan tarif tambahan terhadap sejumlah mitra dagang tidak akan menguntungkan pihak mana pun.",
  "takeaway": "Eskalasi tarif AS-China berpotensi mengganggu arus perdagangan global yang juga berdampak pada ekspor Indonesia.",
  "terbit": "2026-11-27T21:30:09+00:00"
 },
 {
  "id": "lycd2fYOBJA",
  "title": "Di Pertemuan Tahunan BI, Presiden Prabowo Akui Kinerja Belum Optimal",
  "category": "Moneter",
  "program": "Kabar Utama",
  "summary": "Presiden Prabowo Subianto mengakui pemerintahannya belum bekerja secara maksimal saat menghadiri Pertemuan Tahunan Bank Indonesia 2026 di kompleks kantor pusat BI, Jakarta.",
  "takeaway": "Pengakuan kepala negara di forum tahunan bank sentral ini relevan bagi pembaca ekonomi sebagai sinyal evaluasi arah kebijakan makroekonomi dan koordinasi fiskal moneter menjelang tahun depan.",
  "terbit": "2026-11-27T15:04:15+00:00"
 },
 {
  "id": "7bdY8ZSnKEY",
  "title": "Krisis Iklim dan Ketahanan Energi Ancam Asia Tenggara",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Negara-negara Asia Tenggara menghadapi tekanan ganda dari krisis iklim dan kerentanan ketahanan energi akibat ketergantungan pada impor bahan bakar fosil. Transisi energi disebut sebagai solusi untuk mengurangi risiko tersebut.",
  "takeaway": "Ketergantungan impor bahan bakar fosil berdampak langsung pada biaya energi dan ketahanan ekonomi kawasan, sehingga relevan bagi pembaca yang mengikuti isu energi dan perdagangan.",
  "terbit": "2026-11-27T15:03:32+00:00"
 },
 {
  "id": "UPN3sLpAXmA",
  "title": "Beijing Kecam Rencana Trump Naikkan Tarif Impor bagi China",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Pemerintah China menilai rencana Amerika Serikat menaikkan tarif impor tambahan bagi mitra dagangnya tidak akan menguntungkan pihak mana pun dan mendorong penyelesaian lewat dialog.",
  "takeaway": "Eskalasi tarif dagang antara Amerika Serikat dan China berpotensi memengaruhi arus perdagangan global, termasuk kinerja ekspor Indonesia.",
  "terbit": "2026-11-27T14:30:18+00:00"
 },
 {
  "id": "rOgn62K156A",
  "title": "Presiden Prabowo Berpidato di Pertemuan Tahunan Bank Indonesia 2026",
  "category": "Moneter",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto menyampaikan pidato dalam Pertemuan Tahunan Bank Indonesia 2026 di Jakarta, forum tahunan yang memaparkan arah kebijakan moneter dan proyeksi ekonomi nasional.",
  "takeaway": "Pidato ini relevan sebagai acuan arah kebijakan moneter dan ekonomi pemerintah serta Bank Indonesia pada tahun mendatang.",
  "terbit": "2026-11-27T14:10:24+00:00"
 },
 {
  "id": "3Ga-LNpwG1g",
  "title": "Presiden Prabowo: Fundamental Ekonomi RI Kuat dan Sudah Matang",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Dalam Pertemuan Tahunan Bank Indonesia 2026, Presiden Prabowo Subianto menyatakan fundamental ekonomi Indonesia kuat dan bangsa ini dinilai sudah matang menghadapi tantangan global.",
  "takeaway": "Pernyataan ini menggambarkan sikap pemerintah terhadap daya tahan ekonomi nasional di tengah ketidakpastian global.",
  "terbit": "2026-11-27T13:40:28+00:00"
 },
 {
  "id": "UMysmo1XGlI",
  "title": "Nvidia Bekukan Pengiriman Chip AI ke Indonesia dan Asia Tenggara",
  "category": "Teknologi",
  "program": "Apa Kabar Indonesia Siang",
  "summary": "Nvidia dilaporkan membekukan pengiriman server AI ke Indonesia, Malaysia, Singapura, dan Thailand menyusul pengetatan aturan ekspor Amerika Serikat, berpotensi menghambat pengembangan infrastruktur AI di kawasan.",
  "takeaway": "Kebijakan ekspor chip AS berdampak langsung pada rantai pasok teknologi dan rencana investasi digital di Indonesia, sehingga relevan bagi pembaca ekonomi.",
  "terbit": "2026-11-27T06:55:38+00:00"
 },
 {
  "id": "gMzDgINTGSk",
  "title": "Polda Metro Jaya dan PNM Perluas Akses Usaha Bagi Perempuan",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Polda Metro Jaya menggandeng PT PNM untuk memperluas akses pembiayaan dan pendampingan usaha bagi perempuan melalui program Polisi Peduli Pengangguran (Poliran).",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut upaya memperluas inklusi pembiayaan UMKM yang digerakkan oleh perempuan.",
  "terbit": "2026-11-27T05:48:46+00:00"
 },
 {
  "id": "zb0Ux0k3W5M",
  "title": "Membangun Kemandirian Alat Kesehatan Nasional",
  "category": "Industri",
  "program": "Inspirasi Sehat",
  "summary": "Diskusi mengenai pentingnya kolaborasi strategis antara industri, tenaga medis, dan pemerintah untuk membangun kemandirian alat kesehatan nasional.",
  "takeaway": "Penting bagi pembaca ekonomi karena menyoroti upaya penguatan industri alat kesehatan dalam negeri sebagai bagian dari daya saing industri nasional.",
  "terbit": "2026-11-27T04:24:00+00:00"
 },
 {
  "id": "uEIobRYTGGo",
  "title": "Mustika Ratu Raih Penghargaan Pelopor Herbal dan Wellness Lokal",
  "category": "Industri",
  "program": "tvOneNews",
  "summary": "Mustika Ratu dinobatkan sebagai Pelopor Inovasi Produk Herbal dan Wellness Berbasis Kearifan Lokal Indonesia dalam ajang Anugerah Hidup Sehat.",
  "takeaway": "Penghargaan ini menandai posisi Mustika Ratu di industri kosmetik dan wellness berbasis bahan lokal yang terus berkembang di pasar domestik.",
  "terbit": "2026-11-27T02:00:39+00:00"
 },
 {
  "id": "sXXV0XbnOu0",
  "title": "Ketua Kadin Raih Penghargaan Entrepreneur Philanthropist Asia",
  "category": "Bisnis",
  "program": "Kabar Pagi",
  "summary": "Anindya Bakrie, CEO PT Bakrie & Brothers sekaligus Ketua Umum Kadin Indonesia, menerima penghargaan Asia's Best Entrepreneur Philanthropist 2026 di Malaysia.",
  "takeaway": "Relevan bagi pembaca bisnis karena menyoroti peran pimpinan Kadin Indonesia dalam kewirausahaan dan filantropi di tingkat regional.",
  "terbit": "2026-11-27T01:30:12+00:00"
 },
 {
  "id": "mzaN3oLlDdA",
  "title": "AS Naikkan Tarif Dagang Indonesia Jadi 18 Persen, 13 Negara Lain Kena",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Pemerintah Amerika Serikat mengumumkan kenaikan tarif impor baru sebesar 18 persen untuk produk asal Indonesia. Kebijakan serupa juga diberlakukan terhadap 13 negara dan kawasan mitra dagang AS lainnya.",
  "takeaway": "Kenaikan tarif AS ini relevan bagi pembaca ekonomi karena berpotensi menekan daya saing ekspor Indonesia ke salah satu pasar tujuan dagang utamanya.",
  "terbit": "2026-11-26T13:30:52+00:00"
 },
 {
  "id": "2jMIFbAFk4w",
  "title": "Dari DBHCHT untuk Situbondo",
  "category": "Industri",
  "program": "tvOneNews",
  "summary": "Dana Bagi Hasil Cukai Hasil Tembakau (DBHCHT) disalurkan untuk mendukung petani dan sektor pertanian tembakau di Situbondo, komoditas yang menjadi bagian penting perekonomian daerah.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menunjukkan bagaimana dana cukai tembakau dialokasikan untuk menggerakkan perekonomian daerah berbasis pertanian.",
  "terbit": "2026-11-26T11:07:35+00:00"
 },
 {
  "id": "i689iWEUiIU",
  "title": "Ombudsman Temukan Dugaan Maladministrasi Program Kopdes",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Ombudsman RI menyerahkan hasil investigasi dugaan maladministrasi dalam pelaksanaan Program Koperasi Desa/Kelurahan Merah Putih kepada Kementerian Koperasi.",
  "takeaway": "Penting bagi pembaca karena menyangkut akuntabilitas program ekonomi kerakyatan yang memakai dana publik dalam skala besar.",
  "terbit": "2026-11-26T09:17:12+00:00"
 },
 {
  "id": "bNB5BRKYmZM",
  "title": "Komisi VI DPR Gelar RDP Bersama Danantara",
  "category": "BUMN",
  "program": "Kabar Merah Putih",
  "summary": "Komisi VI DPR RI menggelar rapat bersama Danantara membahas RKAP 2027 dan evaluasi kinerja BUMN. Danantara memproyeksikan laba Rp332,4 triliun pada akhir 2026.",
  "takeaway": "Relevan bagi pembaca karena menyangkut kinerja holding investasi BUMN yang mengelola aset negara dalam jumlah besar.",
  "terbit": "2026-11-26T09:17:00+00:00"
 },
 {
  "id": "oqAcPemHSmc",
  "title": "Komisi VI DPR Gelar RDP Bersama Danantara",
  "category": "BUMN",
  "program": "Kabar Merah Putih",
  "summary": "Komisi VI DPR RI menggelar rapat bersama Danantara membahas RKAP 2027 dan evaluasi kinerja BUMN. Danantara memproyeksikan laba Rp332,4 triliun pada akhir 2026.",
  "takeaway": "Relevan bagi pembaca karena menyangkut kinerja holding investasi BUMN yang mengelola aset negara dalam jumlah besar.",
  "terbit": "2026-11-26T08:56:50+00:00"
 },
 {
  "id": "WEgpTFHAv7E",
  "title": "DPRD Medan Bahas Pemberdayaan UMKM",
  "category": "UMKM",
  "program": "Kabar Sumatera",
  "summary": "Wakil Ketua DPRD Kota Medan membahas langkah pemberdayaan UMKM lewat penguatan regulasi, pendampingan usaha, dan kemudahan akses pemasaran, seiring revisi perda terkait.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan daerah dalam mendukung pelaku usaha kecil dan menengah.",
  "terbit": "2026-11-26T06:29:41+00:00"
 },
 {
  "id": "xv-fX1jEfe4",
  "title": "Ribuan Buruh Protes Penetapan UMP dan UMSP di Jatim",
  "category": "Ketenagakerjaan",
  "program": "Kabar Pagi",
  "summary": "Ribuan buruh dari berbagai daerah di Jawa Timur berdemonstrasi di depan Kantor Gubernur, menolak penetapan UMP dan UMSP yang mereka nilai belum memenuhi kebutuhan hidup layak.",
  "takeaway": "Penetapan upah minimum ini berpengaruh langsung pada biaya tenaga kerja industri dan daya beli pekerja, sehingga relevan dipantau oleh pelaku usaha dan investor.",
  "terbit": "2026-11-26T03:22:26+00:00"
 },
 {
  "id": "AWHVSTqANV0",
  "title": "Film Nasional Bangkit, Konser Mancanegara Hit",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Forum membahas kebangkitan industri film nasional dengan lonjakan penonton yang mengungguli film Hollywood, serta tren konser musik internasional di Indonesia.",
  "takeaway": "Menyoroti pertumbuhan industri kreatif sebagai sektor ekonomi baru yang berkembang pesat.",
  "terbit": "2026-11-25T16:40:59+00:00"
 },
 {
  "id": "yobeyghGNHA",
  "title": "Bappenas: Film Jadi Ujung Tombak Pertumbuhan Ekonomi Kreatif",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Bappenas menyebut industri film sebagai penggerak utama pertumbuhan ekonomi kreatif, didukung lonjakan penonton dan produksi film nasional.",
  "takeaway": "Perspektif pemerintah soal kontribusi sektor film terhadap ekonomi kreatif penting bagi pembaca yang mengikuti kebijakan industri.",
  "terbit": "2026-11-25T16:00:34+00:00"
 },
 {
  "id": "NWyGs2YEkCo",
  "title": "Kemenpar Rilis Data Dampak Ekonomi Konser Musik",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Kementerian Pariwisata memaparkan data dampak ekonomi konser musik internasional, memicu diskusi soal akurasinya dibanding kondisi di lapangan.",
  "takeaway": "Data dampak ekonomi acara pariwisata relevan untuk menilai kontribusi sektor hiburan terhadap ekonomi daerah.",
  "terbit": "2026-11-25T15:15:42+00:00"
 },
 {
  "id": "_fcLyJ_3_iY",
  "title": "Peneliti LPEM UI Soroti Pemerataan Dampak Ekonomi Konser",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Peneliti LPEM UI menilai antusiasme konser musik tinggi, namun pemerataan manfaat ekonominya ke berbagai daerah masih menjadi masalah.",
  "takeaway": "Analisis lembaga riset ekonomi UI memberi konteks akademis soal pemerataan manfaat ekonomi industri konser.",
  "terbit": "2026-11-25T15:50:11+00:00"
 },
 {
  "id": "I21x6-11Ozc",
  "title": "Promotor Musik dan Kemenpar Beda Pandangan Soal Dukungan Konser",
  "category": "Bisnis",
  "program": "Indonesia Business Forum",
  "summary": "Promotor musik dan juru bicara Kementerian Pariwisata berbeda pandangan soal bentuk dukungan pemerintah bagi penyelenggaraan konser musik internasional.",
  "takeaway": "Perdebatan ini menggambarkan dinamika kebijakan pemerintah dalam mendukung industri ekonomi kreatif berbasis konser.",
  "terbit": "2026-11-25T16:54:29+00:00"
 },
 {
  "id": "LsYjBhmERpY",
  "title": "Promotor Musik Kritik Kesiapan Kemenpar Kelola Industri Konser",
  "category": "Bisnis",
  "program": "Indonesia Business Forum",
  "summary": "Promotor musik menilai Kementerian Pariwisata belum optimal mengurus sektor perhotelan, apalagi mengelola industri konser musik internasional.",
  "takeaway": "Kritik pelaku usaha terhadap tata kelola sektor pariwisata penting bagi pembaca yang mengamati iklim bisnis industri kreatif.",
  "terbit": "2026-11-25T15:50:46+00:00"
 },
 {
  "id": "qWUFuVqn0XM",
  "title": "Kemandirian Energi Prioritas Pemerintahan Presiden Prabowo",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Kepala Badan Komunikasi Pemerintah, Syahganda Nainggolan, menegaskan kemandirian energi menjadi salah satu prioritas utama pemerintahan Presiden Prabowo dalam Forum Energi Nasional 2026 di Jakarta.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan energi nasional yang berdampak pada investasi dan ketahanan pasokan dalam negeri.",
  "terbit": "2026-11-25T14:55:48+00:00"
 },
 {
  "id": "MS1d21A-1nA",
  "title": "Industri Film Nasional Bangkit, Saingi Dominasi Hollywood",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Industri film Indonesia disebut tumbuh pesat, dengan jumlah penonton yang bersaing bahkan mengungguli film Hollywood serta produksi tahunan mencapai ratusan judul.",
  "takeaway": "Pertumbuhan industri film menunjukkan perkembangan ekonomi kreatif yang relevan untuk dipantau pembaca ekonomi.",
  "terbit": "2026-11-25T11:48:47+00:00"
 },
 {
  "id": "G6P2DFZv3rc",
  "title": "Danantara Catat Laba Bersih Rp259,6 Triliun pada 2025",
  "category": "BUMN",
  "program": "tvOneNews",
  "summary": "Badan Pengelola Investasi Daya Anagata Nusantara (Danantara) membukukan laba bersih Rp259,6 triliun sepanjang 2025, seperti dipaparkan CEO Danantara Rosan Roeslani dalam laporan kinerja tahunan.",
  "takeaway": "Kinerja keuangan Danantara penting dipantau karena lembaga ini mengelola investasi strategis milik negara.",
  "terbit": "2026-11-25T09:52:05+00:00"
 },
 {
  "id": "DSl2HwPjMU4",
  "title": "Said Iqbal Tinjau Keberlanjutan Industri Semen",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Penasihat Khusus Presiden Bidang Ketenagakerjaan dan Kesejahteraan Buruh, Said Iqbal, melakukan inspeksi mendadak ke industri semen untuk mengecek keberlanjutan operasionalnya.",
  "takeaway": "Kunjungan ini relevan bagi pembaca ekonomi karena menyangkut kelangsungan industri semen dan nasib tenaga kerjanya.",
  "terbit": "2026-11-25T09:35:49+00:00"
 },
 {
  "id": "Vi9vGI-2osc",
  "title": "Menperin Resmikan Pabrik Sepatu di Pemalang",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Perindustrian meresmikan pabrik sepatu PT Golden Victory Manufacturies di Pemalang, Jawa Tengah, yang telah menyerap 2.674 tenaga kerja dan berpotensi menambah hingga 12.000 pekerja.",
  "takeaway": "Pembukaan pabrik baru ini menunjukkan arah investasi manufaktur dan penyerapan tenaga kerja di Jawa Tengah.",
  "terbit": "2026-11-25T09:12:23+00:00"
 },
 {
  "id": "IQGCBiJBNoU",
  "title": "Anindya Bakrie Hadiri Pelantikan Pengurus IWAPI",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Ketua Umum Kadin Indonesia, Anindya Novyan Bakrie, menghadiri pelantikan pengurus baru Ikatan Wanita Pengusaha Indonesia (IWAPI).",
  "takeaway": "Kehadiran pucuk pimpinan Kadin menegaskan perhatian dunia usaha terhadap penguatan peran pengusaha perempuan dalam ekonomi nasional.",
  "terbit": "2026-11-24T09:14:13+00:00"
 },
 {
  "id": "xKBwC5PzOAw",
  "title": "Strategi Pemerintah Kejar Target Ekonomi 6 Persen di 2027",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah menargetkan pertumbuhan ekonomi 6 persen pada 2027 melalui penguatan investasi, stabilitas ekonomi, serta dorongan konsumsi dan ekspor.",
  "takeaway": "Target pertumbuhan ini menjadi indikator penting arah kebijakan fiskal dan investasi pemerintah ke depan.",
  "terbit": "2026-11-24T08:59:37+00:00"
 },
 {
  "id": "P-G3Lq9K39E",
  "title": "Wamenkop Resmikan Showroom Kendaraan Listrik di Tangerang",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Menteri Koperasi meresmikan showroom kendaraan listrik roda tiga di Tangerang sebagai bagian dari pengembangan ekosistem otomotif hijau.",
  "takeaway": "Peresmian ini mencerminkan perluasan ekosistem kendaraan listrik yang bersinggungan dengan sektor industri dan UMKM otomotif.",
  "terbit": "2026-11-24T08:58:16+00:00"
 },
 {
  "id": "BxX-KXt9BbU",
  "title": "Pemerintah Targetkan Cadangan BBM Nasional Naik Jadi 60 Hari",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Kementerian Koordinator Bidang Hilirisasi dan Energi menargetkan peningkatan cadangan BBM nasional untuk memperkuat ketahanan energi.",
  "takeaway": "Penguatan cadangan BBM berkaitan langsung dengan stabilitas harga energi dan ketahanan pasokan nasional.",
  "terbit": "2026-11-24T08:50:28+00:00"
 },
 {
  "id": "UYiMx2rsPKI",
  "title": "Menkeu Bicara Peluang dan Tantangan Ekonomi RI 2027",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Menteri Keuangan Suahasil Nazara menargetkan pertumbuhan ekonomi Indonesia naik ke 6 persen pada 2027, dari proyeksi 5,5-5,6 persen pada 2026, dengan investasi sebagai pendorong utama.",
  "takeaway": "Target dan asumsi pertumbuhan dari Menteri Keuangan jadi acuan penting bagi pelaku usaha dan investor dalam menyusun rencana tahun depan.",
  "terbit": "2026-11-24T04:14:07+00:00"
 },
 {
  "id": "Jp9tnTeRkUA",
  "title": "Peluang dan Tantangan Ekonomi RI 2027",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Pertumbuhan ekonomi Indonesia 2027 diproyeksikan 5,1 persen hingga di atas 6 persen, meski tertekan nilai tukar rupiah, suku bunga global, dan kebutuhan perbaikan iklim investasi.",
  "takeaway": "Proyeksi ini relevan bagi pembaca karena menggambarkan arah kebijakan fiskal dan moneter pemerintah dalam menghadapi tekanan eksternal tahun depan.",
  "terbit": "2026-11-06T14:57:07+00:00"
 },
 {
  "id": "MuAOIrcTjSY",
  "title": "Petani Tebu Gelar Aksi Unjuk Rasa di Kantor Kejati Lampung",
  "category": "Industri",
  "program": "Kabar Pagi",
  "summary": "Ribuan petani tebu yang bermitra dengan PT Pemuka Sakti Manis Indah (PSMI) berunjuk rasa di depan Kantor Kejaksaan Tinggi Lampung, mendesak penegak hukum menindaklanjuti sengketa dengan perusahaan tersebut.",
  "takeaway": "Aksi ini mencerminkan ketegangan antara petani tebu dan mitra industrinya, yang berpotensi mempengaruhi pasokan bahan baku gula di daerah tersebut.",
  "terbit": "2026-11-24T00:37:22+00:00"
 },
 {
  "id": "c9TOyeM9G30",
  "title": "Tekanan Ekonomi AS Dinilai Lebih Berat bagi Iran Dibanding Serangan Rudal",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Presiden Iran Masoud Pezeshkian mengakui tekanan ekonomi Amerika Serikat terhadap Iran dirasa lebih berat dibandingkan ancaman serangan militer.",
  "takeaway": "Dinamika sanksi dan tekanan ekonomi ini relevan bagi pembaca yang memantau risiko geopolitik terhadap pasar energi dan perdagangan internasional.",
  "terbit": "2026-11-23T09:30:02+00:00"
 },
 {
  "id": "xPXGjwQ8MpE",
  "title": "Menaker: Nyawa Pekerja Tak Bisa Dinilai dengan Apapun",
  "category": "Ketenagakerjaan",
  "program": "Kabar Merah Putih",
  "summary": "Kementerian Ketenagakerjaan membentuk tim investigasi untuk menelusuri penerapan sistem Keselamatan dan Kesehatan Kerja (K3) di perusahaan yang pabriknya terbakar di Cikande, Banten.",
  "takeaway": "Investigasi K3 ini penting bagi pembaca karena menyangkut standar keselamatan kerja yang berdampak pada operasional dan reputasi industri manufaktur.",
  "terbit": "2026-11-23T09:05:47+00:00"
 },
 {
  "id": "OjQD90an3MU",
  "title": "Perusahaan Permen Terbakar, Said Iqbal: Diduga Tak Penuhi K3",
  "category": "Ketenagakerjaan",
  "program": "Kabar Merah Putih",
  "summary": "Said Iqbal, Penasihat Khusus Presiden Bidang Ketenagakerjaan, mendesak aparat mengusut dugaan pelanggaran K3 di pabrik permen yang terbakar di Cikande, Banten.",
  "takeaway": "Dugaan pelanggaran K3 ini relevan bagi pembaca ekonomi karena menyoroti risiko kepatuhan regulasi yang bisa mempengaruhi keberlangsungan bisnis industri manufaktur.",
  "terbit": "2026-11-23T09:01:54+00:00"
 },
 {
  "id": "b2FoINu63ow",
  "title": "Harga Pakan Ayam Naik, Peternak Tertekan Biaya Produksi",
  "category": "Industri",
  "program": "Kabar Pagi",
  "summary": "Harga pakan ayam naik dari Rp8.300-Rp8.600 menjadi Rp9.500-Rp10.000 per kilogram pada Agustus-November 2026, menekan biaya produksi peternak di berbagai daerah.",
  "takeaway": "Kenaikan harga pakan menjadi indikator tekanan biaya di sektor peternakan yang bisa merembet ke harga pangan di tingkat konsumen.",
  "terbit": "2026-11-23T01:33:08+00:00"
 },
 {
  "id": "haTiY8D7Fnw",
  "title": "ISTMI Dorong Transformasi Produktivitas Industri",
  "category": "Industri",
  "program": "Kabar Pagi",
  "summary": "Ikatan Sarjana Teknik Industri dan Manajemen Industri Indonesia mendorong transformasi produktivitas industri nasional lewat kolaborasi dengan pemerintah dan pelaku usaha.",
  "takeaway": "Upaya mendorong produktivitas industri relevan bagi pembaca yang mengikuti isu daya saing manufaktur nasional.",
  "terbit": "2026-11-23T01:24:34+00:00"
 },
 {
  "id": "_vfrkwgVZ5s",
  "title": "Indonesia dan Uni Eropa Perkuat Kerja Sama Perdagangan",
  "category": "Global",
  "program": "Kabar Petang",
  "summary": "Indonesia dan Uni Eropa menandatangani dua perjanjian ekonomi, IEU-CEPA dan IPA, yang diharapkan memperluas ekspor Indonesia ke pasar Eropa.",
  "takeaway": "Kesepakatan ini relevan bagi pembaca ekonomi karena membuka peluang akses pasar baru bagi eksportir dan investor Indonesia di Uni Eropa.",
  "terbit": "2026-11-22T11:21:06+00:00"
 },
 {
  "id": "eiPZzaWLy_U",
  "title": "Lawatan Presiden Prabowo ke China Hasilkan Kerja Sama Rp1.600 Triliun",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Kunjungan kenegaraan Presiden Prabowo Subianto ke China pada November ini menghasilkan sejumlah kesepakatan kerja sama ekonomi senilai total Rp1.600 triliun.",
  "takeaway": "Nilai kerja sama yang besar ini berpotensi memengaruhi arah investasi dan perdagangan Indonesia dengan China ke depan.",
  "terbit": "2026-11-22T06:00:05+00:00"
 },
 {
  "id": "di8eCmT1cF8",
  "title": "Harga Tepung Melonjak Hampir 30 Persen di Surabaya",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Harga tepung terigu kemasan di Surabaya naik hampir 30 persen, memaksa perajin mie dan kulit pangsit menaikkan harga jual produk mereka.",
  "takeaway": "Lonjakan harga bahan baku ini menggambarkan tekanan biaya produksi yang dihadapi pelaku usaha kecil menengah.",
  "terbit": "2026-11-22T05:39:53+00:00"
 },
 {
  "id": "6jeBFFvVeWk",
  "title": "Cuan dari Budidaya Kelengkeng ala Petani di Klaten",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Budidaya kelengkeng di Klaten, Jawa Tengah, membuka peluang usaha baru lewat konsep wisata petik buah langsung dari pohonnya.",
  "takeaway": "Kisah ini menunjukkan bagaimana diversifikasi usaha pertanian bisa menjadi sumber pendapatan tambahan bagi petani di desa.",
  "terbit": "2026-11-22T05:39:36+00:00"
 },
 {
  "id": "nu6-E8p-O5w",
  "title": "Indonesia dan Uni Eropa Teken Kerja Sama IEU CEPA dan IPA",
  "category": "Global",
  "program": "Kabar Siang",
  "summary": "Indonesia dan Uni Eropa resmi menandatangani perjanjian kerja sama perdagangan dan investasi berkelanjutan, IEU CEPA dan IPA.",
  "takeaway": "Perjanjian ini berpotensi membuka akses pasar yang lebih luas bagi produk Indonesia di Eropa.",
  "terbit": "2026-11-22T05:38:31+00:00"
 },
 {
  "id": "nPXN2qdC6PU",
  "title": "IEU-CEPA Berlaku, 90,4% Pos Tarif Produk RI Bebas ke Eropa",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Perjanjian Indonesia-European Union Comprehensive Economic Partnership Agreement (IEU-CEPA) resmi berlaku, membuat 90,4 persen pos tarif produk Indonesia kini bebas tarif masuk ke pasar Uni Eropa.",
  "takeaway": "Pemberlakuan IEU-CEPA berpotensi membuka peluang ekspor baru bagi pelaku usaha Indonesia ke pasar Eropa, sehingga penting dipantau pembaca ekonomi dan bisnis.",
  "terbit": "2026-11-22T03:40:29+00:00"
 },
 {
  "id": "X3NW_ouQ01Y",
  "title": "Lima Negara Berminat Transaksi Karbon RI di COP31 Turki",
  "category": "Global",
  "program": "Kabar Utama",
  "summary": "Calon pembeli dari lima negara menyatakan minat bertransaksi karbon dengan Indonesia dalam ajang COP31 di Antalya, Turki, dengan potensi penurunan emisi hingga 159.000 ton setara karbon dioksida.",
  "takeaway": "Minat transaksi karbon dari lima negara menunjukkan posisi Indonesia yang makin diperhitungkan di pasar karbon global, sekaligus membuka peluang pendapatan baru dari komoditas emisi.",
  "terbit": "2026-11-21T15:40:14+00:00"
 },
 {
  "id": "neAkiw1ZklA",
  "title": "Presiden Prabowo Tiba di Tanah Air Usai Hadiri KTT ASEAN dan APEC",
  "category": "Global",
  "program": "AKAP",
  "summary": "Presiden Prabowo Subianto kembali ke Indonesia setelah melakukan lawatan ke Filipina dan China untuk menghadiri KTT ASEAN dan APEC. Lawatan itu menghasilkan komitmen investasi senilai hampir Rp1.600 triliun.",
  "takeaway": "Komitmen investasi sebesar itu layak dipantau karena berpotensi mempengaruhi arus modal masuk dan sejumlah proyek strategis nasional ke depan.",
  "terbit": "2026-11-21T08:44:53+00:00"
 },
 {
  "id": "uBsyd87ULJ0",
  "title": "Koperasi Desa Perkuat Ekonomi Lewat Distribusi Pupuk di Kulon Progo",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Koperasi Desa Merah Putih di Desa Kembang, Kulon Progo, berperan memperkuat ekonomi desa melalui penyediaan dan distribusi pupuk bagi petani setempat.",
  "takeaway": "Peran koperasi desa dalam rantai distribusi pupuk relevan bagi pembaca yang mengamati penguatan ekonomi berbasis desa dan ketahanan pangan.",
  "terbit": "2026-11-21T08:16:48+00:00"
 },
 {
  "id": "fCGCYL-lCog",
  "title": "Fenomena Makan Tabungan Makin Marak, Ini Bahayanya",
  "category": "Makroekonomi",
  "program": "OneNews Update",
  "summary": "Fenomena makan tabungan atau mantab mencerminkan tekanan finansial masyarakat ketika pendapatan tak lagi cukup menutup kebutuhan harian, sehingga warga terpaksa menggerus simpanan.",
  "takeaway": "Tren pengurasan tabungan rumah tangga ini menjadi indikator penting untuk membaca daya beli dan kesehatan keuangan masyarakat saat ini.",
  "terbit": "2026-11-21T07:30:11+00:00"
 },
 {
  "id": "kTw1s8FNCD8",
  "title": "Harga Bumbu Dapur di Pasar Tradisional Merangkak Naik",
  "category": "Makroekonomi",
  "program": "Kabar Siang",
  "summary": "Harga sejumlah bumbu dapur di Pasar Gamping, Sleman, naik akibat berkurangnya pasokan. Kencur melonjak dari Rp45 ribu menjadi Rp65 ribu per kilogram, serai juga ikut naik.",
  "takeaway": "Kenaikan harga bumbu dapur menunjukkan tekanan pasokan pangan yang berdampak langsung pada biaya hidup masyarakat.",
  "terbit": "2026-11-21T06:03:06+00:00"
 },
 {
  "id": "oG4xZ1Gjsq8",
  "title": "Presiden Prabowo Saksikan 35 Kesepakatan Baru RI-China",
  "category": "Global",
  "program": "Kabar Siang",
  "summary": "Presiden Prabowo Subianto menyaksikan penandatanganan 35 kesepakatan baru antara Indonesia dan China sebagai bagian dari upaya memperkuat hubungan bilateral kedua negara.",
  "takeaway": "Deretan kesepakatan bilateral ini berpotensi membuka peluang baru bagi kerja sama dagang dan investasi Indonesia dengan China.",
  "terbit": "2026-11-21T05:22:26+00:00"
 },
 {
  "id": "TJE4kQXDs1M",
  "title": "UMP DKI Jakarta Naik 7,1 Persen",
  "category": "Ketenagakerjaan",
  "program": "Apa Kabar Indonesia Pagi",
  "summary": "Upah Minimum Provinsi DKI Jakarta resmi naik 7,1 persen. Kenaikan ini disambut pekerja, namun pengusaha menyoroti dampaknya terhadap biaya operasional usaha.",
  "takeaway": "Kenaikan UMP berdampak langsung pada daya beli pekerja dan struktur biaya tenaga kerja perusahaan di Jakarta.",
  "terbit": "2026-11-21T02:10:36+00:00"
 },
 {
  "id": "_YRrGstgoH4",
  "title": "KSPI: UMP 2027 Belum Cukupi Kebutuhan Hidup Layak di Jakarta",
  "category": "Ketenagakerjaan",
  "program": "Kabar Pagi",
  "summary": "KSPI menilai Upah Minimum Provinsi 2027 Jakarta belum cukup menutupi kebutuhan hidup layak pekerja, mengingat tingginya biaya hidup di Ibu Kota.",
  "takeaway": "Pandangan serikat pekerja ini memberi gambaran soal kesenjangan antara kebijakan pengupahan dan realitas biaya hidup pekerja.",
  "terbit": "2026-11-21T02:00:39+00:00"
 },
 {
  "id": "IMV5WFy1DcQ",
  "title": "Defisit BPJS Kesehatan, Siapa yang Menanggung?",
  "category": "Makroekonomi",
  "program": "One On One",
  "summary": "Penerimaan iuran BPJS Kesehatan hingga September 2026 baru mencapai Rp118 triliun, sementara manfaat yang dibayarkan Rp132 triliun, sehingga muncul selisih Rp14 triliun.",
  "takeaway": "Defisit ini menyangkut beban fiskal dan keberlanjutan iuran jaminan kesehatan yang dibayar masyarakat dan dunia usaha.",
  "terbit": "2026-11-20T16:00:17+00:00"
 },
 {
  "id": "Wa6YXowEsqI",
  "title": "Isu BPJS Dihapus dan Dialihkan ke Klinik KDMP, Ini Jawabannya",
  "category": "Makroekonomi",
  "program": "One On One",
  "summary": "BPJS Kesehatan merespons kabar rencana penghapusan program dan pengalihannya ke klinik KDMP, di tengah defisit iuran yang mencapai Rp14 triliun hingga September 2026.",
  "takeaway": "Klarifikasi ini relevan karena menyangkut kepastian skema jaminan kesehatan yang dibiayai lewat iuran wajib pekerja dan pemberi kerja.",
  "terbit": "2026-11-20T15:40:37+00:00"
 },
 {
  "id": "c1nD-DdVMT8",
  "title": "Direktur BPJS Ungkap Alasan Defisit Kesehatan 3 Tahun Terakhir",
  "category": "Makroekonomi",
  "program": "One On One",
  "summary": "Direktur Kepesertaan BPJS Kesehatan menjelaskan sebab defisit yang berulang selama tiga tahun terakhir, saat iuran yang terkumpul lebih kecil dari klaim manfaat yang dibayarkan.",
  "takeaway": "Penjelasan ini membantu pembaca memahami akar masalah defisit yang berpotensi memengaruhi besaran iuran ke depan.",
  "terbit": "2026-11-20T15:26:15+00:00"
 },
 {
  "id": "PF69eIXAo8o",
  "title": "DJPb Kawal Triliunan Uang Negara, Ini Fokus Menuju 2027",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Direktorat Jenderal Perbendaharaan memaparkan fokus pengelolaan keuangan negara menjelang tahun anggaran 2027, menyoroti tata kelola yang tertib dan akuntabel di penghujung 2026.",
  "takeaway": "Relevan bagi pembaca yang mengikuti arah kebijakan fiskal dan pengelolaan APBN menjelang tahun anggaran baru.",
  "terbit": "2026-11-20T10:00:21+00:00"
 },
 {
  "id": "YKDMJlC7mJY",
  "title": "UMP DKI Jakarta 2027 Resmi Ditetapkan Rp6,13 Juta",
  "category": "Ketenagakerjaan",
  "program": "OneNews Update",
  "summary": "Gubernur DKI Jakarta Pramono Anung menetapkan Upah Minimum Provinsi 2027 sebesar Rp6,13 juta melalui Keputusan Gubernur Nomor 1270 Tahun 2026.",
  "takeaway": "Penetapan UMP berdampak langsung pada daya beli pekerja dan struktur biaya tenaga kerja perusahaan di Jakarta.",
  "terbit": "2026-11-20T10:30:29+00:00"
 },
 {
  "id": "D5w_98Yt74Q",
  "title": "HIPMI Lantik Pengurus Pusat Periode 2026-2029",
  "category": "Bisnis",
  "program": "tvOneNews",
  "summary": "Badan Pengurus Pusat Himpunan Pengusaha Muda Indonesia melantik kepengurusan baru masa bakti 2026-2029 di Jakarta International Convention Center.",
  "takeaway": "Pergantian kepengurusan HIPMI penting diikuti karena menyangkut arah advokasi dan jaringan pengusaha muda ke depan.",
  "terbit": "2026-11-20T10:04:02+00:00"
 },
 {
  "id": "h3oFmwEaHNE",
  "title": "Pesan Presiden Prabowo Soal Ekonomi dan Stabilitas di KTT APEC",
  "category": "Global",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto menyampaikan optimisme atas manfaat ekonomi konkret serta harapan stabilitas global dalam KTT ke-33 APEC di Shenzhen.",
  "takeaway": "Pernyataan kepala negara di forum APEC dapat memberi sinyal arah kebijakan ekonomi luar negeri Indonesia.",
  "terbit": "2026-11-20T10:00:33+00:00"
 },
 {
  "id": "KiGdl0ZZJfY",
  "title": "Putin Sebut Indonesia Berkekuatan Ekonomi Besar di KTT APEC",
  "category": "Global",
  "program": "Kabar Petang",
  "summary": "Presiden Rusia Vladimir Putin menyebut Indonesia sebagai salah satu negara dengan perekonomian terbesar dan paling cepat berkembang di Asia maupun dunia dalam forum KTT APEC.",
  "takeaway": "Pengakuan dari pemimpin negara besar bisa menjadi indikator posisi tawar ekonomi Indonesia di kancah global.",
  "terbit": "2026-11-20T09:50:29+00:00"
 },
 {
  "id": "tfa5d9MHNXU",
  "title": "Pramono Tetapkan UMP Jakarta 2027 Rp6,1 Juta",
  "category": "Ketenagakerjaan",
  "program": "AKIS",
  "summary": "Gubernur DKI Jakarta Pramono Anung menetapkan Upah Minimum Provinsi (UMP) Jakarta 2027 sebesar Rp6,1 juta, yang akan menjadi acuan pengupahan bagi pekerja dan pengusaha di ibu kota.",
  "takeaway": "Angka UMP ini penting dipantau karena berdampak langsung pada daya beli pekerja dan struktur biaya tenaga kerja pelaku usaha di Jakarta.",
  "terbit": "2026-11-20T07:21:22+00:00"
 },
 {
  "id": "A8yuRJBvzbY",
  "title": "Koperasi Desa Merah Putih Dorong Ekonomi Nasional",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Koperasi Desa Merah Putih digadang menjadi penggerak kemandirian ekonomi di tingkat desa, membuka peluang usaha baru bagi masyarakat sebagai fondasi penguatan ekonomi nasional.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menunjukkan arah kebijakan penguatan UMKM dan koperasi berbasis desa sebagai bagian dari strategi pertumbuhan ekonomi nasional.",
  "terbit": "2026-11-20T01:00:06+00:00"
 },
 {
  "id": "99paPQU-pzE",
  "title": "Presiden Prabowo: APEC Beri Manfaat Investasi US$86,8 Miliar bagi RI",
  "category": "Global",
  "program": "Kabar Utama",
  "summary": "Presiden Prabowo Subianto menyebut forum APEC memberikan manfaat nyata bagi perekonomian Indonesia, dengan potensi investasi dan kesepakatan ekonomi senilai US$86,8 miliar.",
  "takeaway": "Angka investasi dari forum APEC ini relevan bagi pembaca ekonomi karena menggambarkan potensi aliran modal asing ke Indonesia.",
  "terbit": "2026-11-19T14:20:53+00:00"
 },
 {
  "id": "KI7yCxCWs2s",
  "title": "KDMP Ciwaru Sukabumi Kembangkan Hilirisasi Perikanan",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "KDMP Desa Ciwaru, Sukabumi, mendorong hilirisasi sektor perikanan dengan mengolah hasil tangkapan laut menjadi produk bernilai tambah serta membuka peluang usaha baru.",
  "takeaway": "Contoh hilirisasi di tingkat desa ini relevan bagi pembaca ekonomi sebagai gambaran bagaimana UMKM perikanan bisa meningkatkan nilai tambah produknya.",
  "terbit": "2026-11-19T13:46:17+00:00"
 },
 {
  "id": "fPHRvQGqxBU",
  "title": "Bos IMF: AI Jadi Risiko Baru bagi Ekonomi Dunia",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Direktur Pelaksana IMF Kristalina Georgieva memperingatkan potensi risiko baru dari pesatnya perkembangan kecerdasan buatan bagi ekonomi dunia, disampaikan di hadapan Presiden China Xi Jinping.",
  "takeaway": "Peringatan lembaga sebesar IMF soal dampak AI penting disimak karena menyangkut arah kebijakan ekonomi global ke depan.",
  "terbit": "2026-11-19T10:30:16+00:00"
 },
 {
  "id": "W9mEPp_4v8U",
  "title": "Presiden Prabowo Bawa Komitmen Investasi Rp1.310 Triliun dari China",
  "category": "Makroekonomi",
  "program": "OneNews Update",
  "summary": "Presiden Prabowo Subianto menyaksikan penandatanganan sejumlah nota kesepahaman dengan China yang memperkuat komitmen investasi senilai Rp1.310 triliun dalam rangkaian kunjungan kenegaraan ke China.",
  "takeaway": "Komitmen investasi sebesar itu layak disimak karena berpotensi mendorong penciptaan lapangan kerja dan pertumbuhan ekonomi dalam negeri.",
  "terbit": "2026-11-19T08:00:21+00:00"
 },
 {
  "id": "vcub_pEBg1A",
  "title": "Polda Kalsel Gelar Job Fair, Ratusan Lowongan Kerja Ditawarkan",
  "category": "Ketenagakerjaan",
  "program": "AKIS tvOne",
  "summary": "Polda Kalimantan Selatan menggelar Job Fair 2026 di Gedung SDC Polda Kalsel pada Rabu (18/11/2026), menawarkan ratusan lowongan kerja bagi warga Banjarbaru dan sekitarnya yang mencari pekerjaan.",
  "takeaway": "Job fair ini mencerminkan dinamika pasar tenaga kerja daerah dan upaya penyerapan angkatan kerja yang relevan bagi pembaca ekonomi.",
  "terbit": "2026-11-19T07:52:35+00:00"
 },
 {
  "id": "M8aj4CdkamU",
  "title": "Wapres Baru Dinanti, Apa Efeknya Bagi Ekonomi?",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Proses pengisian kursi wakil presiden menjelang pelantikan 9 Desember 2026 dibahas dari sisi dampaknya terhadap arah perekonomian dan sentimen pasar domestik.",
  "takeaway": "Transisi kepemimpinan di jajaran eksekutif kerap memengaruhi persepsi pelaku pasar, sehingga relevan dipantau pembaca ekonomi.",
  "terbit": "2026-11-18T17:17:52+00:00"
 },
 {
  "id": "CLPf2WbZ9ec",
  "title": "Wamenko Perekonomian Bantah Daya Beli Lemah",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Wakil Menteri Koordinator Bidang Perekonomian membantah anggapan bahwa daya beli masyarakat sedang melemah dengan memaparkan sejumlah data pendukung.",
  "takeaway": "Daya beli masyarakat adalah indikator inti pertumbuhan konsumsi yang berpengaruh langsung pada kinerja ekonomi nasional.",
  "terbit": "2026-11-18T16:48:50+00:00"
 },
 {
  "id": "TeGHpY8xunM",
  "title": "Wapres Baru Dinanti, Apa Efeknya bagi Ekonomi?",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Pengunduran diri Wakil Presiden Gibran Rakabuming Raka dan rencana pelantikan wapres baru pada 9 Desember 2026 dinilai membawa dampak terhadap arah perekonomian Indonesia.",
  "takeaway": "Pergantian wapres menyangkut kepastian arah kebijakan ekonomi yang dipantau pelaku usaha.",
  "terbit": "2026-11-18T16:20:14+00:00"
 },
 {
  "id": "-UWIISJyxiI",
  "title": "Dekan FEB UI: Jakarta Harus Jadi Penarik Investasi",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Dekan Fakultas Ekonomi dan Bisnis UI menilai Jakarta perlu memperkuat perannya sebagai penarik investasi ke Indonesia di tengah dinamika pergantian wakil presiden.",
  "takeaway": "Pandangan akademisi ini relevan bagi investor yang mencermati stabilitas iklim investasi di Jakarta.",
  "terbit": "2026-11-18T15:47:42+00:00"
 },
 {
  "id": "jaWZK_ZhA1o",
  "title": "Lapangan Kerja Belum Banyak, Bakom RI: Industri Butuh Waktu",
  "category": "Ketenagakerjaan",
  "program": "Indonesia Business Forum",
  "summary": "Bakom RI menyebut penciptaan lapangan kerja baru masih terbatas karena sektor industri memerlukan waktu untuk berkembang di tengah dinamika politik dalam negeri.",
  "takeaway": "Informasi ini relevan bagi pembaca yang memantau penyerapan tenaga kerja di sektor industri.",
  "terbit": "2026-11-18T15:34:52+00:00"
 },
 {
  "id": "xxWMf6FfSrI",
  "title": "Kadin Ingatkan Pentingnya Sektor Swasta bagi Ekonomi",
  "category": "Bisnis",
  "program": "Indonesia Business Forum",
  "summary": "Kamar Dagang dan Industri Indonesia menekankan peran sektor swasta sebagai penggerak utama pertumbuhan ekonomi nasional di tengah masa transisi kepemimpinan.",
  "takeaway": "Pernyataan Kadin penting bagi pelaku usaha yang menilai arah dukungan pemerintah terhadap sektor swasta.",
  "terbit": "2026-11-18T15:29:47+00:00"
 },
 {
  "id": "fcF9um2JNEk",
  "title": "Wamenko Perekonomian: Presiden Prabowo Pilih Wapres demi Rakyat",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Wakil Menteri Koordinator Bidang Perekonomian menyatakan Presiden Prabowo Subianto akan memilih calon wakil presiden yang berorientasi pada kesejahteraan rakyat.",
  "takeaway": "Pernyataan ini memberi sinyal arah kebijakan ekonomi pemerintah dalam proses pergantian wakil presiden.",
  "terbit": "2026-11-18T15:23:37+00:00"
 },
 {
  "id": "wgkXe6ljy7o",
  "title": "Koperasi Desa Merah Putih, Penggerak Ekonomi Rakyat",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Program Koperasi Desa Merah Putih didorong menjadi penggerak ekonomi lokal dengan mengajak masyarakat desa mengembangkan potensi ekonomi secara mandiri dan berkelanjutan.",
  "takeaway": "Program ini relevan bagi pembaca yang mengikuti upaya pemerataan ekonomi dari tingkat desa.",
  "terbit": "2026-11-18T14:23:34+00:00"
 },
 {
  "id": "Gb-JSrOImdI",
  "title": "PT Advansia Indotani Rayakan HUT ke-15, Dukung Petani",
  "category": "Industri",
  "program": "Kabar Siang",
  "summary": "PT Advansia Indotani merayakan hari jadi ke-15 dengan tema Advansia Maju, Petani Makmur, menegaskan komitmen perusahaan mendukung kesejahteraan petani melalui produk agrikultur.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti peran industri agrikultur dalam mendukung produktivitas dan kesejahteraan petani.",
  "terbit": "2026-11-18T06:20:20+00:00"
 },
 {
  "id": "f_g7rJQuzHw",
  "title": "Serikat Pekerja Sampaikan Keluhan ke Pimpinan DPR",
  "category": "Ketenagakerjaan",
  "program": "Kabar Siang",
  "summary": "Perwakilan serikat pekerja menyampaikan sejumlah keluhan dalam audiensi dengan Wakil Ketua DPR Sufmi Dasco Ahmad dan pimpinan Komisi VI DPR RI di Kompleks Parlemen, Jakarta.",
  "takeaway": "Penting bagi pembaca ekonomi karena menyangkut aspirasi pekerja yang berpotensi memengaruhi kebijakan ketenagakerjaan dan hubungan industrial.",
  "terbit": "2026-11-18T06:15:29+00:00"
 },
 {
  "id": "waJgz_UyA-M",
  "title": "Pertamina Gelar Simulasi Tanggap Darurat Energi Nasional",
  "category": "Energi",
  "program": "Kabar Pagi",
  "summary": "PT Pertamina menggelar simulasi tanggap darurat skala besar untuk memperkuat kesiapsiagaan operasional dan menjaga keandalan pasokan energi nasional.",
  "takeaway": "Kesiapsiagaan BUMN energi ini relevan bagi pembaca karena menyangkut keamanan pasokan energi yang menjadi tulang punggung aktivitas ekonomi nasional.",
  "terbit": "2026-11-18T01:15:36+00:00"
 },
 {
  "id": "f9f16eXBmE4",
  "title": "KP2MI dan Kadin Seleksi 2.700 Calon Pekerja Migran ke Turki",
  "category": "Ketenagakerjaan",
  "program": "Kabar Pagi",
  "summary": "Kementerian P2MI bersama Kadin Indonesia menyeleksi sekitar 2.700 calon pekerja migran Indonesia untuk ditempatkan bekerja di Turki.",
  "takeaway": "Pembukaan jalur penempatan pekerja migran baru ini penting bagi pembaca ekonomi karena berpotensi memperluas lapangan kerja dan menambah aliran remitansi.",
  "terbit": "2026-11-18T00:48:29+00:00"
 },
 {
  "id": "hqfJQwvWzmg",
  "title": "Viva Media Asia Gelar RUPS Tahunan 2025",
  "category": "Pasar Modal",
  "program": "Kabar Utama",
  "summary": "PT Visi Media Asia Tbk (VIVA) menggelar Rapat Umum Pemegang Saham Tahunan untuk tahun buku 2025 pada Selasa, 17 November 2026 di Jakarta, dengan agenda pengesahan laporan tahunan.",
  "takeaway": "Relevan bagi investor pasar modal karena RUPST merupakan forum resmi pengesahan laporan keuangan dan kinerja tahunan emiten.",
  "terbit": "2026-11-17T15:57:31+00:00"
 },
 {
  "id": "n_CTphKzcP0",
  "title": "ASEAN Diajak Simpan Cadangan Minyak di Jepang",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Jepang menawarkan fasilitas penyimpanan minyak mentahnya kepada negara-negara ASEAN sebagai tempat cadangan energi untuk mengantisipasi potensi krisis pasokan.",
  "takeaway": "Kerja sama cadangan energi ini penting bagi pembaca karena menyangkut ketahanan pasokan minyak dan stabilitas harga energi di kawasan ASEAN.",
  "terbit": "2026-11-17T13:00:01+00:00"
 },
 {
  "id": "fcwH-45lpT4",
  "title": "APVI Minta Pemerintah Libatkan Pelaku Usaha Kaji Kebijakan Rokok Elektrik",
  "category": "Industri",
  "program": "OneNews Update",
  "summary": "Asosiasi Personal Vaporizer Indonesia meminta pemerintah melibatkan pelaku usaha dalam mengkaji kebijakan rokok elektrik, menyusul polemik penggunaan vape yang dinilai berdampak pada industri ini.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah regulasi yang bisa mempengaruhi keberlangsungan pelaku usaha di industri rokok elektrik.",
  "terbit": "2026-11-17T11:00:36+00:00"
 },
 {
  "id": "u5lQjJU5mrQ",
  "title": "Trump Ajak ASEAN Gabung Aliansi Teknologi Pax Silica",
  "category": "Teknologi",
  "program": "OneNews Update",
  "summary": "Presiden AS Donald Trump dikabarkan mengajak Indonesia dan negara ASEAN lain bergabung dalam inisiatif Pax Silica, program kerja sama teknologi yang digagas Amerika Serikat.",
  "takeaway": "Kerja sama teknologi semacam ini berpotensi memengaruhi arah investasi dan rantai pasok industri di kawasan, termasuk Indonesia.",
  "terbit": "2026-11-17T10:00:15+00:00"
 },
 {
  "id": "rhHowOfT8RA",
  "title": "Menkeu: Defisit APBN Oktober Capai Rp379,3 Triliun",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Keuangan Suahasil Nazara mengungkap defisit APBN per Oktober 2026 mencapai Rp379,3 triliun, setara 1,47 persen dari PDB, dan disebut masih sesuai target pemerintah.",
  "takeaway": "Angka defisit fiskal ini penting bagi pembaca ekonomi untuk menilai kesehatan APBN dan ruang fiskal pemerintah menjelang akhir tahun.",
  "terbit": "2026-11-17T09:08:32+00:00"
 },
 {
  "id": "UEl73Rju3Zg",
  "title": "KLH Segera Terbitkan Aturan Produsen Wajib Kelola Sampah",
  "category": "Industri",
  "program": "Kabar Siang",
  "summary": "Kementerian Lingkungan Hidup akan menerbitkan peraturan yang mewajibkan produsen bertanggung jawab atas pengelolaan sampah dari produknya sendiri.",
  "takeaway": "Aturan ini relevan bagi pelaku industri karena berpotensi menambah kewajiban dan biaya kepatuhan baru dalam proses produksi.",
  "terbit": "2026-11-17T05:39:35+00:00"
 },
 {
  "id": "JuRC_HF7HKY",
  "title": "Perebutan Untung dari Pengelolaan Sumur Minyak Rakyat",
  "category": "Energi",
  "program": "Fakta tvOne",
  "summary": "Pemerintah menerbitkan Peraturan Menteri ESDM Nomor 14 Tahun 2025 yang membuka peluang pengelolaan sumur minyak rakyat untuk mendorong produksi minyak nasional dan memperkuat ketahanan energi.",
  "takeaway": "Regulasi ini berpotensi mengubah tata kelola sumur minyak tua di tingkat masyarakat sekaligus memengaruhi target produksi migas nasional.",
  "terbit": "2026-11-16T12:12:55+00:00"
 },
 {
  "id": "VjM3hBh-SDQ",
  "title": "Harga Kebutuhan Pokok di Pasar Surabaya Melonjak",
  "category": "Makroekonomi",
  "program": "Apa Kabar Indonesia Siang",
  "summary": "Harga beras premium di Pasar Soponyono, Surabaya, naik sekitar Rp1.000 per kilogram dalam sepekan menjadi Rp16.000 hingga Rp17.000, membuat omzet pedagang turun hingga 50 persen.",
  "takeaway": "Kenaikan harga beras ini menjadi sinyal tekanan inflasi pangan yang langsung memukul daya beli konsumen dan pendapatan pedagang kecil.",
  "terbit": "2026-11-16T07:13:16+00:00"
 },
 {
  "id": "pV60yvEHltk",
  "title": "Harga Cabai Melonjak dalam Sepekan Terakhir",
  "category": "Makroekonomi",
  "program": "Apa Kabar Indonesia Siang",
  "summary": "Berbagai jenis cabai mengalami kenaikan harga signifikan per 16 November 2026, menambah daftar komoditas pangan yang bergejolak.",
  "takeaway": "Fluktuasi harga cabai kerap menjadi indikator sensitif inflasi pangan yang memengaruhi belanja rumah tangga sehari hari.",
  "terbit": "2026-11-16T07:10:23+00:00"
 },
 {
  "id": "RpW3X7SznLM",
  "title": "Menaker Ungkap Alasan BSU Pekerja Belum Cair",
  "category": "Ketenagakerjaan",
  "program": "OneNews Update",
  "summary": "Menteri Ketenagakerjaan Yassierli menjelaskan penyebab tertundanya pencairan Bantuan Subsidi Upah yang masih menjalani peninjauan administratif.",
  "takeaway": "Keterlambatan pencairan BSU berdampak langsung pada daya beli pekerja berpenghasilan rendah yang menunggu bantuan pemerintah.",
  "terbit": "2026-11-16T06:22:04+00:00"
 },
 {
  "id": "k8tq6DuMP8Q",
  "title": "Harga Komoditas Pangan di Tegal Mahal, Pedagang Merugi",
  "category": "Bisnis",
  "program": "Kabar Petang",
  "summary": "Lonjakan harga sejumlah komoditas pangan di pasar tradisional Tegal membuat warga menekan pengeluaran, sementara pedagang mengalami penurunan keuntungan akibat sepinya pembeli.",
  "takeaway": "Kenaikan harga pangan di tingkat pasar tradisional relevan sebagai indikator tekanan inflasi yang memengaruhi daya beli masyarakat dan pelaku usaha kecil.",
  "terbit": "2026-11-15T11:25:35+00:00"
 },
 {
  "id": "DBc8LjMdbJE",
  "title": "Serangan Siber Global Ancam Sektor Keuangan, Negara Harus Apa?",
  "category": "Perbankan",
  "program": "Indonesia Business Forum",
  "summary": "Gelombang serangan siber global menghantam sektor keuangan di berbagai negara, dari Prancis hingga Taiwan, sementara data Fortinet mencatat lonjakan aktivitas serangan siber di Indonesia.",
  "takeaway": "Isu ini penting bagi pembaca ekonomi karena menyangkut risiko keamanan sistem keuangan yang bisa berdampak pada stabilitas sektor perbankan dan kepercayaan pasar.",
  "terbit": "2026-11-14T16:51:25+00:00"
 },
 {
  "id": "VerUaedTk1I",
  "title": "BSSN: Serangan Siber Rutin Terjadi, Keamanan Perbankan Tetap Aman",
  "category": "Perbankan",
  "program": "Indonesia Business Forum",
  "summary": "Juru bicara BSSN menjelaskan bahwa serangan siber terhadap sektor keuangan memang kerap terjadi, namun hal itu tidak berarti sistem keamanan perbankan Indonesia rentan.",
  "takeaway": "Penjelasan otoritas siber ini relevan bagi pembaca ekonomi untuk menilai sejauh mana risiko nyata serangan siber terhadap industri perbankan nasional.",
  "terbit": "2026-11-14T15:35:45+00:00"
 },
 {
  "id": "C-EAC4dw8gQ",
  "title": "Literasi Digital Rendah, Masyarakat Jadi Sasaran Kejahatan Siber",
  "category": "Teknologi",
  "program": "Indonesia Business Forum",
  "summary": "Rendahnya literasi digital membuat masyarakat Indonesia rentan menjadi sasaran kejahatan siber, di tengah gelombang serangan yang kini menghantam sektor keuangan global.",
  "takeaway": "Relevan bagi pembaca karena literasi digital yang lemah berpotensi memperbesar risiko keamanan sistem keuangan nasional.",
  "terbit": "2026-11-14T15:25:57+00:00"
 },
 {
  "id": "KQ1k68aYjqg",
  "title": "Ekonom Senior: Tiga Hal Penting Cegah Serangan Siber Perbankan",
  "category": "Perbankan",
  "program": "Indonesia Business Forum",
  "summary": "Seorang ekonom senior memaparkan tiga langkah utama yang perlu disiapkan sektor perbankan untuk mengantisipasi gelombang serangan siber yang melanda sektor keuangan global.",
  "takeaway": "Penting bagi pembaca karena membahas langkah mitigasi risiko yang berdampak langsung pada stabilitas sistem perbankan.",
  "terbit": "2026-11-14T15:15:14+00:00"
 },
 {
  "id": "0cMVjV42Hks",
  "title": "Serangan Siber Hantam Sektor Keuangan, Apa Langkah Negara?",
  "category": "Perbankan",
  "program": "Indonesia Business Forum",
  "summary": "Diskusi ini membahas langkah yang perlu diambil negara menghadapi lonjakan serangan siber yang menghantam sektor keuangan di berbagai negara, termasuk Indonesia.",
  "takeaway": "Relevan karena menyoroti peran kebijakan negara dalam melindungi stabilitas sektor keuangan dari ancaman siber.",
  "terbit": "2026-11-14T15:03:15+00:00"
 },
 {
  "id": "p0a1bcd2eBs",
  "title": "5 Miliar Serangan Siber Sepanjang 2025, Pakar: Jangan Panik",
  "category": "Teknologi",
  "program": "Indonesia Business Forum",
  "summary": "Pakar keamanan siber mengungkap lonjakan serangan siber global ke sektor keuangan sepanjang 2025 dan mengimbau publik tetap waspada tanpa panik.",
  "takeaway": "Data skala serangan siber ini penting bagi pembaca untuk memahami besarnya risiko yang dihadapi sektor keuangan saat ini.",
  "terbit": "2026-11-14T14:59:56+00:00"
 },
 {
  "id": "oDaZvKyxYGQ",
  "title": "Guru Honorer di Sumsel Belum Gajian Selama 11 Bulan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Petang",
  "summary": "Sebanyak 23 guru honorer di Sekolah Satu Atap Talang Betung, Kabupaten PALI, Sumatera Selatan, mengaku belum menerima gaji selama 11 bulan, memunculkan sorotan soal kesejahteraan tenaga pendidik honorer.",
  "takeaway": "Kasus ini menggambarkan persoalan ketenagakerjaan di sektor pendidikan, khususnya ketimpangan pembayaran upah pekerja honorer yang masih sering terjadi di daerah.",
  "terbit": "2026-11-14T10:21:23+00:00"
 },
 {
  "id": "0fEiZPL62U8",
  "title": "Target Pajak Kurang Rp514 Triliun, Menkeu Minta Dukungan Masyarakat",
  "category": "Makroekonomi",
  "program": "OneNews Update",
  "summary": "Menteri Keuangan Suahasil Nazara meminta dukungan masyarakat untuk mengamankan target penerimaan pajak tahun anggaran 2026, setelah realisasi pajak tercatat kurang Rp514 triliun dari target.",
  "takeaway": "Kekurangan penerimaan pajak sebesar itu menyangkut ruang fiskal pemerintah untuk belanja dan program tahun depan, sehingga penting dipantau pembaca ekonomi.",
  "terbit": "2026-11-14T08:00:40+00:00"
 },
 {
  "id": "HLKO-HUZy5U",
  "title": "GAPKI Gelar Konferensi Sawit Terbesar di Dunia di Bali",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "GAPKI menggelar Indonesian Palm Oil Conference (IPOC) 2026 di Bali mulai 12 November 2026, sekaligus membahas proyeksi harga sawit untuk 2027.",
  "takeaway": "Forum ini penting bagi pembaca ekonomi karena menjadi acuan pelaku industri sawit dalam memproyeksikan harga komoditas unggulan ekspor Indonesia.",
  "terbit": "2026-11-13T14:34:21+00:00"
 },
 {
  "id": "buOcnG1FMOU",
  "title": "Kadin Gelar Monthly Economic Diplomatic Breakfast",
  "category": "Bisnis",
  "program": "Kabar Utama",
  "summary": "Kadin Indonesia menggelar forum rutin bulanan Monthly Economic Diplomatic Breakfast bersama sejumlah duta besar untuk membahas kerja sama ekonomi.",
  "takeaway": "Forum ini relevan karena menjadi wadah dialog rutin pelaku usaha dengan perwakilan negara sahabat demi memperkuat peluang investasi dan perdagangan.",
  "terbit": "2026-11-13T14:33:51+00:00"
 },
 {
  "id": "AtgNTuySIYQ",
  "title": "Ekosistem Usaha Perikanan dari Nelayan ke Pasar di Ciwaru",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "KDMP Ciwaru di Sukabumi membangun ekosistem usaha perikanan yang menghubungkan nelayan, pengelolaan hasil tangkapan, hingga distribusinya ke pasar.",
  "takeaway": "Model ekosistem usaha perikanan berbasis desa ini memberi gambaran konkret soal penguatan UMKM di sektor kelautan.",
  "terbit": "2026-11-13T12:00:28+00:00"
 },
 {
  "id": "atQbc-E2nmk",
  "title": "Jensen Huang Lepas Saham Nvidia, Kini Kuasai 3,5 Persen",
  "category": "Pasar Modal",
  "program": "OneNews Update",
  "summary": "Pendiri Nvidia Jensen Huang kini tercatat memiliki 3,5 persen saham perusahaan tersebut, dengan kekayaan sekitar US$151,2 miliar atau setara Rp2.520 triliun menurut data Forbes.",
  "takeaway": "Perubahan kepemilikan saham ini penting diikuti investor karena menyangkut struktur kendali salah satu perusahaan teknologi paling berpengaruh di dunia.",
  "terbit": "2026-11-13T06:45:35+00:00"
 },
 {
  "id": "jIQoPQK50Bo",
  "title": "Harga Cabai dan Bawang Naik Jelang Nataru",
  "category": "Makroekonomi",
  "program": "AKIS",
  "summary": "Harga cabai, bawang merah, dan bawang putih naik akibat kemarau panjang dan tingginya permintaan menjelang Natal dan Tahun Baru.",
  "takeaway": "Kenaikan harga pangan ini berpotensi menambah tekanan inflasi dan mengurangi daya beli masyarakat di akhir tahun.",
  "terbit": "2026-11-13T06:27:33+00:00"
 },
 {
  "id": "wObqzKq4ofQ",
  "title": "Harga Kedelai dan Plastik Naik, Perajin Tempe Kesulitan",
  "category": "UMKM",
  "program": "AKIS",
  "summary": "Kenaikan harga kedelai dan plastik kemasan menekan daya beli dan akses perajin tempe di Jombang terhadap bahan baku utama mereka.",
  "takeaway": "Kasus ini memperlihatkan bagaimana lonjakan harga bahan baku langsung memukul pelaku UMKM di sektor pangan.",
  "terbit": "2026-11-13T06:26:31+00:00"
 },
 {
  "id": "dFlqBH8Ngds",
  "title": "Kemenekraf Gelar Seminar Industri Gim di Batam",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Kementerian Ekonomi Kreatif menggelar tiga workshop industri gim di Politeknik Negeri Batam, menyasar mahasiswa, pemuda, dan pelaku ekonomi kreatif setempat.",
  "takeaway": "Menggambarkan upaya pemerintah mendorong ekonomi kreatif sektor gim sebagai salah satu sumber pertumbuhan industri baru.",
  "terbit": "2026-11-11T09:20:26+00:00"
 },
 {
  "id": "kA9Pgfx-E8g",
  "title": "KPI Dorong Pengawasan Ketat terhadap Platform Digital",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "KPI mendorong regulasi yang lebih adil agar lembaga penyiaran konvensional dan platform media digital bersaing secara setara di industri media.",
  "takeaway": "Menyentuh isu persaingan usaha yang berdampak pada iklim bisnis industri penyiaran dan platform digital nasional.",
  "terbit": "2026-11-11T09:12:52+00:00"
 },
 {
  "id": "ZsYNkE-W1Zw",
  "title": "Injourney Airports dan BP2MI Perkuat Dukungan Pekerja Migran",
  "category": "Ketenagakerjaan",
  "program": "Kabar Merah Putih",
  "summary": "InJourney Airports menjalin kerja sama dengan Kementerian Pelindungan Pekerja Migran Indonesia untuk mendukung layanan bagi pekerja migran, bertepatan dengan Hari Pahlawan 2026.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut tata kelola ketenagakerjaan pekerja migran yang digarap BUMN pengelola bandara.",
  "terbit": "2026-11-11T09:00:10+00:00"
 },
 {
  "id": "TdfYhS_30B4",
  "title": "KDMP Desa Ciwaru Sukabumi Dorong Penguatan Ekonomi Nelayan",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Pembentukan dan optimalisasi Koperasi Desa/Masyarakat Pesisir di Desa Ciwaru, Kecamatan Ciemas, Kabupaten Sukabumi, menjadi langkah strategis memperkuat kemandirian ekonomi nelayan setempat.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti penguatan koperasi sebagai penggerak ekonomi di sektor perikanan dan wilayah pesisir.",
  "terbit": "2026-11-10T15:56:05+00:00"
 },
 {
  "id": "GMW_tPJ6Jh8",
  "title": "Mendag RI Perluas Ekspor Produk Makanan ke Australia",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Perdagangan Budi Santoso mendorong pelaku usaha domestik memanfaatkan perjanjian dagang internasional untuk memperluas ekspor produk makanan ke Australia.",
  "takeaway": "Perluasan akses pasar ekspor ini relevan bagi pelaku usaha yang ingin menjajaki pasar Australia di tengah upaya diversifikasi tujuan ekspor nasional.",
  "terbit": "2026-11-10T09:19:55+00:00"
 },
 {
  "id": "HL8fqBw8HmM",
  "title": "Pemerintah Finalisasi Subsidi Upah Pekerja Rp300.000 per Bulan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah sedang memfinalisasi penyaluran bantuan subsidi upah atau BSU senilai Rp300.000 per bulan bagi para pekerja.",
  "takeaway": "Kebijakan ini langsung berdampak pada daya beli pekerja dan menjadi penanda arah stimulus ekonomi pemerintah.",
  "terbit": "2026-11-10T09:19:29+00:00"
 },
 {
  "id": "Nhrf-VRVfxQ",
  "title": "Kemenparekraf Dorong Pengembangan Industri Gim di Batam",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Kementerian Pariwisata dan Ekonomi Kreatif menggelar seminar industri gim di Batam untuk mendorong keterampilan digital, termasuk pemanfaatan kecerdasan buatan dalam pemasaran produk.",
  "takeaway": "Penguatan ekosistem ekonomi kreatif digital berpotensi membuka peluang usaha dan lapangan kerja baru di sektor industri gim.",
  "terbit": "2026-11-10T09:18:28+00:00"
 },
 {
  "id": "V8SVau0KD8M",
  "title": "RI Pangkas Jatah Ekspor Gas ke Singapura",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Kementerian ESDM mengalihkan sebagian alokasi ekspor gas bumi dari Singapura untuk memenuhi kebutuhan dalam negeri.",
  "takeaway": "Kebijakan ini mencerminkan prioritas pemerintah terhadap ketahanan pasokan energi domestik di tengah kebutuhan gas yang terus bertambah.",
  "terbit": "2026-11-10T09:15:06+00:00"
 },
 {
  "id": "vLMgBt9vyQI",
  "title": "Menko Airlangga Ingatkan Perbankan Perkuat Keamanan Siber",
  "category": "Perbankan",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Koordinator Bidang Perekonomian Airlangga Hartarto mengingatkan seluruh sektor perbankan untuk segera memperkuat sistem keamanan siber.",
  "takeaway": "Ketahanan siber perbankan menjadi isu penting bagi stabilitas sistem keuangan dan kepercayaan nasabah.",
  "terbit": "2026-11-10T09:12:04+00:00"
 },
 {
  "id": "6nBnM8ZBx4s",
  "title": "Gentengisasi Dorong UMKM dan Ekonomi Bergerak",
  "category": "UMKM",
  "program": "AKIM",
  "summary": "Program Gentengisasi yang digagas Presiden Prabowo Subianto melalui Kementerian Perumahan dan Kawasan Permukiman dinilai turut menggerakkan UMKM dan roda ekonomi di tingkat daerah.",
  "takeaway": "Menarik bagi pembaca ekonomi karena menunjukkan bagaimana program perumahan pemerintah bisa berdampak langsung pada pertumbuhan UMKM.",
  "terbit": "2026-11-09T12:56:01+00:00"
 },
 {
  "id": "K34b2ZNITh4",
  "title": "Upaya BP Batam Modernisasi Terminal Peti Kemas",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "BP Batam mendapat penghargaan atas modernisasi Pelabuhan Batu Ampar dan inovasi layanan investasi, yang disebut meningkatkan efisiensi logistik di Batam.",
  "takeaway": "Modernisasi pelabuhan ini relevan bagi pembaca ekonomi karena menyangkut efisiensi logistik dan daya saing investasi di kawasan Batam.",
  "terbit": "2026-11-09T09:38:51+00:00"
 },
 {
  "id": "vbCeN7Z6pgU",
  "title": "Harga Tepung Tapioka Naik Hampir 100 Persen",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Harga sejumlah bahan pangan melonjak di beberapa daerah, dengan harga tepung tapioka di Yogyakarta naik hampir 100 persen sehingga pedagang terpaksa memperkecil ukuran dagangan.",
  "takeaway": "Lonjakan harga bahan pangan ini penting bagi pembaca ekonomi karena berkaitan langsung dengan inflasi dan daya beli masyarakat.",
  "terbit": "2026-11-09T09:37:43+00:00"
 },
 {
  "id": "OlEMGlYVJ7M",
  "title": "Bank Indonesia Gelar Capacity Building untuk Jurnalis",
  "category": "Moneter",
  "program": "Kabar Merah Putih",
  "summary": "Bank Indonesia menggelar kegiatan capacity building bagi 41 jurnalis media nasional di Sabang, Aceh, yang membahas ekonomi regional dan potensi daerah tersebut.",
  "takeaway": "Kegiatan ini relevan bagi pembaca ekonomi karena menyoroti upaya Bank Indonesia memperkuat pemahaman tentang ekonomi regional dan potensi daerah seperti Sabang.",
  "terbit": "2026-11-09T09:35:55+00:00"
 },
 {
  "id": "nFT0pcs-bTE",
  "title": "Harga Tepung Naik, Penjual Kue Terpaksa Naikkan Harga Jual",
  "category": "UMKM",
  "program": "Apa Kabar Indonesia Siang",
  "summary": "Kenaikan harga tepung terigu dan tapioka di berbagai daerah membebani pelaku UMKM kuliner, khususnya perajin kue, hingga memaksa mereka menaikkan harga jual produknya.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menunjukkan bagaimana lonjakan harga bahan baku langsung menekan daya tahan usaha mikro dan kecil.",
  "terbit": "2026-11-09T07:25:58+00:00"
 },
 {
  "id": "O4xlNS1SI50",
  "title": "BPS Jelaskan Alasan Bekerja 1 Jam Sepekan Tetap Dihitung",
  "category": "Ketenagakerjaan",
  "program": "OneNews Update",
  "summary": "Badan Pusat Statistik menjelaskan metodologi di balik definisi penduduk bekerja, termasuk alasan seseorang yang hanya bekerja satu jam dalam sepekan tetap masuk kategori tersebut.",
  "takeaway": "Penting bagi pembaca yang ingin memahami cara membaca data ketenagakerjaan dan tingkat pengangguran yang rutin dirilis BPS.",
  "terbit": "2026-11-09T07:12:18+00:00"
 },
 {
  "id": "25K-cm2npaw",
  "title": "Aturan Baru BSU 2026: Pekerja Gaji Atas Rp3,5 Juta Bisa Dapat Subsidi",
  "category": "Ketenagakerjaan",
  "program": "OneNews Update",
  "summary": "Pekerja dengan gaji di atas Rp3,5 juta disebut masih berpeluang memenuhi syarat sebagai penerima Bantuan Subsidi Upah atau BSU 2026 berdasarkan aturan terbaru dari pemerintah.",
  "takeaway": "Informasi ini relevan bagi pekerja yang ingin memastikan kelayakan mereka menerima subsidi upah tahun depan.",
  "terbit": "2026-11-08T09:30:07+00:00"
 },
 {
  "id": "zh2MBG9HTj0",
  "title": "Pemerintah Luncurkan Program Gentengisasi dan Kredit Rumah",
  "category": "Bisnis",
  "program": "AKAP tvOne",
  "summary": "Kementerian Perumahan dan Kawasan Permukiman memulai program gentengisasi dengan mengirim 2,4 juta genteng ke sejumlah daerah, disertai skema kredit rumah bagi masyarakat.",
  "takeaway": "Program ini menyangkut kebijakan pembiayaan perumahan yang berdampak pada sektor perbankan dan industri material bangunan.",
  "terbit": "2026-11-08T09:29:21+00:00"
 },
 {
  "id": "UEy6H7kTbfI",
  "title": "KDMP Desa Kembang Dorong Pemberdayaan Petani Lokal",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Koperasi Desa Merah Putih di Desa Kembang, Kulonprogo, Yogyakarta, diharapkan menjadi solusi atas berbagai tantangan yang dihadapi petani setempat.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti peran koperasi desa dalam memperkuat pemberdayaan ekonomi dan daya saing petani di tingkat lokal.",
  "terbit": "2026-11-06T15:21:00+00:00"
 },
 {
  "id": "uaQVmk3NHFc",
  "title": "Pemerintah dan DPR Bahas Pengangkatan PPPK Penuh Waktu",
  "category": "Ketenagakerjaan",
  "program": "Kabar Petang",
  "summary": "Pemerintah dan DPR menyepakati perubahan status pegawai P3K paruh waktu menjadi P3K penuh waktu, langkah yang berdampak pada anggaran negara dan kesejahteraan tenaga kerja di sektor pemerintahan.",
  "takeaway": "Perubahan status kepegawaian ini relevan bagi pembaca karena menyangkut anggaran negara dan prospek kesejahteraan ribuan tenaga kerja sektor publik.",
  "terbit": "2026-11-06T10:23:23+00:00"
 },
 {
  "id": "_-0MCUGj8HE",
  "title": "Ekonomi Indonesia Tumbuh 5,47 Persen di Kuartal III 2026",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Pertumbuhan ekonomi Indonesia pada kuartal III 2026 tercatat 5,47 persen secara tahunan, naik dari 5,29 persen pada kuartal sebelumnya.",
  "takeaway": "Data pertumbuhan domestik bruto ini menjadi acuan utama untuk menilai arah kebijakan ekonomi makro pemerintah di sisa tahun.",
  "terbit": "2026-11-06T08:42:49+00:00"
 },
 {
  "id": "lEwdsTC0dSo",
  "title": "Pemerintah Percepat Pembangunan Kawasan Swasembada Pangan dan Energi",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah mempercepat penyusunan rencana induk Kawasan Swasembada Pangan, Energi, dan Air Nasional di empat provinsi.",
  "takeaway": "Proyek strategis ini relevan bagi pembaca karena menyangkut arah investasi dan ketahanan pangan serta energi nasional.",
  "terbit": "2026-11-06T08:41:05+00:00"
 },
 {
  "id": "SXSTX6n-ypI",
  "title": "Pajak PPN 11 Persen untuk Pembalut Picu Perdebatan Publik",
  "category": "Makroekonomi",
  "program": "IBF",
  "summary": "Pengenaan Pajak Pertambahan Nilai efektif 11 persen atas pembalut wanita menuai kritik publik karena produk ini dianggap kebutuhan biologis esensial, bukan barang mewah yang semestinya dikenai pajak tinggi.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut kebijakan perpajakan yang berdampak langsung pada daya beli dan akses kebutuhan dasar perempuan.",
  "terbit": "2026-11-05T13:00:35+00:00"
 },
 {
  "id": "ppbjweTb_JI",
  "title": "Pemerintah Siapkan Program Pembelian Telur untuk Peternak Mikro",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah melalui Perum Bulog dan ID Food menyiapkan program pembelian telur ayam dari peternak mikro dan rakyat senilai total Rp30 miliar secara bertahap hingga Desember.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut kebijakan stabilisasi harga pangan dan dukungan permodalan bagi pelaku usaha mikro di sektor peternakan.",
  "terbit": "2026-11-05T08:59:04+00:00"
 },
 {
  "id": "FN-TTLQAQ4c",
  "title": "Polemik PPN 11 Persen pada Pembalut Wanita",
  "category": "Makroekonomi",
  "program": "IBF",
  "summary": "Pengenaan Pajak Pertambahan Nilai efektif 11 persen pada pembalut wanita menjadi sorotan karena dianggap membebani kebutuhan biologis esensial perempuan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut kebijakan fiskal atas barang kena pajak dan dampaknya pada daya beli masyarakat.",
  "terbit": "2026-11-04T16:22:40+00:00"
 },
 {
  "id": "XFGTRurXsB0",
  "title": "Komnas Perempuan Usul Revisi Aturan PPN Pembalut",
  "category": "Makroekonomi",
  "program": "IBF",
  "summary": "Komnas Perempuan mendorong revisi kebijakan PPN atas pembalut wanita yang dinilai memberatkan karena menyasar kebutuhan dasar perempuan.",
  "takeaway": "Menunjukkan arah wacana kebijakan fiskal yang mulai mempertimbangkan aspek keadilan sosial dalam penetapan tarif pajak.",
  "terbit": "2026-11-04T15:15:25+00:00"
 },
 {
  "id": "fubdwcxSZmU",
  "title": "Tanggapan Mahasiswi soal Polemik Pajak Pembalut",
  "category": "Makroekonomi",
  "program": "IBF",
  "summary": "Kalangan mahasiswi menyuarakan keberatan atas PPN efektif 11 persen pada pembalut wanita yang dinilai memberatkan kebutuhan harian.",
  "takeaway": "Memberi gambaran reaksi publik sebagai konsumen terhadap kebijakan pajak yang berdampak langsung pada pengeluaran rumah tangga.",
  "terbit": "2026-11-04T15:14:33+00:00"
 },
 {
  "id": "1V1MWTXVp8Y",
  "title": "Polemik PPN 11 Persen pada Pembalut Wanita",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Pengenaan Pajak Pertambahan Nilai efektif 11 persen pada pembalut wanita menjadi sorotan publik karena dinilai membebani kebutuhan biologis esensial perempuan.",
  "takeaway": "Menyoroti dampak kebijakan pajak konsumsi terhadap daya beli dan kesetaraan akses kebutuhan dasar.",
  "terbit": "2026-11-04T15:03:48+00:00"
 },
 {
  "id": "HOu6QhLazRo",
  "title": "Bakom RI: PPN Pembalut Akan Dikaji Ulang",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Di tengah perdebatan publik soal PPN 11 persen pada pembalut wanita, otoritas terkait menyatakan kebijakan tersebut akan ditinjau kembali.",
  "takeaway": "Perkembangan rencana evaluasi kebijakan pajak ini relevan bagi pembaca yang mengikuti arah kebijakan fiskal pemerintah.",
  "terbit": "2026-11-04T14:57:40+00:00"
 },
 {
  "id": "MyeOqJ2zRuo",
  "title": "Ekonom: Inflasi Penyebab Kenaikan Harga Pembalut",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Prof. Telisa menjelaskan bahwa inflasi turut mendorong kenaikan harga pembalut, di tengah polemik PPN 11 persen yang dinilai memberatkan kebutuhan biologis perempuan.",
  "takeaway": "Memberi konteks makroekonomi, yakni inflasi, terhadap kenaikan harga barang kebutuhan dasar yang sedang ramai dibahas.",
  "terbit": "2026-11-04T14:43:24+00:00"
 },
 {
  "id": "F_2b1F8muIk",
  "title": "Menkeu Pastikan Stabilitas Keuangan Indonesia Tetap Terjaga",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Keuangan Suahasil Nazara menyatakan stabilitas sistem keuangan Indonesia tetap terjaga hingga triwulan III 2026, meski tekanan sempat meningkat pada Oktober akibat konflik geopolitik global.",
  "takeaway": "Pernyataan otoritas fiskal ini penting bagi pembaca untuk menilai ketahanan sistem keuangan nasional di tengah gejolak global.",
  "terbit": "2026-11-04T09:29:17+00:00"
 },
 {
  "id": "dmw__wvtWog",
  "title": "Pemerintah Minta Seluruh Kementerian Jaga Efisiensi Belanja APBN",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Keuangan Suahasil Nazara menyebut inflasi Indonesia sebesar 3,23 persen masih sesuai sasaran pemerintah, sekaligus meminta seluruh kementerian menjaga efisiensi belanja APBN.",
  "takeaway": "Data inflasi dan arahan efisiensi anggaran ini relevan bagi pembaca yang memantau kesehatan fiskal dan daya beli masyarakat.",
  "terbit": "2026-11-04T08:58:32+00:00"
 },
 {
  "id": "UmxcA1Kp7Rs",
  "title": "PT Pupuk Indonesia Bangun Ammonia Hub di Batam",
  "category": "BUMN",
  "program": "Kabar Merah Putih",
  "summary": "PT Pupuk Indonesia menjajaki pembangunan pusat industri amonia di Batam dengan memanfaatkan gas alam dari Natuna dan Gresik untuk memperkuat hilirisasi.",
  "takeaway": "Proyek ini menunjukkan langkah BUMN memperkuat hilirisasi industri kimia berbasis gas alam domestik.",
  "terbit": "2026-11-04T08:58:09+00:00"
 },
 {
  "id": "OgQuAkgo640",
  "title": "Anindya Bakrie: UMKM Kunci Keluar dari Middle Income Trap",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Ketua Umum Kadin Indonesia, Anindya Bakrie, menyatakan penguatan dan naik kelasnya UMKM menjadi kunci utama bagi Indonesia untuk keluar dari jebakan kelas menengah.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan penguatan UMKM yang berkontribusi besar terhadap struktur ekonomi domestik.",
  "terbit": "2026-11-03T16:45:53+00:00"
 },
 {
  "id": "iBtuz4dEwjc",
  "title": "DJP Tanggapi Isu Pajak Transfer Bank per 9 November 2026",
  "category": "Perbankan",
  "program": "OneNews Update",
  "summary": "Ditjen Pajak Kementerian Keuangan buka suara menanggapi ramainya isu transfer bank yang disebut akan dikenai pajak pertambahan nilai mulai 9 November 2026.",
  "takeaway": "Penting bagi nasabah perbankan dan pelaku usaha agar mendapat kepastian soal aturan pajak atas transaksi transfer bank mereka.",
  "terbit": "2026-11-03T15:55:42+00:00"
 },
 {
  "id": "mjPzauhmRtY",
  "title": "PAM JAYA Raih Penghargaan Inovasi Membangun Negeri 2026",
  "category": "BUMN",
  "program": "Inovasi Membangun Negeri",
  "summary": "PAM JAYA menerima penghargaan Inovasi Membangun Negeri 2026 atas upaya transformasi layanan air bersih yang dinilai berhasil meningkatkan kualitas layanan kepada warga Jakarta.",
  "takeaway": "Penting bagi pembaca ekonomi karena menyoroti kinerja dan inovasi badan usaha milik daerah dalam penyediaan layanan publik.",
  "terbit": "2026-11-03T10:10:28+00:00"
 },
 {
  "id": "Do5w-Cz4uP4",
  "title": "Kementerian PKP Catat Realisasi Anggaran Rp8,6 Triliun",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Kementerian Perumahan dan Kawasan Permukiman melaporkan realisasi anggaran sebesar Rp8,6 triliun sebagai bagian dari pelaksanaan program dan kegiatan kementerian.",
  "takeaway": "Angka realisasi anggaran ini relevan bagi pembaca untuk memantau kinerja belanja pemerintah di sektor perumahan dan permukiman.",
  "terbit": "2026-11-03T09:21:56+00:00"
 },
 {
  "id": "YXhNqgtVbmU",
  "title": "KKP Matangkan Kampung Nelayan Merah Putih untuk Dorong Ekonomi Nelayan",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Kementerian Kelautan dan Perikanan terus mematangkan Program Kampung Nelayan Merah Putih sebagai upaya mendorong peningkatan ekonomi masyarakat nelayan.",
  "takeaway": "Menunjukkan arah kebijakan pemerintah dalam memberdayakan ekonomi sektor perikanan dan masyarakat pesisir.",
  "terbit": "2026-11-03T09:02:25+00:00"
 },
 {
  "id": "JvZFTOm8e4s",
  "title": "Presiden Prabowo Gelar Ratas Bahas Kondisi Ekonomi di Istana",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto memimpin rapat terbatas bidang ekonomi bersama sejumlah menteri kabinet dan kepala lembaga di Istana Kepresidenan, Jakarta.",
  "takeaway": "Rapat tingkat tinggi ini penting diikuti karena berpotensi menjadi acuan arah kebijakan ekonomi pemerintah ke depan.",
  "terbit": "2026-11-03T08:29:48+00:00"
 },
 {
  "id": "hhmATb2CzUQ",
  "title": "Wapres Gibran Rakabuming Raka Dialog dengan Petani Kakao di Mamuju",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Presiden Gibran Rakabuming Raka berdialog dengan para petani kakao di Mamuju, Sulawesi Barat, membahas sejumlah hal terkait komoditas kakao.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut nasib petani dan komoditas kakao yang menjadi salah satu andalan ekspor Indonesia.",
  "terbit": "2026-11-03T08:22:40+00:00"
 },
 {
  "id": "OK2y12-bjTs",
  "title": "Presiden Prabowo Pimpin Ratas Bahas Perkembangan Ekonomi",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto memimpin rapat terbatas bidang ekonomi di Istana Merdeka, Jakarta, Senin, 2 November 2026, dengan dihadiri sejumlah menteri dan kepala badan.",
  "takeaway": "Rapat ini layak disimak karena bisa memberi gambaran arah kebijakan ekonomi pemerintah dalam waktu dekat.",
  "terbit": "2026-11-02T12:09:29+00:00"
 },
 {
  "id": "HEBrnjMEN3U",
  "title": "KADIN Dorong Perempuan Pengusaha Perkuat Ekonomi",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Kamar Dagang dan Industri Indonesia menyatakan dukungan terhadap Musyawarah Nasional X Ikatan Wanita Pengusaha Indonesia sebagai upaya mendorong peran pengusaha perempuan dalam penguatan ekonomi nasional.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti peran pengusaha perempuan dan UMKM dalam mendukung pertumbuhan ekonomi nasional.",
  "terbit": "2026-11-02T09:34:51+00:00"
 },
 {
  "id": "MWhh4s9pcHY",
  "title": "OJK Perkuat Penegakan Hukum di Pasar Modal",
  "category": "Pasar Modal",
  "program": "Kabar Siang",
  "summary": "Otoritas Jasa Keuangan menegaskan komitmennya memperkuat penegakan hukum di sektor pasar modal lewat sanksi yang tegas, konsisten, dan proporsional untuk melindungi investor.",
  "takeaway": "Penegakan hukum yang konsisten di pasar modal menjadi indikator penting bagi kepercayaan investor dan kesehatan pasar keuangan domestik.",
  "terbit": "2026-11-01T06:00:52+00:00"
 },
 {
  "id": "oC5j8dANeMI",
  "title": "Perjalanan Bisnis Puspo Wardoyo dari Warung ke Tanah Suci",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Puspo Wardoyo membangun usahanya dari warung sederhana hingga menjadi Wong Solo Group, dan kini mengembangkan lini bisnis baru bernama MakanKu melalui PT Halalan Thayyiban Indonesia.",
  "takeaway": "Kisah ekspansi usaha ini relevan sebagai contoh perjalanan bisnis kuliner dari skala UMKM menjadi grup usaha yang lebih besar.",
  "terbit": "2026-11-01T07:00:03+00:00"
 },
 {
  "id": "8b2t24V2BH4",
  "title": "PT Xaviera Global Synergy Ubah Sampah Jadi Energi",
  "category": "Energi",
  "program": "Inovasi Membangun Negeri",
  "summary": "PT Xaviera Global Synergy mendapat penghargaan Inovasi Membangun Negeri 2026 atas inovasi mengolah sampah menjadi sumber energi dan nilai ekonomi baru.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti model bisnis energi terbarukan berbasis pengolahan sampah.",
  "terbit": "2026-10-31T15:37:19+00:00"
 },
 {
  "id": "uvIlep9dQag",
  "title": "BTN Hadirkan Inovasi Layanan Perumahan Terintegrasi",
  "category": "Perbankan",
  "program": "Inovasi Membangun Negeri",
  "summary": "PT Bank Tabungan Negara meraih penghargaan Inovasi Membangun Negeri 2026 atas pengembangan layanan perumahan yang lebih mudah, praktis, dan terintegrasi bagi nasabah.",
  "takeaway": "Penting bagi pembaca ekonomi karena menunjukkan arah inovasi perbankan nasional di segmen pembiayaan perumahan.",
  "terbit": "2026-10-31T15:26:35+00:00"
 },
 {
  "id": "fP0QrwQcLCk",
  "title": "Telkomsel Tingkatkan Pengalaman Digital Lewat Veronica AI",
  "category": "Teknologi",
  "program": "Inovasi Membangun Negeri",
  "summary": "Telkomsel menerima penghargaan Inovasi Membangun Negeri 2026 atas pengembangan asisten digital Veronica AI untuk meningkatkan pengalaman pelanggan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena memperlihatkan strategi perusahaan telekomunikasi memanfaatkan AI untuk daya saing bisnis.",
  "terbit": "2026-10-31T15:25:41+00:00"
 },
 {
  "id": "I3PTDpqIlzs",
  "title": "Insentif Fiskal Rp1 Triliun untuk Daerah Berkinerja Baik",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Wakil Menteri Dalam Negeri Bima Arya Sugiarto menegaskan insentif fiskal Rp1 triliun untuk daerah berkinerja baik bukan dana khusus program Makan Bergizi Gratis.",
  "takeaway": "Relevan bagi pembaca karena menyangkut kejelasan skema insentif fiskal dan alokasi anggaran daerah dari pemerintah pusat.",
  "terbit": "2026-10-31T13:32:46+00:00"
 },
 {
  "id": "OPb1eQGui74",
  "title": "Italia Dilanda Demo Besar Akibat Biaya Hidup Tinggi",
  "category": "Global",
  "program": "Onenews Update",
  "summary": "Puluhan ribu pelajar dan pekerja turun ke jalan di berbagai wilayah Italia pada Jumat (30/10) sebagai respons atas tekanan biaya hidup yang terus meningkat.",
  "takeaway": "Menunjukkan dampak sosial dari tekanan inflasi dan biaya hidup, isu yang juga relevan bagi pembaca ekonomi global.",
  "terbit": "2026-10-31T13:00:14+00:00"
 },
 {
  "id": "esz4Qyy2oAE",
  "title": "Hashim Ingatkan Risiko Rupiah Tembus Rp22.000 per Dolar AS",
  "category": "Moneter",
  "program": "OneNews Update",
  "summary": "Ketua Dewan Penasihat Kadin Indonesia, Hashim Djojohadikusumo, memperingatkan potensi pelemahan rupiah hingga menyentuh Rp22.000 per dolar AS terkait isu klasifikasi MSCI terhadap pasar modal Indonesia.",
  "takeaway": "Peringatan ini layak disimak karena menyangkut risiko stabilitas nilai tukar rupiah yang bisa memengaruhi biaya impor dan arus investasi asing.",
  "terbit": "2026-10-31T11:30:04+00:00"
 },
 {
  "id": "O3QkCSXebAs",
  "title": "Wamendagri: Insentif Fiskal Rp1 Triliun Bukan Khusus MBG",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Wakil Menteri Dalam Negeri Bima Arya Sugiarto menegaskan anggaran insentif fiskal sebesar Rp1 triliun bukan dana khusus untuk program Makan Bergizi Gratis, melainkan untuk daerah secara umum.",
  "takeaway": "Klarifikasi ini penting bagi pembaca karena menyangkut arah penggunaan anggaran insentif fiskal daerah yang bersumber dari APBN.",
  "terbit": "2026-10-31T11:21:04+00:00"
 },
 {
  "id": "5jpeq_-gBZs",
  "title": "Hilirisasi Peternakan di Jawa Timur",
  "category": "Industri",
  "program": "Ruang Parlemen",
  "summary": "Hilirisasi sektor peternakan di Jawa Timur didorong untuk meningkatkan nilai tambah produk daging, susu, dan telur, tidak hanya berhenti pada tahap produksi.",
  "takeaway": "Topik ini relevan bagi pembaca ekonomi karena menyangkut strategi penguatan nilai tambah sektor pangan di tingkat daerah.",
  "terbit": "2026-10-31T07:51:44+00:00"
 },
 {
  "id": "lyWxmbC9PtQ",
  "title": "Bus Trans Sulsel Hadir dengan Tarif Terjangkau",
  "category": "Bisnis",
  "program": "Bisnis Bareng Orang Hebat",
  "summary": "Bus Trans Sulsel diluncurkan sebagai upaya membangun sistem transportasi publik yang terintegrasi di Sulawesi Selatan dengan tarif yang terjangkau bagi masyarakat.",
  "takeaway": "Peluncuran layanan ini penting bagi pembaca ekonomi karena terkait investasi infrastruktur transportasi dan efisiensi mobilitas masyarakat daerah.",
  "terbit": "2026-10-31T07:30:12+00:00"
 },
 {
  "id": "6751r7rti5E",
  "title": "BP Batam Raih Penghargaan atas Optimalisasi Investasi dan Infrastruktur",
  "category": "BUMN",
  "program": "Inovasi Membangun Negeri",
  "summary": "BP Batam mendapat penghargaan atas keberhasilan mengoptimalkan investasi dan infrastruktur, seiring klaim pertumbuhan ekonomi di kawasan yang dikelolanya.",
  "takeaway": "Relevan bagi pembaca karena menyoroti kinerja badan pengelola kawasan ekonomi strategis dalam menarik investasi.",
  "terbit": "2026-10-30T22:00:03+00:00"
 },
 {
  "id": "_JaeSGQ_Su4",
  "title": "Program Makassar Berjasa Lindungi Pekerja Rentan dengan Jaminan Sosial",
  "category": "Ketenagakerjaan",
  "program": "Inovasi Membangun Negeri",
  "summary": "Pemkot Makassar menjalankan program Makassar Berjasa, yakni pemberian jaminan sosial bagi pekerja rentan di kota tersebut.",
  "takeaway": "Penting bagi pembaca karena menunjukkan upaya perlindungan sosial bagi pekerja informal yang selama ini minim jaminan.",
  "terbit": "2026-10-30T18:00:08+00:00"
 },
 {
  "id": "aekCKMkfGo8",
  "title": "Kinerja Ekspor Terus Bersinar, Indonesia Punya Prospek Cerah",
  "category": "Makroekonomi",
  "program": "Kabar Khusus",
  "summary": "Menteri Keuangan memaparkan kondisi ekonomi Indonesia di hadapan pengurus Kadin, dengan pemerintah menargetkan pertumbuhan ekonomi 6 persen dan investasi tumbuh 7 persen pada 2027.",
  "takeaway": "Paparan ini relevan karena menunjukkan arah target pertumbuhan ekonomi dan investasi pemerintah untuk beberapa tahun ke depan.",
  "terbit": "2026-10-30T18:16:14+00:00"
 },
 {
  "id": "5pRTges6jI0",
  "title": "Menkeu Jelaskan Kondisi Ekonomi Indonesia Jangka Panjang",
  "category": "Makroekonomi",
  "program": "Kabar Khusus",
  "summary": "Dalam Rapimnas Kadin Indonesia, Menteri Keuangan memaparkan proyeksi ekonomi nasional jangka panjang, termasuk target pertumbuhan 6 persen dan investasi 7 persen pada 2027.",
  "takeaway": "Pernyataan resmi ini memberi gambaran arah kebijakan fiskal dan investasi pemerintah ke depan.",
  "terbit": "2026-10-30T17:40:04+00:00"
 },
 {
  "id": "vLq4Oe5ktQk",
  "title": "Industri Indonesia Melaju, Lampaui Pertumbuhan Ekonomi Nasional",
  "category": "Industri",
  "program": "Kabar Khusus",
  "summary": "Rapimnas Kadin menjadi forum konsolidasi antara pemerintah dan dunia usaha, dengan sektor industri tercatat tumbuh lebih tinggi dibandingkan pertumbuhan ekonomi nasional.",
  "takeaway": "Data pertumbuhan industri yang melampaui ekonomi nasional menjadi indikator arah kebijakan sektor usaha ke depan.",
  "terbit": "2026-10-30T16:55:20+00:00"
 },
 {
  "id": "TDIha7ZoP48",
  "title": "Sinergi Pemerintah dan Kadin Perkuat Ekonomi Nasional",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Pemerintah dan Kadin memperkuat sinergi untuk menjaga kestabilan bisnis dan mendorong roda perekonomian nasional di tengah ketidakpastian finansial global.",
  "takeaway": "Relevan karena menggambarkan arah kolaborasi pemerintah dan dunia usaha dalam menghadapi tekanan ekonomi global.",
  "terbit": "2026-10-30T16:43:44+00:00"
 },
 {
  "id": "HJ_cgDE81wo",
  "title": "Xaviera Global Kembangkan Sistem Pengolahan Sampah Terintegrasi",
  "category": "Industri",
  "program": "Inovasi Membangun Negeri",
  "summary": "PT Xaviera Global Synergi meraih penghargaan atas inovasi model usaha berkelanjutan melalui sistem cyber waste untuk pengolahan sampah terintegrasi.",
  "takeaway": "Menunjukkan bagaimana inovasi model bisnis berkelanjutan dapat menjadi nilai tambah bagi sektor industri pengelolaan limbah.",
  "terbit": "2026-10-30T16:30:36+00:00"
 },
 {
  "id": "vTLknbeeRaw",
  "title": "Perlindungan Industri Dalam Negeri Harus Diperkuat",
  "category": "UMKM",
  "program": "Kabar Khusus",
  "summary": "Menteri Perdagangan Budi Santoso memaparkan strategi mendorong UMKM menembus pasar global, dengan nilai transaksi program UMKM Bisa Ekspor mencapai US$360 juta sejak Januari.",
  "takeaway": "Penting bagi pembaca ekonomi karena menunjukkan capaian konkret program ekspor UMKM sekaligus arah kebijakan perlindungan industri dalam negeri.",
  "terbit": "2026-10-30T16:10:58+00:00"
 },
 {
  "id": "XM9WuiAX7HU",
  "title": "UMKM Naik Kelas, Kunci Ekonomi Kerakyatan Mendunia",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Rapimnas Kadin menegaskan bahwa UMKM naik kelas menjadi syarat penting bagi ekonomi kerakyatan Indonesia untuk bisa mendunia, sebagai forum konsolidasi kebijakan pemerintah dan dunia usaha.",
  "takeaway": "Menyoroti arah kebijakan Kadin dalam mendorong UMKM sebagai pilar pertumbuhan ekonomi nasional.",
  "terbit": "2026-10-30T16:06:49+00:00"
 },
 {
  "id": "whW9C0xwdP4",
  "title": "Investasi Berkualitas dan SDM Dorong Ekonomi Indonesia",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Strategi penguatan ekonomi Indonesia menyoroti pergeseran ke investasi berkualitas tinggi yang didukung peningkatan sumber daya manusia, bukan sekadar pertumbuhan modal.",
  "takeaway": "Relevan karena membahas arah kebijakan investasi yang berdampak pada kualitas pertumbuhan ekonomi jangka panjang.",
  "terbit": "2026-10-30T16:00:01+00:00"
 },
 {
  "id": "SYYUOhF6i74",
  "title": "Hashim Djojohadikusumo Luruskan Narasi Utang Negara",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Ketua Dewan Penasihat Kadin Indonesia, Hashim Djojohadikusumo, memaparkan tantangan dan potensi ekonomi nasional sekaligus meluruskan narasi soal utang negara.",
  "takeaway": "Penting bagi pembaca yang ingin memahami perspektif pelaku usaha mengenai isu fiskal utang negara.",
  "terbit": "2026-10-30T15:55:14+00:00"
 },
 {
  "id": "-auQXZyJNik",
  "title": "Lanskap Investasi Indonesia Terungkap dalam Data Terkini",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Data statistik dan fakta lapangan terbaru menyoroti stabilitas makroekonomi, kebijakan hilirisasi komoditas, dan pembangunan infrastruktur sebagai penopang investasi Indonesia.",
  "takeaway": "Memberi gambaran data terkini yang relevan bagi pembaca yang mengikuti tren investasi dan kebijakan hilirisasi di Indonesia.",
  "terbit": "2026-10-30T15:49:23+00:00"
 },
 {
  "id": "RUTA-G9PZS0",
  "title": "Anindya Bakrie: Kedaulatan Pangan-Energi Kunci Indonesia",
  "category": "Energi",
  "program": "tvOneNews",
  "summary": "Ketua Umum Kadin Indonesia, Anindya Bakrie, menegaskan pentingnya kedaulatan pangan dan energi di tengah ketidakpastian global dalam Rapimnas Kadin 2026.",
  "takeaway": "Relevan karena mengangkat isu ketahanan pangan dan energi sebagai agenda strategis dunia usaha nasional.",
  "terbit": "2026-10-30T15:29:51+00:00"
 },
 {
  "id": "Eo7fDZoPUS4",
  "title": "Kadin Siapkan Strategi Baru Perkuat Ekonomi Nasional",
  "category": "Bisnis",
  "program": "tvOneNews",
  "summary": "Kamar Dagang dan Industri Indonesia menyiapkan langkah strategis untuk memperkuat ekosistem dunia usaha dan mendorong pertumbuhan ekonomi nasional ke depan.",
  "takeaway": "Menggambarkan arah kebijakan dunia usaha yang berpengaruh terhadap prospek pertumbuhan ekonomi nasional.",
  "terbit": "2026-10-30T15:07:12+00:00"
 },
 {
  "id": "JLZ0X1B1Hhg",
  "title": "Skinsol Raih Penghargaan Inovasi Skincare Berbasis RnD",
  "category": "Industri",
  "program": "Inovasi Membangun Negeri",
  "summary": "Skinsol meraih penghargaan Inovasi Membangun Negeri 2026 atas formulasi skincare berbasis riset dan pengembangan dengan bahan aktif premium berkelanjutan.",
  "takeaway": "Penghargaan ini mencerminkan arah investasi riset dan inovasi produk di industri kosmetik dalam negeri yang relevan bagi pelaku usaha consumer goods.",
  "terbit": "2026-10-30T13:00:22+00:00"
 },
 {
  "id": "0bVTTmF6ZsI",
  "title": "Hilirisasi Nikel hingga Kelapa Jadi Andalan Ekspor Indonesia",
  "category": "Industri",
  "program": "tvOneNews",
  "summary": "Rapimnas Kadin 2026 menyoroti hilirisasi nikel dan kelapa sebagai andalan ekspor Indonesia, dalam forum konsolidasi pemerintah dan dunia usaha merumuskan arah kebijakan ekonomi.",
  "takeaway": "Menggambarkan arah kebijakan hilirisasi yang memengaruhi struktur ekspor nasional.",
  "terbit": "2026-10-30T11:55:37+00:00"
 },
 {
  "id": "NSivV11wBvo",
  "title": "Ekspor Industri Pengolahan Tembus US$159,55 Miliar",
  "category": "Industri",
  "program": "tvOneNews",
  "summary": "Industri pengolahan tercatat menyumbang ekspor senilai US$159,55 miliar, dibahas dalam Rapimnas Kadin sebagai bagian perumusan arah kebijakan ekonomi bersama pemerintah.",
  "takeaway": "Angka ini menunjukkan peran sektor manufaktur sebagai andalan devisa ekspor.",
  "terbit": "2026-10-30T11:35:53+00:00"
 },
 {
  "id": "gV5HIMYAyZM",
  "title": "Kemendag Ungkap Strategi Dorong Produk Lokal Tembus Pasar Global",
  "category": "Bisnis",
  "program": "tvOneNews",
  "summary": "Kementerian Perdagangan memaparkan strategi memperluas pasar produk lokal ke kancah global dalam forum Rapimnas Kadin, ajang konsolidasi pemerintah dan dunia usaha.",
  "takeaway": "Relevan bagi pelaku usaha yang ingin memahami arah kebijakan ekspor pemerintah.",
  "terbit": "2026-10-30T11:23:15+00:00"
 },
 {
  "id": "HXlXzYeHcqU",
  "title": "Dorong Pertumbuhan Ekonomi, Kadin Siapkan Ekosistem UMKM Naik Kelas",
  "category": "UMKM",
  "program": "Kabar Petang",
  "summary": "Rapimnas Kadin menyoroti tantangan ekonomi global dan mencatat 55 persen investasi di Indonesia berasal dari dalam negeri, sembari menyiapkan ekosistem bagi UMKM agar naik kelas.",
  "takeaway": "Memberi gambaran soal komposisi investasi domestik dan dukungan bagi pelaku UMKM.",
  "terbit": "2026-10-30T11:14:31+00:00"
 },
 {
  "id": "VXT2G6LpR1s",
  "title": "Pasokan Gas Indonesia ke Singapura Dipangkas 31 MMSCFD",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Menko Bidang Hilirisasi dan Transisi Energi Bahlil Lahadalia menegaskan pengurangan ekspor gas pipa dari Indonesia ke Singapura sebesar 31 juta kaki kubik standar per hari.",
  "takeaway": "Kebijakan ini berdampak pada arah ekspor energi dan hubungan dagang gas dengan Singapura.",
  "terbit": "2026-10-30T10:54:23+00:00"
 },
 {
  "id": "101OL6VclgU",
  "title": "BTN Luncurkan SuperApps Bale, Permudah Layanan Perbankan Digital",
  "category": "Perbankan",
  "program": "Bisnis Bareng Orang Hebat",
  "summary": "BTN merilis aplikasi bale by BTN yang menyatukan berbagai layanan perbankan dalam satu platform digital sebagai bagian dari transformasi digital perseroan.",
  "takeaway": "Relevan bagi pembaca yang mengikuti perkembangan transformasi digital di sektor perbankan nasional.",
  "terbit": "2026-10-30T10:00:03+00:00"
 },
 {
  "id": "eGCQvlRbAyg",
  "title": "Rapimnas Kadin 2026: Paparan Menteri Perdagangan dan Perindustrian",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Menteri Perdagangan dan Menteri Perindustrian memaparkan arah kebijakan perdagangan dan industri dalam forum Rapat Pimpinan Nasional Kadin 2026 di Jakarta.",
  "takeaway": "Memberi gambaran arah kebijakan perdagangan dan industri pemerintah ke depan.",
  "terbit": "2026-10-30T08:35:03+00:00"
 },
 {
  "id": "9QQau7Ck1FA",
  "title": "Indonesia Pangkas Pasokan Gas ke Singapura",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah Indonesia memangkas ekspor gas bumi ke Singapura sebesar 31 juta kaki kubik standar per hari mulai 24 Oktober 2026.",
  "takeaway": "Berdampak pada hubungan dagang energi regional dan pendapatan ekspor gas nasional.",
  "terbit": "2026-10-30T09:18:27+00:00"
 },
 {
  "id": "_24EX98CgXY",
  "title": "Kadin Bahas Sejumlah Isu Penting Ekonomi di Rapimnas 2026",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Kadin Indonesia menggelar Rapat Pimpinan Nasional 2026 pada 29-30 Oktober di Jakarta untuk membahas penguatan ekonomi dan kerja sama dunia usaha.",
  "takeaway": "Menjadi indikator arah kolaborasi pemerintah dan pelaku usaha dalam penguatan ekonomi nasional.",
  "terbit": "2026-10-30T09:09:19+00:00"
 },
 {
  "id": "ojlE5oMRsTU",
  "title": "Menteri Bahlil Dipanggil Presiden Prabowo Bahas Hilirisasi Industri",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto memanggil Menteri Koordinator Bidang Hilirisasi dan Transisi Energi Bahlil Lahadalia untuk membahas hilirisasi industri nasional.",
  "takeaway": "Menyoroti arah kebijakan hilirisasi yang menjadi salah satu fokus ekonomi pemerintah saat ini.",
  "terbit": "2026-10-30T08:54:30+00:00"
 },
 {
  "id": "wzu2AMYBpVY",
  "title": "DPRD Surakarta Selesaikan Pembahasan APBD Perubahan 2026",
  "category": "Makroekonomi",
  "program": "Yogyakarta",
  "summary": "DPRD Surakarta merampungkan pembahasan APBD Perubahan 2026 yang kini menunggu evaluasi dari provinsi. DPRD menyoroti kebiasaan pergantian kebijakan di awal tahun yang kerap menghambat proses anggaran daerah.",
  "takeaway": "Pembahasan APBD Perubahan menggambarkan arah belanja dan prioritas fiskal daerah yang berdampak pada roda ekonomi lokal.",
  "terbit": "2026-10-30T07:10:13+00:00"
 },
 {
  "id": "_4AR5dvmMMo",
  "title": "Pertamina Hadirkan Inovasi Energi Berkelanjutan",
  "category": "Energi",
  "program": "Bisnis Bareng Orang Hebat",
  "summary": "Pertamina memperkenalkan sejumlah terobosan di bidang energi berkelanjutan sebagai bagian dari upaya menjaga ketahanan energi nasional.",
  "takeaway": "Langkah inovasi energi dari BUMN sebesar Pertamina relevan bagi pembaca karena berkaitan dengan ketahanan energi dan daya saing industri nasional.",
  "terbit": "2026-10-30T07:00:40+00:00"
 },
 {
  "id": "KB5IaQ1zUCI",
  "title": "Indonesia-Malaysia Perkuat Kerja Sama Ekonomi Bilateral",
  "category": "Global",
  "program": "Kabar Merah Putih",
  "summary": "Indonesia dan Malaysia menggelar Persidangan Ke-41 Sosek Malindo di Jakarta untuk membahas penguatan kerja sama ekonomi dan sosial kedua negara.",
  "takeaway": "Forum bilateral ini relevan karena menyangkut arah kerja sama ekonomi regional yang berdampak pada perdagangan dan investasi kedua negara.",
  "terbit": "2026-10-29T09:26:35+00:00"
 },
 {
  "id": "oNagPc9aa6w",
  "title": "Pemerintah Turunkan Harga Pupuk Subsidi hingga 20 Persen",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah memangkas harga pupuk bersubsidi sebesar 20 persen untuk memperkuat produksi pertanian dan menekan biaya usaha tani.",
  "takeaway": "Kebijakan ini penting bagi pembaca ekonomi karena menyangkut biaya produksi pertanian dan daya saing sektor pangan nasional.",
  "terbit": "2026-10-29T09:25:26+00:00"
 },
 {
  "id": "YhOjiapiUVY",
  "title": "Ketum Kadin Yakin Ekonomi Indonesia Punya Daya Tahan Baik",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Ketua Umum Kadin menyampaikan optimisme atas daya tahan ekonomi Indonesia dalam pembukaan Rapimnas Kadin 2026 di Jakarta.",
  "takeaway": "Pandangan pelaku usaha dalam forum Kadin menjadi indikator sentimen dunia usaha terhadap prospek ekonomi nasional.",
  "terbit": "2026-10-29T09:12:11+00:00"
 },
 {
  "id": "GIQRECAMDvA",
  "title": "Hashim Bicara Soal Pasar Saham hingga Status MSCI",
  "category": "Pasar Modal",
  "program": "tvOneNews",
  "summary": "Dalam Rapimnas Kadin 2026, Hashim Djojohadikusumo menyinggung kondisi pasar saham Indonesia dan posisi dalam indeks MSCI.",
  "takeaway": "Komentar tokoh bisnis soal pasar modal dan indeks global penting untuk memantau sentimen investor terhadap pasar Indonesia.",
  "terbit": "2026-10-29T08:57:48+00:00"
 },
 {
  "id": "hGWFbukanxw",
  "title": "Buntut Beras Oplosan, Mentan Copot Delapan Pejabat Bulog",
  "category": "BUMN",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Pertanian Andi Amran Sulaiman mencopot delapan pejabat Bulog dan Bapanas menyusul kasus beras oplosan.",
  "takeaway": "Pergantian pejabat di BUMN pangan ini berdampak pada tata kelola stok dan distribusi beras yang memengaruhi stabilitas harga pangan.",
  "terbit": "2026-10-29T08:36:10+00:00"
 },
 {
  "id": "sUI4BAVufMs",
  "title": "Hashim: Rp10.000 Triliun Ekonomi Indonesia Tak Tercatat",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Hashim Djojohadikusumo menyebut potensi ekonomi senilai Rp10.000 triliun belum tercatat dalam data resmi, mengemuka di Rapimnas Kadin 2026.",
  "takeaway": "Klaim soal ekonomi bawah tanah ini relevan karena menyangkut akurasi data PDB dan basis kebijakan fiskal pemerintah.",
  "terbit": "2026-10-29T08:26:04+00:00"
 },
 {
  "id": "4Y9IIX7vKpw",
  "title": "Rapat Pimpinan Nasional Kadin 2026",
  "category": "Bisnis",
  "program": "tvOneNews",
  "summary": "Rapimnas Kadin 2026 menjadi forum konsolidasi tahunan antara pemerintah dan dunia usaha untuk merumuskan arah kebijakan ekonomi dan program kerja ke depan.",
  "takeaway": "Forum ini relevan bagi pembaca ekonomi karena memperlihatkan arah kebijakan dan prioritas yang disepakati pemerintah bersama pelaku usaha, yang berpotensi memengaruhi iklim bisnis nasional.",
  "terbit": "2026-10-23T07:25:04+00:00"
 },
 {
  "id": "LYfSvqm5b6I",
  "title": "Moody's Peringatkan Utang Prancis Bengkak Nyaris Rp72.000 Triliun",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Lembaga pemeringkat Moody's menyoroti pelebaran utang pemerintah Prancis yang nyaris mencapai Rp72.000 triliun, sinyal tekanan fiskal bagi ekonomi terbesar kedua di Eropa.",
  "takeaway": "Tekanan fiskal di Prancis relevan diikuti karena dapat memengaruhi stabilitas ekonomi kawasan Eropa, salah satu mitra dagang utama Indonesia.",
  "terbit": "2026-10-28T19:30:19+00:00"
 },
 {
  "id": "RVHkfzpCQ4A",
  "title": "Kadin Dorong KDMP Jadi Mitra UMKM, Bukan Pesaing Minimarket",
  "category": "UMKM",
  "program": "Indonesia Business Forum",
  "summary": "Kadin akan mendorong program KDMP sebagai mitra penguatan UMKM, bukan pesaing minimarket, dibahas menjelang Rapimnas Kadin 2026 pada 29-30 Oktober yang merumuskan arah kebijakan ekonomi lintas kementerian.",
  "takeaway": "Relevan karena menyangkut upaya pemberdayaan UMKM melalui sinergi koperasi desa dan ritel modern.",
  "terbit": "2026-10-28T16:57:37+00:00"
 },
 {
  "id": "aV0r0Ns1gLA",
  "title": "Ekonomi Kerakyatan untuk Indonesia Mendunia",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Diskusi dalam Indonesia Business Forum mengangkat tema ekonomi kerakyatan sebagai modal Indonesia bersaing di kancah global, bagian dari rangkaian Rapimnas Kadin 2026 pada 29-30 Oktober.",
  "takeaway": "Memberi konteks arah kebijakan ekonomi nasional yang akan dirumuskan dalam Rapimnas Kadin.",
  "terbit": "2026-10-28T15:45:26+00:00"
 },
 {
  "id": "VG1DY_DEtgI",
  "title": "Dunia Usaha Masih Hadapi 4 Masalah dari Hulu hingga Hilir",
  "category": "Bisnis",
  "program": "Indonesia Business Forum",
  "summary": "Pelaku usaha disebut masih menghadapi empat masalah utama dari hulu hingga hilir, topik yang diangkat menjelang Rapimnas Kadin 2026 pada 29-30 Oktober.",
  "takeaway": "Menyoroti kendala struktural dunia usaha yang penting bagi perumusan kebijakan ekonomi mendatang.",
  "terbit": "2026-10-28T15:29:32+00:00"
 },
 {
  "id": "c8O6DfZZVyk",
  "title": "Rasio Kewirausahaan RI Rendah, Kadin Minta Hilangkan Ego Sektoral",
  "category": "UMKM",
  "program": "Indonesia Business Forum",
  "summary": "Raden Teddy menyoroti rasio kewirausahaan Indonesia yang masih jauh di bawah negara lain dan mendorong kolaborasi lintas pihak tanpa ego sektoral, dibahas dalam rangkaian Rapimnas Kadin 2026.",
  "takeaway": "Menggambarkan tantangan mendasar peningkatan jumlah wirausaha yang berdampak pada pertumbuhan ekonomi.",
  "terbit": "2026-10-28T15:24:36+00:00"
 },
 {
  "id": "gKLB0btZ9wo",
  "title": "Kadin Dorong KDMP Bantu UMKM, Bukan Saingi Minimarket",
  "category": "UMKM",
  "program": "IBF",
  "summary": "Ekonom Aviliani menyebut Kadin mendorong KDMP berperan membantu UMKM di daerah, bukan menjadi pesaing minimarket, menjelang Rapimnas Kadin 2026 pada 29-30 Oktober yang membahas arah kebijakan ekonomi.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah dukungan kebijakan untuk UMKM dan peran koperasi desa dalam ekosistem ritel lokal.",
  "terbit": "2026-10-28T15:05:19+00:00"
 },
 {
  "id": "3bZGQvm9Evs",
  "title": "UMKM Belum Naik Kelas, Daya Beli Lemah Picu Middle Income Trap",
  "category": "Makroekonomi",
  "program": "IBF",
  "summary": "Rapimnas Kadin 2026 menyoroti UMKM yang belum naik kelas dan daya beli yang melemah sebagai faktor utama yang mengancam Indonesia terjebak dalam middle income trap.",
  "takeaway": "Penting bagi pembaca ekonomi karena menyoroti akar masalah struktural yang menghambat Indonesia keluar dari jebakan kelas menengah.",
  "terbit": "2026-10-28T14:45:38+00:00"
 },
 {
  "id": "yNkAI3HPHg0",
  "title": "Ekonomi Kerakyatan untuk Indonesia Mendunia",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Rapimnas Kadin 2026 digelar pada 29-30 Oktober sebagai forum sinergi pemerintah dan dunia usaha untuk merumuskan arah kebijakan ekonomi serta program prioritas nasional.",
  "takeaway": "Forum ini layak disimak karena memberi gambaran arah kebijakan ekonomi yang disepakati bersama antara pemerintah dan pelaku usaha.",
  "terbit": "2026-10-28T11:51:19+00:00"
 },
 {
  "id": "n3mhLIPKU4o",
  "title": "Inovasi Cyber Waste Dorong Ekonomi Sirkular Pengelolaan Sampah",
  "category": "Industri",
  "program": "Inspirasi Pagi",
  "summary": "Inovasi Cyber Waste mengubah pola pengelolaan sampah dari sistem linear, yaitu ambil, buat, buang, menjadi model ekonomi sirkular yang lebih berkelanjutan.",
  "takeaway": "Pergeseran ke ekonomi sirkular ini relevan bagi pembaca karena membuka peluang model bisnis baru di sektor pengelolaan limbah.",
  "terbit": "2026-10-28T12:06:43+00:00"
 },
 {
  "id": "UUGOuxFiB5s",
  "title": "Bawang Putih Ditanam Perdana di Kertajati untuk Ketahanan Pangan",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah memulai penanaman perdana bawang putih di kawasan Kertajati, Majalengka, Jawa Barat, sebagai bagian dari program ketahanan pangan. Produksi bawang putih nasional saat ini baru sekitar 5 ribu ton.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut upaya pemerintah menekan impor bawang putih lewat peningkatan produksi dalam negeri.",
  "terbit": "2026-10-28T09:04:05+00:00"
 },
 {
  "id": "Qmle2aEAdAg",
  "title": "Mentan Soroti Dugaan Mafia Beras di Pasar Cipinang",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Pertanian Andi Amran Sulaiman melakukan sidak ke Pasar Induk Cipinang menyusul dugaan mafia beras SPHP dan meminta aparat mengusut jaringan dari pemasok hingga penjual.",
  "takeaway": "Dugaan permainan harga dan distribusi beras bersubsidi berdampak langsung pada stabilitas harga pangan yang menjadi perhatian pembaca ekonomi.",
  "terbit": "2026-10-28T08:27:17+00:00"
 },
 {
  "id": "o0uEC60fpGw",
  "title": "Mentan Sidak Toko Beras Kayumanis, Duga Beras Dioplos",
  "category": "Bisnis",
  "program": "AKIS tvOne",
  "summary": "Menteri Pertanian Andi Amran Sulaiman mendapati toko beras di Kayu Manis, Jakarta Timur, diduga mengoplos beras SPHP seharga Rp12.500 per kilogram dan menjualnya sebagai beras premium.",
  "takeaway": "Praktik pengoplosan beras bersubsidi menyangkut tata niaga pangan dan perlindungan konsumen yang relevan bagi pembaca ekonomi.",
  "terbit": "2026-10-28T07:05:55+00:00"
 },
 {
  "id": "PF_6cvIhA-E",
  "title": "Presiden Prabowo: Ekonomi Indonesia Salip Brasil dan Inggris",
  "category": "Makroekonomi",
  "program": "OneNews Update",
  "summary": "Presiden Prabowo Subianto menyebut Indonesia kini masuk 10 besar ekonomi dunia, berada di posisi ketujuh dan melampaui Brasil serta Inggris berdasarkan data yang dipaparkannya.",
  "takeaway": "Klaim posisi ekonomi nasional ini penting untuk memahami narasi pemerintah soal daya saing Indonesia di kancah global.",
  "terbit": "2026-10-28T07:30:03+00:00"
 },
 {
  "id": "OhscHHfWkOA",
  "title": "Kadin Dorong Penguatan Industri Elektronik Nasional",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Kamar Dagang dan Industri Indonesia (Kadin) mendorong penguatan industri elektronik dalam negeri untuk memperkuat posisi Indonesia dalam rantai pasok global.",
  "takeaway": "Penting bagi pembaca ekonomi karena menyangkut daya saing industri manufaktur dan posisi Indonesia dalam rantai pasok elektronik dunia.",
  "terbit": "2026-10-27T15:50:33+00:00"
 },
 {
  "id": "rcaFbRiyHm8",
  "title": "Pemerintah Perkuat Perlindungan dan Kesejahteraan Buruh",
  "category": "Ketenagakerjaan",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah mendorong penguatan perlindungan hak dan kesejahteraan pekerja dalam Forum Regional Serikat Buruh Asia Pasifik di Jakarta, yang juga membahas kerja sama antarnegara.",
  "takeaway": "Forum ini relevan bagi pembaca ekonomi karena menyangkut arah kebijakan ketenagakerjaan dan daya saing tenaga kerja Indonesia di kawasan Asia Pasifik.",
  "terbit": "2026-10-27T09:01:44+00:00"
 },
 {
  "id": "h8tG5jT-JxQ",
  "title": "Perpres 27/2026 Beri Perlindungan Bagi Pengemudi Ojol",
  "category": "Ketenagakerjaan",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah resmi menerbitkan Peraturan Presiden Nomor 27 Tahun 2026 yang memberikan kepastian hukum, perlindungan sosial, dan kesejahteraan bagi pengemudi ojek online.",
  "takeaway": "Regulasi ini penting bagi pembaca ekonomi karena mengatur skema kerja dan jaminan sosial bagi jutaan pekerja di sektor transportasi daring.",
  "terbit": "2026-10-27T08:40:47+00:00"
 },
 {
  "id": "kpXH9Xxx7NE",
  "title": "Kementan Dorong Kemitraan Koperasi Petani Jagung Pakan",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Kementerian Pertanian memfasilitasi pembentukan koperasi bagi peternak dan petani jagung guna memperkuat ekosistem pakan mandiri.",
  "takeaway": "Langkah ini relevan bagi pembaca ekonomi karena berkaitan dengan upaya menekan ketergantungan impor pakan ternak dan menjaga harga di tingkat petani.",
  "terbit": "2026-10-27T08:37:31+00:00"
 },
 {
  "id": "Smh_Pfc1Oxw",
  "title": "1,1 Juta Warga RI Keluar dari Kemiskinan Ekstrem",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Menko Pemberdayaan Masyarakat Muhaimin Iskandar menyebut 1,1 juta orang keluar dari kemiskinan ekstrem dalam dua tahun pemerintahan Presiden Prabowo Subianto.",
  "takeaway": "Data ini menjadi indikator penting bagi pembaca ekonomi untuk menilai efektivitas program perlindungan sosial dan pemerataan kesejahteraan.",
  "terbit": "2026-10-27T08:32:04+00:00"
 },
 {
  "id": "DqtZzxJmcjk",
  "title": "Menaker Hadiri Pertemuan Serikat Buruh Asia Pasifik",
  "category": "Ketenagakerjaan",
  "program": "Kabar Pagi",
  "summary": "Menteri Ketenagakerjaan Yassierli menghadiri pertemuan regional ke-28 International Trade Union Confederation Asia Pacific di Jakarta untuk membahas isu ketenagakerjaan di kawasan.",
  "takeaway": "Relevan bagi pembaca karena menunjukkan arah kebijakan ketenagakerjaan Indonesia dalam forum regional.",
  "terbit": "2026-10-27T01:18:59+00:00"
 },
 {
  "id": "tO-LvTs_bZI",
  "title": "Bahlil Tanggapi PM Singapura soal Ekspor Gas RI",
  "category": "Energi",
  "program": "Apa Kabar Indonesia Pagi",
  "summary": "Menteri ESDM Bahlil Lahadalia menanggapi pernyataan PM Singapura Lawrence Wong soal pemangkasan ekspor gas Indonesia, dan menegaskan pengurangan pasokan masih sesuai batas kontrak minimum.",
  "takeaway": "Penting bagi pembaca karena menyangkut kebijakan ekspor energi dan hubungan dagang gas antara Indonesia dan Singapura.",
  "terbit": "2026-10-27T01:15:42+00:00"
 },
 {
  "id": "15K0rDdofMs",
  "title": "Warga Malaysia Boikot Produk Indonesia Imbas Asap Karhutla",
  "category": "Bisnis",
  "program": "OneNews Update",
  "summary": "Sejumlah warga Malaysia dilaporkan memboikot produk asal Indonesia sebagai respons atas kabut asap yang menyelimuti negara itu akibat kebakaran hutan dan lahan di beberapa wilayah Indonesia.",
  "takeaway": "Boikot konsumen lintas negara ini layak dipantau karena berpotensi menekan kinerja ekspor produk Indonesia ke pasar Malaysia.",
  "terbit": "2026-10-26T15:15:00+00:00"
 },
 {
  "id": "06V0vNDBTjo",
  "title": "Menteri Bahlil Pangkas Ekspor Gas Demi Kebutuhan Domestik",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Menteri ESDM Bahlil Lahadalia menanggapi pernyataan Perdana Menteri Singapura Lawrence Wong terkait kebijakan Indonesia memangkas ekspor gas bumi untuk memenuhi kebutuhan domestik.",
  "takeaway": "Kebijakan ini penting dipantau karena menyangkut keseimbangan antara pasokan energi domestik dan komitmen ekspor ke mitra dagang.",
  "terbit": "2026-10-26T11:11:46+00:00"
 },
 {
  "id": "YxeMsaUFt1M",
  "title": "Indonesia Pangkas Ekspor Gas, PM Singapura Respons Begini",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Pemerintah Indonesia memutuskan mengurangi pasokan ekspor gas bumi ke Singapura pada akhir pekan lalu, langkah yang mendapat respons dari Perdana Menteri Singapura Lawrence Wong.",
  "takeaway": "Perubahan arah ekspor gas ini berpotensi memengaruhi hubungan energi regional dan layak disimak pelaku industri energi.",
  "terbit": "2026-10-26T11:00:08+00:00"
 },
 {
  "id": "yWHDFVC320Q",
  "title": "Presiden Trump Beri Sinyal Hapus Tarif Barang Kanada",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Pemerintahan Presiden Donald Trump memberi sinyal akan mencabut tarif 50 persen atas sejumlah barang asal Kanada menjelang pemilu sela di Amerika Serikat.",
  "takeaway": "Rencana pencabutan tarif ini relevan bagi pelaku usaha yang terdampak arus dagang Amerika Serikat dan Kanada.",
  "terbit": "2026-10-26T10:30:27+00:00"
 },
 {
  "id": "iZ_Gd5MNwCI",
  "title": "Realisasi Investasi Capai Rp1.539,2 Triliun hingga September 2026",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Realisasi investasi nasional periode Januari hingga September 2026 mencapai Rp1.539,2 triliun, atau 75,4 persen dari target tahun ini.",
  "takeaway": "Data realisasi investasi jadi indikator penting kepercayaan pelaku usaha terhadap iklim investasi dalam negeri.",
  "terbit": "2026-10-26T08:36:34+00:00"
 },
 {
  "id": "0e1AE_RkVi0",
  "title": "Bahlil, Amran, OJK Paparkan Capaian 2 Tahun Pemerintahan Presiden Prabowo",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Investasi Bahlil Lahadalia, Menteri Pertanian Amran Sulaiman, dan OJK memaparkan capaian sektor ekonomi selama dua tahun pemerintahan Presiden Prabowo Subianto.",
  "takeaway": "Paparan ini memberi gambaran kinerja ekonomi pemerintah menjelang evaluasi pertengahan periode.",
  "terbit": "2026-10-26T08:33:03+00:00"
 },
 {
  "id": "Moq6F0RxIe0",
  "title": "Bahlil Tanggapi Rencana Pemangkasan Ekspor Gas ke Singapura",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Menteri ESDM Bahlil Lahadalia merespons pernyataan PM Singapura Lawrence Wong terkait kemungkinan pemangkasan ekspor gas Indonesia ke Singapura.",
  "takeaway": "Isu ini relevan bagi pembaca karena menyangkut keamanan pasokan energi dan hubungan dagang gas antarnegara.",
  "terbit": "2026-10-26T08:31:44+00:00"
 },
 {
  "id": "3wH-XdBnRNw",
  "title": "Munas Ke-7 Forum Serikat Pekerja Kimia dan Pertambangan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Utama",
  "summary": "Musyawarah Nasional VII Federasi Serikat Pekerja Kimia, Energi, Pertambangan, Minyak, Gas Bumi dan Umum (FSP KEP) digelar pada 25-27 Oktober 2026 di Menara Peninsula Hotel.",
  "takeaway": "Forum ini relevan bagi pembaca ekonomi karena membahas arah ketenagakerjaan di sektor energi dan pertambangan yang menjadi penyokong utama perekonomian nasional.",
  "terbit": "2026-10-25T15:34:14+00:00"
 },
 {
  "id": "Ywekic_OMHg",
  "title": "Harga Emas Dunia Rontok ke Posisi Terendah dalam 3 Bulan",
  "category": "Pasar Modal",
  "program": "OneNews Update",
  "summary": "Harga emas dunia melemah sepanjang pekan ini dan jatuh ke level terendah dalam tiga bulan, setelah gagal melanjutkan tren penguatan sebelumnya.",
  "takeaway": "Pergerakan harga emas dunia menjadi acuan penting bagi investor dan pelaku pasar komoditas di dalam negeri.",
  "terbit": "2026-10-25T10:15:31+00:00"
 },
 {
  "id": "PTC7HoLkVJs",
  "title": "Kementerian Ekonomi Kreatif Luncurkan Creative By Indonesia",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Kementerian Ekonomi Kreatif meluncurkan gerakan Creative by Indonesia bertepatan dengan peringatan Hari Ekonomi Kreatif Nasional 2026, melibatkan pemerintah dan komunitas untuk mendorong brand lokal.",
  "takeaway": "Peluncuran ini menandai langkah pemerintah memperkuat ekosistem ekonomi kreatif sebagai sektor bisnis yang didorong untuk naik kelas lewat penguatan brand lokal.",
  "terbit": "2026-10-24T16:04:38+00:00"
 },
 {
  "id": "Xu8SBwsG10s",
  "title": "DEN Sebut Suap Bagian dari Kerugian Negara",
  "category": "Makroekonomi",
  "program": "One On One",
  "summary": "Presiden Prabowo Subianto bertemu dengan Dewan Ekonomi Nasional membahas sejumlah isu strategis nasional, termasuk usulan DEN bahwa suap tergolong bagian dari kerugian negara.",
  "takeaway": "Pembahasan ini penting diikuti karena menyangkut arah kebijakan DEN dalam mengaitkan pemberantasan korupsi dengan kesehatan keuangan negara.",
  "terbit": "2026-10-24T13:15:19+00:00"
 },
 {
  "id": "bd-F_Ve-PVw",
  "title": "BSI Resmi Buka BSI International Expo 2026",
  "category": "Perbankan",
  "program": "AKIM",
  "summary": "Bank Syariah Indonesia resmi membuka BSI International Expo 2026 di Jakarta International Convention Center, Senayan, pada 23 Oktober 2026, dengan tema Buy Local, Go Global.",
  "takeaway": "Perhelatan ini menjadi indikator langkah ekspansi perbankan syariah nasional menuju pasar internasional.",
  "terbit": "2026-10-24T13:13:05+00:00"
 },
 {
  "id": "VvHMgwfvkrw",
  "title": "Jakarta Jadi Tuan Rumah Konferensi Ekonomi Kreatif Dunia 2026",
  "category": "Industri",
  "program": "AKAP",
  "summary": "Jakarta menjadi tuan rumah World Conference on Creative Economy (WCCE) kelima pada 2026, forum internasional yang membahas pengembangan ekonomi kreatif global.",
  "takeaway": "Ajang ini penting bagi pembaca ekonomi karena menunjukkan posisi Indonesia dalam pengembangan industri kreatif di tingkat global.",
  "terbit": "2026-10-24T09:09:43+00:00"
 },
 {
  "id": "TH2H6NV3P7w",
  "title": "400.000 Liter BBM Bersubsidi Diselewengkan, Bahlil Buka Suara",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Menteri ESDM Bahlil Lahadalia menanggapi kasus penyelewengan lebih dari 400.000 liter bahan bakar minyak bersubsidi.",
  "takeaway": "Kasus ini relevan bagi pembaca ekonomi karena menyangkut pengelolaan subsidi energi dan potensi kerugian negara.",
  "terbit": "2026-10-24T09:00:13+00:00"
 },
 {
  "id": "bqBa0fRhKFI",
  "title": "Wali Kota Semarang Tawarkan 19 Peluang Investasi ke Dunia Usaha",
  "category": "Bisnis",
  "program": "Kabar Jawa Tengah",
  "summary": "Wali Kota Semarang menawarkan 19 peluang pengembangan aset milik pemerintah kota dan badan usaha milik daerah kepada pelaku usaha untuk mendorong investasi di daerah tersebut.",
  "takeaway": "Menunjukkan upaya pemerintah daerah menggaet investasi swasta untuk menggerakkan ekonomi dan pendapatan daerah.",
  "terbit": "2026-10-24T07:22:11+00:00"
 },
 {
  "id": "xByzWtSo73I",
  "title": "Penguatan Ekonomi Desa di Purbalingga Lewat Potensi Lokal",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Warga desa di Kabupaten Purbalingga mengembangkan potensi lokal sebagai upaya memperkuat perekonomian masyarakat di tingkat desa.",
  "takeaway": "Memberi gambaran bagaimana pemanfaatan potensi lokal bisa menjadi penggerak ekonomi di level UMKM dan desa.",
  "terbit": "2026-10-24T07:17:07+00:00"
 },
 {
  "id": "3HOa9Z-zvKY",
  "title": "Anggota Dewan Ekonomi Nasional Bahas Isu Strategis Ekonomi",
  "category": "Makroekonomi",
  "program": "One on One",
  "summary": "Septian Hario Seto, anggota Dewan Ekonomi Nasional, membahas hasil pertemuannya dengan Presiden Prabowo Subianto pada 20 Oktober 2026 yang membicarakan sejumlah isu ekonomi strategis nasional.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan ekonomi strategis yang sedang dipertimbangkan pemerintah.",
  "terbit": "2026-10-23T11:17:08+00:00"
 },
 {
  "id": "0XET8vbTNw8",
  "title": "Ekonom Indef Soroti Mafia Pangan dan Logistik di 2 Tahun Presiden Prabowo",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Ekonom Indef memberikan catatan kritis atas kinerja ekonomi pemerintahan Presiden Prabowo Subianto selama dua tahun, termasuk soal pembenahan mafia pangan dan sektor logistik yang dinilai masih bermasalah.",
  "takeaway": "Evaluasi independen ini penting bagi pembaca untuk memahami tantangan struktural ekonomi pangan dan logistik yang masih dihadapi pemerintah.",
  "terbit": "2026-10-23T13:30:03+00:00"
 },
 {
  "id": "lWJ2RJja7Hc",
  "title": "Menko Bahlil Resmikan Proyek Gas Jangkrik-Maha",
  "category": "Energi",
  "program": "AKIM",
  "summary": "Menteri Koordinator Bidang Hilirisasi dan Transisi Energi, Bahlil Lahadalia, meresmikan proyek gas Jangkrik-Maha yang diproyeksikan menambah pasokan gas nasional sekitar 290 MMSCFD.",
  "takeaway": "Penambahan pasokan gas ini relevan bagi pembaca karena berkaitan langsung dengan ketahanan energi dan produksi gas nasional.",
  "terbit": "2026-10-23T13:19:04+00:00"
 },
 {
  "id": "8bvxkTwWnls",
  "title": "Bursa Lowongan Kerja di Jakarta Diserbu Pencari Kerja",
  "category": "Ketenagakerjaan",
  "program": "AKIS",
  "summary": "Bursa lowongan kerja yang digelar di gedung Smesco, Jakarta, dipadati pencari kerja yang berebut kesempatan mengisi lowongan yang tersedia.",
  "takeaway": "Menggambarkan tingginya minat masyarakat terhadap bursa kerja, indikator relevan bagi pembaca yang mengikuti dinamika pasar tenaga kerja dalam negeri.",
  "terbit": "2026-10-23T07:08:16+00:00"
 },
 {
  "id": "8yq5whTe51A",
  "title": "Hanta Yuda Soroti Harga Kebutuhan Pokok dan Daya Beli Masyarakat",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Direktur Eksekutif Poltracking Indonesia, Hanta Yuda, menyoroti masih tingginya harga kebutuhan pokok dan melemahnya daya beli masyarakat di tengah isu reshuffle kabinet, sekaligus mengingatkan soal capaian ekonomi pemerintah.",
  "takeaway": "Analisis ini penting bagi pembaca ekonomi karena menyentuh dua indikator inti kesejahteraan rumah tangga, yaitu harga pangan dan daya beli, yang langsung berdampak pada konsumsi domestik.",
  "terbit": "2026-10-22T20:00:31+00:00"
 },
 {
  "id": "RNzDtcmHGrw",
  "title": "Kadin Dorong Gerakan Buy From Indonesia dan Buy Indonesia",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Kamar Dagang dan Industri Indonesia mendorong gerakan Buy From Indonesia dan Buy Indonesia sebagai strategi memperkuat posisi produk dalam negeri di rantai pasok global.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut upaya penguatan daya saing industri dalam negeri dan dorongan substitusi produk impor.",
  "terbit": "2026-10-22T16:50:12+00:00"
 },
 {
  "id": "6J18Ecp4ZBs",
  "title": "Peternak Ayam Terancam Bangkrut akibat Harga Pakan Naik",
  "category": "UMKM",
  "program": "Indonesia Business Forum",
  "summary": "Kenaikan harga pakan ternak menggerus margin keuntungan peternak ayam, sementara harga jual ayam di pasaran terus merosot. Ketua PERMINDO memperingatkan sejumlah peternak berisiko bangkrut dalam hitungan bulan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti tekanan biaya produksi pangan yang bisa berdampak pada harga protein hewani dan daya beli masyarakat.",
  "terbit": "2026-10-22T13:00:19+00:00"
 },
 {
  "id": "NB-iW3iDvMg",
  "title": "Prancis Taksir Kerugian Protes Rusuh Ratusan Juta Euro",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Aksi protes yang berujung kerusuhan di Prancis menimbulkan kerugian ekonomi yang ditaksir mencapai ratusan juta Euro, menurut Menteri Perekonomian Prancis.",
  "takeaway": "Penting bagi pembaca ekonomi karena memperlihatkan dampak nyata ketidakstabilan sosial terhadap aktivitas ekonomi dan dunia usaha di Prancis.",
  "terbit": "2026-10-22T13:30:21+00:00"
 },
 {
  "id": "6LsQuXGwsMU",
  "title": "Bahlil Lahadalia: Harga BBM Subsidi Diupayakan Tidak Naik",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Menteri ESDM Bahlil Lahadalia menyampaikan pemerintah terus menghitung dampak kenaikan harga minyak mentah global atau Indonesian Crude Price terhadap subsidi BBM dalam negeri.",
  "takeaway": "Kebijakan harga BBM subsidi langsung memengaruhi anggaran negara dan daya beli masyarakat, sehingga relevan dipantau pembaca ekonomi.",
  "terbit": "2026-10-22T10:25:07+00:00"
 },
 {
  "id": "NAPcw020Xc4",
  "title": "Presiden Prabowo Hadiri Rakornas Percepatan Akses Keuangan Daerah",
  "category": "Perbankan",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menghadiri Rapat Koordinasi Nasional Tim Percepatan Akses Keuangan Daerah (TPAKD) 2026 yang membahas penguatan akses pembiayaan di tingkat daerah.",
  "takeaway": "Rakornas TPAKD relevan bagi pembaca ekonomi karena menyangkut kebijakan inklusi keuangan dan akses pembiayaan daerah yang berdampak langsung pada pelaku UMKM.",
  "terbit": "2026-10-22T08:42:51+00:00"
 },
 {
  "id": "u9tPgVdAUi4",
  "title": "Presiden Prabowo Hadiri Rakornas TPAKD 2026 di JIExpo Jakarta",
  "category": "Perbankan",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menghadiri langsung Rakornas Tim Percepatan Akses Keuangan Daerah (TPAKD) 2026 di Grand Ballroom Convention JIExpo Jakarta.",
  "takeaway": "Forum ini penting bagi pembaca ekonomi karena membahas langkah konkret memperluas akses keuangan daerah yang menyokong pertumbuhan UMKM dan investasi lokal.",
  "terbit": "2026-10-22T08:14:29+00:00"
 },
 {
  "id": "d5-NqfD10nA",
  "title": "Gubes FHUI: Koperasi Jangan Sampai Mematikan Badan Usaha Lain",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Guru besar Fakultas Hukum Universitas Indonesia mengingatkan bahwa keberadaan koperasi tidak boleh sampai mematikan badan usaha lain, dalam konteks evaluasi dua tahun pemerintahan Presiden Prabowo Subianto.",
  "takeaway": "Penting bagi pembaca ekonomi karena menyangkut arah kebijakan koperasi dan dampaknya terhadap iklim usaha serta pelaku UMKM.",
  "terbit": "2026-10-21T19:00:02+00:00"
 },
 {
  "id": "4ACwZYoDxu0",
  "title": "Koperasi Desa Merah Putih Gerakkan Ekonomi Pesisir",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Setahun berjalan, Koperasi Desa Merah Putih di kawasan pesisir memanfaatkan potensi laut untuk membuka unit usaha baru dan menggerakkan ekonomi desa nelayan.",
  "takeaway": "Menunjukkan bagaimana koperasi desa berperan nyata dalam menggerakkan ekonomi UMKM di tingkat lokal.",
  "terbit": "2026-10-21T17:02:50+00:00"
 },
 {
  "id": "jQ8ebtyR5IU",
  "title": "Jusuf Kalla: Transisi Energi Hijau Tidak Mudah",
  "category": "Energi",
  "program": "Kabar Hari Ini",
  "summary": "Dalam kuliah umum di Amerika Serikat, Jusuf Kalla menegaskan peralihan ke energi hijau tak sekadar mengganti batu bara dengan panel surya, karena pasokan listrik harus tetap terjaga.",
  "takeaway": "Pandangan tokoh senior ini relevan bagi pembaca yang mengikuti arah kebijakan energi dan transisi industri di Indonesia.",
  "terbit": "2026-10-21T16:15:03+00:00"
 },
 {
  "id": "TL0RLrQN-QA",
  "title": "Harga Pakan Naik, Peternak Ayam Tercekik",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Kenaikan harga pakan ternak menggerus margin keuntungan peternak ayam, sementara harga ayam di pasaran justru terus merosot.",
  "takeaway": "Menyoroti tekanan biaya produksi yang dihadapi pelaku usaha peternakan skala kecil dan menengah.",
  "terbit": "2026-10-21T15:58:33+00:00"
 },
 {
  "id": "b6f9ZYqI49U",
  "title": "Pakan Ayam Melonjak, Nasib Peternak Dipertaruhkan",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Lonjakan harga pakan ayam menekan margin peternak, sementara harga jual ayam di pasar terus melemah dan membebani keberlangsungan usaha mereka.",
  "takeaway": "Versi lengkap diskusi yang mengupas dampak kenaikan harga pakan terhadap keberlangsungan usaha peternakan ayam mandiri.",
  "terbit": "2026-10-21T15:50:23+00:00"
 },
 {
  "id": "jyS4W0ymdKw",
  "title": "Ketua Permindo: Monopoli Pakan Ternak Benar Terjadi",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Ketua Permindo mengungkapkan adanya praktik monopoli di industri pakan ternak yang menekan margin peternak ayam, di tengah harga jual ayam yang terus merosot.",
  "takeaway": "Menyoroti struktur pasar pakan ternak yang dinilai timpang dan dampaknya terhadap keberlangsungan peternak kecil.",
  "terbit": "2026-10-21T15:24:11+00:00"
 },
 {
  "id": "cLUvu8frHf0",
  "title": "HKTI: Dukung Swasembada Jagung, tapi Data Harus Benar",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "HKTI menyatakan dukungan terhadap target swasembada jagung, namun meminta pemerintah memastikan akurasi data produksi agar tidak terjadi manipulasi angka.",
  "takeaway": "Mengingatkan pentingnya validitas data pertanian sebagai dasar kebijakan pangan yang berdampak pada peternak.",
  "terbit": "2026-10-21T15:11:22+00:00"
 },
 {
  "id": "mDvxVcHEQrM",
  "title": "Produksi Jagung Diklaim Naik, tapi Pakan Ayam Tetap Mahal",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Guru besar IPB mempertanyakan klaim kenaikan produksi jagung yang tidak sejalan dengan harga pakan ayam yang masih tinggi di tingkat peternak.",
  "takeaway": "Memberi perspektif akademis atas ketimpangan antara data produksi jagung dan harga pakan yang membebani peternak.",
  "terbit": "2026-10-21T14:54:43+00:00"
 },
 {
  "id": "s_0NTizyo2o",
  "title": "Peternak Ayam Rugi, Pakan Naik 20%, Harga Jual Turun",
  "category": "UMKM",
  "program": "Indonesia Business Forum",
  "summary": "Peternak ayam mandiri mengaku merugi karena harga pakan naik hingga 20 persen, sementara harga jual ayam di pasaran justru terus menurun.",
  "takeaway": "Menggambarkan tekanan ganda yang dihadapi peternak kecil akibat kenaikan biaya produksi dan pelemahan harga jual.",
  "terbit": "2026-10-21T14:38:55+00:00"
 },
 {
  "id": "7qSuI4yWa7I",
  "title": "KDMP Sukabumi Kembangkan Usaha Kampung Nelayan",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Program Kampung Nelayan Merah Putih di Sukabumi mengembangkan unit usaha untuk menggerakkan ekonomi masyarakat pesisir melalui koperasi desa.",
  "takeaway": "Menunjukkan upaya penguatan ekonomi berbasis koperasi desa di sektor perikanan sebagai model pemberdayaan UMKM.",
  "terbit": "2026-10-21T14:11:44+00:00"
 },
 {
  "id": "57FvtZTGDjs",
  "title": "Harga Pakan Ayam Melonjak, Peternak Kian Tertekan",
  "category": "UMKM",
  "program": "Indonesia Business Forum",
  "summary": "Kenaikan harga pakan terus menggerus margin keuntungan peternak ayam, sementara harga jual ayam di pasaran justru merosot sehingga peternak mandiri semakin sulit bertahan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti tekanan biaya produksi di sektor peternakan yang berdampak pada rantai pasok pangan dan kelangsungan usaha peternak kecil.",
  "terbit": "2026-10-21T11:31:40+00:00"
 },
 {
  "id": "DhbKkZNIbfw",
  "title": "Bansos Beralih ke Transfer Tunai, Tak Lagi Sembako",
  "category": "Makroekonomi",
  "program": "OneNews Update",
  "summary": "Pemerintah berencana mengubah mekanisme penyaluran bantuan sosial dari bentuk sembako menjadi transfer tunai langsung kepada masyarakat yang berhak menerima.",
  "takeaway": "Perubahan skema bansos ini menyangkut pola belanja negara dan berpotensi mengubah daya beli kelompok penerima manfaat.",
  "terbit": "2026-10-21T08:16:53+00:00"
 },
 {
  "id": "0UG96BXBbgg",
  "title": "Insinyur dari 11 Negara ASEAN Dorong Industrialisasi",
  "category": "Industri",
  "program": "Kabar Hari Ini",
  "summary": "Insinyur dari 11 negara ASEAN berkumpul di Bandung dalam konferensi Cafeo 44 yang digagas Persatuan Insinyur Indonesia untuk mendorong percepatan industrialisasi di kawasan.",
  "takeaway": "Pertemuan ini relevan bagi pembaca ekonomi karena menyoroti arah kebijakan industrialisasi dan kerja sama teknis lintas negara ASEAN.",
  "terbit": "2026-10-20T16:53:43+00:00"
 },
 {
  "id": "eK7Sc8eJ7RA",
  "title": "Tantangan Besar Koperasi Desa Merah Putih Menurut Gubes FH UI",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Guru besar Fakultas Hukum UI menyoroti sejumlah tantangan besar yang dihadapi program Koperasi Desa Merah Putih, inisiatif pemberdayaan ekonomi desa yang digagas pemerintah.",
  "takeaway": "Evaluasi ini penting bagi pembaca ekonomi karena menyangkut keberlanjutan program koperasi desa sebagai instrumen pemberdayaan UMKM dan ekonomi rakyat.",
  "terbit": "2026-10-20T16:32:59+00:00"
 },
 {
  "id": "t54oZMOVDUI",
  "title": "Presiden Prabowo Subianto Gelar Ratas Ekonomi di Istana",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto memimpin rapat terbatas membahas kondisi ekonomi nasional di Istana Negara, dihadiri sejumlah pejabat terkait.",
  "takeaway": "Rapat ini penting diikuti karena memberi gambaran arah kebijakan ekonomi pemerintah ke depan.",
  "terbit": "2026-10-20T10:27:32+00:00"
 },
 {
  "id": "btc-ll1jjAM",
  "title": "Suku Bunga The Fed Diprediksi Naik, Bagaimana Nasib Rupiah",
  "category": "Moneter",
  "program": "OneNews Update",
  "summary": "Rencana kenaikan suku bunga The Fed diperkirakan menekan nilai tukar rupiah pada perdagangan Selasa, di tengah ketidakpastian kebijakan moneter global.",
  "takeaway": "Pergerakan suku bunga AS berpengaruh langsung pada nilai tukar rupiah dan arus modal di pasar keuangan domestik.",
  "terbit": "2026-10-20T10:00:26+00:00"
 },
 {
  "id": "6UNZDM2btuo",
  "title": "BEI Pangkas Batas ARB Saham Jadi 7 Persen",
  "category": "Pasar Modal",
  "program": "OneNews Update",
  "summary": "Bursa Efek Indonesia memperketat batas auto rejection bawah saham menjadi 7 persen untuk meredam gejolak pasar, menyusul sinyal downgrade status pasar modal RI dari lembaga pemeringkat MSCI.",
  "takeaway": "Kebijakan ini penting diikuti investor karena berpotensi mengubah pola perdagangan saham dan persepsi pasar global terhadap bursa Indonesia.",
  "terbit": "2026-10-20T08:30:26+00:00"
 },
 {
  "id": "dxsg_N0R_JE",
  "title": "Bahlil Pastikan Ketersediaan dan Distribusi BBM",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Menteri ESDM Bahlil Lahadalia menemui Presiden Prabowo Subianto untuk memastikan ketersediaan serta kelancaran distribusi bahan bakar minyak di berbagai daerah.",
  "takeaway": "Stabilitas pasokan BBM berpengaruh langsung pada biaya logistik dan aktivitas industri sehingga relevan dipantau pelaku usaha.",
  "terbit": "2026-10-20T08:30:12+00:00"
 },
 {
  "id": "sZCOa-b1Zug",
  "title": "Antrean BBM di SPBU Ternate Mulai Terurai",
  "category": "Energi",
  "program": "AKIS",
  "summary": "Antrean panjang di SPBU Batu Anteru, Kota Ternate, yang terjadi akibat keterbatasan pasokan Pertalite mulai mencair dan kondisi kini terpantau membaik.",
  "takeaway": "Kasus ini menggambarkan tantangan distribusi energi di daerah yang berdampak pada roda ekonomi masyarakat setempat.",
  "terbit": "2026-10-20T07:11:18+00:00"
 },
 {
  "id": "3jSJgV8sG-U",
  "title": "ISEF 2026 Dibuka, Bank Indonesia Dorong Penguatan Ekonomi Syariah",
  "category": "Makroekonomi",
  "program": "Kabar Siang",
  "summary": "Indonesia Sharia Economic Festival (ISEF) 2026 yang ke-13 resmi dibuka oleh Gubernur Bank Indonesia Destry Damayanti bersama Wakil Menteri Koordinator Bidang Perekonomian Dradjad Hari Wibowo.",
  "takeaway": "Perhelatan ini relevan bagi pembaca ekonomi karena menunjukkan arah kebijakan otoritas moneter dalam mengembangkan ekonomi syariah sebagai salah satu penopang pertumbuhan nasional.",
  "terbit": "2026-10-20T06:00:06+00:00"
 },
 {
  "id": "9GoNWxwKzgc",
  "title": "Kadin Dukung UMKM dalam Pameran Agrinex 2026",
  "category": "UMKM",
  "program": "Kabar Pagi",
  "summary": "Kamar Dagang dan Industri Indonesia mendukung pemberdayaan UMKM serta ekosistem agribisnis dalam ajang Agrinex Expo 2026.",
  "takeaway": "Relevan bagi pembaca karena menyoroti upaya penguatan UMKM dan sektor agribisnis nasional.",
  "terbit": "2026-10-20T01:20:31+00:00"
 },
 {
  "id": "R6K-ZpuT-cc",
  "title": "Presiden Prabowo Gelar Ratas Bahas Ekonomi dan IHSG",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "Presiden Prabowo Subianto menggelar rapat terbatas bersama menteri ekonomi, Gubernur Bank Indonesia, dan OJK di Istana Merdeka untuk membahas kondisi ekonomi dan pergerakan IHSG.",
  "takeaway": "Penting bagi pembaca karena menunjukkan respons pemerintah terhadap dinamika pasar modal dan stabilitas ekonomi.",
  "terbit": "2026-10-20T01:13:39+00:00"
 },
 {
  "id": "sD7vxH-dxng",
  "title": "Presiden Prabowo Gelar Ratas Bahas Pelemahan IHSG",
  "category": "Pasar Modal",
  "program": "AKIP tvOne",
  "summary": "Presiden Prabowo Subianto menggelar rapat terbatas bersama tim ekonomi dan Komite Stabilitas Sistem Keuangan membahas dinamika ekonomi dan pelemahan IHSG, Senin, 19 Oktober 2026.",
  "takeaway": "Relevan karena mengungkap langkah koordinasi otoritas keuangan merespons tekanan di pasar saham.",
  "terbit": "2026-10-20T01:10:25+00:00"
 },
 {
  "id": "7b4iHP8PCO4",
  "title": "Kadin Siapkan 8 Kelompok Kerja untuk Rekomendasi ke Pemerintah",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Kamar Dagang dan Industri Indonesia (Kadin) membentuk delapan kelompok kerja untuk merumuskan sejumlah rekomendasi kebijakan bagi pemerintah.",
  "takeaway": "Langkah ini menunjukkan bagaimana dunia usaha menyusun masukan kebijakan yang berpotensi memengaruhi arah ekonomi nasional.",
  "terbit": "2026-10-19T16:44:16+00:00"
 },
 {
  "id": "InMZ8yi8veg",
  "title": "Kadin Gelar Forum Komunikasi Anggota Luar Biasa",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Ketua Umum Kadin Indonesia Anindya Bakrie menyatakan optimisme menghadapi tantangan ekonomi sambil mendorong peningkatan daya saing dunia usaha nasional.",
  "takeaway": "Memberi gambaran sikap pelaku usaha terhadap kondisi ekonomi terkini dan upaya memperkuat daya saing nasional.",
  "terbit": "2026-10-19T16:38:55+00:00"
 },
 {
  "id": "aUGK-cjjHoA",
  "title": "OJK, Menkeu, dan Gubernur BI Hadiri Rapat Terbatas Ekonomi",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Presiden Prabowo Subianto mengumpulkan OJK, Menteri Keuangan, dan Gubernur Bank Indonesia dalam rapat terbatas membahas kondisi ekonomi nasional di Jakarta.",
  "takeaway": "Pertemuan ini layak diikuti karena melibatkan otoritas fiskal dan moneter utama yang menentukan arah kebijakan ekonomi.",
  "terbit": "2026-10-19T16:00:53+00:00"
 },
 {
  "id": "60BYgOB0Adw",
  "title": "Menteri ESDM Pastikan Stok BBM di Bali Kembali Normal",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Menteri ESDM Bahlil Lahadalia menyatakan pasokan bahan bakar minyak di Bali sudah kembali normal setelah sempat terganggu akibat keterlambatan kapal.",
  "takeaway": "Kabar ini penting bagi pelaku usaha dan masyarakat Bali yang bergantung pada kelancaran distribusi energi.",
  "terbit": "2026-10-19T15:57:05+00:00"
 },
 {
  "id": "Yst8wLp798o",
  "title": "Kopdes Ciptakan Kemandirian atau Ketergantungan? Jawaban Menteri Desa",
  "category": "UMKM",
  "program": "Jejak Perubahan",
  "summary": "Menteri Desa menanggapi pertanyaan apakah program Koperasi Desa (Kopdes) benar-benar membuat masyarakat mandiri secara ekonomi atau justru menciptakan ketergantungan baru.",
  "takeaway": "Kopdes menyangkut langsung pemberdayaan ekonomi desa dan koperasi, relevan bagi pembaca yang mengikuti kebijakan UMKM dan ekonomi lokal.",
  "terbit": "2026-10-19T13:36:27+00:00"
 },
 {
  "id": "rTDHttd2_7Q",
  "title": "Bandara Batam Buka Rute Penerbangan ke Malaysia",
  "category": "Industri",
  "program": "OneNews Update",
  "summary": "PT Bandara Internasional Batam resmi membuka rute penerbangan perdana Batam-Penang bersama Batik Air Malaysia, yang akan beroperasi tiga kali dalam sepekan.",
  "takeaway": "Pembukaan rute baru ini relevan sebagai indikator ekspansi bisnis penerbangan dan konektivitas perdagangan di kawasan Batam.",
  "terbit": "2026-10-19T11:00:09+00:00"
 },
 {
  "id": "XWmePnqTUNg",
  "title": "BEI dan OJK Temui MSCI, Ungkap Dua Inisiatif Baru",
  "category": "Pasar Modal",
  "program": "tvOneNews",
  "summary": "Bursa Efek Indonesia dan Otoritas Jasa Keuangan menggelar pertemuan daring dengan MSCI Inc pada Senin, 19 Oktober 2026, untuk membahas dua inisiatif baru terkait pasar modal Indonesia.",
  "takeaway": "Pertemuan dengan MSCI penting bagi investor karena indeks lembaga ini menjadi acuan utama penilaian pasar modal Indonesia di mata global.",
  "terbit": "2026-10-19T10:28:41+00:00"
 },
 {
  "id": "TlZwaU5MDFg",
  "title": "Antrean BBM di Ternate Mengular, Pertamina Siapkan Delivery",
  "category": "Energi",
  "program": "AKIS tvOne",
  "summary": "Warga dan sopir angkutan kota di Kota Ternate harus mengantre berjam-jam untuk mendapatkan BBM jenis Pertalite, sehingga Pertamina menyiapkan layanan pengantaran langsung ke titik antrean.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut kelancaran distribusi BBM bersubsidi yang berdampak langsung pada mobilitas dan aktivitas usaha warga di Ternate.",
  "terbit": "2026-10-19T07:06:41+00:00"
 },
 {
  "id": "ziusipeESGU",
  "title": "Bahlil: Cadangan BBM Nasional Pertalite di Atas 16 Hari",
  "category": "Energi",
  "program": "AKIS tvOne",
  "summary": "Kementerian Koordinator Bidang Hilirisasi dan Transisi Energi mencatat stok BBM jenis Pertalite berada di kisaran 16 hingga 18 hari, meski sempat mengalami penurunan.",
  "takeaway": "Penting bagi pembaca ekonomi karena ketahanan stok BBM memengaruhi stabilitas harga energi dan kelancaran distribusi di berbagai daerah.",
  "terbit": "2026-10-19T07:04:06+00:00"
 },
 {
  "id": "TRDcRLFLI34",
  "title": "BBM Pertalite di Ternate Hanya Tersedia di Satu SPBU",
  "category": "Energi",
  "program": "Kabar Siang",
  "summary": "Antrean sepeda motor dan mobil memanjang di SPBU Batu Anteru, Ternate, karena Pertalite hanya tersedia di satu stasiun pengisian di kota tersebut.",
  "takeaway": "Menyoroti persoalan distribusi BBM bersubsidi di daerah yang berdampak pada aktivitas transportasi dan ekonomi warga setempat.",
  "terbit": "2026-10-19T05:40:02+00:00"
 },
 {
  "id": "eS2F4xxx1qY",
  "title": "Antrean BBM Pertalite Capai 3,5 Jam di Ternate",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Sopir angkot di Ternate harus mengantre hingga 3,5 jam untuk mendapatkan BBM jenis Pertalite di SPBU Batu Anteru, menandakan gangguan pasokan bahan bakar bersubsidi di daerah.",
  "takeaway": "Antrean panjang BBM bersubsidi penting dipantau karena menyangkut kelancaran distribusi energi hingga ke daerah.",
  "terbit": "2026-10-18T14:58:24+00:00"
 },
 {
  "id": "AvpufMPhVD0",
  "title": "Kongres Syarikat Islam Angkat Tema Dakwah Ekonomi",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Kongres Nasional ke-42 Syarikat Islam di Surabaya mengusung tema Dakwah Ekonomi Menuju Kemerdekaan Sejati, membahas penguatan ekonomi umat lewat koperasi dan ekonomi syariah.",
  "takeaway": "Pembahasan penguatan ekonomi umat melalui koperasi dan ekonomi syariah relevan bagi pembaca yang mengikuti perkembangan sektor UMKM di Indonesia.",
  "terbit": "2026-10-18T14:54:24+00:00"
 },
 {
  "id": "bnvRPO9uYnU",
  "title": "Pemerintah Gandakan Kapal Atasi Krisis BBM di Bali",
  "category": "Energi",
  "program": "Kabar Hari Ini",
  "summary": "Pemerintah menambah jumlah kapal pengangkut BBM untuk mengatasi krisis pasokan di Bali, sementara Menko Bahlil Lahadalia memastikan stok BBM nasional masih aman meski stok Pertalite menurun.",
  "takeaway": "Langkah distribusi ini relevan bagi pembaca karena menyangkut ketahanan energi nasional dan potensi dampaknya pada pasokan serta harga BBM di daerah.",
  "terbit": "2026-10-17T16:31:29+00:00"
 },
 {
  "id": "4qqy9iIYt74",
  "title": "Gudang Penimbunan 10 Ton Solar Subsidi Dibongkar",
  "category": "Energi",
  "program": "Kabar Hari Ini",
  "summary": "Polda Jawa Tengah menyita 10 ton solar bersubsidi dari sebuah gudang di Cilacap, lengkap dengan tandon, galon, dan kartu barcode solar yang diduga dipakai untuk penyelewengan distribusi.",
  "takeaway": "Kasus ini penting bagi pembaca ekonomi karena menunjukkan kebocoran dalam distribusi BBM subsidi yang bisa mengurangi efektivitas kebijakan energi pemerintah.",
  "terbit": "2026-10-17T16:29:55+00:00"
 },
 {
  "id": "apl3G2oxUPY",
  "title": "Antrean BBM di SPBU Bali Mulai Berkurang",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Antrean kendaraan di sejumlah SPBU di Bali dilaporkan mulai berkurang, menjadi perkembangan positif setelah persoalan antrean dan ketersediaan bahan bakar minyak sempat menjadi keluhan masyarakat.",
  "takeaway": "Ketersediaan BBM menyangkut kelancaran distribusi energi dan aktivitas ekonomi sehari hari di Bali, sehingga perbaikan pasokan ini relevan bagi pembaca yang mengikuti isu energi domestik.",
  "terbit": "2026-10-17T15:04:16+00:00"
 },
 {
  "id": "wB1dsSgZfc4",
  "title": "Sistem Ganjil Genap Mulai Urai Antrean SPBU di Bali",
  "category": "Energi",
  "program": "AKIM",
  "summary": "Penerapan sistem ganjil genap untuk pembelian BBM bersubsidi di Bali mulai mengurangi antrean panjang di sejumlah SPBU di tengah keterbatasan pasokan.",
  "takeaway": "Relevan bagi pembaca yang mengikuti dampak kebijakan distribusi BBM bersubsidi terhadap mobilitas dan ekonomi daerah.",
  "terbit": "2026-10-17T12:56:31+00:00"
 },
 {
  "id": "iFYMDxd0uBo",
  "title": "Bali Terapkan Ganjil Genap Pengisian BBM Bersubsidi",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Pemerintah Provinsi Bali memberlakukan sistem ganjil genap untuk pengisian BBM bersubsidi jenis Pertalite mulai 17 hingga 19 Oktober 2026 sebagai langkah darurat.",
  "takeaway": "Menunjukkan respons pemerintah daerah terhadap tekanan pasokan energi bersubsidi yang berdampak langsung pada aktivitas ekonomi masyarakat.",
  "terbit": "2026-10-17T11:08:33+00:00"
 },
 {
  "id": "PeLBxE1JkCM",
  "title": "Bahlil Pastikan Stok BBM Nasional Aman 16-18 Hari",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Menko Bidang Hilirisasi dan Ketahanan Energi Bahlil Lahadalia menyatakan stok BBM nasional masih aman meski stok Pertalite menurun, dan meminta Pertamina menambah pasokan.",
  "takeaway": "Penting bagi pembaca ekonomi karena menyangkut ketahanan energi nasional yang berdampak pada aktivitas industri dan konsumsi masyarakat.",
  "terbit": "2026-10-17T11:08:23+00:00"
 },
 {
  "id": "rDmCljplxg0",
  "title": "Indonesia-Rusia Sepakat Bangun PLTN Terapung 200 MW",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Indonesia dan Rusia menyepakati proyek pembangkit listrik tenaga nuklir terapung berkapasitas 200 megawatt untuk memasok listrik ke wilayah utara Indonesia.",
  "takeaway": "Proyek ini menjadi langkah awal masuknya energi nuklir ke bauran energi nasional, sehingga layak dipantau pelaku pasar energi dan investor infrastruktur.",
  "terbit": "2026-10-17T10:30:20+00:00"
 },
 {
  "id": "buav72NREI0",
  "title": "DPR Dorong Perbaikan Berkelanjutan di Pasar Modal",
  "category": "Pasar Modal",
  "program": "AKAP",
  "summary": "Wakil Ketua DPR Sufmi Dasco Ahmad mendorong perbaikan berkelanjutan di pasar modal Indonesia untuk memperkuat kepercayaan investor dan transparansi.",
  "takeaway": "Sinyal dukungan politik terhadap reformasi pasar modal ini berpotensi memengaruhi arah kebijakan otoritas bursa dan minat investor domestik maupun asing.",
  "terbit": "2026-10-17T09:11:20+00:00"
 },
 {
  "id": "j92OBPCAcz4",
  "title": "Pengisian BBM di Bali Dibatasi, Motor 3 Liter per Transaksi",
  "category": "Energi",
  "program": "AKAP",
  "summary": "Pertamina membatasi pembelian BBM di Bali, dengan kuota maksimal 20 liter untuk mobil dan 3 liter untuk sepeda motor setiap transaksi.",
  "takeaway": "Pembatasan ini berdampak langsung pada konsumsi energi rumah tangga serta biaya operasional sektor transportasi dan pariwisata di Bali.",
  "terbit": "2026-10-17T09:02:43+00:00"
 },
 {
  "id": "17ZsxqKq35I",
  "title": "Pupuk Indonesia Jaga Pasokan Pupuk ke Petani",
  "category": "BUMN",
  "program": "Kabar Siang",
  "summary": "Pupuk Indonesia mendukung penyaluran pupuk bersubsidi melalui Koperasi Desa Merah Putih agar petani lebih mudah mendapatkan pupuk dengan harga terjangkau.",
  "takeaway": "Kebijakan distribusi pupuk bersubsidi ini berkaitan langsung dengan biaya produksi petani dan ketahanan pangan nasional.",
  "terbit": "2026-10-17T05:56:54+00:00"
 },
 {
  "id": "xDHLmboW_Jw",
  "title": "BBM Pertalite di Surabaya Langka, Warga Mengeluh",
  "category": "Energi",
  "program": "Kabar Siang",
  "summary": "Kelangkaan Pertalite terjadi di sejumlah SPBU Surabaya, membuat pengendara sepeda motor berkeliling mencari stasiun lain atau beralih membeli Pertamax.",
  "takeaway": "Kelangkaan BBM bersubsidi menggambarkan tekanan pada distribusi energi yang berdampak pada biaya hidup masyarakat sehari hari.",
  "terbit": "2026-10-17T05:48:09+00:00"
 },
 {
  "id": "SBXpQnhpdWw",
  "title": "Bali Berlakukan Sistem Ganjil Genap Pengisian BBM",
  "category": "Energi",
  "program": "Kabar Siang",
  "summary": "Pengisian BBM bersubsidi di seluruh Bali kini diatur dengan sistem ganjil genap untuk mempercepat proses dan mengurai antrean panjang di SPBU.",
  "takeaway": "Pengaturan distribusi BBM bersubsidi ini mencerminkan upaya pemerintah daerah menjaga pasokan energi tetap tepat sasaran.",
  "terbit": "2026-10-17T05:42:55+00:00"
 },
 {
  "id": "ivVEW-IKIZk",
  "title": "Sufmi Dasco Datangi BEI Usai IHSG Ambrol",
  "category": "Pasar Modal",
  "program": "Kabar Siang",
  "summary": "Wakil Ketua DPR Sufmi Dasco Ahmad mendatangi Bursa Efek Indonesia setelah Indeks Harga Saham Gabungan mengalami penurunan tajam pada Jumat siang.",
  "takeaway": "Kunjungan tokoh politik ke BEI menyoroti perhatian terhadap gejolak pasar saham yang dapat memengaruhi kepercayaan investor.",
  "terbit": "2026-10-17T05:40:44+00:00"
 },
 {
  "id": "1c_b-04FQ1c",
  "title": "OJK Jatuhkan Sanksi ke 835 Pihak Atas Pelanggaran Pasar Modal",
  "category": "Pasar Modal",
  "program": "Kabar Pagi",
  "summary": "Otoritas Jasa Keuangan mencatat 835 pihak terkena sanksi dan proses penegakan hukum sebagai bagian dari reformasi percepatan integritas pasar modal.",
  "takeaway": "Data penegakan sanksi ini penting bagi investor untuk menilai arah pengawasan OJK terhadap integritas pasar modal Indonesia.",
  "terbit": "2026-10-17T01:23:32+00:00"
 },
 {
  "id": "6-rhkRnSqyc",
  "title": "Melihat Pengolahan Sampah Jadi Energi Listrik",
  "category": "Energi",
  "program": "Kabar Pagi",
  "summary": "Kunjungan ke sebuah perusahaan energi memperlihatkan bagaimana sampah yang selama ini dianggap masalah kini diolah menjadi listrik, termasuk pemanfaatan residunya.",
  "takeaway": "Topik ini relevan bagi pembaca ekonomi karena menyangkut diversifikasi sumber energi dan efisiensi industri pengolahan sampah.",
  "terbit": "2026-10-17T01:20:41+00:00"
 },
 {
  "id": "JhG4eAZKRRk",
  "title": "Kementrans Pelajari Teknologi Pertanian Modern di China",
  "category": "Industri",
  "program": "Kabar Hari Ini",
  "summary": "Kementerian Transmigrasi menjajaki penerapan teknologi pertanian modern, hilirisasi, dan industrialisasi pedesaan lewat kunjungan kerja ke China.",
  "takeaway": "Menyangkut arah kebijakan hilirisasi dan industrialisasi pedesaan yang berpotensi mengubah struktur ekonomi di sektor pertanian dalam negeri.",
  "terbit": "2026-10-16T16:15:33+00:00"
 },
 {
  "id": "oEAy4T11ows",
  "title": "Anindya Bakrie: Perempuan Berperan Penting dalam Ekonomi RI",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Ketua Umum Kadin Indonesia Anindya Novyan Bakrie menegaskan peran penting perempuan dalam menggerakkan perekonomian nasional saat menghadiri IWBIF 2026.",
  "takeaway": "Pandangan Ketua Kadin ini relevan bagi pembaca ekonomi karena menyoroti kontribusi perempuan terhadap dunia usaha dan investasi di Indonesia.",
  "terbit": "2026-10-16T16:30:34+00:00"
 },
 {
  "id": "w0xjJy7nxyg",
  "title": "Antrean BBM di SPBU Bali Berlanjut hingga Hari Kelima",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Antrean panjang kendaraan di berbagai SPBU Bali masih terjadi hingga hari kelima, Jumat (16/10/2026), akibat keterlambatan distribusi bahan bakar minyak.",
  "takeaway": "Gangguan distribusi BBM ini berisiko mengganggu mobilitas warga dan aktivitas ekonomi, termasuk sektor pariwisata, di Bali.",
  "terbit": "2026-10-16T10:06:14+00:00"
 },
 {
  "id": "p5EscWKbGKg",
  "title": "Bahlil Lahadalia Pastikan Stok BBM Nasional Aman",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Menteri Koordinator Bidang Hilirisasi dan Investasi Bahlil Lahadalia menyatakan stok BBM nasional aman, sembari pemerintah mempercepat distribusi ke berbagai daerah.",
  "takeaway": "Pernyataan ini penting bagi publik di tengah kekhawatiran kelangkaan BBM yang berdampak pada aktivitas ekonomi harian.",
  "terbit": "2026-10-16T09:58:31+00:00"
 },
 {
  "id": "tsX_ZxcFlsE",
  "title": "OJK Temukan Dugaan Manipulasi Saham di Pasar Modal",
  "category": "Pasar Modal",
  "program": "Kabar Khusus",
  "summary": "Otoritas Jasa Keuangan menemukan dugaan praktik manipulasi saham di pasar modal Indonesia, sebagai bagian dari upaya memperkuat pengawasan perdagangan efek.",
  "takeaway": "Temuan ini relevan bagi investor karena menyangkut integritas pasar modal dan kepercayaan terhadap mekanisme perdagangan saham.",
  "terbit": "2026-10-16T09:28:11+00:00"
 },
 {
  "id": "ZfcTfSqOY1s",
  "title": "Menteri ESDM Ungkap Kondisi Stok BBM Nasional di Tengah Kelangkaan",
  "category": "Energi",
  "program": "Apa Kabar Indonesia Siang",
  "summary": "Menteri ESDM Bahlil Lahadalia mengungkap kondisi stok bahan bakar minyak nasional di tengah kelangkaan BBM dan antrean panjang di sejumlah SPBU.",
  "takeaway": "Pasokan BBM nasional berkaitan langsung dengan roda ekonomi dan aktivitas dunia usaha, sehingga penting dipantau pembaca.",
  "terbit": "2026-10-16T07:37:00+00:00"
 },
 {
  "id": "xuzmTz84OEs",
  "title": "IHSG Longsor 10 Persen, Puluhan Saham Terjun Bebas",
  "category": "Pasar Modal",
  "program": "OneNews Update",
  "summary": "Indeks Harga Saham Gabungan ambles 630,77 poin atau 10,76 persen ke level 5.233 pada sesi pertama perdagangan Jumat, 16 Oktober 2026, memicu kepanikan di lantai bursa.",
  "takeaway": "Penurunan tajam IHSG ini penting dipantau investor dan pelaku pasar sebagai sinyal risiko di pasar modal domestik.",
  "terbit": "2026-10-16T07:00:30+00:00"
 },
 {
  "id": "qCENNhCdOkg",
  "title": "Coca-Cola Foundation Kembangkan Embung Doho di Wonogiri",
  "category": "UMKM",
  "program": "AKIS",
  "summary": "Coca-Cola Foundation mendukung pengembangan Embung Doho di Wonogiri, Jawa Tengah, melalui inovasi panel surya dan program pengembangan usaha mikro, kecil, dan menengah.",
  "takeaway": "Program ini relevan bagi pembaca yang mengikuti pemberdayaan UMKM melalui dukungan sektor swasta.",
  "terbit": "2026-10-16T06:59:42+00:00"
 },
 {
  "id": "q_wsL7VSoas",
  "title": "Menko Bahlil Ungkap Stok BBM Nasional",
  "category": "Energi",
  "program": "AKIS",
  "summary": "Menteri Koordinator Bidang Hilirisasi dan Transisi Energi Bahlil Lahadalia menyebut stok BBM nasional saat ini berada di kisaran 16 hingga 18 hari berdasarkan laporan Pertamina.",
  "takeaway": "Data ketahanan stok BBM ini penting bagi pembaca untuk menilai keamanan pasokan energi nasional.",
  "terbit": "2026-10-16T06:48:44+00:00"
 },
 {
  "id": "Ih9I7mQQBJM",
  "title": "China Olah Sampah Jadi Energi Listrik",
  "category": "Energi",
  "program": "Kabar Siang",
  "summary": "China mengembangkan teknologi pengolahan sampah menjadi energi listrik atau waste-to-energy untuk menekan volume sampah sekaligus menambah pasokan listrik.",
  "takeaway": "Inovasi ini jadi referensi bagi pembaca yang mengikuti perkembangan industri energi alternatif global.",
  "terbit": "2026-10-16T05:50:24+00:00"
 },
 {
  "id": "ZHUFtyJrWJY",
  "title": "Garis Batas: Melindungi Pekerja, Menjaga Dunia Usaha",
  "category": "Ketenagakerjaan",
  "program": "Kabar Siang",
  "summary": "DPR RI menyoroti penguatan perlindungan tenaga kerja di tengah perkembangan ekonomi digital, mencakup hak pekerja formal, informal, hingga ojol dan kurir.",
  "takeaway": "Pembahasan regulasi ini relevan bagi pembaca yang memantau dampak ekonomi digital terhadap dunia kerja.",
  "terbit": "2026-10-16T05:46:36+00:00"
 },
 {
  "id": "grhUTvnKwFQ",
  "title": "Danantara Luncurkan Program Kesehatan, Pendidikan, dan Sanitasi",
  "category": "BUMN",
  "program": "Kabar Hari Ini",
  "summary": "Danantara Indonesia Trust memperluas program sosial di bidang kesehatan, pendidikan, serta air bersih dan sanitasi lewat sejumlah kemitraan strategis, termasuk penyaluran beasiswa.",
  "takeaway": "Perlu disimak karena menunjukkan arah alokasi dana kelolaan Danantara sebagai lembaga investasi negara, yang berkaitan dengan tata kelola BUMN.",
  "terbit": "2026-10-15T16:23:09+00:00"
 },
 {
  "id": "FASmEUT8QP8",
  "title": "Menteri ESDM Resmikan Kilang LPG Cilamaya di Karawang",
  "category": "Energi",
  "program": "Kabar Hari Ini",
  "summary": "Menteri Koordinator Bidang Hilirisasi dan ESDM Bahlil Lahadalia meresmikan Kilang LPG Cilamaya di Kabupaten Karawang, Jawa Barat.",
  "takeaway": "Peresmian kilang ini relevan karena menyangkut upaya pemerintah memperkuat pasokan dan ketahanan energi LPG dalam negeri.",
  "terbit": "2026-10-15T16:30:00+00:00"
 },
 {
  "id": "A-K-uLqQZ1c",
  "title": "Kadin Sumsel Expo 2026 Buka Peluang Usaha bagi Generasi Muda",
  "category": "UMKM",
  "program": "Kabar Hari Ini",
  "summary": "Kadin Sumsel Expo 2026 digelar di Palembang Square Mall pada 15 sampai 18 Oktober 2026 untuk membuka peluang usaha bagi generasi muda.",
  "takeaway": "Acara ini mencerminkan geliat kewirausahaan dan UMKM di Sumatera Selatan yang perlu dipantau pembaca ekonomi daerah.",
  "terbit": "2026-10-15T16:23:58+00:00"
 },
 {
  "id": "QeQBze5K4Ao",
  "title": "Indonesia Siap Gelar WCCE 2026 di Jakarta",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Indonesia akan menjadi tuan rumah World Conference on Creative Economy (WCCE) 2026, konferensi ekonomi kreatif internasional dan multilateral terbesar di dunia, yang digelar di Jakarta.",
  "takeaway": "Penting bagi pembaca ekonomi karena menunjukkan posisi sektor ekonomi kreatif Indonesia di kancah global.",
  "terbit": "2026-10-15T14:35:18+00:00"
 },
 {
  "id": "nJTjjaL-ubY",
  "title": "PT Multi Nice Paper Resmikan Pabrik Popok",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "PT Multi Medika Internasional Tbk meresmikan pabrik popok baru melalui anak usahanya, PT Multi Nice Paper Indonesia, di Legok, Kabupaten Tangerang, Banten.",
  "takeaway": "Relevan bagi pembaca ekonomi karena mencerminkan ekspansi investasi di sektor industri manufaktur consumer goods.",
  "terbit": "2026-10-15T14:24:20+00:00"
 },
 {
  "id": "kXpk5F6mreY",
  "title": "Kelangkaan BBM di Sejumlah SPBU di Bali Masih Terjadi",
  "category": "Energi",
  "program": "AKIM",
  "summary": "Kelangkaan BBM di sejumlah SPBU di Bali masih berlangsung hingga Kamis (15/10/2026), membuat warga mengantre sejak malam karena pasokan belum merata.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti gangguan distribusi energi di salah satu daerah dengan aktivitas ekonomi dan wisata tertinggi di Indonesia.",
  "terbit": "2026-10-15T12:00:35+00:00"
 },
 {
  "id": "4DVLovM6bkU",
  "title": "Bahlil Pastikan Stok BBM Nasional Aman 18 Hari ke Depan",
  "category": "Energi",
  "program": "AKIM",
  "summary": "Menko Hilirisasi dan Transisi Energi sekaligus Menteri ESDM Bahlil Lahadalia memastikan stok BBM nasional aman hingga 18 hari ke depan, menyusul rapat dengan Pertamina terkait kelangkaan BBM di Bali.",
  "takeaway": "Penting bagi pembaca ekonomi karena menyangkut ketahanan pasokan energi nasional dan respons pemerintah atas gangguan distribusi BBM di daerah.",
  "terbit": "2026-10-15T11:50:13+00:00"
 },
 {
  "id": "UEIro5vrB-s",
  "title": "Menkop Izinkan Kopdes Merah Putih Kelola Usaha Tambang",
  "category": "UMKM",
  "program": "OneNews Update",
  "summary": "Menteri Koperasi Ferry Juliantono menyatakan Koperasi Desa/Kelurahan Merah Putih kini diperbolehkan menjalankan usaha di sektor pertambangan.",
  "takeaway": "Kebijakan ini membuka jalan bagi koperasi desa untuk ikut mengelola sumber daya tambang, sebuah sektor yang sebelumnya didominasi perusahaan besar.",
  "terbit": "2026-10-15T11:00:13+00:00"
 },
 {
  "id": "uquL-ltqt30",
  "title": "Asap Karhutla Bikin Malaysia Rugi Rp5,8 Triliun Per Bulan",
  "category": "Global",
  "program": "OneNews Update",
  "summary": "Kabut asap lintas batas yang berkepanjangan diperkirakan menggerus perekonomian Malaysia hingga RM1,5 miliar atau sekitar Rp5,8 triliun per bulan.",
  "takeaway": "Angka kerugian ini menunjukkan bagaimana krisis kabut asap regional juga membawa beban ekonomi nyata, bukan sekadar masalah lingkungan dan kesehatan.",
  "terbit": "2026-10-15T10:30:02+00:00"
 },
 {
  "id": "-rvld-zq6dc",
  "title": "Said Iqbal dan Apindo Beda Pandangan soal Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "Indonesia Business Forum",
  "summary": "Perwakilan buruh dan pengusaha berbeda pandangan membahas UU Pelindungan Ketenagakerjaan yang disahkan DPR pada 6 Oktober 2026 sebagai tindak lanjut putusan Mahkamah Konstitusi.",
  "takeaway": "Penting diikuti karena aturan ini akan memengaruhi hubungan industrial dan iklim investasi ke depan.",
  "terbit": "2026-10-14T16:13:40+00:00"
 },
 {
  "id": "mZ9-qSkrIBM",
  "title": "Aturan Ketenagakerjaan Baru, Siapa yang Diuntungkan?",
  "category": "Ketenagakerjaan",
  "program": "Indonesia Business Forum",
  "summary": "Diskusi membahas dampak UU Pelindungan Ketenagakerjaan, yang disahkan pada 6 Oktober 2026, terhadap posisi pekerja dan pengusaha.",
  "takeaway": "Relevan bagi pelaku usaha dan pekerja yang ingin memahami pihak yang paling terdampak dari regulasi baru ini.",
  "terbit": "2026-10-14T15:56:40+00:00"
 },
 {
  "id": "0HHP33w-nVI",
  "title": "Agus Pambagio Ingatkan Pengawasan Dana Cadangan Pesangon",
  "category": "Ketenagakerjaan",
  "program": "Indonesia Business Forum",
  "summary": "Pengamat kebijakan publik Agus Pambagio menyoroti pentingnya pengawasan ketat atas dana cadangan pesangon dalam UU Pelindungan Ketenagakerjaan.",
  "takeaway": "Menyangkut kepastian hak pesangon pekerja sekaligus tata kelola dana perusahaan ke depan.",
  "terbit": "2026-10-14T15:14:22+00:00"
 },
 {
  "id": "4WxmMM8CPEM",
  "title": "Usul Jam Kerja 45 Jam, Apindo Soroti Produktivitas SDM",
  "category": "Ketenagakerjaan",
  "program": "Indonesia Business Forum",
  "summary": "Apindo menilai produktivitas tenaga kerja Indonesia masih rendah, di tengah usulan perpanjangan jam kerja menjadi 45 jam per minggu.",
  "takeaway": "Menyentuh isu daya saing tenaga kerja nasional yang berkaitan langsung dengan kebijakan jam kerja.",
  "terbit": "2026-10-14T15:07:06+00:00"
 },
 {
  "id": "E1axrH4bYzw",
  "title": "Said Iqbal: Jangan Pecat Karyawan Seenaknya",
  "category": "Ketenagakerjaan",
  "program": "Indonesia Business Forum",
  "summary": "Presiden Partai Buruh Said Iqbal menegaskan perusahaan tidak boleh sembarangan memberhentikan karyawan, di tengah pembahasan UU Pelindungan Ketenagakerjaan.",
  "takeaway": "Relevan karena menyangkut perlindungan hak pekerja dalam aturan ketenagakerjaan yang baru disahkan.",
  "terbit": "2026-10-14T14:50:38+00:00"
 },
 {
  "id": "BTryjI2wvuk",
  "title": "Mengungkap Masalah di Anak Perusahaan BUMN",
  "category": "BUMN",
  "program": "Indonesia Business Forum",
  "summary": "Diskusi mengangkat sejumlah persoalan yang membebani kinerja anak perusahaan BUMN, di tengah pembahasan regulasi ketenagakerjaan terbaru.",
  "takeaway": "Penting bagi pembaca yang mengikuti tata kelola dan kesehatan bisnis perusahaan pelat merah.",
  "terbit": "2026-10-14T14:46:45+00:00"
 },
 {
  "id": "HbFCHOpwbNM",
  "title": "DJP Kembangkan Sistem AI untuk Pantau Harta Wajib Pajak Kaya",
  "category": "Makroekonomi",
  "program": "OneNews Update",
  "summary": "Direktorat Jenderal Pajak tengah menyelesaikan sistem berbasis kecerdasan buatan untuk memantau perubahan kekayaan wajib pajak beraset tinggi di Indonesia.",
  "takeaway": "Relevan bagi pembaca karena menunjukkan arah penguatan pengawasan pajak orang kaya yang bisa berdampak pada kepatuhan pajak dan penerimaan negara.",
  "terbit": "2026-10-14T14:24:54+00:00"
 },
 {
  "id": "VB6fHNLu2lI",
  "title": "Aturan Ketenagakerjaan Baru, Siapa Diuntungkan?",
  "category": "Ketenagakerjaan",
  "program": "Indonesia Business Forum",
  "summary": "DPR dan pemerintah mengesahkan UU Pelindungan Ketenagakerjaan pada 6 Oktober 2026 sebagai tindak lanjut putusan Mahkamah Konstitusi yang memisahkan klaster ketenagakerjaan dari omnibus law sebelumnya.",
  "takeaway": "Aturan ini berpotensi mengubah hak dan kewajiban pekerja maupun pengusaha, sehingga relevan dipantau pelaku usaha dan tenaga kerja.",
  "terbit": "2026-10-14T12:32:51+00:00"
 },
 {
  "id": "H8rjRrlGoik",
  "title": "Pemadaman Listrik Bergilir Landa Batam, Aktivitas Warga Terganggu",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Batam dan sebagian Pulau Bintan sempat mengalami blackout total sebelum beralih menjadi pemadaman listrik bergilir di sejumlah wilayah.",
  "takeaway": "Gangguan pasokan listrik di Batam perlu disorot karena kawasan ini merupakan basis industri dan perdagangan penting di Kepulauan Riau.",
  "terbit": "2026-10-14T11:34:48+00:00"
 },
 {
  "id": "yXs6EEDo8rA",
  "title": "Evaluasi Sistem Kerja Kemitraan, Said Iqbal Kunjungi PT Pos Indonesia",
  "category": "Ketenagakerjaan",
  "program": "Kabar Merah Putih",
  "summary": "Penasihat Khusus Presiden Bidang Ketenagakerjaan dan Kesejahteraan Buruh, Said Iqbal, mengunjungi kantor pusat PT Pos Indonesia untuk mengevaluasi sistem kerja kemitraan di perusahaan tersebut.",
  "takeaway": "Evaluasi ini penting diikuti karena menyangkut status dan kesejahteraan pekerja kemitraan di salah satu BUMN logistik terbesar di Indonesia.",
  "terbit": "2026-10-14T08:38:20+00:00"
 },
 {
  "id": "60rNj3HYBdc",
  "title": "Industri Event Didorong Mampu Mendongkrak Ekonomi Indonesia",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Industri event di Indonesia didorong mengembangkan standar pengukuran dampak yang lebih objektif dan terukur agar kontribusinya terhadap ekonomi lebih maksimal.",
  "takeaway": "Standar pengukuran yang lebih baik membantu pelaku usaha dan pemerintah menilai kontribusi nyata industri event terhadap perekonomian nasional.",
  "terbit": "2026-10-14T08:37:08+00:00"
 },
 {
  "id": "DUFEWhoosgE",
  "title": "RI Kejar Target Jadi Negara Maju Sebelum Penduduk Menua",
  "category": "Makroekonomi",
  "program": "OneNews Update",
  "summary": "Indonesia disebut memiliki waktu 10 hingga 15 tahun untuk memanfaatkan bonus demografi sebelum jumlah penduduk menua, demi mengejar target menjadi negara maju.",
  "takeaway": "Jendela bonus demografi yang makin sempit membuat arah strategi pertumbuhan ekonomi jangka panjang Indonesia layak terus dipantau.",
  "terbit": "2026-10-14T08:23:46+00:00"
 },
 {
  "id": "-pma6JSOHk8",
  "title": "Antrean SPBU di Bali Mengular hingga 2 Kilometer",
  "category": "Energi",
  "program": "AKIS tvOne",
  "summary": "Kelangkaan bahan bakar minyak melanda sejumlah wilayah di Bali, memicu antrean hingga 2 kilometer di SPBU yang masih beroperasi akibat gangguan pasokan.",
  "takeaway": "Gangguan pasokan BBM di Bali relevan bagi pembaca ekonomi karena berdampak langsung pada mobilitas warga dan biaya operasional pelaku usaha di sektor pariwisata.",
  "terbit": "2026-10-14T06:56:09+00:00"
 },
 {
  "id": "0gkOOooNfDg",
  "title": "Kadin Targetkan Transaksi US$1 Miliar di Forum Bisnis RI-Yunani",
  "category": "Bisnis",
  "program": "Kabar Siang",
  "summary": "Kadin Indonesia menggelar Indonesia-Greece Business Forum untuk memperkuat diplomasi ekonomi bilateral dengan target transaksi hingga US$1 miliar.",
  "takeaway": "Forum ini menandai upaya pelaku usaha memperluas pasar ekspor dan investasi ke kawasan Eropa di tengah dinamika perdagangan global.",
  "terbit": "2026-10-14T05:59:13+00:00"
 },
 {
  "id": "ffV2eUnzO2E",
  "title": "Kadin Genjot Pertumbuhan Investasi dan Perdagangan",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Kadin menggelar audiensi dengan Duta Besar RI untuk Belgia, Luksemburg, dan Uni Eropa guna membahas perjanjian dagang serta mendorong investasi dan perdagangan.",
  "takeaway": "Relevan bagi pembaca yang mengikuti perkembangan hubungan dagang Indonesia dengan Uni Eropa.",
  "terbit": "2026-10-13T16:18:49+00:00"
 },
 {
  "id": "oTFWS1yAf6I",
  "title": "Kadin dan Kementerian LH Dorong Investasi Hilirisasi",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Kadin Indonesia bersama Kementerian Lingkungan Hidup menggelar rapat koordinasi nasional di bidang investasi, energi, dan lingkungan hidup untuk mendorong hilirisasi.",
  "takeaway": "Penting bagi pembaca yang mencermati arah kebijakan investasi dan hilirisasi industri nasional.",
  "terbit": "2026-10-13T15:52:30+00:00"
 },
 {
  "id": "pQ-8TkROZNQ",
  "title": "Menko AHY Hadiri Digital Infrastructure Summit",
  "category": "Teknologi",
  "program": "Kabar Hari Ini",
  "summary": "Menteri Koordinator Infrastruktur dan Pembangunan Kewilayahan Agus Harimurti Yudhoyono menghadiri Digital Infrastructure Summit dan menyoroti kebutuhan infrastruktur untuk mendukung ekonomi digital Indonesia.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan infrastruktur yang menopang pertumbuhan ekonomi digital nasional.",
  "terbit": "2026-10-12T16:19:54+00:00"
 },
 {
  "id": "IqsYnyl-2Rg",
  "title": "Kadin Bahas Kerja Sama Investasi dengan Finlandia",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Kadin Indonesia bersama Kementerian Investasi dan Hilirisasi atau BKPM menerima delegasi bisnis Finlandia untuk menjajaki peluang kerja sama investasi.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut potensi masuknya investasi asing ke Indonesia.",
  "terbit": "2026-10-12T08:44:13+00:00"
 },
 {
  "id": "y7pIJslhJjI",
  "title": "Kerja Sama Perdagangan Indonesia dan Mesir",
  "category": "Global",
  "program": "Kabar Hari Ini",
  "summary": "Ketua Umum Kadin Indonesia Anindya Novyan Bakrie menilai kerja sama perdagangan Indonesia dan Mesir masih berpeluang berkembang, dengan nilai perdagangan kedua negara diproyeksikan menembus US$3 miliar.",
  "takeaway": "Proyeksi kenaikan nilai dagang hingga US$3 miliar relevan bagi pembaca yang mengikuti perluasan pasar ekspor Indonesia di kawasan Timur Tengah dan Afrika.",
  "terbit": "2026-10-11T16:11:15+00:00"
 },
 {
  "id": "8bz_ccR8eqo",
  "title": "Potensi Wisata, Kuliner, dan UMKM di Sirkuit Mandalika",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Gelaran MotoGP Mandalika 2026 membuka peluang ekonomi bagi pelaku usaha mikro, kecil, dan menengah lokal lewat sektor wisata dan kuliner di sekitar sirkuit.",
  "takeaway": "Menggambarkan dampak ekonomi nyata dari event olahraga internasional terhadap pelaku UMKM di daerah.",
  "terbit": "2026-10-11T05:37:28+00:00"
 },
 {
  "id": "b9Yusr7bhYQ",
  "title": "Presiden Trump Longgarkan Sanksi BBM Rusia ke AS",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Presiden Trump melonggarkan sanksi terhadap bahan bakar Rusia, membuka jalan bagi pasokan ratusan ribu ton solar Rusia ke pasar Amerika Serikat.",
  "takeaway": "Pelonggaran sanksi ini berpotensi mengubah pasokan dan harga BBM di pasar energi global, termasuk solar.",
  "terbit": "2026-10-10T15:41:57+00:00"
 },
 {
  "id": "N2d925sOVR0",
  "title": "Optimalisasi Potensi Wisata Dorong Ekonomi Masyarakat",
  "category": "UMKM",
  "program": "Proaktif",
  "summary": "Program Proaktif mengulas optimalisasi potensi wisata Nepal van Java di Dusun Butuh, Kabupaten Magelang, Jawa Tengah, yang dinilai mampu mendorong peningkatan ekonomi masyarakat setempat.",
  "takeaway": "Menggambarkan bagaimana sektor wisata dapat menjadi penggerak ekonomi masyarakat di tingkat desa, relevan bagi pembaca yang mengikuti isu ekonomi daerah dan UMKM.",
  "terbit": "2026-10-10T11:05:12+00:00"
 },
 {
  "id": "hobY8xz0X8A",
  "title": "Mandalika Street Food Festival Gandeng UMKM Lokal",
  "category": "UMKM",
  "program": "AKAP",
  "summary": "Mandalika Street Food Festival yang digelar berbarengan dengan MotoGP Mandalika 2026 menghadirkan kuliner khas Lombok, Bima, dan Sumbawa. Lebih dari 70 persen UMKM kuliner NTB memanfaatkan ajang ini untuk memperluas pasar.",
  "takeaway": "Menunjukkan bagaimana perhelatan olahraga berskala besar bisa dimanfaatkan sebagai panggung pemasaran bagi pelaku UMKM kuliner di daerah.",
  "terbit": "2026-10-10T09:12:12+00:00"
 },
 {
  "id": "y1sLK2y64Qs",
  "title": "MotoGP Mandalika Buka Peluang UMKM Lokal",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Gelaran MotoGP Mandalika 2026 membuka kesempatan bagi pelaku UMKM setempat untuk memasarkan produk dan mengembangkan usahanya di tengah ajang balap internasional.",
  "takeaway": "Event olahraga berskala global ini memberi dampak ekonomi langsung bagi pelaku usaha kecil di sekitar sirkuit.",
  "terbit": "2026-10-10T05:43:12+00:00"
 },
 {
  "id": "zwbR8adf6lU",
  "title": "Potensi Petani Kopi Pinogu Perluas Pangsa Pasar",
  "category": "UMKM",
  "program": "Kabar Dari Desa",
  "summary": "Petani kopi Pinogu di Bone Bolango, Gorontalo, terus bertahan mengembangkan potensi kopi lokal meski menghadapi keterbatasan akses dan medan yang berat untuk memperluas pasar.",
  "takeaway": "Kisah ini menggambarkan tantangan sektor perkebunan rakyat dalam menembus pasar yang lebih luas.",
  "terbit": "2026-10-10T05:28:36+00:00"
 },
 {
  "id": "V9l3W0w1KWQ",
  "title": "Harga Cabai Rawit Merah Tembus Rp70 Ribu per Kilogram",
  "category": "Makroekonomi",
  "program": "Kabar Siang",
  "summary": "Harga cabai rawit merah di pasar tradisional Surabaya melonjak dari Rp30 ribu menjadi Rp70 ribu per kilogram, seiring naiknya harga sejumlah bumbu dan sayuran lain.",
  "takeaway": "Lonjakan harga pangan seperti ini berdampak langsung pada daya beli masyarakat dan laju inflasi daerah.",
  "terbit": "2026-10-10T05:17:45+00:00"
 },
 {
  "id": "kUkZ_EhR3PU",
  "title": "Pameran Modifikasi Otomotif IMX 2026 Resmi Dibuka di BSD",
  "category": "Industri",
  "program": "Kabar Pagi",
  "summary": "Indonesia Modification & Lifestyle Expo (IMX) 2026 resmi dibuka di ICE BSD City, Tangerang, dan berlangsung hingga 11 Oktober 2026. Pameran otomotif ini melibatkan pelaku usaha mikro di sektor modifikasi kendaraan.",
  "takeaway": "Pameran ini mencerminkan perputaran bisnis di industri modifikasi otomotif sekaligus ruang bagi pelaku usaha mikro untuk ikut tumbuh.",
  "terbit": "2026-10-10T00:55:03+00:00"
 },
 {
  "id": "XGxANWaMWY0",
  "title": "Pegadaian Gandeng Polri Perkuat Pengamanan Aset dan Operasional",
  "category": "BUMN",
  "program": "tvOneNews",
  "summary": "PT Pegadaian menjalin perjanjian kerja sama dengan Polri untuk memperkuat pengamanan aset dan kelancaran operasional perusahaan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut tata kelola risiko dan keamanan operasional BUMN jasa keuangan nonbank.",
  "terbit": "2026-10-09T11:41:34+00:00"
 },
 {
  "id": "jL6tKdLiZ98",
  "title": "Biaya Haji 2027 Disepakati Pemerintah dan DPR",
  "category": "Makroekonomi",
  "program": "Kabar Hari Ini",
  "summary": "Pemerintah dan DPR menetapkan Biaya Penyelenggaraan Ibadah Haji (BPIH) 2027 sebesar Rp98,46 juta, termasuk rincian Biaya Perjalanan Ibadah Haji (Bipih) yang ditanggung jemaah.",
  "takeaway": "Penetapan BPIH menyangkut alokasi anggaran negara dan subsidi haji, sehingga relevan bagi pembaca yang mengikuti kebijakan fiskal pemerintah.",
  "terbit": "2026-10-08T16:40:29+00:00"
 },
 {
  "id": "QnHbUfBfosE",
  "title": "Strategi Pelaku Bisnis Event Organizer Hadapi Tekanan Ekonomi",
  "category": "Bisnis",
  "program": "tvOneNews",
  "summary": "Bisnis event organizer, termasuk kompetisi lari dan fun run, disebut terus tumbuh pesat dalam dua dekade terakhir meski menghadapi tekanan ekonomi. Pelaku usaha di sektor ini menerapkan sejumlah siasat untuk tetap bertahan.",
  "takeaway": "Menggambarkan daya tahan sektor jasa dan event kreatif di tengah perlambatan ekonomi, relevan bagi pembaca yang mengamati dinamika bisnis non konvensional.",
  "terbit": "2026-10-08T17:12:00+00:00"
 },
 {
  "id": "HRH4nb6fqGw",
  "title": "Bisnis Event Organizer Masih Menguntungkan?",
  "category": "Bisnis",
  "program": "Indonesia Business Forum",
  "summary": "Bisnis event organizer, khususnya event lari dan kompetisi, disebut tumbuh pesat di Indonesia dalam dua dekade terakhir dan masih menjanjikan secara bisnis.",
  "takeaway": "Menggambarkan peluang ekonomi dari sektor jasa event yang terus berkembang di Indonesia.",
  "terbit": "2026-10-08T16:23:50+00:00"
 },
 {
  "id": "BWSh15fhqvA",
  "title": "Ekonom Soroti Potensi Event Internasional di Indonesia",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Ekonom memberikan pandangan soal potensi ekonomi dari penyelenggaraan event internasional, termasuk event lari, yang pasarnya tumbuh di Indonesia.",
  "takeaway": "Perspektif ekonom membantu menilai dampak penyelenggaraan event besar terhadap perputaran ekonomi lokal.",
  "terbit": "2026-10-08T15:30:01+00:00"
 },
 {
  "id": "ohadkCvpOS8",
  "title": "DPR dan Pemerintah Rampungkan Perpres Tarif Ojol",
  "category": "Bisnis",
  "program": "Kabar Utama",
  "summary": "DPR dan pemerintah merampungkan harmonisasi aturan ojek online, termasuk pengaturan tarif dan layanan angkutan barang.",
  "takeaway": "Regulasi tarif ojol berpengaruh langsung pada ekosistem bisnis transportasi daring dan pendapatan mitra pengemudi.",
  "terbit": "2026-10-08T15:28:34+00:00"
 },
 {
  "id": "SKnXRkX0WOE",
  "title": "Kemenekraf Tanggapi Keluhan Birokrasi Perizinan Event",
  "category": "UMKM",
  "program": "Indonesia Business Forum",
  "summary": "Kementerian Ekonomi Kreatif merespons keluhan pelaku usaha soal birokrasi dan perizinan event yang dinilai masih menyulitkan di Indonesia.",
  "takeaway": "Isu perizinan ini relevan bagi pelaku usaha event dan ekonomi kreatif yang hendak berekspansi.",
  "terbit": "2026-10-08T15:27:50+00:00"
 },
 {
  "id": "zlEK4p-ku9M",
  "title": "Pengamat Nilai Bisnis EO Masih Menggairahkan",
  "category": "Bisnis",
  "program": "Indonesia Business Forum",
  "summary": "Pengamat menilai bisnis event organizer di Indonesia masih menjanjikan, didorong pertumbuhan event lari dan kompetisi dalam beberapa tahun terakhir.",
  "takeaway": "Menyajikan gambaran pertumbuhan sektor jasa event bagi pembaca yang mengikuti dinamika ekonomi kreatif.",
  "terbit": "2026-10-08T15:19:26+00:00"
 },
 {
  "id": "hqZCuhdwmbU",
  "title": "Direktur IdeaRun: Mencari Sponsor Event Lari Tidak Mudah",
  "category": "Bisnis",
  "program": "Indonesia Business Forum",
  "summary": "Bisnis event lari di Indonesia tumbuh pesat dalam dua dekade terakhir, namun mencari sponsor untuk mendanai penyelenggaraan acara ini tidak semudah yang dibayangkan, menurut Direktur IdeaRun.",
  "takeaway": "Menyoroti dinamika pembiayaan di balik industri event olahraga yang berkembang menjadi segmen bisnis baru di Indonesia.",
  "terbit": "2026-10-08T15:05:25+00:00"
 },
 {
  "id": "qEOiNaakxs8",
  "title": "UU Ketenagakerjaan Baru Perketat Aturan PHK dan Pesangon",
  "category": "Ketenagakerjaan",
  "program": "Kabar Utama",
  "summary": "DPR mengesahkan UU Perlindungan Ketenagakerjaan yang memperketat aturan pemutusan hubungan kerja. Menteri Ketenagakerjaan menyebut pesangon minimal kini satu kali gaji, naik dari sebelumnya 0,5 kali.",
  "takeaway": "Aturan baru ini berdampak langsung pada hak pekerja dan beban biaya perusahaan saat terjadi pemutusan hubungan kerja.",
  "terbit": "2026-10-08T14:47:21+00:00"
 },
 {
  "id": "NPtNGbdlQyc",
  "title": "Presiden Prabowo Luncurkan Proyek Hilirisasi Rp180 Triliun di Malut",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Presiden Prabowo Subianto meluncurkan ekspor perdana baterai kendaraan listrik serta 11 proyek hilirisasi di kawasan Indonesia Weda Bay Industrial Park, Maluku Utara, dengan nilai investasi Rp180 triliun.",
  "takeaway": "Proyek ini menjadi penanda kemajuan hilirisasi nikel yang menjadi andalan strategi industrialisasi pemerintah.",
  "terbit": "2026-10-08T14:36:13+00:00"
 },
 {
  "id": "JI6lVeFnkWU",
  "title": "Presiden Prabowo Luncurkan Ekspor Perdana Baterai EV dan Hilirisasi",
  "category": "Industri",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto meluncurkan ekspor perdana baterai kendaraan listrik sekaligus 11 proyek hilirisasi di kawasan Indonesia Weda Bay Industrial Park, Halmahera Tengah, Maluku Utara.",
  "takeaway": "Peluncuran ini penting bagi pembaca ekonomi karena menandai kemajuan strategi hilirisasi nikel dan rantai pasok baterai kendaraan listrik nasional.",
  "terbit": "2026-10-08T12:01:37+00:00"
 },
 {
  "id": "1zg8jXrSUgA",
  "title": "DPR dan Pemerintah Rampungkan Perpres Ojek Online",
  "category": "Ketenagakerjaan",
  "program": "Kabar Petang",
  "summary": "DPR dan pemerintah menyatakan telah merampungkan sinkronisasi serta harmonisasi aturan mengenai ojek online menjelang penerbitan Peraturan Presiden terkait layanan transportasi daring.",
  "takeaway": "Regulasi ini relevan bagi pembaca ekonomi karena menyangkut kepastian hukum dan kesejahteraan mitra pengemudi di sektor transportasi daring.",
  "terbit": "2026-10-08T12:02:38+00:00"
 },
 {
  "id": "TrVL5e1N3ow",
  "title": "Perpres Ojol Atur Tarif Angkutan Orang hingga Barang",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "DPR RI dan pemerintah merampungkan peraturan presiden yang mengatur ekosistem ojek online, mencakup tarif angkutan orang, barang, hingga makanan.",
  "takeaway": "Aturan ini penting bagi pelaku usaha transportasi daring dan jutaan pengemudi ojol yang selama ini menunggu kepastian tarif.",
  "terbit": "2026-10-08T10:03:45+00:00"
 },
 {
  "id": "XTO3Czx8GqA",
  "title": "Presiden Prabowo Luncurkan Program Hilirisasi di Halmahera Tengah",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto meluncurkan ekspor perdana baterai kendaraan listrik serta 11 proyek hilirisasi di kawasan industri Weda Bay, Halmahera Tengah.",
  "takeaway": "Peluncuran ini menjadi tonggak konkret dari strategi hilirisasi nikel yang menjadi andalan kebijakan industrialisasi pemerintah.",
  "terbit": "2026-10-08T09:52:57+00:00"
 },
 {
  "id": "b8ResNLpPZg",
  "title": "Pemerintah dan DPR Sepakati Biaya Haji 2027 Rp98,4 Juta",
  "category": "Makroekonomi",
  "program": "OneNews Update",
  "summary": "Pemerintah dan DPR RI menetapkan Biaya Penyelenggaraan Ibadah Haji 2027 sebesar Rp98,4 juta, termasuk komponen biaya perjalanan haji yang ditanggung jemaah.",
  "takeaway": "Keputusan ini berdampak langsung pada anggaran calon jemaah haji serta pengelolaan dana haji oleh negara.",
  "terbit": "2026-10-08T08:00:10+00:00"
 },
 {
  "id": "aS2vCIurwFs",
  "title": "Presiden Prabowo Luncurkan 11 Proyek Hilirisasi",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto meluncurkan ekspor perdana baterai kendaraan listrik sekaligus 11 proyek hilirisasi di Kawasan Industri Weda Bay, Halmahera Tengah.",
  "takeaway": "Peluncuran ini menjadi tonggak lanjutan kebijakan hilirisasi nikel yang selama ini jadi andalan strategi industri nasional.",
  "terbit": "2026-10-08T06:55:01+00:00"
 },
 {
  "id": "nasZOFbNljY",
  "title": "Presiden Prabowo: Hilirisasi Serap 100 Ribu Tenaga Kerja",
  "category": "Ketenagakerjaan",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto meresmikan proyek hilirisasi senilai US$10,2 miliar atau setara Rp180 triliun di Weda Bay Industrial Park, yang diproyeksikan menyerap 100 ribu tenaga kerja.",
  "takeaway": "Data penyerapan tenaga kerja ini penting untuk menakar dampak nyata investasi hilirisasi terhadap pasar kerja di kawasan timur Indonesia.",
  "terbit": "2026-10-08T06:41:14+00:00"
 },
 {
  "id": "0SZ_FamdMPY",
  "title": "Presiden Prabowo: Indonesia Tak Kolaps, Masa Depan Cerah",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menegaskan optimisme atas perekonomian Indonesia bersamaan dengan peluncuran ekspor perdana baterai kendaraan listrik dan 11 proyek hilirisasi di Weda Bay.",
  "takeaway": "Pernyataan ini memberi konteks arah kebijakan ekonomi pemerintah di tengah sorotan terhadap kinerja hilirisasi nasional.",
  "terbit": "2026-10-08T06:38:14+00:00"
 },
 {
  "id": "42CTial3mWc",
  "title": "Setahun Koperasi Desa Merah Putih Kembang, Kulon Progo",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Koperasi Desa Merah Putih di Kalurahan Kembang, Kulon Progo, genap berjalan satu tahun dan disebut mendorong perputaran ekonomi di tingkat desa.",
  "takeaway": "Menunjukkan perkembangan program koperasi desa sebagai instrumen penguatan ekonomi lokal yang relevan bagi pembaca yang mengikuti isu UMKM dan ekonomi daerah.",
  "terbit": "2026-10-07T09:45:46+00:00"
 },
 {
  "id": "FxKglARxGhA",
  "title": "Indonesia Dorong Tata Kelola Royalti Hak Cipta Lintas Negara",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah Indonesia mendorong tata kelola royalti hak cipta lintas negara dalam forum dialog global di Bali untuk melindungi hak ekonomi pencipta di era digital.",
  "takeaway": "Tata kelola royalti lintas negara menyangkut aliran pendapatan pelaku industri kreatif dan digital, sehingga relevan bagi pembaca ekonomi.",
  "terbit": "2026-10-07T08:39:57+00:00"
 },
 {
  "id": "48iGCj5wQvs",
  "title": "Aturan Pesangon Tak Boleh Dikali 0,5, PHK Diperketat",
  "category": "Ketenagakerjaan",
  "program": "OneNews Update",
  "summary": "Menteri Ketenagakerjaan Yassierli menegaskan perusahaan tidak bisa lagi sembarangan melakukan PHK, seiring aturan baru yang melarang pengali pesangon sebesar 0,5.",
  "takeaway": "Perubahan aturan pesangon dan PHK berdampak langsung pada biaya tenaga kerja perusahaan dan kepastian hak pekerja.",
  "terbit": "2026-10-07T08:00:20+00:00"
 },
 {
  "id": "kY583wYYspo",
  "title": "Satu Tahun Koperasi Desa Merah Putih",
  "category": "UMKM",
  "program": "AKIP",
  "summary": "Koperasi Desa/Kalurahan Merah Putih di Kabupaten Kulon Progo memasuki usia satu tahun, setelah diluncurkan Bupati Agung Setyawan pada Juli 2025 bertepatan dengan Hari Koperasi Nasional ke-78.",
  "takeaway": "Perkembangan koperasi desa ini mencerminkan arah kebijakan penguatan ekonomi kerakyatan dan UMKM di tingkat desa yang patut dipantau pembaca.",
  "terbit": "2026-10-07T00:21:56+00:00"
 },
 {
  "id": "4Zf2YtdtBM4",
  "title": "Kadin Perkuat Dunia Usaha dengan Nilai Kebangsaan",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Kadin Indonesia bersama Lemhannas RI menggelar Program Pemantapan Nilai-Nilai Kebangsaan Angkatan ke-121 untuk memperkuat pemahaman pengusaha mengenai nilai kebangsaan dan posisi dunia usaha.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut upaya memperkuat kapasitas dan wawasan kebangsaan pelaku usaha sebagai bagian dari ekosistem bisnis nasional.",
  "terbit": "2026-10-06T16:32:32+00:00"
 },
 {
  "id": "5dGQQBXYsa0",
  "title": "DPR Sahkan RUU Perlindungan Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Utama",
  "summary": "DPR RI mengesahkan RUU Perlindungan Ketenagakerjaan menjadi undang-undang dalam rapat paripurna pada 6 Oktober 2026, di tengah aksi unjuk rasa buruh yang ditemui langsung oleh pimpinan DPR.",
  "takeaway": "Pengesahan undang-undang ini penting diikuti karena berdampak langsung pada hak pekerja dan kewajiban dunia usaha dalam hubungan ketenagakerjaan.",
  "terbit": "2026-10-06T16:13:29+00:00"
 },
 {
  "id": "3GLyflssEDk",
  "title": "DPR Umumkan Pengesahan RUU Pelindungan Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "AKIM",
  "summary": "DPR RI menemui massa buruh dan mengumumkan pengesahan RUU Pelindungan Ketenagakerjaan, aturan yang berkaitan langsung dengan nasib para pekerja.",
  "takeaway": "Pengesahan RUU ini layak disimak pembaca ekonomi karena berpotensi mengubah aturan hubungan industrial dan beban ketenagakerjaan bagi dunia usaha.",
  "terbit": "2026-10-06T12:24:09+00:00"
 },
 {
  "id": "nHD8zfoUQZg",
  "title": "DPR Resmi Sahkan UU Perlindungan Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Merah Putih",
  "summary": "DPR RI mengesahkan Undang-Undang Perlindungan Ketenagakerjaan dalam rapat paripurna ke-9 masa persidangan I tahun sidang 2026-2027.",
  "takeaway": "Pengesahan UU ini relevan bagi pelaku usaha dan pekerja karena berpotensi mengubah aturan hubungan industrial di Indonesia.",
  "terbit": "2026-10-06T08:32:41+00:00"
 },
 {
  "id": "eZ4AKYXv69I",
  "title": "Tamsyi Tour Gelar Business Partner Gathering 2026",
  "category": "Bisnis",
  "program": "tvOneNews",
  "summary": "PT Tamasya Hati Global, atau Tamsitour, menggelar Business Partner Gathering 2026 yang dihadiri puluhan mitra bisnis, komunitas, dan pejabat daerah untuk memperkuat kolaborasi usaha.",
  "takeaway": "Acara ini mencerminkan dinamika kolaborasi bisnis di sektor pariwisata dan jaringan kemitraan usaha lokal.",
  "terbit": "2026-10-06T02:28:08+00:00"
 },
 {
  "id": "SiAz0jv5UR0",
  "title": "In This Economy: Kelas Menengah Turun Kasta Lagi?",
  "category": "Makroekonomi",
  "program": "Satgas Kelitik",
  "summary": "Program ini mengulas isu penurunan kelas sosial ekonomi kelompok kelas menengah, sekaligus menyoroti dua tahun perjalanan Danantara dalam mengelola dan mengembangkan aset negara.",
  "takeaway": "Relevan bagi pembaca ekonomi karena membahas evaluasi kinerja Danantara sebagai pengelola aset negara dan kaitannya dengan kondisi daya beli kelas menengah.",
  "terbit": "2026-10-05T17:10:27+00:00"
 },
 {
  "id": "rbKctMOqSa4",
  "title": "Kadin Dorong Pengembangan Ekonomi Hijau",
  "category": "Makroekonomi",
  "program": "Kabar Hari Ini",
  "summary": "Kamar Dagang dan Industri Indonesia mendorong pengembangan ekonomi hijau sebagai bagian dari upaya memperkuat pertumbuhan ekonomi yang berkelanjutan.",
  "takeaway": "Relevan bagi pembaca karena menyangkut arah kebijakan dunia usaha dalam mendukung transisi ekonomi berkelanjutan di Indonesia.",
  "terbit": "2026-10-05T16:01:46+00:00"
 },
 {
  "id": "9oyVVSNsJo8",
  "title": "DPR Gelar Rapat Keputusan Tingkat I RUU Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "tvOneNews",
  "summary": "DPR RI menggelar rapat kerja pengambilan keputusan tingkat pertama atas Rancangan Undang-Undang Pelindungan Ketenagakerjaan, dipimpin Wakil Ketua DPR Sufmi Dasco Ahmad.",
  "takeaway": "Perkembangan RUU ini penting diikuti karena akan mengubah aturan main hubungan kerja antara pengusaha dan pekerja di Indonesia.",
  "terbit": "2026-10-05T12:45:57+00:00"
 },
 {
  "id": "8W3Ad0D7w_E",
  "title": "Pemerintah dan DPR Sepakati RUU Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Utama",
  "summary": "Pemerintah menyatakan menerima RUU Pelindungan Ketenagakerjaan dan menyetujui pembahasannya dilanjutkan ke tingkat II untuk diputuskan dalam rapat paripurna DPR.",
  "takeaway": "Kesepakatan ini menandai RUU Ketenagakerjaan semakin dekat disahkan, sesuatu yang berdampak langsung pada iklim ketenagakerjaan dan dunia usaha.",
  "terbit": "2026-10-05T13:56:08+00:00"
 },
 {
  "id": "3FdnxDatEsU",
  "title": "Akselerasi EV di Indonesia: Kebijakan, Tantangan, dan Hilirisasi Industri",
  "category": "Industri",
  "program": "CAKEPP",
  "summary": "Membahas insentif kendaraan listrik di Indonesia serta tantangan hilirisasi industri EV sebagai bagian dari strategi transisi energi di sektor transportasi.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti dampak kebijakan insentif EV terhadap hilirisasi industri dan arah transisi energi nasional.",
  "terbit": "2026-10-05T12:00:56+00:00"
 },
 {
  "id": "C2WEm1Ttwh8",
  "title": "Utang Whoosh Dicicil 80 Tahun, Pakar Ingatkan Risiko ke APBN",
  "category": "Makroekonomi",
  "program": "OneNews Update",
  "summary": "Utang proyek Kereta Cepat Jakarta-Bandung (Whoosh) yang dicicil hingga 80 tahun disorot karena berpotensi membebani APBN. Menteri Keuangan Suahasil Nazara dihadapkan pada tantangan mengelola beban utang tersebut.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut keberlanjutan fiskal negara dan risiko utang jangka panjang proyek infrastruktur strategis.",
  "terbit": "2026-10-05T06:30:21+00:00"
 },
 {
  "id": "wG_oIR1h7e0",
  "title": "Desainer Lokal Unjuk Kreasi Bidik Pasar Dunia",
  "category": "Industri",
  "program": "Kabar Siang",
  "summary": "Borneo International Fashion Festival 2026 menjadi ajang bagi desainer lokal memamerkan karya sekaligus membangun ekosistem industri fashion di Kalimantan dengan target pasar global.",
  "takeaway": "Relevan sebagai gambaran upaya daerah mengembangkan industri kreatif berorientasi ekspor.",
  "terbit": "2026-10-04T05:55:28+00:00"
 },
 {
  "id": "gZ1-1YiE6Vw",
  "title": "Kupas Kepiting Jadi Sumber Penghasilan Warga Pesisir",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Usaha pengupasan rajungan yang digeluti ibu-ibu di pesisir Kabupaten Maros, Sulawesi Selatan, kini menjadi salah satu aktivitas ekonomi andalan warga setempat.",
  "takeaway": "Menggambarkan geliat ekonomi UMKM berbasis sumber daya laut yang menopang pendapatan masyarakat pesisir.",
  "terbit": "2026-10-04T05:47:43+00:00"
 },
 {
  "id": "GH0px3XJDZ0",
  "title": "Prospek Bisnis Haji dan Umrah Cerah, Jannah Firdaus Target 30 Ribu Jemaah",
  "category": "Bisnis",
  "program": "Kabar Pagi",
  "summary": "Industri perjalanan haji dan umrah di Indonesia dinilai masih prospektif seiring tingginya minat masyarakat, dengan Jannah Firdaus menargetkan memberangkatkan 30 ribu jemaah pada 2026.",
  "takeaway": "Menunjukkan geliat sektor jasa perjalanan ibadah sebagai salah satu lini bisnis yang terus tumbuh di Indonesia.",
  "terbit": "2026-10-04T00:37:41+00:00"
 },
 {
  "id": "GpWLiiOJ20k",
  "title": "Indonesia Butuh Pendanaan Global Capai Target Zero Emission",
  "category": "Energi",
  "program": "Kabar Hari Ini",
  "summary": "Indonesia memerlukan dukungan pendanaan global untuk mempercepat pencapaian target penurunan emisi, karena kebutuhan pembiayaan iklim dinilai jauh melampaui kemampuan APBN.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut keterbatasan fiskal negara dan peluang pembiayaan hijau dari mitra internasional.",
  "terbit": "2026-10-03T16:33:34+00:00"
 },
 {
  "id": "y3VMgycXcVc",
  "title": "Menko AHY Tinjau Laboratorium Hydropower EPFL di Swiss",
  "category": "Energi",
  "program": "AKAP",
  "summary": "Menteri Koordinator Infrastruktur dan Pembangunan Kewilayahan Agus Harimurti Yudhoyono meninjau laboratorium hidro EPFL di Swiss untuk mendorong transformasi pembangkit listrik tenaga air agar lebih optimal.",
  "takeaway": "Kunjungan ini memberi gambaran arah kebijakan pemerintah dalam pengembangan energi terbarukan berbasis air yang relevan bagi investasi infrastruktur energi nasional.",
  "terbit": "2026-10-03T08:46:54+00:00"
 },
 {
  "id": "c5gUWS5rzu8",
  "title": "IKA Fikom Unpad Bahas Tata Kelola dan Restrukturisasi BUMN",
  "category": "BUMN",
  "program": "Kabar Utama",
  "summary": "Ikatan Keluarga Alumni Fikom Unpad menggelar forum diskusi mengenai tata kelola dan restrukturisasi perusahaan BUMN, digagas di bawah kepengurusan Ketua Umum Hendri Satrio.",
  "takeaway": "Topik restrukturisasi dan tata kelola BUMN relevan bagi pembaca ekonomi karena menyangkut efisiensi dan kinerja perusahaan negara.",
  "terbit": "2026-10-02T16:03:35+00:00"
 },
 {
  "id": "5PA3yueRb54",
  "title": "CEO Nvidia Soal Distilasi AI oleh China: Itu Persaingan Bisnis",
  "category": "Teknologi",
  "program": "OneNews Update",
  "summary": "CEO Nvidia Jensen Huang menilai praktik distilasi AI oleh perusahaan China, yakni melatih model AI baru dari jawaban AI lain, sebagai bentuk persaingan bisnis yang wajar.",
  "takeaway": "Pandangan ini penting bagi pembaca karena menyoroti dinamika persaingan industri teknologi AI antara Amerika Serikat dan China yang berpengaruh pada pasar global.",
  "terbit": "2026-10-02T15:00:22+00:00"
 },
 {
  "id": "8Vs5KoAFmVc",
  "title": "Bahlil Lahadalia Genjot Hilirisasi Nasional usai Dilantik",
  "category": "Industri",
  "program": "Kabar Siang",
  "summary": "Bahlil Lahadalia dilantik Presiden Prabowo Subianto sebagai Menteri Koordinator Bidang Hilirisasi dan Transisi Energi, dan menegaskan percepatan program hilirisasi akan segera dijalankan.",
  "takeaway": "Arah kebijakan hilirisasi menentukan peta investasi sumber daya alam dan industri pengolahan dalam negeri ke depan.",
  "terbit": "2026-10-02T06:10:25+00:00"
 },
 {
  "id": "GPIuDVxG0p8",
  "title": "Mahasiswa UGM dan Dirut Agrinas Berdebat Soal Program Kopdes",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Perdebatan muncul antara mahasiswa UGM dan Direktur Utama Agrinas terkait program Koperasi Desa/Kelurahan Merah Putih yang digadang memperkuat ekonomi desa.",
  "takeaway": "Perdebatan ini menyoroti efektivitas program Kopdes Merah Putih sebagai instrumen penguatan ekonomi desa yang tengah digencarkan pemerintah.",
  "terbit": "2026-10-01T16:43:26+00:00"
 },
 {
  "id": "LkR9k_g7GNA",
  "title": "Kopdes Merah Putih: Dirut Agrinas vs Mahasiswa UGM",
  "category": "UMKM",
  "program": "Dua Sisi",
  "summary": "Diskusi lengkap membahas pro dan kontra program Koperasi Desa/Kelurahan Merah Putih dalam upaya memperkuat ekonomi masyarakat desa.",
  "takeaway": "Edisi lengkap ini memberi konteks lebih utuh atas perdebatan soal efektivitas Kopdes Merah Putih bagi pembaca yang mengikuti kebijakan ekonomi desa.",
  "terbit": "2026-10-01T16:10:16+00:00"
 },
 {
  "id": "xFuzH0B2EM4",
  "title": "Dirut Agrinas: Kopdes Simbol Pembebasan Ekonomi Desa",
  "category": "UMKM",
  "program": "Dua Sisi",
  "summary": "Direktur Utama Agrinas menyebut pembangunan Koperasi Desa/Kelurahan Merah Putih sebagai simbol pembebasan ekonomi bagi masyarakat desa.",
  "takeaway": "Pernyataan ini penting untuk memahami narasi pemerintah di balik program Kopdes Merah Putih yang menyasar penguatan ekonomi desa.",
  "terbit": "2026-10-01T15:58:37+00:00"
 },
 {
  "id": "bMCxx9r2LsA",
  "title": "Debat Dirut Agrinas vs Mahasiswa UGM soal Koperasi Merah Putih",
  "category": "UMKM",
  "program": "Dua Sisi",
  "summary": "Dirut Agrinas berdebat dengan mahasiswa UGM mengenai program Koperasi Desa/Kelurahan Merah Putih, inisiatif pemerintahan Presiden Prabowo Subianto untuk memperkuat ekonomi kerakyatan di tingkat desa.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan koperasi desa dan pemberdayaan ekonomi kerakyatan yang ditargetkan pemerintah.",
  "terbit": "2026-10-01T09:51:05+00:00"
 },
 {
  "id": "4v2MaOA_PF4",
  "title": "QRIS Capai 69,32 Juta Pengguna di FEKDI x IFSE 2026",
  "category": "Perbankan",
  "program": "Kabar Siang",
  "summary": "Penyelenggaraan FEKDI x IFSE 2026 di Jakarta mencatat QRIS telah menjangkau 69,32 juta pengguna, hasil kolaborasi Bank Indonesia, OJK, dan pemerintah memperluas ekonomi digital.",
  "takeaway": "Angka ini jadi penanda sejauh mana inklusi pembayaran digital berkembang di masyarakat.",
  "terbit": "2026-10-01T06:03:14+00:00"
 },
 {
  "id": "T6aC5SWvHaQ",
  "title": "Ratusan Hotel Bali Dijual, Sinyal Pariwisata Lesu",
  "category": "Bisnis",
  "program": "IBF",
  "summary": "Ratusan hotel dan vila di Bali ditawarkan di situs jual beli properti, seiring okupansi yang rendah dan iklim bisnis pariwisata yang belum pulih seperti biasanya.",
  "takeaway": "Tren ini penting bagi pelaku usaha sebagai sinyal tantangan pemulihan sektor pariwisata Bali.",
  "terbit": "2026-10-01T05:44:46+00:00"
 },
 {
  "id": "9uT9X61_j8Y",
  "title": "Pemerintah Dorong Pariwisata Berbasis Lingkungan",
  "category": "Bisnis",
  "program": "Kabar Pagi",
  "summary": "Pemerintah mendorong pengembangan ekowisata sebagai kegiatan ekonomi yang tetap menjaga kelestarian alam, dengan melibatkan dunia usaha dan masyarakat setempat.",
  "takeaway": "Arah kebijakan ini relevan bagi pelaku usaha yang ingin memadukan nilai ekonomi dengan keberlanjutan lingkungan.",
  "terbit": "2026-10-01T05:40:46+00:00"
 },
 {
  "id": "h8l7bh_HC1w",
  "title": "Apindo Dukung RUU Ketenagakerjaan Baru",
  "category": "Ketenagakerjaan",
  "program": "Kabar Pagi",
  "summary": "Apindo mendukung pembahasan RUU Ketenagakerjaan dengan prinsip flexicurity, yang menyeimbangkan fleksibilitas dunia usaha dengan perlindungan bagi pekerja.",
  "takeaway": "Pembahasan regulasi ini berdampak langsung pada iklim ketenagakerjaan dan kepastian berusaha di sektor industri.",
  "terbit": "2026-10-01T05:39:21+00:00"
 },
 {
  "id": "4jxHO1lsEqw",
  "title": "Bappenas dan Kadin Bentuk Kantor Bersama",
  "category": "Makroekonomi",
  "program": "Kabar Hari Ini",
  "summary": "Kementerian PPN/Bappenas dan Kadin Indonesia berencana membentuk sekretariat bersama untuk mempercepat komunikasi dan koordinasi percepatan pembangunan nasional.",
  "takeaway": "Kolaborasi pemerintah dan dunia usaha ini layak disimak karena berpotensi memengaruhi kecepatan realisasi proyek pembangunan yang berdampak pada iklim bisnis nasional.",
  "terbit": "2026-09-30T16:17:34+00:00"
 },
 {
  "id": "uJ9jbJZ0ax0",
  "title": "Ratusan Hotel Dijual, Wisata Bali Kehabisan Modal?",
  "category": "Bisnis",
  "program": "IBF tvOne",
  "summary": "Ratusan hotel dan vila di Bali ditawarkan di situs jual beli seiring okupansi yang rendah dan iklim bisnis pariwisata yang belum menggeliat seperti biasanya.",
  "takeaway": "Tren pelepasan aset hotel ini penting diikuti karena menjadi indikator kondisi sektor pariwisata yang menyumbang besar bagi perekonomian Bali.",
  "terbit": "2026-09-30T15:40:23+00:00"
 },
 {
  "id": "ICcDBGOW_ro",
  "title": "Ratusan Hotel Dijual, Wisata Bali Kehabisan Modal?",
  "category": "Bisnis",
  "program": "Indonesia Business Forum",
  "summary": "Ratusan hotel dan vila di Bali ditawarkan lewat situs jual beli properti, seiring okupansi yang rendah dan iklim bisnis pariwisata yang belum kembali menggeliat.",
  "takeaway": "Menunjukkan tekanan likuiditas dan modal yang dihadapi pelaku usaha perhotelan di salah satu destinasi wisata andalan Indonesia.",
  "terbit": "2026-09-30T11:48:17+00:00"
 },
 {
  "id": "hUYbztZpDtk",
  "title": "KKP Kembangkan Pelabuhan Nusantara di Bali",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Kementerian Kelautan dan Perikanan mulai mengembangkan Pelabuhan Perikanan Nusantara Pengambengan di Jembrana, Bali, menjadi pelabuhan perikanan yang lebih modern.",
  "takeaway": "Pengembangan infrastruktur pelabuhan ini relevan bagi pembaca ekonomi karena berkaitan langsung dengan rantai pasok dan daya saing industri perikanan nasional.",
  "terbit": "2026-09-30T08:44:14+00:00"
 },
 {
  "id": "wokG4oTymxA",
  "title": "CSR dan PDB Award 2026 Dorong Tanggung Jawab Sosial Perusahaan",
  "category": "Bisnis",
  "program": "tvOneNews",
  "summary": "Kementerian Desa dan Pembangunan Daerah Tertinggal mendorong perusahaan memperkuat program tanggung jawab sosial untuk mendukung kemandirian ekonomi masyarakat.",
  "takeaway": "Topik ini penting bagi pembaca ekonomi karena menyangkut arah kebijakan dan alokasi dana CSR perusahaan bagi pemberdayaan ekonomi daerah tertinggal.",
  "terbit": "2026-09-30T08:43:37+00:00"
 },
 {
  "id": "VgnKqHtTDT4",
  "title": "Ekonomi Hijau Jadi Solusi Tantangan Perubahan Iklim",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Seminar nasional Green Economy 2045 di Jakarta membahas percepatan transformasi ekonomi hijau di Indonesia untuk menjawab tantangan perubahan iklim.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan transformasi ekonomi nasional menuju keberlanjutan yang berpotensi memengaruhi sektor industri dan investasi.",
  "terbit": "2026-09-29T15:30:49+00:00"
 },
 {
  "id": "cK6vInhWKwE",
  "title": "Antrean Truk Logistik 15 Km Hambat Distribusi ke Bali",
  "category": "Bisnis",
  "program": "Kabar Utama",
  "summary": "Antrean truk logistik sepanjang 15 kilometer terjadi menuju Pelabuhan ASDP Ketapang, Banyuwangi, dan menghambat arus distribusi barang ke Bali.",
  "takeaway": "Gangguan arus logistik di pelabuhan penyeberangan utama Jawa-Bali ini relevan bagi pembaca ekonomi karena berpotensi mengganggu rantai pasok dan menambah biaya distribusi barang.",
  "terbit": "2026-09-28T14:20:05+00:00"
 },
 {
  "id": "DnZUI7Ml9Ds",
  "title": "Prancis dan Indonesia Mulai Konstruksi Kapal Selam di PT PAL",
  "category": "BUMN",
  "program": "Kabar Merah Putih",
  "summary": "Indonesia dan Prancis memulai tahap konstruksi fisik dua unit kapal selam Scorpene Evolved di galangan PT PAL Indonesia, Surabaya, sebagai bagian dari kerja sama industri pertahanan kedua negara.",
  "takeaway": "Proyek ini relevan bagi pembaca ekonomi karena menyangkut perluasan kapasitas industri manufaktur strategis BUMN PT PAL melalui kerja sama internasional.",
  "terbit": "2026-09-28T08:43:12+00:00"
 },
 {
  "id": "egqXaZrvu-I",
  "title": "Bank Indonesia Pertahankan BI Rate di Level 5,75 Persen",
  "category": "Moneter",
  "program": "Kabar Siang",
  "summary": "Bank Indonesia memutuskan mempertahankan suku bunga acuan BI Rate di level 5,75 persen pada rapat dewan gubernur terbaru.",
  "takeaway": "Keputusan suku bunga acuan ini relevan bagi pembaca karena berpengaruh langsung pada biaya kredit, nilai tukar rupiah, dan iklim investasi.",
  "terbit": "2026-09-28T05:45:20+00:00"
 },
 {
  "id": "h05p001jB5s",
  "title": "Industri Kerajinan Tangan Jadi Identitas Ekonomi Bantul",
  "category": "UMKM",
  "program": "Pesona Yogyakarta",
  "summary": "Kerajinan berbahan serat alam, mulai dari pelepah pisang hingga serat tumbuhan, menjadi salah satu potensi kriya unggulan yang diolah perajin Kabupaten Bantul.",
  "takeaway": "Menyoroti potensi ekonomi kreatif berbasis kerajinan tangan sebagai sumber penghidupan dan identitas industri daerah.",
  "terbit": "2026-09-27T13:07:17+00:00"
 },
 {
  "id": "lAt-fVqHva4",
  "title": "Transmigrasi Ubah Lahan Tak Produktif Jadi Sentra Pertanian",
  "category": "Industri",
  "program": "Kabar Siang",
  "summary": "Desa Lagading di Kabupaten Sidrap berkembang menjadi kawasan transmigrasi yang produktif setelah warganya mengolah lahan yang sebelumnya tidak produktif menjadi sentra pertanian.",
  "takeaway": "Kisah ini menunjukkan bagaimana program transmigrasi bisa mendorong produktivitas sektor pertanian dan menggerakkan ekonomi di daerah.",
  "terbit": "2026-09-26T05:51:48+00:00"
 },
 {
  "id": "AcploF0V5eY",
  "title": "Biaya Haji 2027, Tarif Penerbangan Belum Disepakati",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Pembahasan biaya haji tahun 2027 masih berjalan. Komponen tarif penerbangan menjadi salah satu poin yang hingga kini belum mencapai kesepakatan antara pemerintah dan pihak maskapai.",
  "takeaway": "Negosiasi tarif penerbangan ini relevan bagi pembaca ekonomi karena menyangkut komponen biaya besar dalam anggaran haji sekaligus pola bisnis maskapai penerbangan.",
  "terbit": "2026-09-25T16:19:07+00:00"
 },
 {
  "id": "mVVqaok4PG0",
  "title": "Tangsel Expo 2026 Jadi Etalase UMKM dan Ekonomi Kreatif",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Tangsel Expo 2026 digelar di Plaza Puspemkot Tangerang Selatan pada 21-22 September, menampilkan produk UMKM, ekonomi kreatif, dan teknologi daerah.",
  "takeaway": "Pameran ini relevan sebagai gambaran upaya pemerintah daerah mendorong pertumbuhan UMKM dan ekonomi kreatif di tingkat lokal.",
  "terbit": "2026-09-25T13:15:17+00:00"
 },
 {
  "id": "yFRpQil4Ync",
  "title": "RUU Pelindungan Ketenagakerjaan Ditargetkan Rampung Oktober 2026",
  "category": "Ketenagakerjaan",
  "program": "Kabar Utama",
  "summary": "DPR menargetkan pembahasan RUU Pelindungan Ketenagakerjaan selesai pada Oktober 2026, di tengah aksi demonstrasi buruh yang menuntut perbaikan aturan ketenagakerjaan.",
  "takeaway": "RUU ini berpotensi mengubah aturan hubungan kerja dan berdampak langsung pada pekerja maupun pelaku usaha.",
  "terbit": "2026-09-24T14:07:54+00:00"
 },
 {
  "id": "B9eb6usHfZ0",
  "title": "Ekonom Senior: Rokok Ilegal Beri Pengaruh Negatif",
  "category": "Industri",
  "program": "IBF",
  "summary": "Ekonom senior menyoroti dampak negatif peredaran rokok ilegal terhadap industri hasil tembakau, yang menyumbang sekitar Rp200 triliun penerimaan negara dan menyerap lebih dari 440 ribu tenaga kerja.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut penerimaan negara dari cukai dan lapangan kerja di industri tembakau.",
  "terbit": "2026-09-24T13:00:16+00:00"
 },
 {
  "id": "b5NJrhv0Qws",
  "title": "DEN Minta Penindakan Non-Cukai untuk Tekan Rokok Ilegal",
  "category": "Industri",
  "program": "IBF",
  "summary": "DEN menyebut peredaran rokok legal terus turun sementara rokok ilegal justru naik, sehingga penindakan di luar jalur cukai dinilai perlu diperkuat untuk menjaga industri tembakau.",
  "takeaway": "Menyangkut kebijakan pengawasan industri tembakau yang berpengaruh langsung pada penerimaan cukai negara.",
  "terbit": "2026-09-24T12:30:14+00:00"
 },
 {
  "id": "sQQV104S7mQ",
  "title": "Rokok Ilegal Tekan Industri Rokok Legal",
  "category": "Industri",
  "program": "IBF tvOne",
  "summary": "Industri hasil tembakau legal di Indonesia tertekan peredaran rokok ilegal, padahal sektor ini menyumbang hampir 10 persen penerimaan negara atau sekitar Rp200 triliun.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut penerimaan negara dan keberlangsungan tenaga kerja di industri tembakau legal.",
  "terbit": "2026-09-24T00:33:07+00:00"
 },
 {
  "id": "ykJ-AWHckEQ",
  "title": "Simalakama Bisnis Rokok di Indonesia",
  "category": "Industri",
  "program": "IBF tvOne",
  "summary": "Program IBF tvOne mengulas industri hasil tembakau yang menyumbang hampir 10 persen penerimaan negara, sekitar Rp200 triliun, dan menyerap lebih dari 440 ribu tenaga kerja.",
  "takeaway": "Angka kontribusi cukai rokok terhadap APBN dan jumlah tenaga kerja yang bergantung padanya relevan bagi pembaca yang mengikuti kebijakan fiskal dan industri manufaktur.",
  "terbit": "2026-09-23T15:50:34+00:00"
 },
 {
  "id": "G-VKMCpTC7o",
  "title": "Wacana Tambah Layer Cukai Dikhawatirkan Picu Downtrading",
  "category": "Makroekonomi",
  "program": "IBF tvOne",
  "summary": "Diskusi IBF tvOne mengangkat kekhawatiran bahwa penambahan layer tarif cukai rokok dapat memicu downtrading, yakni pergeseran konsumen ke produk rokok murah atau ilegal.",
  "takeaway": "Wacana kenaikan struktur cukai berdampak langsung pada penerimaan negara dan pola pasar rokok legal, sehingga penting dipantau pelaku industri dan investor.",
  "terbit": "2026-09-23T15:18:19+00:00"
 },
 {
  "id": "1WM_QmpJ1uE",
  "title": "Ekonom Prasasti: Industri Rokok RI Sangat Besar",
  "category": "Makroekonomi",
  "program": "IBF tvOne",
  "summary": "Ekonom senior Prasasti memaparkan dalam IBF tvOne bahwa industri hasil tembakau Indonesia tergolong sangat besar, dengan kontribusi ke penerimaan negara hampir 10 persen atau sekitar Rp200 triliun.",
  "takeaway": "Pandangan ekonom soal skala industri rokok memberi konteks bagi pembaca dalam menilai arah kebijakan cukai dan dampaknya ke perekonomian.",
  "terbit": "2026-09-23T15:05:29+00:00"
 },
 {
  "id": "QtT2X31DJU0",
  "title": "Simalakama Bisnis Rokok di Indonesia",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Industri hasil tembakau di Indonesia menyumbang hampir 10 persen penerimaan negara, sekitar Rp200 triliun, meski bisnis ini menghadapi dilema kebijakan yang rumit.",
  "takeaway": "Angka kontribusi fiskal industri tembakau ini penting bagi pembaca yang mengikuti perdebatan kebijakan cukai dan industri strategis nasional.",
  "terbit": "2026-09-23T09:21:03+00:00"
 },
 {
  "id": "049bWNI1hNw",
  "title": "Batasan Usia Jadi Batu Sandungan Pelamar di Job Fair",
  "category": "Ketenagakerjaan",
  "program": "Kabar Petang",
  "summary": "Sejumlah bursa kerja masih menerapkan batas usia bagi pelamar, sehingga pencari kerja yang melewati batas tersebut kehilangan kesempatan mendapat pekerjaan.",
  "takeaway": "Isu ini menyoroti hambatan struktural di pasar tenaga kerja yang berpotensi memperlebar angka pengangguran usia produktif.",
  "terbit": "2026-09-23T11:02:29+00:00"
 },
 {
  "id": "5m4Fin5qa4g",
  "title": "Petani Garam Terdampak Kekeringan, Produksi Terhambat",
  "category": "Industri",
  "program": "Kabar Petang",
  "summary": "Kemarau panjang membuat air laut surut di Desa Ketitangwetan, Batangan, Pati, sehingga pasokan ke tambak garam tersendat dan lebih dari 300 hektare lahan tidak bisa berproduksi.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menunjukkan dampak cuaca ekstrem terhadap rantai pasok komoditas garam dalam negeri.",
  "terbit": "2026-09-22T11:18:49+00:00"
 },
 {
  "id": "67pSsmE-450",
  "title": "Andi Ilham Terpilih Jadi Ketua Umum Kadin Gorontalo",
  "category": "Bisnis",
  "program": "Kabar Petang",
  "summary": "Andi Ilham terpilih sebagai Ketua Umum Kadin Provinsi Gorontalo dalam musyawarah provinsi kelima organisasi kamar dagang dan industri tersebut.",
  "takeaway": "Pergantian pucuk pimpinan Kadin daerah penting diikuti karena berpengaruh pada arah advokasi dan kebijakan dunia usaha setempat.",
  "terbit": "2026-09-22T11:18:45+00:00"
 },
 {
  "id": "EHxL8A6H1Ww",
  "title": "Bea Cukai Ungkap Penyelundupan Beras, Garam, dan Pakaian",
  "category": "Bisnis",
  "program": "Kabar Petang",
  "summary": "Bea Cukai menggagalkan dugaan impor ilegal senilai Rp27,339 miliar sepanjang Agustus hingga September 2026, mencakup 30 kontainer beras dan garam serta 1.435 bal pakaian bekas.",
  "takeaway": "Penindakan ini mencerminkan upaya pemerintah melindungi industri dan pasar dalam negeri dari barang impor ilegal.",
  "terbit": "2026-09-22T11:11:43+00:00"
 },
 {
  "id": "u6cMPnErGa0",
  "title": "Mendag Sidak Harga Sembako, Cabai Masih Meroket",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Perdagangan Budi Santoso memantau harga sembako di Pasar Potro Jayan, Sleman, sementara harga cabai di sejumlah pasar masih bertahan tinggi.",
  "takeaway": "Pemantauan harga pangan oleh pemerintah relevan bagi pembaca yang mengikuti tren inflasi dan daya beli masyarakat.",
  "terbit": "2026-09-22T08:52:02+00:00"
 },
 {
  "id": "UHgV9LrHJBk",
  "title": "Bea Cukai Ungkap Penyelundupan Beras dan Garam",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Bea Cukai membongkar penyelundupan beras, garam, dan pakaian bekas ke Indonesia melalui modus pemberitahuan barang yang tidak sesuai.",
  "takeaway": "Kasus ini menyangkut pengawasan arus barang impor yang berdampak pada perlindungan pasar dalam negeri.",
  "terbit": "2026-09-22T08:45:59+00:00"
 },
 {
  "id": "pI2nBFxDmuY",
  "title": "Koperasi Desa Merah Putih Operasikan PLTS di Batam",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Koperasi Desa Merah Putih Galang Baru di Batam disiapkan untuk mengelola pembangkit listrik tenaga surya beserta sejumlah fasilitas pendukung.",
  "takeaway": "Model koperasi energi ini menunjukkan arah baru pengelolaan energi terbarukan berbasis komunitas di daerah.",
  "terbit": "2026-09-22T08:44:11+00:00"
 },
 {
  "id": "yfCDFc54QBo",
  "title": "DPR Setujui Revisi UU Kadin Jadi RUU Inisiatif",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "DPR RI menyetujui revisi Undang-Undang Nomor 1 Tahun 1987 tentang Kamar Dagang dan Industri menjadi RUU usul inisiatif parlemen.",
  "takeaway": "Revisi UU Kadin berpotensi mengubah tata kelola organisasi dunia usaha yang berdampak luas bagi pelaku bisnis nasional.",
  "terbit": "2026-09-22T08:43:22+00:00"
 },
 {
  "id": "_ezfbwyRvi0",
  "title": "Harga Cabai Rawit Merah Tembus Rp80.000 di Pasar Klender",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Harga cabai rawit merah di Pasar Klender, Jakarta, mencapai Rp80.000 per kilogram di tengah pemantauan harga sembako oleh Kementerian Perdagangan.",
  "takeaway": "Lonjakan harga cabai menjadi salah satu indikator tekanan inflasi pangan yang dirasakan langsung masyarakat.",
  "terbit": "2026-09-22T08:37:36+00:00"
 },
 {
  "id": "gqIM5TsIJF0",
  "title": "Harga Cabai di Pasar Pagesangan Surabaya Melonjak",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Harga cabai rawit di Pasar Pagesangan, Surabaya, melonjak hingga mencapai Rp60.000 per kilogram.",
  "takeaway": "Kenaikan harga cabai di Surabaya menambah daftar daerah dengan tekanan inflasi pangan yang meningkat.",
  "terbit": "2026-09-22T08:33:38+00:00"
 },
 {
  "id": "QAwOactC_ww",
  "title": "Pemkab Berau Dorong UMKM Tembus Pasar Internasional",
  "category": "UMKM",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah Kabupaten Berau mengikuti Apkasi Otonomi Expo 2026 sembari mendorong UMKM lokal meningkatkan kualitas produk dan akses pasar internasional.",
  "takeaway": "Upaya ini penting bagi pembaca yang mengikuti perkembangan daya saing UMKM daerah di pasar global.",
  "terbit": "2026-09-22T08:22:02+00:00"
 },
 {
  "id": "RN8kSid-9nA",
  "title": "Menkeu Umumkan Utang BLBI Resmi Lunas",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Keuangan Suahasil Nazara mengumumkan kewajiban surat utang pemerintah terkait Bantuan Likuiditas Bank Indonesia era krisis 1997-1998 telah dinyatakan lunas.",
  "takeaway": "Pelunasan utang BLBI menandai penyelesaian warisan krisis keuangan yang selama ini membebani fiskal negara.",
  "terbit": "2026-09-22T08:18:03+00:00"
 },
 {
  "id": "tYJQGA17zpM",
  "title": "Pemerintah Percepat Pengembangan Bioetanol sebagai BBM Alternatif",
  "category": "Energi",
  "program": "Kabar Pagi",
  "summary": "Pemerintah pusat menggandeng pemerintah kabupaten dan kota untuk mempercepat pengembangan bioetanol sebagai bahan bakar alternatif, termasuk koordinasi penyiapan lahan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut upaya diversifikasi energi nasional dan pengurangan ketergantungan pada bahan bakar fosil impor.",
  "terbit": "2026-09-22T00:10:06+00:00"
 },
 {
  "id": "uL-CzQJ1Amw",
  "title": "Dua Kandidat Bersaing di Musprov Kadin Gorontalo",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Musyawarah Provinsi Kadin Gorontalo mempertemukan dua kandidat yang bersaing memperebutkan kursi ketua, masing-masing membawa visi pengembangan dunia usaha daerah.",
  "takeaway": "Pergantian kepemimpinan Kadin daerah berpengaruh pada arah kebijakan dan advokasi bagi pelaku usaha di Gorontalo.",
  "terbit": "2026-09-21T08:45:52+00:00"
 },
 {
  "id": "rbUdJ91cMbk",
  "title": "Menteri Perdagangan Pantau Harga Sembako di Sleman",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Perdagangan Budi Santoso meninjau harga bahan pokok di Sleman sebagai bagian dari upaya pemerintah menjaga stabilitas harga dan daya beli masyarakat.",
  "takeaway": "Pemantauan harga sembako oleh pemerintah menjadi indikator penting kondisi inflasi dan daya beli masyarakat.",
  "terbit": "2026-09-21T08:37:28+00:00"
 },
 {
  "id": "U5Tw4qPK4JI",
  "title": "Kadin Gorontalo Lantik Pengurus Kabupaten/Kota",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Enam kepengurusan Kamar Dagang dan Industri kabupaten/kota di Provinsi Gorontalo resmi dilantik, disertai pesan tegas dari Ketua Umum Karateker Kadin setempat.",
  "takeaway": "Pergantian pengurus Kadin daerah penting diikuti karena menyangkut arah kebijakan dan pendampingan bagi pelaku usaha di Gorontalo.",
  "terbit": "2026-09-20T16:48:50+00:00"
 },
 {
  "id": "cGoQhvE8mJY",
  "title": "PT KAI Hadirkan Nusantara Explorer, Kereta Wisata Premium",
  "category": "BUMN",
  "program": "Kabar Petang",
  "summary": "PT KAI meluncurkan Nusantara Explorer, layanan kereta wisata premium bergaya luxury sleeper dengan fasilitas mewah untuk mendongkrak sektor pariwisata.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menunjukkan langkah diversifikasi bisnis BUMN perkeretaapian ke segmen pariwisata bernilai tambah tinggi.",
  "terbit": "2026-09-20T11:22:03+00:00"
 },
 {
  "id": "H4qqPp2_6GY",
  "title": "PT KAI Luncurkan Kereta Wisata Mewah Nusantara Explorer",
  "category": "BUMN",
  "program": "Kabar Siang",
  "summary": "PT KAI menghadirkan Nusantara Explorer, kereta wisata premium dengan kabin bermalam, restoran, dan lounge bertema kapal pesiar di atas rel.",
  "takeaway": "Peluncuran produk ini mencerminkan langkah PT KAI memperluas lini bisnis pariwisata sebagai sumber pendapatan baru di luar layanan angkutan reguler.",
  "terbit": "2026-09-20T06:11:06+00:00"
 },
 {
  "id": "XzEPCg9Qz38",
  "title": "Mixue Alihkan Fokus ke Kualitas dan Profit, Bukan Ekspansi Gerai",
  "category": "Bisnis",
  "program": "tvOneNews",
  "summary": "Mixue kini memprioritaskan peningkatan kualitas produk, layanan, dan profitabilitas dari sekitar 2.000 gerainya di Indonesia, ketimbang mengejar target pembukaan toko baru.",
  "takeaway": "Pergeseran strategi ini relevan bagi pembaca ekonomi karena menandai perubahan pola bisnis waralaba makanan minuman di Indonesia dari ekspansi jumlah gerai ke efisiensi dan profitabilitas.",
  "terbit": "2026-09-19T14:19:52+00:00"
 },
 {
  "id": "2eJh0E0aX_U",
  "title": "DEN-DPI dan GovTech: Perlu Akuntabilitas Anggaran yang Jelas",
  "category": "Makroekonomi",
  "program": "IBF",
  "summary": "Rencana pembukaan rekening bank massal yang diperkirakan membutuhkan anggaran APBN hingga Rp11 triliun menuai pro dan kontra, sementara sejumlah pihak mendorong perbaikan Data Tunggal Sosial sebagai alternatif.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut efisiensi penggunaan anggaran negara untuk program inklusi keuangan.",
  "terbit": "2026-09-19T11:15:47+00:00"
 },
 {
  "id": "uXO7E1yTWbg",
  "title": "Rengginang Bertahan di Tengah Gempuran Jajanan Modern",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Rengginang, camilan tradisional berbahan ketan, masih bertahan di pasar meski bersaing dengan beragam jajanan modern yang terus bermunculan.",
  "takeaway": "Menggambarkan daya tahan pelaku usaha kuliner tradisional di tengah persaingan industri makanan ringan modern.",
  "terbit": "2026-09-19T06:09:21+00:00"
 },
 {
  "id": "X3ofVDlYZOU",
  "title": "Pengusaha Kuliner Keluhkan Pungli Parkir yang Membebani Usaha",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Seorang pengusaha kuliner mengaku telah menghabiskan biaya hingga jutaan rupiah akibat dugaan pungutan liar parkir yang menambah beban operasional usahanya.",
  "takeaway": "Menyoroti dampak pungutan liar terhadap biaya operasional pelaku usaha kuliner kecil dan menengah.",
  "terbit": "2026-09-19T05:59:21+00:00"
 },
 {
  "id": "wOm5ihandBM",
  "title": "Rekening Massal, Bansos Makin Tepat Sasaran?",
  "category": "Makroekonomi",
  "program": "IBF tvOne",
  "summary": "Rencana pembukaan rekening massal untuk penyaluran bansos menuai pro dan kontra karena diperkirakan membutuhkan anggaran APBN hingga Rp11 triliun, sementara sebagian pihak menilai perbaikan Data Tunggal Sosial lebih mendesak.",
  "takeaway": "Menyangkut efisiensi belanja APBN dan tata kelola program perlindungan sosial yang berdampak langsung pada anggaran negara.",
  "terbit": "2026-09-18T16:30:08+00:00"
 },
 {
  "id": "2AxYH_wOjdI",
  "title": "Rekomendasi DEN DPI dan GovTech soal Rekening Massal",
  "category": "Perbankan",
  "program": "Indonesia Business Forum",
  "summary": "DEN DPI dan GovTech menyampaikan rekomendasi soal rencana pembukaan rekening bank secara massal, yang diperkirakan membutuhkan anggaran APBN hingga Rp11 triliun dan menuai pro kontra.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut penggunaan anggaran negara skala triliunan rupiah dan arah kebijakan inklusi keuangan.",
  "terbit": "2026-09-18T15:50:29+00:00"
 },
 {
  "id": "OZ0u11KR5GU",
  "title": "Kemensos Jelaskan Data Tunggal Sosial dan Ekonomi Nasional",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Kementerian Sosial memaparkan skema Data Tunggal Sosial dan Ekonomi Nasional sebagai alternatif rencana pembukaan rekening bank massal yang membutuhkan anggaran APBN hingga Rp11 triliun.",
  "takeaway": "Menyorot arah kebijakan penyaluran bantuan sosial yang berdampak pada efisiensi anggaran negara.",
  "terbit": "2026-09-18T15:24:04+00:00"
 },
 {
  "id": "jQvSoo1dI8g",
  "title": "Rekening Massal, Bansos Makin Tepat Sasaran?",
  "category": "Perbankan",
  "program": "Indonesia Business Forum",
  "summary": "Diskusi membahas apakah rencana pembukaan rekening bank massal, yang diperkirakan menelan anggaran APBN hingga Rp11 triliun, akan membuat penyaluran bantuan sosial lebih tepat sasaran.",
  "takeaway": "Membahas efektivitas kebijakan yang berpotensi menyerap anggaran negara dalam jumlah besar.",
  "terbit": "2026-09-18T15:22:02+00:00"
 },
 {
  "id": "wS38Uvlhe3s",
  "title": "Polemik Rekening Massal Rp11 Triliun, Ini Kata Ekonom",
  "category": "Perbankan",
  "program": "Indonesia Business Forum",
  "summary": "Kalangan ekonom menanggapi polemik rencana pembukaan rekening bank secara massal yang diperkirakan menghabiskan anggaran APBN hingga Rp11 triliun.",
  "takeaway": "Memberi perspektif ekonom atas kebijakan yang menuai pro dan kontra di publik.",
  "terbit": "2026-09-18T15:15:02+00:00"
 },
 {
  "id": "E956iAU2iRY",
  "title": "FKBI: Rekening Massal Berpotensi Jadi Rekening Dormant",
  "category": "Perbankan",
  "program": "Indonesia Business Forum",
  "summary": "FKBI menilai rencana pembukaan rekening bank secara massal berpotensi menghasilkan banyak rekening dormant, di tengah anggaran APBN yang ditaksir mencapai Rp11 triliun.",
  "takeaway": "Menyoal efektivitas kebijakan perbankan yang berisiko memboroskan anggaran negara.",
  "terbit": "2026-09-18T15:00:03+00:00"
 },
 {
  "id": "XGzXU5F6o90",
  "title": "Cukai Vape 2025 Tembus Rp2,8 Triliun",
  "category": "Makroekonomi",
  "program": "Dua Sisi",
  "summary": "Penerimaan cukai rokok elektrik pada 2025 tercatat Rp2,8 triliun, di tengah usulan BNN agar penggunaan vape dilarang total karena disalahgunakan sebagai alat konsumsi narkotika.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut besaran penerimaan cukai negara sekaligus potensi kebijakan pelarangan yang bisa mengguncang industri rokok elektrik.",
  "terbit": "2026-09-18T13:00:09+00:00"
 },
 {
  "id": "Q870WQYSNPM",
  "title": "Menkeu Umumkan Defisit APBN Agustus 2026 Capai Rp240,1 Triliun",
  "category": "Makroekonomi",
  "program": "Kabar Siang",
  "summary": "Menteri Keuangan Suahasil Nazara memaparkan realisasi APBN Agustus 2026 yang mencatat defisit Rp240,1 triliun melalui program APBNKita.",
  "takeaway": "Angka defisit APBN menjadi indikator penting kesehatan fiskal pemerintah dan acuan bagi pelaku pasar dalam menilai arah kebijakan anggaran ke depan.",
  "terbit": "2026-09-18T06:26:02+00:00"
 },
 {
  "id": "Add-wORF9vQ",
  "title": "Groundbreaking PSEL dan PSE Pirolisis di Galuga Bogor",
  "category": "Energi",
  "program": "Kabar Hari Ini",
  "summary": "Pemerintah memulai pembangunan pembangkit listrik dari sampah (PSEL) dan instalasi PSE pirolisis di kawasan TPA Galuga, Bogor, yang ditargetkan mulai beroperasi pada 2027.",
  "takeaway": "Proyek ini menandai investasi infrastruktur energi berbasis sampah yang berpotensi menambah kapasitas energi terbarukan nasional.",
  "terbit": "2026-09-17T16:14:49+00:00"
 },
 {
  "id": "R1Od9Mxhxts",
  "title": "Menteri PKP Bahas Kendala Program Tiga Juta Rumah",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Menteri Perumahan dan Kawasan Permukiman mengungkap sejumlah tantangan dalam merealisasikan program pemerintah membangun tiga juta rumah.",
  "takeaway": "Program perumahan berskala besar ini menyangkut anggaran negara dan berdampak langsung ke sektor konstruksi serta properti.",
  "terbit": "2026-09-17T14:09:54+00:00"
 },
 {
  "id": "04_u3bOZE-0",
  "title": "Presiden Prabowo Pimpin Rapat Dewan Energi Nasional",
  "category": "Energi",
  "program": "AKIM",
  "summary": "Presiden Prabowo Subianto memimpin rapat paripurna Dewan Energi Nasional bersama unsur pemerintah, masyarakat, dan akademisi untuk membahas arah kebijakan energi nasional.",
  "takeaway": "Pembahasan kebijakan energi nasional relevan bagi pelaku usaha karena berkaitan dengan biaya produksi, subsidi, dan pasokan energi dalam negeri.",
  "terbit": "2026-09-17T13:03:33+00:00"
 },
 {
  "id": "bRh7ZdTV0zI",
  "title": "Pemerintah Kejar Target Produksi E20 dalam Dua Tahun",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah menargetkan produksi bahan bakar campuran etanol 20 persen atau E20 rampung dalam dua tahun. Untuk mengejar target itu, pemerintah menyiapkan lahan tebu sebagai bahan baku etanol.",
  "takeaway": "Kebijakan bauran bahan bakar nabati ini menyangkut ketahanan energi nasional sekaligus rantai pasok industri gula.",
  "terbit": "2026-09-17T08:35:12+00:00"
 },
 {
  "id": "jwi5v-WaW9Q",
  "title": "Kementerian Investasi Gelar Anugerah Layanan Investasi 2026",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Kementerian Investasi dan Hilirisasi/BKPM menggelar Anugerah Layanan Investasi 2026 sebagai apresiasi atas kinerja pelayanan investasi daerah, dengan Menteri Rosan Roeslani menekankan pentingnya peningkatan kualitas layanan.",
  "takeaway": "Penghargaan ini mencerminkan upaya pemerintah memperbaiki iklim investasi daerah, yang berpengaruh langsung terhadap arus modal masuk ke Indonesia.",
  "terbit": "2026-09-16T18:11:46+00:00"
 },
 {
  "id": "RNSTpYmHCHU",
  "title": "Presiden Prabowo Ternyata Dibohongi Perusahaan BUMN",
  "category": "BUMN",
  "program": "Presiden Prabowo Menjawab",
  "summary": "Presiden Prabowo mengungkapkan sejumlah perusahaan BUMN diduga membuat laporan keuangan dengan keuntungan yang dibesar-besarkan demi mendapatkan bonus bagi manajemen.",
  "takeaway": "Pernyataan ini menyoroti persoalan tata kelola dan transparansi laporan keuangan BUMN yang berdampak pada kepercayaan investor dan efisiensi badan usaha milik negara.",
  "terbit": "2026-09-16T17:39:35+00:00"
 },
 {
  "id": "DnfO9JAvj5E",
  "title": "Presiden Prabowo Soroti Perbedaan Rating S&P soal Fundamental Ekonomi",
  "category": "Makroekonomi",
  "program": "Presiden Prabowo Menjawab",
  "summary": "Presiden Prabowo menanggapi perbedaan penilaian lembaga pemeringkat S&P terhadap fundamental ekonomi Indonesia, sekaligus menegaskan Indonesia tidak akan tunduk pada tekanan negara lain.",
  "takeaway": "Pandangan kepala negara soal penilaian lembaga pemeringkat internasional penting bagi investor dalam menakar risiko dan arah kebijakan ekonomi Indonesia.",
  "terbit": "2026-09-16T17:33:47+00:00"
 },
 {
  "id": "Ssa46z-68kA",
  "title": "Penghasilan Nelayan Naik 30 hingga 40 Persen",
  "category": "Ketenagakerjaan",
  "program": "Presiden Prabowo Menjawab",
  "summary": "Presiden Prabowo Subianto menyebut penghasilan nelayan meningkat signifikan lewat program pembenahan desa nelayan yang dinilainya selama ini belum terurus, dengan target 1.300 desa nelayan baru.",
  "takeaway": "Program desa nelayan berdampak langsung pada pendapatan masyarakat pesisir, indikator penting bagi ekonomi kerakyatan.",
  "terbit": "2026-09-16T16:41:55+00:00"
 },
 {
  "id": "NhmwFIVUnr8",
  "title": "Presiden Prabowo Optimistis BUMN Cetak Untung",
  "category": "BUMN",
  "program": "Presiden Prabowo Menjawab",
  "summary": "Presiden Prabowo Subianto menyatakan optimistis kinerja BUMN mencatatkan hasil positif, meski menyoroti pengelolaan sumber keuangan negara yang menurutnya masih perlu dirapikan.",
  "takeaway": "Pernyataan ini menjadi sinyal arah kebijakan pemerintah terhadap tata kelola dan profitabilitas perusahaan pelat merah.",
  "terbit": "2026-09-16T15:50:39+00:00"
 },
 {
  "id": "jxq333mWj0s",
  "title": "Pemerintahan Presiden Prabowo Hemat APBN Rp306 Triliun",
  "category": "Makroekonomi",
  "program": "Presiden Prabowo Menjawab",
  "summary": "Presiden Prabowo Subianto memaparkan rincian penghematan anggaran negara yang disebutnya telah mencapai Rp306 triliun sejak pemerintahannya berjalan.",
  "takeaway": "Efisiensi APBN berkaitan langsung dengan ruang fiskal pemerintah dan menjadi indikator yang dicermati pelaku pasar.",
  "terbit": "2026-09-16T15:16:16+00:00"
 },
 {
  "id": "KDTdApw0VXo",
  "title": "Presiden Prabowo: Rasio Utang Indonesia Terendah di Dunia",
  "category": "Makroekonomi",
  "program": "Presiden Prabowo Menjawab",
  "summary": "Presiden Prabowo Subianto menilai kondisi ekonomi Indonesia dalam keadaan baik, dengan rasio utang yang disebutnya termasuk paling rendah di dunia.",
  "takeaway": "Klaim soal rasio utang penting dicermati investor karena berkaitan dengan persepsi risiko fiskal dan kepercayaan pasar.",
  "terbit": "2026-09-16T14:55:18+00:00"
 },
 {
  "id": "zCRUqe4tatY",
  "title": "Presiden Prabowo: 2,7 Juta Lapangan Kerja Baru pada 2025",
  "category": "Ketenagakerjaan",
  "program": "Presiden Prabowo Menjawab",
  "summary": "Presiden Prabowo Subianto mengklaim pemerintahannya berhasil membuka 2,7 juta lapangan pekerjaan baru sepanjang 2025.",
  "takeaway": "Data penyerapan tenaga kerja menjadi acuan untuk menilai efektivitas kebijakan ekonomi pemerintah terhadap pengangguran.",
  "terbit": "2026-09-16T14:53:00+00:00"
 },
 {
  "id": "ExKj1Ots1Qk",
  "title": "Menkeu Baru Dilantik, Ekspektasi Kinerja Dipertanyakan",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto melantik Suahasil Nazara sebagai Menteri Keuangan baru menggantikan Purbaya. Kalangan pengamat menahan diri untuk berharap terlalu tinggi pada awal masa jabatannya.",
  "takeaway": "Pergantian pucuk pimpinan Kementerian Keuangan penting diikuti karena berdampak langsung pada arah kebijakan fiskal ke depan.",
  "terbit": "2026-09-16T12:30:42+00:00"
 },
 {
  "id": "hP0U73fboxg",
  "title": "Suahasil Dipanggil ke Istana, Bahas Energi dan Pangan",
  "category": "Energi",
  "program": "AKIM",
  "summary": "Presiden Prabowo Subianto memanggil sejumlah menteri dan pimpinan lembaga untuk rapat terbatas membahas sektor energi dan pangan, dengan program B50 menjadi salah satu agenda utama.",
  "takeaway": "Perkembangan program biodiesel B50 dan kebijakan pangan berpotensi memengaruhi industri serta harga komoditas dalam negeri.",
  "terbit": "2026-09-16T12:20:05+00:00"
 },
 {
  "id": "u8UxSA2u-lo",
  "title": "Purbaya Dicopot dari Menteri Keuangan, Ini Kata Hensa",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Purbaya diganti dari posisi Menteri Keuangan. Sejumlah pihak menyebut kurangnya kedekatan dengan Direktorat Jenderal Bea Cukai dan Direktorat Jenderal Pajak sebagai salah satu faktor.",
  "takeaway": "Pergantian Menteri Keuangan dan relasinya dengan otoritas bea cukai serta pajak berpengaruh pada kebijakan penerimaan negara.",
  "terbit": "2026-09-16T12:15:39+00:00"
 },
 {
  "id": "D6kxZIseois",
  "title": "Pembangunan LRT Jakarta Dilanjutkan hingga Dukuh Atas",
  "category": "Bisnis",
  "program": "Kabar Petang",
  "summary": "Gubernur DKI Jakarta Pramono Anung memastikan pembangunan LRT Jakarta dilanjutkan dari Manggarai hingga Dukuh Atas sepanjang sekitar 2 kilometer setelah rute Kelapa Gading-Manggarai rampung.",
  "takeaway": "Kelanjutan proyek ini menandai keberlanjutan investasi infrastruktur transportasi publik di Jakarta yang berdampak pada mobilitas dan aktivitas ekonomi kota.",
  "terbit": "2026-09-16T10:16:38+00:00"
 },
 {
  "id": "TNUhFOpBq80",
  "title": "Presiden Prabowo: Kemajuan Transportasi Dorong Pertumbuhan Ekonomi",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto menyatakan kemajuan transportasi dapat menumbuhkan perekonomian, disampaikan sebelum meresmikan LRT rute Kelapa Gading-Manggarai.",
  "takeaway": "Pernyataan ini menegaskan pandangan pemerintah bahwa investasi infrastruktur transportasi menjadi salah satu pendorong pertumbuhan ekonomi nasional.",
  "terbit": "2026-09-16T10:11:44+00:00"
 },
 {
  "id": "5gWtcjrGZqc",
  "title": "Temuan Beras Fortifikasi Dijual dengan Harga Tak Wajar",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Pertanian Andi Amran Sulaiman mengungkap 25 merek beras yang diduga beras fortifikasi palsu, diduga tidak memenuhi kadar sesuai standar namun dijual dengan harga tidak wajar.",
  "takeaway": "Temuan ini relevan bagi pembaca ekonomi karena menyangkut standar mutu pangan dan praktik penetapan harga di pasar beras yang berdampak pada konsumen dan pelaku usaha.",
  "terbit": "2026-09-16T08:31:20+00:00"
 },
 {
  "id": "HPspwP35M3M",
  "title": "Bea Cukai Gagalkan Penyelundupan 29 Kg Emas dari Bandara",
  "category": "Bisnis",
  "program": "AKIP",
  "summary": "Bea Cukai menggagalkan penyelundupan 29 kilogram emas di empat bandara dengan nilai barang mencapai Rp73,3 miliar dan potensi penerimaan negara sebesar Rp8,5 miliar.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut potensi kerugian penerimaan negara dari sektor perdagangan dan pengawasan arus barang lintas batas.",
  "terbit": "2026-09-16T00:55:35+00:00"
 },
 {
  "id": "0fcZP7ltl3k",
  "title": "Kadin Manggarai dan Manggarai Timur Gelar Pelantikan Ketua",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Bonny Romas kembali dipercaya memimpin Kadin Kabupaten Manggarai, sementara Maximilian Nalang Firman Demorin memimpin Kadin Manggarai Timur untuk periode kedua.",
  "takeaway": "Pergantian kepengurusan Kadin daerah penting diikuti pelaku usaha lokal karena memengaruhi arah advokasi dan kemitraan bisnis di wilayah tersebut.",
  "terbit": "2026-09-15T16:53:02+00:00"
 },
 {
  "id": "V9RVL3y_Qws",
  "title": "Bea Cukai Ungkap Ekspor Ilegal Emas Senilai Rp73 Miliar",
  "category": "Bisnis",
  "program": "Kabar Utama",
  "summary": "Direktorat Jenderal Bea dan Cukai membongkar upaya ekspor ilegal emas lewat sejumlah bandara internasional. Dalam sepuluh hari, petugas mengamankan hampir 29 kilogram emas.",
  "takeaway": "Kasus ini relevan karena menyangkut pengawasan arus komoditas bernilai tinggi yang berdampak pada penerimaan negara dari sektor perdagangan.",
  "terbit": "2026-09-15T16:34:02+00:00"
 },
 {
  "id": "LrhY4Ri13GA",
  "title": "Momen Sertijab Menteri Keuangan dari Purbaya ke Suahasil",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Purbaya Yudhi Sadewa resmi menyerahkan jabatan Menteri Keuangan kepada Suahasil Nazara. Purbaya mengaku baru mengetahui pergantian tersebut sehari sebelumnya.",
  "takeaway": "Pergantian pucuk pimpinan Kementerian Keuangan penting diikuti karena berkaitan langsung dengan arah kebijakan fiskal dan anggaran negara.",
  "terbit": "2026-09-15T16:24:42+00:00"
 },
 {
  "id": "65S9SbOdB1w",
  "title": "Kadin Sambut Baik Pergantian Menteri Keuangan",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Kamar Dagang dan Industri Indonesia menyambut positif pelantikan Suahasil Nazara sebagai Menteri Keuangan yang baru.",
  "takeaway": "Reaksi kalangan pelaku usaha terhadap pergantian Menteri Keuangan mencerminkan ekspektasi dunia bisnis terhadap kelanjutan kebijakan fiskal.",
  "terbit": "2026-09-15T16:26:32+00:00"
 },
 {
  "id": "X4lX10AGJfk",
  "title": "Antrean Panjang di SPBU Jeneponto akibat Kelangkaan Pertalite",
  "category": "Energi",
  "program": "AKIM",
  "summary": "Kelangkaan BBM jenis Pertalite di Kabupaten Jeneponto, Sulawesi Selatan, membuat antrean kendaraan di sejumlah SPBU mengular hingga ratusan meter dan mengganggu aktivitas masyarakat.",
  "takeaway": "Gangguan pasokan BBM bersubsidi di daerah menunjukkan persoalan distribusi energi yang berdampak langsung pada roda ekonomi masyarakat setempat.",
  "terbit": "2026-09-15T13:46:56+00:00"
 },
 {
  "id": "YsZNB9UrGPM",
  "title": "Kelangkaan Solar di Lampung, Pemprov Usulkan Tambahan Kuota",
  "category": "Energi",
  "program": "AKIM",
  "summary": "Antrean Biosolar kembali mengular di sejumlah SPBU Lampung. Sopir truk dan angkutan harus menunggu berjam-jam, sementara Pemprov Lampung mengusulkan penambahan kuota solar bersubsidi.",
  "takeaway": "Kelangkaan solar bersubsidi berpotensi mengganggu kelancaran distribusi logistik dan menambah beban biaya operasional sektor transportasi.",
  "terbit": "2026-09-15T13:44:44+00:00"
 },
 {
  "id": "XXQTmitcdwk",
  "title": "Purbaya Mengaku Lega Usai Lepas Jabatan Menkeu",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Purbaya Yudhi Sadewa mengaku bisa lebih tenang setelah menyerahkan jabatan Menteri Keuangan kepada Suahasil Nazara.",
  "takeaway": "Pergantian pucuk pimpinan Kementerian Keuangan perlu dicermati karena berkaitan dengan arah kebijakan fiskal ke depan.",
  "terbit": "2026-09-15T11:05:03+00:00"
 },
 {
  "id": "RQ-a1erV1UQ",
  "title": "Sertijab Menteri Keuangan dari Purbaya ke Suahasil Nazara",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Purbaya Yudhi Sadewa resmi menyerahkan jabatan Menteri Keuangan kepada Suahasil Nazara dan berencana menikmati waktu luang di rumah.",
  "takeaway": "Transisi kepemimpinan Kementerian Keuangan relevan bagi pembaca yang mencermati kesinambungan kebijakan fiskal.",
  "terbit": "2026-09-15T10:36:39+00:00"
 },
 {
  "id": "tLiDYgAm13c",
  "title": "Heri Jufri Terpilih Jadi Ketua Kadin Ende",
  "category": "Bisnis",
  "program": "Kabar Merah Putih",
  "summary": "Musyawarah Kabupaten Kadin Ende menetapkan Heri Jufri sebagai ketua untuk periode kedua, melanjutkan kepemimpinan organisasi pengusaha di daerah tersebut.",
  "takeaway": "Pergantian pimpinan Kadin daerah relevan bagi pelaku usaha lokal yang membutuhkan advokasi dan jejaring bisnis.",
  "terbit": "2026-09-15T08:46:35+00:00"
 },
 {
  "id": "Mus9J4uDlqQ",
  "title": "Kementan Temukan Beras Fortifikasi Tidak Sesuai Label",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Kementerian Pertanian menemukan sedikitnya 25 merek beras fortifikasi yang tidak sesuai ketentuan label, menurut Menteri Pertanian Andi Amran Sulaiman.",
  "takeaway": "Temuan ini penting bagi konsumen dan pelaku usaha beras karena menyangkut kepatuhan standar mutu dan perlindungan pasar.",
  "terbit": "2026-09-15T08:36:45+00:00"
 },
 {
  "id": "dDcMWN0XStw",
  "title": "Purbaya Serahkan Jabatan Menteri Keuangan ke Suahasil Nazara",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Purbaya Yudhi Sadewa resmi menyerahkan jabatan Menteri Keuangan kepada Suahasil Nazara dalam acara serah terima di Jakarta.",
  "takeaway": "Pergantian Menteri Keuangan berpotensi memengaruhi arah kebijakan fiskal yang menjadi perhatian pelaku pasar dan dunia usaha.",
  "terbit": "2026-09-15T08:29:29+00:00"
 },
 {
  "id": "Zg1hXYe0N1E",
  "title": "Ratusan Kendaraan di Jeneponto Antre Panjang Demi BBM",
  "category": "Energi",
  "program": "AKIS tvOne",
  "summary": "Antrean kendaraan mengular hingga beberapa kilometer di sejumlah SPBU Jeneponto akibat keterbatasan pasokan bahan bakar minyak.",
  "takeaway": "Kelangkaan BBM di daerah berdampak langsung pada mobilitas warga dan biaya operasional pelaku usaha setempat.",
  "terbit": "2026-09-15T07:56:32+00:00"
 },
 {
  "id": "2KknPsZQs4w",
  "title": "Ekosistem Pangan Sirkular Pondok Pesantren Annuqayah",
  "category": "UMKM",
  "program": "Kabar Jawa Tengah",
  "summary": "Kantor Perwakilan Bank Indonesia Jawa Timur meluncurkan program Jelajah UMKM dan Pondok Pesantren 2026, menyoroti Ponpes Annuqayah yang mengembangkan ekosistem pangan sirkular dari potensi alam sekitarnya.",
  "takeaway": "Menunjukkan peran Bank Indonesia mendorong pemberdayaan ekonomi berbasis pesantren dan UMKM di daerah.",
  "terbit": "2026-09-14T22:30:06+00:00"
 },
 {
  "id": "W90GcF5uyCA",
  "title": "Kadin Gelar Audiensi dengan Dirjen Amerika dan Eropa Kemenlu",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Ketua Umum Kadin Indonesia Anindya Novyan Bakrie bertemu dengan Direktur Jenderal Amerika dan Eropa Kementerian Luar Negeri, Grata Endah Werdaningtyas, untuk membahas hubungan kedua kawasan.",
  "takeaway": "Pertemuan ini relevan bagi pembaca ekonomi karena menyangkut peran Kadin sebagai representasi dunia usaha dalam menjajaki peluang kerja sama dagang dan investasi dengan mitra di Amerika dan Eropa.",
  "terbit": "2026-09-14T16:35:01+00:00"
 },
 {
  "id": "d_bShxSkAxE",
  "title": "BBM Langka, SPBU Makassar Dipadati Antrean Kendaraan",
  "category": "Energi",
  "program": "AKIM",
  "summary": "Antrean panjang kendaraan terjadi di sejumlah SPBU Makassar akibat kelangkaan BBM yang dipicu hambatan pasokan dan distribusi bahan bakar ke wilayah tersebut.",
  "takeaway": "Gangguan pasokan BBM di Makassar mencerminkan persoalan distribusi energi yang bisa berdampak pada aktivitas ekonomi dan pelaku usaha di Sulawesi Selatan.",
  "terbit": "2026-09-14T14:00:57+00:00"
 },
 {
  "id": "PTVe3F8goO8",
  "title": "SPBU di Barito Utara Dipenuhi Antrean Panjang Kendaraan",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Antrean panjang kendaraan terjadi setiap hari di sejumlah SPBU Kabupaten Barito Utara, Kalimantan Tengah, akibat kelangkaan pasokan BBM.",
  "takeaway": "Menunjukkan dampak gangguan distribusi BBM di daerah terhadap mobilitas dan aktivitas ekonomi warga.",
  "terbit": "2026-09-14T10:40:51+00:00"
 },
 {
  "id": "UUUgB3qscSA",
  "title": "BPH Migas Pastikan Stok BBM Bersubsidi Aman",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "BPH Migas menjamin stok BBM bersubsidi maupun non subsidi tersedia dan terkendali, di tengah antrean panjang yang terjadi selama sepekan terakhir.",
  "takeaway": "Relevan bagi pembaca karena menyangkut kepastian pasokan energi yang berpengaruh pada aktivitas ekonomi sehari-hari.",
  "terbit": "2026-09-14T10:34:50+00:00"
 },
 {
  "id": "VrZC6qrtlNA",
  "title": "Presiden Prabowo Rombak Kabinet, Menkeu Purbaya Diganti Suahasil",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto merombak jajaran Kabinet Merah Putih dengan mengganti Menteri Keuangan Purbaya melalui Suahasil Nazara, sesuai kabar awal yang beredar Senin (14/9/2026).",
  "takeaway": "Pergantian Menteri Keuangan penting dicermati pelaku pasar karena berpotensi memengaruhi arah kebijakan fiskal dan anggaran negara.",
  "terbit": "2026-09-14T09:11:52+00:00"
 },
 {
  "id": "T-XFqBNsV4s",
  "title": "Suahasil Nazara Dilantik Jadi Menkeu Gantikan Purbaya",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto resmi melantik Suahasil Nazara, yang sebelumnya menjabat Wakil Menteri Keuangan, sebagai Menteri Keuangan baru di Istana Negara, Jakarta, Senin (14/9/2026).",
  "takeaway": "Rekam jejak Suahasil Nazara sebagai mantan Wamenkeu memberi sinyal kesinambungan kebijakan fiskal di bawah kepemimpinan baru Kementerian Keuangan.",
  "terbit": "2026-09-14T09:10:28+00:00"
 },
 {
  "id": "DTqXGOACddY",
  "title": "Presiden Prabowo Lantik Suahasil Nazara Jadi Menkeu Baru",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Suahasil Nazara resmi dilantik Presiden Prabowo Subianto sebagai Menteri Keuangan Republik Indonesia yang baru di Istana Negara, Jakarta, Senin (14/9/2026).",
  "takeaway": "Pelantikan resmi ini menegaskan siapa yang akan memegang kendali kebijakan fiskal dan pengelolaan APBN ke depan.",
  "terbit": "2026-09-14T08:49:42+00:00"
 },
 {
  "id": "bsO6Z0g1uVY",
  "title": "Pantauan SPBU Makassar Usai Distribusi BBM",
  "category": "Energi",
  "program": "AKIS",
  "summary": "Sejumlah SPBU di Makassar dipantau usai distribusi BBM dilakukan, menyusul kelangkaan pasokan yang sempat mengganggu aktivitas warga dan sekolah di Sulawesi Selatan.",
  "takeaway": "Kelancaran distribusi BBM di daerah menjadi indikator penting stabilitas pasokan energi yang berdampak langsung pada aktivitas ekonomi masyarakat.",
  "terbit": "2026-09-14T08:56:57+00:00"
 },
 {
  "id": "KWBEIs6fpA4",
  "title": "Pertamina Perpanjang Jam Operasional SPBU di Makassar",
  "category": "Energi",
  "program": "AKIS",
  "summary": "Pertamina memperpanjang jam operasional SPBU di Makassar dan menaikkan distribusi Pertalite dari sekitar 800 menjadi 1.300 kiloliter per hari, dengan 25 SPBU dioperasikan untuk mengurai antrean.",
  "takeaway": "Langkah Pertamina menambah pasokan dan jam layanan mencerminkan respons korporasi energi negara terhadap gangguan rantai distribusi BBM di daerah.",
  "terbit": "2026-09-14T08:55:05+00:00"
 },
 {
  "id": "M_RFzCtzpec",
  "title": "BI Jatim Luncurkan Program Jelajah UMKM dan Pondok Pesantren",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Kantor Perwakilan Bank Indonesia Provinsi Jawa Timur meluncurkan program Jelajah UMKM dan Pondok Pesantren Jawa Timur 2026 lewat kick off di Surabaya pada 30 Juli 2026.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menunjukkan peran bank sentral daerah dalam mendorong penguatan UMKM berbasis pesantren.",
  "terbit": "2026-09-13T14:54:51+00:00"
 },
 {
  "id": "x6_CE4e0D00",
  "title": "Konflik Timur Tengah Kerek Harga Minyak Dunia ke US$101",
  "category": "Energi",
  "program": "tvOneNews",
  "summary": "Konflik di Timur Tengah yang kembali memanas mendorong harga minyak mentah dunia melonjak hingga mendekati US$101 per barel, membebani harga-harga di Amerika Serikat.",
  "takeaway": "Lonjakan harga minyak dunia berisiko merembet ke biaya energi dan inflasi di berbagai negara, termasuk Indonesia.",
  "terbit": "2026-09-13T11:00:23+00:00"
 },
 {
  "id": "2pHOiUx2_Gk",
  "title": "Anindya Bakrie Paparkan Visi Hilirisasi di Forum BRICS",
  "category": "Global",
  "program": "AKIM",
  "summary": "Ketua Umum Kadin Indonesia Anindya Novyan Bakrie menyampaikan visi ekonomi Presiden Prabowo Subianto soal hilirisasi, peningkatan kualitas sumber daya manusia, dan kemandirian ekonomi di forum pemimpin BRICS.",
  "takeaway": "Penting bagi pembaca ekonomi karena menunjukkan arah kebijakan hilirisasi dan posisi diplomasi ekonomi Indonesia di forum multilateral BRICS.",
  "terbit": "2026-09-12T13:00:21+00:00"
 },
 {
  "id": "GuVSDcktZlc",
  "title": "Antrean Panjang Kendaraan di SPBU Kota Makassar",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Antrean kendaraan untuk mengisi bahan bakar minyak mengular di sejumlah SPBU Kota Makassar dan sekitarnya, dengan pengendara rela menunggu berjam-jam.",
  "takeaway": "Fenomena antrean BBM ini penting disimak pembaca ekonomi karena menyangkut kelancaran pasokan energi yang berdampak langsung pada aktivitas masyarakat dan dunia usaha.",
  "terbit": "2026-09-12T09:53:36+00:00"
 },
 {
  "id": "tND-2xgxNBc",
  "title": "Anindya Bakrie Bawa Visi Presiden Prabowo ke Forum BRICS",
  "category": "Global",
  "program": "Apa Kabar Indonesia Akhir Pekan",
  "summary": "Ketua Umum Kadin Indonesia Anindya Novyan Bakrie menyampaikan visi Presiden Prabowo Subianto soal hilirisasi, peningkatan kualitas sumber daya manusia, dan kemandirian di forum BRICS.",
  "takeaway": "Pidato ini mencerminkan arah kebijakan hilirisasi dan pengembangan SDM yang dibawa Indonesia ke panggung ekonomi global lewat forum BRICS.",
  "terbit": "2026-09-12T09:03:33+00:00"
 },
 {
  "id": "E_niyqHImIU",
  "title": "Digitalisasi Parkir untuk Cegah Kebocoran PAD",
  "category": "Makroekonomi",
  "program": "Inspirasi Pagi",
  "summary": "Pemerintah daerah mulai menerapkan sistem parkir digital untuk meningkatkan transparansi dan mengoptimalkan Pendapatan Asli Daerah (PAD).",
  "takeaway": "Relevan karena menyangkut upaya optimalisasi penerimaan daerah melalui digitalisasi layanan publik.",
  "terbit": "2026-09-12T08:32:12+00:00"
 },
 {
  "id": "MV_RUX_1zD4",
  "title": "Hainantiket Raih Penghargaan Inovasi Layanan Travel Haji Umrah",
  "category": "Bisnis",
  "program": "Kabar Siang",
  "summary": "HainanTicket.com meraih penghargaan APSI 2026 di kategori Inovasi Layanan Travel Muslim Haji dan Umrah, diterima langsung oleh Presiden Direktur perusahaan, Sastra Wijaya.",
  "takeaway": "Relevan bagi pembaca karena menggambarkan pertumbuhan industri perjalanan ibadah sebagai segmen bisnis yang terus berinovasi.",
  "terbit": "2026-09-12T05:45:08+00:00"
 },
 {
  "id": "bqL0-LXX3-U",
  "title": "Mendes Yandri Berdialog dengan Petani Kopi Bogor",
  "category": "UMKM",
  "program": "Kabar Hari Ini",
  "summary": "Menteri Desa dan Pembangunan Daerah Tertinggal Yandri Susanto berdialog dengan petani kopi dan pengelola BUMDesa di Desa Megamendung, Bogor, membahas pengembangan usaha desa.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti penguatan usaha desa dan pertanian kopi sebagai penopang ekonomi masyarakat setempat.",
  "terbit": "2026-09-11T16:08:37+00:00"
 },
 {
  "id": "popw6u-6nbc",
  "title": "Kadin dan Pemerintah Dorong Regulasi Sektor Wisata",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Kadin Indonesia dan pemerintah membahas dorongan regulasi baru untuk sektor wisata dalam forum diplomasi ekonomi bulanan di Kementerian Pariwisata, Jakarta.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan yang berdampak pada iklim usaha di sektor pariwisata.",
  "terbit": "2026-09-11T16:03:06+00:00"
 },
 {
  "id": "IMNsjazEOQM",
  "title": "Kadin Minta Tarif Administrasi Perusahaan Diseragamkan",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Kamar Dagang dan Industri Indonesia mendorong pemerintah menyeragamkan tarif administrasi perusahaan guna memberi kepastian regulasi bagi pelaku usaha, terutama UMKM.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut kepastian biaya dan regulasi usaha yang berdampak pada iklim investasi dan pelaku UMKM.",
  "terbit": "2026-09-11T14:09:14+00:00"
 },
 {
  "id": "vY06rqWFuYI",
  "title": "Harga Minyak Dunia Melonjak ke US$101 per Barel",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Harga minyak mentah dunia melonjak mendekati US$100 dan sempat menembus kisaran US$101 per barel, dipicu eskalasi konflik militer AS-Iran yang meluas ke sejumlah negara Teluk lain.",
  "takeaway": "Lonjakan harga minyak dunia berpotensi mendorong kenaikan biaya energi dan tekanan inflasi, termasuk bagi Indonesia sebagai negara pengimpor minyak.",
  "terbit": "2026-09-11T10:41:38+00:00"
 },
 {
  "id": "uHa2hQrCtoU",
  "title": "Antrean BBM Solar-Pertalite di Makassar Mengular 1 Km",
  "category": "Energi",
  "program": "AKIS",
  "summary": "Antrean kendaraan di sejumlah SPBU Kota Makassar, Sulawesi Selatan, mengular hingga sekitar 1 kilometer akibat keterbatasan pasokan BBM jenis Solar dan Pertalite.",
  "takeaway": "Kelangkaan BBM bersubsidi menyangkut isu distribusi energi yang berdampak langsung pada mobilitas dan aktivitas ekonomi masyarakat.",
  "terbit": "2026-09-11T08:14:08+00:00"
 },
 {
  "id": "ir9FK2LlTQs",
  "title": "PT Ratu Wisata Universal Raih Penghargaan APSI 2026",
  "category": "Bisnis",
  "program": "AKIS",
  "summary": "PT Ratu Wisata Universal meraih penghargaan sebagai penjual tiket Saudia terbanyak periode 2022-2025 dalam ajang Anugerah Perjalanan Suci Indonesia 2026.",
  "takeaway": "Capaian ini menggambarkan kinerja pelaku usaha di sektor jasa perjalanan umrah dan haji yang terus berkembang.",
  "terbit": "2026-09-11T08:02:15+00:00"
 },
 {
  "id": "JnywAQRvTlM",
  "title": "Dirut Bank Kalbar Kunjungi Kantor Pusat tvOne",
  "category": "Perbankan",
  "program": "tvOneNews",
  "summary": "Direktur Utama Bank Kalbar melakukan audiensi ke kantor pusat tvOne untuk memperkuat sinergi antara perbankan daerah dan media.",
  "takeaway": "Relevan bagi pembaca yang mengikuti perkembangan bank pembangunan daerah dan upaya perluasan jangkauan bisnisnya.",
  "terbit": "2026-09-10T11:07:42+00:00"
 },
 {
  "id": "gUoSGKarSZc",
  "title": "Harga Beras Melonjak Akibat Kemarau Panjang",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Harga beras naik dalam sebulan terakhir setelah kemarau panjang membuat petani gagal panen sehingga produksi dan pasokan padi menurun.",
  "takeaway": "Kenaikan harga beras berpotensi mendorong inflasi pangan dan menekan daya beli masyarakat, sehingga penting dipantau pembaca ekonomi.",
  "terbit": "2026-09-10T11:06:47+00:00"
 },
 {
  "id": "YKMQnyptEhk",
  "title": "Indonesia-Tiongkok Kerja Sama Membangun Perumahan",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Perumahan dan Kawasan Permukiman Maruarar Sirait bertemu Duta Besar Tiongkok untuk Indonesia membahas tindak lanjut kerja sama pembangunan perumahan kedua negara.",
  "takeaway": "Kerja sama lintas negara di sektor perumahan ini berpotensi membuka peluang investasi dan proyek konstruksi baru bagi industri properti nasional.",
  "terbit": "2026-09-10T08:42:46+00:00"
 },
 {
  "id": "gY_d2mAeQU4",
  "title": "BRI dan BSI Ditunjuk Siapkan Rekening Warga",
  "category": "Perbankan",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto meminta masyarakat Indonesia memiliki rekening bank, dan Menteri Koordinator Bidang Perekonomian Airlangga Hartarto menyebut BRI dan BSI ditunjuk menyiapkan rekening bagi warga.",
  "takeaway": "Kebijakan ini menyangkut perluasan inklusi keuangan yang berdampak langsung pada industri perbankan dan penyaluran layanan keuangan ke masyarakat luas.",
  "terbit": "2026-09-10T08:35:24+00:00"
 },
 {
  "id": "xxLrjG3tTXQ",
  "title": "Pemerintah Antisipasi Stok Beras Akibat Kekeringan",
  "category": "Makroekonomi",
  "program": "Apa Kabar Indonesia Pagi",
  "summary": "Harga beras mulai naik seiring musim kemarau yang menekan produksi padi, dan pemerintah menyiapkan langkah antisipasi menjaga pasokan.",
  "takeaway": "Kenaikan harga beras berkaitan langsung dengan tekanan inflasi pangan dan daya beli masyarakat.",
  "terbit": "2026-09-10T00:39:14+00:00"
 },
 {
  "id": "1RQbUny23CQ",
  "title": "PT Agrinas Palma Gelar Pasar Rakyat, Sembako Murah untuk Warga",
  "category": "BUMN",
  "program": "Kabar Hari Ini",
  "summary": "PT Agrinas Palma Nusantara menggelar pasar rakyat dengan membagikan 500 paket sembako terjangkau serta layanan kesehatan gratis bagi masyarakat sekitar.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut upaya BUMN perkebunan sawit menjaga keterjangkauan harga bahan pokok di tingkat masyarakat.",
  "terbit": "2026-09-09T16:54:09+00:00"
 },
 {
  "id": "acvuV-9gESM",
  "title": "Bencana Alam Bertubi-Tubi Bikin Ekonomi RI Terhambat?",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Rentetan bencana alam di berbagai wilayah Indonesia dinilai turut menekan aktivitas dan pertumbuhan ekonomi nasional. Menteri Keuangan Purbaya Yudhi Sadewa mengakui adanya dampak tersebut.",
  "takeaway": "Pernyataan Menteri Keuangan soal dampak bencana terhadap ekonomi relevan bagi pembaca yang mengikuti proyeksi pertumbuhan nasional.",
  "terbit": "2026-09-09T16:05:04+00:00"
 },
 {
  "id": "ZFHQxYYzIMY",
  "title": "Optimisme Capai Pertumbuhan di Tengah Bencana",
  "category": "Makroekonomi",
  "program": "IBF tvOne",
  "summary": "Di tengah tekanan akibat rentetan bencana, pemerintah tetap optimistis target pertumbuhan ekonomi bisa tercapai. Menteri Keuangan Purbaya Yudhi Sadewa membahas dampak bencana terhadap perekonomian.",
  "takeaway": "Sikap optimisme pemerintah penting diketahui pembaca yang menakar arah kebijakan fiskal ke depan.",
  "terbit": "2026-09-09T15:49:49+00:00"
 },
 {
  "id": "r6-VnmpnK8A",
  "title": "Pertumbuhan Ekonomi Terhambat Akibat Bencana, Kata Komisi XI DPR",
  "category": "Makroekonomi",
  "program": "IBF tvOne",
  "summary": "Anggota Komisi XI DPR RI menanggapi dampak rentetan bencana terhadap perlambatan pertumbuhan ekonomi. Menteri Keuangan Purbaya Yudhi Sadewa sebelumnya mengakui adanya tekanan tersebut.",
  "takeaway": "Pandangan dari Komisi XI DPR relevan sebagai pembanding perspektif legislatif atas kebijakan fiskal pemerintah.",
  "terbit": "2026-09-09T15:41:53+00:00"
 },
 {
  "id": "Os8sgt5j4qc",
  "title": "Pakar Kebijakan Publik: Anggaran Bencana Harusnya Dilonggarkan",
  "category": "Makroekonomi",
  "program": "IBF tvOne",
  "summary": "Pakar kebijakan publik mengusulkan pelonggaran anggaran penanganan bencana menyusul tekanan rentetan bencana terhadap pertumbuhan ekonomi. Menteri Keuangan sebelumnya mengakui dampak tersebut.",
  "takeaway": "Usulan pelonggaran anggaran bencana menyentuh isu alokasi APBN yang penting bagi pembaca ekonomi.",
  "terbit": "2026-09-09T15:38:03+00:00"
 },
 {
  "id": "c0V9qMRMjqk",
  "title": "Ekonom Pertanyakan Target Pertumbuhan Ekonomi 5,4 Persen",
  "category": "Makroekonomi",
  "program": "IBF",
  "summary": "Kalangan ekonom mempertanyakan target pertumbuhan ekonomi 5,4 persen yang dinilai dipaksakan, di tengah rentetan bencana yang turut menekan aktivitas ekonomi di sejumlah wilayah.",
  "takeaway": "Relevan bagi pembaca yang mengikuti kredibilitas asumsi makro pemerintah dan dampak bencana terhadap kinerja ekonomi nasional.",
  "terbit": "2026-09-09T15:04:10+00:00"
 },
 {
  "id": "0RDjybps-IE",
  "title": "Optimisme Capai Pertumbuhan Ekonomi di Tengah Bencana",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Menteri Keuangan Purbaya Yudhi Sadewa memaparkan optimisme capaian pertumbuhan ekonomi kendati rentetan bencana di berbagai wilayah menekan aktivitas ekonomi nasional.",
  "takeaway": "Forum ini memberi gambaran langsung dari otoritas fiskal soal proyeksi pertumbuhan ekonomi di tengah tekanan bencana, sehingga relevan bagi pembaca yang memantau arah kebijakan ekonomi.",
  "terbit": "2026-09-09T12:00:35+00:00"
 },
 {
  "id": "zaD-KFNdjfo",
  "title": "PT KAI Siapkan Kereta Tambahan Imbas Penumpang Pesawat Beralih",
  "category": "BUMN",
  "program": "Apa Kabar Indonesia Malam",
  "summary": "PT Kereta Api Indonesia menyiapkan sembilan perjalanan kereta tambahan untuk mengantisipasi lonjakan penumpang akibat penutupan sejumlah bandara imbas erupsi Anak Krakatau.",
  "takeaway": "Menarik bagi pembaca ekonomi karena memperlihatkan respons operasional BUMN transportasi terhadap pergeseran permintaan penumpang antar moda.",
  "terbit": "2026-09-08T13:42:33+00:00"
 },
 {
  "id": "S61wIpnjB7I",
  "title": "Harga Masker Melonjak Drastis di Tengah Bencana Erupsi",
  "category": "Bisnis",
  "program": "Apa Kabar Indonesia Malam",
  "summary": "Harga masker kesehatan jenis N95 dan KN95 melonjak drastis akibat sebaran abu vulkanik Gunung Anak Krakatau, memicu dugaan permainan harga oleh sejumlah pihak.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyoroti praktik penetapan harga tidak wajar di pasar saat permintaan melonjak akibat kondisi darurat.",
  "terbit": "2026-09-08T13:35:47+00:00"
 },
 {
  "id": "1scaRAq7LBI",
  "title": "PT Halalan Thayyiban Jaga Kualitas Pasokan Makan Jemaah Haji",
  "category": "Industri",
  "program": "tvOneNews",
  "summary": "PT Halalan Thayyiban Indonesia melalui produk Makanku menyediakan makanan siap saji bagi jemaah haji Indonesia, dengan kapasitas produksi hingga 50.000 kemasan per hari.",
  "takeaway": "Menunjukkan geliat industri pangan halal dalam negeri yang menopang kebutuhan logistik haji dalam skala besar.",
  "terbit": "2026-09-08T08:35:04+00:00"
 },
 {
  "id": "EXjwhZ5_PNI",
  "title": "Pelelangan dan Jual Beli Ikan di Pandeglang Menurun",
  "category": "Bisnis",
  "program": "tvOneNews",
  "summary": "Erupsi Gunung Anak Krakatau membuat aktivitas pelelangan ikan di TPI Labuan, Pandeglang, sepi karena pasokan ikan berkurang dan transaksi nelayan dengan pedagang menurun.",
  "takeaway": "Memperlihatkan bagaimana bencana alam menekan langsung roda ekonomi nelayan dan pasar ikan lokal.",
  "terbit": "2026-09-08T08:14:04+00:00"
 },
 {
  "id": "3m8fCFV6wYo",
  "title": "Pemerintah Siap Tambah Anggaran BNPB Jika Dibutuhkan",
  "category": "Makroekonomi",
  "program": "AKIP",
  "summary": "Menteri Keuangan Purbaya Yudhi Sadewa menyatakan pemerintah siap mengucurkan tambahan anggaran penanganan bencana secara maksimal jika diminta oleh BNPB.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut fleksibilitas alokasi anggaran negara untuk merespons risiko bencana yang berpotensi membebani APBN.",
  "terbit": "2026-09-08T01:00:12+00:00"
 },
 {
  "id": "JAcUIYq96js",
  "title": "KSPPB dan Komisi IX DPR Bahas RUU Tenaga Kerja",
  "category": "Ketenagakerjaan",
  "program": "Kabar Hari Ini",
  "summary": "Serikat pekerja bertemu Komisi IX DPR RI untuk menyampaikan aspirasi dan pandangan kritis terkait revisi Undang-Undang Ketenagakerjaan.",
  "takeaway": "Pembahasan RUU Tenaga Kerja relevan bagi pembaca ekonomi karena berpotensi mengubah aturan ketenagakerjaan yang berdampak pada pekerja dan dunia usaha.",
  "terbit": "2026-09-07T16:57:04+00:00"
 },
 {
  "id": "VhlzqIvVtl4",
  "title": "BPH Migas Perkuat Pengawasan Distribusi BBM Subsidi",
  "category": "Energi",
  "program": "Kabar Pagi",
  "summary": "BPH Migas meninjau sejumlah SPBU dan memperkuat pengawasan distribusi BBM subsidi di wilayah Sulawesi Tenggara agar penyalurannya berjalan lancar.",
  "takeaway": "Menyangkut kelancaran pasokan energi bersubsidi yang berdampak langsung pada aktivitas ekonomi masyarakat di daerah.",
  "terbit": "2026-09-06T00:57:05+00:00"
 },
 {
  "id": "jN_RLe9_BPU",
  "title": "Danantara Jadi Jembatan Investasi Indonesia-Rusia",
  "category": "BUMN",
  "program": "Kabar Petang",
  "summary": "Danantara disebut menjadi jembatan kerja sama dan investasi strategis antara Indonesia dan Rusia.",
  "takeaway": "Menarik bagi pembaca ekonomi karena menyangkut peran lembaga pengelola investasi negara dalam menjaring modal dari mitra asing.",
  "terbit": "2026-09-05T10:59:40+00:00"
 },
 {
  "id": "21IcJMXQE-Y",
  "title": "Danantara Jadi Jembatan Kerja Sama Bilateral RI-Rusia",
  "category": "Global",
  "program": "Kabar Hari Ini",
  "summary": "Badan Pengelola Investasi Danantara disebut menjadi penghubung kerja sama bilateral antara Indonesia dan Rusia, menyusul kunjungan Presiden Prabowo Subianto ke Rusia.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut peran lembaga investasi negara dalam memperluas kerja sama bisnis dengan mitra dagang luar negeri.",
  "terbit": "2026-09-04T16:53:25+00:00"
 },
 {
  "id": "4ucEzZa-yPU",
  "title": "Pemerintah dan Kadin Tekankan Ketahanan Pangan di Tengah El Nino",
  "category": "Makroekonomi",
  "program": "Kabar Hari Ini",
  "summary": "Pemerintah bersama Kadin Indonesia menekankan pentingnya memperkuat ketahanan pangan nasional di tengah ancaman El Nino yang dinilai berdampak signifikan terhadap produksi.",
  "takeaway": "Ancaman El Nino terhadap produksi pangan relevan bagi pembaca ekonomi karena berpotensi memengaruhi stabilitas harga dan rantai pasok nasional.",
  "terbit": "2026-09-03T16:37:27+00:00"
 },
 {
  "id": "mSLsH2CJlH4",
  "title": "Presiden Prabowo dan Presiden Putin Bahas Kerja Sama Bisnis",
  "category": "Global",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto bertemu Presiden Rusia Vladimir Putin di sela Eastern Economic Forum ke-11 di Vladivostok dalam format business breakfast untuk membahas penguatan kerja sama bilateral kedua negara.",
  "takeaway": "Pertemuan ini relevan bagi pembaca ekonomi karena berlangsung di forum ekonomi internasional dan berpotensi membuka peluang kerja sama dagang serta investasi antara Indonesia dan Rusia.",
  "terbit": "2026-09-03T11:32:59+00:00"
 },
 {
  "id": "iSPeZH9NzP0",
  "title": "Bea Cukai Siapkan Strategi Atasi Kemacetan Arus Barang di Pelabuhan",
  "category": "Bisnis",
  "program": "Kabar Pagi",
  "summary": "Direktorat Jenderal Bea dan Cukai Kementerian Keuangan menyiapkan langkah baru untuk memperlancar arus barang di pelabuhan sekaligus menekan dwelling time dan biaya logistik.",
  "takeaway": "Kebijakan ini relevan bagi pelaku usaha karena dwelling time dan biaya logistik pelabuhan berpengaruh langsung pada daya saing perdagangan nasional.",
  "terbit": "2026-09-03T01:20:23+00:00"
 },
 {
  "id": "GF044yQHWCM",
  "title": "Serikat Buruh Temui Menaker Bahas RUU Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Pagi",
  "summary": "Serikat buruh menemui Menteri Ketenagakerjaan Yassierli untuk menyampaikan kekecewaan atas draf RUU Ketenagakerjaan yang dinilai belum mengakomodasi usulan mereka.",
  "takeaway": "Perkembangan RUU Ketenagakerjaan penting diikuti karena berdampak pada hubungan industrial serta kepastian hukum bagi pekerja dan dunia usaha.",
  "terbit": "2026-09-03T01:15:21+00:00"
 },
 {
  "id": "zlNoRcPSzO0",
  "title": "Polemik Desil: Data, Kebijakan, dan Realita di Lapangan",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Forum diskusi membahas penggunaan data desil sebagai acuan penyaluran bantuan pemerintah, di tengah keluhan warga soal akurasi data di lapangan.",
  "takeaway": "Relevan karena data desil menentukan sasaran subsidi dan bantuan sosial yang berdampak pada alokasi anggaran negara.",
  "terbit": "2026-09-02T19:18:58+00:00"
 },
 {
  "id": "9NYqbPoMvag",
  "title": "Destry Damayanti Resmi Dilantik Jadi Gubernur BI",
  "category": "Moneter",
  "program": "Kabar Hari Ini",
  "summary": "Destry Damayanti dilantik sebagai Gubernur Bank Indonesia periode 2026-2031 dalam upacara di Gedung Mahkamah Agung, Jakarta, dipimpin Ketua MA.",
  "takeaway": "Pergantian pucuk pimpinan bank sentral berpengaruh langsung terhadap arah kebijakan moneter dan stabilitas rupiah.",
  "terbit": "2026-09-02T17:00:25+00:00"
 },
 {
  "id": "Guxj9iKyfrY",
  "title": "Program SMK Go Global Buka Pendaftaran Batch Baru",
  "category": "Ketenagakerjaan",
  "program": "Kabar Hari Ini",
  "summary": "Pendaftaran Program SMK Go Global Batch I Gelombang III dibuka pada 1-11 September 2026 untuk menyiapkan lulusan SMK bekerja resmi di luar negeri.",
  "takeaway": "Program ini mencerminkan upaya penyerapan tenaga kerja Indonesia di pasar kerja global.",
  "terbit": "2026-09-02T16:55:33+00:00"
 },
 {
  "id": "hWQi-yCY24k",
  "title": "Kadin dan SBF Perkuat Kerja Sama Dagang Berbasis AI",
  "category": "UMKM",
  "program": "Kabar Hari Ini",
  "summary": "Federasi Bisnis Singapura dan Kadin Indonesia memperdalam kerja sama dagang berbasis kecerdasan buatan untuk membantu pelaku UMKM menangkap peluang pasar.",
  "takeaway": "Kolaborasi ini berpotensi membuka akses pasar baru bagi pelaku UMKM Indonesia melalui teknologi digital.",
  "terbit": "2026-09-02T16:43:00+00:00"
 },
 {
  "id": "sy-twhywXj8",
  "title": "Polemik Desil: Antara Data, Kebijakan, dan Realita",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Diskusi lanjutan soal data desil yang menjadi acuan penyaluran bantuan pemerintah, sementara masyarakat mengeluhkan ketidaksesuaian data dengan kondisi riil.",
  "takeaway": "Isu ini penting untuk memahami efektivitas penargetan program bantuan sosial berbasis data.",
  "terbit": "2026-09-02T15:43:38+00:00"
 },
 {
  "id": "BgSIOz2ROMk",
  "title": "Ekonom: Polemik Desil Harus Diredam, Bukan Dipicu",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Ekonom menilai polemik data desil untuk penyaluran bantuan pemerintah perlu ditangani hati-hati agar tidak memicu keresahan sosial.",
  "takeaway": "Pandangan ekonom membantu menilai dampak sosial dari kebijakan berbasis data desil terhadap masyarakat.",
  "terbit": "2026-09-02T15:24:44+00:00"
 },
 {
  "id": "sn-PhvAmsCI",
  "title": "Moskow Perkuat Kerja Sama Pariwisata dengan Indonesia",
  "category": "Bisnis",
  "program": "Kabar Hari Ini",
  "summary": "Komite Pariwisata Kota Moskow menggelar misi bisnis di Jakarta untuk memperluas hubungan pariwisata sekaligus memperkuat kerja sama dengan Indonesia.",
  "takeaway": "Misi bisnis lintas negara ini penting disimak karena berpotensi membuka peluang kerja sama dagang dan investasi di sektor pariwisata kedua negara.",
  "terbit": "2026-09-01T16:54:53+00:00"
 },
 {
  "id": "gHPBLC9HNa4",
  "title": "Kuota FLPP Naik Jadi 350 Ribu Unit, Perluas Akses Rumah Subsidi",
  "category": "Perbankan",
  "program": "Kabar Pagi",
  "summary": "Pemerintah menaikkan kuota Fasilitas Likuiditas Pembiayaan Perumahan tahun 2026 menjadi 350 ribu unit untuk memperluas akses masyarakat terhadap rumah subsidi.",
  "takeaway": "Kenaikan kuota FLPP relevan bagi pembaca karena berdampak langsung pada sektor pembiayaan perumahan dan daya beli masyarakat berpenghasilan rendah.",
  "terbit": "2026-09-01T01:31:39+00:00"
 },
 {
  "id": "hpu08C2Bg8c",
  "title": "Polemik Data Desil dalam DTSEN",
  "category": "Makroekonomi",
  "program": "Pagi-pagi Seru",
  "summary": "Polemik data desil dalam DTSEN mencuat karena banyak warga kurang mampu tercatat berstatus kesejahteraan tinggi sehingga terancam kehilangan bantuan sosial.",
  "takeaway": "Akurasi data kesejahteraan menentukan tepat sasaran tidaknya anggaran bantuan sosial pemerintah.",
  "terbit": "2026-08-31T04:22:01+00:00"
 },
 {
  "id": "0FUJczk9K2E",
  "title": "Data Pemerintah Tak Tepat Sasaran, Bansos Terdepak",
  "category": "Makroekonomi",
  "program": "Pagi-pagi Seru",
  "summary": "Pembaruan data kesejahteraan dengan sistem desil membuat sejumlah warga miskin tercoret dari daftar penerima bantuan sosial.",
  "takeaway": "Menyoroti risiko kesalahan data dalam penyaluran anggaran perlindungan sosial negara.",
  "terbit": "2026-08-31T04:20:09+00:00"
 },
 {
  "id": "aLk2OevJFUQ",
  "title": "BPS Buka Suara soal Ketimpangan Data Desil",
  "category": "Makroekonomi",
  "program": "Pagi-pagi Seru",
  "summary": "BPS menyatakan ketimpangan data desil dalam DTSEN dipicu berbagai faktor kesalahan data kependudukan dan sosial ekonomi.",
  "takeaway": "Klarifikasi lembaga statistik resmi penting untuk menjaga kredibilitas data yang mendasari kebijakan ekonomi.",
  "terbit": "2026-08-31T04:11:45+00:00"
 },
 {
  "id": "qrtoWz74ZV4",
  "title": "Kadin Indonesia Kunjungi PT VKTR Sakti Industries di Magelang",
  "category": "Industri",
  "program": "Kabar Hari Ini",
  "summary": "Kadin Indonesia menggelar Go-See and Pitch Trip ke PT VKTR Sakti Industries di Magelang bersama Menteri Lingkungan Hidup Mohammad Jumhur Hidayat.",
  "takeaway": "Kunjungan ini relevan bagi pembaca ekonomi karena menggambarkan upaya dunia usaha mendekatkan diri dengan pelaku industri manufaktur dalam negeri.",
  "terbit": "2026-08-28T16:33:04+00:00"
 },
 {
  "id": "yM3shtnuhPc",
  "title": "BI Gelar Pameran UMKM Karya Kreatif Indonesia 2026",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Bank Indonesia menggelar pameran UMKM bertajuk Karya Kreatif Indonesia (KKI) 2026 yang membukukan total penjualan Rp177,21 miliar.",
  "takeaway": "Angka penjualan ini menjadi indikator geliat UMKM binaan Bank Indonesia dalam mendorong perputaran ekonomi domestik.",
  "terbit": "2026-08-28T06:25:31+00:00"
 },
 {
  "id": "GkxhMXx3UTA",
  "title": "Penjualan Mobil Melejit, Ekonomi RI Bangkit?",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Kenaikan penjualan mobil disorot sebagai indikator pemulihan aktivitas ekonomi Indonesia di tengah dinamika daya beli masyarakat.",
  "takeaway": "Data penjualan otomotif kerap dipakai sebagai proksi kesehatan ekonomi domestik, sehingga tren ini relevan bagi pembaca yang memantau arah pemulihan.",
  "terbit": "2026-08-26T16:00:10+00:00"
 },
 {
  "id": "bjOCQiKbqtk",
  "title": "Kemenperin Jelaskan Wacana Mobil Nasional",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Kementerian Perindustrian memberi penjelasan soal wacana pengembangan mobil nasional di tengah sorotan terhadap kinerja industri otomotif dalam negeri.",
  "takeaway": "Kebijakan mobil nasional menyangkut arah investasi dan daya saing industri manufaktur otomotif Indonesia.",
  "terbit": "2026-08-26T15:50:09+00:00"
 },
 {
  "id": "rNODfrvnFgg",
  "title": "GAIKINDO dan Fitra Eri Soroti Pajak Mobil Baru",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Sekjen GAIKINDO bersama pengamat otomotif Fitra Eri membahas dampak kebijakan pajak kendaraan baru terhadap penjualan mobil di Indonesia.",
  "takeaway": "Kebijakan pajak kendaraan bermotor berpengaruh langsung pada harga jual dan daya beli konsumen otomotif.",
  "terbit": "2026-08-26T15:41:49+00:00"
 },
 {
  "id": "NmEOqz-HfJY",
  "title": "Mobil Listrik vs BBM, Ini Perbandingan Biayanya",
  "category": "Industri",
  "program": "Indonesia Business Forum",
  "summary": "Suryo Pratomo membandingkan harga dan biaya operasional mobil listrik dengan mobil berbahan bakar minyak di tengah pergeseran pasar otomotif.",
  "takeaway": "Perbandingan biaya ini membantu pembaca menilai arah transisi pasar kendaraan dan dampaknya bagi industri energi.",
  "terbit": "2026-08-26T15:40:16+00:00"
 },
 {
  "id": "R3OrofgvMEM",
  "title": "Anomali Penjualan Mobil Naik di Tengah Daya Beli Lemah",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Fitra Eri mengulas fenomena penjualan mobil yang justru meningkat di tengah sinyal pelemahan daya beli masyarakat Indonesia.",
  "takeaway": "Anomali ini penting dicermati karena bisa mengubah asumsi umum soal hubungan daya beli dan konsumsi barang tahan lama.",
  "terbit": "2026-08-26T15:28:21+00:00"
 },
 {
  "id": "H4C5Fei2534",
  "title": "DPR Terima Audiensi Serikat Buruh PT Pos Indonesia",
  "category": "Ketenagakerjaan",
  "program": "tvOneNews",
  "summary": "Pimpinan DPR dan Komisi VI menggelar audiensi dengan serikat buruh PT Pos Indonesia membahas persoalan ketenagakerjaan di perusahaan pelat merah itu.",
  "takeaway": "Audiensi ini menyangkut nasib pekerja BUMN logistik nasional yang tengah menghadapi tantangan bisnis.",
  "terbit": "2026-08-26T14:52:36+00:00"
 },
 {
  "id": "9elIydie_0A",
  "title": "Presiden AS Ancam Mitra Dagang Iran dengan Sanksi",
  "category": "Global",
  "program": "tvOneNews",
  "summary": "Pemerintah Amerika Serikat memberlakukan sanksi ekonomi terhadap mitra dagang Iran berdasarkan hukum domestiknya, langkah yang memicu perdebatan karena dinilai tidak berdasar pada resolusi PBB.",
  "takeaway": "Sanksi dagang AS terhadap mitra Iran berpotensi mengganggu arus perdagangan dan pasar energi global yang relevan bagi pelaku bisnis.",
  "terbit": "2026-08-26T13:38:59+00:00"
 },
 {
  "id": "FsmWpvfeIds",
  "title": "DPR Terima Audiensi Pekerja PT Pos Soal Gaji Telat",
  "category": "Ketenagakerjaan",
  "program": "tvOneNews",
  "summary": "Perwakilan karyawan PT Pos Indonesia mengadukan keterlambatan pembayaran gaji 31.000 pegawai kepada pimpinan DPR RI dalam audiensi yang digelar bersama Wakil Ketua DPR RI Sufmi Dasco Ahmad.",
  "takeaway": "Persoalan gaji telat di BUMN logistik ini menyoroti tekanan keuangan PT Pos Indonesia yang berdampak langsung pada puluhan ribu pekerja.",
  "terbit": "2026-08-26T13:30:01+00:00"
 },
 {
  "id": "T65tlKy2bRc",
  "title": "Penjualan Mobil Melejit, Ekonomi RI Bangkit?",
  "category": "Makroekonomi",
  "program": "Indonesia Business Forum",
  "summary": "Diskusi langsung mengenai lonjakan penjualan mobil sebagai sinyal potensial pemulihan aktivitas ekonomi nasional.",
  "takeaway": "Versi siaran langsung dari forum yang sama, relevan bagi pembaca yang ingin memantau diskusi kebijakan otomotif secara real time.",
  "terbit": "2026-08-26T12:33:12+00:00"
 },
 {
  "id": "O7NBqds3AqA",
  "title": "Destry Damayanti Paparkan Visi Misi di Uji Kelayakan Calon Gubernur BI",
  "category": "Moneter",
  "program": "Kabar Petang",
  "summary": "Calon Gubernur Bank Indonesia Destry Damayanti memaparkan visi dan misinya untuk memimpin bank sentral selama lima tahun ke depan dalam uji kelayakan dan kepatutan.",
  "takeaway": "Hasil uji kelayakan ini akan menentukan arah kebijakan moneter Indonesia lima tahun mendatang, sehingga relevan bagi pelaku pasar dan dunia usaha.",
  "terbit": "2026-08-26T11:28:29+00:00"
 },
 {
  "id": "SCpPAhkbsOQ",
  "title": "Audiensi DPR RI dengan Serikat Buruh PT Pos Indonesia",
  "category": "Ketenagakerjaan",
  "program": "Kabar Petang",
  "summary": "Pimpinan DPR RI menggelar audiensi dengan Serikat Buruh PT Pos Indonesia yang mendesak kepastian pembayaran gaji karyawan perusahaan pelat merah tersebut.",
  "takeaway": "Menyoroti persoalan kesejahteraan pekerja di salah satu BUMN logistik yang berpotensi memengaruhi operasional layanan pos nasional.",
  "terbit": "2026-08-26T11:27:51+00:00"
 },
 {
  "id": "1KLQyv9o92A",
  "title": "Pembangunan Fasilitas Pengolahan Sampah Jadi Listrik Dimulai",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Pembangunan fasilitas pengelolaan sampah menjadi energi listrik (PSEL) di Kota Bekasi resmi dimulai pada 26 Agustus 2026, berlokasi di kawasan Ciketing Udik, Bantargebang.",
  "takeaway": "Proyek PSEL berkaitan dengan upaya pengembangan energi alternatif dari sampah perkotaan, sehingga relevan bagi pembaca yang mengikuti isu energi dan investasi infrastruktur.",
  "terbit": "2026-08-26T09:06:24+00:00"
 },
 {
  "id": "tyj_A0VFAYQ",
  "title": "Sandiaga Uno Jadi Presiden Komisaris MUTU International",
  "category": "Bisnis",
  "program": "Kabar Pagi",
  "summary": "PT Mutuagung Lestari Tbk atau MUTU International menunjuk Sandiaga Salahuddin Uno sebagai Presiden Komisaris melalui RUPSLB, seiring rencana perusahaan memperluas bisnis sertifikasi mutu.",
  "takeaway": "Pergantian jajaran komisaris di perusahaan terbuka layak disimak karena berpotensi mengubah arah strategi dan tata kelola perusahaan ke depan.",
  "terbit": "2026-08-26T01:53:18+00:00"
 },
 {
  "id": "r4A6TWWW1sw",
  "title": "Presiden Prabowo Resmikan PLTS Gilimanuk di Bali",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Presiden Prabowo Subianto meresmikan groundbreaking tahap pertama proyek Pembangkit Listrik Tenaga Surya berkapasitas 100 gigawatt peak di Gilimanuk, Bali.",
  "takeaway": "Proyek ini penting bagi pembaca ekonomi karena mencerminkan arah investasi pemerintah dalam pengembangan energi terbarukan berskala besar.",
  "terbit": "2026-08-25T15:41:05+00:00"
 },
 {
  "id": "s6X2aNbkM04",
  "title": "Presiden Prabowo Luncurkan Program PLTS 100 GWp di Bali",
  "category": "Energi",
  "program": "Indonesia Terkini",
  "summary": "Presiden Prabowo Subianto menggelar peluncuran dan groundbreaking program Pembangkit Listrik Tenaga Surya (PLTS) berkapasitas 100 gigawatt puncak di Jembrana, Bali, sebagai bagian dari agenda transisi energi nasional.",
  "takeaway": "Program energi surya berskala besar ini berpotensi menggerakkan investasi baru dan menjadi indikator kemajuan target bauran energi terbarukan Indonesia.",
  "terbit": "2026-08-25T13:30:15+00:00"
 },
 {
  "id": "ewdCLytOnIA",
  "title": "AS Ancam Sanksi Baru, Matikan Ekonomi Iran",
  "category": "Global",
  "program": "Apa Kabar Indonesia Malam",
  "summary": "Amerika Serikat memberlakukan sanksi ekonomi baru terhadap Iran berdasarkan hukum domestiknya, langkah yang memicu perdebatan karena dinilai tidak memiliki dasar dari PBB.",
  "takeaway": "Sanksi ekonomi AS terhadap Iran relevan bagi pembaca karena berpotensi memengaruhi harga energi dan arus perdagangan global.",
  "terbit": "2026-08-25T13:10:05+00:00"
 },
 {
  "id": "u3IMZTSwJ-Q",
  "title": "Presiden Prabowo Resmikan Pembangunan PLTS 100 GWp",
  "category": "Energi",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto meresmikan pembangunan pembangkit listrik tenaga surya berkapasitas 100 gigawatt puncak di Jembrana, Bali, sebagai bagian dari program transisi energi nasional.",
  "takeaway": "Proyek PLTS berskala besar ini relevan bagi pembaca ekonomi karena menyangkut arah investasi energi terbarukan dan bauran energi nasional ke depan.",
  "terbit": "2026-08-25T11:00:29+00:00"
 },
 {
  "id": "Zl5RCPsgvD0",
  "title": "Presiden Prabowo Luncurkan Program PLTS 100 GWp",
  "category": "Energi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto meluncurkan program Pembangkit Listrik Tenaga Surya berkapasitas 100 gigawatt peak di Kabupaten Jembrana, Bali.",
  "takeaway": "Peluncuran ini menandai langkah pemerintah memperbesar porsi energi terbarukan dalam bauran energi nasional, hal yang relevan bagi investor dan pelaku industri energi.",
  "terbit": "2026-08-25T09:18:07+00:00"
 },
 {
  "id": "oQa6Z0LZ3QI",
  "title": "Pidato Presiden Prabowo di Peluncuran PLTS 100 GWp",
  "category": "Energi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menyampaikan pidato resmi pada peluncuran program pembangkit listrik tenaga surya 100 gigawatt peak di Jembrana, Bali.",
  "takeaway": "Arah kebijakan yang disampaikan dalam pidato ini penting disimak karena menyangkut peta jalan transisi energi dan potensi investasi di sektor kelistrikan.",
  "terbit": "2026-08-25T08:58:33+00:00"
 },
 {
  "id": "Z66PZJknxSA",
  "title": "Ratusan Karyawan Perusahaan Tambang di Konawe Selatan Kena PHK",
  "category": "Ketenagakerjaan",
  "program": "Kabar Hari Ini",
  "summary": "Ratusan karyawan sebuah perusahaan tambang di Kabupaten Konawe Selatan, Sulawesi Tenggara, dirumahkan setelah kegiatan operasional perusahaan tersebut terhenti.",
  "takeaway": "Kasus PHK massal di sektor tambang ini relevan sebagai indikator tekanan pada industri ekstraktif dan pasar tenaga kerja daerah.",
  "terbit": "2026-08-24T15:45:31+00:00"
 },
 {
  "id": "V8tXxrsFCtc",
  "title": "Peluncuran Danantara Sumber Daya Indonesia",
  "category": "BUMN",
  "program": "Kabar Utama",
  "summary": "BPI Danantara resmi mengonfirmasi berdirinya PT Danantara Sumberdaya Indonesia (DSI) yang dibentuk melalui akta perusahaan sejak 1 Juni 2026, seperti disampaikan CEO BPI Danantara Rosan Roeslani.",
  "takeaway": "Perkembangan ini penting bagi pembaca ekonomi karena menyangkut struktur baru pengelolaan aset dan investasi negara melalui BPI Danantara.",
  "terbit": "2026-08-24T14:18:35+00:00"
 },
 {
  "id": "sZlTPmyTGcQ",
  "title": "Pemerintah Dukung Sertifikasi Pekerja Industri Kecantikan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Merah Putih",
  "summary": "Pemerintah mendorong penguatan standar kompetensi bagi pekerja sektor kecantikan, termasuk tenaga profesional make up, melalui program sertifikasi resmi.",
  "takeaway": "Kebijakan ini relevan bagi pembaca ekonomi karena menyangkut kualitas dan daya saing tenaga kerja di sektor jasa yang terus tumbuh.",
  "terbit": "2026-08-24T09:05:40+00:00"
 },
 {
  "id": "z_ODNU76JNA",
  "title": "Harga Daging Sapi Tembus Rp160 Ribu per Kg",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Harga daging sapi di pasar naik hingga Rp160.000 per kilogram, sehingga pemerintah menyiapkan langkah stabilisasi menggunakan dana APBN dan APBD.",
  "takeaway": "Kenaikan harga daging sapi menjadi indikator tekanan inflasi pangan yang berdampak langsung pada daya beli masyarakat.",
  "terbit": "2026-08-24T08:55:54+00:00"
 },
 {
  "id": "6WnRuyBPVcA",
  "title": "Kurs Rupiah dan Harga Emas Antam 24 Agustus 2026",
  "category": "Moneter",
  "program": "Kabar Siang",
  "summary": "Nilai tukar rupiah pada Senin, 24 Agustus 2026, berada di kisaran Rp17.680 hingga Rp17.703 per dolar AS. Harga emas batangan Antam naik Rp10.000 per gram pada hari yang sama.",
  "takeaway": "Pergerakan kurs dan harga emas harian penting bagi pembaca sebagai acuan cepat kondisi pasar keuangan domestik.",
  "terbit": "2026-08-24T07:35:07+00:00"
 },
 {
  "id": "K-HCBg9XDVk",
  "title": "Perpres Ojol Sangat Dinanti Driver, Apa Saja Isinya?",
  "category": "Ketenagakerjaan",
  "program": "Apa Kabar Indonesia Malam",
  "summary": "Pemerintah dan DPR RI memasuki tahap akhir finalisasi Peraturan Presiden tentang perlindungan pekerja transportasi online, mencakup pengemudi penumpang serta kurir barang dan makanan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut kepastian hukum dan kesejahteraan jutaan pekerja di sektor ekonomi gig yang terus berkembang di Indonesia.",
  "terbit": "2026-08-23T14:21:02+00:00"
 },
 {
  "id": "8MR2N8l3TyU",
  "title": "BPS: Backlog Rumah Turun Jadi 9,29 Juta Keluarga",
  "category": "Makroekonomi",
  "program": "Ulas Utas",
  "summary": "Badan Pusat Statistik mencatat backlog rumah tangga yang belum memiliki rumah di Indonesia menyusut menjadi 9,29 juta keluarga atau 12,39 persen dari total rumah tangga pada 2026.",
  "takeaway": "Data backlog perumahan ini penting sebagai indikator daya beli dan perkembangan sektor properti nasional.",
  "terbit": "2026-08-18T19:50:03+07:00"
 },
 {
  "id": "tv6fetTfC-g",
  "title": "Transformasi Pegadaian Jadi Pelopor Ekosistem Bullion Nasional",
  "category": "Perbankan",
  "program": "Inspirasi Pagi",
  "summary": "PT Pegadaian memperkuat posisinya sebagai bank emas pertama di Indonesia, yang resmi beroperasi sejak 26 Februari 2025, untuk mengembangkan ekosistem bullion nasional.",
  "takeaway": "Penting bagi pembaca ekonomi karena menunjukkan langkah BUMN memperluas layanan keuangan berbasis emas yang dapat memengaruhi industri perbankan dan investasi logam mulia di dalam negeri.",
  "terbit": "2026-08-18T17:59:20+07:00"
 },
 {
  "id": "0Nv4-W_RoVs",
  "title": "DPR dan Pemerintah Sampaikan Perpres Ojol",
  "category": "Ketenagakerjaan",
  "program": "tvOneNews",
  "summary": "DPR dan pemerintah menyampaikan perkembangan penyusunan Peraturan Presiden (Perpres) yang mengatur industri ojek online di Indonesia.",
  "takeaway": "Perpres ini penting diikuti karena akan menentukan aturan main bisnis transportasi berbasis aplikasi dan nasib kesejahteraan jutaan mitra pengemudi ojol.",
  "terbit": "2026-08-18T16:26:09+07:00"
 },
 {
  "id": "GAJ5Xb3VsXc",
  "title": "Update Kurs Rupiah, Harga Minyak Dunia, dan Emas Antam",
  "category": "Pasar Modal",
  "program": "Kabar Siang",
  "summary": "Harga emas batangan Antam naik Rp18.000 menjadi Rp2.695.000 per gram pada 18 Agustus 2026, melanjutkan tren kenaikan beberapa hari terakhir, seiring pergerakan kurs rupiah dan harga minyak dunia.",
  "takeaway": "Data harian kurs, harga minyak, dan emas ini jadi acuan penting bagi investor dan pelaku pasar dalam mengambil keputusan.",
  "terbit": "2026-08-18T13:38:01+07:00"
 },
 {
  "id": "_eLwJlitL-k",
  "title": "Menkop Ferry Juliantono: Pemerintah Pastikan Kemerdekaan Ekonomi",
  "category": "UMKM",
  "program": "Kabar Hari Ini",
  "summary": "Menteri Koperasi Ferry Juliantono menegaskan pemerintah berkomitmen mewujudkan kemerdekaan ekonomi dan sosial masyarakat melalui pemberdayaan koperasi dan UMKM.",
  "takeaway": "Pernyataan menteri terkait arah kebijakan pemberdayaan UMKM ini relevan bagi pembaca yang mengikuti agenda ekonomi kerakyatan pemerintah.",
  "terbit": "2026-08-18T00:04:21+07:00"
 },
 {
  "id": "oFs66ujNmY4",
  "title": "1.200 UMKM Ramaikan Pesta Rakyat HUT ke-81 RI",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Pesta Rakyat HUT ke-81 RI di kawasan Monas hingga Bundaran HI melibatkan lebih dari 1.700 UMKM yang memasarkan produknya kepada masyarakat.",
  "takeaway": "Skala keterlibatan UMKM dalam acara nasional ini menggambarkan peluang perluasan pasar bagi pelaku usaha kecil.",
  "terbit": "2026-08-17T23:21:05+07:00"
 },
 {
  "id": "71oMi3aMkTQ",
  "title": "Bank Jateng Gelar Gebyar Fest 81 Libatkan UMKM Perkuat Ekonomi Daerah",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Bank Jateng menggelar Gebyar Fest 81 di kantor cabang utama Semarang mulai 12 Agustus 2026, menghadirkan rangkaian kegiatan yang melibatkan pelaku UMKM untuk memperkuat ekosistem ekonomi daerah.",
  "takeaway": "Kegiatan ini relevan bagi pembaca ekonomi karena menggambarkan peran bank daerah dalam mendorong pertumbuhan UMKM dan ekosistem ekonomi lokal Jawa Tengah.",
  "terbit": "2026-08-16T19:35:13+07:00"
 },
 {
  "id": "9KfKSXn_gWU",
  "title": "Target Optimalisasi Energi Surya dan Elektrifikasi Mobilitas",
  "category": "Energi",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto mempercepat transisi energi hijau dengan menargetkan pembangunan Pembangkit Listrik Tenaga Surya berkapasitas besar sekaligus mendorong elektrifikasi kendaraan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan energi nasional yang berpotensi memengaruhi investasi di sektor energi terbarukan.",
  "terbit": "2026-08-16T16:12:57+07:00"
 },
 {
  "id": "z6ieuHPQJfI",
  "title": "KBPBI Kawal Pembahasan RUU Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Pagi",
  "summary": "Koalisi Besar Perjuangan Buruh Indonesia menyatakan akan mengawal penuh proses pembahasan Rancangan Undang-Undang Ketenagakerjaan.",
  "takeaway": "Pembahasan RUU ini menyangkut aturan ketenagakerjaan yang berdampak langsung pada pekerja dan pelaku usaha, sehingga relevan untuk dipantau.",
  "terbit": "2026-08-16T08:24:49+07:00"
 },
 {
  "id": "8CtcljS12aQ",
  "title": "Pemerintah Fokus RAPBN 2027 dan Program Lapangan Kerja",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Pemerintah mengarahkan kebijakan dan RAPBN 2027 pada delapan Program Kerja Prioritas Nasional, termasuk penciptaan lapangan kerja, untuk mendukung target pembangunan Presiden Prabowo Subianto.",
  "takeaway": "Relevan bagi pembaca ekonomi karena memuat arah kebijakan fiskal dan prioritas ketenagakerjaan yang berdampak pada dunia usaha dan pencari kerja.",
  "terbit": "2026-08-15T21:15:49+07:00"
 },
 {
  "id": "l5jJVLJgwXc",
  "title": "Pemerintah Kembangkan B50 sebagai Pilar Ketahanan Energi",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Indonesia resmi menerapkan mandatori bahan bakar B50, campuran 50 persen biodiesel sawit dan 50 persen solar konvensional, sejak Juli 2026 sebagai bagian dari strategi ketahanan energi.",
  "takeaway": "Kebijakan B50 berdampak pada industri sawit, sektor energi, dan biaya bahan bakar sehingga penting bagi pembaca ekonomi.",
  "terbit": "2026-08-15T21:13:21+07:00"
 },
 {
  "id": "Iywa2ayieDQ",
  "title": "Presiden AS Trump Perketat Sanksi Ekonomi ke Iran",
  "category": "Global",
  "program": "tvOneNews",
  "summary": "Pemerintahan Presiden AS Donald Trump mengalihkan tekanan terhadap Iran dari jalur militer ke ekonomi, dengan fokus pengetatan sanksi terhadap Teheran.",
  "takeaway": "Sanksi ekonomi AS terhadap Iran berpotensi memengaruhi harga energi global dan pasar komoditas yang relevan bagi pembaca ekonomi.",
  "terbit": "2026-08-15T21:00:01+07:00"
 },
 {
  "id": "Vt7k2-tJw6M",
  "title": "Presiden Prabowo Luncurkan Program PLTS 100 GWp",
  "category": "Energi",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto meluncurkan sekaligus melakukan groundbreaking Program Pembangkit Listrik Tenaga Surya berkapasitas 100 gigawatt peak di Monumen Operasi Lintas Laut Jawa Bali.",
  "takeaway": "Program PLTS berskala besar ini menandai langkah pemerintah memperluas energi terbarukan, hal yang relevan bagi arah investasi dan bauran energi nasional ke depan.",
  "terbit": "2026-07-10T13:05:34+00:00"
 },
 {
  "id": "B_xxGHkDml4",
  "title": "Jubir ESDM Beberkan Dampak Signifikan Program B50",
  "category": "Energi",
  "program": "AKIM",
  "summary": "Juru bicara Kementerian ESDM menjelaskan dampak signifikan implementasi bahan bakar B50 terhadap ketahanan energi nasional.",
  "takeaway": "Kebijakan biodiesel B50 berkaitan dengan konsumsi solar dan industri sawit, sehingga relevan bagi pembaca yang mengikuti isu energi."
 },
 {
  "id": "fp_VWfYRPCY",
  "title": "Pembangunan Ritel Modern di Desa Akan Diatur Pemerintah",
  "category": "UMKM",
  "program": "One On One",
  "summary": "Menteri Desa dan PDT menyebut pemerintah akan mengatur pembangunan ritel modern di desa agar tidak mematikan pelaku usaha lokal.",
  "takeaway": "Regulasi ritel modern di desa berkaitan langsung dengan perlindungan UMKM dan pemerataan ekonomi pedesaan."
 },
 {
  "id": "yVbMeL1AO18",
  "title": "Bakom RI: Pangan dan Energi Jadi Prioritas Anggaran Negara",
  "category": "Makroekonomi",
  "program": "AKIM",
  "summary": "Badan Komunikasi RI menyebut swasembada pangan dan kemandirian energi menjadi prioritas utama kebijakan anggaran negara.",
  "takeaway": "Prioritas anggaran untuk pangan dan energi berdampak pada arah fiskal dan ketahanan ekonomi nasional."
 },
 {
  "id": "ThWfzHaOKbI",
  "title": "Mendes PDT: Kopdes Dirancang untuk Hapus Sistem Rentenir",
  "category": "UMKM",
  "program": "One On One",
  "summary": "Menteri Desa dan PDT menjelaskan Koperasi Desa dirancang untuk menghapus praktik rentenir dan memperkuat ekonomi desa.",
  "takeaway": "Program koperasi desa relevan bagi pembaca yang mengikuti perkembangan inklusi keuangan dan ekonomi pedesaan."
 },
 {
  "id": "ZwVVN3eKVu4",
  "title": "Pertumbuhan dan Perkembangan Ekonomi Indonesia",
  "category": "Makroekonomi",
  "program": "AKAP",
  "summary": "Presiden Prabowo Subianto menetapkan Jakarta dan Bali sebagai lokasi Pusat Finansial Internasional Indonesia dalam pidato penyampaian RUU APBN 2027 dan Nota Keuangan.",
  "takeaway": "Penetapan ini penting diikuti karena menandai arah kebijakan pemerintah membangun pusat keuangan baru di Indonesia."
 },
 {
  "id": "CVkXQhS9jko",
  "title": "Presiden Prabowo Bentuk DDMF untuk Biayai Proyek Besar Tanpa Bebani APBN",
  "category": "BUMN",
  "program": "AKAP",
  "summary": "Presiden Prabowo Subianto menyiapkan Danantara Development Management Fund untuk mendukung proyek strategis jangka panjang, termasuk proyek mobil nasional, tanpa membebani APBN.",
  "takeaway": "Skema pembiayaan di luar APBN ini relevan bagi pembaca ekonomi karena menunjukkan strategi baru pendanaan proyek besar pemerintah."
 },
 {
  "id": "PUk0rF6uaw4",
  "title": "Jakarta-Bali Ditetapkan jadi Lokasi PFII untuk Tarik Investor",
  "category": "Makroekonomi",
  "program": "AKAP",
  "summary": "Presiden Prabowo Subianto menetapkan Jakarta dan Bali sebagai lokasi Pusat Finansial Internasional Indonesia, yang diharapkan menarik lebih banyak investor ke Indonesia.",
  "takeaway": "Penetapan lokasi PFII penting diikuti pelaku pasar karena berkaitan langsung dengan iklim investasi nasional."
 },
 {
  "id": "79Dl9TMyrDo",
  "title": "Pemerintah Buka Ekspor Beras ke Malaysia",
  "category": "Bisnis",
  "program": "Kabar Pagi",
  "summary": "Pemerintah membuka ekspor beras ke Malaysia setelah memastikan produksi dan stok nasional mencukupi. Tahap awal, 1.000 ton beras premium dikirim melalui Entikong, Kalimantan Barat.",
  "takeaway": "Langkah ini menandai posisi Indonesia sebagai eksportir beras, relevan bagi pelaku usaha pangan dan petani."
 },
 {
  "id": "dxUUYrCfsag",
  "title": "DPR Kebut Selesaikan RUU Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Pagi",
  "summary": "DPR mempercepat penyelesaian RUU Ketenagakerjaan sebagai tindak lanjut putusan Mahkamah Konstitusi Oktober 2024. Pimpinan DPR menyerap masukan serikat pekerja dan buruh sebelum pembahasan dilanjutkan.",
  "takeaway": "Regulasi ini akan menentukan hak dan perlindungan pekerja, penting diikuti dunia usaha dan tenaga kerja."
 },
 {
  "id": "kA68joHp-aw",
  "title": "Pertumbuhan Ekonomi RI Mulai Dirasakan Kalangan Bawah",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "Pertumbuhan ekonomi Indonesia dinilai mulai dirasakan masyarakat kalangan bawah. Wakil Ketua DPD RI menyoroti Gini Ratio yang turun dari sekitar 0,38 menjadi 0,36.",
  "takeaway": "Penurunan rasio gini menjadi indikator penting soal pemerataan hasil pertumbuhan ekonomi nasional."
 },
 {
  "id": "x6-IEngk1Ns",
  "title": "Kadin Indonesia Gelar Economic Diplomatic Breakfast",
  "category": "Bisnis",
  "program": "tvOneNews",
  "summary": "Kadin Indonesia menggelar acara rutin Economic Diplomatic Breakfast dengan mengundang sejumlah duta besar negara sahabat untuk membahas kerja sama ekonomi.",
  "takeaway": "Acara ini relevan sebagai cerminan upaya diplomasi ekonomi Indonesia dengan mitra dagang internasional."
 },
 {
  "id": "wz_hrMy_i3M",
  "title": "Kontroversi KDMP di Atas Gunung, Ini Jawaban Mendes PDT",
  "category": "UMKM",
  "program": "tvOneNews",
  "summary": "Menteri Desa dan Pembangunan Daerah Tertinggal menanggapi sorotan publik soal pendirian Koperasi Desa Merah Putih di lokasi pegunungan, di tengah upaya menjadikan desa penggerak ekonomi baru.",
  "takeaway": "Isu ini penting karena menyangkut efektivitas program koperasi desa sebagai instrumen pemerataan ekonomi."
 },
 {
  "id": "n8lP3w265f4",
  "title": "Prabowo: Pendapatan Negara Tumbuh 21,3 Persen",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto melaporkan pendapatan negara tumbuh 21,3 persen dalam pidato kenegaraan di Sidang Tahunan MPR 2026, sebagai bagian dari evaluasi kinerja 21 bulan pemerintahannya.",
  "takeaway": "Angka pertumbuhan pendapatan negara ini menjadi salah satu indikator kesehatan fiskal pemerintah."
 },
 {
  "id": "nDM01Q9XXKw",
  "title": "Mungkinkah Desa Jadi Kekuatan Ekonomi Baru?",
  "category": "UMKM",
  "program": "One On One",
  "summary": "Diskusi membahas potensi desa sebagai basis pertumbuhan ekonomi baru Indonesia, di luar perannya selama ini sebagai basis pembangunan.",
  "takeaway": "Topik ini relevan untuk melihat arah kebijakan pemerataan ekonomi berbasis desa."
 },
 {
  "id": "E7lcpHP1jK0",
  "title": "Desa Ekspor dan Wisata Jadi Program Unggulan",
  "category": "UMKM",
  "program": "One On One",
  "summary": "Program desa ekspor dan desa wisata disiapkan sebagai andalan untuk mendongkrak perekonomian desa dan memperkuat posisi desa dalam pertumbuhan ekonomi nasional.",
  "takeaway": "Program ini penting disimak sebagai upaya konkret mendorong desa berorientasi pasar dan devisa."
 },
 {
  "id": "4tdEwW0eeFU",
  "title": "Kopdes di Atas Gunung hingga Dekat Kuburan",
  "category": "UMKM",
  "program": "One On One",
  "summary": "Menteri Desa dan PDT menjelaskan sebaran lokasi Koperasi Desa Merah Putih yang dibangun di berbagai kondisi geografis, termasuk daerah terpencil.",
  "takeaway": "Sebaran lokasi koperasi ini menjadi indikator jangkauan program ekonomi desa ke wilayah sulit akses."
 },
 {
  "id": "vqSu32eKyh0",
  "title": "Isu Ritel Dilarang Dekat Kopdes, Mendes PDT Bantah",
  "category": "UMKM",
  "program": "One On One",
  "summary": "Menteri Desa dan PDT membantah isu yang menyebut toko ritel modern dilarang beroperasi dekat Koperasi Desa Merah Putih, dan menyebutnya sebagai informasi hasil rekayasa AI.",
  "takeaway": "Klarifikasi ini penting untuk meluruskan simpang siur kebijakan yang berdampak pada pelaku usaha ritel dan koperasi desa."
 },
 {
  "id": "X2iFftwFwqo",
  "title": "Mendes PDT: Kopdes Belum Sukses, Masyarakat Diminta Sabar",
  "category": "UMKM",
  "program": "One On One",
  "summary": "Menteri Desa dan Pembangunan Daerah Tertinggal mengakui program Koperasi Desa belum berjalan optimal dan meminta masyarakat bersabar menanti hasilnya.",
  "takeaway": "Program koperasi desa digadang jadi penggerak ekonomi baru di tingkat desa, sehingga perkembangannya relevan bagi pembaca yang mengikuti isu UMKM."
 },
 {
  "id": "fCoq00Isco8",
  "title": "Rincian Anggaran Program Prioritas Pemerintahan Prabowo",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Pemerintahan Presiden Prabowo Subianto mengalokasikan ratusan triliun rupiah dari APBN untuk menjalankan 11 program prioritas nasional.",
  "takeaway": "Rincian alokasi APBN ini membantu pembaca memahami arah kebijakan fiskal pemerintah dan sektor mana yang mendapat prioritas anggaran."
 },
 {
  "id": "zCfI3Y4QG_s",
  "title": "Pemerintah Siapkan Anggaran Rp4.097 Triliun untuk 2027",
  "category": "Makroekonomi",
  "program": "Apa Kabar Indonesia Malam",
  "summary": "Pemerintah menyiapkan delapan program prioritas untuk tahun 2027 dengan dukungan anggaran mencapai Rp4.097 triliun.",
  "takeaway": "Besaran anggaran ini menunjukkan skala kebijakan fiskal pemerintah yang berpotensi berdampak luas pada perekonomian nasional."
 },
 {
  "id": "RQYc7uSgUxE",
  "title": "Desa Sebagai Kekuatan Ekonomi Baru Indonesia",
  "category": "Makroekonomi",
  "program": "One on One",
  "summary": "Menteri Desa PDTT Yandri Susanto membahas potensi desa sebagai basis pembangunan sekaligus penggerak baru pertumbuhan ekonomi nasional.",
  "takeaway": "Relevan bagi pembaca yang mengikuti arah kebijakan pembangunan desa dan dampaknya terhadap ekonomi daerah."
 },
 {
  "id": "20AvmOBuplc",
  "title": "DPR: Program Prabowo Dirasakan Langsung Masyarakat",
  "category": "Makroekonomi",
  "program": "AKIM",
  "summary": "Anggota Komisi XI DPR RI menilai RAPBN 2027 yang difokuskan pada delapan Program Kerja Prioritas Nasional mulai memberi dampak nyata bagi masyarakat.",
  "takeaway": "Menunjukkan penilaian DPR atas arah belanja negara dalam RAPBN 2027 yang tengah dibahas pemerintah."
 },
 {
  "id": "olOxaJPvTCk",
  "title": "DPR dan LPS Tanggapi Rancangan APBN 2027",
  "category": "Perbankan",
  "program": "AKIM",
  "summary": "Anggota DPR RI dan Ketua Dewan Komisioner LPS memberikan tanggapan atas RAPBN 2027 yang difokuskan pada delapan Program Kerja Prioritas Nasional.",
  "takeaway": "Memberi gambaran pandangan legislatif dan otoritas penjamin simpanan terhadap arah anggaran negara tahun depan."
 },
 {
  "id": "2K3sUklWyCQ",
  "title": "Pemerintah Sampaikan RAPBN 2027 dan Nota Keuangan",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto memaparkan RAPBN 2027 yang difokuskan pada delapan Program Kerja Prioritas Nasional dalam Nota Keuangan pemerintah.",
  "takeaway": "Menjadi acuan utama bagi pembaca untuk memahami arah kebijakan fiskal pemerintah tahun depan."
 },
 {
  "id": "HP1xjM8ePGM",
  "title": "Ketua LPS: Target Pemerintah 2027 Cukup Realistis",
  "category": "Makroekonomi",
  "program": "AKIM",
  "summary": "Ketua Dewan Komisioner LPS menilai target pemerintah di 2027 realistis, mencakup proyeksi pertumbuhan ekonomi, penguatan hilirisasi, dan disiplin fiskal.",
  "takeaway": "Memberi perspektif otoritas keuangan atas kredibilitas target ekonomi pemerintah untuk tahun mendatang."
 },
 {
  "id": "vkl7oDWHgXs",
  "title": "RAPBN 2027 Difokuskan untuk Keluar dari Middle Income Trap",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto menyampaikan bahwa Rancangan APBN Tahun Anggaran 2027 akan difokuskan pada delapan program prioritas untuk mendorong Indonesia keluar dari jebakan pendapatan menengah.",
  "takeaway": "Arah RAPBN 2027 penting diikuti karena menentukan alokasi anggaran negara dan strategi pemerintah menghadapi risiko stagnasi pertumbuhan ekonomi."
 },
 {
  "id": "9k5StIe8Sd4",
  "title": "Investasi Jadi Kunci Pemerintah Kejar Pertumbuhan Ekonomi",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Pemerintah menempatkan peningkatan investasi sebagai salah satu kunci utama untuk mendorong pertumbuhan ekonomi dan memperkuat perekonomian nasional.",
  "takeaway": "Kebijakan investasi berdampak langsung pada iklim usaha dan proyeksi pertumbuhan ekonomi yang jadi perhatian pelaku pasar dan dunia usaha."
 },
 {
  "id": "TOmSIGJbUcQ",
  "title": "Jakarta dan Bali Ditetapkan Jadi Pusat Finansial Internasional",
  "category": "Pasar Modal",
  "program": "Kabar Khusus",
  "summary": "Presiden Prabowo Subianto menetapkan Jakarta dan Bali sebagai lokasi Pusat Finansial Internasional Indonesia untuk memperkuat posisi ekonomi nasional di kancah global.",
  "takeaway": "Pembentukan pusat finansial internasional berpotensi menarik arus modal asing dan relevan bagi pelaku industri keuangan serta investor."
 },
 {
  "id": "JTwtp-jOv9U",
  "title": "Prabowo: Lembaga Rating China Beri RI Peringkat AAA",
  "category": "Makroekonomi",
  "program": "Kabar Khusus",
  "summary": "Presiden Prabowo menyebut lembaga pemeringkat kredit asal China turut memberikan peringkat AAA untuk Indonesia, menyusul pengakuan serupa dari lembaga rating negara Barat.",
  "takeaway": "Peringkat kredit tertinggi dari lembaga internasional menjadi sinyal penting bagi kepercayaan investor terhadap perekonomian Indonesia."
 },
 {
  "id": "-8pBINsXmyA",
  "title": "Prabowo Imbau Masyarakat Jujur Isi Sensus Ekonomi 2026",
  "category": "Makroekonomi",
  "program": "Kabar Khusus",
  "summary": "Presiden Prabowo mengimbau masyarakat mengisi Sensus Ekonomi 2026 secara jujur karena data BPS yang akurat menjadi dasar penyusunan kebijakan ekonomi pemerintah.",
  "takeaway": "Kualitas data sensus menentukan ketepatan kebijakan ekonomi yang akan diambil pemerintah ke depan."
 },
 {
  "id": "eGrQGxD-R6E",
  "title": "Prabowo: BUMN Tak Boleh Jadi Milik Direksi atau Penguasa",
  "category": "BUMN",
  "program": "tvOneNews",
  "summary": "Pemerintah menemukan 1.074 BUMN, termasuk perusahaan anak hingga cicit, dan telah menutup 290 di antaranya sebagai bagian dari perampingan.",
  "takeaway": "Perampingan BUMN berdampak langsung pada efisiensi pengelolaan aset negara dan tata kelola perusahaan pelat merah."
 },
 {
  "id": "S2Ck7DJ9KvY",
  "title": "Prabowo: Ekonomi RI Tetap Kokoh di Tengah Perang Dagang",
  "category": "Global",
  "program": "Kabar Khusus",
  "summary": "Presiden Prabowo menyatakan ekonomi Indonesia tetap bertahan di tengah tekanan suku bunga global, pelemahan nilai tukar, dan ketegangan perdagangan dunia.",
  "takeaway": "Ketahanan ekonomi domestik penting dicermati investor di tengah gejolak geopolitik dan perang dagang global."
 },
 {
  "id": "PQlLZ5wopAM",
  "title": "Prabowo Sampaikan Pidato Nota Keuangan dan RAPBN 2027",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto menyampaikan pidato Nota Keuangan dan RAPBN 2027 dalam Sidang Tahunan MPR RI, memaparkan rancangan arah kebijakan fiskal pemerintah tahun depan.",
  "takeaway": "Penting diikuti karena RAPBN menjadi acuan utama arah belanja dan pendapatan negara setahun ke depan."
 },
 {
  "id": "wdyyrAktpi4",
  "title": "Waspada Risiko Inflasi Pangan Akibat El Nino",
  "category": "Makroekonomi",
  "program": "Kabar Khusus",
  "summary": "BPS mencatat inflasi tahunan kelompok makanan, minuman, dan tembakau melambat ke 2,97 persen pada pertengahan 2026, meski risiko tekanan akibat El Nino tetap diwaspadai.",
  "takeaway": "Relevan bagi pembaca yang mengikuti dinamika harga pangan dan dampaknya terhadap daya beli."
 },
 {
  "id": "EYdhQuOLsPY",
  "title": "Ekonom BNI Soroti Daya Beli Masyarakat",
  "category": "Makroekonomi",
  "program": "Kabar Khusus",
  "summary": "Ekonom BNI Leo Putera Rinaldy menilai pemerintah perlu menjaga momentum pertumbuhan ekonomi lewat penciptaan lapangan kerja untuk mendorong daya beli masyarakat.",
  "takeaway": "Memberi gambaran tantangan konsumsi rumah tangga di tengah pertumbuhan ekonomi nasional."
 },
 {
  "id": "VM9Xu-n_5MY",
  "title": "Ekonom BNI Nilai Fundamental Ekonomi RI Tetap Kuat",
  "category": "Makroekonomi",
  "program": "Kabar Khusus",
  "summary": "Ekonom BNI Leo Putera Rinaldy menyebut fundamental ekonomi Indonesia tetap resilien, dengan pertumbuhan semester I 2026 mencapai 5,45 persen ditopang konsumsi.",
  "takeaway": "Menunjukkan penilaian kalangan ekonom terhadap ketahanan ekonomi domestik di tengah ketidakpastian global."
 },
 {
  "id": "RsxZ5gIt2lM",
  "title": "Roda Ekonomi Bergairah, Pedagang Bendera Ramai Jelang HUT RI",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Menjelang HUT RI, penjualan bendera dan atribut merah putih ramai di Yogyakarta, mencerminkan geliat aktivitas ekonomi pedagang kecil menjelang perayaan.",
  "takeaway": "Menggambarkan dampak momentum tahunan terhadap perputaran ekonomi pelaku usaha kecil."
 },
 {
  "id": "ID8ki46wD5Q",
  "title": "Pemkab Mojokerto Jajaki Investasi dengan Kota Bayannur China",
  "category": "Global",
  "program": "tvOneNews",
  "summary": "Pemkab Mojokerto membuka peluang kerja sama investasi dengan Pemerintah Kota Bayannur, Mongolia Dalam, Tiongkok, sekaligus memperkenalkan potensi daerah.",
  "takeaway": "Relevan sebagai sinyal upaya pemerintah daerah menarik investasi dari luar negeri."
 },
 {
  "id": "QTkQpWIA4g4",
  "title": "Update Kurs Rupiah dan Kinerja Saham LQ45",
  "category": "Pasar Modal",
  "program": "Kabar Siang",
  "summary": "Kurs rupiah pada 14 Agustus 2026 pukul 11.30 WIB berada di level Rp17.840,9 per dolar AS, bergerak 0,03 persen menurut data Investing.com.",
  "takeaway": "Memberi pembaca informasi kurs dan pergerakan pasar saham terkini untuk memantau kondisi pasar harian."
 },
 {
  "id": "Yi68Bx3obXQ",
  "title": "DPR dan Buruh Bahas RUU Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Hari Ini",
  "summary": "Pimpinan DPR RI menerima perwakilan serikat buruh untuk membahas penyusunan RUU Ketenagakerjaan, termasuk sejumlah usulan yang diajukan buruh untuk masuk ke draf regulasi.",
  "takeaway": "Pembahasan RUU ini layak disimak karena berpotensi mengubah aturan ketenagakerjaan yang berdampak pada pekerja maupun dunia usaha."
 },
 {
  "id": "QpHHORrp9E8",
  "title": "Dunia Hadapi Ancaman Suplai Minyak",
  "category": "Energi",
  "program": "Kabar Hari Ini",
  "summary": "Wakil Menteri Luar Negeri RI memaparkan strategi Indonesia menghadapi dinamika geopolitik global yang berpotensi mengganggu pasokan minyak dunia.",
  "takeaway": "Gangguan suplai minyak global berpotensi mendorong kenaikan harga energi dan biaya produksi di dalam negeri."
 },
 {
  "id": "bydSlkGAIWo",
  "title": "BPS Rilis Statistik Perumahan 2026",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Badan Pusat Statistik bersama Kementerian PKP merilis Statistik Perumahan 2026 sebagai basis data untuk memantau kondisi perumahan nasional.",
  "takeaway": "Data ini menjadi rujukan pelaku bisnis properti dan pembuat kebijakan dalam memetakan kebutuhan perumahan masyarakat."
 },
 {
  "id": "lH4tYlMayQk",
  "title": "Peresmian Ekosistem Motor Listrik Nasional Molinas",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Presiden Prabowo Subianto meresmikan Ekosistem Motor Listrik Nasional (Molinas) sekaligus menandatangani plakat produksi 20.000 unit pertama dari ALVA di Cikarang, Jawa Barat.",
  "takeaway": "Peresmian ini menandai langkah pengembangan industri kendaraan listrik dalam negeri yang berpotensi mendorong investasi manufaktur nasional."
 },
 {
  "id": "HfLm-4ZFk_w",
  "title": "Peneliti Ungkap Pertumbuhan Toko Kelontong Melambat",
  "category": "UMKM",
  "program": "IBF",
  "summary": "Peneliti menyoroti pertumbuhan toko kelontong yang relatif lambat di tengah ketatnya persaingan dengan minimarket dan toko online yang gencar menawarkan promosi serta diskon.",
  "takeaway": "Isu ini penting bagi pembaca karena menggambarkan tekanan persaingan yang dihadapi pelaku usaha ritel tradisional di tengah ekspansi belanja online."
 },
 {
  "id": "ZSYqTTdPyoI",
  "title": "DPR Bahas RUU Ketenagakerjaan Bersama Buruh",
  "category": "Ketenagakerjaan",
  "program": "Kabar Petang",
  "summary": "Pimpinan DPR RI menerima perwakilan serikat buruh untuk membahas penyusunan RUU Ketenagakerjaan, termasuk sejumlah usulan buruh yang berpotensi masuk materi undang-undang baru.",
  "takeaway": "Pembahasan RUU ini patut disimak pelaku usaha dan pekerja karena berpotensi mengubah aturan hubungan industrial ke depan."
 },
 {
  "id": "e1BGUBEWjO0",
  "title": "Rupiah Melemah Saat Harga Minyak Dunia Bergerak",
  "category": "Moneter",
  "program": "Kabar Petang",
  "summary": "Nilai tukar rupiah terhadap dolar AS melemah 8 poin atau 0,04 persen pada pembukaan perdagangan Rabu, menjadi Rp17.869 per dolar AS.",
  "takeaway": "Pergerakan kurs rupiah dan harga minyak dunia menjadi acuan penting bagi pelaku pasar dalam menyusun strategi bisnis harian."
 },
 {
  "id": "xcQOeYp9ndA",
  "title": "Prabowo Resmikan Ekosistem Motor Listrik Nasional",
  "category": "Industri",
  "program": "Kabar Petang",
  "summary": "Presiden Prabowo Subianto meresmikan ekosistem motor listrik nasional produksi PT Ilectra Motor Group (ALVA) di Cikarang, dengan 20 ribu unit motor listrik telah diproduksi.",
  "takeaway": "Peresmian ini menandai perkembangan industri kendaraan listrik dalam negeri yang berdampak pada rantai pasok dan investasi domestik."
 },
 {
  "id": "aXLA5H-ddHs",
  "title": "Perwakilan Buruh Temui Pimpinan DPR Bahas RUU Ketenagakerjaan",
  "category": "Ketenagakerjaan",
  "program": "Kabar Merah Putih",
  "summary": "Perwakilan serikat pekerja dan buruh bertemu pimpinan DPR RI untuk membahas penyusunan Rancangan Undang-Undang Ketenagakerjaan.",
  "takeaway": "Pembahasan RUU ini penting diikuti karena berpotensi mengubah aturan hubungan kerja yang berdampak bagi pekerja dan dunia usaha."
 },
 {
  "id": "IyhEusFfZ7E",
  "title": "Menkeu Purbaya Buka Suara soal Utang Pemerintah Tembus Rp10.000 T",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Menteri Keuangan Purbaya menanggapi sorotan publik atas utang pemerintah yang tembus Rp10.000 triliun hingga akhir semester I 2026, mengacu pada data Direktorat Jenderal Pengelolaan Pembiayaan.",
  "takeaway": "Angka utang pemerintah menjadi indikator penting bagi pembaca untuk menilai kesehatan fiskal dan kapasitas anggaran negara ke depan."
 },
 {
  "id": "KGPOrCttArc",
  "title": "Prabowo Luncurkan Ekosistem Motor Listrik Nasional ALVA",
  "category": "Industri",
  "program": "AKIS tvOne",
  "summary": "Presiden Prabowo meresmikan ekosistem motor listrik nasional produksi PT Ilectra Motor Group di Cikarang, dengan realisasi produksi sekitar 20 ribu unit.",
  "takeaway": "Peluncuran ini menandai perkembangan industri kendaraan listrik dalam negeri yang relevan bagi peta persaingan otomotif nasional."
 },
 {
  "id": "GqON7qC3_Dw",
  "title": "Calon Gubernur BI Mulai Diproses DPR Pekan Depan",
  "category": "Moneter",
  "program": "Kabar Merah Putih",
  "summary": "DPR akan mulai memproses calon Gubernur Bank Indonesia pekan depan sebagai tahapan menuju penetapan pimpinan bank sentral yang baru.",
  "takeaway": "Sosok Gubernur BI berikutnya akan turut menentukan arah kebijakan moneter, sehingga proses seleksinya penting dicermati pelaku pasar."
 },
 {
  "id": "2YRniOy2Rpc",
  "title": "Presiden Prabowo Luncurkan Motor Listrik Nasional",
  "category": "Industri",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto secara resmi meluncurkan program motor listrik nasional sebagai bagian dari pengembangan industri kendaraan listrik dalam negeri.",
  "takeaway": "Peluncuran ini menjadi sinyal dukungan pemerintah terhadap pengembangan industri kendaraan listrik nasional."
 },
 {
  "id": "EiLfnsqmr1o",
  "title": "Warung, Minimarket, dan Toko Online Bersaing",
  "category": "UMKM",
  "program": "IBF",
  "summary": "Persaingan usaha antara warung, minimarket, dan toko online kian ramai diperbincangkan, terutama soal siapa yang paling diuntungkan dari pergeseran pola belanja masyarakat.",
  "takeaway": "Menyoroti dampak pergeseran belanja daring terhadap pelaku usaha kecil seperti warung dan toko kelontong."
 },
 {
  "id": "4jr__0ELzCc",
  "title": "Kejagung Ungkap Kasus Korupsi Transfer Pricing CPO",
  "category": "Industri",
  "program": "Kabar Hari Ini",
  "summary": "Kejaksaan Agung mengusut dugaan korupsi perpajakan dan manipulasi harga ekspor minyak sawit mentah yang diduga melibatkan sekitar 10 perusahaan sawit.",
  "takeaway": "Kasus ini menyoroti praktik transfer pricing di industri sawit yang berpotensi merugikan penerimaan negara dari sektor ekspor."
 },
 {
  "id": "wC5PTtzRTaA",
  "title": "Bahlil dan Purbaya Bahas Pembatasan BBM Subsidi Pertalite",
  "category": "Energi",
  "program": "Kabar Hari Ini",
  "summary": "Menteri ESDM Bahlil Lahadalia dan Menteri Keuangan Purbaya Yudhi Sadewa membahas rencana pembatasan pembelian BBM bersubsidi jenis Pertalite.",
  "takeaway": "Kebijakan pembatasan subsidi BBM ini berpotensi berdampak langsung pada anggaran negara dan daya beli masyarakat."
 },
 {
  "id": "nBoIvPni-mw",
  "title": "KPPU Beri Rekomendasi Agar Persaingan Usaha Sehat",
  "category": "Bisnis",
  "program": "IBF tvOne",
  "summary": "KPPU menyampaikan sejumlah rekomendasi agar persaingan usaha antara toko kelontong, minimarket, dan platform belanja online di Indonesia berjalan lebih sehat.",
  "takeaway": "Relevan bagi pembaca karena menyangkut kebijakan persaingan usaha yang berdampak pada pelaku ritel kecil dan menengah."
 },
 {
  "id": "xzZbJD-0U0g",
  "title": "Roy: UMKM Bukan Sekadar Mitra Bisnis",
  "category": "UMKM",
  "program": "IBF tvOne",
  "summary": "Dalam diskusi soal persaingan usaha ritel, Roy menekankan bahwa pelaku UMKM semestinya diperlakukan lebih dari sekadar mitra oleh peritel besar dan platform online.",
  "takeaway": "Menyoroti posisi tawar UMKM di tengah ekspansi minimarket dan e-commerce."
 },
 {
  "id": "X5DpqJrUYzg",
  "title": "KPPU: Ada Ketidakseimbangan Persaingan di Ritel",
  "category": "Bisnis",
  "program": "IBF tvOne",
  "summary": "KPPU menyoroti ketidakseimbangan persaingan antara toko kelontong, minimarket, dan toko online yang dinilai dapat merugikan pelaku usaha kecil.",
  "takeaway": "Menunjukkan sikap regulator terhadap dinamika persaingan usaha ritel yang makin dipengaruhi platform digital."
 },
 {
  "id": "I6cz5lF8atY",
  "title": "Peneliti: 14 Juta UMKM Eceran, Pertumbuhan Lambat",
  "category": "UMKM",
  "program": "IBF tvOne",
  "summary": "Seorang peneliti mengungkapkan bahwa dari 14 juta UMKM eceran di Indonesia, pertumbuhan sektor ini masih berjalan sangat lambat di tengah persaingan dengan ritel modern dan online.",
  "takeaway": "Data ini penting untuk memahami tantangan usaha kecil menghadapi disrupsi ritel modern."
 },
 {
  "id": "3vzu4YBimyE",
  "title": "Persaingan Warung, Minimarket, dan Toko Online",
  "category": "Bisnis",
  "program": "Indonesia Business Forum",
  "summary": "Diskusi mengupas persaingan usaha antara warung kelontong, minimarket, dan toko online yang kian ketat seiring maraknya promosi dan diskon belanja daring.",
  "takeaway": "Menarik bagi pembaca yang mengikuti pergeseran pola belanja masyarakat dan dampaknya terhadap pelaku usaha ritel kecil di Indonesia."
 },
 {
  "id": "wZTIOV7wn2I",
  "title": "Bahlil Jelaskan Rencana Pembatasan Pembelian Pertalite",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Menteri ESDM Bahlil Lahadalia memaparkan rencana pembatasan pembelian BBM jenis Pertalite, termasuk kriteria kendaraan yang akan terkena aturan tersebut.",
  "takeaway": "Kebijakan pembatasan BBM bersubsidi berpengaruh langsung pada biaya transportasi dan anggaran subsidi energi, sehingga relevan dipantau pembaca ekonomi."
 },
 {
  "id": "VAPaXWE1pLM",
  "title": "VKTR Serahkan Dua Bus Listrik ke Universitas Negeri Yogyakarta",
  "category": "Industri",
  "program": "Kabar Hari Ini",
  "summary": "PT VKTR Teknologi Mobilitas Tbk menyerahkan dua unit bus listrik sepanjang 8 meter kepada Universitas Negeri Yogyakarta untuk mendukung operasional kampus yang lebih rendah emisi.",
  "takeaway": "Langkah ini mencerminkan geliat industri kendaraan listrik dalam negeri sebagai bagian dari upaya transisi energi bersih di sektor transportasi."
 },
 {
  "id": "-ivXEzjEsVM",
  "title": "Gerobak Nyai, Modal Usaha untuk Warga Tanpa Pekerjaan",
  "category": "UMKM",
  "program": "Metropolitan",
  "summary": "Program Gerobak Nyai memberi kesempatan bagi warga tanpa pekerjaan untuk mulai berdagang sebagai jalan membangun ekonomi kerakyatan dari skala kecil.",
  "takeaway": "Relevan bagi pembaca yang mengikuti perkembangan pemberdayaan UMKM dan program bantuan modal usaha di tingkat akar rumput."
 },
 {
  "id": "Olhcihpm220",
  "title": "Menkeu Purbaya Optimis Pertumbuhan Ekonomi Bisa Capai 6 Persen",
  "program": "Kabar Merah Putih",
  "category": "Makroekonomi",
  "summary": "Menteri Keuangan Purbaya memaparkan dasar optimismenya bahwa pertumbuhan ekonomi Indonesia bisa menembus 6 persen. Ia menyoroti ruang belanja pemerintah, penguatan konsumsi domestik, dan efek program prioritas terhadap sektor riil.",
  "takeaway": "Target 6 persen berada di atas rata-rata pertumbuhan lima tahun terakhir, sehingga pencapaiannya bergantung pada realisasi belanja dan pemulihan daya beli."
 },
 {
  "id": "lG5dhNFKi3g",
  "title": "Pengamat Ekonomi: Harga Emas Bakal Terus Meroket?",
  "program": "Indonesia Business Forum",
  "category": "Pasar Modal",
  "summary": "Diskusi panel membahas arah harga emas yang terus menguat sepanjang tahun. Narasumber mengulas faktor pendorongnya, mulai dari ketidakpastian geopolitik, arah suku bunga bank sentral, hingga perilaku bank sentral dunia yang menambah cadangan emas.",
  "takeaway": "Untuk investor ritel, emas diposisikan sebagai lindung nilai jangka panjang, bukan instrumen mengejar keuntungan jangka pendek."
 },
 {
  "id": "m1q86JjJ4Kg",
  "title": "Purbaya Ungkap APBN di Tengah Labilnya Ekonomi Global",
  "program": "tvOneNews",
  "category": "Moneter",
  "summary": "Menteri Keuangan memaparkan kondisi Anggaran Pendapatan dan Belanja Negara di tengah ketidakpastian ekonomi global. Pembahasan mencakup penerimaan pajak, realisasi belanja, dan ruang fiskal yang tersisa.",
  "takeaway": "Ruang fiskal yang sempit membatasi kemampuan pemerintah merespons guncangan eksternal lewat stimulus tambahan."
 },
 {
  "id": "_ZV-tannxT8",
  "title": "Pengamat Bahas Dampak Kebijakan Tarif AS terhadap Ekonomi Dunia",
  "program": "tvOneNews",
  "category": "Global",
  "summary": "Pengamat membedah dampak kebijakan tarif Amerika Serikat terhadap perdagangan global dan posisi negara berkembang. Bahasan menyentuh risiko perang dagang jilid baru serta efeknya pada rantai pasok yang melibatkan pabrik di Asia Tenggara.",
  "takeaway": "Bagi Indonesia, eskalasi tarif berdampak dua arah: menekan permintaan ekspor, tetapi juga membuka celah relokasi pabrik dari negara yang terkena tarif tinggi."
 },
 {
  "id": "I5oR7b-C4OE",
  "title": "Menteri Purbaya Blak-Blakan Ungkap Kondisi Ekonomi",
  "program": "tvOneNews",
  "category": "Makroekonomi",
  "summary": "Menteri Keuangan berbicara terbuka soal kondisi perekonomian yang disebutnya tidak sepenuhnya baik-baik saja. Ia menyinggung tekanan daya beli, penerimaan negara, serta tantangan yang dihadapi sektor usaha.",
  "takeaway": "Pengakuan terbuka pejabat fiskal soal tekanan ekonomi biasanya menjadi sinyal awal penyesuaian asumsi anggaran."
 },
 {
  "id": "PqfmvSC1rNw",
  "title": "Dampak Positif Program MBG bagi Ekonomi Sektor Pangan",
  "program": "tvOneNews",
  "category": "Bisnis",
  "summary": "Tayangan ini menyoroti bagaimana program Makan Bergizi Gratis menggerakkan rantai pasok pangan di daerah, mulai dari petani, pemasok bahan baku, hingga penyedia jasa katering lokal.",
  "takeaway": "Program berskala nasional seperti MBG menciptakan permintaan tetap bagi produsen pangan lokal, meski keberlanjutannya bergantung pada kelancaran pembayaran."
 },
 {
  "id": "rt6rcaFjEP4",
  "title": "Kepala BGN Ungkap Peran MBG dalam Serap Jutaan Pekerja",
  "program": "tvOneNews",
  "category": "Ketenagakerjaan",
  "summary": "Kepala Badan Gizi Nasional menjelaskan skala penyerapan tenaga kerja dari program Makan Bergizi Gratis, mencakup juru masak, pengantar, hingga pengelola dapur di berbagai daerah.",
  "takeaway": "Penyerapan tenaga kerja jadi salah satu argumen utama mempertahankan program, di samping tujuan awalnya soal perbaikan gizi."
 },
 {
  "id": "OLM-fMgDcOw",
  "title": "SBY Serukan Kolaborasi untuk Wujudkan Ekonomi Baru",
  "program": "Kabar Pagi",
  "category": "Makroekonomi",
  "summary": "Presiden ke-6 RI Susilo Bambang Yudhoyono menyerukan kolaborasi lintas pihak untuk membangun struktur ekonomi baru. Pesannya menyentuh pentingnya kesinambungan kebijakan antarperiode pemerintahan.",
  "takeaway": "Kesinambungan kebijakan ekonomi lintas pemerintahan kerap disebut investor sebagai faktor yang menentukan iklim investasi jangka panjang."
 },
 {
  "id": "MPBASi93Yhk",
  "title": "Cara Menkeu Purbaya Kembalikan Ekonomi dari Keterpurukan",
  "program": "AKIP",
  "category": "Moneter",
  "summary": "Wawancara mendalam bersama Menteri Keuangan soal strategi memulihkan perekonomian. Pembahasan mencakup prioritas belanja, pengelolaan utang, dan koordinasi dengan otoritas moneter.",
  "takeaway": "Koordinasi fiskal dan moneter menjadi penentu utama efektivitas pemulihan, terutama saat ruang penurunan suku bunga terbatas."
 },
 {
  "id": "uO1l-PZpQaE",
  "title": "Kriminolog Sebut Tekanan Ekonomi Jadi Pemicu Aksi Kriminal",
  "program": "tvOneNews",
  "category": "Makroekonomi",
  "summary": "Kriminolog membahas keterkaitan antara tekanan ekonomi rumah tangga dan meningkatnya angka kejahatan. Bahasan menyoroti kelompok yang paling rentan ketika lapangan kerja menyusut.",
  "takeaway": "Data pengangguran dan PHK kerap dipakai sebagai indikator awal untuk memperkirakan tekanan sosial di kota besar."
 },
 {
  "id": "qZQ_z_p4QOM",
  "title": "Gubernur Kepri Paparkan Penguatan Sistem Ekonomi Daerah",
  "program": "tvOneNews",
  "category": "Makroekonomi",
  "summary": "Pemerintah Provinsi Kepulauan Riau memaparkan inisiatif penguatan sistem ekonomi daerah, memanfaatkan posisi geografis wilayah yang berbatasan langsung dengan Singapura dan Malaysia.",
  "takeaway": "Daerah perbatasan punya keunggulan lokasi untuk perdagangan lintas negara, tetapi butuh infrastruktur logistik yang memadai untuk memanfaatkannya."
 }
];
