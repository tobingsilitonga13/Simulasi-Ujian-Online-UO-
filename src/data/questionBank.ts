import { CourseCode, Question } from '../types/exam';
// Semester 1
import { MKWN4109_QUESTIONS } from './questions/mkwn4109';
import { MKDI4201_QUESTIONS } from './questions/mkdi4201';
import { MKWN4101_QUESTIONS } from './questions/mkwn4101';
import { SPGK4104_QUESTIONS } from './questions/spgk4104';
import { SPGK4105_QUESTIONS } from './questions/spgk4105';
// Semester 2
import { SPGK4201_QUESTIONS } from './questions/spgk4201';
import { SPIK4006_QUESTIONS } from './questions/spik4006';
import { SPIK4004_QUESTIONS } from './questions/spik4004';
import { SPGK4306_QUESTIONS } from './questions/spgk4306';
import { SPIK4002_QUESTIONS } from './questions/spik4002';
// Semester 3
import { MKWN4110_QUESTIONS } from './questions/mkwn4110';
import { SPGK4101_QUESTIONS } from './questions/spgk4101';
import { SPGK4102_QUESTIONS } from './questions/spgk4102';
import { SPGK4409_QUESTIONS } from './questions/spgk4409';
import { SPIK4005_QUESTIONS } from './questions/spik4005';
// Semester 4
import { MKDI4202_QUESTIONS } from './questions/mkdi4202';
import { MKWN4108_QUESTIONS } from './questions/mkwn4108';
import { SPBI4407_QUESTIONS } from './questions/spbi4407';
import { SPGK4203_QUESTIONS } from './questions/spgk4203';
import { SPIK4009_QUESTIONS } from './questions/spik4009';
import { SPIK4012_QUESTIONS } from './questions/spik4012';
// Semester 5
import { FSIK4107_QUESTIONS } from './questions/fsik4107';
import { SPBO4323_QUESTIONS } from './questions/spbo4323';
import { SPGK4103_QUESTIONS } from './questions/spgk4103';
import { SPGK4401_QUESTIONS } from './questions/spgk4401';
import { SPGK4411_QUESTIONS } from './questions/spgk4411';
import { SPGK4202_QUESTIONS } from './questions/spgk4202';
// Semester 6
import { MKKI4201_QUESTIONS } from './questions/mkki4201';
import { SPDA4401_QUESTIONS } from './questions/spda4401';
import { SPGK4304_QUESTIONS } from './questions/spgk4304';
import { SPTP4406_QUESTIONS } from './questions/sptp4406';
// Semester 7
import { PDGK4204_QUESTIONS } from './questions/pdgk4204';
import { SPGK4404_QUESTIONS } from './questions/spgk4404';
import { IDIK4017_QUESTIONS } from './questions/idik4017';
import { IDIK4008_QUESTIONS } from './questions/idik4008';
// Prodi PAI Semester 1
import { FSIK4101_QUESTIONS } from './questions/fsik4101';
// Prodi Kearsipan
import { FSAR4101_QUESTIONS } from './questions/fsar4101';
import { FSAR4102_QUESTIONS } from './questions/fsar4102';
import { FSAR4103_QUESTIONS } from './questions/fsar4103';
import { MKDI4203_QUESTIONS } from './questions/mkdi4203';
import { FSAR4104_QUESTIONS } from './questions/fsar4104';
import { FSAR4105_QUESTIONS } from './questions/fsar4105';
import { FSAR4106_QUESTIONS } from './questions/fsar4106';
import { FSAR4107_QUESTIONS } from './questions/fsar4107';
import { FSAR4108_QUESTIONS } from './questions/fsar4108';
import { FSAR4201_QUESTIONS } from './questions/fsar4201';
import { FSAR4202_QUESTIONS } from './questions/fsar4202';
import { FSAR4203_QUESTIONS } from './questions/fsar4203';
import { FSAR4204_QUESTIONS } from './questions/fsar4204';
import { FSAR4205_QUESTIONS } from './questions/fsar4205';
import { FSAR4206_QUESTIONS } from './questions/fsar4206';
import { FSAR4207_QUESTIONS } from './questions/fsar4207';
import { FSAR4208_QUESTIONS } from './questions/fsar4208';
import { FSAP4103_QUESTIONS } from './questions/fsap4103';
import { FSAP4203_QUESTIONS } from './questions/fsap4203';
import { FSAP4404_QUESTIONS } from './questions/fsap4404';
import { FSAR4301_QUESTIONS } from './questions/fsar4301';
import { FSIK4202_QUESTIONS } from './questions/fsik4202';
import { FSIK4301_QUESTIONS } from './questions/fsik4301';
import { FSIP4202_QUESTIONS } from './questions/fsip4202';
import { FSIP4304_QUESTIONS } from './questions/fsip4304';
import { FSAR4304_QUESTIONS } from './questions/fsar4304';
import { FSAR4305_QUESTIONS } from './questions/fsar4305';
import { FSIK4103_QUESTIONS } from './questions/fsik4103';
import { FSIK4108_QUESTIONS } from './questions/fsik4108';
import { FSIK4109_QUESTIONS } from './questions/fsik4109';
import { FSIP4205_QUESTIONS } from './questions/fsip4205';
import { MKKI4301_QUESTIONS } from './questions/mkki4301';
import { FSAR4401_QUESTIONS } from './questions/fsar4401';
import { FSAR4402_QUESTIONS } from './questions/fsar4402';
import { FSAR4403_QUESTIONS } from './questions/fsar4403';
import { FSAR4450_QUESTIONS } from './questions/fsar4450';
import { FSAR4460_QUESTIONS } from './questions/fsar4460';
import { FSAR4405_QUESTIONS } from './questions/fsar4405';
import { FSAR4406_QUESTIONS } from './questions/fsar4406';
import { FSAR4407_QUESTIONS } from './questions/fsar4407';
import { FSIP4402_QUESTIONS } from './questions/fsip4402';
import { FSPE4203_QUESTIONS } from './questions/fspe4203';

