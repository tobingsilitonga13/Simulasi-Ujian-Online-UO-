import React from 'react';
import { GeneratedModulAjar } from '../utils/modulAjarGenerator';
import { POSTER_HEADER_ARTWORKS } from '../utils/posterArtworkAssets';
import {
  PosterMascotBoyArmsCrossedSvg,
  PosterMascotGirlThumbsUpSvg,
  PosterMegaphoneSvg,
  PosterMiniSceneSvg,
} from './PosterMiniIllustrations';

interface LkpdPosterPreviewProps {
  docData: GeneratedModulAjar;
}

export const LkpdPosterPreview: React.FC<LkpdPosterPreviewProps> = ({ docData }) => {
  const { poster } = docData.lkpd;
  const sloganLines = poster.closingSlogan.split('\n');

  return (
    <div
      data-testid="modul-lkpd-poster"
      className="relative w-full rounded-3xl overflow-hidden border-2 border-sky-300 shadow-xl bg-gradient-to-b from-[#BAE6FD] via-[#F0F9FF] to-[#ECFDF5] select-none"
    >
      {/* TOP STORYBOOK CAMPUS SCENE + 3D WOODEN BANNER + MISSION RIBBON + SIGNPOST (NO WATERMARK) */}
      <div className="relative h-36 sm:h-52 overflow-hidden border-b-[3px] border-[#4ADE80]">
        <img
          src={POSTER_HEADER_ARTWORKS.lkpdHeader.src}
          alt="Ilustrasi sekolah dasar ceria siswa berseragam merah putih"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />

        {/* Soft sky readability veil across center-top sky for banner contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 sm:h-24 bg-gradient-to-b from-sky-200/55 via-sky-100/20 to-transparent"
        />

        {/* Center 3D Beveled Wooden Plank Title Banner */}
        <div className="relative z-10 h-full flex flex-col justify-start items-center pt-1.5 sm:pt-3 pb-2 px-3">
          <div className="w-full max-w-[225px] sm:max-w-[385px] flex flex-col items-center">
            <div className="relative w-full rounded-2xl border-[2.5px] sm:border-[3px] border-[#78350F] bg-gradient-to-b from-[#FDE68A] via-[#FBBF24] to-[#D97706] px-2.5 sm:px-5 py-1 sm:py-2 text-center shadow-[0_5px_0_rgba(120,53,15,0.48)]">
              {/* Wood bolts */}
              <span
                aria-hidden="true"
                className="absolute top-1.5 left-2 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#78350F]/65"
              />
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-2 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-[#78350F]/65"
              />
              <p
                className="text-[11px] sm:text-base font-black tracking-wide text-[#0B3B75] leading-none"
                style={{ WebkitTextStroke: '2.5px #FFFFFF', paintOrder: 'stroke fill' }}
              >
                {poster.bannerHeader}
              </p>
              <p
                className="mt-0.5 text-lg sm:text-[28px] font-black tracking-tight text-[#DC2626] leading-none uppercase truncate"
                style={{ WebkitTextStroke: '3px #FFFFFF', paintOrder: 'stroke fill' }}
              >
                {poster.heroKeyword}
              </p>
            </div>

            {/* Golden Mission Ribbon */}
            <div className="-mt-1.5 sm:-mt-2 rounded-full border-2 border-[#B45309] bg-gradient-to-r from-[#FEF08A] via-[#FACC15] to-[#FEF08A] px-2.5 sm:px-4 py-0.5 shadow-md">
              <p className="text-[9px] sm:text-xs font-black text-[#0F172A] text-center truncate max-w-[210px] sm:max-w-[360px]">
                ★ {poster.missionSubtitle} ★
              </p>
            </div>
          </div>
        </div>

        {/* Right Signpost Backdrop integrated neatly in green foliage */}
        <div
          aria-hidden="true"
          className="hidden sm:flex flex-col items-center absolute bottom-1 right-3 z-10"
        >
          <div className="rounded-lg border-2 border-[#78350F] bg-gradient-to-b from-[#F59E0B] to-[#D97706] px-2.5 py-1 text-center shadow-md">
            {poster.signpostLines.map((line) => (
              <p key={line} className="text-[9px] font-black leading-tight text-white drop-shadow-2xs">
                {line}
              </p>
            ))}
          </div>
          <div className="w-2 h-4 bg-[#78350F]" />
        </div>
      </div>

      {/* BODY CONTENT */}
      <div className="p-3 sm:p-5 space-y-4">
        {/* Dashed Student Identity Box */}
        <div className="rounded-2xl border-2 border-dashed border-[#2563EB] bg-[#FFFDF7] px-3.5 sm:px-5 py-2.5 shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-[11px] sm:text-xs font-bold text-slate-800">
            <p className="flex items-center gap-1.5">
              <span className="shrink-0">Nama Kelompok :</span>
              <span className="flex-1 border-b border-dotted border-slate-500 h-3.5" />
            </p>
            <p className="flex items-center gap-1.5">
              <span className="shrink-0">Kelas / Fase :</span>
              <span className="font-extrabold text-[#003B8E]">
                {docData.input.grade} ( ___ ) · {docData.faseLabel}
              </span>
            </p>
            <p className="flex items-center gap-1.5">
              <span className="shrink-0">Anggota :</span>
              <span className="flex-1 border-b border-dotted border-slate-500 h-3.5" />
            </p>
            <p className="flex items-center gap-1.5">
              <span className="shrink-0">Tanggal :</span>
              <span className="flex-1 border-b border-dotted border-slate-500 h-3.5" />
            </p>
          </div>
          <div className="mt-2 pt-1.5 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-semibold text-slate-600">
            <span>
              <strong>Mapel:</strong> {docData.subject.shortName} ·{' '}
              <strong>Semester:</strong> {docData.input.semester}
            </span>
            <span className="truncate max-w-full">
              <strong>Elemen:</strong> {docData.input.elemen}
            </span>
          </div>
        </div>

        {/* SECTION 1: VISUAL CONCEPT TABLE + MASCOT SPEECH BUBBLE */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full border-2 border-white bg-[#FACC15] text-[#0B3B75] font-black text-base flex items-center justify-center shadow-md shrink-0">
              1
            </span>
            <div className="flex-1 rounded-full bg-gradient-to-r from-[#1D4ED8] to-[#0EA5E9] border-2 border-white px-4 py-1.5 shadow-sm">
              <h4 className="text-xs sm:text-sm font-black text-white tracking-tight truncate">
                {poster.section1Title}
              </h4>
            </div>
          </div>

          <p className="text-[11px] sm:text-xs font-extrabold text-slate-800 pl-2">
            {poster.section1Instruction}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
            {/* Left Visual Table */}
            <div className="md:col-span-9 rounded-2xl border-[2.5px] border-[#0EA5E9] bg-white overflow-hidden shadow-sm">
              <div className="grid grid-cols-12 bg-gradient-to-r from-[#FDE68A] via-[#FEF08A] to-[#FDE68A] border-b-2 border-[#0EA5E9] text-[11px] sm:text-xs font-black text-slate-900">
                <div className="col-span-3 p-2 border-r border-[#7DD3FC] flex items-center justify-center text-center">
                  {poster.section1Headers[0]}
                </div>
                <div className="col-span-5 p-2 border-r border-[#7DD3FC] flex items-center justify-center text-center">
                  {poster.section1Headers[1]}
                </div>
                <div className="col-span-4 p-2 flex items-center justify-center text-center">
                  {poster.section1Headers[2]}
                </div>
              </div>

              {poster.section1Rows.map((row, idx) => (
                <div
                  key={row.conceptTitle + idx}
                  className={`grid grid-cols-12 border-b last:border-b-0 border-[#BAE6FD] ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'
                  }`}
                >
                  <div className="col-span-3 p-2 border-r border-[#BAE6FD] flex items-center justify-center text-center">
                    <span className="text-[11px] sm:text-xs font-black text-[#0F172A] leading-tight">
                      {row.conceptTitle}
                    </span>
                  </div>
                  <div className="col-span-5 p-1.5 border-r border-[#BAE6FD] flex flex-col items-center justify-center">
                    <div className="w-full max-w-[148px] aspect-[160/112] rounded-xl overflow-hidden border border-sky-200 shadow-xs bg-white">
                      <PosterMiniSceneSvg iconKind={row.iconKind} />
                    </div>
                    <span className="mt-1 text-[9px] font-bold text-[#0369A1]">
                      {row.iconCaption}
                    </span>
                  </div>
                  <div className="col-span-4 p-2 flex items-center">
                    <p className="text-[10.5px] sm:text-[11px] font-bold text-slate-700 leading-snug">
                      {row.shortExplanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Cloud Speech Bubble + Boy Mascot */}
            <div className="md:col-span-3 flex md:flex-col items-center justify-center gap-2">
              <div className="relative rounded-2xl border-2 border-[#38BDF8] bg-white px-3 py-2.5 shadow-md text-center">
                <p className="text-[10.5px] font-extrabold text-[#0B3B75] leading-snug">
                  {poster.speechBubbleText}
                </p>
                <div
                  aria-hidden="true"
                  className="hidden md:block absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rotate-45 bg-white border-r-2 border-b-2 border-[#38BDF8]"
                />
              </div>
              <PosterMascotBoyArmsCrossedSvg className="w-20 h-24 sm:w-24 sm:h-28 shrink-0" />
            </div>
          </div>
        </div>

        {/* SECTION 2: CASE ANALYSIS TABLE WITH DOTTED FILL-IN LINES */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-full border-2 border-white bg-[#FACC15] text-[#065F46] font-black text-base flex items-center justify-center shadow-md shrink-0">
              2
            </span>
            <div className="flex-1 rounded-full bg-gradient-to-r from-[#15803D] to-[#22C55E] border-2 border-white px-4 py-1.5 shadow-sm">
              <h4 className="text-xs sm:text-sm font-black text-white tracking-tight truncate">
                {poster.section2Title}
              </h4>
            </div>
          </div>

          <p className="text-[11px] sm:text-xs font-extrabold text-slate-800 pl-2">
            {poster.section2Instruction}
          </p>

          <div className="rounded-2xl border-2 border-dashed border-[#84CC16] bg-[#FFFDF7] p-2 sm:p-2.5 shadow-xs">
            <div className="rounded-xl border border-[#22C55E] overflow-hidden bg-white">
              <div className="grid grid-cols-12 bg-[#BBF7D0] border-b border-[#22C55E] text-[10px] sm:text-[11px] font-black text-[#064E3B]">
                <div className="col-span-1 p-2 border-r border-[#4ADE80] flex items-center justify-center">
                  {poster.section2Headers[0]}
                </div>
                <div className="col-span-5 p-2 border-r border-[#4ADE80] flex items-center justify-center text-center">
                  {poster.section2Headers[1]}
                </div>
                <div className="col-span-3 p-2 border-r border-[#4ADE80] flex items-center justify-center text-center">
                  {poster.section2Headers[2]}
                </div>
                <div className="col-span-3 p-2 flex items-center justify-center text-center">
                  {poster.section2Headers[3]}
                </div>
              </div>

              {poster.section2Rows.map((cRow, rIdx) => (
                <div
                  key={cRow.no + rIdx}
                  className={`grid grid-cols-12 border-b last:border-b-0 border-[#CBD5E1] text-[10.5px] sm:text-[11px] ${
                    rIdx % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'
                  }`}
                >
                  <div className="col-span-1 p-2 border-r border-[#CBD5E1] font-black text-[#0F172A] flex items-center justify-center">
                    {cRow.no}
                  </div>
                  <div className="col-span-5 p-2 border-r border-[#CBD5E1] font-bold text-slate-800 leading-snug flex items-center">
                    {cRow.casePrompt}
                  </div>
                  <div className="col-span-3 p-2 border-r border-[#CBD5E1] flex flex-col justify-end gap-2">
                    <span className="border-b border-dotted border-slate-500 w-full block h-2.5" />
                    <span className="border-b border-dotted border-slate-500 w-full block h-2.5" />
                  </div>
                  <div className="col-span-3 p-2 flex flex-col justify-end gap-2">
                    <span className="border-b border-dotted border-slate-500 w-full block h-2.5" />
                    <span className="border-b border-dotted border-slate-500 w-full block h-2.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM GRASSY NATURE FOOTER WITH MEGAPHONE, YELLOW RIBBON & THUMBS-UP GIRL */}
      <div className="relative bg-gradient-to-t from-[#16A34A] via-[#4ADE80] to-transparent pt-3 pb-3 px-3 sm:px-5 flex items-end justify-between gap-2">
        <div className="shrink-0">
          <PosterMegaphoneSvg className="w-11 h-11 sm:w-14 sm:h-14 drop-shadow-sm" />
        </div>

        <div className="flex-1 max-w-[440px] mx-auto rounded-2xl border-[2.5px] border-[#CA8A04] bg-gradient-to-b from-[#FEF08A] to-[#FACC15] px-3 sm:px-5 py-2 text-center shadow-lg">
          <p className="text-[11px] sm:text-xs font-black text-[#0B3B75] leading-snug">
            ★ {sloganLines[0]}
          </p>
          {sloganLines[1] && (
            <p className="text-[11px] sm:text-xs font-black text-[#0B3B75] leading-snug">
              {sloganLines[1]} ★
            </p>
          )}
        </div>

        <div className="shrink-0 -mb-2">
          <PosterMascotGirlThumbsUpSvg className="w-16 h-20 sm:w-20 sm:h-24 drop-shadow-sm" />
        </div>
      </div>
    </div>
  );
};
