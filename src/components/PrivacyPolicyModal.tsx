import React, { useEffect } from 'react';
import { Lock, ShieldCheck, Smartphone, X } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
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

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-[2px] p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-policy-title"
        className="w-full max-w-lg rounded-xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="text-white px-5 py-4 flex items-center justify-between gap-4 border-b-4"
          style={{
            backgroundColor: 'var(--theme-header-main)',
            borderColor: 'var(--theme-accent)',
          }}
        >
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 shrink-0" style={{ color: 'var(--theme-accent)' }} aria-hidden="true" />
            <h2 id="privacy-policy-title" className="text-base sm:text-lg font-extrabold">
              Kebijakan Privasi (Privacy Policy)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Kebijakan Privasi"
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 text-sm text-slate-700 leading-relaxed max-h-[75vh] overflow-y-auto">
          <div
            className="p-3.5 rounded-lg border flex items-start gap-3"
            style={{
              backgroundColor: 'var(--theme-tint-bg)',
              borderColor: 'var(--theme-tint-border)',
            }}
          >
            <Smartphone className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--theme-primary)' }} aria-hidden="true" />
            <div>
              <p className="font-bold" style={{ color: 'var(--theme-primary)' }}>
                Data Ujian Tetap Lokal di Perangkat Anda
              </p>
              <p className="text-slate-700 mt-1">
                Nama mahasiswa saat ujian, jawaban soal, skor simulasi, serta pilihan palet warna hanya diproses
                dan disimpan secara lokal di perangkat Anda (memori sesi dan{' '}
                <code className="text-xs font-mono-tabular">localStorage</code> peramban) tanpa dikirim ke server mana pun.
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            <Lock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-emerald-900">Sinkronisasi Real-Time Refleksi &amp; Rating Pengembang</p>
              <p className="text-emerald-900/90 mt-1">
                Khusus isian <strong>Kolom Refleksi</strong> dan <strong>Rating untuk Pengembang</strong> yang Anda kirim
                secara sukarela akan diteruskan ke basis data cloud Firebase Firestore beserta stempel waktu spesifik
                pengirimannya agar dapat dipantau secara real-time oleh pengembang aplikasi (Mr. T) melalui akun pengembang terverifikasi.
              </p>
            </div>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-600">
            <p>
              <strong className="text-slate-900">Akses Offline &amp; Penyimpanan Cache:</strong> Aplikasi menggunakan Service Worker
              untuk menyimpan berkas tampilan dan bank soal di perangkat agar simulasi tetap dapat dijalankan
              secara offline tanpa koneksi internet.
            </p>
            <p>
              <strong className="text-slate-900">Penafian Afiliasi:</strong> Aplikasi ini adalah simulasi latihan mandiri oleh Mr. T
              dan tidak berafiliasi resmi dengan Universitas Terbuka maupun institusi mana pun.
            </p>
          </div>
        </div>

        <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg text-white text-sm font-bold transition-all hover:brightness-110 cursor-pointer"
            style={{ backgroundColor: 'var(--theme-header-main)' }}
          >
            Mengerti &amp; Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
