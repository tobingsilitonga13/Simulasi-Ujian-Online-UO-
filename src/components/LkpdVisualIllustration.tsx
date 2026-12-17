import React from 'react';
import { GeneratedModulAjar, LkpdVisualSceneId } from '../utils/modulAjarGenerator';

interface LkpdVisualIllustrationProps {
  docData: GeneratedModulAjar;
}

function renderSceneArtwork(scene: LkpdVisualSceneId, primaryHex: string, secondaryHex: string) {
  switch (scene) {
    case 'ipas-plant':
      return (
        <g>
          {/* Sky + Sun */}
          <rect width="640" height="230" fill="url(#skyPlant)" />
          <circle cx="92" cy="54" r="28" fill="#FACC15" />
          <circle cx="92" cy="54" r="38" fill="#FDE047" opacity="0.35" />
          {/* Sun Rays towards leaf */}
          <path d="M124 68 L240 108" stroke="#F59E0B" strokeWidth="3" strokeDasharray="6 4" />
          <polygon points="244,110 232,101 236,113" fill="#F59E0B" />
          {/* Soil */}
          <rect x="0" y="176" width="640" height="54" fill="#92400E" />
          <path d="M0 176 Q160 164 320 176 T640 176 L640 186 L0 186 Z" fill="#16A34A" />
          {/* Roots */}
          <path d="M320 180 C310 198 288 210 272 220 M320 180 C320 202 318 214 324 224 M320 180 C334 198 354 208 368 218" stroke="#FDE68A" strokeWidth="3" fill="none" strokeLinecap="round" />
          {/* Stem & Leaves */}
          <path d="M320 180 L320 78" stroke="#15803D" strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="276" cy="126" rx="40" ry="18" transform="rotate(-22 276 126)" fill="#22C55E" stroke="#14532D" strokeWidth="2" />
          <ellipse cx="364" cy="112" rx="42" ry="19" transform="rotate(20 364 112)" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
          {/* Flower */}
          <circle cx="320" cy="64" r="18" fill="#F97316" />
          <circle cx="302" cy="70" r="13" fill="#FB923C" />
          <circle cx="338" cy="70" r="13" fill="#FB923C" />
          <circle cx="320" cy="48" r="13" fill="#FB923C" />
          <circle cx="320" cy="64" r="11" fill="#FACC15" />
          {/* Oxygen bubble */}
          <rect x="425" y="48" width="165" height="36" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <text x="507" y="71" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">Hasil: Oksigen (O₂) + Gula</text>
          <rect x="52" y="138" width="146" height="30" rx="8" fill="#FFFFFF" stroke="#15803D" strokeWidth="2" />
          <text x="125" y="158" textAnchor="middle" fontSize="12" fontWeight="800" fill="#14532D">Akar Menyerap Air</text>
          <rect x="435" y="128" width="142" height="30" rx="8" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2" />
          <text x="506" y="148" textAnchor="middle" fontSize="12" fontWeight="800" fill="#854D0E">Daun: Fotosintesis</text>
        </g>
      );

    case 'ipas-water':
      return (
        <g>
          <rect width="640" height="230" fill="url(#skyBlue)" />
          <circle cx="96" cy="52" r="28" fill="#FACC15" />
          {/* Mountain & Green Land */}
          <polygon points="410,185 520,76 640,185" fill="#15803D" />
          <polygon points="494,102 520,76 548,104 530,98 515,108" fill="#E0F2FE" />
          <rect x="0" y="176" width="380" height="54" fill="#0284C7" />
          <path d="M0 176 Q40 168 80 176 T160 176 T240 176 T320 176 T380 176 L380 190 L0 190 Z" fill="#38BDF8" />
          <path d="M360 180 Q435 170 480 182 L640 182 L640 230 L360 230 Z" fill="#22C55E" />
          {/* Evaporation Arrows */}
          <path d="M135 162 C125 135 145 115 138 88" stroke="#EA580C" strokeWidth="3.5" fill="none" strokeDasharray="5 4" />
          <path d="M195 162 C185 135 205 115 198 88" stroke="#EA580C" strokeWidth="3.5" fill="none" strokeDasharray="5 4" />
          {/* Clouds */}
          <g fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2">
            <circle cx="240" cy="58" r="22" />
            <circle cx="268" cy="52" r="26" />
            <circle cx="298" cy="60" r="20" />
            <circle cx="470" cy="48" r="24" />
            <circle cx="502" cy="44" r="28" />
            <circle cx="534" cy="52" r="22" />
          </g>
          {/* Rain drops */}
          <g stroke="#0369A1" strokeWidth="3" strokeLinecap="round">
            <line x1="468" y1="82" x2="462" y2="98" />
            <line x1="494" y1="84" x2="488" y2="100" />
            <line x1="520" y1="80" x2="514" y2="96" />
            <line x1="544" y1="86" x2="538" y2="102" />
          </g>
          <rect x="44" y="102" width="128" height="28" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" />
          <text x="108" y="120" textAnchor="middle" fontSize="12" fontWeight="800" fill="#9A3412">1. Evaporasi (Uap)</text>
          <rect x="208" y="88" width="142" height="28" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
          <text x="279" y="106" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0369A1">2. Kondensasi (Awan)</text>
          <rect x="424" y="114" width="160" height="28" rx="8" fill="#ECFDF5" stroke="#15803D" strokeWidth="2" />
          <text x="504" y="132" textAnchor="middle" fontSize="12" fontWeight="800" fill="#14532D">3. Presipitasi (Hujan)</text>
        </g>
      );

    case 'ipas-space':
      return (
        <g>
          <rect width="640" height="230" fill="#0F172A" />
          {/* Stars */}
          {[
            [44, 34], [140, 26], [230, 52], [350, 28], [460, 40], [585, 32], [530, 185], [76, 190], [278, 198],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 2.5 : 1.8} fill="#FEF08A" />
          ))}
          {/* Orbits */}
          <ellipse cx="145" cy="115" rx="115" ry="62" fill="none" stroke="#475569" strokeDasharray="5 5" strokeWidth="1.5" />
          <ellipse cx="185" cy="115" rx="195" ry="86" fill="none" stroke="#64748B" strokeDasharray="5 5" strokeWidth="1.5" />
          <ellipse cx="235" cy="115" rx="285" ry="102" fill="none" stroke="#94A3B8" strokeDasharray="6 4" strokeWidth="1.5" />
          {/* Sun */}
          <circle cx="96" cy="115" r="42" fill="#F59E0B" />
          <circle cx="96" cy="115" r="32" fill="#FACC15" />
          <text x="96" y="120" textAnchor="middle" fontSize="12" fontWeight="900" fill="#78350F">Matahari</text>
          {/* Mercury & Earth & Moon */}
          <circle cx="248" cy="78" r="12" fill="#94A3B8" />
          <circle cx="356" cy="144" r="24" fill="#0284C7" />
          <path d="M344 134 Q358 136 364 148 Q352 158 342 146 Z" fill="#22C55E" />
          <circle cx="394" cy="122" r="7" fill="#E2E8F0" />
          <text x="356" y="186" textAnchor="middle" fontSize="12" fontWeight="800" fill="#BAE6FD">Bumi &amp; Bulan</text>
          {/* Saturn */}
          <ellipse cx="520" cy="96" rx="46" ry="11" transform="rotate(-18 520 96)" fill="none" stroke="#FDE047" strokeWidth="5" />
          <circle cx="520" cy="96" r="22" fill="#FDBA74" />
          <text x="520" y="138" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FEF08A">Saturnus</text>
        </g>
      );

    case 'ipas-ecosystem':
      return (
        <g>
          <rect width="640" height="230" fill="url(#skyPlant)" />
          <path d="M0 174 Q160 152 340 174 T640 166 L640 230 L0 230 Z" fill="#22C55E" />
          <circle cx="72" cy="46" r="22" fill="#FACC15" />
          {/* 4 Food Chain Cards */}
          {[
            { x: 42, title: '1. Produsen', sub: 'Padi & Tumbuhan', bg: '#DCFCE7', stroke: '#15803D', badge: '#16A34A' },
            { x: 194, title: '2. Konsumen I', sub: 'Belalang / Kelinci', bg: '#FEF9C3', stroke: '#CA8A04', badge: '#EAB308' },
            { x: 346, title: '3. Konsumen II', sub: 'Katak / Burung', bg: '#FFEDD5', stroke: '#EA580C', badge: '#F97316' },
            { x: 498, title: '4. Pengurai', sub: 'Jamur & Tanah', bg: '#E0F2FE', stroke: '#0284C7', badge: '#0284C7' },
          ].map((node, i) => (
            <g key={node.title}>
              <rect x={node.x} y="74" width="118" height="92" rx="14" fill={node.bg} stroke={node.stroke} strokeWidth="2.5" />
              <circle cx={node.x + 59} cy="106" r="18" fill={node.badge} />
              <text x={node.x + 59} y="111" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">{i + 1}</text>
              <text x={node.x + 59} y="140" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#0F172A">{node.title}</text>
              <text x={node.x + 59} y="156" textAnchor="middle" fontSize="10" fontWeight="600" fill="#334155">{node.sub}</text>
              {i < 3 && (
                <path d={`M${node.x + 121} 118 L${node.x + 148} 118`} stroke="#0F172A" strokeWidth="3" markerEnd="url(#arrowHead)" />
              )}
            </g>
          ))}
        </g>
      );

    case 'ipas-experiment':
      return (
        <g>
          <rect width="640" height="230" fill="#EFF6FF" />
          <rect x="0" y="176" width="640" height="54" fill="#CBD5E1" />
          <rect x="0" y="172" width="640" height="8" fill="#64748B" />
          {/* Erlenmeyer Flask */}
          <polygon points="120,66 150,66 178,162 92,162" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <polygon points="102,126 168,126 178,162 92,162" fill="#0EA5E9" opacity="0.85" />
          <rect x="122" y="48" width="26" height="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          {/* Beaker */}
          <rect x="228" y="88" width="76" height="76" rx="6" fill="#DCFCE7" stroke="#16A34A" strokeWidth="3" />
          <rect x="231" y="122" width="70" height="39" fill="#22C55E" opacity="0.75" />
          {/* Magnifying glass */}
          <circle cx="386" cy="96" r="34" fill="#FEF9C3" stroke="#EA580C" strokeWidth="5" />
          <line x1="410" y1="120" x2="444" y2="154" stroke="#7C2D12" strokeWidth="9" strokeLinecap="round" />
          {/* Thermometer */}
          <rect x="514" y="46" width="18" height="96" rx="9" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
          <circle cx="523" cy="148" r="14" fill="#DC2626" />
          <rect x="519" y="76" width="8" height="68" fill="#DC2626" />
          <rect x="64" y="186" width="512" height="32" rx="10" fill="#FFFFFF" stroke={primaryHex} strokeWidth="2" />
          <text x="320" y="207" textAnchor="middle" fontSize="12.5" fontWeight="800" fill={primaryHex}>
            Amati Fenomena · Catat Data Pengukuran · Simpulkan Hasil Uji
          </text>
        </g>
      );

    case 'ipas-social':
      return (
        <g>
          <rect width="640" height="230" fill="url(#skyPlant)" />
          <rect x="0" y="168" width="640" height="62" fill="#86EFAC" />
          {/* School / House */}
          <polygon points="88,92 162,48 236,92" fill="#EA580C" />
          <rect x="104" y="92" width="116" height="76" fill="#FEF3C7" stroke="#B45309" strokeWidth="2.5" />
          <rect x="148" y="124" width="28" height="44" fill="#92400E" />
          <rect x="116" y="108" width="22" height="22" fill="#38BDF8" />
          <rect x="186" y="108" width="22" height="22" fill="#38BDF8" />
          {/* Compass Rose */}
          <circle cx="485" cy="96" r="52" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <polygon points="485,52 496,96 485,88 474,96" fill="#DC2626" />
          <polygon points="485,140 496,96 485,104 474,96" fill="#0284C7" />
          <text x="485" y="42" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0F172A">UTARA</text>
          <text x="485" y="162" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0F172A">SELATAN</text>
          <text x="552" y="100" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0F172A">T</text>
          <text x="418" y="100" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0F172A">B</text>
          {/* Trees */}
          <rect x="308" y="128" width="12" height="40" fill="#78350F" />
          <circle cx="314" cy="110" r="28" fill="#16A34A" />
        </g>
      );

    case 'mtk-geometry':
      return (
        <g>
          <rect width="640" height="230" fill="#EFF6FF" />
          {/* Grid background lines */}
          <path d="M0 46 H640 M0 92 H640 M0 138 H640 M0 184 H640 M80 0 V230 M160 0 V230 M240 0 V230 M320 0 V230 M400 0 V230 M480 0 V230 M560 0 V230" stroke="#DBEAFE" strokeWidth="1.2" />
          {/* Isometric Cube */}
          <polygon points="105,68 165,44 225,68 165,92" fill="#FDBA74" stroke="#C2410C" strokeWidth="2.5" />
          <polygon points="105,68 165,92 165,164 105,140" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
          <polygon points="225,68 165,92 165,164 225,140" fill="#EA580C" stroke="#C2410C" strokeWidth="2.5" />
          <text x="165" y="192" textAnchor="middle" fontSize="13" fontWeight="800" fill="#9A3412">Kubus (6 Sisi · 12 Rusuk)</text>
          {/* Triangle with Symmetry Axis */}
          <polygon points="348,48 282,158 414,158" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
          <line x1="348" y1="38" x2="348" y2="170" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="5 4" />
          <text x="348" y="192" textAnchor="middle" fontSize="13" fontWeight="800" fill="#14532D">Segitiga &amp; Simetri</text>
          {/* Net / Jaring-Jaring */}
          <g transform="translate(465, 52)" stroke="#1D4ED8" strokeWidth="2">
            <rect x="34" y="0" width="34" height="34" fill="#60A5FA" />
            <rect x="0" y="34" width="34" height="34" fill="#93C5FD" />
            <rect x="34" y="34" width="34" height="34" fill="#3B82F6" />
            <rect x="68" y="34" width="34" height="34" fill="#93C5FD" />
            <rect x="34" y="68" width="34" height="34" fill="#60A5FA" />
            <rect x="34" y="102" width="34" height="34" fill="#BFDBFE" />
          </g>
          <text x="516" y="206" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1E3A8A">Jaring-Jaring 3D</text>
        </g>
      );

    case 'mtk-measure':
      return (
        <g>
          <rect width="640" height="230" fill="#FFFBEB" />
          {/* Ruler */}
          <rect x="36" y="42" width="286" height="44" rx="6" fill="#FACC15" stroke="#B45309" strokeWidth="2.5" />
          {Array.from({ length: 13 }).map((_, idx) => (
            <g key={idx}>
              <line x1={52 + idx * 21} y1="42" x2={52 + idx * 21} y2={idx % 2 === 0 ? 60 : 54} stroke="#78350F" strokeWidth="2" />
              {idx % 2 === 0 && (
                <text x={52 + idx * 21} y="76" textAnchor="middle" fontSize="11" fontWeight="800" fill="#78350F">{idx}</text>
              )}
            </g>
          ))}
          <text x="178" y="108" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400E">Penggaris Baku (cm)</text>
          {/* Analog Clock */}
          <circle cx="178" cy="166" r="42" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
          <line x1="178" y1="166" x2="178" y2="138" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="178" y1="166" x2="202" y2="166" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <circle cx="178" cy="166" r="4" fill="#0284C7" />
          {/* Protractor */}
          <path d="M366 176 A112 112 0 0 1 590 176 Z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3" />
          <path d="M402 176 A76 76 0 0 1 554 176 Z" fill="#FFFBEB" stroke="#0369A1" strokeWidth="2" />
          <line x1="478" y1="176" x2="478" y2="66" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="4 3" />
          <text x="478" y="204" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">Busur Derajat (0°–180°)</text>
        </g>
      );

    case 'mtk-data':
      return (
        <g>
          <rect width="640" height="230" fill="#F8FAFC" />
          {/* Bar Chart */}
          <line x1="56" y1="38" x2="56" y2="178" stroke="#334155" strokeWidth="3" />
          <line x1="56" y1="178" x2="328" y2="178" stroke="#334155" strokeWidth="3" />
          {[
            { x: 78, h: 72, color: '#0284C7', label: 'A' },
            { x: 136, h: 118, color: '#16A34A', label: 'B' },
            { x: 194, h: 94, color: '#F59E0B', label: 'C' },
            { x: 252, h: 130, color: '#EC4899', label: 'D' },
          ].map((bar) => (
            <g key={bar.label}>
              <rect x={bar.x} y={178 - bar.h} width="38" height={bar.h} rx="5" fill={bar.color} />
              <text x={bar.x + 19} y="196" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F172A">{bar.label}</text>
            </g>
          ))}
          <text x="192" y="216" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1E3A8A">Diagram Batang Frekuensi</text>
          {/* Pie Chart */}
          <circle cx="430" cy="112" r="52" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M430 112 L430 60 A52 52 0 0 1 482 112 Z" fill="#FACC15" />
          <path d="M430 112 L482 112 A52 52 0 0 1 404 157 Z" fill="#22C55E" />
          <text x="430" y="192" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F766E">Diagram Lingkaran</text>
          {/* Die */}
          <rect x="522" y="74" width="66" height="66" rx="14" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="3" />
          <circle cx="540" cy="92" r="5.5" fill="#6D28D9" />
          <circle cx="570" cy="92" r="5.5" fill="#6D28D9" />
          <circle cx="555" cy="107" r="5.5" fill="#6D28D9" />
          <circle cx="540" cy="122" r="5.5" fill="#6D28D9" />
          <circle cx="570" cy="122" r="5.5" fill="#6D28D9" />
          <text x="555" y="192" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6D28D9">Peluang</text>
        </g>
      );

    case 'mtk-algebra':
      return (
        <g>
          <rect width="640" height="230" fill="#EEF2FF" />
          {/* Pattern Row */}
          <rect x="34" y="30" width="572" height="72" rx="14" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
          <polygon points="74,84 96,46 118,84" fill="#EF4444" />
          <circle cx="166" cy="66" r="20" fill="#3B82F6" />
          <rect x="216" y="46" width="38" height="38" rx="6" fill="#22C55E" />
          <polygon points="284,84 306,46 328,84" fill="#EF4444" />
          <circle cx="376" cy="66" r="20" fill="#3B82F6" />
          <rect x="426" y="46" width="38" height="38" rx="6" fill="#22C55E" />
          <rect x="502" y="44" width="64" height="42" rx="10" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2.5" strokeDasharray="4 3" />
          <text x="534" y="72" textAnchor="middle" fontSize="22" fontWeight="900" fill="#B45309">?</text>
          {/* Balance Scale */}
          <polygon points="295,198 345,198 320,162" fill="#4338CA" />
          <line x1="170" y1="158" x2="470" y2="158" stroke="#1E3A8A" strokeWidth="6" strokeLinecap="round" />
          <rect x="135" y="120" width="96" height="34" rx="8" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.5" />
          <text x="183" y="142" textAnchor="middle" fontSize="14" fontWeight="900" fill="#14532D">4 + [ ? ]</text>
          <rect x="408" y="120" width="96" height="34" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.5" />
          <text x="456" y="142" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1E3A8A">= 12</text>
        </g>
      );

    case 'mtk-number':
      return (
        <g>
          <rect width="640" height="230" fill="#EFF6FF" />
          {/* Fraction Circle 1/2 */}
          <circle cx="115" cy="92" r="46" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="3" />
          <path d="M115 92 L115 46 A46 46 0 0 1 115 138 Z" fill="#3B82F6" />
          <text x="115" y="158" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E3A8A">Pecahan 1/2</text>
          {/* Fraction Circle 3/4 */}
          <circle cx="255" cy="92" r="46" fill="#FFFFFF" stroke="#EA580C" strokeWidth="3" />
          <path d="M255 92 L255 46 A46 46 0 1 1 209 92 Z" fill="#F97316" />
          <text x="255" y="158" textAnchor="middle" fontSize="13" fontWeight="900" fill="#9A3412">Pecahan 3/4</text>
          {/* Place Value Blocks */}
          <rect x="352" y="42" width="76" height="92" rx="10" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.5" />
          <text x="390" y="78" textAnchor="middle" fontSize="22" fontWeight="900" fill="#15803D">100</text>
          <text x="390" y="114" textAnchor="middle" fontSize="11" fontWeight="800" fill="#14532D">Ratusan</text>
          <rect x="444" y="58" width="66" height="76" rx="10" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2.5" />
          <text x="477" y="92" textAnchor="middle" fontSize="20" fontWeight="900" fill="#B45309">10</text>
          <text x="477" y="120" textAnchor="middle" fontSize="11" fontWeight="800" fill="#854D0E">Puluhan</text>
          <rect x="526" y="76" width="66" height="58" rx="10" fill="#FFEDD5" stroke="#EA580C" strokeWidth="2.5" />
          <text x="559" y="106" textAnchor="middle" fontSize="18" fontWeight="900" fill="#C2410C">1</text>
          <text x="559" y="124" textAnchor="middle" fontSize="11" fontWeight="800" fill="#9A3412">Satuan</text>
          {/* Number line */}
          <line x1="48" y1="196" x2="592" y2="196" stroke="#0F172A" strokeWidth="3" />
          {[0, 1, 2, 3, 4, 5].map((n, i) => (
            <g key={n}>
              <circle cx={76 + i * 96} cy="196" r="7" fill="#0284C7" />
              <text x={76 + i * 96} y="218" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F172A">{n}</text>
            </g>
          ))}
        </g>
      );

    case 'bindo-listen-speak':
      return (
        <g>
          <rect width="640" height="230" fill="#FFF7ED" />
          {/* Two Friendly Avatars Speaking */}
          <circle cx="136" cy="116" r="40" fill="#FDBA74" stroke="#9A3412" strokeWidth="3" />
          <circle cx="123" cy="108" r="4" fill="#0F172A" />
          <circle cx="149" cy="108" r="4" fill="#0F172A" />
          <path d="M124 126 Q136 138 148 126" stroke="#9A3412" strokeWidth="3" fill="none" />
          <rect x="94" y="162" width="84" height="44" rx="16" fill="#0284C7" />
          {/* Speech Bubble 1 */}
          <rect x="196" y="34" width="218" height="62" rx="16" fill="#FFFFFF" stroke="#0284C7" strokeWidth="3" />
          <text x="305" y="60" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">Apa, Siapa, Kapan,</text>
          <text x="305" y="78" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">Di mana, Mengapa, Bagaimana</text>
          {/* Speech Bubble 2 */}
          <rect x="242" y="122" width="206" height="56" rx="16" fill="#DCFCE7" stroke="#15803D" strokeWidth="3" />
          <text x="345" y="148" textAnchor="middle" fontSize="13" fontWeight="800" fill="#14532D">Simak Cermat &amp; Bicara Santun</text>
          <text x="345" y="166" textAnchor="middle" fontSize="11" fontWeight="700" fill="#166534">Intonasi Jelas · Percaya Diri</text>
          {/* Microphone */}
          <rect x="518" y="64" width="38" height="62" rx="19" fill="#0F766E" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M506 106 A31 31 0 0 0 568 106" fill="none" stroke="#9A3412" strokeWidth="4" />
          <line x1="537" y1="138" x2="537" y2="186" stroke="#9A3412" strokeWidth="5" />
          <rect x="507" y="184" width="60" height="12" rx="6" fill="#9A3412" />
        </g>
      );

    case 'bindo-read-write':
      return (
        <g>
          <rect width="640" height="230" fill="#FFFBEB" />
          {/* Open Book */}
          <path d="M88 52 Q210 38 310 58 L310 190 Q210 170 88 186 Z" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="3" />
          <path d="M310 58 Q410 38 532 52 L532 186 Q410 170 310 190 Z" fill="#FEFCE8" stroke="#7C2D12" strokeWidth="3" />
          {/* Highlighted Text Lines */}
          <rect x="116" y="76" width="164" height="14" rx="4" fill="#FDE047" />
          <line x1="116" y1="108" x2="278" y2="108" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <line x1="116" y1="126" x2="262" y2="126" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <line x1="116" y1="144" x2="270" y2="144" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
          <text x="198" y="170" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#9A3412">Temukan Ide Pokok!</text>
          {/* Right Page Writing Lines + Pen */}
          <line x1="336" y1="84" x2="500" y2="84" stroke="#0F766E" strokeWidth="4" strokeLinecap="round" />
          <line x1="336" y1="106" x2="486" y2="106" stroke="#94A3B8" strokeWidth="3" />
          <line x1="336" y1="128" x2="492" y2="128" stroke="#94A3B8" strokeWidth="3" />
          <rect x="342" y="148" width="150" height="26" rx="8" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
          <text x="417" y="165" textAnchor="middle" fontSize="11" fontWeight="800" fill="#115E59">Huruf Kapital &amp; EYD V</text>
          {/* Colorful Pen */}
          <polygon points="528,158 584,78 598,88 542,168" fill="#0284C7" stroke="#0F172A" strokeWidth="2" />
          <polygon points="528,158 542,168 520,178" fill="#FACC15" />
        </g>
      );

    case 'pkn-garuda':
      return (
        <g>
          <rect width="640" height="230" fill="#FEF2F2" />
          <rect x="0" y="0" width="640" height="58" fill="#991B1B" />
          <text x="320" y="36" textAnchor="middle" fontSize="16" fontWeight="900" fill="#FEF08A">5 SILA PANCASILA &amp; GOTONG ROYONG</text>
          {/* 5 Colorful Sila Medallions */}
          {[
            { x: 82, num: 'Sila 1', label: 'Ketuhanan', bg: '#FACC15', fg: '#0F172A' },
            { x: 201, num: 'Sila 2', label: 'Kemanusiaan', bg: '#DC2626', fg: '#FFFFFF' },
            { x: 320, num: 'Sila 3', label: 'Persatuan', bg: '#16A34A', fg: '#FFFFFF' },
            { x: 439, num: 'Sila 4', label: 'Musyawarah', bg: '#EA580C', fg: '#FFFFFF' },
            { x: 558, num: 'Sila 5', label: 'Keadilan', bg: '#1D4ED8', fg: '#FFFFFF' },
          ].map((s, i) => (
            <g key={s.num}>
              <circle cx={s.x} cy="128" r="36" fill={s.bg} stroke="#FFFFFF" strokeWidth="3" />
              <text x={s.x} y="126" textAnchor="middle" fontSize="17" fontWeight="900" fill={s.fg}>{i + 1}</text>
              <text x={s.x} y="143" textAnchor="middle" fontSize="10" fontWeight="800" fill={s.fg}>{s.num}</text>
              <rect x={s.x - 46} y="176" width="92" height="26" rx="8" fill="#FFFFFF" stroke={s.bg} strokeWidth="2" />
              <text x={s.x} y="193" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F172A">{s.label}</text>
            </g>
          ))}
        </g>
      );

    case 'pkn-rights':
      return (
        <g>
          <rect width="640" height="230" fill="#EFF6FF" />
          {/* Balance Scale of Rights & Duties */}
          <polygon points="154,196 204,196 179,154" fill="#1E3A8A" />
          <line x1="68" y1="88" x2="290" y2="88" stroke="#1E3A8A" strokeWidth="5" strokeLinecap="round" />
          <rect x="44" y="106" width="110" height="44" rx="10" fill="#DCFCE7" stroke="#15803D" strokeWidth="2.5" />
          <text x="99" y="133" textAnchor="middle" fontSize="13" fontWeight="900" fill="#14532D">HAK ANAK</text>
          <rect x="204" y="106" width="110" height="44" rx="10" fill="#FEF9C3" stroke="#CA8A04" strokeWidth="2.5" />
          <text x="259" y="133" textAnchor="middle" fontSize="13" fontWeight="900" fill="#854D0E">KEWAJIBAN</text>
          {/* Rules Board */}
          <rect x="352" y="34" width="248" height="162" rx="16" fill="#FFFFFF" stroke="#991B1B" strokeWidth="3" />
          <rect x="352" y="34" width="248" height="36" rx="12" fill="#991B1B" />
          <text x="476" y="57" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FEF08A">TATA TERTIB &amp; NORMA</text>
          {['1. Tertib Antre & Disiplin', '2. Menghormati Orang Tua/Guru', '3. Menjaga Kebersihan Bersama'].map((rule, idx) => (
            <g key={rule}>
              <circle cx="378" cy={96 + idx * 34} r="10" fill="#16A34A" />
              <text x="378" y={100 + idx * 34} textAnchor="middle" fontSize="12" fontWeight="900" fill="#FFFFFF">✓</text>
              <text x="396" y={100 + idx * 34} fontSize="12" fontWeight="700" fill="#1E293B">{rule}</text>
            </g>
          ))}
        </g>
      );

    case 'pkn-diversity':
      return (
        <g>
          <rect width="640" height="230" fill="url(#skyBlue)" />
          {/* Flag */}
          <rect x="48" y="36" width="128" height="38" fill="#DC2626" />
          <rect x="48" y="74" width="128" height="38" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
          <line x1="46" y1="32" x2="46" y2="206" stroke="#78350F" strokeWidth="6" />
          {/* Archipelago stylized islands */}
          <rect x="206" y="34" width="396" height="132" rx="18" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M234 90 Q264 78 292 108 Q266 118 234 90 Z" fill="#16A34A" />
          <path d="M300 116 Q344 112 370 124 Q330 134 300 116 Z" fill="#22C55E" />
          <path d="M352 72 Q390 64 410 92 Q378 106 352 72 Z" fill="#15803D" />
          <path d="M428 74 Q468 72 478 102 Q446 112 428 74 Z" fill="#22C55E" />
          <path d="M510 88 Q560 76 584 116 Q544 126 510 88 Z" fill="#16A34A" />
          <text x="404" y="152" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0C4A6E">
            Sabang – Merauke · Bhinneka Tunggal Ika
          </text>
          <rect x="206" y="178" width="396" height="34" rx="10" fill="#991B1B" />
          <text x="404" y="200" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FEF08A">
            Berbeda Suku &amp; Budaya, Tetap Satu Indonesia
          </text>
        </g>
      );

    case 'seni-music-dance':
      return (
        <g>
          <rect width="640" height="230" fill="#FAF5FF" />
          {/* Musical Staff */}
          {[56, 74, 92, 110, 128].map((y) => (
            <line key={y} x1="36" y1={y} x2="604" y2={y} stroke="#C4B5FD" strokeWidth="2" />
          ))}
          {/* Colorful Notes */}
          {[
            { cx: 112, cy: 110, col: '#EC4899' },
            { cx: 196, cy: 92, col: '#8B5CF6' },
            { cx: 280, cy: 74, col: '#0284C7' },
            { cx: 364, cy: 92, col: '#16A34A' },
            { cx: 448, cy: 56, col: '#F59E0B' },
          ].map((n) => (
            <g key={n.cx}>
              <ellipse cx={n.cx} cy={n.cy} rx="13" ry="9" transform={`rotate(-18 ${n.cx} ${n.cy})`} fill={n.col} />
              <line x1={n.cx + 11} y1={n.cy} x2={n.cx + 11} y2={n.cy - 44} stroke={n.col} strokeWidth="4" />
            </g>
          ))}
          <rect x="92" y="158" width="456" height="44" rx="14" fill="#7C3AED" />
          <text x="320" y="185" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FEF08A">
            Irama Musik Nusantara · Gerak &amp; Ekspresi Tari
          </text>
        </g>
      );

    case 'seni-visual':
      return (
        <g>
          <rect width="640" height="230" fill="#FAF5FF" />
          {/* Artist Palette */}
          <ellipse cx="164" cy="116" rx="112" ry="74" fill="#FDE68A" stroke="#B45309" strokeWidth="3" />
          <circle cx="98" cy="134" r="14" fill="#FAF5FF" stroke="#B45309" strokeWidth="2" />
          <circle cx="114" cy="82" r="16" fill="#EF4444" />
          <circle cx="164" cy="68" r="16" fill="#FACC15" />
          <circle cx="216" cy="84" r="16" fill="#2563EB" />
          <circle cx="224" cy="132" r="16" fill="#16A34A" />
          <circle cx="172" cy="154" r="16" fill="#9333EA" />
          {/* Decorative Batik / Collage Tile */}
          <rect x="336" y="34" width="256" height="162" rx="18" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="3" />
          <circle cx="464" cy="106" r="46" fill="#FBCFE8" stroke="#DB2777" strokeWidth="3" />
          <polygon points="464,64 478,94 510,106 478,118 464,148 450,118 418,106 450,94" fill="#8B5CF6" />
          <circle cx="464" cy="106" r="14" fill="#FACC15" />
          <text x="464" y="180" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#6D28D9">
            Komposisi Warna, Batik &amp; Kolase
          </text>
        </g>
      );

    case 'pjok-health':
      return (
        <g>
          <rect width="640" height="230" fill="#ECFDF5" />
          {/* Isi Piringku Plate */}
          <circle cx="166" cy="114" r="78" fill="#FFFFFF" stroke="#059669" strokeWidth="4" />
          <path d="M166 114 L166 44 A70 70 0 0 1 236 114 Z" fill="#FDE047" />
          <path d="M166 114 L236 114 A70 70 0 0 1 166 184 Z" fill="#22C55E" />
          <path d="M166 114 L166 184 A70 70 0 0 1 96 114 Z" fill="#FB923C" />
          <path d="M166 114 L96 114 A70 70 0 0 1 166 44 Z" fill="#F43F5E" />
          <circle cx="166" cy="114" r="18" fill="#FFFFFF" />
          <text x="166" y="118" textAnchor="middle" fontSize="10" fontWeight="900" fill="#065F46">GIZI</text>
          <text x="166" y="212" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#065F46">Isi Piringku Seimbang</text>
          {/* Heart + P3K Medkit */}
          <rect x="316" y="42" width="280" height="68" rx="14" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.5" />
          <path d="M336 78 L368 78 L380 56 L396 96 L410 70 L424 78 L460 78" fill="none" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
          <text x="526" y="81" textAnchor="middle" fontSize="13" fontWeight="800" fill="#991B1B">Jantung Bugar</text>
          <rect x="316" y="128" width="280" height="72" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="342" y="144" width="42" height="40" rx="8" fill="#EF4444" />
          <rect x="359" y="151" width="8" height="26" fill="#FFFFFF" />
          <rect x="350" y="160" width="26" height="8" fill="#FFFFFF" />
          <text x="490" y="169" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0369A1">PHBS, Kebersihan &amp; P3K</text>
        </g>
      );

    case 'pjok-motion':
    default:
      return (
        <g>
          <rect width="640" height="230" fill="url(#skyPlant)" />
          {/* Track & Field */}
          <rect x="0" y="138" width="640" height="92" fill="#16A34A" />
          <rect x="0" y="182" width="640" height="48" fill="#EA580C" />
          <line x1="0" y1="206" x2="640" y2="206" stroke="#FFFFFF" strokeWidth="2.5" strokeDasharray="10 8" />
          {/* Motion Arc & Ball */}
          <path d="M110 156 Q270 36 446 116" fill="none" stroke="#FACC15" strokeWidth="4" strokeDasharray="8 6" />
          <circle cx="464" cy="122" r="24" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
          <polygon points="464,108 476,118 471,132 457,132 452,118" fill="#0F172A" />
          {/* Cones */}
          <polygon points="154,174 170,136 186,174" fill="#F97316" stroke="#FFFFFF" strokeWidth="2" />
          <polygon points="274,174 290,136 306,174" fill="#FACC15" stroke="#FFFFFF" strokeWidth="2" />
          <rect x="38" y="28" width="234" height="36" rx="10" fill="#FFFFFF" stroke={secondaryHex} strokeWidth="2.5" />
          <text x="155" y="51" textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#065F46">
            Gerak Terampil · Kerja Sama &amp; Sportif
          </text>
        </g>
      );
  }
}

