import React, { useState } from 'react';
import type { PosterCardIconKind } from '../utils/modulAjarGenerator';
import { getArtworkCropForIcon } from '../utils/posterArtworkAssets';

interface PosterMiniSceneSvgProps {
  iconKind: PosterCardIconKind;
  className?: string;
}

function SdChildHead({
  cx,
  cy,
  r = 13,
  isGirl = false,
  hijab = false,
  peci = false,
}: {
  cx: number;
  cy: number;
  r?: number;
  isGirl?: boolean;
  hijab?: boolean;
  peci?: boolean;
}) {
  return (
    <g>
      {hijab ? (
        <path
          d={`M${cx - r - 2} ${cy + r + 8} Q${cx - r - 3} ${cy - r - 4} ${cx} ${cy - r - 5} Q${cx + r + 3} ${cy - r - 4} ${cx + r + 2} ${cy + r + 8} Z`}
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.6"
        />
      ) : (
        <circle cx={cx} cy={cy - 2} r={r + 1.5} fill="#3E2723" stroke="#1E293B" strokeWidth="1.3" />
      )}
      <circle cx={cx} cy={cy} r={r * 0.86} fill="#FCD5B5" stroke="#1E293B" strokeWidth="1.5" />
      {peci && (
        <path
          d={`M${cx - r * 0.85} ${cy - 4} Q${cx} ${cy - r - 5} ${cx + r * 0.85} ${cy - 4} Z`}
          fill="#FFFFFF"
          stroke="#1E293B"
          strokeWidth="1.5"
        />
      )}
      {!hijab && !peci && (
        <path
          d={`M${cx - r * 0.88} ${cy - 3} Q${cx - r * 0.3} ${cy - r - 3} ${cx} ${cy - r * 0.55} Q${cx + r * 0.45} ${cy - r - 2} ${cx + r * 0.88} ${cy - 3} Q${cx + r * 0.5} ${cy - r - 6} ${cx} ${cy - r - 6} Q${cx - r * 0.6} ${cy - r - 6} ${cx - r * 0.88} ${cy - 3} Z`}
          fill="#3E2723"
        />
      )}
      {isGirl && !hijab && (
        <path
          d={`M${cx - r * 0.7} ${cy - r * 0.55} Q${cx} ${cy - r * 1.1} ${cx + r * 0.7} ${cy - r * 0.55}`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}
      <circle cx={cx - 4} cy={cy - 1} r="1.8" fill="#1E293B" />
      <circle cx={cx + 4} cy={cy - 1} r="1.8" fill="#1E293B" />
      <circle cx={cx - 4.4} cy={cy - 1.5} r="0.6" fill="#FFFFFF" />
      <circle cx={cx + 3.6} cy={cy - 1.5} r="0.6" fill="#FFFFFF" />
      <circle cx={cx - 6} cy={cy + 2.5} r="2.2" fill="#FCA5A5" opacity="0.75" />
      <circle cx={cx + 6} cy={cy + 2.5} r="2.2" fill="#FCA5A5" opacity="0.75" />
      <path d={`M${cx - 3.5} ${cy + 4} Q${cx} ${cy + 7.5} ${cx + 3.5} ${cy + 4}`} fill="#F87171" stroke="#991B1B" strokeWidth="1.4" strokeLinecap="round" />
    </g>
  );
}

export const PosterMiniSceneSvg: React.FC<PosterMiniSceneSvgProps> = ({
  iconKind,
  className = 'w-full h-full',
}) => {
  const [imgError, setImgError] = useState(false);
  const cropSpec = !imgError ? getArtworkCropForIcon(iconKind) : null;

  if (cropSpec) {
    const imgW = 160 / cropSpec.swNorm;
    const imgH = 112 / cropSpec.shNorm;
    const imgX = -cropSpec.sxNorm * imgW;
    const imgY = -cropSpec.syNorm * imgH;

    return (
      <svg viewBox="0 0 160 112" className={className} aria-hidden="true">
        <rect width="160" height="112" fill="#E0F2FE" />
        <image
          href={cropSpec.src}
          x={imgX}
          y={imgY}
          width={imgW}
          height={imgH}
          preserveAspectRatio="none"
          onError={() => setImgError(true)}
        />
        {/* Subtle storybook inner sky glaze so card art pops sharply */}
        <rect
          x="1"
          y="1"
          width="158"
          height="110"
          rx="8"
          fill="none"
          stroke="rgba(15,23,42,0.12)"
          strokeWidth="2"
        />
      </svg>
    );
  }

  const renderFallbackInterior = () => {
    switch (iconKind) {
      case 'helmet':
        return (
          <g>
            <defs>
              <linearGradient id="skyHelmet" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
            </defs>
            <rect width="160" height="112" fill="url(#skyHelmet)" />
            <circle cx="28" cy="24" r="10" fill="#FEF08A" />
            <ellipse cx="76" cy="22" rx="18" ry="8" fill="#FFFFFF" opacity="0.9" />
            <path d="M0 64 Q40 52 80 64 T160 60 L160 112 L0 112 Z" fill="#22C55E" />
            <rect x="0" y="76" width="160" height="36" fill="#475569" />
            <line x1="8" y1="94" x2="152" y2="94" stroke="#FACC15" strokeWidth="3" strokeDasharray="10 8" />
            {/* Blue Wajib Helm Sign */}
            <rect x="104" y="10" width="48" height="32" rx="6" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
            <text x="128" y="24" textAnchor="middle" fontSize="7" fontWeight="900" fill="#FFFFFF">WAJIB</text>
            <text x="128" y="34" textAnchor="middle" fontSize="7.5" fontWeight="900" fill="#FEF08A">HELM</text>
            {/* Detailed Motorbike */}
            <circle cx="42" cy="90" r="12" fill="#0F172A" stroke="#334155" strokeWidth="2" />
            <circle cx="42" cy="90" r="5" fill="#CBD5E1" />
            <circle cx="92" cy="90" r="12" fill="#0F172A" stroke="#334155" strokeWidth="2" />
            <circle cx="92" cy="90" r="5" fill="#CBD5E1" />
            <path d="M36 78 L80 78 L88 52 L100 52" stroke="#0284C7" strokeWidth="8" strokeLinecap="round" fill="none" />
            <path d="M48 64 L60 46 L76 64 Z" fill="#16A34A" stroke="#1E293B" strokeWidth="1.6" />
            <SdChildHead cx={62} cy={36} r={13} />
            <path d="M47 34 Q62 12 77 34 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="1.8" />
            <rect x="67" y="28" width="10" height="7" rx="2" fill="#BAE6FD" stroke="#1E293B" strokeWidth="1.2" />
          </g>
        );

      case 'trash':
        return (
          <g>
            <rect width="160" height="112" fill="#BAE6FD" />
            <circle cx="132" cy="22" r="12" fill="#FDE047" />
            <ellipse cx="42" cy="22" rx="20" ry="8" fill="#FFFFFF" opacity="0.9" />
            <path d="M0 74 Q50 64 110 74 T160 72 L160 112 L0 112 Z" fill="#4ADE80" />
            {/* Park trees */}
            <circle cx="20" cy="56" r="16" fill="#16A34A" />
            <circle cx="144" cy="58" r="15" fill="#22C55E" />
            {/* Green Bin with highlight */}
            <rect x="96" y="48" width="40" height="48" rx="6" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            <rect x="91" y="40" width="50" height="10" rx="4" fill="#22C55E" stroke="#14532D" strokeWidth="1.8" />
            <path d="M110 70 L116 60 L122 70 M116 60 L116 80" stroke="#FFFFFF" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            {/* SD Girl */}
            <rect x="44" y="56" width="24" height="24" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.6" />
            <polygon points="54,57 58,57 59,74 56,77 53,74" fill="#DC2626" />
            <rect x="45" y="79" width="22" height="18" rx="3" fill="#DC2626" stroke="#1E293B" strokeWidth="1.6" />
            <path d="M66 60 L92 40" stroke="#FCD5B5" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="98" cy="35" r="5" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.4" />
            <SdChildHead cx={56} cy={40} r={13} isGirl />
          </g>
        );

      case 'zebra-cross':
        return (
          <g>
            <rect width="160" height="112" fill="#BAE6FD" />
            <rect x="0" y="52" width="160" height="16" fill="#4ADE80" />
            <rect x="0" y="66" width="160" height="46" fill="#475569" />
            {[16, 44, 72, 100, 128].map((x) => (
              <rect key={x} x={x} y="72" width="18" height="34" rx="2" fill="#FFFFFF" />
            ))}
            {/* Traffic Light */}
            <rect x="16" y="12" width="18" height="42" rx="5" fill="#1E293B" stroke="#FFFFFF" strokeWidth="1.5" />
            <line x1="25" y1="54" x2="25" y2="70" stroke="#334155" strokeWidth="4.5" />
            <circle cx="25" cy="22" r="4.5" fill="#EF4444" />
            <circle cx="25" cy="33" r="4.5" fill="#FACC15" />
            <circle cx="25" cy="44" r="4.5" fill="#22C55E" />
            {/* Blue Crosswalk Sign */}
            <rect x="122" y="18" width="24" height="24" rx="4" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.8" />
            <circle cx="134" cy="26" r="2.8" fill="#FFFFFF" />
            <path d="M134 29 L134 37 M129 33 L139 33" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            {/* Boy walking */}
            <rect x="74" y="52" width="22" height="20" rx="3" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1.5" />
            <polygon points="83,53 87,53 88,67 85,70 82,67" fill="#DC2626" />
            <rect x="75" y="71" width="20" height="14" rx="2" fill="#DC2626" stroke="#1E293B" strokeWidth="1.5" />
            <SdChildHead cx={85} cy={36} r={12.5} />
          </g>
        );

      case 'traffic-signs':
        return (
          <g>
            <rect width="160" height="112" fill="#E0F2FE" />
            <rect x="0" y="80" width="160" height="32" fill="#4ADE80" />
            <rect x="0" y="88" width="160" height="24" fill="#64748B" />
            {/* Sign Posts */}
            <line x1="30" y1="58" x2="30" y2="90" stroke="#475569" strokeWidth="3.5" />
            <line x1="80" y1="60" x2="80" y2="90" stroke="#475569" strokeWidth="3.5" />
            <line x1="130" y1="58" x2="130" y2="90" stroke="#475569" strokeWidth="3.5" />
            {/* STOP Octagon */}
            <polygon points="22,26 38,26 47,35 47,51 38,60 22,60 13,51 13,35" fill="#DC2626" stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="30" y="47" textAnchor="middle" fontSize="10" fontWeight="900" fill="#FFFFFF">STOP</text>
            {/* Pedestrian Triangle */}
            <polygon points="80,22 104,64 56,64" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2.5" />
            <circle cx="80" cy="40" r="4" fill="#FFFFFF" />
            <path d="M80 44 L80 56 M74 58 L80 52 L86 58" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            {/* No Parking */}
            <circle cx="130" cy="44" r="18" fill="#FFFFFF" stroke="#DC2626" strokeWidth="4.5" />
            <text x="130" y="50" textAnchor="middle" fontSize="15" fontWeight="900" fill="#0F172A">P</text>
            <line x1="117" y1="31" x2="143" y2="57" stroke="#DC2626" strokeWidth="3.5" />
          </g>
        );

      case 'garuda':
        return (
          <g>
            <rect width="160" height="112" fill="#FEF2F2" />
            <circle cx="80" cy="56" r="44" fill="#FDE047" stroke="#B45309" strokeWidth="3" />
            <path d="M40 42 Q26 24 38 66 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
            <path d="M120 42 Q134 24 122 66 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
            <polygon points="48,46 80,24 112,46 104,78 80,92 56,78" fill="#FFFFFF" stroke="#991B1B" strokeWidth="2.8" />
            <rect x="58" y="38" width="22" height="17" fill="#DC2626" />
            <rect x="80" y="38" width="22" height="17" fill="#FFFFFF" />
            <rect x="58" y="55" width="22" height="19" fill="#FFFFFF" />
            <rect x="80" y="55" width="22" height="19" fill="#DC2626" />
            <polygon points="80,46 83,53 91,53 85,58 87,66 80,61 73,66 75,58 69,53 77,53" fill="#FACC15" stroke="#92400E" strokeWidth="1.2" />
          </g>
        );

      case 'nusantara-map':
        return (
          <g>
            <rect width="160" height="112" fill="#BAE6FD" />
            <circle cx="136" cy="20" r="10" fill="#FEF08A" />
            <path d="M12 52 Q38 36 54 66 Q36 78 14 68 Z" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" />
            <path d="M58 38 Q84 26 94 58 Q72 70 60 58 Z" fill="#22C55E" stroke="#14532D" strokeWidth="1.8" />
            <path d="M98 44 Q118 34 122 64 Q102 68 94 60 Z" fill="#15803D" stroke="#14532D" strokeWidth="1.8" />
            <path d="M124 42 Q150 36 154 72 Q134 78 124 62 Z" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" />
            <rect x="46" y="76" width="52" height="12" rx="4" fill="#22C55E" stroke="#14532D" strokeWidth="1.5" />
            <circle cx="76" cy="50" r="6" fill="#EF4444" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        );

      case 'magnet-lab':
      default:
        return (
          <g>
            <rect width="160" height="112" fill="#EFF6FF" />
            <rect x="0" y="84" width="160" height="28" fill="#CBD5E1" />
            <path d="M36 28 L36 62 A24 24 0 0 0 84 62 L84 28 L72 28 L72 62 A12 12 0 0 1 48 62 L48 28 Z" fill="#EF4444" stroke="#1E293B" strokeWidth="2" />
            <rect x="36" y="28" width="12" height="15" fill="#E2E8F0" stroke="#1E293B" strokeWidth="1.4" />
            <rect x="72" y="28" width="12" height="15" fill="#2563EB" stroke="#1E293B" strokeWidth="1.4" />
            <polygon points="108,26 128,26 128,56 144,86 90,86 108,56" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" opacity="0.88" />
            <circle cx="114" cy="70" r="4" fill="#FFFFFF" opacity="0.8" />
            <circle cx="124" cy="60" r="3" fill="#FFFFFF" opacity="0.8" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 160 112" className={className} aria-hidden="true">
      {renderFallbackInterior()}
    </svg>
  );
};

/* ============================================================================
 * ENHANCED CARTOON MASCOTS & SCENE DECORATIONS FOR POSTER BODIES & FOOTERS
 * ============================================================================ */

export const PosterMascotBoyArmsCrossedSvg: React.FC<{ className?: string }> = ({
  className = 'w-24 h-28',
}) => (
  <svg viewBox="0 0 120 144" className={className} aria-hidden="true">
    {/* Soft drop shadow */}
    <ellipse cx="60" cy="138" rx="34" ry="5" fill="rgba(15,23,42,0.16)" />
    {/* Shoes */}
    <ellipse cx="45" cy="134" rx="11" ry="5" fill="#1E293B" />
    <ellipse cx="75" cy="134" rx="11" ry="5" fill="#1E293B" />
    {/* Shorts */}
    <rect x="34" y="106" width="52" height="26" rx="6" fill="#DC2626" stroke="#1E293B" strokeWidth="2.2" />
    <line x1="60" y1="116" x2="60" y2="132" stroke="#991B1B" strokeWidth="2" />
    {/* White Shirt & Collar */}
    <rect x="30" y="64" width="60" height="44" rx="12" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
    <polygon points="46,64 60,72 74,64" fill="#F1F5F9" stroke="#1E293B" strokeWidth="1.6" />
    <polygon points="57,68 63,68 65,92 60,99 55,92" fill="#DC2626" stroke="#991B1B" strokeWidth="1.2" />
    {/* Crossed Arms */}
    <rect x="28" y="83" width="64" height="15" rx="7.5" fill="#FCD5B5" stroke="#1E293B" strokeWidth="2" />
    <line x1="58" y1="84" x2="64" y2="97" stroke="#D97706" strokeWidth="1.5" opacity="0.5" />
    {/* Head & Hair */}
    <circle cx="60" cy="39" r="27" fill="#3E2723" stroke="#1E293B" strokeWidth="2" />
    <circle cx="34" cy="44" r="5" fill="#FCD5B5" stroke="#1E293B" strokeWidth="1.6" />
    <circle cx="86" cy="44" r="5" fill="#FCD5B5" stroke="#1E293B" strokeWidth="1.6" />
    <circle cx="60" cy="42" r="24" fill="#FCD5B5" stroke="#1E293B" strokeWidth="2" />
    <path d="M35 35 Q47 15 62 27 Q74 14 85 35 Q79 13 60 12 Q41 13 35 35 Z" fill="#3E2723" />
    {/* Expressive eyes with white highlight */}
    <circle cx="51" cy="40" r="3.4" fill="#1E293B" />
    <circle cx="69" cy="40" r="3.4" fill="#1E293B" />
    <circle cx="50" cy="39" r="1.2" fill="#FFFFFF" />
    <circle cx="68" cy="39" r="1.2" fill="#FFFFFF" />
    <circle cx="43" cy="48" r="3.8" fill="#FCA5A5" opacity="0.75" />
    <circle cx="77" cy="48" r="3.8" fill="#FCA5A5" opacity="0.75" />
    <path d="M51 50 Q60 60 69 50 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
    <path d="M54 51 Q60 53 66 51" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" fill="none" />
  </svg>
);

export const PosterMascotGirlThumbsUpSvg: React.FC<{ className?: string }> = ({
  className = 'w-20 h-24',
}) => (
  <svg viewBox="0 0 116 128" className={className} aria-hidden="true">
    <ellipse cx="60" cy="122" rx="30" ry="4.5" fill="rgba(15,23,42,0.16)" />
    <rect x="38" y="98" width="44" height="22" rx="4" fill="#DC2626" stroke="#1E293B" strokeWidth="2" />
    <rect x="34" y="64" width="52" height="38" rx="10" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.2" />
    <polygon points="58,66 62,66 64,88 60,94 56,88" fill="#DC2626" />
    {/* Thumbs up hand */}
    <path d="M35 78 L18 68" stroke="#FCD5B5" strokeWidth="8" strokeLinecap="round" />
    <circle cx="16" cy="64" r="6.5" fill="#FCD5B5" stroke="#1E293B" strokeWidth="1.6" />
    <rect x="13.5" y="49" width="5.5" height="12" rx="2.75" fill="#FCD5B5" stroke="#1E293B" strokeWidth="1.6" />
    {/* Head & Red Headband */}
    <circle cx="60" cy="39" r="25" fill="#3E2723" stroke="#1E293B" strokeWidth="2" />
    <circle cx="60" cy="41" r="22" fill="#FCD5B5" stroke="#1E293B" strokeWidth="2" />
    <path d="M41 30 Q60 16 79 30" fill="none" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
    <circle cx="52" cy="40" r="3" fill="#1E293B" />
    <circle cx="51" cy="39" r="1.1" fill="#FFFFFF" />
    <path d="M63 40 Q67 36.5 71 40" fill="none" stroke="#1E293B" strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="45" cy="47" r="3.4" fill="#FCA5A5" opacity="0.75" />
    <circle cx="75" cy="47" r="3.4" fill="#FCA5A5" opacity="0.75" />
    <path d="M52 49 Q60 58 68 49 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
  </svg>
);

export const PosterCompassSvg: React.FC<{ className?: string }> = ({
  className = 'w-11 h-11',
}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <circle cx="32" cy="11" r="4" fill="none" stroke="#B45309" strokeWidth="2.5" />
    <circle cx="32" cy="34" r="23" fill="#F59E0B" stroke="#78350F" strokeWidth="2.5" />
    <circle cx="32" cy="34" r="17" fill="#EFF6FF" stroke="#1E3A8A" strokeWidth="2" />
    <polygon points="32,19 37,34 32,34" fill="#EF4444" />
    <polygon points="32,49 27,34 32,34" fill="#2563EB" />
    <circle cx="32" cy="34" r="3.5" fill="#FACC15" stroke="#1E293B" strokeWidth="1.2" />
  </svg>
);

export const PosterTreasureMapSvg: React.FC<{ className?: string }> = ({
  className = 'w-12 h-10',
}) => (
  <svg viewBox="0 0 76 58" className={className} aria-hidden="true">
    <polygon points="6,12 26,6 50,14 70,8 66,48 48,52 24,44 6,50" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.2" />
    <path d="M16 36 Q28 22 40 30 T60 22" fill="none" stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 2" />
    <circle cx="56" cy="20" r="6.5" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.8" />
    <circle cx="56" cy="19" r="2" fill="#FFFFFF" />
  </svg>
);

export const PosterMegaphoneSvg: React.FC<{ className?: string }> = ({
  className = 'w-12 h-12',
}) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <polygon points="12,28 46,12 46,50 12,36" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2.4" />
    <polygon points="34,18 46,12 46,50 34,44" fill="#EF4444" stroke="#1E293B" strokeWidth="2" />
    <rect x="19" y="36" width="8" height="16" rx="3" fill="#334155" />
    <path d="M52 22 L59 17 M54 32 L61 32 M52 42 L59 47" stroke="#F59E0B" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);
