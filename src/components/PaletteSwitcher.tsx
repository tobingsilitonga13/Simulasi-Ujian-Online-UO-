import React from 'react';
import { Palette } from 'lucide-react';
import { PaletteId, THEME_PALETTES } from '../utils/themePalettes';

interface PaletteSwitcherProps {
  activePalette: PaletteId;
  onSelectPalette: (id: PaletteId) => void;
}

export const PaletteSwitcher: React.FC<PaletteSwitcherProps> = ({
  activePalette,
  onSelectPalette,
}) => {
  return (
    <div
      data-testid="palette-switcher"
      className="panel-theme-card rounded-xl border p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border"
          style={{
            backgroundColor: 'var(--theme-tint-bg)',
            borderColor: 'var(--theme-tint-border)',
            color: 'var(--theme-primary)',
          }}
        >
          <Palette className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-slate-900 leading-tight">
            Palet Warna Tampilan
          </p>
          <p className="text-xs text-slate-600">
            Pilih nuansa warna portal agar belajar dan simulasi lebih nyaman
          </p>
        </div>
      </div>

      <div
        role="group"
        aria-label="Pilih Palet Warna Aplikasi"
        className="grid grid-cols-2 lg:grid-cols-4 gap-2 shrink-0"
      >
        {THEME_PALETTES.map((palette) => {
          const isSelected = palette.id === activePalette;
          return (
            <button
              key={palette.id}
              type="button"
              data-testid={`palette-btn-${palette.id}`}
              aria-pressed={isSelected}
              onClick={() => onSelectPalette(palette.id)}
              className={`min-w-0 px-2.5 sm:px-3 py-2 rounded-lg border text-left transition-all cursor-pointer flex items-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isSelected
                  ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                  : 'bg-white/75 hover:bg-white text-slate-800 border-slate-300/75 hover:border-slate-400'
              }`}
            >
              <span className="flex items-center shrink-0 overflow-hidden rounded border border-black/10" aria-hidden="true">
                {palette.swatchColors.map((hex, idx) => (
                  <span
                    key={idx}
                    className="w-2 sm:w-2.5 h-4 sm:h-5 block"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </span>
              <span className="text-[11px] sm:text-xs font-bold whitespace-nowrap truncate min-w-0">
                {palette.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
