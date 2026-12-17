import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  Home,
  MinusCircle,
  RotateCcw,
  User,
  XCircle,
} from 'lucide-react';
import celebrateBadgeAnim from '../assets/lottie/celebrateBadge.json';
import { AnswersMap, CourseInfo, ProdiId, Question } from '../types/exam';
import {
  calculateExamResult,
  calculateFinalCourseGrade,
  formatRemainingTime,
} from '../utils/examLogic';
import { ReflectionSection } from './ReflectionSection';
import { DeveloperRatingSection } from './DeveloperRatingSection';
import { LottieIllustration } from './LottieIllustration';
import { RoughHighlight } from './RoughHighlight';

interface ExamResultsProps {
  course: CourseInfo;
  activeProdi: ProdiId;
  studentName: string;
  questions: Question[];
  answers: AnswersMap;
  elapsedSeconds: number;
  onRetakeExam: () => void;
  onBackHome: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'wrong' | 'unanswered';

export const ExamResults: React.FC<ExamResultsProps> = ({
  course,
  activeProdi,
  studentName,
  questions,
  answers,
  elapsedSeconds,
  onRetakeExam,
  onBackHome,
}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [componentScoreInput, setComponentScoreInput] = useState<number>(85);

  const summary = useMemo(
    () => calculateExamResult(questions, answers),
    [questions, answers]
  );

  const gradeSimulation = useMemo(
    () => calculateFinalCourseGrade(course, summary.examScore, componentScoreInput),
    [course, summary.examScore, componentScoreInput]
  );

  const filteredQuestions = useMemo(() => {
    return questions.filter((q) => {
      const chosen = answers[q.number];
      if (filter === 'correct') return chosen === q.correctAnswer;
      if (filter === 'wrong') return Boolean(chosen) && chosen !== q.correctAnswer;
      if (filter === 'unanswered') return !chosen;
      return true;
    });
  }, [questions, answers, filter]);

  return (
    <div className="min-h-screen flex flex-col text-slate-900 bg-academic-canvas transition-colors">
      {/* Header */}
      <header
        className="text-white border-b-4 transition-colors"
        style={{
          backgroundColor: 'var(--theme-header-main)',
          borderColor: 'var(--theme-accent)',
        }}
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold" style={{ color: 'var(--theme-accent)' }}>
              Hasil Simulasi Ujian Online (UO)
            </p>
            <h1 className="text-lg sm:text-xl font-bold text-white">
              {course.code} — {course.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 text-sm font-semibold text-white/90">
            <User className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
            <span>{studentName}</span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Main Score Summary Card */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-xl border border-slate-200/90 p-6 sm:p-8 surface-elevated"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100">
            <div className="flex items-start gap-4">
              <LottieIllustration animationData={celebrateBadgeAnim} className="w-14 h-14 hidden sm:block mt-1" />
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold" style={{ color: 'var(--theme-primary)' }}>
                  <Award className="w-4 h-4" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
                  <span>Rekapitulasi Hasil Pengerjaan</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                  Selamat Menyelesaikan Ujian,{' '}
                  <RoughHighlight type="underline" color="var(--theme-accent)" strokeWidth={3} delay={200}>
                    {studentName}
                  </RoughHighlight>
                </h2>
                <p className="text-sm text-slate-600 tabular-nums">
                  Waktu digunakan: {formatRemainingTime(elapsedSeconds)} · Total soal: {summary.totalQuestions} butir
                </p>
              </div>
            </div>

            <motion.div
              whileHover={{ scale: 1.03, transition: { duration: 0.16 } }}
              className="text-white rounded-xl px-6 py-4 text-center border-2 shrink-0"
              style={{
                backgroundColor: 'var(--theme-header-main)',
                borderColor: 'var(--theme-accent)',
              }}
            >
              <p className="text-xs font-semibold text-white/80">Nilai Ujian (Skala 100)</p>
              <p
                data-testid="final-exam-score"
                className="font-mono-tabular text-4xl font-extrabold mt-1"
                style={{ color: 'var(--theme-accent)' }}
              >
                {summary.examScore}
              </p>
            </motion.div>
          </div>

          {/* 4-Metric Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
            <motion.div whileHover={{ y: -3, transition: { duration: 0.15 } }} className="p-4 rounded-lg bg-emerald-50 border border-emerald-200">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Jawaban Benar</span>
              </div>
              <p data-testid="correct-count" className="font-mono-tabular text-2xl font-extrabold text-emerald-900 mt-1">
                {summary.correctCount} / {summary.totalQuestions}
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -3, transition: { duration: 0.15 } }} className="p-4 rounded-lg bg-rose-50 border border-rose-200">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                <XCircle className="w-4 h-4" aria-hidden="true" />
                <span>Jawaban Salah</span>
              </div>
              <p className="font-mono-tabular text-2xl font-extrabold text-rose-900 mt-1">
                {summary.wrongCount}
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -3, transition: { duration: 0.15 } }} className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <MinusCircle className="w-4 h-4" aria-hidden="true" />
                <span>Tidak Dijawab</span>
              </div>
              <p className="font-mono-tabular text-2xl font-extrabold text-slate-800 mt-1">
                {summary.unansweredCount}
              </p>
            </motion.div>

            <motion.div whileHover={{ y: -3, transition: { duration: 0.15 } }} className="p-4 rounded-lg bg-[#EFF6FF] border border-blue-200">
              <p className="text-xs font-semibold text-[#003B8E]">Ketepatan Jawaban</p>
              <p className="font-mono-tabular text-2xl font-extrabold text-[#002868] mt-1">
                {Math.round((summary.correctCount / summary.totalQuestions) * 100)}%
              </p>
            </motion.div>
          </div>

          {/* Primary Actions: Retake Exam & Back Home */}
          <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRetakeExam}
              className="px-6 py-3 rounded-lg font-extrabold text-sm inline-flex items-center gap-2 transition-all hover:brightness-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              style={{
                backgroundColor: 'var(--theme-accent)',
                color: 'var(--theme-accent-text)',
              }}
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Ulangi Ujian Kembali</span>
            </button>

