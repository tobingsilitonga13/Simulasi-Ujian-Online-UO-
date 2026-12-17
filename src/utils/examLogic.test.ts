import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COURSES,
  COURSE_LIST,
  getCoursesByProdiAndSemester,
  getCoursesBySemester,
  getSemestersByProdi,
  resolveCourseForProdi,
} from '../data/courses';
import { QUESTION_BANK } from '../data/questionBank';
import {
  calculateExamResult,
  calculateFinalCourseGrade,
  EXAM_DURATION_SECONDS,
  formatRemainingTime,
  generateRandomizedExamQuestions,
  OPTION_KEYS,
  shuffleArray,
  validateStudentName,
} from './examLogic';
import {
  getPaletteById,
  isValidPaletteId,
  THEME_PALETTES,
} from './themePalettes';
import {
  buildFirestoreRatingPayload,
  buildFirestoreReflectionPayload,
  calculateRatingStats,
  createRatingEntry,
  createReflectionEntry,
  FIELD_LIMITS,
  formatRelativeTimeIndonesian,
  formatSpecificIndonesianDateTime,
  validateRatingInput,
  validateReflectionInput,
} from './feedbackStorage';

test('semester catalog covers PGSD (Sem 1-7), PAI (Sem 1), and KEARSIPAN (Sem 1-8) with all 84 unique courses accurately categorized', () => {
  assert.equal(COURSE_LIST.length, 84);
  assert.equal(getCoursesBySemester(1).length, 5);
  assert.equal(getCoursesBySemester(2).length, 5);
  assert.equal(getCoursesBySemester(3).length, 5);
  assert.equal(getCoursesBySemester(4).length, 6);
  assert.equal(getCoursesBySemester(5).length, 6);
  assert.equal(getCoursesBySemester(6).length, 5);
  assert.equal(getCoursesBySemester(7).length, 6);
  assert.equal(COURSES.SPGK4408.semester, 7);

  // Prodi PGSD Semesters 1..7, PAI Semester 1, & KEARSIPAN Semesters 1..8
  assert.equal(getSemestersByProdi('PGSD').length, 7);
  assert.equal(getSemestersByProdi('PAI').length, 1);
  assert.equal(getSemestersByProdi('KEARSIPAN').length, 8);

  const paiSem1 = getCoursesByProdiAndSemester('PAI', 1);
  assert.equal(paiSem1.length, 7);
  assert.deepEqual(
    paiSem1.map((c) => c.code),
    ['FSIK4101', 'MKDI4201', 'MKWN4108', 'MKWN4110', 'SPIK4002', 'SPIK4006', 'SPAI4101']
  );
  // Every PAI Semester 1 course carries resolved semester = 1 even if shared with PGSD Sem 2-4
  for (const c of paiSem1) {
    assert.equal(c.semester, 1, `${c.code} should resolve to semester 1 inside PAI`);
  }

  // Kearsipan 52 courses across Sem 1..8 (all Tuton 30/70 except FSAR4302 & FSAR4404 Praktik 100%)
  const expectedKearsipanCounts: Record<number, number> = {
    1: 6,
    2: 7,
    3: 6,
    4: 6,
    5: 8,
    6: 8,
    7: 6,
    8: 5,
  };
  let totalKearsipanCourses = 0;
  for (let sem = 1 as 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8; sem <= 8; sem = (sem + 1) as typeof sem) {
    const semCourses = getCoursesByProdiAndSemester('KEARSIPAN', sem);
    assert.equal(
      semCourses.length,
      expectedKearsipanCounts[sem],
      `Kearsipan Sem ${sem} count mismatch`
    );
    totalKearsipanCourses += semCourses.length;
    for (const c of semCourses) {
      assert.equal(c.semester, sem, `${c.code} must resolve to Kearsipan semester ${sem}`);
      if (c.code === 'FSAR4302' || c.code === 'FSAR4404') {
        assert.equal(c.category, 'Praktik');
        assert.equal(c.practiceOrTtmWeight, 100);
        assert.equal(c.examWeight, 0);
      } else {
        assert.equal(c.category, 'Tuton', `${c.code} inside KEARSIPAN must resolve to Tuton`);
        assert.equal(c.practiceOrTtmWeight, 30);
        assert.equal(c.examWeight, 70);
        assert.equal(c.componentLabel, 'Nilai Tuton');
      }
    }
  }
  assert.equal(totalKearsipanCourses, 52);

  // Shared TTM courses keep TTM (50/50) in PGSD & PAI while resolving dynamically to Tuton (30/70) in KEARSIPAN
  const sharedCodes = ['MKWN4108', 'MKWN4110', 'MKDI4202', 'MKKI4201', 'MKDI4201'] as const;
  for (const code of sharedCodes) {
    const pgsdResolved = resolveCourseForProdi(code, 'PGSD');
    assert.equal(pgsdResolved.category, 'TTM');
    assert.equal(pgsdResolved.practiceOrTtmWeight, 50);
    assert.equal(pgsdResolved.examWeight, 50);

    const kearsipanResolved = resolveCourseForProdi(code, 'KEARSIPAN');
    assert.equal(kearsipanResolved.category, 'Tuton');
    assert.equal(kearsipanResolved.practiceOrTtmWeight, 30);
    assert.equal(kearsipanResolved.examWeight, 70);
  }

  const examCourses = COURSE_LIST.filter((c) => c.examWeight > 0);
  const practicumCourses = COURSE_LIST.filter((c) => c.examWeight === 0);
  assert.equal(examCourses.length, 78);
  assert.equal(practicumCourses.length, 6);
  assert.deepEqual(
    practicumCourses.map((c) => c.code),
    ['SPGK4107', 'SPGK4402', 'SPGK4408', 'SPAI4101', 'FSAR4302', 'FSAR4404']
  );

  for (const pc of practicumCourses) {
    assert.equal(pc.category, 'Praktik');
    assert.equal(pc.practiceOrTtmWeight, 100);
    assert.equal(pc.examWeight, 0);
    assert.equal(pc.questionCount, 0);
    assert.equal(pc.durationMinutes, 0);
    assert.ok(Array.isArray(pc.practicumRubric) && pc.practicumRubric.length >= 2);
    assert.deepEqual(QUESTION_BANK[pc.code], []);
  }
});

