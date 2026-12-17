import type { GeneratedModulAjar, PosterCardIconKind } from './modulAjarGenerator';
import {
  getAllArtworkUrlsToPreload,
  getArtworkCropForIcon,
  POSTER_HEADER_ARTWORKS,
} from './posterArtworkAssets';

async function loadImageOptional(src: string): Promise<HTMLImageElement | null> {
  if (typeof Image === 'undefined') return null;
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function preloadPosterArtworks(): Promise<Map<string, HTMLImageElement>> {
  const urls = Array.from(new Set(getAllArtworkUrlsToPreload()));
  const loaded = await Promise.all(
    urls.map(async (u) => [u, await loadImageOptional(u)] as const)
  );
  const map = new Map<string, HTMLImageElement>();
  for (const [u, img] of loaded) {
    if (img) map.set(u, img);
  }
  return map;
}

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines.length > 0 ? lines : [text];
}

function drawChildHead(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  opts: { isGirl?: boolean; hijab?: boolean; peci?: boolean } = {}
) {
  ctx.save();
  // Hair / Hijab backdrop
  if (opts.hijab) {
    ctx.beginPath();
    ctx.arc(cx, cy, r + 4, Math.PI * 0.85, Math.PI * 2.15);
    ctx.lineTo(cx + r + 4, cy + r + 8);
    ctx.lineTo(cx - r - 4, cy + r + 8);
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2;
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(cx, cy - 2, r + 2, 0, Math.PI * 2);
    ctx.fillStyle = '#3E2723';
    ctx.fill();
  }

  // Face
  ctx.beginPath();
  ctx.arc(cx, cy + 1, r * 0.88, 0, Math.PI * 2);
  ctx.fillStyle = '#FCD5B5';
  ctx.fill();
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (opts.peci) {
    ctx.beginPath();
    ctx.arc(cx, cy - 3, r * 0.88, Math.PI, Math.PI * 2);
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.stroke();
  } else if (!opts.hijab) {
    ctx.beginPath();
    ctx.arc(cx, cy - 2, r * 0.9, Math.PI * 1.05, Math.PI * 1.95);
    ctx.fillStyle = '#3E2723';
    ctx.fill();
    if (opts.isGirl) {
      ctx.beginPath();
      ctx.arc(cx, cy - 3, r * 0.78, Math.PI * 1.15, Math.PI * 1.85);
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }
  }

  // Eyes & Smile
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.arc(cx - r * 0.3, cy, r * 0.12, 0, Math.PI * 2);
  ctx.arc(cx + r * 0.3, cy, r * 0.12, 0, Math.PI * 2);
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy + r * 0.25, r * 0.28, 0.15, Math.PI - 0.15);
  ctx.strokeStyle = '#991B1B';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

