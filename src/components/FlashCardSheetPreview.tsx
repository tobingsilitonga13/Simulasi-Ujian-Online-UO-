import React from 'react';
import { GeneratedModulAjar } from '../utils/modulAjarGenerator';
import { POSTER_HEADER_ARTWORKS } from '../utils/posterArtworkAssets';
import {
  PosterCompassSvg,
  PosterMiniSceneSvg,
  PosterTreasureMapSvg,
} from './PosterMiniIllustrations';

interface FlashCardSheetPreviewProps {
  docData: GeneratedModulAjar;
}

export const FlashCardSheetPreview: React.FC<FlashCardSheetPreviewProps> = ({ docData }) => {
  const { flashCards } = docData;

  return (
    <div
      data-testid="modul-flashcard-preview"
      className="relative w-full rounded-3xl overflow-hidden border-2 border-sky-300 shadow-xl bg-gradient-to-b from-[#E0F2FE] via-[#FFFFFF] to-[#ECFDF5] select-none"
    >
      {/* TOP HEADER: GENERATED STORYBOOK EXPLORER BANNER SCENE (NO WATERMARK) */}
      <div className="relative h-36 sm:h-52 overflow-hidden border-b-[3px] border-[#4ADE80]">
        <img
          src={POSTER_HEADER_ARTWORKS.flashcardHeader.src}
          alt="Anak SD membawa kaca pembesar dan tumpukan buku warna-warni"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-top scale-[1.08]"
        />

        {/* Subtle luminous sky backdrop behind center hanging sign so typography glows clearly */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-20 sm:h-24 bg-gradient-to-b from-sky-200/35 via-transparent to-transparent"
        />

        {/* Center Banner Typography aligned directly over the sky & hanging wood sign */}
        <div className="relative z-10 h-full flex flex-col items-center justify-start pt-2 sm:pt-3.5 pb-2 px-3">
          <div className="w-full max-w-[205px] sm:max-w-[345px] flex flex-col items-center">
            <div className="w-full rounded-2xl border-[2.5px] sm:border-[3px] border-[#78350F] bg-gradient-to-b from-[#FDE68A]/95 via-[#FBBF24]/95 to-[#D97706]/95 px-2.5 sm:px-5 py-1 sm:py-2 text-center shadow-[0_5px_0_rgba(120,53,15,0.45)]">
              <p
                className="text-xs sm:text-lg font-black tracking-tight text-[#0B3B75] leading-none"
                style={{ WebkitTextStroke: '2.5px #FFFFFF', paintOrder: 'stroke fill' }}
              >
                {flashCards.bannerHeader}
              </p>
              <p
                className="mt-0.5 text-lg sm:text-[30px] font-black tracking-wide leading-none uppercase truncate"
                style={{ WebkitTextStroke: '3px #FFFFFF', paintOrder: 'stroke fill' }}
              >
                <span className="text-[#EF4444]">
                  {flashCards.heroKeyword.slice(0, Math.ceil(flashCards.heroKeyword.length / 2))}
                </span>
                <span className="text-[#1D4ED8]">
                  {flashCards.heroKeyword.slice(Math.ceil(flashCards.heroKeyword.length / 2))}
                </span>
              </p>
            </div>

            <div className="-mt-1.5 sm:-mt-2 rounded-full border-2 border-[#B45309] bg-gradient-to-r from-[#FEF08A] via-[#FACC15] to-[#FEF08A] px-2.5 sm:px-4 py-0.5 shadow-md">
              <p className="text-[9px] sm:text-xs font-black text-[#0F172A] whitespace-nowrap">
                ★ {flashCards.subtitleRibbon} ★
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CONTEXT STRIP */}
      <div className="px-4 py-1.5 bg-white/95 border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold text-slate-600">
        <span className="truncate">
          {docData.subject.shortName} · Kelas {docData.input.grade} ({docData.faseLabel}) ·{' '}
          {docData.input.elemen}
        </span>
        <span className="text-[#0369A1] font-extrabold truncate max-w-full">
          Materi: {docData.input.topic}
        </span>
      </div>

      {/* 8 CUT-OUT FLASH CARDS (4x2 GRID ON DESKTOP, 2x4 ON MOBILE) */}
      <div className="p-3 sm:p-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 bg-gradient-to-b from-sky-50/50 via-white to-emerald-50/40">
        {flashCards.cards.map((card) => (
          <article
            key={card.id}
            data-testid={`flashcard-item-${card.id}`}
            className="rounded-2xl border-[2.5px] border-dashed p-1.5 sm:p-2 flex flex-col justify-between shadow-sm"
            style={{
              borderColor: card.borderHex,
              backgroundColor: card.cardTintHex,
            }}
          >
            {/* Top Colored Pill Header */}
            <div
              className="rounded-xl px-2 py-1.5 text-center text-white shadow-xs"
              style={{ backgroundColor: card.headerBgHex }}
            >
              <p className="text-[8px] font-extrabold uppercase tracking-wider text-[#FEF08A] leading-none">
                ★ {card.badgeLabel} ★
              </p>
              <p className="mt-0.5 text-[10.5px] sm:text-[11px] font-black leading-tight truncate">
                {card.title}
              </p>
            </div>

            {/* Center Full-Color Storybook Illustration */}
            <div className="my-1.5 rounded-xl overflow-hidden border-2 border-white shadow-xs bg-white aspect-[160/112]">
              <PosterMiniSceneSvg iconKind={card.iconKind} />
            </div>

            {/* Bottom Description */}
            <p className="px-0.5 pb-1 text-center text-[9.5px] sm:text-[10px] font-bold text-slate-800 leading-snug">
              {card.description}
            </p>
          </article>
        ))}
      </div>

      {/* BOTTOM GRASS FOOTER WITH COMPASS, RIBBON SLOGAN & TREASURE MAP */}
      <div className="relative bg-gradient-to-t from-[#16A34A] via-[#4ADE80] to-transparent pt-2.5 pb-3 px-3 sm:px-5 flex items-center justify-between gap-2">
        <PosterCompassSvg className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 drop-shadow-sm" />

        <div className="flex-1 max-w-[445px] mx-auto rounded-2xl border-2 border-[#CA8A04] bg-gradient-to-b from-[#FEF08A] to-[#FACC15] px-2.5 sm:px-4 py-1.5 text-center shadow-md">
          <p className="text-[10px] sm:text-[11px] font-black text-[#0B3B75] leading-snug">
            <span className="whitespace-nowrap">★ </span>
            <span>{flashCards.closingSlogan}</span>
            <span className="whitespace-nowrap"> ★</span>
          </p>
        </div>

        <PosterTreasureMapSvg className="w-11 h-9 sm:w-13 sm:h-11 shrink-0 drop-shadow-sm" />
      </div>
    </div>
  );
};