test('question bank integrity: all 78 exam courses have exactly 50 valid questions with options A-E', () => {
  const examCourses = COURSE_LIST.filter((c) => c.examWeight > 0);
  assert.equal(examCourses.length, 78);

  for (const course of examCourses) {
    const questions = QUESTION_BANK[course.code];
    assert.ok(Array.isArray(questions), `${course.code} must have questions array`);
    assert.equal(questions.length, 50, `${course.code} must have exactly 50 questions`);

    const seenIds = new Set<string>();
    questions.forEach((q, idx) => {
      assert.equal(q.number, idx + 1, `${course.code} question number mismatch at index ${idx}`);
      assert.ok(!seenIds.has(q.id), `Duplicate ID ${q.id}`);
      seenIds.add(q.id);
      assert.ok(q.prompt.trim().length > 10, `${q.id} prompt too short`);
      assert.ok(q.module.trim().length > 3, `${q.id} module missing`);
      assert.ok(q.explanation.trim().length > 10, `${q.id} explanation missing`);

      for (const key of OPTION_KEYS) {
        assert.ok(
          typeof q.options[key] === 'string' && q.options[key].trim().length > 0,
          `${q.id} missing option ${key}`
        );
      }
      assert.ok(
        OPTION_KEYS.includes(q.correctAnswer),
        `${q.id} invalid correctAnswer: ${q.correctAnswer}`
      );
    });

    const counts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    for (const q of questions) {
      counts[q.correctAnswer] += 1;
    }
    for (const key of OPTION_KEYS) {
      assert.ok(
        counts[key] >= 8 && counts[key] <= 12,
        `${course.code} option ${key} count (${counts[key]}) should be balanced between 8 and 12`
      );
    }
  }
});

