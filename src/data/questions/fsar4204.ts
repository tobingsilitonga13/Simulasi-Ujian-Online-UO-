import { Question } from '../../types/exam';

export const FSAR4204_QUESTIONS: Question[] = [
  {
    "id": "FSAR4204-01",
    "number": 1,
    "module": "Modul 1: Hakikat dan Tujuan Manajemen Arsip Inaktif",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Manajemen Arsip InAktif yang TIDAK TEPAT?",
    "options": {
      "A": "Shelf audit menjamin akurasi 1:1 antara inventaris digital/kertas dan realitas fisik boks di rak.",
      "B": "Rak baja tidak dapat menopang berat map gantung tanpa boks.",
      "C": "Statistik sirkulasi pinjam menjadi dasar empiris mengevaluasi ketepatan batas aktif-inaktif dalam JRA dan prioritas alih media.",
      "D": "Konsolidasi penyimpanan inaktif menghasilkan skala ekonomi, kontrol standar keselamatan, dan tata kelola penyusutan yang seragam.",
      "E": "Jadwal pemindahan tahunan rutin menjaga beban kerja Records Center terprediksi dan menghindari krisis ruang di meja unit pengolah."
    },
    "correctAnswer": "B",
    "explanation": "Pilihan B keliru karena records Center menata arsip inaktif dalam boks tertutup berstandar di atas rak baja berkapasitas beban tinggi bukan karena rak lemah terhadap map gantung, melainkan agar berkas terlindungi dari debu, cahaya, dan lebih mudah diindeks serta dipindahkan dalam unit boks. Keempat pernyataan lainnya benar karena pemeriksaan fisik rutin menemukan dini boks yang salah simpan sebelum dibutuhkan mendadak oleh pimpinan atau auditor, jika suatu seri inaktif ternyata masih dipinjam tiap minggu, masa aktifnya di JRA perlu ditinjau atau berkasnya diprioritaskan untuk alih media akses digital, mengelola ratusan boks dalam satu fasilitas berstandar jauh lebih hemat dan terjaga keamanannya daripada menumpuknya di sudut lorong tiap unit kerja, dan siklus tahunan mencegah penumpukan bertahun-tahun yang akhirnya memicu pemindahan panik dalam keadaan kacau."
  },
  {
    "id": "FSAR4204-02",
    "number": 2,
    "module": "Modul 1: Hakikat dan Tujuan Manajemen Arsip Inaktif",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Statistik sirkulasi pinjam\n(2) Konsolidasi penyimpanan inaktif\n(3) Jadwal pemindahan tahunan rutin\n\nKolom II:\n(a) menghasilkan skala ekonomi, kontrol standar keselamatan, dan tata kelola penyusutan yang seragam\n(b) menjaga beban kerja Records Center terprediksi dan menghindari krisis ruang di meja unit pengolah\n(c) menjadi dasar empiris mengevaluasi ketepatan batas aktif-inaktif dalam JRA dan prioritas alih media\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(c), (2)–(a), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(b), (2)–(c), dan (3)–(a)"
    },
    "correctAnswer": "C",
    "explanation": "Pasangan yang tepat: (1) Statistik sirkulasi pinjam dengan (c) menjadi dasar empiris mengevaluasi ketepatan batas aktif-inaktif dalam JRA dan prioritas alih media; (2) Konsolidasi penyimpanan inaktif dengan (a) menghasilkan skala ekonomi, kontrol standar keselamatan, dan tata kelola penyusutan yang seragam; dan (3) Jadwal pemindahan tahunan rutin dengan (b) menjaga beban kerja Records Center terprediksi dan menghindari krisis ruang di meja unit pengolah."
  },
  {
    "id": "FSAR4204-03",
    "number": 3,
    "module": "Modul 1: Hakikat dan Tujuan Manajemen Arsip Inaktif",
    "prompt": "Berdasarkan PP No. 28 Tahun 2012, unit kerja di dalam instansi pencipta arsip yang secara fungsional bertanggung jawab mengelola arsip inaktif seluruh satuan kerja adalah ...",
    "options": {
      "A": "Unit Keamanan Pintu Gerbang",
      "B": "Lembaga Kearsipan Provinsi lain",
      "C": "Tim Penerbitan Majalah Dinding",
      "D": "Unit Pengolah Kepegawaian saja untuk berbagai bidang",
      "E": "Unit Kearsipan"
    },
    "correctAnswer": "E",
    "explanation": "Unit Pengolah mengelola arsip aktif, Unit Kearsipan mengelola arsip inaktif instansi, sedangkan Lembaga Kearsipan (ANRI/LKD) mengelola arsip statis."
  },
  {
    "id": "FSAR4204-04",
    "number": 4,
    "module": "Modul 2: Perencanaan dan Standar Pusat Arsip (Records Center)",
    "prompt": "Pemilihan lokasi dan tata ruang gedung Records Center yang ideal harus menghindari risiko berikut, KECUALI ...",
    "options": {
      "A": "daerah rawan banjir, tepi sungai meluap, atau ruang bawah tanah tanpa pompa drainase aman, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "kedekatan ekstrem dengan gudang bahan kimia mudah terbakar atau pabrik berpolusi tinggi, berdasarkan pola penataan fisik penyimpanan konvensional",
      "C": "struktur bangunan kuat menopang beban berat rak padat berkeamanan akses terkendali dan mudah dijangkau layanan peminjaman instansi",
      "D": "kelembapan ekstrem dan kebocoran pipa air tepat di atas rak penyimpanan boks, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "Area gudang transito dengan fluktuasi suhu tanpa alat pengatur kelembapan, sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "C",
    "explanation": "Records Center memerlukan daya dukung lantai tinggi (heavy floor load untuk mobile racking/rak tinggi), aman bencana, bebas rayap/lembap, namun tetap aksesibel untuk layanan pinjam internal."
  },
  {
    "id": "FSAR4204-05",
    "number": 5,
    "module": "Modul 2: Perencanaan dan Standar Pusat Arsip (Records Center)",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Jadwal pemindahan tahunan rutin\n(2) Staging area pemusnahan\n(3) QC menyeluruh\n\nKolom II:\n(a) memastikan salinan hasil alih media sahih secara visual dan akurat secara penautan indeks sehingga dapat diandalkan dalam layanan rujukan\n(b) menjaga beban kerja Records Center terprediksi dan menghindari krisis ruang di meja unit pengolah\n(c) menjaga ketertiban verifikasi akhir sebelum penghancuran fisik dan mencegah pencampuran dengan berkas aktif retensi di rak utama\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(b), (2)–(c), dan (3)–(a)",
      "C": "(1)–(a), (2)–(c), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "B",
    "explanation": "Pasangan yang tepat: (1) Jadwal pemindahan tahunan rutin dengan (b) menjaga beban kerja Records Center terprediksi dan menghindari krisis ruang di meja unit pengolah; (2) Staging area pemusnahan dengan (c) menjaga ketertiban verifikasi akhir sebelum penghancuran fisik dan mencegah pencampuran dengan berkas aktif retensi di rak utama; dan (3) QC menyeluruh dengan (a) memastikan salinan hasil alih media sahih secara visual dan akurat secara penautan indeks sehingga dapat diandalkan dalam layanan rujukan."
  },
  {
    "id": "FSAR4204-06",
    "number": 6,
    "module": "Modul 1: Hakikat dan Tujuan Manajemen Arsip Inaktif",
    "prompt": "\"Pemindahan arsip berfrekuensi penggunaan rendah dari kantor kerja utama yang mahal menuju pusat arsip (records center) berkapasitas rak padat tidak sekadar menghemat biaya ruang dan peralatan, tetapi memusatkan pengendalian temu balik sekaligus eksekusi jadwal retensi secara profesional.\" Prinsip manajemen rekod klasik dalam buku Records Management Handbook tersebut ditulis oleh ...",
    "options": {
      "A": "Peter Senge, Michael Porter, dan Philip Kotler",
      "B": "Harold Lasswell, Wilbur Schramm, dan Denis McQuail",
      "C": "Jerome Bruner, Lev Vygotsky, dan Jean Piaget",
      "D": "Ira A. Penn, Gail B. Pennix, dan Jim Coulson",
      "E": "Hans Kelsen, Gustav Radbruch, dan John Austin"
    },
    "correctAnswer": "D",
    "explanation": "Ira A. Penn, Gail B. Pennix, dan Jim Coulson menulis Records Management Handbook yang menjelaskan nilai strategis ekonomi dan pengendalian arsip semi-aktif/inaktif melalui pusat arsip (records center)."
  },
  {
    "id": "FSAR4204-07",
    "number": 7,
    "module": "Modul 3: Pemindahan dan Penerimaan Arsip Inaktif",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) QC menyeluruh\n(2) Kepadatan pengisian boks ideal (~80–90% ruang boks)\n(3) Statistik sirkulasi pinjam\n\nKolom II:\n(a) menjadi dasar empiris mengevaluasi ketepatan batas aktif-inaktif dalam JRA dan prioritas alih media\n(b) memastikan salinan hasil alih media sahih secara visual dan akurat secara penautan indeks sehingga dapat diandalkan dalam layanan rujukan\n(c) menjaga struktur kertas tegak rapi serta melindungi dokumen saat diambil maupun disisipkan kembali\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(b), (2)–(a), dan (3)–(c)",
      "D": "(1)–(c), (2)–(a), dan (3)–(b)",
      "E": "(1)–(b), (2)–(c), dan (3)–(a)"
    },
    "correctAnswer": "E",
    "explanation": "Pasangan yang tepat: (1) QC menyeluruh dengan (b) memastikan salinan hasil alih media sahih secara visual dan akurat secara penautan indeks sehingga dapat diandalkan dalam layanan rujukan; (2) Kepadatan pengisian boks ideal (~80–90% ruang boks) dengan (c) menjaga struktur kertas tegak rapi serta melindungi dokumen saat diambil maupun disisipkan kembali; dan (3) Statistik sirkulasi pinjam dengan (a) menjadi dasar empiris mengevaluasi ketepatan batas aktif-inaktif dalam JRA dan prioritas alih media."
  },
  {
    "id": "FSAR4204-08",
    "number": 8,
    "module": "Modul 4: Penataan, Pengemasan, dan Penentuan Lokasi Simpan",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Manajemen Arsip InAktif:\n(1) Penggantian pengikat merusak (karet, klip besi biasa) dengan folder bebas asam atau klip plastik inert/kertas pelapis melindungi kondisi fisik arsip.\n(2) Pemindahan ke Records Center membebaskan ruang kerja mahal serta memusatkan pengendalian penyimpanan berdensitas tinggi dan jadwal penyusutan.\n(3) Alasan ekonomis dan manajerial utama mengapa arsip inaktif perlu dipindahkan dari Unit Pengolah (Central File) ke Pusat Arsip (Records Center) adalah agar arsiparis di Records Center memiliki kesibukan mengangkat boks setiap hari.\n(4) Berdasarkan PP No. 28 Tahun 2012, unit kerja di dalam instansi pencipta arsip yang secara fungsional bertanggung jawab mengelola arsip inaktif seluruh satuan kerja adalah Unit Pengolah Kepegawaian saja untuk berbagai bidang.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "A",
    "explanation": "Pernyataan yang benar yaitu (1) material inert menahan reaksi kimia karat dan getas akibat karet teroksidasi agar dokumen tetap bersih utuh sampai akhir masa retensi; (2) unit pengolah kembali leluasa bekerja dengan berkas aktif, sementara berkas jarang pakai dikelola dengan biaya per meter persegi yang lebih ekonomis. Sebaliknya, yang keliru adalah (3) pemindahan ke Records Center bertujuan membebaskan ruang perkantoran utama yang berbiaya mahal dari tumpukan berkas berfrekuensi pakai rendah, memusatkan penyimpanan berdensitas tinggi yang aman, serta menyeragamkan kontrol penyusutan; (4) pengelola arsip inaktif lintas seluruh unit kerja pada instansi pencipta berdasarkan PP No. 28 Tahun 2012 adalah Unit Kearsipan (Pusat Arsip / Records Center), bukan unit kepegawaian."
  },
  {
    "id": "FSAR4204-09",
    "number": 9,
    "module": "Modul 4: Penataan, Pengemasan, dan Penentuan Lokasi Simpan",
    "prompt": "Mengapa sistem penataan lokasi boks di Records Center modern lebih efisien memakai \"Random Space Allocation / Sistem Nomor Lokasi Tetap\" (mengisi slot rak kosong mana pun lalu mencatat koordinat Gedung–Ruang–Rak–Boks di basis data) dibanding mengosongkan ruang cadangan besar untuk tiap unit?",
    "options": {
      "A": "Karena menyisakan ruang kosong untuk ekspansi tiap unit memboroskan 30–40% kapasitas rak, sedangkan lokasi terindeks komputer memungkinkan pemanfaatan rak 100% padat namun tetap temu balik seketika",
      "B": "Karena sistem acak berarti daftar berkas boleh dibuang seluruhnya, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "Karena pegawai unit pengolah dilarang mengetahui nama unit kerjanya sendiri, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "D": "Karena boks inaktif harus dipindahkan posisi raknya setiap hari Jumat, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana, sekaligus dilaksanakan berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "E": "Karena berbagai rak di Records Center hanya memiliki satu tingkat saja, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "A",
    "explanation": "Space-efficient location numbering (misalnya R02-L03-B14) memaksimalkan kepadatan ruang Records Center sementara Daftar/Basis Data Arsip Inaktif mengendalikan pencarian intelektual."
  },
  {
    "id": "FSAR4204-10",
    "number": 10,
    "module": "Modul 4: Penataan, Pengemasan, dan Penentuan Lokasi Simpan",
    "prompt": "Untuk melindungi keamanan arsip rahasia di dalam Records Center dari penglihatan orang luar atau staf kebersihan yang melintas, label pada punggung boks arsip inaktif sebaiknya tidak menulis judul isi secara vulgar, melainkan cukup menampilkan ...",
    "options": {
      "A": "ringkasan berbagai isi rahasia dengan huruf berukuran sangat besar, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "foto pimpinan penandatangan surat di sisi depan boks, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "kata sandi pembuka file elektronik instansi, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "D": "stiker bertuliskan \"Dokumen Sangat Berharga — Ambil Jika Perlu\"",
      "E": "kode identitas terkendali yang rincian isinya hanya tersimpan aman dalam Daftar Arsip Inaktif terbatas petugas berwenang"
    },
    "correctAnswer": "E",
    "explanation": "Blind-boxing (pelabelan kode terstruktur tanpa memajang detail sensitif di punggung boks) mencegah kebocoran informasi visual di lorong rak penyimpanan."
  },
  {
    "id": "FSAR4204-11",
    "number": 11,
    "module": "Modul 5: Penggunaan Peralatan Penyimpanan Padat dan Pemeliharaan Lingkungan",
    "prompt": "Keunggulan utama penggunaan rak dorong mekanis/mobile shelving (roll o’pack) di ruang penyimpanan Records Center berkapasitas terbatas adalah ...",
    "options": {
      "A": "menghapus kebutuhan lorong antar-rak secara permanen kecuali satu lorong kerja aktif yang dibuka saat dibutuhkan sehingga kapasitas simpan bertambah hingga hampir dua kali lipat pada luas lantai sama",
      "B": "harganya umumnya lebih murah daripada rak kayu bekas, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "C": "otomatis memusnahkan berkas kedaluwarsa saat rak didorong menutup, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "membuat boks kertas tidak perlu diberi label nomor sama sekali, tanpa mengaitkan isi berkas dengan konteks transaksi pencipta arsip yang bersangkutan",
      "E": "tidak membutuhkan perhitungan kekuatan daya tahan lantai beton bangunan, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "A",
    "explanation": "Mobile shelving memaksimalkan efisiensi luas lantai hingga ~80–100% dibanding rak statis biasa, dengan syarat struktur pelat lantai bangunan telah dihitung kuat menahan beban terkonsentrasi."
  },
  {
    "id": "FSAR4204-12",
    "number": 12,
    "module": "Modul 5: Penggunaan Peralatan Penyimpanan Padat dan Pemeliharaan Lingkungan",
    "prompt": "Rentang suhu dan kelembapan relatif (RH) ideal di ruang simpan Records Center beriklim tropis seperti Indonesia untuk menghambat pertumbuhan jamur tanpa pemborosan energi ekstrem bagi arsip kertas inaktif adalah ...",
    "options": {
      "A": "mematikan pendingin ruangan seluruhnya selama akhir pekan di daerah berkelembapan 90%",
      "B": "suhu 35°C dan kelembapan 85% seperti udara luar saat hujan deras",
      "C": "suhu 0°C membeku agar berbagai kertas mengeras menjadi es",
      "D": "kelembapan 10% sangat kering hingga kertas patah seperti kerupuk",
      "E": "suhu sekitar 20–24°C dengan kelembapan relatif stabil antara 45%–55%"
    },
    "correctAnswer": "E",
    "explanation": "Kelembapan di atas 65% memicu sporulasi jamur cepat, sedangkan fluktuasi ekstrem harian mempercepat pelapukan serat; suhu ~22°C dan RH ~50% adalah standar stabil."
  },
  {
    "id": "FSAR4204-13",
    "number": 13,
    "module": "Modul 6: Layanan Peminjaman dan Temu Balik Arsip Inaktif",
    "prompt": "Berapakah standar kinerja waktu temu balik (retrieval time) yang baik ketika unit pengolah meminta kembali berkas arsip inaktif dari Records Center internal instansi?",
    "options": {
      "A": "Minimal tiga bulan setelah surat permohonan diserahkan",
      "B": "Sesuai SLA layanan Records Center",
      "C": "Baru diberikan setelah tahun anggaran berikutnya selesai",
      "D": "Unit pengolah diminta datang membongkar sendiri seribu boks tanpa bantuan daftar",
      "E": "Tidak perlu dilayani karena arsip inaktif sudah keluar dari meja unit kerja"
    },
    "correctAnswer": "B",
    "explanation": "Kecepatan temu balik berbasis Daftar Arsip Inaktif yang akurat membangun kepercayaan unit pengolah sehingga mereka mau rutin memindahkan berkasnya."
  },
  {
    "id": "FSAR4204-14",
    "number": 14,
    "module": "Modul 6: Layanan Peminjaman dan Temu Balik Arsip Inaktif",
    "prompt": "Ketika sebuah berkas dari Boks 42 dipinjam oleh Bagian Hukum selama 7 hari kerja, bagaimana cara petugas Records Center memastikan tidak terjadi salah selip saat berkas dikembalikan?",
    "options": {
      "A": "Membiarkan boks tertutup tanpa catatan posisi folder, guna mempermudah penghitungan jumlah fisik boks dan map di ruang penyimpanan aktif",
      "B": "Mengeluarkan berbagai isi Boks 42 ke lantai agar terlihat ada yang sedang dipinjam, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "C": "Menulis nama peminjam memakai spidol permanen di sampul surat lain di boks tersebut, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "D": "Menyisipkan kartu tanda keluar mencolok bertuliskan nomor berkas, peminjam, dan tanggal pinjam tepat di posisi berkas tersebut dicabut dalam Boks 42",
      "E": "Memindahkan isi Boks 42 ke boks nomor lain setiap kali ada satu berkas dipinjam, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja"
    },
    "correctAnswer": "D",
    "explanation": "Out-guide menandai posisi akurat di dalam boks untuk reshelving cepat sekaligus menjadi sinyal visual berkas sedang beredar di luar depot."
  },
  {
    "id": "FSAR4204-15",
    "number": 15,
    "module": "Modul 7: Pengelolaan Arsip Inaktif Elektronik dan Hybrid",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Manajemen Arsip InAktif:\n(1) Pemisahan ruang karantina/olahan dari ruang simpan steril serta pembatasan akses depot menjaga kebersihan, bebas hama, dan keamanan arsip inaktif.\n(2) Zonasi fungsional dasar yang wajib ada pada tata ruang Records Center berstandar baik meliputi empat area terpisah namun terhubung mulus, yaitu area parkir tamu, ruang pameran lukisan, toko suvenir, dan kafe terbuka.\n(3) Standar ISO 19005 (PDF/A) dirancang khusus sebagai format pelestarian mandiri (self-contained) jangka panjang bagi dokumen tekstual digital.\n(4) Sebelum boks arsip inaktif diterima masuk ke dalam rak penyimpanan utama Records Center, hal pertama yang diperiksa petugas penerima pada Berita Acara & Daftar Arsip Dipindahkan adalah apakah boks dibungkus plastik hitam kedap udara.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang benar yaitu (1) setiap boks kiriman baru diperiksa dan dibersihkan di ruang karantina sebelum diizinkan masuk agar rayap atau spora jamur tidak menular ke rak utama; (3) dengan melarang ketergantungan tautan eksternal maupun enkripsi berisiko kedaluwarsa, PDF/A memastikan keterbacaan abadi. Sebaliknya, yang keliru adalah (2) empat zonasi fungsional standar gedung Records Center meliputi area penerimaan dan karantina/fumigasi berkas, area kerja pengolahan dan layanan rujukan, ruang simpan utama berakses terbatas (depot inaktif), serta area transit pemusnahan (staging area); (4) plastik kedap udara justru menjebak kelembapan pemicu jamur; pemeriksaan pertama adalah mencocokkan identitas seri berkas, kesesuaian label boks dan isi fisik terhadap Daftar Arsip Dipindahkan, serta kebersihan fisik dari hama/klip berkarat."
  },
  {
    "id": "FSAR4204-16",
    "number": 16,
    "module": "Modul 7: Pengelolaan Arsip Inaktif Elektronik dan Hybrid",
    "prompt": "Apa risiko utama apabila sebuah perusahaan menyerahkan pengelolaan penyimpanan boks arsip inaktifnya ke vendor komersial pihak ketiga (Commercial Records Center) tanpa menyusun Daftar Arsip Inaktif yang rinci terlebih dahulu?",
    "options": {
      "A": "Perusahaan terjebak membayar biaya sewa gudang berulang untuk boks yang isinya tak diketahui, kesulitan menarik berkas mendadak saat audit",
      "B": "Vendor akan mengembalikan berbagai uang sewa lima tahun di akhir tahun pertama, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "Berbagai boks otomatis berubah menjadi arsip statis milik pemerintah, berdasarkan pola penataan fisik penyimpanan konvensional",
      "D": "Vendor akan mengetikkan ulang berbagai berkas perusahaan secara gratis, dengan memprioritaskan temu balik dokumen secara manual",
      "E": "Biaya penyimpanan boks di gudang vendor turun menjadi nol rupiah, untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "A",
    "explanation": "Penyimpanan pihak ketiga tanpa inventarisasi rinci di awal berujung pada biaya sewa permanen tanpa henti dan risiko kepatuhan hukum."
  },
  {
    "id": "FSAR4204-17",
    "number": 17,
    "module": "Modul 8: Pemantauan Retensi, Audit Internal, dan Penyusutan dari Records Center",
    "prompt": "Di Records Center yang terkelola profesional, cara paling praktis memantau kapan boks-boks arsip inaktif mencapai tanggal jatuh tempo pemusnahan atau penyerahan statis setiap tahunnya adalah melalui ...",
    "options": {
      "A": "menunggu gudang penuh sampai pintu tidak bisa ditutup baru mengecek tanggal surat, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "B": "membuka dan membaca ulang satu per satu berbagai sepuluh ribu boks setiap bulan Januari, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "sistem pengingat/filter \"Tanggal Tindakan Penyusutan\" dalam basis data Daftar Arsip Inaktif yang ditarik rutin setiap awal tahun/semester sebagai dasar daftar usul musnah atau usul serah",
      "D": "menghapus berkas berdasarkan huruf abjad nama kepala dinas saat surat dibuat, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "E": "membakar otomatis rak paling belakang tiap lima tahun tanpa melihat isi, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja"
    },
    "correctAnswer": "C",
    "explanation": "Tickler jadwal retensi berbasis kolom Action Date di basis data Records Center memastikan penyusutan berjalan rutin, terukur, dan teraudit tiap tahun."
  },
  {
    "id": "FSAR4204-18",
    "number": 18,
    "module": "Modul 8: Pemantauan Retensi, Audit Internal, dan Penyusutan dari Records Center",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Manajemen Arsip InAktif:\n(1) KPI Records Center menggabungkan efisiensi ruang/biaya per meter linier, kecepatan layanan akses, dan ketepatan eksekusi jadwal penyusutan.\n(2) Audit fisik berkala (Stock Opname / Shelf Audit) di Records Center terhadap sebagian sampel atau seluruh rak bertujuan untuk menghitung jumlah unit komputer yang terhubung ke jaringan lokal.\n(3) Konsolidasi penyimpanan inaktif menghasilkan skala ekonomi, kontrol standar keselamatan, dan tata kelola penyusutan yang seragam.\n(4) Langsung menerima tanpa daftar dan melarang unit kerja meminjamnya lagi selama setahun.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(2) dan (4)",
      "B": "(1) dan (2)",
      "C": "(1) dan (3)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "A",
    "explanation": "Pernyataan yang keliru adalah (2) shelf audit bertujuan menguji konsistensi 1:1 antara catatan lokasi pada daftar inventaris dengan posisi fisik nyata boks di rak guna mendeteksi berkas salah taruh (misfile) atau berkas pinjaman belum kembali; (4) records Center yang profesional menolak menerima arsip kacau tanpa daftar pertelaan atau membimbing unit pengolah memberkaskan/menyusun daftar bersama terlebih dahulu—dan selalu melayani peminjaman resmi kapan pun unit pencipta membutuhkannya. Sebaliknya, pernyataan yang tepat yaitu (1) keseimbangan metrik biaya, layanan, dan kepatuhan retensi membuktikan nilai strategis unit kearsipan bagi pimpinan organisasi; (3) mengelola ratusan boks dalam satu fasilitas berstandar jauh lebih hemat dan terjaga keamanannya daripada menumpuknya di sudut lorong tiap unit kerja."
  },
  {
    "id": "FSAR4204-19",
    "number": 19,
    "module": "Modul 9: Pengelolaan Risiko dan Keselamatan Records Center",
    "prompt": "Pada saat terjadi pemadaman listrik berkepanjangan di kota beriklim lembap yang mematikan pendingin dan dehumidifier Records Center selama seminggu, langkah darurat terbaik petugas kearsipan adalah ...",
    "options": {
      "A": "menutup rapat sebagian besar pintu dan membiarkan udara panas-lembap terperangkap berbulan-bulan tanpa pengecekan, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "menyiram berbagai lorong rak memakai air dingin agar suhu turun cepat, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "C": "memantau higrometer, mengaktifkan generator cadangan/kipas sirkulasi atau menempatkan dehumidifier portabel & penyerap lembap sementara serta menginspeksi dini gejala jamur pada rak terbawah",
      "D": "membuka boks arsip lalu menaruhnya di atas tanah lapang yang terkena embun malam, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "E": "menyemprotkan cairan pembersih kaca ke atas kertas arsip inaktif, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha"
    },
    "correctAnswer": "C",
    "explanation": "Sirkulasi udara dan pengurangan kelembapan cepat mencegah mikroklimat stagnan di atas 70% RH yang memicu wabah jamur dalam 48–72 jam."
  },
  {
    "id": "FSAR4204-20",
    "number": 20,
    "module": "Modul 9: Pengelolaan Risiko dan Keselamatan Records Center",
    "prompt": "Apa tujuan utama penyusunan \"Daftar Riwayat Pemeliharaan dan Pengendalian Iklim Harian\" (Temperature & RH Log) di ruang simpan arsip inaktif?",
    "options": {
      "A": "Memberi bukti terukur stabilitas lingkungan penyimpanan bagi audit kearsipan sekaligus deteksi dini sebelum kerusakan kimiawi kertas atau jamur meluas",
      "B": "Sebagai syarat laporan prakiraan cuaca bagi stasiun televisi lokal, dengan memprioritaskan temu balik dokumen secara manual, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "C": "Untuk menentukan warna cat seragam petugas depot setiap musim hujan, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "Menggantikan kewajiban memiliki pintu tahan api di gedung depot, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "Membuktikan bahwa suhu ruangan umumnya berubah-ubah drastis tiap jam, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "A",
    "explanation": "Data log termohigrometer secara berkala membantu teknisi menyesuaikan HVAC/dehumidifier berdasarkan tren nyata musiman."
  },
  {
    "id": "FSAR4204-21",
    "number": 21,
    "module": "Modul 2: Perencanaan dan Standar Pusat Arsip (Records Center)",
    "prompt": "Mengapa pintu masuk, jalur koridor, dan lift barang pada gedung Records Center wajib dirancang cukup lebar tanpa anak tangga terjal di jalur troli?",
    "options": {
      "A": "Karena berbagai boks arsip wajib berukuran minimal tiga meter kubik, berdasarkan pola penataan fisik penyimpanan konvensional",
      "B": "Agar kendaraan truk besar dapat langsung diparkir di tengah lorong rak penyimpanan, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "Untuk mempermudah pengunjung wisata bersepeda di dalam ruang arsip, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "Agar pemindahan puluhan boks arsip menggunakan troli dorong atau palet berjalan cepat, aman secara ergonomi K3, dan tidak menjatuhkan boks",
      "E": "Supaya pencahayaan matahari langsung menyorot rak kertas sepanjang hari, dengan memprioritaskan temu balik dokumen secara manual"
    },
    "correctAnswer": "D",
    "explanation": "Alur logistik fisik tanpa hambatan tangga (step-free access) mencegah cedera punggung petugas maupun kerusakan fisik boks saat mobilisasi."
  },
  {
    "id": "FSAR4204-22",
    "number": 22,
    "module": "Modul 3: Pemindahan dan Penerimaan Arsip Inaktif",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Manajemen Arsip InAktif:\n(1) Kepadatan pengisian boks ideal (~80–90% ruang boks) menjaga struktur kertas tegak rapi serta melindungi dokumen saat diambil maupun disisipkan kembali.\n(2) Provenance menjaga asal penciptaan historis berkas tetap tercatat akurat sementara kewenangan administrasi mutakhir dialihkan ke unit penerus fungsi.\n(3) Standar jarak bebas lantai dan plafon/sprinkler merupakan kaidah keselamatan kebakaran (NFPA 232) dan mitigasi genangan air di depot arsip.\n(4) Keunggulan utama penggunaan rak dorong mekanis/mobile shelving (roll o’pack) di ruang penyimpanan Records Center berkapasitas terbatas adalah harganya umumnya lebih murah daripada rak kayu bekas.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(2), (3), dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan yang benar yaitu (1) boks terlampau longgar membuat berkas melorot melengkung, sedangkan boks kelewat padat merobek punggung map saat ditarik keluar; (2) dengan mencatat sejarah pencipta aslinya tanpa mencampur berkas antarunit lama dan baru, keutuhan pembuktian organisasi tetap utuh; (3) jarak bebas atas memberi ruang semprotan air pemadam menyebar merata, sementara jarak bawah melindungi berkas dari banjir lantai maupun kelembapan naik. Sebaliknya, yang keliru adalah (4) mobile shelving memerlukan investasi awal lebih tinggi daripada rak statis, namun keunggulannya adalah menyingkirkan banyak lorong koridor permanen sehingga menaikkan kapasitas daya tampung boks hingga 60–100% pada luas ruangan yang sama."
  },
  {
    "id": "FSAR4204-23",
    "number": 23,
    "module": "Modul 4: Penataan, Pengemasan, dan Penentuan Lokasi Simpan",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Manajemen Arsip InAktif:\n(1) Arsip inaktif dilarang dimasukkan ke dalam boks dalam kondisi masih terikat karet gelang ketat atau terjepit binder klip besi besar di bagian punggungnya karena peraturan mewajibkan setiap lembar surat dilipat menjadi pesawat kertas.\n(2) Statistik sirkulasi pinjam menjadi dasar empiris mengevaluasi ketepatan batas aktif-inaktif dalam JRA dan prioritas alih media.\n(3) QC menyeluruh memastikan salinan hasil alih media sahih secara visual dan akurat secara penautan indeks sehingga dapat diandalkan dalam layanan rujukan.\n(4) Staging area pemusnahan menjaga ketertiban verifikasi akhir sebelum penghancuran fisik dan mencegah pencampuran dengan berkas aktif retensi di rak utama.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(2), (3), dan (4)",
      "C": "(1) dan (3)",
      "D": "(2) dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang benar yaitu (2) jika suatu seri inaktif ternyata masih dipinjam tiap minggu, masa aktifnya di JRA perlu ditinjau atau berkasnya diprioritaskan untuk alih media akses digital; (3) halaman buram, terpotong, atau metadata salah taut akan membuat dokumen elektronik hasil pindai gagal berfungsi sebagai pengganti praktis di layanan rujukan; (4) menyatukan sementara boks bertanda SK Musnah memudahkan tim penilai memverifikasi daftar sebelum diserahkan kepada pelaksana penghancuran. Sebaliknya, yang keliru adalah (1) melipat kertas merusak serat dokumen; pelarangan karet gelang dan klip besi biasa bertujuan mencegah karet mengeras lengket merusak teks surat serta mencegah karat besi menodai dan melubangi kertas selama bertahun-tahun simpan."
  },
  {
    "id": "FSAR4204-24",
    "number": 24,
    "module": "Modul 5: Penggunaan Peralatan Penyimpanan Padat dan Pemeliharaan Lingkungan",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Manajemen Arsip InAktif:\n(1) Audit fisik berkala (Stock Opname / Shelf Audit) di Records Center terhadap sebagian sampel atau seluruh rak bertujuan untuk menghitung jumlah unit komputer yang terhubung ke jaringan lokal.\n(2) Pintu masuk, jalur koridor, dan lift barang pada gedung Records Center wajib dirancang cukup lebar tanpa anak tangga terjal di jalur troli karena berbagai boks arsip wajib berukuran minimal tiga meter kubik.\n(3) Ketiadaan Daftar Arsip Inaktif adalah akar masalah kelambatan layanan; inventarisasi dan perbaikan SOP serah internal menjadi solusi struktural.\n(4) Tiered storage memindahkan arsip elektronik inaktif ke media berbiaya rendah (cold storage) dengan proteksi read-only dan penjadwalan retensi otomatis.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(2) dan (4)",
      "C": "(1), (2), dan (3)",
      "D": "(2), (3), dan (4)",
      "E": "(1) dan (2)"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan yang keliru adalah (1) shelf audit bertujuan menguji konsistensi 1:1 antara catatan lokasi pada daftar inventaris dengan posisi fisik nyata boks di rak guna mendeteksi berkas salah taruh (misfile) atau berkas pinjaman belum kembali; (2) jalur tanpa undakan terjal memudahkan manuver troli bermuatan banyak boks standar secara aman dan ergonomis tanpa membahayakan keselamatan kerja petugas serta mencegah boks jatuh berserakan. Sebaliknya, pernyataan yang tepat yaitu (3) tanpa daftar pertelaan per berkas/boks yang jelas, petugas kehilangan peta untuk menemukan satu surat di tengah ribuan boks; (4) mengarsipkan file jarang diakses ke media simpan dingin menghemat biaya server produksi berkecepatan tinggi sekaligus menjaga kepatuhan JRA."
  },
  {
    "id": "FSAR4204-25",
    "number": 25,
    "module": "Modul 6: Layanan Peminjaman dan Temu Balik Arsip Inaktif",
    "prompt": "Apabila pegawai dari Bidang A datang meminjam arsip inaktif milik Bidang B yang mengandung data rahasia evaluasi pegawai Bidang B, tindakan tepat petugas Records Center adalah ...",
    "options": {
      "A": "meminta pegawai Bidang A mengambil sendiri tanpa dicatat di formulir pinjam, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "langsung menyerahkan berkas karena sesama pegawai satu gedung pasti boleh melihat apa saja, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "memfotokopikan berbagai isinya diam-diam lalu diberikan di luar jam kantor, berdasarkan pola penataan fisik penyimpanan konvensional",
      "D": "mengunggah berkas tersebut ke grup obrolan sebagian besar pegawai, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "menolak secara sopan dan mensyaratkan persetujuan tertulis dari pimpinan Bidang B sebelum akses diberikan"
    },
    "correctAnswer": "E",
    "explanation": "Hak kepemilikan administratif dan klasifikasi keamanan SKKAAD tetap berlaku di Records Center; lintas unit wajib terotorisasi."
  },
  {
    "id": "FSAR4204-26",
    "number": 26,
    "module": "Modul 7: Pengelolaan Arsip Inaktif Elektronik dan Hybrid",
    "prompt": "Untuk mendigitalisasi arsip inaktif keuangan tahun 2022–2024 yang berjumlah sangat banyak namun masih menunggu 5 tahun sebelum masa retensi musnahnya tiba, alasan paling tepat melakukannya adalah ...",
    "options": {
      "A": "wajib memindai berbagai 100% kertas satu minggu sebelum kertas itu dimusnahkan sah menurut JRA",
      "B": "hanya jika frekuensi peminjaman/rujukannya tinggi lintas cabang atau diperlukan proteksi cadangan risiko bencana",
      "C": "karena file PDF hasil pindaian otomatis membuat kertas fisiknya tidak perlu masuk daftar JRA",
      "D": "karena biaya pemindaian massal berbagai arsip sementara umumnya nol rupiah",
      "E": "supaya pegawai memiliki alasan menghapus berita acara pemindahan"
    },
    "correctAnswer": "B",
    "explanation": "Analisis biaya-manfaat (cost-benefit appraisal) membimbing alih media selektif pada seri arsip inaktif berfrekuensi akses tinggi atau berisiko vital, bukan memindai arsip berretensi musnah singkat yang jarang diakses."
  },
  {
    "id": "FSAR4204-27",
    "number": 27,
    "module": "Modul 8: Pemantauan Retensi, Audit Internal, dan Penyusutan dari Records Center",
    "prompt": "Perhitungan \"Occupancy Rate\" (tingkat keterisian ruang rak) di Records Center penting dipantau pengelola Unit Kearsipan karena apabila keterisian melebihi 85% tanpa program penyusutan rutin, konsekuensinya adalah ...",
    "options": {
      "A": "angka kerusakan kertas akibat debu menjadi nol persen, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "B": "kapasitas ruang otomatis membesar sendiri mengikuti jumlah boks baru, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "biaya pendinginan ruangan turun hingga nol, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "D": "berbagai berkas paling tua otomatis berpindah sendiri ke kantor ANRI, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "muncul penumpukan boks di lorong lantai yang melanggar keselamatan K3/kebakaran, memperburuk sirkulasi udara, serta memperlambat pencarian berkas"
    },
    "correctAnswer": "E",
    "explanation": "Ambang kapasitas aman 80–85% menuntut keseimbangan antara laju masuk pemindahan inaktif tahunan (accession rate) dengan laju keluar penyusutan (disposition rate)."
  },
  {
    "id": "FSAR4204-28",
    "number": 28,
    "module": "Modul 9: Pengelolaan Risiko dan Keselamatan Records Center",
    "prompt": "Cermati dua pernyataan berikut pada materi Manajemen Arsip InAktif:\nPernyataan: Penggantian pengikat merusak (karet, klip besi biasa) dengan folder bebas asam atau klip plastik inert/kertas pelapis melindungi kondisi fisik arsip.\nAlasan: Pemindahan ke Records Center membebaskan ruang kerja mahal serta memusatkan pengendalian penyimpanan berdensitas tinggi dan jadwal penyusutan.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "C": "Pernyataan benar dan Alasan salah",
      "D": "Pernyataan salah dan Alasan benar",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "B",
    "explanation": "Kedua pernyataan benar dalam pengelolaan arsip inaktif: penggunaan folder bebas asam melindungi kertas dari karat dan karet rusak, sementara pemindahan ke records center membebaskan ruang kerja utama serta memusatkan pengendalian penyimpanan. Namun keduanya membahas konservasi fisik map dan manajemen ruang gedung secara terpisah tanpa hubungan sebab-akibat langsung."
  },
  {
    "id": "FSAR4204-29",
    "number": 29,
    "module": "Modul 1: Hakikat dan Tujuan Manajemen Arsip Inaktif",
    "prompt": "Cermati dua pernyataan berikut pada materi Manajemen Arsip InAktif:\nPernyataan: Arsip inaktif dilarang dimasukkan ke dalam boks dalam kondisi masih terikat karet gelang ketat atau terjepit binder klip besi besar di bagian punggungnya karena peraturan mewajibkan setiap lembar surat dilipat menjadi pesawat kertas.\nAlasan: Pemisahan ruang karantina/olahan dari ruang simpan steril serta pembatasan akses depot menjaga kebersihan, bebas hama, dan keamanan arsip inaktif.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "C": "Pernyataan benar dan Alasan salah",
      "D": "Pernyataan salah dan Alasan benar",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan pertama keliru sebab alasan melarang karet gelang dan klip besi bukan kewajiban melipat surat menjadi pesawat kertas, melainkan pencegahan kerusakan kimiawi karet dan karat besi pada dokumen. Sebaliknya, pernyataan alasan tepat menjelaskan fungsi ruang karantina dan zonasi akses depot."
  },
  {
    "id": "FSAR4204-30",
    "number": 30,
    "module": "Modul 4: Penataan, Pengemasan, dan Penentuan Lokasi Simpan",
    "prompt": "Dalam penataan fisik boks arsip di lorong rak Records Center yang terdiri atas beberapa baris rak bertingkat, konvensi pemberian kode lokasi yang rapi dan bebas salah baca harus mencakup minimal ...",
    "options": {
      "A": "nama panggilan kepala gudang yang bertugas minggu itu, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "hanya nama hari saat boks diletakkan petugas, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "C": "kode ruangan/zona – nomor baris rak – nomor bagian/kolom (bay) – nomor tingkat ambalan (shelf) – dan nomor urut posisi boks",
      "D": "jumlah total kata yang ada di dalam boks tersebut, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "E": "nomor telepon pribadi pengantar berkas, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "C",
    "explanation": "Sistem koordinat fisik hierarkis yang logis (misalnya `G2-R04-K02-S03-B01`) memandu petugas menuju boks sasaran dalam hitungan detik."
  },
  {
    "id": "FSAR4204-31",
    "number": 31,
    "module": "Modul 3: Pemindahan dan Penerimaan Arsip Inaktif",
    "prompt": "Jika unit pengolah memindahkan arsip inaktif ke Records Center dalam bentuk map gantung yang berantakan dan belum dimasukkan folder berlabel, beban biaya & waktu paling besar terjadi karena ...",
    "options": {
      "A": "map gantung berbahan karton lebih awet ratusan tahun daripada boks standar, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "B": "Unit Kearsipan terpaksa menata ulang ratusan bundel yang tidak mereka kuasai substansi konteks transaksinya secara langsung sehingga rawan kesalahan identifikasi berkas",
      "C": "petugas Records Center tidak boleh menyentuh kertas yang tidak memakai sampul plastik, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "arsip langsung kehilangan berbagai kekuatan pembuktian hukumnya seketika, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "E": "rak baja tidak dapat menopang berat map gantung tanpa boks, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "B",
    "explanation": "Prinsip tata kelola mewajibkan Unit Pengolah menata, memberkaskan, mengemas rapi, dan mendaftarkan arsipnya sebelum diserahkan ke Unit Kearsipan."
  },
  {
    "id": "FSAR4204-32",
    "number": 32,
    "module": "Modul 6: Layanan Peminjaman dan Temu Balik Arsip Inaktif",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Manajemen Arsip InAktif yang TIDAK TEPAT?",
    "options": {
      "A": "Aktivitas makan, minum, merokok, serta penyimpanan kotak kardus bekas makanan sangat dilarang keras di dalam ruang simpan arsip inaktif karena aroma makanan membuat label nomor boks memudar warnanya.",
      "B": "Staging area pemusnahan menjaga ketertiban verifikasi akhir sebelum penghancuran fisik dan mencegah pencampuran dengan berkas aktif retensi di rak utama.",
      "C": "QC menyeluruh memastikan salinan hasil alih media sahih secara visual dan akurat secara penautan indeks sehingga dapat diandalkan dalam layanan rujukan.",
      "D": "Kepadatan pengisian boks ideal (~80–90% ruang boks) menjaga struktur kertas tegak rapi serta melindungi dokumen saat diambil maupun disisipkan kembali.",
      "E": "Tiered storage memindahkan arsip elektronik inaktif ke media berbiaya rendah (cold storage) dengan proteksi read-only dan penjadwalan retensi otomatis."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena larangan tersebut bertujuan mencegah risiko kebakaran fatal (rokok), tumpahan cairan ke dokumen, serta munculnya hama kecoa, tikus, semut, dan jamur yang tertarik oleh remah dan sisa makanan. Keempat pernyataan lainnya benar karena menyatukan sementara boks bertanda SK Musnah memudahkan tim penilai memverifikasi daftar sebelum diserahkan kepada pelaksana penghancuran, halaman buram, terpotong, atau metadata salah taut akan membuat dokumen elektronik hasil pindai gagal berfungsi sebagai pengganti praktis di layanan rujukan, boks terlampau longgar membuat berkas melorot melengkung, sedangkan boks kelewat padat merobek punggung map saat ditarik keluar, dan mengarsipkan file jarang diakses ke media simpan dingin menghemat biaya server produksi berkecepatan tinggi sekaligus menjaga kepatuhan JRA."
  },
  {
    "id": "FSAR4204-33",
    "number": 33,
    "module": "Modul 2: Perencanaan dan Standar Pusat Arsip (Records Center)",
    "prompt": "Pertimbangan penting terkait sistem kelistrikan dan penerangan di dalam ruang penyimpanan Records Center untuk menekan risiko kebakaran dan pelapukan cahaya adalah ...",
    "options": {
      "A": "memasang kabel sambungan bercabang tanpa pengaman pemutus arus (MCB) di atas boks kertas, berdasarkan pola penataan fisik penyimpanan konvensional",
      "B": "menyalakan lampu halogen berdaya panas tinggi terus-menerus 24 jam penuh di tiap lorong kosong, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "memasang instalasi listrik terstandar dalam pipa pelindung, lampu LED rendah panas/rendah UV dengan sakelar per lorong yang dimatikan saat tidak ada petugas bekerja di lorong tersebut",
      "D": "membuat jendela kaca transparan lebar menghadap matahari barat tepat di samping rak boks terbuka, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "meniadakan lampu sama sekali sehingga petugas menyalakan korek api saat mencari boks, untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "C",
    "explanation": "Lampu LED tanpa emisi UV berlebih, kontrol sakelar per lorong, dan proteksi kelistrikan SNI mencegah sumber panas maupun paparan radiasi fotokimia."
  },
  {
    "id": "FSAR4204-34",
    "number": 34,
    "module": "Modul 7: Pengelolaan Arsip Inaktif Elektronik dan Hybrid",
    "prompt": "\"Di era kerja hibrida, pusat arsip modern tidak lagi hanya mengatur rak baja fisik dan layanan pinjam boks kertas, melainkan mengintegrasikan penyimpanan inaktif fisik, kontrol kepatuhan hukum (legal hold), serta pengawasan penyimpanan dingin (cold storage) elektronik dalam satu kebijakan jadwal retensi terpadu.\" Kajian kontemporer dalam buku Records and Information Management tersebut dikemukakan oleh ...",
    "options": {
      "A": "Patricia C. Franks",
      "B": "Margaret S. Branson",
      "C": "Rachel Carson",
      "D": "Miriam Budiardjo",
      "E": "Aldo Leopold"
    },
    "correctAnswer": "A",
    "explanation": "Patricia C. Franks dalam Records and Information Management menguraikan integrasi pengelolaan rekod inaktif fisik, elektronik, dan hibrida mulai dari fasilitas records center hingga tata kelola informasi perusahaan dan lembaga publik."
  },
  {
    "id": "FSAR4204-35",
    "number": 35,
    "module": "Modul 8: Pemantauan Retensi, Audit Internal, dan Penyusutan dari Records Center",
    "prompt": "Dari pernyataan-pernyataan tentang Manajemen Arsip InAktif berikut ini, manakah yang KELIRU atau tidak sesuai dengan prinsip BMP?",
    "options": {
      "A": "QC menyeluruh memastikan salinan hasil alih media sahih secara visual dan akurat secara penautan indeks sehingga dapat diandalkan dalam layanan rujukan.",
      "B": "Dalam mengevaluasi efisiensi biaya pengelolaan Records Center per tahun, satuan ukur kinerja paling relevan yang dipakai manajer kearsipan adalah luas ruangan kerja kepala gudang dibandingkan luas ruang penyimpanan.",
      "C": "Kepadatan pengisian boks ideal (~80–90% ruang boks) menjaga struktur kertas tegak rapi serta melindungi dokumen saat diambil maupun disisipkan kembali.",
      "D": "Tiered storage memindahkan arsip elektronik inaktif ke media berbiaya rendah (cold storage) dengan proteksi read-only dan penjadwalan retensi otomatis.",
      "E": "Penggantian pengikat merusak (karet, klip besi biasa) dengan folder bebas asam atau klip plastik inert/kertas pelapis melindungi kondisi fisik arsip."
    },
    "correctAnswer": "B",
    "explanation": "Pilihan B keliru karena kPI Records Center mengukur biaya penyimpanan per boks/meter linier dibandingkan biaya sewa ruang perkantoran utama, waktu respons temu balik peminjaman, serta ketepatan jadwal penyusutan. Keempat pernyataan lainnya benar karena halaman buram, terpotong, atau metadata salah taut akan membuat dokumen elektronik hasil pindai gagal berfungsi sebagai pengganti praktis di layanan rujukan, boks terlampau longgar membuat berkas melorot melengkung, sedangkan boks kelewat padat merobek punggung map saat ditarik keluar, mengarsipkan file jarang diakses ke media simpan dingin menghemat biaya server produksi berkecepatan tinggi sekaligus menjaga kepatuhan JRA, dan material inert menahan reaksi kimia karat dan getas akibat karet teroksidasi agar dokumen tetap bersih utuh sampai akhir masa retensi."
  },
  {
    "id": "FSAR4204-36",
    "number": 36,
    "module": "Modul 9: Pengelolaan Risiko dan Keselamatan Records Center",
    "prompt": "Mengapa boks arsip yang menyimpan arsip inaktif bernilai permanen (kelak akan diserahkan sebagai arsip statis) maupun arsip vital wajib ditempatkan lebih tinggi dari tingkat rak paling bawah dekat lantai dan diprioritaskan pengamanannya?",
    "options": {
      "A": "Karena boks permanen umumnya memiliki berat di bawah 100 gram, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "B": "Untuk meminimalkan kerentanan paling awal terhadap genangan air apabila terjadi rembesan/banjir ringan serta mempermudah evakuasi prioritas saat keadaan darurat bencana",
      "C": "Agar petugas paling pendek tidak dapat mengambil boks permanen, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "D": "Supaya berkas sementara bernilai musnah terkena api lebih dulu daripada lantai, dengan memprioritaskan temu balik dokumen secara manual",
      "E": "Karena hukum melarang meletakkan kertas apa pun di ambalan tingkat kedua, untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "B",
    "explanation": "Prioritisasi penempatan rak aman dan pelabelan prioritas penyelamatan (salvage priority) mempercepat mitigasi saat bencana mendadak."
  },
  {
    "id": "FSAR4204-37",
    "number": 37,
    "module": "Modul 5: Penggunaan Peralatan Penyimpanan Padat dan Pemeliharaan Lingkungan",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Manajemen Arsip InAktif, KECUALI ...",
    "options": {
      "A": "Shelf audit menjamin akurasi 1:1 antara inventaris digital/kertas dan realitas fisik boks di rak.",
      "B": "Statistik sirkulasi pinjam menjadi dasar empiris mengevaluasi ketepatan batas aktif-inaktif dalam JRA dan prioritas alih media.",
      "C": "Konsolidasi penyimpanan inaktif menghasilkan skala ekonomi, kontrol standar keselamatan, dan tata kelola penyusutan yang seragam.",
      "D": "Jadwal pemindahan tahunan rutin menjaga beban kerja Records Center terprediksi dan menghindari krisis ruang di meja unit pengolah.",
      "E": "PDF/A tidak dapat dibuka oleh komputer mana pun tanpa kata sandi rahasia ANRI."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena standar ISO 19005 (PDF/A) justru dirancang terbuka agar seluruh jenis huruf, profil warna, dan strukturnya tertanam mandiri di dalam file sehingga tetap dapat dibuka lintas perangkat dan masa depan tanpa kunci khusus. Keempat pernyataan lainnya benar karena pemeriksaan fisik rutin menemukan dini boks yang salah simpan sebelum dibutuhkan mendadak oleh pimpinan atau auditor, jika suatu seri inaktif ternyata masih dipinjam tiap minggu, masa aktifnya di JRA perlu ditinjau atau berkasnya diprioritaskan untuk alih media akses digital, mengelola ratusan boks dalam satu fasilitas berstandar jauh lebih hemat dan terjaga keamanannya daripada menumpuknya di sudut lorong tiap unit kerja, dan siklus tahunan mencegah penumpukan bertahun-tahun yang akhirnya memicu pemindahan panik dalam keadaan kacau."
  },
  {
    "id": "FSAR4204-38",
    "number": 38,
    "module": "Modul 6: Layanan Peminjaman dan Temu Balik Arsip Inaktif",
    "prompt": "Apabila seorang peminjam mengembalikan berkas inaktif terlambat melampaui batas waktu SOP atau bahkan menyatakan berkas tersebut hilang di ruang kerjanya, prosedur pertanggungjawaban yang wajib ditempuh Unit Kearsipan adalah ...",
    "options": {
      "A": "menutup berbagai layanan Records Center untuk berbagai bidang lain selama enam bulan, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "B": "diam saja lalu menghapus baris berkas tersebut dari Daftar Arsip Inaktif agar seolah jarang ada, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "meminta peminjam mengetik ulang isi surat berdasarkan ingatannya saja lalu diberi tanggal lama, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "melakukan pelacakan terstruktur melalui surat penagihan berjenjang kepada atasan unit peminjam dan membuat Berita Acara Kehilangan Arsip untuk investigasi dan pemulihan bukti sekunder jika ada",
      "E": "mengganti berkas yang hilang dengan surat lain milik pegawai berbeda, melalui verifikasi berkas berkala oleh pelaksana tata usaha sebelum tahap pemindahan"
    },
    "correctAnswer": "D",
    "explanation": "Akuntabilitas pengelolaan melarang manipulasi daftar arsip saat terjadi insiden kehilangan; berita acara insiden dan penelusuran salinan pendukung wajib dibuat."
  },
  {
    "id": "FSAR4204-39",
    "number": 39,
    "module": "Modul 1: Hakikat dan Tujuan Manajemen Arsip Inaktif",
    "prompt": "Dalam manajemen perubahan ketika sebuah organisasi membangun Records Center terpusat yang baru, keluhan umum pegawai unit pengolah adalah \"takut berkas saya hilang atau susah diambil nanti\". Cara terbaik membuktikan keandalan Records Center adalah ...",
    "options": {
      "A": "menunjukkan demo simulasi temu balik kilat berbasis daftar arsip terindeks, memberi jaminan SLA pengantaran cepat/scan digital",
      "B": "memaksa mengangkut berbagai meja kerja pegawai sekaligus masuk ke gudang",
      "C": "menjanjikan tidak akan pernah memusnahkan satu lembar pun kertas sampai seratus tahun, dengan memprioritaskan temu balik dokumen secara manual",
      "D": "mengunci gerbang Records Center agar tidak ada staf unit lain yang boleh bertanya, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "mengambil paksa berbagai berkas saat sebagian besar pegawai sedang libur akhir pekan tanpa berita acara, sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "A",
    "explanation": "Kepercayaan lahir dari layanan bukti nyata: setiap unit mengalami sendiri bahwa berkas yang dititipkan di Records Center justru jauh lebih cepat ditemukan daripada di laci mereka yang penuh sesak."
  },
  {
    "id": "FSAR4204-40",
    "number": 40,
    "module": "Modul 7: Pengelolaan Arsip Inaktif Elektronik dan Hybrid",
    "prompt": "Pada proses pemindahan arsip inaktif elektronik dalam sistem SRIKANDI/EDRMS dari Unit Pengolah ke Unit Kearsipan, perbedaan mekanisme fisiknya dibanding arsip kertas adalah ...",
    "options": {
      "A": "Unit Pengolah tetap berhak menghapus file inaktif kapan saja tanpa persetujuan Unit Kearsipan, mengikuti klasifikasi urusan umum yang disusun secara kronologis per bulan berjalan, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "B": "berbagai arsip elektronik wajib dicetak ulang di kertas baru lalu dikirim ke gudang memakai truk, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan sesuai prosedur pencatatan administrasi berkas harian yang berlaku di unit pengolah",
      "C": "arsip elektronik otomatis berubah status menjadi rahasia militer ketika masuk masa inaktif, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana, sekaligus dilaksanakan berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "D": "file lampiran surat dinas elektronik terhapus otomatis saat dipindahkan ke Unit Kearsipan, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja, sekaligus dilaksanakan guna mempermudah penghitungan jumlah fisik boks dan map di ruang penyimpanan aktif",
      "E": "alih-alih memindahkan kotak karton secara fisik, terjadi peralihan kewenangan hak akses kontrol & otoritas pengelolaan penyusutan di dalam basis data dari akun Pencipta/Unit Pengolah ke Unit Kearsipan Instansi disertai verifikasi daftar arsip inaktif"
    },
    "correctAnswer": "E",
    "explanation": "Pemindahan inaktif elektronik mentransfer kendali otoritas (custody & access governance) ke Unit Kearsipan dalam sistem informasi yang sama dengan jejak log sah."
  },
  {
    "id": "FSAR4204-41",
    "number": 41,
    "module": "Modul 2: Perencanaan dan Standar Pusat Arsip (Records Center)",
    "prompt": "Keberadaan sistem keamanan akses fisik pada pintu ruang simpan Records Center (seperti kartu akses elektronik/kunci terbatas, CCTV pada pintu masuk/keluar, dan buku tamu pengawasan vendor perawatan) bertujuan ...",
    "options": {
      "A": "menggantikan peran berbagai klasifikasi keamanan dokumen (SKKAAD), dengan memprioritaskan temu balik dokumen secara manual",
      "B": "membuat pegawai unit kearsipan sendiri tidak bisa masuk saat jam kerja, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "menjamin hanya personel berwenang yang memasuki area simpan, mendokumentasikan jejak masuk-keluar untuk keperluan audit keamanan",
      "D": "memantau berapa lama karyawan makan di ruang kantin lantai satu, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "menampilkan rekaman dalam ruang depot ke layar lobi umum, untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "C",
    "explanation": "Physical security access control membatasi akses ruang simpan dari pihak non-berwenang dan mendukung investigasi audit keamanan organisasi."
  },
  {
    "id": "FSAR4204-42",
    "number": 42,
    "module": "Modul 4: Penataan, Pengemasan, dan Penentuan Lokasi Simpan",
    "prompt": "Bagaimana perlakuan penataan di Records Center apabila instansi memiliki arsip inaktif dalam bentuk media khusus seperti gulungan cetak biru proyek (engineering drawings) atau rekaman kaset/CD laporan proyek?",
    "options": {
      "A": "Meletakkan kaset dan cakram optik tepat di atas radiator panas atau di bawah beban tumpukan boks kertas berat, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "Melipat paksa gambar proyek berukuran A0 hingga menjadi ukuran A4 agar masuk ke boks surat standar",
      "C": "Membuang sebagian besar kaset dan peta proyek karena ukuran fisiknya tidak seragam",
      "D": "Menyimpannya di wadah dan rak khusus media, tetap terhubung lewat kode referensi dalam Daftar Arsip Inaktif terpadu",
      "E": "Mencampur cakram CD tanpa wadah ke dalam tumpukan kertas surat berklip logam"
    },
    "correctAnswer": "D",
    "explanation": "Physical preservation mensyaratkan wadah sesuai dimensi dan karakter kimia media, sementara intellectual control tetap menyatukannya dalam seri berkas proyek."
  },
  {
    "id": "FSAR4204-43",
    "number": 43,
    "module": "Modul 3: Pemindahan dan Penerimaan Arsip Inaktif",
    "prompt": "Menurut kerangka manajemen rekod sistematis yang dirumuskan oleh Elizabeth Shepherd dan Geoffrey Yeo, alasan paling mendasar mengapa setiap berkas inaktif yang dipindahkan ke pusat arsip (records center) wajib disertai daftar seri dan lokasi rak yang terstruktur adalah ...",
    "options": {
      "A": "mempertahankan keterlacakan konteks asal-usul (provenance) sehingga berkas dapat ditemukan cepat bila dibutuhkan dan tepat waktu disusutkan saat retensinya berakhir",
      "B": "mengizinkan petugas gudang membuka seluruh segel rahasia pribadi pegawai untuk dipublikasikan setiap tahun",
      "C": "menggantikan peran seluruh unit kerja teknis dalam merumuskan kebijakan operasional instansi induk",
      "D": "memastikan setiap berkas kertas segera dibuang ke tempat daur ulang dalam waktu tiga hari sejak diterima",
      "E": "meniadakan kebutuhan klasifikasi masalah dalam pemberkasan dokumen kerja sehari-hari di unit pengolah"
    },
    "correctAnswer": "A",
    "explanation": "Elizabeth Shepherd dan Geoffrey Yeo (Managing Records: A Handbook of Principles and Practice) menegaskan bahwa pemindahan ke records center hanya aman apabila kontrol intelektual daftar seri dan lokasi fisik tetap terpelihara utuh."
  },
  {
    "id": "FSAR4204-44",
    "number": 44,
    "module": "Modul 3: Pemindahan dan Penerimaan Arsip Inaktif",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Manajemen Arsip InAktif, KECUALI ...",
    "options": {
      "A": "Alasan ekonomis dan manajerial utama mengapa arsip inaktif perlu dipindahkan dari Unit Pengolah (Central File) ke Pusat Arsip (Records Center) adalah agar arsiparis di Records Center memiliki kesibukan mengangkat boks setiap hari.",
      "B": "Staging area pemusnahan menjaga ketertiban verifikasi akhir sebelum penghancuran fisik dan mencegah pencampuran dengan berkas aktif retensi di rak utama.",
      "C": "QC menyeluruh memastikan salinan hasil alih media sahih secara visual dan akurat secara penautan indeks sehingga dapat diandalkan dalam layanan rujukan.",
      "D": "Kepadatan pengisian boks ideal (~80–90% ruang boks) menjaga struktur kertas tegak rapi serta melindungi dokumen saat diambil maupun disisipkan kembali.",
      "E": "Tiered storage memindahkan arsip elektronik inaktif ke media berbiaya rendah (cold storage) dengan proteksi read-only dan penjadwalan retensi otomatis."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena pemindahan ke Records Center bertujuan membebaskan ruang perkantoran utama yang berbiaya mahal dari tumpukan berkas berfrekuensi pakai rendah, memusatkan penyimpanan berdensitas tinggi yang aman, serta menyeragamkan kontrol penyusutan. Keempat pernyataan lainnya benar karena menyatukan sementara boks bertanda SK Musnah memudahkan tim penilai memverifikasi daftar sebelum diserahkan kepada pelaksana penghancuran, halaman buram, terpotong, atau metadata salah taut akan membuat dokumen elektronik hasil pindai gagal berfungsi sebagai pengganti praktis di layanan rujukan, boks terlampau longgar membuat berkas melorot melengkung, sedangkan boks kelewat padat merobek punggung map saat ditarik keluar, dan mengarsipkan file jarang diakses ke media simpan dingin menghemat biaya server produksi berkecepatan tinggi sekaligus menjaga kepatuhan JRA."
  },
  {
    "id": "FSAR4204-45",
    "number": 45,
    "module": "Modul 5: Penggunaan Peralatan Penyimpanan Padat dan Pemeliharaan Lingkungan",
    "prompt": "Ketika memesan boks karton penyimpanan arsip inaktif untuk pengadaan unit kearsipan, spesifikasi teknis paling menentukan ketahanan boks bertahan puluhan tahun tanpa ambruk di rak adalah ...",
    "options": {
      "A": "menggunakan boks bekas kemasan sabun cuci yang masih berbau pewangi kuat, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "warna boks dibedakan berdasarkan selera estetik tiap petugas penyimpanan, berdasarkan pola penataan fisik penyimpanan konvensional",
      "C": "kertas karton sangat tipis agar mudah ditekuk tangan tanpa alat, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "ketahanan bahan, lipatan pengunci kokoh tanpa perlu lakban plastik mudah lepas, serta lubang ventilasi/pegangan terukur",
      "E": "ukuran boks sebesar dua meter persegi supaya sebagian besar bidang masuk ke satu boks, sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "D",
    "explanation": "Boks standar kearsipan dirancang kuat menahan tumpukan, berukuran ergonomis untuk diangkat aman (<15 kg saat terisi), dan bebas zat asam perusak kertas."
  },
  {
    "id": "FSAR4204-46",
    "number": 46,
    "module": "Modul 6: Layanan Peminjaman dan Temu Balik Arsip Inaktif",
    "prompt": "Mengapa pada layanan pengembalian berkas fisik yang baru dipinjam dari Records Center, petugas wajib memeriksa urutan lembaran di dalam folder sebelum memasukkannya kembali ke rak?",
    "options": {
      "A": "Agar petugas dapat menghapus tanda tangan pimpinan yang sudah tidak menjabat, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "Untuk menunda waktu pengembalian sehingga peminjam didenda keterlambatan, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "Untuk memastikan tidak ada dokumen hilang, tertinggal di meja peminjam, tercampur dengan berkas unit lain, atau rusak robek selama masa peminjaman",
      "D": "Supaya berbagai kertas dapat dilipat ulang menjadi dua bagian, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "Karena peminjam dilarang mengambil salinan fotokopi meski sudah berizin, berdasarkan pola penataan fisik penyimpanan konvensional"
    },
    "correctAnswer": "C",
    "explanation": "Verifikasi kelengkapan saat check-in menjaga keutuhan arsip (integrity) di seluruh rantai peminjaman internal."
  },
  {
    "id": "FSAR4204-47",
    "number": 47,
    "module": "Modul 9: Pengelolaan Risiko dan Keselamatan Records Center",
    "prompt": "Rencana Kesiapsiagaan dan Tanggap Darurat Bencana di Records Center wajib menyediakan kotak peralatan darurat (Disaster Supply Kit) yang ditempatkan mudah dijangkau berisi perlengkapan berikut, KECUALI ...",
    "options": {
      "A": "lembaran plastik pelindung tahan air, kertas serap/tisu penyerap bebas tinta, senter baterai, masker, sarung tangan karet, dan tali penanda darurat",
      "B": "daftar prioritas evakuasi lokasi arsip vital/permanen serta nomor kontak darurat pemadam, teknisi gedung, dan konservator",
      "C": "tumpukan majalah hiburan, cat minyak dinding, dan lilin menyala terbuka tanpa wadah pelindung",
      "D": "peralatan pembersih debu kering serta kantong zip pengaman berkas basah menuju pembekuan",
      "E": "alat pemadam api ringan (APAR) tipe bersih terawat dan terinspeksi berkala"
    },
    "correctAnswer": "C",
    "explanation": "Lilin menyala terbuka dan cat minyak mudah terbakar jelas membahayakan keselamatan gedung penyimpanan arsip."
  },
  {
    "id": "FSAR4204-48",
    "number": 48,
    "module": "Modul 1: Hakikat dan Tujuan Manajemen Arsip Inaktif",
    "prompt": "Dalam tata kelola kearsipan modern, bagaimana hubungan antara ketertiban pengelolaan arsip aktif di Central File dengan kelancaran manajemen arsip inaktif di Records Center?",
    "options": {
      "A": "Semakin berantakan unit pengolah, semakin mudah pekerjaan di Records Center, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "Tidak ada hubungan sama sekali karena Unit Kearsipan harus umumnya membongkar sebagian besar map unit pengolah, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "C": "Keduanya saling terhubung langsung (hulu-hilir): jika pemberkasan dan pemberian kode klasifikasi di unit pengolah sejak fase aktif sudah tertib, proses pemindahan, temu balik, dan penyusutan di Records Center berlangsung mulus berbiaya rendah",
      "D": "Records Center hanya menerima surat baru yang belum pernah dibaca unit pengolah, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "Central File hanya menyimpan buku perpustakaan, bukan berkas kegiatan unit kerja, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "C",
    "explanation": "Kualitas penciptaan dan pemberkasan aktif (upstream quality) langsung menentukan efisiensi operasional di hilir Records Center."
  },
  {
    "id": "FSAR4204-49",
    "number": 49,
    "module": "Modul 8: Pemantauan Retensi, Audit Internal, dan Penyusutan dari Records Center",
    "prompt": "Menurut tokoh pelopor manajemen rekod terpadu William Benedon mengenai pengendalian siklus hidup berkas semi-aktif dan inaktif di pusat arsip organisasi, keberhasilan program records center harus diukur terutama dari ...",
    "options": {
      "A": "rasio penghematan biaya ruang dan peralatan kantor yang disertai kecepatan akurasi temu balik serta ketaatan eksekusi jadwal penyusutan",
      "B": "banyaknya jumlah boks tidak bertuan yang berhasil ditimbun tanpa daftar isi hingga melampaui kapasitas lantai bangunan",
      "C": "lamanya waktu penahanan seluruh arsip rutin tanpa pernah mengusulkan pemusnahan berkas yang habis retensinya",
      "D": "tingginya penggunaan plastik hitam dan karet gelang pada setiap map kertas yang disimpan di rak penyimpanan",
      "E": "penghapusan seluruh prosedur serah terima internal agar petugas unit kerja bebas meletakkan berkas di lorong koridor"
    },
    "correctAnswer": "A",
    "explanation": "William Benedon menggariskan tolok ukur efisiensi records center berdasarkan penghematan ruang kantor mahal, kecepatan layanan referensi bagi unit asal, dan disiplin eksekusi penyusutan berkala."
  },
  {
    "id": "FSAR4204-50",
    "number": 50,
    "module": "Modul 8: Pemantauan Retensi, Audit Internal, dan Penyusutan dari Records Center",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Manajemen Arsip InAktif, KECUALI ...",
    "options": {
      "A": "Staging area pemusnahan menjaga ketertiban verifikasi akhir sebelum penghancuran fisik dan mencegah pencampuran dengan berkas aktif retensi di rak utama.",
      "B": "QC menyeluruh memastikan salinan hasil alih media sahih secara visual dan akurat secara penautan indeks sehingga dapat diandalkan dalam layanan rujukan.",
      "C": "Kepadatan pengisian boks ideal (~80–90% ruang boks) menjaga struktur kertas tegak rapi serta melindungi dokumen saat diambil maupun disisipkan kembali.",
      "D": "Berdasarkan PP No. 28 Tahun 2012, unit kerja di dalam instansi pencipta arsip yang secara fungsional bertanggung jawab mengelola arsip inaktif seluruh satuan kerja adalah Unit Pengolah Kepegawaian saja untuk berbagai bidang.",
      "E": "Tiered storage memindahkan arsip elektronik inaktif ke media berbiaya rendah (cold storage) dengan proteksi read-only dan penjadwalan retensi otomatis."
    },
    "correctAnswer": "D",
    "explanation": "Pilihan D keliru karena pengelola arsip inaktif lintas seluruh unit kerja pada instansi pencipta berdasarkan PP No. 28 Tahun 2012 adalah Unit Kearsipan (Pusat Arsip / Records Center), bukan unit kepegawaian. Keempat pernyataan lainnya benar karena menyatukan sementara boks bertanda SK Musnah memudahkan tim penilai memverifikasi daftar sebelum diserahkan kepada pelaksana penghancuran, halaman buram, terpotong, atau metadata salah taut akan membuat dokumen elektronik hasil pindai gagal berfungsi sebagai pengganti praktis di layanan rujukan, boks terlampau longgar membuat berkas melorot melengkung, sedangkan boks kelewat padat merobek punggung map saat ditarik keluar, dan mengarsipkan file jarang diakses ke media simpan dingin menghemat biaya server produksi berkecepatan tinggi sekaligus menjaga kepatuhan JRA."
  }
];
