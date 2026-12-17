import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import VantaNet, { VantaEffectInstance } from 'vanta/dist/vanta.net.min';
import { PaletteId } from '../utils/themePalettes';

interface VantaHeroBackgroundProps {
  paletteId: PaletteId;
}

interface VantaThemeColors {
  color: number;
  backgroundColor: number;
}

const VANTA_COLORS_BY_PALETTE: Record<PaletteId, VantaThemeColors> = {
  nusantara: {
    color: 0xfacc15,
    backgroundColor: 0x002868,
  },
  zamrud: {
    color: 0x34d399,
    backgroundColor: 0x022c22,
  },
  lembayung: {
    color: 0xa78bfa,
    backgroundColor: 0x1e1b4b,
  },
  terakota: {
    color: 0xfbbf24,
    backgroundColor: 0x431407,
  },
};

const VANTA_THREE = {
  ...THREE,
  VertexColors: true,
};

function detectSoftwareWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  if (typeof navigator !== 'undefined' && navigator.webdriver) {
    return true;
  }
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return false;
  }
}

export const VantaHeroBackground: React.FC<VantaHeroBackgroundProps> = ({ paletteId }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const effectRef = useRef<VantaEffectInstance | null>(null);
  const initialPaletteRef = useRef<PaletteId>(paletteId);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();
    if (prefersReducedMotion || isSoftwareGl) {
      return;
    }

    const initialColors = VANTA_COLORS_BY_PALETTE[initialPaletteRef.current];

    const vantaModule = VantaNet as unknown as {
      default?: (options: Record<string, unknown>) => VantaEffectInstance;
    };
    const createVantaNet =
      typeof VantaNet === 'function' ? VantaNet : vantaModule?.default;

    if (typeof createVantaNet !== 'function') {
      return;
    }

    let effect: VantaEffectInstance | null = null;
    try {
      (window as unknown as { THREE?: unknown }).THREE = VANTA_THREE;
      effect = createVantaNet({
        el: container,
        THREE: VANTA_THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,
        color: initialColors.color,
        backgroundColor: initialColors.backgroundColor,
        backgroundAlpha: 0.22,
        points: 10,
        maxDistance: 21,
        spacing: 17,
        showDots: true,
      });
      effectRef.current = effect;
    } catch {
      effectRef.current = null;
    }

    const handleResize = () => {
      effectRef.current?.resize();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (effectRef.current) {
        effectRef.current.destroy();
        effectRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const effect = effectRef.current;
    if (!effect) return;
    const nextColors = VANTA_COLORS_BY_PALETTE[paletteId];
    effect.setOptions({
      color: nextColors.color,
      backgroundColor: nextColors.backgroundColor,
    });
  }, [paletteId]);

  return (
    <div
      aria-hidden="true"
      data-testid="vanta-hero-bg"
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden"
    >
      <div ref={containerRef} className="w-full h-full opacity-80" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(2, 6, 23, 0.34) 0%, rgba(2, 6, 23, 0.14) 55%, rgba(2, 6, 23, 0.08) 100%)',
        }}
      />
    </div>
  );
};