test('question bank psychometric balance: no longest-option giveaway across all 78 courses', () => {
  const examCourses = COURSE_LIST.filter((c) => c.examWeight > 0);
  let totalQuestions = 0;
  let globalStrictLongest = 0;
  let globalSumCorrectLen = 0;
  let globalSumDistractorLen = 0;
  let globalDistractorCount = 0;

  for (const course of examCourses) {
    const questions = QUESTION_BANK[course.code];
    let courseLongestCount = 0;
    let courseShortestCount = 0;
    let courseCorrectSum = 0;
    let courseDistractorSum = 0;

    for (const q of questions) {
      totalQuestions += 1;
      const correctText = q.options[q.correctAnswer];
      const cLen = correctText.length;
      const dKeys = OPTION_KEYS.filter((k) => k !== q.correctAnswer);
      const dLens = dKeys.map((k) => q.options[k].length);
      const maxD = Math.max(...dLens);
      const minD = Math.min(...dLens);

      if (cLen > maxD) {
        courseLongestCount += 1;
        globalStrictLongest += 1;
      }
      if (cLen <= minD) {
        courseShortestCount += 1;
      }

      courseCorrectSum += cLen;
      globalSumCorrectLen += cLen;
      const dSum = dLens.reduce((acc, n) => acc + n, 0);
      courseDistractorSum += dSum / dLens.length;
      globalSumDistractorLen += dSum;
      globalDistractorCount += dLens.length;

      // Ensure no broken punctuation or stripped brace artifacts across all options
      for (const k of OPTION_KEYS) {
        const text = q.options[k];
        assert.equal(/,\s*,|;\s*;|\{\s*\}/.test(text), false, `${q.id}.${k} has malformed punctuation`);
        if (!/^\s*\d+\)/.test(text)) {
          const opens = (text.match(/\(/g) || []).length;
          const closes = (text.match(/\)/g) || []).length;
          assert.equal(opens, closes, `${q.id}.${k} has unbalanced parentheses: ${text}`);
        }
      }
    }

    assert.ok(
      courseLongestCount >= 4 && courseLongestCount <= 15,
      `${course.code} longest-is-correct count (${courseLongestCount}/50) should stay balanced between 4 and 15`
    );
    assert.ok(
      courseShortestCount >= 4,
      `${course.code} shortest-is-correct count (${courseShortestCount}/50) should be >= 4`
    );

    const courseRatio = courseCorrectSum / courseDistractorSum;
    assert.ok(
      courseRatio >= 0.8 && courseRatio <= 1.15,
      `${course.code} avg correct/distractor length ratio (${courseRatio.toFixed(2)}) must stay balanced`
    );
  }

  assert.equal(totalQuestions, 3900);
  const globalLongestRate = globalStrictLongest / totalQuestions;
  assert.ok(
    globalLongestRate <= 0.25,
    `Global longest-is-correct rate (${(globalLongestRate * 100).toFixed(1)}%) must be <= 25%`
  );
  const globalRatio =
    globalSumCorrectLen / totalQuestions / (globalSumDistractorLen / globalDistractorCount);
  assert.ok(
    globalRatio >= 0.88 && globalRatio <= 1.1,
    `Global correct/distractor length ratio (${globalRatio.toFixed(2)}) must be near 1.0`
  );
});

