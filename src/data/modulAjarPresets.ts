import type {
  ModulSubjectId,
  SdGradeRoman,
  SemesterLabel,
  TopicPreset,
} from '../utils/modulAjarGenerator';
import { SUPPLEMENTAL_SEMESTER_PRESETS_A } from './modulAjarSemesterTopicsA';
import { SUPPLEMENTAL_SEMESTER_PRESETS_B } from './modulAjarSemesterTopicsB';

interface RawGradeTopicRow {
  grade: SdGradeRoman;
  ganjil: [topic: string, cpSnippet: string, motifLabel: string];
  genap: [topic: string, cpSnippet: string, motifLabel: string];
}

interface RawElementCurriculumBlock {
  prefix: string;
  subjectId: ModulSubjectId;
  elemen: string;
  rows: readonly RawGradeTopicRow[];
}

const CURRICULUM_BLOCKS: readonly RawElementCurriculumBlock[] = [
  // =========================================================================
  // 1. IPAS (2 Elemen × 6 Kelas × 2 Semester = 24 Topik)
  // =========================================================================
  {
    prefix: 'ipas-pem',
    subjectId: 'ipas',
    elemen: 'Pemahaman IPAS (Sains dan Sosial)',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengenal Bagian Tubuh, Panca Indra dan Kebersihan Diri',
          'Peserta didik mengenal anggota tubuh dan fungsi panca indra serta membiasakan cara merawat kebersihan diri sehari-hari.',
          'Tubuh Sehat & Panca Indra Fase A',
        ],
        genap: [
          'Mengenal Hewan, Tumbuhan dan Lingkungan Rumah yang Asri',
          'Peserta didik mengidentifikasi ciri makhluk hidup dan benda tak hidup di sekitar rumah serta cara menjaga kebersihan lingkungan.',
          'Lingkungan Rumah & Makhluk Hidup',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Tempat Hidup Hewan, Manfaat Tumbuhan dan Perubahan Cuaca',
          'Peserta didik mendeskripsikan habitat hewan dan tumbuhan di sekitar serta mengenali perubahan cuaca cerah, berawan, dan hujan.',
          'Habitat & Cuaca Sekitar',
        ],
        genap: [
          'Sumber Energi di Rumah, Denah Lingkungan dan Peran Anggota Keluarga',
          'Peserta didik mengenal sumber energi listrik dan cahaya di rumah, arah mata angin sederhana, serta peran anggota keluarga.',
          'Energi Rumah & Denah Lingkungan',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Metamorfosis Hewan dan Siklus Hidup Makhluk Hidup',
          'Peserta didik membandingkan siklus hidup hewan bermetamorfosis sempurna dan tidak sempurna serta cara pelestariannya.',
          'Siklus Hidup & Metamorfosis',
        ],
        genap: [
          'Bentuk Energi, Gaya di Sekitar Kita dan Tradisi Masyarakat Setempat',
          'Peserta didik mengidentifikasi pengaruh gaya terhadap gerak benda serta mengenal tradisi dan bentang alam daerah setempat.',
          'Gaya, Energi & Tradisi Lokal',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Bagian Tubuh Tumbuhan dan Fotosintesis',
          'Peserta didik menganalisis hubungan antara bentuk serta fungsi bagian tubuh tumbuhan dan memahami proses fotosintesis sebagai sumber energi makhluk hidup.',
          'Struktur Tumbuhan & Fotosintesis',
        ],
        genap: [
          'Tingkat Keanekaragaman Hayati dan Keragaman Budaya Daerah',
          'Peserta didik memahami keanekaragaman hayati (gen, jenis, ekosistem) serta keterkaitan budaya lokal dengan kondisi geografis wilayah.',
          'Flora, Fauna & Budaya Nusantara',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Ekosistem, Rantai Makanan dan Keseimbangan Alam',
          'Peserta didik menyelidiki hubungan saling ketergantungan antarkomponen biotik-abiotik serta peran rantai makanan dalam menjaga keseimbangan ekosistem.',
          'Rantai Makanan & Harmoni Alam',
        ],
        genap: [
          'Siklus Air, Sistem Pernapasan Manusia dan Pelestarian Sumber Air',
          'Peserta didik mendeskripsikan proses siklus air (evaporasi, kondensasi, presipitasi) serta cara menjaga kesehatan organ pernapasan dan air bersih.',
          'Hidrosfer & Konservasi Air',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Sistem Tata Surya, Rotasi-Revolusi Bumi dan Rangkaian Listrik',
          'Peserta didik menganalisis sistem tata surya serta dampak rotasi dan revolusi bumi terhadap pergantian siang-malam dan musim.',
          'Planet, Matahari & Orbit Bumi',
        ],
        genap: [
          'Sumber Energi Terbarukan, Sejarah Kemerdekaan dan Peran Indonesia di Dunia',
          'Peserta didik menelaah pemanfaatan energi terbarukan bagi masa depan serta memahami perjuangan kemerdekaan dan kerja sama ASEAN.',
          'Energi Masa Depan & Wawasan Global',
        ],
      },
    ],
  },
  {
    prefix: 'ipas-ket',
    subjectId: 'ipas',
    elemen: 'Keterampilan Proses',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengamati Benda Sekitar Menggunakan Panca Indra (Bentuk, Warna & Tekstur)',
          'Peserta didik mengamati benda di kelas menggunakan panca indra, membandingkan ciri halus-kasar, lalu menceritakan temuannya.',
          'Observasi Panca Indra Fase A',
        ],
        genap: [
          'Pengamatan Sederhana Pertumbuhan Biji Kacang Hijau di Gelas Kapas',
          'Peserta didik menanam biji kacang hijau, menyiram teratur, dan menggambar perubahan tinggi tunas setiap dua hari.',
          'Eksperimen Pertumbuhan Biji',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Menyelidiki Benda Tenggelam dan Terapung dalam Wadah Air',
          'Peserta didik memprediksi dan menguji benda-benda kelas yang terapung atau tenggelam lalu mengelompokkannya ke dalam tabel sederhana.',
          'Uji Terapung & Tenggelam',
        ],
        genap: [
          'Mengamati Arah Bayangan Matahari Pagi, Siang dan Sore di Halaman',
          'Peserta didik mencatat panjang dan arah bayangan tongkat pada jam berbeda lalu menyimpulkan perubahan posisi matahari.',
          'Observasi Bayangan Matahari',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Percobaan Sifat Benda Padat, Cair dan Gas di Lingkungan Kelas',
          'Peserta didik melakukan penyelidikan sederhana untuk membuktikan sifat volume dan bentuk benda padat, cair, serta gas.',
          'Praktikum Sifat Wujud Benda',
        ],
        genap: [
          'Menguji Gaya Gesek dan Gaya Magnet pada Berbagai Permukaan Benda',
          'Peserta didik merancang pengujian tarik-menarik magnet dan gerak mobil mainan di permukaan licin vs kasar.',
          'Eksperimen Magnet & Gaya Gesek',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Percobaan Wujud Zat dan Perubahan Wujud Benda (Mencair–Menguap)',
          'Peserta didik mengamati, memprediksi, melakukan penyelidikan sederhana tentang mencair-membeku-menguap, dan mencatat data hasil percobaan.',
          'Eksperimen Wujud Zat',
        ],
        genap: [
          'Penyelidikan Sifat Cahaya (Merambat Lurus, Memantul & Dibiaskan)',
          'Peserta didik melakukan percobaan menggunakan senter, cermin, dan gelas berisi air untuk membuktikan sifat-sifat cahaya.',
          'Laboratorium Mini Cahaya',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Eksperimen Perpindahan Kalor (Konduksi, Konveksi & Radiasi)',
          'Peserta didik menyelidiki penghantar panas konduktor dan isolator serta mencatat perubahan suhu pada sendok logam dan kayu.',
          'Praktikum Perpindahan Panas',
        ],
        genap: [
          'Proyek Sederhana Energi Terbarukan (Kincir Angin/Air & Filter Air)',
          'Peserta didik merencanakan penyelidikan, merakit prototipe kincir atau penyaring air sederhana, lalu mempresentasikan hasil uji alat.',
          'Praktikum Energi Alternatif',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Merakit Rangkaian Listrik Seri dan Paralel Menggunakan Baterai & Lampu',
          'Peserta didik merancang, merakit, dan membandingkan nyala lampu pada rangkaian listrik seri dan paralel beserta manfaatnya.',
          'Proyek Rangkaian Listrik',
        ],
        genap: [
          'Penyelidikan Dampak Sampah Plastik dan Proyek Komposter Kelas',
          'Peserta didik mengumpulkan data jenis sampah sekolah, menyelidiki penguraian organik, dan menyajikan laporan aksi lingkungan.',
          'Riset Ekologi & Komposter SD',
        ],
      },
    ],
  },

  // =========================================================================
  // 2. MATEMATIKA (5 Elemen × 6 Kelas × 2 Semester = 60 Topik)
  // =========================================================================
  {
    prefix: 'mtk-bil',
    subjectId: 'matematika',
    elemen: 'Bilangan',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Membilang, Mengurutkan dan Penjumlahan Bilangan Cacah 1–20',
          'Peserta didik membilang benda konkret, membaca lambang bilangan 1–20, serta melakukan penjumlahan menggunakan jari dan balok hitung.',
          'Berhitung Konkret Bilangan 1–20',
        ],
        genap: [
          'Penjumlahan dan Pengurangan Bilangan Cacah sampai 50',
          'Peserta didik mengelompokkan puluhan-satuan serta menyelesaikan soal penjumlahan dan pengurangan hingga 50.',
          'Puluhan–Satuan & Operasi Dasar',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Nilai Tempat Ratusan–Puluhan–Satuan dan Operasi Bilangan hingga 100',
          'Peserta didik menentukan nilai tempat bilangan sampai 100 serta membandingkan lebih besar/lebih kecil secara tepat.',
          'Nilai Tempat Bilangan 100',
        ],
        genap: [
          'Perkalian sebagai Penjumlahan Berulang, Pembagian dan Pecahan 1/2 & 1/4',
          'Peserta didik mengenal makna perkalian dan pembagian dasar serta mengenal setengah dan seperempat dari benda utuh.',
          'Perkalian Dasar & Pecahan Awal',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Operasi Hitung Bilangan Cacah sampai 1.000 dan Sifat Komutatif',
          'Peserta didik menyelesaikan penjumlahan, pengurangan bersusun, serta perkalian dan pembagian bilangan cacah hingga 1.000.',
          'Operasi Bilangan 1.000',
        ],
        genap: [
          'Membandingkan Pecahan Sederhana dan Penjumlahan Pecahan Berpenyebut Sama',
          'Peserta didik memodelkan pecahan dengan pita pecahan dan menyelesaikan operasi penjumlahan-pengurangan berpenyebut sama.',
          'Pita Pecahan Fase B',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Pecahan Senilai, Kelipatan Faktor (KPK & FPB) dan Operasi Pecahan',
          'Peserta didik membandingkan, mengurutkan, serta menyelesaikan masalah sehari-hari berkaitan dengan pecahan senilai menggunakan model konkret.',
          'Model Pecahan Visual & KPK/FPB',
        ],
        genap: [
          'Bilangan Desimal Persepuluhan–Perseratusan dan Hubungannya dengan Persen',
          'Peserta didik mengubah pecahan biasa berpenyebut 10 dan 100 menjadi bilangan desimal dan persen dalam konteks belanja.',
          'Desimal & Persen Kontekstual',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Bilangan Cacah hingga 1.000.000, KPK, FPB dan Operasi Pecahan Berbeda Penyebut',
          'Peserta didik memecahkan masalah KPK-FPB serta menjumlahkan dan mengurangkan pecahan campuran berpenyebut berbeda.',
          'KPK–FPB & Pecahan Lanjut',
        ],
        genap: [
          'Perkalian–Pembagian Pecahan, Desimal dan Persentase Diskon',
          'Peserta didik mengubah bentuk pecahan ke desimal maupun persen serta menyelesaikan soal cerita diskon dan perbandingan sehari-hari.',
          'Desimal, Persen & Literasi Finansial',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Operasi Hitung Bilangan Bulat Negatif–Positif dan Pangkat Dua/Tiga',
          'Peserta didik menggunakan garis bilangan untuk memahami bilangan bulat negatif serta menyelesaikan operasi hitung campuran.',
          'Garis Bilangan Bulat & Akar',
        ],
        genap: [
          'Operasi Campuran Pecahan–Desimal–Persen dalam Pemecahan Masalah HOTS',
          'Peserta didik menerapkan konversi dan operasi gabungan pecahan, desimal, serta persen pada studi kasus keuangan dan koperasi sekolah.',
          'Numerasi Terapan Fase C',
        ],
      },
    ],
  },
  {
    prefix: 'mtk-alj',
    subjectId: 'matematika',
    elemen: 'Aljabar',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengenali dan Melanjutkan Pola Gambar Warna–Bentuk Sederhana',
          'Peserta didik meniru dan melanjutkan pola berulang dua hingga tiga bentuk atau warna menggunakan manik-manik dan balok.',
          'Pola Gambar Warna Fase A',
        ],
        genap: [
          'Kalimat Penjumlahan Sederhana dengan Kotak Kosong (? + 3 = 8)',
          'Peserta didik menentukan bilangan yang belum diketahui pada penjumlahan sederhana menggunakan kartu bilangan.',
          'Teka-Teki Kotak Bilangan',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Pola Bilangan Loncat 2, Loncat 5 dan Loncat 10 pada Garis Bilangan',
          'Peserta didik mengidentifikasi aturan loncatan bilangan dan melengkapi barisan bilangan hingga 100.',
          'Pola Loncat Bilangan',
        ],
        genap: [
          'Kesetaraan Kalimat Penjumlahan dan Pengurangan (Timbangan Bilangan)',
          'Peserta didik memahami arti tanda sama dengan (=) sebagai keseimbangan kedua sisi kalimat matematika.',
          'Keseimbangan Kalimat Matematika',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Menentukan Nilai yang Belum Diketahui pada Perkalian & Pembagian Dasar',
          'Peserta didik mencari bilangan pengganti simbol pada kalimat matematika sederhana dan soal cerita tukar-menukar.',
          'Kalimat Matematika Fase B',
        ],
        genap: [
          'Pola Bilangan Berulang dan Pola Susunan Benda Bertingkat',
          'Peserta didik memprediksi suku berikutnya dari pola gambar kancing/korek api dan menuliskan aturannya.',
          'Pola Susunan Benda',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Pola Gambar dan Pola Bilangan Membesar/Mengecil',
          'Peserta didik mengidentifikasi, meniru, serta mengembangkan pola gambar dan barisan bilangan yang melibatkan penjumlahan dan pengurangan.',
          'Pola Bilangan & Penalaran Logis',
        ],
        genap: [
          'Menemukan Aturan Pola Perkalian dan Kalimat Matematika Soal Cerita',
          'Peserta didik menuliskan kalimat matematika untuk masalah belanja dan tabungan serta menyelesaikan variabel sederhana.',
          'Pemodelan Aljabar Sederhana',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Kalimat Matematika Sifat Distributif dan Persamaan Satu Variabel Sederhana',
          'Peserta didik menyederhanakan perhitungan dengan sifat asosiatif-distributif dan menyelesaikan persamaan sederhana dengan huruf/kotak.',
          'Sifat Operasi & Persamaan Dasar',
        ],
        genap: [
          'Perbandingan Senilai Sederhana dan Pola Barisan Aritmetika',
          'Peserta didik menentukan suku ke-n pada pola barisan sederhana serta membandingkan dua besaran sejenis.',
          'Pola Barisan & Perbandingan',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Keseimbangan Persamaan Linear Sederhana dan Pemodelan Soal Cerita',
          'Peserta didik memodelkan masalah sehari-hari ke dalam kalimat aljabar dan menemukan nilai variabel secara sistematis.',
          'Pemodelan Persamaan Fase C',
        ],
        genap: [
          'Rasio, Proporsi dan Skala dalam Resep maupun Peta',
          'Peserta didik menentukan nilai yang belum diketahui pada kalimat matematika serta menerapkan konsep rasio dalam resep dan peta skala.',
          'Rasio Kontekstual Fase C',
        ],
      },
    ],
  },
  {
    prefix: 'mtk-uku',
    subjectId: 'matematika',
    elemen: 'Pengukuran',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Membandingkan Panjang, Tinggi dan Berat dengan Satuan Tidak Baku',
          'Peserta didik membandingkan benda lebih panjang-pendek dan berat-ringan menggunakan jengkal, langkah, dan korek api.',
          'Ukur Tidak Baku Fase A',
        ],
        genap: [
          'Mengenal Waktu Siang–Malam, Hari, Bulan dan Membaca Jam Tepat',
          'Peserta didik mengurutkan nama hari/bulan dan membaca jarum jam tepat (pukul 07.00, 09.00) dalam rutinitas harian.',
          'Mengenal Waktu & Jam Tepat',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Mengukur Panjang Benda dengan Penggaris (cm) dan Berat (kg/gram)',
          'Peserta didik menggunakan penggaris cm dan timbangan pasar untuk mengukur panjang pensil serta berat buah.',
          'Penggaris cm & Timbangan Dasar',
        ],
        genap: [
          'Membaca Jam Setengah (30 Menit) dan Menentukan Lama Kegiatan',
          'Peserta didik membaca jarum jam setengah jam serta menghitung durasi kegiatan bermain dan belajar.',
          'Durasi Waktu & Jam Setengah',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Pengukuran Panjang, Berat dan Satuan Waktu Baku (m–cm, kg–g, Jam–Menit)',
          'Peserta didik mengukur panjang dengan meteran, berat dengan timbangan, serta mengonversi satuan jam, menit, cm, dan kg.',
          'Alat Ukur & Konversi Satuan',
        ],
        genap: [
          'Mengukur Luas dan Volume Benda Menggunakan Persegi & Gelas Satuan',
          'Peserta didik menentukan luas permukaan meja dengan ubin persegi satuan dan kapasitas wadah dengan gelas takar.',
          'Luas & Volume Satuan Awal',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Pengukuran Luas & Volume Satuan Baku (cm², m², Liter & Mililiter)',
          'Peserta didik mengonversi satuan luas dan volume cair serta memecahkan masalah pengisian air dalam kehidupan sehari-hari.',
          'Satuan Baku Luas & Volume',
        ],
        genap: [
          'Keliling, Luas Bangun Datar dan Mengukur Besar Sudut dengan Busur',
          'Peserta didik mengukur keliling dan luas persegi, persegi panjang, segitiga, serta mengukur sudut lancip, siku-siku, dan tumpul.',
          'Pengukuran Geometri & Busur',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Keliling Gabungan Bangun Datar dan Besar Sudut pada Segitiga/Segiempat',
          'Peserta didik menghitung keliling serta luas bangun datar gabungan (trapesium, jajargenjang, layang-layang) secara akurat.',
          'Luas Bangun Datar Lanjut',
        ],
        genap: [
          'Mengukur Kecepatan, Jarak dan Waktu serta Volume Kubus–Balok',
          'Peserta didik menghitung volume kubus dan balok menggunakan kubus satuan serta hubungan jarak, kecepatan, dan waktu.',
          'Volume Ruang & Kecepatan',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Keliling dan Luas Lingkaran serta Bangun Datar Gabungan',
          'Peserta didik menurunkan nilai phi (π) melalui pengukuran benda bundar dan menghitung luas serta keliling lingkaran.',
          'Eksplorasi Keliling & Luas Lingkaran',
        ],
        genap: [
          'Luas Permukaan dan Volume Tabung, Prisma serta Kerucut Kontekstual',
          'Peserta didik menentukan luas permukaan dan volume bangun ruang sisi lengkung maupun prisma untuk proyek kemasan.',
          'Geometri Pengukuran Fase C',
        ],
      },
    ],
  },
  {
    prefix: 'mtk-geo',
    subjectId: 'matematika',
    elemen: 'Geometri',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengenal Segitiga, Segiempat dan Lingkaran pada Benda di Kelas',
          'Peserta didik mengelompokkan benda berdasarkan bentuk dasar segitiga, segiempat, dan lingkaran melalui permainan mencocokkan.',
          'Bentuk Dasar Bangun Datar',
        ],
        genap: [
          'Mengenal Bangun Ruang Bola, Kubus dan Tabung serta Posisi Benda',
          'Peserta didik membedakan benda berbentuk bola, dadu/kubus, dan kaleng/tabung serta posisi atas-bawah-kiri-kanan.',
          'Bangun Ruang Awal & Posisi',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Mengurai dan Menyusun Tangram (Komposisi Bangun Datar)',
          'Peserta didik menyusun potongan segitiga dan persegi menjadi bentuk hewan atau rumah kreatif melalui tangram berwarna.',
          'Tangram & Dekomposisi Bentuk',
        ],
        genap: [
          'Mengenal Ruas Garis, Sisi dan Titik Sudut pada Bangun Datar & Ruang',
          'Peserta didik menghitung banyaknya ruas garis, sisi, dan titik sudut dari model bangun datar serta balok sederhana.',
          'Sisi & Titik Sudut Fase A',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Jenis-Jenis Garis (Sejajar, Berpotongan, Tegak Lurus) dan Jenis Sudut',
          'Peserta didik menggambar garis sejajar dan tegak lurus serta membedakan sudut siku-siku, lancip, dan tumpul.',
          'Garis & Jenis-Jenis Sudut',
        ],
        genap: [
          'Sifat-Sifat Persegi, Persegi Panjang dan Jenis Segitiga Berdasarkan Sisi',
          'Peserta didik mengidentifikasi sifat panjang sisi dan sudut pada persegi, persegi panjang, serta segitiga sama sisi/kaki.',
          'Sifat Bangun Datar Fase B',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Ciri-Ciri Segi Banyak Beraturan, Simetri Lipat dan Simetri Putar',
          'Peserta didik mendeskripsikan sifat segi banyak beraturan-tak beraturan serta menemukan sumbu simetri lipat pada benda kertas.',
          'Eksplorasi Segi Banyak & Simetri',
        ],
        genap: [
          'Komposisi, Dekomposisi Bangun Datar dan Pengubinan (Teselasi)',
          'Peserta didik merancang pola pengubinan lantai tanpa celah menggunakan kombinasi segitiga, persegi, dan segi enam.',
          'Pengubinan & Dekomposisi',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Karakteristik Kubus, Balok, Prisma dan Sistem Koordinat Denah Kelas',
          'Peserta didik membandingkan unsur rusuk, sisi, dan diagonal ruang serta membaca posisi objek pada petak koordinat.',
          'Sifat Bangun Ruang & Koordinat',
        ],
        genap: [
          'Mengonstruksi Kubus, Balok dan Jaring-Jaring Bangun Ruang',
          'Peserta didik mengonstruksi bangun ruang kubus, balok, dan prisma dari jaring-jaring karton serta menganalisis bagiannya.',
          'Jaring-Jaring Bangun Ruang 3D',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Unsur-Unsur Lingkaran, Limas, Tabung dan Kerucut serta Jaringnya',
          'Peserta didik mengidentifikasi jari-jari, diameter, apotema pada lingkaran serta mengenali jaring-jaring limas dan tabung.',
          'Lingkaran & Bangun Ruang Lanjut',
        ],
        genap: [
          'Visualisasi Spasial Susunan Kubus Satuan dan Transformasi Refleksi',
          'Peserta didik menggambar tampak depan, samping, dan atas dari tumpukan kubus satuan serta mencerminkan bangun pada bidang koordinat.',
          'Visualisasi Spasial 3D Fase C',
        ],
      },
    ],
  },
  {
    prefix: 'mtk-dat',
    subjectId: 'matematika',
    elemen: 'Analisis Data dan Peluang',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengelompokkan Benda dan Mengurutkan Data Sederhana (Buah/Warna Favorit)',
          'Peserta didik mengelompokkan mainan atau kartu berdasarkan warna/ukuran lalu menghitung jumlah tiap kelompok.',
          'Sortir & Hitung Data Awal',
        ],
        genap: [
          'Membaca Diagram Gambar (Piktogram) Sederhana Skala 1:1',
          'Peserta didik menghitung gambar bintang/apel pada piktogram sederhana untuk menentukan pilihan terbanyak di kelas.',
          'Piktogram Sederhana Kelas I',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Mencatat Data Kelas Menggunakan Turus (Tally) dan Tabel Sederhana',
          'Peserta didik mewawancarai 10 teman tentang jajanan atau hobi lalu mencatat jawabannya memakai garis turus.',
          'Survei Turus Siswa Kelas II',
        ],
        genap: [
          'Menyajikan dan Membandingkan Piktogram Hasil Survei Kelas',
          'Peserta didik menempelkan stiker ikon menjadi piktogram dan menjawab selisih kategori terbanyak dan paling sedikit.',
          'Menyusun Piktogram Kelas II',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Mengumpulkan Data dengan Turus dan Membaca Tabel Frekuensi',
          'Peserta didik mengumpulkan data tinggi badan atau alat transportasi ke sekolah dan merangkumnya ke tabel frekuensi.',
          'Tabel Frekuensi Fase B',
        ],
        genap: [
          'Menyajikan Data dalam Diagram Batang Vertikal Sederhana',
          'Peserta didik menggambar batang berwarna sesuai tinggi frekuensi dan membaca informasi dari diagram batang.',
          'Diagram Batang Awal',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Mengumpulkan Data dan Membaca Piktogram Berskala & Diagram Batang',
          'Peserta didik mengumpulkan data dari teman sekelas, menyajikannya ke diagram batang berskala, serta menafsirkan isinya.',
          'Statistik Visual Siswa SD',
        ],
        genap: [
          'Membandingkan Dua Kumpulan Data pada Diagram Batang Ganda Sederhana',
          'Peserta didik membandingkan data peminjaman buku perpustakaan semester 1 dan 2 melalui grafik batang berwarna.',
          'Analisis Grafik Batang',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Menyajikan Data dalam Diagram Garis dan Menentukan Modus Data',
          'Peserta didik mencatat suhu harian atau berat badan berkala ke diagram garis dan menentukan nilai yang paling sering muncul.',
          'Diagram Garis & Modus',
        ],
        genap: [
          'Menghitung Rata-Rata (Mean), Median dan Membaca Diagram Lingkaran',
          'Peserta didik menghitung nilai rata-rata ulangan dan nilai tengah (median) dari sekumpulan data nilai siswa.',
          'Mean, Median & Modus',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Menafsirkan Diagram Lingkaran Persen dan Pengolahan Statistik Kelas',
          'Peserta didik membaca serta mengonversi data persen pada diagram lingkaran menjadi jumlah nyata dalam konteks hobi siswa.',
          'Diagram Lingkaran Persentase',
        ],
        genap: [
          'Menentukan Peluang Kejadian dengan Permainan Dadu & Koin',
          'Peserta didik menentukan skala peluang (pasti, mungkin, tidak mungkin) melalui eksperimen melempar koin dan dadu secara jujur.',
          'Eksperimen Peluang Fase C',
        ],
      },
    ],
  },

  // =========================================================================
  // 3. BAHASA INDONESIA (4 Elemen × 6 Kelas × 2 Semester = 48 Topik)
  // =========================================================================
  {
    prefix: 'bi-sim',
    subjectId: 'bahasa-indonesia',
    elemen: 'Menyimak',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Menyimak Bunyi Huruf, Suku Kata (ba-bi-bu-be-bo) dan Instruksi Satu Langkah',
          'Peserta didik menyimak pengucapan bunyi huruf dan perintah sederhana guru lalu merespons secara lisan maupun gerakan.',
          'Bunyi Huruf & Simak Awal',
        ],
        genap: [
          'Menyimak Dongeng Fabel Pendek dan Menyebutkan Nama Tokohnya',
          'Peserta didik menyimak cerita fabel yang dibacakan guru lalu menjawab siapa tokoh baik dan pesan ceritanya.',
          'Dongeng Fabel Anak Kelas I',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Menyimak Cerita Tentang Perasaan dan Instruksi Dua–Tiga Langkah',
          'Peserta didik memahami isi cerita pendek tentang rasa senang/sedih serta menjalankan urutan petunjuk permainan kelas.',
          'Cerita Perasaan & Instruksi',
        ],
        genap: [
          'Menyimak Informasi Fakta Hewan dan Pesan Singkat dari Audio/Video',
          'Peserta didik mencatat kata kunci dari rekaman pendek mengenai kebiasaan hewan peliharaan secara fokus.',
          'Simak Informasi Fakta Fase A',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Menyimak Cerita Pengalaman Teman dan Menemukan Unsur Tokoh–Latar',
          'Peserta didik menyimak cerita lisan teman sebaya dan menyebutkan tokoh, tempat kejadian, serta alur peristiwanya.',
          'Unsur Cerita Lisan Fase B',
        ],
        genap: [
          'Menyimak Petunjuk Cara Membuat Karya Sederhana (Teks Prosedur Lisan)',
          'Peserta didik menyimak urutan langkah pembuatan kerajinan dari guru dan mengurutkannya kembali dengan tepat.',
          'Simak Prosedur Runtut',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Menyimak Teks Eksplanasi Lisan dan Instruksi Runtut',
          'Peserta didik menyimak informasi lisan dengan saksama, mencatat gagasan kunci, dan melaksanakan instruksi bertahap secara tepat.',
          'Simak Aktif & Peta Pikiran',
        ],
        genap: [
          'Menyimak Laporan Perjalanan dan Wawancara Tokoh Masyarakat',
          'Peserta didik menuliskan 5W+1H dari rekaman wawancara tokoh masyarakat sekitar dengan teliti.',
          'Simak Wawancara 5W+1H',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Menyimak Informasi Iklan Layanan Masyarakat dan Berita Sekolah',
          'Peserta didik mengidentifikasi tujuan pesan serta membedakan informasi penting dan pelengkap dari tayangan berita anak.',
          'Simak Berita & Pesan Iklan',
        ],
        genap: [
          'Menyimak Cerita Rakyat Nusantara dan Pesan Moralnya',
          'Peserta didik mengidentifikasi tokoh, watak, konflik, dan nilai budi pekerti dari cerita rakyat audio atau pembacaan guru.',
          'Cerita Rakyat & Nilai Karakter',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Menyimak Teks Biografi Tokoh Pahlawan dan Pidato Inspiratif',
          'Peserta didik menyimpulkan keteladanan tokoh dan argumen utama pembicara dari rekaman biografi atau pidato singkat.',
          'Simak Biografi & Keteladanan',
        ],
        genap: [
          'Menyimak Debat Ringan Ramah Anak dan Merangkum Sudut Pandang',
          'Peserta didik mencatat alasan pro dan kontra secara objektif dari diskusi panel singkat antar kelompok siswa.',
          'Simak Kritis Multi-Perspektif',
        ],
      },
    ],
  },
  {
    prefix: 'bi-bac',
    subjectId: 'bahasa-indonesia',
    elemen: 'Membaca dan Memirsa',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Membaca Suku Kata Terbuka dan Kalimat Sederhana Bergambar',
          'Peserta didik mengeja serta membaca kata bergambar berpola KV-KV dan memahami kalimat pendek dengan ceria.',
          'Membaca Permulaan Bergambar',
        ],
        genap: [
          'Membaca Cerita Pendek Bertanda Titik–Tanya dan Memahami Gambar Sampul',
          'Peserta didik membaca nyaring kalimat berakhiran tanda titik dan tanda tanya serta menebak isi buku dari gambarnya.',
          'Membaca Nyaring & Tanda Baca',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Membaca Lancar Bacaan Sehari-Hari dan Mengenal Kosakata Baru',
          'Peserta didik membaca teks pendek dengan lafal wajar serta mencari arti kata baru dari gambar konteks cerita.',
          'Kosakata Baru & Baca Lancar',
        ],
        genap: [
          'Memirsa Poster Peraturan Kelas dan Menemukan Informasi Tersurat',
          'Peserta didik mengamati gambar seri dan poster aturan sekolah lalu menjawab pertanyaan siapa, apa, dan di mana.',
          'Literasi Poster & Gambar Seri',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Membaca Teks Fiksi–Nonfiksi dan Menemukan Arti Kata melalui Kamus',
          'Peserta didik membedakan bacaan cerita dan pengetahuan serta menggunakan kamus bergambar untuk mencari makna kata.',
          'Fiksi vs Nonfiksi & Kamus',
        ],
        genap: [
          'Membaca Puisi Anak dan Memirsa Denah Lokasi Lingkungan Sekolah',
          'Peserta didik membaca puisi dengan penghayatan dan menafsirkan arah lokasi penting pada denah bergambar.',
          'Puisi Anak & Denah Visual',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Teks Narasi, Ide Pokok dan Kalimat Transitif–Intransitif',
          'Peserta didik menemukan ide pokok dan ide pendukung paragraf serta membedakan kalimat transitif dan intransitif pada bacaan.',
          'Literasi Bacaan & Tata Kalimat',
        ],
        genap: [
          'Membaca Teks Informatif Sejarah Uang dan Kalimat Efektif',
          'Peserta didik menyimpulkan isi teks informatif serta mengidentifikasi kata berimbuhan me- dan ber- secara tepat.',
          'Teks Informatif & Imbuhan',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Memahami Teks Eksposisi, Imbuhan Pe-/Ter- dan Unsur Intrinsik Cerita',
          'Peserta didik menganalisis amanat, latar, serta alur cerita anak dan memaknai imbuhan pembentuk kata sifat/benda.',
          'Unsur Intrinsik & Eksposisi',
        ],
        genap: [
          'Memirsa Infografis, Teks Fakta vs Opini dan Majas Metafora–Personifikasi',
          'Peserta didik membedakan kalimat fakta dan opini dalam iklan/infografis serta memaknai majas dalam puisi dan prosa.',
          'Literasi Visual & Kritis Media',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Membaca Teks Eksplanasi Ilmiah dan Menemukan Makna Tersirat',
          'Peserta didik menganalisis hubungan sebab-akibat pada teks eksplanasi fenomena alam serta menyimpulkan pesan tersirat.',
          'Teks Eksplanasi & Inferensi',
        ],
        genap: [
          'Membandingkan Dua Teks Berita & Memirsa Grafik Laporan Penelitian SD',
          'Peserta didik mengevaluasi kebenaran informasi antar sumber bacaan dan menyimpulkan isi infografis statistik remaja.',
          'Literasi Kritis Lintas Teks',
        ],
      },
    ],
  },
  {
    prefix: 'bi-ber',
    subjectId: 'bahasa-indonesia',
    elemen: 'Berbicara dan Mempresentasikan',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Memperkenalkan Diri, Keluarga dan Pengalaman Bermain Secara Santun',
          'Peserta didik berani berbicara menyebutkan nama, hobi, dan anggota keluarga di depan teman dengan suara jelas.',
          'Perkenalan Diri Percaya Diri',
        ],
        genap: [
          'Menceritakan Gambar Seri dan Mengucapkan Kata Ajaib (Tolong, Maaf, Terima Kasih)',
          'Peserta didik menceritakan urutan gambar seri sederhana dan mempraktikkan kalimat santun dalam dialog bermain peran.',
          'Dialog Santun & Gambar Seri',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Bercerita Pengalaman Liburan dan Menyampaikan Pendapat dengan Jelas',
          'Peserta didik menceritakan peristiwa berkesan secara runtut (awal-tengah-akhir) dengan ekspresi wajah ramah.',
          'Bercerita Pengalaman Runtut',
        ],
        genap: [
          'Mempresentasikan Gambar Poster Kebersihan Kelas Secara Berpasangan',
          'Peserta didik mempresentasikan hasil gambar bersama teman dengan bahasa sopan dan menghargai pendengar.',
          'Presentasi Pasangan Fase A',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Wawancara Sederhana dan Diskusi Santun dalam Kelompok',
          'Peserta didik melakukan wawancara singkat dengan daftar pertanyaan 5W+1H serta menyampaikan hasil temuan secara santun.',
          'Komunikasi Aktif & Wawancara',
        ],
        genap: [
          'Bermain Peran Percakapan dan Membacakan Puisi di Depan Kelas',
          'Peserta didik memperagakan dialog tokoh cerita dengan intonasi, jeda, dan gerak tubuh yang sesuai.',
          'Ekspresi Drama & Puisi',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Berdiskusi Kelompok Aktif dan Menanggapi Pendapat Teman Secara Santun',
          'Peserta didik menyampaikan gagasan beserta alasan singkat dalam forum diskusi kelas tanpa memotong pembicaraan.',
          'Forum Diskusi Santun SD',
        ],
        genap: [
          'Mempresentasikan Hasil Proyek/Laporan Pengamatan dengan Alat Bantu Visual',
          'Peserta didik menyajikan hasil laporan pengamatan menggunakan bagan atau gambar tempel secara terstruktur.',
          'Presentasi Laporan Visual',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Berbalas Pantun Nusantara dan Melakukan Wawancara Narasumber Sekolah',
          'Peserta didik melisankan pantun nasihat berpasangan dengan rima tepat serta melaporkan hasil wawancara petugas sekolah.',
          'Berbalas Pantun & Reportase',
        ],
        genap: [
          'Menyajikan Ringkasan Buku Favorit (Book Talk) dengan Bahasa Persuasif',
          'Peserta didik mengulas buku bacaan menarik untuk mengajak teman membaca melalui presentasi 3 menit.',
          'Book Talk & Ulasan Buku',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Mempresentasikan Proposal Proyek Kelas dan Diskusi Pemecahan Masalah',
          'Peserta didik memaparkan rencana kegiatan bakti sosial/kebun kelas lengkap dengan argumen dan pembagian peran.',
          'Presentasi Proposal Siswa',
        ],
        genap: [
          'Pidato Persuasif Bertema Kepedulian Lingkungan & Perpisahan Sekolah',
          'Peserta didik menyusun kerangka pidato persuasif dan menyampaikannya di depan kelas dengan intonasi, ekspresi, dan artikulasi jelas.',
          'Retorika & Pidato Siswa SD',
        ],
      },
    ],
  },
  {
    prefix: 'bi-tul',
    subjectId: 'bahasa-indonesia',
    elemen: 'Menulis',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Menulis Huruf Kapital–Kecil, Nama Diri dan Menyalin Kata Sederhana',
          'Peserta didik memegang pensil dengan posisi benar dan menulis nama diri serta kata berpola dua suku kata secara rapi.',
          'Menulis Permulaan Rapi',
        ],
        genap: [
          'Menulis Kalimat Sederhana dari Gambar dengan Huruf Kapital & Titik',
          'Peserta didik menyusun kalimat berita pendek (S-P-O) berdasarkan gambar kegiatan pagi hari dengan spasi teratur.',
          'Kalimat Sederhana Bergambar',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Menulis Kalimat Tegak Bersambung dan Penggunaan Huruf Kapital (Nama Orang/Hari)',
          'Peserta didik menulis kalimat pendek memakai huruf tegak bersambung serta memperhatikan kapital di awal kalimat.',
          'Tegak Bersambung & Kapital',
        ],
        genap: [
          'Menulis Karangan Pendek Pengalaman Bersama Keluarga (3–5 Kalimat)',
          'Peserta didik merangkai 3 sampai 5 kalimat menjadi paragraf cerita pendek tentang kegiatan akhir pekan.',
          'Paragraf Pengalaman Kelas II',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Menulis Kalimat Langsung–Tidak Langsung dan Tanda Koma pada Perincian',
          'Peserta didik menyusun paragraf cerita yang memadukan dialog sederhana dengan penggunaan tanda petik dan koma tepat.',
          'Tanda Baca Dialog & Koma',
        ],
        genap: [
          'Menulis Kartu Pos / Surat Pribadi Singkat dan Ringkasan Bacaan',
          'Peserta didik menuliskan surat sahabat pena atau kartu ucapan bertema hari guru dengan bahasa akrab dan santun.',
          'Menulis Surat & Ringkasan',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Menulis Teks Deskripsi dan Pengalaman Pribadi dengan EYD V',
          'Peserta didik menulis paragraf deskripsi yang hidup menggunakan huruf kapital, tanda baca tepat, dan kosakata baku EYD V.',
          'Menulis Deskriptif & EYD V',
        ],
        genap: [
          'Menulis Teks Laporan Hasil Pengamatan dan Kalimat Majemuk Setara',
          'Peserta didik menggabungkan kalimat menggunakan konjungsi (dan, tetapi, lalu) dalam laporan kunjungan perpustakaan.',
          'Laporan & Kalimat Majemuk',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Menulis Surat Undangan Resmi/Pribadi dan Ringkasan Teks Eksplanasi',
          'Peserta didik menyusun bagian-bagian surat resmi kegiatan sekolah serta merangkum pokok teks eksplanasi.',
          'Surat Resmi & Rangkuman',
        ],
        genap: [
          'Menulis Teks Prosedur Kreatif dan Pantun Nasihat',
          'Peserta didik menulis langkah-langkah teks prosedur membuat karya/makanan sehat serta merangkai pantun bersajak a-b-a-b.',
          'Teks Prosedur & Sastra Pantun',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Mengisi Formulir Pendaftaran, Daftar Riwayat Hidup dan Teks Biografi Singkat',
          'Peserta didik mengisi formulir lomba dengan data akurat serta menulis biografi singkat tokoh inspiratif.',
          'Formulir & Penulisan Biografi',
        ],
        genap: [
          'Menulis Naskah Pidato Persuasif, Esai Opini Pelajar dan Cerpen Anak',
          'Peserta didik menyusun naskah pidato lengkap (pembuka, isi argumen, penutup ajakan) atau cerpen bertema persahabatan.',
          'Naskah Pidato & Cerpen Fase C',
        ],
      },
    ],
  },

  // =========================================================================
  // 4. PENDIDIKAN PANCASILA (4 Elemen × 6 Kelas × 2 Semester = 48 Topik)
  // =========================================================================
  {
    prefix: 'pkn-pan',
    subjectId: 'pancasila',
    elemen: 'Pancasila',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengenal Lambang Garuda Pancasila dan Warna Bendera Merah Putih',
          'Peserta didik mengenali burung Garuda Pancasila sebagai lambang negara dan menyebutkan kelima simbol sila Pancasila.',
          'Garuda & 5 Simbol Sila Awal',
        ],
        genap: [
          'Menyebutkan Bunyi Sila 1–5 dan Contoh Perbuatan Baik di Rumah',
          'Peserta didik melafalkan sila ke-1 sampai ke-5 Pancasila dengan benar dan mencontohkan sikap berdoa serta berbagi.',
          'Lafal Pancasila & Sikap Baik',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Menghubungkan Simbol Sila Pancasila dengan Nilai Jujur dan Saling Menyayangi',
          'Peserta didik memasangkan lima gambar simbol pada perisai Garuda dengan contoh perilaku kasih sayang di kelas.',
          'Simbol & Perilaku Sila Kelas II',
        ],
        genap: [
          'Bekerja Sama dalam Kebersamaan Keluarga dan Teman Sebaya',
          'Peserta didik mempraktikkan hidup rukun, berbagi alat tulis, dan menolong teman sesuai nilai kemanusiaan dan persatuan.',
          'Hidup Rukun & Tolong-Menolong',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Makna Lambang Perisai Garuda dan Penerapan Sila 1–3 di Sekolah',
          'Peserta didik menjelaskan arti jumlah bulu Garuda serta membiasakan toleransi beribadah dan cinta produk teman.',
          'Makna Garuda & Sila 1–3',
        ],
        genap: [
          'Musyawarah Sederhana Memilih Ketua Kelompok dan Sikap Adil',
          'Peserta didik menerapkan sila ke-4 dan ke-5 dengan menghargai pendapat saat memilih permainan kelas secara adil.',
          'Musyawarah & Keadilan Kelas',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Makna Sila-Sila Pancasila dan Sejarah Perumusannya oleh Para Pendiri Bangsa',
          'Peserta didik menjelaskan keterkaitan simbol Garuda Pancasila dengan makna sila 1–5 serta meneladani sikap musyawarah tokoh bangsa.',
          'Garuda Pancasila & Teladan Bangsa',
        ],
        genap: [
          'Penerapan Nilai Pancasila dalam Menyelesaikan Masalah di Masyarakat',
          'Peserta didik menganalisis studi kasus kehidupan bertetangga yang mencerminkan keseimbangan lima sila Pancasila.',
          'Implementasi Sila di Masyarakat',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Kedudukan Pancasila sebagai Dasar Negara dan Pandangan Hidup Bangsa',
          'Peserta didik menelaah keterhubungan antar-sila Pancasila sebagai satu kesatuan utuh dalam kehidupan berbangsa.',
          'Pancasila Pandangan Hidup',
        ],
        genap: [
          'Gotong Royong dan Musyawarah Mufakat di Lingkungan Sekolah',
          'Peserta didik mempraktikkan pengambilan keputusan melalui musyawarah mufakat dan kegiatan gotong royong membersihkan kelas.',
          'Musyawarah & Gotong Royong',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Nilai-Nilai Luhur Pancasila dalam Praktik Kepemimpinan Pelajar',
          'Peserta didik merancang proyek kepemimpinan siswa SD yang berlandaskan ketuhanan, keadilan sosial, dan kemanusiaan.',
          'Kepemimpinan Berkarakter Pancasila',
        ],
        genap: [
          'Menjaga Ideologi Pancasila di Era Digital dan Etika Bermedia Sosial',
          'Peserta didik menganalisis sikap bijak, anti-hoaks, dan santun berkomunikasi digital sebagai wujud pengamalan Pancasila.',
          'Pancasila & Etika Digital',
        ],
      },
    ],
  },
  {
    prefix: 'pkn-uud',
    subjectId: 'pancasila',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengenal Aturan Sederhana di Rumah (Bangun Pagi, Merapikan Mainan)',
          'Peserta didik menyebutkan aturan keluarga di rumah dan memahami alasan mengapa aturan membuat rumah menjadi nyaman.',
          'Aturan Rumah Nyaman Kelas I',
        ],
        genap: [
          'Mematuhi Tata Tertib Kelas dan Antre Bergantian dengan Teman',
          'Peserta didik membiasakan datang tepat waktu, membuang sampah pada tempatnya, dan antre saat mencuci tangan.',
          'Tata Tertib & Antre Sekolah',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Membuat Kesepakatan Aturan Kelas Bersama dan Sikap Bertanggung Jawab',
          'Peserta didik menyusun daftar aturan kelas ramah anak bersama guru dan menaati jadwal piket kebersihan.',
          'Kesepakatan Aturan Kelas II',
        ],
        genap: [
          'Mengenal Hak Anak Bermain–Belajar dan Kewajiban Membantu Orang Tua',
          'Peserta didik membedakan hal yang menjadi hak anak di rumah dengan kewajiban ringan membantu keluarga.',
          'Hak & Kewajiban Awal Kelas II',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Aturan Tertulis, Norma Kesopanan dan Kesadaran Tertib',
          'Peserta didik mengidentifikasi perbedaan aturan di rumah, sekolah, dan masyarakat serta menaatinya dengan penuh kesadaran.',
          'Norma, Aturan & Disiplin Positif',
        ],
        genap: [
          'Konsekuensi Pelanggaran Aturan Lalu Lintas dan Tata Tertib Umum',
          'Peserta didik memahami arti rambu penyeberangan serta pentingnya menaati antrean di fasilitas umum.',
          'Tertib Umum & Keselamatan Jalan',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Macam-Macam Norma Masyarakat (Agama, Kesusilaan, Kesopanan & Hukum)',
          'Peserta didik membandingkan empat jenis norma beserta contoh penerapan dan sanksi sosial maupun hukumnya.',
          '4 Norma Kehidupan Bermasyarakat',
        ],
        genap: [
          'Keseimbangan Hak dan Kewajiban sebagai Pelajar & Warga Negara',
          'Peserta didik membedakan hak dan kewajiban di rumah serta sekolah dan menunjukkan tanggung jawab sebelum menuntut hak.',
          'Hak & Kewajiban Anak Indonesia',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Norma Hukum Negara dan Hak Warga Negara menurut UUD 1945',
          'Peserta didik mengenal hak memperoleh pendidikan, perlindungan hukum, dan kewajiban menaati peraturan perundangan.',
          'Konstitusi & Hak Warga Negara',
        ],
        genap: [
          'Merancang Peraturan Kelas Demokratis dan Penyelesaian Konflik Damai',
          'Peserta didik melakukan simulasi penyusunan tata tertib sekolah yang adil dan anti-kekerasan.',
          'Tata Tertib Demokratis Fase C',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Sejarah Singkat Perumusan UUD 1945 dan Hak Asasi Anak Indonesia',
          'Peserta didik mengenal proses lahirnya konstitusi Indonesia serta implementasi hak dan kewajiban anak dalam masyarakat.',
          'Sejarah Konstitusi & Hak Anak',
        ],
        genap: [
          'Kewajiban Bela Negara Pelajar, Membayar Pajak Orang Tua & Tertib Hukum',
          'Peserta didik menyimpulkan peran warga negara taat hukum bagi pembangunan fasilitas publik dan kemajuan bangsa.',
          'Warga Negara Taat Konstitusi',
        ],
      },
    ],
  },
  {
    prefix: 'pkn-bhi',
    subjectId: 'pancasila',
    elemen: 'Bhinneka Tunggal Ika',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengenal Identitas Diri, Hobi dan Ciri Fisik Unik Setiap Teman',
          'Peserta didik mengenali nama lengkap, kegemaran, serta keunikan teman sekelas tanpa mengejek perbedaan.',
          'Aku & Temanku Unik Kelas I',
        ],
        genap: [
          'Berteman dengan Siapa Saja dan Menghargai Perbedaan Kegemaran',
          'Peserta didik mau bermain dan berbagi dengan teman yang memiliki warna kulit, rambut, atau hobi berbeda.',
          'Pertemanan Tanpa Membeda-Bedakan',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Mengenal Keragaman Bahasa Sapaan dan Makanan Daerah di Indonesia',
          'Peserta didik menyebutkan contoh makanan khas daerah asal teman dan mengucapkan salam sapaan dengan ramah.',
          'Salam & Kuliner Nusantara',
        ],
        genap: [
          'Menghargai Perbedaan Agama dan Hari Besar Keagamaan di Kelas',
          'Peserta didik bersikap tenang ketika teman berdoa dan memberi ucapan selamat hari raya dengan tulus.',
          'Rukun Antarumat Sejak Dini',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Mengenal Semboyan Bhinneka Tunggal Ika dan Pakaian Adat Nusantara',
          'Peserta didik mengenal asal semboyan Bhinneka Tunggal Ika serta mencocokkan pakaian adat beberapa provinsi.',
          'Bhinneka & Busana Adat',
        ],
        genap: [
          'Manfaat Kebersamaan dalam Keberagaman Suku dan Permainan Daerah',
          'Peserta didik mempraktikkan sikap saling membantu meskipun berasal dari suku atau latar belakang budaya berbeda.',
          'Harmoni Budaya & Permainan',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Identitas Diri dan Menghargai Keberagaman Suku, Rumah Adat & Budaya',
          'Peserta didik mengenali pakaian adat, rumah adat, dan bahasa daerah di Indonesia sebagai kekayaan yang patut dihargai bersama.',
          'Mozaik Budaya Nusantara',
        ],
        genap: [
          'Pelestarian Bahasa Daerah dan Kesenian Tradisional di Tengah Modernisasi',
          'Peserta didik menyusun proyek mini pengenalan alat musik atau tarian adat dari berbagai pulau di Indonesia.',
          'Lestarikan Budaya Daerah',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Keberagaman Kondisi Sosial Budaya Ekonomi sebagai Kekuatan Bangsa',
          'Peserta didik menghargai keragaman profesi masyarakat sekitar serta kontribusinya bagi kehidupan sehari-hari.',
          'Keragaman Profesi & Budaya',
        ],
        genap: [
          'Sikap Toleransi dan Anti-Perundungan (Anti-Bullying) di Sekolah',
          'Peserta didik mempraktikkan toleransi antarumat beragama dan antarsuku serta menolak segala bentuk perundungan di sekolah.',
          'Sekolah Ramah & Toleransi',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Menjaga Persatuan Bangsa melalui Dialog Budaya dan Empati Sosial',
          'Peserta didik menganalisis solusi damai untuk mencegah prasangka atau konflik sosial akibat perbedaan budaya.',
          'Empati & Dialog Multikultural',
        ],
        genap: [
          'Festival Kebinekaan Sekolah: Merayakan Kekayaan Indonesia di Dunia',
          'Peserta didik merancang pameran kebinekaan sekolah yang menumbuhkan kebanggaan sebagai generasi penerus Nusantara.',
          'Festival Bhinneka Tunggal Ika',
        ],
      },
    ],
  },
  {
    prefix: 'pkn-nkri',
    subjectId: 'pancasila',
    elemen: 'Negara Kesatuan Republik Indonesia (NKRI)',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengenal Lingkungan Rumah, Ruang Kelas dan Alamat Tempat Tinggal',
          'Peserta didik menyebutkan alamat rumah, bagian ruangan sekolah, dan tetangga terdekat dengan percaya diri.',
          'Lingkungan Rumah & Sekolahku',
        ],
        genap: [
          'Menjaga Kebersihan Ruang Kelas dan Taman Sekolah Bersama',
          'Peserta didik berpartisipasi menyiram tanaman sekolah serta menjaga barang milik kelas agar tetap rapi dan awet.',
          'Cinta Lingkungan Sekolah Kelas I',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Bentuk Kerja Sama Warga RT/Desa dan Saling Menjaga Keamanan Lingkungan',
          'Peserta didik mengenal contoh kegiatan kerja bakti lingkungan rumah dan pentingnya menyapa tetangga dengan sopan.',
          'Kerja Bakti & Rukun Tetangga',
        ],
        genap: [
          'Mengenal Lagu Kebangsaan Indonesia Raya dan Sikap Hormat Bendera',
          'Peserta didik menyanyikan lagu Indonesia Raya dengan sikap tegap sempurna saat upacara bendera hari Senin.',
          'Hormat Bendera & Indonesia Raya',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Mengenal Denah Lingkungan Desa/Kelurahan dan Fasilitas Umum',
          'Peserta didik membaca denah sederhana desa/kelurahan serta menjaga kebersihan puskesmas, taman, dan perpustakaan umum.',
          'Denah Desa & Fasilitas Publik',
        ],
        genap: [
          'Persatuan dalam Bencana Alam dan Empati Membantu Sesama Daerah',
          'Peserta didik menumbuhkan kepedulian membantu korban bencana di daerah lain sebagai wujud persaudaraan NKRI.',
          'Solidaritas Bencana Nusantara',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Mengenal Wilayah Administratif Kecamatan, Kabupaten dan Provinsi',
          'Peserta didik memahami struktur pemerintahan daerah dari desa/kelurahan hingga provinsi sebagai bagian utuh NKRI.',
          'Peta Wilayah & Persatuan NKRI',
        ],
        genap: [
          'Gotong Royong di Lingkungan Masyarakat dan Pentingnya Persatuan Daerah',
          'Peserta didik mengidentifikasi bentuk kerja sama antardaerah serta makna bersatu dari Sabang sampai Merauke.',
          'Persatuan Daerah & NKRI',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Karakteristik Geografis Wilayah Kabupaten/Kota dan Provinsi Tempat Tinggal',
          'Peserta didik mengenali batas wilayah, potensi alam, dan ikon budaya provinsi tempat tinggalnya pada peta Indonesia.',
          'Geografi Provinsi & Potensi NKRI',
        ],
        genap: [
          'Bentuk Persatuan di Lingkungan Sekolah dan Penanggulangan Bencana Sekolah',
          'Peserta didik bekerja sama membuat simulasi kesiapsiagaan sekolah aman serta memperkuat kebersamaan lintas kelas.',
          'Sekolah Tangguh & Bersatu',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Mengenal 38 Provinsi di Indonesia dan Makna Negara Kepulauan (Wawasan Nusantara)',
          'Peserta didik memetakan persebaran provinsi di Indonesia serta memahami pentingnya menjaga kedaulatan laut dan daratan NKRI.',
          'Peta 38 Provinsi & Nusantara',
        ],
        genap: [
          'Menjaga Keutuhan NKRI Melalui Cinta Produk Dalam Negeri & Bela Negara',
          'Peserta didik mengidentifikasi wujud bela negara siswa SD dengan mencintai budaya lokal, menjaga fasilitas umum, dan berprestasi.',
          'Cinta Tanah Air & Bela Negara',
        ],
      },
    ],
  },

  // =========================================================================
  // 5. SENI BUDAYA / SBdP (5 Elemen × 6 Kelas × 2 Semester = 60 Topik)
  // =========================================================================
  {
    prefix: 'sen-alm',
    subjectId: 'seni-budaya',
    elemen: 'Mengalami',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengamati Macam-Macam Garis (Lurus, Lengkung, Zig-Zag) dan Bentuk Dasar',
          'Peserta didik mengenali berbagai jenis garis di benda kelas dan menirukan tarikan garis di udara maupun kertas.',
          'Garis & Bentuk Awal Kelas I',
        ],
        genap: [
          'Mengenal Warna Primer (Merah–Kuning–Biru) dan Bunyi Alam–Buatan',
          'Peserta didik membedakan tiga warna pokok serta menirukan bunyi angin, hujan, dan tepuk tangan ritmis.',
          'Warna Primer & Bunyi Alam',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Mengamati Pencampuran Warna Sekunder (Hijau, Oranye, Ungu) dan Tekstur',
          'Peserta didik bereksperimen mencampur cat warna primer dan meraba tekstur kulit kayu, kapas, serta daun.',
          'Pencampuran Warna & Tekstur',
        ],
        genap: [
          'Mengenal Pola Irama Kuat–Lemah Lagu Anak dan Gerak Hewan Alam',
          'Peserta didik mengetuk irama panjang-pendek dengan tepuk tangan serta mengamati gerak kupu-kupu dan katak.',
          'Irama Lagu Anak & Gerak Alam',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Unsur Garis, Bentuk Geometris–Organis, Warna dan Tekstur Nyata–Semu',
          'Peserta didik mengamati perbedaan bentuk geometris bangunan dan bentuk organis daun serta membuat arsir tekstur.',
          'Eksplorasi Rupa & Tekstur',
        ],
        genap: [
          'Mengenal Dinamika Musik (Keras–Lembut) dan Alat Musik Melodis–Ritmis',
          'Peserta didik membedakan alat musik ritmis (gendang, marakas) dengan melodis (pianika, angklung) pada rekaman lagu.',
          'Dinamika Musik & Alat Ritmis',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Mengamati Unsur Rupa (Perspektif Dekat–Jauh) dan Sketsa Lingkungan Sekolah',
          'Peserta didik mengamati perbedaan ukuran objek dekat dan jauh saat menggambar pemandangan halaman sekolah.',
          'Perspektif & Sketsa Halaman',
        ],
        genap: [
          'Mengenal Pola Irama Lagu Daerah dan Ragam Gerak Tari Tradisional',
          'Peserta didik membedakan tinggi-rendah nada serta pola ketukan irama pada lagu dan gerak tari daerah Nusantara.',
          'Apresiasi Musik & Tari Nusantara',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Mengamati Unsur Ritme, Pola Simetri dan Ragam Hias Nusantara',
          'Peserta didik mengamati pengulangan pola ragam hias flora-fauna pada ukiran, tenun, dan batik tradisional Indonesia.',
          'Ragam Hias & Pola Simetri',
        ],
        genap: [
          'Mengamati Tangga Nada Diatonis Mayor–Minor dan Pola Lantai Tari Kelompok',
          'Peserta didik membedakan nuansa gembira tangga nada mayor dengan nuansa syahdu minor serta mengamati pola lantai lurus/lengkung.',
          'Tangga Nada & Pola Lantai Tari',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Mengamati Komposisi Warna Kontras–Analog dan Unsur Pementasan Teater/Tari',
          'Peserta didik menganalisis harmoni warna pada karya lukis modern serta tata panggung pementasan seni anak.',
          'Harmoni Warna & Tata Panggung',
        ],
        genap: [
          'Mengamati Seni Patung, Instalasi Sederhana dan Ansambel Musik Campuran',
          'Peserta didik mengidentifikasi bentuk tiga dimensi patung Nusantara serta harmonisasi alat musik tiup, petik, dan pukul.',
          'Seni 3D & Ansambel Nusantara',
        ],
      },
    ],
  },
  {
    prefix: 'sen-cip',
    subjectId: 'seni-budaya',
    elemen: 'Menciptakan',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Menggambar Ekspresif Rumah Impian & Mencap Jari/Pelepah Pisang',
          'Peserta didik menciptakan gambar berwarna cerah menggunakan teknik cap jari tangan dan pelepah pisang.',
          'Seni Cap Jari & Gambar Ekspresif',
        ],
        genap: [
          'Membuat Topeng Wajah Hewan Sederhana dari Kertas Lipat / Piring Kertas',
          'Peserta didik menggunting dan menghias piring kertas menjadi topeng kelinci atau kucing penuh warna.',
          'Kriya Topeng Kertas Kelas I',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Membuat Karya Origami Lipat Kertas dan Kartu Ucapan Timbul (Pop-Up)',
          'Peserta didik melipat kertas origami menjadi bentuk perahu/burung lalu menempelkannya menjadi kartu ucapan warna-warni.',
          'Origami & Kartu Pop-Up',
        ],
        genap: [
          'Menciptakan Alat Musik Ritmis Botol Isi Biji dan Pola Tepuk Ritme',
          'Peserta didik merakit marakas dari botol bekas berisi beras/kacang dan memainkannya mengiringi lagu anak.',
          'Marakas Daur Ulang & Ritme',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Melukis Pemandangan Alam Nusantara dengan Teknik Gradasi Crayon',
          'Peserta didik memadukan dua warna crayon atau pensil warna untuk menghasilkan gradasi langit, gunung, dan sawah.',
          'Gradasi Warna Pemandangan',
        ],
        genap: [
          'Membuat Anyaman Kertas Dua–Tiga Warna dan Gerak Tari Kreasi Pendek',
          'Peserta didik menganyam pita kertas warna berselang-seling membentuk motif catur maupun siku.',
          'Anyaman Warna & Kreasi Gerak',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Membuat Kolase dan Mozaik Kreatif dari Bahan Alam & Daur Ulang',
          'Peserta didik merancang serta menempel biji-bijian, daun kering, atau kertas warna membentuk karya kolase tematik yang rapi.',
          'Karya Kolase & Daur Ulang',
        ],
        genap: [
          'Menggambar Dekoratif dan Merancang Motif Batik Nusantara',
          'Peserta didik mengeksplorasi unsur garis dan bidang simetris untuk menciptakan motif dekoratif terinspirasi batik daerah.',
          'Ornamen Batik & Komposisi Warna',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Membuat Gambar Ilustrasi Cerita Rakyat dan Poster Pendidikan',
          'Peserta didik menggambar adegan cerita rakyat lengkap dengan karakter ekspresif serta komposisi warna menawan.',
          'Ilustrasi Cerita Rakyat Nusantara',
        ],
        genap: [
          'Menciptakan Pola Ragam Hias Batik Tulis/Cap Kertas dan Ansambel Pianika',
          'Peserta didik menciptakan motif batik Kawung/Mega Mendung di atas kertas pola atau memainkan melodi daerah.',
          'Kreasi Motif Batik & Pianika',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Membuat Patung/Miniatur Relief dari Sabun Batang atau Plastisin Ramah Lingkungan',
          'Peserta didik memahat sabun atau membentuk plastisin menjadi karya tiga dimensi kura-kura, candi mini, atau vas bunga.',
          'Seni Patung 3D Kelas VI',
        ],
        genap: [
          'Merancang Reklame Kreatif & Menampilkan Tari Kreasi Nusantara Berkelompok',
          'Peserta didik memadukan ilustrasi reklame berdaya tarik tinggi atau menampilkan koreografi tari daerah secara kompak.',
          'Reklame Kreatif & Pentas Tari',
        ],
      },
    ],
  },
  {
    prefix: 'sen-art',
    subjectId: 'seni-budaya',
    elemen: 'Berpikir dan Bekerja Artistik',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Memilih Alat Mewarnai Tepat (Pensil Warna vs Crayon) dan Menjaga Kebersihan Meja',
          'Peserta didik berlatih merawat alat gambar, mengembalikan tutup spidol, dan bekerja rapi selama berkarya.',
          'Kebiasaan Artistik Kelas I',
        ],
        genap: [
          'Mengumpulkan Daun Kering dan Biji di Taman Sekolah untuk Bahan Karya',
          'Peserta didik memilih bahan alam yang jatuh tanpa merusak tanaman untuk menyusun komposisi bentuk hewan.',
          'Eksplorasi Bahan Alam Ramah',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Menguji Teknik Gosok Tekstur (Frottage) pada Koin dan Tulang Daun',
          'Peserta didik bereksperimen mengarsir kertas di atas permukaan koin dan daun hingga muncul pola tekstur unik.',
          'Teknik Frottage Tekstur',
        ],
        genap: [
          'Menyusun Properti Kostum Sederhana dari Kardus Bekas untuk Bermain Peran',
          'Peserta didik merancang mahkota daun atau hiasan tangan berbahan kardus daur ulang secara aman.',
          'Properti Kardus Ramah Alam',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Merancang Sketsa Rencana Sebelum Mewarnai dan Mengatur Komposisi Tengah',
          'Peserta didik membuat sketsa tipis dengan pensil terlebih dahulu agar tata letak gambar seimbang.',
          'Sketsa & Komposisi Dasar',
        ],
        genap: [
          'Bereksperimen dengan Teknik Tiup Cat Air (Blow Painting) dan Benang Tarik',
          'Peserta didik menggunakan sedotan untuk meniup tetesan cat warna membentuk ranting pohon artistik.',
          'Eksperimen Cat Air Artistik',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Mengolah Limbah Kertas Koran menjadi Bubur Kertas untuk Bingkai Foto',
          'Peserta didik merancang langkah kerja bertahap dalam mengolah limbah kertas menjadi karya fungsional.',
          'Bubur Kertas Daur Ulang',
        ],
        genap: [
          'Memilih Komposisi Warna Sejuk–Hangat untuk Suasana Lukisan Berbeda',
          'Peserta didik bereksperimen membandingkan suasana pagi (warna sejuk) dan senja (warna hangat) pada sketsa sama.',
          'Psikologi Warna Hangat–Sejuk',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Prinsip Keseimbangan Simetris–Asimetris dan Ritme dalam Menggambar Ekspresif',
          'Peserta didik menerapkan prinsip keseimbangan simetris-asimetris saat menyusun sketsa objek dan mewarnainya dengan gradasi.',
          'Prinsip Desain & Gradasi Warna',
        ],
        genap: [
          'Merancang Topeng Karakter Daerah dari Bubur Kertas / Karton',
          'Peserta didik memilih bahan tepat dan bekerja artistik merancang topeng karakter ekspresif dari bahan ramah lingkungan.',
          'Kriya Topeng Budaya Daerah',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Merancang Pameran Mini Kelas: Penataan Ruang, Label Karya & Pencahayaan',
          'Peserta didik menyusun alur kurasi, tata meja pameran, dan label informasi untuk karya kelas VI.',
          'Kurasi Pameran Seni SD',
        ],
        genap: [
          'Proyek Desain Kemasan Produk UMKM Daerah (Box & Logo Ramah Lingkungan)',
          'Peserta didik bekerja artistik merancang jaring-jaring kemasan karton lengkap dengan tipografi label produk lokal.',
          'Desain Kemasan Produk Lokal',
        ],
      },
    ],
  },
  {
    prefix: 'sen-ref',
    subjectId: 'seni-budaya',
    elemen: 'Merefleksikan',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Menceritakan Gambar Buatan Sendiri dengan Bangga di Depan Teman',
          'Peserta didik menjelaskan objek dan warna kesukaan dalam gambarnya dengan kalimat sederhana.',
          'Cerita Karya Pertama Kelas I',
        ],
        genap: [
          'Mengungkapkan Perasaan Setelah Menyanyi dan Menari Bersama Teman',
          'Peserta didik memilih emotikon perasaan dan menyebutkan bagian gerak atau lagu yang paling disukai.',
          'Refleksi Ceria Lagu & Gerak',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Memberikan Pujian Hangat pada Hasil Kolase atau Origami Teman',
          'Peserta didik melatih kepekaan estetik dengan menyebutkan satu hal indah dari karya teman sebangku.',
          'Apresiasi Karya Teman Kelas II',
        ],
        genap: [
          'Mengevaluasi Kerapian Guntingan, Lem dan Paduan Warna Karya Kelompok',
          'Peserta didik bersama kelompok meninjau hal yang sudah rapi dan bagian yang perlu dirapikan lagi.',
          'Evaluasi Kerapian Berkarya',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Mengamati Perbedaan Gaya Gambar Antar Teman dengan Sikap Menghargai',
          'Peserta didik memahami bahwa setiap anak memiliki ciri khas warna dan imajinasi unik pada lukisan.',
          'Keunikan Gaya Visual Anak',
        ],
        genap: [
          'Merefleksikan Kekompakan Irama Musik Kelas Menggunakan Alat Ritmis',
          'Peserta didik menilai ketepatan tempo cepat-lambat saat bermain alat musik bersama.',
          'Refleksi Tempo & Kekompakan',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Apresiasi Karya Pameran Kelas (Gallery Walk Seni Rupa & Kolase)',
          'Peserta didik mengamati karya teman sebaya dengan jujur dan santun, menyebutkan kelebihan karya, serta memberi saran membangun.',
          'Gallery Walk & Apresiasi Karya',
        ],
        genap: [
          'Menilai Keindahan Motif Batik Daerah dan Kesesuaian Lagu Daerah',
          'Peserta didik menuliskan catatan apresiasi mengenai makna motif batik dan pesan lagu daerah yang dipelajari.',
          'Ulasan Estetika Budaya Daerah',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Memberikan Kritik Konstruktif Berbasis Prinsip Keseimbangan & Warna Karya',
          'Peserta didik menyusun umpan balik dua bintang satu harapan terhadap poster atau ilustrasi kelompok lain.',
          'Umpan Balik Estetik Terarah',
        ],
        genap: [
          'Merefleksikan Nilai Karakter dalam Pementasan Musik dan Tari Kelas',
          'Peserta didik mengevaluasi ekspresi, ketepatan irama, dan kerja sama tim selama latihan seni.',
          'Evaluasi Pementasan Kelas V',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Menulis Catatan Kuratorial Singkat Mengenai Makna Karya Pribadi',
          'Peserta didik mendeskripsikan inspirasi, teknik, dan pesan yang ingin disampaikan lewat karya seninya.',
          'Catatan Kuratorial Siswa VI',
        ],
        genap: [
          'Evaluasi Ekspresi Tari Kreasi Daerah dan Kompaknya Pentas Akhir SD',
          'Peserta didik mengevaluasi kesesuaian gerak tari dengan iringan musik dan mengungkapkan kesan terhadap penampilan kelompok.',
          'Refleksi Tari Kreasi Daerah',
        ],
      },
    ],
  },
  {
    prefix: 'sen-dam',
    subjectId: 'seni-budaya',
    elemen: 'Berdampak',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Membuat Kartu Ucapan Terima Kasih Penuh Warna untuk Orang Tua & Guru',
          'Peserta didik membuat kartu bergambar bunga dan hati untuk diberikan kepada orang tua atau guru tercinta.',
          'Kartu Cinta Orang Tua & Guru',
        ],
        genap: [
          'Membuat Label Nama Hias Meja & Tempat Sampah Kelas yang Menarik',
          'Peserta didik menghias tempat sampah kertas menjadi karakter lucu agar teman semangat membuang sampah pada tempatnya.',
          'Hiasan Kelas Ramah Kebersihan',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Membuat Pembatas Buku (Bookmark) Kata Bijak untuk Pojok Baca Kelas',
          'Peserta didik berkarya pembatas buku bertema rajin membaca yang dibagikan kepada teman di perpustakaan mini.',
          'Bookmark Pojok Baca Kelas',
        ],
        genap: [
          'Membuat Miniatur Rambu Hemat Air & Matikan Lampu untuk Saklar Kelas',
          'Peserta didik menggambar pengingat hemat energi berukuran saku untuk ditempel di dekat keran dan saklar sekolah.',
          'Stiker Pengingat Hemat Energi',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Membuat Hiasan Mading Kelas Bertema Persahabatan & Anti-Ejekan',
          'Peserta didik menyusun gambar kolase dan kata penyemangat persahabatan untuk menghiasi papan mading kelas.',
          'Mading Persahabatan Kelas III',
        ],
        genap: [
          'Membuat Pot Tanaman Hias Warna-Warni dari Kaleng / Galon Bekas',
          'Peserta didik melukis wadah bekas menjadi pot bunga ceria untuk memperindah taman depan ruang kelas.',
          'Pot Lukis Taman Sekolah',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Poster Ajakan Peduli Kebersihan dan Penghijauan Sekolah',
          'Peserta didik menyatukan pesan moral peduli lingkungan dan tipografi poster penuh warna untuk dipajang di mading sekolah.',
          'Poster Edukasi Kampanye Hijau',
        ],
        genap: [
          'Membuat Buku Cerita Bergambar Mini Nusantara untuk Adik Kelas I',
          'Peserta didik menghasilkan buku cerita bergambar sederhana bertema budaya lokal yang disumbangkan ke kelas rendah.',
          'Buku Cerita Mini untuk Adik',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Mendesain Pembungkus Kado Motif Batik & Tas Belanja Kain Pengganti Plastik',
          'Peserta didik melukis tas kain polos dengan cap motif tradisional sebagai kampanye pengurangan kantong plastik.',
          'Tas Lukis Kurangi Plastik',
        ],
        genap: [
          'Kreasi Celengan / Tempat Pensil Hias dari Botol Plastik Bekas',
          'Peserta didik menghasilkan karya kriya fungsional dari limbah plastik yang berguna sehari-hari dan mengurangi sampah sekolah.',
          'Kriya Upcycling Bermanfaat',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Merancang Kampanye Visual Sekolah Sehat & Anti-Perundungan (Infografis Poster)',
          'Peserta didik menciptakan media visual berdampak tinggi yang menumbuhkan budaya sekolah ramah dan aman.',
          'Kampanye Poster Sekolah Aman',
        ],
        genap: [
          'Pementasan Kolaborasi Seni (Lagu, Tari & Puisi) untuk Bakti Sosial Sekolah',
          'Peserta didik merangkai pementasan seni bermakna yang menggalang semangat berbagi dan kepedulian sosial.',
          'Pentas Seni Peduli Sesama',
        ],
      },
    ],
  },

  // =========================================================================
  // 6. PJOK (4 Elemen × 6 Kelas × 2 Semester = 48 Topik)
  // =========================================================================
  {
    prefix: 'pjok-ter',
    subjectId: 'pjok',
    elemen: 'Terampil Bergerak',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Gerak Dasar Lokomotor: Jalan Lurus, Lari Pelan dan Melompat Rintangan Rendah',
          'Peserta didik mempraktikkan pola gerak berjalan, berlari pelan, dan meloncat dengan tumpuan dua kaki secara aman.',
          'Lokomotor Dasar Kelas I',
        ],
        genap: [
          'Gerak Nonlokomotor (Membungkuk–Mengayun) dan Menangkap Bola Besar',
          'Peserta didik melatih kelenturan mengayun lengan serta melempar-menangkap bola besar berpasangan.',
          'Nonlokomotor & Bola Besar Awal',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Variasi Gerak Berjalan–Berlari Zig-Zag dan Keseimbangan Statis Satu Kaki',
          'Peserta didik melewati rintangan kun zig-zag dan mempertahankan keseimbangan sikap kapal terbang selama 10 detik.',
          'Kelincahan & Keseimbangan II',
        ],
        genap: [
          'Kombinasi Melempar, Menangkap dan Memantulkan Bola di Tempat/Berjalan',
          'Peserta didik menggabungkan teknik lempar tangkap sasaran keranjang serta memantul-mantulkan bola dengan kontrol baik.',
          'Manipulatif Bola Kelas II',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Kombinasi Jalan–Lari–Lompat pada Permainan Rintangan dan Menendang Bola',
          'Peserta didik merangkaikan gerak berlari dan melompati simpai serta mengoper bola menggunakan kaki bagian dalam.',
          'Kombinasi Gerak Dasar Fase B',
        ],
        genap: [
          'Gerak Berirama Langkah Samping dan Senam Ketangkasan Tumpuan Tangan',
          'Peserta didik mempraktikkan langkah kaki seirama ketukan serta bertumpu aman dengan kedua tangan di matras.',
          'Senam Ketangkasan & Irama III',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Variasi Gerak Lokomotor, Nonlokomotor dan Permainan Bola Mini',
          'Peserta didik mempraktikkan variasi gerak melempar, menangkap, berlari, dan menggiring bola mini dengan koordinasi tubuh baik.',
          'Keterampilan Bola Mini & Gerak Dasar',
        ],
        genap: [
          'Kombinasi Gerak Senam Lantai (Keseimbangan, Sikap Lilin & Berguling Depan)',
          'Peserta didik melakukan sikap pesawat terbang, berdiri satu kaki, serta guling depan di matras dengan teknik pendaratan aman.',
          'Senam Lantai & Keseimbangan',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Kombinasi Teknik Dasar Permainan Bola Basket Mini & Bola Voli Mini (Passing)',
          'Peserta didik mempraktikkan operan dada (chest pass), pantul, serta servis bawah dan passing bawah bola voli mini.',
          'Teknik Bola Basket & Voli Mini',
        ],
        genap: [
          'Variasi Pencak Silat Dasar (Kuda-Kuda & Tangkisan) serta Senam Lantai Guling Belakang',
          'Peserta didik mempraktikkan sikap kuda-kuda bela diri Nusantara dan rangkaian guling lenting/belakang terbimbing.',
          'Bela Diri Dasar & Senam V',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Kombinasi Atletik (Lari Cepat, Lompat Jauh & Tolak Peluru Mini/Bola)',
          'Peserta didik mempraktikkan teknik start jongkok, tumpuan lompat jauh, dan lempar bola berekor secara terkontrol.',
          'Atletik Remaja Sekolah Dasar',
        ],
        genap: [
          'Rangkaian Senam Irama Berkelompok dan Keterampilan Renang Gaya Dada Dasar',
          'Peserta didik memadukan gerak ayunan lengan-kaki berirama atau teknik meluncur dan bernapas aman di air.',
          'Senam Irama & Dasar Akuatik',
        ],
      },
    ],
  },
  {
    prefix: 'pjok-bel',
    subjectId: 'pjok',
    elemen: 'Belajar melalui Gerak',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengikuti Aturan Permainan Mengelompok dan Bergantian Giliran dengan Tertib',
          'Peserta didik menaati tanda peluit guru, mengantre giliran bermain simpai, dan tidak mendorong teman.',
          'Tertib Bermain & Antre Kelas I',
        ],
        genap: [
          'Kerja Sama Estafet Memindahkan Bola Berantai dengan Hati-Hati',
          'Peserta didik menyalurkan bola dari depan ke belakang bersama barisan teman secara kompak dan gembira.',
          'Estafet Bola Berantai Kelas I',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Permainan Kucing–Tikus dan Menjaga Keamanan Ruang Gerak Bersama',
          'Peserta didik bermain kejar-kejaran aman sambil menjaga jarak agar tidak bertabrakan dengan teman.',
          'Permainan Kejar Aman Kelas II',
        ],
        genap: [
          'Menerima Kemenangan dan Kekalahan Secara Sportif dalam Lomba Regu',
          'Peserta didik bersalaman setelah bertanding serta menyemangati teman regu yang terjatuh atau tertinggal.',
          'Jiwa Sportif Sejak Kelas II',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Pembagian Peran Regu Penjaga dan Penyerang dalam Permainan Bola Kecil',
          'Peserta didik berdiskusi menentukan posisi penjaga bola serta bergantian peran secara adil.',
          'Peran Regu & Aturan Adil',
        ],
        genap: [
          'Kejujuran Mematuhi Batas Lapangan dan Permainan Balap Bakiak / Egrang Tempurung',
          'Peserta didik membangun kekompakan irama langkah pada permainan tradisional berpasangan.',
          'Kejujuran & Permainan Daerah',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Sportivitas dan Strategi Kerja Sama Permainan Kasti / Rounders',
          'Peserta didik menerapkan aturan permainan kasti secara jujur, menghargai keputusan wasit/teman, dan membangun strategi regu.',
          'Permainan Kasti & Fair Play',
        ],
        genap: [
          'Komunikasi Regu pada Permainan Sepak Bola Mini Ramah Anak',
          'Peserta didik memanggil nama teman saat mengoper dan menyusun strategi pertahanan tanpa bermain kasar.',
          'Komunikasi & Fair Play Bola',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Kepemimpinan Kapten Regu dan Strategi Permainan Bola Tangan / Kiper',
          'Peserta didik melatih pengambilan keputusan cepat, memimpin pemanasan kelompok, dan menghargai kontribusi tiap anggota.',
          'Kepemimpinan Tim Fase C',
        ],
        genap: [
          'Permainan Tradisional Gobak Sodor dan Bentengan (Taktik & Kerja Sama Tim)',
          'Peserta didik berkomunikasi aktif, menyusun taktik kelompok, serta menjunjung tinggi sportivitas dalam permainan Nusantara.',
          'Permainan Tradisional Nusantara',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Merancang Modifikasi Aturan Permainan Inklusif agar Semua Teman Bisa Bermain',
          'Peserta didik menyepakati modifikasi aturan agar teman laki-laki, perempuan, maupun berkebutuhan khusus terlibat setara.',
          'Permainan Inklusif & Adil',
        ],
        genap: [
          'Menjadi Wasit Muda dan Mengelola Turnamen Persahabatan Antar Kelas',
          'Peserta didik mempraktikkan peran wasit objektif, pencatat skor jujur, dan penyelenggara pertandingan sekolah.',
          'Wasit Muda & Fair Play Kelas VI',
        ],
      },
    ],
  },
  {
    prefix: 'pjok-akt',
    subjectId: 'pjok',
    elemen: 'Bergaya Hidup Aktif',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Mengenal Manfaat Bergerak Setiap Hari dan Senam Pagi Ceria',
          'Peserta didik mengikuti gerakan senam pagi ceria serta merasakan detak jantung berdetak lebih cepat saat aktif bergerak.',
          'Senam Pagi & Jantung Sehat I',
        ],
        genap: [
          'Permainan Aktif Lompat Tali Sederhana dan Jalan Santai Pagi Bersama',
          'Peserta didik berlatih melompat tali rendah dengan riang sebagai kebiasaan bermain aktif di rumah tanpa gawai berlebihan.',
          'Bermain Aktif Tanpa Gawai',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Latihan Keseimbangan, Peregangan Otot dan Permainan Engklek Aktif',
          'Peserta didik bermain engklek (sundamanda) sambil melatih kekuatan otot tungkai dan kesenangan beraktivitas fisik.',
          'Engklek & Peregangan Kelas II',
        ],
        genap: [
          'Mengurangi Waktu Duduk Lama dengan Gerak Peregangan Antarpelajaran',
          'Peserta didik mempraktikkan gerak peregangan punggung dan bahu di bangku kelas setiap jam istirahat.',
          'Peregangan Aktif di Kelas',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Latihan Daya Tahan Ringan: Jogging Gembira 5 Menit & Lomba Lari Bolak-Balik',
          'Peserta didik mengatur pernapasan saat lari santai berkelompok tanpa memaksakan diri berlebihan.',
          'Jogging Ceria & Napas Teratur',
        ],
        genap: [
          'Mengisi Waktu Luang dengan Aktivitas Bersepeda Aman atau Bermain Halaman',
          'Peserta didik mencatat jurnal aktivitas gerak harian selama seminggu untuk menumbuhkan kebiasaan bugar.',
          'Jurnal Gerak Harian Kelas III',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Latihan Kekuatan Otot Lengan–Kaki (Push-Up Dinding & Squat Ringan)',
          'Peserta didik mempraktikkan variasi latihan kekuatan ringan dengan teknik punggung lurus yang aman.',
          'Kekuatan Dasar Tubuh Kelas IV',
        ],
        genap: [
          'Gerak Berirama (Senam Anak Indonesia Hebat / SKJ Pelajar)',
          'Peserta didik merangkaikan ayunan lengan dan langkah kaki serasi mengikuti ketukan musik dengan penuh semangat dan ceria.',
          'Senam Irama Ceria Sekolah',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Latihan Kebugaran Jasmani: Kelincahan, Kekuatan dan Lari Estafet',
          'Peserta didik mempraktikkan sirkuit latihan kekuatan otot perut-kaki, lari zig-zag kelincahan, dan mengetahui denyut nadi latihan.',
          'Sirkuit Kebugaran & Kelincahan',
        ],
        genap: [
          'Mengukur Peningkatan Denyut Nadi Sebelum–Sesudah Latihan dan Pendinginan',
          'Peserta didik menghitung denyut nadi pergelangan tangan serta memahami pentingnya pendinginan setelah olahraga.',
          'Cek Denyut Nadi & Bugar V',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Menyusun Program Latihan Kebugaran Pribadi 30 Menit Setiap Hari',
          'Peserta didik merancang jadwal rutin latihan pemanasan, inti daya tahan-kelentukan, dan pendinginan pribadi.',
          'Program Kebugaran Pribadi',
        ],
        genap: [
          'Tes Kebugaran Jasmani Pelajar Indonesia (TKJI Ringan) dan Aktivitas Luar Ruang',
          'Peserta didik mengukur capaian kelincahan, kecepatan, dan daya tahan kardiorespirasi secara sportif dan terukur.',
          'Tes Kebugaran Pelajar SD',
        ],
      },
    ],
  },
  {
    prefix: 'pjok-seh',
    subjectId: 'pjok',
    elemen: 'Memilih Hidup yang Menyehatkan',
    rows: [
      {
        grade: 'I',
        ganjil: [
          'Kebersihan Diri: Mencuci Tangan 6 Langkah, Menggosok Gigi dan Mandi Teratur',
          'Peserta didik mempraktikkan urutan mencuci tangan pakai sabun 6 langkah dan menjaga kebersihan kuku serta rambut.',
          'Cuci Tangan 6 Langkah & Bersih',
        ],
        genap: [
          'Mengenal Makanan Sehat (Sayur–Buah–Air Putih) dan Sikap Duduk Belajar Tegap',
          'Peserta didik membedakan jajanan bergizi dengan jajanan terlalu manis serta duduk tegak agar tulang punggung sehat.',
          'Jajanan Sehat & Postur Tegap',
        ],
      },
      {
        grade: 'II',
        ganjil: [
          'Menjaga Kebersihan Kamar Mandi, Pakaian Olahraga dan Lingkungan Sekolah',
          'Peserta didik membiasakan mengganti pakaian berkeringat setelah PJOK dan menjaga kebersihan toilet sekolah.',
          'Kebersihan Diri & Pakaian',
        ],
        genap: [
          'Pentingnya Minum Air Putih Cukup dan Tidur Malam Tepat Waktu (9–10 Jam)',
          'Peserta didik mengenali tanda tubuh kurang cairan serta manfaat tidur cukup bagi pertumbuhan tubuh.',
          'Air Putih & Tidur Cukup Kelas II',
        ],
      },
      {
        grade: 'III',
        ganjil: [
          'Pola Makan Gizi Seimbang (Isi Piringku) dan Pentingnya Sarapan Pagi',
          'Peserta didik mengenal zat gizi karbohidrat, protein, vitamin, mineral, dan menyusun menu sarapan sehat anak usia SD.',
          'Gizi Seimbang & Isi Piringku',
        ],
        genap: [
          'Pencegahan Penyakit Menular Ringan (Batuk–Flu) dan Etika Bersin yang Benar',
          'Peserta didik mempraktikkan etika menutup mulut dengan siku bagian dalam serta menjaga imunitas tubuh.',
          'Etika Bersin & Cegah Penyakit',
        ],
      },
      {
        grade: 'IV',
        ganjil: [
          'Keselamatan Bermain, Mengenal Bagian Tubuh Pribadi dan Perlindungan Diri',
          'Peserta didik memahami bagian tubuh pribadi yang harus dijaga serta berani berkata tidak dan melapor kepada guru/orang tua.',
          'Menjaga Diri & Keselamatan Anak',
        ],
        genap: [
          'Pencegahan Demam Berdarah (3M Plus) dan Kebersihan Lingkungan Sekolah',
          'Peserta didik menerapkan gerakan menguras, menutup, dan mendaur ulang barang bekas pencegah sarang nyamuk.',
          'Aksi 3M Plus Sekolah Sehat',
        ],
      },
      {
        grade: 'V',
        ganjil: [
          'Bahaya Merokok, Jajanan Berpengawet Berlebih dan Menjaga Kesehatan Jantung',
          'Peserta didik menganalisis dampak buruk asap rokok dan zat pewarna buatan serta memilih camilan alami sehat.',
          'Sekolah Bebas Rokok & Camilan Sehat',
        ],
        genap: [
          'Pencegahan Cedera Olahraga, Kebersihan Masa Pubertas & P3K Dasar',
          'Peserta didik mengenali cara penanganan pertama luka memar/lecet saat berolahraga serta membiasakan pola hidup bersih sehat.',
          'P3K Sekolah & PHBS Mandiri',
        ],
      },
      {
        grade: 'VI',
        ganjil: [
          'Kesehatan Reproduksi Remaja Awal, Kebersihan Pubertas dan Kesehatan Mental',
          'Peserta didik memahami cara merawat kebersihan diri pada masa pubertas serta mengelola stres belajar secara positif.',
          'Kesehatan Pubertas & Mental',
        ],
        genap: [
          'Penolakan Narkoba/NAPZA, Keselamatan Bersepeda di Jalan Raya & Tanggap Darurat',
          'Peserta didik mengidentifikasi bahaya NAPZA bagi masa depan serta mempraktikkan prosedur keselamatan jalan dan P3K lanjutan.',
          'Anti-NAPZA & Keselamatan Jalan',
        ],
      },
    ],
  },
];

const BASE_CLASS_TOPIC_PRESETS: readonly TopicPreset[] = CURRICULUM_BLOCKS.flatMap(
  (block) =>
    block.rows.flatMap((row) => [
      {
        id: `${block.prefix}-k${row.grade.toLowerCase()}-g`,
        subjectId: block.subjectId,
        grade: row.grade,
        semester: '1 (Ganjil)' as SemesterLabel,
        elemen: block.elemen,
        topic: row.ganjil[0],
        cpSnippet: row.ganjil[1],
        motifLabel: row.ganjil[2],
      },
      {
        id: `${block.prefix}-k${row.grade.toLowerCase()}-gen`,
        subjectId: block.subjectId,
        grade: row.grade,
        semester: '2 (Genap)' as SemesterLabel,
        elemen: block.elemen,
        topic: row.genap[0],
        cpSnippet: row.genap[1],
        motifLabel: row.genap[2],
      },
    ])
);

export const ALL_CLASS_TOPIC_PRESETS: readonly TopicPreset[] = [
  ...BASE_CLASS_TOPIC_PRESETS,
  ...SUPPLEMENTAL_SEMESTER_PRESETS_A,
  ...SUPPLEMENTAL_SEMESTER_PRESETS_B,
];
