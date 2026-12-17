import { Question } from '../../types/exam';

export const FSAR4407_QUESTIONS: Question[] = [
  {
    "id": "FSAR4407-01",
    "number": 1,
    "module": "Modul 1: Paradigma Pemeliharaan dan Pengamanan Arsip dalam UU Kearsipan",
    "prompt": "Berdasarkan Undang-Undang Nomor 43 Tahun 2009 tentang Kearsipan, kedudukan \"Pemeliharaan Arsip\" di antara pilar pengelolaan arsip dinamis (di samping penciptaan, penggunaan, dan penyusutan) memiliki cakupan terpadu yang meliputi ...",
    "options": {
      "A": "pemberkasan arsip aktif, penataan arsip inaktif, penyimpanan arsip, alih media arsip, serta pengamanan dan perlindungan guna menjaga keautentikan, keutuhan, keamanan, dan keselamatan arsip",
      "B": "hanya kegiatan menyapu lantai gudang penyimpanan dan mengganti bohlam lampu ruang baca satu bulan sekali, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "proses pemusnahan langsung berbagai berkas yang berusia di atas lima tahun untuk mengosongkan lemari besi, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "kegiatan penulisan ringkasan buku sejarah populer dan penyelenggaraan upacara peresmian pameran foto, dengan memprioritaskan temu balik dokumen secara manual",
      "E": "hanya pengadaan perangkat lunak persuratan elektronik tanpa memperhatikan pengamanan ruang fisik dan penyimpanan cadangan, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal"
    },
    "correctAnswer": "A",
    "explanation": "Pemeliharaan arsip bukan sekadar \"menaruh boks di gudang\", melainkan kesatuan langkah teknis fisik-digital dan manajerial pengamanan agar rekaman bukti tetap utuh, autentik, aman, dan terbaca sepanjang usia retensinya."
  },
  {
    "id": "FSAR4407-02",
    "number": 2,
    "module": "Modul 1: Paradigma Pemeliharaan dan Pengamanan Arsip dalam UU Kearsipan",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Pengamanan arsip menyeluruh\n(2) Business Impact Analysis (BIA)\n(3) Quality Control (QC) ketat dalam alih media\n\nKolom II:\n(a) mencegah cacat klasik proyek digitalisasi masif seperti halaman terpotong atau resolusi kabur\n(b) menjaga tiga pilar CIA triad (Confidentiality, Integrity, dan Availability) dalam konteks kearsipan\n(c) memastikan hanya arsip penopang kelangsungan hidup organisasi yang masuk program proteksi ganda arsip vital\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(b), (2)–(c), dan (3)–(a)",
      "C": "(1)–(a), (2)–(c), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "B",
    "explanation": "Pasangan yang tepat: (1) Pengamanan arsip menyeluruh dengan (b) menjaga tiga pilar CIA triad (Confidentiality, Integrity, dan Availability) dalam konteks kearsipan; (2) Business Impact Analysis (BIA) dengan (c) memastikan hanya arsip penopang kelangsungan hidup organisasi yang masuk program proteksi ganda arsip vital; dan (3) Quality Control (QC) ketat dalam alih media dengan (a) mencegah cacat klasik proyek digitalisasi masif seperti halaman terpotong atau resolusi kabur."
  },
  {
    "id": "FSAR4407-03",
    "number": 3,
    "module": "Modul 1: Paradigma Pemeliharaan dan Pengamanan Arsip dalam UU Kearsipan",
    "prompt": "Empat sifat hakiki arsip (authenticity, reliability, integrity, useability) yang tercantum dalam standar manajemen rekod ISO 15489 terancam runtuh seketika apabila aspek pemeliharaan dan pengamanan gagal mencegah kejadian berikut ...",
    "options": {
      "A": "penataan berkas ke dalam folder bebas asam berlabel kode klasifikasi dan pemutakhiran daftar arsip tiap semester, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana, sekaligus dilaksanakan berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "penyimpanan salinan cadangan digital terenkripsi di peladen terpisah secara geografis dengan pemeriksaan checksum rutin, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "hilangnya halaman lampiran penting akibat tidak adanya kendali peminjaman, modifikasi isi berkas elektronik tanpa audit trail, pelapukan parah karena jamur ruang lembap, atau kebocoran dokumen rahasia negara kepada pihak tak berhak",
      "D": "pemindahan arsip inaktif yang telah habis masa aktifnya disertai Berita Acara Pemindahan yang ditandatangani pimpinan, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "E": "penggunaan sarung tangan nitril bebas bedak ketika memindahkan koleksi negatif film foto bersejarah di laboratorium, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "C",
    "explanation": "Setiap celah pengamanan—baik kehilangan fisik halaman, pemalsuan digital tanpa log, maupun pelapukan biologis—langsung merusak nilai arsip sebagai alat bukti sah yang andal."
  },
  {
    "id": "FSAR4407-04",
    "number": 4,
    "module": "Modul 1: Paradigma Pemeliharaan dan Pengamanan Arsip dalam UU Kearsipan",
    "prompt": "Mengapa tanggung jawab \"Pemeliharaan dan Pengamanan Arsip\" tidak baru dimulai ketika berkas masuk ke gedung Lembaga Kearsipan Statis, melainkan sudah menjadi kewajiban melekat sejak berkas diciptakan di Unit Pengolah?",
    "options": {
      "A": "karena berbagai berkas di Unit Pengolah sebenarnya jarang dipakai bekerja sehari-hari oleh pegawai teknis, tanpa mengaitkan isi berkas dengan konteks transaksi pencipta arsip yang bersangkutan",
      "B": "sebab arsip statis tidak memerlukan pemeliharaan lingkungan apabila sudah dirawat baik pada tahun pertama penciptaannya, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "karena undang-undang melarang Unit Pengolah meminjam kembali berkas yang sudah dimasukkan ke dalam map gantung, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "sebab sebagian besar kerusakan permanen dan kehilangan/kebocoran arsip bernilai tinggi justru terjadi di meja kerja atau peladen harian unit pengolah akibat penanganan ceroboh, penggunaan selotip/staples besi, akun tanpa pengamanan, atau ketiadaan proteksi arsip vital",
      "E": "karena Lembaga Kearsipan hanya menerima dokumen yang telah berumur seratus tahun dari kantor kementerian pusat, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha"
    },
    "correctAnswer": "D",
    "explanation": "Kualitas keselamatan arsip ditentukan sepanjang siklus hidup (end-to-end): kerusakan di fase aktif (seperti lem selotip atau kertas buram asam) jauh lebih mahal atau mustahil dipulihkan di hilir."
  },
  {
    "id": "FSAR4407-05",
    "number": 5,
    "module": "Modul 1: Paradigma Pemeliharaan dan Pengamanan Arsip dalam UU Kearsipan",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Quality Control (QC) ketat dalam alih media\n(2) Prinsip Usability dalam pengamanan\n(3) QC ketat\n\nKolom II:\n(a) merancang sistem pengamanan cerdas yang ramah alur kerja sehingga jalur aman menjadi jalur termudah bagi pegawai\n(b) mencegah cacat klasik proyek digitalisasi masif\n(c) mencegah cacat klasik proyek digitalisasi masif seperti halaman terpotong atau resolusi kabur\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(b), (2)–(a), dan (3)–(c)",
      "D": "(1)–(b), (2)–(c), dan (3)–(a)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "E",
    "explanation": "Pasangan yang tepat: (1) Quality Control (QC) ketat dalam alih media dengan (c) mencegah cacat klasik proyek digitalisasi masif seperti halaman terpotong atau resolusi kabur; (2) Prinsip Usability dalam pengamanan dengan (a) merancang sistem pengamanan cerdas yang ramah alur kerja sehingga jalur aman menjadi jalur termudah bagi pegawai; dan (3) QC ketat dengan (b) mencegah cacat klasik proyek digitalisasi masif."
  },
  {
    "id": "FSAR4407-06",
    "number": 6,
    "module": "Modul 2: Pengamanan Informasi Arsip Dinamis melalui SKKAAD dan Perlindungan Privasi",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) QC ketat\n(2) Keamanan menyeluruh\n(3) Pengamanan arsip menyeluruh\n\nKolom II:\n(a) menjaga tiga pilar CIA triad (Confidentiality, Integrity, dan Availability) dalam konteks kearsipan\n(b) mencegah cacat klasik proyek digitalisasi masif\n(c) menjaga CIA triad dalam konteks kearsipan\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(b), (2)–(c), dan (3)–(a)",
      "B": "(1)–(a), (2)–(b), dan (3)–(c)",
      "C": "(1)–(a), (2)–(c), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "A",
    "explanation": "Pasangan yang tepat: (1) QC ketat dengan (b) mencegah cacat klasik proyek digitalisasi masif; (2) Keamanan menyeluruh dengan (c) menjaga CIA triad dalam konteks kearsipan; dan (3) Pengamanan arsip menyeluruh dengan (a) menjaga tiga pilar CIA triad (Confidentiality, Integrity, dan Availability) dalam konteks kearsipan."
  },
  {
    "id": "FSAR4407-07",
    "number": 7,
    "module": "Modul 2: Pengamanan Informasi Arsip Dinamis melalui SKKAAD dan Perlindungan Privasi",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pemeliharaan dan Pengamanan Arsip:\n(1) Pengamanan fisik hanya berlaku pada kertas kuno sedangkan pengamanan informasi khusus untuk gedung kantor pusat.\n(2) Keamanan menyeluruh menjaga CIA triad dalam konteks kearsipan: Confidentiality (akses sah SKKAAD/PDP), Integrity (keautentikan tak terubah), dan Availability/Safety (keselamatan fisik-digital jangka panjang).\n(3) Peta besar tidak perlu dideskripsikan skala maupun tahun pembuatannya selama gambarnya terlihat berwarna biru.\n(4) Keamanan yang menyiksa produktivitas kerja selalu mengundang pegawai berimprovisasi memakai jalur tidak aman (\"shadow IT\").\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(2) dan (4)",
      "C": "(1) dan (3)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang benar yaitu (2) pengelolaan arsip yang aman menyeimbangkan larangan bocornya data rahasia, perlindungan dari pemalsuan atau kerusakan berkas, serta kepastian arsip tetap dapat diakses tepat waktu oleh pemegang hak; (4) aturan keamanan yang kaku tanpa menyediakan solusi alternatif kerja yang cepat akan mendorong staf memindahkan fail dinas ke akun surel pribadi atau aplikasi percakapan liar demi mengejar tenggat tugas. Sebaliknya, yang keliru adalah (1) pengamanan arsip wajib diterapkan serempak mencakup keamanan fisik gedung/depot sekaligus keamanan isi informasi beserta kontrol akses terhadap seluruh rekaman aktif, inaktif, maupun statis di seluruh unit; (3) skala peta, tahun pembuatan, pembuat survei, serta koordinat wilayah justru merupakan metadata utama keabsahan arsip kartografi dalam pembuktian tata ruang maupun sengketa batas aset."
  },
  {
    "id": "FSAR4407-08",
    "number": 8,
    "module": "Modul 2: Pengamanan Informasi Arsip Dinamis melalui SKKAAD dan Perlindungan Privasi",
    "prompt": "Sebuah dokumen \"Rancangan Soal Ujian Negara / Dokumen Penawaran Tender Konstruksi\" berklasifikasi sangat sensitif sebelum hari pelaksanaan, namun segera setelah pengumuman pemenang lelang atau selesainya ujian, dokumen tersebut berubah menjadi terbuka untuk akuntabilitas publik. Mekanisme SKKAAD untuk menyesuaikan perubahan derajat kerahasiaan seiring waktu disebut ...",
    "options": {
      "A": "pemusnahan seketika di tempat (instant shredding), melalui verifikasi berkas berkala oleh pelaksana tata usaha sebelum tahap pemindahan",
      "B": "privatisasi permanen abadi (eternal classification), dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "penurunan tingkat klasifikasi keamanan / deklasifikasi sesuai batas waktu atau pemicu peristiwa yang ditetapkan pimpinan pencipta",
      "D": "penghapusan riwayat pencipta dokumen (provenance erasure), mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "E": "alih media resolusi rendah tanpa registrasi daftar arsip, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha"
    },
    "correctAnswer": "C",
    "explanation": "Kerahasiaan tidak boleh abadi membabi-buta! Deklasifikasi terencana menjamin informasi rahasia sementara pada waktunya dibuka kembali guna mendukung keterbukaan informasi dan riset sejarah."
  },
  {
    "id": "FSAR4407-09",
    "number": 9,
    "module": "Modul 2: Pengamanan Informasi Arsip Dinamis melalui SKKAAD dan Perlindungan Privasi",
    "prompt": "Dalam rangka melindungi data pribadi pegawai, pasien, atau warga penerima bantuan sesuai Undang-Undang Pelindungan Data Pribadi (UU PDP) saat menyusun Daftar Arsip Dinamis maupun melayani permintaan akses dokumen campuran oleh pemohon informasi publik, teknik pengamanan informasi yang tepat adalah ...",
    "options": {
      "A": "menolak berbagai permintaan dokumen meskipun 95% isinya merupakan informasi anggaran publik yang wajib terbuka, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "B": "mencoret langsung naskah asli dengan spidol hitam permanen sehingga informasi NIK atau alamat asli hilang dari arsip negara, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "menyerahkan berbagai fotokopi berkas lengkap beserta NIK, nomor rekening, dan alamat rumah korban kepada pemohon umum, dengan memprioritaskan temu balik dokumen secara manual",
      "D": "melakukan penyamaran/penghitaman atas butir data pribadi yang dikecualikan HANYA pada salinan akses/eksemplar turunan yang diserahkan kepada pemohon, sambil menjaga naskah induk asli tetap utuh",
      "E": "mengunggah berbagai berkas mentah ke portal internet terbuka agar pemohon memilih sendiri bagian yang boleh dibaca, berdasarkan pola penataan fisik penyimpanan konvensional"
    },
    "correctAnswer": "D",
    "explanation": "Redaksi pada salinan akses (dan tidak pernah merusak fisik asli!) memungkinkan badan publik memenuhi transparansi informasi anggaran/kebijakan secara bersamaan dengan ketaatan mutlak terhadap UU PDP."
  },
  {
    "id": "FSAR4407-10",
    "number": 10,
    "module": "Modul 2: Pengamanan Informasi Arsip Dinamis melalui SKKAAD dan Perlindungan Privasi",
    "prompt": "Siapakah pihak yang bertanggung jawab langsung mengaudit serta memperbarui \"Daftar Hak Akses Pengguna (User Access Matrix)\" di ruang simpan maupun sistem kearsipan elektronik ketika terjadi mutasi, promosi, atau pensiunnya pegawai?",
    "options": {
      "A": "pegawai yang baru pensiun tersebut dibiarkan tetap memegang kunci lemari dan akses akun daring sebagai bentuk penghargaan jasa, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "petugas kantin gedung yang mengenal hampir berbagai wajah pegawai di lingkungan kantor pusat, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "setiap pegawai baru otomatis diberikan hak akses tertinggi \"Super Administrator\" agar mudah membantu rekan kerja, dengan memprioritaskan temu balik dokumen secara manual",
      "D": "audit hak akses cukup dilakukan sepuluh tahun sekali saat mengganti sistem operasi komputer kantor secara massal, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "pengelola Unit Kearsipan bersama Unit Kepegawaian dan Administrator TI sistem segera mencabut atau menyesuaikan hak akses fisik maupun akun digital paling lambat pada hari efektif mutasi/berhentinya pegawai"
    },
    "correctAnswer": "E",
    "explanation": "Ancaman kebocoran informasi terbesar sering berasal dari dalam (insider threat / orphaned accounts)—hak akses bekas pegawai atau staf mutasi yang terlambat dicabut."
  },
  {
    "id": "FSAR4407-11",
    "number": 11,
    "module": "Modul 3: Program Pelindungan dan Pengamanan Arsip Vital",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pemeliharaan dan Pengamanan Arsip:\n(1) Identifikasi berbasis analisis dampak bisnis (Business Impact Analysis) memastikan hanya arsip penopang kelangsungan hidup organisasi yang masuk program proteksi ganda dan selalu dimutakhirkan salinan mutakhirnya.\n(2) Saat listrik padam, jaringan internet putus, dan akses kantor lumpuh pascabencana, disaster kit siap pakai + salinan cetak peta lokasi boks & nomor kontak darurat menjadi penyelamat nyata.\n(3) Karantina seketika memutus penularan ke ratusan ribu koleksi sehat di depot, sementara freezing/anoxia membasmi telur hingga serangga dewasa secara tuntas tanpa meninggalkan residu kimia pada kertas.\n(4) Cakram optik harus diolesi minyak pelumas mesin sebelum dimasukkan ke dalam pemutar optik komputer modern.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1), (2), dan (3)",
      "B": "(1) dan (2)",
      "C": "(1) dan (3)",
      "D": "(2) dan (4)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "A",
    "explanation": "Pernyataan yang benar yaitu (1) memusatkan biaya lemari tahan api dan replikasi jarak jauh pada berkas berdampak kelangsungan operasi mencegah pemborosan anggaran akibat memperlakukan seluruh tumpukan berkas rutin sebagai arsip vital; (2) peralatan tanggap darurat beserta rencana lokasi evakuasi cetak memungkinkan tim penanggulangan bencana langsung mengevakuasi arsip vital ketika seluruh server gedung mati; (3) memisahkan berkas baru atau terinfeksi di ruang karantina mencegah rayap serta jamur menyebar, sedangkan pengendalian suhu beku atau ruang hampa oksigen ramah bagi serat kertas maupun keselamatan petugas. Sebaliknya, yang keliru adalah (4) mengoleskan minyak atau cairan kimia merusak lapisan reflektif dan pembiasan laser pada cakram optik; perawatan benar adalah memegang tepi cakram, menjaga bebas goresan, dan memigrasikan isinya ke repositori terjaga."
  },
  {
    "id": "FSAR4407-12",
    "number": 12,
    "module": "Modul 3: Program Pelindungan dan Pengamanan Arsip Vital",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pemeliharaan dan Pengamanan Arsip:\n(1) Checksum kriptografis (SHA-256/SHA-512) bertindak sebagai segel integritas digital (fixity).\n(2) Pengamanan fisik hanya berlaku pada kertas kuno sedangkan pengamanan informasi khusus untuk gedung kantor pusat.\n(3) Peta besar tidak perlu dideskripsikan skala maupun tahun pembuatannya selama gambarnya terlihat berwarna biru.\n(4) Cakram optik harus diolesi minyak pelumas mesin sebelum dimasukkan ke dalam pemutar optik komputer modern.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(2), (3), dan (4)",
      "C": "(1) dan (3)",
      "D": "(2) dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang keliru adalah (2) pengamanan arsip wajib diterapkan serempak mencakup keamanan fisik gedung/depot sekaligus keamanan isi informasi beserta kontrol akses terhadap seluruh rekaman aktif, inaktif, maupun statis di seluruh unit; (3) skala peta, tahun pembuatan, pembuat survei, serta koordinat wilayah justru merupakan metadata utama keabsahan arsip kartografi dalam pembuktian tata ruang maupun sengketa batas aset; (4) mengoleskan minyak atau cairan kimia merusak lapisan reflektif dan pembiasan laser pada cakram optik; perawatan benar adalah memegang tepi cakram, menjaga bebas goresan, dan memigrasikan isinya ke repositori terjaga. Sebaliknya, pernyataan yang tepat yaitu (1) perbandingan berkala nilai hash saat masuk repositori dengan hasil pemindaian terbaru langsung membuktikan apakah suatu berkas elektronik tetap identik atau mengalami korupsi bit serta perubahan tidak sah."
  },
  {
    "id": "FSAR4407-13",
    "number": 13,
    "module": "Modul 3: Program Pelindungan dan Pengamanan Arsip Vital",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pemeliharaan dan Pengamanan Arsip:\n(1) Paradigma pemeliharaan dan pengamanan abad ke-21 bersifat hibrida proporsional—ketahanan depot fisik dan ketahanan repositori digital berjalan berdampingan sesuai profil risiko aset informasi instansi.\n(2) Hukum laju reaksi Arrhenius berlaku keras pada bahan polimer/emulsi audiovisual: setiap penurunan suhu 5–10 °C dan kontrol RH ketat memperlambat laju pelapukan kimiawi secara eksponensial.\n(3) Pengamanan fisik hanya berlaku pada kertas kuno sedangkan pengamanan informasi khusus untuk gedung kantor pusat.\n(4) Peta besar tidak perlu dideskripsikan skala maupun tahun pembuatannya selama gambarnya terlihat berwarna biru.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(2) dan (4)",
      "C": "(1) dan (2)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan yang benar yaitu (1) lembaga modern tetap mengelola gabungan bukti kertas vital maupun rekaman sistem elektronik sehingga strategi pengamanan harus proporsional memadukan perlindungan fisik dan ketahanan siber; (2) suhu dan kelembapan tinggi mempercepat reaksi oksidasi dan peluruhan emulsi warna (vinegar syndrome), sedangkan pendinginan ruang simpan beriklim stabil memperpanjang usia simpan berlipat ganda. Sebaliknya, yang keliru adalah (3) pengamanan arsip wajib diterapkan serempak mencakup keamanan fisik gedung/depot sekaligus keamanan isi informasi beserta kontrol akses terhadap seluruh rekaman aktif, inaktif, maupun statis di seluruh unit; (4) skala peta, tahun pembuatan, pembuat survei, serta koordinat wilayah justru merupakan metadata utama keabsahan arsip kartografi dalam pembuktian tata ruang maupun sengketa batas aset."
  },
  {
    "id": "FSAR4407-14",
    "number": 14,
    "module": "Modul 3: Program Pelindungan dan Pengamanan Arsip Vital",
    "prompt": "Kesalahan pemilihan peralatan saat membeli \"Lemari Besi Tahan Api (Fire-Resistant Filing Cabinet)\" untuk melindungi arsip kertas vital dan media magnetik/elektronik (seperti pita backup atau disk) yang sering terjadi akibat kurang paham standar teknis UL (Underwriters Laboratories) adalah ...",
    "options": {
      "A": "memilih lemari besi tahan api berwarna abu-abu netral agar serasi dengan rak baja di sebelahnya, berdasarkan pola penataan fisik penyimpanan konvensional",
      "B": "menggunakan lemari kelas suhu kertas untuk menyimpan diska magnetik, kaset, atau cakram optik yang sebenarnya langsung meleleh/rusak parah jauh sebelum suhu mencapai 65 °C",
      "C": "meletakkan lemari besi tahan api di lantai dasar yang struktur pelat betonnya sanggup menahan bobot berat lemari, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "memeriksa masa segel karet pelindung air di pintu lemari secara berkala agar tetap rapat saat semprotan pemadam menyala",
      "E": "memisahkan lemari arsip vital keuangan dengan lemari penyimpanan cairan pembersih mudah terbakar, dengan memprioritaskan temu balik dokumen secara manual"
    },
    "correctAnswer": "B",
    "explanation": "Kertas mulai hangus di atas ~177 °C (Class 350), sedangkan media magnetik, film, dan perangkat penyimpan digital rusak permanen pada suhu ~52–65 °C serta kelembapan >80% sehingga wajib memakai media vault Class 125."
  },
  {
    "id": "FSAR4407-15",
    "number": 15,
    "module": "Modul 3: Program Pelindungan dan Pengamanan Arsip Vital",
    "prompt": "Pada saat terjadi perubahan/pembaruan pada arsip vital aktif (misalnya perubahan data mutasi induk rekening nasabah, perubahan sertifikat tanah setelah pemecahan persil, atau perubahan daftar pegawai aktif), pemeliharaan program arsip vital menuntut siklus ...",
    "options": {
      "A": "pembiaran salinan cadangan di lokasi off-site tetap memakai data lima tahun lalu agar hemat biaya pengiriman, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "penghancuran dokumen vital lama yang masih berlaku hukum agar ruang brankas terasa lebih lega, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "pencetakan ulang berbagai arsip vital ke atas kertas koran murah setiap hari Senin pagi, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "D": "pengubahan nama pemilik sertifikat pada salinan cadangan secara manual memakai cairan penghapus putih, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "pemutakhiran rutin dan terjadwal atas salinan cadangan sehingga versi yang berada di lokasi terpisah selalu mutakhir dan siap pakai menggantikan versi kerja harian apabila terjadi bencana"
    },
    "correctAnswer": "E",
    "explanation": "Cadangan arsip vital yang kedaluwarsa beberapa tahun tidak banyak membantu saat pemulihan bisnis; jadwal rotasi pemutakhiran cadangan (harian otomatis untuk digital, berkala terjadwal untuk fisik) adalah syarat mutlak."
  },
  {
    "id": "FSAR4407-16",
    "number": 16,
    "module": "Modul 4: Pemeliharaan Fisik, Lingkungan Depo, dan Pengendalian Hama Terpadu (IPM)",
    "prompt": "Dalam tata laksana pemeliharaan arsip kertas di ruang penyimpanan (baik Records Center maupun Depot Statis), mengapa seluruh boks arsip pada rak paling bawah dilarang keras diletakkan menempel langsung di atas lantai keramik atau beton?",
    "options": {
      "A": "untuk melindungi boks terbawah dari rembesan uap air kapiler lantai, genangan air saat banjir ringan/kebocoran pipa maupun proses pembersihan pel lantai",
      "B": "karena boks yang diletakkan langsung di atas lantai otomatis membuat warna huruf tinta di dalam berkas memudar dalam satu malam, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "sebab petugas kebersihan gedung wajib mengepel bagian dalam berbagai boks arsip menggunakan air sabun setiap pekan, dengan memprioritaskan temu balik dokumen secara manual",
      "D": "karena beban berat boks di lantai akan menghalangi pancaran sinyal satelit telepon genggam ke ruang sebelah",
      "E": "sebab aturan tata ruang melarang penggunaan rak baja berjarak lebih dari sepuluh sentimeter di atas lantai ruangan"
    },
    "correctAnswer": "A",
    "explanation": "Memberi celah minimal 15 cm di atas lantai (dan menjaga boks atas berjarak aman di bawah kepala sprinkler pemadam api serta jauh dari dinding luar lembap) merupakan standar fisik dasar perlindungan depot."
  },
  {
    "id": "FSAR4407-17",
    "number": 17,
    "module": "Modul 4: Pemeliharaan Fisik, Lingkungan Depo, dan Pengendalian Hama Terpadu (IPM)",
    "prompt": "Untuk memelihara ruang simpan arsip dari serangan serangga perusak kertas dan perekat (seperti rayap, gegat/silverfish, kecoak, serta kumbang buku) secara aman tanpa meracuni kesehatan arsiparis, prinsip utama metode \"Pengendalian Hama Terpadu (Integrated Pest Management / IPM)\" mengutamakan ...",
    "options": {
      "A": "penyemprotan insektisida kimia berbau keras ke berbagai permukaan boks arsip setiap dua minggu sekali",
      "B": "pencegahan sumber pakan dan jalur masuk, karantina koleksi masuk mencurigakan, pemantauan jebakan perekat",
      "C": "penempatan puluhan kapur barus (naftalena) terbuka di dalam setiap boks arsip tanpa ventilasi keluar",
      "D": "pemeliharaan kucing peliharaan di dalam lorong rak arsip statis sepanjang malam untuk memburu serangga kecil",
      "E": "penggunaan rak penyimpanan berbahan kayu lunak tanpa pelapis untuk menyelaraskan estetika ruang penyimpanan konvensional"
    },
    "correctAnswer": "B",
    "explanation": "Kapur barus (naftalena/paradichlorobenzene) maupun semprotan pestisida rutin meninggalkan residu beracun (karsinogenik bagi staf) serta merusak bahan koleksi; IPM mencegah kondisi hidup hama dan menangani infestasi secara terukur."
  },
  {
    "id": "FSAR4407-18",
    "number": 18,
    "module": "Modul 4: Pemeliharaan Fisik, Lingkungan Depo, dan Pengendalian Hama Terpadu (IPM)",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pemeliharaan dan Pengamanan Arsip:\n(1) Kebocoran akibat \"shadow IT / saluran informal\" diatasi dengan menyediakan saluran aman yang tetap praktis bagi pengguna disertai penandaan klasifikasi jelas dan literasi kesadaran keamanan pegawai.\n(2) Cakram optik harus diolesi minyak pelumas mesin sebelum dimasukkan ke dalam pemutar optik komputer modern.\n(3) Rekam medis tergolong data pribadi spesifik berisiko sangat tinggi menurut UU PDP dan kode etik kedokteran.\n(4) Pengamanan fisik hanya berlaku pada kertas kuno sedangkan pengamanan informasi khusus untuk gedung kantor pusat.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(2) dan (4)",
      "C": "(1) dan (3)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan yang benar yaitu (1) menghapus kebiasaan berbagi data melalui saluran informal menuntut perpaduan edukasi kesadaran risiko, pelabelan derajat rahasia dokumen yang mudah dilihat, dan fasilitas berbagi fail resmi yang nyaman dipakai; (3) kebocoran riwayat penyakit pasien berpotensi memicu diskriminasi kerja maupun kerugian martabat individu sehingga perlindungannya menuntut kendali hak akses ketat berbasis need-to-know. Sebaliknya, yang keliru adalah (2) mengoleskan minyak atau cairan kimia merusak lapisan reflektif dan pembiasan laser pada cakram optik; perawatan benar adalah memegang tepi cakram, menjaga bebas goresan, dan memigrasikan isinya ke repositori terjaga; (4) pengamanan arsip wajib diterapkan serempak mencakup keamanan fisik gedung/depot sekaligus keamanan isi informasi beserta kontrol akses terhadap seluruh rekaman aktif, inaktif, maupun statis di seluruh unit."
  },
  {
    "id": "FSAR4407-19",
    "number": 19,
    "module": "Modul 4: Pemeliharaan Fisik, Lingkungan Depo, dan Pengendalian Hama Terpadu (IPM)",
    "prompt": "Mengapa seluruh peralatan pengemas jangka panjang (folder dan boks arsip statis) maupun penyangga koleksi disarankan memakai bahan berkualitas arsip (bebas asam, bebas lignin, dan berpenyangga alkalis), sementara map karton manila murah atau kardus paket cokelat biasa berbahaya bagi pemeliharaan jangka panjang?",
    "options": {
      "A": "karena kardus paket cokelat memiliki warna yang terlalu seragam sehingga menyulitkan penghitungan jumlah boks, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "sebab map manila murah tidak bisa dilipat menjadi bentuk kotak persegi tanpa menggunakan lem semprot, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "C": "karena boks karton bebas asam otomatis dapat bertahan di dalam rendaman air banjir selama berminggu-minggu tanpa basah, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "sebab karton murah dan kardus komersial mengandung lignin serta asam tinggi yang bermigrasi menular ke dokumen di dalamnya, mempercepat penguningan dan kerapuhan kertas berharga yang tersentuh",
      "E": "karena map bebas asam tidak perlu diberi label identitas nomor boks maupun nama unit pencipta di bagian luar, berdasarkan pola penataan fisik penyimpanan konvensional"
    },
    "correctAnswer": "D",
    "explanation": "Migrasi asam membuat pembungkus murahan berubah menjadi \"racun lambat\" bagi arsip di dalamnya; sebaliknya kemasan berkualitas arsip membentuk mikroklimat penyangga pelindung yang awet puluhan tahun."
  },
  {
    "id": "FSAR4407-20",
    "number": 20,
    "module": "Modul 4: Pemeliharaan Fisik, Lingkungan Depo, dan Pengendalian Hama Terpadu (IPM)",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pemeliharaan dan Pengamanan Arsip:\n(1) Membungkus dokumen rahasia dengan penandaan mencolok di permukaan paling luar ibarat memasang target bagi pencuri informasi.\n(2) Peta besar tidak perlu dideskripsikan skala maupun tahun pembuatannya selama gambarnya terlihat berwarna biru.\n(3) Keamanan menyeluruh menjaga CIA triad dalam konteks kearsipan: Confidentiality (akses sah SKKAAD/PDP), Integrity (keautentikan tak terubah), dan Availability/Safety (keselamatan fisik-digital jangka panjang).\n(4) Cakram optik harus diolesi minyak pelumas mesin sebelum dimasukkan ke dalam pemutar optik komputer modern.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(1), (2), dan (3)",
      "D": "(2), (3), dan (4)",
      "E": "(2) dan (4)"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan yang keliru adalah (2) skala peta, tahun pembuatan, pembuat survei, serta koordinat wilayah justru merupakan metadata utama keabsahan arsip kartografi dalam pembuktian tata ruang maupun sengketa batas aset; (4) mengoleskan minyak atau cairan kimia merusak lapisan reflektif dan pembiasan laser pada cakram optik; perawatan benar adalah memegang tepi cakram, menjaga bebas goresan, dan memigrasikan isinya ke repositori terjaga. Sebaliknya, pernyataan yang tepat yaitu (1) amplop luar untuk pengiriman berkas sensitif cukup memakai segel tertutup aman tanpa label mencolok di sampul luar sementara penandaan derajat klasifikasi dicantumkan di lembar dalam serta catatan kontrol akses; (3) pengelolaan arsip yang aman menyeimbangkan larangan bocornya data rahasia, perlindungan dari pemalsuan atau kerusakan berkas, serta kepastian arsip tetap dapat diakses tepat waktu oleh pemegang hak."
  },
  {
    "id": "FSAR4407-21",
    "number": 21,
    "module": "Modul 5: Pengamanan Fisik Gedung, Pencegahan Kebakaran, dan Kesiapsiagaan Bencana",
    "prompt": "Cermati dua pernyataan berikut pada materi Pemeliharaan dan Pengamanan Arsip:\nPernyataan: QC ketat mencegah cacat klasik proyek digitalisasi masif: halaman ganda menempel terlewat (skipped page), tepi dokumen terpotong, resolusi kabur, atau hilangnya catatan pensil penting akibat kompresi biner 1-bit.\nAlasan: Keamanan menyeluruh menjaga CIA triad dalam konteks kearsipan: Confidentiality (akses sah SKKAAD/PDP), Integrity (keautentikan tak terubah), dan Availability/Safety (keselamatan fisik-digital jangka panjang).\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "C": "Pernyataan benar dan Alasan salah",
      "D": "Pernyataan salah dan Alasan benar",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "A",
    "explanation": "Kedua pernyataan benar secara terpisah—pemeriksaan kendali mutu digitalisasi mencegah halaman terlewat atau resolusi cacat, dan sistem keamanan menyeluruh menerapkan keseimbangan kerahasiaan, integritas, serta ketersediaan—tetapi tujuan teknis pengendalian mutu pindaian tidak disebabkan langsung oleh kerangka CIA triad."
  },
  {
    "id": "FSAR4407-22",
    "number": 22,
    "module": "Modul 5: Pengamanan Fisik Gedung, Pencegahan Kebakaran, dan Kesiapsiagaan Bencana",
    "prompt": "Mengapa penggunaan alat pemadam api serbuk kimia kering biasa (Dry Chemical Powder ABC) sangat TIDAK disarankan sebagai pemadam utama di ruang penyimpanan naskah arsip statis dan ruang server digital apabila masih ada pilihan alternatif pemadam gas bersih (clean agent) atau CO2/air terukur?",
    "options": {
      "A": "karena serbuk kimia kering tidak mampu memadamkan api yang berasal dari kertas ataupun kayu, berdasarkan pola penataan fisik penyimpanan konvensional",
      "B": "sebab partikel serbuk kimia kering bersifat sangat korosif, lengket menyerap lembap, merusak sirkuit elektronik peladen secara permanen",
      "C": "karena tabung alat pemadam serbuk kimia umumnya lebih ringan daripada tabung gas bersih bertekanan tinggi, dengan memprioritaskan temu balik dokumen secara manual",
      "D": "sebab semprotan serbuk kimia langsung membekukan air di dalam pipa bangunan hingga meledak",
      "E": "karena penggunaan serbuk kimia kering hanya diperbolehkan untuk memadamkan kebakaran kapal tanker minyak di tengah laut, sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "B",
    "explanation": "Serbuk monoamonium fosfat pada pemadam serbuk ABC menimbulkan korosi parah dan noda asam/basa permanen di permukaan kertas maupun komponen elektronik (meski untuk penyelamatan nyawa manusia jika api membesar tanpa alternatif, keselamatan jiwa selalu nomor satu)."
  },
  {
    "id": "FSAR4407-23",
    "number": 23,
    "module": "Modul 5: Pengamanan Fisik Gedung, Pencegahan Kebakaran, dan Kesiapsiagaan Bencana",
    "prompt": "Untuk mencegah risiko pencurian koleksi berharga dari dalam gedung Lembaga Kearsipan (yang ironisnya dalam banyak kasus pencurian arsip dunia justru dilakukan oleh pelaku orang dalam/staf atau peneliti terpercaya di ruang baca), pengendalian prosedural yang paling efektif memadukan ...",
    "options": {
      "A": "penutupan berbagai layanan akses peneliti secara permanen dan pelarangan staf memasuki depot sepanjang minggu, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "pembatasan sebagian besar nomor inventaris pada folder agar pencuri bingung memilih dokumen mana yang mahal, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "inventaris item lengkap disertai penandaan identifikasi arsip tak merusak, pemeriksaan catatan masuk-keluar item sebelum dan sesudah dibaca peneliti di meja baca, pemisahan akses rak tertutup",
      "D": "penggantian berbagai kamera pengawas CCTV ruang baca dengan cermin hias di sudut ruangan, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "pencabutan hak akses peneliti lokal sambil membuka pintu depot bebas hanya untuk wisatawan asing, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual"
    },
    "correctAnswer": "C",
    "explanation": "Pencuri arsip langka paling takut pada \"katalog item rinci dan audit keluar-masuk cepat\", karena ketidakhadiran satu lembar naskah langsung terlacak tepat waktu ke peminjam terakhirnya."
  },
  {
    "id": "FSAR4407-24",
    "number": 24,
    "module": "Modul 5: Pengamanan Fisik Gedung, Pencegahan Kebakaran, dan Kesiapsiagaan Bencana",
    "prompt": "Pada saat terjadi insiden bencana kebocoran air besar atau banjir yang membasahi puluhan rak arsip kertas, prinsip prioritas urutan tindakan Tim Tanggap Darurat Kearsipan pada 48 jam pertama pasca-izin masuk gedung dari otoritas keselamatan adalah ...",
    "options": {
      "A": "langsung membersihkan lantai ruangan dulu sementara berbagai berkas dibiarkan terendam dalam kotak plastik tertutup hangat selama seminggu, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "mengambil foto kerusakan untuk media sosial dahulu lalu menyerahkan berbagai berkas basah kepada petugas pengangkut sampah, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "C": "membuka berbagai sampul buku dengan paksa saat masih lembek berair sambil menjemurnya di atas aspal panas siang hari, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "D": "menstabilkan lingkungan segera, mengevakuasi terlebih dulu arsip vital & prioritas utama dari genangan, membilas lumpur lembut hanya jika perlu, lalu melakukan pengeringan udara bertahap atau pembekuan darurat -18 °C sebelum jamur meledak",
      "E": "menyalakan pemanas ruangan listrik bersuhu tinggi hingga 45 °C di ruang tertutup yang penuh berkas basah lembap, guna mempermudah penghitungan jumlah fisik boks dan map di ruang penyimpanan aktif"
    },
    "correctAnswer": "D",
    "explanation": "Menyalakan pemanas di ruang tertutup basah justru menciptakan \"inkubator sauna sempurna\" bagi ledakan spora jamur dalam hitungan jam! Pendinginan, sirkulasi, evakuasi prioritas, serta pembekuan menyelamatkan waktu pemulihan."
  },
  {
    "id": "FSAR4407-25",
    "number": 25,
    "module": "Modul 5: Pengamanan Fisik Gedung, Pencegahan Kebakaran, dan Kesiapsiagaan Bencana",
    "prompt": "Cermati dua pernyataan berikut pada materi Pemeliharaan dan Pengamanan Arsip:\nPernyataan: Biasanya hanya sekitar 2%–5% total arsip organisasi yang benar-benar berstatus arsip vital.\nAlasan: Peta besar tidak perlu dideskripsikan skala maupun tahun pembuatannya selama gambarnya terlihat berwarna biru.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "C": "Pernyataan salah dan Alasan benar",
      "D": "Pernyataan dan Alasan keduanya salah",
      "E": "Pernyataan benar dan Alasan salah"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan pertama benar bahwa arsip vital umumnya hanya mencakup porsi sangat kecil (2%–5%) yang esensial bagi kelangsungan hidup instansi, sedangkan alasan keliru karena peta arsitektur atau tata ruang wajib dicatat skala, pembuat, dan tahun terbitnya sebagai metadata keautentikan."
  },
  {
    "id": "FSAR4407-26",
    "number": 26,
    "module": "Modul 6: Keamanan Arsip Elektronik, Keamanan Siber, dan Integritas Digital",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Pemeliharaan dan Pengamanan Arsip yang TIDAK TEPAT?",
    "options": {
      "A": "Cakram optik harus diolesi minyak pelumas mesin sebelum dimasukkan ke dalam pemutar optik komputer modern.",
      "B": "Rekam medis tergolong data pribadi spesifik berisiko sangat tinggi menurut UU PDP dan kode etik kedokteran.",
      "C": "Biasanya hanya sekitar 2%–5% total arsip organisasi yang benar-benar berstatus arsip vital.",
      "D": "Keamanan yang menyiksa produktivitas kerja selalu mengundang pegawai berimprovisasi memakai jalur tidak aman (\"shadow IT\").",
      "E": "Membungkus dokumen rahasia dengan penandaan mencolok di permukaan paling luar ibarat memasang target bagi pencuri informasi."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena mengoleskan minyak atau cairan kimia merusak lapisan reflektif dan pembiasan laser pada cakram optik; perawatan benar adalah memegang tepi cakram, menjaga bebas goresan, dan memigrasikan isinya ke repositori terjaga. Keempat pernyataan lainnya benar karena kebocoran riwayat penyakit pasien berpotensi memicu diskriminasi kerja maupun kerugian martabat individu sehingga perlindungannya menuntut kendali hak akses ketat berbasis need-to-know, ketidakcermatan menggolongkan terlalu banyak berkas rutin sebagai arsip vital justru membebani anggaran pengamanan khusus dan menyulitkan prioritas penyelamatan saat krisis darurat terjadi, aturan keamanan yang kaku tanpa menyediakan solusi alternatif kerja yang cepat akan mendorong staf memindahkan fail dinas ke akun surel pribadi atau aplikasi percakapan liar demi mengejar tenggat tugas, dan amplop luar untuk pengiriman berkas sensitif cukup memakai segel tertutup aman tanpa label mencolok di sampul luar sementara penandaan derajat klasifikasi dicantumkan di lembar dalam serta catatan kontrol akses."
  },
  {
    "id": "FSAR4407-27",
    "number": 27,
    "module": "Modul 6: Keamanan Arsip Elektronik, Keamanan Siber, dan Integritas Digital",
    "prompt": "Untuk mengamankan dokumen arsip elektronik berklasifikasi \"Rahasia\" atau memuat Data Pribadi Sensitif dari ancaman pencurian basis data peladen (data breach) maupun saat dikirim melintasi jaringan internet, dua lapis pengamanan kriptografi standar yang wajib diterapkan oleh TI dan arsiparis adalah ...",
    "options": {
      "A": "pengiriman berkas mentah tanpa sandi melalui surel gratis umum dengan nama file \"RAHASIA_GAJI.xlsx\"",
      "B": "enkripsi saat penyimpanan dan enkripsi saat transmisi",
      "C": "pengompresan berkas ke dalam arsip ZIP tanpa kata sandi lalu membagikannya melalui tautan terbuka tanpa batas waktu",
      "D": "mengalihkan sebagian besar isi dokumen rahasia dengan bahasa sandi buatan pribadi pegawai tanpa mencatat kuncinya di sistem",
      "E": "mematikan sistem keamanan firewall peladen pusat agar pengunduhan berkas oleh pengguna luar berlangsung lebih cepat"
    },
    "correctAnswer": "B",
    "explanation": "Catatan kritis kearsipan jangka panjang soal enkripsi: untuk arsip statis permanen di vault tertutup, enkripsi tanpa manajemen kunci lestari berisiko mengunci abadi arsip bagi generasi mendatang! Karena itu enkripsi penyimpanan dinamis/transmisi harus disertai manajemen kunci institusional yang terdokumentasi."
  },
  {
    "id": "FSAR4407-28",
    "number": 28,
    "module": "Modul 6: Keamanan Arsip Elektronik, Keamanan Siber, dan Integritas Digital",
    "prompt": "Mengapa pola pencadangan data konvensional \"hanya menyimpan salinan backup pada hard disk eksternal yang terus menancap di komputer peladen utama\" sangat gagal melindungi arsip digital organisasi terhadap serangan Ransomware modern?",
    "options": {
      "A": "karena hard disk eksternal umumnya berhenti berputar secara otomatis setelah digunakan tiga puluh hari berturut-turut, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "sebab perangkat lunak pengolah kata otomatis mengurangi peran file di dalam hard disk eksternal tiap pergantian tahun, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "karena malware ransomware menyebar ke seluruh drive dan folder jaringan yang terhubung aktif sehingga ikut mengenkripsi file cadangan secara serentak",
      "D": "sebab ukuran hard disk eksternal umumnya jauh lebih besar daripada kapasitas komputer peladen pusat organisasi, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "karena file hasil cadangan di hard disk eksternal jarang bisa dibaca kembali setelah disimpan lebih dari satu minggu, berdasarkan pola penataan fisik penyimpanan konvensional"
    },
    "correctAnswer": "C",
    "explanation": "Strategi 3-2-1-1-0 (minimal 3 salinan, 2 media berbeda, 1 di lokasi geografis terpisah, 1 salinan offline/immutable tak bisa ditimpa atau dienkripsi peretas, dan 0 error saat diuji pulih) menjadi standar ketahanan siber kearsipan modern."
  },
  {
    "id": "FSAR4407-29",
    "number": 29,
    "module": "Modul 6: Keamanan Arsip Elektronik, Keamanan Siber, dan Integritas Digital",
    "prompt": "Salah satu kesalahan fatal pengelolaan cadangan data digital di berbagai instansi adalah \"tidak pernah menguji coba pemulihan (Restore Testing)\" atas file backup yang rutin dibuat tiap malam. Konsekuensi nyata yang baru disadari ketika krisis terjadi adalah ...",
    "options": {
      "A": "kecepatan jaringan internet gedung kantor meningkat drastis selama proses penyalinan file malam hari, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "B": "ukuran ruang penyimpanan peladen menjadi lebih hemat karena salinan cadangan otomatis terkompresi sempurna, berdasarkan pola penataan fisik penyimpanan konvensional",
      "C": "berbagai staf unit pengolah terbebas dari kewajiban menata daftar berkas aktif kertas di meja masing-masing, dengan memprioritaskan temu balik dokumen secara manual",
      "D": "ilusi keamanan palsu—ketika peladen utama rusak, ternyata file backup selama berbulan-bulan kosong/korup atau tidak kompatibel dengan skema basis data baru sehingga pemulihan gagal total",
      "E": "sertifikat tanda tangan elektronik pegawai otomatis diperpanjang masa berlakunya oleh perangkat lunak pencadangan, sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "D",
    "explanation": "Uji pemulihan (restore drill) berkala ke lingkungan uji terpisah merupakan satu-satunya cara membuktikan bahwa sistem pencadangan benar-benar menyelamatkan arsip saat bencana digital terjadi."
  },
  {
    "id": "FSAR4407-30",
    "number": 30,
    "module": "Modul 6: Keamanan Arsip Elektronik, Keamanan Siber, dan Integritas Digital",
    "prompt": "Dalam tata cara pemusnahan/penghapusan media penyimpan elektronik maupun arsip digital yang mengandung data sangat rahasia setelah masa retensinya berakhir sah (dan bebas Legal Hold), mengapa menekan tombol \"Delete\" atau sekadar \"Quick Format\" TIDAK memadai secara keamanan?",
    "options": {
      "A": "karena tombol Delete pada komputer modern langsung mengirimkan salinan dokumen secara otomatis ke kantor berita nasional, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "sebab Quick Format hanya memutihkan warna latar belakang layar monitor tanpa memengaruhi kapasitas cakram keras",
      "C": "karena berbagai media penyimpan elektronik secara hukum tidak boleh dimusnahkan meskipun masa retensi keuangannya habis",
      "D": "sebab menekan tombol Delete justru menggandakan ukuran kapasitas penyimpanan file rahasia menjadi dua kali lipat",
      "E": "karena penghapusan biasa hanya menghapus penunjuk indeks file di sistem berkas sementara data biner aslinya masih utuh dan mudah dipulihkan perangkat lunak forensik"
    },
    "correctAnswer": "E",
    "explanation": "Sanitasi media (Clear, Purge, Destroy) mencegah kebocoran rahasia negara atau data pribadi nasabah dari komputer bekas lelang maupun perangkat penyimpan rusak yang dikirim ke tempat servis luar."
  },
  {
    "id": "FSAR4407-31",
    "number": 31,
    "module": "Modul 7: Pemeliharaan dan Pengamanan Arsip Khusus (Foto, Film, Peta, dan Rekam Medis)",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Pemeliharaan dan Pengamanan Arsip, KECUALI ...",
    "options": {
      "A": "Peta besar tidak perlu dideskripsikan skala maupun tahun pembuatannya selama gambarnya terlihat berwarna biru.",
      "B": "Rekam medis tergolong data pribadi spesifik berisiko sangat tinggi menurut UU PDP dan kode etik kedokteran.",
      "C": "Keamanan yang menyiksa produktivitas kerja selalu mengundang pegawai berimprovisasi memakai jalur tidak aman (\"shadow IT\").",
      "D": "Membungkus dokumen rahasia dengan penandaan mencolok di permukaan paling luar ibarat memasang target bagi pencuri informasi.",
      "E": "Checksum kriptografis (SHA-256/SHA-512) bertindak sebagai segel integritas digital (fixity)."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena skala peta, tahun pembuatan, pembuat survei, serta koordinat wilayah justru merupakan metadata utama keabsahan arsip kartografi dalam pembuktian tata ruang maupun sengketa batas aset. Keempat pernyataan lainnya benar karena kebocoran riwayat penyakit pasien berpotensi memicu diskriminasi kerja maupun kerugian martabat individu sehingga perlindungannya menuntut kendali hak akses ketat berbasis need-to-know, aturan keamanan yang kaku tanpa menyediakan solusi alternatif kerja yang cepat akan mendorong staf memindahkan fail dinas ke akun surel pribadi atau aplikasi percakapan liar demi mengejar tenggat tugas, amplop luar untuk pengiriman berkas sensitif cukup memakai segel tertutup aman tanpa label mencolok di sampul luar sementara penandaan derajat klasifikasi dicantumkan di lembar dalam serta catatan kontrol akses, dan perbandingan berkala nilai hash saat masuk repositori dengan hasil pemindaian terbaru langsung membuktikan apakah suatu berkas elektronik tetap identik atau mengalami korupsi bit serta perubahan tidak sah."
  },
  {
    "id": "FSAR4407-32",
    "number": 32,
    "module": "Modul 7: Pemeliharaan dan Pengamanan Arsip Khusus (Foto, Film, Peta, dan Rekam Medis)",
    "prompt": "Mengapa seluruh koleksi \"Arsip Film Selulosa Nitrat (Cellulose Nitrate Film)\" produksi awal abad ke-20 (hingga sekitar 1950) diperlakukan sebagai bahan berbahaya berisiko tinggi (hazardous material) dalam manajemen pengamanan depot?",
    "options": {
      "A": "karena film nitrat mengeluarkan suara berisik keras di malam hari apabila tidak diputar menggunakan proyektor antik, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "sebab seiring penuaan, film nitrat menjadi sangat tidak stabil, melepaskan gas oksida nitrogen korosif yang merusak koleksi lain, dan dapat terbakar spontan bahkan pada suhu serendah ~38–40 °C tanpa percikan api luar",
      "C": "karena lembaran film nitrat umumnya langsung mencair menjadi air dingin apabila diletakkan di dalam ruang ber-AC, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "sebab berbagai gambar pada film nitrat tidak mungkin disalin secara digital maupun difotokopi ke bentuk apa pun, dengan memprioritaskan temu balik dokumen secara manual, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "E": "karena nilai jual film nitrat di pasar barang bekas terlalu rendah dibandingkan pita kaset video plastik modern, untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "B",
    "explanation": "Pengamanan film nitrat mewajibkan isolasi di vault khusus tahan ledakan/api berventilasi dan dingin terpisah dari bangunan utama arsip serta prioritas transfer preservasi segera."
  },
  {
    "id": "FSAR4407-33",
    "number": 33,
    "module": "Modul 7: Pemeliharaan dan Pengamanan Arsip Khusus (Foto, Film, Peta, dan Rekam Medis)",
    "prompt": "Dari pernyataan-pernyataan tentang Pemeliharaan dan Pengamanan Arsip berikut ini, manakah yang KELIRU atau tidak sesuai dengan prinsip BMP?",
    "options": {
      "A": "Rekam medis tergolong data pribadi spesifik berisiko sangat tinggi menurut UU PDP dan kode etik kedokteran.",
      "B": "Checksum kriptografis (SHA-256/SHA-512) bertindak sebagai segel integritas digital (fixity).",
      "C": "Cakram optik harus diolesi minyak pelumas mesin sebelum dimasukkan ke dalam pemutar optik komputer modern.",
      "D": "Biasanya hanya sekitar 2%–5% total arsip organisasi yang benar-benar berstatus arsip vital.",
      "E": "Keamanan yang menyiksa produktivitas kerja selalu mengundang pegawai berimprovisasi memakai jalur tidak aman (\"shadow IT\")."
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena mengoleskan minyak atau cairan kimia merusak lapisan reflektif dan pembiasan laser pada cakram optik; perawatan benar adalah memegang tepi cakram, menjaga bebas goresan, dan memigrasikan isinya ke repositori terjaga. Keempat pernyataan lainnya benar karena kebocoran riwayat penyakit pasien berpotensi memicu diskriminasi kerja maupun kerugian martabat individu sehingga perlindungannya menuntut kendali hak akses ketat berbasis need-to-know, perbandingan berkala nilai hash saat masuk repositori dengan hasil pemindaian terbaru langsung membuktikan apakah suatu berkas elektronik tetap identik atau mengalami korupsi bit serta perubahan tidak sah, ketidakcermatan menggolongkan terlalu banyak berkas rutin sebagai arsip vital justru membebani anggaran pengamanan khusus dan menyulitkan prioritas penyelamatan saat krisis darurat terjadi, dan aturan keamanan yang kaku tanpa menyediakan solusi alternatif kerja yang cepat akan mendorong staf memindahkan fail dinas ke akun surel pribadi atau aplikasi percakapan liar demi mengejar tenggat tugas."
  },
  {
    "id": "FSAR4407-34",
    "number": 34,
    "module": "Modul 7: Pemeliharaan dan Pengamanan Arsip Khusus (Foto, Film, Peta, dan Rekam Medis)",
    "prompt": "Untuk memelihara \"Arsip Foto Cetak Kertas dan Negatif Kaca/Seluloid\" agar bebas dari goresan fisik serta noda kimia saat pengemasan, tata cara pembungkusan (housing) yang memenuhi standar keamanan material Photographic Activity Test (PAT) adalah ...",
    "options": {
      "A": "menumpuk ratusan foto berhadapan langsung dalam satu amplop cokelat bergaris lem karet di bagian tengah belakang foto, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "menempelkan foto bersejarah ke halaman album berperekat lengket (\"magnetic photo albums\") berlapis plastik PVC bening, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "mengikat tumpukan foto dengan karet gelang erat lalu menuliskan judul peristiwa memakai spidol alkohol di tengah foto, berdasarkan pola penataan fisik penyimpanan konvensional",
      "D": "memasukkan setiap lembar foto atau strip negatif secara terpisah ke dalam selubung plastik poliester/polipropilena inert atau amplop kertas unbuffered acid-free bersambungan tepi luar",
      "E": "melaminasi panas berbagai koleksi foto bersejarah di toko percetakan umum agar permukaan gambar umumnya mengilap kaku, untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "D",
    "explanation": "Album berperekat plastik PVC zaman 1980–1990-an menjadi mimpi buruk konservator foto karena meninggalkan garis lem asam permanen; selubung individu inert atau amplop PAT menjaga foto selamat lintas generasi."
  },
  {
    "id": "FSAR4407-35",
    "number": 35,
    "module": "Modul 7: Pemeliharaan dan Pengamanan Arsip Khusus (Foto, Film, Peta, dan Rekam Medis)",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Pemeliharaan dan Pengamanan Arsip, KECUALI ...",
    "options": {
      "A": "Keamanan yang menyiksa produktivitas kerja selalu mengundang pegawai berimprovisasi memakai jalur tidak aman (\"shadow IT\").",
      "B": "Membungkus dokumen rahasia dengan penandaan mencolok di permukaan paling luar ibarat memasang target bagi pencuri informasi.",
      "C": "Checksum kriptografis (SHA-256/SHA-512) bertindak sebagai segel integritas digital (fixity).",
      "D": "Biasanya hanya sekitar 2%–5% total arsip organisasi yang benar-benar berstatus arsip vital.",
      "E": "Pengamanan fisik hanya berlaku pada kertas kuno sedangkan pengamanan informasi khusus untuk gedung kantor pusat."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena pengamanan arsip wajib diterapkan serempak mencakup keamanan fisik gedung/depot sekaligus keamanan isi informasi beserta kontrol akses terhadap seluruh rekaman aktif, inaktif, maupun statis di seluruh unit. Keempat pernyataan lainnya benar karena aturan keamanan yang kaku tanpa menyediakan solusi alternatif kerja yang cepat akan mendorong staf memindahkan fail dinas ke akun surel pribadi atau aplikasi percakapan liar demi mengejar tenggat tugas, amplop luar untuk pengiriman berkas sensitif cukup memakai segel tertutup aman tanpa label mencolok di sampul luar sementara penandaan derajat klasifikasi dicantumkan di lembar dalam serta catatan kontrol akses, perbandingan berkala nilai hash saat masuk repositori dengan hasil pemindaian terbaru langsung membuktikan apakah suatu berkas elektronik tetap identik atau mengalami korupsi bit serta perubahan tidak sah, dan ketidakcermatan menggolongkan terlalu banyak berkas rutin sebagai arsip vital justru membebani anggaran pengamanan khusus dan menyulitkan prioritas penyelamatan saat krisis darurat terjadi."
  },
  {
    "id": "FSAR4407-36",
    "number": 36,
    "module": "Modul 8: Alih Media sebagai Strategi Pemeliharaan Preventif dan Pemantauan Kondisi",
    "prompt": "Mengapa proyek \"Alih Media (Digitalisasi maupun Pembuatan Mikrofilm Preservasi)\" terhadap surat kabar lama atau berkas kertas rapuh berfrekuensi baca tinggi dikategorikan sebagai bagian strategis dari Pemeliharaan Preventif Arsip?",
    "options": {
      "A": "karena penyediaan salinan akses digital/mikro mengurangi drastis kebutuhan menyentuh, melipat, memfotokopi, dan memaparkan fisik dokumen asli yang rapuh kepada cahaya saat layanan penelitian harian berlangsung",
      "B": "sebab setiap dokumen yang sudah selesai dipindai wajib langsung dimusnahkan berbagai fisiknya pada sore hari yang sama, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "karena hasil gambar pemindaian membuat kertas asli di dalam boks depot menjadi lebih tebal dan bebas jamur secara otomatis, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "sebab proses pemindaian menggunakan tekanan rata paksa mesin fotokopi biasa jarang merusak punggung buku jilid lama, dengan memprioritaskan temu balik dokumen secara manual",
      "E": "karena setelah memiliki fail PDF, suhu dan kelembapan ruang simpan fisik asli tidak perlu lagi diatur maupun dipantau, sesuai prosedur pencatatan harian di unit pengolah"
    },
    "correctAnswer": "A",
    "explanation": "Mengalihkan frekuensi gesekan penanganan fisik dari dokumen asli rapuh ke salinan pengganti (surrogate) secara dramatis memperpanjang umur fisik koleksi asli."
  },
  {
    "id": "FSAR4407-37",
    "number": 37,
    "module": "Modul 8: Alih Media sebagai Strategi Pemeliharaan Preventif dan Pemantauan Kondisi",
    "prompt": "Pada saat melaksanakan proses pemindaian (scanning) alih media terhadap naskah bersejarah, buku terjilid rapuh, maupun lembaran berkeasaman tinggi, pemilihan jenis perangkat pemindai dan prosedur kerja yang mematuhi kaidah keselamatan fisik arsip adalah ...",
    "options": {
      "A": "menggunakan pemindai otomatis pengumpan kertas kecepatan tinggi (Automatic Document Feeder / ADF) untuk menyedot lembaran manuskrip tipis abad ke-19 yang sobek tepinya, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "B": "memilih pemindai atas atau kamera reproduksi dengan pencahayaan LED bebas UV tanpa kontak tekan keras serta penyangga V-cradle lembut untuk buku terjilid, dan membatasi ADF hanya untuk kertas modern kokoh yang bebas staples/lipatan",
      "C": "memotong jahitan benang berbagai buku langka abad ke-18 memakai pisau pemotong supaya halaman bisa masuk mesin pengumpan cepat, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "menekan kuat punggung buku terjilid dengan kedua siku tangan di atas kaca pemindai datar agar pinggir teks terlihat lurus, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "E": "menitipkan seratus boks manuskrip asli tanpa pengawasan staf maupun berita acara kepada gerai fotokopi pinggir jalan, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal"
    },
    "correctAnswer": "B",
    "explanation": "Alat pemindai harus melayani keselamatan objek, bukan memaksa objek menyesuaikan mesin kecepatan tinggi! Memasukkan kertas rapuh ke ADF dapat menghancurkan dokumen menjadi serpihan dalam sekejap."
  },
  {
    "id": "FSAR4407-38",
    "number": 38,
    "module": "Modul 8: Alih Media sebagai Strategi Pemeliharaan Preventif dan Pemantauan Kondisi",
    "prompt": "Apa arti penting pembuatan \"Berita Acara Alih Media Arsip\" beserta penandatanganan legalisasi kesesuaian salinan dengan aslinya (authentication) menurut peraturan kearsipan Indonesia?",
    "options": {
      "A": "sekadar menjadi syarat pencairan gaji lembur petugas operator komputer pada akhir proyek pemindaian, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "B": "mengizinkan operator pemindai menyunting angka nominal kontrak atau menghapus tanda tangan agar tampilan pindaian terlihat bersih, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "memberikan pengakuan hukum bahwa rekaman hasil alih media merupakan representasi setia yang autentik, utuh, dan tidak direkayasa dari arsip asli sumbernya",
      "D": "menggantikan perlunya menjaga ketajaman resolusi citra pindaian meski teks angka sulit terbaca di layar, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "E": "memungkinkan siapa pun mengunggah hasil pindaian dokumen rahasia negara secara terbuka ke media sosial pribadi, dengan memprioritaskan temu balik dokumen secara manual"
    },
    "correctAnswer": "C",
    "explanation": "Tanpa Berita Acara Alih Media yang sah dan kontrol kualitas citra, salinan digital rawan dipertanyakan keabsahannya sebagai bukti sekunder apabila terjadi pemeriksaan hukum atau sengketa."
  },
  {
    "id": "FSAR4407-39",
    "number": 39,
    "module": "Modul 8: Alih Media sebagai Strategi Pemeliharaan Preventif dan Pemantauan Kondisi",
    "prompt": "Untuk memantau kestabilan kondisi lingkungan ruang penyimpanan fisik arsip sepanjang tahun tanpa celah (termasuk di malam hari dan akhir pekan ketika AC kantor sering diam-diam dimatikan satpam demi hemat listrik), alat dan prosedur pemantauan yang wajib dipasang di setiap zona depot adalah ...",
    "options": {
      "A": "menempelkan satu lembar kertas HVS di dinding untuk diraba kelemasannya oleh petugas setiap hari Senin pagi, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "B": "mengandalkan angka suhu yang tertera pada layar remote control unit AC semata tanpa kalibrasi, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "C": "membuka pintu ruang depot selebar mungkin sepanjang siang hari agar suhu luar sama dengan suhu di dalam rak, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "D": "memasang alat perekam suhu & kelembapan otomatis berkelanjutan di beberapa titik representatif rak dengan ambang peringatan alarm bila melampaui batas aman, disertai pencatatan serta analisis grafik tren bulanan",
      "E": "mematikan pencatatan pemantauan suhu selama musim penghujan agar laporan tahunan depot umumnya tampak ideal, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal"
    },
    "correctAnswer": "D",
    "explanation": "Banyak kasus ledakan jamur depot terjadi bukan karena gedung tak punya AC, melainkan karena AC dimatikan tiap jam 17.00 hingga 07.00 dan akhir pekan! Datalogger 24 jam menyingkap fluktuasi malam hari secara objektif."
  },
  {
    "id": "FSAR4407-40",
    "number": 40,
    "module": "Modul 8: Alih Media sebagai Strategi Pemeliharaan Preventif dan Pemantauan Kondisi",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Pemeliharaan dan Pengamanan Arsip yang TIDAK TEPAT?",
    "options": {
      "A": "Rekam medis tergolong data pribadi spesifik berisiko sangat tinggi menurut UU PDP dan kode etik kedokteran.",
      "B": "Keamanan yang menyiksa produktivitas kerja selalu mengundang pegawai berimprovisasi memakai jalur tidak aman (\"shadow IT\").",
      "C": "Membungkus dokumen rahasia dengan penandaan mencolok di permukaan paling luar ibarat memasang target bagi pencuri informasi.",
      "D": "Checksum kriptografis (SHA-256/SHA-512) bertindak sebagai segel integritas digital (fixity).",
      "E": "Peta besar tidak perlu dideskripsikan skala maupun tahun pembuatannya selama gambarnya terlihat berwarna biru."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena skala peta, tahun pembuatan, pembuat survei, serta koordinat wilayah justru merupakan metadata utama keabsahan arsip kartografi dalam pembuktian tata ruang maupun sengketa batas aset. Keempat pernyataan lainnya benar karena kebocoran riwayat penyakit pasien berpotensi memicu diskriminasi kerja maupun kerugian martabat individu sehingga perlindungannya menuntut kendali hak akses ketat berbasis need-to-know, aturan keamanan yang kaku tanpa menyediakan solusi alternatif kerja yang cepat akan mendorong staf memindahkan fail dinas ke akun surel pribadi atau aplikasi percakapan liar demi mengejar tenggat tugas, amplop luar untuk pengiriman berkas sensitif cukup memakai segel tertutup aman tanpa label mencolok di sampul luar sementara penandaan derajat klasifikasi dicantumkan di lembar dalam serta catatan kontrol akses, dan perbandingan berkala nilai hash saat masuk repositori dengan hasil pemindaian terbaru langsung membuktikan apakah suatu berkas elektronik tetap identik atau mengalami korupsi bit serta perubahan tidak sah."
  },
  {
    "id": "FSAR4407-41",
    "number": 41,
    "module": "Modul 9: Studi Kasus Terpadu Pemeliharaan, Audit Keamanan, dan Kepatuhan Etis",
    "prompt": "Seorang arsiparis di kantor pusat dinas menemukan seorang pejabat eselon membawa pulang dua boks berkas asli perjanjian pembebasan lahan proyek jalan tahun 2016 ke rumah pribadinya dengan alasan \"mau dibaca santai di akhir pekan agar fokus\". Dari sisi hukum pengamanan dan pemeliharaan arsip, tindakan yang tepat diambil oleh Unit Kearsipan adalah ...",
    "options": {
      "A": "mencegah/melarang pengeluaran fisik arsip asli ke luar lokasi resmi kantor melalui prosedur pengamanan tegas",
      "B": "membiarkan boks asli dibawa ke rumah pribadi asalkan pejabat tersebut berjanji tidak membasahinya dengan air minum",
      "C": "menghapus catatan berkas pembebasan lahan dari Daftar Arsip selama boks berada di rumah pejabat",
      "D": "mengantarkan sekalian berbagai sertifikat tanah vital lainnya ke rumah pejabat agar berkas proyek lengkap satu tempat",
      "E": "mengumumkan nama pribadi pejabat tersebut di papan pengumuman umum tanpa menawarkan solusi akses salinan kerja"
    },
    "correctAnswer": "A",
    "explanation": "Risiko kehilangan, pencurian dari bagasi mobil, kerusakan domestik, maupun penyalahgunaan bukti sangat tinggi bila arsip asli keluar tanpa pengamanan; penyediaan salinan akses menjaga pelayanan pimpinan sekaligus keselamatan bukti otentik."
  },
  {
    "id": "FSAR4407-42",
    "number": 42,
    "module": "Modul 9: Studi Kasus Terpadu Pemeliharaan, Audit Keamanan, dan Kepatuhan Etis",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Pemeliharaan dan Pengamanan Arsip, KECUALI ...",
    "options": {
      "A": "Rekam medis tergolong data pribadi spesifik berisiko sangat tinggi menurut UU PDP dan kode etik kedokteran.",
      "B": "Cakram optik harus diolesi minyak pelumas mesin sebelum dimasukkan ke dalam pemutar optik komputer modern.",
      "C": "Checksum kriptografis (SHA-256/SHA-512) bertindak sebagai segel integritas digital (fixity).",
      "D": "Biasanya hanya sekitar 2%–5% total arsip organisasi yang benar-benar berstatus arsip vital.",
      "E": "Keamanan yang menyiksa produktivitas kerja selalu mengundang pegawai berimprovisasi memakai jalur tidak aman (\"shadow IT\")."
    },
    "correctAnswer": "B",
    "explanation": "Pilihan B keliru karena mengoleskan minyak atau cairan kimia merusak lapisan reflektif dan pembiasan laser pada cakram optik; perawatan benar adalah memegang tepi cakram, menjaga bebas goresan, dan memigrasikan isinya ke repositori terjaga. Keempat pernyataan lainnya benar karena kebocoran riwayat penyakit pasien berpotensi memicu diskriminasi kerja maupun kerugian martabat individu sehingga perlindungannya menuntut kendali hak akses ketat berbasis need-to-know, perbandingan berkala nilai hash saat masuk repositori dengan hasil pemindaian terbaru langsung membuktikan apakah suatu berkas elektronik tetap identik atau mengalami korupsi bit serta perubahan tidak sah, ketidakcermatan menggolongkan terlalu banyak berkas rutin sebagai arsip vital justru membebani anggaran pengamanan khusus dan menyulitkan prioritas penyelamatan saat krisis darurat terjadi, dan aturan keamanan yang kaku tanpa menyediakan solusi alternatif kerja yang cepat akan mendorong staf memindahkan fail dinas ke akun surel pribadi atau aplikasi percakapan liar demi mengejar tenggat tugas."
  },
  {
    "id": "FSAR4407-43",
    "number": 43,
    "module": "Modul 9: Studi Kasus Terpadu Pemeliharaan, Audit Keamanan, dan Kepatuhan Etis",
    "prompt": "Ketika melakukan inspeksi keamanan fisik tahunan (Physical Security Audit) pada sebuah gedung Records Center yang menampung puluhan ribu boks arsip inaktif instansi, temuan kondisi mana yang tergolong \"Temuan Kritis Berisiko Tinggi\" dan harus segera dikoreksi hari itu juga?",
    "options": {
      "A": "warna cat garis penanda lorong di lantai mulai tampak sedikit kusam di bagian pintu masuk ruang istirahat petugas, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "beberapa boks di rak paling atas menggunakan merek karton bebas asam berbeda dari pengadaan tahun sebelumnya namun ukurannya sesuai, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "pintu darurat kebakaran terkunci rantai gembok dari dalam agar barang tidak keluar, alat pemadam api kedaluwarsa, kamera CCTV mati sebulan terakhir",
      "D": "label nomor rak menggunakan tulisan cetak huruf tebal hitam di atas stiker berwarna putih bersih, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "suhu ruang penyimpanan tercatat stabil pada 20 °C dan kelembapan relatif 50% sepanjang satu bulan terakhir, untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "C",
    "explanation": "Pintu keluar darurat terkunci rantai mengancam nyawa manusia, sementara APAR kedaluwarsa, CCTV mati, dan penumpukan barang di panel listrik berisiko memicu kebakaran besar dan pencurian tak terlacak."
  },
  {
    "id": "FSAR4407-44",
    "number": 44,
    "module": "Modul 9: Studi Kasus Terpadu Pemeliharaan, Audit Keamanan, dan Kepatuhan Etis",
    "prompt": "Mengapa pada ruang penyimpanan arsip penting maupun arsip statis bernilai tinggi, penggunaan rak terbuka kayu tradisional jauh lebih dihindari dibandingkan rak baja berlapis cat bubuk panggang (baked powder-coated steel shelving)?",
    "options": {
      "A": "karena rak kayu tidak mampu menampung bobot boks kertas seberat lima kilogram per raknya, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "sebab rak baja jauh lebih ringan berat aslinya sehingga dapat dipindah-pindahkan dengan satu tangan oleh peneliti",
      "C": "karena berbagai serangga rayap di dunia lebih menyukai memakan baja tahan karat dibandingkan serat kayu jati",
      "D": "sebab kayu mudah terbakar menyebarkan api, menyerap lembap mengundang jamur/rayap, serta melepaskan gas asam organik yang mempercepat pelapukan kertas dan foto",
      "E": "karena peraturan bangunan melarang penggunaan bahan kayu di berbagai gedung pemerintahan termasuk untuk pintu masuk depan"
    },
    "correctAnswer": "D",
    "explanation": "Pengendalian kimiawi pasif dimulai dari pemilihan rak: baja berlapis cat bubuk yang telah melalui proses panggang penuh (cured powder coating) bebas pelarut gas asam dan tidak menjadi bahan bakar maupun sarang hama."
  },
  {
    "id": "FSAR4407-45",
    "number": 45,
    "module": "Modul 9: Studi Kasus Terpadu Pemeliharaan, Audit Keamanan, dan Kepatuhan Etis",
    "prompt": "Jika suatu lembaga hendak memusnahkan perangkat komputer peladen lama dan puluhan hard disk arsip elektronik yang pernah menampung arsip rahasia keuangan serta kepegawaian sebelum melelang/menghibahkan perangkat kerasnya ke sekolah atau pihak luar, prosedur pengamanan aset informasi yang wajib diselesaikan lebih dulu adalah ...",
    "options": {
      "A": "cukup menghapus ikon folder arsip dari tampilan layar desktop lalu memindahkan ke Recycle Bin komputer, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "mengganti kata sandi masuk Windows tanpa menghapus satu pun fail di dalam partisi cakram penyimpanan, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "langsung melelang komputer beserta berbagai hard disk aslinya sambil menulis surat imbauan agar pembeli tidak membuka folder keuangan lama, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "menjual hard disk lama di toko komponen bekas tanpa pencatatan nomor seri aset TI organisasi, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "E": "melepas seluruh media penyimpan dari komputer yang akan dilelang, memastikan data relevan telah dimigrasi aman ke infrastruktur baru, lalu melakukan sanitasi kriptografis terverifikasi atau penghancuran fisik atas hard disk lama disertai Berita Acara Penghapusan Media"
    },
    "correctAnswer": "E",
    "explanation": "Banyak skandal kebocoran data institusi besar berawal dari lelang komputer bekas atau printer multifungsi kantor (yang ternyata memiliki hard disk internal penyimpan ribuan citra pindaian dokumen rahasia!)."
  },
  {
    "id": "FSAR4407-46",
    "number": 46,
    "module": "Modul 9: Studi Kasus Terpadu Pemeliharaan, Audit Keamanan, dan Kepatuhan Etis",
    "prompt": "Dalam skenario pemulihan pascabencana (Disaster Recovery) ketika ditemukan puluhan boks arsip kertas bernilai sejarah sudah terendam air berlumpur dan mulai ditumbuhi bercak jamur aktif di ruang bawah tanah, tindakan penanganan awal petugas yang harus dicegah demi keselamatan kesehatan maupun keselamatan dokumen adalah ...",
    "options": {
      "A": "menyuruh seluruh staf langsung masuk menyikat jamur memakai kuas kering tanpa masker respirator N95, sarung tangan, dan tanpa penyedot debu filter HEPA",
      "B": "mengenakan APD lengkap, mengevakuasi berkas ke area karantina berventilasi terkontrol/pembekuan untuk menonaktifkan pertumbuhan jamur dulu sebelum pembersihan vakum berfilter HEPA secara terkontrol",
      "C": "mencatat identitas kode boks dan kondisi kerusakan awal secara teliti sebelum memulai tindakan pemulihan",
      "D": "berkonsultasi dengan konservator berpengalaman untuk penanganan berkas bertinta larut air yang sangat rapuh",
      "E": "mengeringkan perlahan ruang bawah tanah dengan pompa air dan dehumidifier sambil membersihkan residu spora permukaan bangunan memakai desinfektan aman sebelum boks sehat dikembalikan"
    },
    "correctAnswer": "A",
    "explanation": "Banyak spora jamur arsip (seperti Aspergillus dan Stachybotrys) memicu reaksi alergi berat hingga gangguan pernapasan serius; pembersihan jamur kering tanpa filter HEPA hanya menerbangkan jutaan spora ke udara gedung!"
  },
  {
    "id": "FSAR4407-47",
    "number": 47,
    "module": "Modul 1: Paradigma Pemeliharaan dan Pengamanan Arsip dalam UU Kearsipan",
    "prompt": "\"Keautentikan arsip harus dijaga sepanjang masa melalui rantai pengawasan fisik dan administratif yang tak terputus sejak diserahkan oleh pencipta hingga tersimpan di depot arsip negara tanpa intervensi pihak tak berwenang\" merupakan doktrin klasik dari ...",
    "options": {
      "A": "Sir Hilary Jenkinson",
      "B": "Theodore Schellenberg dan Ernst Posner",
      "C": "Frank Upward dan Sue McKemmish (kontinum)",
      "D": "Terry Cook dan Verne Harris (pascamodern)",
      "E": "Paul Otlet dan Henri La Fontaine (dokumentasi)"
    },
    "correctAnswer": "A",
    "explanation": "Sir Hilary Jenkinson dalam A Manual of Archive Administration menegaskan prinsip penjagaan moral dan fisik tak terputus (unbroken custody) oleh arsiparis selaku pengawal netral bukti sehingga keautentikan khazanah tidak ternoda manipulasi atau pengurangan ilegal. Tokoh lain membahas penilaian arsip, kontinum rekod, arsip pascamodern, dan bibliografi."
  },
  {
    "id": "FSAR4407-48",
    "number": 48,
    "module": "Modul 6: Keamanan Arsip Elektronik, Keamanan Siber, dan Integritas Digital",
    "prompt": "\"Pengamanan aset informasi modern tidak cukup hanya menumpu pada segitiga Kerahasiaan, Integritas, dan Ketersediaan (CIA Triad), melainkan harus diperluas mencakup kepemilikan/pengendalian, keautentikan (authenticity), dan kegunaan praktis\" merupakan perluasan kerangka keamanan informasi dari ...",
    "options": {
      "A": "Luciana Duranti dan Charles Dollar (preservasi)",
      "B": "Margaret Hedstrom dan David Bearman (elektronik)",
      "C": "Claude Shannon dan Alan Turing (kriptografi)",
      "D": "Donn B. Parker",
      "E": "W. Edwards Deming dan Joseph Juran (mutu)"
    },
    "correctAnswer": "D",
    "explanation": "Donn B. Parker memperkenalkan perluasan CIA Triad menjadi enam atribut keamanan informasi (Parkerian Hexad: confidentiality, integrity, availability, possession/control, authenticity, utility) yang amat relevan bagi pengamanan integritas sekaligus kegunaan rekod elektronik jangka panjang. Tokoh lain berfokus pada diplomatik digital, kriptografi teoretis, dan pengendalian mutu."
  },
  {
    "id": "FSAR4407-49",
    "number": 49,
    "module": "Modul 9: Studi Kasus Terpadu Pemeliharaan, Audit Keamanan, dan Kepatuhan Etis",
    "prompt": "Dalam mengevaluasi kesadaran keamanan pegawai (Security Awareness) di unit kerja yang mengelola banyak dokumen rahasia maupun data pribadi masyarakat, kebiasaan kerja sederhana \"Clean Desk Policy (Kebijakan Meja Bersih)\" berarti ...",
    "options": {
      "A": "pegawai dilarang meletakkan komputer ataupun buku catatan apa pun di atas meja kerja meski sedang jam operasional, melalui verifikasi berkas berkala oleh pelaksana tata usaha sebelum tahap pemindahan",
      "B": "petugas kebersihan berhak membuang berbagai surat penting yang masih tergeletak di atas meja pegawai ke tempat sampah tiap sore, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "berbagai staf harus mencuci permukaan meja kerja dengan cairan pemutih keras sebelum pulang ke rumah masing-masing, mengikuti klasifikasi urusan umum yang disusun secara kronologis per bulan berjalan",
      "D": "mengunci dokumen fisik berklasifikasi sensitif ke dalam laci/lemari terkunci serta mengunci layar komputer setiap kali meninggalkan meja kerja atau selesai jam kerja, sekaligus meniadakan tempelan catatan kata sandi di balik papan ketik atau monitor",
      "E": "mewajibkan berbagai pegawai bekerja berdiri tanpa meja agar berkas tidak sempat diletakkan sembarangan, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "D",
    "explanation": "Clean Desk & Clear Screen Policy merupakan kebiasaan pengendalian akses fisik berbiaya nol yang sangat efektif mencegah kebocoran informasi di depan tamu, kurir, vendor perawatan, maupun pihak tak berhak di ruang kerja."
  },
  {
    "id": "FSAR4407-50",
    "number": 50,
    "module": "Modul 9: Studi Kasus Terpadu Pemeliharaan, Audit Keamanan, dan Kepatuhan Etis",
    "prompt": "Secara filosofis maupun praktis, keseluruhan disiplin \"Pemeliharaan dan Pengamanan Arsip\" menegaskan posisi arsiparis profesional sebagai penjaga amanah peradaban yang memastikan bahwa ...",
    "options": {
      "A": "berbagai arsip ditutup mati dalam brankas baja abadi tanpa boleh dimanfaatkan siapa pun demi alasan keamanan, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "berbagai berkas lama cukup dipindai asal-asalan lalu dimusnahkan fisiknya tanpa memedulikan keautentikan jangka panjang, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "keamanan informasi hanya menjadi tanggung jawab teknisi komputer dan satpam gedung tanpa peran ilmu kearsipan, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "pemeliharaan lingkungan depot hanya menjadi prioritas lembaga kearsipan pusat di ibu kota negara semata, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "integritas fisik, kestabilan lingkungan simpan, kerahasiaan data terlindungi, keutuhan bukti digital, dan keselamatan dari bencana terjaga utuh sehingga arsip tetap sahih, terpercaya"
    },
    "correctAnswer": "E",
    "explanation": "Pemeliharaan dan pengamanan adalah jaminan kepercayaan publik—memastikan bukti hukum hari ini tidak lenyap di tengah jalan dan warisan sejarah esok tetap utuh menyapa generasi penerus."
  }
];
