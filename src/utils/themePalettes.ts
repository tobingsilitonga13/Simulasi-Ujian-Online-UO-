export type PaletteId = 'nusantara' | 'zamrud' | 'lembayung' | 'terakota';

export interface ThemePalette {
  id: PaletteId;
  name: string;
  subtitle: string;
  swatchColors: [string, string, string];
  vars: {
    pageBg: string;
    headerTop: string;
    headerMain: string;
    headerBorder: string;
    heroFrom: string;
    heroVia: string;
    heroTo: string;
    primary: string;
    primaryHover: string;
    secondary: string;
    secondaryHover: string;
    accent: string;
    accentHover: string;
    accentText: string;
    tintBg: string;
    tintBorder: string;
    panelFrom: string;
    panelTo: string;
    panelBorder: string;
  };
}

export const PALETTE_STORAGE_KEY = 'simulasi-uo-palette-v1';

export const THEME_PALETTES: ThemePalette[] = [
  {
    id: 'nusantara',
    name: 'Biru & Kuning UT',
    subtitle: 'Perpaduan Biru & Kuning Bawaan',
    swatchColors: ['#003B8E', '#1D4ED8', '#EAB308'],
    vars: {
      pageBg: '#EAF2FF',
      headerTop: '#00225B',
      headerMain: '#003B8E',
      headerBorder: '#002868',
      heroFrom: '#00225B',
      heroVia: '#1D4ED8',
      heroTo: '#CA8A04',
      primary: '#003B8E',
      primaryHover: '#002868',
      secondary: '#1D4ED8',
      secondaryHover: '#1E40AF',
      accent: '#FACC15',
      accentHover: '#FDE047',
      accentText: '#002868',
      tintBg: '#EFF6FF',
      tintBorder: '#93C5FD',
      panelFrom: '#F0F7FF',
      panelTo: '#FEFCE8',
      panelBorder: '#93C5FD',
    },
  },
  {
    id: 'zamrud',
    name: 'Zamrud Tropis',
    subtitle: 'Hijau Zamrud & Emas',
    swatchColors: ['#064E3B', '#059669', '#F59E0B'],
    vars: {
      pageBg: '#E6F6EE',
      headerTop: '#022C22',
      headerMain: '#064E3B',
      headerBorder: '#065F46',
      heroFrom: '#022C22',
      heroVia: '#047857',
      heroTo: '#0F766E',
      primary: '#047857',
      primaryHover: '#065F46',
      secondary: '#0D9488',
      secondaryHover: '#0F766E',
      accent: '#FBBF24',
      accentHover: '#FCD34D',
      accentText: '#022C22',
      tintBg: '#E4FBF1',
      tintBorder: '#6EE7B7',
      panelFrom: '#EEFCF5',
      panelTo: '#D7F7E8',
      panelBorder: '#9EE8C6',
    },
  },
  {
    id: 'lembayung',
    name: 'Indigo Lembayung',
    subtitle: 'Indigo Royal & Sian',
    swatchColors: ['#312E81', '#6D28D9', '#FBBF24'],
    vars: {
      pageBg: '#ECE9FE',
      headerTop: '#1E1B4B',
      headerMain: '#312E81',
      headerBorder: '#3730A3',
      heroFrom: '#1E1B4B',
      heroVia: '#4338CA',
      heroTo: '#0E7490',
      primary: '#4338CA',
      primaryHover: '#3730A3',
      secondary: '#0E7490',
      secondaryHover: '#155E75',
      accent: '#FBBF24',
      accentHover: '#FDE047',
      accentText: '#1E1B4B',
      tintBg: '#EAE8FF',
      tintBorder: '#A5B4FC',
      panelFrom: '#F3F1FF',
      panelTo: '#E3DFFE',
      panelBorder: '#C0B7FD',
    },
  },
  {
    id: 'terakota',
    name: 'Surya Maritim',
    subtitle: 'Merah Maritim & Amber',
    swatchColors: ['#7C2D12', '#C2410C', '#FBBF24'],
    vars: {
      pageBg: '#F9EFE5',
      headerTop: '#431407',
      headerMain: '#7C2D12',
      headerBorder: '#9A3412',
      heroFrom: '#431407',
      heroVia: '#9A3412',
      heroTo: '#0F766E',
      primary: '#9A3412',
      primaryHover: '#7C2D12',
      secondary: '#0F766E',
      secondaryHover: '#115E59',
      accent: '#FBBF24',
      accentHover: '#FCD34D',
      accentText: '#431407',
      tintBg: '#FFF1E3',
      tintBorder: '#FDBA74',
      panelFrom: '#FFF7EE',
      panelTo: '#FFE9D2',
      panelBorder: '#FBCFA3',
    },
  },
];

export function isValidPaletteId(value: unknown): value is PaletteId {
  return (
    value === 'nusantara' ||
    value === 'zamrud' ||
    value === 'lembayung' ||
    value === 'terakota'
  );
}

export function getPaletteById(id: PaletteId): ThemePalette {
  return THEME_PALETTES.find((p) => p.id === id) ?? THEME_PALETTES[0];
}

export function loadSavedPaletteId(): PaletteId {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 'nusantara';
    const saved = window.localStorage.getItem(PALETTE_STORAGE_KEY);
    return isValidPaletteId(saved) ? saved : 'nusantara';
  } catch {
    return 'nusantara';
  }
}

export function savePaletteId(id: PaletteId): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(PALETTE_STORAGE_KEY, id);
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function applyPaletteToDocument(id: PaletteId): void {
  if (typeof document === 'undefined') return;
  const palette = getPaletteById(id);
  const root = document.documentElement;
  const { vars } = palette;
  root.style.setProperty('--theme-page-bg', vars.pageBg);
  root.style.setProperty('--theme-header-top', vars.headerTop);
  root.style.setProperty('--theme-header-main', vars.headerMain);
  root.style.setProperty('--theme-header-border', vars.headerBorder);
  root.style.setProperty('--theme-hero-from', vars.heroFrom);
  root.style.setProperty('--theme-hero-via', vars.heroVia);
  root.style.setProperty('--theme-hero-to', vars.heroTo);
  root.style.setProperty('--theme-primary', vars.primary);
  root.style.setProperty('--theme-primary-hover', vars.primaryHover);
  root.style.setProperty('--theme-secondary', vars.secondary);
  root.style.setProperty('--theme-secondary-hover', vars.secondaryHover);
  root.style.setProperty('--theme-accent', vars.accent);
  root.style.setProperty('--theme-accent-hover', vars.accentHover);
  root.style.setProperty('--theme-accent-text', vars.accentText);
  root.style.setProperty('--theme-tint-bg', vars.tintBg);
  root.style.setProperty('--theme-tint-border', vars.tintBorder);
  root.style.setProperty('--theme-panel-from', vars.panelFrom);
  root.style.setProperty('--theme-panel-to', vars.panelTo);
  root.style.setProperty('--theme-panel-border', vars.panelBorder);
  root.dataset.palette = palette.id;
}
