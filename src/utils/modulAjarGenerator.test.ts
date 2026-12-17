import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildModulAjarDocument,
  getDefaultPresetForSubject,
  getElementsForSubject,
  getPresetsForSubject,
  getTopicsForSubjectAndElement,
  inferTopicIconKind,
  MEDIA_PEMBELAJARAN_OPTIONS,
  mergeMediaPembelajaran,
  MODUL_FORMAT_OPTIONS,
  MODUL_SUBJECTS,
  PROFIL_PANCASILA_DIMENSIONS,
  resolveFaseFromGrade,
  SdGradeRoman,
} from './modulAjarGenerator';

const ALL_SD_GRADES: readonly SdGradeRoman[] = ['I', 'II', 'III', 'IV', 'V', 'VI'];

test('resolveFaseFromGrade maps SD grades I-VI accurately to Kurikulum Merdeka Fases A-C', () => {
  assert.equal(resolveFaseFromGrade('I'), 'A');
  assert.equal(resolveFaseFromGrade('II'), 'A');
  assert.equal(resolveFaseFromGrade('III'), 'B');
  assert.equal(resolveFaseFromGrade('IV'), 'B');
  assert.equal(resolveFaseFromGrade('V'), 'C');
  assert.equal(resolveFaseFromGrade('VI'), 'C');
});

test('all 6 PGSD subjects expose official Kurikulum Merdeka elements and 4 complete materi per kelas & semester I-VI', () => {
  assert.equal(MODUL_SUBJECTS.length, 6);
  const seenPresetIds = new Set<string>();

  for (const subject of MODUL_SUBJECTS) {
    const elements = getElementsForSubject(subject.id);
    assert.ok(elements.length >= 2, `Expected >=2 elements for ${subject.id}`);
    assert.ok(getPresetsForSubject(subject.id).length >= elements.length * 48);

    for (const el of elements) {
      const ganjil = getTopicsForSubjectAndElement(subject.id, el.name, '1 (Ganjil)');
      const genap = getTopicsForSubjectAndElement(subject.id, el.name, '2 (Genap)');
      assert.ok(
        ganjil.length >= 24,
        `Expected >=24 Ganjil materi for ${subject.id} -> ${el.name}, got ${ganjil.length}`
      );
      assert.ok(
        genap.length >= 24,
        `Expected >=24 Genap materi for ${subject.id} -> ${el.name}, got ${genap.length}`
      );

      for (const grade of ALL_SD_GRADES) {
        const ganjilGrade = getTopicsForSubjectAndElement(subject.id, el.name, '1 (Ganjil)', grade);
        const genapGrade = getTopicsForSubjectAndElement(subject.id, el.name, '2 (Genap)', grade);
        assert.ok(
          ganjilGrade.length >= 4,
          `Expected >=4 Kelas ${grade} Semester 1 (Ganjil) materi for ${subject.id} -> ${el.name}, got ${ganjilGrade.length}`
        );
        assert.ok(
          genapGrade.length >= 4,
          `Expected >=4 Kelas ${grade} Semester 2 (Genap) materi for ${subject.id} -> ${el.name}, got ${genapGrade.length}`
        );

        const uniqueGanjilTitles = new Set(ganjilGrade.map((p) => p.topic.trim().toLowerCase()));
        const uniqueGenapTitles = new Set(genapGrade.map((p) => p.topic.trim().toLowerCase()));
        assert.equal(
          uniqueGanjilTitles.size,
          ganjilGrade.length,
          `Duplicate Ganjil titles in ${subject.id} -> ${el.name} Kelas ${grade}`
        );
        assert.equal(
          uniqueGenapTitles.size,
          genapGrade.length,
          `Duplicate Genap titles in ${subject.id} -> ${el.name} Kelas ${grade}`
        );

        for (const preset of [...ganjilGrade, ...genapGrade]) {
          assert.ok(
            !seenPresetIds.has(preset.id),
            `Duplicate preset id detected: ${preset.id}`
          );
          seenPresetIds.add(preset.id);
        }
      }
    }

    assert.equal(getTopicsForSubjectAndElement(subject.id, '').length, 0);
    assert.ok(subject.palette.primaryHex.startsWith('#'));
    assert.ok(subject.mottoLines.length === 3);
  }
});

