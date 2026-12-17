import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Award,
  ClipboardCheck,
  Clock,
  FileCheck2,
  Info,
  Play,
  ShieldCheck,
  User,
} from 'lucide-react';
import { EXAM_RULES } from '../data/courses';
import { CourseCategory, CourseInfo } from '../types/exam';
import { calculateFinalCourseGrade } from '../utils/examLogic';
import { RoughHighlight } from './RoughHighlight';
import appEmblemLogo from '../assets/images/logo_mr_t_resmi.webp';

interface ExamPortalProps {
  course: CourseInfo;
  prodiLabel?: string;
  studentName: string;
  onStartExam: () => void;
  onBackHome: () => void;
  logoSrc?: string;
  brandTitle?: string;
}

const PORTAL_HEADER_BY_CATEGORY: Record<CourseCategory, { bg: string; accentText: string }> = {
  TTM: { bg: 'bg-[#002868]', accentText: 'text-[#003B8E]' },
  Tuton: { bg: 'bg-[#0F766E]', accentText: 'text-[#0F766E]' },
  Berpraktik: { bg: 'bg-[#3730A3]', accentText: 'text-[#4338CA]' },
  Praktik: { bg: 'bg-[#92400E]', accentText: 'text-[#B45309]' },
};

export const ExamPortal: React.FC<ExamPortalProps> = ({
  course,
  prodiLabel,
  studentName,
  onStartExam,
  onBackHome,
  logoSrc,
  brandTitle,
}) => {
  const [practiceScore, setPracticeScore] = useState<number>(85);
  const headerTheme = PORTAL_HEADER_BY_CATEGORY[course.category];
  const isPurePracticum = course.category === 'Praktik' || course.examWeight === 0;
  const simulation = isPurePracticum ? calculateFinalCourseGrade(course, 0, practiceScore) : null;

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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda</span>
          </button>
          <div className="inline-flex items-center gap-2.5 whitespace-nowrap">
            <img
              src={logoSrc || appEmblemLogo}
              alt={`Logo ${brandTitle || 'Mr. T Official Apps Universitas Terbuka'}`}
              className="w-8 h-8 rounded-lg object-contain drop-shadow-sm shrink-0"
            />
            <span className="text-xs sm:text-sm font-semibold" style={{ color: 'var(--theme-accent)' }}>
              {isPurePracticum ? 'Portal Mata Kuliah Praktik' : 'Portal Ujian Online (UO)'}
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-5 sm:py-6 space-y-4">
        {/* Course & Student Identity Card */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="bg-white rounded-xl border border-slate-200/90 p-5 sm:p-6 surface-elevated"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <p className={`font-mono-tabular text-xs sm:text-sm font-bold ${headerTheme.accentText}`}>
                {prodiLabel ? `${prodiLabel} · ` : ''}Semester {course.semester} · {course.code} · {course.moduleSummary}
              </p>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-0.5">
                {course.title}
              </h1>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-xs text-slate-500">Peserta Simulasi</p>
              <p className="inline-flex items-center gap-1.5 text-base font-bold text-[#002868]">
                <User className={`w-4 h-4 ${headerTheme.accentText}`} aria-hidden="true" />
                <span>{studentName}</span>
              </p>
            </div>
          </div>

          {isPurePracticum ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 pt-4">
              <div className="py-2 sm:py-0 sm:pr-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Award className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                  <span>Status Ujian Online (UO)</span>
                </div>
                <p className="text-base font-bold text-[#92400E] mt-1">
                  Tidak Ada Ujian / UAS
                </p>
              </div>

              <div className="py-2 sm:py-0 sm:px-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <ClipboardCheck className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                  <span>Skema Penilaian Akhir</span>
                </div>
                <p className="text-base font-bold text-slate-900 mt-1">
                  100% Nilai Praktik Tutor
                </p>
              </div>

              <div className="py-2 sm:py-0 sm:pl-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-[#B45309]" aria-hidden="true" />
                  <span>Dasar Kelulusan</span>
                </div>
                <p className="text-sm font-bold text-[#B45309] mt-1">
                  Bimbingan &amp; Laporan Praktik
                </p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100 pt-4">
              <div className="py-2 sm:py-0 sm:pr-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <FileCheck2 className={`w-4 h-4 ${headerTheme.accentText}`} aria-hidden="true" />
                  <span>Jumlah Soal</span>
                </div>
                <p className="font-mono-tabular text-base font-bold text-slate-900 mt-1">
                  {course.questionCount} Butir (A–E)
                </p>
              </div>

              <div className="py-2 sm:py-0 sm:px-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <Clock className={`w-4 h-4 ${headerTheme.accentText}`} aria-hidden="true" />
                  <span>Waktu Pengerjaan</span>
                </div>
                <p className="font-mono-tabular text-base font-bold text-slate-900 mt-1">
                  {course.durationMinutes} Menit
                </p>
              </div>

              <div className="py-2 sm:py-0 sm:pl-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <ShieldCheck className={`w-4 h-4 ${headerTheme.accentText}`} aria-hidden="true" />
                  <span>Skema Bobot Penilaian</span>
                </div>
                <p className={`text-sm font-bold mt-1 ${headerTheme.accentText}`}>
                  {course.practiceOrTtmWeight}% {course.componentLabel.replace('Nilai ', '')} + {course.examWeight}% {course.category === 'Berpraktik' ? 'Ujian' : 'UAS'}
                </p>
              </div>
            </div>
          )}
        </motion.section>

        {isPurePracticum ? (
          <>
            {/* Pure Practicum Explanation & Rubric */}
            <section className="bg-white rounded-xl border border-amber-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="p-4 rounded-lg bg-[#FFFBEB] border border-amber-300 flex items-start gap-3">
                <Info className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm text-slate-800 space-y-1">
                  <p className="font-bold text-[#92400E]">
                    Mata Kuliah Praktik Murni — Tanpa Ujian Online / UAS
                  </p>
                  <p className="leading-relaxed prose-justify">
                    Mata kuliah <strong>{course.code} ({course.title})</strong> memiliki bobot{' '}
                    <strong>100% nilai Praktik langsung dari Tutor</strong> (0% Ujian). Tidak ada pengerjaan soal UO pilihan ganda untuk mata kuliah ini; seluruh nilai akhir ditentukan dari keterlaksanaan bimbingan dan kualitas laporan praktik Anda.
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900 mb-3">
                  Komponen Penilaian Praktik oleh Tutor
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {(course.practicumRubric ?? []).map((item, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -2, transition: { duration: 0.15 } }}
                      className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-slate-900">{item.aspect}</span>
                        <span className="font-mono-tabular text-xs font-extrabold px-2 py-0.5 rounded bg-[#FEF3C7] text-[#92400E] border border-amber-300 shrink-0">
                          {item.weight}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed prose-justify">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* Interactive 100% Tutor Score Simulator */}
            {simulation && (
              <section className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-[#002868]">
                      Simulasi Prediksi Nilai Akhir Praktik (100% Tutor)
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed prose-justify">
                      Geser atau masukkan estimasi nilai bimbingan &amp; laporan praktik dari Tutor Anda (0–100).
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-1">
                  <div className="sm:col-span-7 space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <label htmlFor="practicum-score-input" className="text-sm font-semibold text-slate-800">
                        Estimasi Nilai Praktik Tutor
                      </label>
                      <input
                        id="practicum-score-input"
                        type="number"
                        min={0}
                        max={100}
                        value={practiceScore}
                        onChange={(e) => {
                          const raw = Number(e.target.value);
                          setPracticeScore(Number.isNaN(raw) ? 0 : Math.min(100, Math.max(0, raw)));
                        }}
                        className="w-24 px-3 py-1.5 rounded-lg border border-slate-300 font-mono-tabular text-right font-bold text-slate-900 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]/30"
                      />
                    </div>
                    <input
                      aria-label="Slider Nilai Praktik Tutor"
                      type="range"
                      min={0}
                      max={100}
                      value={practiceScore}
                      onChange={(e) => setPracticeScore(Number(e.target.value))}
                      className="w-full accent-[#B45309] cursor-pointer"
                    />
                    <p className="text-xs text-slate-500">
                      Rumus Nilai Akhir: <span className="font-mono-tabular font-semibold">100% × {practiceScore} + 0% Ujian = {simulation.finalScore}</span>
                    </p>
                  </div>

                  <div className="sm:col-span-5 p-4 rounded-xl bg-[#FFFBEB] border border-amber-300 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold text-[#92400E]">Nilai Akhir Simulasi</p>
                      <p className="font-mono-tabular text-3xl font-extrabold text-slate-900 mt-0.5">
                        {simulation.finalScore}
                      </p>
                      <p className="text-xs font-semibold text-slate-600 mt-0.5">
                        Predikat: {simulation.predicate}
                      </p>
                    </div>
                    <div className="w-16 h-16 rounded-xl bg-[#B45309] text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
                      <span className="text-[10px] uppercase tracking-wider text-amber-100">Mutu</span>
                      <span className="font-mono-tabular text-2xl font-extrabold leading-none mt-0.5">
                        {simulation.letterGrade}
                      </span>
                    </div>
                  </div>
                </div>
              </section>
            )}
          </>
        ) : (
          /* Standard Exam Rules Section */
          <section className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm">
            <h2 className="text-base sm:text-lg font-bold text-[#002868] mb-3">
              Aturan Ujian yang Perlu Diperhatikan
            </h2>
            <ol className="space-y-2 text-sm text-slate-700">
              {EXAM_RULES.map((rule, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="font-mono-tabular w-5 h-5 rounded bg-[#EFF6FF] text-[#003B8E] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {index + 1}
                  </span>
                  <span className="leading-relaxed prose-justify flex-1">{rule}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* Motivational Quote & Motto */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-white rounded-xl p-5 border-2 text-center space-y-1.5 shadow-sm"
          style={{
            backgroundColor: 'var(--theme-header-main)',
            borderColor: 'var(--theme-accent)',
          }}
        >
          <p className="text-base sm:text-lg font-bold text-white">
            &ldquo;Semangat yah, semoga{' '}
            <RoughHighlight type="underline" color="var(--theme-accent)" strokeWidth={2.5} delay={250}>
              berhasil dan bermanfaat
            </RoughHighlight>
            . ~ Mr. T&rdquo;
          </p>
          <p className="text-sm sm:text-base font-extrabold tracking-wide" style={{ color: 'var(--theme-accent)' }}>
            Guru Hebat Indonesia Kuat
          </p>
        </motion.section>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={onBackHome}
            className="w-full sm:w-auto px-6 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors cursor-pointer"
          >
            Pilih Mata Kuliah Lain
          </button>

          {!isPurePracticum && (
            <button
              type="button"
              onClick={onStartExam}
              className="w-full sm:w-auto px-8 py-3 rounded-lg font-extrabold text-base flex items-center justify-center gap-2.5 shadow-sm transition-all hover:brightness-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              style={{
                backgroundColor: 'var(--theme-accent)',
                color: 'var(--theme-accent-text)',
              }}
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>Mulai Ujian Sekarang</span>
            </button>
          )}
        </div>
      </main>
    </div>
  );
};
