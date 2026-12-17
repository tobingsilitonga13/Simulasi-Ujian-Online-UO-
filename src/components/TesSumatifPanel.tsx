import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  ListChecks,
  RotateCcw,
  Search,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';
import {
  COURSES,
  findSemesterInProdi,
  getSemestersByProdi,
  PRODI_CURRICULUM,
  PRODI_LIST,
  resolveCourseForProdi,
} from '../data/courses';
import { CourseCode, CourseInfo, ProdiId, SemesterNumber } from '../types/exam';
import {
  buildSumatifQuiz,
  calculateSumatifSummary,
  getCourseSumatifModules,
  getSumatifProgressKey,
  loadSumatifProgressMap,
  saveSumatifProgress,
  SUMATIF_OPTION_KEYS,
  SumatifModuleInfo,
  SumatifModuleProgress,
  SumatifOptionKey,
  SumatifQuestion,
  SumatifQuizSummary,
} from '../utils/sumatifEngine';
import { RoughHighlight } from './RoughHighlight';
import { MorphingGlassButton } from './MorphingGlassButton';

interface TesSumatifPanelProps {
  activeProdi: ProdiId | null;
  activeSemester: SemesterNumber | null;
  onStartFullExam: (code: CourseCode) => void;
}

type ProdiFilter = ProdiId | 'ALL';
type PanelStage = 'browse' | 'quiz' | 'summary';

const ALL_COURSE_CODES = Object.keys(COURSES) as CourseCode[];