            <button
              type="button"
              onClick={onBackHome}
              className="px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Kembali ke Halaman Awal</span>
            </button>
          </div>
        </motion.section>

        {/* Weighted Final Grade Simulator (50/50 TTM or 60/40 Praktik) */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="text-lg font-bold text-[#002868]">
                Simulasi Nilai Akhir Mata Kuliah ({course.code})
              </h3>
              <p className="text-sm text-slate-600">
                Bobot resmi: {course.practiceOrTtmWeight}% {course.componentLabel} + {course.examWeight}% Nilai Ujian
              </p>
            </div>
            <span className="font-mono-tabular text-sm font-bold text-[#003B8E]">
              Kategori: {course.category}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            <div className="md:col-span-2 space-y-2">
              <div className="flex items-center justify-between text-sm">
                <label htmlFor="component-score-slider" className="font-semibold text-slate-800">
                  Perkiraan {course.componentLabel} Anda ({course.practiceOrTtmWeight}%)
                </label>
                <span className="font-mono-tabular font-bold text-[#003B8E]">
                  {componentScoreInput}
                </span>
              </div>
              <input
                id="component-score-slider"
                type="range"
                min={0}
                max={100}
                value={componentScoreInput}
                onChange={(e) => setComponentScoreInput(Number(e.target.value))}
                className="w-full accent-[#003B8E] cursor-pointer"
              />
              <p className="text-xs text-slate-500 tabular-nums">
                Perhitungan: ({componentScoreInput} × {course.practiceOrTtmWeight}%) + ({summary.examScore} × {course.examWeight}%) = {gradeSimulation.finalScore}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#F4F7FB] border border-slate-200 text-center">
              <p className="text-xs font-semibold text-slate-500">Proyeksi Nilai Akhir</p>
              <div className="flex items-baseline justify-center gap-2 mt-1">
                <span className="font-mono-tabular text-3xl font-extrabold text-[#002868]">
                  {gradeSimulation.finalScore}
                </span>
                <span className="font-mono-tabular text-xl font-extrabold text-[#003B8E]">
                  ({gradeSimulation.letterGrade})
                </span>
              </div>
              <p className="text-xs font-medium text-slate-600 mt-0.5">
                {gradeSimulation.predicate}
              </p>
            </div>
          </div>
        </section>

        {/* Kolom Refleksi Peserta & Rating untuk Pengembang */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          <ReflectionSection
            studentName={studentName}
            defaultCourseLabel={`${course.code} — ${course.title}`}
            examScore={summary.examScore}
          />
          <DeveloperRatingSection
            studentName={studentName}
            activeProdi={activeProdi}
          />
        </div>

        {/* Detailed Question Review */}
        <section className="bg-white rounded-xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-[#002868]">
                Tinjauan Jawaban &amp; Pembahasan ({questions.length} Butir)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed prose-justify">
                Periksa kembali setiap jawaban beserta kunci dan pembahasan materi BMP.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'all', label: `Semua (${summary.totalQuestions})` },
                  { id: 'correct', label: `Benar (${summary.correctCount})` },
                  { id: 'wrong', label: `Salah (${summary.wrongCount})` },
                  { id: 'unanswered', label: `Kosong (${summary.unansweredCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab.id
                      ? 'bg-white text-[#002868] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredQuestions.length === 0 ? (
              <p className="py-8 text-center text-sm text-slate-500">
                Tidak ada butir soal pada kategori filter ini.
              </p>
            ) : (
              filteredQuestions.map((q) => {
                const chosen = answers[q.number];
                const isCorrect = chosen === q.correctAnswer;
                const isEmpty = !chosen;

                return (
                  <article key={q.id} className="py-5 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono-tabular font-bold text-[#003B8E]">
                          Soal {q.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{q.module}</span>
                      </div>

                      {isEmpty ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500">
                          <MinusCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Tidak Dijawab</span>
                        </span>
                      ) : isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Benar</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700">
                          <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Salah</span>
                        </span>
                      )}
                    </div>

                    <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed whitespace-pre-line prose-justify">
                      {q.prompt}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                      <div
                        className={`p-3 rounded-lg border leading-relaxed prose-justify ${
                          isEmpty
                            ? 'bg-slate-50 border-slate-200 text-slate-600'
                            : isCorrect
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            : 'bg-rose-50 border-rose-200 text-rose-900'
                        }`}
                      >
                        <span className="font-bold">Jawaban Anda: </span>
                        {chosen ? `${chosen}. ${q.options[chosen]}` : 'Belum dipilih'}
                      </div>

                      <div className="p-3 rounded-lg border bg-emerald-50/70 border-emerald-200 text-emerald-950 leading-relaxed prose-justify">
                        <span className="font-bold">Kunci Jawaban: </span>
                        {q.correctAnswer}. {q.options[q.correctAnswer]}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed prose-justify bg-[#F4F7FB] p-3 rounded-lg">
                      <strong className="text-slate-800">Pembahasan:</strong> {q.explanation}
                    </p>
                  </article>
                );
              })
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
