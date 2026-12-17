import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Star, Trash2 } from 'lucide-react';
import celebrateBadgeAnim from '../assets/lottie/celebrateBadge.json';
import { LottieIllustration } from './LottieIllustration';
import { ProdiId } from '../types/exam';
import {
  calculateRatingStats,
  createRatingEntry,
  deleteDeveloperRatingEntry,
  DeveloperRatingEntry,
  FEEDBACK_UPDATED_EVENT,
  FIELD_LIMITS,
  formatSpecificIndonesianDateTime,
  loadDeveloperRatings,
  RATING_LABELS,
  saveDeveloperRatingEntry,
  validateRatingInput,
} from '../utils/feedbackStorage';
import { submitRatingToCloud } from '../utils/feedbackCloud';

interface DeveloperRatingSectionProps {
  studentName: string;
  activeProdi: ProdiId;
}

const PRODI_OPTIONS: { id: ProdiId; label: string }[] = [
  { id: 'PGSD', label: 'PGSD' },
  { id: 'PAI', label: 'PAI' },
  { id: 'KEARSIPAN', label: 'Kearsipan' },
];

export const DeveloperRatingSection: React.FC<DeveloperRatingSectionProps> = ({
  studentName,
  activeProdi,
}) => {
  const [nameInput, setNameInput] = useState(studentName);
  const [prodiInput, setProdiInput] = useState<ProdiId>(activeProdi);
  const [selectedRating, setSelectedRating] = useState<1 | 2 | 3 | 4 | 5>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ratings, setRatings] = useState<DeveloperRatingEntry[]>(() => loadDeveloperRatings());

  useEffect(() => {
    if (studentName.trim()) {
      setNameInput(studentName);
    }
  }, [studentName]);

  useEffect(() => {
    setProdiInput(activeProdi);
  }, [activeProdi]);

  useEffect(() => {
    const syncRatings = () => setRatings(loadDeveloperRatings());
    window.addEventListener(FEEDBACK_UPDATED_EVENT, syncRatings);
    return () => window.removeEventListener(FEEDBACK_UPDATED_EVENT, syncRatings);
  }, []);

  const stats = calculateRatingStats(ratings);
  const displayedStarCount = hoverRating ?? selectedRating;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const check = validateRatingInput({
      studentName: nameInput,
      rating: selectedRating,
    });
    if (!check.valid) {
      setErrorMsg(check.error ?? 'Silakan periksa isian rating Anda.');
      setSuccessMsg(null);
      return;
    }

    const entry = createRatingEntry({
      studentName: check.trimmedName,
      prodi: prodiInput,
      rating: check.safeRating,
      feedbackText,
    });

    setIsSubmitting(true);
    setErrorMsg(null);
    const updated = saveDeveloperRatingEntry(entry);
    setRatings(updated);
    setFeedbackText('');

    try {
      await submitRatingToCloud(entry);
      setSuccessMsg('Terima kasih! Rating & masukan berhasil dikirim real-time ke Mr. T & tersimpan di perangkat Anda.');
    } catch {
      setSuccessMsg('Terima kasih! Rating tersimpan lokal di perangkat Anda (sinkronisasi cloud tertunda saat offline).');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = (id: string) => {
    setRatings(deleteDeveloperRatingEntry(id));
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.26, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -2, transition: { duration: 0.16 } }}
      data-testid="developer-rating-section"
      aria-labelledby="dev-rating-heading"
      className="bg-gradient-to-br from-[#FFFBEB] via-[#FEF5DA] to-[#FFF0F3] rounded-xl border border-amber-200/90 overflow-hidden shadow-sm flex flex-col"
    >
      <div
        className="h-1.5 w-full"
        style={{ background: 'linear-gradient(90deg, var(--theme-accent), #E11D48)' }}
      />
      <div className="p-6 space-y-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
              <LottieIllustration animationData={celebrateBadgeAnim} className="w-10 h-10" />
            </div>
            <div>
              <h2 id="dev-rating-heading" className="text-lg sm:text-xl font-extrabold text-slate-900">
                Rating Peserta untuk Pengembang
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed prose-justify">
                Beri nilai dan saran pengembangan aplikasi Simulasi UO kepada Mr. T.
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <p className="font-mono-tabular text-base font-extrabold text-slate-900 inline-flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
              <span>{stats.totalCount > 0 ? stats.averageScore : '—'}</span>
              <span className="text-xs font-semibold text-slate-500">/ 5</span>
            </p>
            <p className="text-[11px] text-slate-500 tabular-nums">
              {stats.totalCount} Penilaian
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label htmlFor="rating-name" className="block text-xs font-bold text-slate-700 mb-1">
                Nama Peserta (Opsional)
              </label>
              <input
                id="rating-name"
                type="text"
                maxLength={FIELD_LIMITS.studentNameMax}
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Contoh: Siti Rahmawati"
                className="w-full px-3.5 py-2.5 rounded-lg border border-amber-200/90 bg-white/95 focus:bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/25 focus:border-amber-600"
              />
            </div>

            <div>
              <label htmlFor="rating-prodi" className="block text-xs font-bold text-slate-700 mb-1">
                Program Studi
              </label>
              <select
                id="rating-prodi"
                value={prodiInput}
                onChange={(e) => setProdiInput(e.target.value as ProdiId)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-amber-200/90 bg-white/95 focus:bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-500/25 focus:border-amber-600"
              >
                {PRODI_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    Prodi {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <span className="text-xs font-bold text-slate-700">
                Beri Rating Bintang (1–5) <span className="text-rose-600">*</span>
              </span>
              <span className="text-xs font-bold text-amber-800">
                {selectedRating} / 5 · {RATING_LABELS[selectedRating]}
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Rating Bintang Aplikasi"
              className="flex items-center gap-2"
            >
              {([1, 2, 3, 4, 5] as const).map((starValue) => {
                const isLit = starValue <= displayedStarCount;
                const isChecked = selectedRating === starValue;
                return (
                  <button
                    key={starValue}
                    type="button"
                    role="radio"
                    aria-checked={isChecked}
                    aria-label={`${starValue} Bintang — ${RATING_LABELS[starValue]}`}
                    data-testid={`rating-star-${starValue}`}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(null)}
                    onClick={() => setSelectedRating(starValue)}
                    className={`flex-1 py-2.5 px-2 rounded-lg border flex items-center justify-center gap-1 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                      isLit
                        ? 'bg-amber-50 border-amber-300 text-amber-900'
                        : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'
                    }`}
                  >
                    <Star
                      className={`w-5 h-5 transition-transform ${
                        isLit ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-mono-tabular text-xs font-bold">{starValue}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="rating-feedback" className="block text-xs font-bold text-slate-700 mb-1">
              Masukan, Apresiasi, atau Usulan Fitur untuk Mr. T (Opsional)
            </label>
            <textarea
              id="rating-feedback"
              rows={3}
              maxLength={FIELD_LIMITS.feedbackTextMax}
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="Tuliskan kesan penggunaan aplikasi, usulan prodi/mata kuliah baru, atau saran perbaikan..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/25 focus:border-amber-600"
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
              data-testid="submit-rating-btn"
              className="px-5 py-2.5 rounded-lg font-extrabold text-sm inline-flex items-center gap-2 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: 'var(--theme-accent)',
                color: 'var(--theme-accent-text)',
              }}
            >
              <Star className="w-4 h-4 fill-current" aria-hidden="true" />
              <span>{isSubmitting ? 'Mengirim...' : 'Kirim Rating & Masukan'}</span>
            </button>
          </div>
        </form>

        {/* Saved Developer Ratings */}
        <div className="pt-4 border-t border-amber-200/60 space-y-2.5">
          <p className="text-xs font-bold text-slate-700">
            Ulasan &amp; Rating Peserta Tersimpan
          </p>
          {ratings.length === 0 ? (
            <p className="text-xs text-slate-600 py-3 px-3.5 rounded-lg bg-white/70 border border-amber-200/70 leading-relaxed prose-justify">
              Belum ada rating tersimpan. Berikan bintang dan kesan Anda untuk membantu pengembang meningkatkan simulasi ini.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
              {ratings.map((item) => (
                <article
                  key={item.id}
                  className="p-3.5 rounded-lg bg-white/75 border border-amber-200/70 space-y-1.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                      <span className="font-bold text-slate-900">{item.studentName}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="font-semibold text-slate-600">Prodi {item.prodi}</span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="font-mono-tabular font-bold text-amber-800 inline-flex items-center gap-0.5">
                        {item.rating}/5 Bintang
                      </span>
                      <span aria-hidden="true" className="text-slate-300">·</span>
                      <span className="text-slate-500 tabular-nums">
                        {formatSpecificIndonesianDateTime(item.createdAt)}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Hapus rating dari ${item.studentName}`}
                      className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  {item.feedbackText && (
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed prose-justify">
                      {item.feedbackText}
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
