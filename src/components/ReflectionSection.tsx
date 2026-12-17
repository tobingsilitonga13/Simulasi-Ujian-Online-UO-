import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BookMarked, CheckCircle2, Trash2 } from 'lucide-react';
import notesWriteAnim from '../assets/lottie/notesWrite.json';
import { LottieIllustration } from './LottieIllustration';
import {
  createReflectionEntry,
  deleteReflectionEntry,
  FEEDBACK_UPDATED_EVENT,
  FIELD_LIMITS,
  formatSpecificIndonesianDateTime,
  loadReflections,
  READINESS_LABELS,
  ReadinessLevel,
  ReflectionEntry,
  saveReflectionEntry,
  validateReflectionInput,
} from '../utils/feedbackStorage';
import { submitReflectionToCloud } from '../utils/feedbackCloud';

interface ReflectionSectionProps {
  studentName: string;
  defaultCourseLabel?: string;
  examScore?: number;
}

const READINESS_OPTIONS: { id: ReadinessLevel; label: string; activeClass: string }[] = [
  {
    id: 'menguasai',
    label: 'Sudah Menguasai',
    activeClass: 'bg-emerald-700 text-white border-emerald-700',
  },
  {
    id: 'pendalaman',
    label: 'Perlu Pendalaman',
    activeClass: 'bg-amber-700 text-white border-amber-700',
  },
  {
    id: 'kesulitan',
    label: 'Masih Kesulitan',
    activeClass: 'bg-rose-700 text-white border-rose-700',
  },
];

