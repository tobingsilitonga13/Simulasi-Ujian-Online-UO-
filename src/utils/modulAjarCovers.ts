import ipasCover from '../assets/images/modul_cover_ipas_1797006277523.jpg';
import matematikaCover from '../assets/images/modul_cover_matematika_1797006277497.jpg';
import bahasaCover from '../assets/images/modul_cover_bahasa_1797006278592.jpg';
import pancasilaCover from '../assets/images/modul_cover_pancasila_1797006279356.jpg';
import seniCover from '../assets/images/modul_cover_seni_1797006279547.jpg';
import pjokCover from '../assets/images/modul_cover_pjok_1797006278972.jpg';
import { ModulSubjectId } from './modulAjarGenerator';

export const MODUL_COVER_BACKDROPS: Record<ModulSubjectId, string> = {
  ipas: ipasCover,
  matematika: matematikaCover,
  'bahasa-indonesia': bahasaCover,
  pancasila: pancasilaCover,
  'seni-budaya': seniCover,
  pjok: pjokCover,
};
