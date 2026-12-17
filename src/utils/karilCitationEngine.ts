import { COURSE_LIST, PRODI_CURRICULUM } from '../data/courses';
import { CourseCode, ProdiId } from '../types/exam';

export type CitationSourceType = 'bmp-ut' | 'buku' | 'jurnal' | 'peraturan' | 'web';

export interface CitationSegment {
  text: string;
  italic?: boolean;
}

export interface CitationFormInput {
  sourceType: CitationSourceType;
  authorsRaw: string;
  isCorporateAuthor?: boolean;
  year: string;
  title: string;
  // BMP UT fields
  courseCode?: CourseCode | '';
  moduleNumber?: string;
  edition?: string;
  // Buku fields
  publisher?: string;
  // Jurnal fields
  journalName?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doiOrUrl?: string;
  // Peraturan fields
  regulationTypeAndNumber?: string;
  // Web fields
  siteName?: string;
  accessDate?: string;
  // Optional in-text locator (hlm. / Modul)
  locator?: string;
}

export interface GeneratedCitationResult {
  id: string;
  sourceType: CitationSourceType;
  sourceLabel: string;
  sortKey: string;
  plainTextReference: string;
  segments: CitationSegment[];
  inTextParenthetical: string;
  inTextNarrative: string;
  warnings: string[];
}

export interface SavedCitationEntry extends GeneratedCitationResult {
  createdAt: string;
  inputSnapshot: CitationFormInput;
}

export interface UtBmpCatalogItem {
  code: CourseCode;
  title: string;
  moduleSummary: string;
  prodis: ProdiId[];
}

function resolveCourseProdis(code: CourseCode): ProdiId[] {
  const prodis: ProdiId[] = [];
  (['PGSD', 'PAI', 'KEARSIPAN'] as const).forEach((prodiId) => {
    const curriculum = PRODI_CURRICULUM[prodiId];
    const found = Object.values(curriculum).some((codes) => Boolean(codes?.includes(code)));
    if (found) prodis.push(prodiId);
  });
  return prodis.length > 0 ? prodis : ['PGSD'];
}

export const UT_BMP_CATALOG: readonly UtBmpCatalogItem[] = (() => {
  const seen = new Set<string>();
  const items: UtBmpCatalogItem[] = [];
  for (const course of COURSE_LIST) {
    if (seen.has(course.code)) continue;
    seen.add(course.code);
    items.push({
      code: course.code,
      title: course.title,
      moduleSummary: course.moduleSummary,
      prodis: resolveCourseProdis(course.code),
    });
  }
  return items;
})();

export const CITATION_SOURCE_OPTIONS: ReadonlyArray<{
  id: CitationSourceType;
  label: string;
  shortLabel: string;
  description: string;
}> = [
  {
    id: 'bmp-ut',
    label: 'BMP / Modul UT',
    shortLabel: 'BMP UT',
    description: 'Buku Materi Pokok Universitas Terbuka terhubung ke 84 kode mata kuliah.',
  },
  {
    id: 'buku',
    label: 'Buku Umum / Referensi',
    shortLabel: 'Buku',
    description: 'Buku cetak atau e-book terbitan penerbit akademik maupun umum.',
  },
  {
    id: 'jurnal',
    label: 'Artikel Jurnal Ilmiah',
    shortLabel: 'Jurnal',
    description: 'Artikel jurnal nasional/internasional lengkap dengan volume, nomor, & DOI.',
  },
  {
    id: 'peraturan',
    label: 'Peraturan / Undang-Undang',
    shortLabel: 'Peraturan',
    description: 'UU, PP, Permendikbudristek, atau pedoman resmi pemerintah.',
  },
  {
    id: 'web',
    label: 'Sumber Web Resmi',
    shortLabel: 'Web Resmi',
    description: 'Laman resmi UT, Kemendikbud, ANRI, atau portal lembaga tepercaya.',
  },
];

const PARTICLES = new Set(['bin', 'binti', 'al', 'el', 'van', 'von', 'de', 'der', 'la', 'del']);

/**
 * Formats a single author name into APA 7 format (`Last, F. M.`).
 * Preserves names that already follow `Surname, Initials.` syntax.
 */
