import { Question } from '../../types/exam';

export const SPGK4102_QUESTIONS: Question[] = [
  {
    "id": "SPGK4102-01",
    "number": 1,
    "module": "Modul 1: Sistem Bilangan Bulat dan Operasi Hitung",
    "prompt": "\"Penguasaan konsep matematika pada anak usia sekolah dasar berkembang efektif bila menempuh tiga tahap representasi berurutan—enaktif (memegang benda konkret), ikonik (gambar atau model visual), dan simbolik (angka serta notasi abstrak)\" merupakan teori pembelajaran matematika dari ...",
    "options": {
      "A": "Ivan Pavlov dan John B. Watson dalam refleks kondisional",
      "B": "Jerome S. Bruner",
      "C": "Sigmund Freud dan Carl Jung dalam psikoanalisis kepribadian",
      "D": "Max Weber dan Emile Durkheim dalam sosiologi struktur",
      "E": "Marshall McLuhan dan Harold Lasswell dalam komunikasi"
    },
    "correctAnswer": "B",
    "explanation": "Jerome S. Bruner merumuskan mode representasi Enactive–Iconic–Symbolic agar guru matematika SD memandu siswa memahami operasi bilangan dan pecahan dari manipulatif konkret dan gambar terlebih dahulu sebelum beralih ke simbol aljabar maupun angka abstrak."
  },
  {
    "id": "SPGK4102-02",
    "number": 2,
    "module": "Modul 1: Sistem Bilangan Bulat dan Operasi Hitung",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Literasi statistika kritis\n(2) Pertanyaan terbuka (open-ended questions)\n(3) Mean (rata-rata hitung)\n\nKolom II:\n(a) berciri \"low floor, high ceiling\" karena dapat diakses semua anak sekaligus memberi ruang perluasan pola menantang\n(b) dimodelkan secara konkret dengan memindahkan balok dari menara tertinggi ke menara terpendek hingga semua menara sama tinggi\n(c) melatih siswa membaca skala sumbu grafik dengan cermat agar tidak tertipu manipulasi visual media atau iklan\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(c), (2)–(a), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(b), (2)–(c), dan (3)–(a)"
    },
    "correctAnswer": "C",
    "explanation": "Pasangan yang tepat: (1) Literasi statistika kritis dengan (c) melatih siswa membaca skala sumbu grafik dengan cermat agar tidak tertipu manipulasi visual media atau iklan; (2) Pertanyaan terbuka (open-ended questions) dengan (a) berciri \"low floor, high ceiling\" karena dapat diakses semua anak sekaligus memberi ruang perluasan pola menantang; dan (3) Mean (rata-rata hitung) dengan (b) dimodelkan secara konkret dengan memindahkan balok dari menara tertinggi ke menara terpendek hingga semua menara sama tinggi."
  },
  {
    "id": "SPGK4102-03",
    "number": 3,
    "module": "Modul 1: Sistem Bilangan Bulat dan Operasi Hitung",
    "prompt": "Sebuah kuis matematika memakai aturan skor: benar +4, salah -2, dan tidak dijawab -1. Dari 30 soal, Rani menjawab benar 21 soal dan tidak menjawab 4 soal. Berapakah total skor Rani, dan berapa minimal soal benar lagi yang dibutuhkan jika ia harus mencapai skor minimal 80 dari total 30 soal (dengan sisa soal dijawab salah)?",
    "options": {
      "A": "Skor Rani 74; ia butuh minimal 1 soal benar tambahan lagi, berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "B": "Skor Rani 70; ia sudah memenuhi batas minimal skor 80, sesuai urutan langkah prosedural mekanis pada lembar kerja siswa",
      "C": "Skor Rani 84; ia sudah melebihi target skor 80, dengan memprioritaskan hasil hitungan cepat tanpa verifikasi satuan",
      "D": "Skor Rani 70; ia membutuhkan minimal 3 soal benar tambahan lagi",
      "E": "Skor Rani 66; ia membutuhkan tepat 5 soal benar tambahan untuk mencapai skor 80"
    },
    "correctAnswer": "D",
    "explanation": "Saat ini: benar 21 (+84), kosong 4 (-4), salah = 30 - 21 - 4 = 5 (-10) -> total = 84 - 4 - 10 = 70. Jika sisa 9 soal dijawab semua, skor = 4b - 2(30-b) = 6b - 60 >= 80 => 6b >= 140 => b >= 24 (butuh +3 benar dari 21)."
  },
  {
    "id": "SPGK4102-04",
    "number": 4,
    "module": "Modul 1: Sistem Bilangan Bulat dan Operasi Hitung",
    "prompt": "Seorang siswa kelas III selalu menulis lambang bilangan \"dua ribu lima puluh empat\" sebagai 2000504 dan \"seratus dua\" sebagai 1002. Analisis akar miskonsepsi dan media konkret paling tepat untuk memulihkannya adalah ...",
    "options": {
      "A": "Siswa malas menulis sehingga perlu dihukum menyalin angka 1 sampai 3.000, tanpa mengaitkan variabel pengamatan dengan pembuktian empiris sederhana",
      "B": "Siswa salah mengartikan kata \"seribu\" atau \"seratus\" secara harfiah sebagai angka lengkap 1000/100 lalu menempelkan angka berikutnya karena belum menguasai nilai tempat",
      "C": "Siswa sudah benar secara matematis menurut sistem bilangan basis dua biner, dengan memprioritaskan hasil hitungan cepat tanpa verifikasi satuan",
      "D": "Solusinya cukup menghapus angka nol dari berbagai pelajaran matematika kelas III, berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "E": "Guru sebaiknya langsung mengenalkan bilangan berpangkat negatif dan logaritma, sesuai urutan langkah prosedural mekanis pada lembar kerja siswa"
    },
    "correctAnswer": "B",
    "explanation": "Kesalahan penulisan \"transcoding\" angka verbal ke simbolik menunjukkan konsep nilai tempat (posisi ribuan-ratusan-puluhan-satuan) belum kokoh; blok Dienes dan arrow cards memperagakan pengelompokan basis 10 secara konkret."
  },
  {
    "id": "SPGK4102-05",
    "number": 5,
    "module": "Modul 1: Sistem Bilangan Bulat dan Operasi Hitung",
    "prompt": "Manakah hasil yang tepat dan alasan kaidah prioritas operasi (PEMDAS/KABATAKU) untuk bentuk: 48 - 12 : 3 × 2 + (-5) ?",
    "options": {
      "A": "35, karena operasi pembagian dan perkalian dikerjakan berurutan dari kiri ke kanan sebelum penjumlahan dan pengurangan",
      "B": "19, karena 48 - 12 = 36 lalu dibagi 3 dikali 2 dikurangi 5",
      "C": "41, karena perkalian 3 × 2 = 6 dikerjakan terlebih dahulu sebelum membagi 12 dengan 6, berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "D": "45, karena tanda tambah (-5) di akhir dikerjakan pertama sebelum pengurangan",
      "E": "15, karena berbagai operasi dikerjakan ketat dari kanan ke kiri"
    },
    "correctAnswer": "A",
    "explanation": "Pembagian dan perkalian setara kekuatannya sehingga dikerjakan berurutan dari kiri ke kanan (12 : 3 × 2 = 4 × 2 = 8), baru penjumlahan/pengurangan dari kiri ke kanan (48 - 8 - 5 = 35)."
  },
  {
    "id": "SPGK4102-06",
    "number": 6,
    "module": "Modul 2: Kelipatan, Faktor, FPB, dan KPK",
    "prompt": "Sebuah SD memiliki 72 buku cerita fiksi dan 96 buku sains bergambar yang akan dibagikan merata ke sebanyak mungkin kelompok pojok baca kelas dengan komposisi jenis buku sama banyak di setiap paket. Berapa jumlah paket maksimal yang terbentuk serta isi tiap paketnya?",
    "options": {
      "A": "12 paket, masing-masing berisi 6 buku fiksi dan 8 buku sains, berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "B": "16 paket, masing-masing berisi 4 buku fiksi dan 6 buku sains, sesuai urutan langkah prosedural mekanis pada lembar kerja siswa",
      "C": "24 paket, masing-masing berisi 3 buku fiksi dan 4 buku sains",
      "D": "36 paket, masing-masing berisi 2 buku fiksi dan 3 buku sains",
      "E": "48 paket, masing-masing berisi 1 buku fiksi dan 2 buku sains"
    },
    "correctAnswer": "C",
    "explanation": "FPB(72, 96) = 24. Banyak buku per paket: 72 : 24 = 3 buku fiksi dan 96 : 24 = 4 buku sains."
  },
  {
    "id": "SPGK4102-07",
    "number": 7,
    "module": "Modul 2: Kelipatan, Faktor, FPB, dan KPK",
    "prompt": "Tiga lampu suar taman sekolah berkedip otomatis: Lampu A setiap 12 detik, Lampu B setiap 18 detik, dan Lampu C setiap 30 detik. Jika ketiganya menyala bersamaan tepat pukul 19.00.00, pada pukul berapakah ketiganya akan menyala bersamaan untuk keempat kalinya (terhitung setelah pukul 19.00.00 sebagai ke-1)?",
    "options": {
      "A": "Pukul 19.03.00",
      "B": "Pukul 19.06.00",
      "C": "Pukul 19.12.00",
      "D": "Pukul 19.09.00",
      "E": "Pukul 19.15.00"
    },
    "correctAnswer": "D",
    "explanation": "KPK(12, 18, 30) = 180 detik = 3 menit. Ke-1: 19.00, ke-2: 19.03, ke-3: 19.06, ke-4: 19.09."
  },
  {
    "id": "SPGK4102-08",
    "number": 8,
    "module": "Modul 2: Kelipatan, Faktor, FPB, dan KPK",
    "prompt": "Diketahui dua bilangan asli A dan B memiliki FPB = 6 dan KPK = 180. Jika salah satu bilangan adalah 36, berapakah bilangan lainnya beserta alasan aljabar-aritmatikanya?",
    "options": {
      "A": "24, karena 180 : 6 = 30 lalu dikurangi 6",
      "B": "45, karena 180 : 4 = 45",
      "C": "15, karena 36 - 21 = 15",
      "D": "60, karena 36 + 24 = 60",
      "E": "30,"
    },
    "correctAnswer": "E",
    "explanation": "Sifat fundamental bilangan bulat menyatakan hasil kali dua bilangan positif sama dengan hasil kali FPB dan KPK-nya: (6 × 180) / 36 = 30."
  },
  {
    "id": "SPGK4102-09",
    "number": 9,
    "module": "Modul 2: Kelipatan, Faktor, FPB, dan KPK",
    "prompt": "Siswa kelas IV sering bingung menentukan apakah suatu soal cerita harus diselesaikan memakai FPB atau KPK. Petunjuk konseptual paling akurat yang membantu siswa membedakannya adalah ...",
    "options": {
      "A": "FPB dipakai saat soal membagi/mengelompokkan himpunan benda menjadi bagian sama banyak terbesar, sedangkan KPK dipakai saat mencari titik pertemuan berkala berulang dari beberapa siklus berbeda",
      "B": "KPK umumnya menghasilkan bilangan lebih kecil daripada FPB dalam setiap soal cerita, tanpa mengaitkan variabel pengamatan dengan pembuktian empiris sederhana",
      "C": "FPB hanya untuk bilangan ganjil, sedangkan KPK khusus untuk bilangan genap, sesuai urutan pengerjaan soal rutin di buku teks tanpa menguji penalaran variasi masalah baru",
      "D": "Jika ada kata \"banyak\" di soal cerita pasti jawabannya FPB tanpa perlu memahami konteks, dengan memprioritaskan hasil hitungan cepat tanpa verifikasi satuan",
      "E": "Siswa cukup memilih secara acak antara FPB atau KPK karena hasilnya sering sama, guna mempercepat pencatatan rangkuman materi sains dan bilangan sebelum evaluasi akhir bab"
    },
    "correctAnswer": "A",
    "explanation": "Menekankan makna \"membagi rata maksimal ke beberapa wadah\" (faktor persekutuan) vs \"bertemu kembali bersama pada kelipatan waktu/jarak\" (kelipatan persekutuan) membangun pemahaman konseptual daripada sekadar menebak kata kunci."
  },
  {
    "id": "SPGK4102-10",
    "number": 10,
    "module": "Modul 2: Kelipatan, Faktor, FPB, dan KPK",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Mean (rata-rata hitung)\n(2) Modus (nilai paling sering muncul)\n(3) Literasi statistika kritis\n\nKolom II:\n(a) berguna untuk menentukan preferensi atau kategori paling dominan dalam pengambilan keputusan stok atau layanan\n(b) melatih siswa membaca skala sumbu grafik dengan cermat agar tidak tertipu manipulasi visual media atau iklan\n(c) dimodelkan secara konkret dengan memindahkan balok dari menara tertinggi ke menara terpendek hingga semua menara sama tinggi\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(c), (2)–(a), dan (3)–(b)",
      "C": "(1)–(a), (2)–(c), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(b), (2)–(c), dan (3)–(a)"
    },
    "correctAnswer": "B",
    "explanation": "Pasangan yang tepat: (1) Mean (rata-rata hitung) dengan (c) dimodelkan secara konkret dengan memindahkan balok dari menara tertinggi ke menara terpendek hingga semua menara sama tinggi; (2) Modus (nilai paling sering muncul) dengan (a) berguna untuk menentukan preferensi atau kategori paling dominan dalam pengambilan keputusan stok atau layanan; dan (3) Literasi statistika kritis dengan (b) melatih siswa membaca skala sumbu grafik dengan cermat agar tidak tertipu manipulasi visual media atau iklan."
  },
  {
    "id": "SPGK4102-11",
    "number": 11,
    "module": "Modul 3: Pecahan, Desimal, Persen, dan Operasinya",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Aritmatika dan Pengolahan Data di SD:\n(1) Data waktu lari tidak boleh dihitung rata-ratanya apabila nilai tengahnya sama.\n(2) Mengamati jangkauan (range = max - min) mengajarkan siswa bahwa dua kelompok dengan rata-rata sama dapat memiliki tingkat kesenjangan atau konsistensi yang sangat berbeda.\n(3) Proyek investigasi menggantikan penguasaan operasi dasar penjumlahan dan pembagian.\n(4) Pendekatan investigasi statistik memosisikan anak sebagai penanya kritis yang mengolah data nyata menjadi wawasan bermakna.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan yang benar yaitu (2) jangkauan (range) mengungkap variasi sebaran data meski nilai rata-ratanya identik; (4) investigasi statistik melatih siswa merumuskan pertanyaan dan menafsirkan data nyata secara kritis. Sebaliknya, yang keliru adalah (1) mean (rata-rata) dan Median adalah ukuran pemusatan berbeda yang sama-sama sah dihitung pada data numerik waktu lari meski kebetulan nilai median kedua kelompok sama; (3) proyek investigasi statistik justru mempraktikkan penguasaan operasi dasar hitung (penjumlahan, pembagian, persen) dalam konteks analisis data bermakna—bukan menggantikannya."
  },
  {
    "id": "SPGK4102-12",
    "number": 12,
    "module": "Modul 3: Pecahan, Desimal, Persen, dan Operasinya",
    "prompt": "Ibu membeli 3 1/2 kg tepung terigu. Sebanyak 40% dari tepung tersebut dipakai membuat kue bolu, lalu 3/4 kg dipakai membuat gorengan. Berapa sisa tepung ibu sekarang dalam bentuk desimal dan pecahan campuran?",
    "options": {
      "A": "1,15 kg atau 1 3/20 kg",
      "B": "1,45 kg atau 1 9/20 kg",
      "C": "1,25 kg atau 1 1/4 kg",
      "D": "1,35 kg atau 1 7/20 kg",
      "E": "0,95 kg atau 19/20 kg"
    },
    "correctAnswer": "D",
    "explanation": "40% × 3,5 kg = 0,4 × 3,5 = 1,4 kg. Sisa setelah kue = 3,5 - 1,4 = 2,1 kg. Dipakai lagi 3/4 kg = 0,75 kg => sisa = 2,1 - 0,75 = 1,35 kg = 1 35/100 = 1 7/20 kg."
  },
  {
    "id": "SPGK4102-13",
    "number": 13,
    "module": "Modul 3: Pecahan, Desimal, Persen, dan Operasinya",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Aritmatika dan Pengolahan Data di SD:\n(1) Koin tidak punya memori; pemahaman kejadian saling bebas melatih literasi peluang yang rasional sekaligus membentengi anak dari pola pikir spekulatif/judi.\n(2) Kategori pengumpulan data harus menyeluruh (exhaustive) dan tidak tumpang-tindih (mutually exclusive) agar seluruh respons responden terwakili jujur.\n(3) Pedagogical Content Knowledge (PCK) matematika SD menyatukan ketepatan konseptual matematis dengan kepekaan pedagogis membantu anak bernalar jujur dan logis.\n(4) Data waktu lari tidak boleh dihitung rata-ratanya apabila nilai tengahnya sama.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(2), (3), dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan yang benar yaitu (1) kejadian saling bebas berarti hasil sebelumnya tidak memengaruhi peluang lemparan berikutnya; (2) kategori data harus lengkap dan tidak tumpang tindih agar pencacahan akurat; (3) pCK matematika memadukan penguasaan konsep hitung dengan strategi mengajar yang ramah penalaran anak. Sebaliknya, yang keliru adalah (4) mean (rata-rata) dan Median adalah ukuran pemusatan berbeda yang sama-sama sah dihitung pada data numerik waktu lari meski kebetulan nilai median kedua kelompok sama."
  },
  {
    "id": "SPGK4102-14",
    "number": 14,
    "module": "Modul 3: Pecahan, Desimal, Persen, dan Operasinya",
    "prompt": "Urutkan bilangan berikut dari nilai TERKECIL ke TERBESAR secara cermat: 0,625 ; 5/8 ; 64% ; 3/5 ; 0,605.",
    "options": {
      "A": "3/5 ; 0,605 ; 0,625 = 5/8 ; 64%",
      "B": "0,605 ; 3/5 ; 5/8 ; 64% ; 0,625",
      "C": "3/5 ; 0,625 ; 0,605 ; 64% ; 5/8",
      "D": "64% ; 5/8 ; 0,625 ; 0,605 ; 3/5",
      "E": "0,605 ; 0,625 ; 3/5 ; 5/8 ; 64%"
    },
    "correctAnswer": "A",
    "explanation": "Konversi ke perseribu/desimal: 3/5 = 0,600; 0,605; 5/8 = 0,625 (senilai dengan 0,625); 64% = 0,640. Jadi urutan terkecil ke terbesar: 3/5 (0,600), 0,605, 5/8 = 0,625, lalu 64% (0,640)."
  },
  {
    "id": "SPGK4102-15",
    "number": 15,
    "module": "Modul 3: Pecahan, Desimal, Persen, dan Operasinya",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Aritmatika dan Pengolahan Data di SD:\n(1) Proyek investigasi menggantikan penguasaan operasi dasar penjumlahan dan pembagian.\n(2) Pedagogical Content Knowledge (PCK) matematika SD menyatukan ketepatan konseptual matematis dengan kepekaan pedagogis membantu anak bernalar jujur dan logis.\n(3) Modus paling berguna untuk menentukan preferensi atau kategori paling dominan dalam pengambilan keputusan stok/layanan.\n(4) Penguasaan sifat operasi hitung (komutatif, asosiatif, distributif) memampukan siswa berhitung strategis dan fleksibel secara mental.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(2), (3), dan (4)",
      "C": "(1) dan (3)",
      "D": "(2) dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang benar yaitu (2) pCK matematika memadukan penguasaan konsep hitung dengan strategi mengajar yang ramah penalaran anak; (3) modus tepat digunakan untuk mengidentifikasi kategori terbanyak atau pilihan paling populer; (4) pemahaman sifat operasi memberi fleksibilitas strategi berhitung mental tanpa hafalan kaku. Sebaliknya, yang keliru adalah (1) proyek investigasi statistik justru mempraktikkan penguasaan operasi dasar hitung (penjumlahan, pembagian, persen) dalam konteks analisis data bermakna—bukan menggantikannya."
  },
  {
    "id": "SPGK4102-16",
    "number": 16,
    "module": "Modul 4: Rasio, Perbandingan, Skala, dan Kecepatan",
    "prompt": "Perbandingan uang tabungan Dika dan Bima adalah 3 : 5. Jika selisih uang mereka adalah Rp48.000,00, berapakah jumlah keseluruhan uang tabungan Dika dan Bima?",
    "options": {
      "A": "Rp120.000,00",
      "B": "Rp160.000,00",
      "C": "Rp192.000,00",
      "D": "Rp240.000,00",
      "E": "Rp144.000,00"
    },
    "correctAnswer": "C",
    "explanation": "Selisih rasio = 5 - 3 = 2 bagian = Rp48.000 => 1 bagian = Rp24.000. Jumlah rasio = 3 + 5 = 8 bagian => 8 × Rp24.000 = Rp192.000,00."
  },
  {
    "id": "SPGK4102-17",
    "number": 17,
    "module": "Modul 4: Rasio, Perbandingan, Skala, dan Kecepatan",
    "prompt": "Sebuah proyek perbaikan pagar sekolah direncanakan selesai dalam 20 hari oleh 12 pekerja. Setelah bekerja tepat 5 hari, pekerjaan dihentikan 3 hari karena hujan deras. Agar tetap selesai tepat pada hari ke-20 dari awal, berapa banyak pekerja TAMBAHAN yang diperlukan untuk sisa hari kerja?",
    "options": {
      "A": "6 pekerja tambahan",
      "B": "5 pekerja tambahan",
      "C": "4 pekerja tambahan",
      "D": "3 pekerja tambahan",
      "E": "15 pekerja tambahan"
    },
    "correctAnswer": "D",
    "explanation": "Total beban = 12 × 20 = 240 orang-hari. Sudah selesai = 12 × 5 = 60 orang-hari. Sisa beban = 180 orang-hari. Sisa waktu = 20 - 5 - 3 = 12 hari. Total pekerja dibutuhkan = 180 / 12 = 15 pekerja -> tambahan = 15 - 12 = 3 pekerja."
  },
  {
    "id": "SPGK4102-18",
    "number": 18,
    "module": "Modul 4: Rasio, Perbandingan, Skala, dan Kecepatan",
    "prompt": "Sebuah bus berangkat dari Kota P pukul 06.30 menuju Kota Q yang berjarak 210 km dengan kecepatan rata-rata 60 km/jam. Di tengah perjalanan bus beristirahat selama 25 menit. Pada pukul berapakah bus tiba di Kota Q?",
    "options": {
      "A": "Pukul 10.00",
      "B": "Pukul 09.55",
      "C": "Pukul 10.15",
      "D": "Pukul 10.30",
      "E": "Pukul 10.25"
    },
    "correctAnswer": "E",
    "explanation": "Waktu tempuh berkendara = 210 / 60 = 3,5 jam = 3 jam 30 menit. Ditambah istirahat 25 menit => total waktu = 3 jam 55 menit. 06.30 + 3 jam 55 menit = pukul 10.25."
  },
  {
    "id": "SPGK4102-19",
    "number": 19,
    "module": "Modul 4: Rasio, Perbandingan, Skala, dan Kecepatan",
    "prompt": "Pada denah sekolah berskala 1 : 400, taman berbentuk persegi panjang memiliki ukuran panjang 6 cm dan lebar 4 cm. Berapakah luas sebenarnya taman sekolah tersebut dalam satuan m²?",
    "options": {
      "A": "384 m²",
      "B": "96 m² (ukuran 24 cm² × 4 = 96 m²)",
      "C": "240 m²",
      "D": "9.600 m²",
      "E": "3.840 m²"
    },
    "correctAnswer": "A",
    "explanation": "Panjang asli = 6 × 400 cm = 2.400 cm = 24 m; lebar asli = 4 × 400 cm = 1.600 cm = 16 m. Luas = 24 × 16 = 384 m² (perhatikan kesalahan klasik siswa mengalikan luas peta dengan 400 bukan 400²!)."
  },
  {
    "id": "SPGK4102-20",
    "number": 20,
    "module": "Modul 4: Rasio, Perbandingan, Skala, dan Kecepatan",
    "prompt": "Manakah situasi di kelas V berikut yang merupakan perbandingan BERBALIK NILAI (inverse proportion) bukan senilai?",
    "options": {
      "A": "Banyaknya buku tulis yang dibeli dan total harga yang harus dibayar pada harga satuan tetap",
      "B": "Kecepatan rata-rata bersepeda dan waktu tempuh yang diperlukan untuk menempuh jarak sekolah yang tetap sama",
      "C": "Jarak tempuh mobil pada kecepatan konstan dan banyaknya bahan bakar yang terpakai",
      "D": "Jumlah siswa yang piket dan luas lantai yang mampu dibersihkan dalam waktu 15 menit per orang tetap, berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "E": "Berat tepung terigu dan jumlah potong roti dengan takaran resep yang sama persis"
    },
    "correctAnswer": "B",
    "explanation": "Pada jarak konstan (s = v × t), kecepatan (v) dan waktu (t) berbanding terbalik: jika v naik 2 kali lipat, t menjadi 1/2 kali semula."
  },
  {
    "id": "SPGK4102-21",
    "number": 21,
    "module": "Modul 5: Aritmatika Sosial dan Literasi Finansial SD",
    "prompt": "Sebuah toko buku memberikan diskon ganda \"20% + 10%\" untuk satu set ensiklopedia anak seharga Rp200.000,00. Mengapa diskon bertingkat 20% + 10% BUKAN berarti diskon 30%, dan berapa harga yang sebenarnya harus dibayar pembeli?",
    "options": {
      "A": "Harga bayar Rp140.000,00 karena diskon 20% + 10% identik dengan diskon tunggal 30%",
      "B": "Harga bayar Rp150.000,00 karena diskon kedua umumnya dihitung dari setengah harga awal, berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "C": "Harga bayar Rp144.000,00 karena diskon 10% kedua dihitung atas sisa harga setelah diskon pertama, setara diskon total 28%, bukan 30%",
      "D": "Harga bayar Rp164.000,00 karena 10% ditambahkan kembali sebagai pajak barang",
      "E": "Harga bayar Rp180.000,00 karena diskon kedua hanya berlaku jika membeli sepuluh set, sesuai urutan langkah prosedural mekanis pada lembar kerja siswa"
    },
    "correctAnswer": "C",
    "explanation": "Harga setelah diskon 20% = 80% × Rp200.000 = Rp160.000. Setelah diskon tambahan 10% = 90% × Rp160.000 = Rp144.000 (diskon efektif 28%)."
  },
  {
    "id": "SPGK4102-22",
    "number": 22,
    "module": "Modul 5: Aritmatika Sosial dan Literasi Finansial SD",
    "prompt": "Koperasi sekolah membeli 1 dus berisi 40 buku tulis seharga Rp120.000,00. Jika koperasi ingin memperoleh keuntungan bersih sebesar 25% dari seluruh pembelian setelah semua buku terjual habis, berapa harga jual tiap 1 buku tulis?",
    "options": {
      "A": "Rp3.000,00 per buku",
      "B": "Rp3.250,00 per buku",
      "C": "Rp3.500,00 per buku",
      "D": "Rp3.750,00 per buku",
      "E": "Rp4.000,00 per buku"
    },
    "correctAnswer": "D",
    "explanation": "Harga beli per buku = 120.000 / 40 = Rp3.000. Untung 25% = 0,25 × 3.000 = Rp750 -> harga jual = Rp3.750,00/buku."
  },
  {
    "id": "SPGK4102-23",
    "number": 23,
    "module": "Modul 5: Aritmatika Sosial dan Literasi Finansial SD",
    "prompt": "Seorang pedagang membeli sekarung beras tertulis bruto 50 kg dan tara 2% seharga Rp588.000,00 per karung. Jika seluruh isi bersih beras (neto) dijual eceran Rp13.000,00 per kg, berapakah keuntungan yang diperoleh pedagang dari satu karung tersebut?",
    "options": {
      "A": "Untung Rp62.000,00",
      "B": "Rugi Rp1.000,00",
      "C": "Untung Rp36.000,00",
      "D": "Impasa (tidak untung maupun rugi)",
      "E": "Untung Rp49.000,00"
    },
    "correctAnswer": "E",
    "explanation": "Tara = 2% × 50 kg = 1 kg -> Neto = 50 - 1 = 49 kg. Penjualan = 49 × 13.000 = Rp637.000. Untung = 637.000 - 588.000 = Rp49.000,00."
  },
  {
    "id": "SPGK4102-24",
    "number": 24,
    "module": "Modul 5: Aritmatika Sosial dan Literasi Finansial SD",
    "prompt": "Ayah menabung di koperasi simpanan pelajar sebesar Rp2.400.000,00 dengan bunga tunggal 6% per tahun. Setelah tepat 10 bulan, seluruh tabungan dan bunganya diambil. Berapakah total uang yang diterima ayah?",
    "options": {
      "A": "Rp2.520.000,00",
      "B": "Rp2.544.000,00",
      "C": "Rp2.640.000,00",
      "D": "Rp2.480.000,00",
      "E": "Rp2.412.000,00"
    },
    "correctAnswer": "A",
    "explanation": "Bunga 10 bulan = (10/12) × (6/100) × 2.400.000 = 0,05 × 2.400.000 = Rp120.000. Total akhir = Rp2.400.000 + Rp120.000 = Rp2.520.000,00."
  },
  {
    "id": "SPGK4102-25",
    "number": 25,
    "module": "Modul 5: Aritmatika Sosial dan Literasi Finansial SD",
    "prompt": "Dua kemasan jus buah merek yang sama dijual di kantin: Kemasan A isi 250 ml seharga Rp6.000,00 dan Kemasan B isi 400 ml seharga Rp9.200,00. Jika siswa diminta menganalisis pilihan paling hemat per mililiter (unit rate), manakah kesimpulan yang akurat?",
    "options": {
      "A": "Kemasan A lebih hemat karena harganya Rp6.000 lebih kecil daripada Rp9.200, berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "B": "Kemasan B lebih hemat karena harga satuannya Rp23/ml dibandingkan Kemasan A yang Rp24/ml",
      "C": "Keduanya sama persis nilai hematnya karena kelipatan 100",
      "D": "Kemasan A lebih hemat Rp2/ml daripada Kemasan B",
      "E": "Tidak dapat dibandingkan karena ukurannya bukan kelipatan 500 ml"
    },
    "correctAnswer": "B",
    "explanation": "Unit rate Kemasan A = 6.000 / 250 = Rp24/ml; Kemasan B = 9.200 / 400 = Rp23/ml. Jadi Kemasan B lebih hemat Rp1 per mililiter."
  },
  {
    "id": "SPGK4102-26",
    "number": 26,
    "module": "Modul 9: Peluang Sederhana dan Strategi Pembelajaran Aritmatika-Data di SD",
    "prompt": "\"Mengerti matematika bukan sekadar tahu aturan prosedur hitung untuk mendapat jawaban benar (instrumental understanding), melainkan memahami mengapa suatu prosedur bekerja dan keterkaitannya antar-konsep (relational understanding).\" Pembedaan dua jenis pemahaman matematika tersebut dikemukakan oleh ...",
    "options": {
      "A": "Richard R. Skemp",
      "B": "Noam Chomsky",
      "C": "Albert Bandura",
      "D": "Erik Erikson",
      "E": "Lawrence Kohlberg"
    },
    "correctAnswer": "A",
    "explanation": "Richard Skemp membedakan pemahaman instrumental (\"rules without reasons\") dan pemahaman relasional (\"knowing both what to do and why\")—yang menjadi landasan penting agar siswa SD memahami makna konsep pecahan, FPB/KPK, dan rata-rata."
  },
  {
    "id": "SPGK4102-27",
    "number": 27,
    "module": "Modul 6: Pola Bilangan, Aljabar Awal, dan Pemecahan Masalah",
    "prompt": "Dalam suatu kegiatan pramuka, terdapat 28 siswa. Diketahui siswa yang membawa tali pramuka ada 19 anak, yang membawa kompas ada 15 anak, dan yang tidak membawa keduanya ada 3 anak. Berapa anak yang membawa KEDUANYA (tali sekaligus kompas)?",
    "options": {
      "A": "6 anak",
      "B": "12 anak",
      "C": "4 anak",
      "D": "9 anak",
      "E": "11 anak"
    },
    "correctAnswer": "D",
    "explanation": "n(A ∪ B) = 28 - 3 = 25. Menggunakan prinsip inklusi-eksklusi: n(A ∩ B) = n(A) + n(B) - n(A ∪ B) = 19 + 15 - 25 = 9 anak."
  },
  {
    "id": "SPGK4102-28",
    "number": 28,
    "module": "Modul 6: Pola Bilangan, Aljabar Awal, dan Pemecahan Masalah",
    "prompt": "Dalam kandang peternakan terdapat ayam (2 kaki) dan kambing (4 kaki) sebanyak 22 ekor seluruhnya. Jika jumlah seluruh kaki hewan adalah 62 kaki, berapakah selisih banyak ayam dan kambing?",
    "options": {
      "A": "Selisih 6 ekor (14 ayam dan 8 kambing)",
      "B": "Selisih 2 ekor (12 ayam dan 10 kambing)",
      "C": "Selisih 8 ekor (15 ayam dan 7 kambing)",
      "D": "Selisih 10 ekor (16 ayam dan 6 kambing)",
      "E": "Selisih 4 ekor (13 ayam dan 9 kambing)"
    },
    "correctAnswer": "E",
    "explanation": "Misal jika semua 22 ekor ayam = 44 kaki. Kelebihan kaki = 62 - 44 = 18 kaki; tiap pergantian ayam ke kambing tambah 2 kaki -> kambing = 18/2 = 9 ekor, ayam = 22 - 9 = 13 ekor. Selisih = 13 - 9 = 4 ekor."
  },
  {
    "id": "SPGK4102-29",
    "number": 29,
    "module": "Modul 6: Pola Bilangan, Aljabar Awal, dan Pemecahan Masalah",
    "prompt": "Menurut langkah pemecahan masalah George Polya (Memahami masalah, Merencanakan strategi, Melaksanakan rencana, Memeriksa kembali/Look Back), mengapa langkah keempat (\"Memeriksa kembali / Looking Back\") paling sering dilewatkan guru dan siswa di SD padahal bernilai HOTS paling tinggi?",
    "options": {
      "A": "Karena memeriksa kembali melatih siswa mengevaluasi kewajaran hasil dalam konteks soal, menemukan cara alternatif lebih cerdas",
      "B": "Sebab langkah keempat hanya berisi perintah menulis ulang hasil akhir perhitungan dengan urutan terbalik",
      "C": "Karena langkah memeriksa kembali dilarang saat ujian berwaktu terbatas",
      "D": "Sebab hanya soal tingkat universitas yang memiliki jawaban akhir yang perlu dicek",
      "E": "Karena langkah pertama dan keempat menurut Polya bermakna sama persis"
    },
    "correctAnswer": "A",
    "explanation": "Tahap Looking Back mengembangkan metakognisi matematis: menguji apakah jawaban masuk akal terhadap kondisi awal soal serta memperluas strategi pemecahan masalah."
  },
  {
    "id": "SPGK4102-30",
    "number": 30,
    "module": "Modul 6: Pola Bilangan, Aljabar Awal, dan Pemecahan Masalah",
    "prompt": "Guru memperkenalkan konsep aljabar awal di kelas V melalui teka-teki timbangan setimbang tanpa huruf x-y yang menakutkan dulu: \"2 kantong kelereng identik ditambah 5 kelereng lepas sama berat dengan 1 kantong kelereng identik ditambah 14 kelereng lepas.\" Banyak kelereng dalam setiap 1 kantong dan nilai pedagogis model timbangan adalah ...",
    "options": {
      "A": "7 kelereng; timbangan hanya melatih pengukuran massa benda IPA, guna mempercepat pencatatan rangkuman materi sains dan bilangan sebelum evaluasi akhir bab",
      "B": "9 kelereng; model timbangan memaknai persamaan aljabar secara visual sebagai kesetimbangan dua sisi sehingga aturan pengurangan/penambahan ruas kiri-kanan sama rata terasa logis alami",
      "C": "19 kelereng; memindahkan angka lintas sama dengan dilakukan dengan menebak acak, dengan memprioritaskan hasil hitungan cepat tanpa verifikasi satuan",
      "D": "4,5 kelereng; siswa langsung diajarkan rumus kuadrat setelah contoh pertama, tanpa mengaitkan variabel pengamatan dengan pembuktian empiris sederhana",
      "E": "11 kelereng; timbangan menggantikan berbagai kebutuhan penguasaan fakta penjumlahan dasar, berdasarkan penerapan rumus simbolik langsung tanpa memahami prinsip nilai tempat atau konsep awal"
    },
    "correctAnswer": "B",
    "explanation": "2K + 5 = 1K + 14 => kurangi 1K dan 5 di kedua sisi => 1K = 9 kelereng. Analogi neraca membangun makna sejati tanda \"=\" sebagai keseimbangan ekuivalensi, bukan sekadar \"tanda hasil hitung\"."
  },
  {
    "id": "SPGK4102-31",
    "number": 31,
    "module": "Modul 7: Pengumpulan Data dan Penyajian Tabel/Diagram",
    "prompt": "Guru menugaskan siswa kelas V menyajikan data suhu tubuh pasien setiap 2 jam selama 12 jam pengamatan serta data perbandingan jumlah peminjam buku per jenis genre (Fiksi, Sains, Sejarah, Biografi) di perpustakaan. Pasangan jenis diagram paling tepat untuk kedua data tersebut berturut-turut adalah ...",
    "options": {
      "A": "Diagram lingkaran untuk suhu tubuh berkala dan diagram garis untuk jenis genre buku, berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "B": "Diagram batang untuk suhu per 2 jam dan diagram garis untuk jenis genre buku, sesuai urutan langkah prosedural mekanis pada lembar kerja siswa",
      "C": "Diagram garis untuk suhu tubuh berkala dan diagram batang atau lingkaran untuk perbandingan kategori genre buku",
      "D": "Piktogram tanpa legenda skala untuk keduanya agar lebih cepat digambar",
      "E": "Tabel acak tanpa judul kolom maupun satuan pengukuran apa pun"
    },
    "correctAnswer": "C",
    "explanation": "Pemilihan diagram ditentukan oleh sifat data: data runtun waktu (time-series) terbaik ditampilkan dengan diagram garis guna melihat tren naik-turun, sedangkan data kategorikal diskret dengan diagram batang/lingkaran."
  },
  {
    "id": "SPGK4102-32",
    "number": 32,
    "module": "Modul 7: Pengumpulan Data dan Penyajian Tabel/Diagram",
    "prompt": "Sebuah survei hobi terhadap 120 siswa SD disajikan dalam diagram lingkaran: Olahraga 135°, Membaca 90°, Musik 75°, dan sisanya Melukis. Berapakah banyak siswa yang memilih hobi Melukis?",
    "options": {
      "A": "15 siswa",
      "B": "30 siswa",
      "C": "45 siswa",
      "D": "20 siswa",
      "E": "25 siswa"
    },
    "correctAnswer": "D",
    "explanation": "Sudut total lingkaran 360°. Sudut Melukis = 360 - 300 = 60° (seperenam lingkaran). Jumlah siswa = 1/6 × 120 = 20 siswa."
  },
  {
    "id": "SPGK4102-33",
    "number": 33,
    "module": "Modul 7: Pengumpulan Data dan Penyajian Tabel/Diagram",
    "prompt": "Perhatikan sebuah iklan produk makanan yang menampilkan diagram batang kenaikan penjualan tahun 2024 vs 2025: batang 2024 (1.000 unit) dibuat pendek 1 cm, sedangkan batang 2025 (1.050 unit) digambar sangat tinggi 6 cm karena sumbu tegak tidak dimulai dari nol (truncated axis mulai dari 990). Analisis literasi data kritis paling tepat terhadap grafik tersebut adalah ...",
    "options": {
      "A": "Penjualan memang benar-benar melonjak enam kali lipat dari tahun 2024 ke tahun 2025, dengan memprioritaskan hasil hitungan cepat tanpa verifikasi satuan",
      "B": "Sumbu tegak pada diagram batang umumnya dianjurkan dimulai dari angka 990 agar kertas hemat, berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "C": "Kenaikan 50 unit dari 1.000 unit sama dengan pertumbuhan sebesar 500%, guna mempercepat pencatatan rangkuman materi sains dan bilangan sebelum evaluasi akhir bab",
      "D": "Tidak ada masalah visualisasi apa pun karena pembaca tidak perlu melihat angka sumbu tegak, sesuai urutan langkah prosedural mekanis pada lembar kerja siswa",
      "E": "Grafik tersebut menyesatkan secara visual karena pemotongan sumbu tegak membuat kenaikan kecil 5% tampak seolah melonjak enam kali lipat"
    },
    "correctAnswer": "E",
    "explanation": "Melatih literasi statistika kritis sejak SD membantu siswa membaca skala sumbu grafik dengan cermat agar tidak tertipu manipulasi visual media/iklan."
  },
  {
    "id": "SPGK4102-34",
    "number": 34,
    "module": "Modul 7: Pengumpulan Data dan Penyajian Tabel/Diagram",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Aritmatika dan Pengolahan Data di SD:\n(1) Penguasaan sifat operasi hitung (komutatif, asosiatif, distributif) memampukan siswa berhitung strategis dan fleksibel secara mental.\n(2) Kekuatan literasi statistik terletak pada memilih ukuran pemusatan yang tepat: ketika distribusi miring atau ada outlier ekstrem, Median jauh lebih representatif daripada Mean.\n(3) Data waktu lari tidak boleh dihitung rata-ratanya apabila nilai tengahnya sama.\n(4) Proyek investigasi menggantikan penguasaan operasi dasar penjumlahan dan pembagian.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "A",
    "explanation": "Pernyataan yang benar yaitu (1) pemahaman sifat operasi memberi fleksibilitas strategi berhitung mental tanpa hafalan kaku; (2) median lebih tahan terhadap nilai pencilan (outlier) ekstrem dibanding rata-rata hitung. Sebaliknya, yang keliru adalah (3) mean (rata-rata) dan Median adalah ukuran pemusatan berbeda yang sama-sama sah dihitung pada data numerik waktu lari meski kebetulan nilai median kedua kelompok sama; (4) proyek investigasi statistik justru mempraktikkan penguasaan operasi dasar hitung (penjumlahan, pembagian, persen) dalam konteks analisis data bermakna—bukan menggantikannya."
  },
  {
    "id": "SPGK4102-35",
    "number": 35,
    "module": "Modul 7: Pengumpulan Data dan Penyajian Tabel/Diagram",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Aritmatika dan Pengolahan Data di SD:\n(1) Konsep \"leveling out\" (meratakan adil tinggi menara: 2+4+6+8 = 20 -> masing-masing 5) memberi intuisi konseptual mengapa rumus rata-rata membagi total secara merata.\n(2) Data waktu lari tidak boleh dihitung rata-ratanya apabila nilai tengahnya sama.\n(3) Kejelasan legenda skala serta pemilihan unit representasi yang tepat (misal FPB(55, 70) = 5 kg atau kelipatan 10 kg dengan setengah gambar) menjaga ketepatan data piktogram.\n(4) Proyek investigasi menggantikan penguasaan operasi dasar penjumlahan dan pembagian.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang benar yaitu (1) model meratakan menara (leveling out) memberi pemahaman makna rata-rata sebagai pembagian adil; (3) skala piktogram berbasis faktor persekutuan yang jelas mencegah kesalahan baca grafik gambar. Sebaliknya, yang keliru adalah (2) mean (rata-rata) dan Median adalah ukuran pemusatan berbeda yang sama-sama sah dihitung pada data numerik waktu lari meski kebetulan nilai median kedua kelompok sama; (4) proyek investigasi statistik justru mempraktikkan penguasaan operasi dasar hitung (penjumlahan, pembagian, persen) dalam konteks analisis data bermakna—bukan menggantikannya."
  },
  {
    "id": "SPGK4102-36",
    "number": 36,
    "module": "Modul 8: Ukuran Pemusatan Data (Mean, Median, Modus) dan Penyebaran Sederhana",
    "prompt": "Cermati dua pernyataan berikut pada materi Aritmatika dan Pengolahan Data di SD:\nPernyataan: Pendekatan investigasi statistik memosisikan anak sebagai penanya kritis yang mengolah data nyata menjadi wawasan bermakna.\nAlasan: Mengamati jangkauan (range = max - min) mengajarkan siswa bahwa dua kelompok dengan rata-rata sama dapat memiliki tingkat kesenjangan atau konsistensi yang sangat berbeda.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar dan Alasan salah",
      "C": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "D": "Pernyataan salah dan Alasan benar",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan benar karena pendekatan investigasi statistik mengajak siswa mengumpulkan dan memaknai data nyata, dan Alasan juga benar karena ukuran jangkauan (range) memperlihatkan perbedaan penyebaran pada dua kelompok bermodus/mean sama; namun kedua konsep ini membahas fase berbeda dalam literasi data (pendekatan pedagogis vs ukuran dispersi) sehingga tidak berkausalitas langsung."
  },
  {
    "id": "SPGK4102-37",
    "number": 37,
    "module": "Modul 8: Ukuran Pemusatan Data (Mean, Median, Modus) dan Penyebaran Sederhana",
    "prompt": "Cermati dua pernyataan berikut pada materi Aritmatika dan Pengolahan Data di SD:\nPernyataan: Koin tidak punya memori; pemahaman kejadian saling bebas melatih literasi peluang yang rasional sekaligus membentengi anak dari pola pikir spekulatif/judi.\nAlasan: Proyek investigasi menggantikan penguasaan operasi dasar penjumlahan dan pembagian.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "C": "Pernyataan salah dan Alasan benar",
      "D": "Pernyataan benar dan Alasan salah",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan benar karena kejadian saling bebas pada koin membuat peluang tiap lemparan tetap 1/2 tanpa dipengaruhi hasil sebelumnya, sedangkan Alasan salah karena proyek investigasi data justru membutuhkan dan memperkuat pemahaman operasi hitung dasar, bukan meniadakannya."
  },
  {
    "id": "SPGK4102-38",
    "number": 38,
    "module": "Modul 8: Ukuran Pemusatan Data (Mean, Median, Modus) dan Penyebaran Sederhana",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Aritmatika dan Pengolahan Data di SD yang TIDAK TEPAT?",
    "options": {
      "A": "Modus paling berguna untuk menentukan preferensi atau kategori paling dominan dalam pengambilan keputusan stok/layanan.",
      "B": "Pendekatan investigasi statistik memosisikan anak sebagai penanya kritis yang mengolah data nyata menjadi wawasan bermakna.",
      "C": "Model luas 10×10 grid dan penyamaan banyak angka desimal (0,4 = 0,40) memecahkan bias bilangan bulat secara visual konkret.",
      "D": "Penguasaan sifat operasi hitung (komutatif, asosiatif, distributif) memampukan siswa berhitung strategis dan fleksibel secara mental.",
      "E": "Data waktu lari tidak boleh dihitung rata-ratanya apabila nilai tengahnya sama."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena mean (rata-rata) dan Median adalah ukuran pemusatan berbeda yang sama-sama sah dihitung pada data numerik waktu lari meski kebetulan nilai median kedua kelompok sama. Keempat pernyataan lainnya benar karena modus tepat digunakan untuk mengidentifikasi kategori terbanyak atau pilihan paling populer, investigasi statistik melatih siswa merumuskan pertanyaan dan menafsirkan data nyata secara kritis, grid 10×10 dan penyamaan nilai tempat desimal meluruskan miskonsepsi membandingkan desimal, dan pemahaman sifat operasi memberi fleksibilitas strategi berhitung mental tanpa hafalan kaku."
  },
  {
    "id": "SPGK4102-39",
    "number": 39,
    "module": "Modul 8: Ukuran Pemusatan Data (Mean, Median, Modus) dan Penyebaran Sederhana",
    "prompt": "Nilai rata-rata ulangan IPA 24 siswa kelas V semula adalah 75,0. Setelah 1 siswa mengikuti ujian susulan dan digabungkan, rata-rata kelas menjadi 76,0. Berapakah nilai siswa susulan tersebut?",
    "options": {
      "A": "100",
      "B": "77 (karena rata-rata hanya naik sebesar 1 poin dari 75 ke 76)",
      "C": "99 (karena 75 + 24 = 99)",
      "D": "85 (karena 76 + 9 = 85)",
      "E": "90 (karena rata-rata baru mendekati 80)"
    },
    "correctAnswer": "A",
    "explanation": "Agar rata-rata 25 orang naik 1 poin menjadi 76, siswa ke-25 harus membawa nilai 76 + (24 × 1) = 100; atau lewat total: (25 × 76) - (24 × 75) = 1.900 - 1.800 = 100."
  },
  {
    "id": "SPGK4102-40",
    "number": 40,
    "module": "Modul 8: Ukuran Pemusatan Data (Mean, Median, Modus) dan Penyebaran Sederhana",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Aritmatika dan Pengolahan Data di SD, KECUALI ...",
    "options": {
      "A": "Modus paling berguna untuk menentukan preferensi atau kategori paling dominan dalam pengambilan keputusan stok/layanan.",
      "B": "Data waktu lari tidak boleh dihitung rata-ratanya apabila nilai tengahnya sama.",
      "C": "Pendekatan investigasi statistik memosisikan anak sebagai penanya kritis yang mengolah data nyata menjadi wawasan bermakna.",
      "D": "Model luas 10×10 grid dan penyamaan banyak angka desimal (0,4 = 0,40) memecahkan bias bilangan bulat secara visual konkret.",
      "E": "Penguasaan sifat operasi hitung (komutatif, asosiatif, distributif) memampukan siswa berhitung strategis dan fleksibel secara mental."
    },
    "correctAnswer": "B",
    "explanation": "Pilihan B keliru karena mean (rata-rata) dan Median adalah ukuran pemusatan berbeda yang sama-sama sah dihitung pada data numerik waktu lari meski kebetulan nilai median kedua kelompok sama. Keempat pernyataan lainnya benar karena modus tepat digunakan untuk mengidentifikasi kategori terbanyak atau pilihan paling populer, investigasi statistik melatih siswa merumuskan pertanyaan dan menafsirkan data nyata secara kritis, grid 10×10 dan penyamaan nilai tempat desimal meluruskan miskonsepsi membandingkan desimal, dan pemahaman sifat operasi memberi fleksibilitas strategi berhitung mental tanpa hafalan kaku."
  },
  {
    "id": "SPGK4102-41",
    "number": 41,
    "module": "Modul 9: Peluang Sederhana dan Strategi Pembelajaran Aritmatika-Data di SD",
    "prompt": "Dalam satu kantong tertutup terdapat 5 kelereng merah, 3 kelereng biru, dan 2 kelereng hijau. Jika seorang siswa mengambil 1 kelereng secara acak tanpa melihat, peluang terambilnya kelereng BUKAN berwarna merah adalah ...",
    "options": {
      "A": "2/10 atau 20%",
      "B": "3/10 atau 30%",
      "C": "5/10 = 1/2 atau 50%",
      "D": "8/10 = 4/5 atau 80%",
      "E": "1/3 atau 33,3%"
    },
    "correctAnswer": "C",
    "explanation": "Total ruang sampel = 5 + 3 + 2 = 10. Peluang bukan merah = (3 + 2)/10 = 5/10 = 1/2 (atau 1 - 5/10 = 5/10)."
  },
  {
    "id": "SPGK4102-42",
    "number": 42,
    "module": "Modul 9: Peluang Sederhana dan Strategi Pembelajaran Aritmatika-Data di SD",
    "prompt": "Dari pernyataan-pernyataan tentang Aritmatika dan Pengolahan Data di SD berikut ini, manakah yang KELIRU atau tidak sesuai dengan prinsip BMP?",
    "options": {
      "A": "Modus paling berguna untuk menentukan preferensi atau kategori paling dominan dalam pengambilan keputusan stok/layanan.",
      "B": "Pendekatan investigasi statistik memosisikan anak sebagai penanya kritis yang mengolah data nyata menjadi wawasan bermakna.",
      "C": "Model luas 10×10 grid dan penyamaan banyak angka desimal (0,4 = 0,40) memecahkan bias bilangan bulat secara visual konkret.",
      "D": "Proyek investigasi menggantikan penguasaan operasi dasar penjumlahan dan pembagian.",
      "E": "Penguasaan sifat operasi hitung (komutatif, asosiatif, distributif) memampukan siswa berhitung strategis dan fleksibel secara mental."
    },
    "correctAnswer": "D",
    "explanation": "Pilihan D keliru karena proyek investigasi statistik justru mempraktikkan penguasaan operasi dasar hitung (penjumlahan, pembagian, persen) dalam konteks analisis data bermakna—bukan menggantikannya. Keempat pernyataan lainnya benar karena modus tepat digunakan untuk mengidentifikasi kategori terbanyak atau pilihan paling populer, investigasi statistik melatih siswa merumuskan pertanyaan dan menafsirkan data nyata secara kritis, grid 10×10 dan penyamaan nilai tempat desimal meluruskan miskonsepsi membandingkan desimal, dan pemahaman sifat operasi memberi fleksibilitas strategi berhitung mental tanpa hafalan kaku."
  },
  {
    "id": "SPGK4102-43",
    "number": 43,
    "module": "Modul 9: Peluang Sederhana dan Strategi Pembelajaran Aritmatika-Data di SD",
    "prompt": "Dua buah dadu bermata 1 sampai 6 dilemparkan bersamaan satu kali dalam permainan edukasi papan kelas V. Berapakah peluang munculnya kedua mata dadu berjumlah 7 dibanding berjumlah 12?",
    "options": {
      "A": "Keduanya sama-sama memiliki peluang 1/36 karena setiap angka hanya muncul sekali, berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "B": "Jumlah 12 lebih sering muncul daripada jumlah 7 karena angka 12 lebih besar, sesuai urutan langkah prosedural mekanis pada lembar kerja siswa",
      "C": "Jumlah 7 berpeluang 4/36 sedangkan jumlah 12 berpeluang 2/36, tanpa mengaitkan variabel pengamatan dengan pembuktian empiris sederhana",
      "D": "Jumlah 7 tidak mungkin terjadi dari pasangan dua mata dadu berbeda, dengan memprioritaskan hasil hitungan cepat tanpa verifikasi satuan",
      "E": "Jumlah 7 memiliki peluang jauh lebih besar yaitu 6/36 = 1/6, sedangkan jumlah 12 hanya berpeluang 1/36"
    },
    "correctAnswer": "E",
    "explanation": "Dari 36 kemungkinan pasangan berurutan (6 × 6), terdapat 6 pasangan berjumlah 7 dan hanya 1 pasangan berjumlah 12."
  },
  {
    "id": "SPGK4102-44",
    "number": 44,
    "module": "Modul 9: Peluang Sederhana dan Strategi Pembelajaran Aritmatika-Data di SD",
    "prompt": "Mengapa pendekatan Pembelajaran Matematika Realistik (PMRI/RME) dimulai dari masalah kontekstual yang dapat dibayangkan anak lalu membimbing siswa melakukan \"matematisasi horizontal ke vertikal\", alih-alih langsung memberikan rumus jadi di menit pertama?",
    "options": {
      "A": "Agar siswa mengalami sendiri bagaimana matematika lahir sebagai alat bernalar memecahkan masalah nyata lalu menemukan model simbolik/algoritmanya dengan pemahaman kokoh, bukan hafalan rapuh yang mudah tertukar",
      "B": "Karena rumus baku matematika tidak boleh sama sekali diperkenalkan di tingkat sekolah dasar, guna mempercepat pencatatan rangkuman materi sains dan bilangan sebelum evaluasi akhir bab",
      "C": "Supaya guru dapat memperlambat penyampaian materi menjadi satu topik per tahun ajaran, tanpa membandingkan keterkaitan antarvariabel melalui pengamatan fenomena nyata di sekitar siswa",
      "D": "Agar berbagai pelajaran berhitung diubah menjadi pelajaran menggambar pemandangan bebas, dengan menekankan ketepatan menyalin definisi ilmiah daripada merumuskan dugaan hasil percobaan",
      "E": "Sebab siswa kelas tinggi SD tidak mampu menggunakan notasi pecahan maupun simbol persentase, sesuai urutan pengerjaan soal rutin di buku teks tanpa menguji penalaran variasi masalah baru"
    },
    "correctAnswer": "A",
    "explanation": "Dalam PMRI (Freudenthal), matematika adalah aktivitas manusia (guided reinvention): siswa menemukan model konsep dari situasi nyata sebelum memformalkannya."
  },
  {
    "id": "SPGK4102-45",
    "number": 45,
    "module": "Modul 9: Peluang Sederhana dan Strategi Pembelajaran Aritmatika-Data di SD",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Aritmatika dan Pengolahan Data di SD, KECUALI ...",
    "options": {
      "A": "Modus paling berguna untuk menentukan preferensi atau kategori paling dominan dalam pengambilan keputusan stok/layanan.",
      "B": "Proyek investigasi menggantikan penguasaan operasi dasar penjumlahan dan pembagian.",
      "C": "Model luas 10×10 grid dan penyamaan banyak angka desimal (0,4 = 0,40) memecahkan bias bilangan bulat secara visual konkret.",
      "D": "Penguasaan sifat operasi hitung (komutatif, asosiatif, distributif) memampukan siswa berhitung strategis dan fleksibel secara mental.",
      "E": "Kategori pengumpulan data harus menyeluruh (exhaustive) dan tidak tumpang-tindih (mutually exclusive) agar seluruh respons responden terwakili jujur."
    },
    "correctAnswer": "B",
    "explanation": "Pilihan B keliru karena proyek investigasi statistik justru mempraktikkan penguasaan operasi dasar hitung (penjumlahan, pembagian, persen) dalam konteks analisis data bermakna—bukan menggantikannya. Keempat pernyataan lainnya benar karena modus tepat digunakan untuk mengidentifikasi kategori terbanyak atau pilihan paling populer, grid 10×10 dan penyamaan nilai tempat desimal meluruskan miskonsepsi membandingkan desimal, pemahaman sifat operasi memberi fleksibilitas strategi berhitung mental tanpa hafalan kaku, dan kategori data harus lengkap dan tidak tumpang tindih agar pencacahan akurat."
  },
  {
    "id": "SPGK4102-46",
    "number": 46,
    "module": "Modul 1: Sistem Bilangan Bulat dan Operasi Hitung",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Aritmatika dan Pengolahan Data di SD yang TIDAK TEPAT?",
    "options": {
      "A": "Modus paling berguna untuk menentukan preferensi atau kategori paling dominan dalam pengambilan keputusan stok/layanan.",
      "B": "Pendekatan investigasi statistik memosisikan anak sebagai penanya kritis yang mengolah data nyata menjadi wawasan bermakna.",
      "C": "Data waktu lari tidak boleh dihitung rata-ratanya apabila nilai tengahnya sama.",
      "D": "Model luas 10×10 grid dan penyamaan banyak angka desimal (0,4 = 0,40) memecahkan bias bilangan bulat secara visual konkret.",
      "E": "Penguasaan sifat operasi hitung (komutatif, asosiatif, distributif) memampukan siswa berhitung strategis dan fleksibel secara mental."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena mean (rata-rata) dan Median adalah ukuran pemusatan berbeda yang sama-sama sah dihitung pada data numerik waktu lari meski kebetulan nilai median kedua kelompok sama. Keempat pernyataan lainnya benar karena modus tepat digunakan untuk mengidentifikasi kategori terbanyak atau pilihan paling populer, investigasi statistik melatih siswa merumuskan pertanyaan dan menafsirkan data nyata secara kritis, grid 10×10 dan penyamaan nilai tempat desimal meluruskan miskonsepsi membandingkan desimal, dan pemahaman sifat operasi memberi fleksibilitas strategi berhitung mental tanpa hafalan kaku."
  },
  {
    "id": "SPGK4102-47",
    "number": 47,
    "module": "Modul 3: Pecahan, Desimal, Persen, dan Operasinya",
    "prompt": "Penduduk suatu kelurahan berjumlah 4.000 jiwa. Sebanyak 3/8 bagian bekerja di sektor pertanian, 35% di sektor perdagangan/jasa, 0,15 bagian di sektor industri/kerajinan, dan sisanya bekerja di bidang lain atau belum bekerja. Berapa banyak penduduk pada kategori sisanya tersebut?",
    "options": {
      "A": "600 jiwa",
      "B": "1.400 jiwa",
      "C": "1.500 jiwa",
      "D": "500 jiwa",
      "E": "400 jiwa"
    },
    "correctAnswer": "D",
    "explanation": "3/8 = 0,375 = 37,5%. Jumlah ketiga sektor = 37,5% + 35% + 15% = 87,5%. Sisa = 100% - 87,5% = 12,5% = 1/8 dari 4.000 = 500 jiwa."
  },
  {
    "id": "SPGK4102-48",
    "number": 48,
    "module": "Modul 5: Aritmatika Sosial dan Literasi Finansial SD",
    "prompt": "Siswa kelas VI membandingkan dua skema tabungan untuk membeli alat melukis seharga Rp150.000,00. Pada pekan pertama tabungan Rian baru Rp30.000,00 dan ia menabung rutin Rp15.000,00 setiap pekan berikutnya, sedangkan Sinta mulai dari Rp0 tetapi menabung rutin Rp20.000,00 per pekan. Manakah pernyataan analisis perbandingan yang tepat?",
    "options": {
      "A": "Rian akan umumnya selesai lebih lambat daripada Sinta untuk mencapai Rp150.000,00, guna mempercepat pencatatan rangkuman materi sains dan bilangan sebelum evaluasi akhir bab, sekaligus dilaksanakan berdasarkan hafalan rumus jadi tanpa penelusuran konsep dasar",
      "B": "Sinta mencapai Rp150.000,00 pada pekan ke-7 sehingga lebih cepat daripada Rian, berpedoman pada keseragaman jawaban akhir tunggal tanpa menelaah alasan logis di balik prosesnya, sekaligus dilaksanakan tanpa mengaitkan variabel pengamatan dengan pembuktian empiris sederhana",
      "C": "Pada pekan ke-6 tabungan Sinta tepat melampaui tabungan Rian sebesar Rp20.000,00, sesuai urutan pengerjaan soal rutin di buku teks tanpa menguji penalaran variasi masalah baru, sekaligus dilaksanakan dengan memprioritaskan hasil hitungan cepat tanpa verifikasi satuan",
      "D": "Rian dan Sinta mencapai Rp150.000,00 pada waktu yang persis sama yaitu pekan ke-8, dengan menekankan ketepatan menyalin definisi ilmiah daripada merumuskan dugaan hasil percobaan, sekaligus dilaksanakan sesuai urutan langkah prosedural mekanis pada lembar kerja siswa",
      "E": "Keduanya memiliki jumlah tabungan persis sama Rp120.000,00 di pekan ke-6, tetapi Rian membutuhkan tambahan 2 pekan tepat mencapai Rp150.000,00 sedangkan Sinta di pekan ke-7 baru Rp140.000,00 dan melampauinya menjadi Rp160.000,00 juga di pekan ke-8"
    },
    "correctAnswer": "E",
    "explanation": "Rian (selain Rp30rb awal + n×15rb): p6 = 30 + 90 = 120rb, p8 = 30 + 120 = 150rb. Sinta (n×20rb): p6 = 120rb, p7 = 140rb, p8 = 160rb. Sama-sama tuntas pada pekan ke-8!"
  },
  {
    "id": "SPGK4102-49",
    "number": 49,
    "module": "Modul 8: Ukuran Pemusatan Data (Mean, Median, Modus) dan Penyebaran Sederhana",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Aritmatika dan Pengolahan Data di SD, KECUALI ...",
    "options": {
      "A": "Proyek investigasi menggantikan penguasaan operasi dasar penjumlahan dan pembagian.",
      "B": "Modus paling berguna untuk menentukan preferensi atau kategori paling dominan dalam pengambilan keputusan stok/layanan.",
      "C": "Pendekatan investigasi statistik memosisikan anak sebagai penanya kritis yang mengolah data nyata menjadi wawasan bermakna.",
      "D": "Model luas 10×10 grid dan penyamaan banyak angka desimal (0,4 = 0,40) memecahkan bias bilangan bulat secara visual konkret.",
      "E": "Penguasaan sifat operasi hitung (komutatif, asosiatif, distributif) memampukan siswa berhitung strategis dan fleksibel secara mental."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena proyek investigasi statistik justru mempraktikkan penguasaan operasi dasar hitung (penjumlahan, pembagian, persen) dalam konteks analisis data bermakna—bukan menggantikannya. Keempat pernyataan lainnya benar karena modus tepat digunakan untuk mengidentifikasi kategori terbanyak atau pilihan paling populer, investigasi statistik melatih siswa merumuskan pertanyaan dan menafsirkan data nyata secara kritis, grid 10×10 dan penyamaan nilai tempat desimal meluruskan miskonsepsi membandingkan desimal, dan pemahaman sifat operasi memberi fleksibilitas strategi berhitung mental tanpa hafalan kaku."
  },
  {
    "id": "SPGK4102-50",
    "number": 50,
    "module": "Modul 1: Sistem Bilangan Bulat dan Operasi Hitung",
    "prompt": "Berdasarkan teori tahapan perkembangan belajar matematika dari Zoltan P. Dienes (permainan bebas, terstruktur, pencarian sifat bersama, representasi, simbolisasi, dan formalisasi), pengenalan bilangan bulat negatif serta pecahan di SD paling efektif diawali dengan ...",
    "options": {
      "A": "memanipulasi beragam model konkret berbeda (kartu muatan, garis bilangan, lipatan kertas) agar siswa menangkap struktur konsep yang sama",
      "B": "menghafal definisi aljabar abstrak himpunan bilangan rasional sebelum melihat contoh nyata",
      "C": "menguji kecepatan siswa mengerjakan 50 soal pembagian susun tanpa pemahaman nilai tempat",
      "D": "membatasi alat peraga hanya pada satu bentuk gambar tunggal sepanjang semester",
      "E": "menunda pengenalan makna operasi hingga siswa menguasai seluruh rumus statistika lanjut"
    },
    "correctAnswer": "A",
    "explanation": "Zoltan Dienes merumuskan prinsip variabilitas perseptual (multiple embodiments) dan tahapan permainan konkret sebelum simbolisasi-formalisasi agar anak mengabstraksi konsep matematika secara kokoh."
  }
];