test('inferTopicIconKind matches custom topic keywords reliably', () => {
  assert.equal(inferTopicIconKind('ipas', 'Siklus Air Bersih'), 'water');
  assert.equal(inferTopicIconKind('ipas', 'Sistem Tata Surya'), 'earth');
  assert.equal(inferTopicIconKind('matematika', 'Luas Bangun Datar Persegi'), 'geometry');
  assert.equal(inferTopicIconKind('seni-budaya', 'Motif Batik Nusantara'), 'art');
});

test('buildModulAjarDocument supports RPP, Modul Kurikulum Merdeka, and Deep Learning formats distinctly', () => {
  assert.equal(MODUL_FORMAT_OPTIONS.length, 3);

  const rpp = buildModulAjarDocument({
    documentType: 'rpp',
    subjectId: 'matematika',
    grade: 'IV',
    semester: '1 (Ganjil)',
    elemen: 'Bilangan',
    topic: 'Pecahan Senilai dan Operasi Pecahan',
    penyusun: 'Tobing Silitonga',
    sekolah: 'SDN 1 Banyuasin III',
    tahunPelajaran: '2025/2026',
    alokasiWaktu: '2 × 35 Menit (1 Pertemuan)',
    modelPembelajaran: 'Problem Based Learning (PBL)',
  });
  assert.equal(rpp.formatMeta.shortLabel, 'RPP');
  assert.equal(rpp.steps.length, 3);
  assert.ok(rpp.formatMeta.interiorHeroTitle.includes('RPP'));

  const kurmer = buildModulAjarDocument({
    documentType: 'modul-kurmer',
    subjectId: 'bahasa-indonesia',
    grade: 'V',
    semester: '2 (Genap)',
    elemen: 'Menulis',
    topic: 'Menulis Teks Prosedur Kreatif dan Pantun Nasihat',
    penyusun: 'Tobing Silitonga',
    sekolah: 'SDN 1 Banyuasin III',
    tahunPelajaran: '2025/2026',
    alokasiWaktu: '2 × 35 Menit (1 Pertemuan)',
    modelPembelajaran: 'Discovery Learning',
  });
  assert.equal(kurmer.formatMeta.shortLabel, 'Modul Kurmer');
  assert.equal(kurmer.steps.length, 4);
  assert.ok(kurmer.formatMeta.interiorHeroTitle.includes('KURIKULUM MERDEKA'));

  const deep = buildModulAjarDocument({
    documentType: 'modul-deep-learning',
    subjectId: 'ipas',
    grade: 'IV',
    semester: '2 (Genap)',
    elemen: 'Pemahaman IPAS (Sains dan Sosial)',
    topic: 'Tingkat Keanekaragaman Hayati',
    penyusun: 'Tobing Silitonga',
    sekolah: 'SDN 1 Banyuasin III',
    tahunPelajaran: '2025/2026',
    alokasiWaktu: '2 × 35 Menit (1 Pertemuan)',
    modelPembelajaran: 'Problem Based Learning (PBL)',
  });

  assert.equal(deep.fase, 'B');
  assert.equal(deep.gradeAndFaseText, 'IV (Empat) / Fase B');
  assert.equal(deep.steps.length, 5);
  assert.ok(deep.steps.some((s) => s.phase === 'Inti · Mindful'));
  assert.ok(deep.steps.some((s) => s.phase === 'Inti · Meaningful'));
  assert.ok(deep.steps.some((s) => s.phase === 'Inti · Joyful'));
  assert.ok(deep.capaianPembelajaran.toLowerCase().includes('keanekaragaman hayati'));
  assert.ok(deep.lkpd.judul.includes('IPAS'));
  assert.equal(deep.rubrik.length, 3);
});

