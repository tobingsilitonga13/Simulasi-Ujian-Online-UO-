import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { PaletteId } from '../utils/themePalettes';
import {
  evaluateScooterPose,
  getScene3DPaletteTheme,
  interpolateCameraPose,
  WELCOME_CAMERA_POSE,
} from '../utils/scene3dChoreography';

export type Scene3DMode = 'welcome' | 'remotion-scroll';

interface BlenderCampus3DSceneProps {
  mode: Scene3DMode;
  paletteId: PaletteId;
  scrollProgress?: number;
  paused?: boolean;
  cameraYawOffset?: number;
  className?: string;
}

const _desiredPos = new THREE.Vector3();
const _desiredTarget = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 2.2, -1.6);

function detectSoftwareWebGL(gl: WebGLRenderingContext | WebGL2RenderingContext | null): boolean {
  if (!gl) return true;
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || '');
      if (/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer)) {
        return true;
      }
    }
  } catch {
    // Ignore extension restriction
  }
  return false;
}

function createAsphaltTextures(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  if (ctx && bctx) {
    ctx.fillStyle = '#182030';
    ctx.fillRect(0, 0, size, size);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, size, size);

    // Deterministic procedural grain (seeded PRNG for crisp consistent micro-relief)
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 4200; i++) {
      const x = Math.floor(rand() * size);
      const y = Math.floor(rand() * size);
      const shade = Math.floor(18 + rand() * 32);
      const bShade = Math.floor(96 + rand() * 68);
      ctx.fillStyle = `rgb(${shade}, ${shade + 6}, ${shade + 14})`;
      ctx.fillRect(x, y, 2, 2);
      bctx.fillStyle = `rgb(${bShade}, ${bShade}, ${bShade})`;
      bctx.fillRect(x, y, 2, 2);
    }

    // Subtle damp night reflection streaks
    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.04)');
    grad.addColorStop(0.5, 'rgba(250, 204, 21, 0.03)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0.05)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(16, 4);
  map.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(16, 4);
  bumpMap.anisotropy = maxAnisotropy;

  return { map, bumpMap };
}

function createFasciaSignTexture(titleText: string, accentHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#090e1a';
    ctx.fillRect(0, 0, 512, 128);

    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, 496, 112);

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 42px Manrope, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(titleText, 256, 52);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '600 22px Manrope, system-ui, sans-serif';
    ctx.fillText('KAMPUS DIGITAL UT · BELAJAR & UJIAN', 256, 94);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildPavilionGroup(
  signTex: THREE.CanvasTexture,
  castShadow: boolean
): {
  group: THREE.Group;
  windowMat: THREE.MeshStandardMaterial;
  signBorderMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();

  const plinthMat = new THREE.MeshStandardMaterial({ color: 0x243044, roughness: 0.85, metalness: 0.1 });
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.68, metalness: 0.1 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0x85522a, roughness: 0.65, metalness: 0.05 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x162032, roughness: 0.32, metalness: 0.55 });
  const windowMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.75,
    roughness: 0.18,
    metalness: 0.1,
  });
  const signBorderMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.85,
    roughness: 0.25,
    metalness: 0.45,
  });
  const signFaceMat = new THREE.MeshStandardMaterial({
    map: signTex,
    color: 0xffffff,
    emissiveMap: signTex,
    emissive: 0xffffff,
    emissiveIntensity: 0.75,
    roughness: 0.35,
  });

  // 1. Stepped Plinth Base
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.28, 7.2), plinthMat);
  plinth.position.set(0, 0.14, 0);
  plinth.receiveShadow = true;
  plinth.castShadow = castShadow;
  group.add(plinth);

  // 2. Main Architectural Body
  const body = new THREE.Mesh(new THREE.BoxGeometry(10.8, 3.8, 6.2), wallMat);
  body.position.set(0, 2.18, -0.2);
  body.castShadow = castShadow;
  body.receiveShadow = true;
  group.add(body);

  // 3. Upper Roof Slab & Parapet
  const roof = new THREE.Mesh(new THREE.BoxGeometry(11.4, 0.42, 6.8), trimMat);
  roof.position.set(0, 4.25, -0.15);
  roof.castShadow = castShadow;
  group.add(roof);

  // 4. Cantilevered Awning Canopy over sidewalk patio
  const awning = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.2, 2.6), timberMat);
  awning.position.set(0, 2.95, 3.6);
  awning.rotation.x = 0.08;
  awning.castShadow = castShadow;
  group.add(awning);

  // 5. Four Support Columns grounded on plinth
  const colGeo = new THREE.CylinderGeometry(0.11, 0.13, 2.82, 12);
  [-4.9, -1.7, 1.7, 4.9].forEach((cx) => {
    const col = new THREE.Mesh(colGeo, trimMat);
    col.position.set(cx, 1.54, 4.6);
    col.castShadow = castShadow;
    group.add(col);
  });

  // 6. Storefront Luminous Window Bays + Vertical Mullions
  const winGeo = new THREE.BoxGeometry(2.6, 1.75, 0.14);
  [-3.2, 0.1, 3.4].forEach((wx) => {
    const win = new THREE.Mesh(winGeo, windowMat);
    win.position.set(wx, 1.5, 2.92);
    group.add(win);

    const sill = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.12, 0.26), trimMat);
    sill.position.set(wx, 0.6, 2.96);
    group.add(sill);
  });

  // 7. Rooftop Illuminated Fascia Signboard
  const signBack = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.45, 0.36), signBorderMat);
  signBack.position.set(0, 5.15, 2.75);
  signBack.castShadow = castShadow;
  group.add(signBack);

  const signFace = new THREE.Mesh(new THREE.PlaneGeometry(6.9, 1.25), signFaceMat);
  signFace.position.set(0, 5.15, 2.95);
  group.add(signFace);

  // 8. Rooftop Mechanical Unit & Study Skylight
  const acUnit = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.7, 1.4), plinthMat);
  acUnit.position.set(-3.4, 4.8, -1.4);
  group.add(acUnit);

  const skylight = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.32, 1.8), windowMat);
  skylight.position.set(2.2, 4.55, -0.8);
  group.add(skylight);

  return { group, windowMat, signBorderMat };
}

