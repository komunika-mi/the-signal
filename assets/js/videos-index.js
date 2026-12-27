// Indeks ramping untuk video.html: halaman pertama saja. Diturunkan dari
// videos.js oleh bake-root.mjs - jangan diedit manual, dan JANGAN memuat
// videos.js dari halaman mana pun: arsipnya tidak dipangkas lagi sehingga
// ukurannya tumbuh terus.
var VIDEOS = [
 {
  "id": "jN7db4NUkLY",
  "title": "Uang Rakyat dalam Sorotan Parlemen Sepanjang 2026",
  "category": "Makroekonomi",
  "program": "AKAP",
  "summary": "Rangkuman akhir tahun tentang pengawasan DPR RI terhadap pelaksanaan APBN 2026 berdasarkan UU Nomor 17 Tahun 2025, termasuk pembahasan fungsi anggaran dan penggunaan uang negara sepanjang tahun.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut akuntabilitas pelaksanaan APBN yang berdampak pada kebijakan fiskal dan alokasi anggaran negara."
 },
 {
  "id": "YIB1LzmNt1k",
  "title": "388 Ribu Tiket Kereta Terjual di KAI Daop 6 Yogyakarta",
  "category": "BUMN",
  "program": "AKIM",
  "summary": "Penjualan tiket kereta api di wilayah KAI Daop 6 Yogyakarta menembus 388 ribu tiket menjelang libur Natal dan Tahun Baru, menunjukkan tingginya minat masyarakat menggunakan transportasi kereta.",
  "takeaway": "Angka penjualan tiket ini jadi indikator permintaan jasa transportasi BUMN dan geliat konsumsi masyarakat pada musim libur akhir tahun."
 },
 {
  "id": "5Vg9lQEpOVU",
  "title": "UMKM Raup Berkah dari Konser BTS di GBK",
  "category": "UMKM",
  "program": "Breaking News",
  "summary": "Pelaku usaha mikro, kecil, dan menengah menjajakan produk dan jasa di sekitar kawasan GBK, Jakarta, bertepatan dengan hari pertama konser BTS World Tour Arirang pada Sabtu, 26 Desember 2026.",
  "takeaway": "Relevan karena memperlihatkan efek berganda ekonomi dari event hiburan berskala besar terhadap pelaku usaha kecil di sekitar lokasi acara."
 },
 {
  "id": "e7qx0kY5TAA",
  "title": "Bahlil Pastikan Harga BBM, LPG, dan Listrik Tak Naik Saat Nataru",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Menteri ESDM Bahlil Lahadalia memastikan tidak ada kenaikan harga BBM, terutama BBM bersubsidi, LPG, dan tarif listrik di Indonesia hingga 31 Desember 2026 selama periode libur Nataru.",
  "takeaway": "Kepastian harga energi selama masa libur Nataru relevan bagi pembaca karena menyangkut daya beli masyarakat dan biaya operasional yang langsung terasa di sektor rumah tangga maupun industri."
 },
 {
  "id": "5EcQWFsoWKQ",
  "title": "Kementerian ESDM Pastikan Stok BBM Nasional Aman Jelang Nataru",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Kementerian ESDM memastikan pasokan BBM nasional dalam kondisi aman selama libur Natal 2026 dan Tahun Baru 2027, dengan satuan tugas yang disiagakan selama 24 jam di berbagai daerah.",
  "takeaway": "Kepastian pasokan energi saat musim liburan relevan bagi konsumen dan pelaku usaha yang bergantung pada kelancaran distribusi BBM."
 },
 {
  "id": "weqZqT3s3G8",
  "title": "Presiden Prabowo Gelar Ratas Tertutup Bahas Ekonomi",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "Presiden Prabowo Subianto menggelar rapat terbatas secara tertutup di kediamannya, Padepokan Garuda Yaksa, Hambalang, Bogor, pada Kamis sore hingga malam untuk membahas kondisi perekonomian.",
  "takeaway": "Rapat ini layak disimak karena menyangkut arah kebijakan ekonomi pemerintah menjelang pergantian tahun."
 },
 {
  "id": "sXpsJWrHhSg",
  "title": "Wapres Dorong Industri Pengolahan Sagu Modern di Papua",
  "category": "Industri",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Presiden Andi Amran Sulaiman mendorong pengembangan industri pengolahan sagu modern di Papua, dengan studi kelayakan awal ditargetkan rampung dalam waktu dekat.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut upaya hilirisasi komoditas lokal yang bisa membuka lapangan kerja dan menggerakkan ekonomi daerah Papua."
 },
 {
  "id": "Ch2fh9962q0",
  "title": "Wapres Diskusi Pemulihan Ekonomi Papua dengan 20 Ekonom",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "Wakil Presiden Andi Amran Sulaiman bertemu 20 ekonom di Jakarta untuk menghimpun masukan percepatan pembangunan dan pemulihan ekonomi Papua.",
  "takeaway": "Pertemuan ini penting bagi pembaca ekonomi karena memberi gambaran arah kebijakan pemerintah dalam mempercepat pembangunan ekonomi Papua."
 },
 {
  "id": "0dN_O9XqVIw",
  "title": "Akad Massal 71.000 Rumah Subsidi Senilai Rp1 Triliun",
  "category": "Perbankan",
  "program": "Kabar Pagi",
  "summary": "Presiden Prabowo Subianto meresmikan akad massal 71.000 unit KPR rumah subsidi dan KUR perumahan senilai Rp1 triliun di Indonesia.",
  "takeaway": "Skala pembiayaan KPR subsidi dan KUR ini relevan bagi pembaca ekonomi karena mencerminkan dampaknya terhadap sektor perbankan dan properti."
 },
 {
  "id": "JDAZ2oAiaUw",
  "title": "Komisi XI DPR dan AFPI Beda Pandangan soal Pinjol dan Pindar",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Komisi XI DPR dan Asosiasi Fintech Pendanaan Bersama Indonesia (AFPI) berbeda pandangan soal risiko pinjaman online dan pinjaman daring yang kerap menjerat masyarakat yang butuh dana cepat.",
  "takeaway": "Perdebatan ini penting bagi pembaca karena menyangkut arah pengawasan industri pinjaman daring yang makin banyak digunakan masyarakat."
 },
 {
  "id": "1AOgHt33HaU",
  "title": "Komisi XI DPR: Pindar Jangan Hanya Tawarkan Utang",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Komisi XI DPR menegaskan penyelenggara pinjaman daring semestinya memperbanyak akses pembiayaan produktif, bukan sekadar menawarkan utang konsumtif kepada masyarakat.",
  "takeaway": "Kritik ini relevan karena menyoroti arah kebijakan pengawasan industri pinjol yang berdampak pada akses keuangan masyarakat."
 },
 {
  "id": "eJoHGt9-Ilk",
  "title": "Simalakama Pinjol, Solusi Cepat yang Bisa Menjerat",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Industri pinjaman online dipandang sebagai solusi cepat bagi masalah keuangan, namun kemudahan pencairan dananya menyimpan risiko yang bisa menjerat peminjam.",
  "takeaway": "Topik ini penting karena menggambarkan dilema antara akses pembiayaan cepat dan risiko utang yang membebani konsumen."
 },
 {
  "id": "D0RVauVlEnI",
  "title": "Wakil Ketua Komisi XI DPR Kritik Model Bisnis Pinjol",
  "category": "Perbankan",
  "program": "tvOneNews",
  "summary": "Wakil Ketua Komisi XI DPR RI mengkritik model bisnis pinjaman online yang dinilai lebih menonjolkan kemudahan utang ketimbang perlindungan bagi peminjam.",
  "takeaway": "Kritik dari DPR ini signifikan karena berpotensi mendorong perubahan regulasi terhadap industri pinjaman daring."
 },
 {
  "id": "koDxSKcbTMU",
  "title": "AFPI: Momentum untuk Berbenah di Tengah Sorotan Pinjol",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Asosiasi Fintech Pendanaan Bersama Indonesia (AFPI) menyatakan sorotan terhadap pinjaman online menjadi momentum bagi industri untuk berbenah.",
  "takeaway": "Pernyataan AFPI penting dipantau karena menunjukkan respons pelaku industri terhadap tekanan pengawasan pinjol."
 },
 {
  "id": "RIZQSXk_D9Y",
  "title": "Ekonom: Pemerintah Harus Siapkan Alternatif Pinjaman",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Ekonom menilai pemerintah perlu menyiapkan alternatif pinjaman yang lebih aman agar masyarakat tidak terus bergantung pada pinjaman online yang berisiko tinggi.",
  "takeaway": "Penting bagi pembaca untuk memahami usulan kebijakan pembiayaan alternatif di tengah maraknya jerat pinjaman online."
 },
 {
  "id": "Uyy-Efamr3I",
  "title": "Komisi XI: Industrinya Gendut, Masyarakatnya Makin Kurus",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Anggota Komisi XI DPR menyoroti industri pinjaman online yang dinilai terus meraup untung besar, sementara kondisi keuangan masyarakat justru makin tertekan.",
  "takeaway": "Relevan sebagai sorotan DPR terhadap ketimpangan keuntungan industri fintech lending dan beban yang ditanggung konsumen."
 },
 {
  "id": "lbYSDPkO5G0",
  "title": "Literasi Keuangan Jadi Kunci Cegah Jerat Pinjol Ilegal",
  "category": "Perbankan",
  "program": "IBF",
  "summary": "Peningkatan literasi keuangan disebut jadi kunci agar masyarakat tidak terjebak pinjaman online ilegal, dengan Presiden Prabowo Subianto disebut memberi perhatian khusus pada isu ini.",
  "takeaway": "Edukasi literasi keuangan relevan karena menjadi salah satu solusi struktural untuk menekan korban pinjaman online ilegal."
 },
 {
  "id": "zIqwPiuDLd8",
  "title": "Simalakama Pinjaman Online, Solusi Cepat atau Jerat Utang?",
  "category": "Perbankan",
  "program": "Indonesia Business Forum",
  "summary": "Pinjaman online kerap jadi pilihan saat kebutuhan keuangan mendesak, namun di balik kemudahan pencairan dana, ada risiko jerat utang bagi peminjam.",
  "takeaway": "Relevan bagi pembaca karena menyangkut literasi keuangan dan risiko utang di tengah pesatnya pertumbuhan layanan pinjaman digital di Indonesia."
 },
 {
  "id": "gbGikn4KwKs",
  "title": "Wapres Andi Amran Terima 20 Ekonom Bahas Papua",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Wakil Presiden Andi Amran Sulaiman mengumpulkan sekitar 20 ekonom untuk membahas percepatan pembangunan Papua sekaligus mencari solusi atas investasi yang selama ini belum terealisasi.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut arah kebijakan investasi dan percepatan pembangunan di salah satu wilayah prioritas pemerintah."
 },
 {
  "id": "hSedKX5e9o0",
  "title": "Pemerintah Genjot Realisasi KPR Rumah Subsidi",
  "category": "Perbankan",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto menghadiri akad massal 71.000 unit KPR rumah subsidi skema FLPP di Perumahan Graha Pesona Lawang, Kabupaten Malang, Jawa Timur.",
  "takeaway": "Program KPR subsidi dalam skala besar ini berkaitan langsung dengan sektor pembiayaan perumahan dan daya beli masyarakat berpenghasilan rendah."
 },
 {
  "id": "nTlyFpCG0l8",
  "title": "Pemerintah Berikan Akses Kemudahan Pembiayaan Rumah",
  "category": "Perbankan",
  "program": "Kabar Merah Putih",
  "summary": "Presiden Prabowo Subianto menghadiri akad massal 71.000 unit KPR rumah subsidi skema FLPP di Perumahan Graha Pesona Lawang, Kabupaten Malang, Jawa Timur, Rabu (23/12/2026).",
  "takeaway": "Perluasan akses pembiayaan FLPP relevan bagi pembaca ekonomi karena menyangkut likuiditas perbankan dan pergerakan sektor properti."
 },
 {
  "id": "RCnY6DK120Q",
  "title": "MPR: Kenaikan BBM Berpotensi Picu Gejolak",
  "category": "Energi",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Ketua MPR Eddy Soeparno meminta pemerintah berhati hati mengevaluasi kebijakan harga BBM subsidi untuk 2027, dengan potensi kenaikan sekitar Rp1.000 per liter.",
  "takeaway": "Rencana penyesuaian harga BBM subsidi berdampak langsung pada inflasi dan daya beli masyarakat sehingga penting dipantau pembaca ekonomi."
 },
 {
  "id": "r0FpEWRlJUs",
  "title": "Capaian Positif Kementerian Ekonomi Kreatif Sepanjang 2026",
  "category": "Industri",
  "program": "Kabar Pagi",
  "summary": "Kementerian Ekonomi Kreatif mencatat realisasi investasi sektor ekonomi kreatif mencapai Rp178,8 triliun hingga triwulan ketiga 2026.",
  "takeaway": "Angka realisasi investasi ini menjadi indikator pertumbuhan sektor ekonomi kreatif yang relevan untuk dipantau pelaku usaha dan investor."
 },
 {
  "id": "_tKM2lLJhuw",
  "title": "Presiden Prabowo Terima Rp23,9 Triliun Denda Kawasan Hutan",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Satgas Penertiban Kawasan Hutan menyerahkan denda administratif Rp23,9 triliun kepada negara, disaksikan Presiden Prabowo Subianto, serta menyerahkan lahan hasil penguasaan kembali.",
  "takeaway": "Angka ini relevan karena menunjukkan tambahan penerimaan negara dari sektor kehutanan yang bisa memperkuat kas negara menjelang tahun anggaran baru."
 },
 {
  "id": "r_XGoiXNatY",
  "title": "Kejagung Serahkan Denda Administratif Rp23,97 Triliun ke Negara",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Kejaksaan Agung bersama Satgas Penertiban Kawasan Hutan menyerahkan dana Rp23,97 triliun ke kas negara melalui Kementerian Keuangan, hasil denda administratif penertiban kawasan hutan.",
  "takeaway": "Rincian nilai denda hingga satuan rupiah penting bagi pembaca yang mengikuti arus penerimaan negara bukan pajak dari sektor sumber daya alam."
 },
 {
  "id": "CWqaUC7nGDQ",
  "title": "Presiden Prabowo Apresiasi Kinerja Satgas PKH",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Presiden Prabowo Subianto mengapresiasi kinerja Satgas Penertiban Kawasan Hutan yang menyerahkan Rp23,97 triliun kepada negara dan melaporkan penguasaan kembali 7,06 juta hektare kawasan hutan.",
  "takeaway": "Data luas lahan yang dikuasai kembali memberi gambaran skala pemulihan aset negara di sektor kehutanan yang berdampak pada ekonomi daerah."
 },
 {
  "id": "6wqAQu46sbo",
  "title": "Presiden Prabowo Soroti HGU dan Laporan Ekspor Sawit yang Tak Sesuai",
  "category": "Industri",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto menyoroti dugaan manipulasi laporan volume ekspor kelapa sawit terkait hak guna usaha lahan, bersamaan dengan penyerahan Rp23,97 triliun dan 7,06 juta hektare kawasan hutan oleh Satgas PKH kepada negara.",
  "takeaway": "Isu validitas laporan ekspor sawit dan HGU menyentuh tata kelola industri perkebunan serta penerimaan negara dari sektor kehutanan."
 },
 {
  "id": "2GNUQgGeIkg",
  "title": "Presiden Prabowo Subianto Puji Kinerja Satgas Penertiban Kawasan Hutan",
  "category": "Makroekonomi",
  "program": "Breaking News",
  "summary": "Presiden Prabowo Subianto mengapresiasi kinerja Satgas Penertiban Kawasan Hutan yang berhasil mengembalikan Rp23,97 triliun kepada negara serta menata kembali penguasaan 7,06 juta hektare kawasan hutan.",
  "takeaway": "Pemulihan aset negara senilai triliunan rupiah dan jutaan hektare lahan hutan berdampak langsung pada penerimaan negara dan tata kelola sumber daya alam."
 },
 {
  "id": "tzGUCOMTpUo",
  "title": "Satgas PKH Serahkan Rp23,97 Triliun ke Kas Negara",
  "category": "Makroekonomi",
  "program": "tvOneNews",
  "summary": "Satgas Penertiban Kawasan Hutan menyerahkan dana Rp23,97 triliun ke kas negara dan melaporkan pemulihan kawasan hutan seluas lebih dari 7 juta hektare yang sebelumnya dikuasai tanpa izin.",
  "takeaway": "Relevan bagi pembaca ekonomi karena menyangkut tambahan penerimaan negara dari penertiban penguasaan lahan hutan yang tidak berizin."
 },
 {
  "id": "BYT0VBLIKLQ",
  "title": "Tol Fungsional Yogya-Bawen Dibuka Jelang Nataru",
  "category": "Industri",
  "program": "Kabar Siang",
  "summary": "Ruas tol fungsional Yogyakarta-Bawen seksi satu sepanjang 8,8 km mulai dibuka saat libur Natal dan Tahun Baru hingga 5 Januari 2027.",
  "takeaway": "Pembukaan ruas tol ini relevan bagi pembaca ekonomi karena berpotensi memperlancar arus logistik dan mobilitas selama musim libur."
 },
 {
  "id": "YLbHF_R7xKM",
  "title": "Harga Bahan Pangan di Sejumlah Pasar Daerah Naik",
  "category": "Makroekonomi",
  "program": "Kabar Siang",
  "summary": "Harga sejumlah bahan pangan di berbagai daerah terus merangkak naik menjelang Natal dan Tahun Baru, membebani konsumen dan menekan omzet pedagang.",
  "takeaway": "Pemantauan harga pangan ini penting bagi pembaca ekonomi untuk melihat tekanan inflasi musiman menjelang Nataru."
 },
 {
  "id": "CI_F3p7cAWI",
  "title": "Surabaya Genjot Inovasi Parkir Digital untuk Tingkatkan PAD",
  "category": "Teknologi",
  "program": "Inspirasi Pagi",
  "summary": "Pemkot Surabaya mempercepat penerapan sistem parkir digital dengan pembayaran non-tunai pada 2026 untuk meningkatkan transparansi Pendapatan Asli Daerah sekaligus menata kota.",
  "takeaway": "Relevan karena menyangkut optimalisasi pendapatan daerah lewat digitalisasi layanan publik."
 },
 {
  "id": "u-O_OfSRi_A",
  "title": "Presiden Prabowo Bahas Isu Ekonomi dengan Kabinet di Hambalang",
  "category": "Makroekonomi",
  "program": "Kabar Siang",
  "summary": "Presiden Prabowo Subianto memanggil jajaran menteri bidang ekonomi dalam rapat terbatas di kediamannya, Hambalang, Jawa Barat, untuk membahas perkembangan terkini perekonomian nasional.",
  "takeaway": "Penting untuk memantau arah kebijakan ekonomi pemerintah yang dibahas langsung oleh kepala negara bersama kabinetnya."
 },
 {
  "id": "IfCsTdbnIHI",
  "title": "Penumpang Kereta Cepat Whoosh Meningkat Jelang Nataru",
  "category": "Industri",
  "program": "Kabar Utama",
  "summary": "Jumlah penumpang Kereta Cepat Whoosh mulai meningkat menjelang libur Natal 2026 dan Tahun Baru 2027, seiring tingginya mobilitas masyarakat di masa liburan.",
  "takeaway": "Tren kenaikan penumpang ini jadi indikator permintaan transportasi publik yang relevan untuk menilai kinerja industri perkeretaapian menjelang akhir tahun."
 },
 {
  "id": "1CzcgnNK21w",
  "title": "Petani Tambak Tolak Rencana Impor Udang Vaname",
  "category": "UMKM",
  "program": "Kabar Utama",
  "summary": "Ratusan petambak udang berunjuk rasa di sejumlah daerah menolak masuknya impor udang vaname, terutama dari Ekuador, yang dinilai merugikan pasar domestik.",
  "takeaway": "Penolakan ini menyoroti ketegangan antara kebijakan impor dan perlindungan pendapatan petambak lokal di sektor perikanan."
 },
 {
  "id": "2cNLbdftdH0",
  "title": "Stok Beras Nasional Dipastikan Aman Jelang Nataru",
  "category": "Makroekonomi",
  "program": "Kabar Utama",
  "summary": "Pemerintah memastikan stok beras nasional dalam kondisi aman dan mencukupi menjelang libur Natal 2026 dan Tahun Baru 2027.",
  "takeaway": "Kepastian stok pangan pokok ini penting untuk menjaga stabilitas harga beras dan daya beli masyarakat di akhir tahun."
 },
 {
  "id": "PmHsahNJQBM",
  "title": "Jelang Nataru, Wapres Amran Minta Pemerintah Jaga Harga Pangan",
  "category": "Makroekonomi",
  "program": "Kabar Petang",
  "summary": "Wakil Presiden Andi Amran Sulaiman meminta Perum Bulog dan Kementerian Pertanian menjaga pasokan dan stabilitas harga pangan menjelang Natal 2026 dan Tahun Baru 2027.",
  "takeaway": "Stabilitas harga pangan jelang Nataru jadi penanda penting bagi inflasi dan daya beli masyarakat yang relevan dipantau pelaku usaha."
 },
 {
  "id": "6trsEyWhrKk",
  "title": "Presiden Prabowo Pastikan Pasokan Energi Aman Jelang Nataru",
  "category": "Energi",
  "program": "tvOneNews",
  "summary": "Presiden Prabowo Subianto memimpin rapat bersama Wakil Presiden dan sejumlah menteri di Hambalang, Bogor, untuk memastikan kesiapan pasokan energi nasional menjelang libur Natal dan tahun baru.",
  "takeaway": "Penting bagi pembaca ekonomi karena kelancaran pasokan energi saat Nataru berpengaruh langsung pada stabilitas harga dan aktivitas ekonomi masyarakat."
 },
 {
  "id": "4keGoNYSa4I",
  "title": "Wamendag Pastikan Harga Bahan Pokok Terkendali",
  "category": "Makroekonomi",
  "program": "Kabar Merah Putih",
  "summary": "Wakil Menteri Perdagangan memastikan harga bahan pokok tetap terkendali menjelang Natal dan tahun baru sebagai bagian dari upaya pemerintah menjaga stabilitas pasokan.",
  "takeaway": "Relevan bagi pembaca ekonomi karena stabilitas harga bahan pokok menjadi indikator daya beli masyarakat dan tekanan inflasi menjelang akhir tahun."
 },
 {
  "id": "uCmoNggl8FI",
  "title": "Presiden Prabowo Pastikan Kesiapan Pasokan Energi Jelang Nataru",
  "category": "Energi",
  "program": "Kabar Siang",
  "summary": "Presiden Prabowo Subianto bersama Wakil Presiden Andi Amran Sulaiman dan sejumlah menteri membahas kesiapan pasokan energi nasional menjelang libur Natal dan Tahun Baru di Hambalang, Bogor.",
  "takeaway": "Kesiapan pasokan energi selama libur panjang layak disimak karena menyangkut kelancaran distribusi BBM dan listrik yang berdampak pada aktivitas ekonomi masyarakat."
 },
 {
  "id": "FJItshtPjRg",
  "title": "Pemerintah Siapkan Rp1,2 Triliun Perbaiki RS dan Sekolah di Papua",
  "category": "Makroekonomi",
  "program": "Kabar Pagi",
  "summary": "Pemerintah mengalokasikan Rp1,2 triliun untuk memperbaiki rumah sakit dan sekolah di Papua sebagai bagian dari percepatan pembangunan infrastruktur yang dibahas Wakil Presiden Andi Amran Sulaiman.",
  "takeaway": "Alokasi belanja infrastruktur pusat untuk Papua ini relevan bagi pembaca ekonomi karena menyangkut arah prioritas APBN dan upaya pemerataan pembangunan di luar Jawa."
 },
 {
  "id": "n6rgrZAUj8M",
  "title": "Kesiapsiagaan Posko Nataru ESDM 2026/2027",
  "category": "Energi",
  "program": "Kabar Utama",
  "summary": "Menteri ESDM Bahlil Lahadalia meresmikan posko nasional sektor energi untuk mengamankan pasokan BBM dan listrik selama periode Natal 2026 dan Tahun Baru 2027.",
  "takeaway": "Relevan bagi pembaca ekonomi karena kesiapan pasokan energi memengaruhi kelancaran mobilitas dan aktivitas bisnis selama musim liburan."
 },
 {
  "id": "L7QIc6dnwD0",
  "title": "Penumpang Bandara Soekarno-Hatta Diprediksi Naik 3,2 Persen",
  "category": "Industri",
  "program": "AKIM",
  "summary": "Jelang libur Natal 2026 dan Tahun Baru 2027, pergerakan penumpang pesawat di Bandara Internasional Soekarno-Hatta mulai meningkat dan diperkirakan naik hingga 3,2 persen.",
  "takeaway": "Data kenaikan arus penumpang ini jadi indikator awal aktivitas bisnis transportasi udara dan sektor pariwisata selama musim libur akhir tahun."
 },
 {
  "id": "r659zymmdTs",
  "title": "Perlengkapan Koperasi Desa Merah Putih Tiba di Banjarmasin",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Kapal TNI Angkatan Darat mengangkut perlengkapan untuk Koperasi Desa/Kelurahan Merah Putih tiba di Banjarmasin guna mendukung program koperasi di Kalimantan Selatan dan Kalimantan Tengah.",
  "takeaway": "Menunjukkan progres distribusi fasilitas program koperasi desa yang menjadi salah satu andalan kebijakan ekonomi kerakyatan pemerintah."
 },
 {
  "id": "gooHZatOsvA",
  "title": "Harga Tepung Tapioka di Surabaya Terus Melonjak",
  "category": "UMKM",
  "program": "Kabar Siang",
  "summary": "Harga tepung tapioka di Surabaya terus naik dan dikeluhkan warga karena dinilai mengganggu stabilitas usaha mikro, kecil, dan menengah setempat.",
  "takeaway": "Kenaikan harga bahan baku ini penting dipantau karena berdampak langsung pada biaya produksi pelaku UMKM."
 },
 {
  "id": "wS1IpfkEoS8",
  "title": "Bahlil Beri Sinyal Harga BBM Disesuaikan pada 2027",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Menteri ESDM Bahlil Lahadalia memberi sinyal adanya peluang penyesuaian harga bahan bakar minyak pada 2027.",
  "takeaway": "Sinyal penyesuaian harga BBM relevan bagi pembaca ekonomi karena berpotensi memengaruhi biaya hidup dan ongkos produksi industri."
 },
 {
  "id": "Z9mMhARnYEQ",
  "title": "Pangdam Bukit Barisan Tinjau Koperasi Desa Merah Putih",
  "category": "UMKM",
  "program": "Kabar Pagi",
  "summary": "Pangdam I/Bukit Barisan Mayjen TNI Hendy Antariksa meninjau operasional Koperasi Desa/Kelurahan Merah Putih di Nagori Marjandi, Kecamatan Panei, yang diharapkan dapat menggerakkan ekonomi desa.",
  "takeaway": "Program koperasi desa menjadi salah satu instrumen pemerintah untuk mendorong ekonomi kerakyatan dan UMKM di wilayah pedesaan."
 },
 {
  "id": "UU87oMmLCQw",
  "title": "Selat Hormuz Memanas, Delapan Kapal Tanker Diserang",
  "category": "Energi",
  "program": "OneNews Update",
  "summary": "Delapan kapal tanker minyak di kawasan Timur Tengah menjadi sasaran serangan dalam kurun waktu 24 jam, seiring eskalasi ketegangan di jalur pelayaran Selat Hormuz.",
  "takeaway": "Relevan bagi pembaca ekonomi karena Selat Hormuz merupakan jalur distribusi minyak dunia yang vital, sehingga gangguan di kawasan itu berisiko memengaruhi pasokan dan harga energi global."
 },
 {
  "id": "JsO8Glb6YsU",
  "title": "Posko Nasional ESDM Periode Nataru 2026-2027 Dibuka",
  "category": "Energi",
  "program": "Indonesia Terkini",
  "summary": "Menteri ESDM Bahlil Lahadalia membuka Posko Nasional Sektor ESDM untuk mengawal pasokan energi selama periode Natal 2026 dan Tahun Baru 2027.",
  "takeaway": "Relevan karena menyangkut jaminan pasokan BBM, listrik, dan LPG bagi masyarakat selama musim libur akhir tahun."
 },
 {
  "id": "_wilIGFrM8o",
  "title": "80 Ribu Pekerja Kena PHK, Wamenko Jelaskan Faktanya",
  "category": "Ketenagakerjaan",
  "program": "tvOneNews",
  "summary": "Wakil menteri koordinator menjelaskan data di balik laporan 80 ribu pekerja terkena PHK, di tengah pertumbuhan ekonomi 5,45 persen pada Januari-September 2026.",
  "takeaway": "Data PHK ini penting untuk menguji kualitas pertumbuhan ekonomi yang diklaim pemerintah."
 },
 {
  "id": "BkT3eNRr1K4",
  "title": "Ekonomi Melejit, Indonesia Bangkit",
  "category": "Makroekonomi",
  "program": "One On One",
  "summary": "Pertumbuhan ekonomi Indonesia pada Januari hingga September 2026 tercatat 5,45 persen, didorong penguatan industri manufaktur dan realisasi investasi.",
  "takeaway": "Angka pertumbuhan ini jadi acuan penting untuk menilai arah kebijakan ekonomi menjelang akhir tahun."
 },
 {
  "id": "rpT79DF5_A4",
  "title": "Presiden Prabowo Difitnah Anti Bisnis, Wamenko Perekonomian Buka Suara",
  "category": "Makroekonomi",
  "program": "One On One",
  "summary": "Wakil Menteri Koordinator Perekonomian merespons tudingan bahwa Presiden Prabowo antibisnis, sembari memaparkan pertumbuhan ekonomi yang mencapai 5,45 persen pada Januari-September 2026.",
  "takeaway": "Pernyataan resmi pejabat ekonomi ini penting untuk menjernihkan persepsi pelaku usaha terhadap arah kebijakan pemerintah."
 },
 {
  "id": "JBo8dV9ObGA",
  "title": "Angka Pengangguran Turun, Ini Penjelasan Wamenko Perekonomian",
  "category": "Ketenagakerjaan",
  "program": "One On One",
  "summary": "Wakil Menteri Koordinator Perekonomian menjelaskan faktor di balik penurunan angka pengangguran, seiring pertumbuhan ekonomi yang ditopang sektor manufaktur dan realisasi investasi.",
  "takeaway": "Data ketenagakerjaan menjadi indikator penting untuk menilai kualitas pertumbuhan ekonomi, bukan sekadar angka di atas kertas."
 },
 {
  "id": "q-geMa9JmTE",
  "title": "Wamenko Perekonomian: Pemerintah Siapkan Program untuk Kelas Menengah",
  "category": "Makroekonomi",
  "program": "One On One",
  "summary": "Pemerintah tengah menyiapkan sejumlah program untuk menjaga daya beli dan mendukung kelompok kelas menengah, di tengah pertumbuhan ekonomi yang mencapai 5,45 persen.",
  "takeaway": "Kebijakan untuk kelas menengah relevan karena kelompok ini menjadi penggerak utama konsumsi domestik."
 },
 {
  "id": "CEt3zGn5mLY",
  "title": "Wamenko Perekonomian: Pelaku Usaha Kecilkan Badan karena Takut Pajak",
  "category": "UMKM",
  "program": "One On One",
  "summary": "Wakil Menteri Koordinator Perekonomian mengungkap fenomena pelaku usaha yang sengaja memperkecil skala bisnisnya karena enggan berurusan dengan kewajiban pajak.",
  "takeaway": "Fenomena ini menunjukkan perlunya evaluasi kebijakan pajak agar tidak menghambat pertumbuhan UMKM."
 },
 {
  "id": "-sQOJ077kFs",
  "title": "Aktivitas Ekonomi Menggeliat, Pernak-Pernik Natal Diburu Pembeli",
  "category": "Bisnis",
  "program": "Kabar Utama",
  "summary": "Jelang Natal dan tahun baru, pusat perbelanjaan ramai oleh pembeli pernak-pernik, menandakan geliat aktivitas ekonomi musiman di sektor ritel.",
  "takeaway": "Lonjakan belanja musiman seperti ini biasa menjadi penopang konsumsi rumah tangga menjelang akhir tahun."
 },
 {
  "id": "IfEVcAcoewc",
  "title": "Presiden Prabowo Bawa Pulang Kesepakatan Bisnis Rp62,9 Triliun dari G20",
  "category": "Bisnis",
  "program": "OneNews Update",
  "summary": "Lawatan Presiden Prabowo Subianto ke KTT G20 di Miami, Amerika Serikat, menghasilkan sejumlah kesepakatan bisnis senilai Rp62,9 triliun yang disebut memperkuat hubungan ekonomi Indonesia dengan mitra dagang.",
  "takeaway": "Nilai kesepakatan ini penting diikuti karena menunjukkan arah kerja sama dagang dan investasi Indonesia dengan negara mitra G20."
 },
 {
  "id": "Nt2_CpXp034",
  "title": "Wamenko Perekonomian Dradjad Hari Wibowo Bahas Pertumbuhan Ekonomi",
  "category": "Makroekonomi",
  "program": "One on One",
  "summary": "Wakil Menteri Koordinator Bidang Perekonomian Dradjad Hari Wibowo memaparkan pertumbuhan ekonomi Januari hingga September 2026 yang mencapai 5,45 persen, didorong industri manufaktur dan realisasi investasi.",
  "takeaway": "Data pertumbuhan ekonomi dan faktor pendorongnya relevan bagi pembaca yang ingin memahami arah kebijakan ekonomi pemerintah menjelang akhir tahun."
 },
 {
  "id": "Clb-KDv0foM",
  "title": "Mensesneg Tegaskan Pemerintah Perkuat Swasembada Pangan",
  "category": "Industri",
  "program": "AKIM tvOne",
  "summary": "Menteri Sekretaris Negara Prasetyo Hadi menegaskan pemerintah berkomitmen mempertahankan dan memperkuat capaian swasembada pangan nasional di tengah dinamika geopolitik global.",
  "takeaway": "Komitmen menjaga swasembada pangan penting diikuti karena berdampak langsung pada ketahanan pangan dan stabilitas harga komoditas dalam negeri."
 },
 {
  "id": "t6mcIQEfB5k",
  "title": "Presiden Prabowo Bawa Pulang Kesepakatan Bisnis Rp62,95 Triliun",
  "category": "Global",
  "program": "tvOneNews",
  "summary": "Kunjungan Presiden Prabowo Subianto ke KTT G20 di Miami menghasilkan sejumlah kesepakatan ekonomi senilai US$3,4 miliar atau setara Rp62,95 triliun.",
  "takeaway": "Nilai kesepakatan bisnis dari forum internasional ini penting untuk melihat arah investasi dan kerja sama ekonomi Indonesia ke depan."
 }
];
