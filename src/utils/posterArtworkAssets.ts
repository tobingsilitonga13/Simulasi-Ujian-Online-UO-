import lkpdHeaderScene from '../assets/images/lkpd_header_school_scene_1797086734078.jpg';
import flashcardBannerScene from '../assets/images/flashcard_explorer_banner_scene_1797086734003.jpg';
import pancasilaSceneSheet from '../assets/images/poster_scene_pancasila_1797086734544.jpg';
import ipasSainsSceneSheet from '../assets/images/poster_scene_ipas_sains_1797086735632.jpg';
import matematikaLiterasiSceneSheet from '../assets/images/poster_scene_matematika_literasi_1797086736465.jpg';
import seniPjokSceneSheet from '../assets/images/poster_scene_seni_pjok_1797086736790.jpg';
import type { PosterCardIconKind } from './modulAjarGenerator';

export const POSTER_HEADER_ARTWORKS = {
  lkpdHeader: {
    src: lkpdHeaderScene,
    cropInset: 0,
  },
  flashcardHeader: {
    src: flashcardBannerScene,
    cropInset: 0.048,
  },
} as const;

export interface PosterArtworkCropSpec {
  src: string;
  /** Normalized crop coordinates [0..1] inside source image */
  sxNorm: number;
  syNorm: number;
  swNorm: number;
  shNorm: number;
}

// Slight 2% gutter trim around the 2x2 white divider lines so crops are borderless
const Q_TL = { sxNorm: 0.014, syNorm: 0.016, swNorm: 0.472, shNorm: 0.466 };
const Q_TR = { sxNorm: 0.514, syNorm: 0.016, swNorm: 0.472, shNorm: 0.466 };
const Q_BL = { sxNorm: 0.014, syNorm: 0.518, swNorm: 0.472, shNorm: 0.466 };
const Q_BR = { sxNorm: 0.514, syNorm: 0.518, swNorm: 0.472, shNorm: 0.466 };

const ICON_TO_CROP_MAP: Partial<Record<PosterCardIconKind, PosterArtworkCropSpec>> = {
  // Pancasila / Civic / Rules
  pray: { src: pancasilaSceneSheet, ...Q_TL },
  queue: { src: pancasilaSceneSheet, ...Q_TR },
  'help-friend': { src: pancasilaSceneSheet, ...Q_BL },
  handshake: { src: pancasilaSceneSheet, ...Q_BR },
  greet: { src: matematikaLiterasiSceneSheet, ...Q_BR },
  musyawarah: { src: matematikaLiterasiSceneSheet, ...Q_BR },
  'dialogue-bubble': { src: matematikaLiterasiSceneSheet, ...Q_BR },
  'culture-flag': { src: lkpdHeaderScene, sxNorm: 0.02, syNorm: 0.04, swNorm: 0.46, shNorm: 0.92 },

  // IPAS / Sains
  'sun-plant': { src: ipasSainsSceneSheet, ...Q_TL },
  'leaf-chlorophyll': { src: ipasSainsSceneSheet, ...Q_TL },
  'clean-earth': { src: ipasSainsSceneSheet, ...Q_TR },
  'food-web': { src: ipasSainsSceneSheet, ...Q_TR },
  'water-cycle': { src: ipasSainsSceneSheet, ...Q_BL },
  'rain-cloud': { src: ipasSainsSceneSheet, ...Q_BL },
  'solar-planet': { src: ipasSainsSceneSheet, ...Q_BR },
  recycle: { src: ipasSainsSceneSheet, ...Q_TR },
  'human-body': { src: seniPjokSceneSheet, ...Q_BL },

  // Matematika & Bahasa Indonesia / Literasi
  'cube-3d': { src: matematikaLiterasiSceneSheet, ...Q_TL },
  'number-blocks': { src: matematikaLiterasiSceneSheet, ...Q_TL },
  'ruler-measure': { src: matematikaLiterasiSceneSheet, ...Q_TL },
  angles: { src: matematikaLiterasiSceneSheet, ...Q_TL },
  'fraction-pie': { src: matematikaLiterasiSceneSheet, ...Q_TR },
  'clock-time': { src: matematikaLiterasiSceneSheet, ...Q_TR },
  'balance-scale': { src: matematikaLiterasiSceneSheet, ...Q_TR },
  'bar-chart': { src: matematikaLiterasiSceneSheet, ...Q_TR },
  'read-book': { src: matematikaLiterasiSceneSheet, ...Q_BL },
  'story-book': { src: matematikaLiterasiSceneSheet, ...Q_BL },
  'writing-pen': { src: matematikaLiterasiSceneSheet, ...Q_BL },
  'poem-scroll': { src: matematikaLiterasiSceneSheet, ...Q_BL },
  'microphone-speak': { src: matematikaLiterasiSceneSheet, ...Q_BR },

  // Seni Budaya & PJOK
  'angklung-music': { src: seniPjokSceneSheet, ...Q_TL },
  'traditional-dance': { src: seniPjokSceneSheet, ...Q_TL },
  'color-palette': { src: seniPjokSceneSheet, ...Q_TR },
  'batik-motif': { src: seniPjokSceneSheet, ...Q_TR },
  'collage-craft': { src: seniPjokSceneSheet, ...Q_TR },
  'healthy-plate': { src: seniPjokSceneSheet, ...Q_BL },
  'handwash-phbs': { src: seniPjokSceneSheet, ...Q_BL },
  'first-aid': { src: pancasilaSceneSheet, ...Q_BL },
  'running-sport': { src: seniPjokSceneSheet, ...Q_BR },
  stretching: { src: seniPjokSceneSheet, ...Q_BR },
  'team-ball': { src: seniPjokSceneSheet, ...Q_BR },
};

export function getArtworkCropForIcon(
  iconKind: PosterCardIconKind
): PosterArtworkCropSpec | null {
  return ICON_TO_CROP_MAP[iconKind] ?? null;
}

export function getAllArtworkUrlsToPreload(): string[] {
  return [
    lkpdHeaderScene,
    flashcardBannerScene,
    pancasilaSceneSheet,
    ipasSainsSceneSheet,
    matematikaLiterasiSceneSheet,
    seniPjokSceneSheet,
  ];
}
