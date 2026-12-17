import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  User,
  XCircle,
} from 'lucide-react';
import { AnswersMap, CourseInfo, OptionKey, Question } from '../types/exam';
import {
  EXAM_DURATION_SECONDS,
  formatRemainingTime,
  OPTION_KEYS,
} from '../utils/examLogic';

interface ExamRunnerProps {
  course: CourseInfo;
  studentName: string;
  questions: Question[];
  answers: AnswersMap;
  onSelectAnswer: (questionNumber: number, option: OptionKey) => void;
  onFinishExam: (elapsedSeconds: number) => void;
}

export const ExamRunner: React.FC<ExamRunnerProps> = ({
  course,
  studentName,
  questions,
  answers,
  onSelectAnswer,
  onFinishExam,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(EXAM_DURATION_SECONDS);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (remainingSeconds === 0) {
      onFinishExam(EXAM_DURATION_SECONDS);
    }
  }, [remainingSeconds, onFinishExam]);

  const currentQuestion = questions[currentIndex];
  const selectedOption = answers[currentQuestion.number];
  const isAnswered = Boolean(selectedOption);
  const isSelectedCorrect = selectedOption === currentQuestion.correctAnswer;

  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.number] === q.correctAnswer).length;
  const wrongCount = answeredCount - correctCount;
  const isTimeLow = remainingSeconds <= 300; // <= 5 minutes

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    }
  };

  const handleFinish = () => {
    const elapsed = EXAM_DURATION_SECONDS - remainingSeconds;
    onFinishExam(elapsed);
  };

  return (
    <div className="min-h-screen flex flex-col text-slate-900 bg-academic-canvas transition-colors">
      {/* Compact Sticky Exam Header */}
      <header
        className="sticky top-0 z-30 text-white border-b-4 shadow-sm transition-colors"
        style={{
          backgroundColor: 'var(--theme-header-main)',
          borderColor: 'var(--theme-accent)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-white/80 truncate">
              <span className="font-mono-tabular font-bold" style={{ color: 'var(--theme-accent)' }}>
                {course.code}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{course.title}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-semibold text-white truncate">
              <User className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
              <span className="truncate">{studentName}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <div
              aria-label={`Sisa waktu ${formatRemainingTime(remainingSeconds)}`}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg font-mono-tabular text-sm sm:text-base font-bold ${
                isTimeLow ? 'bg-rose-600 text-white' : 'border'
              }`}
              style={
                isTimeLow
                  ? undefined
                  : {
                      backgroundColor: 'var(--theme-header-top)',
                      color: 'var(--theme-accent)',
                      borderColor: 'var(--theme-header-border)',
                    }
              }
            >
              <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span data-testid="exam-timer">{formatRemainingTime(remainingSeconds)}</span>
            </div>

            <button
              type="button"
              data-testid="finish-exam-header-btn"
              onClick={handleFinish}
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-extrabold flex items-center gap-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-red-400/50 shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Flag className="w-3.5 h-3.5 text-white fill-white/90 shrink-0" aria-hidden="true" />
              <span>Selesai Ujian</span>
            </button>
          </div>
        </div>
        {/* Lightweight compositor-only exam progress indicator */}
        <div className="h-1 w-full bg-black/20 overflow-hidden" aria-hidden="true">
          <div
            className="h-full w-full origin-left transition-transform duration-300 ease-out"
            style={{
              backgroundColor: 'var(--theme-accent)',
              transform: `scaleX(${Math.max(0.02, answeredCount / questions.length)})`,
            }}
          />
        </div>
      </header>

      {/* Main 2-Zone Exam Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
        {/* Left: Question Stage */}
        <section
          aria-label={`Soal Nomor ${currentQuestion.number}`}
          className="bg-white rounded-xl border border-slate-200/90 p-5 sm:p-8 surface-elevated"
        >
          {/* Question Meta Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2.5">
              <span className="font-mono-tabular text-sm font-extrabold text-[#003B8E] whitespace-nowrap shrink-0">
                Soal {currentQuestion.number} / {questions.length}
              </span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span className="text-xs sm:text-sm font-medium text-slate-500">
                {currentQuestion.module}
              </span>
            </div>

            {isAnswered && (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                  isSelectedCorrect ? 'text-emerald-700' : 'text-rose-700'
                }`}
              >
                {isSelectedCorrect ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Jawaban Benar</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Jawaban Salah</span>
                  </>
                )}
              </span>
            )}
          </div>

          {/* Question Prompt */}
          <div className="py-6">
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 leading-relaxed whitespace-pre-line prose-justify">
              {currentQuestion.prompt}
            </h2>
          </div>

          {/* 5 Multiple-Choice Options A - E */}
          <div className="space-y-3" role="group" aria-label="Pilihan Jawaban">
            {OPTION_KEYS.map((optionKey) => {
              const optionText = currentQuestion.options[optionKey];
              const isChosen = selectedOption === optionKey;
              const isCorrectOption = currentQuestion.correctAnswer === optionKey;

              let containerClass =
                'border-slate-200 bg-white hover:border-[#003B8E] hover:bg-[#EFF6FF]/50 text-slate-800';
              let badgeClass = 'bg-slate-100 text-slate-700 border-slate-200';
              let statusLabel: React.ReactNode = null;

              if (isAnswered) {
                if (isChosen && isCorrectOption) {
                  // Chosen and correct -> Green
                  containerClass =
                    'border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-600';
                  badgeClass = 'bg-emerald-600 text-white border-emerald-600';
                  statusLabel = (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Benar</span>
                    </span>
                  );
                } else if (isChosen && !isCorrectOption) {
                  // Chosen and wrong -> Red
                  containerClass =
                    'border-rose-600 bg-rose-50 text-rose-950 ring-1 ring-rose-600';
                  badgeClass = 'bg-rose-600 text-white border-rose-600';
                  statusLabel = (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 shrink-0">
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Salah</span>
                    </span>
                  );
                } else if (!isSelectedCorrect && isCorrectOption) {
                  // Reveal correct key gently in green when user answered wrong
                  containerClass =
                    'border-emerald-500 bg-emerald-50/50 text-emerald-950';
                  badgeClass = 'bg-emerald-600 text-white border-emerald-600';
                  statusLabel = (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Kunci</span>
                    </span>
                  );
                } else {
                  containerClass = 'border-slate-200 bg-slate-50/60 text-slate-500';
                  badgeClass = 'bg-slate-100 text-slate-400 border-slate-200';
                }
              }

              return (
                <button
                  key={optionKey}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => onSelectAnswer(currentQuestion.number, optionKey)}
                  aria-pressed={isChosen}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-start justify-between gap-3 ${containerClass} ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003B8E]`}
                >
                  <div className="flex items-start gap-3.5 min-w-0 flex-1">
                    <span
                      className={`font-mono-tabular w-8 h-8 rounded-lg border text-sm font-bold flex items-center justify-center shrink-0 transition-colors ${badgeClass}`}
                    >
                      {optionKey}
                    </span>
                    <span className="text-sm sm:text-base leading-relaxed pt-0.5 flex-1 prose-justify">
                      {optionText}
                    </span>
                  </div>
                  {statusLabel && <div className="pt-1">{statusLabel}</div>}
                </button>
              );
            })}
          </div>

          {/* Immediate Feedback Explanation Note when Answered */}
          {isAnswered && (
            <div
              className={`mt-5 p-4 rounded-lg border text-sm leading-relaxed ${
                isSelectedCorrect
                  ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                  : 'bg-rose-50/70 border-rose-200 text-rose-950'
              }`}
            >
              <p className="font-bold mb-1">
                {isSelectedCorrect
                  ? 'Tepat! Jawaban Anda benar.'
                  : `Kurang tepat. Kunci jawaban yang benar adalah ${currentQuestion.correctAnswer}.`}
              </p>
              <p className="text-slate-700 prose-justify">{currentQuestion.explanation}</p>
            </div>
          )}

          {/* Previous / Next Question Navigation Panel */}
          <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`px-5 py-3 rounded-lg border font-semibold text-sm inline-flex items-center gap-2 transition-colors ${
                currentIndex === 0
                  ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'border-slate-300 bg-white hover:bg-slate-50 text-slate-800 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Soal Sebelumnya</span>
            </button>

            <div className="flex items-center gap-3">
              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-5 py-3 rounded-lg text-white font-semibold text-sm inline-flex items-center gap-2 transition-all hover:brightness-110 cursor-pointer"
                  style={{ backgroundColor: 'var(--theme-primary)' }}
                >
                  <span>Soal Selanjutnya</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="finish-exam-next-btn"
                  onClick={handleFinish}
                  className="px-6 py-3 rounded-lg font-extrabold text-sm inline-flex items-center gap-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-red-700/80 shadow-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
                >
                  <Flag className="w-4 h-4 text-white fill-white/90 shrink-0" aria-hidden="true" />
                  <span>Selesai Ujian</span>
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Right: Question Navigator Grid & Progress */}
        <aside className="bg-white rounded-xl border border-slate-200/90 p-5 surface-elevated lg:sticky lg:top-24 space-y-5">
          <div>
            <h3 className="text-sm font-bold" style={{ color: 'var(--theme-primary)' }}>
              Daftar Nomor Soal (1–50)
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 mt-1.5 tabular-nums">
              <span>Terjawab: <strong className="text-slate-900">{answeredCount}/50</strong></span>
              <span aria-hidden="true">·</span>
              <span className="text-emerald-700 font-semibold">Benar: {correctCount}</span>
              <span aria-hidden="true">·</span>
              <span className="text-rose-700 font-semibold">Salah: {wrongCount}</span>
            </div>
          </div>

          {/* 50-Question Matrix */}
          <div className="grid grid-cols-5 gap-2" role="navigation" aria-label="Navigasi Nomor Soal">
            {questions.map((q, idx) => {
              const chosen = answers[q.number];
              const isCurrent = idx === currentIndex;
              const isRight = chosen && chosen === q.correctAnswer;
              const isWrong = chosen && chosen !== q.correctAnswer;

              let tileClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:border-[#003B8E]';
              let statusText = 'Belum dijawab';

              if (isRight) {
                tileClass = 'bg-emerald-600 border-emerald-700 text-white';
                statusText = 'Benar';
              } else if (isWrong) {
                tileClass = 'bg-rose-600 border-rose-700 text-white';
                statusText = 'Salah';
              }

              if (isCurrent) {
                tileClass += ' ring-2 ring-[#F5B700] ring-offset-2';
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Soal ${q.number}: ${statusText}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  className={`h-10 rounded-lg border font-mono-tabular text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${tileClass}`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-600 inline-block shrink-0" aria-hidden="true" />
              <span>Benar</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-600 inline-block shrink-0" aria-hidden="true" />
              <span>Salah</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block shrink-0" aria-hidden="true" />
              <span>Kosong</span>
            </div>
          </div>

          <button
            type="button"
            data-testid="finish-exam-panel-btn"
            onClick={handleFinish}
            className="w-full py-3 px-4 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white border border-red-700/80 shadow-xs font-extrabold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
          >
            <Flag className="w-4 h-4 text-white fill-white/90 shrink-0" aria-hidden="true" />
            <span>Selesai Ujian</span>
          </button>
        </aside>
      </main>
    </div>
  );
};
