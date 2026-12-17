import type {
  ModulSubjectId,
  SdGradeRoman,
  SemesterLabel,
  TopicPreset,
} from '../utils/modulAjarGenerator';

type CompactGradeSemesterTopics = [
  prefix: string,
  subjectId: ModulSubjectId,
  elemen: string,
  grade: SdGradeRoman,
  semester: SemesterLabel,
  items: ReadonlyArray<readonly [topic: string, cpFocus: string, motifLabel: string]>,
];

const EXTRA_TOPICS_A: readonly CompactGradeSemesterTopics[] = [
  // ================= IPAS — PEMAHAMAN IPAS (SAINS DAN SOSIAL) =================
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'I', '1 (Ganjil)', [
    ['Merawat Gigi, Mata, Telinga dan Kebiasaan Hidup Sehat', 'membiasakan cara menyikat gigi, mencuci tangan, dan menjaga kesehatan panca indra', 'Kesehatan Panca Indra'],
    ['Mengenal Kebutuhan Diri: Makanan Bergizi, Air Bersih dan Pakaian', 'membedakan kebutuhan pokok tubuh agar tumbuh sehat dan aktif di sekolah', 'Kebutuhan Pokok Anak'],
    ['Perbedaan Benda Hidup dan Benda Tak Hidup di Sekitar Kelas', 'mengelompokkan ciri bernapas, bergerak, dan tumbuh pada makhluk hidup', 'Ciri Makhluk Hidup'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'I', '2 (Genap)', [
    ['Bagian Utama Tumbuhan di Halaman dan Manfaatnya bagi Manusia', 'mengenali akar, batang, daun, dan buah tumbuhan di lingkungan rumah', 'Tumbuhan Sekitar Rumah'],
    ['Mengenal Cuaca Siang-Malam serta Benda Langit Matahari dan Bulan', 'menceritakan perbedaan suasana siang dan malam serta fungsi cahaya matahari', 'Siang & Malam Hari'],
    ['Menjaga Kebersihan Ruang Tidur, Ruang Kelas dan Memilah Sampah', 'membiasakan membuang sampah organik dan anorganik pada tempatnya', 'Rumah & Kelas Bersih'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'II', '1 (Ganjil)', [
    ['Ciri Hewan Peliharaan, Hewan Liar dan Cara Berkembang Biaknya', 'membandingkan hewan bertelur dan melahirkan serta kebutuhan makanannya', 'Dunia Hewan Fase A'],
    ['Perubahan Wujud Sederhana: Es Mencair dan Air Membeku', 'mengamati perubahan benda padat dan cair akibat panas atau dingin', 'Perubahan Benda Dasar'],
    ['Aturan Keselamatan Saat Bermain di Halaman dan Di Jalan', 'mengenali rambu lingkungan sekolah serta cara mencegah cedera saat bermain', 'Keselamatan Lingkungan'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'II', '2 (Genap)', [
    ['Mengenal Arah Mata Angin Utama pada Denah Rumah ke Sekolah', 'membaca arah utara, selatan, timur, dan barat untuk menunjukkan rute perjalanan', 'Arah Mata Angin'],
    ['Jenis Pekerjaan Warga Sekitar dan Cara Memenuhi Kebutuhan Keluarga', 'mengidentifikasi beragam profesi tetangga seperti petani, guru, pedagang, dan dokter', 'Profesi Masyarakat'],
    ['Menghemat Listrik, Air dan Lampu di Lingkungan Rumah', 'mempraktikkan perilaku hemat energi dengan mematikan keran dan lampu tak terpakai', 'Hemat Energi Rumah'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'III', '1 (Ganjil)', [
    ['Pengelompokan Hewan Berdasarkan Jenis Makanan (Herbivor, Karnivor, Omnivor)', 'mengklasifikasikan hewan di sekitar berdasarkan bentuk gigi dan makanannya', 'Pengelompokan Hewan'],
    ['Pelestarian Hewan dan Tumbuhan Langka Asli Indonesia', 'menjelaskan alasan pentingnya melindungi satwa endemik dan habitat alaminya', 'Konservasi Satwa Nusantara'],
    ['Mengenal Bentang Alam Dataran Tinggi, Dataran Rendah dan Pesisir', 'menghubungkan bentuk muka bumi setempat dengan mata pencaharian penduduk', 'Bentang Alam Daerah'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'III', '2 (Genap)', [
    ['Sumber Energi Panas, Bunyi, Cahaya dan Gerak dalam Keseharian', 'mengidentifikasi kegunaan berbagai sumber energi di rumah dan sekolah', 'Ragam Sumber Energi'],
    ['Cuaca, Musim Hujan-Kemarau dan Pengaruhnya terhadap Aktivitas Warga', 'menghubungkan kondisi cuaca dan musim dengan pakaian serta kegiatan ekonomi', 'Cuaca & Musim Tropis'],
    ['Denah Sekolah, Simbol Peta Sederhana dan Norma Kerja Sama Warga', 'membaca simbol denah lokasi serta menjelaskan peran gotong royong di lingkungan', 'Denah & Kerja Sama'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'IV', '1 (Ganjil)', [
    ['Wujud Zat dan Perubahan Wujud Benda (Mencair, Membeku, Menguap)', 'menganalisis karakteristik benda padat, cair, gas dan perubahan wujudnya', 'Wujud Zat & Kalor'],
    ['Gaya di Sekitar Kita (Gaya Otot, Gesek, Magnet dan Gravitasi)', 'mengidentifikasi pengaruh gaya terhadap kecepatan, arah, dan bentuk benda', 'Gaya & Gerak Benda'],
    ['Mengubah Bentuk Energi di Lingkungan Rumah dan Sekolah', 'menjelaskan transformasi energi listrik, kimia, gerak, panas, dan cahaya', 'Transformasi Energi'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'IV', '2 (Genap)', [
    ['Bentang Alam Daerah, Peta Kabupaten/Kota dan Sumber Daya Alam', 'membaca peta wilayah provinsi serta mengelompokkan SDA hayati dan nonhayati', 'Peta & Kekayaan Daerah'],
    ['Sejarah Kerajaan Nusantara dan Peninggalan Budaya di Daerahku', 'menceritakan warisan sejarah kerajaan Hindu-Buddha dan Islam di Indonesia', 'Sejarah Kerajaan Lokal'],
    ['Kebutuhan Manusia, Kegiatan Jual Beli, Barter dan Nilai Uang', 'membedakan kebutuhan primer-sekunder serta memahami alur produksi-distribusi-konsumsi', 'Kegiatan Ekonomi Dasar'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'V', '1 (Ganjil)', [
    ['Sifat Cahaya, Pembentukan Bayangan dan Cara Kerja Alat Optik Sederhana', 'menganalisis pemantulan, pembiasan cahaya serta bagian mata dan kamera', 'Cahaya & Penglihatan'],
    ['Bunyi, Perambatan Gelombang Bunyi dan Bagian Telinga Manusia', 'menjelaskan sumber bunyi, frekuensi, gema, serta cara menjaga indra pendengaran', 'Bunyi & Pendengaran'],
    ['Listrik Statis-Dinamis, Magnet dan Teknologi Pengubah Energi', 'mengidentifikasi sifat kutub magnet serta pemanfaatan energi listrik sehari-hari', 'Magnet & Kelistrikan'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'V', '2 (Genap)', [
    ['Sistem Pencernaan Manusia dan Menu Gizi Seimbang Sehari-Hari', 'mengurutkan organ pencernaan, enzim dasar, dan cara mencegah gangguan lambung', 'Organ Pencernaan Sehat'],
    ['Struktur Lapisan Bumi, Bencana Alam dan Mitigasi Gempa-Banjir', 'mengenali lapisan litosfer-hidrosfer-atmosfer dan langkah tanggap darurat bencana', 'Struktur Bumi & Mitigasi'],
    ['Letak Geografis Indonesia sebagai Negara Maritim dan Agraris', 'menganalisis pengaruh letak strategis Indonesia terhadap keragaman ekonomi dan budaya', 'Indonesia Maritim & Agraris'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'VI', '1 (Ganjil)', [
    ['Sistem Gerak Manusia: Rangka, Sendi, Otot dan Kesehatan Tulang', 'menjelaskan fungsi rangka dan cara menjaga postur duduk serta kesehatan sendi', 'Rangka & Sistem Gerak'],
    ['Sistem Peredaran Darah Manusia dan Cara Menjaga Kesehatan Jantung', 'mengidentifikasi fungsi jantung, pembuluh darah, dan pola hidup pencegah anemia', 'Jantung & Peredaran Darah'],
    ['Sejarah Perjuangan Bangsa, Proklamasi Kemerdekaan dan Pahlawan Nasional', 'menelaah peristiwa menjelang proklamasi serta meneladani semangat para pahlawan', 'Sejarah Kemerdekaan RI'],
  ]],
  ['ipas-pem', 'ipas', 'Pemahaman IPAS (Sains dan Sosial)', 'VI', '2 (Genap)', [
    ['Kondisi Geografis Benua di Dunia dan Kerja Sama Negara ASEAN', 'membandingkan karakteristik benua serta peran aktif Indonesia dalam organisasi regional', 'ASEAN & Geografi Dunia'],
    ['Globalisasi, Ekspor-Impor dan Pelestarian Budaya Lokal di Era Digital', 'menganalisis dampak positif-negatif globalisasi serta sikap bangga produk Indonesia', 'Globalisasi & Cinta Produk RI'],
    ['Krisis Iklim, Efek Rumah Kaca dan Aksi Pelajar Peduli Lingkungan', 'merumuskan tindakan nyata pengurangan emisi karbon dan daur ulang di sekolah', 'Aksi Iklim & Bumi Lestari'],
  ]],

  // ================= IPAS — KETERAMPILAN PROSES =================
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'I', '1 (Ganjil)', [
    ['Mengelompokkan Benda Berdasarkan Warna, Ukuran dan Bentuk Geometri', 'menyortir benda sekitar lalu membandingkan jumlah tiap kelompok benda', 'Klasifikasi Benda Dasar'],
    ['Mendeteksi Sumber Suara dan Arah Bunyi di Lingkungan Sekolah', 'mengamati bunyi pelan dan keras menggunakan alat musik sederhana', 'Observasi Bunyi Sekitar'],
    ['Mencatat Kebiasaan Bersih Harian dalam Kartu Pengamatan Bergambar', 'mengomunikasikan hasil pengamatan cuci tangan dan kerapian kelas secara lisan', 'Jurnal Observasi Anak'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'I', '2 (Genap)', [
    ['Mengamati Ciri Daun Tunggal dan Daun Majemuk di Halaman Sekolah', 'menggambar bentuk tulang daun serta membandingkan warna dan ukurannya', 'Pengamatan Daun Sekolah'],
    ['Uji Sederhana Benda yang Bisa Menyerap Air dan Kedap Air', 'menguji kain, tisu, plastik, dan kayu terhadap tetesan air dengan tertib', 'Uji Serap Air'],
    ['Membuat Mini Herbarium Daun Kering dan Pelabelan Sederhana', 'mengumpulkan daun gugur, mengeringkannya, dan menceritakan asal pohonnya', 'Herbarium Mini Fase A'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'II', '1 (Ganjil)', [
    ['Mengukur Panjang Benda dengan Jengkal, Depa dan Penggaris Sentimeter', 'membandingkan hasil pengukuran tidak baku dan baku pada benda kelas', 'Pengukuran Awal IPA'],
    ['Pengamatan Perubahan Suhu Air Hangat dan Air Es Menggunakan Termometer', 'mengamati perbedaan dingin-hangat serta mencatat kondisi air selama percobaan', 'Observasi Suhu Benda'],
    ['Menyelidiki Kebutuhan Cahaya Matahari pada Dua Pot Kecambah Berbeda', 'membandingkan pertumbuhan kecambah di tempat terang dan tempat gelap', 'Eksperimen Cahaya Tunas'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'II', '2 (Genap)', [
    ['Percobaan Membuat Kincir Kertas Berputar dengan Tiupan Angin', 'merakit baling-baling kertas sederhana dan menguji kecepatan putarannya', 'Proyek Kincir Kertas'],
    ['Menguji Kekuatan Tarikan Magnet Terhadap Benda Logam dan Nonlogam', 'memisahkan klip kertas, penghapus, dan pensil berdasarkan tarikan magnet', 'Uji Benda Magnetis'],
    ['Menggambar Denah Rute Aman dari Gerbang Sekolah ke Ruang Kelas', 'menyajikan peta visual hasil pengamatan arah dan penanda ruang sekolah', 'Proyek Peta Kelas'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'III', '1 (Ganjil)', [
    ['Pengamatan Tahapan Metamorfosis Ulat atau Nyamuk dari Foto dan Spesimen', 'mencatat urutan telur, larva, pupa, hingga dewasa dalam diagram siklus', 'Riset Siklus Hidup'],
    ['Percobaan Pelarutan Gula dan Garam dalam Air Dingin vs Air Hangat', 'membandingkan waktu larut zat dan menyimpulkan pengaruh suhu air', 'Eksperimen Kelarutan'],
    ['Observasi Jenis Makanan Kemasan dan Identifikasi Tanggal Kedaluwarsa', 'membaca label gizi dan kedaluwarsa secara cermat untuk keamanan pangan', 'Audit Pangan Aman'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'III', '2 (Genap)', [
    ['Uji Gerak Benda Menggelinding dan Meluncur pada Bidang Miring', 'membandingkan kecepatan bola dan balok kayu pada kemiringan papan berbeda', 'Eksperimen Bidang Miring'],
    ['Membuat Telepon Kaleng Benang untuk Membuktikan Perambatan Bunyi', 'merangkai dua kaleng dan benang tegang untuk menguji rambatan getaran suara', 'Lab Bunyi Sederhana'],
    ['Wawancara Singkat Tokoh/Pekerja Sekolah tentang Aktivitas dan Jasa Mereka', 'menyusun 3 pertanyaan wawancara dan mempresentasikan laporan singkatnya', 'Wawancara Sosial SD'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'IV', '1 (Ganjil)', [
    ['Eksperimen Pengukuran Gaya Gesek Menggunakan Neraca Pegas Sederhana', 'mengukur besar tarikan benda di permukaan kaca, meja kayu, dan amplas', 'Lab Gaya Gesek'],
    ['Percobaan Perubahan Energi Gerak Angin dan Air Menjadi Gerak Roda', 'merancang baling-baling mini dan mencatat faktor yang mempercepat putaran', 'Uji Energi Mekanik'],
    ['Observasi Bagian Bunga Lengkap (Mahkota, Benang Sari dan Putik)', 'membedah bunga sepatu secara teliti lalu menggambar bagian dan fungsinya', 'Praktikum Struktur Bunga'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'IV', '2 (Genap)', [
    ['Survei Keragaman Budaya Daerah Teman Sekelas dalam Tabel dan Grafik', 'mengumpulkan data asal daerah, makanan khas, dan bahasa teman satu kelas', 'Riset Budaya Kelas'],
    ['Simulasi Kegiatan Ekonomi Pasar Kelas dengan Uang Mainan Edukatif', 'mempraktikkan tawar-menawar, pencatatan transaksi, dan pengelolaan sisa uang', 'Simulasi Pasar Siswa'],
    ['Proyek Peta Timbul Pulau Indonesia Menggunakan Bubur Kertas Daur Ulang', 'membuat model relief gunung-dataran dan mempresentasikan kenampakan daerah', 'Proyek Peta Timbul'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'V', '1 (Ganjil)', [
    ['Merakit Periskop Sederhana Menggunakan Cermin Datar dan Kardus Bekas', 'membuktikan pemantulan cahaya pada sudut 45 derajat melalui uji pandang', 'Lab Periskop Cahaya'],
    ['Percobaan Resonansi Gelombang Bunyi Menggunakan Gelas Berisi Air Berbeda', 'mengamati perbedaan tinggi rendah nada saat bibir gelas diketuk perlahan', 'Eksperimen Nada Gelas'],
    ['Membuat Elektromagnet Sederhana dari Paku Besi, Kawat Tembaga dan Baterai', 'menghitung jumlah klip yang terangkat sesuai banyaknya lilitan kawat', 'Praktikum Elektromagnet'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'V', '2 (Genap)', [
    ['Membuat Model Paru-Paru Sederhana dari Botol Plastik dan Balon', 'mensimulasikan pernapasan dada dan diafragma serta mencatat cara kerjanya', 'Alat Peraga Pernapasan'],
    ['Eksperimen Penyaringan Air Keruh Menggunakan Pasir, Kerikil dan Arang', 'menguji kejernihan air sebelum dan sesudah melewati lapisan filter alami', 'Lab Penjernihan Air'],
    ['Observasi Lapangan Rantai Makanan di Taman Sekolah dan Jaring Ekosistem', 'mendokumentasikan interaksi tumbuhan, serangga, dan burung di lingkungan sekitar', 'Riset Jaring Makanan'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'VI', '1 (Ganjil)', [
    ['Pembuatan Model Sendi Engsel dan Sendi Peluru dari Karton dan Karet', 'menjelaskan arah gerak persendian tangan dan kaki melalui alat peraga buatan', 'Model Sistem Gerak'],
    ['Pengukuran Denyut Nadi Istirahat vs Setelah Lari Kecil Selama 1 Menit', 'mengumpulkan data denyut nadi kelompok dan menafsirkan kerja jantung', 'Riset Denyut Jantung'],
    ['Simulasi Gerhana Matahari dan Bulan Menggunakan Senter dan Bola Bumi', 'memodelkan posisi matahari-bumi-bulan untuk menjelaskan terjadinya gerhana', 'Lab Simulasi Gerhana'],
  ]],
  ['ipas-ket', 'ipas', 'Keterampilan Proses', 'VI', '2 (Genap)', [
    ['Eksperimen Panel Surya Mini untuk Menyalakan LED atau Baling-Baling Kecil', 'menguji sudut kemiringan cahaya terhadap kinerja energi terbarukan', 'Praktikum Energi Surya'],
    ['Audit Konsumsi Energi Listrik Kelas dan Kampanye Poster Hemat Listrik', 'menghitung perkiraan pemakaian lampu-kipas sekolah dan membuat rencana hemat', 'Proyek Audit Energi'],
    ['Pameran Mini Karya Budaya ASEAN & Presentasi Laporan Riset Mandiri', 'menyusun infografis perbandingan negara ASEAN dan menyajikannya di kelas', 'Riset Negara ASEAN'],
  ]],

  // ================= MATEMATIKA — BILANGAN =================
  ['mtk-bil', 'matematika', 'Bilangan', 'I', '1 (Ganjil)', [
    ['Mengenal Lambang dan Nama Bilangan 1–10 Secara Urut', 'membaca, menulis, dan mencocokkan banyak benda dengan lambang bilangan 1–10', 'Bilangan 1–10 Dasar'],
    ['Membandingkan Lebih Banyak, Lebih Sedikit dan Sama Banyak (1–20)', 'membandingkan kumpulan benda konkret menggunakan pasangan satu-satu', 'Perbandingan Bilangan Awal'],
    ['Pasangan Bilangan (Number Bonds) Membentuk Angka 10', 'menemukan berbagai kombinasi penjumlahan dua bilangan yang berjumlah 10', 'Kombinasi Angka 10'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'I', '2 (Genap)', [
    ['Pengurangan Bilangan 1–20 Menggunakan Garis Bilangan dan Hitung Mundur', 'menyelesaikan pengurangan sederhana melalui media lompatan garis bilangan', 'Hitung Mundur 1–20'],
    ['Mengelompokkan Nilai Puluhan dan Satuan pada Bilangan 11–50', 'memisahkan balok puluhan dan kubus satuan untuk memahami nilai angka', 'Puluhan & Satuan Awal'],
    ['Soal Cerita Sehari-Hari Penjumlahan dan Pengurangan Bilangan s.d. 50', 'menerjemahkan cerita membeli buah atau kelereng menjadi kalimat matematika', 'Soal Cerita Bilangan 50'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'II', '1 (Ganjil)', [
    ['Membaca, Menulis dan Mengurutkan Bilangan Cacah 100–999', 'mengurutkan bilangan tiga angka dari yang terkecil hingga terbesar', 'Bilangan Ratusan'],
    ['Penjumlahan Bersusun Tanpa dan Dengan Menyimpan sampai 500', 'melakukan penjumlahan bersusun pendek sesuai nilai tempat satuan-puluhan-ratusan', 'Penjumlahan Bersusun'],
    ['Pengurangan Bersusun Tanpa dan Dengan Meminjam sampai 500', 'menyelesaikan pengurangan bersusun secara runtut dalam konteks soal cerita', 'Pengurangan Meminjam'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'II', '2 (Genap)', [
    ['Fakta Perkalian 1–5 Melalui Penjumlahan Berulang Benda Konkret', 'mengubah gambar kelompok benda menjadi bentuk perkalian dan menghitung hasilnya', 'Perkalian Berulang 1–5'],
    ['Pembagian Sebagai Pengurangan Berulang dan Bagi Rata', 'membagi sekumpulan permen secara adil kepada beberapa teman di kelas', 'Pembagian Bagi Rata'],
    ['Mengenal Nilai Uang Koin dan Kertas Rupiah s.d. Rp50.000', 'menentukan kesetaraan nilai pecahan uang dan menghitung kembalian jajan', 'Uang Rupiah Fase A'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'III', '1 (Ganjil)', [
    ['Nilai Tempat Ribuan pada Bilangan Cacah hingga 10.000', 'menentukan nilai angka ribuan, ratusan, puluhan, dan satuan serta membandingkannya', 'Nilai Tempat Ribuan'],
    ['Perkalian Bilangan Dua Angka dengan Satu Angka Bersusun', 'menghitung hasil kali bilangan puluhan-satuan menggunakan model luas dan bersusun', 'Perkalian Bersusun Dasar'],
    ['Pembagian Bilangan Dua Angka dengan Satu Angka (Bersisa & Habis Bagi)', 'menyelesaikan pembagian porogapit sederhana pada soal berbagi benda', 'Pembagian Dasar Fase B'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'III', '2 (Genap)', [
    ['Mengenal Makna Pecahan Unit (1/2, 1/3, 1/4, 1/8) dari Benda Utuh', 'menyatakan bagian yang diarsir menjadi lambang pecahan pembilang dan penyebut', 'Konsep Pecahan Unit'],
    ['Mengurutkan Pecahan Berpenyebut Sama dan Berpembilang 1', 'membandingkan besar pecahan menggunakan potongan kertas lipat warna', 'Bandingkan Pecahan'],
    ['Penaksiran dan Pembulatan ke Puluhan serta Ratusan Terdekat', 'menaksir total harga barang belanja dengan pembulatan bilangan yang tepat', 'Taksiran & Pembulatan'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'IV', '1 (Ganjil)', [
    ['Operasi Hitung Campuran Bilangan Cacah sampai 100.000', 'menerapkan aturan urutan operasi kurung, kali-bagi, lalu tambah-kurang', 'Operasi Campuran 100Rb'],
    ['Menentukan Kelipatan Persekutuan Terkecil (KPK) Menggunakan Pohon Faktor', 'memecahkan soal jadwal pertemuan berulang dengan konsep KPK', 'KPK Kontekstual'],
    ['Menentukan Faktor Persekutuan Terbesar (FPB) untuk Soal Berbagi Adil', 'menentukan jumlah paket terbanyak dan isi sama banyak menggunakan FPB', 'FPB Kontekstual'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'IV', '2 (Genap)', [
    ['Penjumlahan dan Pengurangan Pecahan Berpenyebut Berbeda', 'menyamakan penyebut dengan KPK untuk menjumlahkan dua pecahan biasa', 'Penjumlahan Pecahan Beda'],
    ['Mengubah Pecahan Biasa, Pecahan Campuran, Desimal dan Persen', 'mengonversi bentuk pecahan senilai dalam konteks diskon dan resep masakan', 'Konversi Pecahan Desimal'],
    ['Mengenal Bilangan Prima dan Faktorisasi Prima 1–100', 'mengidentifikasi bilangan prima menggunakan saringan Eratosthenes', 'Bilangan Prima SD'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'V', '1 (Ganjil)', [
    ['Perkalian Pecahan Biasa dan Pecahan Campuran dengan Bilangan Asli', 'memodelkan perkalian pecahan menggunakan persegi panjang arsiran ganda', 'Perkalian Pecahan'],
    ['Pembagian Pecahan Biasa dan Pecahan Desimal dalam Soal Cerita', 'menyelesaikan pembagian pecahan menggunakan sifat kebalikan bilangan', 'Pembagian Pecahan'],
    ['Bilangan Bulat Negatif, Garis Bilangan dan Konteks Suhu/Ketinggian', 'membandingkan serta mengurutkan bilangan bulat positif dan negatif', 'Bilangan Bulat Negatif'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'V', '2 (Genap)', [
    ['Operasi Penjumlahan dan Pengurangan Bilangan Bulat dengan Koin Muatan', 'menyelesaikan operasi bilangan bulat menggunakan model koin positif-negatif', 'Operasi Bilangan Bulat'],
    ['Bilangan Pangkat Dua (Kuadrat) dan Akar Pangkat Dua', 'menentukan luas sisi persegi dan pola kuadrat bilangan 1–30', 'Kuadrat & Akar Kuadrat'],
    ['Bilangan Pangkat Tiga (Kubik) dan Akar Pangkat Tiga Volume Kubus', 'menghitung panjang rusuk kubus dari volume menggunakan akar pangkat tiga', 'Kubik & Akar Kubik'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'VI', '1 (Ganjil)', [
    ['Operasi Hitung Campuran Bilangan Bulat Positif dan Negatif', 'menyelesaikan soal cerita selisih suhu, kedalaman laut, dan skor kuis', 'Campuran Bilangan Bulat'],
    ['Operasi Campuran Pecahan, Desimal dan Persen dalam Soal HOTS', 'mengintegrasikan berbagai bentuk pecahan pada permasalahan perdagangan', 'HOTS Pecahan & Persen'],
    ['Bilangan Rasional, Rasio Senilai dan Skala Perbandingan Senilai', 'memecahkan masalah perbandingan tiga kuantitas dan diskon bertingkat', 'Rasio & Diskon'],
  ]],
  ['mtk-bil', 'matematika', 'Bilangan', 'VI', '2 (Genap)', [
    ['Pemecahan Masalah Numerasi Kontekstual Aritmetika Sosial (Untung-Rugi)', 'menghitung harga beli, harga jual, persentase untung, rugi, dan bunga dasar', 'Aritmetika Sosial SD'],
    ['Rasio Kecepatan, Debit dan Perbandingan Berbalik Nilai Sederhana', 'menyelesaikan masalah waktu tempuh dan jumlah pekerja pada proyek kelas', 'Perbandingan Lanjut'],
    ['Uji Kompetensi Numerasi Terpadu Persiapan Asesmen Akhir Jenjang SD', 'memecahkan soal multi-langkah AKM numerasi lintas konteks kehidupan nyata', 'AKM Numerasi Kelas VI'],
  ]],

  // ================= MATEMATIKA — ALJABAR =================
  ['mtk-alj', 'matematika', 'Aljabar', 'I', '1 (Ganjil)', [
    ['Pola Warna dan Bentuk Geometri Berulang (AB-AB & ABC-ABC)', 'mengidentifikasi dan melanjutkan pola deretan benda dua dan tiga unsur', 'Pola Warna Berulang'],
    ['Mengisi Bilangan yang Hilang pada Barisan Hitung Maju 1–10', 'menentukan angka tepat di antara atau sesudah deret bilangan urut', 'Bilangan Hilang 1–10'],
    ['Makna Tanda Sama Dengan (=) sebagai Keseimbangan Banyak Benda', 'menyamakan jumlah kelereng di kiri dan kanan papan timbangan mainan', 'Makna Sama Dengan (=)'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'I', '2 (Genap)', [
    ['Pola Hitung Loncat 2 dan Loncat 5 sampai Bilangan 30', 'melengkapi barisan bilangan meloncat secara teratur menggunakan papan angka', 'Hitung Loncat 2 & 5'],
    ['Kalimat Penjumlahan Terbuka Sederhana (Kotak Kosong) 1–20', 'menemukan bilangan pengisi kotak kosong agar kalimat penjumlahan bernilai benar', 'Kotak Kosong Penjumlahan'],
    ['Pola Gerak dan Tepuk Irama Berulang Menghubungkan Bilangan', 'menerjemahkan pola tepukan tangan teratur ke dalam urutan angka', 'Pola Irama Bilangan'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'II', '1 (Ganjil)', [
    ['Pola Bilangan Membesar dan Mengecil Teratur hingga 100', 'menemukan selisih tetap antarbilangan pada barisan naik maupun turun', 'Pola Naik & Turun'],
    ['Kalimat Matematika Pengurangan dengan Nilai Belum Diketahui', 'mencari nilai kotak kosong pada operasi pengurangan bilangan dua digit', 'Persamaan Pengurangan'],
    ['Hubungan Kebalikan Antara Penjumlahan dan Pengurangan (Fact Family)', 'menulis empat kalimat matematika terkait dari tiga bilangan yang sama', 'Keluarga Fakta Bilangan'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'II', '2 (Genap)', [
    ['Pola Susunan Benda Bertambah Berdasarkan Gambar Berseri', 'menggambarkan suku keempat dan kelima dari susunan blok bertambah', 'Pola Susunan Blok'],
    ['Kesetaraan Nilai Timbangan Dua Lengan dengan Benda Kelas', 'menyeimbangkan massa penghapus dan kubus satuan untuk memahami persamaan', 'Timbangan Persamaan'],
    ['Menyusun Kalimat Matematika dari Soal Cerita Dua Langkah Awal', 'menuliskan ekspresi hitung untuk persoalan penjumlahan dan pengurangan berurutan', 'Kalimat Matematika Cerita'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'III', '1 (Ganjil)', [
    ['Sifat Komutatif dan Asosiatif pada Penjumlahan dan Perkalian', 'menggunakan pertukaran posisi bilangan untuk mempermudah perhitungan cepat', 'Sifat Operasi Hitung'],
    ['Kalimat Perkalian dan Pembagian dengan Faktor yang Hilang', 'menemukan bilangan pengali atau pembagi yang hilang dalam tabel perkalian', 'Faktor Hilang Perkalian'],
    ['Pola Bilangan Hitung Loncat 6, 7, 8 dan 9 dalam Tabel Bilangan', 'mengamati pola keteraturan kelipatan angka dalam kotak seratus', 'Pola Kelipatan Bilangan'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'III', '2 (Genap)', [
    ['Pola Gambar Konfigurasi Segitiga dan Persegi Bertingkat', 'menghitung banyak koin atau titik pada susunan pola tingkat 1 hingga tingkat 5', 'Konfigurasi Titik Pola'],
    ['Kalimat Matematika Berkaitan dengan Pembagian Sama Rata', 'merumuskan kalimat pembagian dari situasi pengelompokan benda kelas', 'Model Kalimat Pembagian'],
    ['Tabel Masukan-Keluaran (Input-Output) Aturan Tambah dan Kali', 'menemukan aturan mesin bilangan sederhana dari pasangan angka tabel', 'Mesin Aturan Bilangan'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'IV', '1 (Ganjil)', [
    ['Pola Gambar Mengecil dan Membesar pada Susunan Persegi Satuan', 'merumuskan aturan perubahan luas susunan ubin dari satu tahap ke tahap berikutnya', 'Pola Ubin Persegi'],
    ['Menyelesaikan Persamaan Perkalian dan Pembagian Nilai Belum Diketahui', 'menemukan nilai simbol huruf atau kotak kosong pada operasi kali-bagi', 'Persamaan Kali-Bagi'],
    ['Sifat Distributif Perkalian Terhadap Penjumlahan untuk Hitung Cepat', 'memecah bilangan besar menjadi puluhan-satuan agar mudah dikalikan', 'Sifat Distributif'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'IV', '2 (Genap)', [
    ['Rasio Sederhana Dua Besaran dalam Kehidupan Sehari-Hari', 'menuliskan perbandingan jumlah siswa laki-laki dan perempuan atau bahan kue', 'Konsep Rasio Awal'],
    ['Mengenal Penggunaan Huruf/Simbol Variabel dalam Rumus Keliling', 'mewakili panjang dan lebar bangun dengan huruf p dan l secara bermakna', 'Simbol Variabel Rumus'],
    ['Pola Bilangan Aritmetika Bertingkat Satu pada Soal Kontekstual', 'memprediksi jumlah kursi baris ke-10 pada susunan gedung pertunjukan', 'Barisan Aritmetika SD'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'V', '1 (Ganjil)', [
    ['Rasio Bagian Terhadap Bagian dan Bagian Terhadap Keseluruhan', 'memecahkan soal perbandingan resep minuman, cat warna, dan campuran adonan', 'Rasio Bagian-Keseluruhan'],
    ['Persamaan Linier Satu Variabel Sederhana dengan Metode Keseimbangan', 'menentukan nilai x pada persamaan ax + b = c melalui model timbangan', 'Persamaan Satu Variabel'],
    ['Pola Bilangan Segitiga, Persegi dan Bilangan Fibonacci Awal', 'menyelidiki aturan suku ke-n pada barisan bilangan istimewa', 'Barisan Bilangan Istimewa'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'V', '2 (Genap)', [
    ['Laju Perubahan dan Perbandingan Senilai pada Harga Satuan Barang', 'menentukan harga 12 buku jika diketahui harga 3 buku secara proporsional', 'Harga Satuan Proporsional'],
    ['Membaca dan Menggambar Titik pada Sistem Koordinat Kartesius Kuadran I', 'menentukan posisi (x, y) benda pada peta grid koordinat sekolah', 'Koordinat Kartesius SD'],
    ['Menulis Ekspresi Aljabar Sederhana dari Soal Umur dan Jumlah Benda', 'menyatakan hubungan dua kuantitas menggunakan kalimat matematika bersimbol', 'Ekspresi Aljabar Cerita'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'VI', '1 (Ganjil)', [
    ['Perbandingan Senilai dan Skala Peta Provinsi/Denah Gedung', 'menghitung jarak sebenarnya maupun jarak pada peta menggunakan skala rasio', 'Skala Peta & Denah'],
    ['Hubungan Kecepatan, Jarak dan Waktu dalam Grafik Linier Sederhana', 'membaca grafik jarak terhadap waktu dan menyelesaikan soal berpapasan dasar', 'Grafik Kecepatan-Waktu'],
    ['Generalisasi Aturan Pola Batang Korek Api Membentuk Rumus Suku ke-n', 'menurunkan rumus umum jumlah lidi pada pola rantai segi banyak', 'Rumus Suku Pola'],
  ]],
  ['mtk-alj', 'matematika', 'Aljabar', 'VI', '2 (Genap)', [
    ['Pemecahan Masalah Perbandingan Berbalik Nilai Sederhana', 'menyelesaikan persoalan waktu selesai pekerjaan bila jumlah pekerja bertambah', 'Perbandingan Berbalik Nilai'],
    ['Aljabar Terpadu pada Soal AKM Numerasi Bangun dan Bilangan', 'menerapkan pemodelan persamaan sederhana untuk masalah optimasi anggaran', 'Pemodelan Aljabar HOTS'],
    ['Penerapan Koordinat dan Transformasi Geser Sederhana pada Bidang Grid', 'menggambar pergeseran bangun datar pada koordinat Kartesius kuadran I', 'Translasi Bidang Koordinat'],
  ]],

  // ================= MATEMATIKA — PENGUKURAN =================
  ['mtk-uku', 'matematika', 'Pengukuran', 'I', '1 (Ganjil)', [
    ['Membandingkan Panjang-Pendek dan Tinggi-Rendah Secara Langsung', 'menjajarkan dua benda kelas untuk menentukan mana yang lebih panjang atau tinggi', 'Panjang & Tinggi Benda'],
    ['Mengukur Panjang Benda Kelas Menggunakan Satuan Tidak Baku (Jengkal & Klip)', 'mengukur panjang meja dan buku dengan jengkal tangan serta klip kertas', 'Satuan Tidak Baku'],
    ['Membandingkan Berat-Ringan Benda dengan Timbangan Gantungan Sederhana', 'menentukan benda lebih berat atau lebih ringan melalui percobaan langsung', 'Berat-Ringan Fase A'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'I', '2 (Genap)', [
    ['Mengenal Urutan Waktu: Pagi, Siang, Sore, Malam dan Nama Hari', 'mengurutkan kegiatan harian berdasarkan waktu dan membaca kalender mingguan', 'Urutan Waktu & Hari'],
    ['Membandingkan Isi Wadah (Penuh, Setengah, Kosong) Secara Langsung', 'menuang air antar botol atau gelas untuk mengenali volume sederhana', 'Volume Wadah Awal'],
    ['Mengenal Durasi Kegiatan Lama vs Sebentar dalam Keseharian', 'membandingkan lama waktu mencuci tangan dengan lama waktu belajar di sekolah', 'Durasi Kegiatan Anak'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'II', '1 (Ganjil)', [
    ['Mengukur Panjang Benda Menggunakan Penggaris (Sentimeter dan Meter)', 'membaca skala nol pada penggaris dan mengonversi 1 m = 100 cm', 'Penggaris cm & Meter'],
    ['Mengukur Berat Benda dalam Satuan Kilogram (kg) dan Gram (g)', 'membaca jarum timbangan pasar sederhana pada penimbangan buah atau buku', 'Timbangan kg & Gram'],
    ['Memilih Alat Ukur Panjang dan Berat yang Tepat Sesuai Objek', 'menentukan kapan memakai penggaris, meteran kain, atau timbangan badan', 'Memilih Alat Ukur'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'II', '2 (Genap)', [
    ['Membaca Jam Analog (Jarum Jam Tepat dan Setengah Jam)', 'menunjukkan pukul tepat dan pukul setengah dengan memutar model jam karton', 'Jam Analog Tepat-Setengah'],
    ['Menentukan Nama Bulan, Jumlah Hari dalam Bulan dan Kalender Tahunan', 'membaca tanggal penting nasional pada kalender dan menghitung selisih hari', 'Kalender & Nama Bulan'],
    ['Menaksir Panjang Meja, Papan Tulis dan Tinggi Teman Lalu Mengukurnya', 'membandingkan hasil taksiran dengan pengukuran baku meteran pita', 'Taksiran Panjang Benda'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'III', '1 (Ganjil)', [
    ['Konversi Satuan Panjang (km, m, cm, mm) dalam Soal Jarak Tempuh', 'mengubah antarsatuan panjang menggunakan tangga satuan secara tepat', 'Konversi Satuan Panjang'],
    ['Konversi Satuan Massa (kg, ons/hg, gram) pada Penimbangan Bahan', 'menyelesaikan penjumlahan dan pengurangan berat barang belanja', 'Konversi Satuan Berat'],
    ['Menghitung Lama Waktu Kegiatan dalam Jam dan Menit (Jam Analog & Digital)', 'menentukan durasi belajar atau perjalanan jika waktu mulai dan selesai diketahui', 'Durasi Jam & Menit'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'III', '2 (Genap)', [
    ['Menghitung Keliling Bangun Datar Menggunakan Satuan Baku dan Tidak Baku', 'menjumlahkan panjang seluruh sisi persegi, persegi panjang, dan segitiga', 'Keliling Bangun Datar'],
    ['Menaksir dan Mengukur Luas Bidang Datar Menggunakan Persegi Satuan', 'menghitung banyak ubin persegi satuan yang menutupi permukaan kertas', 'Luas Persegi Satuan'],
    ['Mengenal Satuan Volume Cairan Liter dan Mililiter pada Kemasan', 'membandingkan isi botol minuman kemasan 250 ml, 600 ml, dan 1 liter', 'Satuan Liter & Mililiter'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'IV', '1 (Ganjil)', [
    ['Menghitung Luas Persegi, Persegi Panjang dan Bangun Gabungan', 'menerapkan rumus luas dan memecahkan soal ukuran ubin lantai ruangan', 'Luas Bangun Datar'],
    ['Menghitung Volume Kubus dan Balok Menggunakan Kubus Satuan', 'menemukan hubungan panjang × lebar × tinggi dari susunan kubus satuan', 'Volume Kubus Satuan'],
    ['Mengukur dan Menggambar Besar Sudut Menggunakan Busur Derajat', 'menentukan sudut lancip, siku-siku (90°), dan tumpul pada benda sekitar', 'Pengukuran Sudut Busur'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'IV', '2 (Genap)', [
    ['Keliling dan Luas Segitiga, Jajar Genjang dan Trapesium Dasar', 'menghitung luas bangun datar segi empat dan segitiga dari panjang alas dan tinggi', 'Luas Segitiga & Segiempat'],
    ['Hubungan Antar Satuan Waktu: Abad, Dasawarsa, Windu, Tahun dan Bulan', 'mengonversi satuan waktu sejarah dan menghitung usia bangunan', 'Satuan Waktu Panjang'],
    ['Satuan Luas Hektare, Meter Persegi dan Sentimeter Persegi dalam Konteks Lahan', 'mengubah ukuran luas pekarangan dan kebun sekolah secara akurat', 'Konversi Satuan Luas'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'V', '1 (Ganjil)', [
    ['Keliling dan Luas Gabungan Segi Banyak dalam Proyek Denah Taman', 'memecah bentuk L atau T menjadi bangun sederhana untuk dihitung keliling dan luasnya', 'Luas Bangun Gabungan'],
    ['Menghitung Besar Sudut pada Segitiga, Segi Empat dan Jarum Jam', 'menerapkan sifat jumlah sudut dalam segitiga 180° dan segi empat 360°', 'Sudut Segitiga & Jam'],
    ['Hubungan Antar Satuan Volume: Meter Kubik (m³), dm³/Liter dan cm³/mL', 'mengonversi satuan volume tangki air dan akuarium kelas', 'Konversi Satuan Volume'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'V', '2 (Genap)', [
    ['Keliling Lingkaran dan Penerapannya pada Roda serta Lintasan Lari', 'menggunakan nilai pi (22/7 atau 3,14) untuk menghitung keliling benda bulat', 'Keliling Lingkaran'],
    ['Menghitung Kecepatan Rata-Rata, Jarak Tempuh dan Waktu Perjalanan', 'memecahkan soal perjalanan sepeda atau kendaraan antarkota', 'Kecepatan & Jarak'],
    ['Konsep Debit Air, Volume dan Waktu Pengisian Bak Penampung', 'menghitung waktu pengisian galon atau kolam berdasarkan debit keran', 'Debit Air Kontekstual'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'VI', '1 (Ganjil)', [
    ['Luas Lingkaran, Luas Juring Sederhana dan Bangun Gabungan Lingkaran', 'menghitung luas permukaan meja bundar, taman lingkaran, dan setengah lingkaran', 'Luas Lingkaran'],
    ['Luas Permukaan Kubus, Balok dan Prisma Segitiga Tegak', 'menjumlahkan seluruh luas sisi pada jaring-jaring bangun ruang', 'Luas Permukaan Ruang'],
    ['Volume Tabung dan Prisma Segitiga dalam Konteks Kemasan Kaleng', 'menghitung isi wadah berbentuk tabung dan prisma tegak secara tepat', 'Volume Tabung & Prisma'],
  ]],
  ['mtk-uku', 'matematika', 'Pengukuran', 'VI', '2 (Genap)', [
    ['Volume Limas, Kerucut dan Bola Sederhana dengan Eksperimen Takaran', 'membandingkan volume kerucut dan tabung berjari-jari serta tinggi sama', 'Volume Limas & Kerucut'],
    ['Luas Permukaan dan Volume Gabungan Bangun Ruang (Tugu, Kapsul, Tenda)', 'memecahkan masalah kontekstual mengecat dan mengisi dua bangun ruang terpadu', 'Bangun Ruang Gabungan'],
    ['Evaluasi Terpadu Pengukuran Panjang, Waktu, Sudut, Luas dan Volume', 'menyelesaikan soal pemecahan masalah pengukuran tingkat akhir jenjang SD', 'Asesmen Pengukuran VI'],
  ]],

  // ================= MATEMATIKA — GEOMETRI =================
  ['mtk-geo', 'matematika', 'Geometri', 'I', '1 (Ganjil)', [
    ['Mengenal Bangun Datar Segitiga, Segiempat dan Lingkaran di Kelas', 'menunjukkan bentuk pintu, jendela, penggaris segitiga, dan jam dinding', 'Bentuk Datar Sekitar'],
    ['Mengelompokkan Bangun Ruang Bola, Kubus, Balok dan Tabung', 'menyortir benda nyata seperti dadu, bola sepak, kaleng susu, dan kotak pensil', 'Bangun Ruang Konkret'],
    ['Mengenal Posisi Benda: Atas–Bawah, Depan–Belakang, Kiri–Kanan', 'mendeskripsikan letak benda di ruang kelas menggunakan kata posisi yang tepat', 'Posisi & Arah Ruang'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'I', '2 (Genap)', [
    ['Menyusun dan Mengurai Gambar Kreatif (Tangram) dari Bangun Datar', 'menggabungkan segitiga dan persegi membentuk gambar rumah, perahu, atau ikan', 'Kreasi Tangram Awal'],
    ['Membedakan Sisi Lurus dan Sisi Lengkung pada Benda Sehari-Hari', 'mengidentifikasi benda yang dapat menggelinding versus benda yang hanya bergeser', 'Sisi Lurus & Lengkung'],
    ['Menjiplak Sisi Bangun Ruang untuk Menemukan Bentuk Bangun Datar', 'menemukan persegi dari cap sisi dadu dan lingkaran dari alas gelas', 'Jejak Bangun Ruang'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'II', '1 (Ganjil)', [
    ['Mengenal Unsur Ruas Garis, Sisi dan Titik Sudut pada Bangun Datar', 'menghitung banyak sisi dan sudut pada segitiga, persegi, dan segi lima', 'Ruas Garis & Sudut'],
    ['Mengenal Ruas Garis pada Bangun Ruang Kubus, Balok, Prisma dan Limas', 'menunjukkan rusuk, sisi, dan titik sudut pada kerangka lidi bangun ruang', 'Rusuk Bangun Ruang'],
    ['Pola Barisan Bangun Datar dan Bangun Ruang Berdasarkan Bentuk', 'melanjutkan urutan susunan bangun datar secara tepat dan teratur', 'Pola Bangun Geometri'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'II', '2 (Genap)', [
    ['Mengenal Bangun Segi Lima, Segi Enam dan Setengah Lingkaran', 'mengidentifikasi ciri banyak sisi dan sudut pada berbagai bangun datar beraturan', 'Segi Banyak Sederhana'],
    ['Membentuk Pengubinan (Teselasi) Sederhana Tanpa Celah dengan Kertas Warna', 'menutup bidang kertas menggunakan pola persegi dan segitiga sama sisi', 'Pengubinan Bidang Datar'],
    ['Membaca Rute Kiri-Kanan dan Lurus pada Peta Grid Sederhana', 'memberi instruksi belok kiri atau kanan untuk memindahkan pion di peta kelas', 'Navigasi Peta Kelas'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'III', '1 (Ganjil)', [
    ['Mengidentifikasi Garis Sejajar, Garis Berpotongan dan Garis Tegak Lurus', 'mengamati rel kereta, persimpangan jalan, dan bingkai jendela kelas', 'Hubungan Dua Garis'],
    ['Mengenal Jenis Sudut Siku-Siku, Lancip dan Tumpul pada Benda Sekitar', 'menggunakan pojok kertas siku-siku untuk menguji jenis sudut di kelas', 'Klasifikasi Jenis Sudut'],
    ['Membedakan Ciri Persegi dan Persegi Panjang Berdasarkan Panjang Sisi', 'membandingkan kesamaan dan perbedaan panjang keempat sisi serta sudutnya', 'Persegi & Persegi Panjang'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'III', '2 (Genap)', [
    ['Mengenal Jenis-Jenis Segitiga Berdasarkan Panjang Sisi (Sama Sisi, Sama Kaki, Sembarang)', 'mengukur sisi segitiga kertas lalu mengelompokkannya sesuai jenisnya', 'Klasifikasi Segitiga'],
    ['Menemukan Simetri Lipat dan Sumbu Simetri Bangun Datar', 'melipat kertas berbentuk kupu-kupu, persegi, dan layang-layang menjadi dua bagian sama', 'Simetri Lipat Fase B'],
    ['Menghitung Simetri Putar pada Bangun Datar Beraturan', 'memutar bangun persegi dan segitiga sama sisi pada bingkai karton', 'Simetri Putar Dasar'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'IV', '1 (Ganjil)', [
    ['Mengenal Segi Banyak Beraturan dan Segi Banyak Tidak Beraturan', 'membedakan ciri panjang sisi dan besar sudut pada segi banyak', 'Segi Banyak Beraturan'],
    ['Mengidentifikasi Sifat-Sifat Belah Ketupat, Layang-Layang dan Trapesium', 'membandingkan panjang sisi sejajar, diagonal, dan simetri bangun segi empat', 'Ragam Segi Empat'],
    ['Pencerminan Bangun Datar Sederhana Terhadap Garis Cermin Vertikal-Horizontal', 'menggambar bayangan bangun datar di seberang sumbu cermin pada kertas berpetak', 'Pencerminan Bidang'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'IV', '2 (Genap)', [
    ['Membandingkan Ciri Unsur Bangun Ruang Prisma, Limas, Tabung dan Kerucut', 'mendata jumlah sisi, rusuk, dan titik sudut beragam model bangun ruang', 'Unsur Bangun Ruang'],
    ['Pengubinan Bidang Datar Gabungan dan Proyek Pola Motif Batik Geometri', 'merancang pola ubin lantai dari dua jenis bangun datar tanpa ruang kosong', 'Pengubinan Gabungan'],
    ['Menentukan Rute Denah Lokasi Menggunakan Arah Mata Angin 8 Penjuru', 'menggambar denah lingkungan rumah ke sekolah lengkap dengan legenda arah', 'Denah 8 Arah Angin'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'V', '1 (Ganjil)', [
    ['Menganalisis Ciri Lengkap Kubus dan Balok (Diagonal Sisi dan Diagonal Ruang)', 'menggambar kerangka balok dan mengidentifikasi rusuk-rusuk yang sejajar', 'Struktur Kubus & Balok'],
    ['Mengkonstruksi Berbagai Pola Jaring-Jaring Kubus (11 Pola Baku)', 'menguji rangkaian 6 persegi yang dapat dilipat tepat membentuk kubus tertutup', '11 Pola Jaring Kubus'],
    ['Menggambar Visualisasi Susunan Kubus Satuan dari Arah Depan, Samping dan Atas', 'merekonstruksi tampak tiga arah dari bangunan balok bertingkat', 'Proyeksi Tampak Ruang'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'V', '2 (Genap)', [
    ['Mengidentifikasi Unsur Lingkaran: Titik Pusat, Jari-Jari, Diameter, Busur & Tali Busur', 'menggunakan jangka untuk melukis lingkaran dan memberi label unsur-unsurnya', 'Unsur-Unsur Lingkaran'],
    ['Jaring-Jaring Prisma Segitiga, Limas Segiempat, Tabung dan Kerucut', 'membuat prototipe kemasan produk berbentuk tabung dan limas dari karton', 'Jaring Ruang Lanjut'],
    ['Menentukan Jarak dan Rute Optimal pada Grid Koordinat Sekolah', 'menghitung jarak langkah horizontal-vertikal antar dua titik lokasi', 'Navigasi Koordinat'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'VI', '1 (Ganjil)', [
    ['Menganalisis Sifat Simetri, Juring, Tembereng dan Apotema Lingkaran', 'mengidentifikasi bagian dalam lingkaran pada jam dinding dan roda sepeda', 'Geometri Lingkaran Lanjut'],
    ['Mengurai Bangun Ruang Kompleks Menjadi Gabungan Ruang Dasar', 'mengamati bentuk bangunan masjid, tenda pramuka, dan roket mainan', 'Komposisi Bangun Ruang'],
    ['Sudut Pada Garis Lurus (Berpelurus 180°) dan Garis Saling Berpotongan', 'menemukan besar sudut bertolak belakang dan berpenyiku tanpa busur', 'Hubungan Sudut Garis'],
  ]],
  ['mtk-geo', 'matematika', 'Geometri', 'VI', '2 (Genap)', [
    ['Menggambar Bangun Datar Hasil Pencerminan dan Putaran pada Koordinat', 'memetakan koordinat bayangan bangun segitiga dan persegi panjang', 'Transformasi Geometri SD'],
    ['Kesebangunan Awal Dua Bangun Datar pada Pembesaran Foto atau Denah', 'menentukan panjang sisi bangun yang diperbesar dua kali lipat secara proporsional', 'Pembesaran Bangun Datar'],
    ['Proyek Miniatur Arsitektur Kelas Menggunakan Gabungan Bangun Ruang', 'merancang maket bangunan ramah lingkungan dan mempresentasikan unsurnya', 'Maket Geometri Ruang'],
  ]],

  // ================= MATEMATIKA — ANALISIS DATA DAN PELUANG =================
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'I', '1 (Ganjil)', [
    ['Mengelompokkan Data Benda Kelas Menurut Warna dan Jenisnya', 'menghitung banyak pensil, penghapus, dan penggaris lalu mencatatnya dalam daftar', 'Sortir Data Benda'],
    ['Membaca Daftar Sederhana Buah Favorit Siswa Kelas I', 'menjawab pertanyaan benda mana yang paling disukai dan paling sedikit disukai', 'Membaca Daftar Data'],
    ['Mengenal Kejadian Pasti Terjadi dan Tidak Mungkin Terjadi di Sekitar', 'membedakan peristiwa nyata seperti matahari terbit dan ikan berjalan di darat', 'Kejadian Pasti & Mustahil'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'I', '2 (Genap)', [
    ['Membuat Piktogram Sederhana 1 Gambar Mewakili 1 Anak', 'menempelkan stiker gambar buah atau hewan sesuai pilihan teman sekelas', 'Piktogram Stiker Kelas'],
    ['Membandingkan Selisih Banyak Data dari Dua Kategori Piktogram', 'menghitung berapa lebih banyak siswa penyuka mangga daripada pisang', 'Selisih Data Sederhana'],
    ['Mengenal Kejadian Mungkin Terjadi pada Permainan Lempar Koin Awal', 'menebak sisi gambar atau angka sebelum koin dilemparkan guru', 'Tebakan Koin Dasar'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'II', '1 (Ganjil)', [
    ['Mengumpulkan Data Melalui Survei Singkat Kelas Menggunakan Turus (Tally)', 'mencatat suara pemilihan ketua regu atau piket kelas dengan tanda garis turus', 'Pencatatan Turus Kelas'],
    ['Menyajikan Data Hasil Turus ke dalam Tabel Frekuensi Sederhana', 'mengubah hitungan turus menjadi angka pada tabel dua kolom yang rapi', 'Tabel Frekuensi Awal'],
    ['Menafsirkan Informasi Utama dari Tabel Kegiatan Ekstrakurikuler', 'menemukan jumlah seluruh responden dan kategori terbanyak-tersedikit', 'Membaca Tabel Sederhana'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'II', '2 (Genap)', [
    ['Membaca Diagram Gambar (Piktogram) Skala 1 Gambar = 2 Orang', 'menghitung nilai sebenarnya pada piktogram ketika satu simbol mewakili dua data', 'Piktogram Skala 2'],
    ['Menyusun Diagram Batang Vertikal Sederhana Menggunakan Kertas Berpetak', 'mewarnai kolom tinggi batang sesuai data jumlah buku yang dibaca teman', 'Diagram Batang Awal'],
    ['Membandingkan Peluang Terambilnya Kelereng Warna dari Kantong Tertutup', 'memprediksi warna kelereng mana yang lebih berpeluang besar terambil', 'Peluang Kantong Kelereng'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'III', '1 (Ganjil)', [
    ['Merancang Kuesioner Mini dan Mengumpulkan Data Tinggi atau Sepatu Siswa', 'melakukan pendataan ukuran sepatu teman sekelas secara tertib dan akurat', 'Survei Ukuran Kelas'],
    ['Menyajikan Data dalam Diagram Gambar dengan Skala Kelipatan 5 atau 10', 'menggambar simbol representatif pada piktogram dengan keterangan skala jelas', 'Piktogram Skala 5 & 10'],
    ['Mengurutkan Data Mentah dari Nilai Terkecil hingga Terbesar', 'menyusun daftar nilai ulangan atau tinggi badan agar mudah dibaca', 'Mengurutkan Data Mentah'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'III', '2 (Genap)', [
    ['Membaca dan Menafsirkan Diagram Batang Vertikal dan Horizontal', 'membandingkan selisih antar batang dan mencari jumlah data gabungan', 'Diagram Batang Fase B'],
    ['Mengenali Skala Kejadian Peluang: Pasti, Mungkin Besar, Mungkin Kecil, Mustahil', 'menempatkan contoh kejadian sehari-hari pada garis skala peluang', 'Skala Peluang Kejadian'],
    ['Percobaan Putaran Roda Warna (Spinner) untuk Mencatat Hasil Frekuensi', 'memutar spinner 20 kali dan mencatat warna yang paling sering muncul', 'Eksperimen Roda Putar'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'IV', '1 (Ganjil)', [
    ['Mengolah Data Ukuran Berat atau Hasil Panen ke dalam Tabel dan Diagram Batang', 'menentukan sumbu datar, sumbu tegak, serta skala interval yang tepat', 'Konstruksi Diagram Batang'],
    ['Menentukan Modus (Data Paling Sering Muncul) dari Daftar dan Diagram', 'mengidentifikasi kategori dengan frekuensi tertinggi dalam suatu survei', 'Konsep Modus Data'],
    ['Memprediksi Kemungkinan Muncul Mata Dadu pada 30 Kali Pelemparan', 'membandingkan peluang teoritis sederhana dan hasil percobaan kelompok', 'Peluang Dadu Sederhana'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'IV', '2 (Genap)', [
    ['Membaca Diagram Garis Perubahan Suhu atau Tinggi Kecambah Harian', 'mengamati kenaikan dan penurunan garis tren data dari hari ke hari', 'Diagram Garis Awal'],
    ['Menarik Kesimpulan dan Rekomendasi Keputusan dari Data Kelas', 'menggunakan data diagram peminjaman buku untuk menyarankan koleksi baru', 'Keputusan Berbasis Data'],
    ['Menentukan Ruang Sampel Sederhana Lemparan Dua Koin Logam', 'mendaftar seluruh pasangan hasil yang mungkin muncul (AA, AG, GA, GG)', 'Ruang Sampel Dua Koin'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'V', '1 (Ganjil)', [
    ['Menghitung Nilai Rata-Rata (Mean) dari Sekumpulan Data Nilai Siswa', 'menjumlahkan seluruh data lalu membaginya dengan banyaknya data secara tepat', 'Menghitung Rata-Rata Mean'],
    ['Menentukan Nilai Tengah (Median) pada Data Ganjil dan Data Genap', 'mengurutkan data terlebih dahulu untuk menemukan titik tengah data', 'Median Data Terurut'],
    ['Menyajikan dan Membandingkan Data dengan Diagram Batang Ganda', 'membandingkan data dua kelas atau dua semester dalam satu diagram berpasangan', 'Diagram Batang Ganda'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'V', '2 (Genap)', [
    ['Membaca dan Membuat Diagram Lingkaran Persen serta Derajat Dasar', 'mengubah frekuensi data menjadi besar sudut pusat 360° dan persentase 100%', 'Diagram Lingkaran Awal'],
    ['Menghitung Peluang Kejadian Tunggal dalam Bentuk Pecahan dan Persen', 'menentukan rasio kejadian diinginkan terhadap seluruh ruang sampel dadu atau kartu', 'Peluang Pecahan & Persen'],
    ['Membedakan Permainan Adil (Fair) dan Tidak Adil Melalui Uji Peluang', 'menganalisis spinner atau dadu guna menilai apakah aturan main menguntungkan satu pihak', 'Uji Keadilan Permainan'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'VI', '1 (Ganjil)', [
    ['Analisis Terpadu Mean, Median, Modus dan Jangkauan (Range) Data', 'memilih ukuran pemusatan data yang paling mewakili kondisi kelompok', 'Mean, Median & Modus'],
    ['Mengonversi Informasi Antar Diagram (Tabel, Batang, Garis dan Lingkaran)', 'menjawab soal penalaran ketika salah satu bagian diagram lingkaran tidak lengkap', 'Konversi Lintas Diagram'],
    ['Menghitung Peluang Kejadian Majemuk Sederhana (Dua Dadu atau Kartu Angka)', 'membuat tabel pasangan hasil lemparan dua dadu untuk menentukan peluang jumlah tertentu', 'Peluang Dua Dadu'],
  ]],
  ['mtk-dat', 'matematika', 'Analisis Data dan Peluang', 'VI', '2 (Genap)', [
    ['Menentukan Frekuensi Harapan dari Suatu Percobaan Peluang Berulang', 'memperkirakan berapa kali sisi dadu tertentu muncul dalam 120 kali lemparan', 'Frekuensi Harapan'],
    ['Proyek Riset Mini Sekolah: Pengumpulan, Analisis dan Infografis Data', 'melakukan survei masalah kebersihan atau literasi dan mempresentasikan rekomendasinya', 'Riset Statistika Sekolah'],
    ['Latihan Pemecahan Masalah AKM Statistika dan Ketidakpastian', 'mengevaluasi klaim grafik di media agar terhindar dari salah tafsir data', 'Literasi Data Kritis'],
  ]],

  // ================= BAHASA INDONESIA — MENYIMAK =================
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'I', '1 (Ganjil)', [
    ['Menyimak Bunyi Huruf Vokal-Konsonan dan Suku Kata Awal Benda Sekitar', 'mendengarkan pelafalan guru lalu menunjuk gambar benda berbunyi awal sama', 'Simak Bunyi & Suku Kata'],
    ['Menyimak Cerita Bergambar tentang Pengenalan Diri dan Keluarga', 'menyebutkan nama tokoh dan kejadian utama setelah mendengarkan dongeng pendek', 'Simak Cerita Diri'],
    ['Menyimak dan Mengikuti Dua Instruksi Lisan Guru dengan Tertib', 'melakukan gerakan atau mengambil alat kelas sesuai urutan petunjuk lisan', 'Simak Instruksi Lisan'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'I', '2 (Genap)', [
    ['Menyimak Fabel Hewan tentang Kerukunan dan Sikap Suka Menolong', 'menjawab pertanyaan siapa, di mana, dan pesan baik dari cerita hewan', 'Simak Fabel Kerukunan'],
    ['Membedakan Bunyi Kalimat Berita, Kalimat Tanya dan Kalimat Ajakan', 'mengidentifikasi intonasi kalimat ajakan dan pertanyaan dari rekaman dialog', 'Intonasi Kalimat Lisan'],
    ['Menyimak Lagu Anak Daerah dan Menemukan Kosakata Benda Alam', 'menyebutkan kata tentang alam atau tumbuhan dari lagu yang diperdengarkan', 'Simak Lagu Anak'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'II', '1 (Ganjil)', [
    ['Menyimak Teks Deskripsi Perasaan Senang, Sedih, Marah dan Kaget', 'mengidentifikasi penyebab perasaan tokoh berdasarkan cerita yang disimak', 'Simak Ungkapan Perasaan'],
    ['Menyimak Penjelasan Lisan Tentang Aturan Keselamatan di Rumah dan Jalan', 'menyebutkan tiga hal yang boleh dan tidak boleh dilakukan berdasarkan audio', 'Simak Aturan Aman'],
    ['Menyimak Kata Berimbuhan di- dan Kata Depan di dalam Kalimat Lisan', 'membedakan makna kata kerja pasif dengan penunjuk tempat saat didengarkan', 'Simak Kata Tempat & Aksi'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'II', '2 (Genap)', [
    ['Menyimak Cerita Rakyat Nusantara dan Menentukan Alur Awal-Tengah-Akhir', 'mengurutkan kembali peristiwa penting dari cerita rakyat yang dibacakan guru', 'Alur Cerita Rakyat'],
    ['Menyimak Petunjuk Cara Membuat Kerajinan Kertas Secara Bertahap', 'mencatat alat dan langkah pertama hingga terakhir dari penjelasan lisan', 'Simak Langkah Prosedur'],
    ['Menyimak Informasi Jadwal Kegiatan Sekolah dari Pengumuman Lisan', 'menemukan informasi hari, waktu, dan tempat acara pada pengumuman lisan', 'Simak Pengumuman Sekolah'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'III', '1 (Ganjil)', [
    ['Menyimak Cerita Persahabatan untuk Menemukan Ide Pokok Paragraf', 'mencatat gagasan utama dan gagasan pendukung dari dua paragraf bacaan lisan', 'Simak Ide Pokok'],
    ['Menyimak Puisi Anak Bertema Alam dan Merasakan Pilihan Kata Indahnya', 'menyebutkan makna kata kiasan sederhana serta pesan puisi yang disimak', 'Simak Puisi Anak'],
    ['Menyimak Teks Pengamatan Lingkungan dan Mengajukan Pertanyaan 5W+1H', 'menyusun pertanyaan apa, siapa, dan mengapa berdasarkan berita audio singkat', 'Simak Berita 5W+1H'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'III', '2 (Genap)', [
    ['Menyimak Wawancara Sederhana tentang Profesi dan Kesehatan Lingkungan', 'mencatat informasi penting narasumber dalam format poin ringkas', 'Simak Wawancara Profesi'],
    ['Menyimak Teks Eksplanasi Lisan Proses Hujan dan Terjadinya Pelangi', 'menjelaskan urutan sebab akibat fenomena alam berdasarkan rekaman penjelasan', 'Simak Eksplanasi Alam'],
    ['Menyimak Pantun Nasihat dan Mengenali Sampiran serta Isi Pantun', 'membedakan baris sampiran dan nasihat utama saat mendengarkan pembacaan pantun', 'Simak Pantun Nasihat'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'IV', '1 (Ganjil)', [
    ['Menyimak Teks Narasi Tokoh Inspiratif dan Menyimpulkan Watak Tokoh', 'menemukan bukti ucapan atau tindakan yang menggambarkan sifat tokoh cerita', 'Simak Watak Tokoh'],
    ['Menyimak Informasi Homonim dan Makna Ganda dalam Percakapan Sehari-Hari', 'menentukan arti kata berhomonim sesuai konteks kalimat yang disimak', 'Simak Kata Homonim'],
    ['Menyimak Petunjuk Penggunaan Alat Kesehatan atau Keselamatan Listrik', 'menyebutkan langkah keamanan dan larangan dari panduan lisan narasumber', 'Simak Panduan Keselamatan'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'IV', '2 (Genap)', [
    ['Menyimak Teks Sejarah Uang, Barter dan Kebiasaan Menabung Sejak Dini', 'merangkum informasi penting teks informasional bertema literasi keuangan anak', 'Simak Literasi Keuangan'],
    ['Menyimak Dongeng Fantasi Nusantara dan Mengidentifikasi Majas Personifikasi', 'menemukan kalimat benda mati bertingkah laku seperti manusia dalam cerita', 'Simak Majas Cerita'],
    ['Menyimak Berita Radio/Video Anak Tentang Pelestarian Satwa Laut', 'membandingkan fakta utama dan pendapat pembawa acara pada tayangan berita', 'Simak Fakta & Pendapat'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'V', '1 (Ganjil)', [
    ['Menyimak Biografi Singkat Tokoh Penemu dan Menulis Catatan Peta Pikiran', 'merekam gagasan kunci riwayat hidup tokoh ke dalam bagan mind map', 'Simak Biografi Tokoh'],
    ['Menyimak Iklan Layanan Masyarakat Lisan dan Menilai Pesan Persuasifnya', 'menganalisis kalimat ajakan, fakta pendukung, dan sasaran iklan yang disimak', 'Simak Iklan Layanan'],
    ['Menyimak Cerita Legenda Daerah dan Menghubungkan Nilai Moralnya', 'mengevaluasi relevansi pesan moral cerita tradisional terhadap sikap siswa', 'Simak Nilai Legenda'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'V', '2 (Genap)', [
    ['Menyimak Pidato Anak Hari Pendidikan dan Mengidentifikasi Kalimat Ajakan', 'merangkum isi pembukaan, pesan inti, serta ajakan penutup dalam pidato', 'Simak Pidato Siswa'],
    ['Menyimak Diskusi Panel Kelas tentang Pencegahan Perundungan (Anti-Bullying)', 'mencatat pendapat setuju dan alasan logis dari dua pembicara berbeda', 'Simak Diskusi Anti-Bullying'],
    ['Menyimak Laporan Pengamatan Lingkungan untuk Memeriksa Kelengkapan Fakta', 'menilai apakah informasi lisan sudah menjawab pertanyaan siapa, kapan, dan bagaimana', 'Simak Audit Fakta'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'VI', '1 (Ganjil)', [
    ['Menyimak Teks Eksplanasi Ilmiah Lisan Tentang Energi Terbarukan Dunia', 'mengidentifikasi pernyataan umum, deret penjelas, dan interpretasi teks audio', 'Simak Eksplanasi Ilmiah'],
    ['Menyimak Cerpen Anak Bertema Empati Sosial dan Menganalisis Konfliknya', 'menguraikan masalah utama, klimaks, dan penyelesaian konflik pada cerita pendek', 'Simak Analisis Cerpen'],
    ['Menyimak Wawancara Tokoh Masyarakat dan Menyusun Ringkasan Berita', 'mengubah transkrip catatan simak menjadi paragraf berita yang padu', 'Simak Ringkasan Berita'],
  ]],
  ['bi-sim', 'bahasa-indonesia', 'Menyimak', 'VI', '2 (Genap)', [
    ['Menyimak Debat Santun Isu Penggunaan Gawai pada Usia Sekolah Dasar', 'menemukan argumen pro, argumen kontra, serta bukti pendukung yang disimak', 'Simak Debat Kritis'],
    ['Menyimak Pidato Perpisahan dan Apresiasi Gaya Bahasa Retoris Sederhana', 'mengidentifikasi ungkapan syukur, harapan, dan majas metafora dalam pidato', 'Simak Pidato Apresiasi'],
    ['Evaluasi Keterampilan Menyimak Kritis Teks Multigenre Akhir SD', 'menjawab soal analisis tersirat dari audio fiksi dan nonfiksi terpadu', 'Simak Kritis Fase C'],
  ]],

  // ================= BAHASA INDONESIA — MEMBACA DAN MEMIRSA =================
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'I', '1 (Ganjil)', [
    ['Membaca Huruf, Suku Kata Terbuka (ba-bi-bu-be-bo) dan Kata Benda Kelas', 'melafalkan suku kata dengan lantang serta mencocokkan kata dengan gambarnya', 'Membaca Suku Kata Awal'],
    ['Mengamati Ilustrasi Sampul Buku Cerita untuk Memprediksi Isi Cerita', 'menyebutkan tokoh dan dugaan peristiwa berdasarkan gambar sampul buku', 'Memirsa Sampul Buku'],
    ['Membaca Kalimat Sederhana Berpola Subjek–Predikat–Objek (S–P–O)', 'membaca lancar kalimat tiga sampai empat kata dengan jeda yang tepat', 'Kalimat S-P-O Dasar'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'I', '2 (Genap)', [
    ['Membaca Kata dengan Suku Kata Tertutup dan Kata Berawalan Ng-/Ny-', 'membaca kata seperti kucing, nyanyi, dan bunga dalam bacaan pendek', 'Suku Kata Campuran'],
    ['Memirsa Poster Kesehatan Cuci Tangan dan Menemukan Pesan Gambar', 'menjelaskan urutan gambar langkah mencuci tangan pada poster kelas', 'Memirsa Poster Sehat'],
    ['Mengenali Tanda Titik (.) dan Tanda Tanya (?) Saat Membaca Nyaring', 'berhenti sejenak pada tanda titik dan menaikkan nada di akhir kalimat tanya', 'Membaca Tanda Baca'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'II', '1 (Ganjil)', [
    ['Membaca Lancar Teks Narasi 3 Paragraf tentang Menjaga Kesehatan Mata', 'membaca teks dengan intonasi wajar serta menjawab pertanyaan isi bacaan', 'Bacaan Kesehatan Diri'],
    ['Menemukan Informasi Tersurat pada Grafik Gambar atau Jadwal Pelajaran', 'menggunakan jadwal piket dan tabel kegiatan untuk menjawab pertanyaan tepat', 'Memirsa Tabel & Jadwal'],
    ['Mengenal Kosakata Baru Tentang Hobi, Perasaan dan Aktivitas di Rumah', 'mengartikan kata baru menggunakan petunjuk gambar di buku cerita', 'Kosakata Baru Fase A'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'II', '2 (Genap)', [
    ['Membedakan Informasi Fakta dan Imajinasi dalam Buku Bacaan Anak', 'mengelompokkan cerita hewan berbicara sebagai fiksi dan buku tanaman sebagai fakta', 'Fakta vs Imajinasi'],
    ['Memirsa Komik Strip Empat Panel untuk Memahami Alur Cerita Lucu', 'menjelaskan hubungan gambar, balon kata, dan pesan humor antar panel komik', 'Memirsa Komik Anak'],
    ['Membaca Teks Prosedur Sederhana Menanam Biji dan Mengikuti Urutannya', 'memahami kata penghubung urutan seperti pertama, lalu, dan terakhir', 'Bacaan Teks Prosedur'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'III', '1 (Ganjil)', [
    ['Menemukan Gagasan Pokok dan Kalimat Penjelas pada Teks Informatif', 'menentukan kalimat utama di awal atau akhir paragraf bacaan anak', 'Ide Pokok Paragraf'],
    ['Memirsa Infografis Rambu Lalu Lintas dan Keselamatan Bersepeda', 'menafsirkan simbol warna merah, kuning, biru dan keterangan singkat infografis', 'Memirsa Infografis'],
    ['Mengenal Kata Berimbuhan Me-, Ber- dan Lawan Kata (Antonim) dalam Bacaan', 'menemukan pasangan kata berlawanan makna yang dipakai penulis cerita', 'Imbuhan & Antonim'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'III', '2 (Genap)', [
    ['Membaca Teks Eksplanasi Tentang Pekerjaan dan Produk Budaya Lokal', 'menjelaskan informasi baru tentang proses pembuatan batik atau gerabah tradisional', 'Bacaan Budaya Lokal'],
    ['Mencari Arti Kata Sulit Menggunakan Kamus Besar Bahasa Indonesia (KBBI) Anak', 'mengurutkan abjad kata kunci untuk menemukan definisi kata di kamus cetak/daring', 'Literasi Kamus SD'],
    ['Membaca Nyaring Dialog Drama Pendek dengan Ekspresi dan Pelafalan Jelas', 'memperhatikan tanda kutip langsung dan watak tokoh saat membaca naskah', 'Membaca Naskah Drama'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'IV', '1 (Ganjil)', [
    ['Membaca Teks Narasi dan Mengidentifikasi Kalimat Transitif serta Intransitif', 'membedakan kalimat berobjek dan tidak berobjek dalam paragraf bacaan', 'Transitif & Intransitif'],
    ['Membandingkan Informasi Dua Teks Bertema Sama (Teks Berita vs Infografis)', 'menemukan persamaan serta tambahan detail antara bacaan tulis dan gambar', 'Bandingkan Dua Sumber'],
    ['Menemukan Makna Kata Berimbuhan Ter-, Pe- dan Awalan Ber- dalam Bacaan', 'menjelaskan perubahan arti kata dasar setelah mendapat imbuhan', 'Makna Imbuhan Fase B'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'IV', '2 (Genap)', [
    ['Membaca Teks Bertema Kebudayaan Daerah dan Menilai Keakuratan Info', 'menggarisbawahi kalimat fakta utama dan membedakannya dari opini penulis', 'Fakta & Opini Bacaan'],
    ['Memahami Isi Puisi dan Rima Akhir Pada Syair serta Pantun Anak', 'menginterpretasi pesan moral puisi bertema persahabatan dan cinta alam', 'Interpretasi Puisi & Rima'],
    ['Memirsa Peta Perjalanan Wisata Edukasi dan Menguraikan Petunjuk Rute', 'membaca legenda peta, simbol bangunan, dan rute kunjungan museum daerah', 'Memirsa Peta Edukasi'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'V', '1 (Ganjil)', [
    ['Membaca Teks Biografi Pahlawan Pendidikan dan Menyusun Garis Waktu (Timeline)', 'mengurutkan tahun peristiwa penting kehidupan tokoh dalam lini masa visual', 'Timeline Biografi Tokoh'],
    ['Mengidentifikasi Majas Metafora, Simile dan Hiperbola pada Buku Cerita', 'menjelaskan makna kiasan yang memperindah gambaran suasana cerita', 'Majas Karya Sastra'],
    ['Membedah Bagian-Bagian Buku (Daftar Isi, Kata Pengantar dan Glosarium)', 'menggunakan indeks dan daftar isi untuk menemukan topik halaman secara cepat', 'Anatomi Buku Cetak'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'V', '2 (Genap)', [
    ['Membaca Kritis Teks Pengumuman, Surat Undangan Resmi dan Formulir', 'memeriksa ketepatan unsur pengirim, tujuan, tempat, dan bahasa baku surat', 'Literasi Surat & Formulir'],
    ['Memirsa Poster Kampanye Lingkungan dan Menilai Daya Tarik Visual-Bahasa', 'menganalisis kesesuaian gambar, slogan, dan informasi ajakan poster', 'Analisis Poster Kampanye'],
    ['Membandingkan Sudut Pandang Tokoh dalam Cerita Fiksi Anak', 'menelaah perbedaan perasaan tokoh utama dan tokoh pendamping pada satu konflik', 'Sudut Pandang Cerita'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'VI', '1 (Ganjil)', [
    ['Membaca Artikel Sains Populer dan Menemukan Hubungan Sebab-Akibat Tersirat', 'menyimpulkan dampak jangka panjang suatu fenomena dari bacaan ilmiah anak', 'Inferensi Teks Sains'],
    ['Memirsa Grafik dan Infografis Perbandingan Data Literasi Dunia', 'mengintegrasikan data angka grafik dengan penjelasan teks artikel', 'Literasi Teks Multimodal'],
    ['Menganalisis Unsur Intrinsik Lengkap Cerpen (Tema, Latar, Alur, Amanat)', 'menguraikan enam unsur pembangun karya fiksi secara sistematis', 'Unsur Intrinsik Cerpen'],
  ]],
  ['bi-bac', 'bahasa-indonesia', 'Membaca dan Memirsa', 'VI', '2 (Genap)', [
    ['Membaca Teks Argumentasi Remaja Awal dan Menguji Kekuatan Bukti Penulis', 'menilai apakah alasan penulis didukung data nyata atau hanya asumsi', 'Evaluasi Teks Argumentasi'],
    ['Mengenali Kesalahan Umum EYD V (Huruf Kapital, Kata Baku & Tanda Baca)', 'menyunting paragraf bacaan agar sesuai kaidah ejaan Bahasa Indonesia baku', 'Sunting EYD V Baku'],
    ['Latihan Pemahaman Bacaan Panjang AKM Literasi Lintas Teks', 'menarik kesimpulan komprehensif dari gabungan artikel, diagram, dan dialog', 'AKM Literasi Kelas VI'],
  ]],

  // ================= BAHASA INDONESIA — BERBICARA DAN MEMPRESENTASIKAN =================
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'I', '1 (Ganjil)', [
    ['Memperkenalkan Nama, Alamat Rumah dan Hobi di Depan Kelas dengan Santun', 'berbicara dengan volume suara terdengar jelas serta kontak mata sopan', 'Perkenalan Diri Santun'],
    ['Mengucapkan Kata Terima Kasih, Tolong, Maaf dan Permisi Saat Bermain Peran', 'mempraktikkan empat kata ajaib kesantunan dalam dialog singkat berpasangan', 'Empat Kata Ajaib'],
    ['Menceritakan Gambar Benda Kesayangan Menggunakan Tiga Kalimat Lengkap', 'menyebutkan nama, warna, dan kegunaan benda favorit di hadapan teman', 'Presentasi Benda Favorit'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'I', '2 (Genap)', [
    ['Menceritakan Kembali Isi Fabel Sederhana dengan Bantuan Boneka Tangan', 'menirukan suara tokoh hewan secara ekspresif dan runtut alurnya', 'Mendongeng Boneka Tangan'],
    ['Bertanya dan Menjawab Tentang Kegiatan Keluarga di Akhir Pekan', 'menggunakan kata tanya apa dan siapa dalam percakapan kelas bergantian', 'Tanya Jawab Keluarga'],
    ['Menyampaikan Ajakan Menjaga Kebersihan Kelas dengan Kalimat Ramah', 'mengajak teman merapikan buku dan membuang sampah secara santun', 'Kalimat Ajakan Santun'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'II', '1 (Ganjil)', [
    ['Bercerita Pengalaman Pribadi yang Mengesankan Secara Runtut', 'menceritakan kejadian awal, puncak keseruan, dan pelajaran yang didapat', 'Cerita Pengalaman Pribadi'],
    ['Mempraktikkan Dialog Meminjam Buku di Perpustakaan dengan Bahasa Sopan', 'bermain peran petugas perpustakaan dan peminjam secara bergiliran', 'Dialog Perpustakaan'],
    ['Menyampaikan Pendapat Setuju atau Tidak Setuju Disertai Alasan Sederhana', 'mengungkapkan pilihan aturan kelas secara santun tanpa memotong pembicaraan', 'Ungkap Pendapat Awal'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'II', '2 (Genap)', [
    ['Mempresentasikan Poster Pekerjaan Impian di Depan Kelompok Kecil', 'menjelaskan tugas profesi cita-cita serta alat kerja yang digambar pada poster', 'Presentasi Cita-Citaku'],
    ['Membacakan Puisi Pendek Karya Sendiri dengan Lafal dan Ekspresi Wajah', 'mengatur jeda antarbaris puisi serta gerak tangan yang sesuai makna', 'Deklamasi Puisi Kelas II'],
    ['Menjelaskan Langkah Membuat Mainan Kertas Secara Lisan Kepada Teman', 'memandu teman membuat pesawat atau perahu lipat dengan urutan kata jelas', 'Panduan Lisan Lipat Kertas'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'III', '1 (Ganjil)', [
    ['Mempraktikkan Wawancara Sederhana dengan Guru atau Petugas Sekolah', 'membuka wawancara dengan salam, mengajukan 4 pertanyaan terarah, dan berterima kasih', 'Praktik Wawancara SD'],
    ['Melaporkan Hasil Pengamatan Lingkungan dalam Diskusi Kelompok', 'menyajikan temuan kelompok selama 2 menit menggunakan bahasa Indonesia yang baik', 'Presentasi Hasil Amati'],
    ['Bermain Peran Percakapan Telepon Santun dengan Anggota Keluarga', 'menyampaikan pesan keperluan mendadak secara jelas, singkat, dan sopan', 'Etika Telepon Santun'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'III', '2 (Genap)', [
    ['Berbalas Pantun Jenaka dan Pantun Nasihat Secara Berpasangan', 'melafalkan sampiran dan isi pantun berirama a-b-a-b penuh keceriaan', 'Berbalas Pantun Kelas'],
    ['Menceritakan Cerita Rakyat Daerah Asal Menggunakan Peta Cerita Visual', 'menunjuk urutan ilustrasi papan cerita saat mengisahkan legenda daerah', 'Kisah Legenda Nusantara'],
    ['Memimpin Diskusi Kelompok Kecil dalam Memilih Proyek Kebersihan Kelas', 'membagi giliran bicara teman dan merangkum kesepakatan bersama', 'Diskusi Kelompok Terarah'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'IV', '1 (Ganjil)', [
    ['Mempresentasikan Infografis Hasil Survei Hobi dan Bacaan Kelas', 'menjelaskan bagian terbanyak dan kesimpulan grafik di depan kelas dengan percaya diri', 'Presentasi Infografis'],
    ['Berdiskusi Menghargai Perbedaan Pendapat Tentang Aturan Bermain Bersama', 'menggunakan kalimat sanggahan santun seperti "Saya berpendapat lain karena..."', 'Etika Sanggahan Santun'],
    ['Memerankan Naskah Drama Pendek Bertema Kejujuran dan Tanggung Jawab', 'menghayati intonasi, mimik wajah, dan gerak panggung tokoh drama', 'Pementasan Drama Kelas IV'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'IV', '2 (Genap)', [
    ['Menyampaikan Laporan Perjalanan Wisata Budaya Sekolah Secara Terstruktur', 'menyajikan pembukaan, tempat yang dikunjungi, temuan unik, dan penutup', 'Laporan Perjalanan Lisan'],
    ['Mempromosikan Makanan Tradisional Daerah dalam Pameran Kelas (Pitching Mini)', 'menggunakan kalimat persuasif menarik untuk memperkenalkan cita rasa khas daerah', 'Promosi Kuliner Lokal'],
    ['Membawakan Acara (MC) Sederhana untuk Pentas Seni Kelas', 'menyusun susunan acara pembuka, penyambut tamu, dan penutup yang ramah', 'Latihan Pembawa Acara'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'V', '1 (Ganjil)', [
    ['Berpidato Singkat Tentang Pentingnya Budaya Membaca di Sekolah Dasar', 'menyampaikan salam pembuka, isi argumen, dan ajakan persuasif tanpa terburu-buru', 'Pidato Persuasif Awal'],
    ['Mempresentasikan Resensi Buku Cerita Favorit (Book Talk) Selama 3 Menit', 'mengulas kelebihan cerita, tokoh berkesan, dan mengajak teman membacanya', 'Book Talk Resensi Lisan'],
    ['Melakukan Simulasi Wawancara dengan Tokoh Masyarakat atau Pengusaha Lokal', 'menggali kisah sukses narasumber lalu merangkum poin inspirasinya secara lisan', 'Wawancara Inspiratif'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'V', '2 (Genap)', [
    ['Diskusi Panel Solusi Pengurangan Sampah Plastik di Kantin Sekolah', 'memaparkan gagasan solusi ramah lingkungan disertai bukti pengamatan kelas', 'Forum Solusi Sekolah'],
    ['Membawakan Berita Singkat (News Anchor Mini) Kegiatan Sekolah', 'membacakan naskah laporan berita dengan artikulasi tegas dan intonasi berita', 'Pembaca Berita Sekolah'],
    ['Mempresentasikan Slide Visual Tentang Keberagaman Adat Nusantara', 'menyelaraskan penjelasan lisan dengan poin kunci tayangan visual kelas', 'Presentasi Budaya Visual'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'VI', '1 (Ganjil)', [
    ['Menyampaikan Pidato Kepemimpinan dan Gotong Royong Pelajar Pancasila', 'menyusun kerangka orasi persuasif yang menginspirasi persatuan teman sekolah', 'Pidato Pelajar Pancasila'],
    ['Simulasi Debat Terbimbing Tentang Manfaat dan Batasan Media Sosial Anak', 'menyampaikan argumen berbasis data dengan waktu terukur dan sikap sportif', 'Debat Terbimbing SD'],
    ['Mempresentasikan Karya Tulis Ilmiah Sederhana Hasil Proyek Pengamatan IPAS', 'mempertanggungjawabkan hasil riset di hadapan audiens dan menjawab tanya jawab', 'Presentasi Riset Siswa'],
  ]],
  ['bi-ber', 'bahasa-indonesia', 'Berbicara dan Mempresentasikan', 'VI', '2 (Genap)', [
    ['Menyampaikan Pidato Perpisahan Kelas VI yang Hangat dan Bermakna', 'mengungkapkan terima kasih kepada guru serta pesan semangat bagi adik kelas', 'Pidato Perpisahan VI'],
    ['Mempresentasikan Portofolio Proyek Karya Tulis Terbaik Selama di SD', 'merefleksikan perjalanan belajar literasi dari kelas awal hingga kelas akhir', 'Pameran Portofolio Literasi'],
    ['Moderator Diskusi Kelas dalam Mengulas Isu Lingkungan dan Kemanusiaan', 'membuka, mengatur jalannya tanya jawab, dan menyimpulkan forum dengan netral', 'Kepemimpinan Forum Diskusi'],
  ]],

  // ================= BAHASA INDONESIA — MENULIS =================
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'I', '1 (Ganjil)', [
    ['Menulis Rapi Huruf Lepas vokal-konsonan dan Nama Diri Sendiri', 'menarik garis tegak-lengkung dengan posisi duduk dan pegangan pensil yang benar', 'Menulis Huruf & Nama'],
    ['Menyalin Kata Benda di Sekitar Kelas dengan Ejaan Huruf yang Tepat', 'menulis kata meja, buku, papan, dan tas sesuai huruf yang dicontohkan', 'Menyalin Kata Kelas'],
    ['Menulis Label Nama Barang Pribadi dan Kartu Ucapan Ulang Tahun Sederhana', 'menuliskan pesan pendek "Selamat Ulang Tahun" beserta nama penerima', 'Kartu Ucapan Pertama'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'I', '2 (Genap)', [
    ['Menulis Kalimat Sederhana 3–4 Kata Tentang Gambar Aktivitas di Rumah', 'menggunakan huruf kapital di awal kalimat dan tanda titik di akhir kalimat', 'Menulis Kalimat Gambar'],
    ['Melengkapi Kalimat Rumpang dengan Kosakata Benda atau Kata Kerja Tepat', 'memilih kata yang sesuai gambar untuk menyempurnakan kalimat pendek', 'Melengkapi Kalimat Dasar'],
    ['Menulis Daftar Belanja Sederhana atau Barang Bawaan Piknik', 'menyusun daftar 5 barang penting secara menurun dengan tulisan terbaca rapi', 'Daftar Benda Teratur'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'II', '1 (Ganjil)', [
    ['Menulis Tegak Bersambung Kalimat Sederhana Tentang Kebersihan Diri', 'merangkai huruf sambung rapi dengan tinggi huruf dan spasi antar kata konsisten', 'Tegak Bersambung Fase A'],
    ['Menulis Kalimat Menggunakan Huruf Kapital pada Nama Orang dan Nama Hari', 'menerapkan aturan huruf kapital awal kalimat, nama teman, dan hari', 'Huruf Kapital Nama'],
    ['Menulis Paragraf Pendek 3 Kalimat Tentang Hewan Peliharaan Kesayangan', 'mendeskripsikan warna bulu, makanan, dan kebiasaan hewan dalam paragraf padu', 'Paragraf Deskripsi Awal'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'II', '2 (Genap)', [
    ['Menulis Kalimat Tanya Menggunakan Kata Apa, Siapa, Di mana, Kapan & Mengapa', 'diakhiri tanda tanya (?) untuk menggali informasi dari gambar kejadian', 'Menulis Kalimat Tanya'],
    ['Menulis Cerita Pendek Berurutan Berdasarkan Empat Gambar Berseri', 'menyusun awal, tengah, dan akhir cerita sesuai urutan ilustrasi kejadian', 'Karangan Gambar Berseri'],
    ['Menulis Catatan Pengingat Pribadi (To-Do List) Tugas Harian di Rumah', 'menyusun daftar langkah kegiatan sepulang sekolah secara rapi dan jelas', 'Catatan Kegiatan Harian'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'III', '1 (Ganjil)', [
    ['Menulis Teks Deskripsi Suasana Pasar atau Taman Bermain Sekolah', 'menggunakan panca indra penglihatan, pendengaran, dan penciuman dalam tulisan', 'Teks Deskripsi Suasana'],
    ['Menulis Kalimat Langsung Menggunakan Tanda Kutip ("...") dalam Dialog', 'menuliskan percakapan dua tokoh dengan tanda baca kutip dan koma yang benar', 'Penulisan Kalimat Kutip'],
    ['Menulis Puisi Akrostik Bertema Persahabatan dan Cita-Cita', 'mengembangkan rangkaian bait dari huruf awal nama atau kata kunci positif', 'Puisi Akrostik Kreatif'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'III', '2 (Genap)', [
    ['Menulis Surat Pribadi Sederhana untuk Sahabat Pena atau Kakek-Nenek', 'melengkapi tanggal surat, salam pembuka, isi kabar, dan tanda tangan pengirim', 'Surat Pribadi Anak'],
    ['Menyusun Paragraf Laporan Hasil Pengamatan Sederhana 2 Paragraf', 'melaporkan objek amatan, ciri utama, dan manfaatnya dengan kalimat baku', 'Laporan Pengamatan Awal'],
    ['Menulis Kalimat Majemuk Setara Menggunakan Kata Hubung Dan, Tetapi, Atau', 'menggabungkan dua kalimat tunggal menjadi satu kalimat efektif', 'Kalimat Majemuk Setara'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'IV', '1 (Ganjil)', [
    ['Menulis Teks Narasi Pengalaman Berkesan dengan Unsur Konflik dan Solusi', 'mengembangkan alur cerita tiga paragraf dengan awal, masalah, dan penyelesaian', 'Narasi Pengalaman Fase B'],
    ['Menulis Teks Petunjuk Penggunaan Alat Listrik atau Resep Makanan Sehat', 'menuliskan judul, bahan/alat, serta langkah bernomor dengan kata kerja perintah', 'Teks Petunjuk Kerja'],
    ['Menyusun Paragraf Argumentasi Sederhana Tentang Aturan Bermain Adil', 'menyertakan pendapat pribadi yang didukung minimal dua alasan masuk akal', 'Paragraf Argumentasi Awal'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'IV', '2 (Genap)', [
    ['Menulis Laporan Hasil Wawancara Narasumber Menggunakan Format 5W+1H', 'mengubah tanya jawab wawancara menjadi laporan narasi berita yang utuh', 'Laporan Hasil Wawancara'],
    ['Menulis Puisi Bebas dengan Pilihan Kata Kiasan dan Rima Indah', 'menuangkan perasaan kagum terhadap alam Indonesia ke dalam bait puisi', 'Puisi Bebas Alam'],
    ['Menyunting Kesalahan Penulisan Kata Depan (di-, ke-) dan Kata Imbuhan', 'memperbaiki penulisan spasi pada kata depan tempat dan awalan kerja', 'Sunting di- vs di'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'V', '1 (Ganjil)', [
    ['Menulis Teks Deskripsi Tempat Wisata Sejarah Daerah dalam 4 Paragraf', 'memadukan informasi lokasi, daya tarik fisik, dan ajakan berkunjung', 'Deskripsi Wisata Daerah'],
    ['Menulis Ringkasan Buku Cerita (Sinopsis) Tanpa Mengubah Alur Asli', 'memilih peristiwa paling inti dan merangkainya dengan bahasa sendiri yang hemat', 'Menulis Sinopsis Buku'],
    ['Menulis Pantun Nasihat dan Pantun Pendidikan Empat Baris Bersajak a-b-a-b', 'menjaga jumlah suku kata tiap baris 8–12 suku kata secara seimbang', 'Menulis Pantun Nasihat'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'V', '2 (Genap)', [
    ['Menulis Teks Eksplanasi Fenomena Alam (Proses Terjadinya Pelangi atau Banjir)', 'menjelaskan tahapan sebab-akibat secara runtut menggunakan istilah ilmiah tepat', 'Teks Eksplanasi Alam'],
    ['Menulis Undangan Resmi Kegiatan Sekolah dan Mengisi Formulir Pendaftaran', 'menerapkan bahasa resmi, kop kegiatan, waktu, dan tata letak surat baku', 'Surat Undangan & Formulir'],
    ['Menulis Kalimat Iklan Layanan Masyarakat dan Slogan Hemat Energi', 'merangkai kalimat singkat, menarik, persuasif, dan mudah diingat pembaca', 'Teks Iklan & Slogan'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'VI', '1 (Ganjil)', [
    ['Menulis Teks Pidato Persuasif Bertema Kepedulian Sosial dan Lingkungan', 'mengembangkan pembukaan hormat, isi berargumen, dan ajakan penutup berkesan', 'Naskah Pidato Persuasif'],
    ['Menulis Biografi Singkat Tokoh Inspiratif di Lingkungan Sekolah atau Daerah', 'menyajikan latar belakang, perjuangan, dan keteladanan tokoh secara kronologis', 'Menulis Biografi Tokoh'],
    ['Menulis Cerpen Anak dengan Tokoh, Latar dan Amanat yang Utuh', 'membangun dialog alami dan deskripsi suasana cerita yang hidup', 'Menulis Cerpen SD'],
  ]],
  ['bi-tul', 'bahasa-indonesia', 'Menulis', 'VI', '2 (Genap)', [
    ['Menulis Teks Eksposisi Argumentatif Tentang Kebiasaan Literasi di Era Digital', 'menyertakan tesis, argumen didukung data, serta penegasan ulang kesimpulan', 'Teks Eksposisi Kritis'],
    ['Menyusun Karya Tulis Laporan Proyek Akhir Sederhana Lengkap Daftar Pustaka', 'menulis pendahuluan, metode pengamatan, hasil, kesimpulan, dan sumber rujukan', 'Laporan Riset Mini VI'],
    ['Menulis Esai Reflektif Kenangan dan Cita-Cita Menuju Jenjang SMP', 'mengekspresikan rasa syukur dan rencana pengembangan diri dengan bahasa baku', 'Esai Refleksi Akhir SD'],
  ]],
];

export const SUPPLEMENTAL_SEMESTER_PRESETS_A: readonly TopicPreset[] =
  EXTRA_TOPICS_A.flatMap(([prefix, subjectId, elemen, grade, semester, items]) => {
    const semTag = semester.startsWith('1') ? 'g' : 'gen';
    return items.map(([topic, cpFocus, motifLabel], idx) => ({
      id: `${prefix}-k${grade.toLowerCase()}-${semTag}-m${idx + 2}`,
      subjectId,
      grade,
      semester,
      elemen,
      topic,
      cpSnippet: `Peserta didik ${cpFocus}.`,
      motifLabel,
    }));
  });
