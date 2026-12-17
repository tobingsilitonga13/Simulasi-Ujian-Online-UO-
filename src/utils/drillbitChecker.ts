export const MR_T_WHATSAPP_NUMBER_E164 = '6285832824032';
export const MR_T_WHATSAPP_DISPLAY = '0858-3282-4032';

export type DrillbitZone = 'safe' | 'warning' | 'danger';
export type SentenceMatchStatus = 'exact' | 'partial' | 'quoted' | 'original';

export interface AnalyzedSentence {
  index: number;
  text: string;
  wordCount: number;
  status: SentenceMatchStatus;
  matchPercent: number;
  matchedPhrases: string[];
  riskReason?: string;
  aiSignalPercent: number;
  aiReason?: string;
}

export interface CitationAuditResult {
  inTextCitations: string[];
  hasBibliographySection: boolean;
  bibliographyCount: number;
  missingFromBibliography: string[];
  longDirectQuotesCount: number;
}

export interface IntegrityAuditResult {
  isClean: boolean;
  zeroWidthCount: number;
  homoglyphCount: number;
  suspiciousSpacingCount: number;
  summary: string;
}

export interface AiScoreAnalysis {
  aiScorePercent: number;
  aiZone: DrillbitZone;
  aiZoneLabel: string;
  aiZoneSummary: string;
  burstinessPercent: number;
  lexicalDiversityPercent: number;
  templateHitsCount: number;
  aiFlaggedSentencesCount: number;
  aiIsReliableSample: boolean;
  aiIndicators: string[];
}

export interface DrillbitAnalysisResult {
  similarityPercent: number;
  zone: DrillbitZone;
  zoneLabel: string;
  zoneSummary: string;
  totalWords: number;
  matchedWords: number;
  excludedWords: number;
  hasReferenceSource: boolean;
  sentences: AnalyzedSentence[];
  citationAudit: CitationAuditResult;
  aiScore: AiScoreAnalysis;
  integrityAudit: IntegrityAuditResult;
}

export interface ParaphraseComparison {
  similarityToOriginalPercent: number;
  uniquenessPercent: number;
  originalWordCount: number;
  rewrittenWordCount: number;
  verdict: 'significant' | 'moderate' | 'minimal';
  verdictLabel: string;
}

export const WHATSAPP_PARAPHRASE_TEMPLATE =
  'Halo min bisa bantu saya menurunkan skor Drillbit saya?';

export const SAMPLE_DRILLBIT_DRAFT = `Pendidikan jarak jauh menuntut kemandirian belajar mahasiswa dalam mengelola waktu dan memahami materi modul secara terstruktur. Menurut Sugiyono (2019), metode penelitian pendidikan dapat diartikan sebagai "cara ilmiah untuk mendapatkan data yang valid dengan tujuan dapat ditemukan, dikembangkan, dan dibuktikan suatu pengetahuan tertentu".

Di lingkungan sekolah dasar, guru berperan penting dalam merancang strategi pembelajaran aktif agar peserta didik mampu berpikir kritis. Namun sering kali ditemukan kendala kurangnya media visual interaktif yang membantu siswa mengaitkan konsep abstrak dengan pengalaman sehari-hari (Arikunto, 2020).

Dalam era digital saat ini, tidak dapat dipungkiri bahwa penerapan media pembelajaran kontekstual memainkan peran penting dan memberikan dampak positif yang signifikan dalam berbagai aspek pembelajaran. Secara keseluruhan, hal ini menunjukkan bahwa inovasi digital mampu meningkatkan efektivitas dan efisiensi belajar siswa secara komprehensif.

Daftar Pustaka
Sugiyono. (2019). Metode Penelitian Kuantitatif, Kualitatif, dan R&D. Bandung: Alfabeta.`;

export const SAMPLE_DRILLBIT_REFERENCE = `Metode penelitian pendidikan dapat diartikan sebagai cara ilmiah untuk mendapatkan data yang valid dengan tujuan dapat ditemukan, dikembangkan, dan dibuktikan suatu pengetahuan tertentu. Guru berperan penting dalam merancang strategi pembelajaran aktif agar peserta didik mampu berpikir kritis di lingkungan sekolah dasar. Penerapan media pembelajaran kontekstual mampu meningkatkan efektivitas dan efisiensi belajar siswa.`;

