import test from 'node:test';
import assert from 'node:assert/strict';
import JSZip from 'jszip';
import { PDFDocument } from 'pdf-lib';
import mammoth from 'mammoth';
import {
  calculateCompressionStats,
  calibratePdfLadderIndex,
  clampRenderDimensions,
  COMPRESSION_TARGET_OPTIONS,
  compressDocxZipBuffer,
  computeDownscaleQualityAndEdge,
  computeEffectiveCompressionTarget,
  computePdfPageImageBudget,
  computeSweetSpotTargetBytes,
  createDocxFromPages,
  createPdfFromImageBuffers,
  DOCUMENT_TOOLS,
  extractDocBlocksFromHtml,
  formatByteSize,
  getCompressionTargetMeta,
  groupPdfTextItemsIntoLines,
  mergePdfBuffers,
  normalizeWinAnsiText,
  pickBestReadableCandidate,
  recommendCompressionTarget,
  reorderListItem,
  sanitizeOutputFileName,
  structuralCompressPdfBuffer,
  validateBrowserFileMemoryLimit,
} from './documentTools';

// Tiny valid 1x1 PNG (68 bytes)
const TINY_PNG_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';

function base64ToUint8Array(b64: string): Uint8Array {
  return new Uint8Array(Buffer.from(b64, 'base64'));
}

test('DOCUMENT_TOOLS exposes all 7 required document tools with unique ids', () => {
  assert.equal(DOCUMENT_TOOLS.length, 7);
  const ids = new Set(DOCUMENT_TOOLS.map((t) => t.id));
  assert.deepEqual(ids, new Set([
    'word-to-pdf',
    'jpg-to-pdf',
    'pdf-to-word',
    'merge-pdf',
    'compress-jpg',
    'compress-word',
    'compress-pdf',
  ]));
});

test('validateBrowserFileMemoryLimit protects mobile RAM on huge Word/Merge archives while enabling PDF chunk streaming', () => {
  const mb = 1024 * 1024;
  // Streaming PDF allows 110MB and 493MB via chunk streaming + shows advisory warning
  const pdf110 = validateBrowserFileMemoryLimit('compress-pdf', 110 * mb, true);
  assert.equal(pdf110.allowed, true);
  assert.equal(pdf110.useStreaming, true);
  assert.ok(pdf110.warning && pdf110.warning.includes('streaming'));

  const pdf493 = validateBrowserFileMemoryLimit('compress-pdf', 493 * mb, true);
  assert.equal(pdf493.allowed, true);
  assert.equal(pdf493.useStreaming, true);

  // Non-streaming 493MB DOCX on mobile must block cleanly upfront before heap crash
  const docx493 = validateBrowserFileMemoryLimit('compress-word', 493 * mb, true);
  assert.equal(docx493.allowed, false);
  assert.ok(docx493.error && docx493.error.includes('memori'));

  const merge110Mobile = validateBrowserFileMemoryLimit('merge-pdf', 110 * mb, true);
  assert.equal(merge110Mobile.allowed, false);
});

test('clampRenderDimensions caps oversize page edges without distorting aspect ratio and calibratePdfLadderIndex picks smart tier', () => {
  const capped = clampRenderDimensions(4000, 2000, 1200);
  assert.equal(capped.width, 1200);
  assert.equal(capped.height, 600);
  assert.equal(capped.clamped, true);

  const untouched = clampRenderDimensions(800, 1100, 1200);
  assert.equal(untouched.width, 800);
  assert.equal(untouched.height, 1100);
  assert.equal(untouched.clamped, false);

  assert.equal(calibratePdfLadderIndex(40_000, 10, 500_000, 5), 0);
  assert.equal(calibratePdfLadderIndex(120_000, 10, 500_000, 5), 2);
  assert.equal(calibratePdfLadderIndex(160_000, 10, 500_000, 5), 3);
  assert.equal(calibratePdfLadderIndex(200_000, 20, 500_000, 5), 4);

  // Sweet-spot helpers aim around 85% of cap (e.g. ~8.5 MB for 10 MB, ~4.25 MB for 5 MB)
  const tenMb = 10 * 1024 * 1024;
  const fiveMb = 5 * 1024 * 1024;
  const sweet10 = computeSweetSpotTargetBytes(tenMb);
  const sweet5 = computeSweetSpotTargetBytes(fiveMb);
  assert.ok(sweet10 >= 8.0 * 1024 * 1024 && sweet10 <= 9.0 * 1024 * 1024);
  assert.ok(sweet5 >= 4.0 * 1024 * 1024 && sweet5 <= 4.5 * 1024 * 1024);

  assert.equal(computeEffectiveCompressionTarget(14 * 1024 * 1024, tenMb), tenMb);
  assert.ok(computeEffectiveCompressionTarget(9 * 1024 * 1024, tenMb) < 9 * 1024 * 1024);

  const budget = computePdfPageImageBudget(tenMb, 300);
  assert.ok(budget.totalImageBudgetBytes >= 8.0 * 1024 * 1024 && budget.totalImageBudgetBytes < tenMb);
  assert.ok(budget.ceilingImageBudgetBytes + 300 * 520 + 24 * 1024 < tenMb);
  assert.ok(budget.perPageBudgetBytes >= 25_000 && budget.perPageCeilingBytes >= budget.perPageBudgetBytes);

  // Moderate excess lowers JPEG quality first without crushing pixels
  const qualityOnly = computeDownscaleQualityAndEdge(22_000, 15_000, 0.72, 1280);
  assert.ok(qualityOnly.quality < 0.72 && qualityOnly.maxEdge === 1280);

  // Heavy excess lowers both quality and dimensions safely
  const tightened = computeDownscaleQualityAndEdge(40_000, 15_000, 0.54, 1100);
  assert.ok(tightened.quality < 0.54 && tightened.quality >= 0.14);
  assert.ok(tightened.maxEdge < 1100 && tightened.maxEdge >= 180);
});

