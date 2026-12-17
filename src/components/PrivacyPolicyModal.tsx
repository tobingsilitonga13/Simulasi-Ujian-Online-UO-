import React, { useEffect } from 'react';
import { motion } from 'motion/react';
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
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-policy-title"
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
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
            <div>
              <h2 id="privacy-policy-title" className="text-base sm:text-lg font-extrabold leading-tight">
                Kebijakan Privasi Mr. T Official Apps
              </h2>
              <p className="text-[11px] text-white/80">
                Simulasi UO · Alat Dokumen &amp; PDF · Pra-Cek Drillbit UT · Modul Ajar PGSD
              </p>
            </div>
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

        <div
          data-lenis-prevent
          className="p-5 sm:p-6 space-y-4 text-sm text-slate-700 leading-relaxed max-h-[75vh] overflow-y-auto"
        >
          <div
            className="p-4 rounded-xl border flex items-start gap-3"
            style={{
              backgroundColor: 'var(--theme-tint-bg)',
              borderColor: 'var(--theme-tint-border)',
            }}
          >
            <Smartphone className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--theme-primary)' }} aria-hidden="true" />
            <div className="space-y-2">
              <p className="font-bold" style={{ color: 'var(--theme-primary)' }}>
                Pemrosesan Lokal untuk Keempat Sub-Aplikasi
              </p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 prose-justify">
                <li>
                  <strong>1. Simulasi Ujian Online (UO):</strong> Nama mahasiswa, jawaban soal, skor simulasi, serta palet warna hanya disimpan secara lokal di perangkat (memori sesi &amp; <code className="text-xs font-mono-tabular">localStorage</code>) tanpa dikirim ke server mana pun.
                </li>
                <li>
                  <strong>2. Alat Dokumen &amp; PDF:</strong> Seluruh berkas Word, JPG, maupun PDF yang Anda konversi, gabungkan, atau kompres diproses 100% langsung di peramban perangkat Anda tanpa diunggah ke server eksternal.
                </li>
                <li>
                  <strong>3. Pra-Cek Drillbit UT:</strong> Teks atau berkas tugas (<code className="text-xs font-mono-tabular">.txt</code>/<code className="text-xs font-mono-tabular">.docx</code>) yang diperiksa skor <em>Similarity</em>, <em>AI Score</em>, sorotan stabilo, serta simulasi parafrasenya dianalisis secara lokal di perangkat. Tautan konsultasi WhatsApp hanya mengirimkan pesan yang Anda setujui sendiri saat membuka WhatsApp.
                </li>
                <li>
                  <strong>4. Pembuat Modul Ajar PGSD:</strong> Identitas guru, tema/materi pembelajaran, rendering sampul full-color, isi modul <em>Deep Learning</em> Kurikulum Merdeka, serta ekspor PDF/Word/PNG diproses sepenuhnya di peramban perangkat Anda tanpa mengunggah dokumen ke server mana pun.
                </li>
              </ul>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
            <Lock className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-bold text-emerald-900">Sinkronisasi Real-Time Refleksi &amp; Rating Pengembang</p>
              <p className="text-emerald-900/90 mt-1 text-xs sm:text-sm prose-justify">
                Khusus isian <strong>Kolom Refleksi</strong> dan <strong>Rating untuk Pengembang</strong> yang Anda kirim
                secara sukarela akan diteruskan ke basis data cloud Firebase Firestore beserta stempel waktu spesifik
                pengirimannya agar dapat dipantau secara real-time oleh pengembang aplikasi (Mr. T) melalui akun pengembang terverifikasi.
              </p>
            </div>
          </div>

          <div className="space-y-2 text-xs sm:text-sm text-slate-600">
            <p className="prose-justify">
              <strong className="text-slate-900">Akses Offline &amp; Penyimpanan Cache:</strong> Aplikasi menggunakan Service Worker
              untuk menyimpan berkas tampilan, bank soal Simulasi UO, serta alat utilitas dokumen di perangkat agar tetap responsif dan dapat dipakai secara offline.
            </p>
            <p className="prose-justify">
              <strong className="text-slate-900">Penafian Afiliasi &amp; Akurasi:</strong> Platform Mr. T Official Apps (Simulasi UO, Alat Dokumen &amp; PDF, Pra-Cek Drillbit UT, dan Pembuat Modul Ajar PGSD) merupakan alat bantu produktivitas mandiri untuk mahasiswa serta calon guru SD dan tidak berafiliasi resmi dengan Universitas Terbuka maupun layanan Drillbit resmi kampus. Hasil Pra-Cek Drillbit bersifat estimasi mandiri sebelum pengunggahan tugas resmi.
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
      </motion.div>
    </div>
  );
};