export const QUESTION_BANK: Record<CourseCode, Question[]> = {
  // Semester 1
  MKWN4109: MKWN4109_QUESTIONS,
  MKDI4201: MKDI4201_QUESTIONS,
  MKWN4101: MKWN4101_QUESTIONS,
  SPGK4104: SPGK4104_QUESTIONS,
  SPGK4105: SPGK4105_QUESTIONS,
  // Semester 2
  SPGK4201: SPGK4201_QUESTIONS,
  SPIK4006: SPIK4006_QUESTIONS,
  SPIK4004: SPIK4004_QUESTIONS,
  SPGK4306: SPGK4306_QUESTIONS,
  SPIK4002: SPIK4002_QUESTIONS,
  // Semester 3
  MKWN4110: MKWN4110_QUESTIONS,
  SPGK4101: SPGK4101_QUESTIONS,
  SPGK4102: SPGK4102_QUESTIONS,
  SPGK4409: SPGK4409_QUESTIONS,
  SPIK4005: SPIK4005_QUESTIONS,
  // Semester 4
  MKDI4202: MKDI4202_QUESTIONS,
  MKWN4108: MKWN4108_QUESTIONS,
  SPBI4407: SPBI4407_QUESTIONS,
  SPGK4203: SPGK4203_QUESTIONS,
  SPIK4009: SPIK4009_QUESTIONS,
  SPIK4012: SPIK4012_QUESTIONS,
  // Semester 5
  FSIK4107: FSIK4107_QUESTIONS,
  SPBO4323: SPBO4323_QUESTIONS,
  SPGK4103: SPGK4103_QUESTIONS,
  SPGK4401: SPGK4401_QUESTIONS,
  SPGK4411: SPGK4411_QUESTIONS,
  SPGK4202: SPGK4202_QUESTIONS,
  // Semester 6
  MKKI4201: MKKI4201_QUESTIONS,
  SPDA4401: SPDA4401_QUESTIONS,
  SPGK4304: SPGK4304_QUESTIONS,
  SPTP4406: SPTP4406_QUESTIONS,
  SPGK4107: [], // Mata kuliah Praktik 100% nilai Tutor (tanpa ujian)
  // Semester 7
  PDGK4204: PDGK4204_QUESTIONS,
  SPGK4404: SPGK4404_QUESTIONS,
  IDIK4017: IDIK4017_QUESTIONS,
  IDIK4008: IDIK4008_QUESTIONS,
  SPGK4402: [], // Mata kuliah Praktik 100% nilai Tutor (tanpa ujian)
  SPGK4408: [], // Mata kuliah Praktik PKM 100% nilai Tutor (tanpa ujian)
  // Prodi PAI Semester 1
  FSIK4101: FSIK4101_QUESTIONS,
  SPAI4101: [], // Mata kuliah Praktik Tahsin Al-Quran 100% nilai Tutor (tanpa ujian)
  // Prodi Kearsipan
  FSAR4101: FSAR4101_QUESTIONS,
  FSAR4102: FSAR4102_QUESTIONS,
  FSAR4103: FSAR4103_QUESTIONS,
  MKDI4203: MKDI4203_QUESTIONS,
  FSAR4104: FSAR4104_QUESTIONS,
  FSAR4105: FSAR4105_QUESTIONS,
  FSAR4106: FSAR4106_QUESTIONS,
  FSAR4107: FSAR4107_QUESTIONS,
  FSAR4108: FSAR4108_QUESTIONS,
  FSAR4201: FSAR4201_QUESTIONS,
  FSAR4202: FSAR4202_QUESTIONS,
  FSAR4203: FSAR4203_QUESTIONS,
  FSAR4204: FSAR4204_QUESTIONS,
  FSAR4205: FSAR4205_QUESTIONS,
  FSAR4206: FSAR4206_QUESTIONS,
  FSAR4207: FSAR4207_QUESTIONS,
  FSAR4208: FSAR4208_QUESTIONS,
  FSAP4103: FSAP4103_QUESTIONS,
  FSAP4203: FSAP4203_QUESTIONS,
  FSAP4404: FSAP4404_QUESTIONS,
  FSAR4301: FSAR4301_QUESTIONS,
  FSIK4202: FSIK4202_QUESTIONS,
  FSIK4301: FSIK4301_QUESTIONS,
  FSIP4202: FSIP4202_QUESTIONS,
  FSIP4304: FSIP4304_QUESTIONS,
  FSAR4302: [], // Mata kuliah Praktik Metode Penelitian Kearsipan 100% nilai Tutor (tanpa ujian)
  FSAR4304: FSAR4304_QUESTIONS,
  FSAR4305: FSAR4305_QUESTIONS,
  FSIK4103: FSIK4103_QUESTIONS,
  FSIK4108: FSIK4108_QUESTIONS,
  FSIK4109: FSIK4109_QUESTIONS,
  FSIP4205: FSIP4205_QUESTIONS,
  MKKI4301: MKKI4301_QUESTIONS,
  FSAR4401: FSAR4401_QUESTIONS,
  FSAR4402: FSAR4402_QUESTIONS,
  FSAR4403: FSAR4403_QUESTIONS,
  FSAR4404: [], // Mata kuliah Praktik Kerja Kearsipan 100% nilai Tutor (tanpa ujian)
  FSAR4450: FSAR4450_QUESTIONS,
  FSAR4460: FSAR4460_QUESTIONS,
  FSAR4405: FSAR4405_QUESTIONS,
  FSAR4406: FSAR4406_QUESTIONS,
  FSAR4407: FSAR4407_QUESTIONS,
  FSIP4402: FSIP4402_QUESTIONS,
  FSPE4203: FSPE4203_QUESTIONS,
};
