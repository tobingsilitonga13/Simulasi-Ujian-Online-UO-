import React, { useMemo, useState } from 'react';
import {
  Check,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import {
  DeveloperCustomFeature,
  DeveloperFeatureAccent,
  DeveloperFeatureActionType,
  DeveloperFeatureCategory,
  INTERNAL_SHORTCUT_TARGETS,
  STUDIO_BOUNDS,
  validateCustomFeatureInput,
} from '../../utils/developerStudio';

interface StudioFeaturesCrudTabProps {
  features: DeveloperCustomFeature[];
  saving: boolean;
  onSaveFeature: (
    feature: Partial<DeveloperCustomFeature> & { id?: string },
    isExisting: boolean
  ) => Promise<void>;
  onDeleteFeature: (id: string) => Promise<void>;
  onPreviewFeature: (feature: DeveloperCustomFeature) => void;
}

const EMPTY_FORM: {
  id?: string;
  title: string;
  shortLabel: string;
  badgeText: string;
  category: DeveloperFeatureCategory;
  description: string;
  actionType: DeveloperFeatureActionType;
  actionValue: string;
  contentBody: string;
  accentColor: DeveloperFeatureAccent;
  enabled: boolean;
  sortOrder: number;
  createdAt?: string;
} = {
  title: '',
  shortLabel: '',
  badgeText: '',
  category: 'panduan',
  description: '',
  actionType: 'guide-panel',
  actionValue: 'simulasi:matkul',
  contentBody: '',
  accentColor: 'blue',
  enabled: true,
  sortOrder: 10,
};

const CATEGORY_TEXT: Record<DeveloperFeatureCategory, string> = {
  'sub-app': 'Sub-Aplikasi',
  tool: 'Alat Bantu',
  panduan: 'Panduan',
  tautan: 'Tautan',
};

const ACTION_TEXT: Record<DeveloperFeatureActionType, string> = {
  'guide-panel': 'Panel Baca Interaktif',
  'internal-shortcut': 'Pintasan Fitur Internal',
  'external-link': 'Tautan Eksternal HTTPS',
};

export const StudioFeaturesCrudTab: React.FC<StudioFeaturesCrudTabProps> = ({
  features,
  saving,
  onSaveFeature,
  onDeleteFeature,
  onPreviewFeature,
}) => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isEditingExisting, setIsEditingExisting] = useState(false);
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

  const filteredFeatures = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return features;
    return features.filter(
      (f) =>
        f.title.toLowerCase().includes(q) ||
        f.shortLabel.toLowerCase().includes(q) ||
        f.description.toLowerCase().includes(q)
    );
  }, [features, searchQuery]);

  const handleOpenCreate = () => {
    setIsEditingExisting(false);
    setFormState({
      ...EMPTY_FORM,
      sortOrder: features.length * 10 + 10,
    });
    setFormError(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (feat: DeveloperCustomFeature) => {
    setIsEditingExisting(true);
    setFormState({
      id: feat.id,
      title: feat.title,
      shortLabel: feat.shortLabel,
      badgeText: feat.badgeText,
      category: feat.category,
      description: feat.description,
      actionType: feat.actionType,
      actionValue: feat.actionValue || 'simulasi:matkul',
      contentBody: feat.contentBody,
      accentColor: feat.accentColor,
      enabled: feat.enabled,
      sortOrder: feat.sortOrder,
      createdAt: feat.createdAt,
    });
    setFormError(null);
    setIsFormOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCustomFeatureInput(formState);
    if (!validation.valid) {
      setFormError(validation.error ?? 'Periksa kembali data fitur.');
      return;
    }
    setFormError(null);
    await onSaveFeature(
      {
        ...validation.sanitized,
        createdAt: formState.createdAt,
      },
      isEditingExisting
    );
    setIsFormOpen(false);
  };

  const handleToggleEnabled = async (feat: DeveloperCustomFeature) => {
    await onSaveFeature(
      {
        ...feat,
        enabled: !feat.enabled,
      },
      true
    );
  };

  return (
    <div className="space-y-5">
      {/* Top Toolbar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm sm:text-base font-extrabold text-slate-900">
            Fitur &amp; Modul Kustom Pengembang ({features.length})
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Tambahkan panduan belajar, pintasan cepat, atau tautan sumber resmi agar langsung muncul di Halaman Awal &amp; Navigator.
          </p>
        </div>

        <button
          type="button"
          data-testid="studio-add-feature-btn"
          onClick={handleOpenCreate}
          className="px-4 py-2 rounded-lg text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          style={{ backgroundColor: 'var(--theme-primary)' }}
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Tambah Fitur Baru</span>
        </button>
      </div>

      {/* Add / Edit Form */}
      {isFormOpen && (
        <form
          onSubmit={handleSubmit}
          data-testid="studio-feature-form"
          className="bg-white rounded-xl border border-slate-300 p-4 sm:p-5 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-3">
            <h4 className="text-sm font-extrabold text-slate-900">
              {isEditingExisting ? 'Edit Fitur Tambahan' : 'Buat Fitur Baru'}
            </h4>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              aria-label="Tutup formulir fitur"
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {formError && (
            <p
              role="alert"
              className="text-xs font-semibold text-rose-800 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2"
            >
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Judul Fitur *
              </label>
              <input
                type="text"
                required
                maxLength={STUDIO_BOUNDS.TITLE_MAX}
                value={formState.title}
                onChange={(e) => setFormState((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Contoh: Kalender Akademik UT 2026"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Label Singkat * (maks {STUDIO_BOUNDS.SHORT_LABEL_MAX})
              </label>
              <input
                type="text"
                required
                maxLength={STUDIO_BOUNDS.SHORT_LABEL_MAX}
                value={formState.shortLabel}
                onChange={(e) => setFormState((prev) => ({ ...prev, shortLabel: e.target.value }))}
                placeholder="Contoh: Kalender"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Kategori
              </label>
              <select
                value={formState.category}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    category: e.target.value as DeveloperFeatureCategory,
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-900"
              >
                <option value="panduan">Panduan Belajar</option>
                <option value="sub-app">Sub-Aplikasi</option>
                <option value="tool">Alat Bantu</option>
                <option value="tautan">Tautan Eksternal</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Aksi Saat Dibuka
              </label>
              <select
                value={formState.actionType}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    actionType: e.target.value as DeveloperFeatureActionType,
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-900"
              >
                <option value="guide-panel">Panel Baca Interaktif</option>
                <option value="internal-shortcut">Pintasan Aplikasi Internal</option>
                <option value="external-link">Buka Tautan HTTPS</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Warna Aksen
              </label>
              <select
                value={formState.accentColor}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    accentColor: e.target.value as DeveloperFeatureAccent,
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-900"
              >
                <option value="blue">Biru Akademik</option>
                <option value="emerald">Zamrud</option>
                <option value="amber">Emas / Kuning UT</option>
                <option value="indigo">Indigo</option>
                <option value="rose">Merah Delima</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Urutan Tampil (0–999)
              </label>
              <input
                type="number"
                min={0}
                max={999}
                value={formState.sortOrder}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, sortOrder: Number(e.target.value) || 0 }))
                }
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs font-mono-tabular text-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Keterangan Pendek (opsional)
              </label>
              <input
                type="text"
                maxLength={STUDIO_BOUNDS.BADGE_MAX}
                value={formState.badgeText}
                onChange={(e) => setFormState((prev) => ({ ...prev, badgeText: e.target.value }))}
                placeholder="Contoh: Semester 2026.1"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900"
              />
            </div>

            <div className="flex items-end pb-2">
              <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formState.enabled}
                  onChange={(e) => setFormState((prev) => ({ ...prev, enabled: e.target.checked }))}
                  className="w-4 h-4 rounded border-slate-300 text-[#002868]"
                />
                <span>Langsung Tampilkan ke Mahasiswa</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Deskripsi Singkat *
            </label>
            <input
              type="text"
              required
              maxLength={STUDIO_BOUNDS.DESC_MAX}
              value={formState.description}
              onChange={(e) => setFormState((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Penjelasan ringkas kegunaan fitur ini bagi mahasiswa UT..."
              className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900"
            />
          </div>

          {formState.actionType === 'guide-panel' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Isi Materi / Panduan Lengkap * (maks {STUDIO_BOUNDS.CONTENT_BODY_MAX} karakter)
              </label>
              <textarea
                rows={5}
                maxLength={STUDIO_BOUNDS.CONTENT_BODY_MAX}
                value={formState.contentBody}
                onChange={(e) => setFormState((prev) => ({ ...prev, contentBody: e.target.value }))}
                placeholder="Tulis langkah-langkah, pengumuman lengkap, rumus, atau catatan belajar yang akan muncul ketika mahasiswa mengklik fitur ini..."
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-900"
              />
            </div>
          )}

          {formState.actionType === 'external-link' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                URL Tujuan (Wajib diawali https://) *
              </label>
              <input
                type="url"
                maxLength={STUDIO_BOUNDS.ACTION_VALUE_MAX}
                value={formState.actionValue}
                onChange={(e) => setFormState((prev) => ({ ...prev, actionValue: e.target.value }))}
                placeholder="https://myut.ut.ac.id"
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 focus:bg-white text-xs sm:text-sm font-mono-tabular text-slate-900"
              />
            </div>
          )}

          {formState.actionType === 'internal-shortcut' && (
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Target Halaman / Panel Aplikasi *
              </label>
              <select
                value={formState.actionValue}
                onChange={(e) => setFormState((prev) => ({ ...prev, actionValue: e.target.value }))}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs sm:text-sm font-semibold text-slate-900"
              >
                {INTERNAL_SHORTCUT_TARGETS.map((target) => (
                  <option key={target.value} value={target.value}>
                    {target.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={saving}
              data-testid="studio-submit-feature-btn"
              className="px-4 py-2 rounded-lg text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>{saving ? 'Menyimpan...' : isEditingExisting ? 'Perbarui Fitur' : 'Terbitkan Fitur'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Search & Features Table */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="relative max-w-sm">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari fitur tambahan..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 bg-slate-50 text-xs sm:text-sm text-slate-900"
          />
        </div>

        {filteredFeatures.length === 0 ? (
          <div className="py-10 text-center space-y-2 border border-dashed border-slate-200 rounded-lg">
            <p className="text-sm font-bold text-slate-700">
              {features.length === 0
                ? 'Belum ada fitur tambahan buatan pengembang'
                : 'Tidak ada fitur yang cocok dengan pencarian'}
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Klik &ldquo;Tambah Fitur Baru&rdquo; untuk membuat panduan cepat, pintasan modul, atau tautan layanan mahasiswa UT.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg overflow-hidden">
            {filteredFeatures.map((feat) => (
              <div
                key={feat.id}
                className="p-3.5 bg-white flex flex-col lg:flex-row lg:items-center justify-between gap-3"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-mono-tabular font-bold text-slate-400">
                      #{feat.sortOrder}
                    </span>
                    <span className="text-sm font-extrabold text-slate-900">{feat.title}</span>
                    <span className="text-slate-500">
                      · {CATEGORY_TEXT[feat.category]} · {ACTION_TEXT[feat.actionType]}
                    </span>
                    <span
                      className={`font-bold ${
                        feat.enabled ? 'text-emerald-700' : 'text-amber-700'
                      }`}
                    >
                      · {feat.enabled ? 'Aktif' : 'Draf / Nonaktif'}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{feat.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onPreviewFeature(feat)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold text-slate-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {feat.actionType === 'external-link' ? (
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>Uji Buka</span>
                  </button>

                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleToggleEnabled(feat)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {feat.enabled ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Nonaktifkan</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Aktifkan</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenEdit(feat)}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-800 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>

                  {pendingDeleteId === feat.id ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        disabled={saving}
                        onClick={async () => {
                          await onDeleteFeature(feat.id);
                          setPendingDeleteId(null);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Konfirmasi Hapus
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDeleteId(null)}
                        className="px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-bold text-slate-700 cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPendingDeleteId(feat.id)}
                      aria-label={`Hapus fitur ${feat.title}`}
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
