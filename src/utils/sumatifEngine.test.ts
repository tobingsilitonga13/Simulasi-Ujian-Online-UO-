import test from 'node:test';
import assert from 'node:assert/strict';
import { COURSES } from '../data/courses';
import { CourseCode } from '../types/exam';
import {
  buildSumatifQuiz,
  calculateSumatifSummary,
  getCourseSumatifModules,
  getSumatifProgressKey,
  SUMATIF_OPTION_KEYS,
} from './sumatifEngine';

test('getCourseSumatifModules extracts official BMP modules for every course across all 84 CourseCodes', () => {
  const codes = Object.keys(COURSES) as CourseCode[];
  assert.equal(codes.length, 84);

  for (const code of codes) {
    const modules = getCourseSumatifModules(code);
    assert.ok(modules.length >= 1, `${code} should expose at least 1 module`);

    const numbers = modules.map((m) => m.moduleNumber);
    const sortedNumbers = [...numbers].sort((a, b) => a - b);
    assert.deepEqual(numbers, sortedNumbers, `${code} modules should be sorted ascending`);

    for (const mod of modules) {
      assert.ok(mod.title.trim().length > 0, `${code} module title should not be empty`);
      assert.ok(mod.questionCount >= 2, `${code} module ${mod.moduleNumber} should have >= 2 questions`);
    }
  }
});

test('buildSumatifQuiz builds valid 4-option concise questions for every module of every course', () => {
  const codes = Object.keys(COURSES) as CourseCode[];

  for (const code of codes) {
    const modules = getCourseSumatifModules(code);
    for (const mod of modules) {
      const quiz = buildSumatifQuiz(code, mod.moduleNumber, {
        shuffleQuestions: false,
        shuffleOptions: false,
      });

      assert.ok(quiz.questions.length >= 2, `${code} M${mod.moduleNumber} quiz should not be empty`);
      for (const q of quiz.questions) {
        assert.ok(q.prompt.trim().length > 10);
        assert.ok(SUMATIF_OPTION_KEYS.includes(q.correctAnswer));

        const optValues = SUMATIF_OPTION_KEYS.map((k) => q.options[k].trim());
        for (const val of optValues) {
          assert.ok(val.length > 0, `${code} ${q.id} has empty option`);
        }
        const uniqueValues = new Set(optValues.map((v) => v.toLowerCase()));
        assert.equal(uniqueValues.size, 4, `${code} ${q.id} options should be 4 distinct choices`);
        assert.ok(q.explanation.trim().length > 0);
      }
    }
  }
});

test('buildSumatifQuiz moduleNumber 0 samples evenly across BMP modules in a concise set', () => {
  const quiz = buildSumatifQuiz('SPGK4101', 0, {
    shuffleQuestions: false,
    shuffleOptions: false,
    allModulesLimit: 12,
  });
  assert.ok(quiz.questions.length >= 6 && quiz.questions.length <= 12);
  const coveredModules = new Set(quiz.questions.map((q) => q.moduleNumber));
  assert.ok(coveredModules.size >= 6, 'All-modules summary mode should cover multiple distinct modules');
});

test('buildSumatifQuiz handles Kolom I/II questions by converting to concise concept items with accurate answer key', () => {
  const quiz = buildSumatifQuiz('FSAR4101', 1, {
    shuffleQuestions: false,
    shuffleOptions: false,
  });
  const kolomItem = quiz.questions.find((q) => q.sourceFormat === 'kolom');
  assert.ok(kolomItem, 'FSAR4101 Modul 1 should contain converted Kolom item');
  assert.ok(kolomItem.prompt.includes('Sesuai Modul 1, konsep'));
  assert.ok(!kolomItem.prompt.includes('Kolom II:'));
  assert.equal(kolomItem.options[kolomItem.correctAnswer].length > 8, true);
});

test('calculateSumatifSummary computes exact score, counts, and progress key', () => {
  const quiz = buildSumatifQuiz('MKWN4109', 1, { shuffleQuestions: false, shuffleOptions: false });
  const answers: Record<string, 'A' | 'B' | 'C' | 'D'> = {};
  quiz.questions.forEach((q, idx) => {
    if (idx === 0) {
      answers[q.id] = q.correctAnswer;
    } else if (idx === 1) {
      answers[q.id] = q.correctAnswer === 'A' ? 'B' : 'A';
    }
  });

  const summary = calculateSumatifSummary('MKWN4109', 1, quiz.moduleLabel, quiz.questions, answers);
  assert.equal(summary.correctCount, 1);
  assert.equal(summary.wrongCount, 1);
  assert.equal(summary.unansweredCount, quiz.questions.length - 2);
  assert.equal(summary.score, Math.round((1 / quiz.questions.length) * 100));
  assert.equal(getSumatifProgressKey('MKWN4109', 1), 'MKWN4109::M1');
});
