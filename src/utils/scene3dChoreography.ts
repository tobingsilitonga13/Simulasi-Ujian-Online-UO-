import type { PaletteId } from './themePalettes';

export type Scene3DChapterId = 'hero' | 'apps' | 'roles' | 'radar' | 'faq';

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface CameraKeyframe {
  at: number;
  chapterId: Scene3DChapterId;
  position: Vec3Tuple;
  target: Vec3Tuple;
  fov: number;
}

export interface InterpolatedCameraPose {
  position: Vec3Tuple;
  target: Vec3Tuple;
  fov: number;
  chapterId: Scene3DChapterId;
  chapterIndex: number;
  radarEmphasis: number;
}

export interface Scene3DPaletteTheme {
  skyHex: number;
  fogHex: number;
  fogDensity: number;
  keyLightHex: number;
  hemiSkyHex: number;
  hemiGroundHex: number;
  amberAccentHex: number;
  brandAccentHex: number;
  neonSignHex: number;
  radarRingHex: number;
}

export interface ScooterPose {
  x: number;
  y: number;
  z: number;
  yaw: number;
  wheelAngle: number;
}

export const REMOTION_CAMERA_KEYFRAMES: readonly CameraKeyframe[] = [
  {
    at: 0,
    chapterId: 'hero',
    position: { x: -13.5, y: 6.4, z: 16.5 },
    target: { x: -0.5, y: 2.3, z: -1.5 },
    fov: 42,
  },
  {
    at: 0.25,
    chapterId: 'apps',
    position: { x: 4.8, y: 4.2, z: 13.8 },
    target: { x: -2.2, y: 2.1, z: -2.0 },
    fov: 40,
  },
  {
    at: 0.52,
    chapterId: 'roles',
    position: { x: 14.5, y: 6.8, z: 11.2 },
    target: { x: 1.5, y: 2.5, z: -2.4 },
    fov: 43,
  },
  {
    at: 0.78,
    chapterId: 'radar',
    position: { x: -2.5, y: 14.8, z: 13.5 },
    target: { x: 1.8, y: 0.4, z: -1.2 },
    fov: 46,
  },
  {
    at: 1,
    chapterId: 'faq',
    position: { x: -9.5, y: 5.1, z: 17.8 },
    target: { x: 2.0, y: 2.2, z: -3.0 },
    fov: 41,
  },
];

export const WELCOME_CAMERA_POSE: InterpolatedCameraPose = {
  position: { x: -11.2, y: 5.6, z: 15.8 },
  target: { x: 0.2, y: 2.2, z: -1.6 },
  fov: 42,
  chapterId: 'hero',
  chapterIndex: 0,
  radarEmphasis: 0.2,
};

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Smoothstep easing inspired by Remotion spring/bezier curve transitions.
 */
export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpVec3(a: Vec3Tuple, b: Vec3Tuple, t: number): Vec3Tuple {
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t),
    z: lerp(a.z, b.z, t),
  };
}

export function resolveChapterFromScrollProgress(progress: number): {
  chapterId: Scene3DChapterId;
  chapterIndex: number;
} {
  const p = clamp01(progress);
  if (p < 0.17) return { chapterId: 'hero', chapterIndex: 0 };
  if (p < 0.41) return { chapterId: 'apps', chapterIndex: 1 };
  if (p < 0.65) return { chapterId: 'roles', chapterIndex: 2 };
  if (p < 0.88) return { chapterId: 'radar', chapterIndex: 3 };
  return { chapterId: 'faq', chapterIndex: 4 };
}

