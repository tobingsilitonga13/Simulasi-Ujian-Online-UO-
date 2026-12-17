import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  AlertCircle,
  Cake,
  Clock,
  Database,
  HeartHandshake,
  Layers,
  LogIn,
  LogOut,
  MessageSquareHeart,
  NotebookPen,
  PlusCircle,
  Radio,
  Search,
  ShieldAlert,
  Star,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  auth,
  googleProvider,
  isDeveloperUser,
} from '../firebase';
import {
  clearDeveloperAuthPending,
  mapGoogleAuthError,
  markDeveloperAuthPending,
} from '../utils/developerAccess';
import {
  deleteCloudBirthdayWish,
  deleteCloudInitialCheckin,
  deleteCloudRating,
  deleteCloudReflection,
  subscribeToBirthdayWishes,
  subscribeToCloudRatings,
  subscribeToCloudReflections,
  subscribeToInitialCheckins,
} from '../utils/feedbackCloud';
import {
  CHECKIN_MOOD_LABELS,
  CHECKIN_MOOD_OPTIONS,
  DeveloperBirthdayWishEntry,
  getDeveloperBirthdayGreeting,
  InitialCheckinEntry,
  isDeveloperBirthday,
} from '../utils/welcomeCheckin';
import {
  calculateRatingStats,
  DeveloperRatingEntry,
  formatRelativeTimeIndonesian,
  formatSpecificIndonesianDateTime,
  READINESS_LABELS,
  ReflectionEntry,
} from '../utils/feedbackStorage';
import {
  DeveloperCustomFeature,
  DeveloperStudioSnapshot,
  PortalBarOverride,
  PortalStudioConfig,
  saveCachedStudioSnapshot,
  sortCustomFeatures,
} from '../utils/developerStudio';
import {
  deleteBarOverrideFromCloud,
  deleteCustomFeatureFromCloud,
  fetchAdminStudioState,
  saveBarOverrideToCloud,
  saveCustomFeatureToCloud,
  savePortalStudioConfig,
} from '../utils/developerStudioCloud';
import { CourseCode } from '../types/exam';
import { PortalLauncherId } from '../utils/workspaceNavigation';
import { StudioOrganizerTab } from './developer/StudioOrganizerTab';
import { StudioFeaturesCrudTab } from './developer/StudioFeaturesCrudTab';
import { AppDeepInspectorTab } from './developer/AppDeepInspectorTab';
import { VisitorTrafficTab } from './developer/VisitorTrafficTab';
import { CustomFeatureReaderModal } from './CustomFeatureReaderModal';
import { VisitorLogEntry } from '../utils/visitorAnalytics';
import {
  deleteVisitorLog,
  deleteVisitorLogsBatch,
  subscribeToVisitorLogs,
} from '../utils/visitorCloud';

interface DeveloperDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  studioSnapshot: DeveloperStudioSnapshot;
  onStudioSnapshotChange: (next: DeveloperStudioSnapshot) => void;
  onJumpToCourse?: (code: CourseCode) => void;
  onJumpToApp?: (app: 'simulasi' | 'dokumen' | 'drillbit' | 'modul' | 'karil') => void;
  onExecuteInternalShortcut?: (shortcutValue: string) => void;
}

type StudioSectionTab = 'feedback' | 'visitors' | 'organizer' | 'features' | 'inspector';
type FeedTab = 'all' | 'checkins' | 'wishes' | 'reflections' | 'ratings';