test('question bank format diversity: every exam course mixes negative, multi-statement (1)-(4), matching, and causal UT formats', () => {
  const examCourses = COURSE_LIST.filter((c) => c.examWeight > 0);
  assert.equal(examCourses.length, 78);

  for (const course of examCourses) {
    const questions = QUESTION_BANK[course.code];
    let negCount = 0;
    let multiCount = 0;
    let matchCount = 0;
    let causalCount = 0;

    for (const q of questions) {
      const optionValues = OPTION_KEYS.map((k) => q.options[k].trim());
      assert.equal(
        new Set(optionValues).size,
        5,
        `${q.id} must have 5 distinct options`
      );

      if (/Kolom I|Column I/i.test(q.prompt)) {
        matchCount += 1;
      } else if (/\n\(1\)[\s\S]*\n\(2\)[\s\S]*\n\(3\)[\s\S]*\n\(4\)/.test(q.prompt)) {
        multiCount += 1;
      } else if (/Pernyataan:\s*[\s\S]*\nAlasan:\s*/.test(q.prompt)) {
        causalCount += 1;
      } else if (
        /\b(KECUALI|TIDAK TEPAT|KELIRU|BUKAN|TIDAK TERMASUK|INCORRECT|EXCEPT)\b/i.test(q.prompt)
      ) {
        negCount += 1;
      }
    }

    assert.ok(negCount >= 6, `${course.code} negative/exception items (${negCount}) must be >= 6`);
    assert.ok(multiCount >= 5, `${course.code} numbered (1)-(4) items (${multiCount}) must be >= 5`);
    assert.ok(matchCount >= 2, `${course.code} matching items (${matchCount}) must be >= 2`);
    if (course.code !== 'MKDI4201' && course.code !== 'SPBI4407') {
      assert.ok(causalCount >= 2, `${course.code} causal Pernyataan-Alasan items (${causalCount}) must be >= 2`);
    }
  }
});

test('question bank explanations: zero generic module-only boilerplate and substantive reasoning on every question', () => {
  const genericBoilerplateRe =
    /Pernyataan tersebut keliru secara konseptual|Pernyataan bernomor.*sesuai dengan kaidah materi|Pernyataan dan Alasan keduanya benar berdasarkan materi masing-masing modul|Pernyataan pertama sesuai dengan konsep materi|Pernyataan pertama mengandung kekeliruan konsep|The selected option is factually inaccurate|Statements.*accurately reflect|sesuai (?:dengan )?materi BMP|keliru atau menyimpang dari konsep BMP|sesuai dengan kaidah materi|merupakan fakta benar dari materi Modul|berdasarkan materi masing-masing modul|menurut modul|sesuai modul/i;

  const examCourses = COURSE_LIST.filter((c) => c.examWeight > 0);
  assert.equal(examCourses.length, 78);

  for (const course of examCourses) {
    const questions = QUESTION_BANK[course.code];
    for (const q of questions) {
      assert.equal(
        genericBoilerplateRe.test(q.explanation),
        false,
        `${q.id} still uses generic boilerplate explanation: ${q.explanation}`
      );
      assert.ok(
        q.explanation.trim().length >= 80,
        `${q.id} explanation too short (${q.explanation.length} chars) to explain concepts substantively`
      );
    }
  }
});

