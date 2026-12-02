import {
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  Unsubscribe,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import {
  buildFirestoreRatingPayload,
  buildFirestoreReflectionPayload,
  DeveloperRatingEntry,
  ReflectionEntry,
} from './feedbackStorage';

export const REFLECTIONS_COLLECTION = 'reflections';
export const RATINGS_COLLECTION = 'developer_ratings';

function toIsoStringFromFirestoreTime(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (value && typeof value === 'object' && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof value === 'string') {
    return value;
  }
  return new Date().toISOString();
}

export async function submitReflectionToCloud(entry: ReflectionEntry): Promise<void> {
  const path = `${REFLECTIONS_COLLECTION}/${entry.id}`;
  try {
    const payload = buildFirestoreReflectionPayload(entry);
    await setDoc(doc(db, REFLECTIONS_COLLECTION, entry.id), {
      ...payload,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitRatingToCloud(entry: DeveloperRatingEntry): Promise<void> {
  const path = `${RATINGS_COLLECTION}/${entry.id}`;
  try {
    const payload = buildFirestoreRatingPayload(entry);
    await setDoc(doc(db, RATINGS_COLLECTION, entry.id), {
      ...payload,
      createdAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export function subscribeToCloudReflections(
  onData: (entries: ReflectionEntry[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, REFLECTIONS_COLLECTION),
    orderBy('createdAt', 'desc'),
    limit(100)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items: ReflectionEntry[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          studentName: String(data.studentName ?? 'Peserta'),
          courseLabel: String(data.courseLabel ?? 'Simulasi UO Umum'),
          readiness:
            data.readiness === 'menguasai' ||
            data.readiness === 'pendalaman' ||
            data.readiness === 'kesulitan'
              ? data.readiness
              : 'pendalaman',
          examScore: typeof data.examScore === 'number' ? data.examScore : undefined,
          reflectionText: String(data.reflectionText ?? ''),
          nextAction: String(data.nextAction ?? ''),
          createdAt: toIsoStringFromFirestoreTime(data.createdAt),
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, REFLECTIONS_COLLECTION);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export function subscribeToCloudRatings(
  onData: (entries: DeveloperRatingEntry[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, RATINGS_COLLECTION),
    orderBy('createdAt', 'desc'),
    limit(100)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items: DeveloperRatingEntry[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const rawRating = Number(data.rating);
        const clampedRating = Math.min(5, Math.max(1, Number.isFinite(rawRating) ? Math.round(rawRating) : 5)) as
          | 1
          | 2
          | 3
          | 4
          | 5;
        return {
          id: docSnap.id,
          studentName: String(data.studentName ?? 'Peserta Simulasi'),
          prodi:
            data.prodi === 'PGSD' || data.prodi === 'PAI' || data.prodi === 'KEARSIPAN'
              ? data.prodi
              : 'PGSD',
          rating: clampedRating,
          feedbackText: String(data.feedbackText ?? ''),
          createdAt: toIsoStringFromFirestoreTime(data.createdAt),
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, RATINGS_COLLECTION);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function deleteCloudReflection(id: string): Promise<void> {
  const path = `${REFLECTIONS_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, REFLECTIONS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteCloudRating(id: string): Promise<void> {
  const path = `${RATINGS_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, RATINGS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
