import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeDrillbitSimilarity,
  auditTextIntegrity,
  buildWhatsAppParaphraseUrl,
  classifyDrillbitAiZone,
  classifyDrillbitZone,
  measureParaphraseImprovement,
  MR_T_WHATSAPP_NUMBER_E164,
  SAMPLE_DRILLBIT_DRAFT,
  SAMPLE_DRILLBIT_REFERENCE,
  splitDraftIntoBodyAndBibliography,
  WHATSAPP_PARAPHRASE_TEMPLATE,
} from './drillbitChecker';

test('splitDraftIntoBodyAndBibliography separates body text from Daftar Pustaka cleanly', () => {
  const split = splitDraftIntoBodyAndBibliography(SAMPLE_DRILLBIT_DRAFT);
  assert.equal(split.hasBibliographySection, true);
  assert.ok(split.bodyText.includes('Pendidikan jarak jauh'));
  assert.ok(split.bibliographyText.includes('Alfabeta'));
});

test('classifyDrillbitZone maps <=20 safe, 21-30 warning, and >30 danger accurately', () => {
  assert.equal(classifyDrillbitZone(14.5).zone, 'safe');
  assert.equal(classifyDrillbitZone(24.0).zone, 'warning');
  assert.equal(classifyDrillbitZone(38.2).zone, 'danger');
});

test('classifyDrillbitAiZone maps <=20 safe, 21-35 warning, and >35 danger accurately', () => {
  assert.equal(classifyDrillbitAiZone(12.0).aiZone, 'safe');
  assert.equal(classifyDrillbitAiZone(28.0).aiZone, 'warning');
  assert.equal(classifyDrillbitAiZone(62.5).aiZone, 'danger');
});

test('analyzeDrillbitSimilarity detects both Similarity overlap and AI Score indicators simultaneously', () => {
  const analysis = analyzeDrillbitSimilarity(
    SAMPLE_DRILLBIT_DRAFT,
    SAMPLE_DRILLBIT_REFERENCE,
    { excludeBibliography: true, excludeQuotes: false }
  );

  assert.equal(analysis.hasReferenceSource, true);
  assert.ok(analysis.similarityPercent > 30, `Expected >30% overlap, got ${analysis.similarityPercent}%`);
  assert.equal(analysis.zone, 'danger');
  assert.ok(analysis.sentences.some((s) => s.status === 'exact'));
  assert.ok(analysis.aiScore.aiScorePercent > 25, `Expected >25% AI score, got ${analysis.aiScore.aiScorePercent}%`);
  assert.ok(analysis.aiScore.templateHitsCount >= 3);
  assert.ok(analysis.sentences.some((s) => s.aiSignalPercent >= 25));

  assert.ok(analysis.citationAudit.inTextCitations.some((c) => c.includes('Sugiyono')));
  assert.ok(analysis.citationAudit.missingFromBibliography.some((c) => c.includes('Arikunto')));
  assert.ok(!analysis.citationAudit.missingFromBibliography.some((c) => c.includes('Sugiyono')));
  assert.equal(analysis.integrityAudit.isClean, true);
});

test('standalone SAMPLE_DRILLBIT_DRAFT without reference detects both verbatim quote Similarity and AI Score', () => {
  const standalone = analyzeDrillbitSimilarity(SAMPLE_DRILLBIT_DRAFT, '', {
    excludeBibliography: true,
    excludeQuotes: false,
  });
  assert.equal(standalone.hasReferenceSource, false);
  assert.ok(standalone.similarityPercent > 0, `Expected >0% Similarity from verbatim quote, got ${standalone.similarityPercent}%`);
  assert.ok(standalone.aiScore.aiScorePercent > 35, `Expected >35% AI score, got ${standalone.aiScore.aiScorePercent}%`);
});

test('real paraphrased UT assignment without reference yields low Similarity and realistic non-zero AI Score', () => {
  const realStudentEssay = `Pelaksanaan pembelajaran tematik di kelas IV SDN 02 Harapan Jaya menghadapi kendala keterbatasan alat peraga konkret pada materi pecahan. Menurut Sudjana (2018), penggunaan media visual sederhana dapat membantu siswa memahami konsep abstrak secara bertahap. Dalam rangka memperbaiki ketuntasan belajar, peneliti menyusun rancangan dua siklus tindakan di kelas yang berjumlah 26 peserta didik.

Berdasarkan hasil observasi pada pertemuan awal, masih terdapat 11 siswa yang keliru membandingkan nilai penyebut yang berbeda. Selain itu, guru cenderung menyampaikan materi melalui ceramah singkat sebelum membagikan lembar kerja. Oleh karena itu, penerapan kartu pecahan warna dilakukan secara berkelompok untuk melatih diskusi antarsiswa selama jam pelajaran berlangsung. Pada akhir siklus kedua, rata-rata nilai formatif kelas meningkat menjadi 81,5 dengan tingkat ketuntasan mencapai 88 persen.

Daftar Pustaka
Sudjana, N. (2018). Penilaian Hasil Proses Belajar Mengajar. Bandung: Remaja Rosdakarya.`;

  const res = analyzeDrillbitSimilarity(realStudentEssay, '');
  // Must NOT falsely inflate paraphrased "Menurut ..." citations into >10% Similarity
  assert.ok(res.similarityPercent <= 8, `Expected realistic <=8% Similarity without reference, got ${res.similarityPercent}%`);
  // Must NOT flatline to 0% AI Score on formal Indonesian academic prose
  assert.ok(
    res.aiScore.aiScorePercent >= 4 && res.aiScore.aiScorePercent <= 24,
    `Expected realistic 4-24% AI Score on human academic draft, got ${res.aiScore.aiScorePercent}%`
  );
  assert.equal(res.zone, 'safe');
});

