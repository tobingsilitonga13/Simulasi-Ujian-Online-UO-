import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Cake, CheckCircle2, GraduationCap, HeartHandshake, Lock, Send, Sparkles } from 'lucide-react';
import { ResolvedAppBranding, formatCopyrightNotice } from '../utils/developerStudio';
import { PaletteId } from '../utils/themePalettes';
import { submitBirthdayWishToCloud } from '../utils/feedbackCloud';
import {
  buildContextualCheckinGreeting,
  CHECKIN_MOOD_OPTIONS,
  CheckinMoodId,
  createBirthdayWishEntry,
  DeveloperBirthdayWishEntry,
  formatIndonesianFullDate,
  getCheckinVisitCount,
  getDailyGaulMotivation,
  isDeveloperBirthday,
  saveLocalBirthdayWish,
  validateBirthdayWishInput,
  validateInitialCheckin,
} from '../utils/welcomeCheckin';
import { VantaHeroBackground } from './VantaHeroBackground';
import appEmblemLogo from '../assets/images/logo_mr_t_resmi.webp';

type EntryRoleOption = 'mahasiswa' | 'developer' | null;

export interface StudentWelcomeSubmission {
  studentName: string;
  mood: CheckinMoodId;
  promptMessage: string;
  reflectionAnswer: string;
}

interface WelcomeEntryGateProps {
  branding: ResolvedAppBranding;
  activePalette: PaletteId;
  initialStudentName: string;
  initialRole?: EntryRoleOption;
  onEnterAsStudent: (submission: StudentWelcomeSubmission) => void;
  onOpenDeveloperDashboard: () => void;
}