export function formatSingleAuthorApa7(rawName: string, isCorporate = false): {
  referenceName: string;
  surnameOnly: string;
} {
  const cleaned = rawName.trim().replace(/\s+/g, ' ');
  if (!cleaned) {
    return { referenceName: 'Penulis Anonim', surnameOnly: 'Penulis Anonim' };
  }
  if (isCorporate) {
    return { referenceName: cleaned, surnameOnly: cleaned };
  }

  // Already formatted as "Last, F. M." or "Wardani, I. G. A. K."
  if (cleaned.includes(',')) {
    const [lastPart, ...restParts] = cleaned.split(',');
    const surname = lastPart.trim();
    const givenPart = restParts.join(' ').trim();
    if (!givenPart) {
      return { referenceName: surname, surnameOnly: surname };
    }
    const initials = givenPart
      .split(/[\s.]+/)
      .filter(Boolean)
      .map((token) => `${token.charAt(0).toUpperCase()}.`)
      .join(' ');
    return {
      referenceName: `${surname}, ${initials}`,
      surnameOnly: surname,
    };
  }

  const tokens = cleaned.split(' ').filter(Boolean);
  if (tokens.length === 1) {
    return { referenceName: tokens[0], surnameOnly: tokens[0] };
  }

  // Strip common trailing academic degrees if accidentally typed
  const cleanTokens = tokens.filter(
    (t) =>
      !/^(S\.Pd\.?|M\.Pd\.?|M\.Si\.?|M\.Hum\.?|Dr\.?|Prof\.?|Ph\.D\.?|S\.Ag\.?|M\.Ag\.?)$/i.test(
        t
      )
  );
  const effectiveTokens = cleanTokens.length > 0 ? cleanTokens : tokens;
  if (effectiveTokens.length === 1) {
    return { referenceName: effectiveTokens[0], surnameOnly: effectiveTokens[0] };
  }

  const surname = effectiveTokens[effectiveTokens.length - 1];
  const givenTokens = effectiveTokens.slice(0, -1);
  const initials = givenTokens
    .filter((t) => !PARTICLES.has(t.toLowerCase()))
    .map((t) => `${t.charAt(0).toUpperCase()}.`)
    .join(' ');

  if (!initials) {
    return { referenceName: surname, surnameOnly: surname };
  }
  return {
    referenceName: `${surname}, ${initials}`,
    surnameOnly: surname,
  };
}

/**
 * Splits multiple authors (separated by `;` or newline) and formats both
 * APA 7 bibliography author list and Indonesian APA in-text citation names.
 */
