import { Question } from '../../types/exam';

export const FSAR4305_QUESTIONS: Question[] = [
  {
    "id": "FSAR4305-01",
    "number": 1,
    "module": "Modul 1: Konsep Dasar, Fungsi, dan Nilai Guna Rekam Medis",
    "prompt": "Dalam tata kelola pelayanan kesehatan dan kearsipan khusus fasilitas kesehatan, \"Rekam Medis (Medical Record)\" secara tepat didefinisikan sebagai ...",
    "options": {
      "A": "berkas yang berisikan catatan dan dokumen tentang identitas pasien, hasil pemeriksaan, pengobatan, tindakan, dan pelayanan lain yang telah diberikan kepada pasien pada fasilitas pelayanan kesehatan",
      "B": "sekadar kartu anggota klub kebugaran fisik yang tidak mencatat riwayat klinis ataupun diagnosis dokter, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "brosur daftar tarif kamar rawat inap komersial rumah sakit yang dibagikan di ruang tunggu, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "D": "daftar kehadiran piket perawat dan dokter jaga instalasi gawat darurat harian, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "catatan pembelian obat pembersih lantai dan alat tulis kantor oleh bagian umum rumah sakit, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional"
    },
    "correctAnswer": "A",
    "explanation": "Sesuai regulasi Kemenkes (Permenkes No. 24 Tahun 2022 tentang Rekam Medis), rekam medis merekam lengkap identitas pasien, anamnesis, diagnosis, penunjang, terapi, dan tindakan medis sepanjang pelayanan."
  },
  {
    "id": "FSAR4305-02",
    "number": 2,
    "module": "Modul 1: Konsep Dasar, Fungsi, dan Nilai Guna Rekam Medis",
    "prompt": "Akronim klasik \"ALFRED\" dalam ilmu manajemen rekam medis merangkum enam nilai guna strategis utama berkas rekam medis — di mana huruf \"E\" dan \"D\" masing-masing merujuk pada aspek ...",
    "options": {
      "A": "Ekonomi Komersial Bebas dan Dekorasi Ruang Periksa",
      "B": "Education dan Documentation",
      "C": "Entertainment (hiburan pasien) dan Deletion (penghapusan cepat data klinis)",
      "D": "Electronic Hardware dan Data Selling (penjualan data pasien)",
      "E": "Emergency Exit dan Desk Cleaning"
    },
    "correctAnswer": "B",
    "explanation": "ALFRED = Administration, Legal (pembuktian hukum), Financial (penagihan/klaim asuransi/BPJS), Research (penelitian epidemiologi/klinis), Education, dan Documentation."
  },
  {
    "id": "FSAR4305-03",
    "number": 3,
    "module": "Modul 1: Konsep Dasar, Fungsi, dan Nilai Guna Rekam Medis",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Duplicate medical records\n(2) Pengendalian fisik ketat dan pemakaian Tracer\n(3) Upcoding\n\nKolom II:\n(a) kecurangan (fraud) layanan kesehatan yang merugikan dana publik JKN dan merusak validitas data statistik penyakit nasional\n(b) musuh nomor satu keselamatan pasien di manajemen informasi kesehatan\n(c) mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(b), (2)–(c), dan (3)–(a)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "C",
    "explanation": "Pasangan yang tepat: (1) Duplicate medical records dengan (b) musuh nomor satu keselamatan pasien di manajemen informasi kesehatan; (2) Pengendalian fisik ketat dan pemakaian Tracer dengan (c) mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga; dan (3) Upcoding dengan (a) kecurangan (fraud) layanan kesehatan yang merugikan dana publik JKN dan merusak validitas data statistik penyakit nasional."
  },
  {
    "id": "FSAR4305-04",
    "number": 4,
    "module": "Modul 1: Konsep Dasar, Fungsi, dan Nilai Guna Rekam Medis",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Upcoding\n(2) Manipulasi rekam medis (\"spoliation/backdating\")\n(3) Duplicate medical records\n\nKolom II:\n(a) pelanggaran fatal etika kesehatan dan hukum pidana\n(b) musuh nomor satu keselamatan pasien di manajemen informasi kesehatan\n(c) kecurangan (fraud) layanan kesehatan yang merugikan dana publik JKN dan merusak validitas data statistik penyakit nasional\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(b), (2)–(a), dan (3)–(c)",
      "D": "(1)–(c), (2)–(a), dan (3)–(b)",
      "E": "(1)–(b), (2)–(c), dan (3)–(a)"
    },
    "correctAnswer": "D",
    "explanation": "Pasangan yang tepat: (1) Upcoding dengan (c) kecurangan (fraud) layanan kesehatan yang merugikan dana publik JKN dan merusak validitas data statistik penyakit nasional; (2) Manipulasi rekam medis (\"spoliation/backdating\") dengan (a) pelanggaran fatal etika kesehatan dan hukum pidana; dan (3) Duplicate medical records dengan (b) musuh nomor satu keselamatan pasien di manajemen informasi kesehatan."
  },
  {
    "id": "FSAR4305-05",
    "number": 5,
    "module": "Modul 1: Konsep Dasar, Fungsi, dan Nilai Guna Rekam Medis",
    "prompt": "Selain pelayanan klinik pasien, nilai guna \"Research & Public Health Surveillance\" dari kumpulan berkas rekam medis rumah sakit dan puskesmas secara agregat (tanpa membuka identitas individu) berperan vital untuk ...",
    "options": {
      "A": "membantu penjual produk suplemen mempromosikan iklan langsung lewat nomor ponsel pribadi pasien, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "mengurangi kebutuhan laboratorium pemeriksaan kesehatan di puskesmas kecamatan, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "menetapkan tarif parkir kendaraan bermotor di halaman depan instalasi gawat darurat, dengan memprioritaskan temu balik dokumen secara manual",
      "D": "menggantikan peran berbagai jurnal ilmiah kedokteran internasional, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "memetakan tren wabah penyakit menular, mengevaluasi efektivitas terapi klinis, merancang kebijakan imunisasi/pencegahan nasional"
    },
    "correctAnswer": "E",
    "explanation": "Data epidemiologi dari rekam medis terde-identifikasi (dianonimkan) merupakan sumber informasi kesehatan masyarakat paling andal bagi Kementerian Kesehatan dan peneliti medis."
  },
  {
    "id": "FSAR4305-06",
    "number": 6,
    "module": "Modul 2: Sistem Penamaan, Penomoran, dan Identifikasi Pasien",
    "prompt": "Dalam sistem manajemen unit rekam medis modern berbasis satu pasien satu identifikasi (\"Unit Numbering System\"), saat seorang pasien berobat pertama kali di Poliklinik Mata lalu setahun kemudian dirawat inap di Bangsal Bedah pada rumah sakit yang sama, kebijakan penomorannya adalah ...",
    "options": {
      "A": "tetap menggunakan SATU Nomor Rekam Medis unik yang sama seumur hidup di rumah sakit tersebut sehingga seluruh riwayat episode kesehatannya terhimpun utuh berkelanjutan dalam satu berkas/profil terpadu",
      "B": "diberikan nomor rekam medis baru yang berbeda setiap kali berganti poliklinik atau tahun kunjungan, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "menggunakan nomor urut antrean loket pendaftaran harian yang terus berulang dari 001 setiap pagi, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "D": "menggabungkan berbagai rekam medis anggota satu keluarga besar ke dalam satu nomor berkas anak sulung, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "menghapus catatan pemeriksaan mata tahun lalu agar berkas bedah lebih tipis, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "A",
    "explanation": "Unit Numbering System menjamin kesinambungan riwayat alergi, diagnosis terdahulu, dan terapi pasien secara utuh tanpa terpecah-pecah di banyak map terpisah (menghindari kesalahan klinis berbahaya)."
  },
  {
    "id": "FSAR4305-07",
    "number": 7,
    "module": "Modul 2: Sistem Penamaan, Penomoran, dan Identifikasi Pasien",
    "prompt": "Sebaliknya, kelemahan utama yang berisiko membahayakan keselamatan pasien apabila sebuah rumah sakit masih menerapkan \"Serial Numbering System\" (pemberian nomor RM baru setiap kali pasien datang berkunjung) tanpa penggabungan berkas adalah ...",
    "options": {
      "A": "kecepatan pendaftaran di loket menjadi terlalu lambat karena petugas hanya menulis nama sekali, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "B": "riwayat klinis terdahulu tersebar di berbagai berkas terpisah sehingga dokter saat ini berisiko gagal memperoleh gambaran medis utuh pasien, plus membengkakkan rak penyimpanan karena satu orang punya banyak berkas",
      "C": "pasien menjadi tidak perlu lagi membawa kartu identitas saat berobat ulang, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "jumlah rak arsip inaktif berkurang terlalu cepat sehingga ruangan menjadi kosong, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "pasien terpaksa membayar dua kali lipat untuk biaya cetak sampul buku catatan dokter pribadi, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal"
    },
    "correctAnswer": "B",
    "explanation": "Serial numbering memecah memori klinis pasien; metode transisi \"Serial-Unit\" mencoba menggabungkan berkas lama ke nomor baru, namun Unit Numbering murni tetap standar terbaik."
  },
  {
    "id": "FSAR4305-08",
    "number": 8,
    "module": "Modul 2: Sistem Penamaan, Penomoran, dan Identifikasi Pasien",
    "prompt": "Pada sistem pemberkasan fisik rekam medis skala besar di rumah sakit rujukan dengan ratusan ribu map aktif, sistem penjajaran (\"Filing Alignment\") paling populer yang membagi angka 6 digit nomor RM menjadi 3 pasang dua digit dan mengurutkannya mulai dari SEPASANG ANGKA PALING BELAKANG (\"Primary Digits\") adalah ...",
    "options": {
      "A": "Straight Numerical Filing (Penjajaran Nomor Langsung)",
      "B": "Chronological Admission Filing (Penjajaran Tanggal Masuk)",
      "C": "Terminal Digit Filing",
      "D": "Alphabetical First-Name Filing (Penjajaran Abjad Nama Depan)",
      "E": "Random Color Box Filing"
    },
    "correctAnswer": "C",
    "explanation": "Terminal Digit Filing (misal 12-34-**56** -> seksi rak 56, sub-seksi 34, urutan 12) mendistribusikan beban kerja staf penyimpanan secara merata di 100 seksi (00–99), menekan salah letak (\"misfile\"), dan mempermudah penyusutan berkas inaktif."
  },
  {
    "id": "FSAR4305-09",
    "number": 9,
    "module": "Modul 2: Sistem Penamaan, Penomoran, dan Identifikasi Pasien",
    "prompt": "Dalam sistem penomoran Terminal Digit Filing, apabila petugas rekam medis menerima berkas baru bernomor `48-15-92` untuk dimasukkan ke rak penyimpanan, urutan pencarian lokasi raknya yang benar dari tingkat terbesar hingga terdalam adalah ...",
    "options": {
      "A": "masuk ke Seksi Utama 48 -> Sub-seksi 15 -> Urutan berkas ke-92",
      "B": "masuk ke Seksi Utama 15 -> Sub-seksi 92 -> Urutan berkas ke-48",
      "C": "masuk ke Seksi Utama 92 -> Sub-seksi 48 -> Urutan berkas ke-15",
      "D": "masuk ke Seksi Utama 92 -> Sub-seksi 15 -> Urutan posisi ke-48",
      "E": "masuk ke Seksi Utama 29 -> Sub-seksi 51 -> Urutan berkas ke-84 (dibaca terbalik tiap satu angka)"
    },
    "correctAnswer": "D",
    "explanation": "Pembacaan pasangan angka Terminal Digit selalu berpasangan dua digit dari kanan ke kiri: 92 (Primary section), lalu 15 (Secondary guide), lalu 48 (Tertiary urutan tepat)."
  },
  {
    "id": "FSAR4305-10",
    "number": 10,
    "module": "Modul 2: Sistem Penamaan, Penomoran, dan Identifikasi Pasien",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Duplicate medical records\n(2) Pengendalian fisik ketat dan pemakaian Tracer\n(3) Upcoding\n\nKolom II:\n(a) mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga\n(b) kecurangan (fraud) layanan kesehatan yang merugikan dana publik JKN dan merusak validitas data statistik penyakit nasional\n(c) musuh nomor satu keselamatan pasien di manajemen informasi kesehatan\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(b), (2)–(a), dan (3)–(c)",
      "D": "(1)–(b), (2)–(c), dan (3)–(a)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "E",
    "explanation": "Pasangan yang tepat: (1) Duplicate medical records dengan (c) musuh nomor satu keselamatan pasien di manajemen informasi kesehatan; (2) Pengendalian fisik ketat dan pemakaian Tracer dengan (a) mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga; dan (3) Upcoding dengan (b) kecurangan (fraud) layanan kesehatan yang merugikan dana publik JKN dan merusak validitas data statistik penyakit nasional."
  },
  {
    "id": "FSAR4305-11",
    "number": 11,
    "module": "Modul 3: Struktur Isi, Formulir Klinis, dan Penjaminan Mutu Rekam Medis",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Rekam Medis:\n(1) Pasien menjadi tidak perlu lagi membawa kartu identitas saat berobat ulang.\n(2) Duplicate medical records adalah musuh nomor satu keselamatan pasien di manajemen informasi kesehatan.\n(3) PHR terhubung RME mendorong literasi kesehatan warga dan keterlibatan pasien dalam keselamatan terapi (\"nothing about me without me\"), tanpa mengubah integritas catatan profesional medis di sistem fasyankes.\n(4) Assembling dan analisis kuantitatif-kualitatif segera setelah pasien pulang mencegah berkas kembali ke rak penyimpanan dalam kondisi tidak lengkap (\"KLPCM\" - Ketidaklengkapan Pengisian Catatan Medis).\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(2), (3), dan (4)",
      "B": "(1) dan (2)",
      "C": "(1) dan (3)",
      "D": "(2) dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "A",
    "explanation": "Pernyataan yang benar yaitu (2) kepemilikan dua atau lebih nomor rekam medis bagi satu pasien menyebabkan dokter tidak melihat riwayat alergi atau obat sebelumnya sehingga berisiko memicu kesalahan terapi fatal; (3) akses portal pribadi memungkinkan pasien memantau jadwal kontrol dan alergi secara akurat sementara catatan legal dokter tetap terkunci autentik di sistem fasyankes; (4) pemeriksaan segera setelah pelayanan memungkinkan tenaga medis melengkapi tanda tangan atau diagnosis selagi peristiwa klinis masih segar diingat. Sebaliknya, yang keliru adalah (1) sistem penomoran unik masih mewajibkan verifikasi identitas resmi seperti KTP atau kartu pasien untuk mencocokkan tepat satu berkas rekam medis tanpa tertukar dengan pasien bernama mirip."
  },
  {
    "id": "FSAR4305-12",
    "number": 12,
    "module": "Modul 3: Struktur Isi, Formulir Klinis, dan Penjaminan Mutu Rekam Medis",
    "prompt": "Formulir \"Informed Consent (Persetujuan Tindakan Kedokteran)\" dinyatakan sah secara hukum etis dan kearsipan apabila memenuhi unsur esensial berikut sebelum tindakan medis berisiko dilakukan, KECUALI ...",
    "options": {
      "A": "diberikan penjelasan lengkap mudah dipahami tentang tujuan, alternatif, dan risiko tindakan oleh dokter sebelum pasien menandatangani",
      "B": "ditandatangani secara sadar sukarela oleh pasien kompeten (atau wali sah bila tidak cakap hukum/anak) beserta tanda tangan saksi dan dokter pemberi penjelasan lengkap tanggal & jam",
      "C": "formulir kosong ditandatangani terburu-buru di ruang tunggu oleh petugas pendaftaran tanpa penjelasan dokter apa pun atau baru diminta tanda tangannya dua hari SESUDAH operasi selesai",
      "D": "pencantuman hak pasien untuk menyetujui atau menolak tindakan medis (informed refusal), untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "keutuhan arsip lembar persetujuan/penolakan tersimpan rapi di dalam rekam medis pasien bersangkutan, sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "C",
    "explanation": "Informed consent bukanlah sekadar selembar tanda tangan formalitas kosong melainkan bukti autentik proses komunikasi informasi dan persetujuan otonom pasien sebelum tindakan medis dijalankan."
  },
  {
    "id": "FSAR4305-13",
    "number": 13,
    "module": "Modul 3: Struktur Isi, Formulir Klinis, dan Penjaminan Mutu Rekam Medis",
    "prompt": "Dalam tata cara penulisan dan pembetulan kesalahan catatan pada rekam medis kertas maupun elektronik agar integritas bukti hukumnya TIDAK rusak (\"Anti-Tampering Rule\"), cara koreksi yang BENAR apabila dokter atau perawat salah menulis dosis atau keterangan klinis adalah ...",
    "options": {
      "A": "menghapus tulisan salah memakai cairan penghapus putih (tipe-x) hingga bersih tidak terbaca lagi, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "mencoret satu garis lurus tipis saja pada kata yang keliru sehingga tulisan aslinya MASIH tetap dapat terbaca, menuliskan pembetulan di sebelahnya disertai jam, tanggal koreksi, nama, dan paraf jelas pencatat",
      "C": "merobek dan membuang halaman catatan perkembangan terintegrasi tersebut lalu menulis lembaran baru seluruhnya, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "menutupi catatan yang keliru dengan stiker label warna hitam pekat agar pengacara pasien tidak melihatnya, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "mengedit mundur tanggal di komputer RME dan menimpa catatan asli tanpa menyisakan versi log sebelumnya, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "B",
    "explanation": "Menghapus dengan tipe-x, merobek halaman, atau menimpa diam-diam data RME menimbulkan kecurigaan manipulasi barang bukti di persidangan; koreksi transparan menjaga kredibilitas hukum fasyankes."
  },
  {
    "id": "FSAR4305-14",
    "number": 14,
    "module": "Modul 3: Struktur Isi, Formulir Klinis, dan Penjaminan Mutu Rekam Medis",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Rekam Medis:\n(1) Rekam medis merupakan \"arsip khusus\" (special records) dengan kode etik privasi medis spesifik namun tetap menerapkan prinsip ilmiah kearsipan (klasifikasi/indeks, perlindungan vital, JRA, dan preservasi digital).\n(2) Manipulasi rekam medis (\"spoliation/backdating\") adalah pelanggaran fatal etika kesehatan dan hukum pidana.\n(3) Analisis kualitatif berarti membuang berbagai lembar laboratorium yang nilainya normal.\n(4) Permenkes RME mewajibkan berbagai rekam medis digital dicetak ulang menjadi buku besar kertas setiap tahun.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(2) dan (4)",
      "C": "(1), (2), dan (3)",
      "D": "(1) dan (2)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan yang benar yaitu (1) kekhususan kerahasiaan klinis berjalan beriringan dengan disiplin ilmu kearsipan agar berkas pasien terindeks akurat, aman dari bencana, dan disusutkan sesuai jadwal hukum; (2) mengubah atau memundurkan tanggal catatan klinis merusak integritas alat bukti sah, mengaburkan penanganan medis sesungguhnya, dan melanggar sumpah profesi serta KUHP. Sebaliknya, yang keliru adalah (3) lembar hasil pemeriksaan normal tetap merupakan bukti klinis penyingkiran diagnosis sehingga analisis kualitatif justru menilai konsistensi, kejelasan informasi, dan kelayakan hukum dokumentasi; (4) regulasi penyelenggaraan RME justru mendorong digitalisasi utuh yang interoperabel tanpa kewajiban mencetak seluruh rekaman elektroniknya menjadi bundel kertas tahunan."
  },
  {
    "id": "FSAR4305-15",
    "number": 15,
    "module": "Modul 3: Struktur Isi, Formulir Klinis, dan Penjaminan Mutu Rekam Medis",
    "prompt": "Tujuan utama kegiatan pengodean klinis (\"Clinical Coding\" menggunakan klasifikasi penyakit internasional ICD-10 dan kode prosedur tindakan ICD-9-CM) terhadap diagnosis dan tindakan di dalam berkas rekam medis adalah ...",
    "options": {
      "A": "menyembunyikan jenis penyakit pasien dari dokter jaga malam di ruang UGD, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "menggantikan peran berbagai formulir pemeriksaan fisik dengan satu kode angka tunggal tanpa catatan klinis, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "mempersulit pasien membaca ringkasan pulang miliknya sendiri, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "D": "menghapus kewajiban penulisan kode klasifikasi arsip fasilitatif di bagian keuangan rumah sakit, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "menstandarkan bahasa istilah diagnosis & tindakan klinis secara seragam internasional guna akurasi statistik kesakitan/kematian rumah sakit, riset epidemiologi lintas negara"
    },
    "correctAnswer": "E",
    "explanation": "Koding ICD mengubah deskripsi bahasa medis bervariasi menjadi bahasa indeks baku yang menentukan pelaporan epidemiologi dan keabsahan klaim JKN/asuransi."
  },
  {
    "id": "FSAR4305-16",
    "number": 16,
    "module": "Modul 4: Aspek Hukum, Kerahasiaan, Privasi Pasien, dan Pelepasan Informasi Medis",
    "prompt": "Mengapa kerahasiaan isi rekam medis pasien dilindungi jauh lebih ketat daripada surat dinas umum biasa berdasarkan sumpah jabatan tenaga kesehatan, UU Kesehatan, Permenkes Rekam Medis, hingga UU Perlindungan Data Pribadi (UU PDP sebagai data pribadi spesifik)?",
    "options": {
      "A": "karena data kondisi fisik-mental, hasil tes penyakit menular/genetik, dan riwayat terapi pasien bersifat sangat sensitif privat",
      "B": "karena rumah sakit ingin menjual data penyakit pasien secara eksklusif kepada perusahaan pemasaran obat saja, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "sebab berbagai penyakit yang diderita manusia merupakan rahasia pertahanan militer negara, berdasarkan pola penataan fisik penyimpanan konvensional",
      "D": "karena pasien dilarang hukum mengetahui hasil diagnosis penyakitnya sendiri selama dirawat, dengan memprioritaskan temu balik dokumen secara manual",
      "E": "agar keluarga dekat jarang bisa mengurus klaim asuransi kesehatan ahli waris, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "A",
    "explanation": "Dalam UU PDP No. 27 Tahun 2022, data kesehatan termasuk \"Data Pribadi Spesifik\" yang menuntut perlindungan keamanan tertinggi; tanpa jaminan rahasia medis, pasien takut bercerita jujur kepada dokter."
  },
  {
    "id": "FSAR4305-17",
    "number": 17,
    "module": "Modul 4: Aspek Hukum, Kerahasiaan, Privasi Pasien, dan Pelepasan Informasi Medis",
    "prompt": "Seorang wartawan atau anggota keluarga jauh menelepon bagian Rekam Medis menanyakan detail diagnosis sakit seorang tokoh publik yang baru masuk rawat inap tadi malam. Prosedur etis dan legal yang wajib dijalankan petugas rekam medis adalah ...",
    "options": {
      "A": "langsung membacakan berbagai hasil laboratorium pasien lewat telepon agar pelayanan dianggap ramah dan cepat, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "menolak dengan sopan memberikan informasi medis tersebut kepada pihak ketiga tanpa otorisasi tertulis sah dari pasien/wali hukum atau pengecualian resmi yang diatur undang-undang, serta menjelaskan prosedur baku pelepasan informasi medis rumah sakit",
      "C": "mengirimkan foto tangkapan layar resume medis pasien lewat grup WhatsApp wartawan agar tidak ditelepon berulang, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "mengizinkan siapa saja yang mengaku kerabat datang langsung membuka berkas asli di ruang kerja rekam medis, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "E": "menjual ringkasan diagnosa pasien tersebut kepada media berita berbayar, tanpa mengaitkan isi berkas dengan konteks transaksi pencipta arsip yang bersangkutan"
    },
    "correctAnswer": "B",
    "explanation": "Pelepasan informasi medis untuk pihak luar selain untuk kepentingan perawatan langsung pasien wajib memiliki persetujuan tertulis pasien (authorization) atau dasar hukum sah spesifik."
  },
  {
    "id": "FSAR4305-18",
    "number": 18,
    "module": "Modul 4: Aspek Hukum, Kerahasiaan, Privasi Pasien, dan Pelepasan Informasi Medis",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Rekam Medis:\n(1) Permenkes RME mewajibkan berbagai rekam medis digital dicetak ulang menjadi buku besar kertas setiap tahun.\n(2) Upcoding merupakan kecurangan (fraud) layanan kesehatan yang merugikan dana publik JKN dan merusak validitas data statistik penyakit nasional.\n(3) Unit rekam medis tidak perlu tunduk pada kaidah hukum tata kelola penyusutan, retensi, dan pelestarian arsip vital/bencana sedikit pun.\n(4) Pengendalian fisik ketat dan pemakaian Tracer mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(2) dan (4)",
      "C": "(1) dan (3)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan yang keliru adalah (1) regulasi penyelenggaraan RME justru mendorong digitalisasi utuh yang interoperabel tanpa kewajiban mencetak seluruh rekaman elektroniknya menjadi bundel kertas tahunan; (3) rekam medis adalah arsip khusus lembaga pelayanan kesehatan yang tetap terikat aturan hukum retensi, Berita Acara Pemusnahan resmi, dan perlindungan arsip vital. Sebaliknya, pernyataan yang tepat yaitu (2) menaikkan kode keparahan diagnosis melampaui kondisi klinis nyata menimbulkan klaim pembiayaan palsu sekaligus mendistorsi peta statistik morbiditas negara; (4) kartu pelacak (tracer/outguide) mencatat siapa peminjam, kapan keluar, dan posisi tepat map di rak sehingga akuntabilitas pergerakan berkas terjaga ketat."
  },
  {
    "id": "FSAR4305-19",
    "number": 19,
    "module": "Modul 4: Aspek Hukum, Kerahasiaan, Privasi Pasien, dan Pelepasan Informasi Medis",
    "prompt": "Apabila seorang pasien meminta secara resmi untuk melihat atau memperoleh informasi dari rekam medis miliknya sendiri guna mencari pendapat dokter kedua (second opinion) di rumah sakit lain, hak pasien yang harus difasilitasi unit rekam medis adalah ...",
    "options": {
      "A": "menolak mentah-mentah permintaan tersebut dengan alasan berbagai isi status kesehatan adalah rahasia rumah sakit, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "B": "menyerahkan map berkas asli tunggal rumah sakit untuk dibawa pergi selamanya oleh pasien tanpa menyisakan arsip apa pun di rumah sakit asal, melalui verifikasi berkas berkala oleh pelaksana tata usaha sebelum tahap pemindahan",
      "C": "memberikan berbagai berkas pasien lain di ruangan yang sama sebagai perbandingan tambahan, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "D": "memverifikasi identitas sah pemohon lalu memberikan salinan/ringkasan rekam medis secara prosedural dengan mencatat log pelepasan informasi di dalam berkas sementara dokumen induk tetap tersimpan aman di rumah sakit",
      "E": "mewajibkan pasien menyewa pengacara pengadilan tinggi terlebih dahulu sebelum melihat riwayat penyakitnya sendiri, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "D",
    "explanation": "Pasien berhak penuh atas isi informasi medis pribadinya lewat mekanisme salinan/resume resmi, sementara fasyankes tetap menjaga keutuhan arsip induknya."
  },
  {
    "id": "FSAR4305-20",
    "number": 20,
    "module": "Modul 4: Aspek Hukum, Kerahasiaan, Privasi Pasien, dan Pelepasan Informasi Medis",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Rekam Medis:\n(1) Pihak yang dilarang melihat hasil pemeriksaan laboratorium kesehatannya sendiri sepanjang hidup.\n(2) KIUP/MPI disimpan abadi untuk menjamin satu pasien hanya pernah memiliki satu Nomor RM unik meski berkas klinisnya kelak sudah memasuki fase retensi susut.\n(3) Dokumen klinis pasien tidak memiliki nilai hukum pembuktian maupun nilai sejarah kesehatan masyarakat.\n(4) Pemisahan kepemilikan dokumen (Fasyankes wajib menyimpan aman sesuai JRA) dan kepemilikan informasi (hak privasi serta akses pasien atas ringkasan medisnya) merupakan asas hukum rekam medis fundamental.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(1), (2), dan (3)",
      "D": "(2), (3), dan (4)",
      "E": "(2) dan (4)"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan yang benar yaitu (2) master Patient Index menyimpan identitas kunci penelusuran seumur hidup pasien agar bila pasien kembali berobat bertahun-tahun kemudian tidak tercipta nomor ganda baru; (4) rumah sakit bertanggung jawab atas penyimpanan fisik maupun elektronik berkas sebagai rekod kelembagaan, sedangkan isi informasi klinisnya merupakan hak privasi milik pasien. Sebaliknya, yang keliru adalah (1) berdasarkan prinsip hak informasi pasien dalam undang-undang kesehatan, pasien justru berhak memperoleh informasi dan salinan ringkasan riwayat pemeriksaan medis dirinya sendiri; (3) rekam medis memiliki kekuatan pembuktian utama dalam sengketa medikolegal serta bernilai guna ilmiah dan historis bagi riset epidemiologi serta sejarah kesehatan masyarakat."
  },
  {
    "id": "FSAR4305-21",
    "number": 21,
    "module": "Modul 5: Pengelolaan Rekam Medis Inaktif, Retensi, dan Pemusnahan",
    "prompt": "Dalam penyusunan Jadwal Retensi Rekam Medis di rumah sakit dan fasilitas kesehatan sesuai ketentuan Permenkes dan kaidah kearsipan Indonesia, berkas rekam medis rawat inap umum pasien dinyatakan berubah dari \"Aktif\" menjadi \"Inaktif\" ketika ...",
    "options": {
      "A": "pasien telah lama tidak berkunjung kembali setelah melewati batas waktu retensi aktif sesuai peraturan",
      "B": "segera keesokan paginya setelah pasien menyelesaikan pembayaran di loket kasir keluar rumah sakit, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "setiap akhir pekan tanpa memandang apakah pasien masih rutin kontrol bulanan atau tidak, berdasarkan pola penataan fisik penyimpanan konvensional",
      "D": "ketika perawat lupa mengembalikan map berkas dari ruang rawat ke ruang penyimpanan selama dua hari, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "hanya apabila pasien mengubah alamat tempat tinggalnya ke kelurahan tetangga, untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "A",
    "explanation": "Pemicu retensi aktif dihitung dari tanggal kunjungan/perawatan terakhir (last visit/discharge), dengan ketentuan lebih panjang pada kasus tertentu (anak sampai usia dewasa, kasus pidana/jiwa/onkologi/penelitian atau regulasi RME modern minimal 25 tahun pada sarana elektronik!)."
  },
  {
    "id": "FSAR4305-22",
    "number": 22,
    "module": "Modul 5: Pengelolaan Rekam Medis Inaktif, Retensi, dan Pemusnahan",
    "prompt": "Perbedaan mendasar ketentuan retensi penyimpanan data menurut Permenkes No. 24 Tahun 2022 tentang Rekam Medis Elektronik (RME) dibandingkan era Permenkes kertas lama (Permenkes 269/2008) adalah ...",
    "options": {
      "A": "Permenkes RME mewajibkan penghapusan otomatis berbagai data pasien digital dalam waktu enam bulan setelah berobat, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "Permenkes No. 24 Tahun 2022 mewajibkan penyelenggaraan RME di seluruh fasyankes dan menetapkan masa penyimpanan data RME paling singkat 25 tahun sejak tanggal kunjungan terakhir pasien",
      "C": "Permenkes RME melarang rumah sakit menyimpan salinan cadangan data pasien di peladen terpisah, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "Permenkes RME membebaskan klinik dan puskesmas dari kewajiban menjaga kerahasiaan data klinis pasien, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "Permenkes RME mewajibkan berbagai rekam medis digital dicetak ulang menjadi buku besar kertas setiap tahun, dengan memprioritaskan temu balik dokumen secara manual"
    },
    "correctAnswer": "B",
    "explanation": "Transformasi ke Rekam Medis Elektronik memperpanjang umur manfaat data klinis warga (minimal 25 tahun sejak kunjungan terakhir) sehingga riwayat kesehatan jangka panjang dapat menyertai layanan lintas fasilitas."
  },
  {
    "id": "FSAR4305-23",
    "number": 23,
    "module": "Modul 5: Pengelolaan Rekam Medis Inaktif, Retensi, dan Pemusnahan",
    "prompt": "Saat menata persiapan pemusnahan berkas rekam medis kertas yang telah melampaui masa retensi aktif maupun inaktifnya (retensi habis), lembar-lembar dokumen inti berikut TIDAK BOLEH ikut dibakar/dihancurkan sembarangan dan wajib dipisahkan untuk dilestarikan/disimpan lebih lama sebagai berkas bernilai guna khusus, yaitu ...",
    "options": {
      "A": "formulir permohonan pendaftaran kartu antrean loket rawat jalan biasa tanpa keluhan klinis, berdasarkan pola penataan fisik penyimpanan konvensional",
      "B": "lembar daftar pesanan menu makanan rutin pasien harian di bangsal kelas umum, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "Ringkasan Masuk dan Keluar, Resume Medis, Laporan Operasi, Identifikasi Bayi Lahir Hidup, Lembar Persetujuan Tindakan Medis, Lembar Kematian",
      "D": "kertas catatan penghitungan biaya sewa televisi kamar tunggu pengunjung, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "amplop kosong bekas pengantar surat rujukan poliklinik umum sepuluh tahun lalu, sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "C",
    "explanation": "Ringkasan medis inti, identifikasi kelahiran, kematian, operasi, dan informed consent menyimpan nilai bukti hukum & identitas kehidupan warga yang tetap dilestarikan atau dipisahkan sebagai berkas abadi/alih media sebelum pemusnahan sisa lembaran rutin."
  },
  {
    "id": "FSAR4305-24",
    "number": 24,
    "module": "Modul 5: Pengelolaan Rekam Medis Inaktif, Retensi, dan Pemusnahan",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Rekam Medis:\n(1) Penghancuran arsip yang sedang atau diduga wajar akan disengketakan secara hukum (\"spoliation of evidence\") berisiko pidana dan kekalahan mutlak hukum.\n(2) Memamerkan identitas atau rekam medis pasien di media sosial atau kepentingan komersial tanpa consent adalah pelanggaran pidana/etik serius kerahasiaan medis dan UU PDP.\n(3) Resume Medis (Ringkasan Pulang) merupakan elemen inti berretensi jauh lebih panjang atau permanen selektif karena memadatkan seluruh peristiwa klinis penting suatu episode rawat inap.\n(4) Solusi terbaik adalah membuatkan Nomor RM ketiga yang baru lagi supaya lebih rapi hari ini.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan yang benar yaitu (1) memusnahkan dokumen yang relevan dengan gugatan pengadilan dianggap merusak barang bukti dan menghilangkan pembelaan hukum fasyankes di hadapan hakim; (2) publikasi foto wajah, diagnosis, atau nomor RM tanpa persetujuan eksplisit melanggar kewajiban rahasia kedokteran serta ketentuan pidana perlindungan data pribadi spesifik; (3) ringkasan pulang memuat diagnosis utama, prosedur tindakan, hasil penting, dan terapi lanjutan sehingga tetap vital dipertahankan lama meskipun berkas perawatan harian telah disusutkan. Sebaliknya, yang keliru adalah (4) pembuatan nomor baru justru memperparah duplikasi rekam medis sehingga riwayat alergi dan terapi pasien terpecah; prosedur baku adalah penggabungan (merging) ke satu nomor induk valid."
  },
  {
    "id": "FSAR4305-25",
    "number": 25,
    "module": "Modul 5: Pengelolaan Rekam Medis Inaktif, Retensi, dan Pemusnahan",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Rekam Medis:\n(1) Dalam hukum kesehatan berlaku kaidah pembuktian dokumentasi: tindakan medis bermutu sekalipun menjadi sulit dibela secara hukum bila tidak terekam lengkap, terbaca, bertanggal-waktu, dan berparaf sah.\n(2) Pasien menjadi tidak perlu lagi membawa kartu identitas saat berobat ulang.\n(3) Analisis kualitatif berarti membuang berbagai lembar laboratorium yang nilainya normal.\n(4) Permenkes RME mewajibkan berbagai rekam medis digital dicetak ulang menjadi buku besar kertas setiap tahun.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan yang keliru adalah (2) sistem penomoran unik masih mewajibkan verifikasi identitas resmi seperti KTP atau kartu pasien untuk mencocokkan tepat satu berkas rekam medis tanpa tertukar dengan pasien bernama mirip; (3) lembar hasil pemeriksaan normal tetap merupakan bukti klinis penyingkiran diagnosis sehingga analisis kualitatif justru menilai konsistensi, kejelasan informasi, dan kelayakan hukum dokumentasi; (4) regulasi penyelenggaraan RME justru mendorong digitalisasi utuh yang interoperabel tanpa kewajiban mencetak seluruh rekaman elektroniknya menjadi bundel kertas tahunan. Sebaliknya, pernyataan yang tepat yaitu (1) secara yudisial, tindakan yang tidak terdokumentasi sah di rekam medis kerap dianggap tidak pernah dilakukan dalam sidang pembuktian malapraktik."
  },
  {
    "id": "FSAR4305-26",
    "number": 26,
    "module": "Modul 6: Transformasi Rekam Medis Elektronik (RME / EHR) dan Interoperabilitas SATUSEHAT",
    "prompt": "Tujuan utama mandatori pemerintah Indonesia mewajibkan seluruh fasilitas pelayanan kesehatan (Rumah Sakit, Puskesmas, Klinik, Praktik Mandiri) menyelenggarakan \"Rekam Medis Elektronik (RME)\" dan terhubung ke platform ekosistem data kesehatan nasional (SATUSEHAT Kemenkes) adalah ...",
    "options": {
      "A": "mewujudkan integrasi riwayat data kesehatan pasien berkesinambungan antar-fasilitas kesehatan, mengurangi duplikasi pemeriksaan penunjang mahal, meningkatkan keselamatan pasien dari kesalahan obat/diagnosis",
      "B": "memudahkan berbagai toko daring mengetahui riwayat penyakit warga untuk menawarkan iklan obat bebas tanpa izin, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "menghapus profesi Perekam Medis dan Informasi Kesehatan dari struktur rumah sakit di Indonesia, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "memaksa pasien mengetik sendiri berbagai catatan diagnosis dokter ke dalam sistem server kementerian, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "E": "memisahkan catatan kesehatan tiap kabupaten agar jarang bisa saling dibaca bila pasien dirujuk ke kota besar, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional"
    },
    "correctAnswer": "A",
    "explanation": "RME terinteroperabilitas memindahkan rekam medis dari silo tertutup di satu gedung menjadi pendukung layanan klinis terpadu bagi pasien di mana pun ia berobat secara sah."
  },
  {
    "id": "FSAR4305-27",
    "number": 27,
    "module": "Modul 6: Transformasi Rekam Medis Elektronik (RME / EHR) dan Interoperabilitas SATUSEHAT",
    "prompt": "Standar pertukaran data kesehatan internasional modern yang diadopsi dalam arsitektur interoperabilitas platform SATUSEHAT Indonesia sehingga aplikasi SIMRS berbeda vendor tetap mampu saling bertukar rincian rekam medis secara seragam terstruktur adalah ...",
    "options": {
      "A": "pengiriman foto screenshot halaman sistem melalui aplikasi pesan singkat staf",
      "B": "HL7 FHIR dipadukan dengan standar terminologi klinis seperti ICD-10, ICD-9-CM, SNOMED-CT, dan LOINC",
      "C": "penggunaan berkas teks tidak terstruktur Notepad tanpa skema metadata medis apa pun",
      "D": "pengiriman faks dokumen kertas hitam-putih antar-poliklinik rumah sakit",
      "E": "pembuatan kode rahasia buatan lokal sendiri oleh setiap puskesmas yang berbeda satu sama lain"
    },
    "correctAnswer": "B",
    "explanation": "Kombinasi standar pertukaran pesan FHIR (API JSON terstruktur) dan terminologi medis baku (ICD, SNOMED-CT, LOINC) menjamin interoperabilitas sintaksis maupun semantik antarsistem kesehatan."
  },
  {
    "id": "FSAR4305-28",
    "number": 28,
    "module": "Modul 6: Transformasi Rekam Medis Elektronik (RME / EHR) dan Interoperabilitas SATUSEHAT",
    "prompt": "Dalam menjaga keautentikan klinis dan pembuktian hukum pada Rekam Medis Elektronik (RME), begitu seorang dokter memvalidasi/mengunci catatan asuhan pasien pada jam tertentu, prinsip kearsipan elektronik yang wajib ditegakkan aplikasi SIMRS-RME adalah ...",
    "options": {
      "A": "membolehkan siapa pun pengguna lain menghapus catatan dokter sebelumnya tanpa menyisakan versi lama",
      "B": "menghapus otomatis jejak nama perawat dan dokter pencatat setelah tujuh hari kerja agar layar bersih",
      "C": "catatan yang telah ditandatangani/dikonfirmasi terkunci permanen",
      "D": "menggunakan kata sandi bersama satu akun \"dokter_umum\" untuk lima puluh dokter di poliklinik sekaligus",
      "E": "mengizinkan petugas pendaftaran non-medis menulis ulang diagnosis utama dokter tanpa konfirmasi"
    },
    "correctAnswer": "C",
    "explanation": "Shared logins dan kemampuan menimpa catatan medis historis tanpa adendum/audit trail langsung menggugurkan keabsahan RME di pengadilan serta membahayakan akuntabilitas klinis."
  },
  {
    "id": "FSAR4305-29",
    "number": 29,
    "module": "Modul 6: Transformasi Rekam Medis Elektronik (RME / EHR) dan Interoperabilitas SATUSEHAT",
    "prompt": "Fenomena kesalahan klinis baru yang harus diwaspadai pada era Rekam Medis Elektronik akibat kebiasaan staf menggunakan fitur \"Copy-Paste / Templat Otomatis Berlebihan (Note Bloat)\" dalam menulis CPPT (Catatan Perkembangan Pasien Terintegrasi) adalah ...",
    "options": {
      "A": "huruf pada layar komputer terlalu besar sehingga pasien mudah membacanya, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "B": "sistem RME otomatis mendiagnosis penyakit baru secara akurat melebihi dokter spesialis, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "jumlah kertas yang tercetak di instalasi gawat darurat meningkat sepuluh kali lipat, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "terbawa ulangnya keluhan, diagnosis, atau pemeriksaan hari-hari lalu yang sudah usang/keliru ke dalam catatan hari ini secara otomatis tanpa verifikasi kondisi nyata terbaru pasien",
      "E": "kecepatan jaringan internet ruang rawat inap menjadi lambat karena font terlalu tebal, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional"
    },
    "correctAnswer": "D",
    "explanation": "Copy-paste buta di RME (\"note bloat\") mengaburkan fakta kondisi klinis terkini dan dapat menjadi bumerang fatal bila diperiksa dalam audit medis maupun kasus hukum."
  },
  {
    "id": "FSAR4305-30",
    "number": 30,
    "module": "Modul 6: Transformasi Rekam Medis Elektronik (RME / EHR) dan Interoperabilitas SATUSEHAT",
    "prompt": "Ketika rumah sakit mengalami pemadaman listrik total, serangan ransomware, atau gangguan jaringan peladen RME selama berjam-jam (\"RME Downtime\"), prosedur kesiapsiagaan arsip vital kesehatan yang wajib dimiliki adalah ...",
    "options": {
      "A": "menutup total instalasi gawat darurat serta memulangkan sebagian besar pasien kritis sampai internet kembali menyala minggu depan, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan berdasarkan pola penataan fisik ruang penyimpanan konvensional tanpa indeks tematik",
      "B": "berhenti mencatat berbagai tindakan pemberian obat atau operasi darurat selama server mati, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi, sekaligus dilaksanakan berdasarkan pola penataan fisik penyimpanan konvensional",
      "C": "menyerahkan pasien untuk menulis sendiri riwayat alergi mereka di kertas koran bekas, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "meminta keluarga pasien membawa komputer pribadi dari rumah agar dokter bisa mengetik catatan, mengikuti klasifikasi urusan umum yang disusun secara kronologis per bulan berjalan, sekaligus dilaksanakan dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "E": "mengaktifkan SOP Downtime RME: beralih seketika menggunakan formulir kertas darurat khusus bertanda pengenal, memanfaatkan salinan darurat ringkas pasien rawat inap, lalu melakukan rekonsiliasi input balik (back-entry) berstempel waktu kejadian asli setelah sistem pulih aman"
    },
    "correctAnswer": "E",
    "explanation": "Downtime plan menjamin keselamatan pasien tidak pernah terhenti oleh gangguan teknologi serta menjaga kesinambungan bukti rekam medis tanpa celah waktu hilang."
  },
  {
    "id": "FSAR4305-31",
    "number": 31,
    "module": "Modul 7: Keamanan Siber Data Kesehatan, Etika Profesi MIK, dan Hak Pasien",
    "prompt": "Mengapa sistem Rekam Medis Elektronik (RME) di rumah sakit menjadi salah satu target serangan \"Ransomware\" paling sering dan paling berbahaya di seluruh dunia?",
    "options": {
      "A": "karena gangguan akses terhadap data alergi, dosis obat, serta jadwal operasi secara langsung mempertaruhkan nyawa pasien sekaligus menyandera Data Pribadi Spesifik bernilai tinggi milik ratusan ribu warga",
      "B": "karena komputer rumah sakit biasanya jarang memakai aliran listrik sehingga mudah dicuri fisiknya, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "sebab data rekam medis berharga sangat murah dan tidak mengandung informasi identitas apa pun, dengan memprioritaskan temu balik dokumen secara manual, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "D": "karena rumah sakit diizinkan membebankan biaya tebusan peretas langsung kepada pasien UGD, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "sebab berbagai file RME umumnya disimpan tanpa kata sandi di halaman depan situs web rumah sakit, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "A",
    "explanation": "Menggabungkan ketergantungan keselamatan klinis waktu nyata dengan tingginya sensitivitas privasi data kesehatan membuat pertahanan siber + immutable offline backup vital bagi fasyankes."
  },
  {
    "id": "FSAR4305-32",
    "number": 32,
    "module": "Modul 7: Keamanan Siber Data Kesehatan, Etika Profesi MIK, dan Hak Pasien",
    "prompt": "Pengendalian akses canggih pada sistem RME yang disebut \"Break-the-Glass Access (Akses Darurat Terkontrol)\" dirancang untuk menyeimbangkan antara keselamatan nyawa pasien dan kerahasiaan privasi data saat ...",
    "options": {
      "A": "staf administrasi biasa ingin melihat riwayat kehamilan tetangganya karena rasa penasaran pribadi",
      "B": "dokter UGD menghadapi pasien tak sadarkan diri dengan kondisi gawat darurat yang biasanya berkasnya dibatasi/dibatasi unit tertentu",
      "C": "peneliti mahasiswa ingin mengunduh massal sepuluh ribu rekam medis tanpa izin komite etik",
      "D": "pejabat rumah sakit hendak menyalin data kontak pasien untuk kampanye politik lokal",
      "E": "pemasok alat kesehatan ingin mengecek siapa saja pasien yang cocok membeli produknya"
    },
    "correctAnswer": "B",
    "explanation": "Break-the-glass memastikan proteksi privasi tidak menghambat penyelamatan nyawa pada detik krusial, namun tetap menjerat pelaku penyalahgunaan akses non-darurat lewat audit jejak ketat."
  },
  {
    "id": "FSAR4305-33",
    "number": 33,
    "module": "Modul 7: Keamanan Siber Data Kesehatan, Etika Profesi MIK, dan Hak Pasien",
    "prompt": "Cermati dua pernyataan berikut pada materi Rekam Medis:\nPernyataan: Duplicate medical records adalah musuh nomor satu keselamatan pasien di manajemen informasi kesehatan.\nAlasan: PHR terhubung RME mendorong literasi kesehatan warga dan keterlibatan pasien dalam keselamatan terapi (\"nothing about me without me\"), tanpa mengubah integritas catatan profesional medis di sistem fasyankes.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar dan Alasan salah",
      "C": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "D": "Pernyataan salah dan Alasan benar",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "C",
    "explanation": "Kedua pernyataan benar—rekam medis ganda membahayakan keselamatan terapi pasien dan PHR meningkatkan keterlibatan pasien dalam proses perawatan—namun manfaat literasi PHR bukan penyebab mengapa duplikasi nomor RM berbahaya bagi keselamatan klinis."
  },
  {
    "id": "FSAR4305-34",
    "number": 34,
    "module": "Modul 7: Keamanan Siber Data Kesehatan, Etika Profesi MIK, dan Hak Pasien",
    "prompt": "Cermati dua pernyataan berikut pada materi Rekam Medis:\nPernyataan: Pihak yang dilarang melihat hasil pemeriksaan laboratorium kesehatannya sendiri sepanjang hidup.\nAlasan: Integrasi prinsip kearsipan ilmiah dengan etika informasi kesehatan menjamin keselamatan pasien hari ini dan keutuhan riwayat medis terpercaya sepanjang hayat.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "C": "Pernyataan benar dan Alasan salah",
      "D": "Pernyataan salah dan Alasan benar",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan pertama keliru karena pasien berhak memperoleh informasi pemeriksaan kesehatannya sendiri melalui ringkasan medis sah, sedangkan alasan benar karena sinergi ilmu kearsipan dan etika medis memang menjamin keselamatan pasien sekaligus keutuhan riwayat kesehatannya."
  },
  {
    "id": "FSAR4305-35",
    "number": 35,
    "module": "Modul 7: Keamanan Siber Data Kesehatan, Etika Profesi MIK, dan Hak Pasien",
    "prompt": "Kewajiban rumah sakit ketika melibatkan pihak ketiga penyedia sistem awan / vendor perangkat lunak RME (\"Data Processor\") di bawah regulasi Permenkes RME dan UU PDP mewajibkan hal berikut, KECUALI ...",
    "options": {
      "A": "perjanjian kerja sama tertuang klausul pengamanan data, larangan memproses atau menjual data pasien untuk kepentingan komersial pihak lain, dan standar enkripsi, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "peladen pusat data elektronik wajib berlokasi di wilayah yurisdiksi Indonesia sesuai ketentuan penyelenggara sistem elektronik publik/kesehatan, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "pengendalian data tetap berada di tangan fasilitas kesehatan selaku Pengendali Data dan pasien sebagai subjek data",
      "D": "mekanisme pencatatan akses serta pelaporan cepat jika terjadi insiden kegagalan perlindungan data (data breach notification), berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "memberikan izin terbuka kepada vendor perangkat lunak untuk memakai data rekam medis pasien Indonesia guna melatih iklan komersial tanpa anonimisasi maupun kontrak hukum"
    },
    "correctAnswer": "E",
    "explanation": "Vendor teknologi hanyalah pemroses (processor) yang tunduk pada instruksi aman fasyankes dan regulasi privasi negara; mereka tidak memiliki hak kepemilikan atas data pasien."
  },
  {
    "id": "FSAR4305-36",
    "number": 36,
    "module": "Modul 8: Alih Media Rekam Medis Kertas Menuju RME dan Pengelolaan Sistem Hibrida",
    "prompt": "Saat sebuah rumah sakit beralih dari rekam medis kertas ke Rekam Medis Elektronik, sering terjadi fase transisi \"Rekam Medis Hibrida (Hybrid Health Record)\" di mana sebagian informasi masih tertulis di kertas (misal lembar informed consent tanda tangan basah atau hasil lab luar) dan sebagian di RME. Syarat utama menjaga keselamatan pasien dan keabsahan bukti pada masa hibrida adalah ...",
    "options": {
      "A": "memastikan integrasi metadata/indeks penunjuk silang yang jelas antara sistem RME dan berkas kertasnya sehingga dokter melihat gambaran asuhan utuh tanpa kepingan data tersembunyi",
      "B": "membiarkan dokter menebak sendiri apakah pasien memiliki catatan kertas tambahan di gedung sebelah, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "langsung membakar berbagai berkas kertas aktif pasien hari ini tanpa memindainya ke RME terlebih dahulu, melalui verifikasi berkas berkala oleh pelaksana tata usaha sebelum tahap pemindahan",
      "D": "menggunakan dua Nomor Rekam Medis yang sama sekali berbeda antara sistem kertas dan sistem komputer, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "menghentikan penulisan catatan perawat pada pasien rawat inap hingga tahun depan, dengan memprioritaskan temu balik dokumen secara manual, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "A",
    "explanation": "Rekam medis hibrida berisiko tinggi menimbulkan celah informasi klinis bila tidak ditautkan erat dengan nomor RM tunggal, penunjuk silang jelas, atau alih media cepat tepat waktu."
  },
  {
    "id": "FSAR4305-37",
    "number": 37,
    "module": "Modul 8: Alih Media Rekam Medis Kertas Menuju RME dan Pengelolaan Sistem Hibrida",
    "prompt": "Apabila rumah sakit melakukan alih media (pemindaian digital) terhadap ribuan berkas rekam medis kertas lama inaktif untuk menghemat ruang penyimpanan sekaligus mempercepat akses riwayat lama pasien di RME, tahapan mutu kearsipan wajib yang harus dilalui agar hasil pindaian diakui sah secara hukum adalah ...",
    "options": {
      "A": "langsung membuang sebagian besar kertas asli saat tumpukan kertas baru masuk ruang mesin pemindai sebelum hasil pindaian diperiksa",
      "B": "melaksanakan sesuai SOP Alih Media, melakukan kendali mutu 100%, membubuhkan tanda tangan elektronik/berita acara pengesahan alih media",
      "C": "memindai hanya halaman sampul luar setiap map pasien tanpa isi catatan dokternya, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "menggunakan resolusi sangat buram sehingga tulisan tangan dokter maupun dosis obat tidak lagi terbaca",
      "E": "menyerahkan berkas fisik pasien ke pihak pengepul kertas terlebih dahulu agar dirapikan sebelum dipindai"
    },
    "correctAnswer": "B",
    "explanation": "Kualitas hasil alih media menentukan kesahihan medis-hukum dokumen pengganti; pemindaian serampangan yang memotong baris dosis atau tanda tangan berakibat fatal bila kertas aslinya sudah telanjur musnah."
  },
  {
    "id": "FSAR4305-38",
    "number": 38,
    "module": "Modul 8: Alih Media Rekam Medis Kertas Menuju RME dan Pengelolaan Sistem Hibrida",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Rekam Medis yang TIDAK TEPAT?",
    "options": {
      "A": "Pengendalian fisik ketat dan pemakaian Tracer mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga.",
      "B": "Upcoding merupakan kecurangan (fraud) layanan kesehatan yang merugikan dana publik JKN dan merusak validitas data statistik penyakit nasional.",
      "C": "Unit rekam medis tidak perlu tunduk pada kaidah hukum tata kelola penyusutan, retensi, dan pelestarian arsip vital/bencana sedikit pun.",
      "D": "Hak akses ke sistem RME hanya sah atas dasar kebutuhan tugas layanan langsung (\"need-to-know / treatment-payment-operations\").",
      "E": "Penghancuran arsip yang sedang atau diduga wajar akan disengketakan secara hukum (\"spoliation of evidence\") berisiko pidana dan kekalahan mutlak hukum."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena rekam medis adalah arsip khusus lembaga pelayanan kesehatan yang tetap terikat aturan hukum retensi, Berita Acara Pemusnahan resmi, dan perlindungan arsip vital. Keempat pernyataan lainnya benar karena kartu pelacak (tracer/outguide) mencatat siapa peminjam, kapan keluar, dan posisi tepat map di rak sehingga akuntabilitas pergerakan berkas terjaga ketat, menaikkan kode keparahan diagnosis melampaui kondisi klinis nyata menimbulkan klaim pembiayaan palsu sekaligus mendistorsi peta statistik morbiditas negara, penggunaan akun RME oleh pegawai yang tidak merawat atau memproses administrasi pasien terkait merupakan pelanggaran privasi berdasarkan log audit akses, dan memusnahkan dokumen yang relevan dengan gugatan pengadilan dianggap merusak barang bukti dan menghilangkan pembelaan hukum fasyankes di hadapan hakim."
  },
  {
    "id": "FSAR4305-39",
    "number": 39,
    "module": "Modul 8: Alih Media Rekam Medis Kertas Menuju RME dan Pengelolaan Sistem Hibrida",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Rekam Medis, KECUALI ...",
    "options": {
      "A": "Duplicate medical records adalah musuh nomor satu keselamatan pasien di manajemen informasi kesehatan.",
      "B": "Manipulasi rekam medis (\"spoliation/backdating\") adalah pelanggaran fatal etika kesehatan dan hukum pidana.",
      "C": "Hak akses ke sistem RME hanya sah atas dasar kebutuhan tugas layanan langsung (\"need-to-know / treatment-payment-operations\").",
      "D": "Dokumen klinis pasien tidak memiliki nilai hukum pembuktian maupun nilai sejarah kesehatan masyarakat.",
      "E": "Pengendalian fisik ketat dan pemakaian Tracer mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga."
    },
    "correctAnswer": "D",
    "explanation": "Pilihan D keliru karena rekam medis memiliki kekuatan pembuktian utama dalam sengketa medikolegal serta bernilai guna ilmiah dan historis bagi riset epidemiologi serta sejarah kesehatan masyarakat. Keempat pernyataan lainnya benar karena kepemilikan dua atau lebih nomor rekam medis bagi satu pasien menyebabkan dokter tidak melihat riwayat alergi atau obat sebelumnya sehingga berisiko memicu kesalahan terapi fatal, mengubah atau memundurkan tanggal catatan klinis merusak integritas alat bukti sah, mengaburkan penanganan medis sesungguhnya, dan melanggar sumpah profesi serta KUHP, penggunaan akun RME oleh pegawai yang tidak merawat atau memproses administrasi pasien terkait merupakan pelanggaran privasi berdasarkan log audit akses, dan kartu pelacak (tracer/outguide) mencatat siapa peminjam, kapan keluar, dan posisi tepat map di rak sehingga akuntabilitas pergerakan berkas terjaga ketat."
  },
  {
    "id": "FSAR4305-40",
    "number": 40,
    "module": "Modul 8: Alih Media Rekam Medis Kertas Menuju RME dan Pengelolaan Sistem Hibrida",
    "prompt": "Dari pernyataan-pernyataan tentang Rekam Medis berikut ini, manakah yang KELIRU atau tidak sesuai dengan prinsip BMP?",
    "options": {
      "A": "Duplicate medical records adalah musuh nomor satu keselamatan pasien di manajemen informasi kesehatan.",
      "B": "Manipulasi rekam medis (\"spoliation/backdating\") adalah pelanggaran fatal etika kesehatan dan hukum pidana.",
      "C": "Hak akses ke sistem RME hanya sah atas dasar kebutuhan tugas layanan langsung (\"need-to-know / treatment-payment-operations\").",
      "D": "Pengendalian fisik ketat dan pemakaian Tracer mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga.",
      "E": "Solusi terbaik adalah membuatkan Nomor RM ketiga yang baru lagi supaya lebih rapi hari ini."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena pembuatan nomor baru justru memperparah duplikasi rekam medis sehingga riwayat alergi dan terapi pasien terpecah; prosedur baku adalah penggabungan (merging) ke satu nomor induk valid. Keempat pernyataan lainnya benar karena kepemilikan dua atau lebih nomor rekam medis bagi satu pasien menyebabkan dokter tidak melihat riwayat alergi atau obat sebelumnya sehingga berisiko memicu kesalahan terapi fatal, mengubah atau memundurkan tanggal catatan klinis merusak integritas alat bukti sah, mengaburkan penanganan medis sesungguhnya, dan melanggar sumpah profesi serta KUHP, penggunaan akun RME oleh pegawai yang tidak merawat atau memproses administrasi pasien terkait merupakan pelanggaran privasi berdasarkan log audit akses, dan kartu pelacak (tracer/outguide) mencatat siapa peminjam, kapan keluar, dan posisi tepat map di rak sehingga akuntabilitas pergerakan berkas terjaga ketat."
  },
  {
    "id": "FSAR4305-41",
    "number": 41,
    "module": "Modul 9: Masa Depan Manajemen Informasi Kesehatan, Analitik Klinis, dan Patient Portal",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Rekam Medis, KECUALI ...",
    "options": {
      "A": "Pihak yang dilarang melihat hasil pemeriksaan laboratorium kesehatannya sendiri sepanjang hidup.",
      "B": "Duplicate medical records adalah musuh nomor satu keselamatan pasien di manajemen informasi kesehatan.",
      "C": "Manipulasi rekam medis (\"spoliation/backdating\") adalah pelanggaran fatal etika kesehatan dan hukum pidana.",
      "D": "Hak akses ke sistem RME hanya sah atas dasar kebutuhan tugas layanan langsung (\"need-to-know / treatment-payment-operations\").",
      "E": "Pengendalian fisik ketat dan pemakaian Tracer mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena berdasarkan prinsip hak informasi pasien dalam undang-undang kesehatan, pasien justru berhak memperoleh informasi dan salinan ringkasan riwayat pemeriksaan medis dirinya sendiri. Keempat pernyataan lainnya benar karena kepemilikan dua atau lebih nomor rekam medis bagi satu pasien menyebabkan dokter tidak melihat riwayat alergi atau obat sebelumnya sehingga berisiko memicu kesalahan terapi fatal, mengubah atau memundurkan tanggal catatan klinis merusak integritas alat bukti sah, mengaburkan penanganan medis sesungguhnya, dan melanggar sumpah profesi serta KUHP, penggunaan akun RME oleh pegawai yang tidak merawat atau memproses administrasi pasien terkait merupakan pelanggaran privasi berdasarkan log audit akses, dan kartu pelacak (tracer/outguide) mencatat siapa peminjam, kapan keluar, dan posisi tepat map di rak sehingga akuntabilitas pergerakan berkas terjaga ketat."
  },
  {
    "id": "FSAR4305-42",
    "number": 42,
    "module": "Modul 9: Masa Depan Manajemen Informasi Kesehatan, Analitik Klinis, dan Patient Portal",
    "prompt": "Dalam mendukung \"Clinical Decision Support System (CDSS / Sistem Pendukung Keputusan Klinis)\" berbasis data RME dan AI kesehatan, rekam medis yang terstruktur rapi (bukan sekadar ketikan narasi bebas tidak seragam) memungkinkan sistem komputer melakukan tindakan penyelamatan pasien berupa ...",
    "options": {
      "A": "menghentikan tugas berbagai dokter ahli bedah dan perawat di rumah sakit secara total, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "memberikan peringatan otomatis real-time (pop-up alert) kepada dokter apabila meresepkan obat yang bertabrakan berbahaya dengan riwayat alergi pasien, dosis melebihi batas fungsi ginjal pasien, atau potensi interaksi antar-obat fatal",
      "C": "menetapkan tarif biaya berobat sepihak tanpa menginformasikan kepada pasien maupun BPJS, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "mengirimkan berbagai hasil pemeriksaan HIV atau kejiwaan pasien ke grup pesan publik keluarga luas otomatis, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "mengubah diagnosis dokter tanpa persetujuan maupun pengetahuan tenaga medis pemeriksa, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha"
    },
    "correctAnswer": "B",
    "explanation": "Kualitas input terstruktur (kode alergi, kode obat, hasil lab LOINC) di dalam RME menjadikan arsip klinis bekerja aktif mencegah kesalahan medis fatal pada detik layanan."
  },
  {
    "id": "FSAR4305-43",
    "number": 43,
    "module": "Modul 9: Masa Depan Manajemen Informasi Kesehatan, Analitik Klinis, dan Patient Portal",
    "prompt": "Mengapa peran \"Data Governance & Master Patient Index Stewardship\" di era RME terfederasi nasional semakin kritis untuk mengatasi masalah \"Patient Matching Errors\" (salah menggabungkan dua pasien berbeda yang kebetulan namanya mirip atau memecah satu pasien menjadi banyak profil)?",
    "options": {
      "A": "karena satu orang pasien boleh memakai lima belas nama samaran berbeda di rumah sakit, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "karena salah pencocokan profil pasien jarang berpengaruh pada keselamatan pemberian transfusi darah atau obat, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "karena menggabungkan profil dua orang berbeda atau gagal menautkan riwayat alergi pasien antar-klinik dapat langsung memicu kesalahan pengobatan atau prosedur fatal maupun pembocoran privasi data medis ke orang yang keliru",
      "D": "sebab sistem komputer rumah sakit hanya boleh menyimpan maksimal seribu nama pasien per kota, melalui verifikasi berkas berkala oleh pelaksana tata usaha sebelum tahap pemindahan",
      "E": "karena NIK KTP dilarang dipakai dalam verifikasi pendaftaran pasien peserta jaminan kesehatan nasional, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "C",
    "explanation": "Data stewardship dan verifikasi unik identitas ganda (NIK + tanggal lahir + nama ibu kandung / biometrik) menjaga integritas 1 pasien = 1 rekod akurat lintas fasyankes."
  },
  {
    "id": "FSAR4305-44",
    "number": 44,
    "module": "Modul 9: Masa Depan Manajemen Informasi Kesehatan, Analitik Klinis, dan Patient Portal",
    "prompt": "Dalam riset besar \"Big Data Medis dan Pengembangan AI Diagnostik\" menggunakan jutaan berkas RME historis rumah sakit, kaidah etis dan hukum sebelum dataset diserahkan ke tim peneliti data adalah ...",
    "options": {
      "A": "menyerahkan salinan tabel basis data mentah lengkap nama lengkap, alamat rumah, NIK, dan nomor HP pasien secara terbuka kepada peneliti luar maupun vendor swasta, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "membiarkan tim AI mengunggah langsung hasil pemindaian foto rontgen yang masih tercetak jelas nama lengkap pasiennya ke situs web kompetisi publik, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "menolak berbagai penelitian kesehatan selamanya meski untuk penemuan obat penyembuh kanker atau wabah menular",
      "D": "melakukan proses de-identifikasii/anonimisasi menyeluruh pada data klinis maupun gambar medis, memperoleh persetujuan kelaikan etik dan kontrak kerahasiaan mengikat",
      "E": "memalsukan hasil laboratorium agar model AI terlihat umumnya berhasil sempurna, berdasarkan pola penataan fisik penyimpanan konvensional"
    },
    "correctAnswer": "D",
    "explanation": "Pemanfaatan sekunder data kesehatan untuk inovasi ilmiah harus melalui tata kelola etik penelitian, de-identifikasii kuat agar pasien tidak dapat dilacak balik (\"re-identification risk\"), dan pengawasan komite etik."
  },
  {
    "id": "FSAR4305-45",
    "number": 45,
    "module": "Modul 1: Konsep Dasar, Fungsi, dan Nilai Guna Rekam Medis",
    "prompt": "\"Rekam medis bukan sekadar catatan tagihan atau bukti administratif rumah sakit, melainkan dokumen hukum dan ilmiah yang merekam siapa, apa, mengapa, di mana, dan bagaimana pelayanan klinis diberikan kepada pasien\" merupakan gagasan klasik dari ...",
    "options": {
      "A": "Florence Nightingale dan Clara Barton",
      "B": "Avedis Donabedian dan Edward Deming",
      "C": "Edna K. Huffman",
      "D": "Hildegard Peplau dan Virginia Henderson",
      "E": "Lawrence Weed dan Reed Gardner dalam informatika"
    },
    "correctAnswer": "C",
    "explanation": "Edna K. Huffman dalam karya fundamentalnya Health Information Management merumuskan fungsi rekam medis berbasis pertanyaan mendasar (who, what, why, where, when, how) sebagai dokumen klinis, hukum, dan ilmiah yang autentik. Tokoh lainnya berfokus pada keperawatan dasar, mutu layanan kesehatan secara umum, atau inovasi pencatatan berorientasi masalah."
  },
  {
    "id": "FSAR4305-46",
    "number": 46,
    "module": "Modul 3: Struktur Isi, Formulir Klinis, dan Penjaminan Mutu Rekam Medis",
    "prompt": "\"Catatan medis harus diorganisasi berpusat pada daftar masalah klinis pasien secara terstruktur (Problem-Oriented Medical Record dengan format SOAP: Subjective, Objective, Assessment, Plan) agar penalaran klinis antarprofesi mudah ditelusuri\" tersebut diperkenalkan oleh ...",
    "options": {
      "A": "Archibald Cochrane dan David Sackett",
      "B": "Ignaz Semmelweis dan Joseph Lister",
      "C": "Abraham Flexner dan William Osler",
      "D": "Lawrence L. Weed",
      "E": "R.A.W. Rhodes dan Christopher Hood"
    },
    "correctAnswer": "D",
    "explanation": "Lawrence L. Weed memperkenalkan sistem Problem-Oriented Medical Record (POMR) beserta format SOAP untuk menstrukturkan alur berpikir dokter dan perawat berdasarkan daftar masalah pasien secara kronologis dan terukur. Tokoh lain dikenal sebagai pelopor kedokteran berbasis bukti, antisepsis klinis, pendidikan kedokteran modern, dan administrasi publik."
  },
  {
    "id": "FSAR4305-47",
    "number": 47,
    "module": "Modul 1-9: Analisis Kasus Terpadu Rekam Medis & Kearsipan Kesehatan",
    "prompt": "Di sebuah Puskesmas daerah banjir, ruang arsip rekam medis kertas terendam air luapan sungai setinggi setengah meter malam tadi, namun sebagian besar kartu berobat aktif 2 tahun terakhir sudah mulai tercatat di aplikasi RME dasar sementara berkas kertas lama tahun 2015–2023 terendam basah. Tindakan penyelamatan darurat dan pemulihan paling tepat berdasar kaidah kearsipan rekam medis adalah ...",
    "options": {
      "A": "langsung membakar berbagai berkas basah tahun 2015–2023 di halaman belakang puskesmas sore ini juga tanpa pendataan maupun berita acara",
      "B": "mengamankan keselamatan staf & kelistrikan, mengevakuasi berkas kertas basah sesuai triase prioritas, memastikan cadangan RME aman untuk operasional layanan darurat harian",
      "C": "menjemur berbagai map pasien terbuka lebar di pagar pinggir jalan raya umum sehingga nama penyakit warga terbaca orang yang lewat",
      "D": "menggunakan pemanas setrika listrik bersuhu tinggi pada tiap lembar kertas basah agar cepat kering, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "membuang berkas basah ke aliran sungai setelah air banjir surut agar puskesmas bersih, dengan memprioritaskan temu balik dokumen secara manual"
    },
    "correctAnswer": "B",
    "explanation": "Penyelamatan darurat arsip rekam medis tetap harus menjaga rahasia privasi pasien (area pengeringan tertutup aman) serta mendokumentasikan secara sah kerusakan akibat force majeure bencana."
  },
  {
    "id": "FSAR4305-48",
    "number": 48,
    "module": "Modul 1-9: Analisis Kasus Terpadu Rekam Medis & Kearsipan Kesehatan",
    "prompt": "Dari pernyataan-pernyataan tentang Rekam Medis berikut ini, manakah yang KELIRU atau tidak sesuai dengan prinsip BMP?",
    "options": {
      "A": "Duplicate medical records adalah musuh nomor satu keselamatan pasien di manajemen informasi kesehatan.",
      "B": "Hak akses ke sistem RME hanya sah atas dasar kebutuhan tugas layanan langsung (\"need-to-know / treatment-payment-operations\").",
      "C": "Pasien menjadi tidak perlu lagi membawa kartu identitas saat berobat ulang.",
      "D": "Pengendalian fisik ketat dan pemakaian Tracer mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga.",
      "E": "Upcoding merupakan kecurangan (fraud) layanan kesehatan yang merugikan dana publik JKN dan merusak validitas data statistik penyakit nasional."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena sistem penomoran unik masih mewajibkan verifikasi identitas resmi seperti KTP atau kartu pasien untuk mencocokkan tepat satu berkas rekam medis tanpa tertukar dengan pasien bernama mirip. Keempat pernyataan lainnya benar karena kepemilikan dua atau lebih nomor rekam medis bagi satu pasien menyebabkan dokter tidak melihat riwayat alergi atau obat sebelumnya sehingga berisiko memicu kesalahan terapi fatal, penggunaan akun RME oleh pegawai yang tidak merawat atau memproses administrasi pasien terkait merupakan pelanggaran privasi berdasarkan log audit akses, kartu pelacak (tracer/outguide) mencatat siapa peminjam, kapan keluar, dan posisi tepat map di rak sehingga akuntabilitas pergerakan berkas terjaga ketat, dan menaikkan kode keparahan diagnosis melampaui kondisi klinis nyata menimbulkan klaim pembiayaan palsu sekaligus mendistorsi peta statistik morbiditas negara."
  },
  {
    "id": "FSAR4305-49",
    "number": 49,
    "module": "Modul 1-9: Analisis Kasus Terpadu Rekam Medis & Kearsipan Kesehatan",
    "prompt": "Sebuah klinik spesialis besar ingin memusnahkan 15.000 berkas rekam medis kertas pasien rawat jalan tahun 2012–2016 yang sudah masuk masa inaktif melebihi batas retensi, tetapi belum membentuk Panitia Penilai/Pemusnah maupun menyusun Daftar Pertelaan Rekam Medis. Langkah prosedural benar yang harus ditempuh klinik sebelum eksekusi penghancuran dilakukan adalah ...",
    "options": {
      "A": "langsung menjual berbagai 15.000 map itu ke tukang loak kertas bekas minggu ini supaya lemari klinik kosong",
      "B": "membakar sendiri di halaman parkir pada hari Minggu malam tanpa saksi maupun catatan daftar nomor RM apa yang dimusnahkan",
      "C": "menyerahkan berbagai 15.000 map tersebut ke rumah sakit pemerintah tanpa surat apa pun, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "melakukan pemilahan retensi & pengecekan tidak adanya berkas bersengketa/legal hold, menyisihkan berkas ringkasan medis/data esensial yang wajib tetap dipertahankan, membuat Daftar Pertelaan Arsip/Rekam Medis yang akan dimusnahkan, membentuk Tim Pemusnah atas persetujuan pimpinan fasyankes, dan melaksanakan penghancuran total tak terbaca disertai Berita Acara Pemusnahan sah",
      "E": "mengganti sampul sebagian besar 15.000 map tersebut agar terlihat seperti pasien baru tahun ini, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional"
    },
    "correctAnswer": "D",
    "explanation": "Prosedur penyusutan berdaftar dan berberita acara memastikan akuntabilitas bila kelak pasien dari tahun 2014 datang menanyakan jejak berkasnya."
  },
  {
    "id": "FSAR4305-50",
    "number": 50,
    "module": "Modul 1-9: Analisis Kasus Terpadu Rekam Medis & Kearsipan Kesehatan",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Rekam Medis, KECUALI ...",
    "options": {
      "A": "Duplicate medical records adalah musuh nomor satu keselamatan pasien di manajemen informasi kesehatan.",
      "B": "Manipulasi rekam medis (\"spoliation/backdating\") adalah pelanggaran fatal etika kesehatan dan hukum pidana.",
      "C": "Hak akses ke sistem RME hanya sah atas dasar kebutuhan tugas layanan langsung (\"need-to-know / treatment-payment-operations\").",
      "D": "Pengendalian fisik ketat dan pemakaian Tracer mencegah kehilangan, perusakan, maupun intipan tidak sah atas informasi klinis sensitif warga.",
      "E": "Analisis kualitatif berarti membuang berbagai lembar laboratorium yang nilainya normal."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena lembar hasil pemeriksaan normal tetap merupakan bukti klinis penyingkiran diagnosis sehingga analisis kualitatif justru menilai konsistensi, kejelasan informasi, dan kelayakan hukum dokumentasi. Keempat pernyataan lainnya benar karena kepemilikan dua atau lebih nomor rekam medis bagi satu pasien menyebabkan dokter tidak melihat riwayat alergi atau obat sebelumnya sehingga berisiko memicu kesalahan terapi fatal, mengubah atau memundurkan tanggal catatan klinis merusak integritas alat bukti sah, mengaburkan penanganan medis sesungguhnya, dan melanggar sumpah profesi serta KUHP, penggunaan akun RME oleh pegawai yang tidak merawat atau memproses administrasi pasien terkait merupakan pelanggaran privasi berdasarkan log audit akses, dan kartu pelacak (tracer/outguide) mencatat siapa peminjam, kapan keluar, dan posisi tepat map di rak sehingga akuntabilitas pergerakan berkas terjaga ketat."
  }
];