export const LkpdVisualIllustration: React.FC<LkpdVisualIllustrationProps> = ({ docData }) => {
  const { lkpd, subject } = docData;

  return (
    <div
      data-testid="modul-lkpd-visual"
      className="rounded-2xl border-2 overflow-hidden shadow-sm"
      style={{
        borderColor: subject.palette.secondaryHex,
        backgroundColor: subject.palette.lightTintHex,
      }}
    >
      <div
        className="px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-white"
        style={{
          background: `linear-gradient(90deg, ${subject.palette.primaryHex}, ${subject.palette.secondaryHex})`,
        }}
      >
        <span className="text-xs font-extrabold tracking-wide">{lkpd.visualTitle}</span>
        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-white/20 text-[#FEF08A]">
          Ayo Mengamati Gambar!
        </span>
      </div>

      <div className="p-3 bg-white">
        <svg
          viewBox="0 0 640 230"
          role="img"
          aria-label={`${lkpd.visualTitle} - ${docData.input.topic}`}
          className="w-full h-auto rounded-xl border border-slate-200 overflow-hidden block"
        >
          <defs>
            <linearGradient id="skyPlant" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#BAE6FD" />
              <stop offset="100%" stopColor="#EFF6FF" />
            </linearGradient>
            <linearGradient id="skyBlue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
            <marker
              id="arrowHead"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 7 3, 0 6" fill="#0F172A" />
            </marker>
          </defs>
          {renderSceneArtwork(
            lkpd.visualSceneId,
            subject.palette.primaryHex,
            subject.palette.secondaryHex
          )}
        </svg>
      </div>

      <div className="px-3.5 pb-3 space-y-2">
        <p className="text-[11px] font-semibold text-slate-700 leading-relaxed">
          {lkpd.visualCaption}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {lkpd.visualLabels.map((lbl, idx) => (
            <span
              key={lbl}
              className="px-2.5 py-1 rounded-lg text-[10.5px] font-extrabold text-white shadow-2xs"
              style={{
                backgroundColor:
                  idx === 0
                    ? subject.palette.primaryHex
                    : idx === 1
                      ? subject.palette.secondaryHex
                      : '#EA580C',
              }}
            >
              {lbl}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