function buildTowerGroup(
  castShadow: boolean
): {
  group: THREE.Group;
  beaconMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x223047, roughness: 0.74, metalness: 0.14 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0x131d31, roughness: 0.34, metalness: 0.55 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.7,
    roughness: 0.2,
    metalness: 0.25,
  });
  const warmGlassMat = new THREE.MeshStandardMaterial({
    color: 0xfef3c7,
    emissive: 0xfbbf24,
    emissiveIntensity: 1.05,
    roughness: 0.22,
  });
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.8,
    roughness: 0.15,
  });

  // 1. Foundation Plinth
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(9.0, 0.3, 7.6), accentMat);
  plinth.position.set(0, 0.15, 0);
  plinth.receiveShadow = true;
  group.add(plinth);

  // 2. Lower Hall Block
  const lower = new THREE.Mesh(new THREE.BoxGeometry(8.2, 4.4, 6.8), baseMat);
  lower.position.set(0, 2.5, 0);
  lower.castShadow = castShadow;
  lower.receiveShadow = true;
  group.add(lower);

  // 3. Upper Academic Wing
  const upper = new THREE.Mesh(new THREE.BoxGeometry(6.6, 4.2, 5.4), baseMat);
  upper.position.set(-0.3, 6.7, -0.2);
  upper.castShadow = castShadow;
  group.add(upper);

  // 4. Entrance Lobby Portico
  const portico = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.32, 1.8), accentMat);
  portico.position.set(0, 2.6, 3.85);
  group.add(portico);

  // 5. Window Strips (Floors 1, 2, 3)
  const stripGeo = new THREE.BoxGeometry(2.1, 0.95, 0.12);
  [-2.1, 1.9].forEach((wx) => {
    const f1 = new THREE.Mesh(stripGeo, warmGlassMat);
    f1.position.set(wx, 1.55, 3.42);
    group.add(f1);

    const f2 = new THREE.Mesh(stripGeo, glassMat);
    f2.position.set(wx, 3.4, 3.42);
    group.add(f2);
  });

  [-1.8, 1.2].forEach((wx) => {
    const f3 = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.1, 0.12), warmGlassMat);
    f3.position.set(wx, 6.5, 2.52);
    group.add(f3);
  });

  // 6. Roof Crown + Academic Beacon Spire
  const crown = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.35, 5.8), accentMat);
  crown.position.set(-0.3, 8.95, -0.2);
  group.add(crown);

  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 2.2, 10), accentMat);
  mast.position.set(-0.3, 10.15, -0.2);
  group.add(mast);

  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 14), beaconMat);
  beacon.position.set(-0.3, 11.35, -0.2);
  group.add(beacon);

  return { group, beaconMat };
}

