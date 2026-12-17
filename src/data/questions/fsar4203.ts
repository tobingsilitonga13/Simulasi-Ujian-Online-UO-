import { Question } from '../../types/exam';

export const FSAR4203_QUESTIONS: Question[] = [
  {
    "id": "FSAR4203-01",
    "number": 1,
    "module": "Modul 1: Konsep Dasar Sistem Informasi Kearsipan",
    "prompt": "\"Keberhasilan penerapan sistem informasi organisasi harus dievaluasi secara menyeluruh melalui enam dimensi saling terkait: kualitas sistem, kualitas informasi, kualitas layanan, intensitas penggunaan, kepuasan pengguna, dan manfaat bersih (net benefits)\" merupakan model evaluasi dari ...",
    "options": {
      "A": "B.F. Skinner dan Ivan Pavlov dalam teori perilaku klasik",
      "B": "William H. DeLone dan Ephraim R. McLean",
      "C": "Jean Piaget dan Lawrence Kohlberg dalam kognitif anak",
      "D": "Noam Chomsky dan Ferdinand de Saussure dalam linguistik",
      "E": "Robert Chambers dan Paulo Freire dalam pendidikan desa"
    },
    "correctAnswer": "B",
    "explanation": "DeLone dan McLean merumuskan IS Success Model yang dipakai luas mengevaluasi implementasi sistem informasi manajemen maupun aplikasi kearsipan seperti SRIKANDI agar keberhasilan tidak diukur dari sekadar terpasangnya aplikasi, melainkan mutu rekod dan manfaat nyata layanan."
  },
  {
    "id": "FSAR4203-02",
    "number": 2,
    "module": "Modul 1: Konsep Dasar Sistem Informasi Kearsipan",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) MFA\n(2) Pembatasan hak akses minimal\n(3) QR Code\n\nKolom II:\n(a) menjembatani arsip fisik dan catatan digitalnya (verifikasi keaslian TTE cetak maupun inventarisasi cepat rak boks inaktif)\n(b) melindungi akun berwenang tinggi dari serangan pencurian kata sandi atau phishing sebelum menandatangani keputusan strategis\n(c) mencegah kebocoran informasi sensitif akibat kelalaian internal maupun penyusupan akun pengguna biasa\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(b), (2)–(c), dan (3)–(a)",
      "B": "(1)–(a), (2)–(b), dan (3)–(c)",
      "C": "(1)–(a), (2)–(c), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "A",
    "explanation": "Pasangan yang tepat: (1) MFA dengan (b) melindungi akun berwenang tinggi dari serangan pencurian kata sandi atau phishing sebelum menandatangani keputusan strategis; (2) Pembatasan hak akses minimal dengan (c) mencegah kebocoran informasi sensitif akibat kelalaian internal maupun penyusupan akun pengguna biasa; dan (3) QR Code dengan (a) menjembatani arsip fisik dan catatan digitalnya (verifikasi keaslian TTE cetak maupun inventarisasi cepat rak boks inaktif)."
  },
  {
    "id": "FSAR4203-03",
    "number": 3,
    "module": "Modul 1: Konsep Dasar Sistem Informasi Kearsipan",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Sistem Informasi Kearsipan yang TIDAK TEPAT?",
    "options": {
      "A": "Capture mengubah dokumen kerja dinamis menjadi arsip resmi terkendali dengan ikatan metadata kontekstual dan integritas tetap.",
      "B": "MFA melindungi akun berwenang tinggi dari serangan pencurian kata sandi atau phishing sebelum menandatangani keputusan strategis.",
      "C": "Pembatasan hak akses minimal mencegah kebocoran informasi sensitif akibat kelalaian internal maupun penyusupan akun pengguna biasa.",
      "D": "Pimpinan instansi dilarang membaca surat masuk di unitnya sendiri.",
      "E": "QR Code menjembatani arsip fisik dan catatan digitalnya (verifikasi keaslian TTE cetak maupun inventarisasi cepat rak boks inaktif)."
    },
    "correctAnswer": "D",
    "explanation": "Pilihan D keliru karena tujuan sistem informasi kearsipan justru mempercepat pengiriman serta disposisi digital sehingga pimpinan dapat membaca dan menindaklanjuti surat masuk unitnya secara aman berbasis hak akses. Keempat pernyataan lainnya benar karena begitu ditangkap ke sistem arsip, naskah keluar dari status draf bebas edit dan terlindungi jejak keasliannya sebagai bukti organisasi, lapisan verifikasi kedua (seperti token OTP atau biometrik) menghentikan penyerang meskipun kata sandi utama sempat bocor, prinsip least privilege memastikan tiap pegawai hanya berinteraksi dengan berkas yang menjadi kewenangan tugas resminya, dan pemindaian kode cepat memastikan salinan cetak bertanda tangan elektronik dapat diverifikasi langsung ke dokumen digital aslinya di server."
  },
  {
    "id": "FSAR4203-04",
    "number": 4,
    "module": "Modul 2: Standar Kebutuhan Fungsional Sistem Kearsipan (ISO 16175 & MoReq)",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) QR Code\n(2) DMS\n(3) Authority records berdasar ISAAR(CPF)\n\nKolom II:\n(a) menjembatani perubahan nomenklatur organisasi historis agar seluruh khazanahnya tetap terhubung di pencarian\n(b) menjembatani arsip fisik dan catatan digitalnya (verifikasi keaslian TTE cetak maupun inventarisasi cepat rak boks inaktif)\n(c) berfokus pada kolaborasi dokumen kerja yang bisa terus disunting\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(b), (2)–(c), dan (3)–(a)",
      "B": "(1)–(a), (2)–(b), dan (3)–(c)",
      "C": "(1)–(a), (2)–(c), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "A",
    "explanation": "Pasangan yang tepat: (1) QR Code dengan (b) menjembatani arsip fisik dan catatan digitalnya (verifikasi keaslian TTE cetak maupun inventarisasi cepat rak boks inaktif); (2) DMS dengan (c) berfokus pada kolaborasi dokumen kerja yang bisa terus disunting; dan (3) Authority records berdasar ISAAR(CPF) dengan (a) menjembatani perubahan nomenklatur organisasi historis agar seluruh khazanahnya tetap terhubung di pencarian."
  },
  {
    "id": "FSAR4203-05",
    "number": 5,
    "module": "Modul 2: Standar Kebutuhan Fungsional Sistem Kearsipan (ISO 16175 & MoReq)",
    "prompt": "Mengapa sistem informasi kearsipan yang andal melarang penghapusan langsung (direct delete) oleh pengguna biasa atas sebuah surat keluar yang telah ditandatangani dan diberi nomor registrasi resmi?",
    "options": {
      "A": "Karena tombol hapus pada perangkat lunak rusak secara bawaan, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "Karena arsip merupakan bukti sah peristiwa organisasi yang integritas dan riwayat keberadaannya hanya boleh dikurangi melalui prosedur penyusutan/pemusnahan resmi berotorisasi",
      "C": "Karena pengguna biasa hanya boleh melihat foto dan dilarang membaca teks, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "Karena server komputer akan meledak jika ada satu baris data dihapus, dengan memprioritaskan temu balik dokumen secara manual, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "E": "Karena surat keluar umumnya berukuran lebih dari satu gigabyte, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "B",
    "explanation": "Immutability dan penghapusan terkontrol JRA menjaga akuntabilitas bukti organisasi sehingga tidak ada jejak transaksi yang dihilangkan diam-diam."
  },
  {
    "id": "FSAR4203-06",
    "number": 6,
    "module": "Modul 2: Standar Kebutuhan Fungsional Sistem Kearsipan (ISO 16175 & MoReq)",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Authority records berdasar ISAAR(CPF)\n(2) UAT\n(3) MFA\n\nKolom II:\n(a) melindungi akun berwenang tinggi dari serangan pencurian kata sandi atau phishing sebelum menandatangani keputusan strategis\n(b) menjembatani perubahan nomenklatur organisasi historis agar seluruh khazanahnya tetap terhubung di pencarian\n(c) memastikan kesesuaian fungsionalitas aplikasi dengan kebutuhan operasional lapangan dan standar regulasi kearsipan sebelum go-live\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(b), (2)–(a), dan (3)–(c)",
      "D": "(1)–(c), (2)–(a), dan (3)–(b)",
      "E": "(1)–(b), (2)–(c), dan (3)–(a)"
    },
    "correctAnswer": "E",
    "explanation": "Pasangan yang tepat: (1) Authority records berdasar ISAAR(CPF) dengan (b) menjembatani perubahan nomenklatur organisasi historis agar seluruh khazanahnya tetap terhubung di pencarian; (2) UAT dengan (c) memastikan kesesuaian fungsionalitas aplikasi dengan kebutuhan operasional lapangan dan standar regulasi kearsipan sebelum go-live; dan (3) MFA dengan (a) melindungi akun berwenang tinggi dari serangan pencurian kata sandi atau phishing sebelum menandatangani keputusan strategis."
  },
  {
    "id": "FSAR4203-07",
    "number": 7,
    "module": "Modul 3: Arsitektur Metadata Kearsipan Elektronik (ISO 23081)",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Sistem Informasi Kearsipan:\n(1) DMS berfokus pada kolaborasi dokumen kerja yang bisa terus disunting, sedangkan EDRMS mengunci integritas arsip resmi (immutability) dan menjalankan retensi/penyusutan.\n(2) Authority records berdasar ISAAR(CPF) menjembatani perubahan nomenklatur organisasi historis agar seluruh khazanahnya tetap terhubung di pencarian.\n(3) Pembatasan hak akses minimal mencegah kebocoran informasi sensitif akibat kelalaian internal maupun penyusupan akun pengguna biasa.\n(4) Menurut standar metadata kearsipan ISO 23081, metadata harus dikumpulkan pada dua titik waktu (saat penciptaan/capture DAN sepanjang proses pengelolaan/penggunaan) karena standar melarang penyimpanan metadata lebih dari enam bulan.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1), (2), dan (3)",
      "C": "(1) dan (3)",
      "D": "(2) dan (4)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang benar yaitu (1) penguncian versi final dan penerapan otomatis JRA membedakan sistem manajemen arsip sejati dari sekadar ruang penyimpanan file bersama; (2) misalnya ketika sebuah departemen berganti nama tiga kali selama 50 tahun, peneliti cukup mencari satu nama untuk menemukan arsip lintas periode; (3) prinsip least privilege memastikan tiap pegawai hanya berinteraksi dengan berkas yang menjadi kewenangan tugas resminya. Sebaliknya, yang keliru adalah (4) metadata penciptaan dan metadata proses pengelolaan justru wajib disimpan bersama arsipnya sepanjang siklus hidup (bahkan permanen bagi arsip statis) untuk membuktikan keautentikan konteks dan jejak perubahan."
  },
  {
    "id": "FSAR4203-08",
    "number": 8,
    "module": "Modul 7: Keamanan Sistem, Autentikasi, dan Jejak Audit",
    "prompt": "\"Kepercayaan jangka panjang atas arsip elektronik dalam sistem digital bergantung pada terjaganya keandalan (reliability) saat penciptaan, keautentikan (authenticity) bahwa ia benar seperti yang diklaimnya tanpa manipulasi, dan keakuratan (accuracy) isinya di sepanjang proses preservasi serta migrasi.\" Temuan fundamental proyek riset InterPARES tersebut dipimpin dan dirumuskan oleh ...",
    "options": {
      "A": "Luciana Duranti",
      "B": "Herbert Simon",
      "C": "Frederick Taylor",
      "D": "B.F. Skinner",
      "E": "Max Planck"
    },
    "correctAnswer": "A",
    "explanation": "Prof. Luciana Duranti memimpin proyek penelitian internasional InterPARES yang memadukan ilmu diplomatik klasik dengan teknologi informasi untuk merumuskan standar keautentikan dan keandalan rekod elektronik jangka panjang."
  },
  {
    "id": "FSAR4203-09",
    "number": 9,
    "module": "Modul 4: Implementasi Aplikasi SRIKANDI di Indonesia",
    "prompt": "Di Indonesia, aplikasi SRIKANDI (Sistem Informasi Kearsipan Dinamis Terintegrasi) merupakan Aplikasi Umum Bidang Kearsipan yang ditetapkan dalam kerangka SPBE untuk mengintegrasikan seluruh kementerian, lembaga, dan pemerintah daerah. Manfaat terobosan SRIKANDI dalam korespondensi antarinstansi adalah ...",
    "options": {
      "A": "mewajibkan kurir fisik mengantar surat ke Jakarta setiap pagi, tanpa mengaitkan isi berkas dengan konteks transaksi pencipta arsip yang bersangkutan",
      "B": "membebaskan berbagai instansi dari kewajiban memiliki klasifikasi arsip maupun JRA, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "mengizinkan pegawai menghapus surat masuk sebelum dibaca atasan, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "D": "naskah dinas elektronik bertanda tangan elektronik tersertifikasi (BSrE) dapat dikirim, didisposisikan, diberkaskan, dan dipantau penyusutannya lintas instansi secara real-time tanpa cetak kertas",
      "E": "menggantikan berbagai aplikasi layanan kesehatan dan pajak daerah, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "D",
    "explanation": "SRIKANDI menyatukan tata naskah dinas elektronik (TNDE) antarinstansi dengan instrumen kearsipan baku (klasifikasi, JRA, SKKAAD) dan TTE tersertifikasi."
  },
  {
    "id": "FSAR4203-10",
    "number": 10,
    "module": "Modul 4: Implementasi Aplikasi SRIKANDI di Indonesia",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Sistem Informasi Kearsipan:\n(1) Instrumen JRA tidak perlu diunggah ke aplikasi agar surat tersimpan selamanya.\n(2) UAT memastikan kesesuaian fungsionalitas aplikasi dengan kebutuhan operasional lapangan dan standar regulasi kearsipan sebelum go-live.\n(3) Capture mengubah dokumen kerja dinamis menjadi arsip resmi terkendali dengan ikatan metadata kontekstual dan integritas tetap.\n(4) Immutable off-site backup dan pertahanan berlapis memastikan organisasi tidak takluk pada pemerasan enkripsi data oleh penyerang ransomware.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(2), (3), dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan yang benar yaitu (2) uji terima langsung oleh arsiparis dan tata usaha membongkar kekurangan alur kerja yang sering luput dari sudut pandang programmer semata; (3) begitu ditangkap ke sistem arsip, naskah keluar dari status draf bebas edit dan terlindungi jejak keasliannya sebagai bukti organisasi; (4) cadangan data yang terpisah jaringan dan tak bisa ditulis ulang memungkinkan pemulihan sistem tanpa membayar tebusan. Sebaliknya, yang keliru adalah (1) mengunggah dan mengonfigurasi Klasifikasi Arsip serta Jadwal Retensi Arsip (JRA) sejak awal di aplikasi EDRMS/SRIKANDI memastikan setiap berkas otomatis mendapat jadwal retensi sehingga tidak menumpuk tak terkendali."
  },
  {
    "id": "FSAR4203-11",
    "number": 11,
    "module": "Modul 5: Sistem Informasi Kearsipan Nasional dan Jaringan (SIKN / JIKN)",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Sistem Informasi Kearsipan:\n(1) SIKN menyimpan arsip kertas di Jakarta, sedangkan JIKN adalah nama gedung pameran.\n(2) Perbedaan prinsip antara \"Document Management System (DMS)\" biasa dengan \"Electronic Records Management System (EDRMS)\" yang memenuhi standar kearsipan adalah DMS hanya menyimpan file musik, sedangkan EDRMS hanya menyimpan foto.\n(3) Kearsipan digital terintegrasi merupakan pilar penting dalam indeks SPBE Nasional dan penilaian Reformasi Birokrasi Tematik Digitalisasi Administrasi.\n(4) MFA melindungi akun berwenang tinggi dari serangan pencurian kata sandi atau phishing sebelum menandatangani keputusan strategis.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(2) dan (4)",
      "C": "(1), (2), dan (3)",
      "D": "(2), (3), dan (4)",
      "E": "(1) dan (2)"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan yang keliru adalah (1) sistem Informasi Kearsipan Nasional (SIKN) adalah sistem aplikasi penyedia informasi kearsipan terpadu yang dikelola ANRI, sedangkan Jaringan Informasi Kearsipan Nasional (JIKN) adalah jaringan simpul penghubung antar-LKD, ANRI, dan lembaga kearsipan perguruan tinggi seluruh Indonesia; (2) dMS berfokus pada kolaborasi dokumen kerja aktif yang bebas disunting/dihapus, sedangkan EDRMS mengunci integritas berkas resmi setelah tahap capture sehingga tidak dapat diubah diam-diam dan tunduk pada jadwal retensi JRA. Sebaliknya, pernyataan yang tepat yaitu (3) tata kelola naskah dinas elektronik yang terhubung nasional membuktikan efisiensi birokrasi bebas kertas yang transparan dan akuntabel; (4) lapisan verifikasi kedua (seperti token OTP atau biometrik) menghentikan penyerang meskipun kata sandi utama sempat bocor."
  },
  {
    "id": "FSAR4203-12",
    "number": 12,
    "module": "Modul 5: Sistem Informasi Kearsipan Nasional dan Jaringan (SIKN / JIKN)",
    "prompt": "Mengapa kualitas deskripsi arsip sesuai standar (misalnya judul berkas informatif, kurun waktu akurat, pencipta jelas, kata kunci tepat) di tingkat LKD Kabupaten/Kota sangat menentukan keberhasilan portal JIKN nasional?",
    "options": {
      "A": "Karena JIKN hanya menautkan deskripsi/objek digital yang diunggah oleh simpul jaringan",
      "B": "Karena ANRI wajib menulis ulang berbagai isi berkas daerah dari nol, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "C": "Karena kota kecil tidak diperbolehkan mengunggah gambar peta sejarah, berdasarkan pola penataan fisik penyimpanan konvensional",
      "D": "Karena portal JIKN otomatis memperbaiki salah ketik nama tokoh tanpa koreksi petugas, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "Karena standar ISAD(G) melarang daerah mencantumkan nama kabupaten asal arsip, dengan memprioritaskan temu balik dokumen secara manual"
    },
    "correctAnswer": "A",
    "explanation": "Kualitas jaringan federasi bergantung pada kualitas data di tiap simpul (garbage in, garbage out); standar deskripsi menjamin interoperabilitas temu balik nasional."
  },
  {
    "id": "FSAR4203-13",
    "number": 13,
    "module": "Modul 6: Basis Data Kearsipan dan Arsitektur Teknis",
    "prompt": "Dalam perancangan basis data relasional untuk Sistem Informasi Kearsipan, tujuan memisahkan tabel `Pencipta_Arsip`, `Klasifikasi`, `Berkas`, dan `Item_Dokumen` (normalisasi database) adalah ...",
    "options": {
      "A": "membuat petugas tata usaha bingung mencari relasi antar-tabel",
      "B": "menghindari pengulangan pengetikan data pencipta yang sama ribuan kali, menjaga konsistensi perubahan nama/struktur",
      "C": "memperlambat sistem komputer agar pegawai lebih sabar bekerja",
      "D": "menghapus hubungan antara berkas dengan jadwal retensinya, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "memaksa sistem hanya dapat dibuka di satu komputer lokal luring"
    },
    "correctAnswer": "B",
    "explanation": "Normalisasi basis data menjamin integritas referensial (referential integrity) sehingga perubahan atribut master pencipta atau klasifikasi tidak merusak konsistensi ribuan item arsip."
  },
  {
    "id": "FSAR4203-14",
    "number": 14,
    "module": "Modul 6: Basis Data Kearsipan dan Arsitektur Teknis",
    "prompt": "Apa kegunaan penerapan Application Programming Interface (API) terbuka pada sistem informasi kearsipan modern di lingkungan pemerintahan atau korporasi?",
    "options": {
      "A": "Membuka kata sandi berbagai pengguna ke halaman publik",
      "B": "Menonaktifkan sistem pengamanan enkripsi saat pengiriman surat, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "Memungkinkan pertukaran data/arsip aman dan otomatis antar-sistem berbeda tanpa input ganda manual",
      "D": "Menghapus kewajiban membuat daftar arsip inaktif",
      "E": "Mengubah berbagai file PDF menjadi file teks polos"
    },
    "correctAnswer": "C",
    "explanation": "Integrasi berbasis API menghilangkan silo antar-aplikasi bisnis sehingga transaksi keuangan/SDM langsung terekam aman sebagai arsip akuntabel di EDRMS."
  },
  {
    "id": "FSAR4203-15",
    "number": 15,
    "module": "Modul 7: Keamanan Sistem, Autentikasi, dan Jejak Audit",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Sistem Informasi Kearsipan:\n(1) Backup lokal saja rentan hancur serentak pada bencana ruang server atau ransomware; prinsip 3-2-1 menuntut salinan terpisah lokasi (off-site & immutable).\n(2) Untuk mencegah pengambilalihan akun pejabat penanda tangan surat elektronik di aplikasi kearsipan berbasis web, mekanisme pengamanan login terkuat yang wajib diterapkan adalah mengganti nama akun pejabat setiap hari Senin.\n(3) ANRI bertindak sebagai Pusat Jaringan Nasional yang mengelola aplikasi SIKN dan mengoordinasikan simpul-simpul LKD serta LKP dalam JIKN.\n(4) Tujuan utama penerapan sistem informasi kearsipan terintegrasi di lingkungan pemerintahan dan korporasi adalah mengurangi peran jabatan fungsional arsiparis dalam satu tahun.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(2) dan (4)",
      "C": "(1), (2), dan (3)",
      "D": "(2), (3), dan (4)",
      "E": "(1) dan (3)"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan yang benar yaitu (1) menyimpan tiga salinan di dua media berbeda dengan satu salinan di lokasi terpisah mencegah kehilangan total akibat kebakaran gedung atau serangan jaringan; (3) pembagian peran pusat-simpul menyatukan deskripsi khazanah daerah dan pusat dalam satu portal pencarian nasional yang seragam. Sebaliknya, yang keliru adalah (2) penggantian nama akun tidak mencegah pembobolan sandi; pengamanan login terkuat menggunakan Multi-Factor Authentication (MFA/OTP), sandi kompleks unik, dan pencatatan sesi akses; (4) sistem informasi justru memperkuat peran strategis arsiparis sebagai perancang klasifikasi, pengendali keamanan akses, verifikator keautentikan metadata, serta pengambil keputusan penilaian penyusutan."
  },
  {
    "id": "FSAR4203-16",
    "number": 16,
    "module": "Modul 7: Keamanan Sistem, Autentikasi, dan Jejak Audit",
    "prompt": "Seorang admin TI perusahaan ingin menghapus catatan log akses pengguna pada aplikasi kearsipan agar jejak unduhan dokumen lelang oleh pihak luar tidak terlacak. Secara desain sistem kearsipan yang benar, hal ini dicegah oleh sifat log berupa ...",
    "options": {
      "A": "Immutable Audit Trail",
      "B": "penyimpanan log di file Notepad biasa yang mudah disunting sebagian besar orang",
      "C": "mematikan fitur audit trail demi menghemat ruang server",
      "D": "mengizinkan setiap staf menghapus riwayat pembukaan berkas masing-masing",
      "E": "penghapusan log otomatis setiap satu jam oleh sistem operasi"
    },
    "correctAnswer": "A",
    "explanation": "Pemisahan peran (separation of duties) dan audit trail tak-terubah menjamin pembuktian forensik apabila terjadi penyalahgunaan hak akses internal."
  },
  {
    "id": "FSAR4203-17",
    "number": 17,
    "module": "Modul 8: Perencanaan, Pengembangan, dan Migrasi Sistem (SDLC)",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Sistem Informasi Kearsipan:\n(1) Pengembang perangkat lunak dilarang mengenal bahasa pemrograman basis data.\n(2) Point-of-capture metadata menjamin konteks asal-usul, sementara process metadata membuktikan chain of custody serta kepatuhan pengelolaan sepanjang siklus hidup.\n(3) Standar internasional yang menjadi rujukan utama dalam merumuskan kebutuhan fungsional (functional requirements) perangkat lunak pengelola arsip elektronik adalah MP3 Audio Encoding Standard.\n(4) Email yang berisi keputusan atau bukti transaksi organisasi adalah arsip dinamis sejati dan wajib ditangkap (capture) ke dalam berkas klasifikasi resmi.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan yang benar yaitu (2) rekaman sejak kelahiran dokumen hingga setiap tindakan pemindahan, akses, atau alih media menjaga kepercayaan atas bukti digital; (4) jika keputusan kontrak penting tersimpan hanya di kotak masuk pribadi pegawai tanpa diarsipkan, bukti hukum organisasi hilang saat akun dihapus. Sebaliknya, yang keliru adalah (1) dalam SDLC aplikasi kearsipan, tim pengembang wajib bekerja berdampingan dengan arsiparis: pengembang merancang skema basis data relasional dan integritas sistem, sedangkan arsiparis merumuskan aturan klasifikasi, retensi, dan akses; (3) standar acuan internasional kebutuhan fungsional aplikasi manajemen rekod elektronik adalah ISO 16175 (Information and documentation — Principles and functional requirements for records in electronic office environments) serta spesifikasi MoReq."
  },
  {
    "id": "FSAR4203-18",
    "number": 18,
    "module": "Modul 8: Perencanaan, Pengembangan, dan Migrasi Sistem (SDLC)",
    "prompt": "Pada saat memigrasikan puluhan ribu berkas beserta metadata dari sistem persuratan lama (legacy system) ke sistem SRIKANDI/EDRMS baru, kegiatan uji validasi terpenting sebelum sistem lama dimatikan adalah ...",
    "options": {
      "A": "mengurangi peran data sistem lama terlebih dahulu sebelum memindahkan apa pun, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "mengalihkan sebagian besar tanggal surat lama menjadi tanggal hari migrasi, berdasarkan pola penataan fisik penyimpanan konvensional",
      "C": "hanya memindahkan surat dari enam bulan terakhir dan membuang arsip tahun-tahun sebelumnya, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "memverifikasi kelengkapan jumlah item, keutuhan file lampiran (fixity/checksum), serta ketepatan pemetaan metadata agar tidak ada data yatim atau terpotong",
      "E": "mematikan sistem lama mendadak tanpa pelatihan staf sama sekali, untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "D",
    "explanation": "Data migration verification memastikan tidak terjadi kehilangan arsip (data loss) maupun kerusakan konteks relasional metadata selama perpindahan sistem."
  },
  {
    "id": "FSAR4203-19",
    "number": 19,
    "module": "Modul 9: Evaluasi, Tata Kelola, dan Keberlanjutan Sistem Kearsipan",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Sistem Informasi Kearsipan:\n(1) Dalam sistem informasi kearsipan, fungsi mekanisme \"Capture\" (Penangkapan Arsip) pada saat sebuah naskah selesai disetujui pimpinan adalah mengubah ekstensi PDF menjadi file video berdurasi pendek.\n(2) Menurut standar metadata kearsipan ISO 23081, metadata harus dikumpulkan pada dua titik waktu (saat penciptaan/capture DAN sepanjang proses pengelolaan/penggunaan) karena standar melarang penyimpanan metadata lebih dari enam bulan.\n(3) Enam entitas inti yang direkomendasikan model metadata kearsipan ISO 23081 untuk saling bertautan dalam basis data meliputi judul buku, jumlah halaman, ukuran font, nomor ISBN, penerbit, dan harga jual.\n(4) QR Code menjembatani arsip fisik dan catatan digitalnya (verifikasi keaslian TTE cetak maupun inventarisasi cepat rak boks inaktif).\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(1), (2), dan (3)",
      "D": "(2) dan (4)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan yang keliru adalah (1) capture adalah proses menyatakan dokumen kerja menjadi arsip resmi terkendali di dalam sistem repositori dengan mengikatkan kode klasifikasi, metadata asal-usul, TTE, dan sifat tidak dapat diubah (immutability); (2) metadata penciptaan dan metadata proses pengelolaan justru wajib disimpan bersama arsipnya sepanjang siklus hidup (bahkan permanen bagi arsip statis) untuk membuktikan keautentikan konteks dan jejak perubahan; (3) entitas model metadata kearsipan ISO 23081 mencakup Record (arsip), Agent (pencipta/pengguna), Business (aktivitas/fungsi kerja), Mandate (regulasi/otoritas hukum), serta Relations antar-entitasnya—bukan atribut harga jual buku. Sebaliknya, pernyataan yang tepat yaitu (4) pemindaian kode cepat memastikan salinan cetak bertanda tangan elektronik dapat diverifikasi langsung ke dokumen digital aslinya di server."
  },
  {
    "id": "FSAR4203-20",
    "number": 20,
    "module": "Modul 9: Evaluasi, Tata Kelola, dan Keberlanjutan Sistem Kearsipan",
    "prompt": "Rencana Keberlangsungan Bisnis dan Pemulihan Bencana (Disaster Recovery Plan / DRP) untuk sistem informasi kearsipan berbasis server menuntut pengelola TI dan Unit Kearsipan menetapkan dua parameter krusial, yakni ...",
    "options": {
      "A": "Recovery Time Objective dan Recovery Point Objective",
      "B": "banyaknya jumlah stiker inventaris dan merek pendingin udara",
      "C": "kecepatan mengetik operator dan jumlah cangkir kopi per hari",
      "D": "warna kabel jaringan dan ukuran meja ruang server",
      "E": "luas ruang tunggu lobi kantor dan tarif parkir pengunjung"
    },
    "correctAnswer": "A",
    "explanation": "RTO dan RPO menentukan seberapa sering backup/replikasi otomatis ke lokasi berbeda harus dijalankan agar organisasi cepat bangkit pasca-bencana siber maupun fisik."
  },
  {
    "id": "FSAR4203-21",
    "number": 21,
    "module": "Modul 2: Standar Kebutuhan Fungsional Sistem Kearsipan (ISO 16175 & MoReq)",
    "prompt": "Fitur pengindeksan teks penuh (full-text indexing) yang dipadukan dengan pencarian metadata terstruktur di dalam sistem informasi kearsipan modern membantu pengguna untuk ...",
    "options": {
      "A": "mengubah otomatis status surat rahasia menjadi terbuka publik, guna mempermudah penghitungan jumlah fisik boks dan map di ruang penyimpanan aktif",
      "B": "mengurangi peran lampiran PDF saat membuka surat masuk, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "membuka komputer tanpa memasukkan akun pengguna, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "menemukan sebuah arsip baik berdasarkan atribut metadata maupun kata kunci spesifik yang muncul di dalam isi naskah dokumen tersebut",
      "E": "mencetak laporan keuangan menjadi poster berukuran besar, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "D",
    "explanation": "Kombinasi metadata terstruktur dan indeks isi penuh (full-text search) memaksimalkan kecepatan serta keakuratan temu balik arsip organisasi."
  },
  {
    "id": "FSAR4203-22",
    "number": 22,
    "module": "Modul 3: Arsitektur Metadata Kearsipan Elektronik (ISO 23081)",
    "prompt": "Untuk pelestarian jangka panjang paket arsip digital di dalam repositori arsip statis elektronik, standar skema metadata preservasi internasional yang mencatat riwayat format, checksum, hak, dan peristiwa migrasi adalah ...",
    "options": {
      "A": "EXIF Kamera Ponsel saja",
      "B": "PREMIS",
      "C": "ID3 Tag Lagu MP3",
      "D": "CSS Flexbox Layout",
      "E": "SMTP Mail Header"
    },
    "correctAnswer": "B",
    "explanation": "PREMIS (Library of Congress) merupakan standar de facto metadata preservasi digital yang melacak object, event, agent, dan rights sepanjang abad."
  },
  {
    "id": "FSAR4203-23",
    "number": 23,
    "module": "Modul 4: Implementasi Aplikasi SRIKANDI di Indonesia",
    "prompt": "Pada aplikasi SRIKANDI, seorang pegawai unit pengolah mengirim surat keluar kepada kementerian lain, namun lupa menautkan berkas/klasifikasi arsip yang tepat dan langsung menutup jendela kerja. Mengapa pemberkasan aktif tetap penting dilakukan di dalam sistem?",
    "options": {
      "A": "Agar surat tidak tercecer sebagai item lepas melainkan terhimpun dalam berkas urusan utuh sehingga otomatis terhubung dengan jadwal retensi JRA ketika masa penyusutan tiba",
      "B": "Karena tanpa dimasukkan ke berkas, surat akan terhapus otomatis dalam dua jam, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "C": "Agar kementerian penerima tidak bisa membaca judul surat, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "D": "Karena tanda tangan elektronik hanya muncul setelah berkas berusia satu tahun, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "Supaya pegawai harus mencetak surat ke kertas untuk disimpan di map gantung, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal"
    },
    "correctAnswer": "A",
    "explanation": "Electronic filing di SRIKANDI menjaga prinsip keutuhan berkas transaksi (aggregation) sebagai dasar otomatisasi penilaian dan penyusutan."
  },
  {
    "id": "FSAR4203-24",
    "number": 24,
    "module": "Modul 5: Sistem Informasi Kearsipan Nasional dan Jaringan (SIKN / JIKN)",
    "prompt": "Protokol pemanen metadata terbuka (harvesting) yang lazim dipakai dalam arsitektur jaringan portal repositori arsip/perpustakaan (seperti standar ICA-AtoM dan integrasi katalog nasional) adalah ...",
    "options": {
      "A": "Bluetooth jarak dekat antargedung",
      "B": "FTP tanpa enkripsi dengan kata sandi kosong",
      "C": "pengiriman disket fisik lewat pos udara bulanan",
      "D": "penyalinan manual lewat tangkapan layar satu per satu",
      "E": "OAI-PMH"
    },
    "correctAnswer": "E",
    "explanation": "OAI-PMH memungkinkan portal agregator nasional/global memanen pembaruan metadata koleksi secara otomatis dan terstandar dari berbagai simpul lembaga."
  },
  {
    "id": "FSAR4203-25",
    "number": 25,
    "module": "Modul 6: Basis Data Kearsipan dan Arsitektur Teknis",
    "prompt": "Cermati dua pernyataan berikut pada materi Sistem Informasi Kearsipan:\nPernyataan: DMS berfokus pada kolaborasi dokumen kerja yang bisa terus disunting, sedangkan EDRMS mengunci integritas arsip resmi (immutability) dan menjalankan retensi/penyusutan.\nAlasan: Authority records berdasar ISAAR(CPF) menjembatani perubahan nomenklatur organisasi historis agar seluruh khazanahnya tetap terhubung di pencarian.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar dan Alasan salah",
      "C": "Pernyataan salah dan Alasan benar",
      "D": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "D",
    "explanation": "Kedua pernyataan benar secara konseptual: EDRMS mengunci integritas serta jadwal retensi arsip melampaui kemampuan DMS kolaboratif biasa, sedangkan Authority Records berbasis ISAAR(CPF) menautkan sejarah perubahan nama organisasi pencipta. Namun keduanya membahas dua fitur sistem informasi kearsipan yang berdiri sendiri tanpa hubungan sebab-akibat langsung."
  },
  {
    "id": "FSAR4203-26",
    "number": 26,
    "module": "Modul 7: Keamanan Sistem, Autentikasi, dan Jejak Audit",
    "prompt": "Ketika staf mengakses aplikasi kearsipan instansi dari jaringan Wi-Fi publik di luar kantor, lapisan perlindungan transmisi data agar isi surat rahasia tidak disadap di tengah jalur jaringan adalah ...",
    "options": {
      "A": "menggunakan protokol HTTP polos tanpa sertifikat keamanan agar lebih cepat, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "koneksi terenkripsi HTTPS/TLS serta akses terowongan aman VPN instansi untuk sistem internal sensitif",
      "C": "mengirim lampiran surat rahasia lewat akun media sosial umum, dengan memprioritaskan temu balik dokumen secara manual",
      "D": "mematikan perangkat lunak antivirus kantor",
      "E": "menyimpan kata sandi di catatan tempel di belakang laptop, berdasarkan pola penataan fisik penyimpanan konvensional"
    },
    "correctAnswer": "B",
    "explanation": "Enkripsi saat transit (TLS/HTTPS dan VPN) mencegah serangan penyadapan paket data (man-in-the-middle) di jaringan publik."
  },
  {
    "id": "FSAR4203-27",
    "number": 27,
    "module": "Modul 8: Perencanaan, Pengembangan, dan Migrasi Sistem (SDLC)",
    "prompt": "Cermati dua pernyataan berikut pada materi Sistem Informasi Kearsipan:\nPernyataan: Capture mengubah dokumen kerja dinamis menjadi arsip resmi terkendali dengan ikatan metadata kontekstual dan integritas tetap.\nAlasan: Dalam pengujian sistem informasi kearsipan baru sebelum peluncuran resmi, \"User Acceptance Testing (UAT)\" yang melibatkan arsiparis dan staf tata usaha bertujuan untuk mengurangi peran data uji coba beserta buku manual penggunaan.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "C": "Pernyataan salah dan Alasan benar",
      "D": "Pernyataan benar dan Alasan salah",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan pertama tepat mendefinisikan mekanisme Capture dalam EDRMS. Sebaliknya, alasan kedua keliru karena User Acceptance Testing (UAT) justru memanfaatkan skenario data uji coba nyata untuk memverifikasi keandalan aplikasi dan kesiapan buku panduan sebelum diluncurkan."
  },
  {
    "id": "FSAR4203-28",
    "number": 28,
    "module": "Modul 9: Evaluasi, Tata Kelola, dan Keberlanjutan Sistem Kearsipan",
    "prompt": "Mengapa ketergantungan pada format basis data tertutup milik vendor (vendor lock-in) tanpa fitur ekspor standar terbuka menjadi risiko strategis serius saat pengadaan sistem informasi kearsipan?",
    "options": {
      "A": "Karena apabila kontrak vendor berakhir atau vendor bangkrut bertahun-tahun kelak, instansi berisiko tidak dapat mengekstrak arsip beserta relasi metadatanya ke sistem baru",
      "B": "Karena perangkat lunak berbayar umumnya berjalan lebih lambat daripada kertas, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "C": "Karena vendor swasta otomatis menjadi pemilik hak cipta berbagai surat keputusan pemerintah, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "Karena format terbuka seperti XML/JSON/PDF-A dilarang dipakai di Indonesia, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "Karena sistem terbuka tidak memerlukan kata sandi masuk, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal"
    },
    "correctAnswer": "A",
    "explanation": "Syarat kontrak pengadaan sistem wajib menjamin kepemilikan penuh data instansi dan kapabilitas ekspor massal arsip beserta metadatanya dalam format standar terbuka."
  },
  {
    "id": "FSAR4203-29",
    "number": 29,
    "module": "Modul 1: Konsep Dasar Sistem Informasi Kearsipan",
    "prompt": "Aplikasi perangkat lunak sumber terbuka (open-source) internasional berbasis web yang populer digunakan lembaga kearsipan di berbagai negara (termasuk Indonesia) untuk mendeskripsikan dan mempublikasikan arsip statis berstandar ISAD(G) adalah ...",
    "options": {
      "A": "Adobe Photoshop untuk suntingan grafis foto",
      "B": "AtoM yang dikembangkan bersama komunitas ICA",
      "C": "Blender 3D untuk animasi film",
      "D": "Audacity untuk penyuntingan musik pop",
      "E": "VLC Media Player"
    },
    "correctAnswer": "B",
    "explanation": "ICA-AtoM adalah perangkat lunak open-source berstandar ICA (ISAD-G, ISAAR-CPF, EAD, OAI-PMH) untuk deskripsi dan akses arsip statis daring."
  },
  {
    "id": "FSAR4203-30",
    "number": 30,
    "module": "Modul 4: Implementasi Aplikasi SRIKANDI di Indonesia",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Sistem Informasi Kearsipan yang TIDAK TEPAT?",
    "options": {
      "A": "Capture mengubah dokumen kerja dinamis menjadi arsip resmi terkendali dengan ikatan metadata kontekstual dan integritas tetap.",
      "B": "MFA melindungi akun berwenang tinggi dari serangan pencurian kata sandi atau phishing sebelum menandatangani keputusan strategis.",
      "C": "Pembatasan hak akses minimal mencegah kebocoran informasi sensitif akibat kelalaian internal maupun penyusupan akun pengguna biasa.",
      "D": "UAT memastikan kesesuaian fungsionalitas aplikasi dengan kebutuhan operasional lapangan dan standar regulasi kearsipan sebelum go-live.",
      "E": "SIKN menyimpan arsip kertas di Jakarta, sedangkan JIKN adalah nama gedung pameran."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena sistem Informasi Kearsipan Nasional (SIKN) adalah sistem aplikasi penyedia informasi kearsipan terpadu yang dikelola ANRI, sedangkan Jaringan Informasi Kearsipan Nasional (JIKN) adalah jaringan simpul penghubung antar-LKD, ANRI, dan lembaga kearsipan perguruan tinggi seluruh Indonesia. Keempat pernyataan lainnya benar karena begitu ditangkap ke sistem arsip, naskah keluar dari status draf bebas edit dan terlindungi jejak keasliannya sebagai bukti organisasi, lapisan verifikasi kedua (seperti token OTP atau biometrik) menghentikan penyerang meskipun kata sandi utama sempat bocor, prinsip least privilege memastikan tiap pegawai hanya berinteraksi dengan berkas yang menjadi kewenangan tugas resminya, dan uji terima langsung oleh arsiparis dan tata usaha membongkar kekurangan alur kerja yang sering luput dari sudut pandang programmer semata."
  },
  {
    "id": "FSAR4203-31",
    "number": 31,
    "module": "Modul 2: Standar Kebutuhan Fungsional Sistem Kearsipan (ISO 16175 & MoReq)",
    "prompt": "Ketika terjadi kesalahan pengiriman draf atau ketidaksesuaian isi pada arsip yang sudah telanjur masuk ke sistem repositori terkendali, cara koreksi yang sah menurut kaidah tata kelola arsip elektronik adalah ...",
    "options": {
      "A": "membiarkan kesalahan berlanjut selamanya tanpa ralat sama sekali, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "menghapus file lama dari basis data menggunakan akses root lalu menaruh file pengganti dengan nomor yang sama persis tanpa jejak, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "membuat versi koreksi atau surat ralat/pencabutan baru yang ditautkan ke dokumen lama sebagai riwayat keterkaitan, bukan menimpa diam-diam file aslinya",
      "D": "memformat ulang berbagai peladen departemen, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "mengubah tanggal komputer server kembali ke tahun lalu, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional"
    },
    "correctAnswer": "C",
    "explanation": "Versi arsip tetap dipertahankan utuh demi transparansi historis; pembetulan sah dilakukan dengan menerbitkan naskah ralat/pencabutan tertaut."
  },
  {
    "id": "FSAR4203-32",
    "number": 32,
    "module": "Modul 6: Basis Data Kearsipan dan Arsitektur Teknis",
    "prompt": "Mengapa penyimpanan lampiran dokumen besar (BLOB PDF/TIFF/Video) sering dipisahkan ke Object Storage / File System terkelola sementara metadatanya disimpan dalam Database Relasional (SQL) dengan tautan path & hash?",
    "options": {
      "A": "Menjaga performa kueri basis data metadata tetap ringan-cepat, mempermudah pencadangan bertingkat",
      "B": "Karena database SQL dilarang menyimpan nama judul berkas, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "C": "Agar file lampiran jarang bisa dibuka kembali oleh pengguna, berdasarkan pola penataan fisik penyimpanan konvensional",
      "D": "Untuk memisahkan lampiran dari surat induk secara permanen tanpa relasi, dengan memprioritaskan temu balik dokumen secara manual",
      "E": "Karena sistem operasi hanya mengizinkan maksimal seratus baris data di tabel SQL, sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "A",
    "explanation": "Arsitektur pemisahan metadata DB dan object/file storage (disertai hash SHA-256 di DB) merupakan praktik terbaik skalabilitas sistem repositori arsip modern."
  },
  {
    "id": "FSAR4203-33",
    "number": 33,
    "module": "Modul 7: Keamanan Sistem, Autentikasi, dan Jejak Audit",
    "prompt": "Pada prinsip enkripsi arsip berklasifikasi Rahasia saat tersimpan di media simpan (Encryption at Rest), pengelola sistem harus memastikan manajemen kunci dekripsi (Key Management) dikelola terpisah dengan aman karena ...",
    "options": {
      "A": "apabila kunci enkripsi hilang permanen tanpa cadangan pemulihan sah, arsip rahasia tersebut ikut terkunci tak terbaca selamanya bahkan oleh instansi pemiliknya sendiri",
      "B": "enkripsi membuat ukuran huruf di monitor membesar empat kali lipat, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "C": "kunci enkripsi wajib dicetak di papan pengumuman pintu masuk gedung, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "D": "berbagai arsip terbuka publik harus umumnya dienkripsi dengan kunci berbeda tiap menit, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "enkripsi menghapus kebutuhan mengatur hak akses pengguna, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja"
    },
    "correctAnswer": "A",
    "explanation": "Manajemen kunci kriptografi sangat krusial bagi arsip berjangka simpan panjang; kehilangan kunci berarti kehilangan permanen seluruh berkas terenkripsi."
  },
  {
    "id": "FSAR4203-34",
    "number": 34,
    "module": "Modul 8: Perencanaan, Pengembangan, dan Migrasi Sistem (SDLC)",
    "prompt": "Dalam strategi penerapan sistem informasi kearsipan baru di organisasi besar dengan ribuan pegawai, pendekatan \"Pelaksanaan Bertahap / Pilot Project\" pada satu atau dua unit perintis terlebih dahulu lebih disukai daripada \"Big Bang\" mendadak karena ...",
    "options": {
      "A": "membebaskan arsiparis dari tugas menyusun manual pengguna, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "memastikan unit lain tetap memakai mesin ketik manual selama sepuluh tahun, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "mengurangi total jumlah surat yang boleh dibuat pegawai per bulan, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "D": "memungkinkan penyempurnaan SOP, penemuan bug teknis, serta evaluasi kesiapan pelatihan pengguna dalam skala terkendali sebelum diterapkan menyeluruh ke seluruh organisasi",
      "E": "menghindari kebutuhan koordinasi dengan pimpinan puncak, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja"
    },
    "correctAnswer": "D",
    "explanation": "Pilot implementation meminimalkan risiko gangguan operasional massal dan menghasilkan unit juara (champions) yang menularkan adopsi ke unit lain."
  },
  {
    "id": "FSAR4203-35",
    "number": 35,
    "module": "Modul 9: Evaluasi, Tata Kelola, dan Keberlanjutan Sistem Kearsipan",
    "prompt": "Bagaimana pemanfaatan teknologi Optical Character Recognition (OCR) dan Artificial Intelligence (AI) klasifikasi otomatis yang etis dalam Sistem Informasi Kearsipan modern?",
    "options": {
      "A": "Menghapus peran arsiparis seluruhnya dari struktur pengawasan kearsipan, tanpa mengaitkan isi berkas dengan konteks transaksi pencipta arsip yang bersangkutan",
      "B": "Mengizinkan AI memusnahkan otomatis berkas bersejarah tanpa persetujuan panitia penilai maupun Kepala ANRI, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "Membiarkan AI mengarang isi dokumen baru apabila hasil pindaian buram, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "D": "Sebagai alat bantu cerdas merekomendasikan kode klasifikasi, mengekstrak metadata otomatis dari dokumen pindaian, dan mempercepat pencarian, dengan tetap berada di bawah verifikasi akhir arsiparis/pengguna",
      "E": "Mengirimkan berbagai dokumen rahasia instansi ke layanan AI publik tak berizin tanpa persetujuan privasi, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional"
    },
    "correctAnswer": "D",
    "explanation": "Human-in-the-loop AI meningkatkan kecepatan indeksasi dan klasifikasi backlog besar tanpa menyerahkan keputusan hukum penilaian maupun privasi data secara buta."
  },
  {
    "id": "FSAR4203-36",
    "number": 36,
    "module": "Modul 3: Arsitektur Metadata Kearsipan Elektronik (ISO 23081)",
    "prompt": "Mengapa pencatatan format tanggal standar internasional ISO 8601 (`YYYY-MM-DD`, misalnya `2026-12-02`) di dalam basis data sistem informasi kearsipan jauh lebih andal daripada format teks bebas seperti `2/12/26`?",
    "options": {
      "A": "Agar pembaca manusia tidak mudah membaca tanggal di layar, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal, sekaligus dilaksanakan berdasarkan pola penataan fisik penyimpanan konvensional",
      "B": "Karena sistem komputer menolak angka tahun dengan empat digit, dengan memprioritaskan temu balik dokumen secara manual, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "Untuk mempersingkat umur retensi berkas hingga separuhnya, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "Karena tanda garis miring tidak ada pada papan ketik Indonesia, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "Menghilangkan ambiguitas tafsir antara 2 Desember vs 12 Februari lintas wilayah sistem sekaligus memungkinkan pengurutan kronologis yang persis akurat secara alfabetis maupun numerik"
    },
    "correctAnswer": "E",
    "explanation": "Standar ISO 8601 menjamin konsistensi penanggalan lintas aplikasi, bebas bias format lokal AS vs Eropa/Indonesia, dan mudah diurutkan."
  },
  {
    "id": "FSAR4203-37",
    "number": 37,
    "module": "Modul 5: Sistem Informasi Kearsipan Nasional dan Jaringan (SIKN / JIKN)",
    "prompt": "Manakah contoh kontribusi konkret simpul Jaringan (misalnya Dinas Kearsipan Daerah atau Lembaga Kearsipan Perguruan Tinggi) agar portal JIKN benar-benar hidup dan bermanfaat bagi masyarakat?",
    "options": {
      "A": "Mengisi portal hanya dengan foto acara seremonial ulang tahun kantor tanpa konteks arsip, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "B": "Mendaftar sebagai simpul jaringan di atas kertas saja tanpa pernah mengunggah satu pun data arsip selama lima tahun, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "Mengunggah dokumen pribadi pegawai yang masih bersifat rahasia medis, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "D": "Mengunggah deskripsi khazanah statis berstandar ISAD(G) lengkap dengan objek digital terbuka terpilih serta rutin memperbarui data pada SIKN",
      "E": "Menolak permintaan integrasi dengan alasan koleksi daerah milik pribadi bupati, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "D",
    "explanation": "Keaktifan simpul mengisi deskripsi berkualitas dan objek digital arsip terbuka menjadikan JIKN benar-benar sumber rujukan memori bangsa."
  },
  {
    "id": "FSAR4203-38",
    "number": 38,
    "module": "Modul 4: Implementasi Aplikasi SRIKANDI di Indonesia",
    "prompt": "Dalam sistem pemerintahan elektronik di Indonesia, peran Balai Besar Sertifikasi Elektronik (BSrE — BSSN) dalam ekosistem SRIKANDI adalah ...",
    "options": {
      "A": "mengatur jadwal perjalanan dinas luar negeri pejabat daerah, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "B": "mencetak kertas berkop Garuda emas untuk berbagai kelurahan, guna mempermudah penghitungan jumlah fisik boks dan map di ruang penyimpanan aktif",
      "C": "menilai kelayakan jadwal retensi arsip statis berbagai kementerian, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "D": "mengelola ruang baca fisik arsip statis di berbagai provinsi, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "sebagai Penyelenggara Sertifikasi Elektronik (PSrE) instansi pemerintah yang menerbitkan sertifikat elektronik bagi keabsahan tanda tangan elektronik pejabat pada naskah dinas"
    },
    "correctAnswer": "E",
    "explanation": "Integrasi SRIKANDI dengan BSrE BSSN menjamin setiap naskah dinas elektronik memiliki tanda tangan elektronik tersertifikasi berkekuatan hukum penuh."
  },
  {
    "id": "FSAR4203-39",
    "number": 39,
    "module": "Modul 6: Basis Data Kearsipan dan Arsitektur Teknis",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Sistem Informasi Kearsipan, KECUALI ...",
    "options": {
      "A": "Capture mengubah dokumen kerja dinamis menjadi arsip resmi terkendali dengan ikatan metadata kontekstual dan integritas tetap.",
      "B": "MFA melindungi akun berwenang tinggi dari serangan pencurian kata sandi atau phishing sebelum menandatangani keputusan strategis.",
      "C": "Pembatasan hak akses minimal mencegah kebocoran informasi sensitif akibat kelalaian internal maupun penyusupan akun pengguna biasa.",
      "D": "QR Code menjembatani arsip fisik dan catatan digitalnya (verifikasi keaslian TTE cetak maupun inventarisasi cepat rak boks inaktif).",
      "E": "Arsiparis tidak perlu lagi mencatat klasifikasi berkas surat keluar."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena baik surat masuk maupun surat keluar resmi tetap wajib diberkaskan sesuai kode klasifikasi agar korespondensi dalam satu transaksi atau kasus tetap menyatu lengkap. Keempat pernyataan lainnya benar karena begitu ditangkap ke sistem arsip, naskah keluar dari status draf bebas edit dan terlindungi jejak keasliannya sebagai bukti organisasi, lapisan verifikasi kedua (seperti token OTP atau biometrik) menghentikan penyerang meskipun kata sandi utama sempat bocor, prinsip least privilege memastikan tiap pegawai hanya berinteraksi dengan berkas yang menjadi kewenangan tugas resminya, dan pemindaian kode cepat memastikan salinan cetak bertanda tangan elektronik dapat diverifikasi langsung ke dokumen digital aslinya di server."
  },
  {
    "id": "FSAR4203-40",
    "number": 40,
    "module": "Modul 2: Standar Kebutuhan Fungsional Sistem Kearsipan (ISO 16175 & MoReq)",
    "prompt": "Dari pernyataan-pernyataan tentang Sistem Informasi Kearsipan berikut ini, manakah yang KELIRU atau tidak sesuai dengan prinsip BMP?",
    "options": {
      "A": "DMS berfokus pada kolaborasi dokumen kerja yang bisa terus disunting, sedangkan EDRMS mengunci integritas arsip resmi (immutability) dan menjalankan retensi/penyusutan.",
      "B": "ISO 16175 dan MoReq mendefinisikan syarat mutlak capture, classification, access control, audit log, preservation, dan disposition dalam aplikasi arsip elektronik.",
      "C": "Untuk mencegah pengambilalihan akun pejabat penanda tangan surat elektronik di aplikasi kearsipan berbasis web, mekanisme pengamanan login terkuat yang wajib diterapkan adalah mengganti nama akun pejabat setiap hari Senin.",
      "D": "Point-of-capture metadata menjamin konteks asal-usul, sementara process metadata membuktikan chain of custody serta kepatuhan pengelolaan sepanjang siklus hidup.",
      "E": "Konfigurasi master instrumen kearsipan dan struktur kewenangan jabatan di awal menjamin setiap naskah tercipta langsung terklasifikasi dan terjadwal retensinya."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena penggantian nama akun tidak mencegah pembobolan sandi; pengamanan login terkuat menggunakan Multi-Factor Authentication (MFA/OTP), sandi kompleks unik, dan pencatatan sesi akses. Keempat pernyataan lainnya benar karena penguncian versi final dan penerapan otomatis JRA membedakan sistem manajemen arsip sejati dari sekadar ruang penyimpanan file bersama, acuan internasional tersebut menjadi tolok ukur penilaian kelayakan perangkat lunak pengelola arsip agar tidak sekadar gudang file pasif, rekaman sejak kelahiran dokumen hingga setiap tindakan pemindahan, akses, atau alih media menjaga kepercayaan atas bukti digital, dan integrasi JRA, SKKAAD, dan struktur jabatan dalam tabel master sistem mencegah kekacauan pemberkasan setelah aplikasi digunakan."
  },
  {
    "id": "FSAR4203-41",
    "number": 41,
    "module": "Modul 2: Standar Kebutuhan Fungsional Sistem Kearsipan (ISO 16175 & MoReq)",
    "prompt": "\"Sistem informasi tidak seharusnya hanya menyimpan dokumen akhir secara terpisah; sistem perlu merekam metadata transaksi dan memenuhi syarat fungsional penangkapan bukti kegiatan (functional requirements for evidence in recordkeeping) langsung pada momen transaksi bisnis terjadi.\" Pemikiran perintis rekayasa sistem rekod elektronik tersebut dikemukakan oleh ...",
    "options": {
      "A": "David Bearman",
      "B": "Adam Smith",
      "C": "Jean Piaget",
      "D": "Wilbur Schramm",
      "E": "Lawrence Kohlberg"
    },
    "correctAnswer": "A",
    "explanation": "David Bearman melalui gagasan Functional Requirements for Recordkeeping menjadi rujukan utama pengembangan spesifikasi standar sistem informasi kearsipan elektronik modern seperti ISO 16175 dan MoReq."
  },
  {
    "id": "FSAR4203-42",
    "number": 42,
    "module": "Modul 8: Perencanaan, Pengembangan, dan Migrasi Sistem (SDLC)",
    "prompt": "Salah satu pertimbangan kunci dalam Total Cost of Ownership (TCO) pengadaan Sistem Informasi Kearsipan selama 5–10 tahun — bukan sekadar biaya lisensi tahun pertama — adalah ...",
    "options": {
      "A": "warna cat dinding ruang rapat pengembang, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "B": "sekadar harga pembelian kertas fotokopi untuk acara peluncuran aplikasi, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "biaya pertumbuhan kapasitas penyimpanan cloud/server, pemeliharaan keamanan & pembaruan sistem, pelatihan SDM berkala, serta migrasi format/data di masa depan",
      "D": "jumlah piala kejuaraan olahraga antar-dinas, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "E": "biaya cetak kartu nama operator komputer, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana, sekaligus dilaksanakan berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal"
    },
    "correctAnswer": "C",
    "explanation": "Perencanaan TCO menyeluruh mencegah proyek sistem kearsipan mangkrak di tahun ketiga akibat ketiadaan anggaran pemeliharaan, server, dan migrasi."
  },
  {
    "id": "FSAR4203-43",
    "number": 43,
    "module": "Modul 9: Evaluasi, Tata Kelola, dan Keberlanjutan Sistem Kearsipan",
    "prompt": "Untuk mengevaluasi kepuasan dan kegunaan antarmuka (usability) portal layanan informasi kearsipan sebelum maupun sesudah diluncurkan, metode evaluasi empiris paling akurat adalah ...",
    "options": {
      "A": "hanya menanyakan pendapat programmer pembuat aplikasi apakah tombolnya tampak bagus, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "mengamati langsung pengguna nyata dari berbagai latar menyelesaikan skenario pencarian berkas di prototipe/portal serta menganalisis metrik tingkat keberhasilan, waktu tempuh, dan titik kebingungan",
      "C": "menghitung jumlah warna gradien yang dipakai di halaman utama, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "memaksa berbagai penguji membaca manual 200 halaman dulu sebelum mencoba kotak pencarian, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "mengabaikan keluhan pengguna yang berusia di atas 40 tahun, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional"
    },
    "correctAnswer": "B",
    "explanation": "Usability testing dengan tugas nyata mengungkap hambatan navigasi, istilah teknis membingungkan, dan titik putus alur layanan yang terlewat oleh tim internal."
  },
  {
    "id": "FSAR4203-44",
    "number": 44,
    "module": "Modul 1: Konsep Dasar Sistem Informasi Kearsipan",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Sistem Informasi Kearsipan yang TIDAK TEPAT?",
    "options": {
      "A": "DMS berfokus pada kolaborasi dokumen kerja yang bisa terus disunting, sedangkan EDRMS mengunci integritas arsip resmi (immutability) dan menjalankan retensi/penyusutan.",
      "B": "ISO 16175 dan MoReq mendefinisikan syarat mutlak capture, classification, access control, audit log, preservation, dan disposition dalam aplikasi arsip elektronik.",
      "C": "Penerapan sistem informasi kearsipan elektronik tetap wajib menyertakan mekanisme pengelolaan email kedinasan (Email Archiving) karena berbagai email iklan promosi toko daring merupakan arsip vital negara.",
      "D": "Point-of-capture metadata menjamin konteks asal-usul, sementara process metadata membuktikan chain of custody serta kepatuhan pengelolaan sepanjang siklus hidup.",
      "E": "Konfigurasi master instrumen kearsipan dan struktur kewenangan jabatan di awal menjamin setiap naskah tercipta langsung terklasifikasi dan terjadwal retensinya."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena email kedinasan yang berisi keputusan kebijakan, persetujuan proyek, atau bukti transaksi resmi harus ditangkap sebagai arsip dinamis—sedangkan iklan promosi dan spam termasuk non-arsip yang wajib disaring. Keempat pernyataan lainnya benar karena penguncian versi final dan penerapan otomatis JRA membedakan sistem manajemen arsip sejati dari sekadar ruang penyimpanan file bersama, acuan internasional tersebut menjadi tolok ukur penilaian kelayakan perangkat lunak pengelola arsip agar tidak sekadar gudang file pasif, rekaman sejak kelahiran dokumen hingga setiap tindakan pemindahan, akses, atau alih media menjaga kepercayaan atas bukti digital, dan integrasi JRA, SKKAAD, dan struktur jabatan dalam tabel master sistem mencegah kekacauan pemberkasan setelah aplikasi digunakan."
  },
  {
    "id": "FSAR4203-45",
    "number": 45,
    "module": "Modul 4: Implementasi Aplikasi SRIKANDI di Indonesia",
    "prompt": "Integrasi antara sistem informasi kearsipan dinamis (SRIKANDI) di pencipta arsip dengan repositori arsip statis digital (seperti sistem preservasi OAIS di ANRI/LKD) pada ujung siklus hidup berkas memungkinkan ...",
    "options": {
      "A": "penyerahan arsip elektronik bernilai guna permanen (SIP) beserta metadata lengkap dan jejak tanda tangan elektroniknya secara mulus tanpa perlu mencetaknya terlebih dahulu ke kertas",
      "B": "pemusnahan otomatis berbagai arsip sejarah agar server tetap kosong, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "pengubahan isi keputusan tahun 2020 agar sesuai kebijakan tahun 2026, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "pembukaan berbagai surat rahasia ke media sosial saat hari serah terima, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "penghapusan nama instansi pencipta dari berbagai berkas statis, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal"
    },
    "correctAnswer": "A",
    "explanation": "Interoperabilitas hulu-hilir antara sistem dinamis (SRIKANDI) dan repositori statis (OAIS/SIKN) menuntaskan rantai digital end-to-end sesuai mandat SPBE."
  },
  {
    "id": "FSAR4203-46",
    "number": 46,
    "module": "Modul 3: Arsitektur Metadata Kearsipan Elektronik (ISO 23081)",
    "prompt": "Pada saat mengarsipkan sebuah berkas elektronik yang memakai Tanda Tangan Elektronik (TTE), mengapa informasi sertifikat publik penanda tangan dan cap waktu (timestamp) perlu turut dipreservasi dalam metadatanya?",
    "options": {
      "A": "Untuk memperbesar ukuran berkas PDF agar memenuhi kuota server, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "B": "Karena gambar QR Code pada PDF akan memudar warnanya seperti tinta kertas, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "C": "Agar penerima surat dapat mengubah tanda tangan pejabat di kemudian hari, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "Karena cap waktu menghapus isi paragraf pertama naskah dinas, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "Karena sertifikat TTE memiliki masa kedaluwarsa; tanpa informasi validasi jangka panjang (LTV) & cap waktu, puluhan tahun kemudian sulit dibuktikan bahwa tanda tangan memang valid saat dokumen ditandatangani"
    },
    "correctAnswer": "E",
    "explanation": "Long-Term Validation (LTV) pada PDF/A dan preservasi metadata verifikasi TTE memastikan kekuatan pembuktian tanda tangan digital tetap teruji lintas dekade."
  },
  {
    "id": "FSAR4203-47",
    "number": 47,
    "module": "Modul 5: Sistem Informasi Kearsipan Nasional dan Jaringan (SIKN / JIKN)",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Sistem Informasi Kearsipan, KECUALI ...",
    "options": {
      "A": "DMS berfokus pada kolaborasi dokumen kerja yang bisa terus disunting, sedangkan EDRMS mengunci integritas arsip resmi (immutability) dan menjalankan retensi/penyusutan.",
      "B": "ISO 16175 dan MoReq mendefinisikan syarat mutlak capture, classification, access control, audit log, preservation, dan disposition dalam aplikasi arsip elektronik.",
      "C": "Peran penting penerapan standar \"Authority Records\" (catatan otoritas nama lembaga, tokoh, dan tempat) dalam basis data SIKN/JIKN adalah memberi wewenang kepada pengguna portal untuk mengganti nama instansi pencipta.",
      "D": "Point-of-capture metadata menjamin konteks asal-usul, sementara process metadata membuktikan chain of custody serta kepatuhan pengelolaan sepanjang siklus hidup.",
      "E": "Konfigurasi master instrumen kearsipan dan struktur kewenangan jabatan di awal menjamin setiap naskah tercipta langsung terklasifikasi dan terjadwal retensinya."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena authority Records berstandar ISAAR(CPF) menautkan sejarah perubahan nama organisasi atau tokoh pencipta dari waktu ke waktu agar seluruh koleksi arsip terkait muncul utuh saat dicari pengguna tanpa mengubah data asli pencipta. Keempat pernyataan lainnya benar karena penguncian versi final dan penerapan otomatis JRA membedakan sistem manajemen arsip sejati dari sekadar ruang penyimpanan file bersama, acuan internasional tersebut menjadi tolok ukur penilaian kelayakan perangkat lunak pengelola arsip agar tidak sekadar gudang file pasif, rekaman sejak kelahiran dokumen hingga setiap tindakan pemindahan, akses, atau alih media menjaga kepercayaan atas bukti digital, dan integrasi JRA, SKKAAD, dan struktur jabatan dalam tabel master sistem mencegah kekacauan pemberkasan setelah aplikasi digunakan."
  },
  {
    "id": "FSAR4203-48",
    "number": 48,
    "module": "Modul 6: Basis Data Kearsipan dan Arsitektur Teknis",
    "prompt": "Dalam sistem basis data kearsipan yang sering melakukan pencarian di jutaan baris indeks, mengapa pengindeksan kolom-kolom kunci (`indexing` pada kode klasifikasi, nomor surat, tahun, pencipta) sangat penting?",
    "options": {
      "A": "Memperbesar risiko kerusakan berkas PDF di penyimpanan objek, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "Mempercepat eksekusi pencarian dari hitungan detik/menit menjadi milidetik tanpa harus memindai penuh seluruh tabel baris demi baris",
      "C": "Menghapus secara otomatis berkas yang tidak memiliki kata kunci berbahasa Inggris",
      "D": "Membatasi jumlah pengguna aktif sistem menjadi hanya satu orang per jam, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "Mengubah berbagai hak akses rahasia menjadi terbuka publik, berdasarkan pola penataan fisik penyimpanan konvensional"
    },
    "correctAnswer": "B",
    "explanation": "Database indexing dan search engine terindeks (seperti Elasticsearch/PostgreSQL GIN index) menjamin responsivitas temu balik pada skala jutaan arsip."
  },
  {
    "id": "FSAR4203-49",
    "number": 49,
    "module": "Modul 7: Keamanan Sistem, Autentikasi, dan Jejak Audit",
    "prompt": "Dari pernyataan-pernyataan tentang Sistem Informasi Kearsipan berikut ini, manakah yang KELIRU atau tidak sesuai dengan prinsip BMP?",
    "options": {
      "A": "DMS berfokus pada kolaborasi dokumen kerja yang bisa terus disunting, sedangkan EDRMS mengunci integritas arsip resmi (immutability) dan menjalankan retensi/penyusutan.",
      "B": "Ancaman serangan siber \"Ransomware\" terhadap sistem informasi kearsipan instansi paling efektif dimitigasi melalui kombinasi strategi teknis berupa membuka berbagai lampiran email tak dikenal di komputer admin basis data.",
      "C": "ISO 16175 dan MoReq mendefinisikan syarat mutlak capture, classification, access control, audit log, preservation, dan disposition dalam aplikasi arsip elektronik.",
      "D": "Point-of-capture metadata menjamin konteks asal-usul, sementara process metadata membuktikan chain of custody serta kepatuhan pengelolaan sepanjang siklus hidup.",
      "E": "Konfigurasi master instrumen kearsipan dan struktur kewenangan jabatan di awal menjamin setiap naskah tercipta langsung terklasifikasi dan terjadwal retensinya."
    },
    "correctAnswer": "B",
    "explanation": "Pilihan B keliru karena membuka lampiran tak dikenal justru mengundang infeksi ransomware; mitigasi yang efektif memadukan prinsip cadangan 3-2-1 yang terisolasi/immutable off-site backup, pembatasan hak akses, pembaruan keamanan, dan kesadaran siber staf. Keempat pernyataan lainnya benar karena penguncian versi final dan penerapan otomatis JRA membedakan sistem manajemen arsip sejati dari sekadar ruang penyimpanan file bersama, acuan internasional tersebut menjadi tolok ukur penilaian kelayakan perangkat lunak pengelola arsip agar tidak sekadar gudang file pasif, rekaman sejak kelahiran dokumen hingga setiap tindakan pemindahan, akses, atau alih media menjaga kepercayaan atas bukti digital, dan integrasi JRA, SKKAAD, dan struktur jabatan dalam tabel master sistem mencegah kekacauan pemberkasan setelah aplikasi digunakan."
  },
  {
    "id": "FSAR4203-50",
    "number": 50,
    "module": "Modul 9: Evaluasi, Tata Kelola, dan Keberlanjutan Sistem Kearsipan",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Sistem Informasi Kearsipan, KECUALI ...",
    "options": {
      "A": "Capture mengubah dokumen kerja dinamis menjadi arsip resmi terkendali dengan ikatan metadata kontekstual dan integritas tetap.",
      "B": "MFA melindungi akun berwenang tinggi dari serangan pencurian kata sandi atau phishing sebelum menandatangani keputusan strategis.",
      "C": "Penggunaan sistem elektronik melarang instansi menerima surat dari masyarakat umum.",
      "D": "Pembatasan hak akses minimal mencegah kebocoran informasi sensitif akibat kelalaian internal maupun penyusupan akun pengguna biasa.",
      "E": "QR Code menjembatani arsip fisik dan catatan digitalnya (verifikasi keaslian TTE cetak maupun inventarisasi cepat rak boks inaktif)."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena sistem SRIKANDI maupun layanan publik elektronik tetap mendukung penerimaan surat warga baik melalui portal daring maupun digitalisasi pindaian surat fisik yang masuk lewat loket layanan. Keempat pernyataan lainnya benar karena begitu ditangkap ke sistem arsip, naskah keluar dari status draf bebas edit dan terlindungi jejak keasliannya sebagai bukti organisasi, lapisan verifikasi kedua (seperti token OTP atau biometrik) menghentikan penyerang meskipun kata sandi utama sempat bocor, prinsip least privilege memastikan tiap pegawai hanya berinteraksi dengan berkas yang menjadi kewenangan tugas resminya, dan pemindaian kode cepat memastikan salinan cetak bertanda tangan elektronik dapat diverifikasi langsung ke dokumen digital aslinya di server."
  }
];
