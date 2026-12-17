import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clampMarqueeSpeed,
  computeArduinoCountdownParts,
  computeMarqueeDurations,
  DEFAULT_APP_NAME,
  DEFAULT_APP_ORDER,
  DEFAULT_APP_SUBTITLE,
  DEFAULT_PORTAL_STUDIO_CONFIG,
  exportStudioBackupJson,
  formatCopyrightNotice,
  getCurrentCopyrightYear,
  isFeatureDisabled,
  isSafeLogoSource,
  parseStudioBackupJson,
  reorderArrayItem,
  resolveAppBranding,
  resolveEffectiveLauncherBars,
  sanitizeCountdownTargetAt,
  sanitizeStudioConfig,
  sortCustomFeatures,
  validateCustomFeatureInput,
  type DeveloperCustomFeature,
} from './developerStudio';

test('sanitizeStudioConfig guarantees complete unique appOrder and prevents disabling privasi', () => {
  const sanitized = sanitizeStudioConfig({
    appName: '  Portal PGSD Mandiri  ',
    appSubtitle: '  Kampus UT Daerah  ',
    appLogoUrl: 'https://example.com/logo.png',
    announcementEnabled: true,
    announcementText: '  Pemeliharaan selesai, silakan coba fitur baru!  ',
    appOrder: ['karil', 'simulasi', 'karil'] as unknown as typeof DEFAULT_APP_ORDER[number][],
    disabledIds: ['app:drillbit', 'app:privasi', 'panel:sumatif', 'app:drillbit'],
  });

  assert.equal(sanitized.appName, 'Portal PGSD Mandiri');
  assert.equal(sanitized.appSubtitle, 'Kampus UT Daerah');
  assert.equal(sanitized.appLogoUrl, 'https://example.com/logo.png');
  assert.equal(sanitized.announcementEnabled, true);
  assert.equal(sanitized.announcementText, 'Pemeliharaan selesai, silakan coba fitur baru!');
  assert.deepEqual(sanitized.appOrder, ['karil', 'simulasi', 'dokumen', 'drillbit', 'modul', 'privasi']);
  assert.deepEqual(sanitized.disabledIds, ['app:drillbit', 'panel:sumatif']);
  assert.equal(isFeatureDisabled(sanitized, 'app:privasi'), false);
  assert.equal(isFeatureDisabled(sanitized, 'app:drillbit'), true);
});

test('isSafeLogoSource and resolveAppBranding enforce safe URLs/raster data URIs and cleanly apply defaults', () => {
  assert.equal(isSafeLogoSource(''), true);
  assert.equal(isSafeLogoSource('https://cdn.example.com/logo.webp'), true);
  assert.equal(isSafeLogoSource('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJ'), true);
  assert.equal(isSafeLogoSource('data:image/svg+xml;base64,PHN2Zz4='), false);
  assert.equal(isSafeLogoSource('javascript:alert(1)'), false);

  const fallback = resolveAppBranding(
    sanitizeStudioConfig({ appLogoUrl: 'javascript:alert(1)' }),
    '/default-logo.webp'
  );
  assert.equal(fallback.appName, DEFAULT_APP_NAME);
  assert.equal(fallback.appSubtitle, DEFAULT_APP_SUBTITLE);
  assert.equal(fallback.fullTitle, `${DEFAULT_APP_NAME} · ${DEFAULT_APP_SUBTITLE}`);
  assert.equal(fallback.logoSrc, '/default-logo.webp');
  assert.equal(fallback.isCustomLogo, false);
  assert.equal(fallback.isCustomName, false);

  const custom = resolveAppBranding(
    sanitizeStudioConfig({
      appName: 'UT PGSD Studio',
      appSubtitle: 'Banyuasin III',
      appLogoUrl: 'data:image/webp;base64,UklGRh4AAABXRUJQVlA4',
    }),
    '/default-logo.webp'
  );
  assert.equal(custom.appName, 'UT PGSD Studio');
  assert.equal(custom.fullTitle, 'UT PGSD Studio · Banyuasin III');
  assert.equal(custom.logoSrc, 'data:image/webp;base64,UklGRh4AAABXRUJQVlA4');
  assert.equal(custom.isCustomLogo, true);
  assert.equal(custom.isCustomName, true);
});