test('Profil Pancasila checklist, custom Media Pembelajaran, and adaptive LKPD reflect user selections accurately', () => {
  assert.equal(PROFIL_PANCASILA_DIMENSIONS.length, 6);
  assert.ok(MEDIA_PEMBELAJARAN_OPTIONS.length >= 6);

  const merged = mergeMediaPembelajaran(
    ['Video Pembelajaran Interaktif / Animasi Edukasi'],
    ['Diorama Sawah'],
    'Papan Flanel, diorama sawah'
  );
  assert.deepEqual(merged, [
    'Video Pembelajaran Interaktif / Animasi Edukasi',
    'Diorama Sawah',
    'Papan Flanel',
  ]);

  const geomDoc = buildModulAjarDocument({
    documentType: 'rpp',
    subjectId: 'matematika',
    grade: 'V',
    semester: '2 (Genap)',
    elemen: 'Geometri',
    topic: 'Bangun Ruang Kubus, Balok, Prisma dan Jaring-Jaringnya',
    penyusun: 'Tarisa Fitri',
    sekolah: 'SDN 2 Talang Kelapa',
    tahunPelajaran: '2025/2026',
    alokasiWaktu: '2 × 35 Menit',
    modelPembelajaran: 'Project Based Learning (PjBL)',
    selectedProfilPancasila: ['Berkebinekaan Global', 'Kreatif'],
    selectedMedia: ['Benda Konkret & Alat Peraga Nyata di Sekitar Kelas'],
    customMediaList: ['Jaring-Jaring Karton Warna'],
    lkpdExtraNote: 'Bawa gunting dan lem kertas.',
  });

  assert.equal(geomDoc.gradeAndFaseText, 'V (Lima) / Fase C');
  assert.deepEqual(geomDoc.profilPancasila, ['Berkebinekaan Global', 'Kreatif']);
  assert.deepEqual(geomDoc.mediaPembelajaran, [
    'Benda Konkret & Alat Peraga Nyata di Sekitar Kelas',
    'Jaring-Jaring Karton Warna',
  ]);
  assert.ok(geomDoc.lkpd.tableTitle.includes('Geometri'));
  assert.ok(geomDoc.lkpd.tableHeaders.includes('Banyak Rusuk / Sudut'));
  assert.ok(geomDoc.lkpd.alatDanBahan.includes('Jaring-Jaring Karton Warna'));
  assert.equal(geomDoc.lkpd.catatanGuru, 'Bawa gunting dan lem kertas.');

  const scienceExpDoc = buildModulAjarDocument({
    documentType: 'modul-deep-learning',
    subjectId: 'ipas',
    grade: 'IV',
    semester: '1 (Ganjil)',
    elemen: 'Keterampilan Proses',
    topic: 'Percobaan Wujud Zat dan Perubahan Wujud Benda',
    penyusun: 'Tarisa Fitri',
    sekolah: 'SDN 2 Talang Kelapa',
    tahunPelajaran: '2025/2026',
    alokasiWaktu: '2 × 35 Menit',
    modelPembelajaran: 'Discovery Learning',
  });
  assert.ok(scienceExpDoc.lkpd.tableTitle.includes('Penyelidikan Ilmiah'));
  assert.ok(scienceExpDoc.lkpd.tableHeaders.includes('Data Hasil Percobaan'));
  assert.equal(scienceExpDoc.lkpd.visualSceneId, 'ipas-experiment');
  assert.ok(scienceExpDoc.lkpd.visualLabels.length >= 3);
  assert.equal(geomDoc.lkpd.visualSceneId, 'mtk-geometry');
  assert.ok(geomDoc.lkpd.visualTitle.length > 5);

  const waterDoc = buildModulAjarDocument({
    documentType: 'modul-kurmer',
    subjectId: 'ipas',
    grade: 'V',
    semester: '1 (Ganjil)',
    elemen: 'Pemahaman IPAS (Sains dan Sosial)',
    topic: 'Siklus Air, Hidrosfer, dan Konservasi Air Bersih',
    penyusun: 'Tarisa Fitri',
    sekolah: 'SDN 2 Talang Kelapa',
    tahunPelajaran: '2025/2026',
    alokasiWaktu: '2 × 35 Menit',
    modelPembelajaran: 'Discovery Learning',
  });
  assert.equal(waterDoc.lkpd.visualSceneId, 'ipas-water');

  const diversityDoc = buildModulAjarDocument({
    documentType: 'modul-kurmer',
    subjectId: 'pancasila',
    grade: 'IV',
    semester: '1 (Ganjil)',
    elemen: 'Bhinneka Tunggal Ika',
    topic: 'Keberagaman Budaya Nusantara dan Sikap Toleransi',
    penyusun: 'Tarisa Fitri',
    sekolah: 'SDN 2 Talang Kelapa',
    tahunPelajaran: '2025/2026',
    alokasiWaktu: '2 × 35 Menit',
    modelPembelajaran: 'Problem Based Learning (PBL)',
  });
  assert.equal(diversityDoc.lkpd.visualSceneId, 'pkn-diversity');

  const healthDoc = buildModulAjarDocument({
    documentType: 'rpp',
    subjectId: 'pjok',
    grade: 'IV',
    semester: '2 (Genap)',
    elemen: 'Memilih Hidup yang Menyehatkan',
    topic: 'Gizi Seimbang, Jajanan Sehat, dan Pertolongan Pertama Cedera Ringan',
    penyusun: 'Tarisa Fitri',
    sekolah: 'SDN 2 Talang Kelapa',
    tahunPelajaran: '2025/2026',
    alokasiWaktu: '2 × 35 Menit',
    modelPembelajaran: 'Discovery Learning',
  });
  assert.equal(healthDoc.lkpd.visualSceneId, 'pjok-health');
});

