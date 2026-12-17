import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildApa7Citation,
  buildKarilDocument,
  formatApa7Authors,
  formatSingleAuthorApa7,
  SavedCitationEntry,
  sortBibliographyAlphabetically,
  UT_BMP_CATALOG,
} from './karilCitationEngine';

test('UT_BMP_CATALOG covers all 84 unique UT courses across PGSD, PAI, and Kearsipan', () => {
  assert.equal(UT_BMP_CATALOG.length, 84);
  const idik4008 = UT_BMP_CATALOG.find((c) => c.code === 'IDIK4008');
  assert.ok(idik4008);
  assert.equal(idik4008.title, 'Penelitian Tindakan Kelas');
  assert.ok(idik4008.prodis.includes('PGSD'));
});

test('formatSingleAuthorApa7 and formatApa7Authors handle Indonesian and multi-author names', () => {
  assert.deepEqual(formatSingleAuthorApa7('Tobing Silitonga'), {
    referenceName: 'Silitonga, T.',
    surnameOnly: 'Silitonga',
  });
  assert.deepEqual(formatSingleAuthorApa7('Wardani, I. G. A. K.'), {
    referenceName: 'Wardani, I. G. A. K.',
    surnameOnly: 'Wardani',
  });

  const twoAuthors = formatApa7Authors('IGAK Wardani; Kuswaya Wihardit');
  assert.equal(twoAuthors.referenceAuthors, 'Wardani, I., & Wihardit, K.');
  assert.equal(twoAuthors.parentheticalAuthors, 'Wardani & Wihardit');
  assert.equal(twoAuthors.narrativeAuthors, 'Wardani dan Wihardit');

  const threeAuthors = formatApa7Authors('Andi Pratama; Budi Santoso; Citra Dewi');
  assert.equal(threeAuthors.parentheticalAuthors, 'Pratama dkk.');
  assert.equal(threeAuthors.narrativeAuthors, 'Pratama dkk.');
});

test('buildApa7Citation produces valid italicized segments and in-text citations for all 5 source types', () => {
  const bmp = buildApa7Citation({
    sourceType: 'bmp-ut',
    authorsRaw: 'Wardani, I. G. A. K.; Wihardit, K.',
    year: '2023',
    title: 'Penelitian Tindakan Kelas',
    courseCode: 'IDIK4008',
    edition: '2',
    moduleNumber: '4',
    publisher: 'Universitas Terbuka',
    locator: 'Modul 4',
  });
  assert.equal(
    bmp.plainTextReference,
    'Wardani, I. G. A. K., & Wihardit, K. (2023). Penelitian Tindakan Kelas (IDIK4008; Ed. 2; Modul 4). Universitas Terbuka.'
  );
  assert.ok(bmp.segments.some((s) => s.italic && s.text === 'Penelitian Tindakan Kelas'));
  assert.equal(bmp.inTextParenthetical, '(Wardani & Wihardit, 2023, Modul 4)');
  assert.equal(bmp.inTextNarrative, 'Wardani dan Wihardit (2023, Modul 4)');

  const journal = buildApa7Citation({
    sourceType: 'jurnal',
    authorsRaw: 'Rina Rahmawati; Dedi Kusuma; Sari Lestari',
    year: '2024',
    title: 'Penerapan Model PBL pada Pembelajaran IPAS Sekolah Dasar',
    journalName: 'Jurnal Pendidikan Dasar Nusantara',
    volume: '10',
    issue: '2',
    pages: '112-125',
    doiOrUrl: '10.1234/jpdn.v10i2.55',
  });
  assert.equal(
    journal.plainTextReference,
    'Rahmawati, R., Kusuma, D., & Lestari, S. (2024). Penerapan Model PBL pada Pembelajaran IPAS Sekolah Dasar. Jurnal Pendidikan Dasar Nusantara, 10(2), 112-125. https://doi.org/10.1234/jpdn.v10i2.55'
  );
  assert.ok(journal.segments.some((s) => s.italic && s.text === 'Jurnal Pendidikan Dasar Nusantara'));
  assert.ok(journal.segments.some((s) => s.italic && s.text === '10'));

  const buku = buildApa7Citation({
    sourceType: 'buku',
    authorsRaw: 'John W. Creswell',
    year: '2018',
    title: 'Research Design',
    edition: '5',
    publisher: 'SAGE Publications',
  });
  assert.equal(
    buku.plainTextReference,
    'Creswell, J. W. (2018). Research Design (Ed. 5). SAGE Publications.'
  );

  const regulation = buildApa7Citation({
    sourceType: 'peraturan',
    authorsRaw: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi',
    year: '2024',
    title: 'Standar Nasional Pendidikan Dasar',
    regulationTypeAndNumber: 'Permendikbudristek Nomor 12 Tahun 2024',
  });
  assert.ok(
    regulation.plainTextReference.includes(
      'Permendikbudristek Nomor 12 Tahun 2024 tentang Standar Nasional Pendidikan Dasar'
    )
  );

  const web = buildApa7Citation({
    sourceType: 'web',
    authorsRaw: 'Universitas Terbuka',
    isCorporateAuthor: true,
    year: '2025',
    accessDate: '12 Maret',
    title: 'Panduan Karya Ilmiah Program Sarjana',
    siteName: 'Pustaka UT',
    doiOrUrl: 'https://pustaka.ut.ac.id',
  });
  assert.equal(
    web.plainTextReference,
    'Universitas Terbuka. (2025, 12 Maret). Panduan Karya Ilmiah Program Sarjana. Pustaka UT. https://pustaka.ut.ac.id'
  );
});