// Tier 1: Strong generative-AI cliché phrases
const AI_STRONG_TEMPLATE_PHRASES: readonly { pattern: RegExp; label: string; weight: number }[] = [
  { pattern: /\bdalam era digital(?:\s+saat ini)?\b/i, label: 'dalam era digital', weight: 18 },
  { pattern: /\bdi era globalisasi\b/i, label: 'di era globalisasi', weight: 18 },
  { pattern: /\btidak dapat dipungkiri\b/i, label: 'tidak dapat dipungkiri', weight: 18 },
  { pattern: /\bmemainkan peran(?:an)?\s+(?:yang\s+)?(?:sangat\s+)?(?:penting|krusial|vital)\b/i, label: 'memainkan peran penting/krusial', weight: 18 },
  { pattern: /\bmemberikan dampak positif yang signifikan\b/i, label: 'memberikan dampak positif yang signifikan', weight: 20 },
  { pattern: /\bhal ini menunjukkan bahwa\b/i, label: 'hal ini menunjukkan bahwa', weight: 14 },
  { pattern: /\bdalam berbagai aspek(?:\s+kehidupan)?\b/i, label: 'dalam berbagai aspek', weight: 14 },
  { pattern: /\bmeningkatkan efektivitas dan efisiensi\b/i, label: 'meningkatkan efektivitas dan efisiensi', weight: 16 },
  { pattern: /\bsecara keseluruhan\b/i, label: 'secara keseluruhan', weight: 12 },
  { pattern: /\bsecara komprehensif\b/i, label: 'secara komprehensif', weight: 16 },
  { pattern: /\bsecara holistik\b/i, label: 'secara holistik', weight: 16 },
  { pattern: /\bseiring berjalannya waktu\b/i, label: 'seiring berjalannya waktu', weight: 15 },
  { pattern: /\bole[h]?\s+karena itu,\s*dapat disimpulkan\b/i, label: 'oleh karena itu dapat disimpulkan', weight: 18 },
  { pattern: /\bperlu diperhatikan bahwa\b/i, label: 'perlu diperhatikan bahwa', weight: 14 },
  { pattern: /\bsejalan dengan hal tersebut\b/i, label: 'sejalan dengan hal tersebut', weight: 12 },
  { pattern: /\btidak hanya itu\b/i, label: 'tidak hanya itu', weight: 12 },
  { pattern: /\blebih jauh lagi\b/i, label: 'lebih jauh lagi', weight: 12 },
  { pattern: /\bpenting untuk dicatat\b/i, label: 'penting untuk dicatat', weight: 16 },
  { pattern: /\bmemiliki potensi besar\b/i, label: 'memiliki potensi besar', weight: 14 },
  { pattern: /\bit is important to note\b/i, label: 'it is important to note', weight: 16 },
  { pattern: /\bplays a crucial role\b/i, label: 'plays a crucial role', weight: 18 },
  { pattern: /\bdelve into\b/i, label: 'delve into', weight: 20 },
];

// Tier 2: Common formal/predictable academic phrases often weighted mildly by AI detectors
const AI_MODERATE_ACADEMIC_PHRASES: readonly { pattern: RegExp; weight: number }[] = [
  { pattern: /\bmerupakan salah satu\b/i, weight: 8 },
  { pattern: /\bdalam rangka\b/i, weight: 7 },
  { pattern: /\bsebagai upaya untuk\b/i, weight: 8 },
  { pattern: /\bdalam upaya\b/i, weight: 7 },
  { pattern: /\bberdasarkan hal tersebut\b/i, weight: 8 },
  { pattern: /\bhal tersebut\s+(?:menunjukkan|membuktikan|menggambarkan)\b/i, weight: 9 },
  { pattern: /\bhal ini\s+(?:dikarenakan|disebabkan oleh)\b/i, weight: 8 },
  { pattern: /\bdapat disimpulkan bahwa\b/i, weight: 9 },
  { pattern: /\bdapat dilihat bahwa\b/i, weight: 8 },
  { pattern: /\bsecara umum\b/i, weight: 6 },
  { pattern: /\bpada umumnya\b/i, weight: 6 },
  { pattern: /\bpada hakikatnya\b/i, weight: 7 },
  { pattern: /\bberkaitan dengan hal tersebut\b/i, weight: 8 },
  { pattern: /\bmemiliki peranan\s+(?:yang\s+)?penting\b/i, weight: 9 },
  { pattern: /\bmampu memberikan kontribusi\b/i, weight: 9 },
  { pattern: /\bdiharapkan dapat\b/i, weight: 6 },
  { pattern: /\bsehingga dapat\b/i, weight: 6 },
  { pattern: /\bberbagai faktor\b/i, weight: 6 },
  { pattern: /\bselain hal tersebut\b/i, weight: 8 },
];

const AI_FORMULAIC_OPENERS =
  /^(?:oleh karena itu|dengan demikian|selain itu|di sisi lain|secara keseluruhan|hal ini|pada dasarnya|lebih lanjut|sejalan dengan hal tersebut|namun demikian|sementara itu|furthermore|moreover|in conclusion|additionally)\b/i;

function tokenizeNormalizedWords(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\u00c0-\u024f\s]/gi, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 0);
}

