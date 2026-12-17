import { ProdiId, SemesterNumber } from '../types/exam';

export type PortalLauncherId = 'simulasi' | 'dokumen' | 'drillbit' | 'modul' | 'karil' | 'privasi';

export type PortalViewId = 'launcher' | 'simulasi' | 'dokumen' | 'drillbit' | 'modul' | 'karil';

export function shouldShowRelaxationMusic(
  screen: 'home' | 'portal' | 'exam' | 'results',
  activeApp: PortalViewId
): boolean {
  return screen !== 'home' || activeApp === 'simulasi';
}

export function shouldShowExamShortcutButton(activeApp: PortalViewId): boolean {
  return activeApp === 'simulasi';
}

export function getHeaderAppTitle(
  activeApp: PortalViewId,
  customBrandName?: string
): string | null {
  const brand = customBrandName?.trim() || 'Mr. T Official Apps';
  switch (activeApp) {
    case 'launcher':
      return null;
    case 'simulasi':
      return 'Simulasi Ujian Online (UO) mandiri Universitas Terbuka';
    case 'dokumen':
      return `Alat Dokumen & PDF · ${brand}`;
    case 'drillbit':
      return `Pra-Cek Drillbit UT · ${brand}`;
    case 'modul':
      return `Pembuat Modul Ajar PGSD · ${brand}`;
    case 'karil':
      return `Asisten Karil & Sitasi UT · ${brand}`;
  }
}

export function shouldBypassWelcomeGate(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1';
}

export function getInitialPortalStateFromSearch(search: string): {
  app: PortalViewId;
  panel: WorkspacePanelId;
} {
  const params = new URLSearchParams(search);
  const panelParam = params.get('panel')?.toLowerCase();
  if (panelParam === 'dokumen') {
    return { app: 'dokumen', panel: 'beranda' };
  }
  if (panelParam === 'drillbit') {
    return { app: 'drillbit', panel: 'beranda' };
  }
  if (panelParam === 'modul') {
    return { app: 'modul', panel: 'beranda' };
  }
  if (panelParam === 'karil' || panelParam === 'sitasi') {
    return { app: 'karil', panel: 'beranda' };
  }
  if (isValidWorkspacePanel(panelParam)) {
    return { app: 'simulasi', panel: panelParam };
  }
  const prodiParam = params.get('prodi')?.toUpperCase();
  if (prodiParam === 'PGSD' || prodiParam === 'PAI' || prodiParam === 'KEARSIPAN') {
    return { app: 'simulasi', panel: 'matkul' };
  }
  return { app: 'launcher', panel: 'beranda' };
}

export interface PortalLauncherBarMeta {
  id: PortalLauncherId;
  shortLabel: string;
  title: string;
  badgeText: string;
  subtitle: string;
  actionLabel: string;
}

/**
 * 4 Bar Utama pada Halaman Awal agar tampilan ringkas, terpisah, dan siap ditambah aplikasi baru di masa depan.
 */
