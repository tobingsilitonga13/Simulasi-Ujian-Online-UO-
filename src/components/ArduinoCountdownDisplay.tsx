import React, { useEffect, useState } from 'react';
import { computeArduinoCountdownParts, sanitizeCountdownTargetAt } from '../utils/developerStudio';

interface ArduinoCountdownDisplayProps {
  targetAt: string;
  label?: string;
  compact?: boolean;
  testId?: string;
}

function formatReadableTargetDate(isoString: string): string {
  const safeIso = sanitizeCountdownTargetAt(isoString);
  if (!safeIso) return '';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(safeIso));
  } catch {
    return safeIso;
  }
}

export const ArduinoCountdownDisplay: React.FC<ArduinoCountdownDisplayProps> = ({
  targetAt,
  label,
  compact = false,
  testId = 'announcement-arduino-countdown',
}) => {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    setNowMs(Date.now());
    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetAt]);

  const parts = computeArduinoCountdownParts(targetAt, nowMs);
  if (!parts.valid) {
    return null;
  }

  const displayLabel = label?.trim() || 'HITUNG MUNDUR PENGUMUMAN';
  const targetDisplay = formatReadableTargetDate(targetAt);
  const tickerText = parts.expired
    ? `${displayLabel.toUpperCase()} · WAKTU TELAH TIBA / SELESAI`
    : `${displayLabel.toUpperCase()} · MENUJU ${targetDisplay.toUpperCase()}`;

  const cells = [
    { key: 'dd', value: parts.segments.dd, unit: 'HARI' },
    { key: 'hh', value: parts.segments.hh, unit: 'JAM' },
    { key: 'mm', value: parts.segments.mm, unit: 'MENIT' },
    { key: 'ss', value: parts.segments.ss, unit: 'DETIK' },
  ];

  return (
    <div
      data-testid={testId}
      role="timer"
      aria-live="off"
      aria-label={`${displayLabel}: ${parts.segments.dd} hari ${parts.segments.hh} jam ${parts.segments.mm} menit ${parts.segments.ss} detik`}
      className={`arduino-countdown-board rounded-xl border border-slate-700/80 text-white shadow-[inset_0_2px_12px_rgba(0,0,0,0.75)] overflow-hidden ${
        compact ? 'px-3 py-2.5' : 'px-3.5 py-3 sm:px-4'
      }`}
    >
      {/* Top Arduino LED Running Status Ticker */}
      <div className="flex items-center gap-2 border-b border-slate-800/90 pb-2 mb-2.5">
        <span
          aria-hidden="true"
          className={`w-2 h-2 rounded-full shrink-0 ${
            parts.expired
              ? 'bg-emerald-400 shadow-[0_0_8px_#34D399]'
              : 'arduino-led-dot bg-[#FACC15] shadow-[0_0_8px_#FACC15]'
          }`}
        />
        <div className="flex-1 min-w-0 overflow-hidden">
          <div className="arduino-marquee-hero-track font-mono-tabular text-[11px] sm:text-xs font-extrabold tracking-wider whitespace-nowrap">
            <span className="arduino-led-colored pr-12">{tickerText}</span>
            <span aria-hidden="true" className="arduino-led-colored pr-12">
              {tickerText}
            </span>
          </div>
        </div>
        <span
          data-testid={`${testId}-status`}
          className={`font-mono-tabular text-[10px] font-bold uppercase px-1.5 py-0.5 rounded shrink-0 ${
            parts.expired
              ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
              : 'bg-amber-400/15 text-[#FDE047] border border-amber-400/35'
          }`}
        >
          {parts.expired ? 'SELESAI' : 'LIVE'}
        </span>
      </div>

      {/* Digital Arduino 7-Segment / Dot Matrix Digits */}
      <div className="flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2.5">
        {cells.map((cell, idx) => (
          <React.Fragment key={cell.key}>
            <div className="arduino-segment-cell flex-1 sm:flex-none sm:min-w-[66px] rounded-lg border border-slate-700/80 px-2 py-1.5 text-center">
              <div
                data-testid={`${testId}-${cell.key}`}
                className={`font-mono-tabular font-extrabold tracking-widest leading-none arduino-led-colored ${
                  compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
                }`}
              >
                {cell.value}
              </div>
              <div className="font-mono-tabular text-[9px] sm:text-[10px] font-bold tracking-[0.14em] text-slate-400 mt-1">
                {cell.unit}
              </div>
            </div>
            {idx < cells.length - 1 && (
              <span
                aria-hidden="true"
                className={`font-mono-tabular font-extrabold text-[#FACC15] select-none ${
                  parts.expired ? 'opacity-60' : 'arduino-colon-blink'
                } ${compact ? 'text-base' : 'text-lg sm:text-xl'}`}
              >
                :
              </span>
            )}
          </React.Fragment>
        ))}

        {!compact && targetDisplay && (
          <div className="hidden md:flex flex-col justify-center pl-2 ml-auto text-right">
            <span className="font-mono-tabular text-[10px] uppercase tracking-wider text-slate-400">
              Target Waktu
            </span>
            <span className="font-mono-tabular text-xs font-bold text-sky-300 whitespace-nowrap">
              {targetDisplay}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