test('question bank scholar citations: every exam course integrates >= 4 expert/theory items and >= 2 reverse-citation items', () => {
  const reverseCitationRe =
    /merupakan\s+(?:pernyataan|pandangan|gagasan|teori|konsep|doktrin|dalil|adagium|ungkapan|prinsip|kesimpulan|rumusan|pendapat|kutipan|model|kerangka|perluasan|fungsi|asas|metode|pendekatan|klasifikasi|taksonomi|argumen|semboyan|filosofi|definisi|analisis)[\w\s,()-]*?(?:dari|menurut|oleh)|tersebut\s+(?:dikemukakan|dirumuskan|diperkenalkan|dicetuskan|dipopulerkan|digagas|disampaikan|diajukan|ditegaskan|ditawarkan|dinyatakan|dipelopori|dikembangkan|ditulis|disusun)\s+(?:[\w\s()-]+?\s+)?oleh|siapakah\s+(?:tokoh|ahli|pakar|ilmuwan|filsuf|ulama|cendekiawan)|tokoh\s+[\w\s]+\s+yang\s+(?:mengemukakan|merumuskan|memperkenalkan|mencetuskan|menyatakan|menulis)|is\s+(?:a\s+claim|the\s+view|a\s+statement|a\s+concept|a\s+principle|associated\s+with|attributed\s+to|coined\s+by|the\s+theory\s+of|the\s+concept\s+of)|which\s+(?:theorist|scholar|linguist|educator|thinker|archivist|researcher|author|philosopher)\s+(?:proposed|authored|introduced|coined|formulated|argued|stated|developed)/i;

  const scholarCitationRe = new RegExp(
    reverseCitationRe.source +
      '|Menurut\\s+[A-Z]|pandangan\\s+[A-Z]|teori\\s+[A-Z]|gagasan\\s+[A-Z]|dikemukakan\\s+oleh|dirumuskan\\s+oleh|diperkenalkan\\s+oleh|dipelopori\\s+oleh|Weber|Durkheim|Marx|Foucault|Habermas|Castells|Goffman|Zuboff|Freire|Schellenberg|Jenkinson|Cook|Upward|Dewey|Ranganathan|Shannon|Weaver|McLuhan|Lasswell|Noelle-Neumann|Katz|Lazarsfeld|Rogers|Piaget|Vygotsky|Bruner|Ausubel|Bloom|Gagne|Bandura|Skinner|Pavlov|Krashen|Halliday|Chomsky|Al-Ghazali|Ibn\\s+Khaldun|Aristoteles|Plato|Kant|Osborne|Gaebler|Denhardt|O\'Reilly|Mintzberg|Simon|Fayol|Taylor|Drucker|Deming|Duranti|Dollar|Chambers|Kretzmann|McKnight|Putnam|Bourdieu|Bernstein|Daft|Lengel|Fisher|Ury|Bovee|Swales|Garfield|Kuhlthau|Lancaster|Layne|Finch|Falk|Muller|Feith|Fruin|Parker|Huffman|Weed|Alley|Reilly|Banks|Senge|Shepherd|Cummins|Nation|Grabe|Brown|Richards|Nunan|Alwasilah|Tarigan|Chaer|Kridalaksana|Keraf|Slameto|Sanjaya|Sudjana|Arikunto|Sugiyono|Ki\\s+Hajar|Nurcholish|Fazlur\\s+Rahman|Al-Attas|Quraish|Shihab|Hasbi|Nasution|Locke|Hobbes|Rousseau|Montesquieu|Popper|Kuhn|Kohlberg|Erikson|Gardner|Maslow|Herzberg|McGregor|Goleman|Boyer|Tyler|Taba|Stenhouse|Eisner|Thorndike|Watson|Tolman|Gestalt|Wertheimer|Selinker|Labov|Hymes|Searle|Austin|Grice|Lakoff|Saussure|Sapir|Whorf|Corder|Ellis|Byram|Swain|Long|Vandenberg|Aristotle',
    'i'
  );

  const examCourses = COURSE_LIST.filter((c) => c.examWeight > 0);
  assert.equal(examCourses.length, 78);

  for (const course of examCourses) {
    const questions = QUESTION_BANK[course.code];
    const scholarCount = questions.filter((q) => scholarCitationRe.test(q.prompt)).length;
    const reverseCount = questions.filter((q) => reverseCitationRe.test(q.prompt)).length;

    assert.ok(
      scholarCount >= 4,
      `${course.code} scholar/expert-theory count (${scholarCount}) must be >= 4`
    );
    assert.ok(
      reverseCount >= 2,
      `${course.code} reverse-citation count (${reverseCount}) must be >= 2`
    );
  }
});


test('formatRemainingTime formats 90 minutes and boundary values accurately', () => {
  assert.equal(formatRemainingTime(EXAM_DURATION_SECONDS), '90:00');
  assert.equal(formatRemainingTime(65), '01:05');
  assert.equal(formatRemainingTime(0), '00:00');
  assert.equal(formatRemainingTime(-12), '00:00');
});

test('validateStudentName rejects blank/short names and trims valid names', () => {
  assert.equal(validateStudentName('').valid, false);
  assert.equal(validateStudentName('   ').valid, false);
  assert.equal(validateStudentName('A').valid, false);

  const ok = validateStudentName('  Budi Santoso  ');
  assert.equal(ok.valid, true);
  assert.equal(ok.trimmed, 'Budi Santoso');
});

