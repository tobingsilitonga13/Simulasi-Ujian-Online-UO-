import { Question } from '../../types/exam';

export const SPGK4304_QUESTIONS: Question[] = [
  {
    id: 'SPGK4304-01',
    number: 1,
    module: 'Modul 1: Konsep Dasar Pengukuran, Asesmen, dan Evaluasi',
    prompt:
      'Seorang guru mencatat: (1) Rani mendapat skor 85 pada kuis pecahan; (2) Guru menelaah pola kesalahan Rani pada penjumlahan penyebut berbeda untuk merancang latihan terbimbing besok; (3) Kepala sekolah memutuskan apakah program bimbingan literasi tahun ini layak dilanjutkan berdasarkan capaian seluruh angkatan. Ketiga aktivitas tersebut berturut-turut menggambarkan ...',
    options: {
      A: 'pengukuran (measurement), asesmen formatif, dan evaluasi program',
      B: 'evaluasi program, pengukuran mekanis, dan ujian akhir nasional',
      C: 'penilaian sumatif, pemberian hukuman belajar, dan pencatatan presensi',
      D: 'asesmen diagnostik awal, penskoran angka mentah, dan pengarsipan rapor',
      E: 'ketiganya merupakan langkah penentuan peringkat juara kelas tanpa perbedaan fungsi',
    },
    correctAnswer: 'A',
    explanation:
      'Pengukuran menghasilkan angka kuantitatif (skor 85), asesmen mengumpulkan serta menafsirkan informasi belajar siswa untuk perbaikan, dan evaluasi menilai kelayakan/keberhasilan program secara menyeluruh.',
  },
  {
    id: 'SPGK4304-02',
    number: 2,
    module: 'Modul 1: Konsep Dasar Pengukuran, Asesmen, dan Evaluasi',
    prompt:
      'Dalam paradigma asesmen modern, terdapat tiga pendekatan utama: Assessment OF Learning, Assessment FOR Learning, dan Assessment AS Learning. Manakah praktik kelas di SD berikut yang paling akurat mencerminkan "Assessment as Learning"?',
    options: {
      A: 'Guru mengadakan ujian akhir semester tertutup tanpa mengembalikan lembar jawaban kepada siswa',
      B: 'Siswa kelas V menggunakan daftar cek kriteria rubrik untuk mengevaluasi draf laporannya sendiri secara reflektif, menemukan bagian yang masih lemah, lalu memperbaikinya sebelum dikumpulkan',
      C: 'Dinas pendidikan menyelenggarakan asesmen terstandar nasional untuk pemetaan mutu daerah',
      D: 'Guru memberikan kuis dadakan setiap Jumat pagi hanya untuk mengisi kolom nilai buku rapor',
      E: 'Orang tua menandatangani buku penghubung nilai ulangan harian di akhir bulan',
    },
    correctAnswer: 'B',
    explanation:
      'Assessment as Learning menempatkan peserta didik sebagai penilai aktif proses belajarnya sendiri melalui refleksi diri, self-assessment, dan metakognisi.',
  },
  {
    id: 'SPGK4304-03',
    number: 3,
    module: 'Modul 1: Konsep Dasar Pengukuran, Asesmen, dan Evaluasi',
    prompt:
      'Mengapa pada Kurikulum Sekolah Dasar modern, fungsi asesmen formatif (Assessment for Learning) ditekankan jauh lebih sering sepanjang proses belajar dibandingkan semata-mata menunggu ulangan sumatif akhir bab?',
    options: {
      A: 'Karena nilai ulangan akhir bab tidak diizinkan dimasukkan ke dalam buku rapor semester',
      B: 'Karena asesmen formatif memastikan seluruh siswa langsung memperoleh nilai 100 tanpa belajar',
      C: 'Karena asesmen formatif mendeteksi miskonsepsi lebih dini saat masih ada kesempatan memperbaiki strategi mengajar dan membantu siswa sebelum tertinggal terlalu jauh',
      D: 'Karena soal ulangan sumatif tidak pernah boleh menggunakan bentuk pilihan ganda maupun uraian',
      E: 'Karena asesmen formatif menghilangkan kebutuhan guru menyusun rencana pelaksanaan pembelajaran',
    },
    correctAnswer: 'C',
    explanation:
      'Asesmen formatif menyediakan umpan balik berkelanjutan selama pembelajaran berlangsung sehingga intervensi perbaikan (scaffolding/remedial) dapat dilakukan tepat waktu.',
  },
  {
    id: 'SPGK4304-04',
    number: 4,
    module: 'Modul 1: Konsep Dasar Pengukuran, Asesmen, dan Evaluasi',
    prompt:
      'Guru membandingkan dua pendekatan acuan penilaian: Penilaian Acuan Norma (PAN) dan Penilaian Acuan Patokan (PAP/Kriteria). Apabila guru ingin mengetahui apakah setiap siswa telah menguasai kompetensi dasar membaca pemahaman minimal sesuai standar KKTP tanpa mempedulikan peringkat antarteman, acuan yang wajib digunakan adalah ...',
    options: {
      A: 'Penilaian Acuan Norma karena membandingkan posisi siswa terhadap rata-rata kelompok kelasnya',
      B: 'Pemeringkatan kuota ketat yang hanya meluluskan 20% siswa teratas di kelas tersebut',
      C: 'Kurva normal paksa agar selalu ada seperempat siswa yang dinyatakan tidak tuntas',
      D: 'Penilaian Acuan Patokan (PAP) karena pencapaian setiap individu diukur terhadap kriteria penguasaan kompetensi yang telah ditetapkan sebelumnya',
      E: 'Penilaian berbasis kehadiran fisik seratus persen tanpa memeriksa penguasaan materi',
    },
    correctAnswer: 'D',
    explanation:
      'PAP membandingkan capaian siswa dengan standar kriteria kompetensi yang harus dikuasai, sedangkan PAN membandingkan posisi relatif antarsiswa (cocok untuk seleksi kompetitif).',
  },
  {
    id: 'SPGK4304-05',
    number: 5,
    module: 'Modul 1: Konsep Dasar Pengukuran, Asesmen, dan Evaluasi',
    prompt:
      'Sebelum memulai unit baru tentang operasi perkalian bilangan cacah di kelas III, guru mendapati lima siswa ternyata belum memahami konsep penjumlahan berulang dan nilai tempat puluhan. Instrumen yang mengungkap kondisi prasyarat tersebut berfungsi sebagai asesmen ...',
    options: {
      A: 'sumatif akhir jenjang untuk menentukan kelulusan siswa dari sekolah dasar',
      B: 'seleksi lomba olimpiade sains antar-gugus sekolah dasar',
      C: 'penempatan peringkat juara kelas pada akhir tahun ajaran',
      D: 'evaluasi eksternal akreditasi mutu sekolah oleh pengawas dinas',
      E: 'diagnostik awal (asesmen awal pembelajaran) untuk memetakan kesiapan belajar serta merancang penyesuaian pembelajaran terdiferensiasi',
    },
    correctAnswer: 'E',
    explanation:
      'Asesmen diagnostik awal mengidentifikasi kesiapan prasyarat, kekuatan, dan hambatan belajar siswa sebelum materi baru diajarkan.',
  },
  {
    id: 'SPGK4304-06',
    number: 6,
    module: 'Modul 2: Perencanaan Kisi-Kisi & Konstruksi Tes Objektif HOTS',
    prompt:
      'Seorang guru hendak membuat 40 soal ulangan akhir semester untuk 4 bab pelajaran, tetapi karena tergesa-gesa, 30 soal diambil hanya dari Bab 1 yang mudah dibuat soalnya sedangkan Bab 4 hanya kebagian 2 soal. Prinsip dasar konstruksi tes yang dilanggar guru tersebut adalah ...',
    options: {
      A: 'validitas isi (content validity) karena tidak menyusun kisi-kisi proporsional yang mewakili seluruh materi serta level kognitif kurikulum secara seimbang',
      B: 'reliabilitas mesin pemeriksa lembar jawaban komputer di ruang tata usaha',
      C: 'kepraktisan pencetakan naskah soal pada kertas berukuran kuarto',
      D: 'efisiensi waktu koreksi bagi guru piket setelah ujian selesai',
      E: 'kerahasiaan kunci jawaban di depan seluruh peserta didik kelas tinggi',
    },
    correctAnswer: 'A',
    explanation:
      'Kisi-kisi (table of specifications) menjamin validitas isi agar proporsi butir soal benar-benar representatif terhadap cakupan materi dan tingkatan taksonomi tujuan.',
  },
  {
    id: 'SPGK4304-07',
    number: 7,
    module: 'Modul 2: Perencanaan Kisi-Kisi & Konstruksi Tes Objektif HOTS',
    prompt:
      'Perhatikan draf soal pilihan ganda IPA kelas V: "Alat pernapasan utama pada ikan adalah ... A. Paru-paru; B. Trakea; C. Kulit; D. Insang; E. Es krim cokelat." Ditinjau dari kaidah penulisan butir soal objektif yang baik, cacat konstruksi utama pada draf tersebut adalah ...',
    options: {
      A: 'tidak mencantumkan ilustrasi gambar akuarium berukuran besar',
      B: 'pengecoh (distraktor) opsi terakhir tidak homogen dan tidak masuk akal ("Es krim cokelat") sehingga tidak berfungsi mengecoh peserta yang belum paham',
      C: 'pokok soal terlalu panjang sehingga menghabiskan waktu membaca siswa',
      D: 'jumlah opsi jawaban sebanyak lima pilihan dari A sampai E terlalu banyak untuk kelas V',
      E: 'kunci jawabannya tidak diletakkan di urutan huruf pertama atau kedua',
    },
    correctAnswer: 'B',
    explanation:
      'Semua pilihan jawaban harus homogen secara materi dan rasional (plausible); pengecoh yang konyol mudah ditebak tanpa penguasaan konsep dan menurunkan kualitas soal.',
  },
  {
    id: 'SPGK4304-08',
    number: 8,
    module: 'Modul 2: Perencanaan Kisi-Kisi & Konstruksi Tes Objektif HOTS',
    prompt:
      'Dalam menelaah kaidah penulisan pokok soal (stem) pilihan ganda yang baik, mengapa guru dilarang menulis pernyataan yang mengandung kata negatif ganda seperti "Manakah di antara pernyataan berikut yang BUKAN merupakan ketidakpatuhan terhadap aturan kelas?"',
    options: {
      A: 'Karena kalimat tanya negatif ganda hanya boleh digunakan dalam mata pelajaran Matematika',
      B: 'Karena jumlah kata pada pokok soal maksimal hanya lima kata saja',
      C: 'Karena negatif ganda membingungkan pemahaman pembaca sehingga soal mengukur ketelitian logika bahasa belaka bukan kompetensi materi yang sebenarnya (mengancam validitas konstruk)',
      D: 'Karena siswa SD tidak diperbolehkan membaca kalimat tanya yang diakhiri tanda titik tiga',
      E: 'Karena kalimat negatif membuat seluruh lima opsi jawaban menjadi bernilai benar semua',
    },
    correctAnswer: 'C',
    explanation:
      'Kaidah penulisan butir soal melarang rumusan negatif ganda karena menimbulkan ambiguitas kognitif yang mengganggu validitas pengukuran.',
  },
  {
    id: 'SPGK4304-09',
    number: 9,
    module: 'Modul 2: Perencanaan Kisi-Kisi & Konstruksi Tes Objektif HOTS',
    prompt:
      'Seorang guru membuat soal HOTS Matematika kelas VI, namun salah satu pengecoh dibuat persis benar sementara kunci jawabannya ternyata sangat panjang dan paling rinci kalimatnya dibandingkan empat opsi lain yang hanya dua kata. Kebocoran petunjuk teknis (clue) dalam soal tersebut adalah ...',
    options: {
      A: 'stimulus soal menggunakan data grafik batang nyata dari koran lokal',
      B: 'pokok soal meminta siswa mengevaluasi dua strategi perhitungan berbeda',
      C: 'opsi jawaban diurutkan secara menaik dari nilai terkecil ke terbesar',
      D: 'panjang rumusan jawaban benar jauh mencolok daripada pengecohnya sehingga siswa pintar menebak ("test-wise") langsung memilih jawaban terpanjang tanpa menguasai konsep',
      E: 'pokok soal menggunakan konteks belanja kebutuhan sehari-hari di pasar tradisional',
    },
    correctAnswer: 'D',
    explanation:
      'Kaidah konstruksi pilihan ganda mensyaratkan panjang dan struktur gramatikal opsi relatif seragam agar panjang jawaban tidak menjadi petunjuk kunci (test-wiseness clue).',
  },
  {
    id: 'SPGK4304-10',
    number: 10,
    module: 'Modul 2: Perencanaan Kisi-Kisi & Konstruksi Tes Objektif HOTS',
    prompt:
      'Apa syarat terpenting agar sebuah stimulus (teks cerita, tabel, atau infografis) dalam soal HOTS benar-benar berfungsi secara kontekstual dan tidak menjadi "hiasan pajangan" semata?',
    options: {
      A: 'Stimulus harus berupa foto berwarna ukuran setengah halaman agar soal tampak menarik',
      B: 'Stimulus harus diambil dari buku ensiklopedia berbahasa Inggris agar menantang',
      C: 'Pertanyaan tetap dapat dijawab langsung oleh siswa meskipun seluruh isi stimulus ditutup atau dihapus',
      D: 'Setiap stimulus harus memuat minimal tiga halaman bacaan panjang sebelum pertanyaan pertama',
      E: 'Informasi dalam stimulus wajib dianalisis, diolah, atau dihubungkan dengan konsep oleh siswa untuk dapat menentukan jawaban yang benar',
    },
    correctAnswer: 'E',
    explanation:
      'Stimulus soal HOTS yang bermutu bersifat fungsional: jika stimulus dihilangkan, soal tidak mungkin terjawab hanya lewat hafalan lepas konteks.',
  },
  {
    id: 'SPGK4304-11',
    number: 11,
    module: 'Modul 3: Pengembangan Tes Uraian & Penskoran Rubrik',
    prompt:
      'Guru memberikan 3 soal uraian terbuka (extended-response essay) pada pelajaran IPS kelas V. Untuk menjaga objektivitas penilaian dan mencegah "halo effect" maupun bias kelelahan saat mengoreksi 35 lembar jawaban siswa, langkah koreksi paling profesional adalah ...',
    options: {
      A: 'menyiapkan pedoman penskoran analitik yang jelas, menutup identitas nama siswa saat memeriksa, dan mengoreksi soal nomor 1 untuk seluruh siswa terlebih dahulu sebelum pindah ke nomor 2',
      B: 'membaca seluruh lembar jawaban dari nomor 1 sampai 3 milik siswa peringkat teratas dahulu sambil melihat nama lengkapnya',
      C: 'memberi nilai tinggi secara otomatis apabila tulisan tangan siswa rapi dan panjang hingga dua halaman',
      D: 'menentukan skor murni berdasarkan suasana hati guru saat mengoreksi di malam hari',
      E: 'menggabungkan skor nomor 1 hingga 3 tanpa kriteria bobot poin per komponen jawaban',
    },
    correctAnswer: 'A',
    explanation:
      'Koreksi butir-per-butir secara anonim (blind scoring) berpedoman rubrik menekan efek bawaan (carry-over effect) dan halo effect secara signifikan.',
  },
  {
    id: 'SPGK4304-12',
    number: 12,
    module: 'Modul 3: Pengembangan Tes Uraian & Penskoran Rubrik',
    prompt:
      'Kapan seorang guru SD sebaiknya memilih bentuk "tes uraian terbatas (restricted response)" daripada tes pilihan ganda maupun uraian bebas yang sangat panjang?',
    options: {
      A: 'Ketika guru hanya punya waktu lima menit memeriksa 200 lembar jawaban siswa sekaligus',
      B: 'Ketika guru ingin mengukur kemampuan siswa merumuskan alasan logis, langkah pemecahan masalah terstruktur, atau menjelaskan hubungan sebab-akibat dengan ruang lingkup jawaban yang jelas dan terarah',
      C: 'Ketika guru hanya ingin menguji hafalan tanggal lahir sepuluh tokoh sejarah secara cepat',
      D: 'Ketika jumlah materi ujian sangat luas mencakup ratusan istilah lepas tanpa kedalaman analisis',
      E: 'Ketika guru ingin seluruh siswa menulis karangan bebas tanpa batas topik sedikit pun',
    },
    correctAnswer: 'B',
    explanation:
      'Uraian terbatas membatasi arah/ruang lingkup jawaban secara jelas sehingga tetap bisa mengukur penalaran autentik dengan reliabilitas penskoran yang lebih tinggi daripada uraian bebas.',
  },
  {
    id: 'SPGK4304-13',
    number: 13,
    module: 'Modul 3: Pengembangan Tes Uraian & Penskoran Rubrik',
    prompt:
      'Dalam rubrik penskoran tes uraian pemecahan masalah Matematika kelas IV, guru membagi skor 4: menuliskan hal diketahui & strategi tepat (1 poin), proses perhitungan benar (2 poin), dan kesimpulan menjawab pertanyaan konteks (1 poin). Mengapa rubrik analitik ini lebih mendidik daripada sekadar memberi nilai 0 jika hasil akhir salah hitung?',
    options: {
      A: 'Karena rubrik analitik membuat seluruh siswa pasti memperoleh skor penuh empat meskipun kosong',
      B: 'Karena pada matematika sekolah dasar ketelitian berhitung tidak perlu dinilai sama sekali',
      C: 'Karena guru dapat menghargai proses penalaran konseptual yang sudah benar sekaligus mendiagnosis secara presisi di langkah mana siswa melakukan kesalahan (pemahaman strategi vs kecerobohan hitung)',
      D: 'Karena penskoran holistik selalu melarang guru memberi skor pada jawaban setengah benar',
      E: 'Karena rubrik analitik lebih cepat diisi tanpa perlu membaca langkah kerja siswa',
    },
    correctAnswer: 'C',
    explanation:
      'Rubrik analitik membedah aspek kinerja secara terpisah sehingga memberikan nilai diagnostik tinggi bagi guru dan umpan balik terarah bagi siswa.',
  },
  {
    id: 'SPGK4304-14',
    number: 14,
    module: 'Modul 3: Pengembangan Tes Uraian & Penskoran Rubrik',
    prompt:
      'Perhatikan kelemahan utama pertanyaan uraian berikut: "Jelaskan pendapatmu tentang pentingnya air bersih!" Mengapa butir tersebut rentan memicu subjektivitas penilaian sangat tinggi dan bagaimana perbaikannya agar menjadi soal uraian HOTS yang terukur?',
    options: {
      A: 'Terlalu sulit sehingga harus diubah menjadi pertanyaan "Apa rumus kimia air?"',
      B: 'Sudah sangat sempurna karena membebaskan siswa menulis kalimat apa saja sesuka hati',
      C: 'Harus ditambahkan syarat minimal menulis sebanyak lima ratus kata baku tanpa kesalahan tanda koma',
      D: 'Terlalu luas dan kabur kriteria jawabannya; perbaiki dengan memberi skenario kasus keterbatasan air desa lalu meminta siswa menganalisis dua penyebab serta merancang dua langkah penghematan realistis beserta alasannya',
      E: 'Sebaiknya diganti menjadi pertanyaan pilihan benar/salah agar langsung dikoreksi siswa',
    },
    correctAnswer: 'D',
    explanation:
      'Batasan tugas yang spesifik (jumlah argumen, konteks kasus, dan aspek analisis yang diminta) memperjelas ekspektasi jawaban dan menaikkan keandalan rubrik penskoran.',
  },
  {
    id: 'SPGK4304-15',
    number: 15,
    module: 'Modul 3: Pengembangan Tes Uraian & Penskoran Rubrik',
    prompt:
      'Apa perbedaan paling tepat antara rubrik HOLISTIK dan rubrik ANALITIK dalam menilai karya menulis karangan deskripsi siswa kelas V?',
    options: {
      A: 'Rubrik holistik hanya digunakan untuk matematika, sedangkan analitik khusus seni rupa',
      B: 'Rubrik holistik menilai tiap aspek ejaan, gagasan, dan diksi dengan angka terpisah satu per satu',
      C: 'Rubrik analitik tidak memerlukan deskriptor kualitas di setiap tingkatan skornya',
      D: 'Rubrik holistik selalu membutuhkan waktu koreksi tiga kali lebih lama daripada rubrik analitik',
      E: 'Rubrik holistik memberikan satu skor kesan keseluruhan kualitas karya berdasarkan deskripsi level utuh, sedangkan rubrik analitik memberi skor terpisah per dimensi kriteria (misal isi, organisasi, kosakata, mekanik ejaan)',
    },
    correctAnswer: 'E',
    explanation:
      'Holistik cocok untuk penilaian menyeluruh/sumatif cepat atas kualitas utuh; analitik ideal untuk umpan balik formatif dan diagnosis kelemahan tiap aspek.',
  },
  {
    id: 'SPGK4304-16',
    number: 16,
    module: 'Modul 4: Asesmen Autentik (Kinerja, Proyek, Portofolio, dan Sikap)',
    prompt:
      'Guru IPA kelas V ingin menilai kompetensi siswa dalam "menggunakan termometer laboratorium untuk mengukur kenaikan suhu air secara akurat dan aman". Instrumen asesmen yang paling valid mengukur keterampilan nyata tersebut adalah ...',
    options: {
      A: 'asesmen unjuk kerja (performance assessment) menggunakan lembar observasi atau daftar cek langkah prosedur saat siswa mempraktikkan pengukuran langsung',
      B: 'tes pilihan ganda 20 butir menanyakan nama penemu skala Celcius dan Fahrenheit',
      C: 'tugas menyalin gambar termometer air raksa di buku gambar menggunakan pensil warna',
      D: 'wawancara lisan menanyakan warna cairan alkohol di dalam tabung kaca termometer',
      E: 'kuesioner skala sikap Likert tentang seberapa suka siswa terhadap pelajaran IPA',
    },
    correctAnswer: 'A',
    explanation:
      'Keterampilan psikomotorik dan prosedural tidak valid diukur hanya lewat tes kertas-pensil; dibutuhkan asesmen kinerja langsung dengan rubrik/daftar cek observasi.',
  },
  {
    id: 'SPGK4304-17',
    number: 17,
    module: 'Modul 4: Asesmen Autentik (Kinerja, Proyek, Portofolio, dan Sikap)',
    prompt:
      'Seorang guru mengumpulkan seluruh lembar ulangan harian, catatan coretan, dan gambar bebas seorang siswa tanpa seleksi apa pun ke dalam satu map plastik, lalu menyebutnya "asesmen portofolio". Mengapa praktik tersebut belum memenuhi prinsip asesmen portofolio yang sesungguhnya?',
    options: {
      A: 'Karena portofolio harus selalu disimpan secara digital di komputer sekolah bukan map kertas',
      B: 'Karena portofolio bukan sekadar map gudang arsip acak, melainkan koleksi karya terencana dan terseleksi sepanjang waktu yang menunjukkan proses perkembangan dan disertai refleksi siswa atas capaiannya',
      C: 'Karena portofolio hanya boleh berisi satu lembar ujian akhir semester dengan nilai tertinggi',
      D: 'Karena portofolio melarang dimasukkannya draf perbaikan maupun komentar umpan balik guru',
      E: 'Karena portofolio hanya dipakai untuk menilai penampilan fisik kerapian seragam sekolah',
    },
    correctAnswer: 'B',
    explanation:
      'Asesmen portofolio mensyaratkan tujuan jelas, seleksi karya representatif (proses dan hasil), kriteria penilaian, serta refleksi diri peserta didik.',
  },
  {
    id: 'SPGK4304-18',
    number: 18,
    module: 'Modul 4: Asesmen Autentik (Kinerja, Proyek, Portofolio, dan Sikap)',
    prompt:
      'Dalam menilai sikap kepedulian sosial dan kejujuran siswa kelas IV, guru memberikan angket pengakuan diri berisi pernyataan: "Saya selalu mengembalikan barang teman yang saya temukan (Ya/Tidak)". Kelemahan besar jika mengandalkan angket self-report tersebut sebagai satu-satunya nilai sikap adalah ...',
    options: {
      A: 'siswa kelas IV tidak bisa membaca kalimat sederhana berisi sepuluh kata',
      B: 'instrumen pengamatan guru tidak pernah boleh mencatat perilaku baik siswa di kelas',
      C: 'rentan terhadap bias keinginan sosial (social desirability bias), di mana siswa menjawab "Ya" agar tampak baik di mata guru padahal perilaku nyatanya belum tentu demikian sehingga harus ditriangulasi dengan observasi anekdotal keseharian',
      D: 'kejujuran merupakan aspek kognitif yang hanya tepat diukur dengan rumus matematika',
      E: 'angket sikap wajib dikerjakan bersama-sama oleh seluruh siswa dalam satu kelompok diskusi',
    },
    correctAnswer: 'C',
    explanation:
      'Penilaian afektif/sikap paling autentik bertumpu pada observasi perilaku alami dari waktu ke waktu (jurnal anekdot, daftar cek), dilengkapi penilaian diri/sejawat sebagai data pendukung.',
  },
  {
    id: 'SPGK4304-19',
    number: 19,
    module: 'Modul 4: Asesmen Autentik (Kinerja, Proyek, Portofolio, dan Sikap)',
    prompt:
      'Saat mencatat "Catatan Anekdot (Anecdotal Record)" perilaku siswa di jam istirahat, guru menuliskan: "Budi memang anak yang pemarah dan tidak bisa diatur karena hari ini mendorong Anto." Kesalahan kaidah penulisan catatan observasi tersebut adalah ...',
    options: {
      A: 'menyebutkan nama panggilan siswa di dalam catatan harian guru kelas',
      B: 'mencatat peristiwa yang terjadi di luar jam pelajaran di halaman bermain',
      C: 'tidak menggunakan tabel angka skor skala satu sampai seratus pada catatan tersebut',
      D: 'mencampuradukkan deskripsi fakta perilaku teramati secara objektif dengan label/tafsiran menghakimi ("memang anak yang pemarah") sebelum memahami konteks kejadiannya',
      E: 'menuliskan tanggal dan waktu terjadinya peristiwa perselisihan antar-siswa',
    },
    correctAnswer: 'D',
    explanation:
      'Catatan anekdot profesional memisahkan secara tegas laporan faktual objektif ("apa yang dilihat dan didengar") dari bagian interpretasi atau tindak lanjut.',
  },
  {
    id: 'SPGK4304-20',
    number: 20,
    module: 'Modul 4: Asesmen Autentik (Kinerja, Proyek, Portofolio, dan Sikap)',
    prompt:
      'Pada asesmen proyek membuat majalah dinding bertema lingkungan oleh siswa kelas VI selama dua minggu, kapan sebaiknya rubrik penilaian dibagikan dan dijelaskan kepada para siswa?',
    options: {
      A: 'Setelah majalah dinding dikumpulkan seluruhnya agar siswa tidak meniru kriteria guru',
      B: 'Hanya dibagikan kepada ketua kelompok saat proyek telah selesai 90% dikerjakan',
      C: 'Dirahasiakan di laci guru sebagai dokumen penilaian internal sekolah saja',
      D: 'Setelah rapor dibagikan kepada orang tua sebagai penjelasan mengapa nilainya rendah',
      E: 'Pada awal penugasan proyek sebelum siswa mulai bekerja, agar siswa memahami standar kualitas yang diharapkan dan dapat memantau kemajuan karyanya sendiri',
    },
    correctAnswer: 'E',
    explanation:
      'Transparansi rubrik di awal tugas proyek memberdayakan siswa sebagai panduan mutu kerja dan instrumen evaluasi diri selama berkarya.',
  },
  {
    id: 'SPGK4304-21',
    number: 21,
    module: 'Modul 5: Kualitas Instrumen & Analisis Butir Soal (Validitas, Reliabilitas, Taraf Kesukaran, Daya Pembeda)',
    prompt:
      'Sebuah timbangan badan digital selalu menunjukkan angka persis 60,0 kg setiap kali seorang anak dengan berat sebenarnya 48 kg naik ke atasnya sebanyak lima kali berturut-turut. Dalam analogi psikometri asesmen pendidikan, timbangan tersebut memiliki sifat ...',
    options: {
      A: 'reliabel (konsisten tinggi karena pengukurannya ajek 60,0 kg terus-menerus), namun tidak valid (tidak akurat mengukur berat sebenarnya)',
      B: 'valid tinggi sekaligus reliabel tinggi karena angkanya stabil di lima kali percobaan',
      C: 'valid tinggi namun tidak reliabel karena terdapat selisih dua belas kilogram',
      D: 'tidak valid maupun tidak reliabel karena angka desimal di belakang koma bernilai nol',
      E: 'memiliki daya pembeda ekstrem terhadap berat benda mati dan makhluk hidup',
    },
    correctAnswer: 'A',
    explanation:
      'Reliabilitas menunjukkan keajegan/konsistensi hasil pengukuran; validitas menunjukkan ketepatan mengukur apa yang seharusnya diukur. Instrumen bisa reliabel tanpa valid, namun instrumen valid pasti reliabel.',
  },
  {
    id: 'SPGK4304-22',
    number: 22,
    module: 'Modul 5: Kualitas Instrumen & Analisis Butir Soal (Validitas, Reliabilitas, Taraf Kesukaran, Daya Pembeda)',
    prompt:
      'Hasil analisis butir soal pilihan ganda nomor 14 pada ulangan 40 siswa menunjukkan indeks kesukaran P = 0,95 (hampir semua siswa menjawab benar) dan indeks daya pembeda D = −0,12 (justru lebih banyak siswa kelompok bawah yang menjawab benar dibanding kelompok atas). Keputusan tindak lanjut paling tepat untuk butir soal nomor 14 adalah ...',
    options: {
      A: 'dipertahankan langsung ke dalam bank soal unggulan karena persentase benarnya 95%',
      B: 'ditolak/digugurkan atau direvisi total karena daya pembeda negatif menandakan butir soal bermasalah (kemungkinan kunci keliru, ambigu bagi pemikir kritis, atau pengecoh menyesatkan kelompok pandai)',
      C: 'dikalikan dua bobot skornya supaya nilai seluruh siswa kelompok bawah naik drastis',
      D: 'dibiarkan saja dan dijadikan soal wajib pada ujian seleksi masuk sekolah tahun depan',
      E: 'menurunkan nilai seluruh siswa kelompok atas karena tidak teliti menebak soal terlalu mudah',
    },
    correctAnswer: 'B',
    explanation:
      'Butir dengan daya pembeda negatif (D < 0) berlawanan arah dengan tujuan pengukuran tes karena kelompok bawah lebih banyak menjawab benar daripada kelompok atas; butir wajib dibuang/diperiksa kunci serta redaksinya.',
  },
  {
    id: 'SPGK4304-23',
    number: 23,
    module: 'Modul 5: Kualitas Instrumen & Analisis Butir Soal (Validitas, Reliabilitas, Taraf Kesukaran, Daya Pembeda)',
    prompt:
      'Dalam analisis penyebaran pilihan jawaban (efektivitas distraktor/pengecoh) suatu soal pilihan ganda pada 100 peserta, opsi B (kunci) dipilih 58 orang, opsi A dipilih 18 orang, opsi C dipilih 14 orang, opsi D dipilih 10 orang, dan opsi E dipilih 0 orang. Evaluasi tepat terhadap pengecoh opsi E adalah ...',
    options: {
      A: 'opsi E merupakan pengecoh terbaik karena tidak ada seorang pun yang terkecoh memilihnya',
      B: 'opsi B sebagai kunci jawaban harus segera diganti menjadi opsi E agar seimbang',
      C: 'opsi E tidak berfungsi sama sekali sebagai pengecoh (kriteria baik minimal dipilih sekitar 2%–5% peserta terutama dari kelompok bawah) sehingga perlu direvisi agar lebih masuk akal',
      D: 'seluruh butir soal tersebut dinyatakan rusak total meskipun empat opsi lainnya berfungsi baik',
      E: 'opsi A, C, dan D harus dihapus agar menyisakan dua pilihan saja pada ujian berikutnya',
    },
    correctAnswer: 'C',
    explanation:
      'Pengecoh yang efektif harus menarik pemilih dari kelompok siswa yang belum menguasai materi; distraktor berfrekuensi 0% gagal menjalankan fungsinya dan perlu diperbaiki.',
  },
  {
    id: 'SPGK4304-24',
    number: 24,
    module: 'Modul 5: Kualitas Instrumen & Analisis Butir Soal (Validitas, Reliabilitas, Taraf Kesukaran, Daya Pembeda)',
    prompt:
      'Dari 10 siswa kelompok atas terdapat 8 siswa menjawab benar butir soal nomor 7, sedangkan dari 10 siswa kelompok bawah hanya 2 siswa yang menjawab benar. Berapakah indeks tingkat kesukaran (P) rata-rata kedua kelompok dan indeks daya pembeda (D) butir soal nomor 7 tersebut?',
    options: {
      A: 'P = 0,80 (mudah) dan D = 0,20 (kurang memuaskan)',
      B: 'P = 0,20 (sukar) dan D = 0,80 (sangat baik)',
      C: 'P = 0,60 (sedang) dan D = 0,50 (baik)',
      D: 'P = 0,50 (kategori sedang) dan D = 0,60 (kategori baik sekali karena 0,80 − 0,20 = 0,60)',
      E: 'P = 1,00 (sangat mudah) dan D = −0,60 (sangat buruk)',
    },
    correctAnswer: 'D',
    explanation:
      'PA = 8/10 = 0,8; PB = 2/10 = 0,2. Tingkat kesukaran gabungan = (8 + 2)/20 = 0,50 (sedang). Daya pembeda D = PA − PB = 0,8 − 0,2 = 0,60 (baik sekali, ≥ 0,40).',
  },
  {
    id: 'SPGK4304-25',
    number: 25,
    module: 'Modul 5: Kualitas Instrumen & Analisis Butir Soal (Validitas, Reliabilitas, Taraf Kesukaran, Daya Pembeda)',
    prompt:
      'Seorang guru menyusun ujian sumatif IPA kelas V hanya terdiri atas 5 butir soal pilihan ganda saja dan mendapati reliabilitas konsistensi internalnya (KR-20 / Cronbach Alpha) sangat rendah. Cara paling langsung untuk meningkatkan reliabilitas instrumen tes tertulis tersebut adalah ...',
    options: {
      A: 'mengurangi jumlah soal menjadi dua butir saja agar siswa tidak lelah membaca',
      B: 'mempercepat durasi ujian menjadi tiga menit agar siswa menebak secepat mungkin',
      C: 'membuat seluruh soal memiliki tingkat kesukaran ekstrem 0,05 sehingga tak ada yang menjawab benar',
      D: 'mengizinkan siswa berdiskusi menentukan kunci jawaban di ruang ujian berlangsung',
      E: 'menambah jumlah butir soal yang berkualitas homogen (daya pembeda positif) secara proporsional serta memperjelas petunjuk pengerjaan dan objektivitas penskoran',
    },
    correctAnswer: 'E',
    explanation:
      'Secara psikometrik (formula Spearman-Brown), penambahan panjang tes dengan butir-butir bermutu homogen secara signifikan meningkatkan reliabilitas skor total.',
  },
  {
    id: 'SPGK4304-26',
    number: 26,
    module: 'Modul 6: Pengolahan Nilai, Pelaporan & Program Remedial-Pengayaan',
    prompt:
      'Dalam pengolahan nilai ulangan harian di kelas, guru mendapatkan sebaran nilai sangat rendah: rata-rata kelas hanya 45 dengan 85% siswa belum mencapai kriteria ketuntasan. Sebelum otomatis menyelenggarakan tes ulang berulang kali atau memanipulasi skor, refleksi pedagogis pertama yang wajib dilakukan guru adalah ...',
    options: {
      A: 'mendiagnosis apakah penyebabnya terletak pada strategi mengajar yang belum tepat, keterbacaan/kualitas soal yang melampaui kisi-kisi, atau prasyarat belajar siswa yang belum terpenuhi sebelum melaksanakan pembelajaran remedial terbimbing',
      B: 'langsung menambahkan nilai +35 poin kepada seluruh siswa secara serempak tanpa pembelajaran ulang',
      C: 'menyalahkan seluruh siswa di depan wali murid karena dianggap malas belajar di rumah',
      D: 'mengulang persis tes dengan soal yang sama keesokan harinya tanpa pembahasan materi sama sekali',
      E: 'menurunkan standar ketuntasan minimal sekolah dari 75 menjadi 35 agar tampak lulus seratus persen',
    },
    correctAnswer: 'A',
    explanation:
      'Kegagalan klasikal (> 70% tidak tuntas) mengindikasikan perlunya evaluasi instruksional dan kualitas soal terlebih dahulu serta perbaikan pembelajaran klasikal, bukan sekadar tes ulang mekanis.',
  },
  {
    id: 'SPGK4304-27',
    number: 27,
    module: 'Modul 6: Pengolahan Nilai, Pelaporan & Program Remedial-Pengayaan',
    prompt:
      'Seorang siswa telah tuntas mencapai skor 92 lebih awal, sementara 6 teman lainnya mengikuti bimbingan remedial selama 2 jam pelajaran. Manakah kegiatan "pengayaan (enrichment)" yang paling bermakna bagi siswa yang sudah tuntas tersebut?',
    options: {
      A: 'Menyuruhnya duduk diam di pojok kelas tanpa tugas apa pun menunggu teman lainnya selesai',
      B: 'Memfasilitasinya melakukan eksplorasi topik lebih mendalam, pemecahan masalah menantang, atau proyek mini lintas disiplin sesuai minat tanpa dipaksa mengerjakan latihan repetitif yang sudah dikuasainya',
      C: 'Memberinya 50 soal hitungan yang level kesulitannya lebih rendah dari ulangan kemarin',
      D: 'Memintanya membersihkan halaman sekolah sebagai hadiah karena selesai lebih cepat',
      E: 'Langsung mengisikan soal ujian akhir semester kelas di atasnya untuk seluruh mata pelajaran',
    },
    correctAnswer: 'B',
    explanation:
      'Pengayaan memperluas dan memperdalam wawasan atau keterampilan bernalar tingkat tinggi (horizontal/vertikal bermakna), bukan pekerjaan sia-sia ataupun tambahan soal sejenis.',
  },
  {
    id: 'SPGK4304-28',
    number: 28,
    module: 'Modul 6: Pengolahan Nilai, Pelaporan & Program Remedial-Pengayaan',
    prompt:
      'Saat memilih bentuk pembelajaran remedial, apabila ditemukan hanya 2 dari 30 siswa di kelas yang gagal pada indikator tertentu saja (ketidaktuntasan individual), bentuk pelaksanaan remedial paling efisien dan tepat sasaran adalah ...',
    options: {
      A: 'mengulang pengajaran seluruh bab dari awal untuk seluruh 30 siswa di kelas secara bersama-sama',
      B: 'membebaskan kedua siswa tersebut dari seluruh tugas kelas agar cepat menyusul bab berikutnya',
      C: 'memberikan bimbingan khusus individual/kelompok kecil (atau tutor sebaya terbimbing) yang berfokus spesifik pada indikator konsep yang belum dipahami oleh kedua siswa tersebut',
      D: 'memberikan tes ulang menggunakan soal identik lima menit setelah nilai dibagikan',
      E: 'mengumumkan nama kedua siswa di papan pengumuman sekolah agar belajar lebih giat',
    },
    correctAnswer: 'C',
    explanation:
      'Prinsip remedial menyesuaikan proporsi peserta bermasalah: bimbingan individual/tutor sebaya untuk kasus <20%, kelompok kecil untuk 20%–50%, dan pembelajaran ulang klasikal jika >50%.',
  },
  {
    id: 'SPGK4304-29',
    number: 29,
    module: 'Modul 6: Pengolahan Nilai, Pelaporan & Program Remedial-Pengayaan',
    prompt:
      'Dalam sistem pembobotan komponen nilai akhir mata kuliah atau rapor (misal Tugas/Formatif 30%, UTS/Proyek 30%, UAS 40%), seorang siswa meraih rata-rata Tugas = 80, Proyek = 90, dan UAS = 70. Berapakah nilai akhir berbobot siswa tersebut?',
    options: {
      A: '80 karena ketiga komponen nilai dijumlahkan lalu langsung dibagi tiga sama rata',
      B: '76 karena bobot UAS dikalikan terlebih dahulu dengan nilai tugas',
      C: '82 karena proyek diberi bobot paling besar lima puluh persen',
      D: '79 karena (80 × 0,30) + (90 × 0,30) + (70 × 0,40) = 24 + 27 + 28 = 79',
      E: '75 karena hanya mengambil nilai tengah antara komponen terendah dan tertinggi',
    },
    correctAnswer: 'D',
    explanation:
      'Rata-rata berbobot mengalikan setiap skor dengan proporsi bobotnya: 24 + 27 + 28 = 79.',
  },
  {
    id: 'SPGK4304-30',
    number: 30,
    module: 'Modul 6: Pengolahan Nilai, Pelaporan & Program Remedial-Pengayaan',
    prompt:
      'Mengapa pelaporan hasil belajar siswa SD tidak boleh mencampurkan penilaian perilaku/kedisiplinan (misal dikurangi 20 poin karena lupa memakai dasi upacara) ke dalam nilai penguasaan kompetensi akademik Matematika?',
    options: {
      A: 'Karena kedisiplinan siswa tidak perlu dibina oleh sekolah dasar maupun orang tua',
      B: 'Karena siswa yang sering melanggar tata tertib otomatis selalu bodoh dalam berhitung',
      C: 'Karena nilai matematika hanya digunakan untuk mendaftar lomba kesenian daerah',
      D: 'Karena orang tua tidak pernah membaca catatan sikap perilaku anak di halaman rapor',
      E: 'Karena mencampurkan perilaku non-akademik ke skor akademik menimbulkan "grade pollution" yang mengaburkan informasi nyata tentang seberapa jauh anak menguasai konsep Matematika (seharusnya sikap dilaporkan secara deskriptif terpisah)',
    },
    correctAnswer: 'E',
    explanation:
      'Prinsip validitas pelaporan menuntut kemurnian makna skor (anti-hodgepodge grading): nilai kompetensi akademik menggambarkan penguasaan belajar, sedangkan karakter dilaporkan terpisah.',
  },
  {
    id: 'SPGK4304-31',
    number: 31,
    module: 'Modul 2: Perencanaan Kisi-Kisi & Konstruksi Tes Objektif HOTS',
    prompt:
      'Guru membuat soal pilihan ganda sejarah kelas V dengan opsi tahun peristiwa: A. 1908, B. 1928, C. 1945, D. 1966, E. 1998. Mengapa penulisan opsi angka atau tahun secara terurut (kronologis naik atau turun) sangat dianjurkan dalam kaidah konstruksi tes?',
    options: {
      A: 'Membantu peserta membaca dan memindai pilihan angka dengan cepat serta mencegah petunjuk pola acak letak kunci yang tidak rapi',
      B: 'Membuat siswa pasti langsung memilih opsi yang berada tepat di urutan tengah huruf C',
      C: 'Menghilangkan kebutuhan siswa mengetahui konteks peristiwa sejarah yang ditanyakan',
      D: 'Mempermudah peserta menebak tahun peristiwa tanpa membaca pokok soalnya',
      E: 'Karena hanya tahun berurutan yang boleh diujikan pada mata pelajaran IPS SD',
    },
    correctAnswer: 'A',
    explanation:
      'Mengurutkan opsi numerik/kronologis (ascending/descending) adalah kaidah baku konstruksi soal objektif demi keterbacaan rapi dan mengurangi beban visual tak relevan.',
  },
  {
    id: 'SPGK4304-32',
    number: 32,
    module: 'Modul 5: Kualitas Instrumen & Analisis Butir Soal (Validitas, Reliabilitas, Taraf Kesukaran, Daya Pembeda)',
    prompt:
      'Apa dampak paling mungkin terhadap distribusi skor dan motivasi kelas apabila sebuah ulangan formatif disusun hampir seluruhnya dari soal dengan indeks kesukaran ekstrem sukar (P = 0,05 – 0,10) yang tidak pernah dilatihkan di kelas?',
    options: {
      A: 'Daya pembeda seluruh soal melonjak maksimal ke angka 1,00 secara otomatis',
      B: 'Terjadi efek lantai (floor effect): skor hampir seluruh siswa menumpuk di nilai amat rendah sehingga gagal membedakan variasi pemahaman siswa dan meruntuhkan kepercayaan diri belajar',
      C: 'Validitas isi ulangan tersebut meningkat karena mampu menguji seluruh siswa tercepat',
      D: 'Seluruh siswa langsung termotivasi belajar mandiri tanpa perlu bimbingan guru lagi',
      E: 'Tidak diperlukan program remedial karena rata-rata kelas tetap dianggap normal',
    },
    correctAnswer: 'B',
    explanation:
      'Butir terlalu sukar memicu floor effect (banyak menebak acak, reliabilitas turun, daya pembeda rendah, dan memicu keputusasaan belajar). Tes seimbang mayoritas berkesukaran sedang (0,30–0,70).',
  },
  {
    id: 'SPGK4304-33',
    number: 33,
    module: 'Modul 4: Asesmen Autentik (Kinerja, Proyek, Portofolio, dan Sikap)',
    prompt:
      'Jika guru ingin menilai ketekunan siswa menyusun laporan pengamatan pertumbuhan kecambah selama 10 hari, instrumen pencatatan perkembangan siswa itu sendiri yang memuat catatan harian proses, kendala, dan refleksinya disebut ...',
    options: {
      A: 'tes objektif menjodohkan dua kolom di hari kesepuluh',
      B: 'angket pilihan ya-tidak tentang kesukaan terhadap sayuran hijau',
      C: 'jurnal belajar (learning log/journal) yang merekam proses berpikir dan pengamatan berkala secara reflektif',
      D: 'ulangan lisan mendadak selama dua menit di depan pintu ruang kelas',
      E: 'soal isian singkat satu kata untuk menuliskan nama bagian biji',
    },
    correctAnswer: 'C',
    explanation:
      'Learning journal/log mendokumentasikan catatan proses, temuan, kesulitan, dan refleksi belajar siswa dari hari ke hari secara autentik.',
  },
  {
    id: 'SPGK4304-34',
    number: 34,
    module: 'Modul 1: Konsep Dasar Pengukuran, Asesmen, dan Evaluasi',
    prompt:
      'Dalam prinsip keadilan asesmen (fairness in assessment), sebuah soal Matematika kelas IV tentang pecahan menggunakan konteks istilah olahraga golf yang sangat asing bagi siswa di sekolah dasar pedesaan sehingga banyak yang bingung memahami konteks soalnya. Masalah validitas yang terjadi adalah ...',
    options: {
      A: 'soal tersebut terlalu mudah sehingga semua siswa langsung menjawab benar',
      B: 'reliabilitas kunci jawaban bergeser akibat urutan opsi tidak diacak',
      C: 'konstruksi soal melanggar aturan penulisan kalimat tanya yang diakhiri tanda tanya',
      D: 'terjadinya varians tidak relevan terhadap konstruk (construct-irrelevant variance) dan bias sosiokultural karena kesulitan kosakata asing menghalangi siswa menunjukkan kemampuan pecahannya yang sesungguhnya',
      E: 'kurangnya jumlah angka pecahan campuran di dalam batang soal cerita',
    },
    correctAnswer: 'D',
    explanation:
      'Konteks yang bias kultural/sosioekonomi atau terlalu asing menciptakan hambatan bahasa tak relevan yang mencemari pengukuran kompetensi matematika murni.',
  },
  {
    id: 'SPGK4304-35',
    number: 35,
    module: 'Modul 3: Pengembangan Tes Uraian & Penskoran Rubrik',
    prompt:
      'Pada asesmen berbasis komputer maupun kertas, guru memberikan dua butir soal uraian dengan bobot maksimal masing-masing 10 poin. Untuk memastikan kesepakatan konsistensi antar-dua orang guru pengoreksi (inter-rater reliability) pada kelas paralel, prosedur terbaik sebelum memeriksa seluruh berkas adalah ...',
    options: {
      A: 'masing-masing guru mengoreksi sesuka hatinya tanpa berdiskusi satu kata pun',
      B: 'satu guru mengoreksi semua jawaban siswa perempuan dan guru lain khusus siswa laki-laki',
      C: 'menghapus soal uraian dan menggantinya menjadi soal benar-salah seluruhnya',
      D: 'mengambil nilai rata-rata dari hasil tebakan skor tanpa membaca kalimat siswa',
      E: 'melakukan kalibrasi bersama pada 5 sampel lembar jawaban siswa menggunakan rubrik yang sama hingga standar pemberian skor kedua guru selaras',
    },
    correctAnswer: 'E',
    explanation:
      'Moderasi/kalibrasi antarpenilai (inter-rater moderation) menyamakan tafsir kriteria rubrik sehingga standar skor konsisten antarkelas paralel.',
  },
  {
    id: 'SPGK4304-36',
    number: 36,
    module: 'Modul 2: Perencanaan Kisi-Kisi & Konstruksi Tes Objektif HOTS',
    prompt:
      'Mengapa pada soal pilihan ganda HOTS tidak disarankan membuat satu butir soal yang bergantung pada jawaban soal nomor sebelumnya (soal berantai, misalnya "Berdasarkan hasil perhitungan nomor 4, berapakah...")?',
    options: {
      A: 'Karena jika siswa keliru menjawab nomor 4 maka otomatis akan salah pula di nomor berikutnya meskipun ia menguasai konsep soal kedua (double jeopardy / saling bergantung)',
      B: 'Karena komputer tidak dapat mencetak dua nomor soal yang menggunakan topik tema yang sama',
      C: 'Karena stimulus bacaan hanya boleh dipakai untuk maksimal satu pertanyaan saja',
      D: 'Karena soal nomor sebelumnya tidak pernah memiliki kunci jawaban yang pasti benar',
      E: 'Karena siswa selalu menjawab nomor genap sebelum membaca nomor ganjil',
    },
    correctAnswer: 'A',
    explanation:
      'Setiap butir soal harus bersifat independen (item independence); satu stimulus boleh menurunkan beberapa soal, namun jawaban satu soal tidak boleh menjadi syarat mutlak menjawab soal lain.',
  },
  {
    id: 'SPGK4304-37',
    number: 37,
    module: 'Modul 5: Kualitas Instrumen & Analisis Butir Soal (Validitas, Reliabilitas, Taraf Kesukaran, Daya Pembeda)',
    prompt:
      'Seorang guru menguji reliabilitas angket minat membaca memakai metode belah dua (split-half), lalu memperoleh korelasi antara belahan ganjil dan belahan genap sebesar r = 0,60. Mengapa angka 0,60 belum langsung menjadi reliabilitas keseluruhan tes dan rumus apa yang digunakan memperbaikinya?',
    options: {
      A: 'Karena belahan ganjil selalu lebih sulit, sehingga harus dikurangi setengahnya menjadi 0,30',
      B: 'Karena 0,60 baru mengukur keajegan setengah jumlah butir tes; digunakan rumus koreksi Spearman-Brown sehingga reliabilitas tes utuh meningkat menjadi (2 × 0,60)/(1 + 0,60) = 0,75',
      C: 'Karena koefisien belah dua harus selalu bernilai negatif sebelum dipakai dalam laporan',
      D: 'Karena korelasi belahan ganjil-genap hanya berlaku pada soal uraian berjumlah satu butir',
      E: 'Karena nilai 0,60 harus langsung dikalikan seratus menjadi enam puluh persen ketuntasan',
    },
    correctAnswer: 'B',
    explanation:
      'Metode split-half membelah tes menjadi dua separuh; formula Spearman-Brown r_tt = 2r_hh / (1 + r_hh) mengestimasi reliabilitas untuk panjang tes penuh.',
  },
  {
    id: 'SPGK4304-38',
    number: 38,
    module: 'Modul 6: Pengolahan Nilai, Pelaporan & Program Remedial-Pengayaan',
    prompt:
      'Di dalam kelas IV terdapat beberapa siswa yang tidak memenuhi KKM/KKTP setelah ulangan sumatif, sehingga guru mengadakan pembelajaran dan tes remedial. Bagaimana kebijakan pengolahan nilai akhir remedial yang paling adil secara pedagogis?',
    options: {
      A: 'Memberikan nilai maksimal seratus kepada peserta remedial tanpa melihat skor teman yang lulus sejak awal',
      B: 'Tetap memasukkan hanya nilai gagal awal meskipun siswa sudah berhasil menguasai materi setelah remedial',
      C: 'Menggunakan nilai hasil remedial yang mencapai batas ketuntasan (atau rata-rata berbobot/batas maksimal KKTP sesuai kebijakan transparan sekolah) agar menghargai kemajuan belajar sekaligus adil bagi siswa yang tuntas pertama kali',
      D: 'Menurunkan nilai siswa yang sudah lulus awal agar sama dengan peserta remedial',
      E: 'Melarang siswa mengikuti remedial lebih dari satu kali sepanjang jenjang sekolah dasar',
    },
    correctAnswer: 'C',
    explanation:
      'Kebijakan nilai remedial yang baik memberi pengakuan tuntas atas penguasaan konsep baru siswa dengan tetap menjaga asas keadilan terhadap siswa yang langsung tuntas murni.',
  },
  {
    id: 'SPGK4304-39',
    number: 39,
    module: 'Modul 4: Asesmen Autentik (Kinerja, Proyek, Portofolio, dan Sikap)',
    prompt:
      'Manakah contoh asesmen autentik paling tepat untuk mengukur kemampuan literasi membaca kritis dan menyusun argumen siswa kelas VI di akhir tema keberagaman budaya?',
    options: {
      A: 'Mengisi 40 butir teka-teki silang nama pakaian adat setiap provinsi',
      B: 'Membaca nyaring satu paragraf berita tanpa memahami pokok pikirannya',
      C: 'Menghafal daftar 38 nama ibu kota provinsi secara berurutan di depan kelas',
      D: 'Menelaah dua artikel berbeda sudut pandang tentang pelestarian seni tradisi lokal, membandingkan buktinya, lalu menulis opini singkat disertai ajakan konkret bagi teman sebaya',
      E: 'Mewarnai gambar peta Indonesia menggunakan krayon pada kertas ukuran besar',
    },
    correctAnswer: 'D',
    explanation:
      'Tugas menganalisis dua teks sumber otentik dan menyusun argumen persuasif merupakan performa nyata literasi kritis tingkat tinggi.',
  },
  {
    id: 'SPGK4304-40',
    number: 40,
    module: 'Modul 1: Konsep Dasar Pengukuran, Asesmen, dan Evaluasi',
    prompt:
      'Dalam mengevaluasi kualitas pembelajaran selama satu semester menggunakan model CIPP Stufflebeam (Context, Input, Process, Product), apabila sekolah mengkaji apakah jumlah alat peraga IPA, kualifikasi pelatihan guru, dan alokasi dana BOS sudah memadai sebelum pembelajaran berlangsung, aspek yang dievaluasi adalah ...',
    options: {
      A: 'Product Evaluation karena mengukur skor rata-rata ujian akhir siswa kelas VI',
      B: 'Process Evaluation karena mengamati ketepatan transisi diskusi saat pelajaran berlangsung',
      C: 'Context Evaluation semata-mata karena hanya menganalisis letak geografis bangunan sekolah',
      D: 'Impact Evaluation karena mengukur kepuasan alumni sepuluh tahun setelah lulus SD',
      E: 'Input Evaluation karena menilai kesiapan sumber daya, strategi, sarana, dan rencana operasional pendukung pelaksanaan program',
    },
    correctAnswer: 'E',
    explanation:
      'Model CIPP menilai Context (kebutuhan/tujuan), Input (sumber daya/strategi/desain), Process (implementasi nyata), dan Product (hasil/dampak capaian).',
  },
  {
    id: 'SPGK4304-41',
    number: 41,
    module: 'Modul 2: Perencanaan Kisi-Kisi & Konstruksi Tes Objektif HOTS',
    prompt:
      'Perhatikan perbedaan level kognitif Taksonomi Bloom Revisi (Anderson & Krathwohl) pada soal IPAS tentang gaya gesek. Manakah rumusan indikator soal berikut yang benar-benar berada pada tingkat C5 (Mengevaluasi)?',
    options: {
      A: 'Disajikan dua rancangan desain tapak sepatu olahraga dengan data bahan dan pola alur berbeda, peserta didik dapat menilai desain mana yang paling aman untuk lapangan basah beserta argumentasi fisisnya',
      B: 'Peserta didik dapat menyebutkan pengertian gaya gesek statis dan kinetis dengan benar',
      C: 'Peserta didik dapat memberikan tiga contoh gaya gesek yang menguntungkan dalam kehidupan',
      D: 'Peserta didik dapat menghitung besar gaya gesek apabila koefisien gesek dan gaya normal diketahui',
      E: 'Peserta didik dapat mengidentifikasi bagian sepatu yang bersentuhan dengan lantai lapangan',
    },
    correctAnswer: 'A',
    explanation:
      'C5 (Evaluate) menuntut pengambilan keputusan atau penilaian mutu berdasarkan kriteria dan bukti ilmiah, bukan sekadar menyebutkan (C1), mencontohkan (C2), atau menghitung rutin (C3).',
  },
  {
    id: 'SPGK4304-42',
    number: 42,
    module: 'Modul 5: Kualitas Instrumen & Analisis Butir Soal (Validitas, Reliabilitas, Taraf Kesukaran, Daya Pembeda)',
    prompt:
      'Untuk menguji "validitas prediksi (predictive validity)" suatu tes seleksi masuk kelas khusus atau instrumen kesiapan membaca awal kelas I SD, prosedur pembuktian empiris yang paling tepat adalah ...',
    options: {
      A: 'meminta dua orang guru membaca sepintas naskah soal selama lima menit tanpa uji coba',
      B: 'mengkorelasikan skor tes kesiapan awal di bulan Juli dengan pencapaian nyata kemampuan membaca siswa enam bulan atau satu tahun kemudian',
      C: 'mengujikan tes yang sama dua kali berturut-turut dalam selang waktu satu jam saja',
      D: 'menghitung persentase peserta yang menjawab benar tiap nomor butir soal pilihan ganda',
      E: 'membandingkan warna kertas lembar soal dengan warna buku raport akhir tahun',
    },
    correctAnswer: 'B',
    explanation:
      'Validitas prediktif dibuktikan dengan menguji seberapa kuat skor instrumen saat ini berkorelasi dengan kriteria performa di masa mendatang.',
  },
  {
    id: 'SPGK4304-43',
    number: 43,
    module: 'Modul 4: Asesmen Autentik (Kinerja, Proyek, Portofolio, dan Sikap)',
    prompt:
      'Pada penilaian unjuk kerja pidato Bahasa Indonesia siswa kelas VI, guru ingin mengurangi kelelahan pengamatan dengan memakai Skala Penilaian (Rating Scale 1–4) berbanding hanya Daftar Cek (Check List Ya/Tidak). Keunggulan utama Rating Scale adalah ...',
    options: {
      A: 'hanya memerlukan waktu satu detik karena tidak perlu mendengarkan pidato siswa sampai selesai',
      B: 'menghapus seluruh aspek intonasi, artikulasi, dan isi pidato ke dalam satu huruf tunggal',
      C: 'mampu merekam tingkatan gradasi kualitas kinerja siswa (misal Kurang–Cukup–Baik–Sangat Baik dengan indikator jelas) sehingga lebih informatif daripada sekadar muncul atau tidak muncul',
      D: 'memastikan tidak ada satu pun siswa yang mendapat skor di bawah tiga',
      E: 'tidak memerlukan penjelasan kriteria apa pun karena angka 1 sampai 4 sudah jelas sendiri',
    },
    correctAnswer: 'C',
    explanation:
      'Checklist hanya mendata keberadaan perilaku (ada/tidak), sedangkan rating scale (khususnya yang disertai deskriptor rubrik) membedakan derajat kualitas performa.',
  },
  {
    id: 'SPGK4304-44',
    number: 44,
    module: 'Modul 6: Pengolahan Nilai, Pelaporan & Program Remedial-Pengayaan',
    prompt:
      'Dalam asesmen diagnostik non-kognitif awal tahun ajaran pada jenjang SD, informasi apa saja yang paling relevan digali guru menggunakan angket sederhana bergambar atau wawancara santai?',
    options: {
      A: 'Skor hafalan rumus luas seluruh bangun ruang sisi lengkung tingkat sekolah menengah',
      B: 'Jumlah kekayaan dan rincian saldo rekening tabungan pribadi kedua orang tua siswa',
      C: 'Peringkat nilai ulangan harian kakak kelas VI pada tahun pelajaran lima tahun lalu',
      D: 'Kesejahteraan psikologis dan perasaan siswa di sekolah, kebiasaan belajar di rumah, dukungan keluarga, serta minat dan gaya belajar yang disukai siswa',
      E: 'Daftar kesalahan tata bahasa Inggris dalam karya tulis ilmiah perguruan tinggi',
    },
    correctAnswer: 'D',
    explanation:
      'Asesmen diagnostik non-kognitif memetakan kondisi emosi-sosial, lingkungan belajar rumah, minat, dan profil gaya belajar siswa guna membangun iklim kelas suportif.',
  },
  {
    id: 'SPGK4304-45',
    number: 45,
    module: 'Modul 3: Pengembangan Tes Uraian & Penskoran Rubrik',
    prompt:
      'Mengapa dalam menyusun soal tes asesmen di kelas V SD—baik pilihan ganda maupun uraian—guru tidak boleh menulis dua butir soal yang menanyakan konsep persis sama hanya dibolak-balik kalimatnya ("soal kembar")?',
    options: {
      A: 'Karena jumlah kertas soal menjadi sedikit lebih tebal dua halaman',
      B: 'Karena siswa akan terlalu cepat menyelesaikan ujian sebelum bel berbunyi',
      C: 'Karena soal kembar hanya boleh diletakkan pada halaman pertama dan halaman terakhir',
      D: 'Karena soal uraian dan pilihan ganda wajib menggunakan warna tinta cetak yang berbeda',
      E: 'Karena hal itu mendistorsi bobot keterwakilan materi kisi-kisi (membuat konsep itu bernilai ganda) dan menurunkan efisiensi pengambilan sampel domain kemampuan siswa',
    },
    correctAnswer: 'E',
    explanation:
      'Redundansi butir soal mempersempit cakupan representasi domain kompetensi dan menggembungkan skor pada satu subtopik sempit.',
  },
  {
    id: 'SPGK4304-46',
    number: 46,
    module: 'Modul 1: Konsep Dasar Pengukuran, Asesmen, dan Evaluasi',
    prompt:
      'Perhatikan skenario berikut: Seorang siswa mampu mengerjakan lancar seluruh soal latihan tentang konsep keliling dan luas persegi panjang ketika soalnya berbentuk angka rutin di kelas, tetapi gagal ketika diminta merancang ukuran taman sekolah pada tugas kinerja nyata. Kesimpulan evaluasi asesmen paling tepat adalah ...',
    options: {
      A: 'siswa baru menguasai pengetahuan prosedural algoritmik namun belum mencapai transfer pemahaman bermakna pada konteks autentik sehingga dibutuhkan variasi asesmen kinerja dan HOTS',
      B: 'tugas kinerja nyata tersebut tidak sah digunakan dalam evaluasi matematika sekolah dasar',
      C: 'siswa tersebut mengalami gangguan penglihatan berat dan perlu berhenti sekolah',
      D: 'soal angka rutin sudah cukup membuktikan penguasaan kompetensi tingkat tinggi siswa',
      E: 'seluruh materi keliling dan luas persegi panjang harus dihapus dari kurikulum kelas IV',
    },
    correctAnswer: 'A',
    explanation:
      'Kesenjangan antara tes rutin dan tugas autentik menyingkap rapuhnya pemahaman konseptual-transferabel, yang hanya terdeteksi jika guru menggunakan ragam instrumen asesmen.',
  },
  {
    id: 'SPGK4304-47',
    number: 47,
    module: 'Modul 5: Kualitas Instrumen & Analisis Butir Soal (Validitas, Reliabilitas, Taraf Kesukaran, Daya Pembeda)',
    prompt:
      'Pada sistem penskoran tes objektif pilihan ganda berpenalti (misal benar +1, salah −1/4 untuk 5 opsi), tujuan utama penerapan denda pengurangan poin bagi jawaban salah adalah ...',
    options: {
      A: 'memastikan rata-rata seluruh kelas selalu berada di bawah angka lima puluh',
      B: 'mengurangi pengaruh tebakan acak murni (guessing) peserta agar skor akhir lebih murni mencerminkan penguasaan materi sesungguhnya',
      C: 'menghukum siswa yang datang terlambat lima menit saat hari pertama ujian',
      D: 'mempermudah guru memeriksa lembar jawaban karena seluruh soal kosong bernilai negatif',
      E: 'memaksa siswa mengisi penuh seluruh lembar jawaban meskipun tidak tahu sama sekali',
    },
    correctAnswer: 'B',
    explanation:
      'Correction for guessing (S = R − W/(k−1)) bertujuan menetralkan ekspektasi keuntungan statistik dari tebakan acak buta pada pilihan ganda.',
  },
  {
    id: 'SPGK4304-48',
    number: 48,
    module: 'Modul 4: Asesmen Autentik (Kinerja, Proyek, Portofolio, dan Sikap)',
    prompt:
      'Saat melibatkan siswa dalam "Penilaian Antarteman (Peer Assessment)" untuk presentasi kelompok, guru mendapati siswa cenderung memberi nilai 100 semua kepada teman segenknya. Langkah perbaikan desain yang paling efektif agar penilaian antarteman bernilai edukatif adalah ...',
    options: {
      A: 'menjadikan nilai tebakan teman sebagai 100% penentu kelulusan rapor akhir semester',
      B: 'menghapus seluruh bentuk kerja kelompok agar siswa tidak saling berteman dekat',
      C: 'melatih siswa menilai berdasarkan indikator rubrik konkret, meminta bukti alasan tertulis ("dua kekuatan dan satu saran perbaikan"), serta menjadikannya umpan balik formatif bukan skor angka rapor tunggal',
      D: 'mengurangi nilai seluruh siswa yang memberi skor tinggi kepada temannya secara sepihak',
      E: 'mewajibkan setiap kelompok menilai musuh bebuyutannya di dalam kelas',
    },
    correctAnswer: 'C',
    explanation:
      'Peer assessment di SD efektif apabila terstruktur dengan rubrik sederhana, fokus pada umpan balik deskriptif berbasis bukti, dan bukan sebagai penentu tunggal nilai akhir.',
  },
  {
    id: 'SPGK4304-49',
    number: 49,
    module: 'Modul 2: Perencanaan Kisi-Kisi & Konstruksi Tes Objektif HOTS',
    prompt:
      'Mengapa dalam menyusun soal asesmen berbasis kompetensi (seperti model AKM Literasi dan Numerasi), variasi bentuk soal—pilihan ganda tunggal, pilihan ganda kompleks (lebih dari satu jawaban benar), menjodohkan, isian singkat, dan uraian—lebih unggul daripada hanya satu bentuk soal tunggal?',
    options: {
      A: 'Sekadar membuat tampilan lembar soal tampak ramai dan sulit difotokopi siswa',
      B: 'Karena setiap bentuk soal memakan waktu pengerjaan yang persis sama dua menit',
      C: 'Agar guru dapat mengabaikan penyusunan kisi-kisi pembelajaran sebelum membuat soal',
      D: 'Karena ragam format soal memungkinkan pengukuran spektrum proses kognitif lebih kaya, menekan peluang tebakan acak (pada PG kompleks), dan menyesuaikan jenis kompetensi yang diukur',
      E: 'Karena bentuk soal uraian tidak memerlukan pedoman penskoran apabila digabung dengan PG',
    },
    correctAnswer: 'D',
    explanation:
      'Kombinasi format butir menyelaraskan instrumen dengan karakteristik target kompetensi sekaligus meningkatkan reliabilitas dan mengurangi tebakan untung-untungan.',
  },
  {
    id: 'SPGK4304-50',
    number: 50,
    module: 'Modul 6: Pengolahan Nilai, Pelaporan & Program Remedial-Pengayaan',
    prompt:
      'Dalam perspektif etika asesmen pendidikan, seorang guru menerima informasi hasil tes diagnostik psikologis rahasia milik siswa dan menghadapi tekanan wali murid kelas lain yang penasaran menanyakannya. Tindakan etis paling tepat adalah ...',
    options: {
      A: 'membagikan salinan laporan hasil tes tersebut ke grup pesan wali murid agar terbuka',
      B: 'memajang daftar skor asesmen diagnostik seluruh siswa di papan mading luar kelas',
      C: 'menceritakan kelemahan siswa tersebut dalam rapat komite sebagai bahan contoh candaan',
      D: 'mengirimkan nilai seluruh siswa sekelas kepada salah satu orang tua untuk dibandingkan',
      E: 'menjaga kerahasiaan data pribadi dan hasil asesmen siswa, hanya membagikannya kepada pihak yang berwenang dan orang tua siswa bersangkutan secara bermartabat demi kepentingan terbaik anak',
    },
    correctAnswer: 'E',
    explanation:
      'Etika profesi asesmen mewajibkan kerahasiaan data hasil pengukuran psikologis/akademik individu serta penggunaannya semata untuk membantu perkembangan peserta didik.',
  },
];