export const WelcomeEntryGate: React.FC<WelcomeEntryGateProps> = ({
  branding,
  activePalette,
  initialStudentName,
  initialRole = null,
  onEnterAsStudent,
  onOpenDeveloperDashboard,
}) => {
  const [selectedRole, setSelectedRole] = useState<EntryRoleOption>(initialRole);
  const [nameInput, setNameInput] = useState<string>(initialStudentName);
  const [selectedMood, setSelectedMood] = useState<CheckinMoodId | null>(null);
  const [reflectionAnswer, setReflectionAnswer] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [nowDate, setNowDate] = useState<Date>(() => new Date());
  const [visitCount] = useState<number>(() => getCheckinVisitCount());
  const [wishSenderName, setWishSenderName] = useState<string>(initialStudentName);
  const [wishSenderEdited, setWishSenderEdited] = useState<boolean>(false);
  const [wishMessage, setWishMessage] = useState<string>('');
  const [wishError, setWishError] = useState<string | null>(null);
  const [wishSending, setWishSending] = useState<boolean>(false);
  const [wishSentEntry, setWishSentEntry] = useState<DeveloperBirthdayWishEntry | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const answerRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowDate(new Date());
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (selectedRole === 'mahasiswa') {
      window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  }, [selectedRole]);

  const isBirthdayToday = isDeveloperBirthday(nowDate);
  const dailyMotivation = useMemo(() => getDailyGaulMotivation(nowDate), [nowDate]);
  const fullDateLabel = useMemo(() => formatIndonesianFullDate(nowDate), [nowDate]);

  const contextualGreeting = useMemo(() => {
    const moodToUse = selectedMood ?? 'bersyukur';
    return buildContextualCheckinGreeting({
      studentName: nameInput.trim() || 'Teman',
      mood: moodToUse,
      visitCount,
      now: nowDate,
    });
  }, [nameInput, selectedMood, visitCount, nowDate]);

  const handleSelectMahasiswa = () => {
    setSelectedRole('mahasiswa');
    setErrorMsg(null);
  };

  const handleSelectDeveloper = () => {
    setSelectedRole('developer');
    setErrorMsg(null);
    onOpenDeveloperDashboard();
  };

  const handleNameChange = (value: string) => {
    setNameInput(value);
    if (!wishSenderEdited) {
      setWishSenderName(value);
    }
    if (errorMsg) {
      setErrorMsg(null);
    }
  };

  const handleSubmitBirthdayWish = async (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateBirthdayWishInput({
      senderName: wishSenderName,
      wishMessage,
    });
    if (!check.valid) {
      setWishError(check.error ?? 'Mohon lengkapi nama pengirim dan ucapan ulang tahun.');
      return;
    }

    setWishSending(true);
    setWishError(null);
    const entry = createBirthdayWishEntry({
      senderName: check.trimmedName,
      wishMessage: check.trimmedWish,
      now: nowDate,
    });
    saveLocalBirthdayWish(entry);
    await submitBirthdayWishToCloud(entry).catch(() => {
      // Tetap konfirmasi pengiriman lokal bila offline sementara
    });
    setWishSending(false);
    setWishSentEntry(entry);
    setWishMessage('');
  };

  const handleSelectMood = (mood: CheckinMoodId) => {
    setSelectedMood(mood);
    setErrorMsg(null);
    window.requestAnimationFrame(() => {
      answerRef.current?.focus();
    });
  };

  const handleSubmitStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateInitialCheckin({
      studentName: nameInput,
      mood: selectedMood,
      reflectionAnswer,
    });
    if (!check.valid || !selectedMood) {
      setErrorMsg(check.error ?? 'Silakan lengkapi nama, kabar saat ini, dan refleksi awal.');
      if (check.trimmedName.length < 2) {
        inputRef.current?.focus();
      } else if (selectedMood) {
        answerRef.current?.focus();
      }
      return;
    }

    const finalGreeting = buildContextualCheckinGreeting({
      studentName: check.trimmedName,
      mood: selectedMood,
      visitCount,
      now: nowDate,
    });

    setErrorMsg(null);
    onEnterAsStudent({
      studentName: check.trimmedName,
      mood: selectedMood,
      promptMessage: finalGreeting,
      reflectionAnswer: check.trimmedAnswer,
    });
  };

  const copyrightNotice = formatCopyrightNotice(branding.appName, nowDate);

  return (
    <div
      data-testid="welcome-entry-gate"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden text-white transition-colors"
      style={{
        background:
          'linear-gradient(135deg, var(--theme-hero-from) 0%, var(--theme-hero-via) 52%, var(--theme-hero-to) 100%)',
      }}
    >
      <VantaHeroBackground paletteId={activePalette} />

      {/* Centered Entry Workspace */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-7 sm:py-10">
        <div className="w-full max-w-2xl mx-auto space-y-5">
          {/* App Branding Lockup */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="flex flex-col items-center text-center gap-2.5"
          >
            <img
              src={branding.logoSrc}
              alt={`Logo ${branding.fullTitle}`}
              data-testid="welcome-app-logo"
              onError={(e) => {
                if (e.currentTarget.src !== appEmblemLogo) {
                  e.currentTarget.src = appEmblemLogo;
                }
              }}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-contain drop-shadow-xl"
            />
            <div className="space-y-0.5">
              <p className="text-lg sm:text-xl font-extrabold tracking-normal text-white">
                {branding.appName}
              </p>
              <p className="text-xs sm:text-sm font-medium text-white/85">
                {branding.appSubtitle}
              </p>
            </div>
          </motion.div>

          {/* Auto-Updating Daily Motivation Banner */}
          <motion.section
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.02, ease: 'easeOut' }}
            aria-label="Motivasi Gaul Harian"
            data-testid="welcome-daily-motivation"
            className="panel-theme-card text-slate-900 rounded-2xl overflow-hidden shadow-lg border"
          >
            <div className="px-5 py-3.5 sm:px-6 sm:py-4 flex items-start gap-3">
              <div
                className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 mt-0.5"
                style={{
                  backgroundColor: 'var(--theme-tint-bg)',
                  borderColor: 'var(--theme-tint-border)',
                  color: 'var(--theme-primary)',
                }}
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  <span style={{ color: 'var(--theme-primary)' }}>Motivasi Gaul Hari Ini</span>
                  <span aria-hidden="true">·</span>
                  <span>{fullDateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dailyMotivation.vibeTag}</span>
                </div>
                <p
                  data-testid="welcome-daily-quote-text"
                  className="text-xs sm:text-sm font-bold text-slate-900 leading-relaxed"
                >
                  “{dailyMotivation.quote}”
                </p>
              </div>
            </div>
          </motion.section>

          {/* May 13 Developer Birthday Notification & Student Wishes Box */}
          {isBirthdayToday && (
            <motion.section
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, delay: 0.03, ease: 'easeOut' }}
              aria-labelledby="welcome-birthday-heading"
              data-testid="welcome-birthday-banner"
              className="panel-theme-card text-slate-900 rounded-2xl overflow-hidden shadow-xl border"
            >
              <div
                className="h-1.5 w-full"
                style={{
                  background:
                    'linear-gradient(90deg, #D97706, var(--theme-primary), #F59E0B)',
                }}
              />
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div
                    className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 bg-amber-50 border-amber-200 text-amber-700"
                  >
                    <Cake className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-extrabold uppercase tracking-wider">
                      <span aria-hidden="true">🎂</span>
                      <span>Spesial 13 Mei {nowDate.getFullYear()} · Ulang Tahun Pengembang</span>
                    </span>
                    <h2
                      id="welcome-birthday-heading"
                      className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug"
                    >
                      Hari Ini Mr. T Sedang Berulang Tahun!
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      Yuk titipkan ucapan ulang tahun dan doa terbaikmu untuk Mr. T (Pengembang aplikasi ini). Pesanmu akan langsung masuk ke halaman pengembang agar dapat dibaca oleh Mr. T lengkap dengan nama pengirim dan waktu kirimnya.
                    </p>
                  </div>
                </div>

                {wishSentEntry ? (
                  <div
                    data-testid="birthday-wish-success"
                    className="rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 space-y-2.5"
                  >
                    <div className="flex items-start gap-2.5 text-emerald-900">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <div className="space-y-1">
                        <p className="text-xs sm:text-sm font-extrabold">
                          Ucapan &amp; doamu dari {wishSentEntry.senderName} telah dikirimkan ke halaman pengembang!
                        </p>
                        <p className="text-xs text-emerald-800 leading-relaxed">
                          “{wishSentEntry.wishMessage}”
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      data-testid="birthday-wish-another-btn"
                      onClick={() => setWishSentEntry(null)}
                      className="px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-emerald-800 text-xs font-bold hover:bg-emerald-100/60 transition-colors cursor-pointer"
                    >
                      Kirim Ucapan Lainnya
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmitBirthdayWish}
                    data-testid="welcome-birthday-wish-form"
                    className="pt-3 border-t border-slate-200/80 space-y-3"
                  >
                    <div className="space-y-1.5">
                      <label
                        htmlFor="birthday-wish-sender-input"
                        className="block text-xs sm:text-sm font-bold text-slate-800"
                      >
                        Nama Pengirim <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="birthday-wish-sender-input"
                        data-testid="birthday-wish-sender-input"
                        type="text"
                        maxLength={80}
                        value={wishSenderName}
                        onChange={(e) => {
                          setWishSenderEdited(true);
                          setWishSenderName(e.target.value);
                          if (wishError) setWishError(null);
                        }}
                        placeholder="Contoh: Tarisa Fitri"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 bg-white focus:outline-none focus:ring-2 focus:border-[#003B8E] focus:ring-[#003B8E]/20"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="birthday-wish-message-input"
                        className="block text-xs sm:text-sm font-bold text-slate-800"
                      >
                        Ucapan &amp; Doa untuk Mr. T <span className="text-rose-600">*</span>
                      </label>
                      <textarea
                        id="birthday-wish-message-input"
                        data-testid="birthday-wish-message-input"
                        rows={2}
                        maxLength={600}
                        value={wishMessage}
                        onChange={(e) => {
                          setWishMessage(e.target.value);
                          if (wishError) setWishError(null);
                        }}
                        placeholder="Tulis ucapan ulang tahun dan doa terbaikmu untuk Mr. T di sini..."
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 bg-white resize-y focus:outline-none focus:ring-2 focus:border-[#003B8E] focus:ring-[#003B8E]/20"
                      />
                    </div>

                    {wishError && (
                      <p
                        role="alert"
                        data-testid="birthday-wish-error"
                        className="text-xs font-semibold text-rose-600"
                      >
                        {wishError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={wishSending}
                      data-testid="birthday-wish-submit-btn"
                      className="w-full min-h-[44px] py-2.5 px-4 rounded-xl text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-[0.99] disabled:opacity-60 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                      style={{ backgroundColor: 'var(--theme-primary)' }}
                    >
                      <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {wishSending
                          ? 'Mengirim Ucapan...'
                          : 'Kirim Ucapan & Doa ke Halaman Pengembang'}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </motion.section>
          )}

          {/* Main "Masuk Sebagai" Panel */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            aria-labelledby="welcome-panel-heading"
            data-testid="welcome-role-panel"
            className="panel-theme-card text-slate-900 rounded-2xl overflow-hidden shadow-2xl border"
          >
            <div
              className="h-1.5 w-full"
              style={{
                background:
                  'linear-gradient(90deg, var(--theme-primary), var(--theme-secondary), var(--theme-accent))',
              }}
            />

            <div className="p-5 sm:p-7 space-y-5">
              <div className="space-y-1">
                <h1
                  id="welcome-panel-heading"
                  className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  Masuk Sebagai
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Pilih akses peran Anda untuk mulai menggunakan platform belajar dan alat pendukung mahasiswa.
                </p>
              </div>

              {/* Two Role Options — Unified Portal Panel Style & Color */}
              <div
                role="radiogroup"
                aria-label="Opsi Masuk Sebagai"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedRole === 'mahasiswa'}
                  data-testid="role-option-mahasiswa"
                  onClick={handleSelectMahasiswa}
                  className={`group morph-glass-card text-left rounded-2xl overflow-hidden border-2 transition-all duration-150 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                    selectedRole === 'mahasiswa'
                      ? 'shadow-lg'
                      : 'hover:-translate-y-0.5'
                  }`}
                  style={
                    selectedRole === 'mahasiswa'
                      ? { borderColor: 'var(--theme-primary)' }
                      : { borderColor: 'var(--theme-panel-border)' }
                  }
                >
                  <span aria-hidden="true" className="morph-glass-card-shine" />
                  <div
                    className="h-1.5 w-full shrink-0"
                    style={{
                      background:
                        'linear-gradient(90deg, var(--theme-primary), var(--theme-secondary), var(--theme-accent))',
                    }}
                  />
                  <div className="relative z-10 p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: 'var(--theme-tint-bg)',
                          borderColor: 'var(--theme-tint-border)',
                          color: 'var(--theme-primary)',
                        }}
                      >
                        <GraduationCap className="w-5 h-5" aria-hidden="true" />
                      </div>
                      {selectedRole === 'mahasiswa' && (
                        <CheckCircle2
                          className="w-5 h-5 shrink-0"
                          style={{ color: 'var(--theme-primary)' }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm sm:text-[15px] font-extrabold text-slate-900 leading-snug">
                        Mahasiswa/Pengunjung
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Isi nama lengkap dan kabar refleksi singkat sebelum masuk portal.
                      </p>
                    </div>
                  </div>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={selectedRole === 'developer'}
                  data-testid="role-option-developer"
                  onClick={handleSelectDeveloper}
                  className={`group morph-glass-card text-left rounded-2xl overflow-hidden border-2 transition-all duration-150 cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                    selectedRole === 'developer'
                      ? 'shadow-lg'
                      : 'hover:-translate-y-0.5'
                  }`}
                  style={
                    selectedRole === 'developer'
                      ? { borderColor: 'var(--theme-primary)' }
                      : { borderColor: 'var(--theme-panel-border)' }
                  }
                >
                  <span aria-hidden="true" className="morph-glass-card-shine" />
                  <div
                    className="h-1.5 w-full shrink-0"
                    style={{
                      background:
                        'linear-gradient(90deg, var(--theme-primary), var(--theme-secondary), var(--theme-accent))',
                    }}
                  />
                  <div className="relative z-10 p-4 flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-2">
                      <div
                        className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: 'var(--theme-tint-bg)',
                          borderColor: 'var(--theme-tint-border)',
                          color: 'var(--theme-primary)',
                        }}
                      >
                        <Lock className="w-5 h-5" aria-hidden="true" />
                      </div>
                      {selectedRole === 'developer' && (
                        <CheckCircle2
                          className="w-5 h-5 shrink-0"
                          style={{ color: 'var(--theme-primary)' }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm sm:text-[15px] font-extrabold text-slate-900 leading-snug">
                        Developer/Pengembang
                      </p>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Masuk ke panel pengembang dan pengelolaan aplikasi.
                      </p>
                    </div>
                  </div>
                </button>
              </div>

              {/* Mahasiswa/Pengunjung Form: Name + Initial Mood Check-In + Contextual Greeting + Reflection Answer */}
              {selectedRole === 'mahasiswa' && (
                <motion.form
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  onSubmit={handleSubmitStudent}
                  data-testid="welcome-mahasiswa-form"
                  className="pt-4 border-t border-slate-200/80 space-y-4"
                >
                  {/* Step 1: Full Name */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="welcome-student-name-input"
                      className="block text-sm font-bold text-slate-800"
                    >
                      Nama Lengkap <span className="text-rose-600">*</span>
                    </label>
                    <input
                      ref={inputRef}
                      id="welcome-student-name-input"
                      data-testid="welcome-student-name-input"
                      type="text"
                      value={nameInput}
                      onChange={(e) => handleNameChange(e.target.value)}
                      placeholder="Contoh: Tarisa Fitri"
                      autoComplete="name"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-base text-slate-900 placeholder:text-slate-400 bg-white transition-colors focus:outline-none focus:ring-2 focus:border-[#003B8E] focus:ring-[#003B8E]/20"
                    />
                  </div>

                  {/* Step 2: Kabar & Perasaan Awal */}
                  <div className="space-y-2">
                    <p className="text-sm font-bold text-slate-800">
                      Gimana kabarmu hari ini? <span className="text-rose-600">*</span>
                    </p>
                    <div
                      role="radiogroup"
                      aria-label="Kabar dan perasaan saat ini"
                      className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                    >
                      {CHECKIN_MOOD_OPTIONS.map((opt) => {
                        const active = selectedMood === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="radio"
                            aria-checked={active}
                            data-testid={`checkin-mood-${opt.id}`}
                            onClick={() => handleSelectMood(opt.id)}
                            title={opt.hint}
                            className={`min-h-[44px] px-3 py-2 rounded-xl border text-left text-xs font-bold transition-all cursor-pointer flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                              active
                                ? 'shadow-sm bg-white'
                                : 'bg-white/75 border-slate-300/80 text-slate-700 hover:bg-white'
                            }`}
                            style={
                              active
                                ? {
                                    borderColor: 'var(--theme-primary)',
                                    backgroundColor: 'var(--theme-tint-bg)',
                                    color: 'var(--theme-primary)',
                                  }
                                : undefined
                            }
                          >
                            <span className="text-base leading-none shrink-0" aria-hidden="true">
                              {opt.emoji}
                            </span>
                            <span className="truncate">{opt.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Warm Personalized Contextual Greeting & Reflection Input */}
                  {selectedMood && (
                    <motion.div
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="space-y-3"
                    >
                      <div
                        data-testid="welcome-personalized-greeting"
                        className="rounded-xl border p-3.5 sm:p-4 space-y-1.5"
                        style={{
                          backgroundColor: 'var(--theme-tint-bg)',
                          borderColor: 'var(--theme-tint-border)',
                        }}
                      >
                        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--theme-primary)' }}>
                          <HeartHandshake className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Sapaan &amp; Refleksi Awal</span>
                        </div>
                        <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                          {contextualGreeting}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="welcome-reflection-answer-input"
                          className="block text-sm font-bold text-slate-800"
                        >
                          Jawaban / Cerita Singkatmu <span className="text-rose-600">*</span>
                        </label>
                        <textarea
                          ref={answerRef}
                          id="welcome-reflection-answer-input"
                          data-testid="welcome-reflection-answer-input"
                          rows={2}
                          maxLength={600}
                          value={reflectionAnswer}
                          onChange={(e) => {
                            setReflectionAnswer(e.target.value);
                            if (errorMsg) setErrorMsg(null);
                          }}
                          placeholder="Ceritakan singkat di sini ya... (terpantau oleh pengembang untuk menyapa dan menyemangati peserta)"
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 bg-white resize-y focus:outline-none focus:ring-2 focus:border-[#003B8E] focus:ring-[#003B8E]/20"
                        />
                      </div>
                    </motion.div>
                  )}

                  {errorMsg && (
                    <p
                      id="welcome-checkin-error"
                      role="alert"
                      data-testid="welcome-checkin-error"
                      className="text-xs font-semibold text-rose-600"
                    >
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    data-testid="welcome-enter-btn"
                    className="w-full min-h-[44px] py-3 px-4 rounded-xl text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-all hover:brightness-110 active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                    style={{ backgroundColor: 'var(--theme-primary)' }}
                  >
                    <span>Masuk ke Aplikasi</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </motion.form>
              )}
            </div>
          </motion.section>
        </div>
      </main>

      {/* Bottom Corner Dynamic Copyright */}
      <footer className="relative z-10 w-full px-4 sm:px-8 pb-4 pt-2 flex justify-end">
        <p
          data-testid="welcome-copyright-footer"
          className="text-xs font-semibold text-white/85 text-right"
        >
          {copyrightNotice}
        </p>
      </footer>
    </div>
  );
};