export function drawMiniSceneCanvas(
  ctx: CanvasRenderingContext2D,
  iconKind: PosterCardIconKind,
  x: number,
  y: number,
  w: number,
  h: number,
  preloadedImages?: Map<string, HTMLImageElement>
) {
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 10);
  ctx.clip();

  const crop = getArtworkCropForIcon(iconKind);
  const loadedImg = crop ? preloadedImages?.get(crop.src) : undefined;
  if (crop && loadedImg && loadedImg.width > 0 && loadedImg.height > 0) {
    ctx.drawImage(
      loadedImg,
      crop.sxNorm * loadedImg.width,
      crop.syNorm * loadedImg.height,
      crop.swNorm * loadedImg.width,
      crop.shNorm * loadedImg.height,
      x,
      y,
      w,
      h
    );
    ctx.restore();
    return;
  }

  // Base tinted sky/canvas per icon domain
  const isSpace = iconKind === 'solar-planet';
  ctx.fillStyle = isSpace
    ? '#0F172A'
    : iconKind === 'pray' || iconKind === 'read-book' || iconKind === 'story-book' || iconKind === 'batik-motif'
      ? '#FEF3C7'
      : iconKind === 'trash' || iconKind === 'sun-plant' || iconKind === 'leaf-chlorophyll' || iconKind === 'healthy-plate'
        ? '#ECFDF5'
        : '#E0F2FE';
  ctx.fillRect(x, y, w, h);

  const sx = w / 160;
  const sy = h / 104;
  ctx.translate(x, y);
  ctx.scale(sx, sy);

  switch (iconKind) {
    case 'pray':
      ctx.fillStyle = 'rgba(16,185,129,0.28)';
      ctx.beginPath();
      ctx.arc(118, 52, 22, Math.PI, 0);
      ctx.lineTo(140, 80);
      ctx.lineTo(96, 80);
      ctx.fill();
      ctx.fillStyle = '#D97706';
      ctx.fillRect(0, 76, 160, 28);
      ctx.fillStyle = '#2563EB';
      ctx.fillRect(56, 52, 48, 26);
      drawChildHead(ctx, 80, 38, 14, { peci: true });
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(80, 88, 22, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'queue':
      ctx.fillStyle = '#2563EB';
      roundRectPath(ctx, 8, 10, 44, 24, 5);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TERTIB', 30, 25);
      [28, 62, 96].forEach((kx, i) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(kx - 9, 64, 18, 20);
        ctx.fillStyle = '#DC2626';
        ctx.fillRect(kx - 8, 82, 16, 14);
        drawChildHead(ctx, kx, 50, 10.5, { isGirl: i === 1 });
      });
      break;

    case 'helmet':
      ctx.fillStyle = '#64748B';
      ctx.fillRect(0, 72, 160, 32);
      ctx.fillStyle = '#1D4ED8';
      roundRectPath(ctx, 102, 10, 48, 28, 5);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('HELM', 126, 28);
      ctx.fillStyle = '#1E293B';
      ctx.beginPath();
      ctx.arc(44, 86, 10, 0, Math.PI * 2);
      ctx.arc(88, 86, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16A34A';
      ctx.fillRect(48, 48, 24, 24);
      drawChildHead(ctx, 60, 34, 12);
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(60, 32, 13, Math.PI, 0);
      ctx.fill();
      break;

    case 'trash':
      ctx.fillStyle = '#4ADE80';
      ctx.fillRect(0, 76, 160, 28);
      ctx.fillStyle = '#16A34A';
      roundRectPath(ctx, 98, 44, 36, 48, 4);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(44, 54, 22, 22);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(45, 76, 20, 14);
      drawChildHead(ctx, 55, 38, 12, { isGirl: true });
      break;

    case 'help-friend':
      ctx.fillStyle = '#22C55E';
      ctx.fillRect(0, 72, 160, 32);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(96, 62, 20, 16);
      drawChildHead(ctx, 106, 50, 11);
      ctx.fillRect(40, 56, 22, 18);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(41, 74, 20, 14);
      ctx.strokeStyle = '#FCD5B5';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(60, 62);
      ctx.lineTo(96, 64);
      ctx.stroke();
      drawChildHead(ctx, 51, 40, 12, { isGirl: true });
      ctx.fillStyle = '#F43F5E';
      ctx.beginPath();
      ctx.arc(76, 26, 5, 0, Math.PI * 2);
      ctx.arc(84, 26, 5, 0, Math.PI * 2);
      ctx.lineTo(80, 38);
      ctx.fill();
      break;

    case 'greet':
      ctx.fillStyle = '#4ADE80';
      ctx.fillRect(0, 76, 160, 28);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(34, 54, 22, 20);
      ctx.fillRect(104, 54, 22, 20);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(35, 74, 20, 14);
      ctx.fillRect(105, 74, 20, 14);
      drawChildHead(ctx, 45, 38, 12);
      drawChildHead(ctx, 115, 38, 12, { isGirl: true });
      ctx.fillStyle = '#FFFFFF';
      roundRectPath(ctx, 52, 10, 56, 18, 8);
      ctx.fill();
      ctx.fillStyle = '#B45309';
      ctx.font = '900 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SALAM!', 80, 22);
      break;

    case 'handshake':
      ctx.fillStyle = '#FEF3C7';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#2563EB';
      roundRectPath(ctx, 14, 42, 38, 24, 4);
      ctx.fill();
      ctx.fillStyle = '#16A34A';
      roundRectPath(ctx, 108, 42, 38, 24, 4);
      ctx.fill();
      ctx.fillStyle = '#FCD5B5';
      ctx.beginPath();
      ctx.ellipse(80, 54, 26, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2;
      ctx.stroke();
      break;

    case 'musyawarah':
    case 'dialogue-bubble':
      ctx.fillStyle = '#F0FDF4';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.ellipse(80, 84, 50, 13, 0, 0, Math.PI * 2);
      ctx.fill();
      drawChildHead(ctx, 44, 52, 11);
      drawChildHead(ctx, 80, 46, 11, { isGirl: true });
      drawChildHead(ctx, 116, 52, 11);
      ctx.fillStyle = '#FFFFFF';
      roundRectPath(ctx, 54, 10, 52, 20, 8);
      ctx.fill();
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.fillStyle = '#0369A1';
      ctx.font = '900 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SEPAKAT!', 80, 23);
      break;

    case 'read-book':
    case 'story-book':
      ctx.fillStyle = '#D97706';
      ctx.fillRect(0, 78, 160, 26);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(58, 52, 44, 26);
      drawChildHead(ctx, 80, 36, 13, { isGirl: true, hijab: true });
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(48, 66, 32, 22);
      ctx.fillStyle = '#FEF9C3';
      ctx.fillRect(80, 66, 32, 22);
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2;
      ctx.strokeRect(48, 66, 64, 22);
      break;

    case 'zebra-cross':
      ctx.fillStyle = '#475569';
      ctx.fillRect(0, 62, 160, 42);
      ctx.fillStyle = '#FFFFFF';
      [18, 46, 74, 102, 130].forEach((zx) => ctx.fillRect(zx, 68, 16, 30));
      ctx.fillStyle = '#1E293B';
      roundRectPath(ctx, 18, 16, 16, 36, 4);
      ctx.fill();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(26, 24, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.arc(26, 44, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(74, 48, 20, 18);
      drawChildHead(ctx, 84, 34, 11.5);
      break;

    case 'traffic-signs':
      ctx.fillStyle = '#DC2626';
      roundRectPath(ctx, 16, 30, 30, 30, 8);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('STOP', 31, 48);
      ctx.fillStyle = '#2563EB';
      ctx.beginPath();
      ctx.moveTo(80, 26);
      ctx.lineTo(100, 62);
      ctx.lineTo(60, 62);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(130, 46, 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#0F172A';
      ctx.font = '900 13px sans-serif';
      ctx.fillText('P', 130, 51);
      break;

    case 'garuda':
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(80, 52, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(58, 36, 22, 16);
      ctx.fillRect(80, 52, 22, 16);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(80, 36, 22, 16);
      ctx.fillRect(58, 52, 22, 16);
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(80, 52, 8, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'culture-flag':
      ctx.fillStyle = '#22C55E';
      ctx.fillRect(0, 76, 160, 28);
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(56, 14);
      ctx.lineTo(56, 82);
      ctx.stroke();
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(58, 16, 56, 15);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(58, 31, 56, 15);
      drawChildHead(ctx, 116, 46, 11);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(106, 58, 20, 20);
      break;

    case 'nusantara-map':
      ctx.fillStyle = '#16A34A';
      roundRectPath(ctx, 18, 46, 36, 20, 8);
      ctx.fill();
      roundRectPath(ctx, 62, 36, 30, 24, 8);
      ctx.fill();
      roundRectPath(ctx, 98, 42, 22, 20, 6);
      ctx.fill();
      roundRectPath(ctx, 124, 40, 26, 26, 8);
      ctx.fill();
      roundRectPath(ctx, 48, 72, 46, 10, 4);
      ctx.fill();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(80, 48, 5, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'sun-plant':
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(28, 24, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#92400E';
      ctx.fillRect(0, 74, 160, 30);
      ctx.fillStyle = '#16A34A';
      ctx.fillRect(0, 70, 160, 6);
      ctx.strokeStyle = '#FDE68A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(86, 76);
      ctx.lineTo(74, 92);
      ctx.moveTo(86, 76);
      ctx.lineTo(86, 95);
      ctx.moveTo(86, 76);
      ctx.lineTo(98, 92);
      ctx.stroke();
      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(86, 74);
      ctx.lineTo(86, 32);
      ctx.stroke();
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.ellipse(66, 52, 18, 8.5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(106, 46, 18, 8.5, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.arc(86, 26, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(86, 26, 4.5, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'leaf-chlorophyll':
      ctx.fillStyle = '#F0FDF4';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.ellipse(76, 52, 42, 24, -0.45, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#14532D';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = '#DCFCE7';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(36, 76);
      ctx.lineTo(106, 34);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      roundRectPath(ctx, 100, 64, 48, 22, 6);
      ctx.fill();
      ctx.strokeStyle = '#16A34A';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = '#15803D';
      ctx.font = '900 8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('CO2→O2', 124, 78);
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(30, 22, 10, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'food-web':
      ctx.fillStyle = '#FFFBEB';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#4ADE80';
      ctx.fillRect(0, 76, 160, 28);
      ctx.strokeStyle = '#15803D';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(36, 60);
      ctx.lineTo(36, 80);
      ctx.stroke();
      ctx.fillStyle = '#F43F5E';
      ctx.beginPath();
      ctx.arc(36, 52, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(36, 52, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#EA580C';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(56, 46);
      ctx.lineTo(80, 46);
      ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.ellipse(110, 40, 11, 8, 0, 0, Math.PI * 2);
      ctx.ellipse(128, 40, 11, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1E293B';
      ctx.fillRect(117, 32, 4, 18);
      break;

    case 'recycle':
      ctx.fillStyle = '#ECFDF5';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#86EFAC';
      ctx.fillRect(0, 78, 160, 26);
      ctx.fillStyle = '#16A34A';
      roundRectPath(ctx, 54, 34, 52, 52, 6);
      ctx.fill();
      ctx.fillStyle = '#22C55E';
      roundRectPath(ctx, 48, 26, 64, 10, 4);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(80, 45);
      ctx.lineTo(91, 63);
      ctx.lineTo(69, 63);
      ctx.closePath();
      ctx.stroke();
      break;

    case 'clean-earth':
      ctx.fillStyle = '#ECFDF5';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(80, 52, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.arc(70, 44, 12, 0, Math.PI * 2);
      ctx.arc(92, 60, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(36, 26, 9, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'human-body':
      ctx.fillStyle = '#FFF1F2';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(48, 48, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(48, 48, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#EF4444';
      ctx.beginPath();
      ctx.arc(102, 40, 11, 0, Math.PI * 2);
      ctx.arc(116, 40, 11, 0, Math.PI * 2);
      ctx.lineTo(109, 60);
      ctx.fill();
      break;

    case 'magnet-lab':
      ctx.fillStyle = '#EFF6FF';
      ctx.fillRect(0, 0, 160, 104);
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(58, 56, 20, 0, Math.PI);
      ctx.stroke();
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.moveTo(108, 28);
      ctx.lineTo(126, 28);
      ctx.lineTo(140, 82);
      ctx.lineTo(94, 82);
      ctx.closePath();
      ctx.fill();
      break;

    case 'water-cycle':
    case 'rain-cloud':
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(28, 24, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(0, 78, 96, 26);
      ctx.fillStyle = '#16A34A';
      ctx.beginPath();
      ctx.moveTo(94, 86);
      ctx.lineTo(128, 44);
      ctx.lineTo(160, 86);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(78, 30, 14, 0, Math.PI * 2);
      ctx.arc(96, 28, 16, 0, Math.PI * 2);
      ctx.arc(114, 32, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 2.5;
      [82, 96, 110].forEach((rx) => {
        ctx.beginPath();
        ctx.moveTo(rx, 48);
        ctx.lineTo(rx - 4, 60);
        ctx.stroke();
      });
      break;

    case 'solar-planet':
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(76, 52, 54, 24, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(42, 52, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(92, 30, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FB923C';
      ctx.beginPath();
      ctx.arc(124, 66, 10, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'fraction-pie':
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(54, 52, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#EA580C';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.moveTo(54, 52);
      ctx.arc(54, 52, 30, -Math.PI / 2, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      roundRectPath(ctx, 100, 28, 42, 48, 8);
      ctx.fill();
      ctx.fillStyle = '#0369A1';
      ctx.font = '900 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('1/4', 121, 57);
      break;

    case 'cube-3d':
      ctx.fillStyle = '#60A5FA';
      ctx.beginPath();
      ctx.moveTo(48, 34);
      ctx.lineTo(80, 18);
      ctx.lineTo(112, 34);
      ctx.lineTo(80, 50);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#3B82F6';
      ctx.beginPath();
      ctx.moveTo(48, 34);
      ctx.lineTo(80, 50);
      ctx.lineTo(80, 86);
      ctx.lineTo(48, 70);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      ctx.moveTo(112, 34);
      ctx.lineTo(80, 50);
      ctx.lineTo(80, 86);
      ctx.lineTo(112, 70);
      ctx.closePath();
      ctx.fill();
      break;

    case 'angles':
      ctx.fillStyle = '#FEFCE8';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(26, 78);
      ctx.lineTo(26, 24);
      ctx.lineTo(92, 78);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = '#DC2626';
      ctx.strokeRect(26, 64, 14, 14);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(104, 78);
      ctx.lineTo(148, 78);
      ctx.moveTo(104, 78);
      ctx.lineTo(136, 38);
      ctx.stroke();
      ctx.fillStyle = '#B45309';
      ctx.font = '900 10px sans-serif';
      ctx.fillText('90°', 62, 36);
      break;

    case 'number-blocks':
      ctx.fillStyle = '#3B82F6';
      roundRectPath(ctx, 20, 26, 38, 38, 4);
      ctx.fill();
      ctx.fillStyle = '#10B981';
      roundRectPath(ctx, 66, 42, 24, 38, 4);
      ctx.fill();
      ctx.fillStyle = '#F97316';
      roundRectPath(ctx, 102, 56, 20, 24, 4);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('100', 39, 50);
      ctx.fillText('10', 78, 65);
      ctx.fillText('5', 112, 72);
      break;

    case 'ruler-measure':
      ctx.fillStyle = '#FACC15';
      roundRectPath(ctx, 14, 34, 132, 32, 4);
      ctx.fill();
      ctx.strokeStyle = '#92400E';
      ctx.lineWidth = 2;
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const tx = 24 + i * 16;
        ctx.beginPath();
        ctx.moveTo(tx, 34);
        ctx.lineTo(tx, i % 2 === 0 ? 48 : 42);
        ctx.stroke();
      }
      break;

    case 'clock-time':
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(80, 52, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(80, 52);
      ctx.lineTo(80, 28);
      ctx.stroke();
      ctx.strokeStyle = '#0F172A';
      ctx.beginPath();
      ctx.moveTo(80, 52);
      ctx.lineTo(98, 52);
      ctx.stroke();
      break;

    case 'bar-chart':
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(24, 20);
      ctx.lineTo(24, 84);
      ctx.lineTo(142, 84);
      ctx.stroke();
      ctx.fillStyle = '#0EA5E9';
      ctx.fillRect(38, 48, 20, 36);
      ctx.fillStyle = '#10B981';
      ctx.fillRect(68, 28, 20, 56);
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(98, 38, 20, 46);
      break;

    case 'balance-scale':
      ctx.fillStyle = '#475569';
      ctx.fillRect(76, 40, 8, 46);
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(34, 42);
      ctx.lineTo(126, 42);
      ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(22, 62, 24, 10);
      ctx.fillRect(114, 62, 24, 10);
      break;

    case 'healthy-plate':
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(80, 52, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0284C7';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = '#FEF9C3';
      ctx.beginPath();
      ctx.moveTo(80, 52);
      ctx.arc(80, 52, 28, Math.PI, Math.PI * 1.5);
      ctx.fill();
      ctx.fillStyle = '#86EFAC';
      ctx.beginPath();
      ctx.moveTo(80, 52);
      ctx.arc(80, 52, 28, -Math.PI * 0.5, 0);
      ctx.fill();
      ctx.fillStyle = '#FDA4AF';
      ctx.beginPath();
      ctx.moveTo(80, 52);
      ctx.arc(80, 52, 28, 0, Math.PI * 0.5);
      ctx.fill();
      ctx.fillStyle = '#FED7AA';
      ctx.beginPath();
      ctx.moveTo(80, 52);
      ctx.arc(80, 52, 28, Math.PI * 0.5, Math.PI);
      ctx.fill();
      break;

    case 'first-aid':
      ctx.fillStyle = '#FFFFFF';
      roundRectPath(ctx, 44, 28, 72, 54, 8);
      ctx.fill();
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(74, 40, 12, 30);
      ctx.fillRect(65, 49, 30, 12);
      break;

    case 'color-palette':
      ctx.fillStyle = '#FDE68A';
      ctx.beginPath();
      ctx.ellipse(78, 54, 46, 32, 0, 0, Math.PI * 2);
      ctx.fill();
      [
        [56, 40, '#EF4444'],
        [80, 34, '#FACC15'],
        [104, 44, '#2563EB'],
        [96, 68, '#16A34A'],
      ].forEach(([cx, cy, c]) => {
        ctx.fillStyle = c as string;
        ctx.beginPath();
        ctx.arc(cx as number, cy as number, 8, 0, Math.PI * 2);
        ctx.fill();
      });
      break;

    case 'microphone-speak':
      ctx.fillStyle = '#FAF5FF';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#7C3AED';
      roundRectPath(ctx, 68, 20, 24, 40, 12);
      ctx.fill();
      ctx.fillStyle = '#334155';
      ctx.fillRect(78, 60, 4, 22);
      ctx.fillRect(64, 80, 32, 8);
      break;

    case 'writing-pen':
    case 'poem-scroll':
      ctx.fillStyle = '#FFF7ED';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#FFFFFF';
      roundRectPath(ctx, 34, 16, 76, 72, 6);
      ctx.fill();
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.strokeStyle = '#0284C7';
      ctx.beginPath();
      ctx.moveTo(46, 34);
      ctx.lineTo(96, 34);
      ctx.moveTo(46, 48);
      ctx.lineTo(96, 48);
      ctx.moveTo(46, 62);
      ctx.lineTo(84, 62);
      ctx.stroke();
      break;

    case 'batik-motif':
      ctx.fillStyle = '#9A3412';
      roundRectPath(ctx, 24, 16, 112, 72, 8);
      ctx.fill();
      ctx.strokeStyle = '#FDE047';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(58, 52, 16, 0, Math.PI * 2);
      ctx.arc(102, 52, 16, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(80, 52, 16, 0, Math.PI * 2);
      ctx.stroke();
      break;

    case 'collage-craft':
      ctx.fillStyle = '#FFF1F2';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#FFFFFF';
      roundRectPath(ctx, 22, 18, 116, 68, 6);
      ctx.fill();
      ctx.fillStyle = '#F43F5E';
      ctx.beginPath();
      ctx.moveTo(36, 72);
      ctx.lineTo(64, 28);
      ctx.lineTo(92, 72);
      ctx.fill();
      ctx.fillStyle = '#38BDF8';
      ctx.beginPath();
      ctx.arc(104, 48, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(66, 48, 32, 24);
      break;

    case 'angklung-music':
      ctx.fillStyle = '#FDF4FF';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#D97706';
      [42, 58, 74, 90].forEach((bx, bi) => {
        roundRectPath(ctx, bx, 22 + bi * 7, 10, 58 - bi * 7, 3);
        ctx.fill();
      });
      ctx.fillStyle = '#DB2777';
      ctx.beginPath();
      ctx.arc(122, 42, 6, 0, Math.PI * 2);
      ctx.fill();
      break;

    case 'traditional-dance':
      ctx.fillStyle = '#FAF5FF';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#C084FC';
      ctx.fillRect(0, 78, 160, 26);
      ctx.fillStyle = '#DB2777';
      ctx.fillRect(58, 50, 44, 30);
      drawChildHead(ctx, 80, 34, 12, { isGirl: true });
      break;

    case 'running-sport':
    case 'stretching':
    case 'team-ball':
      ctx.fillStyle = '#22C55E';
      ctx.fillRect(0, 72, 160, 32);
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(112, 64, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(38, 50, 22, 22);
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(39, 71, 20, 14);
      drawChildHead(ctx, 49, 35, 12);
      break;

    case 'handwash-phbs':
      ctx.fillStyle = '#E0F2FE';
      ctx.fillRect(0, 0, 160, 104);
      ctx.fillStyle = '#94A3B8';
      ctx.fillRect(38, 20, 44, 10);
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(74, 34, 5, 28);
      ctx.fillStyle = '#FCD5B5';
      ctx.beginPath();
      ctx.ellipse(76, 70, 20, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      break;

    default:
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(80, 52, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.arc(70, 44, 12, 0, Math.PI * 2);
      ctx.arc(92, 60, 10, 0, Math.PI * 2);
      ctx.fill();
      break;
  }

  ctx.restore();
}

function drawWoodenBanner(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  topText: string,
  heroText: string,
  ribbonText: string,
  dualColorHero = false
) {
  ctx.save();
  roundRectPath(ctx, x, y, w, h, 20);
  const woodGrad = ctx.createLinearGradient(x, y, x, y + h);
  woodGrad.addColorStop(0, '#FDE68A');
  woodGrad.addColorStop(0.5, '#FBBF24');
  woodGrad.addColorStop(1, '#D97706');
  ctx.fillStyle = woodGrad;
  ctx.shadowColor = 'rgba(146, 64, 14, 0.35)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 5;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#92400E';
  ctx.stroke();

  // Plank grain line
  ctx.strokeStyle = 'rgba(146,64,14,0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 14, y + h * 0.45);
  ctx.lineTo(x + w - 14, y + h * 0.45);
  ctx.stroke();

  // Top Header Text
  ctx.textAlign = 'center';
  ctx.lineJoin = 'round';
  ctx.font = '900 30px sans-serif';
  ctx.lineWidth = 7;
  ctx.strokeStyle = '#FFFFFF';
  ctx.strokeText(topText, x + w / 2, y + 40);
  ctx.fillStyle = '#0B3B75';
  ctx.fillText(topText, x + w / 2, y + 40);

  // Hero Keyword
  const heroSize = heroText.length > 10 ? 38 : 48;
  ctx.font = `900 ${heroSize}px sans-serif`;
  ctx.lineWidth = 8;
  if (dualColorHero) {
    const mid = Math.ceil(heroText.length / 2);
    const leftPart = heroText.slice(0, mid);
    const rightPart = heroText.slice(mid);
    const totalW = ctx.measureText(heroText).width;
    const leftW = ctx.measureText(leftPart).width;
    const startX = x + w / 2 - totalW / 2;
    ctx.textAlign = 'left';
    ctx.strokeText(leftPart, startX, y + 92);
    ctx.strokeText(rightPart, startX + leftW, y + 92);
    ctx.fillStyle = '#EF4444';
    ctx.fillText(leftPart, startX, y + 92);
    ctx.fillStyle = '#1D4ED8';
    ctx.fillText(rightPart, startX + leftW, y + 92);
  } else {
    ctx.strokeText(heroText, x + w / 2, y + 92);
    ctx.fillStyle = '#DC2626';
    ctx.fillText(heroText, x + w / 2, y + 92);
  }

  // Yellow Subtitle Ribbon
  const rw = Math.min(w - 10, 480);
  const rx = x + w / 2 - rw / 2;
  const ry = y + h - 14;
  roundRectPath(ctx, rx, ry, rw, 34, 17);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#CA8A04';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#0F172A';
  ctx.font = ribbonText.length > 28 ? '900 15px sans-serif' : '900 16.5px sans-serif';
  let safeRibbon = ribbonText;
  while (ctx.measureText(`★ ${safeRibbon} ★`).width > rw - 24 && safeRibbon.length > 10) {
    safeRibbon = safeRibbon.slice(0, safeRibbon.lastIndexOf(' ')) || safeRibbon.slice(0, -2);
  }
  ctx.fillText(`★ ${safeRibbon} ★`, x + w / 2, ry + 23);
  ctx.restore();
}

function drawPosterFooterGrass(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  sloganLines: string[],
  rightKind: 'map' | 'thumbs-up'
) {
  ctx.save();
  const grassGrad = ctx.createLinearGradient(0, H - 108, 0, H);
  grassGrad.addColorStop(0, 'rgba(74, 222, 128, 0)');
  grassGrad.addColorStop(0.35, '#4ADE80');
  grassGrad.addColorStop(1, '#16A34A');
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, H - 108, W, 108);

  // Left icon (compass or megaphone)
  if (rightKind === 'map') {
    // Compass
    ctx.beginPath();
    ctx.arc(72, H - 46, 26, 0, Math.PI * 2);
    ctx.fillStyle = '#F59E0B';
    ctx.fill();
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(72, H - 46, 18, 0, Math.PI * 2);
    ctx.fillStyle = '#EFF6FF';
    ctx.fill();
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.moveTo(72, H - 62);
    ctx.lineTo(78, H - 46);
    ctx.lineTo(66, H - 46);
    ctx.fill();
  } else {
    // Megaphone
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(42, H - 46);
    ctx.lineTo(86, H - 68);
    ctx.lineTo(86, H - 24);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.moveTo(68, H - 59);
    ctx.lineTo(86, H - 68);
    ctx.lineTo(86, H - 24);
    ctx.lineTo(68, H - 33);
    ctx.closePath();
    ctx.fill();
  }

  // Center Yellow Slogan Ribbon
  const rbW = 540;
  const rbX = W / 2 - rbW / 2;
  const rbY = H - 78;
  roundRectPath(ctx, rbX, rbY, rbW, 60, 20);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#CA8A04';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#0B3B75';
  ctx.font = '900 18px sans-serif';
  if (sloganLines.length >= 2) {
    ctx.fillText(`★ ${sloganLines[0]}`, W / 2, rbY + 25);
    ctx.fillText(`${sloganLines[1]} ★`, W / 2, rbY + 48);
  } else {
    const wrapped = wrapText(ctx, `★ ${sloganLines[0]} ★`, rbW - 40).slice(0, 2);
    wrapped.forEach((line, idx) => {
      ctx.fillText(line, W / 2, rbY + (wrapped.length === 1 ? 37 : 25 + idx * 23));
    });
  }

  // Right accent
  if (rightKind === 'map') {
    ctx.fillStyle = '#FEF3C7';
    ctx.strokeStyle = '#92400E';
    ctx.lineWidth = 2.5;
    roundRectPath(ctx, W - 118, H - 72, 74, 50, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(W - 64, H - 52, 7, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(W - 92, H - 50, 38, 34);
    drawChildHead(ctx, W - 73, H - 64, 18, { isGirl: true });
  }
  ctx.restore();
}

/* ============================================================================
 * 1. FULL-COLOR 8-CARD FLASH CARD SHEET RENDERER (900x1272 A4 Portrait)
 * ============================================================================ */
export async function renderFlashCardSheetToCanvas(
  docData: GeneratedModulAjar
): Promise<HTMLCanvasElement> {
  const W = 900;
  const H = 1272;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D tidak tersedia.');

  const preloadedImages = await preloadPosterArtworks();
  const { flashCards } = docData;

  // Background soft gradient
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#BAE6FD');
  bg.addColorStop(0.2, '#F0F9FF');
  bg.addColorStop(0.88, '#FFFFFF');
  bg.addColorStop(1, '#ECFDF5');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Header Storybook Artwork (cropped cleanly inset so no rounded-paper margin shows)
  const headerSpec = POSTER_HEADER_ARTWORKS.flashcardHeader;
  const headerImg = preloadedImages.get(headerSpec.src);
  const headerH = 178;
  if (headerImg && headerImg.width > 0 && headerImg.height > 0) {
    const ins = headerSpec.cropInset;
    const sx = headerImg.width * ins;
    const sy = headerImg.height * ins;
    const sw = headerImg.width * (1 - ins * 2);
    const sh = headerImg.height * (1 - ins * 2);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, headerH);
    ctx.clip();
    const scale = Math.max(W / sw, headerH / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    ctx.drawImage(headerImg, sx, sy, sw, sh, (W - dw) / 2, (headerH - dh) / 2, dw, dh);
    ctx.restore();
    ctx.fillStyle = '#4ADE80';
    ctx.fillRect(0, headerH - 4, W, 4);
  } else {
    // Vector fallback if image offline
    ctx.fillStyle = '#4ADE80';
    ctx.fillRect(0, 142, W, 34);
    ctx.fillStyle = '#FFFFFF';
    roundRectPath(ctx, 52, 108, 54, 50, 10);
    ctx.fill();
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(75, 114, 8, 36);
    drawChildHead(ctx, 79, 76, 28);
    ctx.beginPath();
    ctx.arc(128, 98, 17, 0, Math.PI * 2);
    ctx.fillStyle = '#BAE6FD';
    ctx.fill();
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 5;
    ctx.stroke();
  }

  // Wooden Banner Center (NO Watermark!)
  drawWoodenBanner(
    ctx,
    225,
    18,
    450,
    112,
    flashCards.bannerHeader,
    flashCards.heroKeyword,
    flashCards.subtitleRibbon,
    true
  );

  // Sub-strip info
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.fillRect(0, 176, W, 30);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#334155';
  ctx.font = '700 13px sans-serif';
  ctx.fillText(
    `${docData.subject.shortName} · Kelas ${docData.input.grade} (${docData.faseLabel}) · ${docData.input.elemen}`,
    28,
    196
  );
  ctx.textAlign = 'right';
  ctx.fillStyle = '#0369A1';
  ctx.font = '800 13px sans-serif';
  ctx.fillText(`Materi: ${docData.input.topic.slice(0, 48)}`, W - 28, 196);

  // 4x2 Grid of 8 Dashed Cut-Out Flash Cards
  const cols = 4;
  const rows = 2;
  const padX = 26;
  const gapX = 14;
  const gapY = 18;
  const topY = 224;
  const cardW = (W - padX * 2 - gapX * (cols - 1)) / cols;
  const cardH = 446;

  flashCards.cards.slice(0, 8).forEach((card, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const cx = padX + col * (cardW + gapX);
    const cy = topY + row * (cardH + gapY);

    ctx.save();
    roundRectPath(ctx, cx, cy, cardW, cardH, 18);
    ctx.fillStyle = card.cardTintHex;
    ctx.fill();
    ctx.setLineDash([7, 5]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = card.borderHex;
    ctx.stroke();
    ctx.setLineDash([]);

    // Top Colored Header Pill
    roundRectPath(ctx, cx + 8, cy + 8, cardW - 16, 58, 14);
    ctx.fillStyle = card.headerBgHex;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#FEF08A';
    ctx.font = '800 11px sans-serif';
    ctx.fillText(`★ ${card.badgeLabel} ★`, cx + cardW / 2, cy + 27);

    ctx.fillStyle = '#FFFFFF';
    const titleFontPx = card.title.length > 14 ? 14 : 15.5;
    ctx.font = `900 ${titleFontPx}px sans-serif`;
    let safeTitle = card.title;
    while (ctx.measureText(safeTitle).width > cardW - 22 && safeTitle.length > 5) {
      safeTitle = `${safeTitle.slice(0, -2)}…`;
    }
    ctx.fillText(safeTitle, cx + cardW / 2, cy + 50);

    // Mini Illustration Frame
    const imgX = cx + 12;
    const imgY = cy + 78;
    const imgW = cardW - 24;
    const imgH = 196;
    roundRectPath(ctx, imgX, imgY, imgW, imgH, 12);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.stroke();

    drawMiniSceneCanvas(
      ctx,
      card.iconKind,
      imgX + 4,
      imgY + 4,
      imgW - 8,
      imgH - 8,
      preloadedImages
    );

    // Card Description Text
    ctx.fillStyle = '#0F172A';
    ctx.font = '700 13.5px sans-serif';
    const descLines = wrapText(ctx, card.description, cardW - 26).slice(0, 6);
    descLines.forEach((line, lIdx) => {
      ctx.fillText(line, cx + cardW / 2, imgY + imgH + 30 + lIdx * 21);
    });
    ctx.restore();
  });

  drawPosterFooterGrass(ctx, W, H, [flashCards.closingSlogan], 'map');

  return canvas;
}

/* ============================================================================
 * 2. FULL-COLOR ILLUSTRATED LKPD POSTER RENDERER (900x1272 A4 Portrait)
 * ============================================================================ */
export async function renderLkpdPosterToCanvas(
  docData: GeneratedModulAjar
): Promise<HTMLCanvasElement> {
  const W = 900;
  const H = 1272;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D tidak tersedia.');

  const preloadedImages = await preloadPosterArtworks();
  const { poster } = docData.lkpd;

  // Soft sunny backdrop
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#7DD3FC');
  bg.addColorStop(0.18, '#E0F2FE');
  bg.addColorStop(0.88, '#F8FAFC');
  bg.addColorStop(1, '#ECFDF5');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Header Storybook Campus Artwork
  const lkpdHeaderSpec = POSTER_HEADER_ARTWORKS.lkpdHeader;
  const lkpdHeaderImg = preloadedImages.get(lkpdHeaderSpec.src);
  const lkpdHeaderH = 186;
  if (lkpdHeaderImg && lkpdHeaderImg.width > 0 && lkpdHeaderImg.height > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, lkpdHeaderH);
    ctx.clip();
    const scale = Math.max(W / lkpdHeaderImg.width, lkpdHeaderH / lkpdHeaderImg.height);
    const dw = lkpdHeaderImg.width * scale;
    const dh = lkpdHeaderImg.height * scale;
    ctx.drawImage(lkpdHeaderImg, (W - dw) / 2, lkpdHeaderH - dh, dw, dh);
    ctx.restore();
    ctx.fillStyle = '#4ADE80';
    ctx.fillRect(0, lkpdHeaderH - 4, W, 4);
  } else {
    ctx.fillStyle = '#4ADE80';
    ctx.fillRect(0, 148, W, 38);
    [
      { x: 64, isGirl: false },
      { x: 136, isGirl: true },
    ].forEach((m) => {
      ctx.fillStyle = '#FFFFFF';
      roundRectPath(ctx, m.x - 22, 118, 44, 48, 8);
      ctx.fill();
      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(m.x - 4, 122, 8, 30);
      drawChildHead(ctx, m.x, 90, 23, { isGirl: m.isGirl });
    });
  }

  // Right Signpost (NO Study with Mr. Tobing watermark!)
  ctx.fillStyle = '#78350F';
  ctx.fillRect(W - 102, 140, 10, 42);
  ctx.fillStyle = '#D97706';
  roundRectPath(ctx, W - 156, 86, 118, 58, 10);
  ctx.fill();
  ctx.strokeStyle = '#78350F';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 13px sans-serif';
  poster.signpostLines.forEach((line, i) => {
    ctx.fillText(line, W - 97, 106 + i * 16);
  });

  // Wooden Banner Center
  drawWoodenBanner(
    ctx,
    220,
    18,
    460,
    112,
    poster.bannerHeader,
    poster.heroKeyword,
    poster.missionSubtitle,
    false
  );

  // Student Identity Card
  const idX = 34;
  const idY = 198;
  const idW = W - 68;
  const idH = 98;
  roundRectPath(ctx, idX, idY, idW, idH, 18);
  ctx.fillStyle = '#FFFDF7';
  ctx.fill();
  ctx.setLineDash([7, 5]);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#3B82F6';
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 16px sans-serif';
  ctx.fillText('Nama Kelompok : ........................................................', idX + 22, idY + 30);
  ctx.fillText(`Kelas / Fase  : ${docData.input.grade} (    ) · ${docData.faseLabel}`, idX + 490, idY + 30);
  ctx.fillText('Anggota           : ........................................................', idX + 22, idY + 58);
  ctx.fillText('Tanggal         : .........................................', idX + 490, idY + 58);

  ctx.fillStyle = '#475569';
  ctx.font = '700 13.5px sans-serif';
  ctx.fillText(
    `Mapel: ${docData.subject.shortName} · Semester ${docData.input.semester} · Elemen: ${docData.input.elemen}`,
    idX + 22,
    idY + 84
  );

  // SECTION 1 BAR
  const s1Y = 314;
  ctx.fillStyle = '#2563EB';
  roundRectPath(ctx, 70, s1Y + 4, W - 104, 42, 21);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(58, s1Y + 25, 24, 0, Math.PI * 2);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();
  ctx.fillStyle = '#0B3B75';
  ctx.font = '900 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('1', 58, s1Y + 33);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 21px sans-serif';
  ctx.fillText(poster.section1Title.slice(0, 56), 98, s1Y + 32);

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 15px sans-serif';
  ctx.fillText(poster.section1Instruction, 44, s1Y + 68);

  // Section 1 Table (Left) + Mascot & Cloud Bubble (Right)
  const t1X = 34;
  const t1Y = s1Y + 82;
  const t1W = 626;
  const t1HeadH = 38;
  const t1RowH = 104;
  roundRectPath(ctx, t1X, t1Y, t1W, t1HeadH + t1RowH * 3, 16);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#0EA5E9';
  ctx.stroke();

  // Table 1 Header
  ctx.save();
  roundRectPath(ctx, t1X, t1Y, t1W, t1HeadH + t1RowH * 3, 16);
  ctx.clip();
  ctx.fillStyle = '#FEF08A';
  ctx.fillRect(t1X, t1Y, t1W, t1HeadH);
  ctx.strokeStyle = '#0EA5E9';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(t1X, t1Y + t1HeadH);
  ctx.lineTo(t1X + t1W, t1Y + t1HeadH);
  ctx.moveTo(t1X + 168, t1Y);
  ctx.lineTo(t1X + 168, t1Y + t1HeadH + t1RowH * 3);
  ctx.moveTo(t1X + 388, t1Y);
  ctx.lineTo(t1X + 388, t1Y + t1HeadH + t1RowH * 3);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#0F172A';
  ctx.font = '900 15px sans-serif';
  ctx.fillText(poster.section1Headers[0].slice(0, 18), t1X + 84, t1Y + 24);
  ctx.fillText(poster.section1Headers[1].slice(0, 20), t1X + 278, t1Y + 24);
  ctx.fillText(poster.section1Headers[2].slice(0, 24), t1X + 507, t1Y + 24);

  poster.section1Rows.forEach((row, rIdx) => {
    const ry = t1Y + t1HeadH + rIdx * t1RowH;
    if (rIdx > 0) {
      ctx.strokeStyle = '#BAE6FD';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(t1X, ry);
      ctx.lineTo(t1X + t1W, ry);
      ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 14.5px sans-serif';
    const cLines = wrapText(ctx, row.conceptTitle, 148).slice(0, 3);
    cLines.forEach((cl, ci) => ctx.fillText(cl, t1X + 84, ry + 42 + ci * 18));

    // Mini Illustration inside col 2
    drawMiniSceneCanvas(ctx, row.iconKind, t1X + 206, ry + 10, 144, 84, preloadedImages);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#334155';
    ctx.font = '700 13.5px sans-serif';
    const eLines = wrapText(ctx, row.shortExplanation, 212).slice(0, 4);
    eLines.forEach((el, ei) => ctx.fillText(el, t1X + 400, ry + 32 + ei * 18));
  });
  ctx.restore();

  // Right Cloud Bubble & Boy Mascot
  roundRectPath(ctx, 676, s1Y + 90, 192, 92, 22);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#38BDF8';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#0B3B75';
  ctx.font = '800 14px sans-serif';
  const bubbleLines = wrapText(ctx, poster.speechBubbleText, 168).slice(0, 4);
  bubbleLines.forEach((bl, bi) => ctx.fillText(bl, 772, s1Y + 120 + bi * 18));

  ctx.fillStyle = '#FFFFFF';
  roundRectPath(ctx, 738, s1Y + 258, 68, 72, 12);
  ctx.fill();
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#DC2626';
  ctx.fillRect(768, s1Y + 266, 8, 42);
  drawChildHead(ctx, 772, s1Y + 226, 28);

  // SECTION 2 BAR
  const s2Y = 768;
  ctx.fillStyle = '#16A34A';
  roundRectPath(ctx, 70, s2Y + 4, W - 104, 42, 21);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(58, s2Y + 25, 24, 0, Math.PI * 2);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();
  ctx.fillStyle = '#065F46';
  ctx.font = '900 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('2', 58, s2Y + 33);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 21px sans-serif';
  ctx.fillText(poster.section2Title.slice(0, 56), 98, s2Y + 32);

  ctx.fillStyle = '#0F172A';
  ctx.font = '800 15px sans-serif';
  ctx.fillText(poster.section2Instruction, 44, s2Y + 68);

  // Dashed Outer Case Container
  const cBoxY = s2Y + 80;
  roundRectPath(ctx, 34, cBoxY, W - 68, 282, 18);
  ctx.fillStyle = '#FFFDF7';
  ctx.fill();
  ctx.setLineDash([7, 5]);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#84CC16';
  ctx.stroke();
  ctx.setLineDash([]);

  // Section 2 Table
  const t2X = 48;
  const t2Y = cBoxY + 12;
  const t2W = W - 96;
  const t2HeadH = 42;
  const t2RowH = 72;
  ctx.save();
  roundRectPath(ctx, t2X, t2Y, t2W, t2HeadH + t2RowH * 3, 12);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.clip();

  ctx.fillStyle = '#BBF7D0';
  ctx.fillRect(t2X, t2Y, t2W, t2HeadH);

  const colXs = [t2X + 54, t2X + 382, t2X + 592];
  ctx.strokeStyle = '#22C55E';
  ctx.lineWidth = 1.5;
  colXs.forEach((cx) => {
    ctx.beginPath();
    ctx.moveTo(cx, t2Y);
    ctx.lineTo(cx, t2Y + t2HeadH + t2RowH * 3);
    ctx.stroke();
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = '#064E3B';
  ctx.font = '900 13.5px sans-serif';
  ctx.fillText(poster.section2Headers[0], t2X + 27, t2Y + 26);
  ctx.fillText(poster.section2Headers[1].slice(0, 28), t2X + 218, t2Y + 26);
  ctx.fillText(poster.section2Headers[2].slice(0, 24), t2X + 487, t2Y + 26);
  ctx.fillText(poster.section2Headers[3].slice(0, 24), t2X + 698, t2Y + 26);

  poster.section2Rows.forEach((row, rIdx) => {
    const ry = t2Y + t2HeadH + rIdx * t2RowH;
    ctx.strokeStyle = '#CBD5E1';
    ctx.beginPath();
    ctx.moveTo(t2X, ry);
    ctx.lineTo(t2X + t2W, ry);
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 15px sans-serif';
    ctx.fillText(row.no, t2X + 27, ry + 42);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#1E293B';
    ctx.font = '700 13.5px sans-serif';
    const qLines = wrapText(ctx, row.casePrompt, 304).slice(0, 3);
    qLines.forEach((ql, qi) => ctx.fillText(ql, t2X + 66, ry + 28 + qi * 18));

    // Dotted fill-in lines in Cols 3 & 4
    ctx.fillStyle = '#64748B';
    ctx.font = '700 14px sans-serif';
    ctx.fillText('......................................', t2X + 394, ry + 32);
    ctx.fillText('......................................', t2X + 394, ry + 56);
    ctx.fillText('......................................', t2X + 604, ry + 32);
    ctx.fillText('......................................', t2X + 604, ry + 56);
  });
  ctx.restore();

  roundRectPath(ctx, t2X, t2Y, t2W, t2HeadH + t2RowH * 3, 12);
  ctx.strokeStyle = '#22C55E';
  ctx.lineWidth = 2;
  ctx.stroke();

  drawPosterFooterGrass(ctx, W, H, poster.closingSlogan.split('\n'), 'thumbs-up');

  return canvas;
}
