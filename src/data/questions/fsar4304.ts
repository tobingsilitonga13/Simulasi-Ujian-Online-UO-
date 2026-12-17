import { Question } from '../../types/exam';

export const FSAR4304_QUESTIONS: Question[] = [
  {
    "id": "FSAR4304-01",
    "number": 1,
    "module": "Modul 1: Hakikat, Karakteristik, dan Siklus Hidup Arsip Elektronik",
    "prompt": "Sesuai standar ISO 15489 dan ketentuan kearsipan nasional (UU No. 43 Tahun 2009 beserta aturan ANRI), sebuah dokumen digital layak ditetapkan berstatus \"Arsip Elektronik (Electronic Records)\" — bukan sekadar berkas komputer sementara biasa — apabila ...",
    "options": {
      "A": "diciptakan atau diterima serta dikelola oleh organisasi/individu sebagai bukti transaksi dan aktivitas resmi, lengkap dengan konten, konteks struktural, dan struktur/metadata yang terpelihara keautentikannya sepanjang waktu",
      "B": "berupa berkas draf coret-coretan yang terus diubah-ubah setiap jam di desktop pribadi tanpa tanggal pengesahan maupun pencatatan transaksi, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "sekadar berformat PDF yang diunduh bebas dari blog internet untuk bacaan pribadi pegawai, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "disimpan tanpa nama berkas, tanpa tanggal, dan tidak berkaitan dengan kegiatan kedinasan, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "E": "merupakan gambar latar layar monitor (wallpaper) komputer staf tata usaha, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha"
    },
    "correctAnswer": "A",
    "explanation": "Arsip elektronik (e-records) memiliki tiga komponen wajib yang harus terjaga integritasnya: Isi (Content), Konteks penciptaan/bisnis (Context), dan Struktur/Metadata teknis (Structure)."
  },
  {
    "id": "FSAR4304-02",
    "number": 2,
    "module": "Modul 1: Hakikat, Karakteristik, dan Siklus Hidup Arsip Elektronik",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Hash kriptografis seperti SHA-256\n(2) Media fisik digital\n(3) Governance over ephemeral messaging\n\nKolom II:\n(a) melindungi akuntabilitas publik agar keputusan penting tidak menguap dari memori legal organisasi\n(b) menghasilkan sidik jari unik file\n(c) memiliki umur ekonomis pendek (5–15 tahun)\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(b), (2)–(c), dan (3)–(a)",
      "C": "(1)–(a), (2)–(c), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "B",
    "explanation": "Pasangan yang tepat: (1) Hash kriptografis seperti SHA-256 dengan (b) menghasilkan sidik jari unik file; (2) Media fisik digital dengan (c) memiliki umur ekonomis pendek (5–15 tahun); dan (3) Governance over ephemeral messaging dengan (a) melindungi akuntabilitas publik agar keputusan penting tidak menguap dari memori legal organisasi."
  },
  {
    "id": "FSAR4304-03",
    "number": 3,
    "module": "Modul 1: Hakikat, Karakteristik, dan Siklus Hidup Arsip Elektronik",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Governance over ephemeral messaging\n(2) Arsitektur distribusi replika antar-lokasi (geo-redundant + regular fixity polling)\n(3) Hash kriptografis seperti SHA-256\n\nKolom II:\n(a) melindungi arsip digital jangka panjang terhadap bencana wilayah, kegagalan perangkat keras, maupun serangan siber\n(b) menghasilkan sidik jari unik file\n(c) melindungi akuntabilitas publik agar keputusan penting tidak menguap dari memori legal organisasi\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(c), (2)–(a), dan (3)–(b)",
      "D": "(1)–(b), (2)–(a), dan (3)–(c)",
      "E": "(1)–(b), (2)–(c), dan (3)–(a)"
    },
    "correctAnswer": "C",
    "explanation": "Pasangan yang tepat: (1) Governance over ephemeral messaging dengan (c) melindungi akuntabilitas publik agar keputusan penting tidak menguap dari memori legal organisasi; (2) Arsitektur distribusi replika antar-lokasi (geo-redundant + regular fixity polling) dengan (a) melindungi arsip digital jangka panjang terhadap bencana wilayah, kegagalan perangkat keras, maupun serangan siber; dan (3) Hash kriptografis seperti SHA-256 dengan (b) menghasilkan sidik jari unik file."
  },
  {
    "id": "FSAR4304-04",
    "number": 4,
    "module": "Modul 1: Hakikat, Karakteristik, dan Siklus Hidup Arsip Elektronik",
    "prompt": "Dalam konteks pengelolaan arsip elektronik kontemporer, mengapa model \"Records Continuum\" (yang dikembangkan Frank Upward di Australia) sering dianggap lebih relevan dibandingkan model linier \"Life Cycle\" tradisional semata?",
    "options": {
      "A": "karena model Records Continuum melarang pemusnahan arsip elektronik sampai kapan pun, untuk menjaga keseragaman daftar arsip internal satuan kerja, sekaligus dilaksanakan dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "B": "karena di lingkungan kertas jarang ada arsip dinamis aktif maupun inaktif, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "sebab model Records Continuum memaksa arsiparis menunggu dua puluh lima tahun sebelum menentukan metadata berkas digital, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "D": "karena pada sistem elektronik, penentuan nilai guna, metadata retensi, akses, dan pelestarian jangka panjang harus dirancang dan tertanam sejak momen SEBELUM/SAAT rekod diciptakan secara serentak tanpa menunggu batas fisik waktu yang kaku",
      "E": "karena model Records Continuum hanya berlaku bagi buku tercetak di perpustakaan sekolah, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal, sekaligus dilaksanakan berdasarkan pola penataan fisik penyimpanan konvensional"
    },
    "correctAnswer": "D",
    "explanation": "Jika arsip elektronik dibiarkan menunggu 5–10 tahun baru \"diberkaskan dan diberi metadata\", formatnya mungkin sudah rusak atau terlepas dari konteks sistem penciptanya."
  },
  {
    "id": "FSAR4304-05",
    "number": 5,
    "module": "Modul 1: Hakikat, Karakteristik, dan Siklus Hidup Arsip Elektronik",
    "prompt": "Cermati pasangan konsep pada Kolom I dan penjelasan/fungsinya pada Kolom II berikut:\n\nKolom I:\n(1) Hash kriptografis seperti SHA-256\n(2) Media fisik digital\n(3) Governance over ephemeral messaging\n\nKolom II:\n(a) memiliki umur ekonomis pendek (5–15 tahun)\n(b) melindungi akuntabilitas publik agar keputusan penting tidak menguap dari memori legal organisasi\n(c) menghasilkan sidik jari unik file\n\nPasangan konsep dan penjelasan yang paling tepat adalah ...",
    "options": {
      "A": "(1)–(a), (2)–(b), dan (3)–(c)",
      "B": "(1)–(a), (2)–(c), dan (3)–(b)",
      "C": "(1)–(b), (2)–(a), dan (3)–(c)",
      "D": "(1)–(b), (2)–(c), dan (3)–(a)",
      "E": "(1)–(c), (2)–(a), dan (3)–(b)"
    },
    "correctAnswer": "E",
    "explanation": "Pasangan yang tepat: (1) Hash kriptografis seperti SHA-256 dengan (c) menghasilkan sidik jari unik file; (2) Media fisik digital dengan (a) memiliki umur ekonomis pendek (5–15 tahun); dan (3) Governance over ephemeral messaging dengan (b) melindungi akuntabilitas publik agar keputusan penting tidak menguap dari memori legal organisasi."
  },
  {
    "id": "FSAR4304-06",
    "number": 6,
    "module": "Modul 2: Sistem Pengelolaan Rekod Elektronik (EDRMS / ERMS) dan Capture",
    "prompt": "Perbedaan fungsional paling kritis antara \"EDMS (Electronic Document Management System)\" biasa atau layanan penyimpanan awan umum (seperti Google Drive/Dropbox mentah) dengan \"ERMS / EDRMS (Electronic Document and Records Management System)\" yang memenuhi standar ISO 16175 adalah ...",
    "options": {
      "A": "ERMS/EDRMS menanamkan mekanisme penangkapan rekod terkunci, klasifikasi fungsi baku, kontrol akses berbasis peran, pencatatan audit trail tak terhapus",
      "B": "EDRMS hanya mampu menyimpan file gambar JPEG sedangkan Drive hanya mampu menyimpan file teks",
      "C": "EDMS memiliki fitur penghapusan permanen sepihak tanpa log jejak agar terasa jauh lebih aman bagi bukti audit",
      "D": "ERMS melarang penggunaan folder klasifikasi sehingga berbagai file ditumpuk di satu layar datar, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "EDMS komersial otomatis menghasilkan berita acara pemusnahan arsip resmi negara tanpa verifikasi manusia"
    },
    "correctAnswer": "A",
    "explanation": "Menyimpan file di shared drive biasa rentan tertimpa editan (\"overwriting\"), salah hapus, duplikasi kacau, dan ketiadaan kontrol retensi serta audit trail formal."
  },
  {
    "id": "FSAR4304-07",
    "number": 7,
    "module": "Modul 2: Sistem Pengelolaan Rekod Elektronik (EDRMS / ERMS) dan Capture",
    "prompt": "Proses kunci \"Capture / Declare as a Record (Penangkapan Dokumen Menjadi Rekod)\" di dalam siklus kerja EDRMS secara teknis bermakna tindakan ...",
    "options": {
      "A": "memotret layar komputer menggunakan kamera ponsel lalu mengirimnya ke grup pesan keluarga, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "mengambil dokumen final yang telah selesai transaksi/otentikasinya, menguncinya dalam keadaan tetap/read-only, mengaitkannya ke kode klasifikasi & folder berkas bisnis terkait, dan mengikatkan metadata baku secara permanen",
      "C": "mengurangi peran riwayat draf dan tanda tangan digital supaya file menjadi lebih ringan, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "D": "mengganti ekstensi file `.pdf` menjadi `.txt` agar tidak bisa dibuka lagi oleh pengguna lain, melalui verifikasi berkas berkala oleh pelaksana tata usaha sebelum tahap pemindahan",
      "E": "mengizinkan berbagai pegawai terus menyunting angka nilai kontrak setelah surat resmi terkirim, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "B",
    "explanation": "Begitu dokumen menjadi rekod (\"declared record\"), integritasnya dibekukan (\"fixity & immutability\") sehingga revisi lanjutan hanya dapat dibuat sebagai dokumen versi baru terpisah, bukan menimpa bukti transaksi sah."
  },
  {
    "id": "FSAR4304-08",
    "number": 8,
    "module": "Modul 2: Sistem Pengelolaan Rekod Elektronik (EDRMS / ERMS) dan Capture",
    "prompt": "Dalam sistem manajemen persuratan dan arsip dinamis elektronik nasional Indonesia (SRIKANDI), mengapa fitur \"Otomatisasi Pewarisan Retensi dan Klasifikasi\" pada tingkat berkas membantu efektivitas kerja Unit Kearsipan?",
    "options": {
      "A": "karena arsiparis dilarang memeriksa ulang daftar berkas yang sudah jatuh tempo susut, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "sebab sistem otomatis mengurangi peran berkas rahasia negara tepat satu minggu setelah dibuat tanpa berita acara, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "C": "karena saat unit pengolah memberkaskan naskah sesuai kode klasifikasi yang terintegrasi JRA, sistem langsung melacak kapan berkas memasuki fase inaktif serta menghasilkan daftar usul musnah/usul serah terstruktur secara akurat tepat waktu",
      "D": "agar setiap staf bebas membuat kode klasifikasi pribadi yang berbeda-beda tiap hari kerja, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "E": "karena sistem elektronik tidak membutuhkan peran Panitia Penilai Arsip lagi selamanya, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "C",
    "explanation": "Integrasi skema Klasifikasi dan JRA pada EDRMS mengotomatisasi pemantauan pemicu retensi (retention triggers), sambil tetap mewajibkan otorisasi manusia sebelum eksekusi penyusutan akhir."
  },
  {
    "id": "FSAR4304-09",
    "number": 9,
    "module": "Modul 2: Sistem Pengelolaan Rekod Elektronik (EDRMS / ERMS) dan Capture",
    "prompt": "Mengapa pendekatan \"Recordkeeping by Design (Integrasi Kearsipan ke Dalam Aplikasi Bisnis Inti)\" — seperti menghubungkan sistem keuangan, SIMPEG, atau layanan perizinan daring dengan fungsi pengarsipan otomatis — jauh lebih unggul dibanding memaksa staf mengunduh dokumen lalu mengunggahnya ulang manual ke sistem arsip terpisah?",
    "options": {
      "A": "karena memaksa pegawai bekerja dua kali lipat lebih lambat tiap sore, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "sebab aplikasi bisnis inti dilarang menyimpan data transaksi warga negara lebih dari sehari, sesuai prosedur pencatatan harian di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "C": "karena sistem keuangan jarang menciptakan arsip dinamis penting bagi organisasi, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "D": "karena menghilangkan beban entri ganda yang sering diabaikan staf sibuk, menjamin 100% transaksi bisnis tertangkap real-time sebagai rekod terverifikasi dengan metadata transaksi lengkap langsung dari sumbernya",
      "E": "karena menghapus kebutuhan penyimpanan cadangan data cadangan di luar gedung kantor, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja"
    },
    "correctAnswer": "D",
    "explanation": "Penangkapan otomatis via API/interoperabilitas sistem bisnis menuju repository EDRMS mencegah celah kekosongan rekod (\"un-captured business transactions\") akibat kelalaian unggah manual."
  },
  {
    "id": "FSAR4304-10",
    "number": 10,
    "module": "Modul 2: Sistem Pengelolaan Rekod Elektronik (EDRMS / ERMS) dan Capture",
    "prompt": "Fungsi vital \"Audit Trail (Rekam Jejak Audit Sistem)\" yang tidak dapat dimatikan atau dihapus oleh pengguna biasa maupun admin sistem biasa dalam aplikasi arsip elektronik adalah ...",
    "options": {
      "A": "menampilkan animasi gerak indah di halaman beranda situs web kantor, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "B": "mengurangi kapasitas ukuran gambar pindaian dokumen menjadi hitam-putih buram, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "C": "mempercepat pengiriman siaran pers promosi kegiatan pimpinan ke media massa, guna mempermudah penghitungan jumlah fisik boks dan map di ruang penyimpanan aktif",
      "D": "menghapus otomatis nama pejabat pembuat keputusan lima menit setelah surat ditandatangani, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "E": "mencatat secara kronologis tak terubah setiap peristiwa penting pada berkas guna pembuktian integritas hukum dan pencegahan manipulasi internal"
    },
    "correctAnswer": "E",
    "explanation": "Audit trail merupakan bukti pendukung (\"metadata proses\") yang meyakinkan hakim maupun auditor bahwa suatu rekod elektronik belum mengalami akses ilegal atau rekayasa sejak penangkapannya."
  },
  {
    "id": "FSAR4304-11",
    "number": 11,
    "module": "Modul 3: Metadata Kearsipan Elektronik (ISO 23081 & PREMIS)",
    "prompt": "Secara ringkas, fungsi utama \"Metadata Kearsipan\" dibandingkan sekadar metadata deskriptif buku perpustakaan biasa (seperti judul & pengarang) adalah bertindak sebagai \"pembungkus konteks hidup (capsule of evidence)\" yang merekam ...",
    "options": {
      "A": "identitas pencipta, konteks bisnis/prosedur lahirnya rekod, keterkaitan hubungan dengan berkas lain, otentikasi/tanda tangan, hak akses keamanan",
      "B": "hanya jumlah kata dalam berkas serta jenis huruf yang dipakai saat pencetakan kertas, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "harga pasaran komputer tempat berkas tersebut pertama kali diketik oleh staf, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "daftar alamat rumah berbagai pengguna internet yang pernah membuka portal publik, dengan memprioritaskan temu balik dokumen secara manual",
      "E": "iklan komersial perangkat lunak pengolah kata yang terpasang di server instansi, berdasarkan pola penataan fisik penyimpanan konvensional"
    },
    "correctAnswer": "A",
    "explanation": "Sesuai ISO 23081, metadata kearsipan bersifat dinamis: sebagian direkam saat penciptaan (point of capture) dan terus bertambah merekam peristiwa pengelolaan/preservasi (metadata for processes)."
  },
  {
    "id": "FSAR4304-12",
    "number": 12,
    "module": "Modul 3: Metadata Kearsipan Elektronik (ISO 23081 & PREMIS)",
    "prompt": "Standar internasional metadata khusus yang dirancang oleh komunitas pelestarian digital dunia untuk mendukung pelestarian jangka panjang repositori arsip elektronik terpercaya — meliputi entitas Object, Event, Agent, dan Rights — dikenal sebagai ...",
    "options": {
      "A": "HTML5 Styling Standard",
      "B": "PREMIS",
      "C": "JPEG Compression Baseline Only",
      "D": "SNI Ukuran Kertas Amplop Pos",
      "E": "Dewey Decimal Classification Edition 23"
    },
    "correctAnswer": "B",
    "explanation": "PREMIS mencatat informasi teknis objek digital (format, ukuran, nilai hash checksum), peristiwa pelestarian (validasi/migrasi), agen pelaksana (perangkat lunak/operator), dan status hak hukum."
  },
  {
    "id": "FSAR4304-13",
    "number": 13,
    "module": "Modul 3: Metadata Kearsipan Elektronik (ISO 23081 & PREMIS)",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Elektronik:\n(1) Paradoks era informasi: kita memproduksi data jauh lebih masif daripada generasi mana pun dalam sejarah, namun usia keterbacaan alaminya paling rapuh tanpa preservasi digital sistematis.\n(2) Pemisahan AIP (induk preservasi berformat stabil beresolusi penuh + metadata PREMIS) dari DIP (salinan praktis layanan publik) melindungi aset arsip induk dari kerusakan atau paparan langsung.\n(3) Perbedaan karakteristik fisik-logis paling kritis antara arsip kertas tradisional dan arsip elektronik dalam pengelolaan jangka panjang adalah arsip elektronik tidak membutuhkan penyimpanan metadata sedikit pun untuk tetap autentik.\n(4) ERMS melarang penggunaan folder klasifikasi sehingga berbagai file ditumpuk di satu layar datar.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(2) dan (4)",
      "C": "(1) dan (2)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan yang benar yaitu (1) laju produksi data digital berbanding terbalik dengan umur keterbacaan medianya sehingga arsip elektronik cepat hilang jika tidak dirawat lewat strategi migrasi dan preservasi aktif; (2) dengan menyajikan DIP bagi akses pengguna dan menyimpan AIP terisolasi dalam format berstandar tinggi, integritas koleksi induk tetap aman dari manipulasi atau beban akses publik. Sebaliknya, yang keliru adalah (3) arsip elektronik justru bergantung mutlak pada metadata penciptaan, struktur, dan riwayat pengelolaan agar tetap autentik serta terbaca melampaui perubahan perangkat; (4) eRMS justru mensyaratkan skema klasifikasi terstruktur dan hirarki berkas kegiatan agar setiap rekod memiliki konteks serta jadwal retensi yang jelas."
  },
  {
    "id": "FSAR4304-14",
    "number": 14,
    "module": "Modul 3: Metadata Kearsipan Elektronik (ISO 23081 & PREMIS)",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Elektronik:\n(1) Tanda tangan elektronik menjamin keautentikan dokumen tunggal, tetapi pemberkasan dalam kesatuan folder masalah berbasis klasifikasi & penangkapan email kedinasanlah yang menjamin keutuhan konteks berkas dan kemudahan penyusutan.\n(2) TTE tersertifikasi melarang dokumen dicetak ke atas kertas dalam keadaan darurat.\n(3) Menimbun data pribadi melebihi masa keperluannya memperbesar paparan pelanggaran privasi saat terjadi peretasan.\n(4) Dalam arsitektur OAIS (ISO 14721), perbedaan peran antara tiga paket informasi utama — yakni SIP, AIP, dan DIP — secara berurutan adalah AIP dihapus otomatis sesaat setelah DIP diunduh oleh peneliti ruang baca.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(2) dan (4)",
      "C": "(1), (2), dan (3)",
      "D": "(1) dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan yang benar yaitu (1) keautentikan per naskah perlu dilengkapi konteks keterkaitan antarrekod dalam satu folder urusan agar riwayat transaksi utuh dan siap diretensi menurut JRA; (3) penyimpanan data pribadi melampaui batas retensi melanggar prinsip minimisasi data dan memperluas dampak kebocoran apabila sistem diserang pihak tidak berwenang. Sebaliknya, yang keliru adalah (2) tanda tangan elektronik tersertifikasi melindungi autentisitas naskah digital tanpa melarang pencetakan salinan fisik apabila dibutuhkan dalam layanan atau keadaan darurat; (4) aIP merupakan paket induk preservasi yang wajib dipelihara permanen di dalam repositori, sedangkan DIP hanyalah salinan layanan akses untuk pengguna."
  },
  {
    "id": "FSAR4304-15",
    "number": 15,
    "module": "Modul 3: Metadata Kearsipan Elektronik (ISO 23081 & PREMIS)",
    "prompt": "Mengapa penyimpanan \"Metadata\" pada berkas elektronik disarankan menggunakan format terstruktur terbuka (seperti XML atau JSON sesuai skema baku) serta tidak bergantung hanya pada kolom \"File Properties\" proprietary sistem operasi semata?",
    "options": {
      "A": "karena file XML jarang bisa dibuka lagi oleh komputer keluaran terbaru",
      "B": "agar ukuran nama file wajib melebihi tiga ratus karakter setiap saat",
      "C": "karena metadata sistem operasi Windows/MacOS seperti tanggal modifikasi sering tereset otomatis saat file disalin pindah antar-drive, sehingga metadata mandiri terstruktur menjaga keutuhan sejarah autentik berkas melintasi batas platform",
      "D": "sebab sistem operasi modern melarang penyimpanan metadata judul dan pengarang",
      "E": "karena format XML selalu otomatis memusnahkan file begitu masa retensinya berakhir"
    },
    "correctAnswer": "E",
    "explanation": "Metadata tanggal file sistem operasi (OS file timestamp) sangat rapuh dan mudah berubah saat copy/backup; menyimpan metadata di sistem/paket XML terikat erat menjamin kelestarian konteksnya."
  },
  {
    "id": "FSAR4304-16",
    "number": 16,
    "module": "Modul 4: Alih Media Digital dan Pengelolaan Surat Elektronik / Pesan Instan",
    "prompt": "Dalam melaksanakan alih media digital (digitasi) arsip kertas aktif/inaktif ke format elektronik agar hasilnya sah diakui sebagai alat bukti tepercaya di pengadilan maupun audit berdasarkan Perka ANRI & UU ITE, syarat teknis sekaligus prosedural mutlaknya meliputi ...",
    "options": {
      "A": "dilakukan sesuai SOP alih media terstandar",
      "B": "cukup memotret bagian tengah surat memakai aplikasi filter kamera ponsel lalu langsung membakar kertas aslinya sore itu juga",
      "C": "memotong bagian kop surat dan paraf pejabat agar ukuran berkas digital sangat kecil",
      "D": "menyimpan berbagai hasil pindaian dalam format terkompresi sangat buram 72 dpi tanpa daftar inventaris",
      "E": "menyerahkan berkas asli rahasia negara kepada tukang fotokopi umum tanpa pengawasan arsiparis"
    },
    "correctAnswer": "A",
    "explanation": "Berita Acara Alih Media dan kendali mutu (quality control 100%) membuktikan kesesuaian identik salinan digital dengan dokumen sumber sebelum alih media diakui akuntabel."
  },
  {
    "id": "FSAR4304-17",
    "number": 17,
    "module": "Modul 4: Alih Media Digital dan Pengelolaan Surat Elektronik / Pesan Instan",
    "prompt": "Mengapa format standar terbuka \"PDF/A (ISO 19005)\" ditetapkan sebagai format baku rekomendasi untuk preservasi jangka panjang dokumen teks elektronik di kantor dibandingkan format PDF biasa atau `.docx` mentah?",
    "options": {
      "A": "karena file PDF/A hanya boleh dibuka menggunakan satu merek komputer berbayar mahal, dengan memprioritaskan temu balik dokumen secara manual",
      "B": "karena PDF/A menanamkan seluruh elemen penting untuk tampilan visual persis secara mandiri ke dalam satu paket file serta melarang ketergantungan eksternal",
      "C": "karena PDF/A secara otomatis menerjemahkan berbagai teks asing menjadi bahasa Indonesia, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "sebab format `.docx` tidak mampu menyimpan lebih dari lima halaman surat resmi, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "karena file PDF/A umumnya bisa terus diedit angka dan tanggalnya secara bebas oleh setiap penerima, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal"
    },
    "correctAnswer": "B",
    "explanation": "PDF/A (\"Archival PDF\") menjamin file akan tampak identik konsisten 50 tahun lagi meskipun sistem operasi saat ini tidak lagi memiliki font atau aplikasi pembuat aslinya."
  },
  {
    "id": "FSAR4304-18",
    "number": 18,
    "module": "Modul 4: Alih Media Digital dan Pengelolaan Surat Elektronik / Pesan Instan",
    "prompt": "Terkait surat elektronik (Email) kedinasan yang berisi keputusan transaksi penting — seperti persetujuan kontrak proyek atau instruksi kebijakan resmi pimpinan — pendekatan pengelolaan kearsipan modern paling tepat (\"Capstone Approach\" maupun ERMS) adalah ...",
    "options": {
      "A": "menghapus otomatis berbagai isi kotak masuk email setiap pegawai setiap enam bulan tanpa seleksi nilai guna, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "menyuruh pegawai mencetak berbagai ribuan email masuk beserta lampirannya ke atas kertas agar disimpan di dus, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "C": "menangkap rangkaian thread email keputusan strategis beserta lampiran aslinya ke dalam sistem rekod dengan mempertahankan metadata header serta mengelola arsip email pejabat pembuat kebijakan secara permanen/terjadwal sesuai JRA",
      "D": "membiarkan staf memakai akun email pribadi gratisan untuk transaksi anggaran negara agar tidak memenuhi server kantor, dengan memprioritaskan temu balik dokumen secara manual, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "E": "mengonversi berbagai lampiran tabel Excel email menjadi foto beresolusi rendah sebelum disimpan, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha"
    },
    "correctAnswer": "C",
    "explanation": "Email resmi wajib mempertahankan keutuhan konteks jaringan header dan keterkaitan lampiran dalam format preservasi terbuka (EML/MBOX + lampiran asli)."
  },
  {
    "id": "FSAR4304-19",
    "number": 19,
    "module": "Modul 4: Alih Media Digital dan Pengelolaan Surat Elektronik / Pesan Instan",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Elektronik:\n(1) Arsitektur distribusi replika antar-lokasi (geo-redundant + regular fixity polling) melindungi arsip digital jangka panjang terhadap bencana wilayah, kegagalan perangkat keras, maupun serangan siber.\n(2) TTE tersertifikasi melarang dokumen dicetak ke atas kertas dalam keadaan darurat.\n(3) Media fisik digital memiliki umur ekonomis pendek (5–15 tahun).\n(4) UU PDP mewajibkan arsiparis mengurangi peran arsip sejarah negara beserta arsip kepegawaian tanpa sisa.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(1), (2), dan (3)",
      "D": "(2) dan (4)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan yang keliru adalah (2) tanda tangan elektronik tersertifikasi melindungi autentisitas naskah digital tanpa melarang pencetakan salinan fisik apabila dibutuhkan dalam layanan atau keadaan darurat; (4) UU PDP justru memberikan pengecualian terukur bagi kepentingan pengarsipan publik dan riset sejarah sepanjang pengamanan akses serta privasi dijaga proporsional. Sebaliknya, pernyataan yang tepat yaitu (1) penyebaran salinan di wilayah geografis berbeda disertai pemeriksaan checksum rutin mencegah kehilangan permanen akibat bencana tunggal atau kerusakan bit (bit rot); (3) disk magnetik, pita, maupun media optik mengalami degradasi fisik dalam hitungan tahun sehingga menyalin ulang sebelum media rusak merupakan keharusan preservasi."
  },
  {
    "id": "FSAR4304-20",
    "number": 20,
    "module": "Modul 4: Alih Media Digital dan Pengelolaan Surat Elektronik / Pesan Instan",
    "prompt": "Dalam tata kelola persuratan yang menggunakan Tanda Tangan Elektronik (TTE) tersertifikasi, apakah konsekuensi praktis apabila suatu hari arsiparis memindahkan file PDF bertanda tangan elektronik lalu melakukan perubahan isi file atau menyimpan ulang secara merusak struktur bit aslinya?",
    "options": {
      "A": "sertifikat TTE otomatis memperbarui diri sendiri menyesuaikan suntingan terbaru, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "nilai pembuktian TTE menjadi semakin kuat dua kali lipat di persidangan, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "ukuran dokumen akan menyusut otomatis menjadi nol kilobyte, berdasarkan pola penataan fisik penyimpanan konvensional",
      "D": "tidak ada dampak apa-apa karena perangkat pembaca PDF jarang mengecek integritas tanda tangan",
      "E": "validasi tanda tangan digital akan melaporkan \"INVALID / DOKUMEN TELAH DIMODIFIKASI\""
    },
    "correctAnswer": "E",
    "explanation": "Sertifikat TTE juga memiliki masa kedaluwarsa sertifikat: arsiparis elektronik harus memastikan penyematan Long-Term Validation (LTV / timestamp otoritatif) saat penangkapan agar validitas TTE pada masa lampau tetap terverifikasi puluhan tahun kemudian."
  },
  {
    "id": "FSAR4304-21",
    "number": 21,
    "module": "Modul 5: Ancaman Keusangan Teknologi dan Strategi Preservasi Digital (OAIS)",
    "prompt": "Model referensi arsitektur sistem pelestarian digital paling otoritatif berstandar ISO 14721 yang membagi alur pengarsipan digital menjadi komponen Ingest, Archival Storage, Data Management, Administration, Preservation Planning, dan Access dikenal sebagai ...",
    "options": {
      "A": "OAIS",
      "B": "SRIKANDI Front-Office Only",
      "C": "TCP/IP Packet Switching Layer",
      "D": "FIFO Paper Box Shelf Arrangement",
      "E": "Waterfall Software Coding Sprint"
    },
    "correctAnswer": "A",
    "explanation": "Model konseptual OAIS menjadi cetak biru universal bagaimana repositori digital terpercaya menerima (SIP), mengelola & melestarikan (AIP), serta menyajikan akses arsip elektronik (DIP) kepada Designated Community."
  },
  {
    "id": "FSAR4304-22",
    "number": 22,
    "module": "Modul 5: Ancaman Keusangan Teknologi dan Strategi Preservasi Digital (OAIS)",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Elektronik:\n(1) Keempat pilar ISO 15489 (Authentic, Reliable, Integral, Usable) menjadi tolok ukur desain sistem EDRMS maupun audit bukti elektronik di pengadilan.\n(2) Pemusnahan elektronik harus menempuh penghapusan aman (secure wiping / cryptographic erasure / physical destruction media usang sesuai NIST SP 800-88) dan tercatat di Berita Acara.\n(3) Screenshot statis tidak interaktif dan tidak menyimpan berkas tersemat maupun metadata jaringan.\n(4) Dalam arsitektur OAIS (ISO 14721), perbedaan peran antara tiga paket informasi utama — yakni SIP, AIP, dan DIP — secara berurutan adalah AIP dihapus otomatis sesaat setelah DIP diunduh oleh peneliti ruang baca.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1), (2), dan (3)",
      "C": "(1) dan (3)",
      "D": "(2) dan (4)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang benar yaitu (1) sistem pengelolaan rekod hanya layak dipercaya apabila menjamin arsip benar berasal dari pencipta sah, akurat merekam transaksi, utuh tak terubah, dan dapat ditemukan kembali; (2) sekadar menekan tombol delete tidak menghapus jejak bit di cakram penyimpan sehingga prosedur sanitasi kriptografis dan berita acara resmi diperlukan demi kepastian hukum; (3) tangkapan layar biasa memotong tautan dokumen, lampiran media, dan kode pembentuk halaman web sehingga bukti konteks digital utuh hilang tanpa web archiving berbasis WARC. Sebaliknya, yang keliru adalah (4) aIP merupakan paket induk preservasi yang wajib dipelihara permanen di dalam repositori, sedangkan DIP hanyalah salinan layanan akses untuk pengguna."
  },
  {
    "id": "FSAR4304-23",
    "number": 23,
    "module": "Modul 5: Ancaman Keusangan Teknologi dan Strategi Preservasi Digital (OAIS)",
    "prompt": "Dalam strategi pelestarian jangka panjang arsip elektronik guna mengatasi keusangan format perangkat lunak (\"File Format Obsolescence\"), perbandingan tepat antara strategi \"Migration (Migrasi Format)\" dan \"Emulation (Emulasi)\" adalah ...",
    "options": {
      "A": "migrasi hanya memindahkan harddisk ke lemari besi baru tanpa menyentuh format filenya, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "B": "emulasi berarti mencetak berbagai program komputer ke atas lembaran mikrofilm perak halida, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal, sekaligus dilaksanakan dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "C": "migrasi mentransformasikan secara berkala isi dokumen dari format usang ke format standar terbuka terkini, sedangkan emulasi mempertahankan file asli utuh dan meniru/menciptakan ulang lingkungan perangkat lunak/keras lama tempat file itu berjalan agar perilaku interaktif aslinya terjaga",
      "D": "migrasi dilarang bagi dokumen teks biasa sedangkan emulasi wajib dipakai untuk berbagai foto JPEG, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi, sekaligus dilaksanakan untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "keduanya bermakna membuang arsip digital tua agar diganti ringkasan lisan staf baru, tanpa mengaitkan isi berkas dengan konteks transaksi pencipta arsip yang bersangkutan"
    },
    "correctAnswer": "C",
    "explanation": "Migrasi cocok untuk dokumen statis (teks, foto, tabel), sedangkan emulasi krusial bagi rekod interaktif kompleks (perangkat lunak simulasi, peta CAD interaktif, multimedia lama) yang kehilangan perilaku aslinya bila diratakan menjadi PDF."
  },
  {
    "id": "FSAR4304-24",
    "number": 24,
    "module": "Modul 5: Ancaman Keusangan Teknologi dan Strategi Preservasi Digital (OAIS)",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Elektronik:\n(1) Fenomena \"Digital Dark Age (Zaman Kegelapan Digital)\" yang sering diperingatkan oleh pakar informasi dunia (termasuk Vint Cerf) merujuk pada ancaman nyata berupa pemadaman listrik serentak selama satu jam di malam pergantian tahun.\n(2) Hash kriptografis seperti SHA-256 menghasilkan sidik jari unik file.\n(3) Alur Ingest terstruktur melindungi keamanan server repositori, menghormati hak privasi warga pada data sensitif, menjaga original order pencipta, serta menghasilkan paket AIP tervalidasi checksum.\n(4) Prinsip kritis kearsipan (\"Garbage in, immutable garbage out\"): keandalan bukti rekod tetap bergantung pada tata kelola penciptaan, provenance, dan konteks di sistem rekod, bukan sekadar algoritma hash terdistribusi.\n\nPernyataan yang BENAR dan sesuai konsep materi ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (2)",
      "B": "(1) dan (3)",
      "C": "(2) dan (4)",
      "D": "(2), (3), dan (4)",
      "E": "(1), (2), dan (3)"
    },
    "correctAnswer": "D",
    "explanation": "Pernyataan yang benar yaitu (2) perubahan satu bit pun pada isi fail akan menghasilkan nilai hash yang sama sekali berbeda sehingga SHA-256 efektif mendeteksi korupsi bit atau manipulasi data; (3) tahap ingest menyaring virus, memvalidasi format, dan menyematkan metadata PREMIS agar hanya paket yang aman serta terstruktur rapi yang masuk ke penyimpanan permanen; (4) teknologi rantai blok hanya menjaga data tidak berubah setelah dicatat, namun keabsahan data sejak awal tetap bergantung pada proses tata kelola penciptaan yang kredibel. Sebaliknya, yang keliru adalah (1) digital Dark Age merujuk pada hilangnya keterbacaan rekaman peradaban digital akibat keusangan format fail, perangkat keras, dan perangkat lunak dari waktu ke waktu."
  },
  {
    "id": "FSAR4304-25",
    "number": 25,
    "module": "Modul 5: Ancaman Keusangan Teknologi dan Strategi Preservasi Digital (OAIS)",
    "prompt": "Mengapa konsep \"Format Registry\" (seperti PRONOM yang dikelola The National Archives Inggris bersama alat identifikasi DROID) sangat diandalkan oleh repositori arsip elektronik modern?",
    "options": {
      "A": "karena PRONOM mampu mengganti otomatis berbagai dokumen rusak akibat kebakaran fisik",
      "B": "karena ekstensi nama berkas seperti `.doc` atau `.dat` bisa salah ketik atau menipu, sedangkan tool seperti PRONOM/DROID mengidentifikasi struktur biner internal (\"magic bytes / format signature\") file secara akurat sekaligus menilai tingkat risiko keusangan formatnya",
      "C": "untuk memblokir berbagai perangkat lunak sumber terbuka agar hanya membayar lisensi komersial tunggal",
      "D": "karena mengizinkan staf mengubah ekstensi gambar JPG menjadi PDF hanya dengan mengganti namanya di Explorer",
      "E": "sebab hanya satu format berkas saja yang diperbolehkan hidup di seluruh dunia internet"
    },
    "correctAnswer": "E",
    "explanation": "Karakterisasi format berbasis tanda tangan biner internal wajib dijalankan saat proses Ingest agar repositori tahu tepat format file yang diterimanya serta rencana preservasi yang diperlukan."
  },
  {
    "id": "FSAR4304-26",
    "number": 26,
    "module": "Modul 6: Tata Kelola Big Data, Basis Data Relasional, Media Sosial, dan Web sebagai Rekod",
    "prompt": "Suatu pemerintah daerah menonaktifkan aplikasi layanan perizinan daring versi lama (legacy system) dan menggantinya dengan sistem baru. Kesalahan paling umum yang merusak jejak bukti arsip (\"Decommissioning Trap\") saat mematikan sistem basis data lama tersebut adalah ...",
    "options": {
      "A": "langsung memutus server dan menghapus tabel basis data lama tanpa mengekspor serta melestarikan struktur data relasional maupun riwayat audit transaksi ke repositori preservasi",
      "B": "mengekspor berbagai tabel transaksi berserta skema metadata relasi dan dokumentasi kamus datanya ke format terbuka berbasis XML/SIARD",
      "C": "memelihara mekanisme baca-saja terarsip bagi berkas transaksi yang masa retensi hukumnya masih berlangsung sepuluh tahun, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "memetakan kesetaraan kode referensi antara aplikasi versi lama dengan sistem layanan yang baru, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "menyusun Berita Acara Penonaktifan Sistem dan Daftar Arsip Elektronik Terarsip bersama tim TI serta arsiparis, dengan memprioritaskan temu balik dokumen secara manual"
    },
    "correctAnswer": "A",
    "explanation": "Data di dalam basis data relasional (SQL) kehilangan maknanya apabila diekspor acak tanpa menjaga skema relasi tabel dan kamus datanya; SIARD (Software Independent Archiving of Relational Databases) memecahkan tantangan itu."
  },
  {
    "id": "FSAR4304-27",
    "number": 27,
    "module": "Modul 6: Tata Kelola Big Data, Basis Data Relasional, Media Sosial, dan Web sebagai Rekod",
    "prompt": "Perhatikan pernyataan-pernyataan berikut pada mata kuliah Pengelolaan Arsip Elektronik:\n(1) Pejabat penandatangan wajib mengulang tanda tangan elektronik setiap tiga puluh hari sekali.\n(2) Spreadsheet Excel seharusnya jarang diaudit maupun disimpan lebih dari tiga bulan anggaran.\n(3) Pasal 5 dan Pasal 6 UU ITE menyatukan pembuktian elektronik dengan tata kelola sistem arsip elektronik terpercaya yang menjaga keautentikan dan keutuhan dokumen.\n(4) Komunitas arsip memadukan EAD/ISAD(G) untuk penemuan kontekstual finding aids dan METS + PREMIS untuk pengemasan objek arsip digital terpercaya dalam repositori.\n\nPernyataan yang TIDAK TEPAT atau keliru ditunjukkan oleh nomor ...",
    "options": {
      "A": "(1) dan (3)",
      "B": "(1) dan (2)",
      "C": "(2) dan (4)",
      "D": "(1), (2), dan (3)",
      "E": "(2), (3), dan (4)"
    },
    "correctAnswer": "B",
    "explanation": "Pernyataan yang keliru adalah (1) keabsahan TTE pada dokumen yang telah disegel kriptografis dapat diperpanjang melalui mekanisme long-term validation tanpa harus menandatangani ulang setiap bulan; (2) spreadsheet berisi transaksi keuangan atau keputusan operasional merupakan bukti rekod yang wajib dikendalikan, diaudit, dan diretensi sesuai jadwal JRA. Sebaliknya, pernyataan yang tepat yaitu (3) kekuatan pembuktian informasi elektronik di hadapan hukum mensyaratkan sistem pengelola mampu menampilkan kembali rekod utuh tanpa perubahan tidak sah; (4) standar deskripsi hierarkis membantu peneliti menavigasi asal-usul khazanah, sedangkan standar pembungkusan dan preservasi menjaga keutuhan objek digital beserta riwayat aksinya."
  },
  {
    "id": "FSAR4304-28",
    "number": 28,
    "module": "Modul 6: Tata Kelola Big Data, Basis Data Relasional, Media Sosial, dan Web sebagai Rekod",
    "prompt": "Cermati dua pernyataan berikut pada materi Pengelolaan Arsip Elektronik:\nPernyataan: Pemisahan AIP (induk preservasi berformat stabil beresolusi penuh + metadata PREMIS) dari DIP (salinan praktis layanan publik) melindungi aset arsip induk dari kerusakan atau paparan langsung.\nAlasan: Paradoks era informasi: kita memproduksi data jauh lebih masif daripada generasi mana pun dalam sejarah, namun usia keterbacaan alaminya paling rapuh tanpa preservasi digital sistematis.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar dan Alasan salah",
      "C": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "D": "Pernyataan salah dan Alasan benar",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "C",
    "explanation": "Kedua pernyataan benar—pemisahan AIP dan DIP melindungi salinan induk arsip di repositori, sementara paradoks era informasi menyoroti rapuhnya umur keterbacaan data digital tanpa preservasi aktif—namun mekanisme pemisahan paket informasi OAIS bukan merupakan akibat dari produksi data massal semata."
  },
  {
    "id": "FSAR4304-29",
    "number": 29,
    "module": "Modul 6: Tata Kelola Big Data, Basis Data Relasional, Media Sosial, dan Web sebagai Rekod",
    "prompt": "Dalam tata kelola \"Data & Arsip Geospasial / CAD Bangunan\" (seperti peta tata ruang daerah, rancangan gedung aset negara, dan rekaman sensor pemetaan drone/satelit), mengapa penyimpanan hanya dalam bentuk hasil cetak kertas atau gambar datar JPEG biasa dianggap TIDAK cukup untuk preservasi arsip aset?",
    "options": {
      "A": "karena gambar JPEG berukuran sepuluh kali lebih besar daripada berbagai basis data vektor GIS, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "B": "sebab kertas cetak berwarna terlalu indah untuk disimpan di dalam lemari kabinet peta, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "C": "karena data vektor tidak bisa dilihat oleh arsitek maupun insinyur teknik sipil mana pun, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "D": "karena data sumber asli berformat vektor/geospasial/BIM menyimpan lapisan koordinat presisi, informasi struktur material tersembunyi, dan atribut teknis yang langsung dapat diukur-olah ulang untuk renovasi atau penegakan batas legal",
      "E": "karena arsip cetak kertas bangunan tidak memiliki status sah sama sekali di masa kini, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "D",
    "explanation": "Mengarsipkan baik format render visual (PDF/A untuk keterbacaan bukti visual tetap) maupun data vektor terstruktur terbuka (GML/GeoPackage/IFC) menjaga baik pembuktian legal maupun guna guna rekayasa ulang aset."
  },
  {
    "id": "FSAR4304-30",
    "number": 30,
    "module": "Modul 6: Tata Kelola Big Data, Basis Data Relasional, Media Sosial, dan Web sebagai Rekod",
    "prompt": "Kendala \"Deduplication vs Keeping Provenance Context\" muncul ketika tim TI ingin menghemat kapasitas server dengan menghapus seluruh berkas duplikat antar-folder unit kerja secara membabi buta. Mengapa arsiparis harus mengawasi ketat proses deduplikasi file arsip elektronik?",
    "options": {
      "A": "karena tim TI tidak boleh pernah menghemat kapasitas penyimpanan peladen instansi sedikit pun, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "B": "karena setiap file duplikat harus dicopy sepuluh kali lagi di folder yang sama demi keamanan, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "C": "sebab deduplikasi tingkat blok server mengubah warna font isi surat dinas resmi, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "D": "karena ruang penyimpanan server modern umumnya berukuran tak terbatas tanpa biaya listrik atau perawatan, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "karena secara logis dua unit berbeda dapat menyimpan salinan berkas yang secara konten bit identik, TETAPI masing-masing memiliki konteks berkas perkara, disposisi"
    },
    "correctAnswer": "E",
    "explanation": "Membedakan efisiensi penyimpanan tingkat infrastruktur (\"single-instance storage\") dari keutuhan logis konteks transaksi berkas menjaga penghematan biaya tanpa merusak provenance unit kerja."
  },
  {
    "id": "FSAR4304-31",
    "number": 31,
    "module": "Modul 7: Keamanan Siber, Privasi Data, dan Hukum Pembuktian Arsip Elektronik",
    "prompt": "Dalam tata kelola keamanan sistem arsip elektronik (merujuk ISO/IEC 27001 dan standar keamanan informasi BSSN), penerapan prinsip \"Least Privilege (Hak Akses Minimal yang Diperlukan)\" pada aplikasi kearsipan berarti ...",
    "options": {
      "A": "setiap pengguna/pegawai hanya diberi hak akses sebatas berkas dan fungsi yang benar-benar diperlukan untuk menjalankan tugas jabatan resminya saat ini, tidak terbuka serba bisa bagi seluruh isi repositori instansi",
      "B": "sebagian besar staf di kantor termasuk pegawai magang diberi hak \"Super Admin\" agar mudah saling bantu apabila lupa sandi, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "tidak seorang pun di instansi termasuk kepala unit arsip diizinkan membuka sistem repositori, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "D": "berbagai berkas berklasifikasi rahasia dibuka akses baca bebasnya bagi tamu umum portal web, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "E": "hak akses diberikan berdasarkan kedekatan pertemanan staf TI dengan pegawai di kantin, sesuai prosedur pencatatan administrasi berkas harian yang berlaku di unit pengolah"
    },
    "correctAnswer": "A",
    "explanation": "Prinsip Least Privilege dan Role-Based Access Control (RBAC) membatasi dampak kerusakan baik akibat kecerobohan manusia maupun peretasan akun salah satu staf."
  },
  {
    "id": "FSAR4304-32",
    "number": 32,
    "module": "Modul 7: Keamanan Siber, Privasi Data, dan Hukum Pembuktian Arsip Elektronik",
    "prompt": "Bila repositori arsip elektronik menggunakan \"Enkripsi\" sangat ketat terhadap file-file berklasifikasi rahasia/pribadi yang hendak disimpan permanen selama 30–50 tahun di masa depan, bahaya jangka panjang terbesar yang wajib diantisipasi arsiparis digital (\"The Encryption Paradox\") adalah ...",
    "options": {
      "A": "file terenkripsi terlalu cepat dibaca oleh pengunjung umum ruang baca internet tanpa akun, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "jika kunci dekripsi hilang, rusak, atau algoritma sandinya tidak terkelola melintasi pergantian admin dan dekade, maka arsip tersebut akan menjadi gumpalan acak tak terbaca selamanya",
      "C": "enkripsi membuat berbagai isi kata dalam dokumen otomatis berubah menjadi bahasa lain, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "algoritma enkripsi AES-256 merusak kabel serat optik jaringan komputer ruangan, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "E": "file terenkripsi umumnya berukuran nol kilobyte setelah disimpan lebih dari dua tahun, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "B",
    "explanation": "Mengenkripsi arsip di dalam brankas digital jangka panjang lalu lupa mewariskan manajemen kuncinya adalah penyebab umum \"digital dark age\" hilangnya data permanen."
  },
  {
    "id": "FSAR4304-33",
    "number": 33,
    "module": "Modul 7: Keamanan Siber, Privasi Data, dan Hukum Pembuktian Arsip Elektronik",
    "prompt": "Cermati dua pernyataan berikut pada materi Pengelolaan Arsip Elektronik:\nPernyataan: UU PDP mewajibkan arsiparis mengurangi peran arsip sejarah negara beserta arsip kepegawaian tanpa sisa.\nAlasan: Gambar scan tanda tangan di dokumen digital mudah dicuri (\"copy-paste\") ke dokumen palsu.\n\nAnalisis hubungan kebenaran antara Pernyataan dan Alasan di atas adalah ...",
    "options": {
      "A": "Pernyataan benar, Alasan benar, dan keduanya menunjukkan hubungan sebab-akibat",
      "B": "Pernyataan benar, Alasan benar, tetapi keduanya tidak menunjukkan hubungan sebab-akibat",
      "C": "Pernyataan salah dan Alasan benar",
      "D": "Pernyataan benar dan Alasan salah",
      "E": "Pernyataan dan Alasan keduanya salah"
    },
    "correctAnswer": "C",
    "explanation": "Pernyataan pertama keliru karena UU PDP tidak mewajibkan penghapusan arsip sejarah negara maupun arsip kepegawaian yang bernilai guna hukum, sedangkan alasan benar karena gambar scan tanda tangan mudah disalahgunakan ke dokumen lain dibandingkan TTE tersertifikasi."
  },
  {
    "id": "FSAR4304-34",
    "number": 34,
    "module": "Modul 7: Keamanan Siber, Privasi Data, dan Hukum Pembuktian Arsip Elektronik",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Pengelolaan Arsip Elektronik yang TIDAK TEPAT?",
    "options": {
      "A": "ERMS melarang penggunaan folder klasifikasi sehingga berbagai file ditumpuk di satu layar datar.",
      "B": "Screenshot statis tidak interaktif dan tidak menyimpan berkas tersemat maupun metadata jaringan.",
      "C": "Gambar scan tanda tangan di dokumen digital mudah dicuri (\"copy-paste\") ke dokumen palsu.",
      "D": "Menimbun data pribadi melebihi masa keperluannya memperbesar paparan pelanggaran privasi saat terjadi peretasan.",
      "E": "Hash kriptografis seperti SHA-256 menghasilkan sidik jari unik file."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena eRMS justru mensyaratkan skema klasifikasi terstruktur dan hirarki berkas kegiatan agar setiap rekod memiliki konteks serta jadwal retensi yang jelas. Keempat pernyataan lainnya benar karena tangkapan layar biasa memotong tautan dokumen, lampiran media, dan kode pembentuk halaman web sehingga bukti konteks digital utuh hilang tanpa web archiving berbasis WARC, berkas gambar tanda tangan tidak terikat kriptografis dengan isi dokumen sehingga rentan dipotong-tempel secara ilegal pada naskah tiruan, penyimpanan data pribadi melampaui batas retensi melanggar prinsip minimisasi data dan memperluas dampak kebocoran apabila sistem diserang pihak tidak berwenang, dan perubahan satu bit pun pada isi fail akan menghasilkan nilai hash yang sama sekali berbeda sehingga SHA-256 efektif mendeteksi korupsi bit atau manipulasi data."
  },
  {
    "id": "FSAR4304-35",
    "number": 35,
    "module": "Modul 7: Keamanan Siber, Privasi Data, dan Hukum Pembuktian Arsip Elektronik",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Pengelolaan Arsip Elektronik, KECUALI ...",
    "options": {
      "A": "Gambar scan tanda tangan di dokumen digital mudah dicuri (\"copy-paste\") ke dokumen palsu.",
      "B": "Hash kriptografis seperti SHA-256 menghasilkan sidik jari unik file.",
      "C": "Screenshot statis tidak interaktif dan tidak menyimpan berkas tersemat maupun metadata jaringan.",
      "D": "TTE tersertifikasi melarang dokumen dicetak ke atas kertas dalam keadaan darurat.",
      "E": "Media fisik digital memiliki umur ekonomis pendek (5–15 tahun)."
    },
    "correctAnswer": "D",
    "explanation": "Pilihan D keliru karena tanda tangan elektronik tersertifikasi melindungi autentisitas naskah digital tanpa melarang pencetakan salinan fisik apabila dibutuhkan dalam layanan atau keadaan darurat. Keempat pernyataan lainnya benar karena berkas gambar tanda tangan tidak terikat kriptografis dengan isi dokumen sehingga rentan dipotong-tempel secara ilegal pada naskah tiruan, perubahan satu bit pun pada isi fail akan menghasilkan nilai hash yang sama sekali berbeda sehingga SHA-256 efektif mendeteksi korupsi bit atau manipulasi data, tangkapan layar biasa memotong tautan dokumen, lampiran media, dan kode pembentuk halaman web sehingga bukti konteks digital utuh hilang tanpa web archiving berbasis WARC, dan disk magnetik, pita, maupun media optik mengalami degradasi fisik dalam hitungan tahun sehingga menyalin ulang sebelum media rusak merupakan keharusan preservasi."
  },
  {
    "id": "FSAR4304-36",
    "number": 36,
    "module": "Modul 8: Cloud Computing, Trustworthy Digital Repositories, dan Audit ISO 16363",
    "prompt": "Ketika instansi pemerintah atau universitas memilih layanan \"Cloud Storage / SaaS\" pihak ketiga untuk mengelola sistem arsip elektroniknya, risiko hukum dan tata kelola kritis (\"Data Sovereignty & Exit Strategy\") yang wajib dikunci dalam kontrak layanan sebelum migrasi adalah ...",
    "options": {
      "A": "memastikan berbagai data arsip wajib disimpan secara rahasia hanya dalam format proprietary vendor agar sulit dipindahkan selamanya",
      "B": "menyerahkan kepemilikan hak cipta dan hak penyusutan berkas instansi kepada pemilik pusat data awan, sesuai prosedur pencatatan harian di unit pengolah",
      "C": "tidak perlu menanyakan di yurisdiksi hukum negara mana lokasi pusat data penyimpanan berada, dengan memprioritaskan temu balik dokumen secara manual",
      "D": "membebaskan penyedia awan dari berbagai standar keamanan siber dan audit akses log, berdasarkan pola penataan fisik penyimpanan konvensional",
      "E": "kedaulatan kepemilikan data sepenuhnya milik pencipta arsip, kepastian kepatuhan lokasi penyimpanan yurisdiksi hukum Indonesia (PP PSTE), jaminan SLA enkripsi/uptime"
    },
    "correctAnswer": "E",
    "explanation": "Kontrak cloud tanpa klausul exit strategy dan kedaulatan yurisdiksi berisiko mengunci memori permanen instansi saat terjadi sengketa harga atau kebangkrutan vendor."
  },
  {
    "id": "FSAR4304-37",
    "number": 37,
    "module": "Modul 8: Cloud Computing, Trustworthy Digital Repositories, dan Audit ISO 16363",
    "prompt": "Standar audit internasional tertinggi untuk mensertifikasi apakah suatu lembaga arsip atau pusat data benar-benar memenuhi kriteria \"Trusted Digital Repository (Repositori Digital Terpercaya)\" merujuk pada ISO 16363 — yang menilai tiga kelompok kriteria utama berupa ...",
    "options": {
      "A": "Infrastruktur Organisasi, Manajemen Objek Digital, dan Manajemen Infrastruktur & Keamanan Risiko",
      "B": "Kemewahan desain interior gedung lobi, jumlah pengikut akun Instagram, dan harga meja staf",
      "C": "Banyaknya jumlah perangkat keras baru yang dibeli setiap akhir tahun anggaran tanpa dipakai",
      "D": "Tingginya tarif denda keterlambatan pengunjung serta ketatnya larangan akses penelitian daring, sesuai prosedur pencatatan harian di unit pengolah",
      "E": "Kepemilikan hak paten perangkat lunak berbayar komersial yang paling rumit digunakan"
    },
    "correctAnswer": "A",
    "explanation": "ISO 16363 membuktikan keberlangsungan pelestarian digital tidak semata masalah teknis server, tetapi perpaduan ketahanan organisasi, tata kelola proses OAIS, dan manajemen risiko teknis."
  },
  {
    "id": "FSAR4304-38",
    "number": 38,
    "module": "Modul 8: Cloud Computing, Trustworthy Digital Repositories, dan Audit ISO 16363",
    "prompt": "Dari pernyataan-pernyataan tentang Pengelolaan Arsip Elektronik berikut ini, manakah yang KELIRU atau tidak sesuai dengan prinsip BMP?",
    "options": {
      "A": "Prinsip kritis kearsipan (\"Garbage in, immutable garbage out\"): keandalan bukti rekod tetap bergantung pada tata kelola penciptaan, provenance, dan konteks di sistem rekod, bukan sekadar algoritma hash terdistribusi.",
      "B": "Dalam arsitektur OAIS (ISO 14721), perbedaan peran antara tiga paket informasi utama — yakni SIP, AIP, dan DIP — secara berurutan adalah AIP dihapus otomatis sesaat setelah DIP diunduh oleh peneliti ruang baca.",
      "C": "Alur Ingest terstruktur melindungi keamanan server repositori, menghormati hak privasi warga pada data sensitif, menjaga original order pencipta, serta menghasilkan paket AIP tervalidasi checksum.",
      "D": "Pemisahan AIP (induk preservasi berformat stabil beresolusi penuh + metadata PREMIS) dari DIP (salinan praktis layanan publik) melindungi aset arsip induk dari kerusakan atau paparan langsung.",
      "E": "Tanda tangan elektronik menjamin keautentikan dokumen tunggal, tetapi pemberkasan dalam kesatuan folder masalah berbasis klasifikasi & penangkapan email kedinasanlah yang menjamin keutuhan konteks berkas dan kemudahan penyusutan."
    },
    "correctAnswer": "B",
    "explanation": "Pilihan B keliru karena aIP merupakan paket induk preservasi yang wajib dipelihara permanen di dalam repositori, sedangkan DIP hanyalah salinan layanan akses untuk pengguna. Keempat pernyataan lainnya benar karena teknologi rantai blok hanya menjaga data tidak berubah setelah dicatat, namun keabsahan data sejak awal tetap bergantung pada proses tata kelola penciptaan yang kredibel, tahap ingest menyaring virus, memvalidasi format, dan menyematkan metadata PREMIS agar hanya paket yang aman serta terstruktur rapi yang masuk ke penyimpanan permanen, dengan menyajikan DIP bagi akses pengguna dan menyimpan AIP terisolasi dalam format berstandar tinggi, integritas koleksi induk tetap aman dari manipulasi atau beban akses publik, dan keautentikan per naskah perlu dilengkapi konteks keterkaitan antarrekod dalam satu folder urusan agar riwayat transaksi utuh dan siap diretensi menurut JRA."
  },
  {
    "id": "FSAR4304-39",
    "number": 39,
    "module": "Modul 8: Cloud Computing, Trustworthy Digital Repositories, dan Audit ISO 16363",
    "prompt": "Penggunaan alat \"Digital Forensics\" (seperti write-blocker perangkat keras saat membaca disket, CD, atau harddisk kuno hibah arsip tokoh masyarakat) oleh arsiparis digital modern bertujuan penting untuk ...",
    "options": {
      "A": "mengedit tanggal pembuatan surat di dalam harddisk tokoh tersebut supaya terlihat lebih tua sepuluh tahun, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "B": "mengurangi peran file sistem dan metadata pengarang asli sebelum file dipindahkan ke komputer kerja, berdasarkan pola penataan fisik penyimpanan konvensional, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "C": "mengakuisisi citra bit utuh secara aman tanpa mengubah satu bit pun atau menimpa stempel waktu asli pada media sumber tua yang rentan, sekaligus memindai malware dan mengekstrak metadata teknis tersembunyi sebelum Ingest",
      "D": "menjual kembali perangkat keras bekas tokoh masyarakat itu ke pasar elektronik bekas, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "E": "mengganti sistem operasi komputer arsiparis menjadi program penyidik tindak pidana, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi"
    },
    "correctAnswer": "C",
    "explanation": "Teknik forensik digital (misal BitCurator dengan hardware write-blocker) menjamin rantai keautentikan murni (\"bit-level preservation\") saat mengekstrak arsip pribadi/organisasi dari media lawas."
  },
  {
    "id": "FSAR4304-40",
    "number": 40,
    "module": "Modul 8: Cloud Computing, Trustworthy Digital Repositories, dan Audit ISO 16363",
    "prompt": "Bagaimana cara kerja \"Optical Character Recognition (OCR)\" dan \"Handwritten Text Recognition (HTR)\" dalam meningkatkan nilai temu balik koleksi hasil digitalisasi (digitized records) arsip pemerintahan maupun naskah sejarah?",
    "options": {
      "A": "menghapus gambar hasil pemindaian asli sehingga hanya tersisa berkas teks mentah Notepad saja, sesuai prosedur pencatatan harian di unit pengolah",
      "B": "mengubah secara otomatis tanda tangan basah pejabat menjadi tanda tangan elektronik BSrE, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "memperbesar ukuran piksel foto sepuluh kali lipat tanpa meningkatkan keterbacaan kata, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "D": "mengonversi citra gambar halaman pindaian menjadi lapisan teks terindeks mesin tanpa menghilangkan gambar visual halaman aslinya",
      "E": "mengganti ejaan bahasa daerah dan tulisan tangan lama menjadi puisi bebas, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "D",
    "explanation": "Menyandingkan lapisan teks OCR/HTR di balik citra gambar visual asli (searchable PDF/A atau ALTO XML) menggabungkan keautentikan visual bukti asli dengan kecepatan pencarian full-text modern."
  },
  {
    "id": "FSAR4304-41",
    "number": 41,
    "module": "Modul 9: Kecerdasan Buatan (AI), Otomatisasi Kearsipan, dan Masa Depan Tata Kelola Rekod",
    "prompt": "Dalam pemanfaatan \"Kecerdasan Buatan / Machine Learning\" untuk membantu tugas pengelolaan arsip elektronik bervolume jutaan file per tahun (\"Sensitivity Review & Auto-Classification\"), peran paling bijak menempatkan AI adalah sebagai ...",
    "options": {
      "A": "penentu tunggal dominan yang langsung memusnahkan jutaan file secara permanen otomatis tanpa campur tangan maupun verifikasi panitia penilai arsip manusia, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana",
      "B": "pengganti undang-undang kearsipan nasional sehingga kode klasifikasi tidak diperlukan lagi, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "C": "mesin penerbit surat rahasia negara tanpa otorisasi pimpinan struktural instansi, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "D": "penyimpan berbagai arsip rahasia instansi ke model awan publik terbuka agar cepat dipelajari umum, dengan memusatkan pengawasan fisik dokumen pada satu meja layanan persuratan umum serta pencatatan buku agenda konvensional",
      "E": "alat bantu penyaringan & rekomendasi berkecepatan tinggi: menandai kemungkinan kode klasifikasi, mendeteksi otomatis kemunculan data pribadi sensitif (NIK/kesehatan) sebelum publikasi JIKN, lalu menyerahkan verifikasi serta keputusan hukum final kepada arsiparis terlatih"
    },
    "correctAnswer": "E",
    "explanation": "AI unggul menyisir jutaan berkas (\"triage & sensitivity flagging\"), tetapi akuntabilitas etika, konteks kebijakan, dan keputusan hukum penyusutan wajib tetap dipegang arsiparis manusia."
  },
  {
    "id": "FSAR4304-42",
    "number": 42,
    "module": "Modul 9: Kecerdasan Buatan (AI), Otomatisasi Kearsipan, dan Masa Depan Tata Kelola Rekod",
    "prompt": "Semua pernyataan berikut sesuai dengan kajian Pengelolaan Arsip Elektronik, KECUALI ...",
    "options": {
      "A": "UU PDP mewajibkan arsiparis mengurangi peran arsip sejarah negara beserta arsip kepegawaian tanpa sisa.",
      "B": "Screenshot statis tidak interaktif dan tidak menyimpan berkas tersemat maupun metadata jaringan.",
      "C": "Menimbun data pribadi melebihi masa keperluannya memperbesar paparan pelanggaran privasi saat terjadi peretasan.",
      "D": "Gambar scan tanda tangan di dokumen digital mudah dicuri (\"copy-paste\") ke dokumen palsu.",
      "E": "Governance over ephemeral messaging melindungi akuntabilitas publik agar keputusan penting tidak menguap dari memori legal organisasi."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena UU PDP justru memberikan pengecualian terukur bagi kepentingan pengarsipan publik dan riset sejarah sepanjang pengamanan akses serta privasi dijaga proporsional. Keempat pernyataan lainnya benar karena tangkapan layar biasa memotong tautan dokumen, lampiran media, dan kode pembentuk halaman web sehingga bukti konteks digital utuh hilang tanpa web archiving berbasis WARC, penyimpanan data pribadi melampaui batas retensi melanggar prinsip minimisasi data dan memperluas dampak kebocoran apabila sistem diserang pihak tidak berwenang, berkas gambar tanda tangan tidak terikat kriptografis dengan isi dokumen sehingga rentan dipotong-tempel secara ilegal pada naskah tiruan, dan aturan penangkapan rekod dari aplikasi pesan singkat memastikan kesepakatan maupun arahan pejabat resmi tidak hilang begitu saja akibat fitur pesan terhapus otomatis."
  },
  {
    "id": "FSAR4304-43",
    "number": 43,
    "module": "Modul 9: Kecerdasan Buatan (AI), Otomatisasi Kearsipan, dan Masa Depan Tata Kelola Rekod",
    "prompt": "Manakah di antara pernyataan berikut terkait materi Pengelolaan Arsip Elektronik yang TIDAK TEPAT?",
    "options": {
      "A": "Tanda tangan elektronik menjamin keautentikan dokumen tunggal, tetapi pemberkasan dalam kesatuan folder masalah berbasis klasifikasi & penangkapan email kedinasanlah yang menjamin keutuhan konteks berkas dan kemudahan penyusutan.",
      "B": "Fenomena \"Digital Dark Age (Zaman Kegelapan Digital)\" yang sering diperingatkan oleh pakar informasi dunia (termasuk Vint Cerf) merujuk pada ancaman nyata berupa pemadaman listrik serentak selama satu jam di malam pergantian tahun.",
      "C": "Prinsip kritis kearsipan (\"Garbage in, immutable garbage out\"): keandalan bukti rekod tetap bergantung pada tata kelola penciptaan, provenance, dan konteks di sistem rekod, bukan sekadar algoritma hash terdistribusi.",
      "D": "Arsitektur distribusi replika antar-lokasi (geo-redundant + regular fixity polling) melindungi arsip digital jangka panjang terhadap bencana wilayah, kegagalan perangkat keras, maupun serangan siber.",
      "E": "Alur Ingest terstruktur melindungi keamanan server repositori, menghormati hak privasi warga pada data sensitif, menjaga original order pencipta, serta menghasilkan paket AIP tervalidasi checksum."
    },
    "correctAnswer": "B",
    "explanation": "Pilihan B keliru karena digital Dark Age merujuk pada hilangnya keterbacaan rekaman peradaban digital akibat keusangan format fail, perangkat keras, dan perangkat lunak dari waktu ke waktu. Keempat pernyataan lainnya benar karena keautentikan per naskah perlu dilengkapi konteks keterkaitan antarrekod dalam satu folder urusan agar riwayat transaksi utuh dan siap diretensi menurut JRA, teknologi rantai blok hanya menjaga data tidak berubah setelah dicatat, namun keabsahan data sejak awal tetap bergantung pada proses tata kelola penciptaan yang kredibel, penyebaran salinan di wilayah geografis berbeda disertai pemeriksaan checksum rutin mencegah kehilangan permanen akibat bencana tunggal atau kerusakan bit (bit rot), dan tahap ingest menyaring virus, memvalidasi format, dan menyematkan metadata PREMIS agar hanya paket yang aman serta terstruktur rapi yang masuk ke penyimpanan permanen."
  },
  {
    "id": "FSAR4304-44",
    "number": 44,
    "module": "Modul 9: Kecerdasan Buatan (AI), Otomatisasi Kearsipan, dan Masa Depan Tata Kelola Rekod",
    "prompt": "Bagaimana peran \"Green Archiving / Pelestarian Digital Berkelanjutan Lingkungan\" dalam merancang tata kelola penyimpanan arsip elektronik bervolume raksasa di era krisis iklim?",
    "options": {
      "A": "mengurangi peran arsip statis bernilai permanen guna mematikan berbagai pusat data nasional, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "membiarkan server terus menyala penuh menyimpan miliaran duplikat file sampah dan lampiran non-rekod selama lima puluh tahun, dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "C": "menerapkan penyusutan arsip elektronik tepat waktu, menghindari penyimpanan ganda berlebih tak terstruktur, dan memilih penyimpanan dingin hemat energi (cold/tape tier) bagi arsip jarang diakses",
      "D": "kembali mencetak berbagai email kantor ke atas jutaan rim kertas HVS baru, untuk menjaga keseragaman daftar arsip internal satuan kerja, sekaligus dilaksanakan dengan memprioritaskan temu balik dokumen secara manual",
      "E": "menggunakan disket tua agar server tidak membutuhkan aliran listrik, tanpa mengaitkan isi berkas dengan konteks transaksi pencipta arsip yang bersangkutan"
    },
    "correctAnswer": "C",
    "explanation": "Menimbun data sampah (\"digital hoarding\") memboroskan energi pendingin pusat data dan emisi karbon; penilaian dan penyusutan digital bertanggung jawab adalah solusi ekologis sekaligus tata kelola cerdas."
  },
  {
    "id": "FSAR4304-45",
    "number": 45,
    "module": "Modul 9: Kecerdasan Buatan (AI), Otomatisasi Kearsipan, dan Masa Depan Tata Kelola Rekod",
    "prompt": "Kesimpulan paling mendasar yang membedakan peran Arsiparis Elektronik kompeten dari sekadar Administrator TI di sebuah organisasi modern adalah bahwa arsiparis elektronik bertugas ...",
    "options": {
      "A": "hanya memperbaiki kabel jaringan rusak serta memasang ulang sistem operasi komputer staf yang lambat, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi, sekaligus dilaksanakan sesuai prosedur pencatatan harian di unit pengolah",
      "B": "membeli lisensi sistem informasi termahal tanpa memedulikan proses bisnis maupun ketentuan hukum retensi, sesuai prosedur pencatatan administrasi berkas harian yang berlaku di unit pengolah, sekaligus dilaksanakan dengan memprioritaskan kecepatan temu balik dokumen secara manual di ruang tata usaha",
      "C": "membiarkan berbagai pengguna menghapus berkas keputusan penting agar kapasitas server umumnya lega, mengikuti klasifikasi urusan umum yang disusun secara kronologis per bulan berjalan, sekaligus dilaksanakan sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "D": "berkolaborasi erat dengan tim TI untuk memastikan sistem informasi tidak sekadar memproses transaksi cepat hari ini, melainkan menangkap bukti kontekstual autentik, menegakkan retensi hukum serta perlindungan privasi, dan menjamin arsip tetap terbaca utuh lintas generasi teknologi",
      "E": "menolak berbagai sistem persuratan elektronik demi kembali kepada sistem buku agenda kertas konvensional, tanpa mengaitkan isi berkas dengan konteks transaksi pencipta arsip yang bersangkutan, sekaligus dilaksanakan melalui verifikasi berkas berkala oleh pelaksana tata usaha sebelum tahap pemindahan"
    },
    "correctAnswer": "D",
    "explanation": "Tim TI menjaga sistem tetap berjalan hari ini (\"uptime & infrastructure\"); Arsiparis menjaga makna bukti, konteks hukum, retensi, dan keterbacaan memori melintasi dekade (\"trust & longevity\")."
  },
  {
    "id": "FSAR4304-46",
    "number": 46,
    "module": "Modul 1-9: Studi Kasus Terpadu Pengelolaan Arsip Elektronik",
    "prompt": "Sebuah Dinas Kependudukan menyimpan pindaian akta kelahiran warga tahun 2005–2015 di dalam dua puluh keping CD-R biasa di laci lemari dekat jendela ruang kerja tanpa pencadangan ke peladen repositori. Kini ketika hendak dibuka untuk verifikasi sengketa waris, separuh CD-R tersebut mengelupas lapisan reflektifnya dan gagal terbaca drive. Langkah korektif tata kelola arsip elektronik paling komprehensif dari pelajaran kasus ini adalah ...",
    "options": {
      "A": "membuang berbagai sisa CD-R yang masih terbaca agar kejadian serupa tidak merepotkan pegawai di masa depan, berdasarkan pola penataan fisik penyimpanan konvensional",
      "B": "menggandakan ulang file ke keping CD-R baru merek lain lalu menyimpannya kembali di jendela ruang kerja yang sama, dengan memprioritaskan temu balik dokumen secara manual",
      "C": "membungkus sebagian besar CD-R rusak dengan kertas tisu basah lalu mengeringkannya di bawah sinar matahari langsung, sesuai prosedur pencatatan harian di unit pengolah",
      "D": "menyalahkan pencipta aplikasi komputer karena keping CD-R tidak dirancang bertahan selama lima ratus tahun, untuk menjaga keseragaman daftar arsip internal satuan kerja",
      "E": "segera melakukan penyelamatan pemulihan data pada sisa media kritis yang masih bisa diekstrak, memigrasikan ke repositori peladen tepercaya berformat standar (TIFF/PDF/A) dengan pencadangan 3-2-1"
    },
    "correctAnswer": "E",
    "explanation": "Media optik sekali-tulis murah (CD-R/DVD-R) mengalami degradasi pewarna kimia sangat cepat; repositori digital aktif dengan cek fixity & migrasi terkelola mutlak menggantikan penyimpanan pasif di media lepas."
  },
  {
    "id": "FSAR4304-47",
    "number": 47,
    "module": "Modul 1-9: Studi Kasus Terpadu Pengelolaan Arsip Elektronik",
    "prompt": "Berikut ini merupakan pernyataan yang benar mengenai konsep Pengelolaan Arsip Elektronik, KECUALI ...",
    "options": {
      "A": "Pejabat penandatangan wajib mengulang tanda tangan elektronik setiap tiga puluh hari sekali.",
      "B": "Gambar scan tanda tangan di dokumen digital mudah dicuri (\"copy-paste\") ke dokumen palsu.",
      "C": "Screenshot statis tidak interaktif dan tidak menyimpan berkas tersemat maupun metadata jaringan.",
      "D": "Menimbun data pribadi melebihi masa keperluannya memperbesar paparan pelanggaran privasi saat terjadi peretasan.",
      "E": "Hash kriptografis seperti SHA-256 menghasilkan sidik jari unik file."
    },
    "correctAnswer": "A",
    "explanation": "Pilihan A keliru karena keabsahan TTE pada dokumen yang telah disegel kriptografis dapat diperpanjang melalui mekanisme long-term validation tanpa harus menandatangani ulang setiap bulan. Keempat pernyataan lainnya benar karena berkas gambar tanda tangan tidak terikat kriptografis dengan isi dokumen sehingga rentan dipotong-tempel secara ilegal pada naskah tiruan, tangkapan layar biasa memotong tautan dokumen, lampiran media, dan kode pembentuk halaman web sehingga bukti konteks digital utuh hilang tanpa web archiving berbasis WARC, penyimpanan data pribadi melampaui batas retensi melanggar prinsip minimisasi data dan memperluas dampak kebocoran apabila sistem diserang pihak tidak berwenang, dan perubahan satu bit pun pada isi fail akan menghasilkan nilai hash yang sama sekali berbeda sehingga SHA-256 efektif mendeteksi korupsi bit atau manipulasi data."
  },
  {
    "id": "FSAR4304-48",
    "number": 48,
    "module": "Modul 1: Hakikat, Karakteristik, dan Siklus Hidup Arsip Elektronik",
    "prompt": "\"Rekod elektronik berbeda dari arsip kertas karena keutuhan maknanya tidak melekat pada satu objek fisik tunggal, melainkan bergantung pada sistem logis, struktur format, dan metadata konteks yang merekam bagaimana rekod tercipta serta digunakan\" merupakan pernyataan dari ...",
    "options": {
      "A": "Luciana Duranti",
      "B": "Theodore Schellenberg dan Ernst Posner",
      "C": "Sir Hilary Jenkinson dari Inggris Raya",
      "D": "Arthur Marwick dan Leopold von Ranke",
      "E": "Melvil Dewey dan S.R. Ranganathan"
    },
    "correctAnswer": "A",
    "explanation": "Luciana Duranti melalui proyek penelitian InterPARES menegaskan bahwa autentisitas dan keutuhan arsip elektronik bergantung pada integritas komponen konseptual, metadata konteks, dan sistem pengelolaannya, bukan sekadar media penyimpan fisik. Tokoh lainnya berfokus pada arsip konvensional, historiografi sumber, atau klasifikasi kepustakawanan."
  },
  {
    "id": "FSAR4304-49",
    "number": 49,
    "module": "Modul 5: Ancaman Keusangan Teknologi dan Strategi Preservasi Digital (OAIS)",
    "prompt": "\"Tindakan pelestarian jangka panjang di era digital bukan lagi membiarkan dokumen diam di gudang gelap, melainkan intervensi aktif yang berkelanjutan melalui migrasi format, pemeliharaan metadata preservasi, dan uji keutuhan checksum\" tersebut dirumuskan oleh ...",
    "options": {
      "A": "Paul Otlet dan Henri La Fontaine",
      "B": "Charles M. Dollar",
      "C": "W.J.T. Mitchell dan Stuart Hall",
      "D": "Harold Lasswell dan Wilbur Schramm",
      "E": "Henri Fayol dan Frederick Winslow Taylor"
    },
    "correctAnswer": "B",
    "explanation": "Charles M. Dollar menekankan bahwa preservasi arsip digital memerlukan manajemen aktif berkesinambungan sejak penciptaan hingga migrasi teknologi berkala karena media elektronik dan format perangkat lunak cepat usang bila didiamkan. Tokoh lainnya berkontribusi dalam dokumentasi bibliografis, kajian budaya visual, komunikasi massa, serta manajemen klasik."
  },
  {
    "id": "FSAR4304-50",
    "number": 50,
    "module": "Modul 1-9: Studi Kasus Terpadu Pengelolaan Arsip Elektronik",
    "prompt": "Visi utuh pengelolaan arsip elektronik nasional Indonesia di era SPBE yang ingin dicapai melalui penguasaan mata kuliah Pengelolaan Arsip Elektronik adalah ...",
    "options": {
      "A": "menghentikan berbagai penciptaan arsip digital agar tidak terjadi serangan ransomware dan kebocoran data, mengacu pada kebiasaan tata persuratan konvensional sebelum penerapan sistem informasi kearsipan dinamis terintegrasi",
      "B": "mengurangi peran peraturan klasifikasi dan jadwal retensi karena kecerdasan buatan dianggap sudah menggantikan arsiparis, sebagai bagian dari pelaporan rutin administrasi perkantoran di tingkat unit kerja",
      "C": "menumpuk berbagai file digital tidak terstruktur di folder cloud bebas tanpa metadata, checksum, maupun penjadwalan susut, berpedoman pada format registrasi surat masuk-keluar yang berlaku secara internal",
      "D": "terwujudnya ekosistem arsip elektronik yang autentik, utuh, andal, terintegrasi lintas sistem pemerintahan melalui standar metadata/format terbuka, terlindungi privasi-keamanan sibernya",
      "E": "memisahkan sistem kearsipan elektronik sepenuhnya dari hukum tata kelola negara dan pelayanan keterbukaan informasi publik, untuk menjaga keseragaman daftar arsip internal di tingkat satuan kerja pelaksana"
    },
    "correctAnswer": "D",
    "explanation": "Keselarasan antara teknologi EDRMS/OAIS, hukum pembuktian & privasi, serta kepakaran intelektual arsiparis memastikan memori digital bangsa tidak rapuh lenyap."
  }
];
