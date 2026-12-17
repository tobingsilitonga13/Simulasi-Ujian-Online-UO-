import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import {
  DEFAULT_APP_ORDER,
  DEFAULT_PORTAL_STUDIO_CONFIG,
  DeveloperCustomFeature,
  DeveloperStudioSnapshot,
  isValidLauncherId,
  PortalBarOverride,
  PortalStudioConfig,
  sanitizeStudioConfig,
  sortCustomFeatures,
  STUDIO_BOUNDS,
  validateCustomFeatureInput,
} from './developerStudio';
import { PortalLauncherId } from './workspaceNavigation';

export const APP_CONFIG_COLLECTION = 'app_config';
export const PORTAL_STUDIO_DOC_ID = 'portal_studio';
export const DEVELOPER_FEATURES_COLLECTION = 'developer_features';
export const PORTAL_BAR_OVERRIDES_COLLECTION = 'portal_bar_overrides';

function toIsoTime(value: unknown): string {
  if (value instanceof Timestamp) return value.toDate().toISOString();
  if (
    value &&
    typeof value === 'object' &&
    'toDate' in value &&
    typeof (value as { toDate: () => Date }).toDate === 'function'
  ) {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof value === 'string') return value;
  return '';
}

function mapDocToCustomFeature(id: string, data: Record<string, unknown>): DeveloperCustomFeature | null {
  const checked = validateCustomFeatureInput({
    id,
    title: String(data.title ?? ''),
    shortLabel: String(data.shortLabel ?? ''),
    badgeText: String(data.badgeText ?? ''),
    category: data.category as DeveloperCustomFeature['category'],
    description: String(data.description ?? ''),
    actionType: data.actionType as DeveloperCustomFeature['actionType'],
    actionValue: String(data.actionValue ?? ''),
    contentBody: String(data.contentBody ?? ''),
    accentColor: data.accentColor as DeveloperCustomFeature['accentColor'],
    enabled: Boolean(data.enabled),
    sortOrder: typeof data.sortOrder === 'number' ? data.sortOrder : 10,
  });

  if (!checked.valid) return null;
  return {
    ...checked.sanitized,
    createdAt: toIsoTime(data.createdAt),
    updatedAt: toIsoTime(data.updatedAt),
  };
}

function mapDocToBarOverride(id: string, data: Record<string, unknown>): PortalBarOverride | null {
  if (!isValidLauncherId(id)) return null;
  return {
    id,
    shortLabel: String(data.shortLabel ?? '').trim().slice(0, STUDIO_BOUNDS.BAR_SHORT_LABEL_MAX),
    title: String(data.title ?? '').trim().slice(0, STUDIO_BOUNDS.TITLE_MAX),
    badgeText: String(data.badgeText ?? '').trim().slice(0, STUDIO_BOUNDS.BADGE_MAX),
    subtitle: String(data.subtitle ?? '').trim().slice(0, STUDIO_BOUNDS.BAR_SUBTITLE_MAX),
    updatedAt: toIsoTime(data.updatedAt),
  };
}

export async function fetchPublicStudioState(): Promise<DeveloperStudioSnapshot | null> {
  let config: PortalStudioConfig = {
    ...DEFAULT_PORTAL_STUDIO_CONFIG,
    appOrder: [...DEFAULT_APP_ORDER],
    disabledIds: [],
  };
  const customFeatures: DeveloperCustomFeature[] = [];
  const barOverrides: Partial<Record<PortalLauncherId, PortalBarOverride>> = {};

  const [configRes, featuresRes, overridesRes] = await Promise.allSettled([
    getDoc(doc(db, APP_CONFIG_COLLECTION, PORTAL_STUDIO_DOC_ID)),
    getDocs(
      query(
        collection(db, DEVELOPER_FEATURES_COLLECTION),
        where('enabled', '==', true),
        limit(STUDIO_BOUNDS.MAX_FEATURES)
      )
    ),
    getDocs(
      query(
        collection(db, PORTAL_BAR_OVERRIDES_COLLECTION),
        where('isPublic', '==', true),
        limit(10)
      )
    ),
  ]);

  if (
    configRes.status === 'rejected' &&
    featuresRes.status === 'rejected' &&
    overridesRes.status === 'rejected'
  ) {
    throw new Error('Tidak dapat menghubungi Firestore untuk konfigurasi studio.');
  }

  let hasCloudData = false;

  if (configRes.status === 'fulfilled' && configRes.value.exists()) {
    hasCloudData = true;
    const data = configRes.value.data() as Record<string, unknown>;
    config = sanitizeStudioConfig({
      appName: String(data.appName ?? ''),
      appSubtitle: String(data.appSubtitle ?? ''),
      appLogoUrl: String(data.appLogoUrl ?? ''),
      announcementEnabled: Boolean(data.announcementEnabled),
      announcementText: String(data.announcementText ?? ''),
      announcementCountdownEnabled: Boolean(data.announcementCountdownEnabled),
      announcementCountdownLabel: String(data.announcementCountdownLabel ?? ''),
      announcementCountdownTargetAt: String(data.announcementCountdownTargetAt ?? ''),
      marqueeWelcomeText: String(data.marqueeWelcomeText ?? ''),
      marqueeSubText: String(data.marqueeSubText ?? ''),
      appOrder: Array.isArray(data.appOrder) ? (data.appOrder as PortalLauncherId[]) : undefined,
      disabledIds: Array.isArray(data.disabledIds) ? (data.disabledIds as string[]) : undefined,
      updatedAt: toIsoTime(data.updatedAt),
    });
  }

  if (featuresRes.status === 'fulfilled') {
    for (const snap of featuresRes.value.docs) {
      const mapped = mapDocToCustomFeature(snap.id, snap.data() as Record<string, unknown>);
      if (mapped) {
        hasCloudData = true;
        customFeatures.push(mapped);
      }
    }
  }

  if (overridesRes.status === 'fulfilled') {
    for (const snap of overridesRes.value.docs) {
      const mapped = mapDocToBarOverride(snap.id, snap.data() as Record<string, unknown>);
      if (mapped) {
        hasCloudData = true;
        barOverrides[mapped.id] = mapped;
      }
    }
  }

  if (!hasCloudData) {
    return null;
  }

  return {
    config,
    customFeatures: sortCustomFeatures(customFeatures),
    barOverrides,
  };
}

