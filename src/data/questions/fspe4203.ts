import { Question } from '../../types/exam';

export const FSPE4203_QUESTIONS: Question[] = [
  {
    "id": "FSPE4203-01",
    "number": 1,
    "module": "Modul 1: Paradigma E-Government, Pemerintahan Digital, dan SPBE",
    "prompt": "Dalam evolusi tata kelola sektor publik modern, pergeseran paradigma dari \"E-Government klasik (sekadar mengunggah formulir dan profil statis instansi ke situs web)\" menuju \"Digital Government / Pemerintahan Digital Terpadu\" ditandai oleh perubahan mendasar berupa ...",
    "options": {
      "A": "perancangan ulang proses layanan publik dari sudut pandang kebutuhan warga (citizen-centric), integrasi data lintas instansi yang saling berbagi pakai",
      "B": "pembatasan sebagian besar peraturan perundang-undangan layanan publik agar aplikasi dapat beroperasi tanpa batas aturan",
      "C": "pembelian perangkat keras komputer pribadi paling mahal bagi setiap pejabat tanpa mengubah alur layanan masyarakat",
      "D": "kewajiban berbagai warga mencetak ratusan lembar bukti tangkapan layar aplikasi untuk dilegalisasi secara manual di loket",
      "E": "pembuatan puluhan ribu aplikasi berdiri sendiri (silo) oleh tiap seksi kecamatan yang kurang terhubung satu sama lain"
    },
    "correctAnswer": "A",
    "explanation": "Digital government sejati melampaui \"digitalisasi permukaan\" menuju transformasi arsitektur tata kelola: once-only principle (warga tak diminta menyetor data yang sama berulang kali), terintegrasi, dan berbasis bukti."
  },
  {
    "id": "FSPE4203-02",
    "number": 2,
    "module": "Modul 1: Paradigma E-Government, Pemerintahan Digital, dan SPBE",
    "prompt": "Di Indonesia, payung kebijakan transformasi digital pemerintahan diatur secara menyeluruh dalam Peraturan Presiden Nomor 95 Tahun 2018 tentang Sistem Pemerintahan Berbasis Elektronik (SPBE). Empat ranah keterhubungan layanan interaksi SPBE yang dikenal luas meliputi ...",
    "options": {
      "A": "Input, Process, Output, dan Feedback secara linear di dalam satu komputer kantor desa",
      "B": "G2C, G2B, G2E, dan G2G",
      "C": "Active, Inactive, Vital, dan Static dalam penyusutan boks kertas di gedung arsip daerah",
      "D": "Hardware, Software, Brainware, dan Network kabel listrik gedung perkantoran pusat",
      "E": "Plan, Do, Check, dan Act dalam pengawasan kualitas mutu produk pabrik manufaktur swasta"
    },
    "correctAnswer": "B",
    "explanation": "Pemetaan G2C, G2B, G2E, dan G2G membantu perancang TI pemerintahan membedakan kebutuhan antarmuka warga awam, standar kepatuhan korporat, efisiensi internal ASN, serta interoperabilitas antarlembaga negara."
  },
  {
    "id": "FSPE4203-03",
    "number": 3,
    "module": "Modul 1: Paradigma E-Government, Pemerintahan Digital, dan SPBE",
    "prompt": "Berdasarkan kerangka model kematangan E-Government (seperti Layne & Lee maupun Indeks SPBE Nasional), tahapan paling sulit dicapai setelah tahap katalog informasi (presence) dan transaksi daring satu layanan berdiri sendiri adalah tahap \"Integrasi Vertikal dan Horizontal\", yang berarti ...",
    "options": {
      "A": "pemasangan layar televisi informasi vertikal dan horizontal di ruang tunggu lobi kantor pelayanan terpadu, guna memastikan kesesuaian format administrasi dokumen pada sistem layanan instansi",
      "B": "pembatasan sebagian besar pemerintah daerah kabupaten/kota agar sebagian besar layanan diurus langsung secara fisik di Jakarta, sesuai prosedur administratif internal satuan kerja daerah, sekaligus dilaksanakan untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "C": "penyelarasan data dan proses layanan secara terhubung antar-jenjang pemerintahan pusat–daerah sekaligus lintas instansi berbeda bidang dalam satu tingkat pemerintahan sehingga warga merasakan layanan satu pintu yang mulus",
      "D": "kewajiban setiap kementerian membangun pusat data fisik sendiri-sendiri dengan format basis data tertutup berbeda, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan",
      "E": "penggantian berbagai aplikasi web dengan formulir pengajuan berbasis pesan singkat manual tanpa basis data terpusat, berdasarkan pembagian kewenangan struktural pelaksana teknis, sekaligus dilaksanakan dengan memprioritaskan kelengkapan dokumen fisik berjenjang"
    },
    "correctAnswer": "C",
    "explanation": "Integrasi vertikal-horizontal menuntut kesepakatan standar data, arsitektur proses bisnis bersama, serta kepercayaan berbagi data antar-kementerian dan pemda—bukan sekadar kecanggihan kode program."
  },
  {
    "id": "FSPE4203-04",
    "number": 4,
    "module": "Modul 1: Paradigma E-Government, Pemerintahan Digital, dan SPBE",
    "prompt": "Mengapa peran ilmu Kearsipan (Records Management) menjadi elemen krusial dalam arsitektur Sistem Pemerintahan Berbasis Elektronik (seperti dibuktikan oleh masuknya Aplikasi Umum Bidang Kearsipan Dinamis SRIKANDI sebagai aplikasi umum nasional SPBE)?",
    "options": {
      "A": "karena aplikasi pemerintahan digital tidak memerlukan basis data apa pun asalkan berbagai surat dicetak dan diarsip kertas, untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "B": "sebab berbagai arsiparis bertugas menggantikan peran teknisi jaringan serat optik di setiap kantor pemerintahan daerah, dengan memprioritaskan kelengkapan dokumen fisik berjenjang",
      "C": "karena aplikasi SRIKANDI hanya digunakan untuk menyusun dokumen publikasi kehumasan dan laporan kegiatan pimpinan daerah, sesuai prosedur administratif internal satuan kerja daerah",
      "D": "sebab setiap transaksi pemerintahan elektronik menghasilkan rekaman bukti hukum yang harus terjamin keautentikannya, terklasifikasi konsisten, terlindungi aksesnya",
      "E": "karena transaksi SPBE secara hukum melarang penyimpanan riwayat surat keputusan apabila sudah berumur satu tahun"
    },
    "correctAnswer": "D",
    "explanation": "Tanpa fondasi kearsipan dinamis di jantung SPBE, layanan elektronik akan melahirkan jutaan dokumen digital yatim piatu yang rapuh secara pembuktian hukum, bocor privasinya, dan kacau retensinya."
  },
  {
    "id": "FSPE4203-05",
    "number": 5,
    "module": "Modul 1: Paradigma E-Government, Pemerintahan Digital, dan SPBE",
    "prompt": "Salah satu kegagalan proyek TI pemerintahan di negara berkembang yang sering disebut sebagai \"Design–Reality Gap\" (kesenjangan rancangan–realitas menurut Richard Heeks) terjadi apabila ...",
    "options": {
      "A": "pemerintah daerah melatih berbagai aparatur dan menyederhanakan SOP kerja sebelum meluncurkan aplikasi layanan warga, sesuai prosedur administratif internal satuan kerja daerah, sekaligus dilaksanakan untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "B": "desain aplikasi memperhatikan ketersediaan akses luring/seluler ringan bagi warga daerah dengan sinyal internet terbatas, sebagai bagian dari tata kelola operasional rutin di unit pelayanan publik konvensional masa transisi",
      "C": "masyarakat pengguna layanan diajak menguji coba purwarupa antarmuka aplikasi sebelum peluncuran resmi berlangsung, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan, sekaligus dilaksanakan guna memastikan kesesuaian format administrasi dokumen pada sistem layanan instansi",
      "D": "arsitektur sistem dibangun bertahap menyesuaikan kapasitas SDM, anggaran pemeliharaan, serta kebutuhan nyata daerah, berdasarkan pembagian kewenangan struktural pelaksana teknis, sekaligus dilaksanakan dengan memprioritaskan kelengkapan dokumen fisik berjenjang",
      "E": "perancang memaksakan cetak biru aplikasi canggih berbiaya mahal hasil tiruan negara maju ke kondisi birokrasi yang belum siap secara regulasi, budaya kerja, infrastruktur jaringan, maupun kompetensi SDM lokal"
    },
    "correctAnswer": "E",
    "explanation": "Semakin lebar jurang antara asumsi ideal rancangan TI dengan realitas kondisi organisasi, anggaran, dan budaya lokal, semakin tinggi risiko proyek berakhir mangkrak atau ditolak pengguna."
  },
  {
    "id": "FSPE4203-06",
    "number": 6,
    "module": "Modul 2: Arsitektur SPBE, Interoperabilitas Data, dan Satu Data Indonesia",
    "prompt": "Tujuan utama penyusunan \"Arsitektur SPBE Nasional dan Instansi\" (yang mencakup enam domain: Proses Bisnis, Data & Informasi, Infrastruktur, Aplikasi, Keamanan SPBE, dan Layanan SPBE) sebelum masing-masing perangkat daerah membeli perangkat lunak baru adalah ...",
    "options": {
      "A": "mencegah pemborosan pengadaan ribuan aplikasi tumpang tindih yang berdiri sendiri, memastikan keselarasan teknologi dengan proses bisnis instansi",
      "B": "memastikan setiap dinas wajib membuat aplikasi pengolah surat sendiri-sendiri agar anggaran belanja perangkat lunak terserap maksimal",
      "C": "membatasi sebagian besar instansi daerah menggunakan jaringan internet apabila belum membangun menara pemancar satelit pribadi",
      "D": "menyerahkan berbagai kendali kebijakan publik pemerintahan ke tangan satu perusahaan vendor perangkat lunak swasta",
      "E": "mengurangi peran pembagian wewenang antara pemerintah pusat dan pemerintah daerah otonom"
    },
    "correctAnswer": "A",
    "explanation": "Enterprise Architecture SPBE mengakhiri \"ego sektoral aplikasi\"—instansi tidak lagi berlomba membuat aplikasi duplikat (seperti ratusan aplikasi absensi/surat terpisah), melainkan berfokus pada kualitas layanan di atas platform terpadu."
  },
  {
    "id": "FSPE4203-07",
    "number": 7,
    "module": "Modul 2: Arsitektur SPBE, Interoperabilitas Data, dan Satu Data Indonesia",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Shadow messaging dalam kerja dinas\n(2) Metrik user-centric layanan SPBE\n(3) Integrasi vertikal-horizontal SPBE\n\nKolom II:\n(a) menguji apakah aplikasi benar-benar memudahkan warga awam, bukan sekadar tampak bagus di ruang rapat pembuatnya\n(b) menuntut kesepakatan standar data, arsitektur proses bisnis bersama, serta kepercayaan berbagi data antarinstansi\n(c) merusak rantai akuntabilitas bukti resmi pemerintahan karena rekaman keputusan terlepas dari arsip dinas\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(c), (2)–(a), dan (3)–(b)",
      "C": "(1)–(a), (2)–(c), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(b), (2)–(c), dan (3)–(a)"
    },
    "correctAnswer": "B",
    "explanation": "Pasangan yang tepat: (1) Shadow messaging dalam kerja dinas dengan (c) merusak rantai akuntabilitas bukti resmi pemerintahan karena rekaman keputusan terlepas dari arsip dinas; (2) Metrik user-centric layanan SPBE dengan (a) menguji apakah aplikasi benar-benar memudahkan warga awam, bukan sekadar tampak bagus di ruang rapat pembuatnya; dan (3) Integrasi vertikal-horizontal SPBE dengan (b) menuntut kesepakatan standar data, arsitektur proses bisnis bersama, serta kepercayaan berbagi data antarinstansi."
  },
  {
    "id": "FSPE4203-08",
    "number": 8,
    "module": "Modul 2: Arsitektur SPBE, Interoperabilitas Data, dan Satu Data Indonesia",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Integrasi vertikal-horizontal SPBE\n(2) Enterprise Architecture SPBE\n(3) Shadow messaging dalam kerja dinas\n\nKolom II:\n(a) merusak rantai akuntabilitas bukti resmi pemerintahan karena rekaman keputusan terlepas dari arsip dinas\n(b) menuntut kesepakatan standar data, arsitektur proses bisnis bersama, serta kepercayaan berbagi data antarinstansi\n(c) mencegah pemborosan pengadaan ribuan aplikasi duplikat yang terpisah antarperangkat daerah\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(b), (2)–(c), dan (3)–(a)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "C",
    "explanation": "Pasangan yang tepat: (1) Integrasi vertikal-horizontal SPBE dengan (b) menuntut kesepakatan standar data, arsitektur proses bisnis bersama, serta kepercayaan berbagi data antarinstansi; (2) Enterprise Architecture SPBE dengan (c) mencegah pemborosan pengadaan ribuan aplikasi duplikat yang terpisah antarperangkat daerah; dan (3) Shadow messaging dalam kerja dinas dengan (a) merusak rantai akuntabilitas bukti resmi pemerintahan karena rekaman keputusan terlepas dari arsip dinas."
  },
  {
    "id": "FSPE4203-09",
    "number": 9,
    "module": "Modul 2: Arsitektur SPBE, Interoperabilitas Data, dan Satu Data Indonesia",
    "prompt": "Secara teknis, bagaimana \"Sistem Penghubung Layanan Pemerintah (SPLP) / Government Service Bus berbasis API\" mewujudkan prinsip Once-Only (sekali setor data cukup untuk banyak layanan) ketika seorang warga mengurus izin usaha daring tanpa harus mengunggah ulang KTP dan akta berkali-kali?",
    "options": {
      "A": "dengan mengirimkan berbagai salinan fotokopi berkas PDF sebagian besar warga ke kotak masuk email pribadi pegawai tiap pagi, guna memastikan kesesuaian format administrasi dokumen pada sistem layanan instansi, sekaligus dilaksanakan sesuai prosedur administratif internal satuan kerja daerah",
      "B": "dengan membuka berbagai isi basis data kependudukan dan perpajakan nasional secara telanjang di halaman web publik tanpa otentikasi, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan, sekaligus dilaksanakan untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "C": "dengan mewajibkan warga membawa diska lepas USB dari kantor kelurahan menuju kantor perizinan dan kantor pajak, sebagai bagian dari tata kelola operasional rutin di unit pelayanan publik konvensional masa transisi",
      "D": "melalui pertukaran data terstandar dan terenkripsi antar-sistem aplikasi resmi instansi secara terotentikasi via API penghubung sehingga aplikasi perizinan cukup memverifikasi validitas data NIK/NPWP langsung dari sumber otoritatifnya dengan jejak audit dan persetujuan jelas",
      "E": "dengan menghapus persyaratan identitas kependudukan maupun kewajiban pajak dari berbagai prosedur perizinan usaha, mengacu pada mekanisme koordinasi terpisah antarbidang dalam satu instansi pemerintah daerah, sekaligus dilaksanakan berdasarkan pembagian kewenangan struktural pelaksana teknis"
    },
    "correctAnswer": "D",
    "explanation": "Interoperabilitas berbasis API lewat SPLP menghubungkan sistem pencipta data otoritatif secara aman dan terkontrol—menggantikan kebiasaan lama warga menjadi \"kurir fotokopi\" antar-kantor pemerintah."
  },
  {
    "id": "FSPE4203-10",
    "number": 10,
    "module": "Modul 2: Arsitektur SPBE, Interoperabilitas Data, dan Satu Data Indonesia",
    "prompt": "Kebijakan konsolidasi infrastruktur melalui \"Pusat Data Nasional (PDN) & Komputasi Awan Pemerintah\" dimaksudkan untuk mengatasi kelemahan ratusan ruang server kecil milik masing-masing pemda/dinas yang selama ini kerap mengalami ...",
    "options": {
      "A": "kelebihan anggaran listrik gratis serta terlalu tingginya standar sertifikasi keamanan siber di setiap kantor kecamatan, sesuai prosedur administratif internal yang berlaku di masing-masing unit kerja daerah",
      "B": "kecepatan jaringan yang terlampau tinggi sehingga menyulitkan pegawai mengetik surat balasan secara manual, sesuai prosedur administratif internal satuan kerja daerah, sekaligus dilaksanakan untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "C": "kurangnya jumlah perangkat pendingin ruangan komersial di pasar elektronik dalam negeri, dengan memprioritaskan kelengkapan dokumen fisik berjenjang, sekaligus dilaksanakan berdasarkan pembagian kewenangan struktural pelaksana teknis",
      "D": "keharusan membuka akses ruang server dinas kepada berbagai pelajar sekolah menengah sebagai laboratorium praktik, sebagai bagian dari tata kelola operasional rutin di unit pelayanan publik konvensional masa transisi",
      "E": "pemborosan biaya pengadaan server & lisensi terpisah-pisah, rendahnya tingkat utilisasi mesin, serta lemahnya standar keandalan fisik, pemulihan bencana, dan pengamanan siber di level unit kecil"
    },
    "correctAnswer": "E",
    "explanation": "Konsolidasi menuju Pusat Data Nasional (dengan prinsip keandalan tinggi, backup lintas wilayah/Disaster Recovery Center, serta kepatuhan kedaulatan data di dalam yurisdiksi Indonesia) meningkatkan efisiensi sekaligus ketahanan keamanan siber."
  },
  {
    "id": "FSPE4203-11",
    "number": 11,
    "module": "Modul 3: Transformasi Layanan Publik Digital, OSS, Dukcapil, dan Smart City",
    "prompt": "Konsep \"Smart City (Kota Cerdas)\" yang berkelanjutan di pemerintahan daerah sering disalahartikan semata sebagai pembangunan ruangan \"Command Center\" penuh puluhan layar monitor besar yang mahal. Dari perspektif tata kelola pemerintahan digital sejati, tolok ukur utama keberhasilan Smart City terletak pada ...",
    "options": {
      "A": "bagaimana teknologi digital, sensor, keterbukaan data, dan partisipasi warga benar-benar menyelesaikan masalah nyata kota secara inklusif dan terukur dampaknya bagi kualitas hidup warga",
      "B": "banyaknya jumlah kamera pengawas beresolusi tinggi di ruang rapat wali kota meskipun data jarang dianalisis maupun dipakai melayani warga",
      "C": "seberapa mahal biaya lisensi perangkat lunak pengolah data statistik yang terpasang di server dinas komunikasi, sesuai prosedur administratif internal satuan kerja daerah",
      "D": "jumlah aplikasi ponsel berbeda yang harus diunduh oleh warga untuk mengurus satu jenis surat keterangan kelurahan saja, untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "E": "pembatasan sebagian besar loket layanan tatap muka bagi warga lansia maupun difabel di kecamatan agar kota tampak serba digital"
    },
    "correctAnswer": "A",
    "explanation": "Smart City berpusat pada kualitas hidup warga dan tata kelola pintar (smart governance), bukan fetisisme layar komando ataupun tumpukan aplikasi kota yang sunyi pengguna."
  },
  {
    "id": "FSPE4203-12",
    "number": 12,
    "module": "Modul 3: Transformasi Layanan Publik Digital, OSS, Dukcapil, dan Smart City",
    "prompt": "Dalam ekosistem \"Layanan Pengadaan Barang/Jasa Secara Elektronik (E-Procurement / LPSE / E-Katalog)\" di Indonesia, tujuan utama penerapan teknologi informasi dalam proses tender pemerintah adalah ...",
    "options": {
      "A": "memungkinkan panitia pengadaan memilih penyedia jasa berdasarkan kedekatan keluarga tanpa dokumentasi jejak penawaran, untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "B": "meningkatkan transparansi persaingan usaha sehat, mengurangi kontak tatap muka tatap langsung yang rawan korupsi/suap, mempercepat proses lelang",
      "C": "menutup berbagai akses informasi pengumuman tender dari pelaku UMKM daerah terpencil",
      "D": "menghapus kewajiban menyimpan dokumen kontrak dan berita acara serah terima pekerjaan setelah proyek selesai",
      "E": "memaksa berbagai peserta tender menyerahkan dokumen penawaran tercetak berkoper-koper langsung ke ruang panitia"
    },
    "correctAnswer": "B",
    "explanation": "E-Procurement memotong celah kolusi konvensional dan menyediakan audit trail transaksi pengadaan yang sangat bernilai bagi pengawasan keuangan negara maupun kearsipan pengadaan."
  },
  {
    "id": "FSPE4203-13",
    "number": 13,
    "module": "Modul 3: Transformasi Layanan Publik Digital, OSS, Dukcapil, dan Smart City",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Teknologi Informasi Pemerintahan:\n(1) Pemerintahan digital yang inklusif selalu menyediakan \"assisted digital channels\" dan merancang sistem agar mudah dipakai siapa pun—bukan menghukum warga rentan karena ketimpangan akses.\n(2) Pemisahan peran Produsen–Walidata–Pembina Data menciptakan mekanisme kendali mutu dan kejelasan akuntabilitas asal-usul data pemerintahan.\n(3) Ketiganya merupakan jabatan seremonial yang hanya hadir saat acara peresmian portal web tahunan saja.\n(4) Jumlah aplikasi ponsel berbeda yang harus diunduh oleh warga untuk mengurus satu jenis surat keterangan kelurahan saja.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(2) dan (4)",
      "C": "(1) dan (2)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan yang benar yaitu (1) pendampingan petugas di mal pelayanan publik maupun gerai kelurahan menjamin keadilan layanan bagi warga yang mengalami keterbatasan gawai, jaringan internet, atau literasi digital; (2) pembagian tanggung jawab yang jernih memisahkan unit pembuat data lapangan dari walidata verifikator standar dan pembina statistik sehingga validitas data lintas instansi lebih terjamin. Sebaliknya, yang keliru adalah (3) produsen Data, Walidata, dan Pembina Data adalah peran operasional berjenjang dalam Satu Data Indonesia yang bertanggung jawab harian atas pengumpulan, pemeriksaan kesesuaian standar, pembinaan metodologi, dan penyebarluasan data akurat; (4) indikator keberhasilan layanan publik digital sejati adalah keterpaduan satu pintu dan penyederhanaan prosedur agar warga tidak dibebani keharusan mengunduh puluhan aplikasi terpisah."
  },
  {
    "id": "FSPE4203-14",
    "number": 14,
    "module": "Modul 3: Transformasi Layanan Publik Digital, OSS, Dukcapil, dan Smart City",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Teknologi Informasi Pemerintahan:\n(1) Sistem pengaduan digital berstandar akuntabel mengubah suara warga dari sekadar keluhan terserak menjadi umpan balik terukur dengan kejelasan siapa berwenang menyelesaikan dan berapa hari batas waktunya.\n(2) Penghapusan hak layanan publik bagi warga desa yang tidak memiliki alamat surat elektronik pribadi aktif.\n(3) Metrik user-centric membongkar aplikasi \"bagus menurut pembuatnya, menyiksa bagi warganya\".\n(4) Penutupan akses laporan tindak lanjut sehingga warga jarang mengetahui apakah aduannya sudah diselesaikan atau diabaikan.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(2) dan (4)",
      "C": "(1), (2), dan (3)",
      "D": "(1) dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan yang benar yaitu (1) pencatatan terpusat dengan tenggat SLA layanan memastikan setiap aduan terarah kepada dinas berwenang sekaligus menghasilkan rekaman evaluasi perbaikan kebijakan; (3) pengukuran keberhasilan berbasis tingkat penyelesaian tugas pengguna dan kemudahan navigasi menguji nilai guna nyata di tangan warga, bukan sekadar kecanggihan teknis di ruang pengembang. Sebaliknya, yang keliru adalah (2) digitalisasi inklusif tetap wajib menjamin akses layanan bagi warga lansia, penyandang disabilitas, maupun wilayah tanpa internet melalui loket pendampingan berbantuan (assisted digital channels); (4) sistem pengaduan publik digital yang akuntabel mewajibkan keterbukaan pelacakan status tiket, penanggung jawab penyelesaian, serta batas waktu respons agar warga dapat memantau kinerja instansi."
  },
  {
    "id": "FSPE4203-15",
    "number": 15,
    "module": "Modul 3: Transformasi Layanan Publik Digital, OSS, Dukcapil, dan Smart City",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Teknologi Informasi Pemerintahan:\n(1) Keteladanan pimpinan puncak (\"if the Head doesn’t sign digitally, nobody else will\") + pendampingan sebaya + kemudahan UX merupakan tiga pengungkit adopsi transformasi digital birokrasi terkuat.\n(2) Penghapusan hak layanan publik bagi warga desa yang tidak memiliki alamat surat elektronik pribadi aktif.\n(3) Analitik data kebijakan bukan menggantikan pertimbangan etis dan partisipasi demokrasi, melainkan memberi cermin bukti empiris tajam (evidence-based policy) agar anggaran publik tepat sasaran.\n(4) Sistem modular melarang pertukaran data dengan sistem pembayaran bank resmi nasional.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(1), (2), dan (3)",
      "D": "(2), (3), dan (4)",
      "E": "(2) dan (4)"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan yang keliru adalah (2) digitalisasi inklusif tetap wajib menjamin akses layanan bagi warga lansia, penyandang disabilitas, maupun wilayah tanpa internet melalui loket pendampingan berbantuan (assisted digital channels); (4) keunggulan arsitektur modular berbasis API justru memudahkan sistem layanan pemerintahan terhubung aman dengan gerbang pembayaran resmi serta jaringan verifikasi kependudukan tanpa memrogram ulang seluruh aplikasi. Sebaliknya, pernyataan yang tepat yaitu (1) ketika pimpinan langsung membiasakan disposisi dan tanda tangan elektronik secara konsisten, hambatan budaya takut teknologi di jenjang staf cepat terkikis; (3) dasbor analitik mengungkap pola kebutuhan sosial secara cepat, namun ketetapan prioritas kebijakan tetap menuntut dialog publik dan kepekaan keadilan sosial dari pengambil keputusan."
  },
  {
    "id": "FSPE4203-16",
    "number": 16,
    "module": "Modul 4: Pengelolaan Arsip Elektronik Pemerintahan (SRIKANDI), TTE, dan Audit Trail",
    "prompt": "Aplikasi Umum Bidang Kearsipan Dinamis \"SRIKANDI\" (Sistem Informasi Kearsipan Dinamis Terintegrasi) merupakan implementasi nyata keterpaduan TI pemerintahan dan kearsipan di Indonesia. Nilai tambah strategis utama penerapan SRIKANDI lintas instansi pemerintah dibandingkan sistem persuratan kantor lokal lama adalah ...",
    "options": {
      "A": "menyatukan proses korespondensi dinas, disposisi elektronik, pemberkasan otomatis ke skema klasifikasi arsip, pengendalian akses SKKAAD, penautan JRA/penyusutan",
      "B": "sekadar menjadi aplikasi penyimpan berkas foto kegiatan seremonial upacara hari senin di kantor daerah",
      "C": "mengizinkan setiap pegawai menghapus otomatis surat keluar pimpinan yang tidak disukai dari pangkalan data pusat",
      "D": "mewajibkan berbagai surat masuk elektronik tetap dicetak rangkap tiga dan dikirim ulang melalui kurir sepeda motor",
      "E": "menghapus keberadaan Unit Pengolah dan Unit Kearsipan dari struktur organisasi berbagai kementerian"
    },
    "correctAnswer": "A",
    "explanation": "SRIKANDI mengintegrasikan empat instrumen kearsipan dinamis sekaligus memfasilitasi interoperabilitas surat-menyurat antar-kementerian/lembaga/pemda tanpa kertas dan terautentikasi TTE."
  },
  {
    "id": "FSPE4203-17",
    "number": 17,
    "module": "Modul 4: Pengelolaan Arsip Elektronik Pemerintahan (SRIKANDI), TTE, dan Audit Trail",
    "prompt": "Dalam penyelenggaraan Tanda Tangan Elektronik (TTE) pemerintahan di Indonesia (seperti melalui Balai Sertifikasi Elektronik / BSrE BSSN maupun PSrE tersertifikasi berdasarkan UU ITE dan PP PSTE), tiga jaminan hukum utama yang diberikan oleh tanda tangan elektronik tersertifikasi berbasis infrastruktur kunci publik (PKI) adalah ...",
    "options": {
      "A": "kecepatan pengunduhan gratis, ukuran berkas gambar kecil, dan perubahan warna otomatis tiap tahun",
      "B": "Autentikasi identitas penanda tangan, Keutuhan isi dokumen tak terubah setelah ditandatangani",
      "C": "kerahasiaan dominan sehingga dokumen bertanda tangan elektronik dilarang dibaca oleh siapa pun termasuk penerima resmi",
      "D": "kekebalan penuh terhadap berbagai masa retensi JRA sehingga dokumen otomatis menjadi arsip statis abadi",
      "E": "kebebasan mengedit kalimat nominal anggaran di dalam PDF setelah ditandatangani tanpa membatalkan sertifikatnya"
    },
    "correctAnswer": "B",
    "explanation": "Sertifikat elektronik tersertifikasi memenuhi prinsip pembuktian alat bukti elektronik yang kuat di persidangan maupun audit BPK/APIP."
  },
  {
    "id": "FSPE4203-18",
    "number": 18,
    "module": "Modul 4: Pengelolaan Arsip Elektronik Pemerintahan (SRIKANDI), TTE, dan Audit Trail",
    "prompt": "Masalah teknis jangka panjang yang sering muncul pada dokumen PDF pemerintahan bertanda tangan elektronik tersertifikasi apabila masa berlaku sertifikat elektronik pejabat penanda tangan habis (expired beberapa tahun kemudian) atau pejabat tersebut telah pensiun dapat diatasi sejak penciptaan dengan standar ...",
    "options": {
      "A": "meminta pejabat yang sudah pensiun datang kembali ke kantor setiap tahun untuk menandatangani ulang berbagai ribuan surat lama, berpedoman pada ketentuan teknis lokal sebelum dilakukan penyesuaian regulasi nasional, sekaligus dilaksanakan untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "B": "mencetak berbagai dokumen PDF ke kertas dan memusnahkan file elektronik aslinya sebelum sertifikat kedaluwarsa, mengikuti alur birokrasi konvensional yang berorientasi pada pengesahan berkas tercetak",
      "C": "menerapkan Long-Term Validation (LTV / PAdES-LTV) yang menyematkan bukti stempel waktu tepercaya serta rantai verifikasi OCSP/CRL dan sertifikat saat momen penandatanganan ke dalam PDF/A sehingga tetap valid diverifikasi puluhan tahun mendatang meski sertifikatnya kelak berakhir",
      "D": "mengalihkan sebagian besar tanda tangan elektronik kriptografis dengan tempelan gambar JPEG tanda tangan tangan biasa, sebagai bagian dari tata kelola operasional rutin di unit pelayanan publik konvensional masa transisi, sekaligus dilaksanakan sesuai prosedur administratif internal satuan kerja daerah",
      "E": "mematikan jam sistem komputer peladen agar tanggal kalender jarang bergerak maju melewati masa berlaku sertifikat, mengacu pada mekanisme koordinasi terpisah antarbidang dalam satu instansi pemerintah daerah"
    },
    "correctAnswer": "C",
    "explanation": "PAdES-LTV (Long-Term Validation) + format PDF/A + Trusted Timestamp membuktikan bahwa pada saat tanda tangan dibubuhkan, sertifikat benar-benar masih aktif sah—kunci preservasi arsip digital ber-TTE!"
  },
  {
    "id": "FSPE4203-19",
    "number": 19,
    "module": "Modul 4: Pengelolaan Arsip Elektronik Pemerintahan (SRIKANDI), TTE, dan Audit Trail",
    "prompt": "Apa fungsi krusial \"Jejak Audit Elektronik (Immutable Audit Trail / System Logs)\" dalam aplikasi layanan perizinan, keuangan, maupun kearsipan pemerintahan untuk mencegah penyimpangan administrasi?",
    "options": {
      "A": "sekadar menambah beban penuh kapasitas cakram keras server agar bagian TI umumnya mendapat anggaran pembelian server baru, untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "B": "membantu staf menghapus kesalahan input secara diam-diam tanpa meninggalkan catatan sedikit pun, dengan memprioritaskan kelengkapan dokumen fisik berjenjang",
      "C": "menampilkan berbagai kata sandi rahasia milik pengguna aplikasi ke layar beranda umum",
      "D": "merekam secara kronologis dan tidak dapat dimanipulasi mengenai siapa melakukan aksi apa, kapan waktunya, dan dari alamat jaringan mana",
      "E": "menggantikan berbagai peran lembaga pengawas internal maupun BPK dalam memeriksa kebenaran pertanggungjawaban anggaran, sesuai prosedur administratif internal satuan kerja daerah"
    },
    "correctAnswer": "D",
    "explanation": "Audit trail yang terlindungi (write-once/append-only logs) bertindak sebagai \"kotak hitam pesawat\" sistem informasi pemerintahan—melindungi pegawai jujur dari fitnah sekaligus membuktikan pelanggaran bila terjadi manipulasi data."
  },
  {
    "id": "FSPE4203-20",
    "number": 20,
    "module": "Modul 4: Pengelolaan Arsip Elektronik Pemerintahan (SRIKANDI), TTE, dan Audit Trail",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Teknologi Informasi Pemerintahan:\n(1) Pendekatan berbasis risiko dan layanan satu pintu menyederhanakan regulasi untuk mayoritas UMKM tanpa mengendurkan verifikasi atas kegiatan berisiko tinggi terhadap lingkungan dan keselamatan.\n(2) Kepemimpinan digital (digital leadership) pada eselon pengambil keputusan dan literasi data/keamanan pada aparatur lini depan menentukan apakah proyek TI menghasilkan transformasi nyata atau sekadar proyek belanja alat.\n(3) PP Nomor 71 Tahun 2019 (PSTE) mewajibkan sistem elektronik lingkup publik menempatkan pusat data dan pusat pemulihan bencana di wilayah Indonesia (kecuali pengecualian sangat ketat) demi kedaulatan hukum dan ketahanan nasional.\n(4) Jumlah formulir PDF kosong yang diunduh lalu tetap harus dicetak dan dibawa ke kantor pos fisik.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(2), (3), dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "E",
    "explanation": "Pernyataan yang benar yaitu (1) klasifikasi izin sesuai tingkat risiko membebaskan usaha mikro berisiko rendah dari antrean panjang sembari memusatkan pengawasan ketat pada industri berdampak lingkungan maupun keselamatan besar; (2) pengadaan perangkat lunak tanpa kemauan pimpinan menyederhanakan birokrasi hanya mengotomatiskan alur kerja lambat tanpa meningkatkan mutu layanan; (3) penyimpanan data strategis sektor publik di dalam yurisdiksi wilayah negara menjaga keutuhan penegakan hukum serta perlindungan informasi pemerintahan dari gangguan lintas batas. Sebaliknya, yang keliru adalah (4) mengunggah formulir statis PDF untuk dicetak dan diserahkan secara manual baru mencerminkan tahap digitalisasi permukaan (e-informasi), bukan layanan transaksi elektronik terpadu ujung-ke-ujung."
  },
  {
    "id": "FSPE4203-21",
    "number": 21,
    "module": "Modul 5: Keamanan Informasi, Ketahanan Siber (Cyber Resilience), dan Perlindungan Data Pemerintah",
    "prompt": "Serangan ransomware terhadap pusat data pemerintahan maupun lembaga publik beberapa tahun terakhir menunjukkan bahwa keamanan informasi pemerintahan harus menerapkan strategi \"Zero Trust Architecture\", yang prinsip dasarnya berbunyi ...",
    "options": {
      "A": "jangan pernah otomatis memercayai perangkat atau pengguna hanya karena sudah berada di dalam jaringan lokal kantor, selalu lakukan autentikasi kuat berlapis (MFA), hak akses paling minimal, segmentasi jaringan mikro, dan pemantauan berkelanjutan",
      "B": "tidak memercayai sistem komputer sama sekali sehingga berbagai layanan pemerintahan harus kembali menggunakan mesin tik manual, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan",
      "C": "membatasi sebagian besar staf TI memeriksa celah kerentanan aplikasi pemerintahan sebelum terjadi peretasan publik, guna memastikan kesesuaian format administrasi dokumen pada sistem layanan instansi",
      "D": "membagikan hak akses penuh administrator jaringan kepada setiap pejabat struktural agar tidak terjadi antrean, dengan memprioritaskan kelengkapan dokumen fisik secara berjenjang sebelum verifikasi",
      "E": "membayar uang tebusan secepat mungkin tanpa membangun cadangan luring terpisah (immutable backup), sebagai bagian dari tata kelola operasional rutin di unit pelayanan publik konvensional masa transisi"
    },
    "correctAnswer": "A",
    "explanation": "Model keamanan perimeter lama (\"benteng luar kuat tapi bagian dalam terbuka bebas\") runtuh begitu satu laptop staf terkena phishing; Zero Trust memverifikasi setiap akses ke tiap aset data."
  },
  {
    "id": "FSPE4203-22",
    "number": 22,
    "module": "Modul 5: Keamanan Informasi, Ketahanan Siber (Cyber Resilience), dan Perlindungan Data Pemerintah",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Teknologi Informasi Pemerintahan:\n(1) Reformasi Birokrasi jarang memperhitungkan indikator digitalisasi layanan publik maupun tata kelola kearsipan.\n(2) Aplikasi digital bukanlah patung semen yang selesai sekali bangun.\n(3) Pergeseran paradigma pembuktian autentisitas dari \"keunikan fisik blangko/kertas pengaman\" menuju \"verifikasi kriptografis sumber otoritatif\" memangkas biaya cetak blangko mahal sekaligus menutup peluang pemalsuan fisik.\n(4) Empat pilar Satu Data Indonesia (Standar Data, Metadata, Interoperabilitas, Kode Referensi/Data Induk) menyelesaikan akar masalah klasik birokrasi Indonesia di mana data kemiskinan atau lahan antar-kementerian sering bertolak belakang.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(2), (3), dan (4)",
      "C": "(1) dan (3)",
      "D": "(2) dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang benar yaitu (2) sistem informasi pemerintahan membutuhkan anggaran pemeliharaan berkelanjutan, penambalan celah keamanan rutin, dan penyesuaian fitur seiring perubahan regulasi pelayanan; (3) tanda tangan elektronik dan kode QR terhubung langsung ke server instansi penerbit memungkinkan pemindaian keabsahan seketika bahkan saat dokumen dicetak di kertas biasa; (4) keseragaman kamus definisi, struktur metadata, dan kode rujukan wilayah memungkinkan basis data antarinstansi bertukar otomatis secara konsisten tanpa tafsiran ganda. Sebaliknya, yang keliru adalah (1) evaluasi Reformasi Birokrasi nasional memasukkan secara eksplisit indeks SPBE serta hasil pengawasan kearsipan sebagai komponen penentu kematangan tata kelola instansi pemerintahan."
  },
  {
    "id": "FSPE4203-23",
    "number": 23,
    "module": "Modul 5: Keamanan Informasi, Ketahanan Siber (Cyber Resilience), dan Perlindungan Data Pemerintah",
    "prompt": "Berdasarkan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), instansi pemerintah selaku \"Pengendali Data Pribadi (Data Controller)\" saat mengumpulkan NIK, data biometrik, riwayat kesehatan, serta data keuangan warga melalui aplikasi layanan publik memikul kewajiban hukum mendasar berupa ...",
    "options": {
      "A": "menyimpan berbagai data warga selamanya tanpa batas waktu dan bebas menggunakannya untuk kampanye di luar tujuan awal layanan, untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "B": "mengalihkan tanggung jawab kebocoran data warga sepenuhnya kepada perusahaan pengembang aplikasi pihak ketiga tanpa pengawasan, sesuai prosedur administratif internal yang berlaku di masing-masing unit kerja daerah",
      "C": "memproses data secara sah berdasar dasar hukum jelas & terbatas pada tujuan spesifik, menjaga akurasi & keamanan teknis-organisasional, menunjuk Pejabat Pelindung Data Pribadi (DPO), membatasi retensi",
      "D": "mengunggah daftar tabel mentah penerima bantuan lengkap beserta nomor rekening dan alamat ke halaman beranda web sebagai bukti transparansi, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan",
      "E": "menolak berbagai hak warga negara untuk meminta perbaikan apabila terdapat kesalahan pencatatan data identitasnya di sistem, sesuai prosedur administratif internal satuan kerja daerah"
    },
    "correctAnswer": "C",
    "explanation": "Pemerintah mengumpulkan data warga terbesar di negara ini dengan sifat memaksa (warga tak bisa menolak demi mengurus KTP/pajak); karenanya kepatuhan penuh terhadap UU PDP adalah kewajiban konstitusional dan etis mutlak."
  },
  {
    "id": "FSPE4203-24",
    "number": 24,
    "module": "Modul 5: Keamanan Informasi, Ketahanan Siber (Cyber Resilience), dan Perlindungan Data Pemerintah",
    "prompt": "Mengapa celah keamanan manusia (\"Human Layer / Social Engineering\" seperti serangan phishing via pesan WhatsApp/surel mengatasnamakan pimpinan atau pengiriman file APK palsu) tetap menjadi penyebab utama sebagian besar insiden peretasan sistem pemerintahan meskipun instansi sudah membeli firewall mahal?",
    "options": {
      "A": "karena firewall perangkat keras hanya bekerja pada hari kerja Senin sampai Jumat dan mati otomatis di akhir pekan, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan",
      "B": "sebab sistem operasi komputer pemerintah tidak memiliki fitur pengaturan kata sandi pengguna sama sekali, mengacu pada mekanisme koordinasi terpisah antarbidang dalam satu instansi pemerintah daerah",
      "C": "karena berbagai peretas di dunia sudah memiliki akses kabel fisik langsung ke dalam gedung Pusat Data Nasional, guna memastikan kesesuaian format administrasi dokumen pada sistem layanan instansi",
      "D": "sebab penyerang memanipulasi psikologi kelengahan/rasa panik/kepatuhan pegawai untuk mencuri kredensial atau menyusup lewat akun sah tanpa perlu menjebol firewall secara teknis",
      "E": "karena pemakaian aplikasi perkantoran sumber terbuka umumnya mengandung virus bawaan pabrik pembuatnya, untuk menjaga kepatuhan prosedural pada pelaporan berkala"
    },
    "correctAnswer": "D",
    "explanation": "Keamanan siber pemerintahan tidak cukup ditangani tim TI di ruang server; setiap ASN, arsiparis, dan pimpinan adalah garis depan pertahanan (\"human firewall\") terhadap rekayasa sosial."
  },
  {
    "id": "FSPE4203-25",
    "number": 25,
    "module": "Modul 5: Keamanan Informasi, Ketahanan Siber (Cyber Resilience), dan Perlindungan Data Pemerintah",
    "prompt": "Dalam mengevaluasi sistem keamanan aplikasi layanan publik berbasis web sebelum resmi diluncurkan ke masyarakat luas, dua langkah pengujian teknis wajib yang membedakan \"penilaian kerentanan otomatis\" dengan \"simulasi serangan nyata terkendali\" oleh penguji independen adalah ...",
    "options": {
      "A": "cukup meminta programmer pembuat aplikasi sendiri mencoba membuka halaman depan dari ponselnya selama lima menit",
      "B": "mengunggah langsung aplikasi tanpa uji keamanan apa pun lalu menunggu laporan dari peretas luar di media sosial",
      "C": "sekadar memasang gambar gembok hijau statis di sudut kanan bawah halaman login aplikasi pemerintahan",
      "D": "melakukan uji kecepatan pengetikan operator loket di atas papan ketik standar kantor pelayanan publik",
      "E": "pelaksanaan Vulnerability Assessment serta Penetration Testing diikuti perbaikan temuan kritis sebelum go-live"
    },
    "correctAnswer": "E",
    "explanation": "Pentest sebelum go-live (dan berkala pascapembaruan) menangkap cacat kritis seperti IDOR (pengguna A bisa mengintip berkas PDF pengguna B cukup dengan mengganti angka ID pada alamat URL!)."
  },
  {
    "id": "FSPE4203-26",
    "number": 26,
    "module": "Modul 6: Data Terbuka (Open Government Data), Big Data, dan Analitik Kebijakan Publik",
    "prompt": "Gerakan \"Open Government Data (Satu Data Terbuka Pemerintah)\" seperti portal data.go.id memiliki dampak transformatif bagi demokrasi dan inovasi ekonomi apabila data publik yang tidak dikecualikan diterbitkan dalam format yang memenuhi syarat teknis ...",
    "options": {
      "A": "dapat dibaca mesin, memiliki lisensi terbuka jelas, terdokumentasi metadata standar, terkini, dan mudah diunduh gratis tanpa registrasi berbelit",
      "B": "berbagai tabel data anggaran ratusan halaman dipindai menjadi satu berkas gambar buram PDF berkapasitas besar yang tidak bisa disalin",
      "C": "setiap warga yang ingin melihat data jumlah sekolah daerah wajib mengajukan surat permohonan resmi bermeterai dan menunggu tiga puluh hari",
      "D": "data publik hanya dibuka bagi perusahaan asing besar berbayar tinggi di luar negeri sementara masyarakat lokal dibatasi",
      "E": "berbagai nama lengkap dan nomor induk kependudukan penerima bantuan sosial dipublikasikan telanjang dalam file Excel terbuka"
    },
    "correctAnswer": "A",
    "explanation": "\"PDF pindai gambar\" secara praktis mengunci data publik dari analisis otomatis; data terbuka berformat machine-readable (dengan tetap menyaring ketat data pribadi UU PDP!) menggerakkan riset, jurnalisme data, dan aplikasi layanan masyarakat."
  },
  {
    "id": "FSPE4203-27",
    "number": 27,
    "module": "Modul 6: Data Terbuka (Open Government Data), Big Data, dan Analitik Kebijakan Publik",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Teknologi Informasi Pemerintahan:\n(1) Ketiganya merupakan jabatan seremonial yang hanya hadir saat acara peresmian portal web tahunan saja.\n(2) Jumlah aplikasi ponsel berbeda yang harus diunduh oleh warga untuk mengurus satu jenis surat keterangan kelurahan saja.\n(3) Di era SPBE dan Satu Data Indonesia, arsiparis adalah arsitek tata kelola bukti dan data pemerintahan digital yang tak tergantikan!\n(4) Mengambil keputusan dinas resmi di aplikasi chat pribadi (\"shadow messaging\") merusak rantai bukti pemerintahan.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(1) dan (2)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang keliru adalah (1) produsen Data, Walidata, dan Pembina Data adalah peran operasional berjenjang dalam Satu Data Indonesia yang bertanggung jawab harian atas pengumpulan, pemeriksaan kesesuaian standar, pembinaan metodologi, dan penyebarluasan data akurat; (2) indikator keberhasilan layanan publik digital sejati adalah keterpaduan satu pintu dan penyederhanaan prosedur agar warga tidak dibebani keharusan mengunduh puluhan aplikasi terpisah. Sebaliknya, pernyataan yang tepat yaitu (3) penguasaan arsiparis atas konteks transaksi, penjadwalan retensi sistem informasi, serta pengendalian akses SKKAAD memastikan aplikasi pemerintahan menghasilkan bukti hukum yang terjaga utuh jangka panjang; (4) keputusan yang hanya berada di ponsel pribadi pejabat tidak masuk sistem manajemen rekod instansi sehingga mudah hilang saat pergantian pejabat dan melemahkan pembuktian audit."
  },
  {
    "id": "FSPE4203-28",
    "number": 28,
    "module": "Modul 6: Data Terbuka (Open Government Data), Big Data, dan Analitik Kebijakan Publik",
    "prompt": "Cermati dua pernyataan berikut pada materi Teknologi Informasi Pemerintahan:\nPernyataan: Pemerintahan digital yang inklusif selalu menyediakan \"assisted digital channels\" dan merancang sistem agar mudah dipakai siapa pun—bukan menghukum warga rentan karena ketimpangan akses.\nAlasan: Pemisahan peran Produsen–Walidata–Pembina Data menciptakan mekanisme kendali mutu dan kejelasan akuntabilitas asal-usul data pemerintahan.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar dan Alasan salah",
      "C": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "D": "Pernyataan salah dan Alasan benar",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "C",
    "explanation": "Kedua pernyataan benar secara terpisah—layanan digital inklusif menyediakan kanal berbantuan bagi kelompok rentan dan Satu Data Indonesia memisahkan peran produsen, walidata, serta pembina data—tetapi penyediaan kanal berbantuan fisik bagi warga bukan merupakan akibat dari pembagian peran kelembagaan walidata."
  },
  {
    "id": "FSPE4203-29",
    "number": 29,
    "module": "Modul 6: Data Terbuka (Open Government Data), Big Data, dan Analitik Kebijakan Publik",
    "prompt": "Ketika instansi pemerintah mulai mengadopsi \"Kecerdasan Buatan (Artificial Intelligence / AI)\" dalam pelayanan publik—seperti chatbot informasi warga 24 jam, pemeringkatan kelayakan penerima bantuan sosial, atau pra-penyaringan pengawasan pajak—prinsip utama \"Tata Kelola AI yang Etis dan Akuntabel di Sektor Publik\" menuntut adanya ...",
    "options": {
      "A": "penyerahan penuh keputusan pencabutan hak bantuan warga miskin ke model kotak hitam (black-box algorithm) tanpa hak banding manusia, untuk menjaga kepatuhan prosedural pada pelaporan berkala, sekaligus dilaksanakan sesuai prosedur administratif internal satuan kerja daerah",
      "B": "pelatihan model AI pemerintahan memakai data historis yang bias diskriminatif tanpa pernah diaudit keadilannya antarkelompok daerah, berdasarkan pembagian kewenangan struktural pelaksana teknis, sekaligus dilaksanakan dengan memprioritaskan kelengkapan dokumen fisik berjenjang",
      "C": "penolakan berbagai inovasi AI di sektor pemerintahan hingga seratus tahun mendatang meskipun beban antrean layanan sangat tinggi, dengan menekankan aspek pemenuhan syarat formalitas di tingkat pelaksana operasional",
      "D": "transparansi bahwa pengguna sedang berinteraksi dengan sistem otomatis/AI, keterjelasan alasan keputusan pada keputusan berdampak hak warga, audit berkala bias algoritmik, perlindungan data pelatihan dari kebocoran ke pihak luar",
      "E": "mengunggah berbagai arsip rahasia negara ke layanan AI komersial publik agar model bahasa dapat mempelajari surat keputusan menteri, guna memastikan kesesuaian format administrasi dokumen pada sistem layanan instansi, sekaligus dilaksanakan melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan"
    },
    "correctAnswer": "D",
    "explanation": "Keputusan administratif pemerintah berdampak langsung pada hak konstitusional warga negara (bantuan, izin, penegakan hukum); karenanya akuntabilitas, keterjelasan alasan hukum (explainability), dan mekanisme keberatan manusia wajib mutlak dijaga."
  },
  {
    "id": "FSPE4203-30",
    "number": 30,
    "module": "Modul 6: Data Terbuka (Open Government Data), Big Data, dan Analitik Kebijakan Publik",
    "prompt": "Apa prinsip paling penting dalam penyusunan kebijakan \"Open Source & Standar Terbuka\" dalam pengadaan perangkat lunak pemerintahan untuk mencegah fenomena \"Vendor Lock-In (ketergantungan sandera pada satu perusahaan pembuat sistem)\"?",
    "options": {
      "A": "menyerahkan berbagai hak cipta kode sumber dan hak akses pangkalan data pemerintahan selamanya kepada perusahaan pemenang tender pertama, mengacu pada mekanisme koordinasi terpisah antarbidang dalam satu instansi pemerintah daerah",
      "B": "memilih perangkat lunak yang menyimpan berbagai berkas arsip ke dalam format biner rahasia khusus yang hanya bisa dibuka oleh aplikasi buatan vendor tersebut, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan",
      "C": "membayar biaya sewa lisensi per pengguna yang terus naik setiap tahun tanpa memiliki cadangan ekspor data terstruktur, sesuai prosedur administratif internal satuan kerja daerah, sekaligus dilaksanakan untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "D": "membatasi sebagian besar tim TI instansi pemerintah mempelajari arsitektur sistem maupun cara kerja basis data milik lembaganya sendiri, sebagai bagian dari tata kelola operasional rutin di unit pelayanan publik konvensional masa transisi",
      "E": "mewajibkan kepemilikan penuh hak atas kode sumber aplikasi khusus pemerintah, penggunaan standar format data terbuka, dokumentasi API lengkap, dan klausul migrasi data tanpa hambatan dalam kontrak pengadaan TI"
    },
    "correctAnswer": "E",
    "explanation": "Vendor lock-in membuat lembaga pemerintah tersandera tarif perawatan selangit atau kehilangan akses terhadap datanya sendiri saat kontrak putus; kontrak cerdas mengunci kedaulatan kode sumber dan standar terbuka data."
  },
  {
    "id": "FSPE4203-31",
    "number": 31,
    "module": "Modul 7: Manajemen Proyek TI Pemerintahan, Pengadaan, dan Manajemen Perubahan Organisasi",
    "prompt": "Dalam tata kelola proyek TI pemerintahan di Indonesia, mengapa pendekatan pengembangan perangkat lunak \"Agile / Iteratif Bertahap dengan Uji Pengguna Awal\" kini lebih disarankan daripada pendekatan kaku \"Waterfall Satu Kali Jadi Akhir Tahun\" pada proyek besar yang kebutuhannya dinamis?",
    "options": {
      "A": "karena pengujian berkala dalam siklus pendek bersama pegawai layanan & warga nyata langsung mendeteksi kesalahan alur/UX sejak awal sehingga tidak terlanjur habis miliaran rupiah untuk aplikasi kaku yang baru ketahuan tak terpakai di bulan Desember",
      "B": "sebab pendekatan Agile membebaskan tim pengembang dari kewajiban membuat dokumentasi kode sumber, keamanan siber, maupun berita acara serah terima, untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "C": "karena proyek Agile boleh diluncurkan langsung ke publik tanpa menguji keamanan datanya terlebih dahulu, sebagai bagian dari tata kelola operasional rutin di unit pelayanan publik konvensional masa transisi",
      "D": "sebab metode Waterfall melarang adanya pertemuan koordinasi antara pembuat perangkat lunak dengan pimpinan instansi, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan",
      "E": "karena pendekatan Agile mengharuskan pengadaan perangkat keras server baru diganti setiap dua minggu sekali, mengacu pada mekanisme koordinasi terpisah antarbidang dalam satu instansi pemerintah daerah"
    },
    "correctAnswer": "A",
    "explanation": "Proyek TI pemerintah sering gagal karena kebutuhan ditulis kaku di awal lalu vendor mengunci diri 10 bulan dan menyerahkan aplikasi aneh di akhir tahun anggaran; siklus iteratif cepat melibatkan pengguna sejak dini."
  },
  {
    "id": "FSPE4203-32",
    "number": 32,
    "module": "Modul 7: Manajemen Proyek TI Pemerintahan, Pengadaan, dan Manajemen Perubahan Organisasi",
    "prompt": "Cermati dua pernyataan berikut pada materi Teknologi Informasi Pemerintahan:\nPernyataan: Metrik user-centric membongkar aplikasi \"bagus menurut pembuatnya, menyiksa bagi warganya\".\nAlasan: Sistem modular melarang pertukaran data dengan sistem pembayaran bank resmi nasional.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar dan Alasan salah",
      "C": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "D": "Pernyataan salah dan Alasan benar",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan pertama benar karena metrik berpusat pengguna mengukur kemudahan riil warga memakai layanan, sedangkan alasan salah karena arsitektur modular justru memudahkan integrasi API antara portal pemerintah dan sistem pembayaran perbankan resmi."
  },
  {
    "id": "FSPE4203-33",
    "number": 33,
    "module": "Modul 7: Manajemen Proyek TI Pemerintahan, Pengadaan, dan Manajemen Perubahan Organisasi",
    "prompt": "Apa peran penting \"Chief Information Officer (CIO) / Koordinator SPBE Instansi serta Arsitektur Tata Kelola TI (COBIT / ITIL)\" dalam mengendalikan proyek teknologi informasi di kementerian atau pemerintah daerah?",
    "options": {
      "A": "sekadar memesan kabel jaringan serta mengganti tinta printer berbagai bagian umum di gedung kantor pusat, sesuai prosedur administratif internal satuan kerja daerah",
      "B": "memastikan setiap kepala bidang bebas membeli perangkat lunak apa pun memakai dana unit tanpa melapor ke koordinator TI, mengacu pada mekanisme koordinasi terpisah antarbidang dalam satu instansi pemerintah daerah",
      "C": "menyelaraskan investasi TI dengan tujuan strategis pelayanan instansi, mengendalikan manajemen portofolio agar bebas duplikasi, memastikan standar operasi layanan (ITSM/ITIL) termasuk pemulihan gangguan",
      "D": "mengambil alih berbagai kewenangan substantif pelayanan kesehatan, pendidikan, dan hukum dari dinas terkait, untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "E": "melarang penggunaan sistem komputer sumber terbuka demi menjaga monopoli satu merek perangkat lunak komersial, sebagai bagian dari tata kelola operasional rutin di unit pelayanan publik konvensional masa transisi"
    },
    "correctAnswer": "C",
    "explanation": "Tata kelola TI (IT Governance seperti COBIT) menjamin teknologi informasi dikelola sebagai aset strategis akuntabel yang bernilai bagi publik, bukan sekadar urusan teknis ruang server belakang."
  },
  {
    "id": "FSPE4203-34",
    "number": 34,
    "module": "Modul 7: Manajemen Proyek TI Pemerintahan, Pengadaan, dan Manajemen Perubahan Organisasi",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Teknologi Informasi Pemerintahan yang TIDAK TEPAT?",
    "options": {
      "A": "Mengambil keputusan dinas resmi di aplikasi chat pribadi (\"shadow messaging\") merusak rantai bukti pemerintahan.",
      "B": "Metrik user-centric membongkar aplikasi \"bagus menurut pembuatnya, menyiksa bagi warganya\".",
      "C": "Di era SPBE dan Satu Data Indonesia, arsiparis adalah arsitek tata kelola bukti dan data pemerintahan digital yang tak tergantikan!",
      "D": "Penghapusan hak layanan publik bagi warga desa yang tidak memiliki alamat surat elektronik pribadi aktif.",
      "E": "Pemisahan peran Produsen–Walidata–Pembina Data menciptakan mekanisme kendali mutu dan kejelasan akuntabilitas asal-usul data pemerintahan."
    },
    "correctAnswer": "D",
    "explanation": "Pilihan D keliru karena digitalisasi inklusif tetap wajib menjamin akses layanan bagi warga lansia, penyandang disabilitas, maupun wilayah tanpa internet melalui loket pendampingan berbantuan (assisted digital channels). Keempat pernyataan lainnya benar karena keputusan yang hanya berada di ponsel pribadi pejabat tidak masuk sistem manajemen rekod instansi sehingga mudah hilang saat pergantian pejabat dan melemahkan pembuktian audit, pengukuran keberhasilan berbasis tingkat penyelesaian tugas pengguna dan kemudahan navigasi menguji nilai guna nyata di tangan warga, bukan sekadar kecanggihan teknis di ruang pengembang, penguasaan arsiparis atas konteks transaksi, penjadwalan retensi sistem informasi, serta pengendalian akses SKKAAD memastikan aplikasi pemerintahan menghasilkan bukti hukum yang terjaga utuh jangka panjang, dan pembagian tanggung jawab yang jernih memisahkan unit pembuat data lapangan dari walidata verifikator standar dan pembina statistik sehingga validitas data lintas instansi lebih terjamin."
  },
  {
    "id": "FSPE4203-35",
    "number": 35,
    "module": "Modul 7: Manajemen Proyek TI Pemerintahan, Pengadaan, dan Manajemen Perubahan Organisasi",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Teknologi Informasi Pemerintahan, KECUALI ...",
    "options": {
      "A": "Mengambil keputusan dinas resmi di aplikasi chat pribadi (\"shadow messaging\") merusak rantai bukti pemerintahan.",
      "B": "Di era SPBE dan Satu Data Indonesia, arsiparis adalah arsitek tata kelola bukti dan data pemerintahan digital yang tak tergantikan!",
      "C": "Pemisahan peran Produsen–Walidata–Pembina Data menciptakan mekanisme kendali mutu dan kejelasan akuntabilitas asal-usul data pemerintahan.",
      "D": "Metrik user-centric membongkar aplikasi \"bagus menurut pembuatnya, menyiksa bagi warganya\".",
      "E": "Penutupan akses laporan tindak lanjut sehingga warga jarang mengetahui apakah aduannya sudah diselesaikan atau diabaikan."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena sistem pengaduan publik digital yang akuntabel mewajibkan keterbukaan pelacakan status tiket, penanggung jawab penyelesaian, serta batas waktu respons agar warga dapat memantau kinerja instansi. Keempat pernyataan lainnya benar karena keputusan yang hanya berada di ponsel pribadi pejabat tidak masuk sistem manajemen rekod instansi sehingga mudah hilang saat pergantian pejabat dan melemahkan pembuktian audit, penguasaan arsiparis atas konteks transaksi, penjadwalan retensi sistem informasi, serta pengendalian akses SKKAAD memastikan aplikasi pemerintahan menghasilkan bukti hukum yang terjaga utuh jangka panjang, pembagian tanggung jawab yang jernih memisahkan unit pembuat data lapangan dari walidata verifikator standar dan pembina statistik sehingga validitas data lintas instansi lebih terjamin, dan pengukuran keberhasilan berbasis tingkat penyelesaian tugas pengguna dan kemudahan navigasi menguji nilai guna nyata di tangan warga, bukan sekadar kecanggihan teknis di ruang pengembang."
  },
  {
    "id": "FSPE4203-36",
    "number": 36,
    "module": "Modul 8: Evaluasi Indeks SPBE, Audit Sistem Informasi, dan Tata Kelola Risiko TI",
    "prompt": "Dalam kerangka Evaluasi Nasional Sistem Pemerintahan Berbasis Elektronik (Pemantauan & Evaluasi SPBE), bagaimana penilaian tingkat kematangan (Level 1 sampai Level 5) pada domain Layanan dan Tata Kelola diukur agar tidak berhenti pada klaim keberadaan aplikasi semata?",
    "options": {
      "A": "diukur secara berjenjang mulai dari sekadar ada ide/konsep -> sudah diterapkan terbatas -> sudah terstandar terdokumentasi -> sudah terintegrasi lintas unit/instansi serta dievaluasi kinerjanya berbasis data -> hingga terus dioptimalkan adaptif berkelanjutan",
      "B": "diukur semata berdasarkan seberapa menarik warna tampilan desain halaman beranda situs web pemda di mata juri lomba, sebagai bagian dari tata kelola operasional rutin di unit pelayanan publik konvensional masa transisi",
      "C": "diukur hanya dengan menghitung banyaknya jumlah komputer meja dan printer yang dibeli kantor daerah dalam satu tahun, mengacu pada mekanisme koordinasi terpisah antarbidang dalam satu instansi pemerintah daerah",
      "D": "berbagai kementerian pusat otomatis langsung mendapat Level 5 tanpa pernah diperiksa oleh tim asesor eksternal, mengikuti alur birokrasi konvensional yang berorientasi pada pengesahan berkas tercetak",
      "E": "tingkat kematangan dihitung dari jumlah unggahan video promosi kepala daerah di platform hiburan daring, sesuai prosedur administratif internal yang berlaku di masing-masing unit kerja daerah"
    },
    "correctAnswer": "A",
    "explanation": "Skala kematangan kapabilitas (CMMI-inspired maturity model) pada SPBE membedakan tajam antara \"ada aplikasi\" (Level 2–3) dengan \"terintegrasi bermakna, terukur, dan dioptimalkan berkelanjutan\" (Level 4–5)."
  },
  {
    "id": "FSPE4203-37",
    "number": 37,
    "module": "Modul 8: Evaluasi Indeks SPBE, Audit Sistem Informasi, dan Tata Kelola Risiko TI",
    "prompt": "Salah satu temuan klasik \"Audit Sistem Informasi & Audit Teknologi Informasi Pemerintahan\" (berdasarkan standar audit TI & SPBE) pada aplikasi layanan publik yang sering bermasalah di akhir tahun anggaran adalah lemahnya \"Pengendalian Perubahan Aplikasi (Change Management Control)\", yakni ketika ...",
    "options": {
      "A": "pembaruan kode program dilakukan terlebih dahulu di lingkungan uji (staging), terdokumentasi riwayat perubahannya di sistem kontrol versi, lalu disetujui sebelum masuk produksi, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan",
      "B": "programmer langsung mengubah kode program maupun mengedit langsung baris angka transaksi di basis data produksi tanpa catatan tiket perubahan maupun jejak persetujuan berwenang sehingga rawan kecurangan atau merusak layanan aktif",
      "C": "tim keamanan siber melakukan pemindaian rutin atas celah kerentanan aplikasi setelah fitur baru ditambahkan, guna memastikan kesesuaian format administrasi dokumen pada sistem layanan instansi",
      "D": "pengguna masyarakat menerima pemberitahuan jadwal pemeliharaan sistem terencana pada malam akhir pekan, tanpa menyelaraskan standar pertukaran data terpadu antarinstansi pemerintah terkait",
      "E": "salinan cadangan basis data diamankan sebelum proses pemutakhiran sistem operasi peladen dijalankan, dengan menekankan aspek pemenuhan syarat formalitas di tingkat pelaksana operasional"
    },
    "correctAnswer": "B",
    "explanation": "Pemisahan lingkungan Development–Testing–Production serta larangan mengutak-atik data produksi secara langsung di balik meja tanpa audit log adalah standar kontrol internal dasar audit TI pemerintahan."
  },
  {
    "id": "FSPE4203-38",
    "number": 38,
    "module": "Modul 8: Evaluasi Indeks SPBE, Audit Sistem Informasi, dan Tata Kelola Risiko TI",
    "prompt": "Dari pernyataan-pernyataan tentang Teknologi Informasi Pemerintahan berikut ini, manakah yang KELIRU atau tidak sesuai dengan prinsip BMP?",
    "options": {
      "A": "Mengambil keputusan dinas resmi di aplikasi chat pribadi (\"shadow messaging\") merusak rantai bukti pemerintahan.",
      "B": "Aplikasi digital bukanlah patung semen yang selesai sekali bangun.",
      "C": "Jumlah formulir PDF kosong yang diunduh lalu tetap harus dicetak dan dibawa ke kantor pos fisik.",
      "D": "Data di basis data relasional terus diperbarui (\"overwritten\").",
      "E": "Di era SPBE dan Satu Data Indonesia, arsiparis adalah arsitek tata kelola bukti dan data pemerintahan digital yang tak tergantikan!"
    },
    "correctAnswer": "C",
    "explanation": "Pilihan C keliru karena mengunggah formulir statis PDF untuk dicetak dan diserahkan secara manual baru mencerminkan tahap digitalisasi permukaan (e-informasi), bukan layanan transaksi elektronik terpadu ujung-ke-ujung. Keempat pernyataan lainnya benar karena keputusan yang hanya berada di ponsel pribadi pejabat tidak masuk sistem manajemen rekod instansi sehingga mudah hilang saat pergantian pejabat dan melemahkan pembuktian audit, sistem informasi pemerintahan membutuhkan anggaran pemeliharaan berkelanjutan, penambalan celah keamanan rutin, dan penyesuaian fitur seiring perubahan regulasi pelayanan, nilai kolom pada basis data transaksi dapat ditimpa oleh pembaruan terbaru kecuali sistem dirancang menyimpan rekod salinan statis (snapshot) atau log riwayat perubahan untuk kebutuhan pembuktian historis, dan penguasaan arsiparis atas konteks transaksi, penjadwalan retensi sistem informasi, serta pengendalian akses SKKAAD memastikan aplikasi pemerintahan menghasilkan bukti hukum yang terjaga utuh jangka panjang."
  },
  {
    "id": "FSPE4203-39",
    "number": 39,
    "module": "Modul 8: Evaluasi Indeks SPBE, Audit Sistem Informasi, dan Tata Kelola Risiko TI",
    "prompt": "Suatu sistem pendaftaran layanan kesehatan dan bantuan sosial daring mengalami lumpuh total (crash / downtime) tepat pada hari pembukaan serentak akibat lonjakan ratusan ribu akses bersamaan. Dalam perancangan arsitektur ketahanan infrastruktur TI pemerintahan, solusi teknis paling tepat untuk mencegah kegagalan kapasitas semacam ini adalah ...",
    "options": {
      "A": "membagi jadwal akses warga berdasarkan huruf awal nama depan dari A sampai Z per minggu tanpa memperbaiki peladen, tanpa menyelaraskan standar pertukaran data terpadu antarinstansi pemerintah terkait",
      "B": "mematikan situs web selama sepuluh jam pertama dan menyuruh berbagai warga antre fisik di lapangan terbuka kota, untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "C": "mengurangi peran validasi keamanan sistem agar proses masuk basis data berjalan lebih cepat tanpa pengecekan identitas, guna memastikan kesesuaian format administrasi dokumen pada sistem layanan instansi",
      "D": "merancang arsitektur elastis dengan penyeimbang beban, caching cerdas, skala otomatis (auto-scaling) di infrastruktur komputasi awan pemerintah, antrean virtual bila puncak ekstrem",
      "E": "menggunakan satu komputer peladen tunggal di ruang rapat dinas tanpa sistem cadangan maupun pemantauan lalu lintas data, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan"
    },
    "correctAnswer": "D",
    "explanation": "Kegagalan puncak beban (peak load failure saat PPDB, seleksi ASN, atau bansos) meruntuhkan kepercayaan publik seketika; load testing dan arsitektur scalable/elastic memitigasinya jauh sebelum hari-H."
  },
  {
    "id": "FSPE4203-40",
    "number": 40,
    "module": "Modul 8: Evaluasi Indeks SPBE, Audit Sistem Informasi, dan Tata Kelola Risiko TI",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Teknologi Informasi Pemerintahan, KECUALI ...",
    "options": {
      "A": "Mengambil keputusan dinas resmi di aplikasi chat pribadi (\"shadow messaging\") merusak rantai bukti pemerintahan.",
      "B": "Metrik user-centric membongkar aplikasi \"bagus menurut pembuatnya, menyiksa bagi warganya\".",
      "C": "Di era SPBE dan Satu Data Indonesia, arsiparis adalah arsitek tata kelola bukti dan data pemerintahan digital yang tak tergantikan!",
      "D": "Pemisahan peran Produsen–Walidata–Pembina Data menciptakan mekanisme kendali mutu dan kejelasan akuntabilitas asal-usul data pemerintahan.",
      "E": "Reformasi Birokrasi jarang memperhitungkan indikator digitalisasi layanan publik maupun tata kelola kearsipan."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena evaluasi Reformasi Birokrasi nasional memasukkan secara eksplisit indeks SPBE serta hasil pengawasan kearsipan sebagai komponen penentu kematangan tata kelola instansi pemerintahan. Keempat pernyataan lainnya benar karena keputusan yang hanya berada di ponsel pribadi pejabat tidak masuk sistem manajemen rekod instansi sehingga mudah hilang saat pergantian pejabat dan melemahkan pembuktian audit, pengukuran keberhasilan berbasis tingkat penyelesaian tugas pengguna dan kemudahan navigasi menguji nilai guna nyata di tangan warga, bukan sekadar kecanggihan teknis di ruang pengembang, penguasaan arsiparis atas konteks transaksi, penjadwalan retensi sistem informasi, serta pengendalian akses SKKAAD memastikan aplikasi pemerintahan menghasilkan bukti hukum yang terjaga utuh jangka panjang, dan pembagian tanggung jawab yang jernih memisahkan unit pembuat data lapangan dari walidata verifikator standar dan pembina statistik sehingga validitas data lintas instansi lebih terjamin."
  },
  {
    "id": "FSPE4203-41",
    "number": 41,
    "module": "Modul 9: Tantangan Kontemporer Pemerintahan Digital, Etika Publik, dan Peran Strategis Arsiparis",
    "prompt": "Dalam ekosistem pemerintahan digital di era media sosial dan portal layanan publik, ancaman fenomena \"Algoritma Bias dan Ketimpangan Akses Layanan (Algorithmic & Digital Exclusion)\" dapat dicegah oleh perancang kebijakan TI pemerintahan melalui langkah ...",
    "options": {
      "A": "melibatkan kelompok rentan dalam pengujian desain layanan (co-design), menyediakan transparansi & hak koreksi manusia atas keputusan otomatis",
      "B": "mewajibkan berbagai masyarakat memiliki ponsel pintar model terbaru sebelum berhak memperoleh layanan kesehatan dasar",
      "C": "menggunakan sistem kecerdasan buatan sepenuhnya tanpa pengawasan atau audit dampak sosial antarkelompok pendapatan",
      "D": "mengunci berbagai pengaduan warga yang berpendidikan dasar agar tidak masuk ke antrean sistem prioritas layanan kota",
      "E": "menyerahkan penentuan kriteria penerima bantuan sosial daerah secara tertutup kepada algoritma milik perusahaan swasta luar negeri"
    },
    "correctAnswer": "A",
    "explanation": "Teknologi tidak pernah netral secara sosial; tanpa kesadaran keadilan inklusif sejak tahap perancangan, otomatisasi justru memperlebar kesenjangan antara warga mapan teknologi dan kelompok terpinggirkan."
  },
  {
    "id": "FSPE4203-42",
    "number": 42,
    "module": "Modul 9: Tantangan Kontemporer Pemerintahan Digital, Etika Publik, dan Peran Strategis Arsiparis",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Teknologi Informasi Pemerintahan yang TIDAK TEPAT?",
    "options": {
      "A": "Metrik user-centric membongkar aplikasi \"bagus menurut pembuatnya, menyiksa bagi warganya\".",
      "B": "Sistem modular melarang pertukaran data dengan sistem pembayaran bank resmi nasional.",
      "C": "Aplikasi digital bukanlah patung semen yang selesai sekali bangun.",
      "D": "Data di basis data relasional terus diperbarui (\"overwritten\").",
      "E": "Mengambil keputusan dinas resmi di aplikasi chat pribadi (\"shadow messaging\") merusak rantai bukti pemerintahan."
    },
    "correctAnswer": "B",
    "explanation": "Pilihan B keliru karena keunggulan arsitektur modular berbasis API justru memudahkan sistem layanan pemerintahan terhubung aman dengan gerbang pembayaran resmi serta jaringan verifikasi kependudukan tanpa memrogram ulang seluruh aplikasi. Keempat pernyataan lainnya benar karena pengukuran keberhasilan berbasis tingkat penyelesaian tugas pengguna dan kemudahan navigasi menguji nilai guna nyata di tangan warga, bukan sekadar kecanggihan teknis di ruang pengembang, sistem informasi pemerintahan membutuhkan anggaran pemeliharaan berkelanjutan, penambalan celah keamanan rutin, dan penyesuaian fitur seiring perubahan regulasi pelayanan, nilai kolom pada basis data transaksi dapat ditimpa oleh pembaruan terbaru kecuali sistem dirancang menyimpan rekod salinan statis (snapshot) atau log riwayat perubahan untuk kebutuhan pembuktian historis, dan keputusan yang hanya berada di ponsel pribadi pejabat tidak masuk sistem manajemen rekod instansi sehingga mudah hilang saat pergantian pejabat dan melemahkan pembuktian audit."
  },
  {
    "id": "FSPE4203-43",
    "number": 43,
    "module": "Modul 1: Paradigma E-Government, Pemerintahan Digital, dan SPBE",
    "prompt": "\"Transformasi pemerintahan digital berkelanjutan terwujud apabila negara bertindak sebagai penyedia infrastruktur platform publik bersama—seperti identitas digital, pembayaran, dan gerbang pertukaran data terbuka—agar setiap instansi berinovasi tanpa membangun sistem berulang dari nol\" merupakan gagasan dari ...",
    "options": {
      "A": "Max Weber dan Woodrow Wilson (birokrasi klasik)",
      "B": "David Osborne dan Ted Gaebler (NPM awal)",
      "C": "Patrick Dunleavy dan Helen Margetts (era digital)",
      "D": "Manuel Castells dan Shoshana Zuboff (jaringan)",
      "E": "Tim O'Reilly"
    },
    "correctAnswer": "E",
    "explanation": "Tim O'Reilly memopulerkan konsep Government as a Platform (GaaP) yang menginspirasi arsitektur SPBE terpadu dan layanan infrastruktur digital publik bersama guna menghentikan duplikasi ribuan aplikasi terpisah lintas dinas. Tokoh lain mengembangkan tipe ideal birokrasi, NPM klasik, tata kelola era digital, serta teori masyarakat jaringan."
  },
  {
    "id": "FSPE4203-44",
    "number": 44,
    "module": "Modul 1: Paradigma E-Government, Pemerintahan Digital, dan SPBE",
    "prompt": "\"Kematangan e-government dalam pelayanan publik berkembang bertahap melalui empat jenjang evolusi—kehadiran katalog informasi daring, transaksi dua arah, integrasi vertikal antartingkat pemerintahan, hingga integrasi horizontal lintas dinas berpusat pada warga\" tersebut dirumuskan oleh ...",
    "options": {
      "A": "Christopher Pollitt dan Geert Bouckaert (reformasi)",
      "B": "Karen Layne dan Jungwoo Lee",
      "C": "Richard Heeks dan Jane Fountain (kelembagaan TI)",
      "D": "Elinor Ostrom dan Vincent Ostrom (polisentris)",
      "E": "Christopher Hood dan Michael Barzelay (NPM)"
    },
    "correctAnswer": "B",
    "explanation": "Karen Layne dan Jungwoo Lee merumuskan model empat tahap kematangan e-government (Cataloguing, Transaction, Vertical Integration, Horizontal Integration) yang memperlihatkan bahwa puncak pemerintahan digital bukanlah sekadar punya situs web, melainkan layanan satu pintu terhubung antarinstansi bagi warga. Tokoh lain mengulas reformasi manajemen publik, kegagalan proyek TIK negara berkembang, dan tata kelola polisentris."
  },
  {
    "id": "FSPE4203-45",
    "number": 45,
    "module": "Modul 9: Tantangan Kontemporer Pemerintahan Digital, Etika Publik, dan Peran Strategis Arsiparis",
    "prompt": "Seorang mahasiswa Kearsipan dan calon aparatur pengelola informasi diminta memberi masukan rancangan aplikasi baru \"Sistem Manajemen Bantuan Sosial Daerah\". Masukan khas berperspektif Kearsipan & TI Pemerintahan yang membedakannya dari analis sistem biasa adalah memastikan sejak awal aplikasi memiliki ...",
    "options": {
      "A": "hanya fitur unggah foto kegiatan seremonial pembagian sembako tanpa data identitas maupun berita acara serah terima, dengan menekankan aspek pemenuhan syarat formalitas di tingkat pelaksana operasional",
      "B": "tombol hapus langsung permanen bagi berbagai admin kecamatan untuk menghilangkan data penerima tahun lalu agar tabel bersih, guna memastikan kesesuaian format administrasi dokumen pada sistem layanan instansi",
      "C": "antarmuka warna cerah mencolok tanpa menyertakan kolom log perubahan maupun klasifikasi tingkat kerahasiaan data, berpedoman pada ketentuan teknis lokal sebelum dilakukan penyesuaian regulasi nasional",
      "D": "kewajiban mencetak berbagai daftar penerima ke lima ratus halaman kertas per desa setiap minggu sebagai satu-satunya arsip sah, melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan",
      "E": "penangkapan bukti transaksi pencairan terautentikasi TTE, log audit tak terubah siapa mengubah status kelayakan siapa, enkripsi & pembatasan akses data sensitif sesuai SKKAAD/UU PDP"
    },
    "correctAnswer": "E",
    "explanation": "Integrasi \"Records & Governance by Design\" sejak fase analisis kebutuhan sistem memastikan aplikasi pemerintahan tidak hanya cepat melayani transaksi hari ini, tetapi juga tangguh diaudit lima hingga sepuluh tahun kelak."
  },
  {
    "id": "FSPE4203-46",
    "number": 46,
    "module": "Modul 9: Tantangan Kontemporer Pemerintahan Digital, Etika Publik, dan Peran Strategis Arsiparis",
    "prompt": "Dalam situasi krisis bencana alam besar ketika menara BTS telekomunikasi dan jaringan kabel listrik lokal di wilayah terdampak padam selama berhari-hari, langkah kesiapsiagaan infrastruktur \"Ketahanan TI Pemerintahan Darurat\" agar pelayanan posko dan akses data vital tetap berjalan adalah ...",
    "options": {
      "A": "menyiapkan replikasi basis data kritis di Pusat Data wilayah geografis berbeda (DRC), komunikasi satelit/radio darurat portabel bagi posko pemerintah daerah, pasokan daya cadangan memadai",
      "B": "menghentikan berbagai operasi pertolongan bencana daerah sampai berbagai jaringan kabel serat optik kota selesai diperbaiki sebulan kemudian",
      "C": "mengandalkan satu peladen tunggal yang berada tepat di lantai dasar kantor bupati di zona pusat gempa, dengan memprioritaskan kelengkapan dokumen fisik berjenjang",
      "D": "menyimpan berbagai kata sandi sistem pemerintahan darurat hanya di dalam aplikasi telepon seluler yang kehabisan baterai, untuk menjaga kepatuhan prosedural pada pelaporan berkala",
      "E": "melarang petugas posko lapangan mencatat distribusi logistik secara manual darurat sebelum listrik kembali menyala, sesuai prosedur administratif internal satuan kerja daerah"
    },
    "correctAnswer": "A",
    "explanation": "Disaster Recovery Center (DRC) di zona bencana berbeda + fallback luring terstandar memastikan pemerintahan tidak lumpuh saat bencana alam melanda infrastruktur lokal."
  },
  {
    "id": "FSPE4203-47",
    "number": 47,
    "module": "Modul 9: Tantangan Kontemporer Pemerintahan Digital, Etika Publik, dan Peran Strategis Arsiparis",
    "prompt": "Apa bahaya laten dari fenomena \"Dashboard-itis / Pencitraan Digital Kosong\" pada proyek Teknologi Informasi Pemerintahan daerah?",
    "options": {
      "A": "pemerintah daerah mempublikasikan data terbuka jujur lengkap beserta capaian yang masih rendah untuk diperbaiki bersama warga, untuk menjaga kepatuhan prosedural pada pelaporan berkala, sekaligus dilaksanakan melalui pengawasan internal terbatas di lingkungan satuan kerja pengusul kebijakan",
      "B": "pemerintah berlomba-lomba memamerkan tampilan layar dasbor canggih dan ratusan nama aplikasi inovasi baru ke publik serta tim penilai pusat, namun data di baliknya tidak terintegrasi, usang tak diperbarui, atau layanan nyata di loket masyarakat tetap lambat berbelit",
      "C": "unit TI dan unit kearsipan bekerja sama membersihkan data duplikat agar statistik kinerja layanan menjadi akurat, mengacu pada mekanisme koordinasi terpisah antarbidang dalam satu instansi pemerintah daerah",
      "D": "aplikasi mobile daerah dirombak sederhana menjadi satu portal terpadu yang mudah dipakai warga desa, mengikuti alur birokrasi konvensional yang berorientasi pada pengesahan berkas tercetak",
      "E": "pemerintah daerah memangkas langkah birokrasi persetujuan berjenjang yang sebelumnya tumpang tindih di sistem manual, sebagai bagian dari tata kelola operasional rutin di unit pelayanan publik konvensional masa transisi"
    },
    "correctAnswer": "B",
    "explanation": "Transformasi digital pemerintahan sejati diukur dari hilangnya hambatan hidup warga (waktu urus izin singkat, data akurat, bebas pungli), bukan dari banyaknya aplikasi dan layar dasbor pajangan."
  },
  {
    "id": "FSPE4203-48",
    "number": 48,
    "module": "Modul 9: Tantangan Kontemporer Pemerintahan Digital, Etika Publik, dan Peran Strategis Arsiparis",
    "prompt": "Untuk mendorong kepercayaan masyarakat menggunakan aplikasi layanan publik baru pemerintahan—sekaligus mencegah keluhan atas ketidakpastian pemrosesan berkas—fitur transparansi berbasis teknologi yang sangat efektif dibangun dalam sistem perizinan dan administrasi publik adalah ...",
    "options": {
      "A": "menampilkan pesan \"Permohonan Anda sedang diproses\" selama enam bulan berturut-turut tanpa menjelaskan berada di meja mana",
      "B": "menyembunyikan estimasi waktu penyelesaian standar agar pemohon wajib datang menanyakan langsung ke ruang pegawai tiap hari",
      "C": "fitur pelacakan status berkas real-time yang memperlihatkan tahapan proses terkini, indikator pemenuhan batas waktu SLA",
      "D": "membuka berbagai dokumen rahasia pribadi pemohon agar dapat dilihat secara bebas oleh berbagai pengunjung situs web lain",
      "E": "mewajibkan pemohon menelepon sepuluh nomor ekstensi berbeda untuk mengetahui apakah suratnya sudah ditandatangani"
    },
    "correctAnswer": "C",
    "explanation": "Transparansi alur tracking (\"visible workflow\") membunuh ruang gelap percaloan dan pungli karena warga tahu persis di tahap mana berkasnya berada dan kapan batas waktu sah penyelesaiannya."
  },
  {
    "id": "FSPE4203-49",
    "number": 49,
    "module": "Modul 9: Tantangan Kontemporer Pemerintahan Digital, Etika Publik, dan Peran Strategis Arsiparis",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Teknologi Informasi Pemerintahan, KECUALI ...",
    "options": {
      "A": "Metrik user-centric membongkar aplikasi \"bagus menurut pembuatnya, menyiksa bagi warganya\".",
      "B": "Mengambil keputusan dinas resmi di aplikasi chat pribadi (\"shadow messaging\") merusak rantai bukti pemerintahan.",
      "C": "Di era SPBE dan Satu Data Indonesia, arsiparis adalah arsitek tata kelola bukti dan data pemerintahan digital yang tak tergantikan!",
      "D": "Ketiganya merupakan jabatan seremonial yang hanya hadir saat acara peresmian portal web tahunan saja.",
      "E": "Aplikasi digital bukanlah patung semen yang selesai sekali bangun."
    },
    "correctAnswer": "D",
    "explanation": "Pilihan D keliru karena produsen Data, Walidata, dan Pembina Data adalah peran operasional berjenjang dalam Satu Data Indonesia yang bertanggung jawab harian atas pengumpulan, pemeriksaan kesesuaian standar, pembinaan metodologi, dan penyebarluasan data akurat. Keempat pernyataan lainnya benar karena pengukuran keberhasilan berbasis tingkat penyelesaian tugas pengguna dan kemudahan navigasi menguji nilai guna nyata di tangan warga, bukan sekadar kecanggihan teknis di ruang pengembang, keputusan yang hanya berada di ponsel pribadi pejabat tidak masuk sistem manajemen rekod instansi sehingga mudah hilang saat pergantian pejabat dan melemahkan pembuktian audit, penguasaan arsiparis atas konteks transaksi, penjadwalan retensi sistem informasi, serta pengendalian akses SKKAAD memastikan aplikasi pemerintahan menghasilkan bukti hukum yang terjaga utuh jangka panjang, dan sistem informasi pemerintahan membutuhkan anggaran pemeliharaan berkelanjutan, penambalan celah keamanan rutin, dan penyesuaian fitur seiring perubahan regulasi pelayanan."
  },
  {
    "id": "FSPE4203-50",
    "number": 50,
    "module": "Modul 9: Tantangan Kontemporer Pemerintahan Digital, Etika Publik, dan Peran Strategis Arsiparis",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Teknologi Informasi Pemerintahan yang TIDAK TEPAT?",
    "options": {
      "A": "Mengambil keputusan dinas resmi di aplikasi chat pribadi (\"shadow messaging\") merusak rantai bukti pemerintahan.",
      "B": "Pemisahan peran Produsen–Walidata–Pembina Data menciptakan mekanisme kendali mutu dan kejelasan akuntabilitas asal-usul data pemerintahan.",
      "C": "Metrik user-centric membongkar aplikasi \"bagus menurut pembuatnya, menyiksa bagi warganya\".",
      "D": "Aplikasi digital bukanlah patung semen yang selesai sekali bangun.",
      "E": "Jumlah aplikasi ponsel berbeda yang harus diunduh oleh warga untuk mengurus satu jenis surat keterangan kelurahan saja."
    },
    "correctAnswer": "E",
    "explanation": "Pilihan E keliru karena indikator keberhasilan layanan publik digital sejati adalah keterpaduan satu pintu dan penyederhanaan prosedur agar warga tidak dibebani keharusan mengunduh puluhan aplikasi terpisah. Keempat pernyataan lainnya benar karena keputusan yang hanya berada di ponsel pribadi pejabat tidak masuk sistem manajemen rekod instansi sehingga mudah hilang saat pergantian pejabat dan melemahkan pembuktian audit, pembagian tanggung jawab yang jernih memisahkan unit pembuat data lapangan dari walidata verifikator standar dan pembina statistik sehingga validitas data lintas instansi lebih terjamin, pengukuran keberhasilan berbasis tingkat penyelesaian tugas pengguna dan kemudahan navigasi menguji nilai guna nyata di tangan warga, bukan sekadar kecanggihan teknis di ruang pengembang, dan sistem informasi pemerintahan membutuhkan anggaran pemeliharaan berkelanjutan, penambalan celah keamanan rutin, dan penyesuaian fitur seiring perubahan regulasi pelayanan."
  }
];
