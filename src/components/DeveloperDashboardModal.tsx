import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  Clock,
  LogIn,
  LogOut,
  MessageSquareHeart,
  NotebookPen,
  Radio,
  Search,
  ShieldAlert,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, User } from 'firebase/auth';
import {
  auth,
  googleProvider,
  isDeveloperUser,
} from '../firebase';
import {
  deleteCloudRating,
  deleteCloudReflection,
  subscribeToCloudRatings,
  subscribeToCloudReflections,
} from '../utils/feedbackCloud';
import {
  calculateRatingStats,
  DeveloperRatingEntry,
  formatRelativeTimeIndonesian,
  formatSpecificIndonesianDateTime,
  READINESS_LABELS,
  ReflectionEntry,
} from '../utils/feedbackStorage';

interface DeveloperDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FeedTab = 'all' | 'reflections' | 'ratings';

type UnifiedFeedItem =
  | {
      kind: 'reflection';
      id: string;
      createdAt: string;
      data: ReflectionEntry;
    }
  | {
      kind: 'rating';
      id: string;
      createdAt: string;
      data: DeveloperRatingEntry;
    };

export const DeveloperDashboardModal: React.FC<DeveloperDashboardModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [user, setUser] = useState<User | null>(() => auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [reflections, setReflections] = useState<ReflectionEntry[]>([]);
  const [ratings, setRatings] = useState<DeveloperRatingEntry[]>([]);
  const [loadingCloud, setLoadingCloud] = useState(false);
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [deletingKey, setDeletingKey] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<FeedTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [subFilter, setSubFilter] = useState<string>('all');
  const [nowTick, setNowTick] = useState<Date>(() => new Date());

  const isAdmin = isDeveloperUser(user);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    setNowTick(new Date());
    const timer = window.setInterval(() => {
      setNowTick(new Date());
    }, 30000);
    return () => window.clearInterval(timer);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || !isAdmin) {
      return;
    }

    setLoadingCloud(true);
    setCloudError(null);
    let refLoaded = false;
    let ratLoaded = false;

    const markLoaded = () => {
      if (refLoaded && ratLoaded) {
        setLoadingCloud(false);
      }
    };

    const unsubReflections = subscribeToCloudReflections(
      (items) => {
        setReflections(items);
        refLoaded = true;
        markLoaded();
      },
      () => {
        setCloudError('Gagal memuat data refleksi dari server. Periksa koneksi atau izin akses.');
        setLoadingCloud(false);
      }
    );

    const unsubRatings = subscribeToCloudRatings(
      (items) => {
        setRatings(items);
        ratLoaded = true;
        markLoaded();
      },
      () => {
        setCloudError('Gagal memuat data rating dari server. Periksa koneksi atau izin akses.');
        setLoadingCloud(false);
      }
    );

    return () => {
      unsubReflections();
      unsubRatings();
    };
  }, [isOpen, isAdmin]);

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('popup-closed-by-user')) {
        setAuthError('Jendela login Google ditutup sebelum selesai.');
      } else if (msg.includes('popup-blocked')) {
        setAuthError('Popup login diblokir peramban. Izinkan popup untuk melanjutkan.');
      } else {
        setAuthError('Gagal masuk dengan akun Google. Silakan coba lagi.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOut(auth);
      setReflections([]);
      setRatings([]);
    } catch {
      setAuthError('Gagal keluar dari akun. Silakan coba lagi.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleDeleteReflection = async (id: string) => {
    setDeletingKey(`reflection:${id}`);
    setCloudError(null);
    try {
      await deleteCloudReflection(id);
    } catch {
      setCloudError('Gagal menghapus refleksi dari server.');
    } finally {
      setDeletingKey(null);
    }
  };

  const handleDeleteRating = async (id: string) => {
    setDeletingKey(`rating:${id}`);
    setCloudError(null);
    try {
      await deleteCloudRating(id);
    } catch {
      setCloudError('Gagal menghapus rating dari server.');
    } finally {
      setDeletingKey(null);
    }
  };

  const ratingStats = useMemo(() => calculateRatingStats(ratings), [ratings]);

  const readinessCounts = useMemo(() => {
    let menguasai = 0;
    let pendalaman = 0;
    let kesulitan = 0;
    for (const r of reflections) {
      if (r.readiness === 'menguasai') menguasai += 1;
      else if (r.readiness === 'pendalaman') pendalaman += 1;
      else kesulitan += 1;
    }
    return { menguasai, pendalaman, kesulitan };
  }, [reflections]);

  const unifiedFeed = useMemo<UnifiedFeedItem[]>(() => {
    const items: UnifiedFeedItem[] = [];
    if (activeTab === 'all' || activeTab === 'reflections') {
      for (const r of reflections) {
        items.push({ kind: 'reflection', id: r.id, createdAt: r.createdAt, data: r });
      }
    }
    if (activeTab === 'all' || activeTab === 'ratings') {
      for (const rt of ratings) {
        items.push({ kind: 'rating', id: rt.id, createdAt: rt.createdAt, data: rt });
      }
    }
    items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const q = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      if (subFilter !== 'all') {
        if (subFilter.startsWith('readiness:')) {
          const target = subFilter.replace('readiness:', '');
          if (item.kind !== 'reflection' || item.data.readiness !== target) return false;
        } else if (subFilter.startsWith('prodi:')) {
          const target = subFilter.replace('prodi:', '');
          if (item.kind !== 'rating' || item.data.prodi !== target) return false;
        }
      }

      if (!q) return true;
      if (item.kind === 'reflection') {
        return (
          item.data.studentName.toLowerCase().includes(q) ||
          item.data.courseLabel.toLowerCase().includes(q) ||
          item.data.reflectionText.toLowerCase().includes(q) ||
          item.data.nextAction.toLowerCase().includes(q)
        );
      }
      return (
        item.data.studentName.toLowerCase().includes(q) ||
        item.data.prodi.toLowerCase().includes(q) ||
        item.data.feedbackText.toLowerCase().includes(q)
      );
    });
  }, [activeTab, reflections, ratings, searchQuery, subFilter]);

  const latestItemTimestamp = useMemo(() => {
    const allDates = [
      ...reflections.map((r) => r.createdAt),
      ...ratings.map((rt) => rt.createdAt),
    ];
    if (allDates.length === 0) return null;
    allDates.sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    return allDates[0];
  }, [reflections, ratings]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 backdrop-blur-[2px] p-3 sm:p-5"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="developer-dashboard-title"
        data-testid="developer-dashboard-modal"
        className="w-full max-w-5xl max-h-[90vh] rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="text-white px-5 py-4 flex items-center justify-between gap-4 border-b-4 shrink-0"
          style={{
            backgroundColor: 'var(--theme-header-main)',
            borderColor: 'var(--theme-accent)',
          }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <Activity className="w-5 h-5" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 id="developer-dashboard-title" className="text-sm sm:text-lg font-extrabold text-white leading-snug">
                  Panel Pengembang Real-Time
                </h2>
                {isAdmin && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold whitespace-nowrap shrink-0">
                    <Radio className="w-3 h-3" aria-hidden="true" />
                    <span>Live Real-Time · Tersinkronisasi</span>
                  </span>
                )}
              </div>
              <p className="text-[11px] sm:text-xs text-white/80 leading-snug mt-0.5">
                Pemantauan langsung refleksi peserta dan rating untuk Mr. T beserta waktu spesifik
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Panel Pengembang"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50 space-y-5">
          {!authReady ? (
            <div className="py-12 text-center text-sm text-slate-600">
              Memeriksa sesi autentikasi pengembang...
            </div>
          ) : !user ? (
            <div className="max-w-lg mx-auto bg-white rounded-xl border border-slate-200 p-5 sm:p-8 text-center space-y-4 shadow-sm">
              <div
                className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center border"
                style={{
                  backgroundColor: 'var(--theme-tint-bg)',
                  borderColor: 'var(--theme-tint-border)',
                  color: 'var(--theme-primary)',
                }}
              >
                <LogIn className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Masuk sebagai Pengembang Aplikasi
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Panel ini hanya untuk pengembang aplikasi.
                </p>
              </div>

              {authError && (
                <p role="alert" className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {authError}
                </p>
              )}

              <button
                type="button"
                data-testid="dev-google-signin-btn"
                disabled={authBusy}
                onClick={handleGoogleSignIn}
                className="px-4 sm:px-5 py-2.5 rounded-lg text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all hover:brightness-110 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{authBusy ? 'Menghubungkan...' : 'Masuk sebagai pengembang'}</span>
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="max-w-lg mx-auto bg-white rounded-xl border border-amber-200 p-6 sm:p-8 text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl mx-auto bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center">
                <ShieldAlert className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-lg font-extrabold text-slate-900">
                  Akses Dibatasi untuk Pengembang
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Anda saat ini masuk sebagai{' '}
                  <strong className="text-slate-900">{user.email ?? 'Akun tidak dikenal'}</strong>.
                  Panel ini hanya untuk pengembang aplikasi yang terdaftar.
                </p>
              </div>

              {authError && (
                <p role="alert" className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
                  {authError}
                </p>
              )}

              <button
                type="button"
                disabled={authBusy}
                onClick={handleSignOut}
                className="px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="w-4 h-4" aria-hidden="true" />
                <span>Keluar &amp; Ganti Akun</span>
              </button>
            </div>
          ) : (
            <>
              {/* Account Bar */}
              <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs sm:text-sm text-slate-700">
                  Masuk sebagai pengembang:{' '}
                  <strong className="text-slate-900 font-mono-tabular">{user.email}</strong>
                </div>
                <button
                  type="button"
                  disabled={authBusy}
                  onClick={handleSignOut}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Keluar</span>
                </button>
              </div>

              {cloudError && (
                <div role="alert" className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm font-semibold text-rose-800 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{cloudError}</span>
                </div>
              )}

              {/* 4 KPI Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <div className="bg-white rounded-xl border border-slate-200 p-4">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Total Refleksi Masuk</p>
                  <p className="font-mono-tabular text-2xl font-extrabold text-slate-900 mt-1">
                    {reflections.length}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Catatan evaluasi peserta</p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-4">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Rata-Rata Rating</p>
                  <p className="font-mono-tabular text-2xl font-extrabold text-slate-900 mt-1 inline-flex items-center gap-1.5">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-500" aria-hidden="true" />
                    <span>{ratingStats.totalCount > 0 ? ratingStats.averageScore : '—'}</span>
                    <span className="text-sm font-semibold text-slate-500">/ 5</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    Dari {ratingStats.totalCount} penilaian peserta
                  </p>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-4">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Sebaran Kesiapan</p>
                  <div className="mt-1.5 space-y-0.5 text-xs font-semibold tabular-nums">
                    <p className="text-emerald-800">Menguasai: {readinessCounts.menguasai}</p>
                    <p className="text-amber-800">Pendalaman: {readinessCounts.pendalaman}</p>
                    <p className="text-rose-800">Kesulitan: {readinessCounts.kesulitan}</p>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-4">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Pembaruan Terakhir</p>
                  {latestItemTimestamp ? (
                    <>
                      <p className="text-xs font-extrabold text-slate-900 mt-1.5 leading-snug tabular-nums">
                        {formatSpecificIndonesianDateTime(latestItemTimestamp)}
                      </p>
                      <p className="text-xs font-semibold text-emerald-700 mt-1">
                        {formatRelativeTimeIndonesian(latestItemTimestamp, nowTick)}
                      </p>
                    </>
                  ) : (
                    <p className="text-xs text-slate-500 mt-2">Belum ada kiriman masuk</p>
                  )}
                </div>
              </div>

              {/* Filter & Search Bar */}
              <div className="bg-white rounded-xl border border-slate-200 p-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div role="tablist" aria-label="Filter jenis umpan balik" className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'all', label: `Semua (${reflections.length + ratings.length})` },
                      { id: 'reflections', label: `Refleksi Peserta (${reflections.length})` },
                      { id: 'ratings', label: `Rating Pengembang (${ratings.length})` },
                    ] as const
                  ).map((tab) => {
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          selected
                            ? 'text-white shadow-sm'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                        style={selected ? { backgroundColor: 'var(--theme-primary)' } : undefined}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-1 lg:max-w-md">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari nama, matkul, atau isi..."
                      aria-label="Cari umpan balik peserta"
                      className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600/25"
                    />
                  </div>

                  <select
                    value={subFilter}
                    onChange={(e) => setSubFilter(e.target.value)}
                    aria-label="Filter kategori tambahan"
                    className="px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-800 focus:outline-none"
                  >
                    <option value="all">Semua Kategori</option>
                    <option value="readiness:menguasai">Refleksi: Sudah Menguasai</option>
                    <option value="readiness:pendalaman">Refleksi: Perlu Pendalaman</option>
                    <option value="readiness:kesulitan">Refleksi: Masih Kesulitan</option>
                    <option value="prodi:PGSD">Rating: Prodi PGSD</option>
                    <option value="prodi:PAI">Rating: Prodi PAI</option>
                    <option value="prodi:KEARSIPAN">Rating: Prodi Kearsipan</option>
                  </select>
                </div>
              </div>

              {/* Chronological Feed */}
              <div className="space-y-3">
                {loadingCloud ? (
                  <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-600">
                    Menghubungkan aliran data real-time dari Firestore...
                  </div>
                ) : unifiedFeed.length === 0 ? (
                  <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                    Belum ada kiriman refleksi atau rating yang sesuai filter saat ini.
                  </div>
                ) : (
                  unifiedFeed.map((item) => {
                    const exactTime = formatSpecificIndonesianDateTime(item.createdAt);
                    const relativeTime = formatRelativeTimeIndonesian(item.createdAt, nowTick);

                    if (item.kind === 'reflection') {
                      const entry = item.data;
                      const isDeleting = deletingKey === `reflection:${entry.id}`;
                      return (
                        <article
                          key={`ref-${entry.id}`}
                          className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-2.5 shadow-sm"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-50 border border-teal-200 text-teal-800 font-bold whitespace-nowrap shrink-0">
                                <NotebookPen className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Refleksi</span>
                              </span>
                              <span className="font-extrabold text-slate-900 text-sm">{entry.studentName}</span>
                              <span aria-hidden="true" className="text-slate-300">·</span>
                              <span className="font-semibold text-slate-700">{entry.courseLabel}</span>
                              {typeof entry.examScore === 'number' && (
                                <>
                                  <span aria-hidden="true" className="text-slate-300">·</span>
                                  <span className="font-mono-tabular font-bold text-slate-900">
                                    Skor {entry.examScore}
                                  </span>
                                </>
                              )}
                              <span aria-hidden="true" className="text-slate-300">·</span>
                              <span
                                className={`font-bold ${
                                  entry.readiness === 'menguasai'
                                    ? 'text-emerald-700'
                                    : entry.readiness === 'kesulitan'
                                    ? 'text-rose-700'
                                    : 'text-amber-700'
                                }`}
                              >
                                {READINESS_LABELS[entry.readiness]}
                              </span>
                            </div>

                            <button
                              type="button"
                              disabled={isDeleting}
                              onClick={() => handleDeleteReflection(entry.id)}
                              aria-label={`Hapus refleksi dari ${entry.studentName}`}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0 disabled:opacity-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
                            <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                            <span className="font-semibold text-slate-800">{exactTime}</span>
                            <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">
                              {relativeTime}
                            </span>
                          </div>

                          <p className="text-sm text-slate-800 leading-relaxed">{entry.reflectionText}</p>
                          {entry.nextAction && (
                            <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                              <strong className="text-slate-800">Target Belajar:</strong> {entry.nextAction}
                            </p>
                          )}
                        </article>
                      );
                    }

                    const ratingEntry = item.data;
                    const isDeleting = deletingKey === `rating:${ratingEntry.id}`;
                    return (
                      <article
                        key={`rat-${ratingEntry.id}`}
                        className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-2.5 shadow-sm"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 font-bold whitespace-nowrap shrink-0">
                              <MessageSquareHeart className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Rating</span>
                            </span>
                            <span className="font-extrabold text-slate-900 text-sm">{ratingEntry.studentName}</span>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="font-semibold text-slate-700">Prodi {ratingEntry.prodi}</span>
                            <span aria-hidden="true" className="text-slate-300">·</span>
                            <span className="font-mono-tabular font-extrabold text-amber-800 inline-flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
                              <span>{ratingEntry.rating}/5 Bintang</span>
                            </span>
                          </div>

                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => handleDeleteRating(ratingEntry.id)}
                            aria-label={`Hapus rating dari ${ratingEntry.studentName}`}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0 disabled:opacity-50 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                          <span className="font-semibold text-slate-800">{exactTime}</span>
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold">
                            {relativeTime}
                          </span>
                        </div>

                        {ratingEntry.feedbackText ? (
                          <p className="text-sm text-slate-800 leading-relaxed">{ratingEntry.feedbackText}</p>
                        ) : (
                          <p className="text-xs italic text-slate-500">
                            Peserta memberikan rating bintang tanpa pesan teks tambahan.
                          </p>
                        )}
                      </article>
                    );
                  })
                )}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <p className="text-xs text-slate-500">
            Data disinkronkan secara real-time melalui Firebase Firestore dengan stempel waktu server.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
            style={{ backgroundColor: 'var(--theme-header-main)' }}
          >
            Tutup Panel
          </button>
        </div>
      </div>
    </div>
  );
};
