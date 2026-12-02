import { ProdiId } from '../types/exam';

export type ReadinessLevel = 'menguasai' | 'pendalaman' | 'kesulitan';

export interface ReflectionEntry {
  id: string;
  studentName: string;
  courseLabel: string;
  readiness: ReadinessLevel;
  examScore?: number;
  reflectionText: string;
  nextAction: string;
  createdAt: string;
}

export interface DeveloperRatingEntry {
  id: string;
  studentName: string;
  prodi: ProdiId;
  rating: 1 | 2 | 3 | 4 | 5;
  feedbackText: string;
  createdAt: string;
}

export interface RatingStats {
  totalCount: number;
  averageScore: number;
}

export const REFLECTIONS_STORAGE_KEY = 'simulasi-uo-reflections-v1';
export const RATINGS_STORAGE_KEY = 'simulasi-uo-dev-ratings-v1';
export const FEEDBACK_UPDATED_EVENT = 'simulasi-uo-feedback-updated';

// Volumetric bounds synchronized verbatim with firebase-blueprint.json & firestore.rules
export const FIELD_LIMITS = {
  studentNameMin: 2,
  studentNameMax: 80,
  courseLabelMin: 1,
  courseLabelMax: 120,
  reflectionTextMin: 10,
  reflectionTextMax: 1500,
  nextActionMax: 300,
  feedbackTextMax: 1500,
} as const;

export const READINESS_LABELS: Record<ReadinessLevel, string> = {
  menguasai: 'Sudah Menguasai',
  pendalaman: 'Perlu Pendalaman',
  kesulitan: 'Masih Kesulitan',
};

export const RATING_LABELS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: 'Perlu Banyak Perbaikan',
  2: 'Cukup Membantu',
  3: 'Baik & Bermanfaat',
  4: 'Sangat Membantu',
  5: 'Luar Biasa & Sangat Rapi',
};

export function validateReflectionInput(input: {
  studentName: string;
  reflectionText: string;
}): { valid: boolean; error?: string; trimmedName: string; trimmedText: string } {
  const trimmedName = input.studentName.trim().slice(0, FIELD_LIMITS.studentNameMax);
  const trimmedText = input.reflectionText.trim().slice(0, FIELD_LIMITS.reflectionTextMax);

  if (trimmedName.length < FIELD_LIMITS.studentNameMin) {
    return {
      valid: false,
      trimmedName,
      trimmedText,
      error: 'Nama peserta minimal 2 karakter sebelum menyimpan refleksi.',
    };
  }
  if (trimmedText.length < FIELD_LIMITS.reflectionTextMin) {
    return {
      valid: false,
      trimmedName,
      trimmedText,
      error: 'Tuliskan catatan refleksi minimal 10 karakter agar bermakna.',
    };
  }
  return { valid: true, trimmedName, trimmedText };
}

export function createReflectionEntry(input: {
  studentName: string;
  courseLabel: string;
  readiness: ReadinessLevel;
  examScore?: number;
  reflectionText: string;
  nextAction?: string;
  now?: Date;
}): ReflectionEntry {
  const timestamp = (input.now ?? new Date()).toISOString();
  const safeScore =
    typeof input.examScore === 'number' && !Number.isNaN(input.examScore)
      ? Math.min(100, Math.max(0, input.examScore))
      : undefined;

  return {
    id: `ref-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    studentName: input.studentName.trim().slice(0, FIELD_LIMITS.studentNameMax),
    courseLabel: (input.courseLabel.trim() || 'Simulasi UO Umum').slice(0, FIELD_LIMITS.courseLabelMax),
    readiness: input.readiness,
    examScore: safeScore,
    reflectionText: input.reflectionText.trim().slice(0, FIELD_LIMITS.reflectionTextMax),
    nextAction: (input.nextAction ?? '').trim().slice(0, FIELD_LIMITS.nextActionMax),
    createdAt: timestamp,
  };
}

export function buildFirestoreReflectionPayload(entry: ReflectionEntry): {
  studentName: string;
  courseLabel: string;
  readiness: ReadinessLevel;
  examScore?: number;
  reflectionText: string;
  nextAction: string;
} {
  const base = {
    studentName: entry.studentName.trim().slice(0, FIELD_LIMITS.studentNameMax),
    courseLabel: (entry.courseLabel.trim() || 'Simulasi UO Umum').slice(0, FIELD_LIMITS.courseLabelMax),
    readiness: entry.readiness,
    reflectionText: entry.reflectionText.trim().slice(0, FIELD_LIMITS.reflectionTextMax),
    nextAction: entry.nextAction.trim().slice(0, FIELD_LIMITS.nextActionMax),
  };

  if (typeof entry.examScore === 'number' && !Number.isNaN(entry.examScore)) {
    return {
      ...base,
      examScore: Math.min(100, Math.max(0, entry.examScore)),
    };
  }
  return base;
}

export function validateRatingInput(input: {
  studentName: string;
  rating: number;
}): { valid: boolean; error?: string; trimmedName: string; safeRating: 1 | 2 | 3 | 4 | 5 } {
  const trimmedName = input.studentName.trim().slice(0, FIELD_LIMITS.studentNameMax);
  const rounded = Math.round(input.rating);

  if (!Number.isInteger(rounded) || rounded < 1 || rounded > 5) {
    return {
      valid: false,
      trimmedName,
      safeRating: 5,
      error: 'Pilih jumlah bintang (1 sampai 5) terlebih dahulu.',
    };
  }
  if (trimmedName.length > 0 && trimmedName.length < FIELD_LIMITS.studentNameMin) {
    return {
      valid: false,
      trimmedName,
      safeRating: rounded as 1 | 2 | 3 | 4 | 5,
      error: 'Jika diisi, nama peserta minimal 2 karakter.',
    };
  }
  return {
    valid: true,
    trimmedName: trimmedName || 'Peserta Simulasi',
    safeRating: rounded as 1 | 2 | 3 | 4 | 5,
  };
}

export function createRatingEntry(input: {
  studentName: string;
  prodi: ProdiId;
  rating: 1 | 2 | 3 | 4 | 5;
  feedbackText?: string;
  now?: Date;
}): DeveloperRatingEntry {
  return {
    id: `rat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    studentName: (input.studentName.trim() || 'Peserta Simulasi').slice(0, FIELD_LIMITS.studentNameMax),
    prodi: input.prodi,
    rating: input.rating,
    feedbackText: (input.feedbackText ?? '').trim().slice(0, FIELD_LIMITS.feedbackTextMax),
    createdAt: (input.now ?? new Date()).toISOString(),
  };
}

