import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateAttendanceScore,
  calculateAverageScore,
  calculateGradeBreakdown,
  calculateRequiredExamScore,
  calculateTutorialBreakdown,
  clampScore,
  GRADE_SCHEME_ORDER,
  GRADE_SCHEMES,
  TUTORIAL_INTERNAL_WEIGHTS,
} from './gradeCalculator';

test('GRADE_SCHEMES and TUTORIAL_INTERNAL_WEIGHTS total 100%', () => {
  assert.deepEqual(GRADE_SCHEME_ORDER, ['TTM', 'Tuton', 'Berpraktik', 'Praktik']);
  for (const id of GRADE_SCHEME_ORDER) {
    const scheme = GRADE_SCHEMES[id];
    assert.equal(scheme.componentWeight + scheme.examWeight, 100);
  }
  assert.equal(
    TUTORIAL_INTERNAL_WEIGHTS.attendance +
      TUTORIAL_INTERNAL_WEIGHTS.tasks +
      TUTORIAL_INTERNAL_WEIGHTS.participation,
    100
  );
});

test('clampScore bounds inputs cleanly to 0..100', () => {
  assert.equal(clampScore(-15), 0);
  assert.equal(clampScore(130), 100);
  assert.equal(clampScore(Number.NaN), 0);
  assert.equal(clampScore(82.346), 82.35);
});

test('calculateAttendanceScore calculates exact percentage out of 8 tutorial meetings', () => {
  const full = calculateAttendanceScore([true, true, true, true, true, true, true, true]);
  assert.equal(full.attendedCount, 8);
  assert.equal(full.totalMeetings, 8);
  assert.equal(full.score, 100);

  const six = calculateAttendanceScore([true, true, true, false, true, true, false, true]);
  assert.equal(six.attendedCount, 6);
  assert.equal(six.score, 75);

  const zero = calculateAttendanceScore([false, false, false, false, false, false, false, false]);
  assert.equal(zero.attendedCount, 0);
  assert.equal(zero.score, 0);
});

test('calculateAverageScore computes mean of session scores with clamping', () => {
  assert.equal(calculateAverageScore([80, 90, 100, 90, 80, 90, 100, 90]), 90);
  assert.equal(calculateAverageScore([120, -10]), 50);
  assert.equal(calculateAverageScore([]), 0);
});

test('calculateTutorialBreakdown combines 20% attendance + 50% tasks (1-3) + 30% participation accurately', () => {
  const result = calculateTutorialBreakdown({
    attendanceMeetings: [true, true, true, true, true, true, true, true], // 100 -> +20
    task1: 80,
    task2: 90,
    task3: 100, // avg 90 -> +45
    participationScore: 80, // 80 -> +24
  });

  assert.equal(result.attendedCount, 8);
  assert.equal(result.attendanceScore, 100);
  assert.equal(result.tasksAverage, 90);
  assert.equal(result.participationScore, 80);
  assert.equal(result.attendanceContribution, 20);
  assert.equal(result.tasksContribution, 45);
  assert.equal(result.participationContribution, 24);
  assert.equal(result.tutorialFinalScore, 89);

  const partial = calculateTutorialBreakdown({
    attendanceMeetings: [true, true, true, true, false, false, false, false], // 50 -> +10
    task1: 70,
    task2: 80,
    task3: 90, // avg 80 -> +40
    participationScore: 70, // 70 -> +21
  });
  assert.equal(partial.tutorialFinalScore, 71);
});

test('calculateGradeBreakdown combines Tutorial Final Score with UAS score per UT scheme', () => {
  const tutorial = calculateTutorialBreakdown({
    attendanceMeetings: [true, true, true, true, true, true, true, true], // 100 -> 20
    task1: 80,
    task2: 90,
    task3: 100, // avg 90 -> 45
    participationScore: 80, // -> 24
  }); // tutorialFinalScore = 89

  const ttm = calculateGradeBreakdown({
    schemeId: 'TTM',
    componentScore: tutorial.tutorialFinalScore,
    examScore: 75,
  });
  // (50% * 89) + (50% * 75) = 44.5 + 37.5 = 82
  assert.equal(ttm.finalScore, 82);
  assert.equal(ttm.letterGrade, 'A');

  const tuton = calculateGradeBreakdown({
    schemeId: 'Tuton',
    componentScore: tutorial.tutorialFinalScore,
    examScore: 70,
  });
  // (30% * 89) + (70% * 70) = 26.7 + 49 = 75.7
  assert.equal(tuton.finalScore, 75.7);
  assert.equal(tuton.letterGrade, 'A-');
});

test('calculateRequiredExamScore solves minimum UAS score for target grades', () => {
  const reqA = calculateRequiredExamScore({
    schemeId: 'TTM',
    componentScore: 80,
    targetFinalScore: 80,
    targetGradeLabel: 'A',
  });
  assert.equal(reqA.achievable, true);
  assert.equal(reqA.requiredExamScore, 80);

  const tutonTargetB = calculateRequiredExamScore({
    schemeId: 'Tuton',
    componentScore: 100,
    targetFinalScore: 70,
    targetGradeLabel: 'B',
  });
  assert.equal(tutonTargetB.achievable, true);
  assert.equal(tutonTargetB.requiredExamScore, 57.1);
});