test('reorderArrayItem swaps positions cleanly within bounds', () => {
  assert.deepEqual(
    reorderArrayItem(DEFAULT_APP_ORDER, 2, -1),
    ['simulasi', 'drillbit', 'dokumen', 'modul', 'karil', 'privasi']
  );
  assert.deepEqual(reorderArrayItem(DEFAULT_APP_ORDER, 0, -1), [...DEFAULT_APP_ORDER]);
  assert.deepEqual(
    reorderArrayItem(DEFAULT_APP_ORDER, DEFAULT_APP_ORDER.length - 1, 1),
    [...DEFAULT_APP_ORDER]
  );
});

test('resolveEffectiveLauncherBars respects order, disabledIds, and custom overrides', () => {
  const config = sanitizeStudioConfig({
    appOrder: ['modul', 'simulasi', 'dokumen', 'drillbit', 'karil', 'privasi'],
    disabledIds: ['app:drillbit'],
  });

  const bars = resolveEffectiveLauncherBars(config, {
    modul: {
      id: 'modul',
      shortLabel: 'RPP SD',
      title: 'Generator Modul & RPP SD',
      badgeText: 'Edisi 2026',
      subtitle: 'Buat RPP Kurikulum Merdeka otomatis.',
      updatedAt: '',
    },
  });

  assert.deepEqual(
    bars.map((b) => b.id),
    ['modul', 'simulasi', 'dokumen', 'karil', 'privasi']
  );
  assert.equal(bars[0].shortLabel, 'RPP SD');
  assert.equal(bars[0].title, 'Generator Modul & RPP SD');
  assert.equal(bars[0].badgeText, 'Edisi 2026');
});

test('validateCustomFeatureInput enforces HTTPS URLs, required lengths, and internal shortcut allowlist', () => {
  const badUrl = validateCustomFeatureInput({
    title: 'Link Berbahaya',
    shortLabel: 'Bahaya',
    description: 'Link yang tidak aman untuk diuji',
    actionType: 'external-link',
    actionValue: 'javascript:alert(1)',
  });
  assert.equal(badUrl.valid, false);
  assert.ok(badUrl.error);

  const validGuide = validateCustomFeatureInput({
    title: 'Kalender Akademik UT 2026',
    shortLabel: 'Kalender UT',
    badgeText: 'Info Penting',
    category: 'panduan',
    description: 'Jadwal registrasi, tuton, dan UAS Universitas Terbuka.',
    actionType: 'guide-panel',
    actionValue: '',
    contentBody: '1. Registrasi mata kuliah\n2. Aktivasi Tuton\n3. Pelaksanaan UO & UAS',
    accentColor: 'amber',
    enabled: true,
    sortOrder: 5,
  });
  assert.equal(validGuide.valid, true);
  assert.equal(validGuide.error, null);
  assert.equal(validGuide.sanitized.shortLabel, 'Kalender UT');

  const validLink = validateCustomFeatureInput({
    title: 'Portal MyUT Resmi',
    shortLabel: 'MyUT',
    category: 'tautan',
    description: 'Buka portal resmi Universitas Terbuka di tab baru.',
    actionType: 'external-link',
    actionValue: 'https://myut.ut.ac.id',
  });
  assert.equal(validLink.valid, true);
});

test('exportStudioBackupJson and parseStudioBackupJson round-trip studio state cleanly', () => {
  const sampleFeature: DeveloperCustomFeature = {
    id: 'feat-test-1',
    title: 'Bank Rumus Matematika',
    shortLabel: 'Rumus MTK',
    badgeText: 'PGSD',
    category: 'panduan',
    description: 'Kumpulan rumus cepat kelas I-VI SD.',
    actionType: 'guide-panel',
    actionValue: '',
    contentBody: 'Luas segitiga = 1/2 x alas x tinggi',
    accentColor: 'emerald',
    enabled: true,
    sortOrder: 1,
    createdAt: '2026-12-15T00:00:00.000Z',
    updatedAt: '2026-12-15T00:00:00.000Z',
  };

  const json = exportStudioBackupJson({
    config: {
      ...DEFAULT_PORTAL_STUDIO_CONFIG,
      appName: 'PGSD Banyuasin Apps',
      announcementEnabled: true,
      announcementText: 'Selamat datang mahasiswa UT!',
      disabledIds: ['tool:compress-word'],
    },
    customFeatures: sortCustomFeatures([sampleFeature]),
    barOverrides: {},
  });

  const parsed = parseStudioBackupJson(json);
  assert.equal(parsed.valid, true);
  assert.equal(parsed.snapshot?.config.appName, 'PGSD Banyuasin Apps');
  assert.equal(parsed.snapshot?.config.announcementEnabled, true);
  assert.equal(parsed.snapshot?.config.disabledIds[0], 'tool:compress-word');
  assert.equal(parsed.snapshot?.customFeatures.length, 1);
  assert.equal(parsed.snapshot?.customFeatures[0].id, 'feat-test-1');
});

