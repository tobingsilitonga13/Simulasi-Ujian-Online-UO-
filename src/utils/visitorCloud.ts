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
import { auth, db, handleFirestoreError, isDeveloperUser, OperationType } from '../firebase';
import {
  buildFirestoreVisitorPayload,
  detectBrowserName,
  detectDeviceBrand,
  detectDeviceType,
  detectFallbackDeviceBrand,
  detectOsName,
  extractReferrerHost,
  generateVisitorLogId,
  getOrCreateVisitorKey,
  VISITOR_SESSION_LOGGED_KEY,
  VisitorEventType,
  VisitorLogEntry,
} from './visitorAnalytics';

export const VISITOR_LOGS_COLLECTION = 'visitor_logs';

interface NavigatorWithUAData extends Navigator {
  userAgentData?: {
    getHighEntropyValues?: (hints: string[]) => Promise<{ model?: string }>;
  };
}

export async function resolveClientDeviceBrand(userAgent: string): Promise<string> {
  const nav = typeof navigator !== 'undefined' ? (navigator as NavigatorWithUAData) : undefined;
  const uaData = nav?.userAgentData;
  let highEntropyModel: string | undefined;
  try {
    if (uaData && typeof uaData.getHighEntropyValues === 'function') {
      const hintResult = await Promise.race([
        uaData.getHighEntropyValues(['model']),
        new Promise<null>((resolve) => window.setTimeout(() => resolve(null), 250)),
      ]);
      if (hintResult && typeof hintResult.model === 'string') {
        highEntropyModel = hintResult.model;
      }
    }
  } catch {
    // Fallback cleanly to synchronous User-Agent detection
  }
  return detectDeviceBrand(userAgent, highEntropyModel);
}

function toIsoTime(value: unknown): string {
  if (value instanceof Timestamp) {
    return value.toDate().toISOString();
  }
  if (
    value &&
    typeof value === 'object' &&
    'toDate' in value &&
    typeof (value as { toDate: () => Date }).toDate === 'function'
  ) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof value === 'string') {
    return value;
  }
  return new Date().toISOString();
}

function readRecordedSessionKeys(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.sessionStorage.getItem(VISITOR_SESSION_LOGGED_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function saveRecordedSessionKeys(keys: Set<string>): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(
      VISITOR_SESSION_LOGGED_KEY,
      JSON.stringify(Array.from(keys).slice(-25))
    );
  } catch {
    // Abaikan kegagalan sessionStorage
  }
}

export async function recordVisitorActivity(params: {
  appSection: string;
  eventType: VisitorEventType;
  displayName?: string;
  dedupeKey?: string;
}): Promise<void> {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return;
  if (navigator.onLine === false) return;

  const dedupeKey = params.dedupeKey ?? `${params.eventType}:${params.appSection}`;
  const recorded = readRecordedSessionKeys();
  if (recorded.has(dedupeKey)) {
    return;
  }
  // Tandai lebih awal agar pemanggilan ganda pada React StrictMode tidak membuat log dobel
  recorded.add(dedupeKey);
  saveRecordedSessionKeys(recorded);

  const ua = navigator.userAgent || '';
  const width = window.innerWidth || 0;
  const height = window.innerHeight || 0;
  const visitorType = isDeveloperUser(auth.currentUser) ? 'pengembang' : 'pengunjung';
  const deviceBrand = await resolveClientDeviceBrand(ua);

  const payload = buildFirestoreVisitorPayload({
    visitorKey: getOrCreateVisitorKey(),
    displayName: params.displayName ?? '',
    appSection: params.appSection,
    eventType: params.eventType,
    deviceType: detectDeviceType(ua, width),
    deviceBrand,
    browserName: detectBrowserName(ua),
    osName: detectOsName(ua),
    screenSize: `${width}x${height}`,
    referrerHost: extractReferrerHost(document.referrer || '', window.location.hostname),
    visitorType,
  });

  const logId = generateVisitorLogId();
  try {
    await setDoc(doc(db, VISITOR_LOGS_COLLECTION, logId), {
      ...payload,
      visitedAt: serverTimestamp(),
    });
  } catch {
    // Lepas dedupe key bila gagal sementara (tetap non-blocking bagi pengunjung)
    const next = readRecordedSessionKeys();
    next.delete(dedupeKey);
    saveRecordedSessionKeys(next);
  }
}

export function subscribeToVisitorLogs(
  onData: (entries: VisitorLogEntry[]) => void,
  onError: (err: Error) => void
): Unsubscribe {
  const q = query(
    collection(db, VISITOR_LOGS_COLLECTION),
    orderBy('visitedAt', 'desc'),
    limit(250)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const items: VisitorLogEntry[] = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        const deviceType =
          data.deviceType === 'Mobile' || data.deviceType === 'Tablet'
            ? data.deviceType
            : 'Desktop';
        const osName = String(data.osName ?? 'OS Lainnya');
        const rawBrand = typeof data.deviceBrand === 'string' ? data.deviceBrand.trim() : '';

        return {
          id: docSnap.id,
          visitorKey: String(data.visitorKey ?? 'V-ANON01'),
          displayName: String(data.displayName ?? ''),
          appSection: String(data.appSection ?? 'launcher'),
          eventType:
            data.eventType === 'feature' || data.eventType === 'exam' ? data.eventType : 'visit',
          deviceType,
          deviceBrand: rawBrand || detectFallbackDeviceBrand(deviceType, osName),
          browserName: String(data.browserName ?? 'Browser Lainnya'),
          osName,
          screenSize: String(data.screenSize ?? '0x0'),
          referrerHost: String(data.referrerHost ?? 'Langsung'),
          visitorType: data.visitorType === 'pengembang' ? 'pengembang' : 'pengunjung',
          visitedAt: toIsoTime(data.visitedAt),
        };
      });
      onData(items);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, VISITOR_LOGS_COLLECTION);
      } catch (wrapped) {
        onError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  );
}

export async function deleteVisitorLog(id: string): Promise<void> {
  const path = `${VISITOR_LOGS_COLLECTION}/${id}`;
  try {
    await deleteDoc(doc(db, VISITOR_LOGS_COLLECTION, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function deleteVisitorLogsBatch(ids: readonly string[]): Promise<void> {
  for (const id of ids) {
    await deleteVisitorLog(id);
  }
}
