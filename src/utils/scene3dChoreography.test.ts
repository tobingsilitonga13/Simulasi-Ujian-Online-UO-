import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp01,
  easeInOutCubic,
  evaluateScooterPose,
  getScene3DPaletteTheme,
  interpolateCameraPose,
  REMOTION_CAMERA_KEYFRAMES,
  resolveChapterFromScrollProgress,
} from './scene3dChoreography';

test('clamp01 and easeInOutCubic bound invalid and edge numbers safely', () => {
  assert.equal(clamp01(-2), 0);
  assert.equal(clamp01(4), 1);
  assert.equal(clamp01(Number.NaN), 0);
  assert.equal(easeInOutCubic(0), 0);
  assert.equal(easeInOutCubic(0.5), 0.5);
  assert.equal(easeInOutCubic(1), 1);
});

test('interpolateCameraPose matches start and end keyframes and increases radarEmphasis near 0.78', () => {
  const start = interpolateCameraPose(0);
  assert.equal(start.chapterId, 'hero');
  assert.equal(start.position.x, REMOTION_CAMERA_KEYFRAMES[0].position.x);
  assert.equal(start.fov, REMOTION_CAMERA_KEYFRAMES[0].fov);

  const radar = interpolateCameraPose(0.76);
  assert.equal(radar.chapterId, 'radar');
  assert.ok(radar.radarEmphasis > 0.9);
  assert.ok(radar.position.y > start.position.y, 'Radar chapter elevates camera for orbital view');

  const end = interpolateCameraPose(1);
  assert.equal(end.chapterId, 'faq');
  assert.equal(end.position.z, REMOTION_CAMERA_KEYFRAMES[REMOTION_CAMERA_KEYFRAMES.length - 1].position.z);
});

test('resolveChapterFromScrollProgress maps scroll spans into all 5 chapters', () => {
  assert.equal(resolveChapterFromScrollProgress(0.05).chapterIndex, 0);
  assert.equal(resolveChapterFromScrollProgress(0.25).chapterIndex, 1);
  assert.equal(resolveChapterFromScrollProgress(0.50).chapterIndex, 2);
  assert.equal(resolveChapterFromScrollProgress(0.75).chapterIndex, 3);
  assert.equal(resolveChapterFromScrollProgress(0.95).chapterIndex, 4);
});

test('evaluateScooterPose patrols continuously along clear street lanes without NaN', () => {
  const a = evaluateScooterPose(0);
  const b = evaluateScooterPose(5);
  const c = evaluateScooterPose(14);
  assert.ok(b.x > a.x);
  assert.ok(Math.abs(a.z - 4.65) < 0.01);
  assert.ok(Math.abs(c.z - 2.35) < 0.01);
  assert.ok(Number.isFinite(c.yaw));
});

test('getScene3DPaletteTheme yields distinct atmosphere themes for every palette', () => {
  const n = getScene3DPaletteTheme('nusantara');
  const z = getScene3DPaletteTheme('zamrud');
  const l = getScene3DPaletteTheme('lembayung');
  const t = getScene3DPaletteTheme('terakota');
  assert.notEqual(n.brandAccentHex, z.brandAccentHex);
  assert.notEqual(l.skyHex, t.skyHex);
});