export function buildFirestoreRatingPayload(entry: DeveloperRatingEntry): {
  studentName: string;
  prodi: ProdiId;
  rating: 1 | 2 | 3 | 4 | 5;
  feedbackText: string;
} {
  return {
    studentName: (entry.studentName.trim() || 'Peserta Simulasi').slice(0, FIELD_LIMITS.studentNameMax),
    prodi: entry.prodi,
    rating: entry.rating,
    feedbackText: entry.feedbackText.trim().slice(0, FIELD_LIMITS.feedbackTextMax),
  };
}

export function calculateRatingStats(entries: readonly DeveloperRatingEntry[]): RatingStats {
  if (entries.length === 0) {
    return { totalCount: 0, averageScore: 0 };
  }
  const sum = entries.reduce((acc, item) => acc + item.rating, 0);
  return {
    totalCount: entries.length,
    averageScore: Number((sum / entries.length).toFixed(1)),
  };
}

function dispatchFeedbackUpdated(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(FEEDBACK_UPDATED_EVENT));
  }
}

export function loadReflections(): ReflectionEntry[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(REFLECTIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveReflectionEntry(entry: ReflectionEntry): ReflectionEntry[] {
  const next = [entry, ...loadReflections()].slice(0, 30);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(REFLECTIONS_STORAGE_KEY, JSON.stringify(next));
      dispatchFeedbackUpdated();
    }
  } catch {
    // Ignore storage failures
  }
  return next;
}

export function deleteReflectionEntry(id: string): ReflectionEntry[] {
  const next = loadReflections().filter((item) => item.id !== id);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(REFLECTIONS_STORAGE_KEY, JSON.stringify(next));
      dispatchFeedbackUpdated();
    }
  } catch {
    // Ignore storage failures
  }
  return next;
}

export function loadDeveloperRatings(): DeveloperRatingEntry[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(RATINGS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDeveloperRatingEntry(entry: DeveloperRatingEntry): DeveloperRatingEntry[] {
  const next = [entry, ...loadDeveloperRatings()].slice(0, 30);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(next));
      dispatchFeedbackUpdated();
    }
  } catch {
    // Ignore storage failures
  }
  return next;
}

export function deleteDeveloperRatingEntry(id: string): DeveloperRatingEntry[] {
  const next = loadDeveloperRatings().filter((item) => item.id !== id);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(next));
      dispatchFeedbackUpdated();
    }
  } catch {
    // Ignore storage failures
  }
  return next;
}

export function formatShortIndonesianDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return parsed.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatSpecificIndonesianDateTime(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '';
  const datePart = parsed.toLocaleDateString('id-ID', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const timePart = parsed.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  });
  return `${datePart} · ${timePart.replace(/\./g, ':')}`;
}

export function formatRelativeTimeIndonesian(isoDate: string, now: Date = new Date()): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '';
  const diffSeconds = Math.max(0, Math.floor((now.getTime() - parsed.getTime()) / 1000));
  if (diffSeconds < 60) return 'Baru saja';
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes} menit lalu`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours} jam lalu`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays} hari lalu`;
}