test('calculateExamResult counts correct, wrong, unanswered, and score accurately', () => {
  const questions = QUESTION_BANK.PDGK4204;
  const answers: Record<number, 'A' | 'B' | 'C' | 'D' | 'E'> = {};

  // Answer first 30 correctly, next 10 wrongly, leave 10 unanswered
  for (let i = 0; i < 30; i++) {
    answers[questions[i].number] = questions[i].correctAnswer;
  }
  for (let i = 30; i < 40; i++) {
    const wrongOption = OPTION_KEYS.find((k) => k !== questions[i].correctAnswer)!;
    answers[questions[i].number] = wrongOption;
  }

  const result = calculateExamResult(questions, answers);
  assert.equal(result.totalQuestions, 50);
  assert.equal(result.answeredCount, 40);
  assert.equal(result.correctCount, 30);
  assert.equal(result.wrongCount, 10);
  assert.equal(result.unansweredCount, 10);
  assert.equal(result.examScore, 60);
});

test('calculateFinalCourseGrade applies 50/50 TTM, 30/70 Tuton, 60/40 Berpraktik, and 100/0 Praktik', () => {
  // PDGK4204: 50% TTM + 50% Exam
  const ttmGrade = calculateFinalCourseGrade(COURSES.PDGK4204, 80, 90);
  assert.equal(ttmGrade.finalScore, 85);
  assert.equal(ttmGrade.letterGrade, 'A');

  // MKWN4108 in KEARSIPAN dynamically resolves to 30% Tuton + 70% UAS
  const kearsipanSharedTuton = resolveCourseForProdi('MKWN4108', 'KEARSIPAN', 1);
  const tutonSharedGrade = calculateFinalCourseGrade(kearsipanSharedTuton, 90, 70);
  assert.equal(tutonSharedGrade.finalScore, 84);
  assert.equal(tutonSharedGrade.letterGrade, 'A');

  // FSIK4101 / FSAR4101: 30% Tuton + 70% UAS
  const tutonGrade = calculateFinalCourseGrade(COURSES.FSAR4101, 90, 70);
  assert.equal(tutonGrade.finalScore, 84);
  assert.equal(tutonGrade.letterGrade, 'A');

  // SPGK4104 / IDIK4008: 60% Praktik + 40% Exam
  const berpraktikGrade = calculateFinalCourseGrade(COURSES.SPGK4104, 60, 90);
  assert.equal(berpraktikGrade.finalScore, 78);
  assert.equal(berpraktikGrade.letterGrade, 'A-');

  // Pure Praktik Tutor (100% Praktik + 0% Exam) including FSAR4302 & FSAR4404
  const purePraktikGrade = calculateFinalCourseGrade(COURSES.SPGK4107, 0, 88);
  assert.equal(purePraktikGrade.finalScore, 88);
  assert.equal(purePraktikGrade.letterGrade, 'A');

  const kearsipanResearchGrade = calculateFinalCourseGrade(COURSES.FSAR4302, 0, 86);
  assert.equal(kearsipanResearchGrade.finalScore, 86);
  assert.equal(kearsipanResearchGrade.letterGrade, 'A');

  const kearsipanPraktekGrade = calculateFinalCourseGrade(COURSES.FSAR4404, 0, 91);
  assert.equal(kearsipanPraktekGrade.finalScore, 91);
  assert.equal(kearsipanPraktekGrade.letterGrade, 'A');

  const purePraktikLow = calculateFinalCourseGrade(COURSES.SPGK4402, 100, 72);
  assert.equal(purePraktikLow.finalScore, 72);
  assert.equal(purePraktikLow.letterGrade, 'B');
});