export const TesSumatifPanel: React.FC<TesSumatifPanelProps> = ({
  activeProdi,
  activeSemester,
  onStartFullExam,
}) => {
  const [prodiFilter, setProdiFilter] = useState<ProdiFilter>(activeProdi ?? 'PGSD');
  const [semesterFilter, setSemesterFilter] = useState<SemesterNumber | 'ALL'>(
    activeSemester ?? 'ALL'
  );
  const [searchQuery, setSearchQuery] = useState('');

  // Sync awal jika pengguna baru memilih prodi/semester di panel Matkul
  useEffect(() => {
    if (activeProdi && prodiFilter !== 'ALL') {
      setProdiFilter(activeProdi);
    }
  }, [activeProdi]);

  useEffect(() => {
    if (activeSemester) {
      setSemesterFilter(activeSemester);
    }
  }, [activeSemester]);

  const [selectedCourseCode, setSelectedCourseCode] = useState<CourseCode>('MKWN4109');
  const [stage, setStage] = useState<PanelStage>('browse');
  const [activeModuleNumber, setActiveModuleNumber] = useState<number>(1);
  const [activeModuleLabel, setActiveModuleLabel] = useState<string>('');
  const [questions, setQuestions] = useState<SumatifQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, SumatifOptionKey | undefined>>({});
  const [summary, setSummary] = useState<SumatifQuizSummary | null>(null);
  const [showAllExplanations, setShowAllExplanations] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, SumatifModuleProgress>>(() =>
    loadSumatifProgressMap()
  );

  const moduleSectionRef = useRef<HTMLDivElement>(null);

  const availableSemesters = useMemo(() => {
    if (prodiFilter === 'ALL') return [];
    return getSemestersByProdi(prodiFilter);
  }, [prodiFilter]);

  const filteredCourses = useMemo<CourseInfo[]>(() => {
    const q = searchQuery.trim().toLowerCase();

    // Jika sedang mencari teks spesifik dan tidak ada hasil pada filter prodi aktif, cari di seluruh 84 MK
    const buildListForProdi = (targetProdi: ProdiFilter, sem: SemesterNumber | 'ALL'): CourseInfo[] => {
      if (targetProdi === 'ALL') {
        return ALL_COURSE_CODES.map((code) => ({ ...COURSES[code] }));
      }
      const curriculum = PRODI_CURRICULUM[targetProdi];
      const codes: Array<{ code: CourseCode; semester: SemesterNumber }> = [];
      for (const [semStr, list] of Object.entries(curriculum)) {
        const semNum = Number(semStr) as SemesterNumber;
        if (sem !== 'ALL' && semNum !== sem) continue;
        for (const c of list ?? []) {
          codes.push({ code: c, semester: semNum });
        }
      }
      return codes.map((item) => resolveCourseForProdi(item.code, targetProdi, item.semester));
    };

    const baseList = buildListForProdi(prodiFilter, semesterFilter);
    if (!q) return baseList;

    const directMatches = baseList.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
    if (directMatches.length > 0 || prodiFilter === 'ALL') {
      return directMatches;
    }

    // Fallback global 84 MK jika mahasiswa mengetik kode MK dari prodi lain
    return buildListForProdi('ALL', 'ALL').filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
    );
  }, [prodiFilter, semesterFilter, searchQuery]);

  // Pastikan course terpilih tetap valid saat daftar filter berubah
  useEffect(() => {
    if (filteredCourses.length === 0) return;
    if (!filteredCourses.some((c) => c.code === selectedCourseCode)) {
      setSelectedCourseCode(filteredCourses[0].code);
    }
  }, [filteredCourses, selectedCourseCode]);

  const selectedCourseInfo = useMemo<CourseInfo>(() => {
    if (prodiFilter !== 'ALL') {
      const semInProdi = findSemesterInProdi(prodiFilter, selectedCourseCode);
      if (semInProdi !== null) {
        return resolveCourseForProdi(selectedCourseCode, prodiFilter, semInProdi);
      }
    }
    return { ...COURSES[selectedCourseCode] };
  }, [prodiFilter, selectedCourseCode]);

  const courseModules = useMemo<SumatifModuleInfo[]>(
    () => getCourseSumatifModules(selectedCourseCode),
    [selectedCourseCode]
  );

  const handleSelectProdiTab = (next: ProdiFilter) => {
    setProdiFilter(next);
    setSemesterFilter('ALL');
  };

  const handleSelectCourseRow = (code: CourseCode) => {
    setSelectedCourseCode(code);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.setTimeout(() => {
        moduleSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const startModuleQuiz = (moduleNumber: number) => {
    const built = buildSumatifQuiz(selectedCourseCode, moduleNumber, {
      shuffleQuestions: true,
      shuffleOptions: true,
      allModulesLimit: 12,
    });
    setActiveModuleNumber(moduleNumber);
    setActiveModuleLabel(built.moduleLabel);
    setQuestions(built.questions);
    setCurrentIndex(0);
    setAnswers({});
    setSummary(null);
    setShowAllExplanations(false);
    setStage('quiz');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePickOption = (optionKey: SumatifOptionKey) => {
    const currentQ = questions[currentIndex];
    if (!currentQ) return;
    // Kunci pilihan pertama per soal agar umpan balik & skor tetap objektif
    if (answers[currentQ.id]) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQ.id]: optionKey,
    }));
  };

  const finishQuiz = () => {
    const result = calculateSumatifSummary(
      selectedCourseCode,
      activeModuleNumber,
      activeModuleLabel,
      questions,
      answers
    );
    setSummary(result);
    const updatedProgress = saveSumatifProgress(result);
    setProgressMap(updatedProgress);
    setStage('summary');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextOrFinish = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishQuiz();
    }
  };

  const nextModuleNumber = useMemo(() => {
    if (activeModuleNumber === 0) return null;
    const idx = courseModules.findIndex((m) => m.moduleNumber === activeModuleNumber);
    if (idx >= 0 && idx + 1 < courseModules.length) {
      return courseModules[idx + 1].moduleNumber;
    }
    return null;
  }, [activeModuleNumber, courseModules]);

  const currentQuestion = questions[currentIndex];
  const chosenForCurrent = currentQuestion ? answers[currentQuestion.id] : undefined;
  const answeredCount = useMemo(
    () => questions.filter((q) => Boolean(answers[q.id])).length,
    [questions, answers]
  );

  const allModProgress = progressMap[getSumatifProgressKey(selectedCourseCode, 0)];

  if (stage === 'quiz' && currentQuestion) {
    const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);
    const runningCorrect = questions.reduce(
      (acc, q) => (answers[q.id] === q.correctAnswer ? acc + 1 : acc),
      0
    );

    return (
      <motion.section
        key="sumatif-quiz-stage"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        data-testid="sumatif-quiz-runner"
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-5"
      >
        {/* Top Runner Bar */}
        <div className="panel-theme-card rounded-2xl border p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              data-testid="sumatif-back-to-modules"
              onClick={() => setStage('browse')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Daftar Modul</span>
            </button>

            <div className="flex items-center gap-3 text-xs font-semibold text-slate-700 tabular-nums">
              <span className="font-mono-tabular font-extrabold text-[#003B8E]">
                {selectedCourseInfo.code}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span>
                Soal {currentIndex + 1} / {questions.length}
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-emerald-700 font-bold">Benar: {runningCorrect}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
              <p className="font-bold text-slate-800 truncate">{activeModuleLabel}</p>
              <span className="font-mono-tabular font-semibold shrink-0">{progressPercent}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#0369A1] to-[#10B981] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#0369A1]">{currentQuestion.moduleLabel}</span>
            <span className="font-mono-tabular font-bold text-slate-500">
              Tes Sumatif BMP · 4 Opsi (A–D)
            </span>
          </div>

          <h2
            data-testid="sumatif-question-prompt"
            className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed whitespace-pre-line"
          >
            {currentQuestion.prompt}
          </h2>

          <div className="space-y-2.5">
            {SUMATIF_OPTION_KEYS.map((optKey) => {
              const isChosen = chosenForCurrent === optKey;
              const isRight = currentQuestion.correctAnswer === optKey;
              const hasAnswered = Boolean(chosenForCurrent);

              let containerClass =
                'border-slate-200 bg-white hover:border-[#0369A1]/60 hover:bg-sky-50/40 text-slate-800';
              let badgeClass = 'bg-slate-100 text-slate-700 border-slate-200';

              if (hasAnswered) {
                if (isRight) {
                  containerClass = 'border-emerald-500 bg-emerald-50/85 text-emerald-950';
                  badgeClass = 'bg-emerald-600 text-white border-emerald-600';
                } else if (isChosen && !isRight) {
                  containerClass = 'border-rose-400 bg-rose-50/85 text-rose-950';
                  badgeClass = 'bg-rose-600 text-white border-rose-600';
                } else {
                  containerClass = 'border-slate-200/80 bg-slate-50/60 text-slate-500';
                  badgeClass = 'bg-slate-100 text-slate-400 border-slate-200';
                }
              }

              return (
                <button
                  key={optKey}
                  type="button"
                  data-testid={`sumatif-option-${optKey}`}
                  disabled={hasAnswered}
                  onClick={() => handlePickOption(optKey)}
                  className={`w-full text-left rounded-xl border-2 px-4 py-3.5 transition-all flex items-start gap-3.5 ${
                    hasAnswered ? 'cursor-default' : 'cursor-pointer'
                  } ${containerClass}`}
                >
                  <span
                    className={`w-7 h-7 rounded-lg border font-mono-tabular text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5 ${badgeClass}`}
                  >
                    {optKey}
                  </span>
                  <span className="flex-1 text-sm sm:text-[15px] leading-relaxed font-medium">
                    {currentQuestion.options[optKey]}
                  </span>
                  {hasAnswered && isRight && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  {hasAnswered && isChosen && !isRight && (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant BMP Feedback */}
          {chosenForCurrent && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.18 }}
              data-testid="sumatif-instant-explanation"
              className={`rounded-xl border p-4 space-y-1.5 ${
                chosenForCurrent === currentQuestion.correctAnswer
                  ? 'bg-emerald-50/75 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50/80 border-amber-200 text-slate-900'
              }`}
            >
              <p className="text-xs font-extrabold uppercase tracking-wide flex items-center gap-1.5">
                {chosenForCurrent === currentQuestion.correctAnswer ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                    <span className="text-emerald-800">Jawaban Tepat · Pembahasan Modul BMP</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                    <span className="text-rose-800">
                      Kurang Tepat · Kunci Jawaban: {currentQuestion.correctAnswer}
                    </span>
                  </>
                )}
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed prose-justify">
                {currentQuestion.explanation}
              </p>
            </motion.div>
          )}

          {/* Action Footer */}
          <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-45 disabled:cursor-not-allowed text-xs sm:text-sm font-bold text-slate-700 cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              {answeredCount >= 1 && currentIndex + 1 < questions.length && (
                <button
                  type="button"
                  onClick={finishQuiz}
                  className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer whitespace-nowrap shrink-0"
                >
                  Rekap Sekarang ({answeredCount}/{questions.length})
                </button>
              )}

              <button
                type="button"
                data-testid="sumatif-next-or-finish"
                onClick={handleNextOrFinish}
                className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0369A1] to-[#059669] hover:brightness-105 text-white text-xs sm:text-sm font-bold shadow-sm cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>
                  {currentIndex + 1 < questions.length ? 'Soal Berikutnya' : 'Lihat Rekap Skor'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>
    );
  }

  if (stage === 'summary' && summary) {
    const mastered = summary.score >= 80;
    const passing = summary.score >= 60;

    return (
      <motion.section
        key="sumatif-summary-stage"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        data-testid="sumatif-summary-card"
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-5"
      >
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div
            className={`h-2 w-full ${
              mastered
                ? 'bg-gradient-to-r from-[#059669] to-[#10B981]'
                : passing
                ? 'bg-gradient-to-r from-[#0284C7] to-[#38BDF8]'
                : 'bg-gradient-to-r from-[#D97706] to-[#F59E0B]'
            }`}
          />
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                  Rekap Tes Sumatif BMP · {selectedCourseInfo.code}
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {selectedCourseInfo.title}
                </h2>
                <p className="text-sm font-medium text-slate-600">{summary.moduleLabel}</p>
              </div>

              <div className="rounded-2xl bg-gradient-to-br from-[#F0F9FF] to-[#ECFDF5] border border-sky-200 px-5 py-3.5 text-center shrink-0">
                <p className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  Skor Penguasaan
                </p>
                <p
                  data-testid="sumatif-final-score"
                  className="font-mono-tabular text-3xl sm:text-4xl font-black text-[#003B8E]"
                >
                  {summary.score}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3">
                <p className="text-xs font-semibold text-emerald-800">Benar</p>
                <p className="font-mono-tabular text-xl font-extrabold text-emerald-900 mt-0.5">
                  {summary.correctCount}
                </p>
              </div>
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3">
                <p className="text-xs font-semibold text-rose-800">Salah</p>
                <p className="font-mono-tabular text-xl font-extrabold text-rose-900 mt-0.5">
                  {summary.wrongCount}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                <p className="text-xs font-semibold text-slate-600">Belum Dijawab</p>
                <p className="font-mono-tabular text-xl font-extrabold text-slate-800 mt-0.5">
                  {summary.unansweredCount}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50/75 px-4 py-3 flex items-center gap-3 text-xs sm:text-sm text-slate-700">
              <Award
                className={`w-5 h-5 shrink-0 ${
                  mastered ? 'text-emerald-600' : passing ? 'text-sky-600' : 'text-amber-600'
                }`}
                aria-hidden="true"
              />
              <span>
                {mastered
                  ? 'Sangat baik! Pemahaman konsep modul BMP ini sudah kuat dan siap diuji pada Simulasi UO.'
                  : passing
                  ? 'Cukup baik. Tinjau kembali pembahasan nomor yang keliru sebelum beralih ke modul berikutnya.'
                  : 'Disarankan mengulang tes sumatif modul ini dan membaca kembali rangkuman pembahasan BMP di bawah.'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                data-testid="sumatif-retry-module"
                onClick={() => startModuleQuiz(activeModuleNumber)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#0369A1] to-[#059669] text-white text-xs sm:text-sm font-bold shadow-sm hover:brightness-105 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Ulangi Modul Ini</span>
              </button>

              {nextModuleNumber !== null && (
                <button
                  type="button"
                  data-testid="sumatif-next-module"
                  onClick={() => startModuleQuiz(nextModuleNumber)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sky-300 bg-sky-50 hover:bg-sky-100 text-[#0369A1] text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Lanjut Modul {nextModuleNumber}</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={() => setStage('browse')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Pilih Modul Lain</span>
              </button>

              {selectedCourseInfo.examWeight > 0 && (
                <button
                  type="button"
                  onClick={() => onStartFullExam(selectedCourseInfo.code)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  <span>Masuk Simulasi UO 50 Soal</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Review Accordion / List */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              Pembahasan Lengkap Modul ({questions.length} Soal)
            </h3>
            <button
              type="button"
              onClick={() => setShowAllExplanations((v) => !v)}
              className="text-xs font-bold text-[#0369A1] hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              {showAllExplanations ? 'Ringkas' : 'Tampilkan Semua'}
            </button>
          </div>

          <div className="space-y-3">
            {questions.map((q) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctAnswer;
              if (!showAllExplanations && isCorrect) return null;

              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 space-y-2 ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/45'
                      : 'border-rose-200 bg-rose-50/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span className="font-mono-tabular text-slate-700">Soal #{q.number}</span>
                    <span className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                      {isCorrect
                        ? `Benar (${q.correctAnswer})`
                        : userAns
                        ? `Jawaban Anda: ${userAns} · Kunci: ${q.correctAnswer}`
                        : `Belum dijawab · Kunci: ${q.correctAnswer}`}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 whitespace-pre-line">{q.prompt}</p>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong>Kunci ({q.correctAnswer}):</strong> {q.options[q.correctAnswer]}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed prose-justify">
                    {q.explanation}
                  </p>
                </div>
              );
            })}
            {!showAllExplanations && summary.correctCount === summary.totalQuestions && (
              <p className="text-sm text-emerald-700 font-semibold">
                Semua soal dijawab benar! Klik &ldquo;Tampilkan Semua&rdquo; bila ingin meninjau ulang tiap pembahasan.
              </p>
            )}
          </div>
        </div>
      </motion.section>
    );
  }

  return (
    <motion.section
      key="panel-sumatif-browse"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      data-testid="tes-sumatif-panel"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 lg:py-8 space-y-5"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p
            className="text-xs font-bold tracking-wider uppercase mb-1"
            style={{ color: 'var(--theme-secondary)' }}
          >
            Latihan Fokus per Modul BMP · 84 Mata Kuliah
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            <RoughHighlight type="underline" color="#0369A1" strokeWidth={2.5} padding={2}>
              Tes Sumatif
            </RoughHighlight>{' '}
            Sesuai Modul BMP
          </h1>
        </div>
        <p className="text-sm text-slate-600 max-w-md leading-relaxed prose-justify">
          Latihan soal singkat pilihan ganda (A–D) yang disarikan akurat dari tiap modul BMP berdasarkan kode mata kuliah sebelum mencoba Simulasi UO 50 soal.
        </p>
      </div>

      {/* Filter Card: Prodi + Search + Semester */}
      <div className="panel-theme-card rounded-2xl border p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Prodi Switcher */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter Program Studi Tes Sumatif">
            {PRODI_LIST.map((p) => {
              const active = prodiFilter === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  data-testid={`sumatif-prodi-${p.id}`}
                  onClick={() => handleSelectProdiTab(p.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#003B8E] text-white border-[#003B8E] shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {p.shortName}
                </button>
              );
            })}
            <button
              type="button"
              data-testid="sumatif-prodi-ALL"
              onClick={() => handleSelectProdiTab('ALL')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                prodiFilter === 'ALL'
                  ? 'bg-[#0369A1] text-white border-[#0369A1] shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              Semua 84 MK
            </button>
          </div>

          {/* Search Input */}
          <div className="relative flex-1 lg:max-w-sm">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              data-testid="sumatif-course-search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kode atau nama MK (mis. SPGK4101)..."
              aria-label="Cari kode atau nama mata kuliah"
              className="w-full rounded-xl border border-slate-300 bg-white pl-10 pr-8 py-2 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0369A1] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Hapus pencarian"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Semester Filter Row */}
        {availableSemesters.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-200/75">
            <span className="text-[11px] font-bold text-slate-500 mr-1">Semester:</span>
            <button
              type="button"
              onClick={() => setSemesterFilter('ALL')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                semesterFilter === 'ALL'
                  ? 'bg-[#0369A1] text-white'
                  : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200'
              }`}
            >
              Semua
            </button>
            {availableSemesters.map((s) => {
              const isSelected = semesterFilter === s.semester;
              return (
                <button
                  key={s.semester}
                  type="button"
                  onClick={() => setSemesterFilter(s.semester)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#0369A1] text-white'
                      : 'bg-white/80 text-slate-600 hover:bg-white border border-slate-200'
                  }`}
                >
                  {s.shortLabel}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Master-Detail: Course List (Left) & BMP Modules (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Course Selector List */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200/80 bg-slate-50/80 flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wide text-slate-700">
              Pilih Kode Mata Kuliah
            </span>
            <span className="font-mono-tabular text-xs font-bold text-[#0369A1]">
              {filteredCourses.length} MK
            </span>
          </div>

          <div className="max-h-[540px] overflow-y-auto divide-y divide-slate-100">
            {filteredCourses.length === 0 ? (
              <p className="p-6 text-center text-xs sm:text-sm text-slate-500">
                Tidak ada mata kuliah yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
              </p>
            ) : (
              filteredCourses.map((course) => {
                const isSelected = course.code === selectedCourseCode;
                const mods = getCourseSumatifModules(course.code);
                return (
                  <button
                    key={`${course.code}-${course.semester}`}
                    type="button"
                    data-testid={`sumatif-course-${course.code}`}
                    onClick={() => handleSelectCourseRow(course.code)}
                    className={`w-full text-left px-4 py-3 transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#EFF6FF] to-[#ECFDF5] text-slate-900'
                        : 'hover:bg-slate-50 text-slate-800'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-xs">
                        <span
                          className={`font-mono-tabular font-extrabold ${
                            isSelected ? 'text-[#0369A1]' : 'text-[#003B8E]'
                          }`}
                        >
                          {course.code}
                        </span>
                        <span className="text-slate-300" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-slate-500 font-semibold">
                          Sem {course.semester} · {mods.length} Modul
                        </span>
                      </div>
                      <p
                        className={`text-xs sm:text-sm mt-0.5 truncate ${
                          isSelected ? 'font-bold text-slate-900' : 'font-semibold text-slate-800'
                        }`}
                      >
                        {course.title}
                      </p>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isSelected ? 'text-[#0369A1]' : 'text-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Selected Course BMP Modules */}
        <div ref={moduleSectionRef} className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
            <div className="h-1.5 w-full bg-gradient-to-r from-[#0369A1] via-[#0EA5E9] to-[#10B981]" />
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0369A1]">
                    <span className="font-mono-tabular">{selectedCourseInfo.code}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span>Semester {selectedCourseInfo.semester}</span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span>{selectedCourseInfo.moduleSummary}</span>
                  </div>
                  <h2
                    data-testid="sumatif-selected-course-title"
                    className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug"
                  >
                    {selectedCourseInfo.title}
                  </h2>
                </div>

                {selectedCourseInfo.examWeight > 0 && (
                  <button
                    type="button"
                    onClick={() => onStartFullExam(selectedCourseInfo.code)}
                    className="px-3 py-1.5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-700 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Simulasi UO 50 Soal
                  </button>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed prose-justify">
                {selectedCourseInfo.description}
              </p>

              {/* Ringkasan Lintas Modul Card */}
              {courseModules.length > 1 && (
                <div className="rounded-xl border border-sky-200/90 bg-gradient-to-r from-[#F0F9FF] to-[#ECFDF5] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0369A1]">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Latihan Ringkas Semua Modul</span>
                    </div>
                    <p className="text-xs text-slate-700">
                      {Math.min(12, courseModules.length * 2)} soal singkat acak merata dari {courseModules.length} modul BMP
                      {allModProgress ? ` · Skor Terbaik: ${allModProgress.bestScore}` : ''}
                    </p>
                  </div>
                  <div className="shrink-0 sm:w-56">
                    <MorphingGlassButton
                      testId="start-sumatif-all-modules"
                      onClick={() => startModuleQuiz(0)}
                      variant="blue-gold"
                      compact
                      leadingIcon={<ListChecks className="w-4 h-4 shrink-0" aria-hidden="true" />}
                      label="Mulai Ringkas"
                    />
                  </div>
                </div>
              )}

              {/* Daftar Modul BMP */}
              <div className="space-y-2.5 pt-1">
                <p className="text-xs font-extrabold uppercase tracking-wide text-slate-500">
                  Pilih Modul BMP ({courseModules.length} Modul)
                </p>

                <div className="space-y-2">
                  {courseModules.map((mod) => {
                    const saved = progressMap[getSumatifProgressKey(selectedCourseCode, mod.moduleNumber)];
                    return (
                      <div
                        key={mod.moduleNumber}
                        className="rounded-xl border border-slate-200/90 hover:border-sky-300 bg-slate-50/45 hover:bg-sky-50/35 px-4 py-3 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="font-mono-tabular font-extrabold text-[#0369A1]">
                              {mod.isPracticumFallback ? 'Rubrik Praktikum' : `Modul ${mod.moduleNumber}`}
                            </span>
                            <span className="text-slate-300" aria-hidden="true">
                              ·
                            </span>
                            <span className="font-semibold text-slate-600 tabular-nums">
                              {mod.questionCount} Soal A–D
                            </span>
                            {saved && (
                              <>
                                <span className="text-slate-300" aria-hidden="true">
                                  ·
                                </span>
                                <span className="font-mono-tabular font-bold text-emerald-700">
                                  Terbaik: {saved.bestScore}
                                </span>
                              </>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                            {mod.title}
                          </p>
                        </div>

                        <button
                          type="button"
                          data-testid={`start-sumatif-m-${mod.moduleNumber}`}
                          onClick={() => startModuleQuiz(mod.moduleNumber)}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0369A1] hover:bg-[#0284C7] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>Mulai Tes</span>
                          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};