export function interpolateCameraPose(scrollProgress: number): InterpolatedCameraPose {
  const p = clamp01(scrollProgress);
  const frames = REMOTION_CAMERA_KEYFRAMES;

  let prev = frames[0];
  let next = frames[frames.length - 1];

  for (let i = 0; i < frames.length - 1; i++) {
    if (p >= frames[i].at && p <= frames[i + 1].at) {
      prev = frames[i];
      next = frames[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, next.at - prev.at);
  const localT = easeInOutCubic((p - prev.at) / span);
  const { chapterId, chapterIndex } = resolveChapterFromScrollProgress(p);

  // Boost radar floor rings smoothly when scroll passes around the radar chapter (at 0.78)
  const distToRadar = Math.abs(p - 0.76);
  const radarEmphasis = clamp01(1 - distToRadar / 0.28);

  return {
    position: lerpVec3(prev.position, next.position, localT),
    target: lerpVec3(prev.target, next.target, localT),
    fov: lerp(prev.fov, next.fov, localT),
    chapterId,
    chapterIndex,
    radarEmphasis,
  };
}

export function evaluateScooterPose(elapsedSec: number): ScooterPose {
  const safeTime = Number.isFinite(elapsedSec) ? elapsedSec : 0;
  // Cruises back and forth cleanly along boulevard lane z = 4.2 (between street curb z=1.6 and outer sidewalk z=6.8)
  const period = 24;
  const phase = ((safeTime % period) + period) % period;
  const norm = phase / period; // 0..1

  const halfSpan = 20;
  let x = 0;
  let z = 4.25;
  let yaw = 0;

  if (norm < 0.45) {
    // Driving right along front lane z = +4.65
    const t = norm / 0.45;
    x = lerp(-halfSpan, halfSpan, t);
    z = 4.65;
    yaw = 0;
  } else if (norm < 0.5) {
    // Smooth U-turn on right end
    const t = (norm - 0.45) / 0.05;
    const angle = lerp(-Math.PI / 2, Math.PI / 2, t);
    x = halfSpan + Math.cos(angle) * 1.15;
    z = 3.5 + Math.sin(angle) * -1.15;
    yaw = lerp(0, Math.PI, t);
  } else if (norm < 0.95) {
    // Driving left along inner lane z = +2.35
    const t = (norm - 0.5) / 0.45;
    x = lerp(halfSpan, -halfSpan, t);
    z = 2.35;
    yaw = Math.PI;
  } else {
    // Smooth U-turn on left end
    const t = (norm - 0.95) / 0.05;
    const angle = lerp(Math.PI / 2, (3 * Math.PI) / 2, t);
    x = -halfSpan + Math.cos(angle) * 1.15;
    z = 3.5 + Math.sin(angle) * -1.15;
    yaw = lerp(Math.PI, Math.PI * 2, t);
  }

  return {
    x,
    y: 0.02,
    z,
    yaw,
    wheelAngle: safeTime * 7.5,
  };
}

export function getScene3DPaletteTheme(paletteId: PaletteId): Scene3DPaletteTheme {
  switch (paletteId) {
    case 'zamrud':
      return {
        skyHex: 0x061414,
        fogHex: 0x081a19,
        fogDensity: 0.017,
        keyLightHex: 0xffe4b5,
        hemiSkyHex: 0x3b7a78,
        hemiGroundHex: 0x0f1f1c,
        amberAccentHex: 0xf59e0b,
        brandAccentHex: 0x10b981,
        neonSignHex: 0x34d399,
        radarRingHex: 0xfbbf24,
      };
    case 'lembayung':
      return {
        skyHex: 0x100b1d,
        fogHex: 0x140e24,
        fogDensity: 0.017,
        keyLightHex: 0xffd8a8,
        hemiSkyHex: 0x62508f,
        hemiGroundHex: 0x161224,
        amberAccentHex: 0xfbbf24,
        brandAccentHex: 0x8b5cf6,
        neonSignHex: 0xc084fc,
        radarRingHex: 0xfde047,
      };
    case 'terakota':
      return {
        skyHex: 0x150d0b,
        fogHex: 0x1a100d,
        fogDensity: 0.017,
        keyLightHex: 0xffcf96,
        hemiSkyHex: 0x7c4f41,
        hemiGroundHex: 0x1c1311,
        amberAccentHex: 0xf59e0b,
        brandAccentHex: 0xea580c,
        neonSignHex: 0xfdba74,
        radarRingHex: 0xfbbf24,
      };
    case 'nusantara':
    default:
      return {
        skyHex: 0x070c17,
        fogHex: 0x0a1120,
        fogDensity: 0.017,
        keyLightHex: 0xffdfb8,
        hemiSkyHex: 0x3b5882,
        hemiGroundHex: 0x101726,
        amberAccentHex: 0xf59e0b,
        brandAccentHex: 0x2563eb,
        neonSignHex: 0xfacc15,
        radarRingHex: 0xfbbf24,
      };
  }
}