test('AI Score clearly separates natural empirical writing from AI-templated prose', () => {
  const humanDraft = `Pada siklus pertama di SDN 04 Kaliwungu, tercatat hanya 12 dari 28 siswa kelas IV yang menuntaskan soal pecahan berpenyebut berbeda. Guru kemudian membawa potongan karton warna sepanjang 20 sentimeter saat pelajaran jam kedua berlangsung. Hasil observasi pekan berikutnya naik cukup tajam. Sebanyak 24 anak mampu menggambar model pecahan sendiri tanpa melihat papan tulis lagi, meski tiga anak masih keliru saat menyederhanakan penyebut genap.`;

  const aiDraft = `Dalam era digital saat ini, tidak dapat dipungkiri bahwa teknologi pendidikan memainkan peran penting dalam berbagai aspek kehidupan. Selain itu, hal ini menunjukkan bahwa pendekatan inovatif mampu memberikan dampak positif yang signifikan terhadap motivasi belajar. Di sisi lain, strategi pembelajaran adaptif juga meningkatkan efektivitas dan efisiensi secara komprehensif. Secara keseluruhan, oleh karena itu, dapat disimpulkan bahwa integrasi media digital memiliki potensi besar bagi mutu pendidikan.`;

  const humanResult = analyzeDrillbitSimilarity(humanDraft, '');
  const aiResult = analyzeDrillbitSimilarity(aiDraft, '');

  assert.equal(humanResult.aiScore.aiZone, 'safe', `Expected human draft safe, got ${humanResult.aiScore.aiScorePercent}%`);
  assert.equal(aiResult.aiScore.aiZone, 'danger', `Expected AI draft danger, got ${aiResult.aiScore.aiScorePercent}%`);
  assert.ok(aiResult.aiScore.aiScorePercent > humanResult.aiScore.aiScorePercent + 30);
});

test('auditTextIntegrity detects hidden zero-width and Cyrillic homoglyph characters', () => {
  const tampered = 'Pembelajaran\u200B aktif di kelas IV menggunakan m\u0435dia kartu.';
  const audit = auditTextIntegrity(tampered);
  assert.equal(audit.isClean, false);
  assert.equal(audit.zeroWidthCount, 1);
  assert.equal(audit.homoglyphCount, 1);
});

test('measureParaphraseImprovement distinguishes minimal copy from strong structural paraphrase', () => {
  const original =
    'Metode penelitian pendidikan dapat diartikan sebagai cara ilmiah untuk mendapatkan data yang valid.';
  const weakCopy =
    'Metode penelitian pendidikan dapat diartikan sebagai suatu cara ilmiah agar mendapatkan data yang valid.';
  const strongRewrite =
    'Pendekatan riset bidang kependidikan dilaksanakan secara sistematis guna menghimpun informasi empiris yang akurat.';

  const weakResult = measureParaphraseImprovement(original, weakCopy);
  const strongResult = measureParaphraseImprovement(original, strongRewrite);

  assert.equal(weakResult.verdict, 'minimal');
  assert.equal(strongResult.verdict, 'significant');
  assert.ok(strongResult.uniquenessPercent > weakResult.uniquenessPercent);
});

test('buildWhatsAppParaphraseUrl uses exact requested consultation template', () => {
  const url = buildWhatsAppParaphraseUrl();
  assert.ok(url.startsWith(`https://wa.me/${MR_T_WHATSAPP_NUMBER_E164}?text=`));
  const encodedPart = url.split('?text=')[1] ?? '';
  assert.equal(
    decodeURIComponent(encodedPart),
    'Halo min bisa bantu saya menurunkan skor Drillbit saya?'
  );
  assert.equal(
    WHATSAPP_PARAPHRASE_TEMPLATE,
    'Halo min bisa bantu saya menurunkan skor Drillbit saya?'
  );
});