type UnifiedFeedItem =
  | {
      kind: 'checkin';
      id: string;
      createdAt: string;
      data: InitialCheckinEntry;
    }
  | {
      kind: 'birthday_wish';
      id: string;
      createdAt: string;
      data: DeveloperBirthdayWishEntry;
    }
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
  studioSnapshot,
  onStudioSnapshotChange,
  onJumpToCourse,
  onJumpToApp,
  onExecuteInternalShortcut,
}) => {
  const [user, setUser] = useState<User | null>(() => auth.currentUser);
  const [authReady, setAuthReady] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const [studioTab, setStudioTab] = useState<StudioSectionTab>('feedback');
  const [studioSaving, setStudioSaving] = useState(false);
  const [studioNotice, setStudioNotice] = useState<string | null>(null);
  const [previewFeature, setPreviewFeature] = useState<DeveloperCustomFeature | null>(null);

  const [initialCheckins, setInitialCheckins] = useState<InitialCheckinEntry[]>([]);
  const [birthdayWishes, setBirthdayWishes] = useState<DeveloperBirthdayWishEntry[]>([]);
  const [reflections, setReflections] = useState<ReflectionEntry[]>([]);
  const [ratings, setRatings] = useState<DeveloperRatingEntry[]>([]);
  const [visitorLogs, setVisitorLogs] = useState<VisitorLogEntry[]>([]);
  const [loadingCloud, setLoadingCloud] = useState(false);
  const [loadingVisitors, setLoadingVisitors] = useState(false);
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [deletingKey, setDeletingKey] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<FeedTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [subFilter, setSubFilter] = useState<string>('all');
  const [confirmClearFeed, setConfirmClearFeed] = useState(false);
  const [clearingFeed, setClearingFeed] = useState(false);
  const [nowTick, setNowTick] = useState<Date>(() => new Date());

  const isAdmin = isDeveloperUser(user);

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      if (!active) return;
      setUser(nextUser);
      setAuthReady(true);
      if (isDeveloperUser(nextUser)) {
        clearDeveloperAuthPending();
        setAuthError(null);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (previewFeature) {
          setPreviewFeature(null);
          return;
        }
        if (authBusy) return;
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, previewFeature, authBusy, onClose]);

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
    setLoadingVisitors(true);
    setCloudError(null);
    let refLoaded = false;
    let ratLoaded = false;
    let chkLoaded = false;
    let wishLoaded = false;

    const markLoaded = () => {
      if (refLoaded && ratLoaded && chkLoaded && wishLoaded) {
        setLoadingCloud(false);
      }
    };

    const unsubCheckins = subscribeToInitialCheckins(
      (items) => {
        setInitialCheckins(items);
        chkLoaded = true;
        markLoaded();
      },
      () => {
        chkLoaded = true;
        markLoaded();
      }
    );

    const unsubWishes = subscribeToBirthdayWishes(
      (items) => {
        setBirthdayWishes(items);
        wishLoaded = true;
        markLoaded();
      },
      () => {
        wishLoaded = true;
        markLoaded();
      }
    );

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

    const unsubVisitors = subscribeToVisitorLogs(
      (items) => {
        setVisitorLogs(items);
        setLoadingVisitors(false);
      },
      () => {
        setLoadingVisitors(false);
      }
    );

    fetchAdminStudioState()
      .then((freshSnapshot) => {
        onStudioSnapshotChange(freshSnapshot);
        saveCachedStudioSnapshot(freshSnapshot);
      })
      .catch(() => {
        // Fallback ke snapshot cache lokal saat offline atau sebelum dokumen dibuat
      });

    return () => {
      unsubCheckins();
      unsubWishes();
      unsubReflections();
      unsubRatings();
      unsubVisitors();
    };
  }, [isOpen, isAdmin]);

  const commitStudioSnapshot = (next: DeveloperStudioSnapshot) => {
    onStudioSnapshotChange(next);
    saveCachedStudioSnapshot(next);
  };

  const handleSaveConfig = async (nextConfig: PortalStudioConfig) => {
    setStudioSaving(true);
    setCloudError(null);
    setStudioNotice(null);
    try {
      await savePortalStudioConfig(nextConfig);
      commitStudioSnapshot({
        ...studioSnapshot,
        config: {
          ...nextConfig,
          updatedAt: new Date().toISOString(),
        },
      });
      setStudioNotice('Organisasi aplikasi berhasil disimpan ke cloud.');
    } catch {
      setCloudError('Gagal menyimpan organisasi aplikasi ke Firestore.');
    } finally {
      setStudioSaving(false);
    }
  };

  const handleSaveBarOverride = async (override: PortalBarOverride) => {
    setStudioSaving(true);
    setCloudError(null);
    setStudioNotice(null);
    try {
      await saveBarOverrideToCloud(override);
      commitStudioSnapshot({
        ...studioSnapshot,
        barOverrides: {
          ...studioSnapshot.barOverrides,
          [override.id]: override,
        },
      });
      setStudioNotice('Kustomisasi menu utama disimpan.');
    } catch {
      setCloudError('Gagal menyimpan perubahan label menu utama ke Firestore.');
    } finally {
      setStudioSaving(false);
    }
  };

  const handleResetBarOverride = async (barId: PortalLauncherId) => {
    setStudioSaving(true);
    setCloudError(null);
    setStudioNotice(null);
    try {
      await deleteBarOverrideFromCloud(barId);
      const nextOverrides = { ...studioSnapshot.barOverrides };
      delete nextOverrides[barId];
      commitStudioSnapshot({
        ...studioSnapshot,
        barOverrides: nextOverrides,
      });
      setStudioNotice('Label menu dikembalikan ke bawaan.');
    } catch {
      setCloudError('Gagal menghapus label kustom menu dari Firestore.');
    } finally {
      setStudioSaving(false);
    }
  };

  const handleSaveFeature = async (
    feature: Partial<DeveloperCustomFeature> & { id?: string },
    isExisting: boolean
  ) => {
    setStudioSaving(true);
    setCloudError(null);
    setStudioNotice(null);
    try {
      const saved = await saveCustomFeatureToCloud(feature, isExisting);
      const merged = sortCustomFeatures([
        ...studioSnapshot.customFeatures.filter((item) => item.id !== saved.id),
        saved,
      ]);
      commitStudioSnapshot({
        ...studioSnapshot,
        customFeatures: merged,
      });
      setStudioNotice(
        isExisting
          ? `Fitur "${saved.title}" berhasil diperbarui.`
          : `Fitur "${saved.title}" berhasil ditambahkan.`
      );
    } catch (err) {
      setCloudError(
        err instanceof Error
          ? err.message
          : 'Gagal menyimpan fitur tambahan ke Firestore.'
      );
    } finally {
      setStudioSaving(false);
    }
  };

  const handleDeleteFeature = async (featureId: string) => {
    setStudioSaving(true);
    setCloudError(null);
    setStudioNotice(null);
    try {
      await deleteCustomFeatureFromCloud(featureId);
      commitStudioSnapshot({
        ...studioSnapshot,
        customFeatures: studioSnapshot.customFeatures.filter((item) => item.id !== featureId),
      });
      setStudioNotice('Fitur tambahan berhasil dihapus.');
    } catch {
      setCloudError('Gagal menghapus fitur tambahan dari Firestore.');
    } finally {
      setStudioSaving(false);
    }
  };

  const handleImportSnapshot = async (imported: DeveloperStudioSnapshot) => {
    setStudioSaving(true);
    setCloudError(null);
    setStudioNotice(null);
    try {
      await savePortalStudioConfig(imported.config);

      const importedFeatureIds = new Set(imported.customFeatures.map((f) => f.id));
      for (const existing of studioSnapshot.customFeatures) {
        if (!importedFeatureIds.has(existing.id)) {
          await deleteCustomFeatureFromCloud(existing.id);
        }
      }

      const savedFeatures: DeveloperCustomFeature[] = [];
      for (const feat of imported.customFeatures) {
        const exists = studioSnapshot.customFeatures.some((f) => f.id === feat.id);
        const saved = await saveCustomFeatureToCloud(feat, exists);
        savedFeatures.push(saved);
      }

      const importedBarIds = new Set(Object.keys(imported.barOverrides) as PortalLauncherId[]);
      for (const existingBarId of Object.keys(studioSnapshot.barOverrides) as PortalLauncherId[]) {
        if (!importedBarIds.has(existingBarId)) {
          await deleteBarOverrideFromCloud(existingBarId);
        }
      }
      for (const ov of Object.values(imported.barOverrides)) {
        if (ov) {
          await saveBarOverrideToCloud(ov);
        }
      }

      commitStudioSnapshot({
        config: {
          ...imported.config,
          updatedAt: new Date().toISOString(),
        },
        customFeatures: sortCustomFeatures(savedFeatures),
        barOverrides: imported.barOverrides,
      });
      setStudioNotice('Cadangan JSON berhasil dipulihkan dan disinkronkan ke Firestore.');
    } catch {
      setCloudError('Sebagian pemulihan cadangan gagal disimpan ke Firestore.');
    } finally {
      setStudioSaving(false);
    }
  };

  const handlePreviewFeature = (feature: DeveloperCustomFeature) => {
    if (feature.actionType === 'internal-shortcut' && onExecuteInternalShortcut) {
      onExecuteInternalShortcut(feature.actionValue);
      onClose();
      return;
    }
    setPreviewFeature(feature);
  };

  const handleGoogleSignIn = async () => {
    setAuthBusy(true);
    setAuthError(null);
    markDeveloperAuthPending();
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      clearDeveloperAuthPending();
      if (!isDeveloperUser(credential.user)) {
        const rejectedEmail = credential.user.email ?? 'akun ini';
        await signOut(auth);
        setInitialCheckins([]);
        setBirthdayWishes([]);
        setReflections([]);
        setRatings([]);
        setAuthError(
          `Akses ditolak. Akun (${rejectedEmail}) tidak terdaftar sebagai pengembang aplikasi sehingga tidak dapat membuka panel ini.`
        );
      }
    } catch (err) {
      clearDeveloperAuthPending();
      const mapped = mapGoogleAuthError(err);
      setAuthError(mapped.message);
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOut(auth);
      setInitialCheckins([]);
      setBirthdayWishes([]);
      setReflections([]);
      setRatings([]);
      setVisitorLogs([]);
    } catch {
      setAuthError('Gagal keluar dari akun. Silakan coba lagi.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleDeleteInitialCheckin = async (id: string) => {
    setDeletingKey(`checkin:${id}`);
    setCloudError(null);
    try {
      await deleteCloudInitialCheckin(id);
    } catch {
      setCloudError('Gagal menghapus jawaban kabar & refleksi awal dari server.');
    } finally {
      setDeletingKey(null);
    }
  };

  const handleDeleteBirthdayWish = async (id: string) => {
    setDeletingKey(`wish:${id}`);
    setCloudError(null);
    try {
      await deleteCloudBirthdayWish(id);
    } catch {
      setCloudError('Gagal menghapus ucapan ulang tahun dari server.');
    } finally {
      setDeletingKey(null);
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

  const handleDeleteVisitorLog = async (id: string) => {
    setDeletingKey(`visitor:${id}`);
    setCloudError(null);
    try {
      await deleteVisitorLog(id);
    } catch {
      setCloudError('Gagal menghapus log kunjungan dari server.');
    } finally {
      setDeletingKey(null);
    }
  };

  const handleBulkDeleteVisitorLogs = async (ids: string[]) => {
    setCloudError(null);
    try {
      await deleteVisitorLogsBatch(ids);
      setStudioNotice(`${ids.length} log kunjungan berhasil dihapus.`);
    } catch {
      setCloudError('Gagal membersihkan sebagian log kunjungan dari server.');
    }
  };

  const handleConfirmClearFilteredFeed = async (itemsToDelete: readonly UnifiedFeedItem[]) => {
    if (itemsToDelete.length === 0) return;
    setClearingFeed(true);
    setCloudError(null);
    try {
      for (const item of itemsToDelete) {
        if (item.kind === 'checkin') {
          await deleteCloudInitialCheckin(item.id);
        } else if (item.kind === 'birthday_wish') {
          await deleteCloudBirthdayWish(item.id);
        } else if (item.kind === 'reflection') {
          await deleteCloudReflection(item.id);
        } else {
          await deleteCloudRating(item.id);
        }
      }
      setConfirmClearFeed(false);
      setStudioNotice(`${itemsToDelete.length} kiriman pada tampilan saat ini berhasil dihapus.`);
    } catch {
      setCloudError('Gagal menghapus sebagian kiriman dari server.');
    } finally {
      setClearingFeed(false);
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

  const isDeveloperBirthdayToday = isDeveloperBirthday(nowTick);
  const developerBirthdayGreeting = useMemo(
    () => getDeveloperBirthdayGreeting(nowTick.getFullYear()),
    [nowTick]
  );

  const unifiedFeed = useMemo<UnifiedFeedItem[]>(() => {
    const items: UnifiedFeedItem[] = [];
    if (activeTab === 'all' || activeTab === 'checkins') {
      for (const chk of initialCheckins) {
        items.push({ kind: 'checkin', id: chk.id, createdAt: chk.createdAt, data: chk });
      }
    }
    if (activeTab === 'all' || activeTab === 'wishes') {
      for (const wish of birthdayWishes) {
        items.push({ kind: 'birthday_wish', id: wish.id, createdAt: wish.createdAt, data: wish });
      }
    }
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
        if (subFilter === 'kind:wishes') {
          if (item.kind !== 'birthday_wish') return false;
        } else if (subFilter.startsWith('mood:')) {
          const target = subFilter.replace('mood:', '');
          if (item.kind !== 'checkin' || item.data.mood !== target) return false;
        } else if (subFilter.startsWith('readiness:')) {
          const target = subFilter.replace('readiness:', '');
          if (item.kind !== 'reflection' || item.data.readiness !== target) return false;
        } else if (subFilter.startsWith('prodi:')) {
          const target = subFilter.replace('prodi:', '');
          if (item.kind !== 'rating' || item.data.prodi !== target) return false;
        }
      }

      if (!q) return true;
      if (item.kind === 'checkin') {
        return (
          item.data.studentName.toLowerCase().includes(q) ||
          item.data.mood.toLowerCase().includes(q) ||
          CHECKIN_MOOD_LABELS[item.data.mood].toLowerCase().includes(q) ||
          item.data.reflectionAnswer.toLowerCase().includes(q) ||
          item.data.promptMessage.toLowerCase().includes(q) ||
          item.data.deviceBrand.toLowerCase().includes(q)
        );
      }
      if (item.kind === 'birthday_wish') {
        return (
          item.data.senderName.toLowerCase().includes(q) ||
          item.data.wishMessage.toLowerCase().includes(q) ||
          String(item.data.birthdayYear).includes(q) ||
          'ulang tahun'.includes(q) ||
          '13 mei'.includes(q)
        );
      }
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
  }, [activeTab, initialCheckins, birthdayWishes, reflections, ratings, searchQuery, subFilter]);

  const latestItemTimestamp = useMemo(() => {
    const allDates = [
      ...initialCheckins.map((c) => c.createdAt),
      ...birthdayWishes.map((w) => w.createdAt),
      ...reflections.map((r) => r.createdAt),
      ...ratings.map((rt) => rt.createdAt),
    ];
    if (allDates.length === 0) return null;
    allDates.sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    return allDates[0];
  }, [initialCheckins, birthdayWishes, reflections, ratings]);

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 backdrop-blur-[2px] p-3 sm:p-5"
        role="presentation"
        onClick={() => {
          if (!authBusy) onClose();
        }}
      >
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="developer-dashboard-title"
          data-testid="developer-dashboard-modal"
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="w-full max-w-6xl max-h-[92vh] rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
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
                    Studio &amp; Panel Pengembang
                  </h2>
                  {isAdmin && (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[11px] font-bold whitespace-nowrap shrink-0">
                      <Radio className="w-3 h-3" aria-hidden="true" />
                      <span>Tersinkronisasi Cloud</span>
                    </span>
                  )}
                </div>
                <p className="text-[11px] sm:text-xs text-white/80 leading-snug mt-0.5">
                  Organisasi aplikasi, tambah/hapus fitur, inspeksi isi menyeluruh, serta pantauan umpan balik real-time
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
          <div
            data-lenis-prevent
            className="flex-1 overflow-y-auto p-4 sm:p-6 bg-slate-50 space-y-5"
          >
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
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed prose-justify">
                    Panel ini dilindungi autentikasi Google khusus pengembang aplikasi. Akun selain pengembang resmi akan ditolak otomatis.
                  </p>
                </div>

                {authError && (
                  <p role="alert" className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2 leading-relaxed">
                    {authError}
                  </p>
                )}

                <div className="flex flex-col items-center gap-2.5">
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
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed prose-justify">
                    Akun{' '}
                    <strong className="text-slate-900">{user.email ?? 'Akun tidak dikenal'}</strong>{' '}
                    tidak memiliki izin pengembang. Hanya akun pengembang resmi yang terdaftar yang dapat membuka data panel ini.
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

                {/* Special May 13 Birthday Tribute & Prayers for Mr. T */}
                {isDeveloperBirthdayToday && (
                  <section
                    aria-label="Ucapan dan Doa Ulang Tahun Mr. T"
                    data-testid="developer-birthday-banner"
                    className="rounded-2xl border border-amber-300 bg-gradient-to-br from-amber-50 via-white to-blue-50/70 shadow-sm overflow-hidden"
                  >
                    <div
                      className="h-1.5 w-full"
                      style={{
                        background:
                          'linear-gradient(90deg, #D97706, var(--theme-primary), #F59E0B)',
                      }}
                    />
                    <div className="p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-xl bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center shrink-0">
                            <Cake className="w-6 h-6" aria-hidden="true" />
                          </div>
                          <div className="space-y-1 min-w-0">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-amber-100/80 border border-amber-300 text-amber-900 text-[11px] font-extrabold uppercase tracking-wider">
                              <span>🎂</span>
                              <span>{developerBirthdayGreeting.dateBadge} · Hari Spesial Mr. T</span>
                            </span>
                            <h3 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                              {developerBirthdayGreeting.headline}
                            </h3>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            setStudioTab('feedback');
                            setActiveTab('wishes');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-white border border-amber-300 text-amber-900 hover:bg-amber-50 text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                        >
                          Lihat Ucapan Mahasiswa ({birthdayWishes.length})
                        </button>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed prose-justify">
                        {developerBirthdayGreeting.tribute}
                      </p>

                      <div className="rounded-xl bg-white/90 border border-amber-200/90 px-4 py-3 text-xs sm:text-sm font-medium text-slate-800 leading-relaxed prose-justify">
                        <strong className="text-amber-900">Doa &amp; Harapan Terbaik untuk Mr. T:</strong>{' '}
                        {developerBirthdayGreeting.prayers}
                      </div>
                    </div>
                  </section>
                )}

                {/* Top-level Studio Navigation Tabs */}
                <div
                  role="tablist"
                  aria-label="Ruang Kerja Pengembang"
                  className="bg-white rounded-xl border border-slate-200 p-2 flex flex-wrap items-center gap-1.5"
                >
                  {(
                    [
                      {
                        id: 'feedback' as const,
                        label: `Pantauan Umpan Balik (${initialCheckins.length + birthdayWishes.length + reflections.length + ratings.length})`,
                        icon: MessageSquareHeart,
                      },
                      {
                        id: 'visitors' as const,
                        label: `Lalu Lintas Pengunjung (${visitorLogs.length})`,
                        icon: Users,
                      },
                      {
                        id: 'organizer' as const,
                        label: 'Organisasi Aplikasi',
                        icon: Layers,
                      },
                      {
                        id: 'features' as const,
                        label: `Tambah / Hapus Fitur (${studioSnapshot.customFeatures.length})`,
                        icon: PlusCircle,
                      },
                      {
                        id: 'inspector' as const,
                        label: 'Inspektor Isi Aplikasi',
                        icon: Database,
                      },
                    ]
                  ).map((tab) => {
                    const TabIcon = tab.icon;
                    const active = studioTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        data-testid={`studio-tab-${tab.id}`}
                        onClick={() => setStudioTab(tab.id)}
                        className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'text-white shadow-sm'
                            : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                        style={active ? { backgroundColor: 'var(--theme-primary)' } : undefined}
                      >
                        <TabIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {cloudError && (
                  <div role="alert" className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs sm:text-sm font-semibold text-rose-800 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{cloudError}</span>
                  </div>
                )}

                {studioNotice && (
                  <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                    {studioNotice}
                  </div>
                )}

                {/* TAB 1: REAL-TIME FEEDBACK MONITORING */}
                {studioTab === 'feedback' && (
                  <div className="space-y-5">
                    {/* 4 KPI Summary Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                      <div className="bg-white rounded-xl border border-slate-200 p-4">
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">Refleksi &amp; Kabar Awal</p>
                        <p className="font-mono-tabular text-2xl font-extrabold text-slate-900 mt-1">
                          {initialCheckins.length + reflections.length}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                          {initialCheckins.length} kabar awal · {reflections.length} evaluasi ujian
                        </p>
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
                            {
                              id: 'all',
                              label: `Semua (${initialCheckins.length + birthdayWishes.length + reflections.length + ratings.length})`,
                            },
                            { id: 'checkins', label: `Kabar & Refleksi Awal (${initialCheckins.length})` },
                            { id: 'wishes', label: `Ucapan Ultah Mr. T (${birthdayWishes.length})` },
                            { id: 'reflections', label: `Refleksi Ujian (${reflections.length})` },
                            { id: 'ratings', label: `Rating (${ratings.length})` },
                          ] as const
                        ).map((tab) => {
                          const selected = activeTab === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              data-testid={`feedback-filter-${tab.id}`}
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
                            placeholder="Cari nama, ucapan ultah, merk HP/laptop, atau jawaban..."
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
                          <option value="kind:wishes">Ucapan Ulang Tahun Mr. T (13 Mei)</option>
                          {CHECKIN_MOOD_OPTIONS.map((opt) => (
                            <option key={opt.id} value={`mood:${opt.id}`}>
                              Kabar Awal: {opt.label}
                            </option>
                          ))}
                          <option value="readiness:menguasai">Refleksi: Sudah Menguasai</option>
                          <option value="readiness:pendalaman">Refleksi: Perlu Pendalaman</option>
                          <option value="readiness:kesulitan">Refleksi: Masih Kesulitan</option>
                          <option value="prodi:PGSD">Rating: Prodi PGSD</option>
                          <option value="prodi:PAI">Rating: Prodi PAI</option>
                          <option value="prodi:KEARSIPAN">Rating: Prodi Kearsipan</option>
                        </select>

                        {unifiedFeed.length > 0 && !confirmClearFeed && (
                          <button
                            type="button"
                            data-testid="feedback-clear-request-btn"
                            onClick={() => setConfirmClearFeed(true)}
                            className="px-3 py-2 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-xs font-bold text-rose-800 inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Bersihkan ({unifiedFeed.length})</span>
                          </button>
                        )}

                        {confirmClearFeed && (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              disabled={clearingFeed}
                              data-testid="feedback-clear-confirm-btn"
                              onClick={() => handleConfirmClearFilteredFeed(unifiedFeed)}
                              className="px-3 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold whitespace-nowrap cursor-pointer disabled:opacity-50"
                            >
                              {clearingFeed ? 'Menghapus...' : `Hapus ${unifiedFeed.length}`}
                            </button>
                            <button
                              type="button"
                              disabled={clearingFeed}
                              onClick={() => setConfirmClearFeed(false)}
                              className="px-2.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        )}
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
                          Belum ada kiriman ucapan, refleksi, atau rating yang sesuai filter saat ini.
                        </div>
                      ) : (
                        unifiedFeed.map((item) => {
                          const exactTime = formatSpecificIndonesianDateTime(item.createdAt);
                          const relativeTime = formatRelativeTimeIndonesian(item.createdAt, nowTick);

                          if (item.kind === 'birthday_wish') {
                            const wish = item.data;
                            const isDeleting = deletingKey === `wish:${wish.id}`;
                            return (
                              <article
                                key={`wish-${wish.id}`}
                                data-testid={`developer-birthday-wish-card-${wish.id}`}
                                className="bg-white rounded-xl border border-amber-300/90 p-4 sm:p-5 space-y-2.5 shadow-sm"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-2 text-xs">
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 font-bold whitespace-nowrap shrink-0">
                                      <Cake className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>Ucapan Ulang Tahun Mr. T</span>
                                    </span>
                                    <span className="text-slate-600">
                                      Dari: <strong className="font-extrabold text-slate-900 text-sm">{wish.senderName}</strong>
                                    </span>
                                    <span aria-hidden="true" className="text-slate-300">·</span>
                                    <span className="font-semibold text-amber-800">13 Mei {wish.birthdayYear}</span>
                                  </div>

                                  <button
                                    type="button"
                                    disabled={isDeleting}
                                    onClick={() => handleDeleteBirthdayWish(wish.id)}
                                    aria-label={`Hapus ucapan ulang tahun dari ${wish.senderName}`}
                                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0 disabled:opacity-50 cursor-pointer"
                                  >
                                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                                  </button>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 tabular-nums">
                                  <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                                  <span className="font-semibold text-slate-800">Dikirim: {exactTime}</span>
                                  <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 font-semibold">
                                    {relativeTime}
                                  </span>
                                </div>

                                <p className="text-sm font-medium text-slate-900 leading-relaxed prose-justify bg-amber-50/40 border border-amber-100 rounded-lg px-3.5 py-2.5">
                                  “{wish.wishMessage}”
                                </p>
                              </article>
                            );
                          }

                          if (item.kind === 'checkin') {
                            const chk = item.data;
                            const isDeleting = deletingKey === `checkin:${chk.id}`;
                            return (
                              <article
                                key={`chk-${chk.id}`}
                                data-testid={`developer-checkin-card-${chk.id}`}
                                className="bg-white rounded-xl border border-blue-200/80 p-4 sm:p-5 space-y-2.5 shadow-sm"
                              >
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-2 text-xs">
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 border border-blue-200 text-[#003B8E] font-bold whitespace-nowrap shrink-0">
                                      <HeartHandshake className="w-3.5 h-3.5" aria-hidden="true" />
                                      <span>Kabar &amp; Refleksi Awal</span>
                                    </span>
                                    <span className="font-extrabold text-slate-900 text-sm">{chk.studentName}</span>
                                    <span aria-hidden="true" className="text-slate-300">·</span>
                                    <span className="font-bold text-slate-800">{CHECKIN_MOOD_LABELS[chk.mood]}</span>
                                    <span aria-hidden="true" className="text-slate-300">·</span>
                                    <span className="font-semibold text-slate-600">{chk.deviceBrand}</span>
                                  </div>

                                  <button
                                    type="button"
                                    disabled={isDeleting}
                                    onClick={() => handleDeleteInitialCheckin(chk.id)}
                                    aria-label={`Hapus kabar awal dari ${chk.studentName}`}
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

                                {chk.promptMessage && (
                                  <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 leading-relaxed">
                                    <strong className="text-slate-800">Pertanyaan Sistem:</strong> {chk.promptMessage}
                                  </p>
                                )}

                                <p className="text-sm font-medium text-slate-900 leading-relaxed prose-justify">
                                  “{chk.reflectionAnswer}”
                                </p>
                              </article>
                            );
                          }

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

                                <p className="text-sm text-slate-800 leading-relaxed prose-justify">{entry.reflectionText}</p>
                                {entry.nextAction && (
                                  <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 leading-relaxed prose-justify">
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
                                <p className="text-sm text-slate-800 leading-relaxed prose-justify">{ratingEntry.feedbackText}</p>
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
                  </div>
                )}

                {/* TAB 2: VISITOR TRAFFIC MONITORING */}
                {studioTab === 'visitors' && (
                  <VisitorTrafficTab
                    logs={visitorLogs}
                    loading={loadingVisitors}
                    nowTick={nowTick}
                    deletingKey={deletingKey}
                    onDeleteLog={handleDeleteVisitorLog}
                    onBulkDeleteLogs={handleBulkDeleteVisitorLogs}
                  />
                )}

                {/* TAB 3: ORGANIZE PORTAL & SUB-FEATURES */}
                {studioTab === 'organizer' && (
                  <StudioOrganizerTab
                    config={studioSnapshot.config}
                    barOverrides={studioSnapshot.barOverrides}
                    saving={studioSaving}
                    onSaveConfig={handleSaveConfig}
                    onSaveBarOverride={handleSaveBarOverride}
                    onResetBarOverride={handleResetBarOverride}
                  />
                )}

                {/* TAB 3: ADD / EDIT / DELETE CUSTOM FEATURES */}
                {studioTab === 'features' && (
                  <StudioFeaturesCrudTab
                    features={studioSnapshot.customFeatures}
                    saving={studioSaving}
                    onSaveFeature={handleSaveFeature}
                    onDeleteFeature={handleDeleteFeature}
                    onPreviewFeature={handlePreviewFeature}
                  />
                )}

                {/* TAB 4: DEEP APP & CONTENT INSPECTOR */}
                {studioTab === 'inspector' && (
                  <AppDeepInspectorTab
                    config={studioSnapshot.config}
                    customFeatures={studioSnapshot.customFeatures}
                    barOverrides={studioSnapshot.barOverrides}
                    onImportSnapshot={handleImportSnapshot}
                    onJumpToCourse={
                      onJumpToCourse
                        ? (code) => {
                            onJumpToCourse(code);
                            onClose();
                          }
                        : undefined
                    }
                    onJumpToApp={
                      onJumpToApp
                        ? (app) => {
                            onJumpToApp(app);
                            onClose();
                          }
                        : undefined
                    }
                  />
                )}
              </>
            )}
          </div>

          {/* Footer */}
          <div className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
            <p className="text-xs text-slate-500">
              Seluruh perubahan organisasi fitur &amp; umpan balik disinkronkan via Firebase Firestore.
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
        </motion.div>
      </div>

      <CustomFeatureReaderModal
        feature={previewFeature}
        onClose={() => setPreviewFeature(null)}
      />
    </>
  );
};