export const PORTAL_LAUNCHER_BARS: readonly PortalLauncherBarMeta[] = [
  {
    id: 'simulasi',
    shortLabel: 'Simulasi UO',
    title: 'Simulasi Ujian Online',
    badgeText: '84 Mata Kuliah · UT',
    subtitle:
      'Masuk ke halaman Simulasi UO mandiri lengkap (PGSD, PAI, Kearsipan, 50 soal HOTS, Kalkulator Nilai, Refleksi & Profil Mr. T).',
    actionLabel: 'Buka Simulasi Ujian Online',
  },
  {
    id: 'dokumen',
    shortLabel: 'Dokumen',
    title: 'Alat Dokumen & PDF',
    badgeText: 'Gratis Tanpa Watermark',
    subtitle:
      'Ubah Word ke PDF, JPG ke PDF, PDF ke Word, gabungkan berkas PDF, serta kompres gambar dan dokumen langsung di perangkat.',
    actionLabel: 'Buka Alat Dokumen',
  },
  {
    id: 'drillbit',
    shortLabel: 'Drillbit',
    title: 'Pra-Cek Drillbit UT',
    badgeText: 'Similarity & AI Score',
    subtitle:
      'Periksa draf naskah mahasiswa dengan dua panel berdampingan (Cek Similarity Score & AI Score), sorotan stabilo revisi, serta bantuan parafrase.',
    actionLabel: 'Buka Pra-Cek Drillbit',
  },
  {
    id: 'modul',
    shortLabel: 'Modul Ajar',
    title: 'Pembuat Modul Ajar PGSD',
    badgeText: 'Deep Learning · Full-Color',
    subtitle:
      'Susun Modul Ajar SD (Fase A, B & C) lengkap dengan sampul ilustrasi full-color sesuai materi dan isi estetik siap ekspor ke PDF atau Word.',
    actionLabel: 'Buka Modul Ajar PGSD',
  },
  {
    id: 'karil',
    shortLabel: 'Karil UT',
    title: 'Asisten Karil & Sitasi UT',
    badgeText: 'APA 7 · PKP · PKM · Karil',
    subtitle:
      'Buat sitasi & daftar pustaka APA 7 otomatis dari 84 BMP UT serta susun kerangka PKP, PKM, atau Karya Ilmiah siap unduh ke Word (.docx).',
    actionLabel: 'Buka Asisten Karil & Sitasi',
  },
  {
    id: 'privasi',
    shortLabel: 'Privasi',
    title: 'Kebijakan Privasi',
    badgeText: 'Keamanan Data & Penafian',
    subtitle:
      'Pelajari cara kerja pemrosesan data lokal di perangkat, penggunaan penyimpanan umpan balik, serta penafian resmi aplikasi.',
    actionLabel: 'Baca Kebijakan Privasi',
  },
];

export type WorkspacePanelId =
  | 'beranda'
  | 'matkul'
  | 'sumatif'
  | 'dokumen'
  | 'drillbit'
  | 'refleksi'
  | 'panduan'
  | 'pengembang';

export interface WorkspacePanelMeta {
  id: WorkspacePanelId;
  desktopLabel: string;
  mobileLabel: string;
  subtitle: string;
}

export const WORKSPACE_PANELS: readonly WorkspacePanelMeta[] = [
  {
    id: 'beranda',
    desktopLabel: 'Beranda Simulasi',
    mobileLabel: 'Beranda',
    subtitle: 'Ringkasan & panel pengembang',
  },
  {
    id: 'matkul',
    desktopLabel: 'Program Studi & MK',
    mobileLabel: 'Matkul',
    subtitle: 'PGSD · PAI · Kearsipan',
  },
  {
    id: 'sumatif',
    desktopLabel: 'Tes Sumatif BMP',
    mobileLabel: 'Sumatif',
    subtitle: 'Latihan per modul BMP',
  },
  {
    id: 'dokumen',
    desktopLabel: 'Alat Dokumen & PDF',
    mobileLabel: 'Dokumen',
    subtitle: 'Konversi & kompres gratis',
  },
  {
    id: 'drillbit',
    desktopLabel: 'Pra-Cek Drillbit UT',
    mobileLabel: 'Drillbit',
    subtitle: 'AI Score · Similarity · Parafrase',
  },
  {
    id: 'refleksi',
    desktopLabel: 'Refleksi & Rating',
    mobileLabel: 'Refleksi',
    subtitle: 'Evaluasi & apresiasi',
  },
  {
    id: 'panduan',
    desktopLabel: 'Bobot & Ketentuan',
    mobileLabel: 'Panduan',
    subtitle: '4 rumus & tata tertib',
  },
  {
    id: 'pengembang',
    desktopLabel: 'Profil Pengembang',
    mobileLabel: 'Profil',
    subtitle: 'Mr. T & panel real-time',
  },
];

export const SIMULASI_WORKSPACE_PANELS: readonly WorkspacePanelMeta[] = WORKSPACE_PANELS.filter(
  (panel) => panel.id !== 'dokumen' && panel.id !== 'drillbit'
);

