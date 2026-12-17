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

const EXTRA_TOPICS_B: readonly CompactGradeSemesterTopics[] = [
  // ================= PENDIDIKAN PANCASILA — PANCASILA =================
  ['pkn-pan', 'pancasila', 'Pancasila', 'I', '1 (Ganjil)', [
    ['Mengenal Simbol Bintang, Rantai Emas dan Pohon Beringin pada Perisai Garuda', 'menunjuk serta menyebutkan makna sederhana tiga simbol pertama Pancasila', 'Tiga Simbol Awal Sila'],
    ['Mengenal Simbol Kepala Banteng serta Padi dan Kapas pada Perisai Garuda', 'mencocokkan gambar kepala banteng dan padi kapas dengan bunyi sila ke-4 dan ke-5', 'Simbol Sila Ke-4 & Ke-5'],
    ['Membiasakan Berdoa Sebelum Belajar dan Bersyukur Sebagai Wujud Sila Pertama', 'mempraktikkan doa harian dengan tertib dan menghargai teman yang sedang berdoa', 'Syukur & Doa Kelas I'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'I', '2 (Genap)', [
    ['Sikap Menyayangi Keluarga dan Berbagi Bekal Makanan dengan Teman', 'mencontohkan perbuatan adil dan kasih sayang sesuai nilai kemanusiaan Pancasila', 'Kasih Sayang & Berbagi'],
    ['Bangga Menyanyikan Lagu Garuda Pancasila dan Menjaga Kebersihan Bendera Kelas', 'menunjukkan sikap hormat terhadap simbol negara saat menyanyikan lagu nasional', 'Cinta Lambang Negara'],
    ['Belajar Bergantian Menggunakan Alat Permainan Kelas Secara Damai', 'membiasakan antre dan bersepakat dengan teman saat bermain bersama', 'Damai Bermain Kelas I'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'II', '1 (Ganjil)', [
    ['Meneladani Sikap Jujur Saat Mengembalikan Barang Temuan di Sekolah', 'menjelaskan mengapa berkata jujur mencerminkan nilai ketuhanan dan kemanusiaan', 'Jujur Nilai Pancasila'],
    ['Menghargai Perbedaan Cara Beribadah Teman Dekat di Lingkungan Sekolah', 'memberi ruang tenang dan sikap ramah kepada teman berbeda keyakinan', 'Toleransi Awal Kelas II'],
    ['Menjaga Kerukunan Adik-Kakak dan Teman Sebaya Lewat Ucapan Santun', 'memilih kata ramah ketika meminta bantuan atau meminjam pensil teman', 'Kerukunan & Santun Kata'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'II', '2 (Genap)', [
    ['Menerima Hasil Keputusan Bersama Saat Memilih Permainan Istirahat', 'menerapkan nilai musyawarah sila ke-4 tanpa marah jika usulan belum terpilih', 'Musyawarah Bermain II'],
    ['Bersikap Adil Saat Membagi Tugas Piket Menyapu dan Merapikan Bangku', 'membagi tugas kelompok secara seimbang tanpa pilih kasih', 'Adil Pembagian Piket'],
    ['Mengenali Nilai Persatuan Lewat Lagu Daerah dan Pakaian Adat Nusantara', 'menceritakan perasaan bangga atas keberagaman budaya teman satu kelas', 'Persatuan Budaya Kelas II'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'III', '1 (Ganjil)', [
    ['Arti 17 Bulu Sayap, 8 Bulu Ekor dan 45 Bulu Leher Garuda Pancasila', 'menghubungkan jumlah helai bulu Garuda dengan tanggal Proklamasi 17 Agustus 1945', 'Filosofi Helai Garuda'],
    ['Arti Semboyan Bhinneka Tunggal Ika pada Pita Cengkeraman Burung Garuda', 'menjelaskan alasan keragaman suku dan budaya justru memperkuat persatuan Indonesia', 'Makna Pita Bhinneka'],
    ['Penerapan Sila Kemanusiaan yang Adil dan Beradab Terhadap Teman Berkebutuhan Khusus', 'menunjukkan empati, membantu tanpa merendahkan, dan mengajak bermain bersama', 'Empati & Inklusivitas III'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'III', '2 (Genap)', [
    ['Simulasi Musyawarah Mufakat untuk Menentukan Agenda Karya Wisata Kelas', 'menyampaikan usul secara sopan dan mencatat suara mufakat kelas', 'Praktik Musyawarah III'],
    ['Membiasakan Hemat Jajan, Menabung dan Menghargai Hasil Karya Teman (Sila Ke-5)', 'mengaitkan sikap hidup sederhana dan tidak boros dengan keadilan sosial', 'Hemat & Adil Kelas III'],
    ['Meneladani Tokoh Perumus Pancasila (Ir. Soekarno, Moh. Hatta & Moh. Yamin)', 'menceritakan kembali keteladanan sikap rela berkorban para tokoh bangsa', 'Teladan Perumus Dasar'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'IV', '1 (Ganjil)', [
    ['Menelaah Makna Nilai Ketuhanan dan Kemanusiaan dalam Kehidupan Bertetangga', 'memberikan contoh nyata sikap toleransi beragama dan aksi sosial antarwarga', 'Nilai Sila 1 & 2 Sosial'],
    ['Mengamalkan Nilai Persatuan Indonesia di Tengah Keragaman Suku Sekolah', 'merancang kegiatan kebersamaan kelas yang melibatkan budaya dari berbagai daerah', 'Sila Persatuan di Sekolah'],
    ['Praktik Musyawarah Kelas (Voting vs Mufakat) dalam Menentukan Aturan Kelompok', 'membedakan pengambilan keputusan dengan mufakat dan pemungutan suara yang tertib', 'Mufakat & Demokrasi SD'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'IV', '2 (Genap)', [
    ['Makna Keadilan Sosial bagi Seluruh Rakyat Indonesia dalam Penggunaan Fasilitas Publik', 'menjelaskan pentingnya antre, menjaga taman kota, dan menghormati hak pengguna jalan', 'Keadilan Fasilitas Publik'],
    ['Membedakan Sikap Sesuai dan Tidak Sesuai Nilai Pancasila melalui Studi Kasus', 'menganalisis permasalahan sehari-hari di sekolah dan merumuskan solusi Pancasila', 'Audit Sikap Pancasila'],
    ['Karakter Pelajar Pancasila: Mandiri, Kreatif dan Bernalar Kritis di Kelas', 'menghubungkan nilai luhur Pancasila dengan pembiasaan belajar mandiri setiap hari', 'Karakter Pelajar IV'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'V', '1 (Ganjil)', [
    ['Kronologi Sidang BPUPKI, Piagam Jakarta dan Pengesahan Pancasila 18 Agustus 1945', 'mengurutkan peristiwa lahirnya Pancasila dari pidato tokoh bangsa hingga pengesahan PPKI', 'Sejarah Lahirnya Pancasila'],
    ['Keteladanan Sikap Berjiwa Besar Pendiri Bangsa dalam Menghargai Perbedaan', 'meneladani toleransi para tokoh saat menyepakati rumusan akhir sila pertama', 'Jiwa Besar Pendiri Bangsa'],
    ['Hubungan Kesatuan Organik Antara Sila Ke-1 Hingga Sila Ke-5 Pancasila', 'menjelaskan mengapa kelima sila saling menjiwai dan tidak dapat dipisahkan', 'Kesatuan Lima Sila'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'V', '2 (Genap)', [
    ['Implementasi Pancasila sebagai Pemersatu Bangsa di Lingkungan Masyarakat Multikultural', 'menyusun rencana bakti sosial atau kerja bakti lintas RT yang inklusif', 'Pancasila Pemersatu Warga'],
    ['Mengatasi Konflik Perbedaan Pendapat di Kelas dengan Musyawarah Kekeluargaan', 'mempraktikkan mediasi teman sebaya secara adil, tenang, dan objektif', 'Resolusi Konflik Damai'],
    ['Menghargai Hak Cipta Karya Teman dan Sikap Jujur Akademik Sebagai Pengamalan Pancasila', 'membiasakan tidak menyontek dan menyebutkan sumber ketika memakai ide orang lain', 'Kejujuran Akademik SD'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'VI', '1 (Ganjil)', [
    ['Pancasila sebagai Sumber dari Segala Sumber Hukum dan Ideologi Terbuka Bangsa', 'memahami kedudukan Pancasila dalam menjaga arah pembangunan dan keadilan bangsa', 'Ideologi Pancasila VI'],
    ['Menganalisis Tantangan Pemudaran Gotong Royong di Kota dan Desa Era Modern', 'merumuskan proyek sosial pelajar untuk menghidupkan kembali budaya saling membantu', 'Revitalisasi Gotong Royong'],
    ['Keteladanan Sikap Anti-Korupsi Sejak Dini (Jujur, Disiplin & Amanah Tugas)', 'menghubungkan integritas pribadi siswa dengan nilai luhur Pancasila', 'Integritas Pelajar Anti-Korupsi'],
  ]],
  ['pkn-pan', 'pancasila', 'Pancasila', 'VI', '2 (Genap)', [
    ['Proyek Aksi Nyata Pengamalan Pancasila: Kampanye Kelas Ramah dan Adil', 'merancang, melaksanakan, dan mengevaluasi aksi nyata kebaikan di sekolah dasar', 'Proyek Aksi Pancasila VI'],
    ['Perbandingan Budaya Lokal dan Budaya Asing dengan Filter Nilai Pancasila', 'memilih pengaruh budaya luar yang positif tanpa meninggalkan jati diri bangsa', 'Filter Budaya Pancasila'],
    ['Refleksi Menjadi Duta Pelajar Pancasila Memasuki Jenjang Sekolah Menengah', 'merangkum komitmen nilai ketuhanan, persatuan, dan demokrasi dalam keseharian', 'Komitmen Duta Pancasila'],
  ]],

  // ================= PENDIDIKAN PANCASILA — UUD NRI TAHUN 1945 =================
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'I', '1 (Ganjil)', [
    ['Mengenal Aturan Waktu Makan, Belajar dan Tidur Malam di Rumah', 'menyebutkan manfaat mematuhi jadwal harian bagi kesehatan dan ketenangan keluarga', 'Aturan Harian Keluarga'],
    ['Aturan Berpamitan, Memberi Salam dan Meletakkan Sepatu di Rak Sepatu', 'membiasakan sopan santun keluar-masuk rumah dan menjaga kerapian bersama', 'Disiplin Diri di Rumah'],
    ['Mengenal Hal yang Boleh dan Tidak Boleh Dilakukan Saat Bermain di Halaman', 'mengidentifikasi aturan keselamatan bermain agar tidak menyakiti diri maupun teman', 'Aturan Main Aman Kelas I'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'I', '2 (Genap)', [
    ['Aturan Memakai Seragam Rapi dan Menjaga Kebersihan Meja Belajar Kelas', 'menunjukkan tanggung jawab merawat perlengkapan sekolah serta laci meja masing-masing', 'Kerapian Seragam & Meja'],
    ['Aturan Meminjam dan Mengembalikan Pensil atau Buku Cerita Milik Teman', 'membiasakan meminta izin sebelum meminjam dan mengembalikan dalam keadaan baik', 'Izin & Amanah Meminjam'],
    ['Mengenal Akibat Jika Melanggar Aturan Rumah dan Sekolah', 'menceritakan perbedaan suasana kelas yang tertib dengan kelas yang gaduh', 'Manfaat Tertib Aturan'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'II', '1 (Ganjil)', [
    ['Aturan Tertulis dan Aturan Tidak Tertulis dalam Lingkungan Keluarga', 'membedakan aturan lisan seperti menghormati orang tua dengan jadwal piket tertulis', 'Aturan Lisan & Tertulis'],
    ['Mematuhi Peraturan Upacara Bendera Setiap Hari Senin dengan Khidmat', 'menunjukkan sikap berdiri tegap, rapi, dan menyimak amanat pembina upacara', 'Tata Tertib Upacara II'],
    ['Aturan Saat Makan Bersama dan Tata Krama Berbicara dengan Orang Lebih Tua', 'mempraktikkan duduk sopan, tidak berebut, dan memakai nada suara santun', 'Sopan Santun Meja Makan'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'II', '2 (Genap)', [
    ['Mengenal Hak Mendapat Kasih Sayang, Pendidikan dan Lingkungan Aman', 'menyebutkan hak dasar anak di keluarga maupun di ruang kelas secara sederhana', 'Hak Dasar Anak Kelas II'],
    ['Melaksanakan Kewajiban Menjaga Barang Umum dan Taman Kelas', 'mempraktikkan menyiram tanaman serta tidak mencoret-coret dinding sekolah', 'Kewajiban Jaga Sekolah'],
    ['Menyeimbangkan Waktu Bermain dengan Kewajiban Mengulang Pelajaran Rumah', 'menyusun jadwal seimbang antara bermain, istirahat, dan belajar di rumah', 'Disiplin Waktu Kelas II'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'III', '1 (Ganjil)', [
    ['Mengenal Aturan Kebersihan dan Ketertiban di Lingkungan Masyarakat Sekitar', 'mengidentifikasi peraturan warga RT/RW seperti jam belajar malam dan kerja bakti', 'Aturan Masyarakat Sekitar'],
    ['Memahami Perbedaan Hak dan Kewajiban Siswa di Perpustakaan & Kantin Sekolah', 'mempraktikkan budaya antre kantin serta ketenangan membaca di perpustakaan', 'Tertib Kantin & Pustaka'],
    ['Pentingnya Kesepakatan Kelas Buatan Siswa untuk Kenyamanan Belajar Bersama', 'merumuskan aturan kelas yang jelas beserta konsekuensi mendidik secara bersama', 'Kontrak Belajar Kelas III'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'III', '2 (Genap)', [
    ['Hak Anak Mengemukakan Pendapat dan Kewajiban Mendengarkan Teman Berbicara', 'mempraktikkan angkat tangan sebelum bertanya dan menyimak pendapat orang lain', 'Hak Pendapat & Menghargai'],
    ['Aturan Keselamatan Berkendara Sepeda, Memakai Helm dan Menyeberang di Zebra Cross', 'menjelaskan fungsi rambu larangan dan perintah demi keselamatan bersama di jalan', 'Rambu & Tertib Jalan III'],
    ['Menghargai Hak Milik Orang Lain dan Menghindari Sikap Mengambil Tanpa Izin', 'menumbuhkan kesadaran hukum sederhana tentang kejujuran dan kepemilikan', 'Hormati Hak Milik Orang'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'IV', '1 (Ganjil)', [
    ['Norma, Hak, Kewajiban dan Aturan di Lingkungan Sekolah', 'mengklasifikasikan jenis norma agama, kesusilaan, kesopanan, serta hukum di sekolah beserta contoh pengamalan nyata', 'Norma & Ketertiban Sekolah'],
    ['Mengidentifikasi Pelanggaran Norma Kesopanan dan Cara Memperbaikinya Secara Santun', 'menganalisis contoh kasus perilaku kurang sopan dan merancang aksi perbaikan karakter', 'Etika Norma Kesopanan'],
    ['Peran Tata Tertib Sekolah dalam Menciptakan Suasana Belajar Bebas Rasa Takut', 'menghubungkan kepatuhan aturan sekolah dengan rasa aman seluruh warga kelas', 'Sekolah Aman & Tertib'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'IV', '2 (Genap)', [
    ['Hak dan Kewajiban Warga Masyarakat dalam Menjaga Kebersihan Sungai & Taman', 'menganalisis dampak pengabaian kewajiban menjaga lingkungan terhadap hak menikmati udara bersih', 'Hak & Kewajiban Lingkungan'],
    ['Mengenal Mengapa Negara Indonesia Memerlukan Konstitusi Tertulis UUD 1945', 'menjelaskan secara sederhana fungsi UUD NRI Tahun 1945 sebagai aturan dasar negara', 'Pengenalan UUD NRI 1945'],
    ['Musyawarah Penyusunan Tata Tertib Ekstrakurikuler dan Klub Hobi Sekolah', 'mempraktikkan penyusunan aturan tertulis kelompok secara adil dan disepakati bersama', 'Aturan Kelompok Adil IV'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'V', '1 (Ganjil)', [
    ['Membedakan Norma Hukum Negara dengan Sanksi Sosial Masyarakat', 'membandingkan kekuatan mengikat serta penegak norma hukum versus adat dan kesopanan', 'Hukum Negara vs Sosial'],
    ['Pasal-Pasal Penting UUD 1945 Terkait Hak Anak atas Pendidikan & Perlindungan', 'mengenal jaminan konstitusi Pasal 28B dan Pasal 31 bagi anak Indonesia', 'Hak Konstitusi Anak'],
    ['Tanggung Jawab Pelajar dalam Menjaga Fasilitas Pendidikan Milik Negara', 'menumbuhkan kesadaran merawat gedung sekolah, buku BOS, dan taman sebagai aset bersama', 'Amanah Aset Pendidikan'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'V', '2 (Genap)', [
    ['Kewajiban Warga Negara Mematuhi Peraturan Daerah dan Lalu Lintas Jalan Raya', 'menganalisis akibat ketidaktertiban jalan raya dan merancang poster sadar aturan', 'Sadar Peraturan Daerah'],
    ['Melindungi Privasi Diri dan Menghormati Hak Teman di Ruang Digital', 'menerapkan aturan aman bermedia daring sesuai etika dan perlindungan anak', 'Aturan Aman Dunia Maya'],
    ['Menyusun Piagam Anti-Perundungan dan Kesepakatan Kelas Berkeadilan', 'merumuskan pasal-pasal perlindungan teman serta tata cara pelaporan yang aman', 'Piagam Kelas Adil V'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'VI', '1 (Ganjil)', [
    ['Makna Pembukaan UUD NRI Tahun 1945 Alinea Pertama hingga Keempat bagi Bangsa', 'menjelaskan tujuan negara Indonesia melindungi segenap bangsa dan mencerdaskan kehidupan bangsa', 'Makna Pembukaan UUD 1945'],
    ['Keseimbangan Hak Berpendapat dengan Kewajiban Menghormati Hukum yang Berlaku', 'menelaah batas kebebasan berpendapat agar tidak merugikan hak asasi orang lain', 'Kebebasan Bertanggung Jawab'],
    ['Mengenal Lembaga Penegak Aturan di Lingkungan Masyarakat dan Negara Secara Dasar', 'mengidentifikasi peran polisi, hakim, dan kepala desa dalam menjaga ketertiban hukum', 'Mengenal Penegak Aturan'],
  ]],
  ['pkn-uud', 'pancasila', 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945', 'VI', '2 (Genap)', [
    ['Praktik Demokrasi Pemilihan Ketua Kelas / Pengurus OSIS Awal yang Jujur Adil', 'menyelenggarakan simulasi pemilu mini sekolah mulai kampanye santun hingga hitung suara', 'Simulasi Pemilu Sekolah VI'],
    ['Hak Atas Lingkungan Sehat dan Kewajiban Mengelola Sampah Berdasarkan Aturan Daerah', 'menghubungkan peraturan kebersihan daerah dengan partisipasi aktif siswa sekolah dasar', 'Hukum Lingkungan Pelajar'],
    ['Refleksi Kesiapan Menjadi Warga Sekolah Menengah yang Taat Tata Tertib', 'menyusun komitmen pribadi kepatuhan aturan tanpa bergantung pada pengawasan guru', 'Disiplin Mandiri Kelas VI'],
  ]],

  // ================= PENDIDIKAN PANCASILA — BHINNEKA TUNGGAL IKA =================
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'I', '1 (Ganjil)', [
    ['Mengenal Perbedaan Jenis Kelamin, Bentuk Rambut dan Warna Kulit Teman dengan Senang', 'mensyukuri keberagaman ciri tubuh diri dan teman sebagai anugerah Tuhan Yang Maha Esa', 'Ciri Fisik Unik Anak'],
    ['Menyebutkan Nama Anggota Keluarga dan Pekerjaan Beragam Orang Tua Teman', 'menghargai semua profesi baik petani, guru, pedagang, penjahit, maupun pekerja jasa', 'Hargai Profesi Keluarga'],
    ['Bermain Bersama Tanpa Memilih-Milih Teman di Lapangan Sekolah', 'mengajak teman yang menyendiri untuk ikut bermain permainan kelas secara akrab', 'Ajak Teman Bermain'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'I', '2 (Genap)', [
    ['Mengenal Makanan Kesukaan dan Permainan Favorit Beragam Teman Sekelas', 'menerima perbedaan selera makanan maupun hobi tanpa mengolok-olok pilihan teman', 'Beragam Hobi & Makanan'],
    ['Sikap Santun Mengucapkan Terima Kasih dalam Bahasa Indonesia dan Bahasa Daerah', 'mempraktikkan kata terima kasih dari dua atau tiga bahasa daerah Nusantara', 'Sapaan Bahasa Daerah'],
    ['Memuji Kelebihan Teman dan Membantu Teman yang Kesulitan Menggambar atau Membaca', 'menumbuhkan rasa saling menghargai bakat unik setiap anak di kelas I', 'Hargai Bakat Teman I'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'II', '1 (Ganjil)', [
    ['Mengenal Keberagaman Suku Bangsa di Lingkungan Sekolah dan Tetangga', 'menyebutkan daerah asal keluarga teman serta keunikan budayanya dengan bangga', 'Suku di Lingkungan Kami'],
    ['Menghormati Kebiasaan Berbeda di Rumah Teman Saat Berkunjung Bermain', 'mematuhi tata krama bertamu di rumah teman yang memiliki adat keluarga berbeda', 'Etika Bertamu Berbudaya'],
    ['Kerja Sama Kelompok Campuran Tanpa Membeda-Bedakan Latar Belakang Teman', 'menyelesaikan tugas gambar kelompok bersama teman berbeda suku maupun jenis kelamin', 'Kelompok Campuran Rukun'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'II', '2 (Genap)', [
    ['Mengenal Keberagaman Lagu Daerah dan Alat Musik Tradisional Nusantara', 'mengenali asal daerah lagu seperti Yamko Rambe Yamko, Ampar-Ampar Pisang, dan Gundul Pacul', 'Ragam Lagu Daerah II'],
    ['Menolak Ejekan Nama Orang Tua atau Fisik Teman dengan Sikap Tegas dan Ramah', 'membiasakan memanggil teman menggunakan nama panggilan baik yang ia sukai', 'Panggil Nama Baik Teman'],
    ['Pesta Buah dan Jajanan Tradisional Daerah Sebagai Wujud Cinta Budaya Indonesia', 'mengapresiasi kue serta kuliner tradisional teman yang dibawa pada hari budaya kelas', 'Festival Kuliner Mini II'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'III', '1 (Ganjil)', [
    ['Asal-Usul Kata Bhinneka Tunggal Ika dari Kitab Sutasoma Empu Tantular', 'menjelaskan arti "berbeda-beda tetapi tetap satu jua" dalam bahasa sederhana anak', 'Sejarah Semboyan Bhinneka'],
    ['Mengenal Keragaman Rumah Adat Nusantara (Rumah Gadang, Joglo, Honai & Limas)', 'mencocokkan gambar bentuk atap rumah adat unik dengan provinsi asalnya', 'Rumah Adat Nusantara'],
    ['Menghargai Keragaman Logat Bicara dan Dialek Daerah Saat Teman Bercerita', 'mendengarkan teman yang berbicara dengan logat daerah tanpa menertawakan', 'Hargai Logat Daerah'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'III', '2 (Genap)', [
    ['Mengenal Enam Agama Resmi di Indonesia Beserta Tempat Ibadahnya', 'menyebutkan kitab suci, hari raya, dan tempat ibadah masing-masing umat beragama', '6 Agama & Toleransi'],
    ['Menjaga Persatuan Lewat Permainan Tradisional Nusantara Bersama Kelas', 'bermain gobak sodor, congklak, atau engklek dengan sikap adil dan kompak', 'Permainan Daerah Bersatu'],
    ['Manfaat Saling Melengkapi Keahlian Berbeda dalam Proyek Kerja Kelompok', 'memadukan teman yang pandai menggambar, menulis, dan berbicara untuk sukses bersama', 'Kekuatan Saling Melengkapi'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'IV', '1 (Ganjil)', [
    ['Keberagaman Budaya Nusantara dan Sikap Toleransi', 'membandingkan kekayaan tari tradisional, senjata adat, dan adat istiadat di Indonesia serta menunjukkan sikap toleransi', 'Budaya Nusantara & Toleransi'],
    ['Mengenal Tarian Tradisional dan Alat Musik Daerah di Sumatra, Jawa, Kalimantan hingga Papua', 'mengelompokkan kesenian khas pulau-pulau besar Indonesia ke dalam peta budaya', 'Peta Tari & Musik Daerah'],
    ['Mengatasi Prasangka dan Salah Paham Akibat Perbedaan Kebiasaan Antar-Siswa', 'berlatih bertanya dengan ramah sebelum menilai kebiasaan teman yang berbeda', 'Komunikasi Lintas Budaya'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'IV', '2 (Genap)', [
    ['Bangga Mengenakan Batik sebagai Warisan Budaya Dunia Asli Indonesia', 'menceritakan keragaman motif batik Nusantara dan memakainya pada hari batik sekolah', 'Batik Pemersatu Bangsa'],
    ['Hak Kesetaraan Anak Laki-Laki dan Anak Perempuan dalam Kepemimpinan Kelas', 'memastikan kesempatan setara menjadi ketua regu, dokter kecil, atau pembawa bendera', 'Kesetaraan Peran Pelajar'],
    ['Membuat Kartu Profil Budaya Indonesia untuk Pojok Baca Multikultural', 'menyajikan informasi ringkas keunikan budaya satu provinsi Indonesia secara menarik', 'Kartu Budaya Nusantara'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'V', '1 (Ganjil)', [
    ['Faktor Geografis Penyebab Terciptanya Keberagaman Suku dan Mata Pencaharian Indonesia', 'menjelaskan pengaruh kepulauan, pegunungan, dan pesisir terhadap ragam budaya daerah', 'Geografi & Ragam Budaya'],
    ['Melestarikan Tradisi Lisan, Pantun dan Cerita Rakyat Daerah di Era Gawai', 'menceritakan kembali hikmah cerita rakyat Nusantara agar tidak punah tergerus zaman', 'Lestarikan Tradisi Lisan'],
    ['Memahami Bahaya Perpecahan dan Pentingnya Menjaga Bahasa Indonesia sebagai Pemersatu', 'menggunakan bahasa Indonesia baku yang santun saat berkomunikasi antarwarga berbeda daerah', 'Bahasa Indonesia Pemersatu'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'V', '2 (Genap)', [
    ['Mengenal Kearifan Lokal Daerah (Subak Bali, Sasi Maluku & Gotong Royong Desa)', 'menguraikan nilai pelestarian alam yang terkandung dalam tradisi adat daerah', 'Kearifan Lokal Nusantara'],
    ['Etika Berkomunikasi Inklusif dan Mencegah Cyberbullying di Grup Kelas', 'mengenali dampak menyakitkan komentar negatif daring dan memilih kata yang menguatkan', 'Anti-Perundungan Digital'],
    ['Kolaborasi Seni Multikultural Kelas V untuk Memperingati Hari Sumpah Pemuda', 'merancang pementasan paduan suara lagu daerah atau pakaian adat Nusantara', 'Harmoni Sumpah Pemuda'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'VI', '1 (Ganjil)', [
    ['Makna Persatuan Sumpah Pemuda 1928 di Tengah Kemajemukan Pelajar Masa Kini', 'menghubungkan ikrar Satu Nusa, Satu Bangsa, Satu Bahasa dengan kolaborasi generasi muda', 'Aktualisasi Sumpah Pemuda'],
    ['Menjadi Pelajar Moderat yang Menghormati Perbedaan Agama dan Aliran Budaya', 'menolak sikap intoleransi dan radikalisme sejak sekolah dasar melalui dialog santun', 'Moderasi & Rukun Beragama'],
    ['Mengenal Kekayaan Budaya Diaspora dan Pengenalan Budaya Indonesia ke Dunia', 'mencontohkan diplomasi budaya lewat angklung, pencak silat, rendang, dan batik', 'Budaya Indonesia Mendunia'],
  ]],
  ['pkn-bhi', 'pancasila', 'Bhinneka Tunggal Ika', 'VI', '2 (Genap)', [
    ['Menyikapi Perbedaan Pilihan Cita-Cita dan Bakat Akademik-Nonakademik Teman', 'menghargai teman yang unggul di olahraga, seni, maupun sains secara adil', 'Hargai Keberagaman Bakat'],
    ['Audit Poster dan Iklan Sekolah yang Mengedepankan Nilai Kebinekaan Inklusif', 'menilai pesan visual ramah keberagaman dalam media publikasi sekolah', 'Media Ramah Kebinekaan'],
    ['Komitmen Menjaga Persaudaraan Lintas Daerah Alumni Kelas VI', 'menulis ikrar kebersamaan untuk selalu membawa semangat Bhinneka Tunggal Ika ke SMP', 'Ikrar Bhinneka Kelas VI'],
  ]],

  // ================= PENDIDIKAN PANCASILA — NKRI =================
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'I', '1 (Ganjil)', [
    ['Mengenal Bendera Merah Putih dan Lagu Kebangsaan Indonesia Raya', 'menunjukkan sikap hormat saat bendera dikibarkan serta mengetahui makna warna merah dan putih', 'Bendera Merah Putihku'],
    ['Mengenal Bagian-Bagian Sekolah: Ruang Kelas, Ruang Guru, Perpustakaan & UKS', 'menjelaskan fungsi ruangan di sekolah serta menjaga kebersihannya bersama', 'Mengenal Ruang Sekolah'],
    ['Mengenal Tetangga Sebelah Rumah dan Kebiasaan Menyapa dengan Ramah', 'mempraktikkan sapaan ramah ketika bertemu tetangga di sekitar lingkungan rumah', 'Rukun dengan Tetangga'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'I', '2 (Genap)', [
    ['Bentuk Kerja Sama Membersihkan Halaman Rumah dan Ruang Kelas Kelas I', 'ikut serta merapikan mainan, menyapu serbuk sampah, dan menata kursi kelas', 'Piket Ceria Kelas I'],
    ['Mengenal Letak Rumah pada Peta Lingkungan RT Sederhana (Kanan, Kiri & Depan)', 'menceritakan patokan jalan atau bangunan di dekat rumah sebagai pengenalan wilayah', 'Patokan Lingkungan Rumah'],
    ['Menghemat Air dan Mematikan Lampu Sekolah Sebagai Cinta Tanah Air Sederhana', 'membiasakan menutup keran air sekolah sampai rapat setelah mencuci tangan', 'Hemat Sumber Daya Sekolah'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'II', '1 (Ganjil)', [
    ['Mengenal Batas Lingkungan Sekolah, Jalan Utama dan Tempat Ibadah Sekitar', 'menggambar sketsa sederhana rute aman berangkat dari rumah ke sekolah', 'Sketsa Lingkungan Sekolah'],
    ['Gotong Royong Menanam Bunga di Taman Kelas Agar Sekolah Asri', 'bekerja sama membawa bibit tanaman, menyiram, dan merawat kebersihan pot kelas', 'Taman Asri Kelas II'],
    ['Menghargai Jasa Petugas Kebersihan, Penjaga Sekolah dan Polisi Lalu Lintas', 'mengucapkan terima kasih dan mematuhi arahan petugas penjaga keamanan sekolah', 'Hargai Penjaga Lingkungan'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'II', '2 (Genap)', [
    ['Menjaga Keutuhan dan Kerukunan di Lingkungan Desa atau Kelurahan Tempat Tinggal', 'memberikan contoh kegiatan posyandu, siskamling, dan kerja bakti warga', 'Kehidupan Warga Desa/Kota'],
    ['Mengenal Hari Besar Nasional Indonesia (17 Agustus, Hari Pahlawan & Hari Kartini)', 'menceritakan kemeriahan lomba persatuan di lingkungan rumah pada bulan Agustus', 'Semangat Hari Nasional'],
    ['Membeli dan Menggunakan Produk Lokal Daerah Seperti Alat Tulis atau Makanan Daerah', 'menumbuhkan rasa bangga memakai barang buatan warga sekitar tempat tinggal', 'Cinta Produk Sekitar II'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'III', '1 (Ganjil)', [
    ['Mengenal Lambang Daerah Kabupaten/Kota dan Peran Kepala Desa/Lurah', 'mengidentifikasi arti simbol daerah setempat serta tugas layanan masyarakat kelurahan', 'Pemerintahan Desa & Lurah'],
    ['Menjaga Kelestarian Sungai, Pohon dan Taman Kota Sebagai Kekayaan NKRI', 'merumuskan tiga tindakan menjaga lingkungan alam di wilayah kecamatan masing-masing', 'Jaga Alam Wilayahku'],
    ['Peran Gotong Royong Membangun Jembatan, Jalan Desa dan Pos Ronda Warga', 'menjelaskan mengapa pekerjaan berat terasa ringan apabila dikerjakan bersama warga', 'Budaya Gotong Royong Desa'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'III', '2 (Genap)', [
    ['Mengenal Sejarah Singkat Proklamasi Kemerdekaan 17 Agustus 1945 untuk Anak', 'menyebutkan pembaca teks proklamasi, lokasi pembacaan, dan maknanya bagi Indonesia merdeka', 'Proklamasi Kemerdekaan III'],
    ['Meneladani Semangat Kepahlawanan Melalui Prestasi Belajar dan Sikap Disiplin', 'menghubungkan perjuangan pahlawan dengan tanggung jawab belajar generasi muda', 'Pahlawan Masa Kini'],
    ['Menghargai Keragaman Potensi Hasil Bumi Antar-Desa di Indonesia', 'menjelaskan bagaimana hasil padi desa dan ikan pesisir saling melengkapi kebutuhan warga', 'Saling Bantu Antardaerah'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'IV', '1 (Ganjil)', [
    ['Peran Camat, Bupati/Wali Kota dan Gubernur dalam Pemerintahan Daerah NKRI', 'memetakan alur layanan pemerintahan dari tingkat kecamatan hingga provinsi', 'Struktur Pemda & Layanan'],
    ['Faktor Penguat Keutuhan NKRI (Pancasila, UUD 1945, Bendera, Bahasa & Lagu Kebangsaan)', 'mengidentifikasi lima pilar pemersatu bangsa Indonesia agar tetap utuh dan berdaulat', 'Pilar Pemersatu NKRI'],
    ['Sikap Bangga Memiliki Wilayah Negara Kepulauan yang Kaya Flora, Fauna & Tambang', 'mengajak teman menjaga kelestarian laut, hutan, dan satwa langka Indonesia', 'Kekayaan Kepulauan NKRI'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'IV', '2 (Genap)', [
    ['Ancaman Terhadap Persatuan di Lingkungan Sekolah (Geng, Mengejek & Tawuran)', 'merumuskan cara mencegah perselisihan antar-teman dengan sikap persaudaraan', 'Jaga Persatuan Siswa IV'],
    ['Mengenal Pahlawan Daerah Asal Provinsi Tempat Tinggal Siswa', 'menceritakan biografi singkat pahlawan lokal yang berjasa mempertahankan kemerdekaan RI', 'Pahlawan Daerah Provinsi'],
    ['Kerja Sama Siswa dalam Mengharumkan Nama Sekolah Lewat Lomba Kebersihan/Pramuka', 'mempraktikkan kekompakan baris-berbaris atau regu pramuka sebagai bentuk persatuan', 'Pramuka & Cinta Tanah Air'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'V', '1 (Ganjil)', [
    ['Batas Wilayah Darat dan Laut NKRI serta Makna Deklarasi Djuanda 1957', 'memahami bahwa laut antarpulau bukanlah pemisah melainkan penghubung kedaulatan NKRI', 'Negara Kepulauan Berdaulat'],
    ['Mengenal Konsep Otonomi Daerah dan Keunikan Potensi Ekonomi Tiap Provinsi', 'membandingkan hasil unggulan pertanian, kelautan, dan pariwisata antardaerah Indonesia', 'Potensi Ekonomi Provinsi'],
    ['Menjaga Fasilitas Umum Daerah dan Rambu Wisata Daerah Tempat Tinggal', 'menyusun kampanye kelas menjaga kebersihan museum, taman, dan pantai lokal', 'Peduli Fasilitas Daerah'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'V', '2 (Genap)', [
    ['Semangat Persatuan dalam Sejarah Pertempuran Mempertahankan Kemerdekaan', 'menelaah persatuan rakyat Bandung, Surabaya, dan Ambarawa mempertahankan kedaulatan RI', 'Sejarah Bela Negara V'],
    ['Peran Pramuka Penggalang Awal dalam Membangun Kemandirian dan Kepedulian NKRI', 'mengaitkan Dasa Darma Pramuka dengan pengabdian pelajar di sekolah dan lingkungan', 'Dasa Darma & Bakti NKRI'],
    ['Kerja Sama Lintas Wilayah Sekolah dalam Aksi Penghijauan dan Hemat Energi', 'merancang tantangan sekolah hijau untuk melestarikan lingkungan tanah air', 'Sekolah Hijau untuk NKRI'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'VI', '1 (Ganjil)', [
    ['Bentuk Negara Kesatuan Republik Indonesia Menurut Pasal 1 Ayat (1) UUD 1945', 'menjelaskan makna NKRI sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan', 'Makna Kesatuan NKRI VI'],
    ['Wawasan Nusantara: Menjaga Pulau Terdepan dan Perbatasan Wilayah Indonesia', 'mengapresiasi jasa guru, tenaga kesehatan, dan penjaga batas negara di wilayah 3T', 'Cinta Wilayah Perbatasan'],
    ['Menjaga Kedaulatan Digital dan Bijak Menyaring Berita Bohong Pemecah Bangsa', 'memverifikasi sumber informasi sebelum menyebarkan kabar di media sosial', 'Kedaulatan Informasi VI'],
  ]],
  ['pkn-nkri', 'pancasila', 'Negara Kesatuan Republik Indonesia (NKRI)', 'VI', '2 (Genap)', [
    ['Peran Indonesia dalam Perdamaian Dunia dan Kerja Sama Regional ASEAN', 'memahami politik luar negeri bebas aktif Indonesia serta kontribusinya di kawasan Asia Tenggara', 'Indonesia di Kancah Dunia'],
    ['Gerakan Cinta Produk Lokal dan UMKM Kreatif Nusantara oleh Generasi Muda', 'menciptakan promosi produk kerajinan atau pangan lokal untuk mendukung ekonomi bangsa', 'Bangga Buatan Indonesia'],
    ['Proyek Refleksi Kewarganegaraan: Surat Cinta untuk Masa Depan Indonesia Emas', 'menuliskan harapan dan kontribusi nyata pelajar menuju Indonesia maju 2045', 'Pelajar Menuju Indonesia Emas'],
  ]],

  // ================= SENI BUDAYA — MENGALAMI =================
  ['sen-alm', 'seni-budaya', 'Mengalami', 'I', '1 (Ganjil)', [
    ['Mengamati Bentuk Lingkaran, Segitiga dan Persegi pada Benda di Ruang Kelas', 'menunjukkan bentuk geometri dasar pada jendela, jam dinding, dan buku tulis', 'Amati Bentuk Sekitar I'],
    ['Mengamati Warna Alami Daun Hijau, Bunga Cerah dan Tanah Cokelat di Halaman', 'mengelompokkan benda alam di sekitar sekolah berdasarkan kemiripan warnanya', 'Warna Alam Halaman Kelas'],
    ['Mendengarkan Bunyi Alam (Angin, Burung, Hujan) dan Bunyi Benda Diketuk', 'membedakan bunyi suara lembut dan suara keras dengan gerakan tangan terbuka-tertutup', 'Amati Bunyi Lembut-Keras'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'I', '2 (Genap)', [
    ['Mengamati Pola Irama Tepuk Tangan Cepat dan Lambat dalam Lagu Anak', 'menirukan ketukan tempo cepat seperti kelinci melompat dan lambat seperti kura-kura', 'Tempo Cepat-Lambat Anak'],
    ['Mengamati Gerak Hewan Alam (Kupu-Kupu Terbang & Katak Melompat) Sebagai Gerak Tari', 'menirukan gerakan ringan dan kuat tubuh hewan sesuai iringan tepukan guru', 'Amati Gerak Hewan Tari'],
    ['Meraba Tekstur Halus Kertas Mengkilap dan Kasar Pasir atau Kulit Pohon', 'menjelaskan perbedaan sensasi sentuhan benda kasar, halus, lunak, dan keras', 'Eksplorasi Tekstur Raba'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'II', '1 (Ganjil)', [
    ['Mengamati Garis Tebal, Garis Tipis dan Pola Pengulangan pada Benda Sekitar', 'menemukan pola garis zig-zag, ombak, dan spiral pada pagar, kerang, serta daun', 'Ragam Garis & Pola Alam'],
    ['Mengenal Pengelompokan Warna Panas (Merah-Kuning-Oranye) dan Warna Dingin (Biru-Hijau)', 'menyebutkan suasana ceria warna hangat dan suasana sejuk warna dingin pada gambar', 'Warna Hangat & Sejuk II'],
    ['Mengamati Ekspresi Mimik Wajah Senang, Sedih dan Kaget dalam Cerita Gambar', 'mengidentifikasi perubahan bentuk alis dan bibir untuk menunjukkan ekspresi tokoh', 'Ekspresi Mimik Karakter'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'II', '2 (Genap)', [
    ['Mengamati Tinggi dan Rendah Nada Suara (Solmisasi Do-Re-Mi) pada Lagu Anak', 'membedakan nada naik dan turun sambil menggerakkan tinggi posisi telapak tangan', 'Nada Tinggi-Rendah Awal'],
    ['Mengamati Arah Gerak Tari di Ruang Panggung (Maju, Mundur & Berputar)', 'mengidentifikasi perubahan posisi tubuh ke kanan, kiri, depan, dan belakang', 'Arah Gerak Ruang Tari'],
    ['Mengamati Keindahan Karya Anyaman Tikar dan Keramik Gerabah Tradisional', 'mengenali bahan baku daun pandan, bambu, dan tanah liat pada kriya Nusantara', 'Kenal Kriya Tradisional'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'III', '1 (Ganjil)', [
    ['Mengamati Unsur Gelap-Terang (Arsiran Pencahayaan) pada Gambar Buah dan Vas', 'membedakan sisi benda yang terkena cahaya dengan sisi yang membentuk bayangan', 'Arsiran Gelap-Terang III'],
    ['Mengamati Pola Motif Hias Geometris dan Tumbuhan pada Kain Nusantara', 'menggambar ulang potongan motif daun dan bunga sederhana dari kain batik atau songket', 'Amati Ragam Hias Lokal'],
    ['Mengamati Tempo Lagu Daerah (Andante, Allegro) dan Birama 2/4–4/4', 'menghitung ketukan birama dua dan empat sambil bertepuk tangan teratur', 'Birama & Tempo Lagu III'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'III', '2 (Genap)', [
    ['Mengamati Jenis Alat Musik Tradisional Pukul, Tiup dan Petik Indonesia', 'mengidentifikasi asal daerah dan cara memainkan angklung, sasando, seruling, serta tifa', 'Alat Musik Nusantara'],
    ['Mengamati Bentuk Tari Berpasangan dan Tari Kelompok Bertema Alam', 'mengamati kekompakan gerak kepala, tangan, dan kaki penari pada rekaman pertunjukan', 'Amati Tari Berkelompok'],
    ['Mengamati Karya Seni Tiga Dimensi Patung Tanah Liat dan Wayang Kulit/Golek', 'membandingkan karya dua dimensi datar dengan karya tiga dimensi bervolume', 'Kenal Karya 2D vs 3D'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'IV', '1 (Ganjil)', [
    ['Mengamati Proporsi Tubuh Manusia dan Komposisi Objek dalam Gambar Alam Benda', 'membandingkan perbandingan ukuran gelas, teko, dan buah agar gambar tampak wajar', 'Proporsi Gambar Alam Benda'],
    ['Mengamati Tekstur Semu pada Lukisan Awan, Bulu Hewan dan Kayu', 'menjelaskan teknik garis serta titik yang menciptakan kesan bertekstur di atas kertas datar', 'Tekstur Semu Seni Rupa'],
    ['Mengamati Nada Dasar, Melodi dan Iringan Ritmis Lagu Wajib Nasional', 'menangkap pesan semangat persatuan serta ketukan kuat pada lagu Bagimu Negeri dan Maju Tak Gentar', 'Analisis Lagu Wajib IV'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'IV', '2 (Genap)', [
    ['Mengamati Unsur Pendukung Tari: Tata Busana, Rias Wajah dan Properti Panggung', 'mengidentifikasi fungsi selendang, kipas, piring, atau topeng dalam pementasan tari daerah', 'Properti & Busana Tari'],
    ['Mengamati Komposisi Seni Kolase dan Mozaik Karya Seniman Indonesia', 'menelaah cara seniman memanfaatkan potongan bahan bekas untuk membentuk gambar artistik', 'Apresiasi Mozaik & Kolase'],
    ['Mengamati Peran Bunyi sebagai Pembangun Suasana dalam Drama/Teater Anak', 'menemukan cara suara petir, langkah kaki, dan siulan memperkaya cerita panggung', 'Tata Suara Teater Anak'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'V', '1 (Ganjil)', [
    ['Mengamati Gradasi Warna Sekunder-Tersier dan Teknik Basah-Kering Cat Air', 'membedakan hasil sapuan kuas transparan dengan teknik blok tebal pada kertas gambar', 'Teknik Cat Air & Warna'],
    ['Mengamati Jenis Ragam Hias Flora, Fauna, Geometris dan Figuratif Nusantara', 'mengelompokkan ciri ragam hias khas Toraja, Bali, Jawa, Sumatra, dan Papua', '4 Ragam Hias Nusantara'],
    ['Mengamati Pola Lantai Garis Lurus (Horizontal-Diagonal) dan Melengkung Tari', 'menggambar diagram perpindahan penari dalam pertunjukan tari tradisional', 'Pola Lantai Tari Daerah'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'V', '2 (Genap)', [
    ['Mengamati Ciri Lagu Bertangga Nada Pentatonis Slendro dan Pelog', 'mendengarkan perbedaan karakter suara gamelan pentatonis dengan alat musik diatonis', 'Tangga Nada Pentatonis'],
    ['Mengamati Prinsip Perspektif Satu Titik Hilang pada Gambar Jalan & Bangunan', 'mengidentifikasi garis pandang horizon serta mengecilnya ukuran benda menjauh', 'Perspektif 1 Titik Hilang'],
    ['Mengamati Teknik Pantomim, Olah Tubuh dan Ekspresi Tanpa Kata di Panggung', 'menangkap alur cerita lucu hanya dari gerakan tangan dan ekspresi wajah pemain', 'Amati Seni Pantomim'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'VI', '1 (Ganjil)', [
    ['Mengamati Unsur Irama, Keseimbangan dan Titik Fokus (Center of Interest) Poster', 'menganalisis alasan sebuah poster edukasi langsung menarik perhatian pembaca', 'Desain Visual & Fokus'],
    ['Mengamati Harmoni Paduan Suara Dua Suara dan Iringan Akor Sederhana', 'mengenali peran suara sopran dan alto dalam lagu daerah yang dinyanyikan berkelompok', 'Paduan Suara & Harmoni'],
    ['Mengamati Sejarah dan Perkembangan Batik Tulis, Batik Cap serta Printing', 'membedakan kehalusan motif canting batik tulis tradisional dengan cap industri', 'Teknik & Sejarah Batik VI'],
  ]],
  ['sen-alm', 'seni-budaya', 'Mengalami', 'VI', '2 (Genap)', [
    ['Mengamati Seni Kriya Anyaman Bambu, Tenun Ikat dan Ukir Kayu Warisan UNESCO', 'menggali nilai kesabaran, filosofi motif, dan kebanggaan budaya Nusantara', 'Kriya Warisan Budaya RI'],
    ['Mengamati Unsur Sinematografi Sederhana pada Film Pendek Edukasi Anak', 'mengamati sudut kamera dekat (close up) vs jauh (wide) dan tata pencahayaan adegan', 'Apresiasi Film Pendek SD'],
    ['Mengamati Kolaborasi Tari Kontemporer yang Memadukan Gerak Tradisi dan Modern', 'menganalisis inovasi gerak baru tanpa menghilangkan akar budaya daerah', 'Tari Kreasi Kontemporer'],
  ]],

  // ================= SENI BUDAYA — MENCIPTAKAN =================
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'I', '1 (Ganjil)', [
    ['Menggambar Bebas Keluarga dan Hewan Peliharaan Menggunakan Tarikan Garis Dasar', 'menggabungkan garis lurus, lengkung, dan lingkaran menjadi gambar utuh berwarna cerah', 'Gambar Garis & Bentuk I'],
    ['Membuat Cetakan Stempel Umbi Kentang / Wortel Berpola Bintang dan Bunga', 'mencelupkan potongan umbi pada pewarna aman untuk mencetak pola berulang di kertas', 'Cetak Stempel Sayuran'],
    ['Menyanyikan Lagu Anak Populer dengan Tepuk Tangan Mengikuti Ketukan Guru', 'menunjukkan ekspresi ceria dan pengucapan syair lagu secara jelas bersama kelas', 'Bernyanyi & Tepuk Irama I'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'I', '2 (Genap)', [
    ['Membuat Kolase Gunting-Tempel Bentuk Rumah dari Kertas Origami Warna-Warni', 'menggunting kertas sesuai pola persegi dan segitiga secara hati-hati lalu menempelkannya rapi', 'Kolase Kertas Lipat I'],
    ['Memperagakan Gerak Tari Sederhana Menirukan Bunga Mekar dan Pohon Tertiup Angin', 'menggerakkan lengan lembut dan langkah kaki kecil sesuai irama musik lembut', 'Tari Gerak Alam Kelas I'],
    ['Membentuk Buah dan Hewan Mungil dari Plastisin / Lilin Mainan Aman', 'menggulung dan memipihkan plastisin menjadi bentuk tiga dimensi apel, pisang, dan ulat', 'Bentuk Plastisin Awal'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'II', '1 (Ganjil)', [
    ['Melukis Ekspresi Pelangi dan Pemandangan Pantai dengan Perpaduan Warna Primer-Sekunder', 'mencampurkan warna merah-kuning-biru menjadi hijau dan jingga di atas kertas gambar', 'Melukis Campur Warna II'],
    ['Membuat Baju Adat Kertas Boneka (Paper Doll) Hias Motif Garis dan Titik', 'menggambar pola baju adat daerah lalu menghiasinya memakai spidol warna', 'Paper Doll Budaya Kelas II'],
    ['Membuat Karya Montase Sederhana dari Guntingan Gambar Majalah Bekas', 'menggabungkan gambar hewan dan taman menjadi komposisi cerita imajinatif baru', 'Montase Imajinatif II'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'II', '2 (Genap)', [
    ['Menyanyikan Lagu Daerah Pendek diiringi Alat Musik Ritmis Sendok dan Galon/Tamborin', 'menjaga kekompakan tempo saat bernyanyi dan memukul irama secara bersamaan', 'Nyanyi & Ritmis Sederhana'],
    ['Membuat Hiasan Gantung Burung atau Kupu-Kupu Bergerak (Mobile Art) dari Kertas Tebal', 'merangkai beberapa bentuk guntingan dengan benang sehingga bergoyang tertiup angin', 'Karya Gantung Mobile Art'],
    ['Membuat Gerak Tari Menirukan Aktivitas Menanam Padi dan Memanen Petani', 'merangkai empat gerakan bertema kegiatan warga desa secara kompak', 'Tari Aktivitas Petani II'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'III', '1 (Ganjil)', [
    ['Menggambar Komik Pendek 4 Panel Bertema Kejujuran dan Tolong-Menolong', 'menciptakan karakter sederhana lengkap dengan balon percakapan cerita bermoral', 'Komik 4 Panel Kelas III'],
    ['Membuat Kartu Pop-Up 3D Kejutan Hari Ibu atau Hari Guru dari Kertas Karton', 'memotong dan melipat bagian penyangga kertas agar gambar muncul timbul saat dibuka', 'Kartu Pop-Up 3D III'],
    ['Memainkan Pola Irama Sederhana 4/4 Menggunakan Pianika atau Rekorder Dasar', 'meniup nada C-D-E-F-G dengan posisi jari benar mengikuti notasi angka pendek', 'Praktik Pianika Dasar III'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'III', '2 (Genap)', [
    ['Membuat Wayang Kardus Karakter Fabel Nusantara untuk Pementasan Mini', 'menggambar, menggunting, mewarnai, dan memasang tangkai lidi pada tokoh kancil atau harimau', 'Kriya Wayang Fabel III'],
    ['Merangkai Gerak Tari Bertema Permainan Tradisional (Lompat Tali & Layang-Layang)', 'menggabungkan gerak dinamis berpasangan sesuai iringan ketukan gendang', 'Tari Tema Permainan III'],
    ['Membuat Cetakan Ecoprint Sederhana Daun Segar Menggunakan Teknik Pukul (Pounding)', 'memukul perlahan daun berpigmen warna di atas kain putih atau kertas gambar tebal', 'Ecoprint Pukul Daun III'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'IV', '1 (Ganjil)', [
    ['Membuat Karya Tie-Dye (Ikat Celup) Sapu Tangan Kain Polos dengan Pewarna Aman', 'mengikat kain putih dengan karet gelang menjadi pola melingkar lalu mewarnainya ceria', 'Seni Ikat Celup Tie-Dye'],
    ['Mengaransemen Iringan Ritmis Kreatif (Body Percussion) pada Lagu Daerah', 'memadukan tepuk dada, jentik jari, dan hentak kaki menjadi pola ritme bervariasi', 'Body Percussion Lagu IV'],
    ['Membuat Diorama Ekosistem Mini dalam Kotak Sepatu Bekas Penuh Warna', 'menata latar pemandangan tiga dimensi hutan atau laut dari kertas lipat dan ranting', 'Diorama Kotak Sepatu IV'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'IV', '2 (Genap)', [
    ['Merangkai Koreografi Tari Kreasi Daerah Menggunakan Properti Kipas atau Selendang', 'menciptakan variasi pola lantai baris lurus dan lingkaran dalam kelompok berempat', 'Koreografi Tari Kipas IV'],
    ['Memainkan Lagu Daerah Pendek (Ampar-Ampar Pisang / Gundul Pacul) pada Alat Melodis', 'membaca notasi angka lalu memainkannya dengan tempo stabil dan ekspresif', 'Ansambel Lagu Daerah IV'],
    ['Membuat Hiasan Dinding Macrame / Simpul Benang Makrame Sederhana', 'mempelajari dua simpul dasar tali katun menjadi gantungan pot atau kunci artistik', 'Kriya Simpul Tali Kelas IV'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'V', '1 (Ganjil)', [
    ['Menggambar Perspektif Sederhana Suasana Jalan Desa dan Deretan Pepohonan', 'menerapkan garis horizon dan titik hilang sehingga jalan tampak mengecil ke kejauhan', 'Gambar Perspektif Desa V'],
    ['Membuat Topeng Ekspresif Tari Nusantara Menggunakan Bubur Kertas atau Karton', 'membentuk hidung, mata, dan hiasan mahkota topeng penuh detail warna tradisional', 'Topeng Budaya Bubur Kertas'],
    ['Menciptakan Pantun Musikal atau Lagu Pendek 4 Baris Bertema Persahabatan', 'menyusun lirik singkat positif lalu memberinya melodi sederhana memakai pianika', 'Cipta Lagu Pendek Siswa V'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'V', '2 (Genap)', [
    ['Melukis di Atas Media Totebag Kanvas Menggunakan Cat Akrilik Tema Ragam Hias', 'memindahkan sketsa flora-fauna Nusantara ke tas kain agar menjadi karya fungsional', 'Lukis Totebag Ragam Hias'],
    ['Menampilkan Drama Musikal Pendek Kolaborasi Dialog, Nyanyian & Gerak Panggung', 'mengatur pembagian peran pemeran, pemusik, dan penata properti dalam kelompok', 'Drama Musikal Kelas V'],
    ['Membuat Karya Kerajinan Anyaman Bambu / Pita Saten Pola Kepang Berwarna', 'menganyam pola dua sampai tiga langkah guna menghasilkan tatakan gelas atau kipas rapi', 'Anyaman Lanjutan Kelas V'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'VI', '1 (Ganjil)', [
    ['Menciptakan Poster Digital atau Manual Kampanye Peduli Bumi dengan Tipografi Tegas', 'menggabungkan ilustrasi kuat, tata letak seimbang, dan kalimat ajakan persuasi', 'Poster Edukasi Kelas VI'],
    ['Membuat Karya Cetak Tinggi (Woodcut/Styrofoam Print) Motif Budaya Indonesia', 'mengukir pola pada pelat busa/karet lunak dan mencetaknya secara seri di atas kertas', 'Seni Cetak Grafis SD'],
    ['Memainkan Ansambel Musik Campuran (Pianika, Gitar/Ukulele & Alat Ritmis Kelas)', 'menggabungkan permainan melodi utama dan ritme pengiring secara harmonis', 'Ansambel Musik Campuran'],
  ]],
  ['sen-cip', 'seni-budaya', 'Menciptakan', 'VI', '2 (Genap)', [
    ['Menciptakan Karya Lukisan Kanvas Mini Bertema Kenangan Indah Masa Sekolah Dasar', 'memadukan teknik gradasi, bayangan, dan tekstur sapuan kuas secara ekspresif', 'Lukisan Kanvas Kenangan VI'],
    ['Merancang Koreografi Tari Kreasi Nusantara Lengkap Pola Lantai & Busana Sederhana', 'mementaskan tari hasil gubahan kelompok dengan kekompakan wiraga, wirama, dan wirasa', 'Koreografi Nusantara VI'],
    ['Menulis dan Mementaskan Naskah Teater Pendek Perpisahan yang Hangat dan Inspiratif', 'mengintegrasikan olah vokal, blocking panggung, musik latar, serta dekorasi buatan sendiri', 'Pementasan Teater Akhir VI'],
  ]],

  // ================= SENI BUDAYA — BERPIKIR DAN BEKERJA ARTISTIK =================
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'I', '1 (Ganjil)', [
    ['Mengenali Cara Memegang Kuas, Pensil Warna dan Gunting Tumpul dengan Aman', 'menggunakan peralatan berkarya seni secara tertib tanpa melukai diri atau teman', 'Keselamatan Alat Seni I'],
    ['Mencoba Membuat Warna Baru dengan Mencampur Cat Jari Merah, Kuning & Biru', 'bereksperimen menemukan warna hijau, ungu, dan oranye melalui percobaan langsung', 'Eksperimen Warna Jari I'],
    ['Merapikan Kembali Alat Gambar dan Membersihkan Sisa Potongan Kertas Setelah Selesai', 'membiasakan sikap tanggung jawab menjaga kebersihan sudut seni kelas', 'Rapi Berkarya Kelas I'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'I', '2 (Genap)', [
    ['Menemukan Benda Kelas yang Dapat Dijadikan Cap Pola (Tutup Botol, Garpu & Spons)', 'menguji berbagai cetakan unik untuk menciptakan hiasan bingkai foto', 'Eksplorasi Cap Benda Kelas'],
    ['Menyusun Posisi Bentuk Besar dan Kecil Pada Kertas Gambar Agar Seimbang', 'belajar menata objek utama di tengah bidang gambar sebelum diberi warna', 'Tata Letak Gambar Awal'],
    ['Menggunakan Kembali Sisa Kertas Lipat Perca Menjadi Hiasan Mosaik Lucu', 'mengurangi sampah kertas kelas dengan memanfaatkannya menjadi hiasan mosaik', 'Daur Ulang Kertas Perca I'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'II', '1 (Ganjil)', [
    ['Membandingkan Hasil Mewarnai Teknik Blok Penuh, Putar dan Gradasi Crayon', 'menguji tiga teknik goresan crayon untuk mendapatkan efek warna yang paling halus', 'Eksperimen Goresan Crayon'],
    ['Memanfaatkan Ranting Kering, Kulit Jagung atau Bijian Kering sebagai Hiasan Frame', 'merancang hiasan bingkai dari bahan alami yang mudah ditemukan di rumah', 'Kriya Bahan Alam II'],
    ['Membuat Alat Pengukur Irama Sederhana dari Stik Es Krim dan Karet Gelang', 'menguji perubahan bunyi petikan saat panjang karet atau tarikan diubah', 'Eksperimen Bunyi Stik'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'II', '2 (Genap)', [
    ['Menentukan Pilihan Warna Cerah vs Gelap untuk Menggambarkan Suasana Hati Cerita', 'bereksperimen membedakan gambar suasana pesta meriah dan suasana malam tenang', 'Warna & Suasana Cerita'],
    ['Merancang Langkah Kerja Pembuatan Topeng Kertas dari Sketsa hingga Tali Pengikat', 'mengikuti urutan langkah membuat, melubangi mata, dan mengikat karet secara mandiri', 'Prosedur Pembuatan Topeng'],
    ['Bekerja Sama Membagi Tugas Menggunting, Menempel dan Mewarnai Mural Kelompok', 'mengatur pembagian peran agar poster besar kelompok selesai tepat waktu', 'Kolaborasi Mural Kelas II'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'III', '1 (Ganjil)', [
    ['Membuat Palet Warna Alami dari Kunyit, Daun Suji, Buah Naga dan Kopi', 'menguji ketahanan dan kecerahan cat pewarna alami tumbuhan di atas kertas tebal', 'Eksplorasi Pewarna Alami'],
    ['Mengubah Bentuk Dasar Angka dan Huruf Menjadi Gambar Karakter Kartun Hewan', 'mengembangkan pemikiran kreatif mengubah angka 2 menjadi angsa atau 8 menjadi beruang', 'Imajinasi Angka ke Gambar'],
    ['Menyiapkan Daftar Alat-Bahan dan Sketsa Awal Sebelum Memulai Proyek Kolase', 'membiasakan perencanaan kerja artistik agar hasil karya rapi dan terarah', 'Rencana Kerja Karya III'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'III', '2 (Genap)', [
    ['Bereksperimen Menggabungkan Bahan Alam dan Kardus Bekas Menjadi Miniatur Rumah Adat', 'memilih teknik lem dan penyambungan kuat agar miniatur berdiri kokoh', 'Teknik Konstruksi Miniatur'],
    ['Mencoba Teknik Pointilis (Melukis dengan Titik-Titik Spidol Warna Rapat)', 'membangun gradasi terang-gelap buah menggunakan kerapatan titik warna', 'Teknik Lukis Pointilis III'],
    ['Memilih Properti Bunyi dan Gerak yang Tepat untuk Mengiringi Pembacaan Puisi', 'mengatur keselarasan efek suara gemericik atau lonceng kecil dengan isi puisi', 'Soundscape Puisi Kelas III'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'IV', '1 (Ganjil)', [
    ['Memecahkan Masalah Keseimbangan Miniatur Patung Agar Berdiri Tegak di Meja', 'menguji titik tumpu alas karton dan pemberat ramah lingkungan pada karya tiga dimensi', 'Rekayasa Tumpuan Karya'],
    ['Menguji Teknik Batik Kertas Sederhana Memakai Krayon Lilin Putih dan Cat Air (Resist)', 'membuktikan penolakan air oleh lapisan lilin krayon saat melukis motif garis batik', 'Teknik Resist Lilin-Cat'],
    ['Menyusun Papan Ide (Moodboard) Sebelum Merancang Kostum atau Poster Kelas', 'mengumpulkan sketsa, potongan warna, dan referensi motif sebagai panduan berkarya', 'Membuat Moodboard Karya'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'IV', '2 (Genap)', [
    ['Menyesuaikan Gerak Tari dengan Ukuran Ruang Kelas dan Irama Musik Pengiring', 'mengatur jarak antarpenari agar bebas bergerak tanpa saling bertabrakan', 'Tata Ruang Gerak Tari IV'],
    ['Mengombinasikan Teknik Menggambar Spidol Tipis dan Sapuan Cat Air (Mixed Media)', 'menemukan perpaduan bahan berbeda untuk memperkaya detail ilustrasi cerita', 'Eksplorasi Mixed Media IV'],
    ['Memilih Limbah Plastik Bersih dan Tutup Botol Warna Menjadi Mosaik Ramah Bumi', 'mengelompokkan tutup botol menurut gradasi warna untuk menyusun gambar besar kelas', 'Mosaik Tutup Botol Hijau'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'V', '1 (Ganjil)', [
    ['Eksplorasi Teknik Melukis Menggunakan Spatula Kertas, Spons dan Goresan Kuas Kasar', 'membandingkan efek tekstur cat akrilik dari beragam alat oles alternatif', 'Alat Lukis Eksperimental'],
    ['Merancang Tata Letak Infografis Tangan yang Mudah Dibaca dan Menarik secara Visual', 'menerapkan hierarki ukuran judul, ikon, dan jarak antarbagian agar rapi', 'Layout & Tipografi Karya V'],
    ['Memodifikasi Alat Musik Perkusi Daur Ulang agar Menghasilkan Nada Berbeda', 'mengatur volume isi air dalam botol kaca untuk menciptakan tangga nada pentatonis/diatonis', 'Rekayasa Nada Botol Kaca'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'V', '2 (Genap)', [
    ['Mencoba Teknik Anyaman Makrame dan Jahit Jelujur Sederhana untuk Tas Kecil Kain', 'merancang pola jahitan kuat serta hiasan manik kayu pada kriya tekstil siswa', 'Kriya Tekstil & Jahit Dasar'],
    ['Mengatur Tata Cahaya Sederhana (Lampu Senter & Kertas Warna) untuk Teater Bayangan', 'bereksperimen mengubah jarak wayang kardus dari sumber cahaya untuk efek raksasa', 'Eksplorasi Teater Bayangan'],
    ['Menyusun Jadwal Latihan dan Manajemen Produksi Pentas Seni Kelompok V', 'mengelola pembagian peran sutradara mini, penata panggung, dan pemusik secara tertib', 'Manajemen Produksi Seni V'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'VI', '1 (Ganjil)', [
    ['Proses Revisi Karya Seni Melalui Sketsa Alternatif (Thumbnail Sketches) Sebelum Final', 'membuat tiga sketsa kecil konsep poster berbeda lalu memilih rancangan terkuat', 'Thumbnail Sketsa Desain'],
    ['Bereksperimen Membuat Kertas Daur Ulang Bertekstur Serat Daun dari Limbah Kertas Kelas', 'memblender kertas bekas dengan serat alam lalu mencetak dan mengeringkannya rapi', 'Pembuatan Kertas Daur Ulang'],
    ['Merancang Transisi Perubahan Pola Lantai yang Mulus pada Tari Kreasi Kelompok', 'mengatur hitungan perpindahan formasi dari barisan V menjadi lingkaran tanpa jeda kaku', 'Transisi Koreografi Mulus'],
  ]],
  ['sen-art', 'seni-budaya', 'Berpikir dan Bekerja Artistik', 'VI', '2 (Genap)', [
    ['Mengintegrasikan Unsur Rupa, Musik, dan Narasi dalam Video Stop-Motion Sederhana', 'mengambil rangkaian foto pergeseran objek plastisin menjadi animasi pendek bertema pesan baik', 'Proyek Animasi Stop-Motion'],
    ['Menyelesaikan Kendala Teknis Pementasan dan Penataan Akustik Ruang Kelas', 'menguji kejelasan vokal tanpa pengeras suara serta posisi panggung yang terlihat semua penonton', 'Tata Panggung & Akustik VI'],
    ['Mengarsipkan Dokumentasi Proses Karya dari Ide Awal Hingga Pameran Akhir SD', 'menyusun portofolio digital/cetak lengkap dengan foto proses pengerjaan karya', 'Dokumentasi Portofolio VI'],
  ]],

  // ================= SENI BUDAYA — MEREFLEKSIKAN =================
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'I', '1 (Ganjil)', [
    ['Menyebutkan Warna dan Objek yang Paling Disukai pada Gambar Sendiri', 'bercerita singkat mengapa memilih warna tertentu saat menggambar pemandangan atau hewan', 'Refleksi Pilihan Warna I'],
    ['Mengapresiasi Karya Teman Sebangku dengan Memberikan Stiker Bintang Senyum', 'menunjukkan sikap gembira melihat hasil gambar teman tanpa membanding-bandingkan', 'Apresiasi Bintang Teman'],
    ['Menceritakan Bagian Paling Menyenangkan Saat Mencetak Pola Jari dan Sayuran', 'mengungkapkan kesan pengalaman pertama bereksperimen dengan warna di kelas', 'Cerita Pengalaman Seni I'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'I', '2 (Genap)', [
    ['Menilai Kejelasan Suara dan Keceriaan Wajah Saat Menyanyi Bersama di Kelas', 'merefleksikan apakah diri sudah bernyanyi dengan semangat dan kompak bersama teman', 'Refleksi Menyanyi Ceria'],
    ['Menceritakan Tantangan Menggunting Garis Lengkung dan Cara Memperbaikinya', 'menyadari hal yang mudah dan hal yang perlu dilatih lagi ketika berkarya kolase', 'Evaluasi Gunting Tempel'],
    ['Memajang Karya Kelas I dengan Rapi di Dinding Kelas dan Menjaganya', 'menghargai hasil karya seluruh teman agar dinding pameran tetap bersih dan indah', 'Menjaga Galeri Kelas I'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'II', '1 (Ganjil)', [
    ['Membandingkan Hasil Pencampuran Warna yang Berhasil dan yang Terlalu Gelap', 'menemukan alasan warna menjadi keruh dan cara mencampur warna cerah berikutnya', 'Evaluasi Campuran Warna'],
    ['Menulis Satu Kalimat Pesan Positif Tentang Karya Origami Teman Kelompok', 'menyampaikan pujian sopan mengenai kerapian lipatan atau paduan warna kertas teman', 'Umpan Balik Karya Origami'],
    ['Mengungkapkan Perasaan Ketika Menampilkan Tari Gerak Hewan di Depan Kelas', 'mengenali rasa percaya diri maupun rasa malu serta cara berani tampil berikutnya', 'Refleksi Percaya Diri II'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'II', '2 (Genap)', [
    ['Menilai Kekompakan Permainan Alat Ritmis Daur Ulang Antar-Baris Meja', 'mendengarkan apakah bunyi tepukan sudah serempak atau masih saling mendahului', 'Evaluasi Kompak Ritme II'],
    ['Merefleksikan Kebersihan dan Keselamatan Kerja Selama Membuat Karya Kertas', 'menilai ketaatan kelompok dalam merapikan gunting, lem, dan potongan sisa', 'Refleksi Tertib Berkarya'],
    ['Menceritakan Makna Gambar Kartun dan Karya Montase Buatan Sendiri', 'menjelaskan alur cerita sederhana di balik potongan gambar tempel yang dibuat', 'Cerita Karya Montase II'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'III', '1 (Ganjil)', [
    ['Menilai Keseimbangan Tata Letak dan Kejelasan Cerita pada Komik 4 Panel', 'memeriksa apakah gambar karakter dan tulisan balon kata mudah dibaca teman lain', 'Evaluasi Komik Anak III'],
    ['Memberikan Saran Membangun Tentang Kerapian Arsiran dan Gradasi Karya Teman', 'memakai kalimat santun "Warnanya sudah cerah, akan lebih hidup bila ditambah arsiran"', 'Saran Santun Gradasi'],
    ['Merefleksikan Pengalaman Mencoba Pewarna Alami Kunyit dan Daun Suji', 'membandingkan kelebihan pewarna alam yang ramah lingkungan dengan cat sintetis', 'Refleksi Pewarna Alami'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'III', '2 (Genap)', [
    ['Mengapresiasi Keunikan Suara Alat Musik Daerah Indonesia yang Diperdengarkan', 'menuliskan kesan keindahan bunyi angklung, sasando, dan kolintang dalam jurnal seni', 'Jurnal Apresiasi Musik III'],
    ['Mengevaluasi Kesesuaian Gerak Wayang Kardus dengan Karakter Tokoh Fabel', 'menilai apakah gerakan tangan dan intonasi suara sudah cocok dengan sifat tokoh cerita', 'Refleksi Wayang Fabel'],
    ['Memilih Satu Karya Terbaik Selama Satu Semester dan Menulis Alasannya', 'melatih penilaian diri terhadap kemajuan kerapian dan kreativitas diri sendiri', 'Refleksi Karya Semester III'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'IV', '1 (Ganjil)', [
    ['Merefleksikan Teknik Pengikatan Tie-Dye yang Menghasilkan Motif Paling Kontras', 'menganalisis kaitan kekencangan ikatan karet gelang dengan kejernihan pola warna kain', 'Evaluasi Motif Tie-Dye'],
    ['Menilai Kekompakan Aransemen Body Percussion Melalui Rekaman Latihan Kelas', 'menemukan bagian ketukan yang sudah serasi dan bagian yang perlu diselaraskan', 'Refleksi Body Percussion'],
    ['Menuliskan Kesan Kunjungan Pameran Virtual / Museum Seni Daerah', 'menceritakan satu karya seni Nusantara atau lukisan yang paling menginspirasi diri', 'Catatan Kunjungan Seni'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'IV', '2 (Genap)', [
    ['Mengevaluasi Peran Properti Kipas dan Selendang Saat Pementasan Tari Kelompok', 'menilai apakah properti membantu keindahan gerak atau justru mengganggu keseimbangan', 'Evaluasi Properti Tari IV'],
    ['Membandingkan Hasil Eksperimen Mixed Media Spidol-Cat Air dengan Karya Sebelumnya', 'mengidentifikasi perkembangan keberanian memadukan garis detail dan warna lembut', 'Refleksi Mixed Media IV'],
    ['Memberikan Apresiasi Tertulis Berbentuk Kartu Bintang pada Galeri Mosaik Kelas', 'menghargai pesan pelestarian lingkungan pada karya mosaik teman kelompok lain', 'Kartu Apresiasi Galeri IV'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'V', '1 (Ganjil)', [
    ['Menilai Akurasi Garis Horizon dan Proporsi Kedalaman pada Gambar Perspektif', 'memeriksa kesesuaian arah garis bangunan menuju titik hilang di gambar sendiri dan teman', 'Audit Gambar Perspektif V'],
    ['Merefleksikan Kekuatan Pesan Sosial dalam Ilustrasi Cerita Rakyat Karya Kelompok', 'mengevaluasi apakah ekspresi tokoh pada ilustrasi mampu menyampaikan nilai moral cerita', 'Refleksi Pesan Ilustrasi'],
    ['Menilai Ketepatan Tangga Nada dan Dinamika Suara Saat Memainkan Lagu Daerah', 'mengenali bagian melodi tinggi-rendah yang masih perlu dilatih penjariannya', 'Evaluasi Melodi Kelas V'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'V', '2 (Genap)', [
    ['Merefleksikan Kerja Sama Tim di Belakang Layar Selama Drama Musikal Kelas', 'menghargai peran penata suara, pembuat properti, serta pemain yang saling mendukung', 'Refleksi Tim Pementasan V'],
    ['Menganalisis Perbedaan Nilai Estetika Batik Tradisional dengan Karya Modern', 'mengungkapkan pendapat menghargai keahlian perajin tradisional Indonesia', 'Apresiasi Batik & Modern'],
    ['Menulis Rencana Perbaikan Teknik Melukis dan Berkarya Kriya untuk Kelas VI', 'menetapkan target keterampilan artistik pribadi berdasarkan evaluasi portofolio', 'Target Kreatif Menuju VI'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'VI', '1 (Ganjil)', [
    ['Menilai Efektivitas Pesan Kampanye Visual dan Keterbacaan Poster Siswa VI', 'menguji apakah teman di baris belakang dapat langsung memahami pesan poster dalam 5 detik', 'Evaluasi Poster Kampanye'],
    ['Merefleksikan Kesabaran dan Ketelitian Selama Proses Mengukir Cetak Grafis', 'menceritakan cara mengatasi kendala ketebalan tinta dan hasil cetak terbalik', 'Refleksi Cetak Grafis VI'],
    ['Mengapresiasi Harmoni Paduan Suara Dua Suara dan Ansambel Campuran Kelas VI', 'menilai keseimbangan volume suara pengiring agar vokal utama tetap terdengar jernih', 'Evaluasi Harmoni Ansambel'],
  ]],
  ['sen-ref', 'seni-budaya', 'Merefleksikan', 'VI', '2 (Genap)', [
    ['Refleksi Menyeluruh Portofolio Karya Seni Rupa Kelas I hingga Kelas VI', 'menelusuri pertumbuhan imajinasi, kepercayaan diri, dan teknik berkarya selama di SD', 'Refleksi Portofolio VI'],
    ['Mengevaluasi Kepuasan Penonton Saat Pementasan Teater dan Tari Akhir Tahun', 'mengumpulkan masukan positif dari guru dan orang tua atas penampilan seni kelas VI', 'Evaluasi Pentas Akhir VI'],
    ['Mengungkapkan Komitmen Terus Mencintai dan Melestarikan Seni Budaya Daerah', 'merumuskan cara generasi muda mengapresiasi seniman dan kesenian lokal Nusantara', 'Komitmen Cinta Seni RI'],
  ]],

  // ================= SENI BUDAYA — BERDAMPAK =================
  ['sen-dam', 'seni-budaya', 'Berdampak', 'I', '1 (Ganjil)', [
    ['Membuat Kalung Hias Kertas Warna Hadiah Persahabatan untuk Teman Sebangku', 'merangkai kertas warna membentuk kalung atau gelang persahabatan untuk diberikan dengan senyum', 'Hadiah Persahabatan I'],
    ['Menghias Poster Aturan Kelas dengan Gambar Bintang Ceria Agar Teman Semangat', 'membuat hiasan gambar warna di pojok aturan kelas supaya suasana ruang terasa hangat', 'Hiasan Aturan Kelas Ceria'],
    ['Menyanyikan Lagu Ucapan Terima Kasih dan Salam Pagi untuk Menyambut Guru', 'menggunakan nyanyian dan tepuk gembira guna menciptakan pagi belajar penuh semangat', 'Lagu Sambut Pagi Kelas I'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'I', '2 (Genap)', [
    ['Membuat Kartu Penyemangat Sembuh untuk Teman yang Sedang Sakit di Rumah', 'menggambar bunga, matahari, dan ucapan lekas sembuh penuh perhatian untuk sahabat kelas', 'Kartu Empati Teman Sakit'],
    ['Menghias Kotak Tisu atau Gelas Pensil Kelas Dari Botol Bekas Warna-Warni', 'mengubah kemasan bekas menjadi tempat alat tulis rapi yang dipakai bersama di meja', 'Tempat Pensil Kelas Ramah'],
    ['Membuat Papan Senyum Harian Kelas untuk Menumbuhkan Suasana Saling Menyapa', 'menggambar ikon wajah tersenyum yang membantu siswa membagikan kabar gembira tiap pagi', 'Papan Senyum Kelas I'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'II', '1 (Ganjil)', [
    ['Membuat Kartu Ucapan Hari Guru Nasional Berisi Gambar Bunga dan Terima Kasih', 'memberikan karya tulus kepada guru serta petugas sekolah sebagai wujud rasa hormat', 'Karya Spesial Hari Guru'],
    ['Membuat Poster Mini "Ayo Cuci Tangan Sebelum Makan" di Dekat Wastafel Sekolah', 'menyusun ilustrasi menarik yang mengingatkan teman menjaga kebersihan tangan setiap hari', 'Poster Cuci Tangan II'],
    ['Membuat Topeng Ceria untuk Menghibur Adik-Adik Kelas I Saat Jam Istirahat', 'menciptakan karya topeng karakter lucu dan memakainya dalam dongeng singkat ramah anak', 'Pertunjukan Hibur Adik II'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'II', '2 (Genap)', [
    ['Membuat Stiker Gambar "Jaga Ketertiban Antre & Pelan Berjalan di Koridor"', 'mendesain rambu visual ramah anak agar lorong kelas tetap aman dan tenang', 'Rambu Ramah Koridor II'],
    ['Mengumpulkan Karya Origami Bunga Menjadi Buket Hiasan Ruang Perpustakaan Sekolah', 'menyumbangkan karya seni kelompok untuk memperindah pojok baca sekolah', 'Taman Origami Pustaka II'],
    ['Mementaskan Gerak Lagu Kebersihan Lingkungan di Lapangan Upacara Hari Sabtu', 'mengajak teman seangkatan bersemangat menjaga halaman tetap bersih lewat lagu gerak', 'Gerak Lagu Lingkungan II'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'III', '1 (Ganjil)', [
    ['Membuat Komik Pendek Kampanye "Berkata Baik & Tidak Mengejek Teman"', 'memajang karya komik bertema pertemanan rukun di papan mading agar dibaca banyak siswa', 'Komik Anti-Ejekan Mading'],
    ['Mendesain Label Tempat Sampah Organik, Kertas & Plastik yang Mudah Dipahami', 'menggambar ikon jelas warna hijau, kuning, dan biru untuk memudahkan pemilahan sampah', 'Desain Label Pilah Sampah'],
    ['Menyusun Brosur Lipat Kenalkan Makanan Sehat Daerah kepada Orang Tua Siswa', 'menghias brosur gizi dengan ilustrasi warna-warni jajanan tradisional sehat', 'Brosur Kuliner Sehat III'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'III', '2 (Genap)', [
    ['Membuat Mainan Edukatif Kartu Huruf/Angka Bergambar untuk Adik TK atau Kelas I', 'menciptakan kartu belajar warna cerah yang membantu adik kelas mengenal huruf dan berhitung', 'Karya Kartu Belajar Adik'],
    ['Menghias Kotak Donasi Buku Layak Baca dari Kardus Bekas dengan Motif Nusantara', 'membuat wadah pengumpulan buku bacaan menarik untuk disalurkan ke taman baca', 'Kotak Donasi Buku Indah'],
    ['Membacakan Dongeng dengan Wayang Kardus Buatan Sendiri di Perpustakaan Sekolah', 'menghadirkan keceriaan literasi melalui pementasan boneka kertas di hadapan kelas lain', 'Panggung Literasi Sekolah'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'IV', '1 (Ganjil)', [
    ['Merancang Poster Edukasi Anti-Sampah Plastik Sekali Pakai di Kantin Sekolah', 'menggunakan kombinasi ilustrasi tegas dan ajakan membawa botol minum serta kotak bekal', 'Kampanye Kantin Bebas Plastik'],
    ['Membuat Gantungan Kunci Kayu/Karton Bertuliskan Kata Penyemangat untuk Teman', 'menghasilkan karya kriya bermakna bertuliskan pesan optimis dan persahabatan', 'Gantungan Kata Penyemangat'],
    ['Menghias Tangga dan Dinding UKS dengan Poster Gambar Langkah P3K Ramah Anak', 'membuat bagan visual warna-warni tentang pertolongan luka ringan yang membantu pasien UKS', 'Visual Edukasi Ruang UKS'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'IV', '2 (Genap)', [
    ['Membuat Kipas Tari dan Souvenir Mini Nusantara untuk Peringatan Hari Pendidikan', 'menghasilkan kriya budaya bernilai seni tinggi yang dibagikan kepada tamu acara sekolah', 'Kriya Souvenir Nusantara'],
    ['Mendesain Papan Informasi Kebun Toga & Tanaman Sekolah Lengkap dengan Ilustrasi', 'membuat papan nama tanaman obat keluarga yang mengedukasi seluruh siswa tentang khasiatnya', 'Papan Edukasi Kebun Toga'],
    ['Menampilkan Paduan Musik Ritmis Daur Ulang pada Upacara Hari Bumi Sekolah', 'menginspirasi komunitas sekolah tentang potensi barang bekas menjadi karya musik merdu', 'Konser Musik Daur Ulang IV'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'V', '1 (Ganjil)', [
    ['Membuat Majalah Dinding (Mading) Edisi Khusus Pahlawan dan Cinta Tanah Air', 'menggabungkan ilustrasi tokoh pahlawan, puisi siswa, dan kaligrafi judul penuh warna', 'Mading Pahlawan Nusantara'],
    ['Merancang Kampanye Visual Hemat Air dan Menanam Pohon di Wilayah Sekitar Sekolah', 'menyajikan infografis kreatif mengenai dampak kekeringan dan ajakan menanam satu bibit', 'Infografis Aksi Hijau V'],
    ['Membuat Bingkai Foto Kenangan Berbahan Bubur Kertas sebagai Hadiah untuk Orang Tua', 'menciptakan kriya fungsional ramah lingkungan yang berkesan bagi keluarga di rumah', 'Bingkai Daur Ulang Keluarga'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'V', '2 (Genap)', [
    ['Mengadakan Pameran Mini Karya Batik Kertas & Kerajinan Sekolah untuk Penggalangan Dana Sosial', 'mempresentasikan keindahan karya sendiri sekaligus menumbuhkan empati berbagi kepada sesama', 'Pameran Karya Bakti Sosial'],
    ['Membuat Video Pendek atau Flipbook Bergambar Ajakan Berhenti Membuang Makanan', 'menciptakan media naratif kreatif untuk menumbuhkan rasa syukur atas makanan di sekolah', 'Flipbook Hargai Pangan V'],
    ['Menghias Sudut Baca Terbuka Halaman Sekolah dengan Mural Mini Bertema Imajinasi', 'bekerja sama mempercantik area membaca luar kelas agar teman betah membaca buku', 'Pojok Baca Penuh Warna V'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'VI', '1 (Ganjil)', [
    ['Merancang Katalog Pameran Karya Siswa SD untuk Dipublikasikan kepada Orang Tua', 'menyusun tata letak buku mini berisi foto karya, nama pembuat, dan pesan moral karya', 'Katalog Pameran Siswa VI'],
    ['Menciptakan Reklame Produk Lokal/Koperasi Sekolah yang Jujur, Etis dan Menarik', 'membantu pemasaran produk sehat buatan warga sekolah melalui desain grafis menarik', 'Reklame Koperasi Sekolah'],
    ['Mengajar Ekstrakurikuler Mini Melipat Origami / Menggambar Dasar kepada Adik Kelas II', 'membagikan keterampilan artistik kelas VI sebagai mentor muda bagi adik kelas', 'Mentor Seni Adik Kelas'],
  ]],
  ['sen-dam', 'seni-budaya', 'Berdampak', 'VI', '2 (Genap)', [
    ['Meninggalkan Karya Prasasti Mural / Poster Pesan Kebaikan Angkatan untuk Sekolah', 'bekerja sama menciptakan karya monumental kelas VI bertema semangat belajar adik kelas', 'Karya Kenangan Angkatan VI'],
    ['Mementaskan Kolaborasi Lagu Daerah dan Tari Nusantara di Acara Pelepasan Siswa', 'mengangkat kebanggaan budaya daerah Indonesia di hadapan seluruh wali murid dan guru', 'Pentas Budaya Pelepasan VI'],
    ['Menulis Buku Antologi Puisi Bergambar Digital/Cetak Angkatan untuk Perpustakaan SD', 'menyatukan karya ilustrasi dan tulisan reflektif sebagai warisan literasi sekolah', 'Antologi Karya Siswa VI'],
  ]],

  // ================= PJOK — TERAMPIL BERGERAK =================
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'I', '1 (Ganjil)', [
    ['Variasi Jalan Maju, Jalan Mundur, Jalan Menyamping dan Berjinjit Mengikuti Garis', 'menjaga keseimbangan badan serta arah langkah lurus pada lintasan garis lapangan', 'Variasi Langkah Jalan I'],
    ['Lompat Katak dan Meloncat Dua Kaki Meniru Kanguru dengan Pendaratan Lutut Mengeper', 'menekuk kedua lutut saat mendarat agar tumpuan aman dan tidak terasa sakit', 'Lompat Aman Kelas I'],
    ['Mengenal Arah Gerak Ruang Aman (Cepat–Lambat, Tinggi–Rendah) di Lapangan', 'menyesuaikan kecepatan lari pelan dan sikap jongkok-berdiri mengikuti tanda peluit', 'Eksplorasi Ruang Gerak I'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'I', '2 (Genap)', [
    ['Gerak Dasar Manipulatif Menggelindingkan dan Melempar Bola Besar ke Sasaran', 'mengarahkan bola karet menyusuri tanah atau melambung tepat ke keranjang sasaran dekat', 'Lempar & Gelinding Bola I'],
    ['Menangkap Bola Lambung dengan Kedua Telapak Tangan Terbuka Mengikuti Arah Bola', 'memusatkan pandangan ke bola dan menarik kedua tangan saat bola tertangkap', 'Tangkap Bola Kelas I'],
    ['Latihan Berdiri Satu Kaki (Sikap Bangau) dan Berjalan di Atas Garis Pita Lurus', 'mempertahankan posisi tubuh tegak seimbang selama delapan hitungan dengan tenang', 'Keseimbangan Bangau I'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'II', '1 (Ganjil)', [
    ['Berlari Berbelok-Belok (Zig-Zag) Melewati Kerucut dan Lomba Lari Pendek 20 Meter', 'mengayunkan lengan seirama langkah kaki tanpa menyentuh rintangan kun', 'Lari Zig-Zag Kelas II'],
    ['Kombinasi Gerak Memutar Lengan, Meliukkan Badan dan Menekuk Lutut Statis', 'melatih kelenturan sendi bahu, pinggang, dan kaki secara perlahan serta terkendali', 'Nonlokomotor Lentur II'],
    ['Gerak Dasar Menendang Bola Diam Menggunakan Kaki Bagian Dalam Berpasangan', 'menempatkan kaki tumpu di samping bola lalu menendang perlahan ke arah teman', 'Tendang Bola Kelas II'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'II', '2 (Genap)', [
    ['Melompati Tali Karet/Simpai Rendah dengan Tolakan Satu dan Dua Kaki', 'mengatur irama lompatan melewati tali setinggi mata kaki dengan pendaratan lentur', 'Lompat Tali Dasar II'],
    ['Senam Lantai Awal: Berguling ke Samping (Guling Balak) di Atas Matras Aman', 'merapatkan tangan di dada dan menggulingkan tubuh lurus ke kanan maupun ke kiri', 'Guling Samping Matras II'],
    ['Permainan Memukul Bola Plastik Ringan Menggunakan Raket Kardus atau Tangan', 'melatih koordinasi mata dan ayunan tangan memantulkan bola balon/plastik ke atas', 'Pukul Bola Ringan II'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'III', '1 (Ganjil)', [
    ['Kombinasi Jalan Cepat, Lari Selingan dan Lompat Simpai Berurutan di Lintasan', 'memindahkan ritme gerak mulus dari berjalan cepat menjadi berlari dan melompati simpai', 'Sirkuit Gerak Kelas III'],
    ['Menggiring (Dribbling) dan Mengoper Bola Besar Menggunakan Kedua Tangan maupun Kaki', 'mengontrol laju pantulan bola atau tendangan kecil sambil berjalan maju pelan', 'Kontrol Bola Kelas III'],
    ['Gerak Keseimbangan Dinamis Berjalan di Atas Balok Titian Rendah dengan Tenang', 'merentangkan kedua lengan ke samping menjaga pusat gravitasi sepanjang balok titian', 'Titian Keseimbangan III'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'III', '2 (Genap)', [
    ['Melempar Bola Kasti Arah Melambung, Mendatar dan Menyusur Tanah Berpasangan', 'membedakan posisi lepasnya bola untuk menghasilkan lintasan lambung dan datar akurat', 'Variasi Lempar Kasti III'],
    ['Kombinasi Memukul Bola Kasti Sederhana dan Berlari Menuju Pos Aman', 'memegang pemukul kasti dengan aman lalu berlari menuju tiang hinggap setelah memukul', 'Pukul & Lari Kasti III'],
    ['Pengenalan Gerak Meluncur di Kolam Dangkal atau Simulasi Gerak Tungkai Gaya Bebas', 'menggerakkan kedua kaki naik-turun bergantian dari pangkal paha secara ritmis', 'Dasar Akuatik Kelas III'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'IV', '1 (Ganjil)', [
    ['Kombinasi Gerak Dasar Mengoper (Passing) dan Menembak (Shooting) Sepak Bola Mini', 'menghentikan bola dengan telapak/kaki dalam sebelum mengoper tepat ke sasaran gawang kecil', 'Passing & Shooting Bola Mini'],
    ['Teknik Dasar Passing Bawah dan Passing Atas Bola Voli Menggunakan Bola Lunak/Balon', 'merapatkan kedua lengan lurus dan menekuk lutut saat menerima pantulan bola voli mini', 'Passing Voli Mini Kelas IV'],
    ['Rangkaian Start Berdiri, Lari Cepat 40 Meter dan Tolakan Lompat Jauh Tanpa Awalan', 'melakukan posisi siap start lalu menumpu dengan kaki terkuat ke bak pasir/matras aman', 'Atletik Dasar Kelas IV'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'IV', '2 (Genap)', [
    ['Pukulan Dasar Bulu Tangkis Mini (Pegangan Forehand & Servis Pendek Kok Plastik)', 'memegang raket ringan dengan luwes dan mengarahkan kok melewati tali net rendah', 'Bulu Tangkis Mini Kelas IV'],
    ['Variasi Sikap Kuda-Kuda Tengah, Kuda-Kuda Depan dan Pukulan Lurus Bela Diri Dasar', 'menekuk lutut kokoh pada kuda-kuda dasar serta meluruskan pukulan depan terkontrol', 'Bela Diri Dasar Kelas IV'],
    ['Gerak Berirama Ayunan Lengan Silang-Rentang Seiring Langkah Kaki Mengikuti Musik', 'menyelaraskan gerakan tangan dan langkah kaki dalam delapan hitungan penuh', 'Irama Gerak Kelas IV'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'V', '1 (Ganjil)', [
    ['Kombinasi Gerak Menggiring Bola Basket Mini (Dribbling) Sambil Mengubah Arah Lari', 'memantulkan bola setinggi pinggang tanpa melihat terus ke bola sambil melewati kun', 'Dribble & Pivot Basket V'],
    ['Teknik Dasar Lempar Tangkap Bola Kasti/Rounders dan Taktik Memukul ke Ruang Kosong', 'memadukan ayunan pemukul terarah dengan teknik tangkap bola lambung satu-dua tangan', 'Rounders & Kasti Lanjut V'],
    ['Lompat Jauh Gaya Jongkok: Awalan Lari, Tumpuan Papan, Melayang dan Mendarat Aman', 'menggabungkan empat fase lompat jauh secara runtut dengan bantuan papan tolakan aman', 'Lompat Jauh Gaya Jongkok'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'V', '2 (Genap)', [
    ['Servis Atas dan Smash Ringan Bola Voli Mini dalam Permainan Modifikasi 3 Lawan 3', 'melakukan lambungan bola servis terkontrol serta koordinasi umpan dan pukulan aman', 'Volley Modifikasi 3v3 V'],
    ['Rangkaian Senam Lantai: Sikap Kayang Pendek, Sikap Lilin dan Meroda Terbimbing', 'mempraktikkan pemanasan punggung lengkap serta sikap lilin lurus dengan bantuan teman', 'Senam Lantai Lanjut V'],
    ['Teknik Meluncur, Mengambil Napas dan Gerak Lengan Renang Gaya Dada di Air Dangkal', 'mengatur irama tarikan kedua lengan dengan hembusan gelembung napas di dalam air', 'Renang Gaya Dada Kelas V'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'VI', '1 (Ganjil)', [
    ['Kombinasi Strategi Penyerangan dan Pertahanan dalam Permainan Sepak Bola Mini 5v5', 'mengatur perpindahan posisi antara penyerang dan bertahan secara efektif dan aman', 'Taktik Bola Mini 5v5 VI'],
    ['Kombinasi Servis, Pukulan Lob dan Pengembalian Net dalam Permainan Bulu Tangkis Mini', 'mengatur langkah kaki (footwork) menuju bagian depan dan belakang lapangan permainan', 'Bulu Tangkis Terampil VI'],
    ['Pencak Silat Dasar: Pola Langkah Segitiga, Elakan Samping dan Tangkisan Bawah-Atas', 'merangkai jurus sederhana pencak silat sebagai warisan seni bela diri Nusantara', 'Jurus Dasar Pencak Silat VI'],
  ]],
  ['pjok-ter', 'pjok', 'Terampil Bergerak', 'VI', '2 (Genap)', [
    ['Tolak Peluru Modifikasi Bola Karet Berisi Pasir: Cara Memegang, Awalan & Tolakan', 'mendorong peluru modifikasi dari pangkal leher ke sudut 45 derajat dengan aman', 'Tolak Peluru Modifikasi VI'],
    ['Rangkaian Gerak Senam Lantai Terpadu (Guling Depan Lanjut Sikap Pesawat Terbang)', 'menggabungkan kelenturan guling dan keseimbangan statis dengan aliran gerak halus', 'Rangkaian Senam Lantai VI'],
    ['Uji Keterampilan Gerak Multikategori Persiapan Lulus Sekolah Dasar', 'menampilkan penguasaan lokomotor, manipulatif, dan kebugaran dalam pos ujian praktik', 'Praktik Gerak Akhir SD'],
  ]],

  // ================= PJOK — BELAJAR MELALUI GERAK =================
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'I', '1 (Ganjil)', [
    ['Mengenal Aba-Aba Peluit Guru (Mulai, Berhenti dan Berkumpul Lingkaran)', 'segera berhenti bergerak saat peluit berbunyi dan berkumpul tertib tanpa berlari berebut', 'Patuh Aba-Aba Peluit I'],
    ['Permainan Lampu Merah–Lampu Hijau untuk Melatih Kendali Diri Saat Bergerak', 'berlari saat lampu hijau disebut dan berhenti seketika menjadi patung pada lampu merah', 'Kendali Diri Lampu Merah'],
    ['Mengenali Garis Batas Lapangan Bermain agar Aman dari Tabrakan Antar-Teman', 'menjaga ruang gerak pribadi sehingga semua teman bermain nyaman dan selamat', 'Batas Lapangan Aman I'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'I', '2 (Genap)', [
    ['Permainan Mengisi Keranjang Bola Bersama Regu dengan Saling Menyemangati', 'mengambil bola bergiliran dan mengucapkan kata semangat untuk anggota barisan', 'Lomba Bola Kompak I'],
    ['Membantu Merapikan Kun, Bola dan Tali Setelah Selesai Pelajaran PJOK', 'membiasakan gotong royong mengembalikan alat olahraga ke gudang atau keranjang', 'Tanggung Jawab Alat PJOK I'],
    ['Menunjukkan Sikap Ramah Bila Tidak Sengaja Menyenggol Teman Saat Bermain', 'segera berhenti, meminta maaf, dan memeriksa kondisi teman dengan tulus', 'Empati Saat Bermain I'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'II', '1 (Ganjil)', [
    ['Permainan Jala Ikan: Berpegangan Tangan Kompak Menangkap Teman Secara Aman', 'bekerja sama menutup ruang tanpa menarik tangan teman terlalu keras', 'Kerja Sama Jala Ikan II'],
    ['Berbagi Bola dan Memberi Kesempatan Teman yang Pendiam Ikut Menendang Bola', 'mengoper bola secara adil kepada seluruh anggota kelompok agar semua berpartisipasi', 'Berbagi Kesempatan Main'],
    ['Menaati Aturan Zona Aman dan Tempat Istirahat Minum Setelah Bergerak Aktif', 'berjalan teratur ke tepi lapangan saat pergantian giliran tanpa mendorong teman', 'Tertib Zona Giliran II'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'II', '2 (Genap)', [
    ['Permainan Balap Kereta Kardus / Jalan Beregu dengan Menjaga Langkah Sama', 'menyesuaikan kecepatan melangkah agar barisan kereta tidak terputus atau terjatuh', 'Langkah Kompak Beregu II'],
    ['Mengakui dengan Jujur Bila Bola Keluar Garis atau Terkena Sentuhan Permainan', 'mengatakan fakta sebenarnya meskipun merugikan regu sendiri sebagai wujud jujur sportif', 'Jujur Mengakui Skor II'],
    ['Menghargai Pemenang Lomba Estafet dengan Bertepuk Tangan Gembira', 'mengucapkan selamat kepada regu pemenang serta tetap bangga atas usaha regu sendiri', 'Apresiasi Pemenang Lomba'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'III', '1 (Ganjil)', [
    ['Menyusun Strategi Sederhana Penjagaan Daerah pada Permainan Bola Keranjang Mini', 'berdiskusi singkat siapa yang menjaga ring dan siapa yang siap menerima operan', 'Strategi Bola Keranjang III'],
    ['Permainan Tradisional Engklek dan Lompat Karet Kelompok Mengikuti Kesepakatan', 'mematuhi urutan giliran serta tinggi karet yang disepakati bersama sebelum bermain', 'Kesepakatan Main Tradisional'],
    ['Mengendalikan Emosi Ketika Terjatuh atau Kalah Poin pada Permainan Beregu', 'tetap tenang menarik napas dalam dan tidak menyalahkan kesalahan teman satu regu', 'Kelola Emosi Bermain III'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'III', '2 (Genap)', [
    ['Menyelesaikan Perselisihan Skor Permainan dengan Musyawarah atau Suit Damai', 'menyepakati ulang poin atau mengulang lemparan tanpa bertengkar di lapangan', 'Resolusi Konflik Lapangan'],
    ['Membantu Teman Berlatih Keseimbangan dan Lempar Tangkap Sebagai Tutor Sebaya', 'membimbing langkah teman secara sabar dan tidak menertawakan kesalahan gerakan', 'Tutor Sebaya Gerak III'],
    ['Menerapkan Aturan Keselamatan Menggunakan Matras dan Tongkat Pemukul Secara Bergantian', 'memastikan area di belakang pemukul bebas dari teman sebelum mengayunkan tongkat', 'Keselamatan Alat Gerak III'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'IV', '1 (Ganjil)', [
    ['Komunikasi Efektif dan Pembagian Peran Tim dalam Permainan Bola Tangan Mini', 'memanggil nama teman saat meminta operan serta mengisi ruang kosong pertahanan bersama', 'Komunikasi Tim Bola Tangan'],
    ['Menganalisis Penerapan Nilai Fair Play Ketika Menghadapi Keputusan Wasit yang Ketat', 'menerima keputusan wasit di lapangan dengan lapang dada tanpa memprotes berlebihan', 'Hormati Keputusan Wasit IV'],
    ['Permainan Tradisional Tarik Tambang Mini dan Estafet Air/Bola Berkelompok', 'mengkoordinasikan tenaga serempak dan irama hitungan tim untuk mencapai tujuan bersama', 'Kekompakan Estafet & Tarik Tambang'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'IV', '2 (Genap)', [
    ['Merancang Modifikasi Aturan Permainan Lapangan Sempit Agar Semua Anak Terlibat', 'menyesuaikan ukuran gawang dan aturan wajib oper tiga kali sebelum mencetak gol', 'Modifikasi Permainan Inklusif'],
    ['Kepemimpinan Kapten Regu Pemanasan dan Pendinginan Bersama Sebelum Olahraga', 'memimpin hitungan 1–8 dengan suara lantang dan gerakan contoh yang benar', 'Memimpin Pemanasan IV'],
    ['Evaluasi Kerja Sama Tim dan Etika Olahraga Setelah Bertanding Antar-Kelompok', 'mendiskusikan kekuatan komunikasi tim dan hal yang perlu ditingkatkan pada laga berikutnya', 'Refleksi Fair Play Tim IV'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'V', '1 (Ganjil)', [
    ['Taktik Menyerang dan Bertahan Kolektif dalam Permainan Sepak Bola Mini / Futsal Kelas', 'mempraktikkan transisi cepat dari menyerang ke bertahan tanpa mengandalkan satu pemain saja', 'Taktik Kolektif Bola Mini V'],
    ['Mengelola Keselamatan Kelompok saat Aktivitas Lari Lintas Rintangan Berpos', 'memberi tanda peringatan bahaya licin atau tali kepada pelari di belakang kelompok', 'Saling Jaga Lintas Pos V'],
    ['Menghargai Keragaman Kemampuan Fisik Teman Melalui Permainan Kolaboratif Berpoin', 'memastikan setiap anggota regu menyentuh bola sebelum mencetak skor kelompok', 'Aturan Kolaborasi Setara V'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'V', '2 (Genap)', [
    ['Menyusun Peraturan Turnamen Persahabatan Voli Mini Antar-Kelompok Kelas V', 'menetapkan jadwal pertandingan, sistem poin fair play, serta sanksi sikap tidak sportif', 'Aturan Turnamen Kelas V'],
    ['Pemecahan Masalah Taktis Saat Regu Tertinggal Poin di Babak Kedua Pertandingan', 'berunding tenang dalam time-out 1 menit untuk mengatur ulang formasi permainan', 'Time-Out Taktik Tim V'],
    ['Menunjukkan Empati dan Memberi Pertolongan Awal Saat Teman Kram atau Jatuh Bermain', 'segera menghentikan permainan dan mendampingi teman menuju tepi lapangan yang teduh', 'Solidaritas Cedera Bermain V'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'VI', '1 (Ganjil)', [
    ['Mengambil Keputusan Etis Saat Melihat Pelanggaran Tidak Terlihat Wasit dalam Laga', 'memilih kejujuran sportif mengakui pelanggaran demi menjaga kehormatan permainan', 'Etika Sportivitas Tinggi VI'],
    ['Merancang Sirkuit Permainan Rakyat Nusantara untuk Acara Class Meeting Sekolah', 'menyusun pos gobak sodor, bakiak, dan egrang lengkap dengan panduan keamanan siswa', 'Desain Festival Olahraga VI'],
    ['Mengatasi Tekanan Kompetisi Secara Positif Tanpa Mengorbankan Persahabatan', 'tetap akrab bergaul seusai pertandingan sengit dan memisahkan persaingan skor dari pertemanan', 'Mental Tangguh & Bersahabat'],
  ]],
  ['pjok-bel', 'pjok', 'Belajar melalui Gerak', 'VI', '2 (Genap)', [
    ['Evaluasi Peran Kepemimpinan Wasit, Pengamat Skor dan Kapten dalam Laga Kelas VI', 'merefleksikan tantangan berlaku adil dan objektif ketika memimpin pertandingan teman sendiri', 'Refleksi Kepemimpinan Olahraga'],
    ['Menginisiasi Kampanye "Gerak Gembira Tanpa Perundungan" di Lapangan Olahraga SD', 'memastikan komentar antar-pemain selama berolahraga bersifat memotivasi bukan mengejek', 'Lapangan Ramah Tanpa Ejekan'],
    ['Komitmen Terus Berolahraga Secara Sportif dalam Klub dan Komunitas Menuju SMP', 'menyusun piagam sportivitas pribadi sebagai bekal pergaulan positif di jenjang berikutnya', 'Komitmen Sportivitas Kelas VI'],
  ]],

  // ================= PJOK — BERGAYA HIDUP AKTIF =================
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'I', '1 (Ganjil)', [
    ['Mengenali Perubahan Tubuh Saat Bergerak Aktif (Napas Hangat, Berkeringat & Detak Jantung)', 'merasakan denyut jantung di dada setelah berlari kecil dan memahami tandanya tubuh bekerja sehat', 'Reaksi Tubuh Saat Gerak I'],
    ['Permainan Gerak Ceria "Ikuti Gerak Pemimpin" Selama 10 Menit di Halaman', 'bergerak terus dengan gembira meniru jalan bebek, lompat katak, dan sayap burung', 'Gerak Ceria 10 Menit I'],
    ['Membiasakan Jalan Kaki Pagi ke Sekolah atau Membantu Orang Tua Menyapu Halaman', 'menceritakan satu aktivitas gerak harian di rumah selain bermain gawai', 'Aktif di Rumah Kelas I'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'I', '2 (Genap)', [
    ['Peregangan Otot Leher, Bahu dan Pinggang Setelah Duduk Belajar di Kelas', 'mempraktikkan peregangan aman 8 hitungan agar badan segar dan tidak pegal', 'Peregangan Segar Kelas I'],
    ['Permainan Kucing dan Tikus di Lingkaran Sebagai Latihan Kebugaran Awal', 'berlari gesit mengejar dan menghindar sambil tertawa riang bersama teman', 'Kebugaran Main Lingkaran'],
    ['Membandingkan Perasaan Bugar Setelah Bermain di Luar Ruang vs Terlalu Lama Menonton TV', 'mengungkapkan semangat dan keceriaan tubuh setelah aktif berolahraga di luar kelas', 'Senang Bergerak Luar Ruang'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'II', '1 (Ganjil)', [
    ['Senam Irama Anak Hebat dan Tepuk Semangat Pagi untuk Kebugaran Jantung', 'mengikuti irama senam pemanasan selama lima menit tanpa terhenti di tengah lagu', 'Senam Jantung Ceria II'],
    ['Permainan Lari Mengambil Bendera Warna (Shuttle Run Mini) Secara Bergantian', 'melatih kelincahan start dan putar balik sambil menjaga postur lari seimbang', 'Lari Ambil Bendera II'],
    ['Mengisi Kartu Bintang Aktivitas Gerak Keluarga di Akhir Pekan', 'mencatat kegiatan berjalan santai, bermain bola, atau bersepeda bersama keluarga', 'Kartu Gerak Akhir Pekan'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'II', '2 (Genap)', [
    ['Latihan Kekuatan Ringan Berjalan Merangkak Kepiting (Crab Walk) dan Gerobak Dorong Aman', 'menjaga keseimbangan tumpuan tangan berpasangan dengan jarak dekat dan terkendali', 'Permainan Kekuatan Otot II'],
    ['Permainan Lompat Hulahoop dan Pola Langkah Lantai Berirama Cepat-Lambat', 'menjaga kelincahan langkah kaki melewati rintangan lingkaran lantai penuh semangat', 'Tangkas Hulahoop Kelas II'],
    ['Kebiasaan Minum Air Putih Sebelum dan Sesudah Beraktivitas Fisik', 'membawa botol air sendiri serta meminumnya teratur saat beristirahat di lapangan', 'Hidrasi Aktif Bergerak II'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'III', '1 (Ganjil)', [
    ['Pemanasan Dinamis dari Kepala Hingga Kaki Sebelum Berolahraga Agar Tidak Cedera', 'mengurutkan gerakan pemanasan peregangan leher, tangan, pinggang, dan pergelangan kaki', 'Urutan Pemanasan Benar III'],
    ['Latihan Kelenturan Duduk Mencium Lutut dan Sikap Kayang Rendah Terbimbing', 'menahan posisi peregangan otot punggung dan tungkai perlahan tanpa memaksakan nyeri', 'Latihan Kelenturan Kelas III'],
    ['Permainan Tradisional Boy-Boyan dan Bentengan Ringan untuk Daya Tahan Tubuh', 'bergerak aktif berlari, melempar, dan menghindar secara gembira bersama regu', 'Daya Tahan Main Daerah III'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'III', '2 (Genap)', [
    ['Pengenalan Empat Komponen Kebugaran Dasar: Kekuatan, Kelentukan, Kecepatan & Daya Tahan', 'mencocokkan contoh gerak sehari-hari seperti lari jauh dan sit-up dengan komponen kebugarannya', '4 Pilar Kebugaran III'],
    ['Sirkuit Latihan 4 Pos Sederhana (Lompat Bintang, Naik Turun Bangku Rendah & Zig-Zag)', 'berpindah antarpos kebugaran setiap 30 detik secara tertib dengan napas teratur', 'Sirkuit 4 Pos Kelas III'],
    ['Mengurangi Kebiasaan Sedentari (Duduk Terlalu Lama Bermain Gim) di Rumah', 'merancang jadwal alternatif permainan fisik seru selama 30 menit setiap sore', 'Atasi Malas Gerak Kelas III'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'IV', '1 (Ganjil)', [
    ['Latihan Daya Tahan Jantung dan Paru-Paru (Lari Santai Berinterval 6 Menit)', 'mengatur kombinasi jalan cepat dan lari pelan agar tidak kehabisan napas di awal', 'Daya Tahan Kardio Kelas IV'],
    ['Latihan Kelincahan Tangkas Tangga Lantai (Agility Ladder) & Reaksi Warna Peluit', 'melangkah cepat tepat di dalam kotak tanpa menginjak garis pembatas tangga', 'Kelincahan Agility Ladder'],
    ['Membuat Poster Ajak Keluarga Jalan Pagi atau Bersepeda Sehat Hari Minggu', 'mengajak lingkungan rumah aktif bergerak bersama untuk kesehatan seluruh keluarga', 'Kampanye Aktif Keluarga IV'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'IV', '2 (Genap)', [
    ['Latihan Keseimbangan dan Kelenturan Statis-Dinamis untuk Postur Tubuh Tegap', 'melatih kekuatan otot punggung dan perut agar kebiasaan duduk maupun berdiri tidak membungkuk', 'Kebugaran Postur Tegap IV'],
    ['Menghitung Perkiraan Kalori Energi & Waktu Gerak Harian Anak Usia 10 Tahun', 'memahami hubungan antara aktivitas bermain aktif dan kebutuhan energi tubuh anak', 'Energi & Gerak Anak IV'],
    ['Evaluasi Jurnal Aktivitas Fisik 14 Hari Berturut-Turut di Rumah dan Sekolah', 'meninjau konsistensi kebiasaan bergerak aktif minimal 60 menit sehari dalam seminggu', 'Audit Jurnal Gerak Kelas IV'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'V', '1 (Ganjil)', [
    ['Latihan Kecepatan Reaksi Start dan Lari Sprint Pendek 50 Meter Secara Aman', 'melatih tolakan cepat pada saat mendengar aba-aba peluit atau suara tepukan', 'Kecepatan Reaksi Kelas V'],
    ['Latihan Kekuatan Otot Inti (Plank Modifikasi 20 Detik & Sit-Up Lutut Ditekuk)', 'mempertahankan posisi punggung lurus dengan pernapasan teratur tanpa menahan napas', 'Kekuatan Otot Inti Kelas V'],
    ['Mengukur Lama Waktu Pemulihan Detak Nadi Setelah Berlari Selama 3 Menit', 'membandingkan denyut nadi istirahat, nadi latihan, dan kecepatan kembali normal siswa bugar', 'Zona Nadi Bugar Kelas V'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'V', '2 (Genap)', [
    ['Senam Aerobik Low-Impact Pelajar Nusantara Kreasi Gerakan Kelompok', 'merangkai kombinasi gerakan lengan dan langkah aerobik penuh energi selama satu lagu', 'Kreasi Senam Aerobik V'],
    ['Aktivitas Kebugaran Jasmani di Alam Terbuka: Jalan Lintas Alam Sekolah (Hiking Mini)', 'mengikuti rute jalan kaki bervariasi sambil mengamati kondisi alam sekitar sekolah', 'Hiking Mini Kebugaran V'],
    ['Perencanaan Target Pribadi Meningkatkan Skor Kelincahan dan Kekuatan Lengan', 'menetapkan latihan bertahap 3 kali seminggu untuk memperbaiki capaian fisik diri', 'Target Kebugaran Pribadi V'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'VI', '1 (Ganjil)', [
    ['Latihan Daya Tahan Lari Multi-Tahap Ringan dan Pengaturan Pace Lari Terkendali', 'menjaga ritme langkah konstan agar mampu menyelesaikan lintasan lari tanpa kelelahan berlebih', 'Pengaturan Pace Lari VI'],
    ['Latihan Sirkuit Kebugaran Jasmani Terpadu (Push-Up Modifikasi, Back-Up & Squat Jump)', 'menjalankan teknik gerakan beban tubuh sendiri secara presisi untuk mencegah cedera lutut', 'Sirkuit Otot Tubuh Kelas VI'],
    ['Menganalisis Pengaruh Gaya Hidup Aktif Terhadap Fokus Belajar dan Suasana Hati', 'menghubungkan kebiasaan olahraga rutin dengan kualitas tidur nyenyak serta konsentrasi kelas', 'Manfaat Otak & Bugar VI'],
  ]],
  ['pjok-akt', 'pjok', 'Bergaya Hidup Aktif', 'VI', '2 (Genap)', [
    ['Mengorganisir Kegiatan Jalan Sehat / Senam Bersama Warga Sekolah Akhir Semester', 'mempersiapkan rute jalan sehat aman, pemandu senam, dan pos minum peserta', 'Panitia Jalan Sehat VI'],
    ['Evaluasi Kemajuan Tingkat Kebugaran Diri Dibandingkan Semester Pertama Kelas VI', 'membandingkan catatan waktu lari, jumlah sit-up, dan kelenturan selama satu tahun', 'Rapor Kebugaran Mandiri VI'],
    ['Menyusun Rencana Olahraga Favorit Jangka Panjang untuk Menjaga Kesehatan Remaja', 'memilih cabang olahraga kegemaran (renang, lari, bulu tangkis, atau bela diri) sebagai rutinitas', 'Gaya Hidup Bugar Sepanjang Hayat'],
  ]],

  // ================= PJOK — MEMILIH HIDUP YANG MENYEHATKAN =================
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'I', '1 (Ganjil)', [
    ['Mengenal Bagian Tubuh yang Boleh dan Tidak Boleh Disentuh Orang Lain', 'memahami cara menjaga privasi tubuh pribadi serta berani melapor ke orang tua atau guru', 'Jaga Tubuh Pribadi Kelas I'],
    ['Cara Menggosok Gigi Pagi dan Malam Hari Sebelum Tidur dengan Teknik Memutar', 'mempraktikkan gerakan menyikat gigi depan, samping, dan geraham menggunakan model gigi', 'Sikat Gigi Bersih Kelas I'],
    ['Memilih Pakaian Bersih, Kaus Kaki Rapi dan Sepatu Nyaman ke Sekolah', 'membiasakan mengganti pakaian basah berkeringat agar kulit tetap sehat dan tidak gatal', 'Pakaian Bersih & Nyaman I'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'I', '2 (Genap)', [
    ['Mengenali Bahaya Benda Tajam, Listrik dan Api di Sekitar Rumah', 'menjauhi korek api, pisau, serta stopkontak listrik basah agar terhindar dari kecelakaan', 'Aman Benda Berbahaya I'],
    ['Mengenal Manfaat Sayur Warna-Warni, Buah Segar dan Susu bagi Pertumbuhan Gigi-Tulang', 'menyebutkan lima macam buah dan sayur favorit serta rutin memakannya di rumah', 'Suka Sayur & Buah Kelas I'],
    ['Sikap Duduk, Berdiri dan Berjalan Tegap Agar Tulang Punggung Tumbuh Sehat', 'memeriksa jarak mata ke buku (30 cm) dan posisi punggung bersandar rapi di kursi', 'Postur Sehat Membaca I'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'II', '1 (Ganjil)', [
    ['Membedakan Makanan Bergizi Buatan Rumah dengan Jajanan Mengandung Pewarna Mencolok', 'memilih makanan tertutup bersih dari debu dan menghindari jajanan berwarna terlalu terang', 'Pilih Jajanan Bersih II'],
    ['Cara Menjaga Kebersihan Mata dan Telinga (Tidak Menatap Layar Terlalu Dekat)', 'mengistirahatkan mata tiap 20 menit saat belajar dan tidak memasukkan benda ke telinga', 'Rawat Mata & Telinga II'],
    ['Mengenal Gejala Awal Demam, Pilek dan Sakit Perut serta Cara Segera Melapor ke UKS', 'mengungkapkan keluhan tubuh dengan jelas agar guru segera memberi pertolongan pertama', 'Tanggap Gejala Sakit II'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'II', '2 (Genap)', [
    ['Kebersihan Lingkungan Sekolah Bebas Sampah dan Genangan Air Sarang Nyamuk', 'ikut kerja bakti membuang wadah air tergenang di sekitar pot taman sekolah', 'Bebas Nyamuk Sekolah II'],
    ['Membiasakan Sarapan Sehat Sebelum Berangkat Sekolah Agar Konsentrasi Maksimal', 'menjelaskan akibat berangkat sekolah tanpa sarapan seperti lemas dan mengantuk', 'Pentingnya Sarapan II'],
    ['Mengenal Nomor Darurat Keluarga dan Cara Meminta Bantuan Orang Dewasa Tepercaya', 'menghafal nama lengkap orang tua dan cara menghubungi wali saat terjadi keadaan darurat', 'Tanggap Darurat Anak II'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'III', '1 (Ganjil)', [
    ['Mengenali Isi Kotak P3K Sekolah dan Fungsi Plester, Kasa Steril serta Antiseptik', 'menjelaskan kegunaan masing-masing peralatan P3K sederhana saat menangani luka gores kecil', 'Kenal Kotak P3K Kelas III'],
    ['Pentingnya Waktu Istirahat Teratur dan Tidur Berkualitas 9–10 Jam Setiap Malam', 'mengatur waktu berhenti bermain gawai satu jam sebelum jam tidur malam', 'Tidur Cukup & Bugar III'],
    ['Membaca Tanggal Kedaluwarsa dan Logo BPOM/Halal pada Kemasan Minuman Anak', 'memeriksa kondisi kaleng atau kemasan tidak penyok sebelum membeli makanan', 'Cerdas Cek Kemasan III'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'III', '2 (Genap)', [
    ['Pencegahan Penyakit Kulit dan Diare Melalui Perilaku Hidup Bersih dan Sehat (PHBS)', 'mempraktikkan cuci tangan sebelum makan, memakai alas kaki, serta memotong kuku bersih', 'PHBS Cegah Diare III'],
    ['Mengenal Bahaya Bermain di Jalan Raya, Kolam Dalam dan Sungai Deras Tanpa Pengawasan', 'mengidentifikasi rambu larangan berenang berbahaya dan aturan main aman di luar rumah', 'Aman Lingkungan Luar III'],
    ['Menjaga Keseimbangan Waktu Layar (Screen Time) Maksimal 1–2 Jam di Luar Tugas', 'mengganti waktu luang layar dengan membaca, menggambar, atau bermain di halaman', 'Atur Screen Time Anak III'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'IV', '1 (Ganjil)', [
    ['Membaca Tabel Nilai Gizi Makanan Kemasan (Kadar Gula, Garam dan Lemak)', 'membandingkan dua produk minuman kemasan untuk memilih pilihan lebih rendah gula tambahan', 'Cermat Gula Garam Lemak'],
    ['Pertolongan Pertama Luka Lecet, Memar dan Mimisan Secara Tenang dan Benar', 'mempraktikkan membersihkan luka dengan air mengalir serta posisi menunduk saat mimisan', 'Praktik P3K Luka Ringan'],
    ['Menjaga Kesehatan Mental Anak: Cara Mengatasi Rasa Marah, Cemas dan Sedih Positif', 'berlatih bercerita kepada guru/orang tua serta teknik bernapas tenang saat menghadapi masalah', 'Kesehatan Emosi Anak IV'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'IV', '2 (Genap)', [
    ['Mengenal Jenis Cedera Olahraga Ringan (Kram Otot & Keseleo) dan Cara Mencegahnya', 'memahami peran pemanasan, sepatu tepat, dan pendinginan dalam mencegah keseleo', 'Cegah Cedera Olahraga IV'],
    ['Bahaya Minuman Bersoda Berlebihan dan Kebiasaan Kurang Minum Air Putih Bagi Ginjal', 'menyusun target konsumsi 6–8 gelas air putih sehari melalui pelacak hidrasi kelas', 'Cinta Air Putih Kelas IV'],
    ['Aksi Dokter Kecil: Menilai Kebersihan Kuku, Rambut dan Kantin Sehat Sekolah', 'berperan aktif sebagai kader kesehatan sekolah yang memberi teladan hidup sehat', 'Kader Kesehatan Sekolah IV'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'V', '1 (Ganjil)', [
    ['Mengenal Zat Aditif Berbahaya pada Makanan (Boraks, Formalin & Pewarna Tekstil)', 'mengidentifikasi ciri fisik bakso, kerupuk, dan saus yang mencurigakan serta memilih pangan alami', 'Waspada Zat Aditif Pangan'],
    ['Memahami Dampak Buruk Asap Rokok Pasif dan Rokok Elektrik (Vape) bagi Paru-Paru', 'menyusun argumen ilmiah menolak ajakan merokok di usia remaja maupun dewasa', 'Generasi Bebas Asap Rokok'],
    ['Manajemen Beban Tas Punggung Sekolah (Maksimal 10–15% Berat Badan) Agar Tulang Aman', 'menimbang isi tas sekolah dan memilih barang penting saja agar terhindar dari nyeri punggung', 'Tas Sehat Tulang Punggung'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'V', '2 (Genap)', [
    ['Keselamatan Aktivitas Air dan Cara Membantu Korban Tenggelam dengan Tongkat/Pelampung', 'memahami prinsip "jangkau atau lempar pelampung, jangan langsung terjun" tanpa keahlian', 'Keselamatan Air Kelas V'],
    ['Menyusun Menu Bekal Sekolah 4 Sehat Seimbang Sesuai Prinsip Isi Piringku', 'merancang kombinasi karbohidrat, lauk berprotein, sayur, dan buah bervariasi selama seminggu', 'Rancang Bekal Seimbang V'],
    ['Mengenali Tanda Awal Kelelahan Panas (Heat Exhaustion) Saat Upacara atau Olahraga Siang', 'mengambil langkah cepat berteduh, melonggarkan kerah baju, dan minum air bila pusing', 'Tanggap Panas Matahari V'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'VI', '1 (Ganjil)', [
    ['Menghadapi Perubahan Fisik dan Emosional Masa Pubertas dengan Tenang & Bertanggung Jawab', 'menjaga kebersihan organ reproduksi dengan mengganti pakaian dalam bersih minimal 2 kali sehari', 'Kesiapan Pubertas Sehat VI'],
    ['Mengenal Bahaya Minuman Keras dan Zat Adiktif Serta Teknik Tegas Menolak Ajakan Negatif', 'mempraktikkan kalimat asertif menolak bujukan teman yang melanggar aturan kesehatan', 'Teknik Menolak Zat Adiktif'],
    ['Pencegahan Penyakit Tidak Menular Sejak Dini (Diabetes Awal & Obesitas Pelajar)', 'menyeimbangkan asupan kalori harian dengan aktivitas fisik agar berat badan ideal terjaga', 'Cegah Obesitas Pelajar VI'],
  ]],
  ['pjok-seh', 'pjok', 'Memilih Hidup yang Menyehatkan', 'VI', '2 (Genap)', [
    ['Praktik Pertolongan Pertama Kecelakaan: Pembidaian Sederhana dan Evakuasi Aman', 'menggunakan dua penggaris/papan kecil dan kain pembalut segitiga untuk menopang tangan terkilir', 'P3K Lanjutan Pembidaian VI'],
    ['Literasi Digital Sehat: Menghindari Hoaks Kesehatan dan Kecanduan Gim Daring', 'menguji kebenaran tips kesehatan viral serta menjaga keseimbangan dunia nyata dan digital', 'Sehat Fisik & Digital VI'],
    ['Proyek Kampanye Sekolah Sehat: Rencana Hidup Bersih, Bugar & Tangguh Menuju SMP', 'membuat poster panduan PHBS lengkap untuk adik kelas sebagai kontribusi angkatan kelas VI', 'Warisan Sekolah Sehat VI'],
  ]],
];

export const SUPPLEMENTAL_SEMESTER_PRESETS_B: readonly TopicPreset[] =
  EXTRA_TOPICS_B.flatMap(([prefix, subjectId, elemen, grade, semester, items]) => {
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