export function auditTextIntegrity(rawText: string): IntegrityAuditResult {
  const zeroWidthMatches = rawText.match(/[\u200B-\u200F\u202A-\u202E\u2060\uFEFF]/g);
  const zeroWidthCount = zeroWidthMatches ? zeroWidthMatches.length : 0;

  // Cyrillic/Greek letters commonly used as Latin homoglyph spoofing inside words
  const homoglyphMatches = rawText.match(/[\u0400-\u04FF\u0370-\u03FF]/g);
  const homoglyphCount = homoglyphMatches ? homoglyphMatches.length : 0;

  // Abnormal repeated punctuation / micro-spacer camouflage (e.g., `, , ,` or `a.b.c.d.e`)
  const spacingMatches = rawText.match(/(?:[.,;]\s*){3,}|(?:[a-zA-Z]\u00A0[a-zA-Z]){2,}/g);
  const suspiciousSpacingCount = spacingMatches ? spacingMatches.length : 0;

  const isClean = zeroWidthCount === 0 && homoglyphCount === 0 && suspiciousSpacingCount === 0;
  let summary =
    'Bersih — tidak ditemukan karakter tersembunyi (zero-width), homoglyph, atau pola manipulasi spasi.';
  if (!isClean) {
    const parts: string[] = [];
    if (zeroWidthCount > 0) parts.push(`${zeroWidthCount} karakter tak terlihat`);
    if (homoglyphCount > 0) parts.push(`${homoglyphCount} karakter homoglyph`);
    if (suspiciousSpacingCount > 0) parts.push(`${suspiciousSpacingCount} pola spasi/tanda baca janggal`);
    summary = `Perlu diperiksa: terdeteksi ${parts.join(', ')} yang berisiko terbaca sebagai anomali integritas dokumen.`;
  }

  return {
    isClean,
    zeroWidthCount,
    homoglyphCount,
    suspiciousSpacingCount,
    summary,
  };
}

export function splitDraftIntoBodyAndBibliography(rawText: string): {
  bodyText: string;
  bibliographyText: string;
  hasBibliographySection: boolean;
} {
  const normalized = rawText.replace(/\r\n/g, '\n');
  const bibHeadingRegex =
    /(?:^|\n)\s*(?:daftar\s+pustaka|daftar\s+referensi|referensi|daftar\s+rujukan|sumber\s+rujukan|sumber\s+pustaka|pustaka\s+acuan|daftar\s+bacaan|bibliografi)\s*:?\s*(?:\n|$)/i;
  const match = bibHeadingRegex.exec(normalized);
  if (!match || match.index === undefined) {
    return {
      bodyText: normalized.trim(),
      bibliographyText: '',
      hasBibliographySection: false,
    };
  }
  const splitPos = match.index;
  return {
    bodyText: normalized.slice(0, splitPos).trim(),
    bibliographyText: normalized.slice(splitPos + match[0].length).trim(),
    hasBibliographySection: true,
  };
}