test('computeArduinoCountdownParts computes exact DD:HH:MM:SS segments and handles expired/invalid targets', () => {
  const now = Date.parse('2026-12-15T10:00:00.000Z');
  // 2 days, 3 hours, 4 minutes, 5 seconds later
  const target = '2026-12-17T13:04:05.000Z';
  const active = computeArduinoCountdownParts(target, now);
  assert.equal(active.valid, true);
  assert.equal(active.expired, false);
  assert.equal(active.days, 2);
  assert.equal(active.hours, 3);
  assert.equal(active.minutes, 4);
  assert.equal(active.seconds, 5);
  assert.deepEqual(active.segments, { dd: '02', hh: '03', mm: '04', ss: '05' });

  const elapsed = computeArduinoCountdownParts('2026-12-15T09:59:59.000Z', now);
  assert.equal(elapsed.valid, true);
  assert.equal(elapsed.expired, true);
  assert.deepEqual(elapsed.segments, { dd: '00', hh: '00', mm: '00', ss: '00' });

  const invalid = computeArduinoCountdownParts('not-a-date', now);
  assert.equal(invalid.valid, false);
  assert.equal(sanitizeCountdownTargetAt('not-a-date'), '');
  assert.equal(sanitizeCountdownTargetAt('2026-12-17T13:04:05Z'), '2026-12-17T13:04:05.000Z');
});

test('sanitizeStudioConfig preserves announcement countdown settings cleanly', () => {
  const cfg = sanitizeStudioConfig({
    announcementEnabled: true,
    announcementText: 'UAS UT Sebentar Lagi!',
    announcementCountdownEnabled: true,
    announcementCountdownLabel: '  Batas Unggah Karil  ',
    announcementCountdownTargetAt: '2026-12-20T12:00:00Z',
  });
  assert.equal(cfg.announcementCountdownEnabled, true);
  assert.equal(cfg.announcementCountdownLabel, 'Batas Unggah Karil');
  assert.equal(cfg.announcementCountdownTargetAt, '2026-12-20T12:00:00.000Z');
});

test('clampMarqueeSpeed and computeMarqueeDurations scale animation durations accurately', () => {
  assert.equal(clampMarqueeSpeed(10), 3.0);
  assert.equal(clampMarqueeSpeed(0.1), 0.4);
  assert.equal(clampMarqueeSpeed('invalid'), 1.0);

  const fast = computeMarqueeDurations(2.0);
  assert.equal(fast.speed, 2.0);
  assert.equal(fast.heroDurationSec, 9);
  assert.equal(fast.subDurationSec, 11);
  assert.equal(fast.rainbowDurationSec, 2.25);

  const slow = computeMarqueeDurations(0.5);
  assert.equal(slow.heroDurationSec, 36);
  assert.equal(slow.subDurationSec, 44);
});

test('formatCopyrightNotice automatically adapts to calendar year changes and branding', () => {
  assert.equal(getCurrentCopyrightYear(new Date(2026, 5, 1)), 2026);
  assert.equal(getCurrentCopyrightYear(new Date(2027, 0, 1)), 2027);
  assert.equal(
    formatCopyrightNotice('', new Date(2026, 11, 17)),
    'Copyright © 2026, by: Mr. T Official Apps'
  );
  assert.equal(
    formatCopyrightNotice('Mr. T Official Apps', new Date(2027, 0, 1)),
    'Copyright © 2027, by: Mr. T Official Apps'
  );
  assert.equal(
    formatCopyrightNotice('Portal PGSD Banyuasin', new Date(2028, 3, 10)),
    'Copyright © 2028, by: Portal PGSD Banyuasin'
  );
});