test('Flash Card (8 cards) & LKPD Poster adapt automatically per subject/materi without Study with Mr. Tobing watermark', () => {
  const normaDoc = buildModulAjarDocument({
    documentType: 'modul-deep-learning',
    subjectId: 'pancasila',
    grade: 'IV',
    semester: '1 (Ganjil)',
    elemen: 'Undang-Undang Dasar Negara Republik Indonesia Tahun 1945',
    topic: 'Norma, Hak, Kewajiban dan Aturan di Lingkungan Sekolah',
    penyusun: 'Mahasiswa PGSD UT',
    sekolah: 'SDN 1 Banyuasin III',
    tahunPelajaran: '2025/2026',
    alokasiWaktu: '2 × 35 Menit',
    modelPembelajaran: 'Problem Based Learning (PBL)',
  });

  assert.equal(normaDoc.flashCards.cards.length, 8);
  assert.equal(normaDoc.flashCards.heroKeyword, 'NORMA');
  assert.equal(normaDoc.lkpd.poster.heroKeyword, 'NORMA');
  assert.equal(normaDoc.lkpd.poster.section1Rows.length, 3);
  assert.equal(normaDoc.lkpd.poster.section2Rows.length, 3);
  assert.ok(normaDoc.lkpd.poster.section1Rows.some((r) => r.conceptTitle.includes('Norma Agama')));
  assert.ok(!JSON.stringify(normaDoc).toLowerCase().includes('study with mr. tobing'));

  const mtkGeoDoc = buildModulAjarDocument({
    documentType: 'modul-kurmer',
    subjectId: 'matematika',
    grade: 'V',
    semester: '2 (Genap)',
    elemen: 'Geometri',
    topic: 'Bangun Ruang Kubus, Balok, Prisma dan Jaring-Jaringnya',
    penyusun: 'Mahasiswa PGSD UT',
    sekolah: 'SDN 1 Banyuasin III',
    tahunPelajaran: '2025/2026',
    alokasiWaktu: '2 × 35 Menit',
    modelPembelajaran: 'Discovery Learning',
  });

  assert.equal(mtkGeoDoc.flashCards.cards.length, 8);
  assert.equal(mtkGeoDoc.flashCards.heroKeyword, 'GEOMETRI');
  assert.equal(mtkGeoDoc.lkpd.poster.heroKeyword, 'GEOMETRI');
  assert.ok(mtkGeoDoc.flashCards.cards.some((c) => c.iconKind === 'cube-3d'));
  assert.ok(mtkGeoDoc.lkpd.poster.section1Rows[0].conceptTitle.includes('Kubus'));
  assert.ok(mtkGeoDoc.pengayaanRemedial.pengayaan.length > 20);
  assert.ok(mtkGeoDoc.pengayaanRemedial.remedial.length > 20);
  assert.ok(mtkGeoDoc.bahanAjar.paragrafInti.length >= 2);
  assert.ok(mtkGeoDoc.glosarium.length >= 4);
  assert.ok(mtkGeoDoc.daftarPustaka.length >= 3);

  for (const subject of MODUL_SUBJECTS) {
    const preset = getDefaultPresetForSubject(subject.id, 'IV', '2 (Genap)');
    assert.ok(preset.elemen.length > 0, `Expected default elemen for ${subject.id}`);
    assert.ok(preset.topic.length > 0, `Expected default topic for ${subject.id}`);
  }
});


