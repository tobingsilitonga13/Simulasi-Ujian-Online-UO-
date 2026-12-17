import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFirestoreVisitorPayload,
  computeVisitorAnalyticsSummary,
  detectBrowserName,
  detectDeviceBrand,
  detectDeviceType,
  detectOsName,
  exportVisitorLogsToCsv,
  extractReferrerHost,
  filterVisitorLogs,
  formatAppSectionLabel,
  type VisitorLogEntry,
} from './visitorAnalytics';

test('detectDeviceType, detectDeviceBrand, detectBrowserName, detectOsName, and extractReferrerHost classify environments cleanly', () => {
  const androidUa =
    'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  assert.equal(detectDeviceType(androidUa, 390), 'Mobile');
  assert.equal(detectDeviceBrand(androidUa), 'Google Pixel 8');
  assert.equal(detectBrowserName(androidUa), 'Chrome');
  assert.equal(detectOsName(androidUa), 'Android');

  const samsungUa =
    'Mozilla/5.0 (Linux; Android 13; SM-A546E Build/TP1A.220624.014) AppleWebKit/537.36 Chrome/131.0.0.0 Mobile Safari/537.36';
  assert.equal(detectDeviceBrand(samsungUa), 'Samsung SM-A546E');

  const frozenAndroidUa =
    'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';
  assert.equal(detectDeviceBrand(frozenAndroidUa, 'Redmi Note 13 Pro'), 'Xiaomi Redmi Note 13 Pro');
  assert.equal(detectDeviceBrand(frozenAndroidUa, 'CPH2591'), 'OPPO (CPH2591)');
  assert.equal(detectDeviceBrand(frozenAndroidUa, 'V2307'), 'vivo (V2307)');
  assert.equal(detectDeviceBrand(frozenAndroidUa, 'RMX3890'), 'realme (RMX3890)');
  assert.equal(detectDeviceBrand(frozenAndroidUa, 'Infinix X6850'), 'Infinix X6850');
  assert.equal(detectDeviceBrand(frozenAndroidUa, 'POCO X6 Pro'), 'POCO X6 Pro');
  assert.equal(detectDeviceBrand(frozenAndroidUa, ''), 'HP Android');

  const iphoneUa =
    'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
  assert.equal(detectDeviceBrand(iphoneUa), 'Apple iPhone');

  const macUa =
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36';
  assert.equal(detectDeviceBrand(macUa), 'Apple MacBook / Mac');

  const winEdgeUa =
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0';
  assert.equal(detectDeviceType(winEdgeUa, 1440), 'Desktop');
  assert.equal(detectDeviceBrand(winEdgeUa), 'Laptop / PC Windows');
  assert.equal(detectDeviceBrand(winEdgeUa, 'ASUS VivoBook 14'), 'ASUS VivoBook 14');
  assert.equal(detectBrowserName(winEdgeUa), 'Edge');
  assert.equal(detectOsName(winEdgeUa), 'Windows');

  const ipadUa =
    'Mozilla/5.0 (iPad; CPU OS 17_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Mobile/15E148 Safari/604.1';
  assert.equal(detectDeviceType(ipadUa, 820), 'Tablet');
  assert.equal(detectDeviceBrand(ipadUa), 'Apple iPad');
  assert.equal(detectBrowserName(ipadUa), 'Safari');
  assert.equal(detectOsName(ipadUa), 'iOS');

  assert.equal(extractReferrerHost(''), 'Langsung');
  assert.equal(extractReferrerHost('https://www.google.com/search?q=ut'), 'google.com');
  assert.equal(extractReferrerHost('https://example.com/app', 'example.com'), 'Navigasi Internal');
});

test('buildFirestoreVisitorPayload enforces strict bounds and defaults including deviceBrand', () => {
  const payload = buildFirestoreVisitorPayload({
    visitorKey: 'v!@#$1234',
    displayName: '   Tarisa Fitri   ',
    appSection: 'simulasi',
    eventType: 'feature',
    deviceType: 'Mobile',
    deviceBrand: 'Samsung Galaxy A55',
    browserName: 'Chrome',
    osName: 'Android',
    screenSize: '390x844',
    referrerHost: 'google.com',
    visitorType: 'pengunjung',
  });

  assert.equal(payload.visitorKey, 'v1234');
  assert.equal(payload.displayName, 'Tarisa Fitri');
  assert.equal(payload.appSection, 'simulasi');
  assert.equal(payload.eventType, 'feature');
  assert.equal(payload.deviceType, 'Mobile');
  assert.equal(payload.deviceBrand, 'Samsung Galaxy A55');
  assert.equal(formatAppSectionLabel('ujian:MKWN4109'), 'Ujian MKWN4109');

  const fallbackPayload = buildFirestoreVisitorPayload({
    visitorKey: 'V-9999',
    displayName: '',
    appSection: 'launcher',
    eventType: 'visit',
    deviceType: 'Desktop',
    deviceBrand: '   ',
    browserName: 'Edge',
    osName: 'Windows',
    screenSize: '1440x900',
    referrerHost: 'Langsung',
    visitorType: 'pengunjung',
  });
  assert.equal(fallbackPayload.deviceBrand, 'Laptop / PC Windows');
});