test('COMPRESSION_TARGET_OPTIONS provides all 6 UT size targets in descending order and recommendCompressionTarget maps file sizes accurately', () => {
  assert.equal(COMPRESSION_TARGET_OPTIONS.length, 6);
  assert.deepEqual(
    COMPRESSION_TARGET_OPTIONS.map((t) => t.id),
    ['under-10mb', 'under-5mb', 'under-1mb', 'under-500kb', 'under-200kb', 'under-100kb']
  );
  assert.equal(getCompressionTargetMeta('under-500kb')?.maxBytes, 500 * 1024);
  assert.equal(getCompressionTargetMeta('manual'), null);

  assert.equal(recommendCompressionTarget(14 * 1024 * 1024), 'under-10mb');
  assert.equal(recommendCompressionTarget(7 * 1024 * 1024), 'under-5mb');
  assert.equal(recommendCompressionTarget(2.5 * 1024 * 1024), 'under-1mb');
  assert.equal(recommendCompressionTarget(750 * 1024), 'under-500kb');
  assert.equal(recommendCompressionTarget(320 * 1024), 'under-200kb');
  assert.equal(recommendCompressionTarget(150 * 1024), 'under-100kb');
});

test('pickBestReadableCandidate picks the highest-readability step that meets target and falls back to smallest readable step when target is unattainable', () => {
  const stepHigh = { label: 'high', bytes: new Uint8Array(900) };
  const stepMed = { label: 'med', bytes: new Uint8Array(450) };
  const stepLow = { label: 'low', bytes: new Uint8Array(250) };

  const match500 = pickBestReadableCandidate([stepHigh, stepMed, stepLow], 500);
  assert.equal(match500.targetMet, true);
  assert.equal(match500.chosen.label, 'med');

  const miss100 = pickBestReadableCandidate([stepHigh, stepMed, stepLow], 100);
  assert.equal(miss100.targetMet, false);
  assert.equal(miss100.chosen.label, 'low');
});

test('formatByteSize, calculateCompressionStats, reorderListItem, and sanitizeOutputFileName behave accurately', () => {
  assert.equal(formatByteSize(0), '0 B');
  assert.equal(formatByteSize(512), '512 B');
  assert.equal(formatByteSize(2048), '2.0 KB');
  assert.equal(formatByteSize(1572864), '1.50 MB');

  const stats = calculateCompressionStats(1000, 400);
  assert.equal(stats.savedBytes, 600);
  assert.equal(stats.savedPercent, 60);
  assert.equal(stats.isSmaller, true);

  assert.deepEqual(reorderListItem(['a', 'b', 'c'], 1, 'up'), ['b', 'a', 'c']);
  assert.deepEqual(reorderListItem(['a', 'b', 'c'], 0, 'up'), ['a', 'b', 'c']);
  assert.deepEqual(reorderListItem(['a', 'b', 'c'], 1, 'down'), ['a', 'c', 'b']);

  assert.equal(
    sanitizeOutputFileName('Tugas Makalah UT (1).docx', 'terkompres', 'pdf'),
    'Tugas-Makalah-UT-1-terkompres.pdf'
  );
});