export const ReflectionSection: React.FC<ReflectionSectionProps> = ({
  studentName,
  defaultCourseLabel = '',
  examScore,
}) => {
  const [nameInput, setNameInput] = useState(studentName);
  const [courseLabel, setCourseLabel] = useState(defaultCourseLabel);
  const [readiness, setReadiness] = useState<ReadinessLevel>('pendalaman');
  const [reflectionText, setReflectionText] = useState('');
  const [nextAction, setNextAction] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [entries, setEntries] = useState<ReflectionEntry[]>(() => loadReflections());

  useEffect(() => {
    if (studentName.trim()) {
      setNameInput(studentName);
    }
  }, [studentName]);

  useEffect(() => {
    if (defaultCourseLabel) {
      setCourseLabel(defaultCourseLabel);
    }
  }, [defaultCourseLabel]);

  useEffect(() => {
    const syncEntries = () => setEntries(loadReflections());
    window.addEventListener(FEEDBACK_UPDATED_EVENT, syncEntries);
    return () => window.removeEventListener(FEEDBACK_UPDATED_EVENT, syncEntries);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const check = validateReflectionInput({
      studentName: nameInput,
      reflectionText,
    });
    if (!check.valid) {
      setErrorMsg(check.error ?? 'Silakan lengkapi catatan refleksi.');
      setSuccessMsg(null);
      return;
    }

    const entry = createReflectionEntry({
      studentName: check.trimmedName,
      courseLabel,
      readiness,
      examScore,
      reflectionText: check.trimmedText,
      nextAction,
    });

    setIsSubmitting(true);
    setErrorMsg(null);
    const updated = saveReflectionEntry(entry);
    setEntries(updated);
    setReflectionText('');
    setNextAction('');

    try {
      await submitReflectionToCloud(entry);
      setSuccessMsg('Catatan refleksi berhasil dikirim real-time ke Pengembang & tersimpan di perangkat Anda.');
    } catch {
      setSuccessMsg('Catatan refleksi tersimpan lokal di perangkat Anda (sinkronisasi cloud tertunda saat offline).');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = (id: string) => {
    setEntries(deleteReflectionEntry(id));
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.16 } }}
      data-testid="reflection-section"
      aria-labelledby="reflection-heading"
      className="bg-gradient-to-br from-[#F0FDFA] via-[#E6FAF5] to-[#E6F1FF] rounded-xl border border-teal-200/90 overflow-hidden shadow-sm flex flex-col"
    >
      <div
        className="h-1.5 w-full"
        style={{ background: 'linear-gradient(90deg, var(--theme-secondary), var(--theme-primary))' }}
      />
      <div className="p-6 space-y-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div
              className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0 border"
              style={{
                backgroundColor: 'var(--theme-tint-bg)',
                borderColor: 'var(--theme-tint-border)',
              }}
            >
              <LottieIllustration animationData={notesWriteAnim} className="w-10 h-10" />
            </div>
            <div>
              <h2 id="reflection-heading" className="text-lg sm:text-xl font-extrabold text-slate-900">
                Kolom Refleksi Peserta Ujian
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed prose-justify">
                Catat evaluasi diri, materi/modul yang masih sulit, serta target belajar berikutnya.
              </p>
            </div>
          </div>
          <span className="font-mono-tabular text-xs font-bold text-slate-500 whitespace-nowrap shrink-0">
            {entries.length} Catatan
          </span>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="reflection-name" className="block text-xs font-bold text-slate-700 mb-1">
                Nama Peserta <span className="text-rose-600">*</span>
              </label>
              <input
                id="reflection-name"
                type="text"
                maxLength={FIELD_LIMITS.studentNameMax}
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Nama lengkap peserta"
                className="w-full px-3.5 py-2.5 rounded-lg border border-teal-200/90 bg-white/95 focus:bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-700"
              />
            </div>

            <div>
              <label htmlFor="reflection-course" className="block text-xs font-bold text-slate-700 mb-1">
                Mata Kuliah / Topik (Opsional)
              </label>
              <input
                id="reflection-course"
                type="text"
                maxLength={FIELD_LIMITS.courseLabelMax}
                value={courseLabel}
                onChange={(e) => setCourseLabel(e.target.value)}
                placeholder="Contoh: FSAR4101 · Modul 4"
                className="w-full px-3.5 py-2.5 rounded-lg border border-teal-200/90 bg-white/95 focus:bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-700"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-700 mb-1.5">
              Tingkat Penguasaan Materi Saat Ini
            </p>
            <div role="group" aria-label="Tingkat penguasaan materi" className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {READINESS_OPTIONS.map((opt) => {
                const isSelected = readiness === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setReadiness(opt.id)}
                    className={`px-3 py-2 rounded-lg border text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? opt.activeClass
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="reflection-text" className="block text-xs font-bold text-slate-700 mb-1">
              Refleksi Pengalaman &amp; Materi Ujian <span className="text-rose-600">*</span>
            </label>
            <textarea
              id="reflection-text"
              rows={3}
              maxLength={FIELD_LIMITS.reflectionTextMax}
              value={reflectionText}
              onChange={(e) => {
                setReflectionText(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="Tuliskan modul yang sudah dipahami, soal HOTS yang terasa menantang, atau kendala waktu pengerjaan..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-700"
            />
          </div>

          <div>
            <label htmlFor="reflection-next" className="block text-xs font-bold text-slate-700 mb-1">
              Rencana Belajar Selanjutnya (Opsional)
            </label>
            <input
              id="reflection-next"
              type="text"
              maxLength={FIELD_LIMITS.nextActionMax}
              value={nextAction}
              onChange={(e) => setNextAction(e.target.value)}
              placeholder="Contoh: Ulangi Modul 5 & latihan ulang 50 soal besok sore"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-600/25 focus:border-teal-700"
            />
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
              {errorMsg}
            </p>
          )}

          {successMsg && (
            <p role="status" className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{successMsg}</span>
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="text-xs text-slate-500">
              Terkirim real-time ke Pengembang (Mr. T) beserta waktu pengiriman &amp; tersimpan lokal.
            </span>
            <button
              type="submit"
              disabled={isSubmitting}
              data-testid="submit-reflection-btn"
              className="px-5 py-2.5 rounded-lg text-white font-bold text-sm inline-flex items-center gap-2 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
              style={{ backgroundColor: 'var(--theme-secondary)' }}
            >
              <BookMarked className="w-4 h-4" aria-hidden="true" />
              <span>{isSubmitting ? 'Mengirim...' : 'Simpan Refleksi'}</span>
            </button>
          </div>
        </form>

        {/* Saved Reflections List */}
        <div className="pt-4 border-t border-teal-200/60 space-y-2.5">
          <p className="text-xs font-bold text-slate-700">
            Riwayat Refleksi Tersimpan
          </p>
          {entries.length === 0 ? (
            <p className="text-xs text-slate-600 py-3 px-3.5 rounded-lg bg-white/70 border border-teal-200/70 leading-relaxed prose-justify">
              Belum ada catatan refleksi. Isi formulir di atas setelah latihan atau ujian untuk memantau perkembangan belajar Anda.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {entries.map((item) => (
                <article
                  key={item.id}
                  className="p-3.5 rounded-lg bg-white/75 border border-teal-200/70 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-bold text-slate-900">{item.studentName}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="font-semibold text-slate-700">{item.courseLabel}</span>
                      {typeof item.examScore === 'number' && (
                        <>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span className="font-mono-tabular font-bold text-slate-800">
                            Skor {item.examScore}
                          </span>
                        </>
                      )}
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="font-semibold text-teal-800">
                        {READINESS_LABELS[item.readiness]}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500 tabular-nums">
                        {formatSpecificIndonesianDateTime(item.createdAt)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Hapus refleksi ${item.courseLabel} oleh ${item.studentName}`}
                      className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed prose-justify">
                    {item.reflectionText}
                  </p>
                  {item.nextAction && (
                    <p className="text-xs text-slate-600 leading-relaxed prose-justify">
                      <strong className="text-slate-800">Target Lanjut:</strong> {item.nextAction}
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
};
