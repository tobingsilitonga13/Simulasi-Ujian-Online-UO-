import { Question } from '../../types/exam';

export const FSAR4208_QUESTIONS: Question[] = [
  {
    "id": "FSAR4208-01",
    "number": 1,
    "module": "Modul 8: Program Pemulihan Pascabencana dan Keberlangsungan Bisnis (BCP)",
    "prompt": "Berdasarkan kerangka Business Continuity Planning (BCP) yang diterapkan dalam manajemen arsip vital modern (sebagaimana dirujuk dalam standar pemulihan informasi ARMA International dan ISO 22301), perbedaan praktis antara Recovery Point Objective (RPO) dan Recovery Time Objective (RTO) bagi sistem arsip vital elektronik adalah ...",
    "options": {
      "A": "RPO mengukur batas toleransi kehilangan data terbaru sebelum bencana (menentukan frekuensi pencadangan), sedangkan RTO mengukur batas maksimal waktu pemulihan layanan hingga aktif kembali",
      "B": "RPO mengukur luas fisik ruang brankas tahan api di lantai dasar, sedangkan RTO mengukur jumlah pekerja tata usaha yang hadir",
      "C": "RPO menentukan warna map kertas bebas asam di unit pengolah, sedangkan RTO menentukan tanggal peringatan Hari Kearsipan",
      "D": "RPO mengatur besarnya denda administratif pemohon informasi publik, sedangkan RTO mengatur ukuran huruf label boks inaktif",
      "E": "RPO hanya berlaku bagi surat kertas abad XIX, sedangkan RTO hanya berlaku untuk jadwal rapat bulanan sekretariat"
    },
    "correctAnswer": "A",
    "explanation": "RPO (titik pemulihan data) menentukan seberapa jauh ke belakang data masih boleh tertinggal tanpa melumpuhkan organisasi (misal pencadangan per jam/real-time), sementara RTO (waktu pemulihan) menetapkan tenggat maksimal sistem kearsipan harus sudah menyala kembali pascainsiden."
  },
  {
    "id": "FSAR4208-02",
    "number": 2,
    "module": "Modul 1: Hakikat dan Kriteria Arsip Vital",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Keberhasilan program arsip vital\n(2) Dual custody\n(3) RPO\n\nKolom II:\n(a) mencegah penyalahgunaan wewenang sepihak, pencurian internal, maupun pemalsuan akses oleh oknum tunggal\n(b) menentukan seberapa sering backup harus diambil (mis. harian vs replikasi real-time)\n(c) menuntut penanggung jawab formal yang mengawal kebijakan di seluruh unit pencipta arsip secara berkesinambungan\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(c), (2)–(a), dan (3)–(b)",
      "C": "(1)–(a), (2)–(c), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(b), (2)–(c), dan (3)–(a)"
    },
    "correctAnswer": "B",
    "explanation": "Pasangan yang tepat: (1) Keberhasilan program arsip vital dengan (c) menuntut penanggung jawab formal yang mengawal kebijakan di seluruh unit pencipta arsip secara berkesinambungan; (2) Dual custody dengan (a) mencegah penyalahgunaan wewenang sepihak, pencurian internal, maupun pemalsuan akses oleh oknum tunggal; dan (3) RPO dengan (b) menentukan seberapa sering backup harus diambil (mis. harian vs replikasi real-time)."
  },
  {
    "id": "FSAR4208-03",
    "number": 3,
    "module": "Modul 1: Hakikat dan Kriteria Arsip Vital",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) RPO\n(2) Keamanan arsip vital\n(3) Keselamatan nyawa manusia\n\nKolom II:\n(a) prioritas mutlak nomor satu dalam setiap prosedur tanggap darurat bencana kearsipan\n(b) menentukan seberapa sering backup harus diambil (mis. harian vs replikasi real-time)\n(c) menuntut pengendalian akses berlapis yang ketat serta pencatatan log penggunaan secara penuh\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(b), (2)–(c), dan (3)–(a)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "C",
    "explanation": "Pasangan yang tepat: (1) RPO dengan (b) menentukan seberapa sering backup harus diambil (mis. harian vs replikasi real-time); (2) Keamanan arsip vital dengan (c) menuntut pengendalian akses berlapis yang ketat serta pencatatan log penggunaan secara penuh; dan (3) Keselamatan nyawa manusia dengan (a) prioritas mutlak nomor satu dalam setiap prosedur tanggap darurat bencana kearsipan."
  },
  {
    "id": "FSAR4208-04",
    "number": 4,
    "module": "Modul 1: Hakikat dan Kriteria Arsip Vital",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Keselamatan nyawa manusia\n(2) Keberhasilan program arsip vital\n(3) Dual custody\n\nKolom II:\n(a) menuntut penanggung jawab formal yang mengawal kebijakan di seluruh unit pencipta arsip secara berkesinambungan\n(b) mencegah penyalahgunaan wewenang sepihak, pencurian internal, maupun pemalsuan akses oleh oknum tunggal\n(c) prioritas mutlak nomor satu dalam setiap prosedur tanggap darurat bencana kearsipan\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(b), (2)–(a), dan (3)–(c)",
      "D": "(1)–(c), (2)–(a), dan (3)–(b)",
      "E": "(1)–(b), (2)–(c), dan (3)–(a)"
    },
    "correctAnswer": "D",
    "explanation": "Pasangan yang tepat: (1) Keselamatan nyawa manusia dengan (c) prioritas mutlak nomor satu dalam setiap prosedur tanggap darurat bencana kearsipan; (2) Keberhasilan program arsip vital dengan (a) menuntut penanggung jawab formal yang mengawal kebijakan di seluruh unit pencipta arsip secara berkesinambungan; dan (3) Dual custody dengan (b) mencegah penyalahgunaan wewenang sepihak, pencurian internal, maupun pemalsuan akses oleh oknum tunggal."
  },
  {
    "id": "FSAR4208-05",
    "number": 5,
    "module": "Modul 1: Hakikat dan Kriteria Arsip Vital",
    "prompt": "Berdasarkan klasifikasi nilai guna untuk keberlanjutan pascakrisis, arsip yang dibutuhkan segera dalam 24–72 jam pertama setelah bencana terjadi guna memulihkan layanan inti dan operasional dikenal sebagai ...",
    "options": {
      "A": "arsip rutin harian yang siap dimusnahkan",
      "B": "arsip non-esensial kategori musnah segera",
      "C": "arsip duplikat publikasi umum",
      "D": "arsip kesenian daerah setempat",
      "E": "Emergency Operating Records"
    },
    "correctAnswer": "E",
    "explanation": "Arsip vital terbagi dua fungsi besar: Emergency Operating Records (pemulihan operasi segera) dan Rights & Interests Records (perlindungan hak/aset jangka panjang)."
  },
  {
    "id": "FSAR4208-06",
    "number": 6,
    "module": "Modul 2: Identifikasi, Analisis Risiko, dan Penilaian Arsip Vital",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Vital:\n(1) Dual custody mencegah penyalahgunaan wewenang sepihak, pencurian internal, maupun pemalsuan akses oleh oknum tunggal.\n(2) Tahap awal paling menentukan dalam merancang Program Pengelolaan Arsip Vital di suatu organisasi sebelum membeli brankas atau menduplikasi berkas adalah menyerahkan penentuan kriteria arsip vital kepada staf magang baru.\n(3) Manajemen bencana kearsipan mencakup empat siklus terpadu: Pencegahan/Mitigasi, Kesiapsiagaan, Tanggap Darurat, dan Pemulihan (Recovery).\n(4) Empat ciri esensial yang membedakan Arsip Vital dari arsip penting biasa di suatu organisasi adalah berukuran kertas A3, berwarna kuning tua, mudah dipinjam siapa saja, dan pendek masa retensinya.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(1) dan (2)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "A",
    "explanation": "Pernyataan yang benar yaitu (1) kehadiran dua otorisasi independen memastikan tidak ada satu individu pun dapat menyalin, mengubah, atau mengambil akta vital diam-diam; (3) keempat fase membentuk siklus berkelanjutan agar instansi siap sebelum bencana datang dan tidak panik saat krisis terjadi. Sebaliknya, yang keliru adalah (2) tahap awal krusial adalah menyusun analisis fungsi dan Business Impact Analysis (BIA) bersama pimpinan unit strategis serta ahli hukum untuk menetapkan seri apa saja yang mutlak vital bagi kelangsungan operasi dan pembuktian hak organisasi; (4) arsip vital dicirikan oleh sifatnya yang mutlak diperlukan demi kelangsungan operasional pascabencana, tidak dapat digantikan apabila musnah, berisiko melumpuhkan organisasi atau merusak hak hukum bila hilang, dan menuntut perlindungan serta pengendalian akses ketat—bukan warna atau ukuran kertas."
  },
  {
    "id": "FSAR4208-07",
    "number": 7,
    "module": "Modul 2: Identifikasi, Analisis Risiko, dan Penilaian Arsip Vital",
    "prompt": "Metode pengukuran \"Maximum Tolerable Period of Disruption (MTPD)\" dalam identifikasi arsip vital bertujuan untuk mengukur ...",
    "options": {
      "A": "kapasitas maksimal berkas yang dapat ditampung dalam satu rak arsip statis, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "batas waktu maksimal suatu fungsi/proses layanan organisasi dapat terhenti tanpa akses rekod tertentu sebelum menimbulkan kerugian fatal terhadap eksistensi, keuangan, atau mandat hukumnya",
      "C": "lama masa cuti tahunan yang diambil oleh kepala unit kearsipan, untuk menjaga keseragaman daftar arsip internal satuan kerja, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "D": "suhu ruangan tertinggi di ruang tunggu tamu kantor, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "E": "jumlah kata maksimal pada judul Daftar Berkas Arsip Vital, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "B",
    "explanation": "MTPD membantu memprioritaskan rekod kritis (Tier 1) yang harus dipulihkan dalam hitungan jam dibandingkan berkas yang toleran tertunda beberapa minggu."
  },
  {
    "id": "FSAR4208-08",
    "number": 8,
    "module": "Modul 2: Identifikasi, Analisis Risiko, dan Penilaian Arsip Vital",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Vital:\n(1) Pada saat menyusun \"Daftar Arsip Vital\" suatu instansi pemerintah daerah berdasarkan pedoman Peraturan ANRI, komponen keterangan mutlak yang harus dicantumkan mencakup daftar menu konsumsi rapat panitia penyusunan daftar arsip.\n(2) Pemencaran alami hemat biaya karena memanfaatkan distribusi salinan rutin antarkantor cabang/regulator, sedangkan improvised memerlukan penggandaan khusus ke depo cadangan.\n(3) Tidak semua arsip bernilai \"Penting\" atau \"Permanen Statis\" otomatis diklasifikasikan ke dalam Program Pengelolaan Arsip Vital karena biaya pengadaan lemari arsip biasa jauh lebih mahal dari ruang brankas tahan api.\n(4) Tanpa analisis dampak bisnis dan penentuan kriteria ketat, program arsip vital akan boros sumber daya karena menimbun arsip biasa yang bukan vital.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan yang benar yaitu (2) mengenali distribusi salinan sah yang sudah ada mengurangi duplikasi anggaran sambil tetap menutup celah untuk dokumen unik lewat improvised dispersal; (4) biasanya hanya sekitar 2–5% dari total volume arsip organisasi yang benar-benar memenuhi kriteria vital untuk memperoleh proteksi tingkat tertinggi. Sebaliknya, yang keliru adalah (1) daftar Arsip Vital wajib memuat nomor dan jenis/seri arsip, unit kerja pencipta, kurun waktu, media rekam, jumlah, masa berlaku vitalitas, metode perlindungan, serta lokasi simpan asli dan salinan pengamanannya; (3) sebaliknya, ruang proteksi tahan api dan sistem cadangan jarak jauh berbiaya jauh lebih mahal dari lemari biasa sehingga kriteria arsip vital harus selektif menyaring dokumen yang benar-benar krusial untuk keberlangsungan bisnis serta hak hukum aktif masa kini."
  },
  {
    "id": "FSAR4208-09",
    "number": 9,
    "module": "Modul 2: Identifikasi, Analisis Risiko, dan Penilaian Arsip Vital",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Vital:\n(1) Status suatu dokumen sebagai \"Arsip Vital\" bersifat DINAMIS dan perlu ditinjau ulang secara periodik (setidaknya setahun sekali) karena aturan ANRI mewajibkan pergantian nama arsip tiap tahun baru.\n(2) Tahap awal paling menentukan dalam merancang Program Pengelolaan Arsip Vital di suatu organisasi sebelum membeli brankas atau menduplikasi berkas adalah menyerahkan penentuan kriteria arsip vital kepada staf magang baru.\n(3) Pada saat menyusun \"Daftar Arsip Vital\" suatu instansi pemerintah daerah berdasarkan pedoman Peraturan ANRI, komponen keterangan mutlak yang harus dicantumkan mencakup daftar menu konsumsi rapat panitia penyusunan daftar arsip.\n(4) Daftar Arsip Vital merekam identitas arsip, pencipta, media, masa berlaku status vitalnya, lokasi pengamanan ganda, dan metode proteksinya.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan yang keliru adalah (1) peninjauan berkala dilakukan karena nilai kevitalan berubah seiring berakhirnya kontrak atau terbitnya revisi izin baru—ketika perjanjian lama telah tuntas tanpa sengketa, ruang penyimpanan vital yang mahal dapat digantikan oleh kontrak aktif terbaru; (2) tahap awal krusial adalah menyusun analisis fungsi dan Business Impact Analysis (BIA) bersama pimpinan unit strategis serta ahli hukum untuk menetapkan seri apa saja yang mutlak vital bagi kelangsungan operasi dan pembuktian hak organisasi; (3) daftar Arsip Vital wajib memuat nomor dan jenis/seri arsip, unit kerja pencipta, kurun waktu, media rekam, jumlah, masa berlaku vitalitas, metode perlindungan, serta lokasi simpan asli dan salinan pengamanannya. Sebaliknya, pernyataan yang tepat yaitu (4) saat bencana terjadi, tim pemulihan cukup membuka salinan Daftar Arsip Vital untuk langsung mengetahui posisi dokumen kritis mana yang harus dipulihkan pertama kali."
  },
  {
    "id": "FSAR4208-10",
    "number": 10,
    "module": "Modul 2: Identifikasi, Analisis Risiko, dan Penilaian Arsip Vital",
    "prompt": "Apabila hasil identifikasi menemukan bahwa informasi pada suatu formulir kontrak penting sebenarnya sudah terekam identik dalam salinan akta notaris maupun sertifikat induk di lembaga pengesah negara yang dapat diminta salinan resminya, kesimpulan analisisnya adalah ...",
    "options": {
      "A": "sebagian besar berkas kantor termasuk fotokopi resep dokter tetap masuk daftar vital tingkat tertinggi, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "berkas tersebut wajib disimpan di tiga pulau berbeda memakai brankas berlapis emas, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "petugas harus memusnahkan berbagai akta asli milik kantor notaris, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "nilai keaslian dokumen tersebut meningkat menjadi arsip rahasia negara, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "dokumen fotokopi internal itu dapat dinilai bukan vital tunggal tak tergantikan karena sumber autentik pemulihannya tersedia sah di pihak otoritatif eksternal"
    },
    "correctAnswer": "E",
    "explanation": "Penilaian arsip vital mempertimbangkan ketersediaan sumber rekonstruksi sah; dana proteksi mahal diprioritaskan pada aset informasi yang benar-benar irreplaceable."
  },
  {
    "id": "FSAR4208-11",
    "number": 11,
    "module": "Modul 3: Metode Perlindungan dan Pengamanan Arsip Vital",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Vital:\n(1) Status suatu dokumen sebagai \"Arsip Vital\" bersifat DINAMIS dan perlu ditinjau ulang secara periodik (setidaknya setahun sekali) karena aturan ANRI mewajibkan pergantian nama arsip tiap tahun baru.\n(2) Program arsip vital ditujukan untuk business continuity dan perlindungan hak hukum kritis.\n(3) RPO menentukan seberapa sering backup harus diambil (mis. harian vs replikasi real-time), sedangkan RTO menentukan target kecepatan pemulihan sistem kembali menyala.\n(4) Keselamatan nyawa manusia adalah prioritas mutlak nomor satu dalam setiap prosedur tanggap darurat bencana kearsipan.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(2), (3), dan (4)",
      "B": "(1) dan (2)",
      "C": "(1) dan (3)",
      "D": "(2) dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "A",
    "explanation": "Pernyataan yang benar yaitu (2) keberadaan kontrak kunci, sertifikat kepemilikan, dan data SDM inti menjamin layanan kepada publik serta pemulihan operasi cepat kembali berjalan pascakrisis; (3) penetapan target RPO dan RTO membantu tim TI dan arsiparis merancang arsitektur pencadangan yang selaras dengan toleransi downtime organisasi; (4) penyelamatan fisik dokumen baru boleh dilakukan setelah tim penanggulangan bencana atau otoritas bangunan menyatakan struktur aman dimasuki kembali. Sebaliknya, yang keliru adalah (1) peninjauan berkala dilakukan karena nilai kevitalan berubah seiring berakhirnya kontrak atau terbitnya revisi izin baru—ketika perjanjian lama telah tuntas tanpa sengketa, ruang penyimpanan vital yang mahal dapat digantikan oleh kontrak aktif terbaru."
  },
  {
    "id": "FSAR4208-12",
    "number": 12,
    "module": "Modul 3: Metode Perlindungan dan Pengamanan Arsip Vital",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Vital:\n(1) Jendela emas 48 jam penyelamatan pascabanjir menuntut kejelasan otorisasi pengadaan darurat & vendor pra-kontrak (standby vendors) jauh sebelum bencana terjadi.\n(2) Keamanan arsip vital menuntut pengendalian akses berlapis yang ketat serta pencatatan log penggunaan secara penuh.\n(3) Improvised dispersal melarang pemakaian media digital maupun mikrofilm.\n(4) Petugas harus memusnahkan berbagai akta asli milik kantor notaris.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(1) dan (2)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang benar yaitu (1) dalam kondisi lembap tropis, spora kapang (jamur) tumbuh pesat dalam 48–72 jam sehingga penundaan lelang vendor membahayakan seluruh koleksi basah; (2) kombinasi proteksi fisik/enkripsi, verifikasi otorisasi, dan log peminjaman menjaga akuntabilitas dokumen bernilai tinggi setiap saat. Sebaliknya, yang keliru adalah (3) justru metode pemencaran buatan/terencana (planned/improvised dispersal) sangat lazim memadukan pemindahan salinan dalam wujud mikrofilm maupun salinan digital terenkripsi ke lokasi cadangan terpisah secara geografis; (4) natural dispersal memanfaatkan salinan resmi atau tembusan yang secara alami memang tersebar di pihak eksternal (seperti akta salinan pada mitra, sertifikat tercatat BPN, atau laporan keuangan pada bank/regulator)—bukan memusnahkan akta notaris."
  },
  {
    "id": "FSAR4208-13",
    "number": 13,
    "module": "Modul 3: Metode Perlindungan dan Pengamanan Arsip Vital",
    "prompt": "Untuk arsip vital asli berbentuk kertas tunggal yang sangat berharga dan sering dirujuk langsung di kantor pusat (sehingga tidak bisa dikirim keluar gedung), metode perlindungan fisik di tempat (on-site protection) paling efektif adalah ...",
    "options": {
      "A": "meletakkannya di dalam map plastik biasa di atas meja resepsionis lobi, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "menyimpan di dalam kardus karton tipis dekat jalur pipa air AC kamar mandi, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "menyimpannya di dalam Lemari Besi / Vault Tahan Api dan Air berstandar sertifikasi ketahanan panas tinggi dengan kontrol akses ketat",
      "D": "menyelipkannya di balik bingkai lukisan ruang rapat umum, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "mengikatnya dengan tali rafia di bawah rak gudang logistik, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja"
    },
    "correctAnswer": "C",
    "explanation": "Safe/Vault tahan api bersertifikat menjaga suhu bagian dalam tetap di bawah titik rusak kertas/media (177°C untuk kertas; jauh lebih rendah untuk media magnetik) selama beberapa jam kebakaran."
  },
  {
    "id": "FSAR4208-14",
    "number": 14,
    "module": "Modul 3: Metode Perlindungan dan Pengamanan Arsip Vital",
    "prompt": "Mengapa lemari tahan api standar untuk \"kertas\" (yang menjaga suhu internal maksimal < 177°C saat kebakaran) TIDAK aman dipakai menyimpan media magnetik/elektronik arsip vital seperti pita cadangan atau cakram keras?",
    "options": {
      "A": "karena pita magnetik umumnya berukuran lebih lebar daripada lemari besi biasa, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "karena lemari tahan api kertas tidak memiliki kunci pengaman pintu, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "C": "sebab kertas membutuhkan kelembapan 99% sedangkan pita magnetik membutuhkan suhu 200°C, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "D": "sebab media komputer/magnetik/optik sudah rusak permanen dan kehilangan data pada suhu jauh lebih rendah serta peka terhadap uap kelembapan tinggi",
      "E": "karena pita magnetik terbuat dari batu bata tahan api alami, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "D",
    "explanation": "Kertas terbakar di atas ~177°C (350°F), sementara media komputer rusak di ~52°C (125°F) dan uap air tinggi; perlindungan media digital memerlukan media vault spesifik atau off-site backup."
  },
  {
    "id": "FSAR4208-15",
    "number": 15,
    "module": "Modul 3: Metode Perlindungan dan Pengamanan Arsip Vital",
    "prompt": "Keuntungan penggunaan format Mikrofilm sebagai cadangan arsip vital jangka panjang (sekaligus pelengkap salinan digital) dibandingkan penyimpanan di diska magnetik semata adalah ...",
    "options": {
      "A": "mikrofilm bisa langsung diedit teksnya menggunakan aplikasi pengolah kata gratis, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "B": "mikrofilm tidak membutuhkan pemrosesan laboratorium fotografi sama sekali, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "C": "harga perangkat pembaca mikrofilm sama murahnya dengan bolpoin plastik, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "D": "ukuran mikrofilm membutuhkan ruang lebih luas dari tumpukan kertas aslinya, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "mikrofilm perak halida berstandar preservasi dapat bertahan ratusan tahun tanpa ketergantungan keusangan perangkat lunak maupun sistem operasi, serta diakui sebagai bukti hukum"
    },
    "correctAnswer": "E",
    "explanation": "Mikrofilm bersifat human-readable lewat pembesaran optik sederhana sehingga kebal terhadap perubahan cepat format perangkat lunak dan komputer."
  },
  {
    "id": "FSAR4208-16",
    "number": 16,
    "module": "Modul 4: Pengelolaan Arsip Vital Berbasis Elektronik dan Cloud",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Vital:\n(1) Improvised dispersal melarang pemakaian media digital maupun mikrofilm.\n(2) Dokumen legal pendirian, kepemilikan aset fisik/intelektual, kontrak induk, dan data keuangan/SDM kunci adalah tulang punggung kelangsungan hukum serta operasional.\n(3) Tujuan utama penyusunan \"Rencana Kesiapsiagaan dan Tanggap Darurat Bencana Kearsipan (Disaster Management Plan)\" di unit pengelola arsip vital adalah memberikan alasan administratif agar gedung arsip tidak perlu dibersihkan.\n(4) Dual custody mencegah penyalahgunaan wewenang sepihak, pencurian internal, maupun pemalsuan akses oleh oknum tunggal.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(1) dan (2)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "A",
    "explanation": "Pernyataan yang keliru adalah (1) justru metode pemencaran buatan/terencana (planned/improvised dispersal) sangat lazim memadukan pemindahan salinan dalam wujud mikrofilm maupun salinan digital terenkripsi ke lokasi cadangan terpisah secara geografis; (3) disaster Management Plan disusun untuk mencegah risiko ancaman bencana melalui mitigasi dini, melatih tim tanggap darurat, dan memastikan pemulihan arsip terdampak berlangsung cepat dalam jendela emas sebelum rusak permanen oleh jamur atau kebusukan. Sebaliknya, pernyataan yang tepat yaitu (2) kehilangan berkas dasar tersebut dapat menghentikan transaksi perbankan, memicu sengketa aset tak terbela, atau melumpuhkan penggajian organisasi; (4) kehadiran dua otorisasi independen memastikan tidak ada satu individu pun dapat menyalin, mengubah, atau mengambil akta vital diam-diam."
  },
  {
    "id": "FSAR4208-17",
    "number": 17,
    "module": "Modul 4: Pengelolaan Arsip Vital Berbasis Elektronik dan Cloud",
    "prompt": "Untuk menangkal ancaman serangan perangkat pemeras (ransomware) terhadap salinan arsip vital elektronik organisasi, fitur penyimpanan modern paling esensial pada salinan cadangan ke-3 (off-site/cloud backup) adalah ...",
    "options": {
      "A": "membuka akses tulis-ubah bebas bagi sebagian besar staf melalui jaringan nirkabel umum tanpa kata sandi",
      "B": "immutability / air-gapped",
      "C": "menyinkronkan langsung penghapusan berkas di desktop ke berbagai server cadangan dalam satu detik",
      "D": "menyimpan cadangan di flashdisk yang tertancap terus-menerus di server utama",
      "E": "menghapus perangkat lunak antivirus agar proses pencadangan lebih cepat"
    },
    "correctAnswer": "B",
    "explanation": "Salinan cadangan air-gapped / WORM-immutable mencegah ransomware ikut mengenkripsi atau menghapus data pemulihan arsip vital."
  },
  {
    "id": "FSAR4208-18",
    "number": 18,
    "module": "Modul 4: Pengelolaan Arsip Vital Berbasis Elektronik dan Cloud",
    "prompt": "Cermati dua pernyataan berikut pada materi Pengelolaan Arsip Vital:\nPernyataan: Keberhasilan program arsip vital menuntut penanggung jawab formal yang mengawal kebijakan di seluruh unit pencipta arsip secara berkesinambungan.\nAlasan: Dual custody mencegah penyalahgunaan wewenang sepihak, pencurian internal, maupun pemalsuan akses oleh oknum tunggal.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar dan Alasan salah",
      "C": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "D": "Pernyataan salah dan Alasan benar",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "C",
    "explanation": "Kedua pernyataan benar dalam tata kelola arsip vital: penunjukan koordinator formal memang menjamin kesinambungan kebijakan lintas unit, dan dual custody mencegah penyalahgunaan akses sepihak di ruang penyimpanan vital. Namun keduanya membahas struktur tata kelola organisasi dan kontrol akses brankas secara terpisah tanpa hubungan sebab-akibat langsung."
  },
  {
    "id": "FSAR4208-19",
    "number": 19,
    "module": "Modul 4: Pengelolaan Arsip Vital Berbasis Elektronik dan Cloud",
    "prompt": "Kesalahan umum yang sering membuyarkan skenario pemulihan arsip vital digital saat krisis nyata melanda meskipun instansi merasa rutin mencadangkan berkas tiap malam adalah ...",
    "options": {
      "A": "mencantumkan label tanggal pembuatan pada setiap berkas cadangan, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "menyimpan kunci dekripsi secara terpisah dengan prosedur teruji, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "C": "menggunakan media penyimpanan bermutu baik bersertifikat resmi, untuk menjaga keseragaman daftar arsip internal satuan kerja, sekaligus dilaksanakan berdasarkan pola penataan fisik penyimpanan konvensional",
      "D": "tidak pernah melakukan uji coba pemulihan terhadap file cadangan sehingga baru disadari saat bencana bahwa file backup korup, gagal didekripsi, atau tidak terbaca aplikasinya",
      "E": "menerapkan enkripsi AES-256 saat mengirimkan data cadangan ke luar lokasi, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "D",
    "explanation": "\"Untested backup is not a backup\": uji pemulihan berkala wajib dilakukan guna membuktikan file cadangan benar-benar bisa dipulihkan utuh dalam target RTO."
  },
  {
    "id": "FSAR4208-20",
    "number": 20,
    "module": "Modul 4: Pengelolaan Arsip Vital Berbasis Elektronik dan Cloud",
    "prompt": "Dalam memilih fasilitas penyimpanan off-site (jarak jauh di luar kantor induk) bagi salinan arsip vital fisik maupun media cadangan, jarak yang ideal secara geografis harus mempertimbangkan ...",
    "options": {
      "A": "berjarak maksimal lima meter tepat di garasi gedung kantor sebelah, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "berlokasi di tepi bantaran sungai rawan banjir yang sama dengan kantor utama",
      "C": "diletakkan di ruang bawah tanah tanpa sinyal komunikasi maupun pengamanan, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "umumnya berada di negara lain tanpa memperhatikan yurisdiksi hukum kearsipan nasional",
      "E": "berada pada zona bahaya/bencana regional yang berbeda namun tetap terjangkau secara wajar saat dibutuhkan untuk pemulihan darurat"
    },
    "correctAnswer": "E",
    "explanation": "Lokasi off-site harus bebas dari ancaman bencana wilayah tunggal yang sama dengan gedung utama, aman secara akses hukum, dan realistis waktu mobilisasinya."
  },
  {
    "id": "FSAR4208-21",
    "number": 21,
    "module": "Modul 5: Kesiapsiagaan Bencana (Disaster Preparedness) untuk Arsip Vital",
    "prompt": "Cermati dua pernyataan berikut pada materi Pengelolaan Arsip Vital:\nPernyataan: Tujuan utama penyusunan \"Rencana Kesiapsiagaan dan Tanggap Darurat Bencana Kearsipan (Disaster Management Plan)\" di unit pengelola arsip vital adalah memberikan alasan administratif agar gedung arsip tidak perlu dibersihkan.\nAlasan: Daftar Arsip Vital merekam identitas arsip, pencipta, media, masa berlaku status vitalnya, lokasi pengamanan ganda, dan metode proteksinya.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan salah dan Alasan benar",
      "B": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "C": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "D": "Pernyataan benar dan Alasan salah",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "A",
    "explanation": "Pernyataan pertama keliru sebab Disaster Management Plan disusun untuk mencegah, merespons cepat, dan memulihkan arsip saat bencana—bukan alasan mengabaikan kebersihan gedung. Sebaliknya, pernyataan alasan tepat menguraikan elemen-elemen wajib dalam Daftar Arsip Vital."
  },
  {
    "id": "FSAR4208-22",
    "number": 22,
    "module": "Modul 5: Kesiapsiagaan Bencana (Disaster Preparedness) untuk Arsip Vital",
    "prompt": "Pada ruang penyimpanan arsip vital asli berbasis kertas bernilai sangat tinggi, sistem pemadam kebakaran otomatis yang PALING direkomendasikan — dibandingkan penyemprot air konvensional (wet pipe sprinkler) semata jika anggaran memadai — adalah ...",
    "options": {
      "A": "pemasangan selang air pemadam bertekanan tinggi menyembur bebas ke segala rak kertas, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "sistem pemadam gas bersih karena memadamkan api tanpa meninggalkan residu cair atau kerusakan air parah pada dokumen kertas",
      "C": "penggunaan alat pemadam serbuk kimia kering kasar (dry powder) ke berbagai map tua",
      "D": "pemasangan kipas angin berkecepatan tinggi guna meniup nyala api di ruangan tertutup, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "penempatan ember berisi pasir bangunan terbuka di atas setiap rak arsip"
    },
    "correctAnswer": "B",
    "explanation": "Clean agent / gas inert memadamkan api seketika tanpa membanjiri arsip kertas maupun merusak peralatan elektronik sensitif; bila memakai air, sistem dry-pipe/pre-action lebih terkendali."
  },
  {
    "id": "FSAR4208-23",
    "number": 23,
    "module": "Modul 5: Kesiapsiagaan Bencana (Disaster Preparedness) untuk Arsip Vital",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Pengelolaan Arsip Vital yang TIDAK TEPAT?",
    "options": {
      "A": "Ketika perjanjian kontrak habis masa berlaku dan seluruh kewajiban lunas tanpa sengketa, ia turun status dari vital ke arsip biasa/inaktif agar ruang vital diisi oleh rekod vital terbaru.",
      "B": "Pemencaran alami hemat biaya karena memanfaatkan distribusi salinan rutin antarkantor cabang/regulator, sedangkan improvised memerlukan penggandaan khusus ke depo cadangan.",
      "C": "Penempatan kotak arsip vital di lantai dasar atau di posisi rak terbawah yang menyentuh lantai langsung sangat dilarang dalam standar pencegahan bencana karena sinar lampu langit-langit terlalu terang menyinari lantai dasar.",
      "D": "Dispersal (pemencaran terencana/rutin ke lokasi geografis berbeda) memastikan bencana lokal seperti kebakaran atau gempa tidak memusnahkan induk dan cadangan sekaligus.",
      "E": "RPO menentukan seberapa sering backup harus diambil (mis. harian vs replikasi real-time), sedangkan RTO menentukan target kecepatan pemulihan sistem kembali menyala."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena pelarangan lantai dasar/posisi menempel lantai bertujuan mencegah kerusakan langsung akibat rembesan air banjir, kebocoran pipa, maupun kelembapan naik kapiler dan serangan rayap tanah. Keempat pernyataan lainnya benar karena audit tahunan mencegah brankas vital penuh oleh kontrak kedaluwarsa yang sudah digantikan oleh perjanjian tahun berjalan, mengenali distribusi salinan sah yang sudah ada mengurangi duplikasi anggaran sambil tetap menutup celah untuk dokumen unik lewat improvised dispersal, brankas tahan api terkuat sekalipun memiliki batas suhu dan durasi ketahanan sehingga salinan jauh dari zona bencana tunggal merupakan pengamanan paling andal, dan penetapan target RPO dan RTO membantu tim TI dan arsiparis merancang arsitektur pencadangan yang selaras dengan toleransi downtime organisasi."
  },
  {
    "id": "FSAR4208-24",
    "number": 24,
    "module": "Modul 5: Kesiapsiagaan Bencana (Disaster Preparedness) untuk Arsip Vital",
    "prompt": "Dalam tata letak ruang penyelamatan darurat (evacuation priority map), mengapa kotak/lemari arsip vital sering diberi penanda kode warna terang atau kode reflektor khusus pada denah darurat ruang arsip?",
    "options": {
      "A": "untuk mempercantik dekorasi ruang saat kunjungan tamu daerah, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "B": "agar pemulung kertas bekas tahu boks mana yang paling mahal dijual, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "C": "supaya pengunjung bebas langsung membuka lemari tanpa pengawasan petugas, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "agar tim penyelamat tanggap darurat dan petugas pemadam kebakaran dapat langsung mengenali prioritas penyelamatan pertama saat waktu evakuasi sangat terbatas",
      "E": "untuk menggantikan nomor klasifikasi masalah di sistem informasi kantor, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional"
    },
    "correctAnswer": "D",
    "explanation": "Penandaan prioritas evakuasi (disimpan di peta darurat tim tanggap, bukan untuk publik luar) mengarahkan penyelamatan cepat ke arsip yang paling menentukan nasib instansi."
  },
  {
    "id": "FSAR4208-25",
    "number": 25,
    "module": "Modul 5: Kesiapsiagaan Bencana (Disaster Preparedness) untuk Arsip Vital",
    "prompt": "Kelengkapan perlengkapan standar yang wajib disiapkan di dalam \"Kotak Kesiapsiagaan Bencana (Disaster Response Kit)\" unit arsip vital mencakup antara lain ...",
    "options": {
      "A": "peralatan rapat tahunan, dokumen publikasi umum, dan perlengkapan kantor habis pakai, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "korek api gas, bensin cadangan, dan lem perekat kertas berbahan kimia asam kuat, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "buku catatan gaji pribadi kepala dinas dan foto keluarga pegawai, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "kursi santai lipat beserta meja makan untuk berbagai pengunjung ruang baca, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "sarung tangan tahan air, masker, senter kepala, lembar plastik pelindung, kertas serap/blotter tak berlapis, pita pembatas, kamera dokumentasi"
    },
    "correctAnswer": "E",
    "explanation": "Disaster Kit memungkinkan respons awal penyelamatan fisik yang higienis, aman, dan terukur begitu tim diizinkan masuk ke zona terdampak."
  },
  {
    "id": "FSAR4208-26",
    "number": 26,
    "module": "Modul 6: Tindakan Tanggap Darurat dan Penyelamatan Fisik Arsip Basah/Terdampak",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Pengelolaan Arsip Vital, KECUALI ...",
    "options": {
      "A": "Kesalahan teknik pengeringan darurat yang justru paling sering menghancurkan fisik dokumen kertas vital pascabanjir adalah menyalurkan air menggenang keluar ruangan dengan pompa sedot yang aman.",
      "B": "Ketika perjanjian kontrak habis masa berlaku dan seluruh kewajiban lunas tanpa sengketa, ia turun status dari vital ke arsip biasa/inaktif agar ruang vital diisi oleh rekod vital terbaru.",
      "C": "Pemencaran alami hemat biaya karena memanfaatkan distribusi salinan rutin antarkantor cabang/regulator, sedangkan improvised memerlukan penggandaan khusus ke depo cadangan.",
      "D": "Dispersal (pemencaran terencana/rutin ke lokasi geografis berbeda) memastikan bencana lokal seperti kebakaran atau gempa tidak memusnahkan induk dan cadangan sekaligus.",
      "E": "RPO menentukan seberapa sering backup harus diambil (mis. harian vs replikasi real-time), sedangkan RTO menentukan target kecepatan pemulihan sistem kembali menyala."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena memompa air genangan ke luar ruangan justru langkah aman penyelamatan ruangan; kesalahan fatal yang merusak serat kertas basah adalah menjemur paksa di terik matahari terik atau menyetrika/memanaskannya langsung sehingga kertas mengkerut getas, tinta luntur, dan lembaran lengket jadi balok padat. Keempat pernyataan lainnya benar karena audit tahunan mencegah brankas vital penuh oleh kontrak kedaluwarsa yang sudah digantikan oleh perjanjian tahun berjalan, mengenali distribusi salinan sah yang sudah ada mengurangi duplikasi anggaran sambil tetap menutup celah untuk dokumen unik lewat improvised dispersal, brankas tahan api terkuat sekalipun memiliki batas suhu dan durasi ketahanan sehingga salinan jauh dari zona bencana tunggal merupakan pengamanan paling andal, dan penetapan target RPO dan RTO membantu tim TI dan arsiparis merancang arsitektur pencadangan yang selaras dengan toleransi downtime organisasi."
  },
  {
    "id": "FSAR4208-27",
    "number": 27,
    "module": "Modul 6: Tindakan Tanggap Darurat dan Penyelamatan Fisik Arsip Basah/Terdampak",
    "prompt": "Mengapa arsip kertas vital yang terendam air banjir HARUS segera ditangani atau dibekukan sementara paling lambat dalam jendela waktu emas 24–48 jam pertama setelah kejadian?",
    "options": {
      "A": "karena setelah 48 jam lembaran kertas akan berubah menjadi lempengan besi keras, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "karena pada kondisi hangat lembap tropis, pertumbuhan jamur (mold/fungi) meledak cepat setelah 48 jam sehingga merusak serat kertas permanen, melunturkan tinta",
      "C": "karena petugas pemadam akan menyita dokumen yang belum kering setelah 2 hari, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "sebab berbagai tulisan pada kertas langsung terhapus otomatis tepat pada jam ke-49, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "agar asuransi gedung menaikkan biaya klaim lima kali lipat, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "B",
    "explanation": "Spora jamur aktif berkembang dalam 48–72 jam pada kelembapan tinggi; stabilisasi cepat atau pembekuan (freezing) menghentikan pertumbuhan biologis guna memberi waktu pemulihan terencana."
  },
  {
    "id": "FSAR4208-28",
    "number": 28,
    "module": "Modul 6: Tindakan Tanggap Darurat dan Penyelamatan Fisik Arsip Basah/Terdampak",
    "prompt": "Apabila ratusan boks arsip vital kertas basah kuyup tidak mungkin dikeringkan langsung dalam 48 jam akibat jumlahnya sangat banyak, teknik stabilisasi penyelamatan darurat terbaik sebelum proses \"Vacuum Freeze Drying\" adalah ...",
    "options": {
      "A": "menjemurnya ditumpuk langsung di atas aspal panas di bawah terik matahari siang, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "B": "mengeringkannya satu per satu menggunakan pengering rambut (hair dryer) panas maksimum, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "membungkus rapi setiap berkas dan membekukannya cepat di ruang pendingin suhu rendah guna membekukan kondisi basah dan menghentikan jamur maupun pelunturan tinta",
      "D": "meremas air dari boks berkas sekuat tenaga hingga kertas menjadi bubur, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "menyimpannya di gudang tertutup tanpa ventilasi sambil menunggu kering alami tahun depan, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "C",
    "explanation": "Pembekuan segera mencegah jamur berkembang dan kertas lengket permanen, serta mempersiapkan pengeringan beku hampa (vacuum freeze drying) yang menyublimasikan es tanpa fase cair merusak."
  },
  {
    "id": "FSAR4208-29",
    "number": 29,
    "module": "Modul 2: Identifikasi, Analisis Risiko, dan Penilaian Arsip Vital",
    "prompt": "\"Arsip vital umumnya hanya mencakup sebagian kecil dari keseluruhan volume rekod organisasi, namun ketiadaannya pascabencana akan melumpuhkan keberlangsungan operasional, hak hukum, dan kewajiban keuangan; karena itu identifikasinya harus berpijak pada analisis dampak bisnis (Business Impact Analysis) serta pengamanan lokasi terpisah.\" Kajian perlindungan arsip vital dalam literatur manajemen rekod terkemuka tersebut dikemukakan oleh ...",
    "options": {
      "A": "Mark Langemo dan Mary F. Robek",
      "B": "Ivan Pavlov dan John B. Watson",
      "C": "Jean Piaget dan Lawrence Kohlberg",
      "D": "Carl Linnaeus dan Gregor Mendel",
      "E": "Harold Lasswell dan Wilbur Schramm"
    },
    "correctAnswer": "A",
    "explanation": "Mark Langemo bersama Mary F. Robek dan Gerald F. Brown dalam literatur Information and Records Management menekankan penyaringan selektif arsip vital berbasis analisis risiko bisnis serta strategi pemencaran lokasi cadangan."
  },
  {
    "id": "FSAR4208-30",
    "number": 30,
    "module": "Modul 6: Tindakan Tanggap Darurat dan Penyelamatan Fisik Arsip Basah/Terdampak",
    "prompt": "Pada saat menangani arsip foto negatif atau cetakan foto bersejarah yang ikut terendam air kotor pascabanjir, langkah pertolongan pertama paling aman hingga diserahkan ke konservator foto adalah ...",
    "options": {
      "A": "menggosok permukaannya memakai sikat kawat baja dan sabun cuci piring keras, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "menumpuk ratusan lembaran foto basah rapat-rapat supaya cepat kering menempel bersama, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "menjemurnya di atas papan kayu di luar ruangan berdebu jalan raya, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "D": "melipatnya menjadi empat bagian agar muat masuk kotak plastik kecil, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "tetap merendam sementara foto tersebut di dalam wadah berisi air bersih dingin dan sama sekali tidak menyentuh emulsi basah dengan jari sebelum dibilas hati-hati"
    },
    "correctAnswer": "E",
    "explanation": "Emulsi foto basah sangat lunak dan mudah mengeras lengket bila dibiarkan mengering sembarangan atau tergores jari; menjaga tetap terendam air bersih dingin sementara memberi waktu penjemuran individu oleh ahli."
  },
  {
    "id": "FSAR4208-31",
    "number": 31,
    "module": "Modul 7: Pengamanan Akses, Pengendalian Kerahasiaan, dan Audit Arsip Vital",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Pengelolaan Arsip Vital, KECUALI ...",
    "options": {
      "A": "Mekanisme pengendalian akses \"Dual Custody (Pengawasan Ganda)\" pada ruang brankas arsip vital sangat sensitif berarti satu dokumen penting dipotong dua dan disimpan di dua laci berbeda.",
      "B": "Ketika perjanjian kontrak habis masa berlaku dan seluruh kewajiban lunas tanpa sengketa, ia turun status dari vital ke arsip biasa/inaktif agar ruang vital diisi oleh rekod vital terbaru.",
      "C": "Pemencaran alami hemat biaya karena memanfaatkan distribusi salinan rutin antarkantor cabang/regulator, sedangkan improvised memerlukan penggandaan khusus ke depo cadangan.",
      "D": "Dispersal (pemencaran terencana/rutin ke lokasi geografis berbeda) memastikan bencana lokal seperti kebakaran atau gempa tidak memusnahkan induk dan cadangan sekaligus.",
      "E": "RPO menentukan seberapa sering backup harus diambil (mis. harian vs replikasi real-time), sedangkan RTO menentukan target kecepatan pemulihan sistem kembali menyala."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena memotong dokumen merusak keabsahan hukum aslinya; Dual Custody berarti pintu brankas atau ruang arsip vital hanya dapat dibuka bersama oleh dua pejabat/petugas berwenang pemegang kunci/kode terpisah sambil dicatat dalam log akses. Keempat pernyataan lainnya benar karena audit tahunan mencegah brankas vital penuh oleh kontrak kedaluwarsa yang sudah digantikan oleh perjanjian tahun berjalan, mengenali distribusi salinan sah yang sudah ada mengurangi duplikasi anggaran sambil tetap menutup celah untuk dokumen unik lewat improvised dispersal, brankas tahan api terkuat sekalipun memiliki batas suhu dan durasi ketahanan sehingga salinan jauh dari zona bencana tunggal merupakan pengamanan paling andal, dan penetapan target RPO dan RTO membantu tim TI dan arsiparis merancang arsitektur pencadangan yang selaras dengan toleransi downtime organisasi."
  },
  {
    "id": "FSAR4208-32",
    "number": 32,
    "module": "Modul 7: Pengamanan Akses, Pengendalian Kerahasiaan, dan Audit Arsip Vital",
    "prompt": "Dalam pelayanan peminjaman arsip vital asli (seperti sertifikat aset tanah atau perjanjian induk asli) untuk keperluan mendesak di pengadilan atau notaris, kebijakan pengendalian standar arsiparis adalah ...",
    "options": {
      "A": "memberikan dokumen asli langsung tanpa tanda terima agar cepat selesai, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "sedapat mungkin hanya memberikan salinan resmi/terlegalisasi dari duplikat kerja untuk rujukan rutin, sedangkan bila dokumen asli wajib dibawa ke persidangan, wajib ada persetujuan pimpinan puncak, pengawalan ketat/asuransi rantai kustodi",
      "C": "membolehkan staf membawa asli sertifikat tanah kantor menginap di rumah seminggu, untuk menjaga keseragaman daftar arsip internal satuan kerja, sekaligus dilaksanakan dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "D": "mengirimkan sertifikat asli lewat pos surat biasa tanpa nomor pelacakan, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "mengganti nama pemilik pada sertifikat asli agar aman bila hilang di jalan, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana, sekaligus dilaksanakan berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal"
    },
    "correctAnswer": "B",
    "explanation": "Prinsip proteksi arsip vital meminimalkan pergerakan dokumen asli (\"keep the original in the vault\") dengan melayani kebutuhan rujukan memakai duplikat kerja terautentikasi."
  },
  {
    "id": "FSAR4208-33",
    "number": 33,
    "module": "Modul 7: Pengamanan Akses, Pengendalian Kerahasiaan, dan Audit Arsip Vital",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Pengelolaan Arsip Vital yang TIDAK TEPAT?",
    "options": {
      "A": "Ketika perjanjian kontrak habis masa berlaku dan seluruh kewajiban lunas tanpa sengketa, ia turun status dari vital ke arsip biasa/inaktif agar ruang vital diisi oleh rekod vital terbaru.",
      "B": "Pemencaran alami hemat biaya karena memanfaatkan distribusi salinan rutin antarkantor cabang/regulator, sedangkan improvised memerlukan penggandaan khusus ke depo cadangan.",
      "C": "Mekanisme pengendalian akses \"Dual Custody (Pengawasan Ganda)\" pada ruang brankas arsip vital sangat sensitif berarti satu dokumen penting dipotong dua dan disimpan di dua laci berbeda.",
      "D": "Dispersal (pemencaran terencana/rutin ke lokasi geografis berbeda) memastikan bencana lokal seperti kebakaran atau gempa tidak memusnahkan induk dan cadangan sekaligus.",
      "E": "RPO menentukan seberapa sering backup harus diambil (mis. harian vs replikasi real-time), sedangkan RTO menentukan target kecepatan pemulihan sistem kembali menyala."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena memotong dokumen merusak keabsahan hukum aslinya; Dual Custody berarti pintu brankas atau ruang arsip vital hanya dapat dibuka bersama oleh dua pejabat/petugas berwenang pemegang kunci/kode terpisah sambil dicatat dalam log akses. Keempat pernyataan lainnya benar karena audit tahunan mencegah brankas vital penuh oleh kontrak kedaluwarsa yang sudah digantikan oleh perjanjian tahun berjalan, mengenali distribusi salinan sah yang sudah ada mengurangi duplikasi anggaran sambil tetap menutup celah untuk dokumen unik lewat improvised dispersal, brankas tahan api terkuat sekalipun memiliki batas suhu dan durasi ketahanan sehingga salinan jauh dari zona bencana tunggal merupakan pengamanan paling andal, dan penetapan target RPO dan RTO membantu tim TI dan arsiparis merancang arsitektur pencadangan yang selaras dengan toleransi downtime organisasi."
  },
  {
    "id": "FSAR4208-34",
    "number": 34,
    "module": "Modul 7: Pengamanan Akses, Pengendalian Kerahasiaan, dan Audit Arsip Vital",
    "prompt": "Apa fungsi utama penyelenggaraan \"Audit/Stock Opname Berkala Arsip Vital\" yang dicocokkan langsung antara Daftar Arsip Vital dengan keberadaan fisik di brankas maupun lokasi off-site?",
    "options": {
      "A": "menghabiskan sisa anggaran operasional ruang kearsipan di akhir semester, dengan memprioritaskan temu balik dokumen secara manual, sekaligus dilaksanakan berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "mempersulit unit kerja dalam mengakses sertifikat yang sedang diperlukan, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "C": "mengubah kode klasifikasi berbagai arsip vital menjadi kode rahasia baru setiap bulan, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "D": "memastikan kelengkapan fisik 100%, memeriksa kondisi fisik/suhu penyimpanan serta keutuhan salinan cadangan digital/mikrofilm, dan segera mendeteksi bila ada berkas yang belum kembali atau perlu pembaruan daftar",
      "E": "memilih berkas vital mana yang boleh dijual kepada pihak kolektor luar, guna mempermudah penghitungan jumlah fisik boks dan map di ruang penyimpanan aktif, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "D",
    "explanation": "Stock opname berkala memverifikasi integritas eksistensi dan kondisi simpan baik salinan utama maupun cadangan off-site sebelum keadaan darurat terjadi."
  },
  {
    "id": "FSAR4208-35",
    "number": 35,
    "module": "Modul 7: Pengamanan Akses, Pengendalian Kerahasiaan, dan Audit Arsip Vital",
    "prompt": "Ketika melakukan alih media (pemindaian digital atau mikrofilming) terhadap arsip vital berstatus kertas asli, apakah kertas asli arsip vital tersebut otomatis boleh langsung dimusnahkan sesaat setelah pindaian selesai?",
    "options": {
      "A": "ya, berbagai sertifikat asli dan akta bermeterai sah dapat langsung dimusnahkan oleh unit pengolah tanpa verifikasi nilai guna",
      "B": "boleh langsung dijual ke pasar kertas bekas tanpa melapor ke pimpinan, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "C": "wajib dibuang oleh petugas kebersihan sore harinya setelah file PDF jadi, berdasarkan pola penataan fisik penyimpanan konvensional",
      "D": "hanya boleh dimusnahkan oleh kurir kantor ekspedisi, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "TIDAK; alih media arsip vital tidak menghapus status hukum atau kewajiban retensi dokumen asli berharga tanpa ketentuan JRA dan prosedur hukum pemusnahan yang sah"
    },
    "correctAnswer": "E",
    "explanation": "Alih media menghasilkan salinan pengaman/layanan; dokumen legal asli bernilai autentik tetap wajib diamankan hingga ketentuan hukum atau JRA menyatakan sebaliknya."
  },
  {
    "id": "FSAR4208-36",
    "number": 36,
    "module": "Modul 8: Program Pemulihan Pascabencana dan Keberlangsungan Bisnis (BCP)",
    "prompt": "Setelah bencana besar melumpuhkan kantor induk sebuah institusi, prioritas urutan pemulihan layanan kearsipan yang dikoordinasikan oleh Tim Pemulihan Arsip Vital adalah ...",
    "options": {
      "A": "mengaktifkan lokasi kerja darurat dan segera menyediakan salinan cadangan arsip operasi darurat serta sistem informasi inti untuk memulihkan fungsi layanan krusial publik, paralel dengan triase dan penyelamatan fisik berkas terdampak",
      "B": "langsung mencetak brosur promosi seminar tahun depan sebelum menyelamatkan berkas kontrak, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "membuka ruang pameran arsip sejarah bagi wisatawan umum di tengah reruntuhan bangunan, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "D": "memprioritaskan penyelamatan dokumen publikasi umum lama dibandingkan server dan sertifikat aset, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "menunggu selesainya pembangunan gedung baru tiga tahun lagi sebelum memulihkan akses cadangan data, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "A",
    "explanation": "Sinergi Program Arsip Vital dan Business Continuity Plan memulihkan fungsi vital instansi secepat mungkin melalui pemanfaatan cadangan off-site yang aman."
  },
  {
    "id": "FSAR4208-37",
    "number": 37,
    "module": "Modul 8: Program Pemulihan Pascabencana dan Keberlangsungan Bisnis (BCP)",
    "prompt": "Dalam tata kelola tanggap darurat ruang arsip (salvage operation), kegiatan \"Triase (Pemilahan Prioritas Penyelamatan)\" dilakukan berdasarkan kriteria ...",
    "options": {
      "A": "warna map paling cerah diselamatkan lebih dulu sebelum map warna gelap, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "status vitalitas & nilai hukum/historis tak tergantikan berkas serta tingkat keparahan kerusakan fisik yang butuh tindakan seketika",
      "C": "abjad huruf awal nama petugas pengantar surat, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "berat timbangan masing-masing boks tanpa melihat jenis isinya, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "E": "tahun pembuatan map gantung plastik di dalam laci, dengan memprioritaskan temu balik dokumen secara manual"
    },
    "correctAnswer": "B",
    "explanation": "Triase mengarahkan tenaga konservasi dan peralatan terbatas pertama kali ke rekod bernilai paling kritis dan paling rentan rusak cepat."
  },
  {
    "id": "FSAR4208-38",
    "number": 38,
    "module": "Modul 8: Program Pemulihan Pascabencana dan Keberlangsungan Bisnis (BCP)",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Pengelolaan Arsip Vital, KECUALI ...",
    "options": {
      "A": "Ketika perjanjian kontrak habis masa berlaku dan seluruh kewajiban lunas tanpa sengketa, ia turun status dari vital ke arsip biasa/inaktif agar ruang vital diisi oleh rekod vital terbaru.",
      "B": "Pemencaran alami hemat biaya karena memanfaatkan distribusi salinan rutin antarkantor cabang/regulator, sedangkan improvised memerlukan penggandaan khusus ke depo cadangan.",
      "C": "Peran penting \"Vital Records Coordinator / Tim Pengelola Arsip Vital\" yang ditunjuk secara resmi di suatu lembaga publik adalah mengawasi kebersihan halaman parkir dan taman gedung saja.",
      "D": "Dispersal (pemencaran terencana/rutin ke lokasi geografis berbeda) memastikan bencana lokal seperti kebakaran atau gempa tidak memusnahkan induk dan cadangan sekaligus.",
      "E": "RPO menentukan seberapa sering backup harus diambil (mis. harian vs replikasi real-time), sedangkan RTO menentukan target kecepatan pemulihan sistem kembali menyala."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena vital Records Coordinator bertugas mengoordinasikan identifikasi arsip vital lintas unit, memutakhirkan Daftar Arsip Vital, mengawasi metode pemencaran dan cadangan jarak jauh, serta menguji simulasi kesiapsiagaan darurat secara berkala. Keempat pernyataan lainnya benar karena audit tahunan mencegah brankas vital penuh oleh kontrak kedaluwarsa yang sudah digantikan oleh perjanjian tahun berjalan, mengenali distribusi salinan sah yang sudah ada mengurangi duplikasi anggaran sambil tetap menutup celah untuk dokumen unik lewat improvised dispersal, brankas tahan api terkuat sekalipun memiliki batas suhu dan durasi ketahanan sehingga salinan jauh dari zona bencana tunggal merupakan pengamanan paling andal, dan penetapan target RPO dan RTO membantu tim TI dan arsiparis merancang arsitektur pencadangan yang selaras dengan toleransi downtime organisasi."
  },
  {
    "id": "FSAR4208-39",
    "number": 39,
    "module": "Modul 6: Tindakan Tanggap Darurat dan Penyelamatan Fisik Arsip Basah/Terdampak",
    "prompt": "\"Dalam penanggulangan darurat arsip yang terendam air akibat banjir atau pemadaman kebakaran, 48 jam pertama merupakan jendela emas krusial sebelum jamur aktif tumbuh merusak selulosa; persiapan vendor pra-kontrak, persediaan pasokan darurat, serta pembekuan vakum (vacuum freeze-drying) untuk berkas basah massal menentukan tingkat keberhasilan penyelamatan.\" Panduan penanggulangan bencana kearsipan tersebut dirumuskan oleh ...",
    "options": {
      "A": "Miriam B. Kahn",
      "B": "Rachel Carson",
      "C": "Margaret Branson",
      "D": "Carol Ann Tomlinson",
      "E": "Yetta M. Goodman"
    },
    "correctAnswer": "A",
    "explanation": "Miriam B. Kahn melalui buku Disaster Response and Planning for Libraries (and Archives) merumuskan prosedur sistematis fase kesiapsiagaan, tanggap darurat 48 jam pertama, serta teknik pemulihan vakum pembekuan untuk arsip basah."
  },
  {
    "id": "FSAR4208-40",
    "number": 40,
    "module": "Modul 8: Program Pemulihan Pascabencana dan Keberlangsungan Bisnis (BCP)",
    "prompt": "Pelaksanaan \"Tabletop Exercise (Simulasi Kesiapsiagaan Meja/Skenario)\" satu kali setahun bagi pengelola arsip vital memiliki nilai praktis utama untuk ...",
    "options": {
      "A": "meningkatkan konsumsi alat tulis kertas untuk rapat simulasi, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "B": "menakut-nakuti pegawai baru agar tidak betah bekerja di unit kearsipan, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "menguji keandalan perangkat pemadam agar boks arsip sengaja disiram air sungguhan, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "mengurangi peran prosedur tertulis karena sudah hafal di kepala, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "E": "menemukan celah lemah pada alur kontak darurat, pembaruan daftar vital, kesiapan disaster kit, dan kesigapan koordinasi tim saat krisis nyata melanda tanpa biaya kegagalan nyata"
    },
    "correctAnswer": "E",
    "explanation": "Simulasi tabletop/lapangan mengungkap kelemahan rencana darurat (seperti kontak vendor kedaluwarsa atau kunci cadangan hilang) sebelum bencana sesungguhnya datang."
  },
  {
    "id": "FSAR4208-41",
    "number": 41,
    "module": "Modul 9: Integrasi Program Arsip Vital dalam Sistem Kearsipan Nasional & Terjaga",
    "prompt": "Dalam Undang-Undang Nomor 43 Tahun 2009 tentang Kearsipan, selain istilah \"Arsip Vital\", dikenal pula kategori \"Arsip Terjaga\". Contoh kategori Arsip Terjaga yang berkaitan erat dengan eksistensi negara dan rakyat Indonesia adalah ...",
    "options": {
      "A": "arsip kependudukan, kewilayahan, kepulauan, perbatasan, perjanjian internasional, kontrak karya",
      "B": "daftar hadir senam pagi hari Jumat di tingkat kecamatan",
      "C": "nota pembelian spidol papan tulis dan kertas koran di unit umum, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "jadwal piket kebersihan kantin kementerian selama satu triwulan",
      "E": "brosur penawaran paket wisata tahunan pegawai swasta"
    },
    "correctAnswer": "A",
    "explanation": "Arsip Terjaga (Pasal 1 angka 8 & Pasal 40 UU 43/2009) adalah arsip negara berkaitan dengan keberadaan dan kelangsungan hidup bangsa dan negara yang harus dijaga keutuhan, keamanan, dan keselamatannya (termasuk daftar & salinan autentiknya dilaporkan ke ANRI)."
  },
  {
    "id": "FSAR4208-42",
    "number": 42,
    "module": "Modul 9: Integrasi Program Arsip Vital dalam Sistem Kearsipan Nasional & Terjaga",
    "prompt": "Kewajiban hukum pencipta arsip (Kementerian/Lembaga/Pemda/BUMN/PTN) terhadap \"Arsip Terjaga\" sebagaimana diatur dalam UU No. 43 Tahun 2009 meliputi hal berikut ...",
    "options": {
      "A": "menyimpannya bebas di ruang terbuka lobi kantor tanpa identifikasi khusus, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "melakukan identifikasi, memberkaskan dan melaporkannya dalam Daftar Arsip Terjaga serta menyerahkan salinan autentik dari naskah asli arsip terjaga tersebut kepada ANRI paling lama satu tahun setelah dilakukan pelaporan",
      "C": "langsung memusnahkannya setelah usia dua tahun guna menghemat tempat rak, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "menyerahkannya kepada pejabat yang pensiun sebagai kenang-kenangan pribadi, dengan memprioritaskan temu balik dokumen secara manual, sekaligus dilaksanakan berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "E": "menjual hak pengelolaan duplikatnya kepada perusahaan pialang swasta luar negeri, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "B",
    "explanation": "Pemberkasan khusus, pelaporan daftar, serta penyerahan salinan autentik Arsip Terjaga ke ANRI merupakan mekanisme penyelamatan tingkat nasional (\"dispersal nasional\") agar eksistensi hak negara terlindungi."
  },
  {
    "id": "FSAR4208-43",
    "number": 43,
    "module": "Modul 9: Integrasi Program Arsip Vital dalam Sistem Kearsipan Nasional & Terjaga",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Pengelolaan Arsip Vital, KECUALI ...",
    "options": {
      "A": "Keamanan arsip vital menuntut pengendalian akses berlapis yang ketat serta pencatatan log penggunaan secara penuh.",
      "B": "Dual custody mencegah penyalahgunaan wewenang sepihak, pencurian internal, maupun pemalsuan akses oleh oknum tunggal.",
      "C": "Arsip vital tidak boleh dimiliki oleh instansi swasta sedangkan arsip terjaga hanya milik sekolah dasar.",
      "D": "Keselamatan nyawa manusia adalah prioritas mutlak nomor satu dalam setiap prosedur tanggap darurat bencana kearsipan.",
      "E": "Program arsip vital ditujukan untuk business continuity dan perlindungan hak hukum kritis."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena baik instansi pemerintah maupun perusahaan swasta memiliki arsip vital (akta pendirian, paten, kontrak inti, laporan keuangan, data karyawan), sedangkan arsip terjaga adalah kategori khusus UU No. 43 Tahun 2009 milik negara/penyelenggara negara yang menyangkut kedaulatan dan keberlangsungan NKRI. Keempat pernyataan lainnya benar karena kombinasi proteksi fisik/enkripsi, verifikasi otorisasi, dan log peminjaman menjaga akuntabilitas dokumen bernilai tinggi setiap saat, kehadiran dua otorisasi independen memastikan tidak ada satu individu pun dapat menyalin, mengubah, atau mengambil akta vital diam-diam, penyelamatan fisik dokumen baru boleh dilakukan setelah tim penanggulangan bencana atau otoritas bangunan menyatakan struktur aman dimasuki kembali, dan keberadaan kontrak kunci, sertifikat kepemilikan, dan data SDM inti menjamin layanan kepada publik serta pemulihan operasi cepat kembali berjalan pascakrisis."
  },
  {
    "id": "FSAR4208-44",
    "number": 44,
    "module": "Modul 9: Integrasi Program Arsip Vital dalam Sistem Kearsipan Nasional & Terjaga",
    "prompt": "Dalam perspektif ekonomi manajemen risiko, alasan kuat bagi pimpinan puncak (CEO/Kepala Dinas/Rektor) berinvestasi pada Program Pengelolaan Arsip Vital yang terstruktur sebelum krisis adalah ...",
    "options": {
      "A": "karena program arsip vital menjamin kantor jarang mendapat tagihan listrik lagi, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana, sekaligus dilaksanakan berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "agar arsiparis dapat berlibur panjang sepanjang musim hujan, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "C": "karena brankas tahan api dapat langsung menghasilkan keuntungan bunga bank setiap hari, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "D": "karena biaya pencegahan dan pencadangan arsip vital jauh sangat kecil dibandingkan total kerugian finansial, kekalahan sengketa aset di pengadilan, penghentian operasi, atau bahkan kebangkrutan organisasi jika data vital lenyap dalam bencana",
      "E": "agar organisasi dapat meniadakan sama sekali program asuransi kesehatan pegawai, melalui verifikasi berkas berkala oleh pelaksana tata usaha sebelum tahap pemindahan, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "D",
    "explanation": "Statistik kelangsungan bisnis menunjukkan mayoritas organisasi yang kehilangan rekod vitalnya secara total tanpa cadangan mengalami disrupsi parah hingga gagal pulih dalam 1–2 tahun pascabencana."
  },
  {
    "id": "FSAR4208-45",
    "number": 45,
    "module": "Modul 9: Integrasi Program Arsip Vital dalam Sistem Kearsipan Nasional & Terjaga",
    "prompt": "Saat melakukan akuisisi atau serah terima jabatan/aset antarkepala lembaga atau saat terjadi penggabungan (merger) instansi, langkah penting terkait arsip vital agar tidak hilang terbawa atau tercecer adalah ...",
    "options": {
      "A": "membuang brankas lama bersama berbagai isinya ke gudang barang bekas, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "membiarkan staf lama memegang kombinasi kunci vault selamanya tanpa direset, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "tidak perlu membuat berita acara daftar arsip vital karena pasti tetap berada di meja kerja, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "mengalihkan sebagian besar dokumen asli dengan fotocopy tanpa tanda tangan pengesahan, dengan memprioritaskan temu balik dokumen secara manual",
      "E": "melakukan verifikasi serah terima fisik dan digital secara eksplisit melalui Daftar Arsip Vital dan Berita Acara Serah Terima, memperbarui kode akses/otorisasi pemegang kunci"
    },
    "correctAnswer": "E",
    "explanation": "Transisi kepemimpinan maupun restrukturisasi adalah titik paling rawan hilangnya aset arsip vital apabila rantai serah terima serta reset akses tidak diaudit ketat."
  },
  {
    "id": "FSAR4208-46",
    "number": 46,
    "module": "Modul 1-9: Kasus Terpadu Pengelolaan Arsip Vital",
    "prompt": "Sebuah universitas besar memiliki ruang Server Akademik dan ruang Brankas Ijazah Asli/Sertifikat Lahan Kampus berada berdampingan di lantai basement tepat di bawah kamar mandi umum lantai satu, dan tidak memiliki salinan off-site di luar kota. Risiko berlapis paling parah pada konfigurasi ini adalah ...",
    "options": {
      "A": "kombinasi ancaman kebocoran air/banjir basement yang tinggi langsung mengancam arsip vital fisik sekaligus server data mahasiswa, ditambah ketiadaan cadangan luar gedung yang melumpuhkan pemulihan jika gedung itu terkena musibah",
      "B": "posisi di bawah kamar mandi membuat kertas ijazah bertambah harum dan awet dua kali lipat, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "C": "kecepatan akses mahasiswa ke portal akademik otomatis naik sepuluh kali lipat, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "biaya perawatan alat pemadam kebakaran berkurang menjadi nol rupiah, tanpa mengaitkan isi berkas dengan konteks transaksi pencipta arsip yang bersangkutan",
      "E": "suhu basement lembap menghilangkan kebutuhan kontrol kelembapan ruang server, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional"
    },
    "correctAnswer": "A",
    "explanation": "Menempatkan arsip vital & server di basement rawan air/banjir tanpa cadangan off-site menciptakan titik kegagalan tunggal (single point of failure) berisiko bencana total."
  },
  {
    "id": "FSAR4208-47",
    "number": 47,
    "module": "Modul 1-9: Kasus Terpadu Pengelolaan Arsip Vital",
    "prompt": "Suatu pemerintah kabupaten menyimpan salinan cadangan digital Sertifikat Aset Daerah dan Peta Wilayah hanya pada satu harddisk eksternal yang diletakkan di dalam brankas kantor dinas yang sama dengan komputer induknya. Mengapa skema ini BELUM memenuhi prinsip dispersi arsip vital yang aman?",
    "options": {
      "A": "karena harddisk eksternal hanya boleh berwarna putih perak bukan hitam, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "karena tidak memenuhi unsur pemisahan lokasi geografis: bila kebakaran hebat, gempa bumi, banjir besar, atau pencurian menimpa gedung kantor tersebut, sumber induk dan salinan cadangan berisiko hancur bersamaan",
      "C": "sebab data peta wilayah dilarang disimpan dalam format elektronik di Indonesia, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "karena setiap harddisk cadangan wajib dibuka dan diubah datanya oleh umum tiap minggu, untuk menjaga keseragaman daftar arsip internal satuan kerja, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "E": "karena biaya listrik brankas menjadi terlalu mahal dibanding menyewa kantor baru, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "B",
    "explanation": "Cadangan yang berada di bangunan/zona bencana sama tetap rentan musnah serentak oleh kejadian katastropik gedung tersebut."
  },
  {
    "id": "FSAR4208-48",
    "number": 48,
    "module": "Modul 1-9: Kasus Terpadu Pengelolaan Arsip Vital",
    "prompt": "Dalam mengevaluasi kontrak kerja sama dengan perusahaan penyedia jasa penyimpanan arsip vital eksternal (Commercial Vital Records Center), klausul jaminan paling krusial yang wajib diperiksa arsiparis instansi sebelum penandatanganan adalah ...",
    "options": {
      "A": "desain seragam kurir pengantar dan warna cat pagar luar gedung gudang vendor, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "jaminan bahwa staf vendor bebas membuka isi berkas klien untuk bahan artikel blog, untuk menjaga keseragaman daftar arsip internal satuan kerja, sekaligus dilaksanakan berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "C": "standar bangunan tahan gempa/kebakaran bersertifikat, sistem pemadam gas bersih/keamanan akses 24 jam, pemantauan suhu/kelembapan, perjanjian kerahasiaan hukum, jaminan Service Level Agreement (SLA) pemulihan darurat",
      "D": "kebebasan vendor memusnahkan boks yang sudah dua tahun disimpan tanpa izin tertulis klien, dengan memprioritaskan temu balik dokumen secara manual, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "tidak adanya daftar inventaris boks yang dititipkan demi kerahasiaan dominan dari pemiliknya, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "C",
    "explanation": "Vendor penyimpanan vital eksternal harus memenuhi standar keamanan fisik, lingkungan, kerahasiaan legal, dan SLA pengiriman darurat saat instansi membutuhkannya."
  },
  {
    "id": "FSAR4208-49",
    "number": 49,
    "module": "Modul 1-9: Kasus Terpadu Pengelolaan Arsip Vital",
    "prompt": "Sebuah rumah sakit daerah mengalami serangan ransomware pada sistem registrasi pasien dan arsip rekam medis aktif elektronik malam tadi, namun rumah sakit memiliki salinan cadangan otomatis terisolasi (offline/immutable backup) ter-update per pukul 22.00 malam kemarin dan daftar arsip operasi darurat tercetak. Nilai strategis kesiapan arsip vital tersebut terlihat jelas karena ...",
    "options": {
      "A": "rumah sakit terpaksa membayar berbagai uang tebusan penjahat siber dengan anggaran operasional, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "berbagai pasien gawat darurat harus dipulangkan karena data penyakit hilang selamanya, untuk menjaga keseragaman daftar arsip internal satuan kerja, sekaligus dilaksanakan berdasarkan pola penataan fisik penyimpanan konvensional",
      "C": "arsiparis diperbolehkan mengurangi peran catatan riwayat alergi obat pasien secara legal, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "D": "layanan medis kritis tetap dapat dijalankan sementara dengan prosedur darurat kertas/salinan aman dan sistem basis data bersih dipulihkan secara bertahap dalam target RTO tanpa tunduk pada pemerasan data",
      "E": "peraturan kesehatan membebaskan dokter dari kewajiban mencatat tindakan medis selama sebulan, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "D",
    "explanation": "Kesiapan arsip operasi darurat + backup immutable + RPO pendek melindungi nyawa pasien serta menjaga kedaulatan organisasi menghadapi kejahatan siber."
  },
  {
    "id": "FSAR4208-50",
    "number": 50,
    "module": "Modul 1-9: Kasus Terpadu Pengelolaan Arsip Vital",
    "prompt": "Indikator keberhasilan utama bahwa Program Pengelolaan Arsip Vital di sebuah organisasi benar-benar hidup dan efektif — bukan sekadar dokumen pedoman di atas kertas — adalah ...",
    "options": {
      "A": "100% berbagai kertas bekas fotokopi ruangan dimasukkan ke ruang vault tahan api, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "petugas ruangan dilarang pernah memutakhirkan Daftar Arsip Vital meskipun perusahaan membuka lima pabrik baru, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "C": "salinan cadangan disimpan di ruang yang sama di sebelah boiler pemanas air, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "D": "sebagian besar dokumen asli dibawa pulang bergiliran di tas ransel masing-masing kepala divisi, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "daftar arsip vital termutakhirkan berkala, persentasenya terfokus ramping pada dokumen benar-benar krusial, metode proteksi & pencadangan off-site teruji pemulihannya, dan seluruh staf memahami prosedur tanggap darurat secara terlatih"
    },
    "correctAnswer": "E",
    "explanation": "Program arsip vital yang matang menggabungkan identifikasi tepat sasaran, proteksi berlapis, pengujian pemulihan berkala, pemutakhiran daftar dinamis, dan budaya kesiapsiagaan SDM."
  }
];
