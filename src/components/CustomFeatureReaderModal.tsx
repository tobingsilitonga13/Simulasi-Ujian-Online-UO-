import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import { DeveloperCustomFeature, isSafeHttpUrl } from '../utils/developerStudio';

interface CustomFeatureReaderModalProps {
  feature: DeveloperCustomFeature | null;
  onClose: () => void;
}

const ACCENT_HEADERS: Record<DeveloperCustomFeature['accentColor'], string> = {
  blue: '#002868',
  emerald: '#065F46',
  amber: '#92400E',
  indigo: '#3730A3',
  rose: '#9F1239',
};

const CATEGORY_LABELS: Record<DeveloperCustomFeature['category'], string> = {
  'sub-app': 'Sub-Aplikasi Tambahan',
  tool: 'Alat Bantu Tambahan',
  panduan: 'Panduan Belajar',
  tautan: 'Referensi Layanan',
};

export const CustomFeatureReaderModal: React.FC<CustomFeatureReaderModalProps> = ({
  feature,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!feature) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [feature, onClose]);

  if (!feature) return null;

  const handleCopy = async () => {
    try {
      const copyBody =
        feature.actionType === 'external-link'
          ? `${feature.title}\n${feature.description}\n${feature.actionValue}`
          : `${feature.title}\n\n${feature.contentBody}`;
      await navigator.clipboard.writeText(copyBody);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Abaikan jika clipboard ditolak
    }
  };

  const paragraphs = feature.contentBody
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/65 p-3 sm:p-5"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-feature-reader-title"
        data-testid="custom-feature-reader-modal"
        className="w-full max-w-2xl max-h-[88vh] rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-4 text-white flex items-start justify-between gap-4 border-b-4 shrink-0"
          style={{
            backgroundColor: ACCENT_HEADERS[feature.accentColor] || '#002868',
            borderColor: 'var(--theme-accent)',
          }}
        >
          <div className="min-w-0">
            <p className="text-xs font-semibold text-white/80">
              {CATEGORY_LABELS[feature.category]}
              {feature.badgeText ? ` · ${feature.badgeText}` : ''}
            </p>
            <h2 id="custom-feature-reader-title" className="text-base sm:text-lg font-extrabold text-white mt-0.5">
              {feature.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panel fitur"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div data-lenis-prevent className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4 bg-slate-50">
          <p className="text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg p-3.5 leading-relaxed">
            {feature.description}
          </p>

          {feature.actionType === 'external-link' && isSafeHttpUrl(feature.actionValue) ? (
            <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                Tautan Referensi Eksternal
              </p>
              <p className="font-mono-tabular text-xs sm:text-sm text-slate-800 break-all bg-slate-50 border border-slate-200 rounded-lg px-3 py-2">
                {feature.actionValue}
              </p>
              <a
                href={feature.actionValue}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg text-white text-xs sm:text-sm font-bold inline-flex items-center gap-2 transition-all hover:brightness-110"
                style={{ backgroundColor: ACCENT_HEADERS[feature.accentColor] || '#002868' }}
              >
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Buka Tautan di Tab Baru</span>
              </a>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-lg p-4 sm:p-5 space-y-3">
              {paragraphs.length > 0 ? (
                paragraphs.map((block, idx) => (
                  <p
                    key={idx}
                    className="text-sm text-slate-800 leading-relaxed whitespace-pre-line"
                  >
                    {block}
                  </p>
                ))
              ) : (
                <p className="text-sm text-slate-500 italic">
                  Belum ada isi panduan yang dituliskan untuk fitur ini.
                </p>
              )}
            </div>
          )}
        </div>

        <div className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="px-3.5 py-2 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Salin Isi</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-white text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
            style={{ backgroundColor: 'var(--theme-header-main)' }}
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