test('shuffleArray preserves all items without mutating input', () => {
  const source = [1, 2, 3, 4, 5, 6, 7, 8];
  const shuffled = shuffleArray(source);
  assert.deepEqual(source, [1, 2, 3, 4, 5, 6, 7, 8]);
  assert.equal(shuffled.length, source.length);
  assert.deepEqual([...shuffled].sort((a, b) => a - b), source);
});

test('generateRandomizedExamQuestions shuffles questions & options while preserving exact correct answer mapping', () => {
  const examCourses = COURSE_LIST.filter((c) => c.examWeight > 0);
  for (const course of examCourses) {
    const source = QUESTION_BANK[course.code];
    const sourceById = new Map(source.map((q) => [q.id, q]));

    const run1 = generateRandomizedExamQuestions(source);
    const run2 = generateRandomizedExamQuestions(source);

    assert.equal(run1.length, 50);
    assert.equal(run2.length, 50);

    const seenIds = new Set<string>();
    run1.forEach((q, idx) => {
      assert.equal(q.number, idx + 1, `${course.code} must renumber sequentially 1..50`);
      assert.ok(!seenIds.has(q.id), `${course.code} duplicate ID after shuffle: ${q.id}`);
      seenIds.add(q.id);

      const original = sourceById.get(q.id)!;
      assert.ok(original, `Original question ${q.id} must exist`);

      const origTexts = OPTION_KEYS.map((k) => original.options[k]).sort();
      const newTexts = OPTION_KEYS.map((k) => q.options[k]).sort();
      assert.deepEqual(newTexts, origTexts, `${q.id} option texts must remain identical`);

      assert.equal(
        q.options[q.correctAnswer],
        original.options[original.correctAnswer],
        `${q.id} remapped correctAnswer must match original correct option text`
      );
    });

    const order1 = run1.map((q) => q.id).join(',');
    const order2 = run2.map((q) => q.id).join(',');
    assert.notEqual(order1, order2, `${course.code} two runs should differ in question order`);
  }
});

test('themePalettes provides 4 distinct valid palettes with fallback lookup', () => {
  assert.equal(THEME_PALETTES.length, 4);
  const ids = new Set(THEME_PALETTES.map((p) => p.id));
  assert.equal(ids.size, 4);
  assert.equal(isValidPaletteId('nusantara'), true);
  assert.equal(isValidPaletteId('zamrud'), true);
  assert.equal(isValidPaletteId('lembayung'), true);
  assert.equal(isValidPaletteId('terakota'), true);
  assert.equal(isValidPaletteId('unknown'), false);

  assert.equal(getPaletteById('zamrud').name, 'Zamrud Tropis');
  assert.equal(getPaletteById('lembayung').vars.headerMain, '#312E81');
});

test('feedbackStorage validates and builds reflection and developer rating entries accurately', () => {
  assert.equal(validateReflectionInput({ studentName: 'A', reflectionText: 'Cukup panjang untuk tes' }).valid, false);
  assert.equal(validateReflectionInput({ studentName: 'Budi', reflectionText: 'Pendek' }).valid, false);

  const validRef = validateReflectionInput({
    studentName: '  Siti Aminah  ',
    reflectionText: '  Sudah paham modul 1-4, perlu latihan HOTS lagi di modul 5.  ',
  });
  assert.equal(validRef.valid, true);
  const refEntry = createReflectionEntry({
    studentName: validRef.trimmedName,
    courseLabel: 'FSAR4101 — Pengantar Ilmu Kearsipan',
    readiness: 'pendalaman',
    examScore: 86,
    reflectionText: validRef.trimmedText,
    nextAction: 'Review modul 5',
  });
  assert.equal(refEntry.studentName, 'Siti Aminah');
  assert.equal(refEntry.readiness, 'pendalaman');
  assert.equal(refEntry.examScore, 86);

  assert.equal(validateRatingInput({ studentName: 'X', rating: 5 }).valid, false);
  assert.equal(validateRatingInput({ studentName: 'Budi', rating: 0 }).valid, false);
  assert.equal(validateRatingInput({ studentName: 'Budi', rating: 6 }).valid, false);

  const validRat = validateRatingInput({ studentName: '', rating: 5 });
  assert.equal(validRat.valid, true);
  assert.equal(validRat.trimmedName, 'Peserta Simulasi');

  const r1 = createRatingEntry({ studentName: 'Budi', prodi: 'PGSD', rating: 5, feedbackText: 'Mantap!' });
  const r2 = createRatingEntry({ studentName: 'Ani', prodi: 'KEARSIPAN', rating: 4 });
  const stats = calculateRatingStats([r1, r2]);
  assert.equal(stats.totalCount, 2);
  assert.equal(stats.averageScore, 4.5);
  assert.deepEqual(calculateRatingStats([]), { totalCount: 0, averageScore: 0 });
});