test('sortBibliographyAlphabetically orders bibliography entries from A to Z', () => {
  const c1 = buildApa7Citation({
    sourceType: 'buku',
    authorsRaw: 'Zainal Arifin',
    year: '2021',
    title: 'Evaluasi Pembelajaran',
    publisher: 'Remaja Rosdakarya',
  });
  const c2 = buildApa7Citation({
    sourceType: 'buku',
    authorsRaw: 'Ahmad Tafsir',
    year: '2020',
    title: 'Metodologi Pengajaran',
    publisher: 'Remaja Rosdakarya',
  });

  const saved: SavedCitationEntry[] = [
    {
      ...c1,
      createdAt: '2026-01-01',
      inputSnapshot: { sourceType: 'buku', authorsRaw: 'Zainal Arifin', year: '2021', title: 'Evaluasi Pembelajaran' },
    },
    {
      ...c2,
      createdAt: '2026-01-02',
      inputSnapshot: { sourceType: 'buku', authorsRaw: 'Ahmad Tafsir', year: '2020', title: 'Metodologi Pengajaran' },
    },
  ];

  const sorted = sortBibliographyAlphabetically(saved);
  assert.equal(sorted[0].plainTextReference.startsWith('Arifin'), true);
  assert.equal(sorted[1].plainTextReference.startsWith('Tafsir'), true);
});

test('buildKarilDocument generates complete PKP, PKM, and Karil structures with sorted APA 7 references', () => {
  const ref = buildApa7Citation({
    sourceType: 'bmp-ut',
    authorsRaw: 'Wardani, I. G. A. K.',
    year: '2023',
    title: 'Penelitian Tindakan Kelas',
    courseCode: 'IDIK4008',
    moduleNumber: '1',
    publisher: 'Universitas Terbuka',
  });
  const entry: SavedCitationEntry = {
    ...ref,
    createdAt: '2026-01-01',
    inputSnapshot: {
      sourceType: 'bmp-ut',
      authorsRaw: 'Wardani, I. G. A. K.',
      year: '2023',
      title: 'Penelitian Tindakan Kelas',
    },
  };

  const pkpDoc = buildKarilDocument({
    templateId: 'pkp',
    judul: 'Peningkatan Pemahaman Pecahan melalui Media Konkret',
    namaMahasiswa: 'Ani Lestari',
    nim: '856789012',
    prodi: 'PGSD',
    upbjj: 'UPBJJ Palembang',
    kodeMataKuliah: 'PDGK4501 (PKP)',
    namaLokasiPraktik: 'SDN 1 Banyuasin III',
    kelasAtauUnit: 'Kelas IV',
    tahunAkademik: '2025/2026',
    latarBelakang: '',
    rumusanMasalah: '',
    tujuanPenelitian: '',
    metodeAtauTindakan: '',
    hasilSiklus1: '',
    hasilSiklus2: '',
    simpulanSaran: '',
    daftarPustaka: [entry],
  });
  assert.equal(pkpDoc.sections.length, 5);
  assert.ok(pkpDoc.sections[3].table);
  assert.ok(pkpDoc.plainTextForDrillbit.includes('Wardani (2023)'));
  assert.ok(pkpDoc.plainTextForDrillbit.includes('DAFTAR PUSTAKA'));

  const pkmDoc = buildKarilDocument({
    templateId: 'pkm',
    judul: 'Laporan Praktik Mengajar Tematik SD',
    namaMahasiswa: 'Budi Santoso',
    nim: '857000111',
    prodi: 'PGSD',
    upbjj: 'UPBJJ Jakarta',
    kodeMataKuliah: 'SPGK4408',
    namaLokasiPraktik: 'SDN 02 Menteng',
    kelasAtauUnit: 'Kelas III',
    tahunAkademik: '2025/2026',
    latarBelakang: '',
    rumusanMasalah: '',
    tujuanPenelitian: '',
    metodeAtauTindakan: '',
    hasilSiklus1: '',
    hasilSiklus2: '',
    simpulanSaran: '',
    daftarPustaka: [entry],
  });
  assert.equal(pkmDoc.sections.length, 3);
  assert.ok(pkmDoc.sections[1].table);

  const karilDoc = buildKarilDocument({
    templateId: 'karil',
    judul: 'Digitalisasi Arsip Aktif di Lingkungan Sekolah',
    namaMahasiswa: 'Sari Indah',
    nim: '041234567',
    prodi: 'KEARSIPAN',
    upbjj: 'UPBJJ Surabaya',
    kodeMataKuliah: 'FSAR4460',
    namaLokasiPraktik: 'Unit Kearsipan Daerah',
    kelasAtauUnit: 'Subbag Tata Usaha',
    tahunAkademik: '2025/2026',
    latarBelakang: '',
    rumusanMasalah: '',
    tujuanPenelitian: '',
    metodeAtauTindakan: '',
    hasilSiklus1: '',
    hasilSiklus2: '',
    simpulanSaran: '',
    daftarPustaka: [entry],
  });
  assert.equal(karilDoc.sections.length, 4);
  assert.ok(karilDoc.institutionHeader.includes('KEARSIPAN'));
});