test('filterVisitorLogs and computeVisitorAnalyticsSummary compute accurate metrics, brand breakdown, and CSV', () => {
  const now = Date.parse('2026-12-17T10:00:00.000Z');
  const logs: VisitorLogEntry[] = [
    {
      id: 'v1',
      visitorKey: 'V-AAA111',
      displayName: 'Tarisa Fitri',
      appSection: 'simulasi',
      eventType: 'visit',
      deviceType: 'Mobile',
      deviceBrand: 'Samsung Galaxy A55',
      browserName: 'Chrome',
      osName: 'Android',
      screenSize: '390x844',
      referrerHost: 'Langsung',
      visitorType: 'pengunjung',
      visitedAt: new Date(now - 5 * 60_000).toISOString(),
    },
    {
      id: 'v2',
      visitorKey: 'V-AAA111',
      displayName: 'Tarisa Fitri',
      appSection: 'ujian:MKWN4109',
      eventType: 'exam',
      deviceType: 'Mobile',
      deviceBrand: 'Samsung Galaxy A55',
      browserName: 'Chrome',
      osName: 'Android',
      screenSize: '390x844',
      referrerHost: 'Langsung',
      visitorType: 'pengunjung',
      visitedAt: new Date(now - 2 * 60_000).toISOString(),
    },
    {
      id: 'v3',
      visitorKey: 'V-BBB222',
      displayName: '',
      appSection: 'drillbit',
      eventType: 'feature',
      deviceType: 'Desktop',
      deviceBrand: 'ASUS VivoBook 14',
      browserName: 'Edge',
      osName: 'Windows',
      screenSize: '1440x900',
      referrerHost: 'classroom.google.com',
      visitorType: 'pengunjung',
      visitedAt: new Date(now - 36 * 3600_000).toISOString(),
    },
    {
      id: 'v4',
      visitorKey: 'V-DEV999',
      displayName: 'Mr. T',
      appSection: 'launcher',
      eventType: 'visit',
      deviceType: 'Desktop',
      deviceBrand: 'Apple MacBook / Mac',
      browserName: 'Chrome',
      osName: 'macOS',
      screenSize: '1440x900',
      referrerHost: 'Langsung',
      visitorType: 'pengembang',
      visitedAt: new Date(now - 10 * 60_000).toISOString(),
    },
  ];

  const publicOnly = filterVisitorLogs(logs, {
    hideDeveloperTraffic: true,
    timeRange: 'all',
    nowMs: now,
  });
  assert.equal(publicOnly.length, 3);

  const summary = computeVisitorAnalyticsSummary(publicOnly, now);
  assert.equal(summary.totalHits, 3);
  assert.equal(summary.uniqueVisitors, 2);
  assert.equal(summary.activeLast15Min, 1);
  assert.equal(summary.hitsLast24Hours, 2);
  assert.equal(summary.namedVisitorsCount, 1);
  assert.equal(summary.visitorVisitCounts['V-AAA111'], 2);
  assert.equal(summary.dailyTrend.length, 7);
  assert.equal(summary.deviceBreakdown[0].device, 'Mobile');
  assert.equal(summary.deviceBreakdown[0].count, 2);
  assert.equal(summary.brandBreakdown[0].brand, 'Samsung Galaxy A55');
  assert.equal(summary.brandBreakdown[0].count, 2);

  const mobileSearch = filterVisitorLogs(logs, {
    searchQuery: 'tarisa',
    deviceFilter: 'Mobile',
    nowMs: now,
  });
  assert.equal(mobileSearch.length, 2);

  const brandSearch = filterVisitorLogs(logs, {
    searchQuery: 'vivobook',
    nowMs: now,
  });
  assert.equal(brandSearch.length, 1);
  assert.equal(brandSearch[0].id, 'v3');

  const csv = exportVisitorLogsToCsv(publicOnly);
  assert.match(csv, /"Merk HP \/ Laptop"/);
  assert.match(csv, /"Samsung Galaxy A55"/);
  assert.match(csv, /"ASUS VivoBook 14"/);
  assert.match(csv, /"Tarisa Fitri"/);
  assert.match(csv, /"Ujian MKWN4109"/);
  assert.match(csv, /"classroom\.google\.com"/);
});
