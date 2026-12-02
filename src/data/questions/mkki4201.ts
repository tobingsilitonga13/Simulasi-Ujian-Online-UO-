import { Question } from '../../types/exam';

export const MKKI4201_QUESTIONS: Question[] = [
  {
    id: 'MKKI4201-01',
    number: 1,
    module: 'Modul 1: Konsep Dasar Statistika & Skala Pengukuran',
    prompt:
      'Seorang peneliti pendidikan mengumpulkan data tingkat kepuasan guru terhadap pelatihan kurikulum dengan kategori: Sangat Tidak Puas (1), Tidak Puas (2), Puas (3), dan Sangat Puas (4). Lalu ia langsung menghitung nilai rata-rata aritmetika dan mengklaim selisih antara skor 1 ke 2 sama persis dengan 3 ke 4. Kekeliruan metodologis tersebut terjadi karena data kepuasan termasuk skala ...',
    options: {
      A: 'ordinal yang hanya menunjukkan urutan peringkat bukan jarak interval numerik yang pasti sama',
      B: 'rasio yang memiliki nilai nol mutlak dan dapat dikalikan dua kali lipat',
      C: 'nominal yang hanya membedakan kategori tanpa memiliki urutan tingkat sedikit pun',
      D: 'interval kontinu yang diukur menggunakan alat laboratorium standar internasional',
      E: 'populasi penuh yang tidak pernah boleh diringkas menggunakan statistika deskriptif',
    },
    correctAnswer: 'A',
    explanation:
      'Skala ordinal memiliki urutan/peringkat, tetapi jarak antar-angka kode (1 ke 2 vs 3 ke 4) tidak dijamin sama persis secara kuantitatif.',
  },
  {
    id: 'MKKI4201-02',
    number: 2,
    module: 'Modul 1: Konsep Dasar Statistika & Skala Pengukuran',
    prompt:
      'Dalam laporan penelitian sekolah dasar tertulis: "Berdasarkan sampel acak 80 siswa dari 1.200 siswa kelas V di kecamatan X, diketahui rata-rata skor literasi sebesar 76,5 dan diperkirakan rata-rata seluruh siswa kecamatan berada di antara 73,8 hingga 79,2 pada tingkat kepercayaan 95%." Pernyataan perkiraan rentang nilai seluruh kecamatan tersebut termasuk kajian ...',
    options: {
      A: 'statistika deskriptif murni karena hanya menampilkan satu angka rata-rata sampel',
      B: 'statistika inferensial karena melakukan generalisasi atau pendugaan parameter populasi berdasarkan data sampel',
      C: 'pengumpulan data sensus karena meneliti seluruh seribu dua ratus siswa satu per satu',
      D: 'kesalahan pengukuran skala nominal yang tidak sah secara statistik',
      E: 'penyajian grafik histogram tanpa melibatkan perhitungan peluang sama sekali',
    },
    correctAnswer: 'B',
    explanation:
      'Statistika inferensial menggunakan informasi dari sampel acak untuk menduga parameter atau menguji hipotesis tentang populasi yang lebih luas.',
  },
  {
    id: 'MKKI4201-03',
    number: 3,
    module: 'Modul 1: Konsep Dasar Statistika & Skala Pengukuran',
    prompt:
      'Perhatikan empat variabel penelitian di SD berikut: (1) Jenis kelamin siswa, (2) Suhu ruangan kelas dalam °C, (3) Peringkat juara kelas, dan (4) Tinggi badan siswa dalam cm. Variabel manakah yang memiliki skala rasio sehingga bermakna bila dikatakan bernilai "dua kali lipat"?',
    options: {
      A: 'Jenis kelamin siswa karena hanya terdiri atas dua kategori terpisah',
      B: 'Suhu ruangan dalam °C karena 40°C tepat dua kali lebih panas daripada 20°C',
      C: 'Tinggi badan siswa dalam cm karena memiliki titik nol mutlak (0 cm berarti tidak ada panjang sama sekali)',
      D: 'Peringkat juara kelas karena juara 1 nilainya dua kali juara 2',
      E: 'Semua keempat variabel tersebut sama-sama memiliki titik nol mutlak',
    },
    correctAnswer: 'C',
    explanation:
      'Skala rasio memiliki nol mutlak (true zero), berbeda dengan skala suhu Celcius (interval) yang titik 0°C-nya bersifat arbitrer.',
  },
  {
    id: 'MKKI4201-04',
    number: 4,
    module: 'Modul 1: Konsep Dasar Statistika & Skala Pengukuran',
    prompt:
      'Sebuah sekolah ingin menyimpulkan rata-rata jam belajar di rumah siswa kelas VI dengan mewawancarai 25 siswa anggota klub olimpiade matematika saja lalu menggeneralisasikannya untuk seluruh 300 siswa kelas VI. Masalah statistika utama dalam simpulan tersebut adalah ...',
    options: {
      A: 'ukuran sampel 25 siswa tidak boleh dihitung rata-rata aritmetikanya',
      B: 'data jam belajar dalam satuan jam bukan termasuk data kuantitatif kontinu',
      C: 'populasi sekolah dasar harus berjumlah minimal sepuluh ribu siswa agar sah diteliti',
      D: 'terjadinya bias seleksi sampel (sample selection bias) karena anggota klub olimpiade tidak representatif mewakili keragaman populasi kelas VI',
      E: 'metode wawancara lisan selalu menghasilkan nilai rata-rata yang lebih kecil dari angket tulis',
    },
    correctAnswer: 'D',
    explanation:
      'Generalisasi inferensial hanya sah bila sampel diambil secara representatif (misal acak/proporsional), bukan kelompok khusus yang bias.',
  },
  {
    id: 'MKKI4201-05',
    number: 5,
    module: 'Modul 1: Konsep Dasar Statistika & Skala Pengukuran',
    prompt:
      'Dalam membedakan data diskret dan data kontinu pada pencatatan administrasi sekolah dasar, pasangan contoh data kontinu yang paling akurat adalah ...',
    options: {
      A: 'banyaknya meja di dalam kelas dan jumlah saudara kandung setiap siswa',
      B: 'jumlah buku di perpustakaan dan banyaknya gol pertandingan sepak bola antarkelas',
      C: 'kode nomor induk siswa dan nomor urut absensi harian kelas IV',
      D: 'banyaknya guru yang hadir rapat dan jumlah ruang kelas berlantai dua',
      E: 'waktu tempuh lari 100 meter (detik) dan massa badan siswa (kg) hasil pengukuran yang dapat bernilai pecahan desimal',
    },
    correctAnswer: 'E',
    explanation:
      'Data diskret diperoleh dari pencacahan bilangan bulat (jumlah siswa/meja), sedangkan data kontinu diperoleh dari pengukuran yang dapat mengambil nilai pada rentang riil.',
  },
  {
    id: 'MKKI4201-06',
    number: 6,
    module: 'Modul 2: Penyajian Data (Tabel, Distribusi Frekuensi & Grafik)',
    prompt:
      'Guru ingin menyusun tabel distribusi frekuensi berkelompok dari 60 nilai ujian Matematika yang memiliki nilai minimum 42 dan nilai maksimum 96. Menggunakan aturan Sturges (k ≈ 1 + 3,3 log n, dengan log 60 ≈ 1,78), banyaknya kelas interval dan panjang kelas yang paling rapi adalah ...',
    options: {
      A: '7 kelas interval (dibulatkan dari ~6,87) dengan panjang kelas 8 sehingga rentang 56 mencukupi dari 42 hingga 97',
      B: '2 kelas interval saja dengan panjang kelas 30 agar tabel mudah dilihat',
      C: '20 kelas interval dengan panjang kelas 2 agar setiap nilai terpisah sendiri',
      D: '5 kelas interval dengan panjang kelas 6 sehingga nilai di atas 72 tidak masuk tabel',
      E: '10 kelas interval dengan panjang kelas 3 yang hanya memuat rentang 30 poin',
    },
    correctAnswer: 'A',
    explanation:
      'Jangkauan R = 96 − 42 = 54. Jumlah kelas k = 1 + 3,3(1,78) ≈ 6,87 → 7 kelas. Panjang kelas i ≥ 54/7 = 7,7 → 8 (7 × 8 = 56 > 54).',
  },
  {
    id: 'MKKI4201-07',
    number: 7,
    module: 'Modul 2: Penyajian Data (Tabel, Distribusi Frekuensi & Grafik)',
    prompt:
      'Seorang kepala sekolah ingin menampilkan tren perkembangan rata-rata nilai literasi sekolahnya dari tahun 2020 hingga 2025 pada rapat komite. Untuk menonjolkan perubahan antartahun secara jujur tanpa memanipulasi persepsi pembaca, kaidah visual grafik garis yang tepat adalah ...',
    options: {
      A: 'memotong sumbu vertikal Y mulai dari angka 74 sampai 76 agar kenaikan 1 poin tampak melonjak ekstrem seperti sepuluh kali lipat',
      B: 'menggunakan skala sumbu Y yang proporsional (atau memberi penanda jelas jika terpotong) disertai label angka, judul, dan sumber data yang lengkap',
      C: 'menggunakan diagram lingkaran 3D miring untuk membandingkan tren waktu tahunan',
      D: 'menghapus seluruh label angka pada sumbu mendatar agar grafik terlihat artistik',
      E: 'mengacak urutan tahun dari 2023, 2020, 2025 di sumbu mendatar berdasarkan nilai tertinggi',
    },
    correctAnswer: 'B',
    explanation:
      'Memotong sumbu Y secara terselubung atau menggunakan efek 3D miring adalah praktik grafik menyesatkan (misleading graph); grafik tren waktu tepat memakai diagram garis berlabel jujur.',
  },
  {
    id: 'MKKI4201-08',
    number: 8,
    module: 'Modul 2: Penyajian Data (Tabel, Distribusi Frekuensi & Grafik)',
    prompt:
      'Perhatikan perbedaan fungsi visual antara diagram batang (bar chart) dan histogram. Kesalahan penyajian sering terjadi saat mahasiswa menggambarkan histogram dengan batang yang terpisah jauh untuk data interval nilai ujian kontinu. Mengapa batang pada histogram harus digambar saling berhimpit?',
    options: {
      A: 'Agar menghemat ruang kertas grafik di halaman laporan penelitian',
      B: 'Karena seluruh kelas interval pada histogram selalu memiliki tinggi frekuensi yang identik',
      C: 'Karena sumbu mendatar histogram merepresentasikan batas kelas nyata (tepi bawah–tepi atas) dari skala data kontinu yang berkesinambungan tanpa celah',
      D: 'Karena diagram batang tidak boleh digunakan untuk menyajikan data frekuensi sama sekali',
      E: 'Karena histogram hanya dapat dibuat menggunakan perangkat lunak pengolah kata',
    },
    correctAnswer: 'C',
    explanation:
      'Diagram batang untuk data kategorik/diskret berjeda, sedangkan histogram menampilkan distribusi data numerik kontinu sehingga batas antarkelas saling bersambung rapat.',
  },
  {
    id: 'MKKI4201-09',
    number: 9,
    module: 'Modul 2: Penyajian Data (Tabel, Distribusi Frekuensi & Grafik)',
    prompt:
      'Dari grafik ogive positif (frekuensi kumulatif "kurang dari") nilai ulangan 100 siswa, terlihat titik pada tepi atas kelas 74,5 sejajar dengan frekuensi kumulatif 68. Interpretasi langsung yang tepat dari titik tersebut adalah ...',
    options: {
      A: 'sebanyak 68 siswa mendapatkan nilai tepat sama dengan 74,5',
      B: 'rata-rata seluruh 100 siswa di kelas tersebut pasti bernilai 68',
      C: 'sebanyak 68% siswa tidak lulus karena nilainya di atas 75',
      D: 'sebanyak 68 siswa memperoleh nilai kurang dari 74,5 (dan 32 siswa lainnya bernilai lebih dari 74,5)',
      E: 'nilai modus seluruh distribusi data terletak pada angka 68',
    },
    correctAnswer: 'D',
    explanation:
      'Ogive positif memplot tepi atas kelas terhadap frekuensi kumulatif kurang dari (≤ atau < tepi atas), sehingga 68 siswa bernilai di bawah 74,5.',
  },
  {
    id: 'MKKI4201-10',
    number: 10,
    module: 'Modul 2: Penyajian Data (Tabel, Distribusi Frekuensi & Grafik)',
    prompt:
      'Manakah pasangan jenis data dan bentuk diagram berikut yang paling tidak tepat secara penyajian statistika?',
    options: {
      A: 'Persentase pilihan ekstrakurikuler (total 100%) disajikan dengan diagram lingkaran',
      B: 'Perkembangan suhu udara per jam dari pagi ke malam disajikan dengan diagram garis',
      C: 'Perbandingan jumlah siswa laki-laki dan perempuan di enam kelas disajikan dengan diagram batang ganda',
      D: 'Sebaran hubungan tinggi badan dan berat badan siswa disajikan dengan diagram pencar (scatter plot)',
      E: 'Data nama-nama warna favorit siswa disajikan dengan ogive frekuensi kumulatif positif',
    },
    correctAnswer: 'E',
    explanation:
      'Nama warna favorit adalah data nominal (tak berurutan), sehingga tidak bermakna dihitung frekuensi kumulatif "kurang dari" pada ogive.',
  },
  {
    id: 'MKKI4201-11',
    number: 11,
    module: 'Modul 3: Ukuran Pemusatan (Mean, Median, Modus)',
    prompt:
      'Penghasilan bulanan 9 orang alumni sebuah program pelatihan berkisar antara Rp3 juta hingga Rp5 juta, sedangkan 1 alumni ke-10 menjadi pengusaha sukses berpenghasilan Rp95 juta per bulan. Ukuran pemusatan manakah yang paling jujur menggambarkan kondisi ekonomi tipikal para alumni tersebut dan mengapa?',
    options: {
      A: 'Median (atau modus) karena tidak terpengaruh oleh pencilan ekstrem Rp95 juta, sedangkan rata-rata (mean) akan tertarik naik sangat tinggi secara semu menjadi di atas Rp12 juta',
      B: 'Mean aritmetika karena selalu kebal terhadap angka pencilan ekstrem berapa pun besarnya',
      C: 'Jangkauan (range) karena merupakan satu-satunya ukuran pusat yang mencerminkan seluruh data',
      D: 'Rata-rata harmonis karena menganggap semua penghasilan alumni pasti sama rata',
      E: 'Simpangan baku karena nilainya langsung menunjukkan penghasilan alumni ke-10',
    },
    correctAnswer: 'A',
    explanation:
      'Mean sangat sensitif terhadap outlier (nilai ekstrem), sedangkan median bersifat resisten (robust) sehingga lebih representatif untuk distribusi miring (skewed).',
  },
  {
    id: 'MKKI4201-12',
    number: 12,
    module: 'Modul 3: Ukuran Pemusatan (Mean, Median, Modus)',
    prompt:
      'Rata-rata nilai ulangan IPA 28 siswa di kelas V adalah 75. Setelah 2 orang siswa mengikuti ulangan susulan dan nilainya digabungkan, rata-rata seluruh 30 siswa meningkat menjadi 76. Rata-rata nilai kedua siswa yang mengikuti ulangan susulan tersebut adalah ...',
    options: {
      A: '77 karena rata-rata kelas hanya bertambah satu poin saja',
      B: '90 karena jumlah total nilai bertambah dari 2.100 menjadi 2.280 (selisih 180 untuk 2 siswa)',
      C: '85 karena dianggap kedua siswa mendapat nilai KKM delapan puluh lima',
      D: '75,5 karena berada tepat di tengah nilai rata-rata lama dan baru',
      E: '180 karena selisih total nilai tidak dibagi dua siswa',
    },
    correctAnswer: 'B',
    explanation:
      'Total awal = 28 × 75 = 2.100. Total akhir = 30 × 76 = 2.280. Jumlah nilai 2 siswa susulan = 2.280 − 2.100 = 180 → rata-ratanya = 180 ÷ 2 = 90.',
  },
  {
    id: 'MKKI4201-13',
    number: 13,
    module: 'Modul 3: Ukuran Pemusatan (Mean, Median, Modus)',
    prompt:
      'Sebuah distribusi nilai ujian berbentuk miring ke kanan (positively skewed / ekor panjang di nilai tinggi). Hubungan posisi yang lazim terjadi antara Mean, Median, dan Modus pada kurva miring positif tersebut adalah ...',
    options: {
      A: 'Mean < Median < Modus karena nilai rendah menarik mean ke kiri',
      B: 'Mean = Median = Modus tepat di puncak tengah kurva simetris',
      C: 'Modus < Median < Mean karena beberapa nilai tinggi di ekor kanan menarik rata-rata lebih besar dari median',
      D: 'Median < Modus < Mean karena puncak frekuensi selalu berada di tengah rentang',
      E: 'Mean < Modus < Median tanpa pengaruh dari pencilan kanan',
    },
    correctAnswer: 'C',
    explanation:
      'Pada kemencengan positif (ekor kanan panjang), modus di puncak kiri, median di tengah, dan mean tertarik paling jauh ke arah ekor kanan (Modus < Median < Mean).',
  },
  {
    id: 'MKKI4201-14',
    number: 14,
    module: 'Modul 3: Ukuran Pemusatan (Mean, Median, Modus)',
    prompt:
      'Dalam mengolah data ukuran sepatu terlaris di koperasi sekolah (nomor 34, 35, 36, 37, 38) guna menentukan stok pengadaan sepatu paling banyak bulan depan, ukuran pemusatan yang paling fungsional dipakai pengelola koperasi adalah ...',
    options: {
      A: 'rata-rata aritmetika ukuran sepatu karena menghasilkan angka desimal seperti 35,84',
      B: 'nilai tengah antara ukuran sepatu terkecil dan terbesar (midrange)',
      C: 'simpangan kuartil karena mengukur sebaran setengah data tengah',
      D: 'modus karena menunjukkan ukuran sepatu yang paling sering dibeli siswa secara nyata',
      E: 'variansi sampel karena satuannya berupa kuadrat ukuran sepatu',
    },
    correctAnswer: 'D',
    explanation:
      'Untuk keputusan stok barang berukuran diskret/kategorik, modus langsung menunjukkan kategori dengan frekuensi permintaan tertinggi.',
  },
  {
    id: 'MKKI4201-15',
    number: 15,
    module: 'Modul 3: Ukuran Pemusatan (Mean, Median, Modus)',
    prompt:
      'Untuk menafsirkan posisi nilai seorang siswa bernama Rani (nilai 82) dibandingkan 120 peserta tes lainnya, catatan rapor menyebutkan skor Rani berada pada Persentil ke-75 (P75 = 82) atau Kuartil 3. Arti statistik paling akurat dari informasi tersebut adalah ...',
    options: {
      A: 'Rani menjawab benar tepat 75% dari seluruh butir soal ujian',
      B: 'sebanyak 75% peserta tes mendapatkan nilai lebih tinggi dari 82',
      C: 'selisih antara nilai tertinggi dan nilai Rani adalah sebesar 25 poin',
      D: 'nilai rata-rata seluruh 120 peserta tes adalah 75',
      E: 'sekitar 75% peserta tes memperoleh nilai lebih kecil atau sama dengan 82, dan hanya sekitar 25% yang memperoleh nilai lebih tinggi dari Rani',
    },
    correctAnswer: 'E',
    explanation:
      'Persentil ke-p (Pp) merupakan titik nilai yang membagi distribusi data terurut sehingga p% pengamatan berada di bawah atau sama dengan nilai tersebut.',
  },
  {
    id: 'MKKI4201-16',
    number: 16,
    module: 'Modul 4: Ukuran Penyebaran Data (Variansi, Simpangan Baku, Jangkauan)',
    prompt:
      'Dua kelas paralel (Kelas A dan Kelas B) mengikuti ujian yang sama dan menghasilkan rata-rata nilai persis sama yaitu 75. Namun, simpangan baku (standar deviasi) Kelas A adalah 4,2 sedangkan Kelas B adalah 14,8. Simpangan yang jauh lebih besar di Kelas B mengindikasikan ...',
    options: {
      A: 'kemampuan siswa di Kelas B jauh lebih beragam (heterogen)—ada yang sangat tinggi dan ada yang sangat rendah—dibandingkan Kelas A yang relatif merata di sekitar rata-rata',
      B: 'seluruh siswa di Kelas B pasti memiliki nilai lebih tinggi daripada siswa Kelas A',
      C: 'nilai median Kelas B pasti jauh lebih kecil daripada angka nol',
      D: 'tidak ada satu pun siswa Kelas B yang mendapat nilai di atas 75',
      E: 'guru Kelas A melakukan kesalahan dalam menghitung rata-rata aritmetika',
    },
    correctAnswer: 'A',
    explanation:
      'Standar deviasi mengukur seberapa menyebar data di sekitar mean; nilai kecil menandakan homogenitas, nilai besar menandakan disparitas/keragaman tinggi.',
  },
  {
    id: 'MKKI4201-17',
    number: 17,
    module: 'Modul 4: Ukuran Penyebaran Data (Variansi, Simpangan Baku, Jangkauan)',
    prompt:
      'Nilai seluruh siswa di kelas V ternyata masih di bawah KKM, sehingga guru memutuskan menambahkan bonus +10 poin secara merata kepada nilai setiap siswa. Bagaimana dampak penambahan konstanta +10 tersebut terhadap Mean dan Simpangan Baku kelas?',
    options: {
      A: 'Mean bertambah 10 dan Simpangan Baku ikut bertambah 10',
      B: 'Mean bertambah 10, sedangkan Simpangan Baku tetap tidak berubah sama sekali karena jarak antar-nilai siswa tidak bergeser',
      C: 'Mean tetap tidak berubah sedangkan Simpangan Baku bertambah 10 poin',
      D: 'Keduanya menjadi sepuluh kali lipat dari nilai awal sebelum ditambah',
      E: 'Simpangan Baku berubah menjadi nol karena seluruh siswa mendapat bonus yang sama',
    },
    correctAnswer: 'B',
    explanation:
      'Penambahan konstanta c pada seluruh pengamatan menggeser ukuran lokasi (mean/median) sebesar +c, namun tidak mengubah ukuran penyebaran (range, IQR, variansi, SD).',
  },
  {
    id: 'MKKI4201-18',
    number: 18,
    module: 'Modul 4: Ukuran Penyebaran Data (Variansi, Simpangan Baku, Jangkauan)',
    prompt:
      'Mengapa dalam membandingkan konsistensi dua data yang memiliki satuan dan skala sangat berbeda—misalnya keragaman tinggi badan siswa (dalam cm, mean 140, SD 7) dibandingkan keragaman berat badan (dalam kg, mean 35, SD 3,5)—kita tidak boleh membandingkan langsung nilai SD-nya (7 vs 3,5)?',
    options: {
      A: 'Karena tinggi badan dan berat badan bukan data numerik yang sah',
      B: 'Karena standar deviasi berat badan seharusnya selalu lebih besar daripada tinggi badan',
      C: 'Karena satuan dan skalanya berbeda; alat pembanding penyebaran relatif yang tepat adalah Koefisien Variasi (KV = SD/Mean × 100%), di mana berat badan (10%) justru lebih bervariasi daripada tinggi badan (5%)',
      D: 'Karena mean tinggi badan harus dikurangi terlebih dahulu dengan mean berat badan',
      E: 'Karena kedua data tersebut harus diubah ke skala nominal sebelum dibandingkan',
    },
    correctAnswer: 'C',
    explanation:
      'Koefisien Variasi (CV = s/x̄ × 100%) bersifat bebas satuan (dimensionless) sehingga tepat untuk membandingkan keragaman relatif antardistribusi berskala berbeda.',
  },
  {
    id: 'MKKI4201-19',
    number: 19,
    module: 'Modul 4: Ukuran Penyebaran Data (Variansi, Simpangan Baku, Jangkauan)',
    prompt:
      'Jika diketahui jangkauan (range) suatu kumpulan data adalah 0, simpulan pasti tentang simpangan baku (standard deviation) dan seluruh anggota data tersebut adalah ...',
    options: {
      A: 'seluruh data bernilai nol semua tanpa terkecuali',
      B: 'jumlah banyaknya pengamatan hanya boleh satu atau dua angka saja',
      C: 'variansi data pasti bernilai negatif karena tidak ada sebaran',
      D: 'nilai maksimum sama dengan nilai minimum sehingga seluruh pengamatan identik sama dan simpangan bakunya juga tepat 0',
      E: 'data tersebut pasti memiliki nilai pencilan yang sangat besar di sisi kanan',
    },
    correctAnswer: 'D',
    explanation:
      'Jika Max − Min = 0 maka seluruh data bernilai konstan sama persis, sehingga penyebaran terhadap mean bernilai nol (SD = 0).',
  },
  {
    id: 'MKKI4201-20',
    number: 20,
    module: 'Modul 4: Ukuran Penyebaran Data (Variansi, Simpangan Baku, Jangkauan)',
    prompt:
      'Dina mendapat nilai 78 pada tes Matematika (mean kelas 70, SD = 4) dan nilai 84 pada tes Bahasa Indonesia (mean kelas 78, SD = 6). Menggunakan skor baku (z-score), pada mata pelajaran manakah posisi relatif Dina lebih unggul terhadap teman sekelasnya?',
    options: {
      A: 'Bahasa Indonesia karena nilai mentahnya 84 lebih tinggi 6 poin daripada 78',
      B: 'Sama persis karena selisih nilai Dina dengan rata-rata tidak memengaruhi posisi',
      C: 'Tidak dapat dibandingkan karena standar deviasi Matematika lebih kecil dari 5',
      D: 'Bahasa Indonesia karena z-score-nya bernilai +2,0 sedangkan Matematika +1,0',
      E: 'Matematika karena posisi relatifnya z = +2,0 SD di atas rata-rata, lebih unggul dibandingkan Bahasa Indonesia yang hanya z = +1,0 SD',
    },
    correctAnswer: 'E',
    explanation:
      'z Matematika = (78 − 70)/4 = +2,0; z Bahasa Indonesia = (84 − 78)/6 = +1,0. Posisi relatif terhadap distribusi kelas lebih tinggi di Matematika.',
  },
  {
    id: 'MKKI4201-21',
    number: 21,
    module: 'Modul 5: Konsep Dasar Peluang & Kaidah Pencacahan',
    prompt:
      'Dalam pemilihan pengurus kelas V yang terdiri atas Ketua, Sekretaris, dan Bendahara dari 6 calon siswa yang semuanya berhak menduduki posisi apa saja (satu orang hanya satu jabatan), mengapa kasus ini diselesaikan menggunakan Permutasi P(6,3) bukan Kombinasi C(6,3)?',
    options: {
      A: 'Karena urutan/posisi jabatan sangat diperhatikan (Andi sebagai Ketua dan Budi Sekretaris berbeda susunannya dengan Budi Ketua dan Andi Sekretaris)',
      B: 'Karena kombinasi hanya digunakan apabila jumlah calon lebih dari sepuluh orang',
      C: 'Karena satu orang siswa boleh menjabat sebagai Ketua sekaligus Bendahara pada saat bersamaan',
      D: 'Karena rumus kombinasi selalu menghasilkan nilai lebih besar daripada permutasi',
      E: 'Karena jabatan pengurus kelas tidak memerlukan pembedaan peran antarsiswa',
    },
    correctAnswer: 'A',
    explanation:
      'Permutasi digunakan ketika urutan penempatan/jabatan berbeda dianggap hasil yang berbeda; kombinasi digunakan jika urutan pemilihan tidak dibedakan.',
  },
  {
    id: 'MKKI4201-22',
    number: 22,
    module: 'Modul 5: Konsep Dasar Peluang & Kaidah Pencacahan',
    prompt:
      'Dua buah dadu setimbang bersisi enam dilemparkan bersamaan satu kali. Peluang munculnya jumlah mata dadu paling sedikit 10 adalah ...',
    options: {
      A: '1/12 karena hanya ada tiga pasangan yang berjumlah sepuluh',
      B: '1/6 karena terdapat 6 titik sampel yang berjumlah ≥ 10—yaitu (4,6), (5,5), (6,4), (5,6), (6,5), (6,6)—dari 36 ruang sampel',
      C: '1/9 karena hanya menghitung pasangan berjumlah lebih besar dari sepuluh',
      D: '5/36 karena pasangan (5,5) dianggap tidak termasuk dalam ruang sampel',
      E: '1/3 karena ada 12 kemungkinan jumlah mata dadu berbeda dari 2 sampai 12',
    },
    correctAnswer: 'B',
    explanation:
      'Ruang sampel 2 dadu = 36. Jumlah 10: (4,6),(5,5),(6,4) [3]; jumlah 11: (5,6),(6,5) [2]; jumlah 12: (6,6) [1]. Total = 6/36 = 1/6.',
  },
  {
    id: 'MKKI4201-23',
    number: 23,
    module: 'Modul 5: Konsep Dasar Peluang & Kaidah Pencacahan',
    prompt:
      'Di sebuah kotak terdapat 5 bola merah dan 3 bola biru. Jika diambil dua bola secara berurutan SATU PER SATU TANPA PENGEMBALIAN, peluang terambilnya bola pertama merah DAN bola kedua juga merah adalah ...',
    options: {
      A: '25/64 karena peluang tiap pengambilan dianggap tetap 5/8',
      B: '10/8 karena peluang kedua kejadian langsung dijumlahkan',
      C: '5/14 karena peluang pertama 5/8 dikali peluang bersyarat kedua 4/7 (tersisa 4 merah dari 7 bola)',
      D: '1/2 karena jumlah bola merah dan biru dianggap sama setelah pengambilan pertama',
      E: '15/56 karena bola kedua dianggap pasti berwarna biru setelah merah keluar',
    },
    correctAnswer: 'C',
    explanation:
      'Tanpa pengembalian merupakan kejadian bersyarat (dependent): P(M1 ∩ M2) = P(M1) × P(M2|M1) = (5/8) × (4/7) = 20/56 = 5/14.',
  },
  {
    id: 'MKKI4201-24',
    number: 24,
    module: 'Modul 5: Konsep Dasar Peluang & Kaidah Pencacahan',
    prompt:
      'Seorang pemain melempar sekeping uang logam setimbang dan telah muncul "Gambar" 5 kali berturut-turut. Ia yakin lemparan ke-6 "pasti akan keluar Angka untuk menyeimbangkan peluang". Kekeliruan nalar peluang (Gambler\'s Fallacy) dalam anggapan tersebut adalah ...',
    options: {
      A: 'koin memiliki ingatan fisik untuk menebus sisi yang belum keluar di masa lalu',
      B: 'peluang keluar Angka pada lemparan ke-6 melonjak menjadi 5/6 setelah 5 kali Gambar',
      C: 'pada koin setimbang seharusnya tidak mungkin pernah muncul Gambar 5 kali beruntun',
      D: 'setiap lemparan koin saling bebas (independen), sehingga peluang munculnya Angka pada lemparan ke-6 tetap tepat 1/2 tanpa dipengaruhi hasil sebelumnya',
      E: 'munculnya 5 kali Gambar membuktikan bahwa peluangnya hanya bergantung pada hari pelemparan',
    },
    correctAnswer: 'D',
    explanation:
      'Untuk percobaan saling bebas seperti lemparan koin setimbang, hasil percobaan terdahulu tidak mengubah probabilitas hasil percobaan berikutnya (tetap 0,5).',
  },
  {
    id: 'MKKI4201-25',
    number: 25,
    module: 'Modul 5: Konsep Dasar Peluang & Kaidah Pencacahan',
    prompt:
      'Di sebuah SD, 60% siswa gemar Matematika (M), 50% gemar IPA (I), dan 30% gemar keduanya. Jika dipilih satu siswa secara acak, peluang siswa tersebut gemar Matematika ATAU IPA adalah ...',
    options: {
      A: '110% karena peluang kedua himpunan dijumlahkan tanpa pengurangan',
      B: '30% karena hanya mengambil kelompok siswa yang gemar kedua pelajaran sekaligus',
      C: '20% karena selisih persentase kedua mata pelajaran dikurangi irisannya',
      D: '90% karena siswa yang gemar keduanya ditambahkan lagi dua kali',
      E: '80% karena menggunakan aturan penjumlahan P(M ∪ I) = P(M) + P(I) − P(M ∩ I) = 0,6 + 0,5 − 0,3 = 0,8',
    },
    correctAnswer: 'E',
    explanation:
      'Karena kedua kejadian tidak saling lepas (ada irisan 30%), aturan penjumlahan peluang mengurangi irisan agar tidak terhitung ganda: 0,60 + 0,50 − 0,30 = 0,80.',
  },
  {
    id: 'MKKI4201-26',
    number: 26,
    module: 'Modul 6: Distribusi Peluang Diskret & Normal',
    prompt:
      'Seorang mahasiswa menebak acak 4 soal pilihan ganda (masing-masing 5 opsi A–E, hanya 1 benar). Manakah syarat eksperimen Binomial yang terpenuhi dan berapakah rata-rata (nilai harapan) jawaban benar tebakan acak tersebut?',
    options: {
      A: 'Terdapat n = 4 percobaan independen dengan dua hasil (Benar/Salah) dan peluang sukses tetap p = 0,2 tiap soal, sehingga nilai harapannya E(X) = np = 0,8 soal benar',
      B: 'Peluang sukses berubah di setiap soal mengikuti jawaban sebelumnya dengan harapan 2 soal benar',
      C: 'Terdapat 5 hasil berbeda per soal sehingga tidak dapat dimodelkan dengan distribusi Binomial sama sekali',
      D: 'Nilai harapan jawaban benar tebakan acak selalu tepat 2,5 soal untuk empat butir soal',
      E: 'Eksperimen Binomial mensyaratkan jumlah percobaan harus tak terhingga agar peluangnya tetap',
    },
    correctAnswer: 'A',
    explanation:
      'Syarat Bernoulli/Binomial (n tetap, independen, dikotomis sukses/gagal, p konstan = 1/5 = 0,2) terpenuhi dengan mean μ = n × p = 4 × 0,2 = 0,8.',
  },
  {
    id: 'MKKI4201-27',
    number: 27,
    module: 'Modul 6: Distribusi Peluang Diskret & Normal',
    prompt:
      'Distribusi nilai ujian nasional SD berdistribusi normal dengan rata-rata μ = 70 dan simpangan baku σ = 10. Berdasarkan aturan empiris kurva normal (68–95–99,7), perkiraan persentase siswa yang memperoleh nilai di antara 60 dan 80 adalah ...',
    options: {
      A: 'sekitar 50% karena separuh peserta selalu berada di bawah rata-rata',
      B: 'sekitar 68% karena rentang 60 hingga 80 tepat berada dalam interval μ ± 1σ (satu simpangan baku di kiri dan kanan mean)',
      C: 'sekitar 95% karena mencakup seluruh area antara dua simpangan baku',
      D: 'sekitar 34% karena hanya menghitung sisi kanan kurva dari rata-rata ke nilai 80',
      E: 'tepat 100% karena tidak mungkin ada nilai siswa di bawah 60 atau di atas 80',
    },
    correctAnswer: 'B',
    explanation:
      'Aturan empiris distribusi normal menyatakan sekitar 68,26% data berada pada interval μ − 1σ hingga μ + 1σ, ~95,44% pada μ ± 2σ, dan ~99,73% pada μ ± 3σ.',
  },
  {
    id: 'MKKI4201-28',
    number: 28,
    module: 'Modul 6: Distribusi Peluang Diskret & Normal',
    prompt:
      'Mengapa distribusi Normal Baku (Z ~ N(0, 1)) memiliki peranan sentral dalam perhitungan peluang variabel acak kontinu seperti tinggi badan atau skor tes?',
    options: {
      A: 'Karena seluruh data di dunia nyata memiliki rata-rata tepat nol dan simpangan baku satu',
      B: 'Karena distribusi Normal Baku menghapus seluruh variasi nilai ekstrem di lapangan',
      C: 'Karena setiap distribusi normal X ~ N(μ, σ²) dapat ditransformasikan secara linier melalui z = (X − μ)/σ sehingga cukup satu tabel distribusi Z untuk menentukan luas peluangnya',
      D: 'Karena variabel diskret maupun nominal otomatis memiliki kurva lonceng simetris',
      E: 'Karena luas total di bawah kurva normal baku bernilai tak terhingga',
    },
    correctAnswer: 'C',
    explanation:
      'Standardisasi Z = (X − μ)/σ menyetarakan berbagai skala distribusi normal ke satu kurva referensi baku (μ = 0, σ = 1) dengan luas total = 1.',
  },
  {
    id: 'MKKI4201-29',
    number: 29,
    module: 'Modul 6: Distribusi Peluang Diskret & Normal',
    prompt:
      'Jika rata-rata skor tes masuk sekolah unggulan berdistribusi normal dengan μ = 500 dan σ = 100, serta sekolah hanya menerima 15,87% peserta dengan nilai tertinggi (diketahui P(Z > 1) ≈ 0,1587), maka batas nilai minimal kelulusan yang harus ditetapkan adalah ...',
    options: {
      A: '500 karena tepat berada pada median distribusi normal',
      B: '400 karena 1 simpangan baku di bawah rata-rata mencakup 15,87% sisi bawah',
      C: '700 karena mengambil batas dua simpangan baku di atas rata-rata',
      D: '600 karena nilai batas Z = +1 berada satu simpangan baku di atas rata-rata (500 + 1 × 100)',
      E: '550 karena setengah simpangan baku membagi dua sisi kanan kurva',
    },
    correctAnswer: 'D',
    explanation:
      'Untuk P(X > x) = 0,1587 pada kurva normal, Z = +1, sehingga x = μ + Z·σ = 500 + 1(100) = 600.',
  },
  {
    id: 'MKKI4201-30',
    number: 30,
    module: 'Modul 6: Distribusi Peluang Diskret & Normal',
    prompt:
      'Apa makna inti Teorema Limit Pusat (Central Limit Theorem) yang menjembatani teori peluang menuju statistika inferensial praktis?',
    options: {
      A: 'Populasi yang miring akan otomatis berubah bentuk menjadi simetris apabila diukur dua kali',
      B: 'Ukuran sampel kecil di bawah lima orang selalu menghasilkan rata-rata yang tepat sama dengan parameter populasi',
      C: 'Simpangan baku populasi selalu lebih kecil daripada simpangan baku rata-rata sampel',
      D: 'Setiap individu dalam sampel besar pasti memiliki nilai yang persis sama dengan nilai median',
      E: 'Distribusi rata-rata sampel (x̄) akan mendekati distribusi normal seiring membesarnya ukuran sampel (n ≥ 30), meskipun populasi asalnya tidak berdistribusi normal',
    },
    correctAnswer: 'E',
    explanation:
      'Teorema Limit Pusat menjamin distribusi sampling rata-rata x̄ mendekati N(μ, σ²/n) ketika ukuran sampel cukup besar, menjadi dasar uji hipotesis dan interval kepercayaan.',
  },
  {
    id: 'MKKI4201-31',
    number: 31,
    module: 'Modul 7: Teknik Sampling & Pendugaan Parameter',
    prompt:
      'Sebuah dinas pendidikan kabupaten ingin meneliti kesiapan fasilitas TIK di 100 sekolah dasar yang terdiri atas 60 SD negeri perkotaan, 30 SD negeri pedesaan, dan 10 SD swasta. Jika peneliti hanya mengambil sampel 20 sekolah, teknik sampling probabilitas paling tepat agar ketiga kelompok terwakili secara proporsional adalah ...',
    options: {
      A: 'Stratified Random Sampling (pengambilan sampel acak berstrata proporsional: 12 SD kota, 6 SD desa, dan 2 SD swasta)',
      B: 'Convenience Sampling dengan memilih 20 SD terdekat dari kantor dinas saja',
      C: 'Snowball Sampling dengan meminta satu kepala sekolah menunjuk teman akrabnya',
      D: 'Simple Random Sampling tanpa memperhatikan apakah SD swasta terambil atau tidak sama sekali',
      E: 'Purposive Sampling memilih hanya SD yang sudah memiliki laboratorium komputer lengkap',
    },
    correctAnswer: 'A',
    explanation:
      'Stratified Random Sampling membagi populasi heterogen menjadi strata homogen lalu mengambil sampel acak secara proporsional dari setiap strata (60%:30%:10% -> 12:6:2).',
  },
  {
    id: 'MKKI4201-32',
    number: 32,
    module: 'Modul 7: Teknik Sampling & Pendugaan Parameter',
    prompt:
      'Dalam pendugaan interval kepercayaan (confidence interval) rata-rata populasi, jika peneliti menaikkan tingkat kepercayaan dari 95% menjadi 99% dengan ukuran sampel n yang tetap sama, perubahan yang terjadi pada lebar interval dugaan adalah ...',
    options: {
      A: 'interval menjadi lebih sempit karena nilai kritis Z semakin kecil',
      B: 'interval menjadi lebih lebar karena dibutuhkan rentang yang lebih luas agar peluang mencakup parameter populasi sejati makin tinggi (99%)',
      C: 'lebar interval tidak berubah sama sekali karena standar deviasi sampel tetap',
      D: 'titik tengah rata-rata sampel ikut bergeser naik mengikuti tingkat kepercayaan',
      E: 'galat baku (standard error) otomatis menjadi nol pada tingkat kepercayaan 99%',
    },
    correctAnswer: 'B',
    explanation:
      'Ada trade-off antara tingkat keyakinan (confidence level) dan presisi (lebar interval): keyakinan lebih tinggi (z = 2,58 vs 1,96) memperlebar margin of error bila n tetap.',
  },
  {
    id: 'MKKI4201-33',
    number: 33,
    module: 'Modul 7: Teknik Sampling & Pendugaan Parameter',
    prompt:
      'Seorang peneliti ingin memperkecil lebar margin of error (galat pendugaan) dalam survei kepuasan orang tua menjadi SEPARUHNYA saja dengan tingkat kepercayaan tetap 95%. Mengingat rumus galat pendugaan proporsi/mean berbanding terbalik dengan √n, maka ukuran sampel minimalnya harus ...',
    options: {
      A: 'dikalikan 2 kali lipat dari jumlah sampel semula',
      B: 'dikurangi setengahnya agar kesalahan pengukuran ikut berkurang separuh',
      C: 'dikalikan 4 kali lipat dari jumlah sampel semula karena √4 = 2 di penyebut rumus standard error',
      D: 'dipertahankan sama persis sambil mengubah tingkat kepercayaan menjadi 50%',
      E: 'dikalikan 10 kali lipat tanpa mempertimbangkan akar kuadrat ukuran sampel',
    },
    correctAnswer: 'C',
    explanation:
      'Standard error = σ / √n; untuk menurunkan margin of error menjadi ½ kali semula, √n harus menjadi 2 kali lipat sehingga n harus diperbesar 2² = 4 kali lipat.',
  },
  {
    id: 'MKKI4201-34',
    number: 34,
    module: 'Modul 7: Teknik Sampling & Pendugaan Parameter',
    prompt:
      'Mengapa pada pendugaan rata-rata populasi menggunakan sampel berukuran kecil (n < 30) ketika simpangan baku populasi (σ) tidak diketahui, statistikawan wajib memakai distribusi t-Student daripada distribusi Z normal baku?',
    options: {
      A: 'Karena distribusi t memiliki puncak lebih tinggi dan tidak mengenal simpangan baku sampel',
      B: 'Karena distribusi Z hanya berlaku untuk data bertipe nominal dan ordinal',
      C: 'Karena uji t selalu menghasilkan simpulan menolak hipotesis nol secara otomatis',
      D: 'Karena mengganti σ yang tidak diketahui dengan s sampel menimbulkan ketidakpastian tambahan sehingga distribusi t memiliki ekor lebih tebal (fat tails) menyesuaikan derajat bebas',
      E: 'Karena tabel distribusi t tidak memerlukan nilai rata-rata sampel x̄ dalam perhitungannya',
    },
    correctAnswer: 'D',
    explanation:
      'Estimasi σ oleh s dari sampel kecil menambah variabilitas statistik uji; distribusi t-Student ber-ekor lebih lebar mengakomodasi ketidakpastian ini melalui derajat bebas (df = n − 1).',
  },
  {
    id: 'MKKI4201-35',
    number: 35,
    module: 'Modul 7: Teknik Sampling & Pendugaan Parameter',
    prompt:
      'Suatu survei menghasilkan interval kepercayaan 95% untuk rata-rata waktu layar anak SD per hari adalah [1,8 jam ; 2,6 jam]. Tafsir statistika paling benar atas hasil tersebut adalah ...',
    options: {
      A: 'tepat 95% anak SD di wilayah tersebut bermain gawai antara 1,8 sampai 2,6 jam sehari',
      B: 'terdapat peluang 95% bahwa nilai rata-rata sampel berada di luar rentang 1,8 hingga 2,6 jam',
      C: 'seluruh populasi anak SD tidak mungkin bermain gawai kurang dari 1,8 jam per hari',
      D: 'jika survei diulang 100 kali pada individu yang sama, rata-rata sampel akan selalu tepat 2,2 jam',
      E: 'kita yakin sebesar 95% bahwa interval 1,8 hingga 2,6 jam tersebut mencakup nilai rata-rata populasi yang sesungguhnya',
    },
    correctAnswer: 'E',
    explanation:
      'Interval kepercayaan menaksir parameter populasi (μ), bukan rentang skor individu (95% dari pengulangan prosedur sampling akan menghasilkan interval yang menangkap μ).',
  },
  {
    id: 'MKKI4201-36',
    number: 36,
    module: 'Modul 8: Pengujian Hipotesis',
    prompt:
      'Dalam pengujian hipotesis efektivitas suatu metode ajar baru (H0: μ = 70 vs H1: μ > 70) pada taraf signifikansi α = 0,05, peneliti memperoleh nilai p-value = 0,018. Keputusan statistik dan penafsiran yang benar adalah ...',
    options: {
      A: 'Tolak H0 karena p-value (0,018) < α (0,05), yang berarti terdapat bukti statistik signifikan bahwa rata-rata hasil belajar lebih besar dari 70',
      B: 'Terima H0 karena p-value kurang dari 0,05 menandakan perbedaan hanyalah kebetulan belaka',
      C: 'Tolak H1 karena nilai p-value selalu harus lebih besar dari 1 agar signifikan',
      D: 'Hentikan pengujian karena p-value tidak bisa dibandingkan dengan taraf nyata α',
      E: 'Simpulkan H0 terbukti benar seratus persen tanpa ada risiko kekeliruan sedikit pun',
    },
    correctAnswer: 'A',
    explanation:
      'Jika p-value ≤ α, hasil sampel cukup ekstrem terhadap asumsi H0 sehingga H0 ditolak dan H1 didukung pada taraf signifikansi α.',
  },
  {
    id: 'MKKI4201-37',
    number: 37,
    module: 'Modul 8: Pengujian Hipotesis',
    prompt:
      'Seorang kepala dinas menolak menerapkan metode baca baru yang sebenarnya memang jauh lebih efektif meningkatkan kemampuan baca siswa, karena hasil uji statistik sampelnya kebetulan tidak signifikan (gagal menolak H0). Dalam teori pengujian hipotesis, kekeliruan ini disebut ...',
    options: {
      A: 'Galat Tipe I (α), yaitu menolak H0 padahal H0 sesungguhnya benar',
      B: 'Galat Tipe II (β), yaitu gagal menolak H0 padahal H0 sesungguhnya salah (efek nyata sebenarnya ada)',
      C: 'Kesalahan penarikan sampel acak berstrata karena populasi terlalu besar',
      D: 'Bias pengukuran skala nominal dalam tabel kontingensi',
      E: 'Overfitting model regresi linier berganda pada data survei',
    },
    correctAnswer: 'B',
    explanation:
      'Galat Tipe II (false negative / β) terjadi saat kita mempertahankan H0 padahal kenyataannya kondisi alternatif (H1) benar.',
  },
  {
    id: 'MKKI4201-38',
    number: 38,
    module: 'Modul 8: Pengujian Hipotesis',
    prompt:
      'Apabila sebuah uji hipotesis membandingkan rata-rata hasil belajar kelas eksperimen (menggunakan alat peraga baru) dan kelas kontrol yang berbeda siswanya secara terpisah, jenis uji parametrik dua rata-rata yang tepat digunakan adalah ...',
    options: {
      A: 'Uji t berpasangan (Paired-Samples t-test) karena membandingkan pretest dan posttest orang yang sama',
      B: 'Uji Chi-Square kebebasan karena membandingkan dua variabel kategorik nominal',
      C: 'Uji t dua sampel independen (Independent-Samples t-test) karena kedua kelompok terdiri dari subjek yang saling bebas',
      D: 'Uji korelasi Spearman karena mengukur peringkat juara di satu kelas saja',
      E: 'Uji proporsi satu sampel terhadap nilai standar nasional tunggal',
    },
    correctAnswer: 'C',
    explanation:
      'Dua kelompok subjek berbeda (eksperimen vs kontrol) dianalisis dengan Independent-Samples t-test; jika kelompok yang sama diukur dua kali barulah memakai Paired t-test.',
  },
  {
    id: 'MKKI4201-39',
    number: 39,
    module: 'Modul 8: Pengujian Hipotesis',
    prompt:
      'Pada penelitian dengan ukuran sampel sangat besar (misal n = 10.000 siswa), selisih skor rata-rata yang amat kecil yaitu 75,1 vs 75,4 bisa menghasilkan nilai p < 0,001 (signifikan secara statistik). Sikap kritis ilmuwan statistika dalam menafsirkan temuan tersebut adalah ...',
    options: {
      A: 'langsung mengubah seluruh kebijakan kurikulum nasional karena selisih 0,3 poin sangat dramatis',
      B: 'menganggap nilai p < 0,001 membuktikan adanya kesalahan rumus distribusi normal',
      C: 'menolak seluruh hasil penelitian kuantitatif karena sampel besar selalu keliru',
      D: 'membedakan signifikansi statistik (statistical significance) dengan signifikansi praktis melalui ukuran efek (effect size), karena selisih 0,3 poin dalam praktik kelas nyaris tidak bermakna',
      E: 'mengecilkan nilai α menjadi 0,50 agar hasil menjadi tidak signifikan secara paksa',
    },
    correctAnswer: 'D',
    explanation:
      'Ukuran sampel raksasa memperkecil galat baku hingga perbedaan mikroskopis tampak signifikan; karena itu effect size dan relevansi praktis wajib dilaporkan.',
  },
  {
    id: 'MKKI4201-40',
    number: 40,
    module: 'Modul 8: Pengujian Hipotesis',
    prompt:
      'Mengapa perumusan hipotesis nol (H0) selalu mengandung tanda kesamaan (=, ≤, atau ≥), misalnya μ1 = μ2, sedangkan hipotesis alternatif (H1) menyatakan ketidaksamaan (≠, >, atau <)?',
    options: {
      A: 'Karena hipotesis alternatif tidak pernah boleh diuji dengan data sampel acak',
      B: 'Karena hanya hipotesis yang mengandung tanda sama dengan yang dapat diterima oleh jurnal ilmiah',
      C: 'Karena nilai p-value hanya dapat dihitung apabila ukuran sampel kurang dari sepuluh',
      D: 'Karena tanda kesamaan mempermudah peneliti memanipulasi hasil akhir tanpa statistik uji',
      E: 'Karena perhitungan distribusi peluang statistik uji di bawah asumsi H0 memerlukan satu nilai acuan parameter tetap (seperti selisih = 0) untuk menghitung peluang ekstremnya',
    },
    correctAnswer: 'E',
    explanation:
      'H0 menyediakan titik parameter acuan spesifik (=) sehingga distribusi sampling di bawah H0 terdefinisi pasti untuk menghitung nilai kritis atau p-value.',
  },
  {
    id: 'MKKI4201-41',
    number: 41,
    module: 'Modul 9: Korelasi, Regresi Linier Sederhana & Analisis Kategorik',
    prompt:
      'Sebuah studi menemukan korelasi positif sangat kuat (r = +0,86) antara banyaknya jumlah es krim yang terjual di pantai dengan jumlah kasus tenggelam di bulan tersebut. Simpulan kausal bahwa "makan es krim menyebabkan orang tenggelam" jelas keliru karena ...',
    options: {
      A: 'korelasi (r) tidak otomatis membuktikan sebab-akibat (correlation does not imply causation); ada variabel perancu (confounding variable) seperti suhu musim panas/liburan yang meningkatkan keduanya sekaligus',
      B: 'koefisien korelasi +0,86 menunjukkan hubungan negatif yang sangat lemah sekali',
      C: 'koefisien korelasi Pearson seharusnya bisa bernilai hingga +2,50 untuk membuktikan sebab-akibat',
      D: 'penjualan es krim dan angka kunjungan pantai adalah variabel bertipe nominal',
      E: 'korelasi positif hanya berlaku apabila datanya diukur pada malam hari',
    },
    correctAnswer: 'A',
    explanation:
      'Korelasi mengukur derajat keterkaitan linier, bukan pembuktian kausalitas; variabel ketiga (lurking/confounding variable) sering menggerakkan dua variabel secara bersamaan.',
  },
  {
    id: 'MKKI4201-42',
    number: 42,
    module: 'Modul 9: Korelasi, Regresi Linier Sederhana & Analisis Kategorik',
    prompt:
      'Dalam analisis regresi linier sederhana untuk memprediksi skor nilai ujian (Y) dari jumlah jam belajar mingguan (X), diperoleh persamaan Ŷ = 42 + 4,5X dengan koefisien determinasi R² = 0,64. Interpretasi tepat atas kemiringan (4,5) dan nilai R² (0,64) adalah ...',
    options: {
      A: 'setiap kenaikan 1 jam belajar menaikkan prediksi nilai 42 poin, dan 36% variasi nilai dijelaskan oleh jam belajar',
      B: 'setiap penambahan 1 jam belajar mingguan memprediksi kenaikan skor ujian rata-rata sebesar 4,5 poin, dan 64% keragaman nilai ujian dapat dijelaskan oleh model regresi jam belajar tersebut',
      C: 'siswa yang tidak belajar sama sekali (0 jam) pasti mendapat nilai tepat 64',
      D: 'koefisien korelasi antara jam belajar dan nilai ujian bernilai tepat 0,64 bukan 0,80',
      E: 'hanya 4,5% siswa di kelas tersebut yang nilainya dipengaruhi oleh waktu belajar di rumah',
    },
    correctAnswer: 'B',
    explanation:
      'Slope b = 4,5 menyatakan laju perubahan prediksi Y per satu satuan kenaikan X, sedangkan R² = 0,64 berarti 64% variasi Y diterangkan oleh X (sisanya 36% oleh faktor lain).',
  },
  {
    id: 'MKKI4201-43',
    number: 43,
    module: 'Modul 9: Korelasi, Regresi Linier Sederhana & Analisis Kategorik',
    prompt:
      'Diketahui data pengamatan jam belajar siswa (X) hanya berada pada rentang 1 sampai 8 jam per minggu dan membentuk persamaan Ŷ = 42 + 4,5X. Seorang mahasiswa langsung memasukkan X = 25 jam ke rumus tersebut dan memprediksi skor ujiannya mencapai 154,5 (padahal skor maksimum ujian 100). Kesalahan penggunaan regresi tersebut adalah ...',
    options: {
      A: 'kesalahan memasukkan angka konstanta intersep di sebelah kanan tanda sama dengan',
      B: 'kegagalan menghitung nilai median sebelum membentuk garis lurus regresi',
      C: 'ekstrapolasi berlebihan di luar jangkauan data pengamatan empiris di mana hubungan linier tidak lagi berlaku realistis',
      D: 'penggunaan uji t dua sampel independen pada variabel numerik berpasangan',
      E: 'kesalahan menafsirkan korelasi positif menjadi hubungan kurva parabola',
    },
    correctAnswer: 'C',
    explanation:
      'Prediksi regresi hanya aman dilakukan dalam rentang data yang diamati (interpolasi); ekstrapolasi jauh di luar rentang data menghasilkan prediksi tak realistis.',
  },
  {
    id: 'MKKI4201-44',
    number: 44,
    module: 'Modul 9: Korelasi, Regresi Linier Sederhana & Analisis Kategorik',
    prompt:
      'Apabila diagram pencar (scatter plot) antara dua variabel kuantitatif X dan Y menunjukkan pola melengkung simetris berbentuk huruf U sempurna (Y = X² untuk X dari −5 hingga +5), nilai koefisien korelasi Pearson (r) mendekati nol. Hal ini menunjukkan bahwa ...',
    options: {
      A: 'sama sekali tidak ada hubungan matematis apa pun antara variabel X dan Y',
      B: 'kedua variabel memiliki hubungan eksponensial yang tak dapat digambarkan dalam grafik',
      C: 'sampel penelitian pasti mengandung kesalahan pencatatan angka negatif',
      D: 'koefisien korelasi Pearson hanya mengukur kekuatan hubungan LINIER sehingga gagal menangkap pola hubungan non-linier (kurva U)',
      E: 'variabel X dan Y wajib memiliki ukuran satuan yang sama persis sebelum dihitung',
    },
    correctAnswer: 'D',
    explanation:
      'Korelasi Pearson r ≈ 0 hanya berarti tidak ada hubungan linier; hubungan kuadratik atau non-linier kuat tetap bisa memiliki r = 0.',
  },
  {
    id: 'MKKI4201-45',
    number: 45,
    module: 'Modul 9: Korelasi, Regresi Linier Sederhana & Analisis Kategorik',
    prompt:
      'Seorang peneliti ingin menguji apakah terdapat hubungan antara "jenjang kelas (Rendah vs Tinggi)" dengan "pilihan jenis buku favorit (Fiksi vs Sains vs Komik)" menggunakan data frekuensi cacahan siswa. Uji statistika non-parametrik paling tepat untuk tabel silang kategorik tersebut adalah ...',
    options: {
      A: 'Analisis Regresi Linier Berganda',
      B: 'Uji t satu sampel dengan nilai rata-rata pembanding',
      C: 'Korelasi Momen Produk Pearson',
      D: 'Simpangan Kuartil dan Jangkauan Antar-kuartil',
      E: 'Uji Chi-Square (χ²) independensi pada tabel kontingensi frekuensi observasi vs frekuensi harapan',
    },
    correctAnswer: 'E',
    explanation:
      'Uji Chi-Square independensi menguji keterkaitan antarvariabel kategorik (nominal/ordinal) berdasarkan perbandingan frekuensi teramati dan frekuensi harapan.',
  },
  {
    id: 'MKKI4201-46',
    number: 46,
    module: 'Modul 5: Konsep Dasar Peluang & Kaidah Pencacahan',
    prompt:
      'Dalam suatu kepanitiaan lomba sekolah yang beranggotakan 4 guru dari 7 kandidat tersedia tanpa pembedaan jabatan (semuanya anggota setara), berapakah banyaknya susunan tim panitia berbeda yang dapat dibentuk?',
    options: {
      A: '35 susunan tim karena dihitung menggunakan kombinasi C(7,4) = 7! / (4! × 3!)',
      B: '840 susunan tim karena urutan pemilihan keempat guru dibedakan sebagai permutasi',
      C: '28 susunan tim karena cukup mengalikan tujuh kandidat dengan empat kursi',
      D: '210 susunan tim karena menggunakan permutasi P(7,3)',
      E: '7 susunan tim karena hanya memilih satu guru tiap hari dalam seminggu',
    },
    correctAnswer: 'A',
    explanation:
      'Karena jabatan antaranggota setara (urutan tak diperhatikan), gunakan kombinasi: C(7,4) = (7 × 6 × 5) / (3 × 2 × 1) = 35.',
  },
  {
    id: 'MKKI4201-47',
    number: 47,
    module: 'Modul 4: Ukuran Penyebaran Data (Variansi, Simpangan Baku, Jangkauan)',
    prompt:
      'Mengapa dalam rumus variansi sampel (s²) pembaginya adalah (n − 1), bukan n seperti pada variansi populasi (σ²)?',
    options: {
      A: 'Sekadar konvensi penulisan agar hasilnya selalu berbentuk bilangan ganjil',
      B: 'Sebagai koreksi derajat bebas (Bessel\'s correction) karena menggunakan mean sampel (x̄) sebagai pengganti μ menyebabkan penyimpangan sampel cenderung lebih kecil, sehingga pembagi (n−1) membuat s² menjadi penduga tak bias bagi σ²',
      C: 'Karena satu data terbesar dalam sampel selalu dibuang sebelum menghitung simpangan baku',
      D: 'Karena pembagian dengan n akan menghasilkan angka variansi bernilai negatif',
      E: 'Agar nilai simpangan baku sampel selalu tepat sama dengan nilai median data',
    },
    correctAnswer: 'B',
    explanation:
      'Karena jumlah deviasi terhadap x̄ harus nol, hanya n−1 deviasi yang bebas bervariasi (derajat bebas); membagi dengan n−1 mengoreksi bias penyempitan variansi sampel.',
  },
  {
    id: 'MKKI4201-48',
    number: 48,
    module: 'Modul 7: Teknik Sampling & Pendugaan Parameter',
    prompt:
      'Seorang peneliti ingin meneliti kemampuan numerasi siswa SD di suatu provinsi luas dengan ratusan kecamatan. Karena tidak memiliki daftar nama seluruh ratusan ribu siswa, ia memilih secara acak 10 kabupaten, lalu memilih acak 5 kecamatan tiap kabupaten, dan memeriksa seluruh siswa kelas V di sekolah terpilih. Teknik sampling ini adalah ...',
    options: {
      A: 'Systematic Sampling karena memilih siswa berdasarkan kelipatan nomor urut absensi 10',
      B: 'Accidental Sampling karena mendatangi sekolah yang kebetulan ditemui di pinggir jalan',
      C: 'Multi-stage Cluster Sampling karena penarikan sampel acak dilakukan bertahap berdasarkan unit gugus/wilayah administratif bukan individu langsung',
      D: 'Quota Sampling karena menentukan kuota sepuluh siswa laki-laki di tiap kelas',
      E: 'Census Sampling karena menguji seluruh populasi siswa di seluruh provinsi sekaligus',
    },
    correctAnswer: 'C',
    explanation:
      'Cluster sampling bertahap (multi-stage) efisien secara geografis saat kerangka sampel individu populasi sangat besar dan tersebar luas.',
  },
  {
    id: 'MKKI4201-49',
    number: 49,
    module: 'Modul 8: Pengujian Hipotesis',
    prompt:
      'Peneliti menguji efektivitas bimbingan belajar dengan menguji kelompok 18 siswa yang sama sebelum bimbingan (pretest) dan sesudah bimbingan (posttest). Mengapa uji statistik yang benar adalah Paired t-test, bukan Independent t-test?',
    options: {
      A: 'Karena jumlah siswanya genap 18 orang bukan bilangan ganjil',
      B: 'Karena Independent t-test hanya boleh dipakai apabila datanya berbentuk skala nominal',
      C: 'Karena pretest dan posttest selalu menghasilkan nilai simpangan baku yang bernilai nol',
      D: 'Karena skor pretest dan posttest berasal dari individu yang sama sehingga saling berpasangan/berkorelasi, dan menganalisis selisih tiap individu menghilangkan variasi awal antar-siswa',
      E: 'Karena Paired t-test tidak memerlukan pengujian asumsi sama sekali pada sampel apa pun',
    },
    correctAnswer: 'D',
    explanation:
      'Pengukuran berulang pada subjek yang sama bersifat dependen (berpasangan); analisis terhadap selisih (d = X_post − X_pre) meningkatkan ketelitian (power) uji.',
  },
  {
    id: 'MKKI4201-50',
    number: 50,
    module: 'Modul 9: Korelasi, Regresi Linier Sederhana & Analisis Kategorik',
    prompt:
      'Setelah menghitung korelasi Pearson antara tingkat stres akademik dengan kualitas tidur mahasiswa menghasilkan r = −0,72 (p < 0,01), penafsiran paling akurat atas koefisien tersebut adalah ...',
    options: {
      A: 'hubungan amat lemah karena tanda negatif berarti nilainya di bawah nol dan dapat diabaikan',
      B: 'stres akademik tidak memengaruhi tidur karena tandanya bukan positif',
      C: '72% mahasiswa mengalami gangguan tidur akibat terlalu banyak membaca buku statistika',
      D: 'kualitas tidur mahasiswa akan selalu bertambah tinggi apabila tingkat stres meningkat tajam',
      E: 'terdapat hubungan linier negatif yang kuat dan signifikan secara statistik: semakin tinggi tingkat stres akademik, cenderung semakin rendah kualitas tidurnya',
    },
    correctAnswer: 'E',
    explanation:
      'Tanda minus menunjukkan arah hubungan berlawanan (negatif), sedangkan nilai mutlak |−0,72| menunjukkan kekuatan asosiasi linier yang kuat.',
  },
];