export function splitIntoSentences(text: string): string[] {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (!clean) return [];
  const rawParts = clean.split(/(?<=[.!?])\s+(?=[A-Z0-9"“(\[])/g);
  return rawParts
    .map((s) => s.trim())
    .filter((s) => s.length >= 6);
}

function buildShingles(words: readonly string[], n: number): Set<string> {
  const set = new Set<string>();
  if (words.length < n) return set;
  for (let i = 0; i <= words.length - n; i++) {
    set.add(words.slice(i, i + n).join(' '));
  }
  return set;
}

export function auditAcademicCitations(
  bodyText: string,
  bibliographyText: string,
  hasBibliographySection: boolean
): CitationAuditResult {
  const citationMatches = new Set<string>();
  const missingSet = new Set<string>();

  const parenRegex =
    /\(([A-Z][A-Za-zÀ-ÿ'`-]+(?:\s+(?:dkk\.|et\s+al\.|&|dan)\s*[A-Za-zÀ-ÿ'`.-]*)?)\s*,\s*((?:19|20)\d{2}[a-z]?)(?:\s*:\s*[\d\-–]+)?\)/g;
  const narrativeRegex =
    /\b([A-Z][A-Za-zÀ-ÿ'`-]+(?:\s+(?:&|dan)\s+[A-Z][A-Za-zÀ-ÿ'`-]+)?)\s*\(((?:19|20)\d{2}[a-z]?)\)/g;

  const bibLower = bibliographyText.toLowerCase();

  const inspectCitation = (authorRaw: string, year: string) => {
    const cleanAuthor = authorRaw.replace(/\s+/g, ' ').trim();
    const label = `${cleanAuthor} (${year})`;
    citationMatches.add(label);

    const primarySurname = cleanAuthor.split(/[\s,]+/)[0].toLowerCase();
    if (
      primarySurname.length >= 3 &&
      (!hasBibliographySection ||
        !bibLower.includes(primarySurname) ||
        !bibLower.includes(year.slice(0, 4)))
    ) {
      missingSet.add(label);
    }
  };

  let m: RegExpExecArray | null;
  while ((m = parenRegex.exec(bodyText)) !== null) {
    inspectCitation(m[1], m[2]);
  }
  while ((m = narrativeRegex.exec(bodyText)) !== null) {
    inspectCitation(m[1], m[2]);
  }

  const quoteRegex = /["“]([^"”]{40,})["”]/g;
  let longDirectQuotesCount = 0;
  let qMatch: RegExpExecArray | null;
  while ((qMatch = quoteRegex.exec(bodyText)) !== null) {
    if (tokenizeNormalizedWords(qMatch[1]).length > 35) {
      longDirectQuotesCount += 1;
    }
  }

  const bibLines = bibliographyText
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.length >= 12);

  return {
    inTextCitations: Array.from(citationMatches),
    hasBibliographySection,
    bibliographyCount: bibLines.length,
    missingFromBibliography: Array.from(missingSet),
    longDirectQuotesCount,
  };
}

export function classifyDrillbitZone(similarityPercent: number): {
  zone: DrillbitZone;
  zoneLabel: string;
  zoneSummary: string;
} {
  if (similarityPercent <= 20) {
    return {
      zone: 'safe',
      zoneLabel: 'Zona Hijau (Aman <= 20%)',
      zoneSummary:
        'Kemiripan terhadap pembanding tergolong rendah dan aman di bawah standar umum Karil/PKP UT (<= 30%).',
    };
  }
  if (similarityPercent <= 30) {
    return {
      zone: 'warning',
      zoneLabel: 'Zona Waspada (21% - 30%)',
      zoneSummary:
        'Mendekati ambang batas 30% UT. Sebaiknya parafrase ulang kalimat yang tersorot agar lebih aman saat dicek di portal resmi.',
    };
  }
  return {
    zone: 'danger',
    zoneLabel: 'Zona Bahaya (> 30%)',
    zoneSummary:
      'Kemiripan melebihi batas aman 30% UT. Parafrase bagian yang tersorot atau konsultasikan perbaikan naskah sebelum unggah resmi.',
  };
}

export function classifyDrillbitAiZone(aiScorePercent: number): {
  aiZone: DrillbitZone;
  aiZoneLabel: string;
  aiZoneSummary: string;
} {
  if (aiScorePercent <= 20) {
    return {
      aiZone: 'safe',
      aiZoneLabel: 'Alami / Aman (<= 20%)',
      aiZoneSummary:
        'Gaya bahasa didominasi variasi kalimat alami manusia dengan sedikit pola formal yang wajar dalam karya ilmiah.',
    };
  }
  if (aiScorePercent <= 35) {
    return {
      aiZone: 'warning',
      aiZoneLabel: 'Perlu Humanisasi (21% - 35%)',
      aiZoneSummary:
        'Sebagian kalimat memakai pola transisi atau diksi generatif yang sering ditandai oleh detektor AI. Ubah alur kalimat dan tambah detail spesifik.',
    };
  }
  return {
    aiZone: 'danger',
    aiZoneLabel: 'Indikasi Pola AI Tinggi (> 35%)',
    aiZoneSummary:
      'Banyak frasa klise/transisi templat AI dan struktur kalimat yang seragam. Lakukan parafrase menyeluruh atau konsultasikan humanisasi naskah.',
  };
}

export function evaluateSentenceAiSignal(sentence: string): {
  aiSignalPercent: number;
  matchedLabels: string[];
  hasFormulaicOpener: boolean;
  starterWord: string;
  aiReason?: string;
} {
  const words = tokenizeNormalizedWords(sentence);
  let rawScore = 0;
  const matchedLabels: string[] = [];

  for (const item of AI_STRONG_TEMPLATE_PHRASES) {
    if (item.pattern.test(sentence)) {
      rawScore += item.weight * 2;
      matchedLabels.push(item.label);
    }
  }

  let moderateHits = 0;
  for (const item of AI_MODERATE_ACADEMIC_PHRASES) {
    if (item.pattern.test(sentence)) {
      rawScore += item.weight;
      moderateHits += 1;
    }
  }

  const hasFormulaicOpener = AI_FORMULAIC_OPENERS.test(sentence.trim());
  if (hasFormulaicOpener) {
    rawScore += 14;
  }

  // Symmetrical listing clichés
  if (/\bbaik\s+(?:secara|dari)\s+[^,;.]{3,28}\s+maupun\b/i.test(sentence)) {
    rawScore += 12;
  }
  if (/\bmulai dari\s+[^,;.]{3,32}\s+hingga\b/i.test(sentence)) {
    rawScore += 8;
  }

  // Predictable multi-clause formal nominalization without empirical anchors
  if (words.length >= 16 && words.length <= 24 && matchedLabels.length === 0 && moderateHits === 0) {
    rawScore += 4;
  }

  // Concrete empirical markers (numbers, years, sample sizes) gently reduce AI likelihood
  const hasConcreteNumericEvidence = /\b\d+(?:[.,]\d+)?\s*(?:%|persen|siswa|responden|peserta|jam|hari|minggu|siklus|cm|sentimeter|meter|skor)\b/i.test(
    sentence
  );
  if (hasConcreteNumericEvidence && matchedLabels.length === 0) {
    rawScore = Math.max(0, rawScore - 10);
  }

  if (words.length < 7 && matchedLabels.length === 0) {
    rawScore = Math.min(rawScore, 12);
  }

  const aiSignalPercent = Math.min(100, Math.round(rawScore));
  let aiReason: string | undefined;
  if (matchedLabels.length > 0) {
    aiReason = `Terdeteksi frasa templat AI (${matchedLabels.slice(0, 2).join(', ')}); ganti dengan kalimat empiris yang lebih lugas.`;
  } else if ((hasFormulaicOpener && aiSignalPercent >= 20) || moderateHits >= 2) {
    aiReason =
      'Pola transisi/frasa akademis cukup mudah ditebak oleh detektor AI; variasi bukaan atau struktur kalimat.';
  }

  return {
    aiSignalPercent,
    matchedLabels,
    hasFormulaicOpener,
    starterWord: words[0] ?? '',
    aiReason,
  };
}

function computeSlidingWindowLexicalDiversity(words: readonly string[]): number {
  if (words.length === 0) return 100;
  const windowSize = 35;
  if (words.length <= windowSize) {
    const uniqueCount = new Set(words).size;
    return Math.round((uniqueCount / words.length) * 100);
  }
  let sumRatio = 0;
  let windows = 0;
  for (let i = 0; i <= words.length - windowSize; i += 5) {
    const slice = words.slice(i, i + windowSize);
    sumRatio += new Set(slice).size / windowSize;
    windows += 1;
  }
  return Math.round((sumRatio / Math.max(1, windows)) * 100);
}

export function analyzeAiWritingPatterns(
  sentenceInfos: readonly {
    text: string;
    wordCount: number;
    aiSignalPercent: number;
    matchedLabels: string[];
    hasFormulaicOpener: boolean;
    starterWord: string;
  }[],
  allBodyWords: readonly string[]
): AiScoreAnalysis {
  const totalWords = allBodyWords.length;
  const aiIsReliableSample = totalWords >= 35 && sentenceInfos.length >= 2;

  const lengths = sentenceInfos
    .map((s) => s.wordCount)
    .filter((len) => len >= 4);

  // Global Burstiness: CV of sentence lengths
  let burstinessPercent = 50;
  if (lengths.length >= 2) {
    const mean = lengths.reduce((sum, v) => sum + v, 0) / lengths.length;
    const variance =
      lengths.reduce((sum, v) => sum + (v - mean) ** 2, 0) / lengths.length;
    const cv = mean > 0 ? Math.sqrt(variance) / mean : 0;
    burstinessPercent = Math.min(100, Math.round((cv / 0.55) * 100));
  }

  // Local 4-sentence cluster uniformity (catches AI-styled blocks inside longer mixed drafts)
  let uniformClusters = 0;
  if (lengths.length >= 4) {
    for (let i = 0; i <= lengths.length - 4; i++) {
      const win = lengths.slice(i, i + 4);
      const mean = win.reduce((s, v) => s + v, 0) / 4;
      const std = Math.sqrt(win.reduce((s, v) => s + (v - mean) ** 2, 0) / 4);
      const localCv = mean > 0 ? std / mean : 0;
      if (localCv < 0.25) uniformClusters += 1;
    }
  }
  const lexicalDiversityPercent = computeSlidingWindowLexicalDiversity(allBodyWords);

  const uniqueTemplateHits = new Set<string>();
  let openerCount = 0;
  let aiFlaggedSentencesCount = 0;
  let weightedSentenceSignalSum = 0;
  let repeatedAdjacentStarters = 0;

  for (let i = 0; i < sentenceInfos.length; i++) {
    const s = sentenceInfos[i];
    for (const lbl of s.matchedLabels) {
      uniqueTemplateHits.add(lbl);
    }
    if (s.hasFormulaicOpener) {
      openerCount += 1;
    }
    if (s.aiSignalPercent >= 25) {
      aiFlaggedSentencesCount += 1;
    }
    if (i > 0 && s.starterWord && s.starterWord === sentenceInfos[i - 1].starterWord) {
      repeatedAdjacentStarters += 1;
    }
    // Continuous weighted probability contribution across all evaluated sentences
    weightedSentenceSignalSum += (s.aiSignalPercent / 100) * s.wordCount;
  }

  const templateHitsCount = uniqueTemplateHits.size;
  const hasStrongTemplates = templateHitsCount > 0;
  const continuousSentenceShare =
    totalWords > 0 ? (weightedSentenceSignalSum / totalWords) * 100 : 0;

  // Continuous stylometric components: gentle realistic baseline (typically ~8-18%) on clean formal prose,
  // escalating sharply once generative-AI template clichés appear.
  const clusterUniformityScore =
    lengths.length >= 4
      ? Math.min(
          hasStrongTemplates ? 9 : 3,
          Math.round((uniformClusters / Math.max(1, lengths.length - 3)) * (hasStrongTemplates ? 10 : 4))
        )
      : 0;
  const globalUniformitySignal =
    lengths.length >= 3
      ? Math.max(
          0,
          Math.min(
            hasStrongTemplates ? 12 : 5,
            Math.round((68 - burstinessPercent) * (hasStrongTemplates ? 0.25 : 0.1))
          )
        )
      : 0;
  const lexicalPredictabilitySignal =
    totalWords >= 35
      ? Math.max(
          0,
          Math.min(
            hasStrongTemplates ? 12 : 5,
            Math.round((84 - lexicalDiversityPercent) * (hasStrongTemplates ? 0.35 : 0.16))
          )
        )
      : 0;
  const openerDensityBonus =
    sentenceInfos.length >= 3
      ? Math.min(
          hasStrongTemplates ? 12 : 5,
          Math.round((openerCount / sentenceInfos.length) * (hasStrongTemplates ? 18 : 9))
        )
      : 0;
  const starterRepetitionBonus =
    sentenceInfos.length >= 3
      ? Math.min(hasStrongTemplates ? 6 : 3, repeatedAdjacentStarters * (hasStrongTemplates ? 2 : 1))
      : 0;

  const rawAiScore =
    continuousSentenceShare * (hasStrongTemplates ? 0.95 : 0.52) +
    Math.min(36, templateHitsCount * 7.5) +
    globalUniformitySignal +
    clusterUniformityScore +
    lexicalPredictabilitySignal +
    openerDensityBonus +
    starterRepetitionBonus;

  const aiScorePercent = Number(Math.min(100, Math.max(0, rawAiScore)).toFixed(1));
  const aiZoneMeta = classifyDrillbitAiZone(aiScorePercent);

  const aiIndicators: string[] = [];
  if (templateHitsCount > 0) {
    aiIndicators.push(
      `Terdeteksi ${templateHitsCount} pola frasa klise AI (${Array.from(uniqueTemplateHits).slice(0, 3).join(', ')}).`
    );
  }
  if (lengths.length >= 3 && burstinessPercent < 45) {
    aiIndicators.push(
      `Ritme panjang antar-kalimat cenderung seragam (burstiness ${burstinessPercent}%).`
    );
  } else if (lengths.length >= 2) {
    aiIndicators.push(
      `Variasi panjang kalimat alami (burstiness ${burstinessPercent}%).`
    );
  }
  if (totalWords >= 35 && lexicalDiversityPercent < 72) {
    aiIndicators.push(
      `Keragaman kosakata cenderung berulang (${lexicalDiversityPercent}%).`
    );
  }
  if (!aiIsReliableSample) {
    aiIndicators.push(
      'Jumlah kata masih singkat (< 35 kata); unggah minimal 2 paragraf agar estimasi AI Score lebih stabil.'
    );
  }

  return {
    aiScorePercent,
    ...aiZoneMeta,
    burstinessPercent,
    lexicalDiversityPercent,
    templateHitsCount,
    aiFlaggedSentencesCount,
    aiIsReliableSample,
    aiIndicators,
  };
}

export function analyzeDrillbitSimilarity(
  draftText: string,
  referenceText: string,
  options?: {
    excludeQuotes?: boolean;
    excludeBibliography?: boolean;
    ngramSize?: number;
  }
): DrillbitAnalysisResult {
  const excludeQuotes = options?.excludeQuotes ?? false;
  const excludeBibliography = options?.excludeBibliography ?? true;
  const ngramSize = Math.max(4, Math.min(8, options?.ngramSize ?? 5));

  const integrityAudit = auditTextIntegrity(draftText);

  const { bodyText, bibliographyText, hasBibliographySection } =
    splitDraftIntoBodyAndBibliography(draftText);

  const citationAudit = auditAcademicCitations(
    bodyText,
    bibliographyText,
    hasBibliographySection
  );

  const sourceToAnalyze = excludeBibliography ? bodyText : draftText.trim();
  const excludedWords = excludeBibliography
    ? tokenizeNormalizedWords(bibliographyText).length
    : 0;

  const refWords = tokenizeNormalizedWords(referenceText);
  const hasReferenceSource = refWords.length >= ngramSize;
  const refShingles = hasReferenceSource ? buildShingles(refWords, ngramSize) : new Set<string>();
  const refUnigrams = hasReferenceSource ? new Set(refWords) : new Set<string>();

  const rawSentences = splitIntoSentences(sourceToAnalyze);
  // Without an external reference, only flag long 8-word verbatim duplicate blocks (not 5-word topic phrases)
  const internalSeenShingles = new Set<string>();
  const internalNgramSize = 8;

  let totalEvaluatedWords = 0;
  let totalMatchedWords = 0;

  const aiSentenceDetails: {
    text: string;
    wordCount: number;
    aiSignalPercent: number;
    matchedLabels: string[];
    hasFormulaicOpener: boolean;
    starterWord: string;
  }[] = [];

  const analyzedSentences: AnalyzedSentence[] = rawSentences.map((sentence, idx) => {
    const cleanWords = tokenizeNormalizedWords(sentence);
    const wordCount = cleanWords.length;
    const isQuotedSentence =
      /^["“].*["”]$/.test(sentence.trim()) ||
      (sentence.includes('"') && sentence.includes('"')) ||
      (sentence.includes('“') && sentence.includes('”'));

    const aiEval = evaluateSentenceAiSignal(sentence);
    aiSentenceDetails.push({
      text: sentence,
      wordCount,
      aiSignalPercent: aiEval.aiSignalPercent,
      matchedLabels: aiEval.matchedLabels,
      hasFormulaicOpener: aiEval.hasFormulaicOpener,
      starterWord: aiEval.starterWord,
    });

    if (excludeQuotes && isQuotedSentence && wordCount >= 4) {
      return {
        index: idx,
        text: sentence,
        wordCount,
        status: 'quoted',
        matchPercent: 0,
        matchedPhrases: [],
        riskReason: 'Dikecualikan oleh filter kutipan langsung.',
        aiSignalPercent: aiEval.aiSignalPercent,
        aiReason: aiEval.aiReason,
      };
    }

    totalEvaluatedWords += wordCount;

    if (wordCount === 0) {
      return {
        index: idx,
        text: sentence,
        wordCount: 0,
        status: 'original',
        matchPercent: 0,
        matchedPhrases: [],
        aiSignalPercent: 0,
      };
    }

    const matchedWordIndices = new Set<number>();
    const matchedPhrases: string[] = [];

    if (hasReferenceSource && wordCount >= ngramSize) {
      for (let w = 0; w <= wordCount - ngramSize; w++) {
        const shingle = cleanWords.slice(w, w + ngramSize).join(' ');
        if (refShingles.has(shingle)) {
          for (let k = w; k < w + ngramSize; k++) {
            matchedWordIndices.add(k);
          }
          if (matchedPhrases.length < 3) {
            matchedPhrases.push(shingle);
          }
        }
      }
    } else if (!hasReferenceSource && wordCount >= internalNgramSize) {
      for (let w = 0; w <= wordCount - internalNgramSize; w++) {
        const shingle = cleanWords.slice(w, w + internalNgramSize).join(' ');
        if (internalSeenShingles.has(shingle)) {
          for (let k = w; k < w + internalNgramSize; k++) {
            matchedWordIndices.add(k);
          }
          if (matchedPhrases.length < 3) {
            matchedPhrases.push(shingle);
          }
        } else {
          internalSeenShingles.add(shingle);
        }
      }
    }

    let softMatchRatio = 0;
    if (hasReferenceSource && matchedWordIndices.size === 0 && wordCount >= 5) {
      const hits = cleanWords.filter((w) => w.length >= 4 && refUnigrams.has(w)).length;
      const significant = cleanWords.filter((w) => w.length >= 4).length;
      if (significant > 0) {
        softMatchRatio = hits / significant;
        if (softMatchRatio >= 0.72) {
          const approxWords = Math.round(wordCount * softMatchRatio * 0.65);
          for (let k = 0; k < Math.min(wordCount, approxWords); k++) {
            matchedWordIndices.add(k);
          }
        }
      }
    }

    // Without external reference, only count genuine verbatim direct quotes (>= 15 words inside quotes),
    // NOT paraphrased academic citations ("Menurut ...").
    const quotedMatch = sentence.match(/["“]([^"”]{25,})["”]/);
    const quotedWordsCount = quotedMatch ? tokenizeNormalizedWords(quotedMatch[1]).length : 0;

    let sentenceMatchedWords = matchedWordIndices.size;
    if (!hasReferenceSource && !excludeQuotes && quotedWordsCount >= 15 && sentenceMatchedWords === 0) {
      sentenceMatchedWords = Math.min(wordCount, quotedWordsCount);
    }

    totalMatchedWords += sentenceMatchedWords;
    const matchPercent = Math.min(
      100,
      Math.round((sentenceMatchedWords / Math.max(1, wordCount)) * 100)
    );

    let status: SentenceMatchStatus = 'original';
    let riskReason: string | undefined;

    if (matchPercent >= 55) {
      status = 'exact';
      riskReason = hasReferenceSource
        ? 'Rangkaian kata hampir identik dengan dokumen pembanding; wajib diparafrase.'
        : quotedWordsCount >= 15
          ? 'Kutipan langsung cukup panjang; ubah menjadi parafrase tidak langsung.'
          : 'Pengulangan blok kalimat identik (>= 8 kata) terdeteksi dalam naskah.';
    } else if (matchPercent >= 25) {
      status = 'partial';
      riskReason = hasReferenceSource
        ? 'Sebagian struktur frasa mirip dengan referensi; ubah susunan kalimat dan sinonim.'
        : 'Sebagian kutipan/frasa berulang perlu diparafrase agar lebih orisinal.';
    }

    return {
      index: idx,
      text: sentence,
      wordCount,
      status,
      matchPercent,
      matchedPhrases,
      riskReason,
      aiSignalPercent: aiEval.aiSignalPercent,
      aiReason: aiEval.aiReason,
    };
  });

  const similarityPercent =
    totalEvaluatedWords > 0
      ? Number(Math.min(100, (totalMatchedWords / totalEvaluatedWords) * 100).toFixed(1))
      : 0;

  const zoneMeta = classifyDrillbitZone(similarityPercent);
  const bodyWordsForAi = tokenizeNormalizedWords(bodyText || sourceToAnalyze);
  const aiScore = analyzeAiWritingPatterns(aiSentenceDetails, bodyWordsForAi);

  return {
    similarityPercent,
    ...zoneMeta,
    totalWords: totalEvaluatedWords,
    matchedWords: totalMatchedWords,
    excludedWords,
    hasReferenceSource,
    sentences: analyzedSentences,
    citationAudit,
    aiScore,
    integrityAudit,
  };
}

export function measureParaphraseImprovement(
  originalSentence: string,
  rewrittenSentence: string
): ParaphraseComparison {
  const origWords = tokenizeNormalizedWords(originalSentence);
  const newWords = tokenizeNormalizedWords(rewrittenSentence);

  if (origWords.length === 0 || newWords.length === 0) {
    return {
      similarityToOriginalPercent: newWords.length === 0 ? 100 : 0,
      uniquenessPercent: newWords.length === 0 ? 0 : 100,
      originalWordCount: origWords.length,
      rewrittenWordCount: newWords.length,
      verdict: 'minimal',
      verdictLabel: 'Tuliskan kalimat parafrase terlebih dahulu',
    };
  }

  const origSet = new Set(origWords.filter((w) => w.length >= 3));
  const newSignificant = newWords.filter((w) => w.length >= 3);
  const overlapWords = newSignificant.filter((w) => origSet.has(w)).length;
  const unigramSim =
    newSignificant.length > 0 ? overlapWords / newSignificant.length : 0;

  const origBigrams = buildShingles(origWords, 2);
  const newBigrams = Array.from(buildShingles(newWords, 2));
  const bigramHits = newBigrams.filter((b) => origBigrams.has(b)).length;
  const bigramSim = newBigrams.length > 0 ? bigramHits / newBigrams.length : 0;

  const combinedSim = Math.min(
    100,
    Math.round((unigramSim * 0.45 + bigramSim * 0.55) * 100)
  );
  const uniquenessPercent = Math.max(0, 100 - combinedSim);

  if (combinedSim <= 35 && newWords.length >= Math.max(4, Math.floor(origWords.length * 0.5))) {
    return {
      similarityToOriginalPercent: combinedSim,
      uniquenessPercent,
      originalWordCount: origWords.length,
      rewrittenWordCount: newWords.length,
      verdict: 'significant',
      verdictLabel: 'Perubahan kuat — susunan kalimat sudah berbeda jauh',
    };
  }
  if (combinedSim <= 60) {
    return {
      similarityToOriginalPercent: combinedSim,
      uniquenessPercent,
      originalWordCount: origWords.length,
      rewrittenWordCount: newWords.length,
      verdict: 'moderate',
      verdictLabel: 'Cukup berubah — ganti beberapa kata kunci yang masih sama',
    };
  }
  return {
    similarityToOriginalPercent: combinedSim,
    uniquenessPercent,
    originalWordCount: origWords.length,
    rewrittenWordCount: newWords.length,
    verdict: 'minimal',
    verdictLabel: 'Masih terlalu mirip — ubah struktur aktif/pasif dan sinonimnya',
  };
}

export function buildWhatsAppParaphraseUrl(
  phoneE164: string = MR_T_WHATSAPP_NUMBER_E164,
  templateText: string = WHATSAPP_PARAPHRASE_TEMPLATE
): string {
  const phone = phoneE164.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${encodeURIComponent(templateText)}`;
}