export function isValidWorkspacePanel(value: string | null | undefined): value is WorkspacePanelId {
  if (!value) return false;
  return WORKSPACE_PANELS.some((panel) => panel.id === value);
}

export function formatWorkspaceStatusSummary(
  activeProdi: ProdiId | null,
  activeSemester: SemesterNumber | null
): string {
  if (!activeProdi) return 'Belum memilih Prodi';
  const prodiShort = activeProdi === 'KEARSIPAN' ? 'Kearsipan' : activeProdi;
  if (!activeSemester) return `Prodi ${prodiShort} · Pilih Semester`;
  return `Prodi ${prodiShort} · Semester ${activeSemester}`;
}

export type NestedNavActionTarget =
  | { kind: 'launcher' }
  | { kind: 'simulasi'; panel: WorkspacePanelId }
  | { kind: 'dokumen'; toolId: string }
  | { kind: 'drillbit'; tab: 'checker' | 'bantuan' }
  | { kind: 'modul'; previewTab: 'all' | 'cover' | 'content' | 'lkpd' | 'flashcard' }
  | { kind: 'karil'; tab: 'sitasi' | 'kerangka' }
  | { kind: 'modal'; modal: 'profile' | 'dashboard' | 'privacy' };

export interface NestedNavChildItem {
  id: string;
  label: string;
  badge?: string;
  target: NestedNavActionTarget;
}

export interface NestedNavGroupItem {
  id: string;
  label: string;
  iconKey: 'home' | 'simulasi' | 'dokumen' | 'drillbit' | 'modul' | 'karil' | 'profil' | 'privasi';
  target?: NestedNavActionTarget;
  children?: readonly NestedNavChildItem[];
}