export async function fetchAdminStudioState(): Promise<DeveloperStudioSnapshot> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Autentikasi pengembang diperlukan.');
  }

  let config: PortalStudioConfig = {
    ...DEFAULT_PORTAL_STUDIO_CONFIG,
    appOrder: [...DEFAULT_APP_ORDER],
    disabledIds: [],
  };
  const customFeatures: DeveloperCustomFeature[] = [];
  const barOverrides: Partial<Record<PortalLauncherId, PortalBarOverride>> = {};

  const configPath = `${APP_CONFIG_COLLECTION}/${PORTAL_STUDIO_DOC_ID}`;
  try {
    const configSnap = await getDoc(doc(db, APP_CONFIG_COLLECTION, PORTAL_STUDIO_DOC_ID));
    if (configSnap.exists()) {
      const data = configSnap.data() as Record<string, unknown>;
      config = sanitizeStudioConfig({
        appName: String(data.appName ?? ''),
        appSubtitle: String(data.appSubtitle ?? ''),
        appLogoUrl: String(data.appLogoUrl ?? ''),
        announcementEnabled: Boolean(data.announcementEnabled),
        announcementText: String(data.announcementText ?? ''),
        announcementCountdownEnabled: Boolean(data.announcementCountdownEnabled),
        announcementCountdownLabel: String(data.announcementCountdownLabel ?? ''),
        announcementCountdownTargetAt: String(data.announcementCountdownTargetAt ?? ''),
        marqueeWelcomeText: String(data.marqueeWelcomeText ?? ''),
        marqueeSubText: String(data.marqueeSubText ?? ''),
        appOrder: Array.isArray(data.appOrder) ? (data.appOrder as PortalLauncherId[]) : undefined,
        disabledIds: Array.isArray(data.disabledIds) ? (data.disabledIds as string[]) : undefined,
        updatedAt: toIsoTime(data.updatedAt),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, configPath);
  }

  try {
    const featuresSnap = await getDocs(
      query(collection(db, DEVELOPER_FEATURES_COLLECTION), limit(STUDIO_BOUNDS.MAX_FEATURES))
    );
    for (const snap of featuresSnap.docs) {
      const mapped = mapDocToCustomFeature(snap.id, snap.data() as Record<string, unknown>);
      if (mapped) {
        customFeatures.push(mapped);
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, DEVELOPER_FEATURES_COLLECTION);
  }

  try {
    const overridesSnap = await getDocs(
      query(collection(db, PORTAL_BAR_OVERRIDES_COLLECTION), limit(10))
    );
    for (const snap of overridesSnap.docs) {
      const mapped = mapDocToBarOverride(snap.id, snap.data() as Record<string, unknown>);
      if (mapped) {
        barOverrides[mapped.id] = mapped;
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, PORTAL_BAR_OVERRIDES_COLLECTION);
  }

  return {
    config,
    customFeatures: sortCustomFeatures(customFeatures),
    barOverrides,
  };
}

export async function savePortalStudioConfig(rawConfig: PortalStudioConfig): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Autentikasi pengembang diperlukan.');
  }
  const clean = sanitizeStudioConfig(rawConfig);
  const path = `${APP_CONFIG_COLLECTION}/${PORTAL_STUDIO_DOC_ID}`;
  try {
    await setDoc(doc(db, APP_CONFIG_COLLECTION, PORTAL_STUDIO_DOC_ID), {
      appName: clean.appName,
      appSubtitle: clean.appSubtitle,
      appLogoUrl: clean.appLogoUrl,
      announcementEnabled: clean.announcementEnabled,
      announcementText: clean.announcementText,
      announcementCountdownEnabled: clean.announcementCountdownEnabled,
      announcementCountdownLabel: clean.announcementCountdownLabel,
      announcementCountdownTargetAt: clean.announcementCountdownTargetAt,
      marqueeWelcomeText: clean.marqueeWelcomeText,
      marqueeSubText: clean.marqueeSubText,
      appOrder: clean.appOrder,
      disabledIds: clean.disabledIds,
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function saveCustomFeatureToCloud(
  rawFeature: Partial<DeveloperCustomFeature> & { id?: string },
  isExisting: boolean
): Promise<DeveloperCustomFeature> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Autentikasi pengembang diperlukan.');
  }
  const checked = validateCustomFeatureInput(rawFeature);
  if (!checked.valid) {
    throw new Error(checked.error ?? 'Data fitur tidak valid.');
  }
  const feature = checked.sanitized;
  const path = `${DEVELOPER_FEATURES_COLLECTION}/${feature.id}`;

  try {
    const ref = doc(db, DEVELOPER_FEATURES_COLLECTION, feature.id);
    if (isExisting) {
      const existingSnap = await getDoc(ref);
      if (existingSnap.exists()) {
        await setDoc(
          ref,
          {
            title: feature.title,
            shortLabel: feature.shortLabel,
            badgeText: feature.badgeText,
            category: feature.category,
            description: feature.description,
            actionType: feature.actionType,
            actionValue: feature.actionValue,
            contentBody: feature.contentBody,
            accentColor: feature.accentColor,
            enabled: feature.enabled,
            sortOrder: feature.sortOrder,
            updatedByUid: uid,
            createdAt: existingSnap.data().createdAt,
            updatedAt: serverTimestamp(),
          },
          { merge: false }
        );
      } else {
        await setDoc(ref, {
          title: feature.title,
          shortLabel: feature.shortLabel,
          badgeText: feature.badgeText,
          category: feature.category,
          description: feature.description,
          actionType: feature.actionType,
          actionValue: feature.actionValue,
          contentBody: feature.contentBody,
          accentColor: feature.accentColor,
          enabled: feature.enabled,
          sortOrder: feature.sortOrder,
          updatedByUid: uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    } else {
      await setDoc(ref, {
        title: feature.title,
        shortLabel: feature.shortLabel,
        badgeText: feature.badgeText,
        category: feature.category,
        description: feature.description,
        actionType: feature.actionType,
        actionValue: feature.actionValue,
        contentBody: feature.contentBody,
        accentColor: feature.accentColor,
        enabled: feature.enabled,
        sortOrder: feature.sortOrder,
        updatedByUid: uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, isExisting ? OperationType.UPDATE : OperationType.CREATE, path);
  }

  const nowIso = new Date().toISOString();
  return {
    ...feature,
    createdAt: rawFeature.createdAt || nowIso,
    updatedAt: nowIso,
  };
}

export async function deleteCustomFeatureFromCloud(featureId: string): Promise<void> {
  const path = `${DEVELOPER_FEATURES_COLLECTION}/${featureId}`;
  try {
    await deleteDoc(doc(db, DEVELOPER_FEATURES_COLLECTION, featureId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveBarOverrideToCloud(override: PortalBarOverride): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('Autentikasi pengembang diperlukan.');
  }
  const path = `${PORTAL_BAR_OVERRIDES_COLLECTION}/${override.id}`;
  try {
    await setDoc(doc(db, PORTAL_BAR_OVERRIDES_COLLECTION, override.id), {
      shortLabel: override.shortLabel.trim().slice(0, STUDIO_BOUNDS.BAR_SHORT_LABEL_MAX) || override.id,
      title: override.title.trim().slice(0, STUDIO_BOUNDS.TITLE_MAX) || override.id,
      badgeText: override.badgeText.trim().slice(0, STUDIO_BOUNDS.BADGE_MAX),
      subtitle: override.subtitle.trim().slice(0, STUDIO_BOUNDS.BAR_SUBTITLE_MAX),
      isPublic: true,
      updatedByUid: uid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteBarOverrideFromCloud(barId: PortalLauncherId): Promise<void> {
  const path = `${PORTAL_BAR_OVERRIDES_COLLECTION}/${barId}`;
  try {
    await deleteDoc(doc(db, PORTAL_BAR_OVERRIDES_COLLECTION, barId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