function buildBistroSetGroup(): THREE.Group {
  const group = new THREE.Group();
  const metalMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.65 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x854d0e, roughness: 0.65, metalness: 0.05 });
  const lampOrbMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.5,
    roughness: 0.15,
  });

  // Table base + stem + wood top
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.06, 12), metalMat);
  base.position.y = 0.03;
  group.add(base);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.72, 10), metalMat);
  stem.position.y = 0.39;
  group.add(stem);

  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.06, 16), woodMat);
  top.position.y = 0.78;
  group.add(top);

  const miniLamp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), lampOrbMat);
  miniLamp.position.y = 0.92;
  group.add(miniLamp);

  // Two stools
  [-0.78, 0.78].forEach((sx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.44, 8), metalMat);
    leg.position.set(sx, 0.22, 0);
    group.add(leg);

    const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 12), woodMat);
    seat.position.set(sx, 0.46, 0);
    group.add(seat);
  });

  return group;
}

function buildStreetLampGroup(
  castShadow: boolean
): {
  group: THREE.Group;
  bulbMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.36, metalness: 0.72 });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 2.2,
    roughness: 0.12,
  });

  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.26, 0.45, 12), ironMat);
  plinth.position.y = 0.225;
  plinth.castShadow = castShadow;
  group.add(plinth);

  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, 4.35, 12), ironMat);
  pole.position.y = 2.6;
  pole.castShadow = castShadow;
  group.add(pole);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 1.15), ironMat);
  arm.position.set(0, 4.78, 0.48);
  arm.rotation.x = -0.18;
  group.add(arm);

  const hood = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.2, 14), ironMat);
  hood.position.set(0, 4.86, 0.98);
  group.add(hood);

  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 12), bulbMat);
  bulb.position.set(0, 4.72, 0.98);
  group.add(bulb);

  return { group, bulbMat };
}

function buildScooterGroup(castShadow: boolean): {
  group: THREE.Group;
  frontWheel: THREE.Mesh;
  rearWheel: THREE.Mesh;
  headlightMat: THREE.MeshStandardMaterial;
} {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.22, metalness: 0.35 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.65 });
  const rubberMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.88, metalness: 0.05 });
  const seatMat = new THREE.MeshStandardMaterial({ color: 0x3f2e21, roughness: 0.72, metalness: 0.05 });
  const headlightMat = new THREE.MeshStandardMaterial({
    color: 0xfef9c3,
    emissive: 0xfde047,
    emissiveIntensity: 2.2,
    roughness: 0.1,
  });
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0xfca5a5,
    emissive: 0xef4444,
    emissiveIntensity: 1.6,
  });

  // Wheels (cylinder rotated to align axle along Z)
  const wheelGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.18, 16);
  wheelGeo.rotateX(Math.PI / 2);

  const rearWheel = new THREE.Mesh(wheelGeo, rubberMat);
  rearWheel.position.set(-0.62, 0.28, 0);
  rearWheel.castShadow = castShadow;
  group.add(rearWheel);

  const frontWheel = new THREE.Mesh(wheelGeo, rubberMat);
  frontWheel.position.set(0.64, 0.28, 0);
  frontWheel.castShadow = castShadow;
  group.add(frontWheel);

  // Chassis & Floorboard
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.24, 0.42), darkMetalMat);
  chassis.position.set(0, 0.38, 0);
  group.add(chassis);

  // Main Curved Body Cowling
  const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.44, 0.46), bodyMat);
  rearBody.position.set(-0.36, 0.64, 0);
  rearBody.castShadow = castShadow;
  group.add(rearBody);

  // Front Legshield & Steering Column
  const frontShield = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.78, 0.42), bodyMat);
  frontShield.position.set(0.46, 0.74, 0);
  frontShield.rotation.z = 0.18;
  frontShield.castShadow = castShadow;
  group.add(frontShield);

  // Handlebar
  const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.66, 10), darkMetalMat);
  handlebar.rotation.x = Math.PI / 2;
  handlebar.position.set(0.42, 1.15, 0);
  group.add(handlebar);

  // Seat
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.14, 0.36), seatMat);
  seat.position.set(-0.22, 0.9, 0);
  group.add(seat);

  // Study Courier Box on rear rack
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.36, 0.42), bodyMat);
  box.position.set(-0.68, 1.06, 0);
  box.castShadow = castShadow;
  group.add(box);

  // Headlight + Taillight
  const headlight = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), headlightMat);
  headlight.position.set(0.58, 0.92, 0);
  group.add(headlight);

  const taillight = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.2), tailMat);
  taillight.position.set(-0.78, 0.72, 0);
  group.add(taillight);

  // Ground contact shadow disc (prevent floating)
  const contactDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.95, 20),
    new THREE.MeshBasicMaterial({
      color: 0x020617,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    })
  );
  contactDisc.rotation.x = -Math.PI / 2;
  contactDisc.position.y = 0.025;
  group.add(contactDisc);

  return { group, frontWheel, rearWheel, headlightMat };
}