test('extractDocBlocksFromHtml parses headings, paragraphs, list items, and inline images cleanly', () => {
  const html =
    '<h1>Judul Makalah</h1><p>Kutipan \u201Cpenting\u201D &amp; catatan.</p><ul><li>Poin pertama</li></ul><p><img src="data:image/png;base64,' +
    TINY_PNG_BASE64 +
    '" /></p>';
  const blocks = extractDocBlocksFromHtml(html);

  assert.equal(blocks[0].type, 'heading');
  assert.equal((blocks[0] as { text: string }).text, 'Judul Makalah');
  assert.equal(blocks[1].type, 'paragraph');
  assert.equal((blocks[1] as { text: string }).text, 'Kutipan "penting" & catatan.');
  assert.equal(blocks[2].type, 'list-item');
  assert.equal((blocks[2] as { text: string }).text, 'Poin pertama');
  assert.equal(blocks[3].type, 'image');
  assert.equal(normalizeWinAnsiText('Bab I \u2014 Pendahuluan\u2026'), 'Bab I - Pendahuluan...');
});

test('groupPdfTextItemsIntoLines groups items by baseline Y and sorts top-to-bottom', () => {
  const lines = groupPdfTextItemsIntoLines([
    { str: 'Baris kedua', x: 40, y: 680 },
    { str: 'Judul', x: 40, y: 740 },
    { str: 'Halaman', x: 110, y: 741 },
    { str: '   ', x: 0, y: 700 },
  ]);
  assert.deepEqual(lines, ['Judul Halaman', 'Baris kedua']);
});

test('mergePdfBuffers combines multiple PDF documents and preserves total page count', async () => {
  const docA = await PDFDocument.create();
  docA.addPage([400, 600]);
  docA.addPage([400, 600]);
  const bufA = await docA.save();

  const docB = await PDFDocument.create();
  docB.addPage([595, 842]);
  const bufB = await docB.save();

  const merged = await mergePdfBuffers([bufA, bufB]);
  assert.equal(merged.pageCount, 3);
  const reloaded = await PDFDocument.load(merged.bytes);
  assert.equal(reloaded.getPageCount(), 3);
});

test('createPdfFromImageBuffers embeds PNG buffers into A4 and FIT PDFs cleanly', async () => {
  const pngBytes = base64ToUint8Array(TINY_PNG_BASE64);
  const resultA4 = await createPdfFromImageBuffers(
    [{ bytes: pngBytes, mimeType: 'image/png' }],
    { pageSize: 'A4', marginPt: 20 }
  );
  assert.equal(resultA4.pageCount, 1);
  assert.ok(resultA4.bytes.length > 200);

  const resultFit = await createPdfFromImageBuffers(
    [{ bytes: pngBytes, mimeType: 'image/png' }, { bytes: pngBytes, mimeType: 'image/png' }],
    { pageSize: 'FIT', marginPt: 10 }
  );
  assert.equal(resultFit.pageCount, 2);
});

test('createDocxFromPages produces valid DOCX readable back via mammoth and compressible via compressDocxZipBuffer', async () => {
  const docxBytes = await createDocxFromPages(
    [
      { pageNumber: 1, lines: ['Pendahuluan Kearsipan UT', 'Arsip dinamis sangat penting.'] },
      { pageNumber: 2, lines: ['Kesimpulan', 'Pengelolaan arsip harus sistematis.'] },
    ],
    'Tes Konversi'
  );
  assert.ok(docxBytes.length > 1000);

  const extracted = await mammoth.extractRawText({
    buffer: Buffer.from(docxBytes),
  });
  assert.ok(extracted.value.includes('Pendahuluan Kearsipan UT'));
  assert.ok(extracted.value.includes('Pengelolaan arsip harus sistematis.'));

  // Inject an oversized dummy media image into word/media/photo1.jpg and verify compression hook shrinks it
  const zip = await JSZip.loadAsync(docxBytes);
  zip.file('word/media/photo1.jpg', new Uint8Array(8000).fill(65));
  const bloatedDocx = await zip.generateAsync({ type: 'uint8array', compression: 'STORE' });

  const compressed = await compressDocxZipBuffer(bloatedDocx, async (mediaBytes) => {
    return mediaBytes.slice(0, 1200);
  });
  assert.equal(compressed.imagesFound, 1);
  assert.equal(compressed.imagesCompressed, 1);
  assert.ok(compressed.bytes.length < bloatedDocx.length);
});

test('structuralCompressPdfBuffer rebuilds PDF cleanly preserving page count', async () => {
  const doc = await PDFDocument.create();
  doc.addPage([595, 842]);
  const uncompressed = await doc.save({ useObjectStreams: false });

  const compressed = await structuralCompressPdfBuffer(uncompressed);
  assert.equal(compressed.pageCount, 1);
  assert.ok(compressed.bytes.length > 100);
});