export function formatApa7Authors(
  authorsRaw: string,
  isCorporate = false
): {
  referenceAuthors: string;
  parentheticalAuthors: string;
  narrativeAuthors: string;
  leadSurname: string;
} {
  const rawList = authorsRaw
    .split(/[;\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);

  if (rawList.length === 0) {
    return {
      referenceAuthors: 'Universitas Terbuka',
      parentheticalAuthors: 'Universitas Terbuka',
      narrativeAuthors: 'Universitas Terbuka',
      leadSurname: 'Universitas Terbuka',
    };
  }

  const formatted = rawList.map((name) => formatSingleAuthorApa7(name, isCorporate));
  const surnames = formatted.map((f) => f.surnameOnly);

  let referenceAuthors = '';
  if (formatted.length === 1) {
    referenceAuthors = formatted[0].referenceName;
  } else if (formatted.length === 2) {
    referenceAuthors = `${formatted[0].referenceName}, & ${formatted[1].referenceName}`;
  } else if (formatted.length <= 20) {
    const head = formatted
      .slice(0, -1)
      .map((f) => f.referenceName)
      .join(', ');
    referenceAuthors = `${head}, & ${formatted[formatted.length - 1].referenceName}`;
  } else {
    const first19 = formatted
      .slice(0, 19)
      .map((f) => f.referenceName)
      .join(', ');
    referenceAuthors = `${first19}, ... ${formatted[formatted.length - 1].referenceName}`;
  }

  let parentheticalAuthors = surnames[0];
  let narrativeAuthors = surnames[0];
  if (surnames.length === 2) {
    parentheticalAuthors = `${surnames[0]} & ${surnames[1]}`;
    narrativeAuthors = `${surnames[0]} dan ${surnames[1]}`;
  } else if (surnames.length >= 3) {
    parentheticalAuthors = `${surnames[0]} dkk.`;
    narrativeAuthors = `${surnames[0]} dkk.`;
  }

  return {
    referenceAuthors,
    parentheticalAuthors,
    narrativeAuthors,
    leadSurname: surnames[0],
  };
}

function cleanDoiOrUrl(raw?: string): string {
  const value = (raw ?? '').trim();
  if (!value) return '';
  if (/^10\.\d{4,9}\//i.test(value)) {
    return `https://doi.org/${value}`;
  }
  return value;
}

function ensureEndsWithPeriod(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  if (/[.!?]$/.test(trimmed)) return trimmed;
  return `${trimmed}.`;
}

function normalizeEditionLabel(raw?: string): string {
  const trimmed = (raw ?? '').trim();
  if (!trimmed) return '';
  if (/^(edisi|ed\.|cetakan)/i.test(trimmed)) return trimmed;
  return `Ed. ${trimmed}`;
}

export function buildApa7Citation(input: CitationFormInput): GeneratedCitationResult {
  const warnings: string[] = [];
  const yearClean = input.year.trim() || 't.t.';
  const isReg = input.sourceType === 'peraturan';
  const corporateFlag = Boolean(input.isCorporateAuthor) || isReg;

  let rawAuthors = input.authorsRaw.trim();
  if (!rawAuthors) {
    if (input.sourceType === 'bmp-ut') {
      rawAuthors = 'Tim Penulis Universitas Terbuka';
      warnings.push('Nama penulis BMP belum diisi; sementara memakai nama institusi.');
    } else if (input.sourceType === 'peraturan') {
      rawAuthors = 'Pemerintah Republik Indonesia';
    } else {
      rawAuthors = 'Penulis Anonim';
      warnings.push('Nama penulis belum diisi.');
    }
  }

  const effectiveCorporate =
    corporateFlag || rawAuthors === 'Tim Penulis Universitas Terbuka';

  const { referenceAuthors, parentheticalAuthors, narrativeAuthors } = formatApa7Authors(
    rawAuthors,
    effectiveCorporate
  );

  const locatorClean = (input.locator ?? '').trim();
  const inTextParenthetical = locatorClean
    ? `(${parentheticalAuthors}, ${yearClean}, ${locatorClean})`
    : `(${parentheticalAuthors}, ${yearClean})`;
  const inTextNarrative = locatorClean
    ? `${narrativeAuthors} (${yearClean}, ${locatorClean})`
    : `${narrativeAuthors} (${yearClean})`;

  const segments: CitationSegment[] = [];
  let sourceLabel = 'Sumber';

  if (input.sourceType === 'bmp-ut') {
    sourceLabel = 'BMP / Modul UT';
    const matchedCourse = input.courseCode
      ? UT_BMP_CATALOG.find((c) => c.code === input.courseCode)
      : undefined;
    const resolvedTitle =
      input.title.trim() || matchedCourse?.title || 'Judul Buku Materi Pokok UT';
    if (!input.title.trim() && !matchedCourse) {
      warnings.push('Pilih mata kuliah atau isi judul BMP terlebih dahulu.');
    }

    const detailParts: string[] = [];
    if (input.courseCode) detailParts.push(input.courseCode);
    const edLabel = normalizeEditionLabel(input.edition);
    if (edLabel) detailParts.push(edLabel);
    if (input.moduleNumber?.trim()) {
      const mod = input.moduleNumber.trim();
      detailParts.push(/^modul/i.test(mod) ? mod : `Modul ${mod}`);
    }

    segments.push({ text: `${ensureEndsWithPeriod(referenceAuthors)} (${yearClean}). ` });
    segments.push({ text: resolvedTitle, italic: true });
    if (detailParts.length > 0) {
      segments.push({ text: ` (${detailParts.join('; ')})` });
    }
    segments.push({
      text: `. ${ensureEndsWithPeriod(input.publisher?.trim() || 'Universitas Terbuka')}`,
    });

    const url = cleanDoiOrUrl(input.doiOrUrl);
    if (url) {
      segments.push({ text: ` ${url}` });
    }
  } else if (input.sourceType === 'buku') {
    sourceLabel = 'Buku Umum';
    const resolvedTitle = input.title.trim() || 'Judul Buku Referensi';
    if (!input.title.trim()) warnings.push('Judul buku belum diisi.');

    const edLabel = normalizeEditionLabel(input.edition);
    const publisher = ensureEndsWithPeriod(input.publisher?.trim() || 'Penerbit');

    segments.push({ text: `${ensureEndsWithPeriod(referenceAuthors)} (${yearClean}). ` });
    segments.push({ text: resolvedTitle, italic: true });
    if (edLabel) {
      segments.push({ text: ` (${edLabel})` });
    }
    segments.push({ text: `. ${publisher}` });

    const url = cleanDoiOrUrl(input.doiOrUrl);
    if (url) {
      segments.push({ text: ` ${url}` });
    }
  } else if (input.sourceType === 'jurnal') {
    sourceLabel = 'Artikel Jurnal';
    const articleTitle = ensureEndsWithPeriod(input.title.trim() || 'Judul Artikel Jurnal');
    const journalName = input.journalName?.trim() || 'Nama Jurnal Ilmiah';
    if (!input.title.trim()) warnings.push('Judul artikel jurnal belum diisi.');
    if (!input.journalName?.trim()) warnings.push('Nama jurnal belum diisi.');

    segments.push({ text: `${ensureEndsWithPeriod(referenceAuthors)} (${yearClean}). ${articleTitle} ` });
    segments.push({ text: journalName, italic: true });

    const vol = input.volume?.trim();
    const issue = input.issue?.trim();
    const pages = input.pages?.trim();

    if (vol) {
      segments.push({ text: ', ' });
      segments.push({ text: vol, italic: true });
      if (issue) {
        segments.push({ text: `(${issue})` });
      }
    }
    if (pages) {
      segments.push({ text: `, ${pages}` });
    }
    segments.push({ text: '.' });

    const doiOrUrl = cleanDoiOrUrl(input.doiOrUrl);
    if (doiOrUrl) {
      segments.push({ text: ` ${doiOrUrl}` });
    }
  } else if (input.sourceType === 'peraturan') {
    sourceLabel = 'Peraturan Resmi';
    const regTitle =
      input.title.trim() ||
      input.regulationTypeAndNumber?.trim() ||
      'Undang-Undang / Peraturan Pemerintah';
    const regNo = input.regulationTypeAndNumber?.trim();
    const combinedTitle =
      regNo && !regTitle.toLowerCase().includes(regNo.toLowerCase())
        ? `${regNo} tentang ${regTitle}`
        : regTitle;

    segments.push({ text: `${ensureEndsWithPeriod(referenceAuthors)} (${yearClean}). ` });
    segments.push({ text: combinedTitle, italic: true });
    segments.push({ text: '.' });

    if (input.publisher?.trim()) {
      segments.push({ text: ` ${ensureEndsWithPeriod(input.publisher.trim())}` });
    }
    const url = cleanDoiOrUrl(input.doiOrUrl);
    if (url) {
      segments.push({ text: ` ${url}` });
    }
  } else {
    sourceLabel = 'Sumber Web Resmi';
    const pageTitle = input.title.trim() || 'Judul Halaman Web';
    if (!input.title.trim()) warnings.push('Judul halaman web belum diisi.');
    const datePart = input.accessDate?.trim()
      ? `${yearClean}, ${input.accessDate.trim()}`
      : yearClean;
    const siteName = input.siteName?.trim();
    const url = cleanDoiOrUrl(input.doiOrUrl);
    if (!url) warnings.push('Tautan URL resmi disarankan diisi untuk sumber web.');

    segments.push({ text: `${ensureEndsWithPeriod(referenceAuthors)} (${datePart}). ` });
    segments.push({ text: pageTitle, italic: true });
    segments.push({ text: '.' });
    if (siteName && siteName.toLowerCase() !== referenceAuthors.toLowerCase()) {
      segments.push({ text: ` ${ensureEndsWithPeriod(siteName)}` });
    }
    if (url) {
      segments.push({ text: ` ${url}` });
    }
  }

  const plainTextReference = segments
    .map((seg) => seg.text)
    .join('')
    .replace(/\s+/g, ' ')
    .trim();

  const sortKey = plainTextReference
    .toLowerCase()
    .replace(/^[^a-z0-9]+/i, '');

  const idSeed = `${input.sourceType}:${plainTextReference}`;
  let hash = 0;
  for (let i = 0; i < idSeed.length; i += 1) {
    hash = (hash * 31 + idSeed.charCodeAt(i)) >>> 0;
  }

  return {
    id: `cit-${hash.toString(36)}`,
    sourceType: input.sourceType,
    sourceLabel,
    sortKey,
    plainTextReference,
    segments,
    inTextParenthetical,
    inTextNarrative,
    warnings,
  };
}

export function sortBibliographyAlphabetically(
  entries: readonly SavedCitationEntry[]
): SavedCitationEntry[] {
  return [...entries].sort((a, b) => a.sortKey.localeCompare(b.sortKey, 'id'));
}

// ===== MODE 2: KERANGKA KARIL / PKP / PKM UT =====

export type KarilTemplateId = 'pkp' | 'pkm' | 'karil';

export interface KarilTemplateOption {
  id: KarilTemplateId;
  title: string;
  shortTitle: string;
  courseBadge: string;
  description: string;
  chaptersSummary: string[];
}

export const KARIL_TEMPLATE_OPTIONS: readonly KarilTemplateOption[] = [
  {
    id: 'pkp',
    title: 'Laporan PKP (PTK Siklus I & II)',
    shortTitle: 'Laporan PKP',
    courseBadge: 'Pemantapan Kemampuan Profesional',
    description:
      'Sistematika lengkap Penelitian Tindakan Kelas (BAB I – V, tabel rekap nilai Siklus I & II, serta Daftar Pustaka A–Z).',
    chaptersSummary: ['Sampul & Abstrak', 'BAB I–II Kajian & Sitasi', 'BAB III–IV Siklus I & II', 'BAB V & Daftar Pustaka'],
  },
  {
    id: 'pkm',
    title: 'Laporan PKM (Praktik Mengajar)',
    shortTitle: 'Laporan PKM',
    courseBadge: 'SPGK4408 · Praktik Mengajar',
    description:
      'Laporan Pemantapan Kemampuan Mengajar terbimbing meliputi rancangan RPP/Modul Ajar, temuan praktik, & refleksi.',
    chaptersSummary: ['Sampul & Pengantar', 'BAB I Pendahuluan', 'BAB II Temuan & Refleksi', 'BAB III & Lampiran'],
  },
  {
    id: 'karil',
    title: 'Artikel Karya Ilmiah (Karil UT)',
    shortTitle: 'Artikel Karil',
    courseBadge: 'Format Jurnal IMRAD UT',
    description:
      'Artikel ilmiah siap unggah ke e-Journal UT dengan struktur Judul, Abstrak, Pendahuluan, Metode, Hasil & Pembahasan, Simpulan.',
    chaptersSummary: ['Judul & Abstrak', '1. Pendahuluan', '2. Metode & 3. Hasil', '4. Simpulan & Pustaka'],
  },
];

export interface KarilDraftInput {
  templateId: KarilTemplateId;
  judul: string;
  namaMahasiswa: string;
  nim: string;
  prodi: ProdiId;
  upbjj: string;
  kodeMataKuliah: string;
  namaLokasiPraktik: string;
  kelasAtauUnit: string;
  tahunAkademik: string;
  latarBelakang: string;
  rumusanMasalah: string;
  tujuanPenelitian: string;
  metodeAtauTindakan: string;
  hasilSiklus1: string;
  hasilSiklus2: string;
  simpulanSaran: string;
  daftarPustaka: SavedCitationEntry[];
}

export interface KarilDocSubSection {
  title: string;
  paragraphs: string[];
}

export interface KarilDocSection {
  heading: string;
  paragraphs?: string[];
  subsections?: KarilDocSubSection[];
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
}

export interface GeneratedKarilDocument {
  templateId: KarilTemplateId;
  templateLabel: string;
  titleText: string;
  institutionHeader: string;
  identityRows: Array<{ label: string; value: string }>;
  abstractText: string;
  keywordsText: string;
  sections: KarilDocSection[];
  sortedBibliography: SavedCitationEntry[];
  plainTextForDrillbit: string;
}

function pickValueOrDefault(value: string, fallback: string): string {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

function getProdiFullLabel(prodi: ProdiId): string {
  if (prodi === 'PGSD') return 'S1 Pendidikan Guru Sekolah Dasar (PGSD)';
  if (prodi === 'PAI') return 'S1 Pendidikan Agama Islam (PAI)';
  return 'D-IV Kearsipan';
}

function buildLiteratureReviewParagraphs(
  sortedBib: readonly SavedCitationEntry[],
  judul: string
): string[] {
  if (sortedBib.length === 0) {
    return [
      `Kajian pustaka membahas konsep teoretis yang relevan dengan topik "${judul}" berdasarkan Buku Materi Pokok (BMP) Universitas Terbuka serta referensi ilmiah terkini. Tambahkan sumber pada tab Generator Sitasi APA 7 agar sitasi dalam teks dan daftar pustaka terisi otomatis.`,
    ];
  }

  return sortedBib.map((entry) => {
    if (entry.sourceType === 'bmp-ut') {
      return `Sebagaimana diuraikan oleh ${entry.inTextNarrative}, landasan konseptual dalam Buku Materi Pokok (${entry.inputSnapshot.courseCode || 'BMP UT'}) menegaskan pentingnya perencanaan terstruktur, keterlibatan aktif peserta didik/subjek, serta evaluasi berkelanjutan guna mencapai kompetensi yang ditetapkan.`;
    }
    if (entry.sourceType === 'jurnal') {
      return `Temuan penelitian terdahulu oleh ${entry.inTextNarrative} menunjukkan bahwa inovasi strategi serta pemanfaatan media pendukung yang kontekstual mampu meningkatkan hasil dan kualitas proses secara terukur ${entry.inTextParenthetical}.`;
    }
    if (entry.sourceType === 'peraturan') {
      return `Secara normatif, pelaksanaan kegiatan ini mengacu pada ketentuan resmi ${entry.inTextNarrative} yang menekankan standar mutu layanan dan akuntabilitas pelaksanaan di satuan kerja/pendidikan.`;
    }
    return `Berdasarkan rujukan ${entry.inTextNarrative}, penerapan pendekatan yang sistematis dan berbasis bukti menjadi faktor kunci keberhasilan perbaikan pembelajaran maupun pengelolaan kegiatan ${entry.inTextParenthetical}.`;
  });
}

export function buildKarilDocument(input: KarilDraftInput): GeneratedKarilDocument {
  const sortedBibliography = sortBibliographyAlphabetically(input.daftarPustaka);
  const templateMeta =
    KARIL_TEMPLATE_OPTIONS.find((item) => item.id === input.templateId) ??
    KARIL_TEMPLATE_OPTIONS[0];

  const defaultTitle =
    input.templateId === 'pkp'
      ? 'Peningkatan Hasil Belajar Siswa melalui Penerapan Model Problem Based Learning (PBL) Berbantuan Media Kontekstual'
      : input.templateId === 'pkm'
        ? 'Laporan Pemantapan Kemampuan Mengajar (PKM) pada Pembelajaran Aktif di Sekolah Dasar'
        : 'Analisis Penerapan Strategi Pembelajaran Inovatif untuk Meningkatkan Partisipasi dan Hasil Belajar Peserta Didik';

  const titleText = pickValueOrDefault(input.judul, defaultTitle);
  const studentName = pickValueOrDefault(input.namaMahasiswa, 'Nama Mahasiswa UT');
  const nim = pickValueOrDefault(input.nim, 'NIM Mahasiswa');
  const upbjj = pickValueOrDefault(input.upbjj, 'UPBJJ-UT Daerah');
  const location = pickValueOrDefault(input.namaLokasiPraktik, 'Lokasi Praktik / Sekolah');
  const classOrUnit = pickValueOrDefault(input.kelasAtauUnit, 'Kelas / Unit Praktik');
  const year = pickValueOrDefault(input.tahunAkademik, '2025/2026');
  const courseCode = pickValueOrDefault(
    input.kodeMataKuliah,
    input.templateId === 'pkp'
      ? 'PDGK4501 (PKP)'
      : input.templateId === 'pkm'
        ? 'SPGK4408 (PKM)'
        : 'IDIK4012 / Karil UT'
  );

  const prodiFull = getProdiFullLabel(input.prodi);
  const defaultLatar = `Pembelajaran dan pelaksanaan praktik di ${location} (${classOrUnit}) masih menghadapi tantangan rendahnya keterlibatan aktif serta belum optimalnya pencapaian ketuntasan hasil belajar. Kondisi awal menunjukkan perlunya perbaikan strategi dan media yang lebih kontekstual agar tujuan pembelajaran tercapai secara efektif.`;
  const defaultRumusan = `Bagaimana penerapan tindakan/strategi pembelajaran pada topik "${titleText}" dapat meningkatkan proses dan hasil capaian di ${location}?`;
  const defaultTujuan = `Mendeskripsikan langkah penerapan strategi pembelajaran sekaligus menganalisis peningkatan keaktifan dan ketuntasan hasil belajar di ${location} pada tahun akademik ${year}.`;
  const defaultMetode =
    input.templateId === 'pkp'
      ? `Penelitian Tindakan Kelas (PTK) dilaksanakan dalam dua siklus (Siklus I dan Siklus II) yang masing-masing terdiri atas tahap perencanaan, pelaksanaan tindakan, pengamatan (observasi), dan refleksi terhadap subjek di ${classOrUnit}, ${location}.`
      : input.templateId === 'pkm'
        ? `Kegiatan praktik mengajar dilaksanakan secara terbimbing bersama Supervisor/Tutor melalui penyusunan RPP/Modul Ajar, simulasi dan praktik kelas nyata, lembar observasi kinerja guru, serta penyusunan jurnal refleksi tiap pertemuan.`
        : `Penelitian ini menggunakan metode deskriptif analitis / tindakan berbasis data lapangan di ${location} dengan instrumen observasi aktivitas, dokumentasi perangkat, serta tes evaluasi untuk mengukur capaian sebelum dan sesudah penerapan strategi.`;
  const defaultSiklus1 =
    'Pada tahap awal (Siklus I / Praktik Awal), peserta didik mulai menunjukkan antusiasme terhadap media dan instruksi baru, namun pengelolaan waktu kelompok dan keberanian bertanya masih perlu dioptimalkan agar rata-rata capaian melampaui batas ketuntasan minimal.';
  const defaultSiklus2 =
    'Setelah dilakukan refleksi dan penyempurnaan bimbingan pada Siklus II / Praktik Lanjutan, partisipasi aktif meningkat signifikan, alur diskusi menjadi lebih terstruktur, dan persentase ketuntasan belajar melampaui target indikator keberhasilan.';
  const defaultSimpulan =
    'Penerapan langkah perbaikan secara bertahap dan terstruktur terbukti meningkatkan kualitas interaksi proses sekaligus ketuntasan hasil belajar peserta didik secara konsisten.';

  const latar = pickValueOrDefault(input.latarBelakang, defaultLatar);
  const rumusan = pickValueOrDefault(input.rumusanMasalah, defaultRumusan);
  const tujuan = pickValueOrDefault(input.tujuanPenelitian, defaultTujuan);
  const metode = pickValueOrDefault(input.metodeAtauTindakan, defaultMetode);
  const s1 = pickValueOrDefault(input.hasilSiklus1, defaultSiklus1);
  const s2 = pickValueOrDefault(input.hasilSiklus2, defaultSiklus2);
  const simpulan = pickValueOrDefault(input.simpulanSaran, defaultSimpulan);

  const identityRows = [
    { label: 'Nama Mahasiswa', value: studentName },
    { label: 'NIM', value: nim },
    { label: 'Program Studi', value: prodiFull },
    { label: 'UPBJJ-UT', value: upbjj },
    { label: 'Kode / Mata Kuliah', value: courseCode },
    { label: 'Lokasi / Instansi Praktik', value: `${location} (${classOrUnit})` },
    { label: 'Tahun Akademik', value: year },
  ];

  const litParagraphs = buildLiteratureReviewParagraphs(sortedBibliography, titleText);

  let sections: KarilDocSection[] = [];
  let abstractText = '';
  let keywordsText = '';

  if (input.templateId === 'pkp') {
    abstractText = `Penelitian perbaikan pembelajaran ini dilatarbelakangi oleh perlunya peningkatan kualitas proses dan ketuntasan belajar pada ${classOrUnit} di ${location}. ${tujuan} ${metode} Hasil perbaikan menunjukkan perkembangan positif dari Siklus I menuju Siklus II baik dari sisi keaktifan maupun capaian evaluasi. ${simpulan}`;
    keywordsText = `Kata kunci: Perbaikan Pembelajaran, PKP, Penelitian Tindakan Kelas, ${classOrUnit}, Universitas Terbuka.`;
    sections = [
      {
        heading: 'BAB I. PENDAHULUAN',
        subsections: [
          {
            title: 'A. Latar Belakang Masalah',
            paragraphs: [
              latar,
              'Sebagai bagian dari Pemantapan Kemampuan Profesional (PKP), guru/mahasiswa melaksanakan refleksi sistematis atas praktik pembelajaran di kelas agar kendala belajar dapat diatasi melalui tindakan terukur berbasis siklus.',
            ],
          },
          {
            title: 'B. Rumusan Masalah',
            paragraphs: [rumusan],
          },
          {
            title: 'C. Tujuan Penelitian Perbaikan Pembelajaran',
            paragraphs: [tujuan],
          },
          {
            title: 'D. Manfaat Penelitian',
            paragraphs: [
              '1. Bagi Siswa: Meningkatkan keterlibatan aktif, pemahaman konsep, dan hasil belajar secara bermakna.',
              '2. Bagi Guru/Mahasiswa: Mengembangkan keterampilan merancang, melaksanakan, dan merefleksikan perbaikan pembelajaran profesional.',
              `3. Bagi Sekolah (${location}): Menjadi referensi praktik baik peningkatan mutu pembelajaran di kelas.`,
            ],
          },
        ],
      },
      {
        heading: 'BAB II. KAJIAN PUSTAKA',
        paragraphs: litParagraphs,
      },
      {
        heading: 'BAB III. PELAKSANAAN PENELITIAN PERBAIKAN PEMBELAJARAN',
        subsections: [
          {
            title: 'A. Subjek, Tempat, dan Waktu Pelaksanaan',
            paragraphs: [
              `Penelitian perbaikan pembelajaran dilaksanakan pada ${classOrUnit} bertempat di ${location} pada tahun akademik ${year}.`,
            ],
          },
          {
            title: 'B. Desain Prosedur Perbaikan Pembelajaran',
            paragraphs: [metode],
          },
          {
            title: 'C. Teknik Pengumpulan dan Analisis Data',
            paragraphs: [
              'Data dikumpulkan melalui lembar observasi aktivitas guru dan peserta didik, tes hasil belajar di akhir setiap siklus, serta catatan refleksi supervisor. Analisis dilakukan secara deskriptif komparatif dengan membandingkan capaian Pra-Siklus, Siklus I, dan Siklus II.',
            ],
          },
        ],
      },
      {
        heading: 'BAB IV. HASIL DAN PEMBAHASAN',
        subsections: [
          {
            title: 'A. Deskripsi Hasil Siklus I',
            paragraphs: [s1],
          },
          {
            title: 'B. Deskripsi Hasil Siklus II',
            paragraphs: [s2],
          },
          {
            title: 'C. Pembahasan Antar-Siklus',
            paragraphs: [
              sortedBibliography.length > 0
                ? `Peningkatan dari Siklus I ke Siklus II selaras dengan konsep dalam ${sortedBibliography[0].inTextNarrative} yang menekankan keselarasan antara rancangan tindakan, umpan balik formatif, dan aktivitas belajar siswa.`
                : 'Peningkatan bertahap antar-siklus menunjukkan bahwa revisi rancangan kegiatan dan pendampingan terarah mampu mengatasi hambatan belajar yang ditemukan pada pertemuan awal.',
            ],
          },
        ],
        table: {
          caption: 'Tabel 4.1 Contoh Format Rekapitulasi Peningkatan Antar-Siklus',
          headers: ['Tahap Evaluasi', 'Aspek Aktivitas (%)', 'Ketuntasan Klasikal (%)', 'Catatan Refleksi'],
          rows: [
            ['Pra-Siklus (Awal)', '[Isi % Awal]', '[Isi % Awal]', 'Perlu tindakan perbaikan media/metode'],
            ['Siklus I', '[Isi % Siklus I]', '[Isi % Siklus I]', 'Sebagian indikator mulai meningkat'],
            ['Siklus II', '[Isi % Siklus II]', '[Isi % Siklus II]', 'Target ketuntasan klasikal tercapai'],
          ],
        },
      },
      {
        heading: 'BAB V. SIMPULAN DAN SARAN TINDAK LANJUT',
        subsections: [
          {
            title: 'A. Simpulan',
            paragraphs: [simpulan],
          },
          {
            title: 'B. Saran Tindak Lanjut',
            paragraphs: [
              '1. Guru disarankan melanjutkan penggunaan strategi dan media kontekstual pada materi sejenis serta mendokumentasikan refleksi pembelajaran secara berkala.',
              '2. Sekolah dapat memfasilitasi forum berbagi praktik baik antarpendidik berdasarkan hasil laporan PKP ini.',
            ],
          },
        ],
      },
    ];
  } else if (input.templateId === 'pkm') {
    abstractText = `Laporan Pemantapan Kemampuan Mengajar (PKM) ini disusun sebagai dokumentasi praktik mengajar terbimbing di ${location} (${classOrUnit}) pada tahun akademik ${year}. Rangkaian kegiatan mencakup perancangan RPP/Modul Ajar, pelaksanaan praktik di kelas nyata di bawah pengamatan Supervisor, serta penyusunan jurnal refleksi perbaikan pada setiap siklus pertemuan.`;
    keywordsText = `Kata kunci: PKM, Praktik Mengajar, RPP/Modul Ajar, Refleksi Pembelajaran, ${prodiFull}.`;
    sections = [
      {
        heading: 'BAB I. PENDAHULUAN',
        subsections: [
          {
            title: 'A. Latar Belakang Pelaksanaan PKM',
            paragraphs: [
              latar,
              `Melalui mata kuliah ${courseCode}, mahasiswa berlatih menerjemahkan teori pedagogik ke dalam praktik pembelajaran nyata di ${location} secara terukur dan reflektif.`,
            ],
          },
          {
            title: 'B. Fokus Masalah Pembelajaran',
            paragraphs: [rumusan],
          },
          {
            title: 'C. Tujuan dan Manfaat PKM',
            paragraphs: [
              tujuan,
              'Manfaat utama laporan ini adalah melatih kesiapan mahasiswa dalam menyusun perangkat ajar yang operasional, mengelola interaksi kelas secara kondusif, dan melakukan refleksi perbaikan berkelanjutan.',
            ],
          },
        ],
      },
      {
        heading: 'BAB II. TEMUAN DALAM PEMBELAJARAN DAN REFLEKSI',
        subsections: [
          {
            title: 'A. Landasan Konseptual Praktik Mengajar',
            paragraphs: litParagraphs,
          },
          {
            title: 'B. Persiapan dan Pelaksanaan Praktik Mengajar',
            paragraphs: [metode, s1],
          },
          {
            title: 'C. Refleksi Perbaikan Berdasarkan Masukan Supervisor',
            paragraphs: [s2],
          },
        ],
        table: {
          caption: 'Tabel 2.1 Log Ringkas Praktik Mengajar dan Refleksi PKM',
          headers: ['Pertemuan', 'Fokus Materi / Modul', 'Kelebihan Praktik', 'Rencana Perbaikan'],
          rows: [
            ['Praktik 1', '[Isi Topik Pertemuan 1]', 'Apersepsi menarik perhatian siswa', 'Penguatan pengelolaan waktu diskusi'],
            ['Praktik 2', '[Isi Topik Pertemuan 2]', 'Media visual & LKPD berjalan efektif', 'Perbanyak umpan balik individual'],
          ],
        },
      },
      {
        heading: 'BAB III. KESIMPULAN DAN SARAN',
        subsections: [
          {
            title: 'A. Kesimpulan',
            paragraphs: [simpulan],
          },
          {
            title: 'B. Saran',
            paragraphs: [
              'Mahasiswa hendaknya terus memperkaya variasi media pembelajaran konkret/digital dan menjaga konsistensi catatan refleksi setelah mengajar.',
            ],
          },
        ],
      },
    ];
  } else {
    abstractText = `${latar} ${tujuan} ${metode} Hasil kajian menunjukkan bahwa perbaikan desain aktivitas serta dukungan instrumen evaluasi yang tepat berdampak positif terhadap capaian belajar dan partisipasi peserta didik. ${simpulan}`;
    keywordsText = `Kata kunci: Karya Ilmiah UT, Inovasi Pembelajaran, ${classOrUnit}, ${input.prodi}.`;
    sections = [
      {
        heading: '1. PENDAHULUAN',
        paragraphs: [
          latar,
          `Berdasarkan fokus kajian (${rumusan}), artikel ini bertujuan untuk ${tujuan.charAt(0).toLowerCase()}${tujuan.slice(1)}`,
          ...litParagraphs.slice(0, 2),
        ],
      },
      {
        heading: '2. METODE',
        paragraphs: [
          metode,
          `Subjek dan lokasi kajian bertempat di ${location} (${classOrUnit}) pada tahun akademik ${year}. Pengumpulan data memadukan observasi terstruktur, dokumentasi hasil kerja, dan evaluasi capaian yang dianalisis secara deskriptif kualitatif dan kuantitatif sederhana.`,
        ],
      },
      {
        heading: '3. HASIL DAN PEMBAHASAN',
        paragraphs: [
          s1,
          s2,
          ...(litParagraphs.length > 2 ? litParagraphs.slice(2) : []),
        ],
        table: {
          caption: 'Tabel 1. Ringkasan Capaian Sebelum dan Sesudah Tindakan',
          headers: ['Indikator Kajian', 'Kondisi Awal', 'Setelah Penerapan', 'Keterangan'],
          rows: [
            ['Partisipasi Aktif', '[Isi Skor Awal]', '[Isi Skor Akhir]', 'Meningkat signifikan'],
            ['Ketuntasan Hasil', '[Isi % Awal]', '[Isi % Akhir]', 'Memenuhi kriteria capaian'],
          ],
        },
      },
      {
        heading: '4. SIMPULAN DAN SARAN',
        paragraphs: [
          simpulan,
          'Rekomendasi praktis bagi penelitian maupun praktik pembelajaran selanjutnya adalah menguji kesinambungan strategi pada topik lintas tema dengan jumlah partisipan yang lebih luas.',
        ],
      },
    ];
  }

  const plainLines: string[] = [
    titleText,
    `${studentName} (${nim}) · ${prodiFull} · ${upbjj}`,
    '',
    'ABSTRAK',
    abstractText,
    keywordsText,
    '',
  ];

  for (const sec of sections) {
    plainLines.push(sec.heading);
    if (sec.paragraphs) {
      for (const p of sec.paragraphs) plainLines.push(p);
    }
    if (sec.subsections) {
      for (const sub of sec.subsections) {
        plainLines.push(sub.title);
        for (const p of sub.paragraphs) plainLines.push(p);
      }
    }
    plainLines.push('');
  }

  plainLines.push('DAFTAR PUSTAKA');
  if (sortedBibliography.length === 0) {
    plainLines.push('(Belum ada referensi yang ditambahkan ke Daftar Pustaka.)');
  } else {
    for (const cit of sortedBibliography) {
      plainLines.push(cit.plainTextReference);
    }
  }

  return {
    templateId: input.templateId,
    templateLabel: templateMeta.title,
    titleText,
    institutionHeader: `PROGRAM STUDI ${prodiFull.toUpperCase()} · UNIVERSITAS TERBUKA`,
    identityRows,
    abstractText,
    keywordsText,
    sections,
    sortedBibliography,
    plainTextForDrillbit: plainLines.join('\n'),
  };
}