export const BlenderCampus3DScene: React.FC<BlenderCampus3DSceneProps> = ({
  mode,
  paletteId,
  scrollProgress = 0,
  paused = false,
  cameraYawOffset = 0,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  // Live reactive refs read by animation loop without remounting renderer
  const modeRef = useRef<Scene3DMode>(mode);
  const paletteRef = useRef<PaletteId>(paletteId);
  const scrollRef = useRef<number>(scrollProgress);
  const pausedRef = useRef<boolean>(paused);
  const yawOffsetRef = useRef<number>(cameraYawOffset);
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const requestRenderRef = useRef<(() => void) | null>(null);

  modeRef.current = mode;
  paletteRef.current = paletteId;
  scrollRef.current = scrollProgress;
  pausedRef.current = paused;
  yawOffsetRef.current = cameraYawOffset;

  useEffect(() => {
    requestRenderRef.current?.();
  }, [mode, paletteId, scrollProgress, paused, cameraYawOffset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let softTimerId = 0;

    // 1. Renderer setup with Software WebGL detection
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });

    const gl = renderer.getContext();
    const isSoftwareGl = detectSoftwareWebGL(gl);

    // On Software WebGL, recreate or configure cost strictly (never drop scene objects)
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = Math.max(container.clientWidth, window.innerWidth || 1280);
    const height = Math.max(container.clientHeight, window.innerHeight || 720);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.setAttribute('data-testid', 'blender-3d-canvas');
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    // 2. Scene, Fog & Studio Environment
    const initialTheme = getScene3DPaletteTheme(paletteRef.current);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(initialTheme.skyHex);
    scene.fog = new THREE.FogExp2(initialTheme.fogHex, initialTheme.fogDensity);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.72;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.25, 160);
    camera.position.set(-13.5, 6.4, 16.5);
    camera.lookAt(_currentLook);

    // 3. Three-point / Twilight Lighting
    const hemiLight = new THREE.HemisphereLight(
      initialTheme.hemiSkyHex,
      initialTheme.hemiGroundHex,
      1.35
    );
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(initialTheme.keyLightHex, 2.55);
    dirLight.position.set(-18, 22, 16);
    dirLight.castShadow = !isSoftwareGl;
    dirLight.shadow.mapSize.set(1024, 1024);
    dirLight.shadow.camera.near = 2;
    dirLight.shadow.camera.far = 75;
    dirLight.shadow.camera.left = -28;
    dirLight.shadow.camera.right = 28;
    dirLight.shadow.camera.top = 22;
    dirLight.shadow.camera.bottom = -22;
    dirLight.shadow.bias = -0.0005;
    scene.add(dirLight);

    // 4. Procedural Textures & Ground Plane
    const maxAnisotropy = isSoftwareGl ? 1 : Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const asphalt = createAsphaltTextures(maxAnisotropy);
    const signTex = createFasciaSignTexture('MR. T OFFICIAL', '#FACC15');

    // Outer continuous campus terrain (prevents floating diorama rectangle)
    const outerGround = new THREE.Mesh(
      new THREE.PlaneGeometry(180, 180),
      new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.94, metalness: 0.02 })
    );
    outerGround.rotation.x = -Math.PI / 2;
    outerGround.position.y = 0;
    outerGround.receiveShadow = true;
    scene.add(outerGround);

    // Main Boulevard Road Strip (Y = 0.02 offset)
    const roadMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(90, 6.2),
      new THREE.MeshStandardMaterial({
        map: asphalt.map,
        bumpMap: asphalt.bumpMap,
        bumpScale: 0.025,
        color: 0xffffff,
        roughness: 0.42,
        metalness: 0.14,
      })
    );
    roadMesh.rotation.x = -Math.PI / 2;
    roadMesh.position.set(0, 0.02, 3.5);
    roadMesh.receiveShadow = true;
    scene.add(roadMesh);

    // North & South Sidewalk Curbs (Y = 0.10)
    const sidewalkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8, metalness: 0.08 });
    const northWalk = new THREE.Mesh(new THREE.BoxGeometry(90, 0.14, 10), sidewalkMat);
    northWalk.position.set(0, 0.07, -4.6);
    northWalk.receiveShadow = true;
    scene.add(northWalk);

    const southWalk = new THREE.Mesh(new THREE.BoxGeometry(90, 0.14, 6), sidewalkMat);
    southWalk.position.set(0, 0.07, 9.6);
    southWalk.receiveShadow = true;
    scene.add(southWalk);

    // Dashed Center Road Lines + Pedestrian Crosswalk (InstancedMesh, Y = 0.045)
    const stripeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: 0x475569,
      emissiveIntensity: 0.2,
      roughness: 0.6,
    });
    const dashGeo = new THREE.PlaneGeometry(1.7, 0.14);
    dashGeo.rotateX(-Math.PI / 2);
    const dashMesh = new THREE.InstancedMesh(dashGeo, stripeMat, 22);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < 22; i++) {
      dummy.position.set(-34 + i * 3.25, 0.045, 3.5);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      dashMesh.setMatrixAt(i, dummy.matrix);
    }
    dashMesh.computeBoundingSphere();
    scene.add(dashMesh);

    const crossGeo = new THREE.PlaneGeometry(0.45, 3.4);
    crossGeo.rotateX(-Math.PI / 2);
    const crosswalk = new THREE.InstancedMesh(crossGeo, stripeMat, 7);
    for (let i = 0; i < 7; i++) {
      dummy.position.set(1.2 + i * 0.9, 0.045, 3.5);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      crosswalk.setMatrixAt(i, dummy.matrix);
    }
    crosswalk.computeBoundingSphere();
    scene.add(crosswalk);

    // 5. Hero Architectural Landmarks (Multi-Part Composite Groups)
    const { group: pavilionGroup, windowMat: pavilionWindowMat, signBorderMat } = buildPavilionGroup(
      signTex,
      !isSoftwareGl
    );
    pavilionGroup.position.set(-3.2, 0.14, -4.4);
    scene.add(pavilionGroup);

    const { group: towerGroup, beaconMat } = buildTowerGroup(!isSoftwareGl);
    towerGroup.position.set(9.2, 0.14, -4.6);
    scene.add(towerGroup);

    // Outdoor Study Bistro Tables along Pavilion Patio
    [-6.8, -3.4, 0.2].forEach((bx) => {
      const bistro = buildBistroSetGroup();
      bistro.position.set(bx, 0.14, -0.3);
      scene.add(bistro);
    });

    // 6. Streetlamps + Bounded Warm PointLight Pools (total PointLights <= 4)
    const lampBulbMats: THREE.MeshStandardMaterial[] = [];
    const streetLampLights: THREE.PointLight[] = [];
    const lampPositions: Array<[number, number, number]> = [
      [-13.5, 0.14, 0.3],
      [-4.2, 0.14, 0.3],
      [5.5, 0.14, 0.3],
      [14.8, 0.14, 0.3],
    ];
    lampPositions.forEach(([lx, ly, lz]) => {
      const { group: lamp, bulbMat } = buildStreetLampGroup(!isSoftwareGl);
      lamp.position.set(lx, ly, lz);
      lampBulbMats.push(bulbMat);
      scene.add(lamp);

      const light = new THREE.PointLight(initialTheme.amberAccentHex, 8.2, 18, 1.45);
      light.position.set(lx, 4.45, lz + 1.15);
      streetLampLights.push(light);
      scene.add(light);
    });

    // 7. Animated Study Courier Scooter
    const { group: scooterGroup, frontWheel, rearWheel } = buildScooterGroup(!isSoftwareGl);
    scene.add(scooterGroup);

    // 8. Concentric Golden Radar Coverage Rings + Floating Beacon Pin (Y = 0.055)
    const radarGroup = new THREE.Group();
    radarGroup.position.set(2.8, 0.055, 2.2);
    const radarRingMats: THREE.MeshBasicMaterial[] = [];
    const radarRadii = [2.6, 4.9, 7.4, 10.2];
    radarRadii.forEach((rad, idx) => {
      const ringGeo = new THREE.RingGeometry(rad - 0.08, rad + 0.08, 48);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: initialTheme.radarRingHex,
        transparent: true,
        opacity: 0.48 - idx * 0.08,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      radarRingMats.push(ringMat);
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      radarGroup.add(ringMesh);
    });

    const radarSweeperGeo = new THREE.CircleGeometry(10.1, 48, 0, Math.PI / 3);
    radarSweeperGeo.rotateX(-Math.PI / 2);
    const radarSweeperMat = new THREE.MeshBasicMaterial({
      color: initialTheme.radarRingHex,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const radarSweeper = new THREE.Mesh(radarSweeperGeo, radarSweeperMat);
    radarSweeper.position.y = 0.01;
    radarGroup.add(radarSweeper);
    scene.add(radarGroup);

    // 9. Stylized Layered Campus Trees (InstancedMesh) & Distant City Silhouettes
    // Keep front-center boulevard z > 7.5 clear of sightlines so hero scooter & crosswalk stay crisp
    const treeCoords: Array<[number, number, number]> = [
      [-17.2, 0.14, -1.6],
      [-11.8, 0.14, -6.2],
      [2.6, 0.14, -6.5],
      [16.2, 0.14, -2.2],
      [-20.5, 0.14, 9.6],
      [-13.8, 0.14, 11.4],
      [14.2, 0.14, 11.2],
      [20.5, 0.14, 9.4],
      [-23.5, 0.14, -4.5],
      [23.0, 0.14, -5.0],
    ];

    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.24, 1.5, 8);
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x4a3423, roughness: 0.88 });
    const trunkInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);

    const canopyGeo = new THREE.ConeGeometry(1.18, 2.5, 9);
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82 });
    const canopyInst = new THREE.InstancedMesh(canopyGeo, canopyMat, treeCoords.length);

    const upperCanopyGeo = new THREE.ConeGeometry(0.86, 1.85, 9);
    const upperCanopyInst = new THREE.InstancedMesh(upperCanopyGeo, canopyMat, treeCoords.length);

    const leafPalette = [
      new THREE.Color(0x164e3f),
      new THREE.Color(0x1e5b46),
      new THREE.Color(0x14533e),
      new THREE.Color(0x22684d),
    ];

    treeCoords.forEach(([tx, ty, tz], idx) => {
      const scale = 0.88 + ((idx * 37) % 28) / 100;
      dummy.position.set(tx, ty + 0.75 * scale, tz);
      dummy.scale.set(scale, scale, scale);
      dummy.rotation.set(0, idx * 0.7, 0);
      dummy.updateMatrix();
      trunkInst.setMatrixAt(idx, dummy.matrix);

      dummy.position.set(tx, ty + 2.35 * scale, tz);
      dummy.updateMatrix();
      canopyInst.setMatrixAt(idx, dummy.matrix);
      canopyInst.setColorAt(idx, leafPalette[idx % leafPalette.length]);

      dummy.position.set(tx, ty + 3.45 * scale, tz);
      dummy.updateMatrix();
      upperCanopyInst.setMatrixAt(idx, dummy.matrix);
      upperCanopyInst.setColorAt(idx, leafPalette[(idx + 1) % leafPalette.length]);
    });
    trunkInst.computeBoundingSphere();
    canopyInst.computeBoundingSphere();
    upperCanopyInst.computeBoundingSphere();
    if (canopyInst.instanceColor) canopyInst.instanceColor.needsUpdate = true;
    if (upperCanopyInst.instanceColor) upperCanopyInst.instanceColor.needsUpdate = true;
    scene.add(trunkInst, canopyInst, upperCanopyInst);

    // Distant City Skyline Silhouettes grounded into fog
    const skylineGeo = new THREE.BoxGeometry(4.2, 12, 4.2);
    const skylineMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9, metalness: 0.1 });
    const skylineCoords: Array<[number, number, number]> = [
      [-28, -18, 0.9],
      [-20, -22, 1.35],
      [-10, -24, 1.15],
      [1, -26, 1.5],
      [12, -23, 1.2],
      [22, -20, 1.4],
      [30, -17, 0.95],
      [-32, -8, 0.75],
      [32, -9, 0.8],
    ];
    const skylineInst = new THREE.InstancedMesh(skylineGeo, skylineMat, skylineCoords.length);
    skylineCoords.forEach(([sx, sz, hScale], idx) => {
      dummy.position.set(sx, 6 * hScale, sz);
      dummy.scale.set(1, hScale, 1);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      skylineInst.setMatrixAt(idx, dummy.matrix);
    });
    skylineInst.computeBoundingSphere();
    scene.add(skylineInst);

    // Subtle floating night fireflies / digital particles
    const starCount = 72;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const a = (i * 1.618) % 1;
      const b = ((i * 7 + 3) % 19) / 19;
      starPositions[i * 3] = (a - 0.5) * 46;
      starPositions[i * 3 + 1] = 1.2 + b * 9.5;
      starPositions[i * 3 + 2] = -10 + ((i % 13) / 13) * 20;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: initialTheme.amberAccentHex,
      size: 0.14,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Track applied palette so dynamic theme switches update smoothly without rebuild
    let lastPalette: PaletteId | null = null;
    const applyPaletteColors = (pid: PaletteId) => {
      if (pid === lastPalette) return;
      lastPalette = pid;
      const t = getScene3DPaletteTheme(pid);
      (scene.background as THREE.Color).setHex(t.skyHex);
      if (scene.fog instanceof THREE.FogExp2) {
        scene.fog.color.setHex(t.fogHex);
        scene.fog.density = t.fogDensity;
      }
      hemiLight.color.setHex(t.hemiSkyHex);
      hemiLight.groundColor.setHex(t.hemiGroundHex);
      dirLight.color.setHex(t.keyLightHex);
      pavilionWindowMat.emissive.setHex(t.amberAccentHex);
      signBorderMat.emissive.setHex(t.amberAccentHex);
      beaconMat.emissive.setHex(t.brandAccentHex);
      particleMat.color.setHex(t.amberAccentHex);
      streetLampLights.forEach((l) => l.color.setHex(t.amberAccentHex));
      lampBulbMats.forEach((m) => m.emissive.setHex(t.amberAccentHex));
      radarRingMats.forEach((m) => m.color.setHex(t.radarRingHex));
      radarSweeperMat.color.setHex(t.radarRingHex);
    };

    // Pointer parallax listener
    const handlePointerMove = (ev: PointerEvent) => {
      const nx = (ev.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (ev.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(container.clientWidth, window.innerWidth || 1280);
      const h = Math.max(container.clientHeight, window.innerHeight || 720);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderFrame();
    };
    window.addEventListener('resize', handleResize);

    // 10. Frame & Animation Loop (afterDraw-paced on Software WebGL, 60fps on GPU)
    const startTime = performance.now();
    let prevFrameMs = startTime;

    const updateSceneState = (nowMs: number, dt: number) => {
      const elapsedSec = (nowMs - startTime) * 0.001;
      applyPaletteColors(paletteRef.current);

      // Camera target via Remotion choreography keyframes or Welcome vista
      const pose =
        modeRef.current === 'welcome'
          ? WELCOME_CAMERA_POSE
          : interpolateCameraPose(scrollRef.current);

      const parallaxX = pointerRef.current.x * 0.75 + Math.sin(yawOffsetRef.current) * 2.4;
      const parallaxY = -pointerRef.current.y * 0.35;

      _desiredPos.set(
        pose.position.x + parallaxX,
        pose.position.y + parallaxY,
        pose.position.z
      );
      _desiredTarget.set(pose.target.x, pose.target.y, pose.target.z);

      const dampFactor = isSoftwareGl ? 0.42 : 1 - Math.exp(-5.5 * dt);
      camera.position.lerp(_desiredPos, dampFactor);
      _currentLook.lerp(_desiredTarget, dampFactor);
      camera.lookAt(_currentLook);

      if (Math.abs(camera.fov - pose.fov) > 0.05) {
        camera.fov = THREE.MathUtils.lerp(camera.fov, pose.fov, dampFactor);
        camera.updateProjectionMatrix();
      }

      // Scooter continuous patrol along boulevard
      const sp = evaluateScooterPose(elapsedSec * 0.7);
      scooterGroup.position.set(sp.x, sp.y, sp.z);
      scooterGroup.rotation.y = sp.yaw;
      frontWheel.rotation.z = -sp.wheelAngle;
      rearWheel.rotation.z = -sp.wheelAngle;

      // Pulsing Radar Rings & Sweeper
      radarSweeper.rotation.y = elapsedSec * 0.9;
      const pulse = 1 + Math.sin(elapsedSec * 2.2) * 0.03;
      radarGroup.scale.set(pulse, 1, pulse);
      const boost = 0.25 + pose.radarEmphasis * 0.75;
      radarRingMats.forEach((mat, i) => {
        mat.opacity = Math.min(0.85, (0.48 - i * 0.08) * (0.45 + boost * 0.75));
      });
      radarSweeperMat.opacity = 0.08 + pose.radarEmphasis * 0.16;

      // Soft ambient particle float
      particles.position.y = Math.sin(elapsedSec * 0.6) * 0.22;
    };

    const renderFrame = () => {
      if (disposed) return;
      renderer.render(scene, camera);
    };

    const afterDraw = (onReady: () => void) => {
      if (!isSoftwareGl || typeof WebGL2RenderingContext === 'undefined' || !(gl instanceof WebGL2RenderingContext)) {
        rafId = window.requestAnimationFrame(onReady);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        softTimerId = window.setTimeout(onReady, 85);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const status = gl.clientWaitSync(sync, 0, 0);
        if (status === gl.WAIT_FAILED) {
          gl.deleteSync(sync);
          softTimerId = window.setTimeout(onReady, 85);
          return;
        }
        if (status !== gl.TIMEOUT_EXPIRED) {
          gl.deleteSync(sync);
          softTimerId = window.setTimeout(onReady, 85);
          return;
        }
        softTimerId = window.setTimeout(poll, 16);
      };
      softTimerId = window.setTimeout(poll, 16);
    };

    let renderScheduled = false;
    requestRenderRef.current = () => {
      if (disposed || renderScheduled) return;
      renderScheduled = true;
      window.requestAnimationFrame(() => {
        renderScheduled = false;
        if (disposed) return;
        const now = performance.now();
        updateSceneState(now, Math.min(0.05, (now - prevFrameMs) * 0.001));
        prevFrameMs = now;
        renderFrame();
      });
    };

    const tick = () => {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, (now - prevFrameMs) * 0.001);
      prevFrameMs = now;

      if (!pausedRef.current) {
        updateSceneState(now, dt);
        renderFrame();
        afterDraw(tick);
      } else {
        // Still keep gentle camera lerp responsive if scrolled while paused
        softTimerId = window.setTimeout(tick, 180);
      }
    };

    // Initial synchronous draw so first paint is never blank
    updateSceneState(startTime, 0.016);
    renderFrame();
    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(softTimerId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      requestRenderRef.current = null;

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (!m) return;
            for (const val of Object.values(m)) {
              if (val instanceof THREE.Texture) {
                val.dispose();
              }
            }
            m.dispose();
          });
        }
      });

      asphalt.map.dispose();
      asphalt.bumpMap.dispose();
      signTex.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      data-testid="blender-3d-stage"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    />
  );
};