export const NESTED_APP_NAV_GROUPS: readonly NestedNavGroupItem[] = [
  {
    id: 'beranda',
    label: 'Beranda',
    iconKey: 'home',
    target: { kind: 'launcher' },
  },
  {
    id: 'simulasi',
    label: 'Simulasi Ujian Online',
    iconKey: 'simulasi',
    children: [
      {
        id: 'simulasi-beranda',
        label: 'Beranda Simulasi',
        target: { kind: 'simulasi', panel: 'beranda' },
      },
      {
        id: 'simulasi-matkul',
        label: 'Program Studi & Mata Kuliah',
        badge: '84 MK',
        target: { kind: 'simulasi', panel: 'matkul' },
      },
      {
        id: 'simulasi-sumatif',
        label: 'Tes Sumatif per Modul BMP',
        badge: 'BMP',
        target: { kind: 'simulasi', panel: 'sumatif' },
      },
      {
        id: 'simulasi-refleksi',
        label: 'Refleksi & Rating',
        target: { kind: 'simulasi', panel: 'refleksi' },
      },
      {
        id: 'simulasi-panduan',
        label: 'Bobot Nilai & Ketentuan',
        target: { kind: 'simulasi', panel: 'panduan' },
      },
      {
        id: 'simulasi-pengembang',
        label: 'Profil Pengembang (Mr. T)',
        target: { kind: 'simulasi', panel: 'pengembang' },
      },
    ],
  },
  {
    id: 'dokumen',
    label: 'Alat Dokumen & PDF',
    iconKey: 'dokumen',
    children: [
      {
        id: 'doc-word-to-pdf',
        label: 'Word ke PDF',
        target: { kind: 'dokumen', toolId: 'word-to-pdf' },
      },
      {
        id: 'doc-jpg-to-pdf',
        label: 'JPG ke PDF',
        target: { kind: 'dokumen', toolId: 'jpg-to-pdf' },
      },
      {
        id: 'doc-pdf-to-word',
        label: 'PDF ke Word',
        target: { kind: 'dokumen', toolId: 'pdf-to-word' },
      },
      {
        id: 'doc-merge-pdf',
        label: 'Gabungkan PDF',
        target: { kind: 'dokumen', toolId: 'merge-pdf' },
      },
      {
        id: 'doc-compress-jpg',
        label: 'Kompres JPG',
        target: { kind: 'dokumen', toolId: 'compress-jpg' },
      },
      {
        id: 'doc-compress-word',
        label: 'Kompres Word',
        target: { kind: 'dokumen', toolId: 'compress-word' },
      },
      {
        id: 'doc-compress-pdf',
        label: 'Kompres PDF',
        target: { kind: 'dokumen', toolId: 'compress-pdf' },
      },
    ],
  },
  {
    id: 'drillbit',
    label: 'Pra-Cek Drillbit UT',
    iconKey: 'drillbit',
    children: [
      {
        id: 'drillbit-checker',
        label: 'Cek Similarity & AI Score',
        target: { kind: 'drillbit', tab: 'checker' },
      },
      {
        id: 'drillbit-bantuan',
        label: 'Bantuan Parafrase (WhatsApp)',
        target: { kind: 'drillbit', tab: 'bantuan' },
      },
    ],
  },
  {
    id: 'modul',
    label: 'Pembuat Modul Ajar PGSD',
    iconKey: 'modul',
    children: [
      {
        id: 'modul-all',
        label: 'Cover & Isi Full-Color',
        target: { kind: 'modul', previewTab: 'all' },
      },
      {
        id: 'modul-cover',
        label: 'Generator Cover Ilustrasi',
        target: { kind: 'modul', previewTab: 'cover' },
      },
      {
        id: 'modul-content',
        label: 'Skenario & Isi Modul / RPP',
        target: { kind: 'modul', previewTab: 'content' },
      },
      {
        id: 'modul-lkpd',
        label: 'Pembuat LKPD Full-Color',
        target: { kind: 'modul', previewTab: 'lkpd' },
      },
      {
        id: 'modul-flashcard',
        label: 'Flash Card Materi (8 Kartu)',
        badge: '8 Kartu',
        target: { kind: 'modul', previewTab: 'flashcard' },
      },
    ],
  },
  {
    id: 'karil',
    label: 'Asisten Karil & Sitasi UT',
    iconKey: 'karil',
    children: [
      {
        id: 'karil-sitasi',
        label: 'Generator Sitasi & Pustaka APA 7',
        badge: 'APA 7',
        target: { kind: 'karil', tab: 'sitasi' },
      },
      {
        id: 'karil-kerangka',
        label: 'Kerangka Karil / PKP / PKM (.docx)',
        badge: 'DOCX',
        target: { kind: 'karil', tab: 'kerangka' },
      },
    ],
  },
  {
    id: 'profil',
    label: 'Profil & Panel Pengembang',
    iconKey: 'profil',
    children: [
      {
        id: 'profil-mr-t',
        label: 'Bionarasi Lengkap Mr. T',
        target: { kind: 'modal', modal: 'profile' },
      },
      {
        id: 'panel-live',
        label: 'Panel Pengembang Live',
        target: { kind: 'modal', modal: 'dashboard' },
      },
    ],
  },
  {
    id: 'privasi',
    label: 'Kebijakan Privasi',
    iconKey: 'privasi',
    target: { kind: 'modal', modal: 'privacy' },
  },
];

export function filterNestedNavGroups(query: string): NestedNavGroupItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return NESTED_APP_NAV_GROUPS.map((g) => ({
      ...g,
      children: g.children ? [...g.children] : undefined,
    }));
  }

  const results: NestedNavGroupItem[] = [];
  for (const group of NESTED_APP_NAV_GROUPS) {
    const groupMatches = group.label.toLowerCase().includes(normalized);
    if (!group.children || group.children.length === 0) {
      if (groupMatches) {
        results.push({ ...group });
      }
      continue;
    }

    const matchingChildren = groupMatches
      ? [...group.children]
      : group.children.filter((child) =>
          child.label.toLowerCase().includes(normalized) ||
          (child.badge && child.badge.toLowerCase().includes(normalized))
        );

    if (groupMatches || matchingChildren.length > 0) {
      results.push({
        ...group,
        children: matchingChildren,
      });
    }
  }
  return results;
}