test('feedbackStorage builds strict Firestore payloads within field bounds and formats specific Indonesian timestamps', () => {
  const longName = 'A'.repeat(120);
  const longCourse = 'B'.repeat(200);
  const longText = 'C'.repeat(2000);
  const longAction = 'D'.repeat(500);

  const boundedRef = createReflectionEntry({
    studentName: longName,
    courseLabel: longCourse,
    readiness: 'menguasai',
    examScore: 108,
    reflectionText: longText,
    nextAction: longAction,
  });
  assert.equal(boundedRef.studentName.length, FIELD_LIMITS.studentNameMax);
  assert.equal(boundedRef.courseLabel.length, FIELD_LIMITS.courseLabelMax);
  assert.equal(boundedRef.reflectionText.length, FIELD_LIMITS.reflectionTextMax);
  assert.equal(boundedRef.nextAction.length, FIELD_LIMITS.nextActionMax);
  assert.equal(boundedRef.examScore, 100);

  const refPayloadWithScore = buildFirestoreReflectionPayload(boundedRef);
  assert.deepEqual(
    Object.keys(refPayloadWithScore).sort(),
    ['courseLabel', 'examScore', 'nextAction', 'readiness', 'reflectionText', 'studentName']
  );

  const noScoreRef = createReflectionEntry({
    studentName: 'Dewi Lestari',
    courseLabel: '',
    readiness: 'kesulitan',
    reflectionText: 'Masih bingung soal analisis arsip inaktif.',
  });
  const refPayloadNoScore = buildFirestoreReflectionPayload(noScoreRef);
  assert.equal('examScore' in refPayloadNoScore, false);
  assert.equal(refPayloadNoScore.courseLabel, 'Simulasi UO Umum');

  const boundedRat = createRatingEntry({
    studentName: longName,
    prodi: 'KEARSIPAN',
    rating: 5,
    feedbackText: longText,
  });
  const ratPayload = buildFirestoreRatingPayload(boundedRat);
  assert.deepEqual(
    Object.keys(ratPayload).sort(),
    ['feedbackText', 'prodi', 'rating', 'studentName']
  );
  assert.equal(ratPayload.studentName.length, FIELD_LIMITS.studentNameMax);
  assert.equal(ratPayload.feedbackText.length, FIELD_LIMITS.feedbackTextMax);

  const sampleIso = '2026-12-02T13:18:42.000Z';
  const formatted = formatSpecificIndonesianDateTime(sampleIso);
  assert.match(formatted, /\d{2}:\d{2}:\d{2}/);
  assert.ok(formatted.includes('·'));
  assert.equal(formatSpecificIndonesianDateTime('not-a-date'), '');

  const baseNow = new Date('2026-12-02T14:00:00.000Z');
  assert.equal(formatRelativeTimeIndonesian('2026-12-02T13:59:40.000Z', baseNow), 'Baru saja');
  assert.equal(formatRelativeTimeIndonesian('2026-12-02T13:45:00.000Z', baseNow), '15 menit lalu');
  assert.equal(formatRelativeTimeIndonesian('2026-12-02T11:00:00.000Z', baseNow), '3 jam lalu');
  assert.equal(formatRelativeTimeIndonesian('2026-11-30T14:00:00.000Z', baseNow), '2 hari lalu');
});
