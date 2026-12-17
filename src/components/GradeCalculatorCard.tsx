import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Calculator,
  CalendarCheck2,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  MessageSquareText,
  RotateCcw,
  Target,
} from 'lucide-react';
import { CourseCategory } from '../types/exam';
import {
  calculateAverageScore,
  calculateGradeBreakdown,
  calculateRequiredExamScore,
  calculateTutorialBreakdown,
  clampScore,
  GRADE_SCHEME_ORDER,
  GRADE_SCHEMES,
} from '../utils/gradeCalculator';

interface GradeCalculatorCardProps {
  selectedScheme: CourseCategory;
  onSelectScheme: (scheme: CourseCategory) => void;
}

const DEFAULT_ATTENDANCE: boolean[] = [true, true, true, true, true, true, true, true];
const DEFAULT_PARTICIPATION_SESSIONS: number[] = [85, 85, 90, 85, 90, 85, 90, 88];

export const GradeCalculatorCard: React.FC<GradeCalculatorCardProps> = ({
  selectedScheme,
  onSelectScheme,
}) => {
  // Bagian A: Nilai Tutorial
  const [attendanceMeetings, setAttendanceMeetings] = useState<boolean[]>(DEFAULT_ATTENDANCE);
  const [task1, setTask1] = useState<number>(85);
  const [task2, setTask2] = useState<number>(88);
  const [task3, setTask3] = useState<number>(90);
  const [participationMode, setParticipationMode] = useState<'summary' | 'sessions'>('summary');
  const [participationSummary, setParticipationSummary] = useState<number>(86);
  const [participationSessions, setParticipationSessions] = useState<number[]>(
    DEFAULT_PARTICIPATION_SESSIONS
  );

  // Bagian B: Nilai UAS
  const [examScore, setExamScore] = useState<number>(80);

  const effectiveParticipation = useMemo(
    () =>
      participationMode === 'sessions'
        ? calculateAverageScore(participationSessions)
        : participationSummary,
    [participationMode, participationSessions, participationSummary]
  );

  const tutorial = useMemo(
    () =>
      calculateTutorialBreakdown({
        attendanceMeetings,
        task1,
        task2,
        task3,
        participationScore: effectiveParticipation,
      }),
    [attendanceMeetings, task1, task2, task3, effectiveParticipation]
  );

  const breakdown = useMemo(
    () =>
      calculateGradeBreakdown({
        schemeId: selectedScheme,
        componentScore: tutorial.tutorialFinalScore,
        examScore,
      }),
    [selectedScheme, tutorial.tutorialFinalScore, examScore]
  );

  const targetB = useMemo(
    () =>
      calculateRequiredExamScore({
        schemeId: selectedScheme,
        componentScore: tutorial.tutorialFinalScore,
        targetFinalScore: 70,
        targetGradeLabel: 'B',
      }),
    [selectedScheme, tutorial.tutorialFinalScore]
  );

  const targetA = useMemo(
    () =>
      calculateRequiredExamScore({
        schemeId: selectedScheme,
        componentScore: tutorial.tutorialFinalScore,
        targetFinalScore: 80,
        targetGradeLabel: 'A',
      }),
    [selectedScheme, tutorial.tutorialFinalScore]
  );

  const toggleMeeting = (index: number) => {
    setAttendanceMeetings((prev) => prev.map((val, i) => (i === index ? !val : val)));
  };

  const handleSessionScoreChange = (index: number, raw: string) => {
    const parsed = raw === '' ? 0 : Number(raw);
    if (Number.isNaN(parsed)) return;
    const clamped = clampScore(parsed);
    setParticipationSessions((prev) => prev.map((v, i) => (i === index ? clamped : v)));
  };

  const handleNumberInput = (
    rawValue: string,
    setter: React.Dispatch<React.SetStateAction<number>>
  ) => {
    if (rawValue === '') {
      setter(0);
      return;
    }
    const parsed = Number(rawValue);
    if (!Number.isNaN(parsed)) {
      setter(clampScore(parsed));
    }
  };

  const handleResetAll = () => {
    setAttendanceMeetings(DEFAULT_ATTENDANCE);
    setTask1(85);
    setTask2(88);
    setTask3(90);
    setParticipationMode('summary');
    setParticipationSummary(86);
    setParticipationSessions(DEFAULT_PARTICIPATION_SESSIONS);
    setExamScore(80);
  };

  const applyOptimalPreset = () => {
    setAttendanceMeetings([true, true, true, true, true, true, true, true]);
    setTask1(92);
    setTask2(94);
    setTask3(95);
    setParticipationMode('summary');
    setParticipationSummary(92);
    setParticipationSessions([92, 92, 92, 92, 92, 92, 92, 92]);
    setExamScore(84);
  };

  const isPurePracticum = breakdown.scheme.examWeight === 0;

  return (
    <section
      id="kalkulator-nilai"
      data-testid="grade-calculator-card"
      aria-labelledby="grade-calculator-heading"
      className="panel-theme-card rounded-xl border p-5 sm:p-6 lg:p-7 surface-elevated mb-8 space-y-7"
    >
      {/* Calculator Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-300/50">
        <div>
          <div
            className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide mb-1"
            style={{ color: 'var(--theme-secondary)' }}
          >
            <Calculator className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Simulasi Interaktif Nilai Tutorial &amp; UAS</span>
          </div>
          <h2
            id="grade-calculator-heading"
            className="font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug"
          >
            Kalkulator Nilai Tutorial &amp; Nilai Akhir Mata Kuliah
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed prose-justify">
            Hitung komponen <strong className="text-slate-800">A. Nilai Tutorial</strong> (Kehadiran 8 pertemuan, Tugas 1–3, Partisipasi Aktif) lalu gabungkan langsung dengan <strong className="text-slate-800">B. Nilai UAS</strong>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            data-testid="calc-preset-optimal"
            onClick={applyOptimalPreset}
            className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition-colors whitespace-nowrap cursor-pointer"
          >
            Simulasi Target A
          </button>
          <button
            type="button"
            data-testid="calc-reset-btn"
            onClick={handleResetAll}
            className="px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Nilai</span>
          </button>
        </div>
      </div>

      {/* =========================================================
          BAGIAN A: KALKULATOR NILAI TUTORIAL
         ========================================================= */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <span
              className="w-6 h-6 rounded-md text-white font-mono-tabular text-xs font-extrabold inline-flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              A
            </span>
            <span>Nilai Tutorial (Kehadiran, Tugas 1–3 &amp; Partisipasi Aktif)</span>
          </h3>
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            Bobot internal UT: 20% Kehadiran · 50% Tugas · 30% Partisipasi
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          {/* A1: Kehadiran 8 Kali Pertemuan (20%) */}
          <div className="rounded-xl border border-blue-200/90 bg-gradient-to-br from-[#EFF6FF] to-[#E0ECFF] p-4 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <CalendarCheck2
                    className="w-4 h-4 shrink-0"
                    style={{ color: 'var(--theme-primary)' }}
                    aria-hidden="true"
                  />
                  <span>1. Nilai Kehadiran (20%)</span>
                </div>
                <button
                  type="button"
                  data-testid="calc-attend-all-btn"
                  onClick={() => setAttendanceMeetings([true, true, true, true, true, true, true, true])}
                  className="text-[11px] font-bold underline underline-offset-2 cursor-pointer shrink-0"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  Hadir 8/8
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed prose-justify">
                Klik pertemuan 1–8 untuk menandai kehadiran Anda pada sesi tutorial:
              </p>

              <div
                role="group"
                aria-label="Kehadiran 8 Kali Pertemuan"
                className="grid grid-cols-4 gap-2"
              >
                {attendanceMeetings.map((present, idx) => (
                  <button
                    key={idx}
                    type="button"
                    data-testid={`calc-meeting-${idx + 1}`}
                    aria-pressed={present}
                    aria-label={`Pertemuan ${idx + 1}: ${present ? 'Hadir' : 'Tidak Hadir'}`}
                    onClick={() => toggleMeeting(idx)}
                    className={`min-h-[42px] rounded-lg border text-xs font-mono-tabular font-bold transition-colors cursor-pointer flex flex-col items-center justify-center ${
                      present
                        ? 'text-white border-transparent shadow-xs'
                        : 'bg-white border-slate-300 text-slate-500 hover:border-slate-400'
                    }`}
                    style={present ? { backgroundColor: 'var(--theme-primary)' } : undefined}
                  >
                    <span>P{idx + 1}</span>
                    <span className="text-[10px] font-sans font-semibold opacity-90">
                      {present ? 'Hadir' : 'Absen'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs tabular-nums">
              <span className="text-slate-600">
                Hadir{' '}
                <strong data-testid="calc-attended-count" className="text-slate-900">
                  {tutorial.attendedCount}/8
                </strong>{' '}
                (Skor: <strong data-testid="calc-attendance-score">{tutorial.attendanceScore}</strong>)
              </span>
              <span
                data-testid="calc-attendance-contrib"
                className="font-mono-tabular font-extrabold"
                style={{ color: 'var(--theme-primary)' }}
              >
                +{tutorial.attendanceContribution}
              </span>
            </div>
          </div>

          {/* A2: Nilai Tugas Tutorial 1, 2, 3 (50%) */}
          <div className="rounded-xl border border-teal-200/90 bg-gradient-to-br from-[#F0FDFA] to-[#DCFAF2] p-4 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <ClipboardList
                  className="w-4 h-4 shrink-0"
                  style={{ color: 'var(--theme-secondary)' }}
                  aria-hidden="true"
                />
                <span>2. Nilai Tugas Tutorial 1, 2 &amp; 3 (50%)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed prose-justify">
                Masukkan skor Tugas Tutorial ke-1 (Sesi 3), ke-2 (Sesi 5), dan ke-3 (Sesi 7):
              </p>

              <div className="space-y-2.5">
                {[
                  { id: 'task-1', label: 'Tugas Tutorial 1', val: task1, setter: setTask1 },
                  { id: 'task-2', label: 'Tugas Tutorial 2', val: task2, setter: setTask2 },
                  { id: 'task-3', label: 'Tugas Tutorial 3', val: task3, setter: setTask3 },
                ].map((item) => (
                  <div key={item.id} className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor={`calc-${item.id}`}
                        className="text-xs font-semibold text-slate-800"
                      >
                        {item.label}
                      </label>
                      <input
                        id={`calc-${item.id}`}
                        data-testid={`calc-${item.id}`}
                        type="number"
                        min={0}
                        max={100}
                        step="0.5"
                        value={item.val}
                        onChange={(e) => handleNumberInput(e.target.value, item.setter)}
                        className="w-20 px-2.5 py-1 rounded-md border border-slate-300 bg-white font-mono-tabular text-xs sm:text-sm font-bold text-right text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-700"
                      />
                    </div>
                    <input
                      aria-label={`Slider ${item.label}`}
                      type="range"
                      min={0}
                      max={100}
                      step={1}
                      value={item.val}
                      onChange={(e) => item.setter(Number(e.target.value))}
                      className="w-full cursor-pointer"
                      style={{ accentColor: 'var(--theme-secondary)' }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs tabular-nums">
              <span className="text-slate-600">
                Rata-rata Tugas:{' '}
                <strong data-testid="calc-tasks-avg" className="text-slate-900">
                  {tutorial.tasksAverage}
                </strong>
              </span>
              <span
                data-testid="calc-tasks-contrib"
                className="font-mono-tabular font-extrabold"
                style={{ color: 'var(--theme-secondary)' }}
              >
                +{tutorial.tasksContribution}
              </span>
            </div>
          </div>

          {/* A3: Nilai Partisipasi Aktif / Diskusi (30%) */}
          <div className="rounded-xl border border-indigo-200/90 bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] p-4 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <MessageSquareText className="w-4 h-4 shrink-0 text-[#3730A3]" aria-hidden="true" />
                  <span>3. Partisipasi Aktif (30%)</span>
                </div>
                <button
                  type="button"
                  data-testid="calc-toggle-sessions-btn"
                  onClick={() =>
                    setParticipationMode((prev) => (prev === 'summary' ? 'sessions' : 'summary'))
                  }
                  className="text-[11px] font-bold text-[#3730A3] underline underline-offset-2 cursor-pointer shrink-0"
                >
                  {participationMode === 'summary' ? 'Rinci 8 Sesi' : 'Mode Rata-rata'}
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed prose-justify">
                Keaktifan diskusi, memberi tanggapan, menjawab, atau menambahkan jawaban:
              </p>

              {participationMode === 'summary' ? (
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="calc-participation-input"
                      className="text-xs font-semibold text-slate-800"
                    >
                      Nilai Partisipasi / Diskusi
                    </label>
                    <input
                      id="calc-participation-input"
                      data-testid="calc-participation-input"
                      type="number"
                      min={0}
                      max={100}
                      step="0.5"
                      value={participationSummary}
                      onChange={(e) => handleNumberInput(e.target.value, setParticipationSummary)}
                      className="w-20 px-2.5 py-1.5 rounded-md border border-slate-300 bg-white font-mono-tabular text-xs sm:text-sm font-bold text-right text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600/25 focus:border-indigo-700"
                    />
                  </div>
                  <input
                    aria-label="Slider Nilai Partisipasi Aktif"
                    data-testid="calc-participation-slider"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={participationSummary}
                    onChange={(e) => setParticipationSummary(Number(e.target.value))}
                    className="w-full cursor-pointer accent-[#3730A3]"
                  />
                  <p className="text-[11px] text-slate-500 leading-relaxed prose-justify">
                    Tips: Aktif menanggapi diskusi di semua sesi (1–8) mendorong skor diskusi hingga 85–100.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2 pt-1">
                  {participationSessions.map((score, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <label
                        htmlFor={`calc-disc-${idx + 1}`}
                        className="block text-[10px] font-mono-tabular font-bold text-slate-600"
                      >
                        Sesi {idx + 1}
                      </label>
                      <input
                        id={`calc-disc-${idx + 1}`}
                        data-testid={`calc-disc-${idx + 1}`}
                        type="number"
                        min={0}
                        max={100}
                        value={score}
                        onChange={(e) => handleSessionScoreChange(idx, e.target.value)}
                        className="w-full px-1.5 py-1 rounded-md border border-slate-300 bg-white font-mono-tabular text-xs font-bold text-center text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600/25"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs tabular-nums">
              <span className="text-slate-600">
                Rata-rata Diskusi:{' '}
                <strong data-testid="calc-participation-score" className="text-slate-900">
                  {tutorial.participationScore}
                </strong>
              </span>
              <span
                data-testid="calc-participation-contrib"
                className="font-mono-tabular font-extrabold text-[#3730A3]"
              >
                +{tutorial.participationContribution}
              </span>
            </div>
          </div>
        </div>

        {/* A4: Akumulasi Nilai Akhir Tutorial */}
        <div
          className="rounded-xl border p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--theme-tint-bg)',
            borderColor: 'var(--theme-tint-border)',
          }}
        >
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--theme-primary)' }}>
              4. Nilai Akhir Tutorial (Akumulasi Kehadiran + Tugas 1–3 + Partisipasi)
            </p>
            <p
              data-testid="calc-tutorial-formula"
              className="font-mono-tabular text-xs sm:text-sm font-semibold text-slate-800 break-words"
            >
              {tutorial.formulaSubstitution}
            </p>
          </div>

          <div className="flex items-baseline gap-2 shrink-0 md:text-right">
            <span className="text-xs font-semibold text-slate-600">Nilai Akhir Tutorial:</span>
            <span
              data-testid="calc-tutorial-final"
              className="font-mono-tabular text-2xl sm:text-3xl font-extrabold"
              style={{ color: 'var(--theme-primary)' }}
            >
              {tutorial.tutorialFinalScore}
            </span>
            <span className="text-xs font-semibold text-slate-500">/ 100</span>
          </div>
        </div>
      </div>

      {/* =========================================================
          BAGIAN B: NILAI UAS & PROYEKSI NILAI AKHIR MATA KULIAH
         ========================================================= */}
      <div className="pt-5 border-t border-slate-200 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 flex items-center gap-2">
            <span
              className="w-6 h-6 rounded-md text-white font-mono-tabular text-xs font-extrabold inline-flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--theme-secondary)' }}
            >
              B
            </span>
            <span>Nilai UAS &amp; Proyeksi Nilai Akhir Mata Kuliah</span>
          </h3>
          <span className="text-xs text-slate-600">
            Nilai Akhir Tutorial dari Bagian A otomatis masuk ke perhitungan akhir
          </span>
        </div>

        {/* Interactive Course Weight Scheme Selector */}
        <div>
          <p className="text-xs font-bold text-slate-700 mb-2">
            Pilih Skema Mata Kuliah (Bobot Tutorial vs UAS):
          </p>
          <div
            role="group"
            aria-label="Pilih Skema Pembobotan Mata Kuliah"
            className="grid grid-cols-2 lg:grid-cols-4 gap-2.5"
          >
            {GRADE_SCHEME_ORDER.map((id) => {
              const scheme = GRADE_SCHEMES[id];
              const isActive = selectedScheme === id;
              return (
                <button
                  key={id}
                  type="button"
                  data-testid={`calc-scheme-${id}`}
                  aria-pressed={isActive}
                  onClick={() => onSelectScheme(id)}
                  className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-center ${
                    isActive
                      ? 'shadow-xs ring-1'
                      : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-white hover:border-slate-300'
                  }`}
                  style={
                    isActive
                      ? {
                          backgroundColor: scheme.tintBg,
                          borderColor: scheme.accentHex,
                          color: scheme.accentHex,
                        }
                      : undefined
                  }
                >
                  <span className="text-xs sm:text-sm font-extrabold whitespace-nowrap truncate">
                    {scheme.shortLabel}
                  </span>
                  <span className="text-[11px] font-medium opacity-80 truncate">
                    {scheme.componentWeight}% Tutorial · {scheme.examWeight}% UAS
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Stage: UAS Input Left + Final Grade Result Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 space-y-4 flex flex-col justify-between">
            {/* Read-only synced Tutorial Card */}
            <div className="p-4 rounded-xl border border-slate-300/60 bg-white/75 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 shrink-0" style={{ color: breakdown.scheme.accentHex }} aria-hidden="true" />
                  <span>{breakdown.scheme.componentLabel} ({breakdown.scheme.componentWeight}%)</span>
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Otomatis dari hasil Bagian A:{' '}
                  <strong className="font-mono-tabular text-slate-800">{tutorial.tutorialFinalScore}</strong>
                </p>
              </div>
              <span
                data-testid="calc-component-contrib"
                className="font-mono-tabular text-base font-extrabold shrink-0"
                style={{ color: breakdown.scheme.accentHex }}
              >
                +{breakdown.componentContribution} poin
              </span>
            </div>

            {/* Interactive UAS Score Input */}
            <div
              className={`p-4 rounded-xl border space-y-3 transition-colors ${
                isPurePracticum
                  ? 'border-amber-200 bg-amber-50/75 opacity-85'
                  : 'border-amber-200/80 bg-gradient-to-br from-[#FFFBEB]/85 to-[#FEF3C7]/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="calc-exam-input"
                  className="text-sm font-bold text-slate-900"
                >
                  {breakdown.scheme.examLabel} ({breakdown.scheme.examWeight}%)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="calc-exam-input"
                    data-testid="calc-exam-input"
                    type="number"
                    min={0}
                    max={100}
                    step="0.5"
                    disabled={isPurePracticum}
                    value={isPurePracticum ? 0 : examScore}
                    onChange={(e) => handleNumberInput(e.target.value, setExamScore)}
                    className="w-20 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono-tabular text-sm font-extrabold text-right text-slate-900 disabled:bg-slate-100 disabled:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-600/25 focus:border-amber-700"
                  />
                  <span className="text-xs font-semibold text-slate-500">/ 100</span>
                </div>
              </div>

              <input
                aria-label={`Slider ${breakdown.scheme.examLabel}`}
                data-testid="calc-exam-slider"
                type="range"
                min={0}
                max={100}
                step={1}
                disabled={isPurePracticum}
                value={isPurePracticum ? 0 : examScore}
                onChange={(e) => setExamScore(Number(e.target.value))}
                className="w-full cursor-pointer disabled:cursor-not-allowed accent-[#D97706]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 tabular-nums">
                <span>
                  {isPurePracticum
                    ? 'Mata kuliah Praktik Murni tidak memiliki Ujian/UAS (0%).'
                    : `Setara ~${breakdown.estimatedCorrectQuestions}/50 soal UO benar`}
                </span>
                <span
                  data-testid="calc-exam-contrib"
                  className="font-mono-tabular font-bold text-[#B45309]"
                >
                  +{breakdown.examContribution} poin
                </span>
              </div>
            </div>

            {/* Live Final Substitution Strip */}
            <div
              className="p-3.5 rounded-xl border text-xs sm:text-sm"
              style={{
                backgroundColor: breakdown.scheme.tintBg,
                borderColor: breakdown.scheme.tintBorder,
              }}
            >
              <p className="font-bold text-slate-800 mb-1">
                Rumus Nilai Akhir ({breakdown.scheme.title}):
              </p>
              <p
                data-testid="calc-formula-readout"
                className="font-mono-tabular text-xs sm:text-sm font-bold text-slate-900 break-words"
              >
                {breakdown.formulaSubstitution}
              </p>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="lg:col-span-6 rounded-xl border border-slate-300/65 bg-white/75 p-5 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Hasil Proyeksi Nilai Akhir Mata Kuliah
                  </p>
                  <div className="flex items-baseline gap-2.5 mt-1">
                    <motion.span
                      key={breakdown.finalScore}
                      initial={{ scale: 0.96, opacity: 0.7 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.16 }}
                      data-testid="calc-final-score"
                      className="font-mono-tabular text-4xl sm:text-[42px] font-extrabold tracking-tight leading-none"
                      style={{ color: breakdown.scheme.accentHex }}
                    >
                      {breakdown.finalScore}
                    </motion.span>
                    <span className="text-xs font-semibold text-slate-500">/ 100</span>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-xs font-semibold text-slate-500">Huruf Mutu</p>
                  <p
                    data-testid="calc-letter-grade"
                    className="font-mono-tabular text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5"
                  >
                    {breakdown.letterGrade}
                  </p>
                  <p className="text-xs font-bold text-slate-700">{breakdown.predicate}</p>
                </div>
              </div>

              <div
                className={`px-3.5 py-2.5 rounded-lg border flex items-center gap-2 text-xs font-bold ${
                  breakdown.isPassed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                {breakdown.isPassed ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" aria-hidden="true" />
                )}
                <span>{breakdown.statusLabel}</span>
              </div>

              {/* Stacked Contribution Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 tabular-nums">
                  <span>Komposisi Nilai Akhir (Skala 100)</span>
                  <span>{breakdown.finalScore} poin tercapai</span>
                </div>
                <div
                  className="h-3 w-full rounded-full bg-slate-200 overflow-hidden flex"
                  aria-hidden="true"
                >
                  <div
                    className="h-full transition-all duration-200"
                    style={{
                      width: `${breakdown.componentContribution}%`,
                      backgroundColor: breakdown.scheme.accentHex,
                    }}
                  />
                  {breakdown.examContribution > 0 && (
                    <div
                      className="h-full transition-all duration-200"
                      style={{
                        width: `${breakdown.examContribution}%`,
                        backgroundColor: '#D97706',
                      }}
                    />
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-xs shrink-0"
                      style={{ backgroundColor: breakdown.scheme.accentHex }}
                      aria-hidden="true"
                    />
                    Nilai Tutorial: {breakdown.componentContribution}
                  </span>
                  {!isPurePracticum && (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-xs shrink-0"
                        style={{ backgroundColor: '#D97706' }}
                        aria-hidden="true"
                      />
                      Nilai UAS: {breakdown.examContribution}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Target Solver */}
            <div className="pt-4 border-t border-slate-200 space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Target className="w-4 h-4 shrink-0" style={{ color: 'var(--theme-primary)' }} aria-hidden="true" />
                <span>Target Minimal UAS (Berdasarkan Nilai Tutorial {tutorial.tutorialFinalScore})</span>
              </div>
              <div className="space-y-1.5 text-xs text-slate-700">
                <p className="leading-relaxed prose-justify">
                  <strong className="text-slate-900">Target Nilai A (≥80):</strong>{' '}
                  <span data-testid="calc-target-a">{targetA.summaryText}</span>
                </p>
                <p className="leading-relaxed prose-justify">
                  <strong className="text-slate-900">Target Nilai B (≥70):</strong>{' '}
                  <span data-testid="calc-target-b">{targetB.summaryText}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
