import { Question } from '../../types/exam';

export const SPDA4401_QUESTIONS: Question[] = [
  {
    id: 'SPDA4401-01',
    number: 1,
    module: 'Modul 1: Hakikat Pendidikan Inklusif & Anak Berkebutuhan Khusus',
    prompt:
      'Sebuah sekolah dasar menerima seorang siswa dengan hambatan pendengaran ringan, namun kepala sekolah menyatakan sekolah sudah inklusif cukup karena siswa itu duduk di kelas reguler tanpa penyesuaian tempat duduk, media visual, maupun asesmen. Evaluasi kritis terhadap klaim tersebut menurut konsep pendidikan inklusif adalah ...',
    options: {
      A: 'belum mencerminkan inklusi sejati (hanya integrasi fisik) karena pendidikan inklusif menuntut penyesuaian sistem pembelajaran, akomodasi yang layak, dan dukungan agar anak berpartisipasi optimal',
      B: 'sudah sepenuhnya inklusif karena siswa tersebut berada di dalam gedung sekolah reguler yang sama',
      C: 'anak berkebutuhan khusus seharusnya tidak pernah berinteraksi dengan teman sebaya di kelas reguler',
      D: 'pendidikan inklusif mewajibkan anak dengan hambatan pendengaran mengikuti lomba menyanyi tanpa alat bantu',
      E: 'guru kelas reguler tidak memiliki peran apa pun dalam menyesuaikan cara penyampaian materi',
    },
    correctAnswer: 'A',
    explanation:
      'Integrasi fisik sekadar menempatkan anak di ruangan sama (mainstreaming pasif), sedangkan inklusi memodifikasi lingkungan, metode, dan dukungan sesuai kebutuhan beragam anak.',
  },
  {
    id: 'SPDA4401-02',
    number: 2,
    module: 'Modul 1: Hakikat Pendidikan Inklusif & Anak Berkebutuhan Khusus',
    prompt:
      'Perubahan paradigma penanganan ABK bergeser dari "model medis" (medical model) menuju "model sosial" (social model). Implikasi paling tepat bagi guru SD ketika mendapati siswa berkursi roda kesulitan mengakses ruang perpustakaan di lantai dua adalah ...',
    options: {
      A: 'meminta siswa tersebut tetap tinggal di rumah karena kondisi kakinya tidak memungkinkan belajar di perpustakaan',
      B: 'memandang bahwa hambatan sesungguhnya terletak pada lingkungan fisik yang belum aksesibel, lalu memindahkan sudut baca ke lantai dasar atau menyediakan akses landai/digital yang ramah',
      C: 'memberikan nilai nol pada tugas membaca karena siswa gagal naik tangga ke lantai dua',
      D: 'menunggu hingga siswa tersebut sembuh total secara medis sebelum meminjamkan buku bacaan',
      E: 'menyuruh teman sekelas menggendong kursi roda naik tangga sempit setiap jam istirahat',
    },
    correctAnswer: 'B',
    explanation:
      'Model sosial menekankan bahwa lingkungan yang tidak ramah (tangga tanpa ramp, minim media alternatif) sering menjadi penghalang utama partisipasi penyandang disabilitas.',
  },
  {
    id: 'SPDA4401-03',
    number: 3,
    module: 'Modul 2: Identifikasi, Asesmen & Klasifikasi ABK',
    prompt:
      'Seorang guru mengamati Riko sering mengulang-ulang kalimat, tampak memiringkan kepala saat guru berbicara, serta tidak menoleh saat dipanggil dari arah belakang tanpa sentuhan. Langkah profesional awal paling tepat dalam tahap identifikasi adalah ...',
    options: {
      A: 'langsung melabeli Riko sebagai anak tunagrahita di depan seluruh teman sekelasnya',
      B: 'menghukum Riko karena dianggap tidak sopan dan sengaja mengabaikan panggilan guru',
      C: 'mencatat pola perilaku teramati secara objektif sebagai skrining awal, menyesuaikan posisi duduk di depan, lalu berdiskusi dengan orang tua untuk pemeriksaan medis/asesmen lanjutan',
      D: 'memindahkan Riko ke kelas yang lebih rendah tanpa melakukan observasi atau komunikasi keluarga',
      E: 'mengabaikan perilaku tersebut sepanjang nilai ujian tertulis Matematika Riko cukup baik',
    },
    correctAnswer: 'C',
    explanation:
      'Guru melakukan identifikasi (skrining) berbasis observasi objektif perilaku dan berkolaborasi dengan orang tua serta tenaga ahli untuk asesmen diagnostik resmi.',
  },
  {
    id: 'SPDA4401-04',
    number: 4,
    module: 'Modul 2: Identifikasi, Asesmen & Klasifikasi ABK',
    prompt:
      'Mengapa dalam penanganan ABK, asesmen pembelajaran tidak cukup hanya mengetahui diagnosis medis atau skor IQ anak, melainkan membutuhkan asesmen akademik dan fungsional oleh guru?',
    options: {
      A: 'Karena diagnosis medis dokter selalu keliru dan tidak berguna dalam layanan kesehatan anak',
      B: 'Karena guru di kelas reguler dilarang membaca laporan psikolog pendidikan sekolah',
      C: 'Karena skor IQ sudah cukup merinci metode mengajar membaca kata per kata setiap hari',
      D: 'Karena diagnosis medis tidak menggambarkan kekuatan aktual, gaya komunikasi, serta hambatan spesifik anak saat mengerjakan tugas belajar di kelas yang menjadi dasar penyusunan intervensi',
      E: 'Karena asesmen fungsional bertujuan mengeluarkan anak berkebutuhan khusus dari sekolah umum',
    },
    correctAnswer: 'D',
    explanation:
      'Asesmen pedagogis/fungsional memetakan profil kekuatan, tingkat keterampilan terkini (baseline), dan akomodasi belajar spesifik untuk menyusun Program Pembelajaran Individual.',
  },
  {
    id: 'SPDA4401-05',
    number: 5,
    module: 'Modul 3: Program Pembelajaran Individual (PPI / IEP)',
    prompt:
      'Dalam penyusunan Program Pembelajaran Individual (PPI) untuk seorang siswa dengan hambatan belajar di kelas IV inklusif, pihak manakah yang idealnya berkolaborasi merumuskan tujuan dan dukungan layanan?',
    options: {
      A: 'Hanya guru kelas seorang diri tanpa melibatkan orang tua agar tidak memakan waktu',
      B: 'Hanya petugas tata usaha sekolah bersama komite pembangunan gedung sekolah',
      C: 'Orang tua saja di rumah tanpa koordinasi dengan guru yang mengajar di kelas harian',
      D: 'Siswa lain di kelas sebagai penentu target kurikulum teman berkebutuhan khususnya',
      E: 'Tim kolaboratif lintas peran terdiri atas guru kelas, Guru Pembimbing Khusus (GPK), kepala sekolah, orang tua, serta tenaga profesional relevan (psikolog/terapis) bila tersedia',
    },
    correctAnswer: 'E',
    explanation:
      'PPI yang efektif disusun secara kolaboratif (tim multidisiplin + orang tua) agar tujuan akademik, kemandirian, dan dukungan di sekolah maupun rumah selaras.',
  },
  {
    id: 'SPDA4401-06',
    number: 6,
    module: 'Modul 3: Program Pembelajaran Individual (PPI / IEP)',
    prompt:
      'Sebuah tujuan jangka pendek dalam dokumen PPI tertulis: "Sari akan lebih pandai membaca akhir bulan ini." Mengapa rumusan tujuan PPI tersebut perlu direvisi dan bagaimana perbaikannya yang tepat?',
    options: {
      A: 'Terlalu kabur sehingga tidak dapat diukur progresnya; revisi menjadi spesifik dan terukur misalnya "Dengan bantuan kartu suku kata bergambar, Sari dapat membaca nyaring 15 kata berpola KVKV dengan ketepatan minimal 80% dalam 3 kali pengamatan"',
      B: 'Sudah sangat baik karena memberikan kebebasan seluas-luasnya tanpa batas waktu evaluasi',
      C: 'Terlalu rinci sehingga menyulitkan guru menentukan bahan bacaan mingguan',
      D: 'Seharusnya diganti target "Sari menghafal seluruh kamus bahasa Indonesia dalam sebulan"',
      E: 'Harus menghapus kata "membaca" karena anak ABK tidak perlu diajarkan literasi dasar',
    },
    correctAnswer: 'A',
    explanation:
      'Tujuan PPI harus memenuhi kaidah SMART (Specific, Measurable, Achievable, Relevant, Time-bound) agar kemajuan anak dapat dipantau dan dievaluasi objektif.',
  },
  {
    id: 'SPDA4401-07',
    number: 7,
    module: 'Modul 4: Penanganan Anak dengan Hambatan Penglihatan (Tunanetra)',
    prompt:
      'Di kelas III SD inklusif terdapat seorang siswa low vision (masih memiliki sisa penglihatan fungsional). Penyesuaian lingkungan dan bahan ajar paling tepat dilakukan guru di kelas adalah ...',
    options: {
      A: 'memaksa siswa menulis di buku bergaris sangat kecil dengan pensil tipis 2H agar terbiasa',
      B: 'menempatkan siswa dekat jendela/papan tulis tanpa silau cahaya berlebih, menyediakan teks cetak kontras tinggi berhuruf besar (large print), dan mengizinkan alat bantu pembesar (lup)',
      C: 'menutup mata siswa dengan kain hitam agar langsung belajar huruf Braille meski masih bisa melihat',
      D: 'membacakan seluruh pelajaran hanya dengan berbisik di sudut belakang ruangan',
      E: 'menampilkan teks presentasi berwarna kuning muda di atas latar putih terang dari jarak jauh',
    },
    correctAnswer: 'B',
    explanation:
      'Anak low vision dioptimalkan sisa penglihatannya melalui pencahayaan non-silau, kontras warna tinggi, font besar (large print), serta alat bantu optik/non-optik.',
  },
  {
    id: 'SPDA4401-08',
    number: 8,
    module: 'Modul 4: Penanganan Anak dengan Hambatan Penglihatan (Tunanetra)',
    prompt:
      'Ketika memandu siswa tunanetra total (buta) berpindah dari ruang kelas menuju halaman upacara menggunakan teknik pendampingan "sighted guide", cara komunikasi dan posisi berjalan yang paling aman dan menghargai martabat anak adalah ...',
    options: {
      A: 'menarik keras kedua pergelangan tangan siswa dari arah depan sambil berjalan mundur',
      B: 'mendorong bahu siswa dari belakang seperti mendorong kereta belanja tanpa berbicara',
      C: 'menawarkan lengan/siku untuk dipegang siswa sambil berjalan setengah langkah di depan siswa, serta mendeskripsikan kondisi jalan secara lisan (misal ada anak tangga turun)',
      D: 'melepaskan siswa berjalan sendiri di area berlubang agar melatih keberanian mendadak',
      E: 'menggendong siswa di punggung meskipun siswa mampu berjalan mandiri dengan pendamping',
    },
    correctAnswer: 'C',
    explanation:
      'Teknik sighted guide menempatkan pemandu sedikit di depan dengan siswa memegang di atas siku pemandu, disertai komunikasi verbal jelas saat ada rintangan atau tangga.',
  },
  {
    id: 'SPDA4401-09',
    number: 9,
    module: 'Modul 5: Penanganan Anak dengan Hambatan Pendengaran (Tunarungu)',
    prompt:
      'Seorang siswa tunarungu yang mengandalkan pembacaan gerak bibir (speechreading) dan alat bantu dengar duduk di kelas IV. Kebiasaan mengajar manakah yang justru menghambat siswa tersebut memahami penjelasan guru?',
    options: {
      A: 'Berbicara dengan artikulasi jelas berkecepatan wajar sambil menghadap langsung ke arah siswa',
      B: 'Memastikan pencahayaan wajah guru cukup terang dan tidak membelakangi jendela silau',
      C: 'Menggunakan dukungan visual berupa kata kunci tertulis di papan tulis, gambar, dan isyarat alami',
      D: 'Berbicara panjang lebar sambil terus menulis membelakangi kelas, berjalan mondar-mandir cepat, atau menutupi area mulut dengan buku',
      E: 'Menggunakan formasi duduk setengah lingkaran saat diskusi kelas agar wajah teman terlihat',
    },
    correctAnswer: 'D',
    explanation:
      'Membelakangi kelas atau menutupi mulut memutus akses visual gerak bibir dan ekspresi wajah yang krusial bagi siswa dengan hambatan pendengaran.',
  },
  {
    id: 'SPDA4401-10',
    number: 10,
    module: 'Modul 5: Penanganan Anak dengan Hambatan Pendengaran (Tunarungu)',
    prompt:
      'Untuk mendukung perkembangan bahasa dan akses komunikasi menyeluruh siswa tunarungu di kelas inklusif, pendekatan "Komunikasi Total" (Komtal) bermakna bahwa guru dan lingkungan ...',
    options: {
      A: 'hanya mengizinkan bahasa isyarat baku saja dan melarang latihan suara maupun gambar',
      B: 'hanya memakai terapi wicara lisan keras tanpa boleh menggerakkan jari tangan sedikit pun',
      C: 'menggantikan seluruh kegiatan belajar dengan menonton video tanpa teks takarir (subtitle)',
      D: 'memisahkan siswa tunarungu di pojok ruangan tanpa komunikasi dengan teman sebayanya',
      E: 'memadukan seluruh saluran komunikasi secara fleksibel—bahasa lisan jelas, membaca ujaran, bahasa isyarat/SIBI/Bisindo, isyarat jari, serta media visual—sesuai kebutuhan anak',
    },
    correctAnswer: 'E',
    explanation:
      'Komunikasi Total (Total Communication) memanfaatkan berbagai modalitas komunikasi (aural, oral, manual/isyarat, visual) agar pesan tersampaikan utuh.',
  },
  {
    id: 'SPDA4401-11',
    number: 11,
    module: 'Modul 6: Penanganan Anak dengan Hambatan Intelektual (Tunagrahita)',
    prompt:
      'Seorang siswa kelas IV dengan hambatan intelektual ringan mengalami kesulitan menguasai materi operasi hitung campuran kompleks, namun memiliki potensi kemandirian sosial baik. Penyesuaian kurikulum berupa "modifikasi" (bukan sekadar akomodasi cara) paling tepat adalah ...',
    options: {
      A: 'menyesuaikan target kompleksitas capaian ke tingkat fungsional yang bermakna (misal penjumlahan uang belanja sehari-hari) dengan langkah tugas dipecah kecil (task analysis) dan benda konkret',
      B: 'membiarkan siswa tidak belajar matematika sama sekali sepanjang berada di sekolah dasar',
      C: 'memaksa siswa mengerjakan soal pecahan aljabar yang sama persis tanpa penyesuaian target atau bantuan',
      D: 'memberikan hukuman berdiri jika belum mampu menghafal perkalian dua belas',
      E: 'menyuruh siswa menyalin buku paket kelas VI tanpa memahami isinya',
    },
    correctAnswer: 'A',
    explanation:
      'Modifikasi kurikulum menyesuaikan kedalaman/target kompetensi (seperti keterampilan fungsional hidup dan berhitung konkret bertahap) sesuai kapasitas belajar siswa tunagrahita.',
  },
  {
    id: 'SPDA4401-12',
    number: 12,
    module: 'Modul 6: Penanganan Anak dengan Hambatan Intelektual (Tunagrahita)',
    prompt:
      'Dalam mengajarkan keterampilan bina diri (seperti mengikat tali sepatu atau mencuci tangan 6 langkah) kepada anak dengan hambatan intelektual sedang, strategi instruksional "Analisis Tugas (Task Analysis)" dilakukan dengan cara ...',
    options: {
      A: 'menjelaskan seluruh langkah sekaligus secara abstrak dalam satu kalimat panjang',
      B: 'memecah satu keterampilan kompleks menjadi urutan langkah mikro konkret yang diajarkan satu per satu secara konsisten disertai pemodelan dan penguatan segera',
      C: 'meminta anak menonton video orang lain sekali saja lalu langsung diuji tanpa pendampingan',
      D: 'selalu melakukan seluruh tugas untuk anak agar pekerjaannya cepat selesai setiap hari',
      E: 'mengganti latihan bina diri dengan menulis karangan tentang pentingnya kebersihan',
    },
    correctAnswer: 'B',
    explanation:
      'Task analysis mengurai tugas besar menjadi sub-langkah kecil yang jelas dan sistematis (chaining) sehingga mudah diikuti dan dikuasai anak berhambatan intelektual.',
  },
  {
    id: 'SPDA4401-13',
    number: 13,
    module: 'Modul 7: Penanganan Anak dengan Hambatan Fisik & Motorik (Tunadaksa)',
    prompt:
      'Siswa dengan gangguan motorik halus berat (misalnya cerebral palsy ringan yang membuat genggaman pensilnya bergetar dan tidak stabil) menunjukkan kecerdasan kognitif sangat baik saat berdiskusi lisan. Akomodasi asesmen yang paling adil dalam ujian IPA adalah ...',
    options: {
      A: 'menurunkan nilai IPA menjadi 40 karena tulisannya di lembar jawaban tidak rapi terbaca',
      B: 'mewajibkan siswa menulis esai sepanjang tiga halaman dengan batas waktu ketat 15 menit',
      C: 'menyediakan perpanjangan waktu, alat bantu pegangan pensil adaptif (pencil grip), papan ketik/tablet, atau opsi menjawab secara lisan/menunjuk pilihan',
      D: 'mengecualikan siswa dari mata pelajaran IPA dan menggantinya dengan pelajaran menyanyi saja',
      E: 'meminta siswa mengulang kelas yang sama hingga tulisan tangannya rapi seperti teman lain',
    },
    correctAnswer: 'C',
    explanation:
      'Akomodasi respon (response accommodations) membebaskan siswa menunjukkan penguasaan ilmu pengetahuan tanpa terhalang keterbatasan motorik menulisnya.',
  },
  {
    id: 'SPDA4401-14',
    number: 14,
    module: 'Modul 7: Penanganan Anak dengan Hambatan Fisik & Motorik (Tunadaksa)',
    prompt:
      'Penataan aksesibilitas ruang kelas SD untuk mendukung kemandirian mobilitas siswa pengguna kursi roda sebaiknya memperhatikan prinsip berikut, KECUALI ...',
    options: {
      A: 'lebar lorong antarmeja minimal cukup bagi putaran kursi roda (≥ 90–120 cm)',
      B: 'penempatan ketinggian rak buku atau tempat cuci tangan dapat dijangkau dari posisi duduk',
      C: 'pintu masuk kelas dilengkapi bidang miring (ramp) landai dengan permukaan tidak licin',
      D: 'menumpuk tas dan kardus bekas di sepanjang lorong jalan dan menempatkan meja siswa berdempet rapat tanpa celah gerak',
      E: 'penempatan posisi duduk dekat jalur keluar yang aman namun tetap menyatu dengan kelompok teman sebaya',
    },
    correctAnswer: 'D',
    explanation:
      'Lorong yang sempit dan dipenuhi barang menghalangi mobilitas aman serta kemandirian pengguna kursi roda.',
  },
  {
    id: 'SPDA4401-15',
    number: 15,
    module: 'Modul 8: Penanganan Anak Spektrum Autisme (ASD)',
    prompt:
      'Setiap kali jadwal pelajaran mendadak diubah tanpa pemberitahuan atau bel sekolah berbunyi terlalu nyaring tak terduga, Dika (siswa dengan Gangguan Spektrum Autisme / ASD) menjadi sangat gelisah, menutup telinga, dan berteriak. Intervensi proaktif berbasis kelas yang paling tepat adalah ...',
    options: {
      A: 'mengeluarkan Dika dari sekolah reguler karena dianggap mengganggu ketenangan kelas',
      B: 'mengubah jadwal kelas secara mendadak lebih sering lagi agar Dika terpaksa beradaptasi cepat',
      C: 'menegur keras di depan kelas agar Dika malu dan berhenti menutup telinganya',
      D: 'mengikat tangan Dika di kursi supaya tidak dapat menyentuh telinganya saat bel berbunyi',
      E: 'menggunakan jadwal visual harian yang jelas, memberi peringatan transisi beberapa menit sebelum pergantian aktivitas, serta menyediakan sudut tenang (calm-down corner) atau penutup telinga peredam bising',
    },
    correctAnswer: 'E',
    explanation:
      'Anak ASD membutuhkan prediktabilitas (visual schedule, transisi terstruktur) dan akomodasi sensorik untuk mencegah overload sensorik pemicu tantrum/meltdown.',
  },
  {
    id: 'SPDA4401-16',
    number: 16,
    module: 'Modul 8: Penanganan Anak Spektrum Autisme (ASD)',
    prompt:
      'Guru berkata "Ayo cepat, jangan lemot seperti siput, nanti kepalamu meledak!" dan siswa dengan autisme langsung ketakutan sambil meraba kepalanya karena memaknainya secara harfiah. Pelajaran komunikasi instruksional yang paling penting bagi guru adalah ...',
    options: {
      A: 'menggunakan bahasa instruksi yang konkret, lugas, langsung pada inti tindakan, menghindari ungkapan kiasan/sarkasme ambigu, serta memadukannya dengan isyarat visual',
      B: 'mengurangi seluruh komunikasi verbal dan tidak pernah menyapa siswa tersebut di kelas',
      C: 'membiasakan berbicara dengan banyak peribahasa dan majas hiperbola setiap pagi',
      D: 'memberikan instruksi lima langkah sekaligus dalam satu napas panjang',
      E: 'menyuruh teman sebangku menerjemahkan seluruh kalimat sindiran guru kepada anak',
    },
    correctAnswer: 'A',
    explanation:
      'Banyak anak pada spektrum autisme menafsirkan bahasa secara literal; instruksi jelas, konkret, dan visual sangat membantu pemahaman mereka.',
  },
  {
    id: 'SPDA4401-17',
    number: 17,
    module: 'Modul 8: Penanganan Anak Spektrum Autisme (ASD)',
    prompt:
      'Untuk melatih seorang siswa ASD non-verbal atau minim verbal agar mampu menyampaikan keinginannya (misalnya ingin minum atau butuh istirahat) di kelas tanpa frustrasi, sistem komunikasi alternatif/augmentatif (AAC) yang paling lazim diterapkan di SD adalah ...',
    options: {
      A: 'mewajibkan anak menulis surat permohonan panjang di buku tulis sebelum boleh minum',
      B: 'Picture Exchange Communication System (PECS) atau papan kartu gambar pilihan agar anak dapat menunjuk/menukar simbol gambar secara fungsional',
      C: 'membiarkan guru menebak keinginan anak secara acak sepanjang jam belajar',
      D: 'melarang anak mengambil air minum sebelum ia mampu mengucapkan kalimat lengkap',
      E: 'menempatkan anak sendirian di ruang khusus tanpa interaksi sosial apa pun',
    },
    correctAnswer: 'B',
    explanation:
      'PECS dan papan komunikasi visual memberi jembatan komunikasi fungsional yang langsung mengurangi frustrasi akibat hambatan bicara ekspresif.',
  },
  {
    id: 'SPDA4401-18',
    number: 18,
    module: 'Modul 9: Penanganan Anak ADHD & Gangguan Perilaku',
    prompt:
      'Bima (kelas III, memiliki indikasi ADHD) kerap meninggalkan tempat duduk, menginterupsi penjelasan, dan kehilangan fokus di menit ke-10 saat mengerjakan lembar kerja berisi 30 soal sekaligus. Pengaturan tugas dan lingkungan yang paling efektif tanpa melabelinya "nakal" adalah ...',
    options: {
      A: 'memindahkan kursi Bima ke dekat jendela lorong sekolah yang ramai agar terhibur',
      B: 'menambah jumlah soal menjadi 60 butir agar Bima tetap sibuk sepanjang hari',
      C: 'memecah lembar kerja menjadi bagian-bagian pendek bertahap, memberi jeda gerak terstruktur (misal membantu membagikan buku), serta mendudukkannya dekat guru jauh dari gangguan visual/jendela',
      D: 'memotong waktu istirahat bermain Bima setiap hari sebagai sanksi atas gerak aktifnya',
      E: 'memberikan perintah lisan panjang dari sudut belakang kelas saat suasana kelas riuh',
    },
    correctAnswer: 'C',
    explanation:
      'Anak dengan ADHD terbantu oleh tugas dalam potongan singkat (chunking), penyaluran energi melalui tugas gerak positif, minim distraksi lingkungan, dan umpan balik cepat.',
  },
  {
    id: 'SPDA4401-19',
    number: 19,
    module: 'Modul 9: Penanganan Anak ADHD & Gangguan Perilaku',
    prompt:
      'Ketika menangani perilaku ledakan emosi atau perilaku menantang pada anak dengan gangguan emosi dan perilaku (tunalaras), langkah pendekatan berbasis Analisis Perilaku Terapan (ABC: Antecedent–Behavior–Consequence) diawali dengan ...',
    options: {
      A: 'langsung memberikan hukuman fisik tegas begitu perilaku agresif muncul di kelas',
      B: 'menganggap ledakan emosi muncul tanpa sebab apa pun karena sifat bawaan buruk anak',
      C: 'mengeluarkan anak dari kegiatan kelompok selamanya sejak insiden pertama',
      D: 'mengidentifikasi pemicu sebelum kejadian (Antecedent) dan fungsi/dampak setelah kejadian (Consequence) untuk memodifikasi pemicu serta mengajarkan perilaku pengganti yang positif',
      E: 'memberikan hadiah permen setiap kali anak memukul meja agar anak cepat tenang',
    },
    correctAnswer: 'D',
    explanation:
      'Analisis fungsional ABC menelaah pemicu dan penguat perilaku untuk menyusun intervensi proaktif dan mengajarkan keterampilan regulasi emosi pengganti.',
  },
  {
    id: 'SPDA4401-20',
    number: 20,
    module: 'Modul 9: Penanganan Anak ADHD & Gangguan Perilaku',
    prompt:
      'Untuk menjaga ketertiban kelas ketika seorang siswa ADHD tanpa sengaja terus mengayunkan kaki atau memainkan penghapus saat mendengarkan cerita guru selama hal itu tidak mengganggu temannya, strategi manajemen perilaku bijak adalah ...',
    options: {
      A: 'menghentikan pelajaran di depan seluruh kelas dan memarahinya keras-keras selama lima menit',
      B: 'meminta teman sebangkunya mengadukan setiap gerakan jari anak tersebut setiap menit',
      C: 'mengurangi nilai rapor mata pelajaran Pendidikan Pancasila sebesar dua puluh poin',
      D: 'melarang anak tersebut menyentuh alat tulis apa pun selama jam menyimak',
      E: 'mengabaikan secara terencana gerakan stimulasi ringan yang tak mengganggu (planned ignoring) atau memberi alat bantu sensorik tenang (fidget kecil/tali elastis di kaki kursi) sambil memfokuskan pujian pada saat anak menyimak aktif',
    },
    correctAnswer: 'E',
    explanation:
      'Planned ignoring untuk perilaku minor yang tidak berbahaya dipadukan pengalihan sensorik aman dan penguatan perilaku positif jauh lebih efektif daripada konfrontasi terus-menerus.',
  },
  {
    id: 'SPDA4401-21',
    number: 21,
    module: 'Modul 10: Kesulitan Belajar Spesifik (Disleksia, Disgrafia, Diskalkulia)',
    prompt:
      'Nadia (kelas IV) sangat cerdas saat berdiskusi IPA secara lisan, namun saat membaca teks ia sering menukar huruf "b" dan "d", melompati baris kalimat, dan kesulitan membedakan bunyi suku kata mirip, sementara penglihatannya normal. Kondisi ini paling mengarah pada indikasi ...',
    options: {
      A: 'disleksia (kesulitan belajar spesifik dalam pemrosesan fonologis dan decoding bacaan) yang bukan disebabkan kemalasan maupun keterbelakangan intelektual',
      B: 'tunagrahita berat yang membuat anak tidak mampu memahami konsep sains apa pun',
      C: 'diskalkulia karena kesulitan mengurutkan huruf abjad dalam paragraf',
      D: 'kurangnya kedisiplinan orang tua mengajari anak menyalin buku tulis',
      E: 'tunarungu total karena anak tidak dapat membedakan bunyi bel sekolah',
    },
    correctAnswer: 'A',
    explanation:
      'Disleksia merupakan gangguan belajar spesifik berbasis neurologis pada pemrosesan fonologis dan pengenalan kata, umumnya terjadi pada individu dengan kecerdasan normal atau di atas rata-rata.',
  },
  {
    id: 'SPDA4401-22',
    number: 22,
    module: 'Modul 10: Kesulitan Belajar Spesifik (Disleksia, Disgrafia, Diskalkulia)',
    prompt:
      'Strategi pembelajaran multisensori (VAKT: Visual, Auditori, Kinestetik, Taktil) sangat efektif membantu siswa dengan disleksia dan disgrafia karena ...',
    options: {
      A: 'melatih siswa membaca cepat seribu kata per menit tanpa memahami isi cerita',
      B: 'mengaktifkan banyak jalur saraf sensori sekaligus (melihat bentuk huruf, mendengar bunyinya, menelusuri tekstur huruf dengan jari di pasir/papan timbul, serta menggerakkan otot lengan) untuk menguatkan memori ortografis-fonologis',
      C: 'menghapus seluruh penggunaan buku cetak dan menggantinya dengan tes lisan saja',
      D: 'memaksa anak menulis tangan menggunakan tangan yang berlawanan setiap hari',
      E: 'mengisolasi anak dari pelajaran membaca hingga seluruh huruf dikuasai sempurna',
    },
    correctAnswer: 'B',
    explanation:
      'Pendekatan Orton-Gillingham/Fernald (VAKT) mengintegrasikan indra penglihatan, pendengaran, gerak, dan perabaan untuk membangun koneksi simbol-bunyi yang kokoh.',
  },
  {
    id: 'SPDA4401-23',
    number: 23,
    module: 'Modul 10: Kesulitan Belajar Spesifik (Disleksia, Disgrafia, Diskalkulia)',
    prompt:
      'Seorang siswa kelas III mengalami kesulitan luar biasa memahami nilai tempat satuan-puluhan, tertukar simbol "+" dengan "×", serta bingung memperkirakan apakah 8 lebih besar dari 5 tanpa menghitung jari satu per satu. Kesulitan belajar spesifik dan dukungan awalnya adalah ...',
    options: {
      A: 'disgrafia; diatasi dengan memperbanyak tugas menyalin soal cerita matematika',
      B: 'disfasia ekspresif; diatasi dengan melatih bernyanyi di depan kelas',
      C: 'diskalkulia; diatasi dengan benda manipulatif konkret (balok Dienes, garis bilangan taktil, kode warna nilai tempat) serta kertas berpetak agar angka tersusun lurus',
      D: 'tunanetra; diatasi dengan menghafalkan tabel perkalian 1 sampai 20 secara lisan',
      E: 'kemalasan belajar; diatasi dengan menambah 50 soal hitung cepat berbatas waktu ketat',
    },
    correctAnswer: 'C',
    explanation:
      'Diskalkulia memengaruhi kepekaan bilangan (number sense) dan pemrosesan matematis; pendekatan CPA (konkret-gambar-simbol) dan alat bantu visual-spasial sangat membantu.',
  },
  {
    id: 'SPDA4401-24',
    number: 24,
    module: 'Modul 10: Kesulitan Belajar Spesifik (Disleksia, Disgrafia, Diskalkulia)',
    prompt:
      'Mengapa siswa dengan indikasi disleksia sebaiknya diberikan penggaris baca (reading ruler/overlay berwarna), font huruf jelas tanpa kait (seperti Arial/OpenDyslexic) berspasi lega, serta waktu tambahan saat membaca soal cerita?',
    options: {
      A: 'Sebagai bentuk perlakuan istimewa agar siswa mendapat nilai lebih tinggi tanpa berusaha',
      B: 'Karena penggaris baca otomatis membacakan isi teks melalui suara elektronik',
      C: 'Agar siswa tidak perlu lagi belajar mengenal huruf vokal dan konsonan',
      D: 'Sebagai akomodasi akses untuk mengurangi kepadatan visual baris teks (visual crowding) dan memberi kecukupan waktu memproses kata agar yang diukur benar-benar pemahamannya',
      E: 'Karena anak disleksia tidak diperbolehkan membaca buku cerita yang memiliki gambar ilustrasi',
    },
    correctAnswer: 'D',
    explanation:
      'Akomodasi tipografi dan waktu meringankan beban pemrosesan mekanik membaca sehingga evaluasi mencerminkan kemampuan pemahaman konsep anak yang sebenarnya.',
  },
  {
    id: 'SPDA4401-25',
    number: 25,
    module: 'Modul 10: Kesulitan Belajar Spesifik (Disleksia, Disgrafia, Diskalkulia)',
    prompt:
      'Seorang anak kelas IV memiliki tulisan tangan sangat tidak terbaca, spasi antarhuruf acak, ukuran huruf tidak seragam, serta mengeluh nyeri pergelangan tangan baru lima menit menyalin, padahal saat berbicara gagasannya sangat runtut dan kosakatanya kaya. Penanganan disgrafia paling bijak di kelas adalah ...',
    options: {
      A: 'menyuruhnya menyalin ulang tiga halaman catatan setiap hari sampai tulisannya rapi',
      B: 'melarangnya mengikuti seluruh lomba bercerita dan presentasi lisan di sekolah',
      C: 'menuduhnya sengaja menulis asal-asalan agar cepat bermain di luar kelas',
      D: 'mengurangi nilai seluruh mata pelajaran akibat tulisan yang sulit dibaca',
      E: 'menyediakan catatan ringkas cetak agar tak habis energi menyalin, melatih motorik halus bertahap, serta mengizinkan alternatif pengerjaan tugas lewat mengetik atau presentasi lisan',
    },
    correctAnswer: 'E',
    explanation:
      'Mengatasi disgrafia memadukan intervensi motorik/ergonomi tulisan dengan akomodasi alternatif (salinan catatan, pengetikan, jawaban lisan) agar gagasan anak tidak terhambat.',
  },
  {
    id: 'SPDA4401-26',
    number: 26,
    module: 'Modul 11: Penanganan Anak Berbakat (Gifted & Talented) dan Anak Lamban Belajar',
    prompt:
      'Guru sering salah mengira bahwa siswa cerdas istimewa/berbakat (gifted) pasti selalu tenang, penurut, dan tidak butuh perhatian khusus karena nilainya tinggi. Faktanya, seorang siswa berbakat di kelas V mulai sering melamun, menolak tugas berulang yang terlalu mudah, dan mengganggu teman. Akar masalah dan layanan paling tepat adalah ...',
    options: {
      A: 'understimulation (kurang tantangan belajar); diatasi melalui pemadatan kurikulum (curriculum compacting), tugas pengayaan tingkat tinggi (eksplorasi riset mini), serta kebebasan proyek minat',
      B: 'kelebihan energi fisik akibat terlalu banyak makan gula saat istirahat',
      C: 'gangguan intelektual ringan yang membutuhkan pengulangan materi kelas II',
      D: 'kurangnya hafalan soal latihan rutin sebanyak seratus nomor setiap hari',
      E: 'ketidakcocokan teman sebaya sehingga anak harus dikurung di perpustakaan sendirian setiap hari',
    },
    correctAnswer: 'A',
    explanation:
      'Anak gifted yang hanya diberi latihan repetitif mudah mengalami kebosanan dan underachievement; mereka membutuhkan diferensiasi pengayaan, kedalaman konsep, atau akselerasi.',
  },
  {
    id: 'SPDA4401-27',
    number: 27,
    module: 'Modul 11: Penanganan Anak Berbakat (Gifted & Talented) dan Anak Lamban Belajar',
    prompt:
      'Salah satu kekeliruan fatal yang kerap dilakukan guru terhadap siswa berbakat yang cepat menyelesaikan 10 soal matematika dalam 5 menit adalah ...',
    options: {
      A: 'memberinya tantangan pemecahan masalah terbuka yang menuntut penalaran kreatif',
      B: 'memberinya 20 soal latihan tambahan yang level dan polanya persis sama sebagai "hadiah", yang justru dirasakan anak seperti hukuman membosankan',
      C: 'mengizinkannya memilih buku bacaan pengayaan sains di pojok baca kelas',
      D: 'melibatkannya dalam proyek riset mini kolaboratif antar-tingkat',
      E: 'melakukan curriculum compacting pada materi yang sudah dikuasainya 100%',
    },
    correctAnswer: 'B',
    explanation:
      'Pengayaan bukan berarti menambah kuantitas latihan sejenis (more of the same), melainkan memperdalam kualitas, kompleksitas berpikir, dan kreativitas.',
  },
  {
    id: 'SPDA4401-28',
    number: 28,
    module: 'Modul 11: Penanganan Anak Berbakat (Gifted & Talented) dan Anak Lamban Belajar',
    prompt:
      'Berbeda dengan anak tunagrahita maupun kesulitan belajar spesifik, seorang anak lamban belajar (slow learner, IQ kisaran 70–85) mengalami keterlambatan hampir merata di seluruh pelajaran akademik, namun fungsi adaptif sosialnya cukup baik. Strategi penanganan tepat di kelas reguler adalah ...',
    options: {
      A: 'langsung memindahkannya ke sekolah luar biasa untuk hambatan intelektual berat',
      B: 'menyamakan tempo penjelasan cepat dan materi abstrak tinggi tanpa pengulangan sama sekali',
      C: 'memberi waktu belajar ekstra, penyajian materi sangat konkret bertahap dengan pengulangan terstruktur, kalimat instruksi sederhana, serta pemantauan kemajuan personal',
      D: 'membebaskannya dari seluruh ujian maupun aktivitas belajar bersama teman sebaya',
      E: 'mengumumkan kepada seluruh wali murid bahwa anak tersebut tidak mampu naik kelas',
    },
    correctAnswer: 'C',
    explanation:
      'Anak slow learner tetap dapat mengikuti sekolah reguler dengan dukungan tempo lebih pelan, pendekatan konkret, instruksi jelas, dan pengulangan bermakna.',
  },
  {
    id: 'SPDA4401-29',
    number: 29,
    module: 'Modul 11: Penanganan Anak Berbakat (Gifted & Talented) dan Anak Lamban Belajar',
    prompt:
      'Apa yang dimaksud dengan siswa "Twice-Exceptional (2e)" dan mengapa mereka paling berisiko terlewat dari identifikasi layanan khusus di sekolah dasar?',
    options: {
      A: 'Siswa yang selalu mengikuti dua kegiatan ekstrakurikuler olahraga sekaligus',
      B: 'Siswa kembar identik yang ditempatkan di dua ruang kelas paralel berbeda',
      C: 'Siswa yang berasal dari dua daerah budaya berbeda di luar provinsi sekolah',
      D: 'Siswa yang memiliki keberbakatan/kecerdasan luar biasa sekaligus menyandang hambatan/disabilitas (misal gifted + disleksia atau ADHD), di mana kecerdasannya menutupi hambatannya atau sebaliknya',
      E: 'Siswa yang harus tinggal kelas selama dua tahun berturut-turut di kelas awal',
    },
    correctAnswer: 'D',
    explanation:
      'Pada anak 2e, potensi kecerdasan tinggi kerap mengompensasi hambatan belajar sehingga tampak "rata-rata" dan tidak mendapat tantangan maupun akomodasi yang dibutuhkan.',
  },
  {
    id: 'SPDA4401-30',
    number: 30,
    module: 'Modul 12: Kolaborasi Sekolah, Orang Tua, Budaya Inklusif & Pencegahan Bullying',
    prompt:
      'Seorang wali murid khawatir keberadaan satu anak berkebutuhan khusus di kelas anaknya akan "menurunkan rata-rata prestasi seluruh kelas". Pendekatan komunikasi empatik berbasis bukti yang paling tepat dilakukan kepala sekolah atau guru adalah ...',
    options: {
      A: 'menyetujui permintaan orang tua tersebut dan menyarankan anak ABK segera pindah sekolah',
      B: 'memarahi orang tua tersebut karena dianggap tidak memiliki rasa kemanusiaan sama sekali',
      C: 'mengabaikan keluhan tersebut dan melarang orang tua berkomunikasi lagi dengan pihak sekolah',
      D: 'memisahkan anak ABK di pojok belakang kelas agar tidak terlihat oleh orang tua lain saat berkunjung',
      E: 'menjelaskan bahwa pembelajaran inklusif dengan diferensiasi tidak menurunkan capaian siswa reguler, justru menumbuhkan empati, kepemimpinan kolaboratif, serta keterampilan sosial berharga bagi semua anak',
    },
    correctAnswer: 'E',
    explanation:
      'Riset pendidikan inklusif menunjukkan kehadiran ABK dengan dukungan yang baik tidak menurunkan prestasi akademik siswa reguler, sekaligus memperkaya karakter empati dan kerja sama.',
  },
  {
    id: 'SPDA4401-31',
    number: 31,
    module: 'Modul 12: Kolaborasi Sekolah, Orang Tua, Budaya Inklusif & Pencegahan Bullying',
    prompt:
      'Beberapa siswa mulai menertawakan cara bicara siswa dengan hambatan artikulasi (tunawicara ringan) saat jam istirahat. Langkah pencegahan perundungan (anti-bullying) paling mendasar untuk membangun budaya kelas inklusif adalah ...',
    options: {
      A: 'mengintervensi segera secara tegas, menanamkan kesadaran tentang keberagaman kemampuan manusia melalui cerita/simulasi empati, serta membangun sistem teman sebaya suportif (buddy system)',
      B: 'melarang siswa dengan hambatan bicara tersebut keluar bermain selama jam istirahat berlangsung',
      C: 'menasihati siswa ABK tersebut agar tidak perlu berbicara lagi sampai kelas VI selesai',
      D: 'membiarkan ejekan itu dengan alasan anak-anak hanya bercanda biasa agar cepat kebal',
      E: 'menghukum seluruh kelas menulis permintaan maaf seratus halaman tanpa dialog pemahaman',
    },
    correctAnswer: 'A',
    explanation:
      'Penanganan bullying pada ABK menuntut penegakan aturan aman yang jelas, edukasi empati keragaman bagi seluruh kelas, dan dukungan relasi teman sebaya.',
  },
  {
    id: 'SPDA4401-32',
    number: 32,
    module: 'Modul 12: Kolaborasi Sekolah, Orang Tua, Budaya Inklusif & Pencegahan Bullying',
    prompt:
      'Orang tua seorang siswa menunjukkan penolakan emosional (denial) ketika guru menyampaikan hasil observasi bahwa anaknya memerlukan asesmen lanjutan dari psikolog/terapis tumbuh kembang. Langkah kemitraan paling bijak yang harus dilakukan guru adalah ...',
    options: {
      A: 'memaksa orang tua menandatangani surat rujukan pada hari yang sama di hadapan tamu lain',
      B: 'membangun kepercayaan lewat komunikasi privat yang penuh empati, mengawali dari kekuatan positif anak, membagikan catatan perilaku konkret tanpa melabeli diagnosis medis, dan menawarkan diskusi bertahap',
      C: 'mengancam akan menahan rapor kenaikan kelas jika orang tua tidak segera membawa surat dokter',
      D: 'mengunggah perilaku kesulitan anak di grup pesan seluruh orang tua agar mereka ikut menasihati',
      E: 'menghentikan seluruh komunikasi dengan orang tua dan membiarkan anak belajar tanpa dukungan',
    },
    correctAnswer: 'B',
    explanation:
      'Tahap penerimaan orang tua (grief/acceptance stages) berbeda-beda; empati, fokus pada kekuatan anak, bukti observasi objektif tanpa menghakimi, dan dialog bertahap membangun kemitraan kuat.',
  },
  {
    id: 'SPDA4401-33',
    number: 33,
    module: 'Modul 3: Program Pembelajaran Individual (PPI / IEP)',
    prompt:
      'Apa fungsi utama "Guru Pembimbing Khusus (GPK)" di sekolah penyelenggara pendidikan inklusif dalam kemitraannya dengan guru kelas reguler?',
    options: {
      A: 'Menggantikan seluruh jam mengajar guru kelas reguler setiap hari di semua mata pelajaran',
      B: 'Menjadi pengasuh pribadi yang terus mengerjakan seluruh tugas sekolah menggantikan anak ABK',
      C: 'Mendampingi asesmen kebutuhan khusus, membantu menyusun dan mengevaluasi PPI, melatih keterampilan kompensatoris spesifik (seperti Braille/bina komunikasi), serta memberi konsultasi adaptasi pembelajaran bagi guru kelas',
      D: 'Mengumpulkan anak-anak berkebutuhan khusus ke satu ruang terpisah sepanjang hari tanpa kembali ke kelas reguler',
      E: 'Mengurus administrasi keuangan pembayaran gaji seluruh staf tata usaha sekolah',
    },
    correctAnswer: 'C',
    explanation:
      'GPK berperan sebagai mitra ahli pendampingan (co-teaching, pull-out keterampilan khusus, penyusunan PPI, dan konsultan akomodasi), bukan pengganti tanggung jawab belajar anak.',
  },
  {
    id: 'SPDA4401-34',
    number: 34,
    module: 'Modul 2: Identifikasi, Asesmen & Klasifikasi ABK',
    prompt:
      'Apa perbedaan krusial antara "akomodasi" (accommodation) dan "modifikasi" (modification) dalam layanan pembelajaran dan penilaian anak berkebutuhan khusus di kelas reguler?',
    options: {
      A: 'Akomodasi hanya berlaku bagi siswa berprestasi tinggi sedangkan modifikasi bagi semua siswa',
      B: 'Keduanya merupakan istilah identik yang sama-sama menurunkan target standar kompetensi dasar',
      C: 'Modifikasi berarti mengubah warna kertas soal ujian sedangkan akomodasi mengubah seluruh buku paket',
      D: 'Akomodasi mengubah cara penyampaian, lingkungan, waktu, atau cara merespons TANPA menurunkan standar target materi (misal huruf besar atau waktu ekstra), sedangkan modifikasi mengubah isi atau tingkat kesulitan standar capaian kurikulumnya',
      E: 'Akomodasi melarang anak menggunakan alat bantu dengar atau kursi roda di dalam ruang kelas',
    },
    correctAnswer: 'D',
    explanation:
      'Akomodasi menjaga ekspektasi standar yang sama dengan mengubah aksesibilitasnya ("how"), sedangkan modifikasi menyesuaikan ekspektasi capaian kurikulumnya ("what").',
  },
  {
    id: 'SPDA4401-35',
    number: 35,
    module: 'Modul 4: Penanganan Anak dengan Hambatan Penglihatan (Tunanetra)',
    prompt:
      'Saat mengajarkan konsep bentuk bangun ruang (kubus, tabung, bola) dan letak pulau-pulau Indonesia di kelas IV yang memiliki satu siswa tunanetra total, penyesuaian media paling inklusif menurut prinsip Universal Design adalah ...',
    options: {
      A: 'tetap hanya menayangkan peta datar di layar proyektor sambil menyuruh siswa tunanetra membayangkannya sendiri',
      B: 'mengeluarkan siswa tunanetra dari pelajaran IPS dan Matematika agar tidak merepotkan kelas',
      C: 'meminta teman sebangku membacakan angka luas wilayah tanpa menyentuh benda apa pun',
      D: 'menggantikan seluruh pelajaran geografi dan geometri dengan soal hafalan ibu kota provinsi',
      E: 'menyediakan model tiga dimensi bangun ruang nyata serta peta timbul (taktil) bertekstur yang bermanfaat bukan hanya bagi siswa tunanetra tetapi juga memperkaya pengalaman raba seluruh siswa di kelas',
    },
    correctAnswer: 'E',
    explanation:
      'Media taktil dan manipulatif 3D tidak hanya memberi akses adil bagi anak tunanetra, melainkan memperdalam pemahaman konkret seluruh peserta didik (prinsip UDL).',
  },
  {
    id: 'SPDA4401-36',
    number: 36,
    module: 'Modul 5: Penanganan Anak dengan Hambatan Pendengaran (Tunarungu)',
    prompt:
      'Mengapa banyak siswa tunarungu berat mengalami kesulitan memahami kalimat majemuk bertingkat dan istilah abstrak pada bacaan buku teks Bahasa Indonesia meskipun kemampuan penglihatan dan kecerdasan non-verbalnya normal?',
    options: {
      A: 'Karena keterbatasan paparan bahasa lisan sejak usia dini (miskin input bahasa insidental) menghambat perkembangan kosakata serta struktur tata bahasa tulis, sehingga perlu pengajaran bahasa kaya konteks visual dan peragaan bermakna',
      B: 'Karena kelainan pada telinga otomatis merusak saraf kecerdasan berpikir logis di otak besar',
      C: 'Karena seluruh anak tunarungu secara biologis tidak mampu mempelajari tata bahasa apa pun',
      D: 'Karena huruf cetak pada buku pelajaran tidak dapat dilihat oleh mata anak tunarungu',
      E: 'Karena anak tunarungu tidak memiliki kebutuhan berkomunikasi dengan orang lain di sekitarnya',
    },
    correctAnswer: 'A',
    explanation:
      'Hambatan pendengaran membatasi pemerolehan bahasa alami secara insidental dari lingkungan sekitar, sehingga guru perlu membangun perbendaharaan kata dan sintaksis secara visual-kontekstual.',
  },
  {
    id: 'SPDA4401-37',
    number: 37,
    module: 'Modul 6: Penanganan Anak dengan Hambatan Intelektual (Tunagrahita)',
    prompt:
      'Dalam memberikan penguatan (reinforcement) saat membimbing anak dengan hambatan intelektual menyelesaikan tugas berhitung benda nyata, prinsip paling efektif agar kemampuan tersebut menetap dan bermakna adalah ...',
    options: {
      A: 'menunda pujian hingga akhir semester agar anak tidak merasa terlalu cepat puas',
      B: 'memberikan umpan balik positif yang spesifik dan segera tepat setelah anak menunjukkan usaha atau langkah benar, lalu mengurangi bantuan (fading prompt) secara bertahap menuju kemandirian',
      C: 'memberikan hadiah mainan mahal setiap kali anak menolak mencoba soal latihan baru',
      D: 'selalu langsung memegang dan menggerakkan tangan anak untuk menyelesaikan seluruh soalnya',
      E: 'memberikan nilai seratus meskipun anak belum mampu menghitung satu benda pun',
    },
    correctAnswer: 'B',
    explanation:
      'Penguatan segera dan spesifik disertai pengurangan prompt bertahap (prompt fading) mencegah ketergantungan pada bantuan guru dan mengokohkan kemandirian keterampilan.',
  },
  {
    id: 'SPDA4401-38',
    number: 38,
    module: 'Modul 8: Penanganan Anak Spektrum Autisme (ASD)',
    prompt:
      'Mengapa penggunaan "Cerita Sosial (Social Stories)" yang dibuat Carol Gray sangat membantu siswa dengan autisme menghadapi situasi baru seperti kunjungan wisata sekolah atau antre di kantin?',
    options: {
      A: 'Karena berisi ancaman hukuman berat jika siswa berani bertanya kepada pemandu wisata',
      B: 'Karena menggantikan kunjungan wisata nyata sehingga anak autis cukup diam di kelas saja',
      C: 'Karena menyajikan gambaran jelas, tenang, dan berurutan dengan kalimat positif + ilustrasi mengenai apa yang akan terjadi, mengapa hal itu terjadi, dan perilaku apa yang diharapkan',
      D: 'Karena berisi dongeng fiksi khayalan tentang tokoh hewan yang tidak berkaitan dengan aturan antre',
      E: 'Karena mewajibkan siswa menghafal lima halaman teks tanpa gambar sebelum berangkat',
    },
    correctAnswer: 'C',
    explanation:
      'Social Stories mempersiapkan anak ASD memahami ekspektasi sosial dan mengurangi kecemasan terhadap ketidakpastian situasi baru melalui deskripsi konkret yang ramah.',
  },
  {
    id: 'SPDA4401-39',
    number: 39,
    module: 'Modul 9: Penanganan Anak ADHD & Gangguan Perilaku',
    prompt:
      'Dalam penerapan sistem ekonomi token (token economy) bagi siswa dengan kesulitan regulasi perilaku di kelas II, kesalahan implementasi paling umum yang justru membuatnya gagal adalah ...',
    options: {
      A: 'menetapkan target perilaku positif yang jelas, konkret, dan mudah dicapai di awal',
      B: 'memberikan token segera setelah perilaku yang diharapkan tampak oleh guru',
      C: 'menyediakan pilihan penukaran penghargaan yang diminati anak (misal memilih buku cerita atau waktu menggambar)',
      D: 'mencabut/mengambil kembali seluruh token yang sudah dikumpulkan anak ketika anak berbuat satu kesalahan baru sehingga anak putus asa dan berhenti berusaha',
      E: 'mengomunikasikan aturan permainan token secara jujur kepada orang tua di rumah',
    },
    correctAnswer: 'D',
    explanation:
      'Token yang sudah diperoleh dari keberhasilan masa lalu adalah hasil usaha anak; pencabutan kembali (response cost berlebihan) memicu frustrasi dan hilangnya motivasi.',
  },
  {
    id: 'SPDA4401-40',
    number: 40,
    module: 'Modul 12: Kolaborasi Sekolah, Orang Tua, Budaya Inklusif & Pencegahan Bullying',
    prompt:
      'Etika bahasa yang santun dan memberdayakan dalam menyebut anak berkebutuhan khusus menurut prinsip "People-First Language" serta paradigma inklusif modern adalah ...',
    options: {
      A: 'menyebut anak hanya dengan label kekurangannya seperti "si cacat" atau "anak autis itu"',
      B: 'menyamarkan kebutuhan anak dengan menyebut semua anak sama persis tanpa butuh bantuan apa pun',
      C: 'menulis diagnosis medis rahasia anak di papan pengumuman umum kelas supaya diketahui semua tamu',
      D: 'menggunakan istilah ejekan ringan sebagai bentuk keakraban di halaman bermain sekolah',
      E: 'menempatkan martabat kemanusiaan anak terlebih dahulu sebelum kondisinya (misalnya "anak dengan hambatan pendengaran" atau "siswa dalam spektrum autisme") serta menghargai preferensi komunitasnya',
    },
    correctAnswer: 'E',
    explanation:
      'People-first language menegaskan bahwa anak adalah seorang individu utuh dengan berbagai potensi, bukan semata-mata didefinisikan oleh kondisi hambatannya.',
  },
  {
    id: 'SPDA4401-41',
    number: 41,
    module: 'Modul 1: Hakikat Pendidikan Inklusif & Anak Berkebutuhan Khusus',
    prompt:
      'Apa makna prinsip "Zero Reject" (tanpa penolakan) dan "Least Restrictive Environment (LRE)" dalam penyelenggaraan pendidikan inklusif di tingkat sekolah dasar?',
    options: {
      A: 'Sekolah wajib menerima setiap anak tanpa diskriminasi kondisi serta menempatkannya pada lingkungan belajar paling normal/inklusi bersama sebaya sejauh kebutuhannya dapat didukung optimal',
      B: 'Sekolah berhak menolak siswa berkebutuhan khusus jika belum tersedia gedung baru berlantai tiga',
      C: 'Setiap siswa berkebutuhan khusus wajib ditempatkan di asrama tertutup terpisah dari keluarga',
      D: 'Seluruh siswa reguler dan ABK tidak boleh menerima bantuan guru pendamping di dalam kelas',
      E: 'Guru dilarang memberikan penilaian berbeda atau bantuan individual kepada anak yang kesulitan belajar',
    },
    correctAnswer: 'A',
    explanation:
      'Prinsip Zero Reject menjamin hak akses pendidikan setiap anak, dan LRE memastikan anak belajar di kelas reguler bersama teman sebaya selama dukungan yang tepat dapat diberikan.',
  },
  {
    id: 'SPDA4401-42',
    number: 42,
    module: 'Modul 7: Penanganan Anak dengan Hambatan Fisik & Motorik (Tunadaksa)',
    prompt:
      'Pada mata pelajaran PJOK kelas IV, terdapat seorang siswa dengan hambatan fisik pada salah satu tungkainya yang menggunakan kruk/penyangga kaki. Cara guru menerapkan PJOK adaptif yang inklusif saat permainan bola basket mini adalah ...',
    options: {
      A: 'menyuruhnya duduk menonton dari pinggir lapangan sambil mencatat skor teman sepanjang semester',
      B: 'memodifikasi aturan atau peran secara kreatif—misalnya zona aman umpan, posisi penjaga area target, atau permainan lempar bola duduk—agar ia tetap aktif bergerak, berstrategi, dan diakui tim',
      C: 'mewajibkannya berlari cepat mengelilingi lapangan sepuluh kali sama seperti pelari tercepat',
      D: 'membatalkan seluruh kegiatan olahraga kelas demi alasan keselamatan',
      E: 'memberikan nilai olahraga 100 tanpa perlu hadir atau berpartisipasi dalam aktivitas fisik apa pun',
    },
    correctAnswer: 'B',
    explanation:
      'Pendidikan jasmani adaptif memodifikasi aturan, alat, atau ruang bermain supaya siswa tunadaksa berpartisipasi aman, bermakna, dan setara dalam tim.',
  },
  {
    id: 'SPDA4401-43',
    number: 43,
    module: 'Modul 10: Kesulitan Belajar Spesifik (Disleksia, Disgrafia, Diskalkulia)',
    prompt:
      'Seorang guru menemukan seorang siswa kelas II sering terbalik menulis huruf "p" dengan "q" serta angka "3" menghadap ke kiri. Sebelum langsung menyimpulkan bahwa anak menderita disgrafia atau disleksia berat, pertimbangan perkembangan kritis yang harus dicek adalah ...',
    options: {
      A: 'memastikan siswa tersebut segera pindah ke sekolah luar biasa khusus kesulitan belajar',
      B: 'memberikan tes IQ berstandar internasional di minggu yang sama tanpa observasi kelas',
      C: 'mengingat bahwa pembalikan huruf/angka (mirror writing) masih dapat terjadi secara wajar pada fase awal kelas I–II SD sehingga perlu latihan penguatan arah dan pemantauan berkala apakah menetap melewati usia kelas II–III',
      D: 'memeriksa apakah orang tua siswa bekerja di bidang matematika atau bahasa',
      E: 'mengganti pensil siswa menjadi spidol permanen berukuran sangat besar',
    },
    correctAnswer: 'C',
    explanation:
      'Pembalikan huruf pada usia 6–7 tahun masih sering merupakan variasi perkembangan awal literasi; menjadi indikator serius jika persisten disertai kesulitan fonologis setelah intervensi awal.',
  },
  {
    id: 'SPDA4401-44',
    number: 44,
    module: 'Modul 11: Penanganan Anak Berbakat (Gifted & Talented) dan Anak Lamban Belajar',
    prompt:
      'Mengapa siswa berbakat (gifted) yang ikut program akselerasi lompat kelas perlu dievaluasi bukan hanya kesiapan kognitif/akademiknya, melainkan juga kematangan sosial dan emosionalnya?',
    options: {
      A: 'Karena program akselerasi melarang siswa berbakat berbicara dengan teman yang lebih tua',
      B: 'Karena siswa berbakat pasti mengalami gangguan motorik kasar jika duduk di kelas yang lebih tinggi',
      C: 'Karena kemampuan akademik tinggi menjamin anak selalu diterima baik tanpa perlu dukungan psikologis',
      D: 'Karena perkembangan asinkronus (kecerdasan jauh melampaui usia emosional/fisik) dapat menimbulkan tekanan penyesuaian diri di lingkungan teman sebaya yang jauh lebih tua bila tidak didampingi',
      E: 'Karena sekolah dasar hanya mengizinkan akselerasi pada mata pelajaran seni musik',
    },
    correctAnswer: 'D',
    explanation:
      'Perkembangan asinkronus pada anak gifted menuntut asesmen menyeluruh (akademik, emosional, sosial, keinginan anak) sebelum memutuskan akselerasi kelas.',
  },
  {
    id: 'SPDA4401-45',
    number: 45,
    module: 'Modul 3: Program Pembelajaran Individual (PPI / IEP)',
    prompt:
      'Setelah satu caturwulan pelaksanaan PPI bagi siswa tunagrahita ringan, guru mendapati anak sudah melampaui target awal mengenal uang pecahan Rp1.000–Rp10.000 dengan akurasi 95%, namun masih kesulitan menghitung kembalian. Tindakan evaluatif PPI yang tepat adalah ...',
    options: {
      A: 'menyimpan dokumen PPI di lemari arsip hingga siswa lulus kelas VI tanpa pembaruan apa pun',
      B: 'mengulang materi pengenalan pecahan Rp1.000 selama tiga bulan lagi karena sudah mahir',
      C: 'menghentikan seluruh program PPI karena siswa dianggap sudah sembuh total',
      D: 'mengganti seluruh target berhitung uang dengan pelajaran geometri ruang limas',
      E: 'memperbarui dokumen PPI bersama tim/orang tua dengan menetapkan target baru berjenjang yaitu simulasi menghitung uang kembalian sederhana dalam transaksi kantin mini',
    },
    correctAnswer: 'E',
    explanation:
      'PPI bersifat dokumen hidup (living document) yang ditinjau dan disesuaikan berkala mengikuti capaian progres riil anak.',
  },
  {
    id: 'SPDA4401-46',
    number: 46,
    module: 'Modul 2: Identifikasi, Asesmen & Klasifikasi ABK',
    prompt:
      'Dalam sistem layanan berjenjang Response to Intervention (RTI) di sekolah dasar, apabila seorang siswa mengalami kesulitan membaca awal setelah mendapat pengajaran kelas reguler berkualitas (Tier 1), langkah intervensi lanjutan yang tepat sebelum menyimpulkan disabilitas belajar adalah ...',
    options: {
      A: 'memberikan intervensi terarah dalam kelompok kecil intensif (Tier 2) serta pemantauan kemajuan berkala untuk melihat respons belajarnya sebelum rujukan asesmen individual intensif (Tier 3)',
      B: 'langsung menganggap anak menyandang hambatan belajar permanen sejak minggu kedua sekolah',
      C: 'membiarkan anak menunggu hingga ujian kenaikan kelas tanpa intervensi tambahan apa pun',
      D: 'mengurangi jam belajar membaca anak agar ia tidak merasa tertekan',
      E: 'menyerahkan sepenuhnya tanggung jawab belajar membaca kepada kakak kandungnya di rumah',
    },
    correctAnswer: 'A',
    explanation:
      'Model RTI mencegah kesalahan identifikasi (misidentifikasi karena metode mengajar yang kurang tepat) lewat intervensi bertingkat berbasis pemantauan kemajuan.',
  },
  {
    id: 'SPDA4401-47',
    number: 47,
    module: 'Modul 8: Penanganan Anak Spektrum Autisme (ASD)',
    prompt:
      'Sebagian siswa dengan spektrum autisme menunjukkan minat khusus yang amat mendalam (misal sangat hafal jadwal kereta api atau jenis dinosaurus). Bagaimana guru kreatif dapat memanfaatkan minat khusus tersebut secara konstruktif dalam pembelajaran?',
    options: {
      A: 'Melarang total penyebutan kata kereta api atau dinosaurus sepanjang semester di kelas',
      B: 'Menggunakannya sebagai jembatan motivasi belajar—misal menghitung jumlah gerbong untuk soal matematika atau menulis teks deskripsi dinosaurus—sambil memperluas topik bertahap',
      C: 'Membiarkan siswa hanya menggambar kereta api sepanjang hari tanpa mengikuti pelajaran apa pun',
      D: 'Mengambil seluruh mainan atau buku dinosaurus untuk dibuang agar fokus pada huruf abjad',
      E: 'Menertawakan obsesi anak di depan teman kelasnya agar ia merasa malu dan berubah',
    },
    correctAnswer: 'B',
    explanation:
      'Memanfaatkan special interest sebagai pengait konteks belajar dan penguatan positif terbukti meningkatkan keterlibatan serta kepercayaan diri anak ASD.',
  },
  {
    id: 'SPDA4401-48',
    number: 48,
    module: 'Modul 9: Penanganan Anak ADHD & Gangguan Perilaku',
    prompt:
      'Mengapa strategi hukuman fisik atau berteriak memarahi anak berkebutuhan khusus emosi/perilaku di depan kelas sering memperburuk masalah perilaku di pertemuan berikutnya?',
    options: {
      A: 'Karena suara keras guru melatih konsentrasi anak menjadi jauh lebih tenang dan damai',
      B: 'Karena anak dengan gangguan perilaku tidak pernah mendengar nada suara tinggi',
      C: 'Karena respons punitif memicu eskalasi emosi, rasa malu, penolakan relasi dengan guru, sekaligus dapat menjadi perhatian negatif yang secara tak sengaja memperkuat perilaku menantang',
      D: 'Karena hukuman fisik dilarang hanya pada mata pelajaran seni budaya dan olahraga',
      E: 'Karena anak-anak lain di kelas akan langsung membantu menyelesaikan tugas anak tersebut',
    },
    correctAnswer: 'C',
    explanation:
      'Pendekatan reaktif-punitif merusak ikatan aman guru-siswa dan memicu siklus perlawanan; disiplin positif restoratif mengajarkan regulasi emosi dan konsekuensi logis.',
  },
  {
    id: 'SPDA4401-49',
    number: 49,
    module: 'Modul 4: Penanganan Anak dengan Hambatan Penglihatan (Tunanetra)',
    prompt:
      'Saat mengajarkan konsep huruf Braille kepada siswa tunanetra total pemula di kelas awal SD, prasyarat sensorik penting yang harus dilatihkan terlebih dahulu sebelum membaca deretan titik timbul kecil adalah ...',
    options: {
      A: 'kecepatan mengetik sepuluh jari di papan ketik komputer berlayar sentuh',
      B: 'kemampuan membedakan warna-warna primer merah, kuning, dan biru melalui cahaya lampu',
      C: 'hafalan seluruh tanda baca kalimat majemuk bertingkat dari kamus bahasa',
      D: 'kepekaan taktil (perabaan) jari melalui pengelompokan tekstur benda, pelacakan garis timbul kasar ke halus, serta pengenalan orientasi ruang sel 6 titik (atas-bawah, kiri-kanan)',
      E: 'kemampuan menulis sambung dengan pulpen bertinta cair di buku bergaris tiga',
    },
    correctAnswer: 'D',
    explanation:
      'Kesiapan membaca Braille bertumpu pada kepekaan taktil ujung jari, koordinasi dua tangan menelusuri baris, dan pemahaman struktur ruang sel enam titik.',
  },
  {
    id: 'SPDA4401-50',
    number: 50,
    module: 'Modul 12: Kolaborasi Sekolah, Orang Tua, Budaya Inklusif & Pencegahan Bullying',
    prompt:
      'Di akhir tahun ajaran sekolah inklusif, indikator keberhasilan sejati program penanganan ABK di kelas IV bukanlah semata-mata nilai angka rapor tertinggi, melainkan ...',
    options: {
      A: 'ketika seluruh siswa reguler pindah ke sekolah lain karena ruang kelas terlalu ramai',
      B: 'ketika siswa ABK selalu diam di bangkunya tanpa pernah berbicara atau berinteraksi',
      C: 'ketika seluruh nilai siswa ABK dimanipulasi menjadi 95 semua tanpa asesmen nyata',
      D: 'ketika tugas guru kelas sepenuhnya diambil alih oleh orang tua di ruang tunggu sekolah',
      E: 'tercapainya kemajuan bermakna sesuai target individual (PPI) anak, tumbuhnya rasa aman dan diterima secara sosial oleh teman sebaya, serta keterlibatan aktif anak dalam komunitas kelas',
    },
    correctAnswer: 'E',
    explanation:
      'Keberhasilan pendidikan inklusif diukur dari kemajuan belajar individual yang autentik serta partisipasi sosial dan rasa memiliki (sense of belonging) di lingkungan sekolah.',
  },
];
