import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  classifySwCacheStrategy,
  PWA_BRAND_NAME,
  PWA_BRAND_SHORT_NAME,
  shouldTriggerSwReload,
  validateManifestConfig,
  type PwaManifestLike,
} from './pwaUpdate';

const APP_ORIGIN = 'https://mrt-apps.example';

test('classifySwCacheStrategy uses network-first for manifest, icons, root, and navigation', () => {
  assert.equal(classifySwCacheStrategy('/', true, APP_ORIGIN, APP_ORIGIN), 'network-first');
  assert.equal(classifySwCacheStrategy('/index.html', false, APP_ORIGIN, APP_ORIGIN), 'network-first');
  assert.equal(classifySwCacheStrategy('/manifest.json', false, APP_ORIGIN, APP_ORIGIN), 'network-first');
  assert.equal(
    classifySwCacheStrategy('/icons/icon-192x192.png', false, APP_ORIGIN, APP_ORIGIN),
    'network-first'
  );
  assert.equal(
    classifySwCacheStrategy('/icons/icon-maskable-512x512.png', false, APP_ORIGIN, APP_ORIGIN),
    'network-first'
  );
  assert.equal(
    classifySwCacheStrategy('/apple-touch-icon.png', false, APP_ORIGIN, APP_ORIGIN),
    'network-first'
  );
  assert.equal(classifySwCacheStrategy('/favicon.ico', false, APP_ORIGIN, APP_ORIGIN), 'network-first');
});

test('classifySwCacheStrategy keeps hashed Vite assets cache-first and third-party APIs ignored', () => {
  assert.equal(
    classifySwCacheStrategy('/assets/index-AbCd1234.js', false, APP_ORIGIN, APP_ORIGIN),
    'cache-first'
  );
  assert.equal(
    classifySwCacheStrategy('/s/manrope/v15/font.woff2', false, 'https://fonts.gstatic.com', APP_ORIGIN),
    'cache-first'
  );
  assert.equal(
    classifySwCacheStrategy('/css2', false, 'https://fonts.googleapis.com', APP_ORIGIN),
    'stale-while-revalidate'
  );
  assert.equal(
    classifySwCacheStrategy('/api/data', false, 'https://api.example.com', APP_ORIGIN),
    'ignore'
  );
});

test('shouldTriggerSwReload reloads only when replacing an existing controller outside cooldown', () => {
  assert.equal(
    shouldTriggerSwReload({
      hadController: false,
      isRefreshing: false,
      lastReloadAtMs: 0,
      nowMs: 100_000,
    }),
    false
  );

  assert.equal(
    shouldTriggerSwReload({
      hadController: true,
      isRefreshing: false,
      lastReloadAtMs: 0,
      nowMs: 100_000,
    }),
    true
  );

  assert.equal(
    shouldTriggerSwReload({
      hadController: true,
      isRefreshing: false,
      lastReloadAtMs: 95_000,
      nowMs: 100_000,
    }),
    false
  );

  assert.equal(
    shouldTriggerSwReload({
      hadController: true,
      isRefreshing: true,
      lastReloadAtMs: 0,
      nowMs: 100_000,
    }),
    false
  );

  assert.equal(
    shouldTriggerSwReload({
      hadController: true,
      isRefreshing: false,
      lastReloadAtMs: 0,
      nowMs: 100_000,
      isDeferred: true,
    }),
    false
  );
});

test('validateManifestConfig verifies Mr. T Official Apps manifest rules', () => {
  const manifestPath = path.resolve(process.cwd(), 'public/manifest.json');
  const raw = fs.readFileSync(manifestPath, 'utf8');
  const manifest = JSON.parse(raw) as PwaManifestLike;

  assert.equal(manifest.name, PWA_BRAND_NAME);
  assert.equal(manifest.short_name, PWA_BRAND_SHORT_NAME);
  const result = validateManifestConfig(manifest);
  assert.deepEqual(result.issues, []);
  assert.equal(result.valid, true);
});
