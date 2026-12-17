import { GeneratedModulAjar, LkpdVisualSceneId } from './modulAjarGenerator';

function roundRect(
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

function drawBadgeText(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  text: string,
  fill: string,
  stroke: string,
  textColor: string,
  font = '800 18px sans-serif'
) {
  ctx.save();
  roundRect(ctx, x, y, w, h, 12);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = stroke;
  ctx.stroke();
  ctx.fillStyle = textColor;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2);
  ctx.restore();
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string
) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 14 * Math.cos(angle - Math.PI / 6), y2 - 14 * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - 14 * Math.cos(angle + Math.PI / 6), y2 - 14 * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function renderLkpdIllustrationToCanvas(docData: GeneratedModulAjar): HTMLCanvasElement {
  const W = 960;
  const H = 345;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D tidak tersedia.');

  const scene: LkpdVisualSceneId = docData.lkpd.visualSceneId;
  const { primaryHex, secondaryHex } = docData.subject.palette;

  const skyGrad = ctx.createLinearGradient(0, 0, 0, H);
  skyGrad.addColorStop(0, '#BAE6FD');
  skyGrad.addColorStop(1, '#EFF6FF');

  if (scene === 'ipas-plant') {
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(138, 82, 42, 0, Math.PI * 2);
    ctx.fill();
    drawArrow(ctx, 185, 102, 360, 162, '#F59E0B');

    ctx.fillStyle = '#92400E';
    ctx.fillRect(0, 264, W, 81);
    ctx.fillStyle = '#16A34A';
    ctx.fillRect(0, 260, W, 16);

    ctx.strokeStyle = '#FDE68A';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(480, 270);
    ctx.quadraticCurveTo(440, 305, 405, 326);
    ctx.moveTo(480, 270);
    ctx.lineTo(484, 330);
    ctx.moveTo(480, 270);
    ctx.quadraticCurveTo(525, 305, 558, 324);
    ctx.stroke();

    ctx.strokeStyle = '#15803D';
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(480, 270);
    ctx.lineTo(480, 118);
    ctx.stroke();

    ctx.save();
    ctx.translate(414, 188);
    ctx.rotate(-0.35);
    ctx.fillStyle = '#22C55E';
    ctx.beginPath();
    ctx.ellipse(0, 0, 58, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(546, 168);
    ctx.rotate(0.32);
    ctx.fillStyle = '#16A34A';
    ctx.beginPath();
    ctx.ellipse(0, 0, 62, 27, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.arc(480, 95, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(480, 95, 16, 0, Math.PI * 2);
    ctx.fill();

    drawBadgeText(ctx, 635, 72, 250, 50, 'Hasil: O₂ + Glukosa', '#FFFFFF', '#0284C7', '#0369A1');
    drawBadgeText(ctx, 78, 206, 224, 44, 'Akar Serap Air', '#FFFFFF', '#15803D', '#14532D');
    drawBadgeText(ctx, 648, 192, 226, 44, 'Daun: Fotosintesis', '#FEF9C3', '#CA8A04', '#854D0E');
  } else if (scene === 'ipas-water') {
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(144, 78, 42, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.moveTo(615, 276);
    ctx.lineTo(780, 114);
    ctx.lineTo(960, 276);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#0284C7';
    ctx.fillRect(0, 264, 570, 81);
    ctx.fillStyle = '#22C55E';
    ctx.fillRect(540, 272, 420, 73);

    drawArrow(ctx, 210, 240, 210, 130, '#EA580C');
    drawArrow(ctx, 300, 240, 300, 130, '#EA580C');

    ctx.fillStyle = '#FFFFFF';
    [360, 402, 446, 706, 754, 800].forEach((cx, idx) => {
      ctx.beginPath();
      ctx.arc(cx, idx < 3 ? 82 : 72, 36, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.strokeStyle = '#0369A1';
    ctx.lineWidth = 4;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(702 + i * 38, 122);
      ctx.lineTo(692 + i * 38, 150);
      ctx.stroke();
    }

    drawBadgeText(ctx, 66, 154, 195, 42, '1. Evaporasi', '#FFF7ED', '#EA580C', '#9A3412');
    drawBadgeText(ctx, 312, 132, 216, 42, '2. Kondensasi', '#FFFFFF', '#0284C7', '#0369A1');
    drawBadgeText(ctx, 636, 172, 236, 42, '3. Presipitasi', '#ECFDF5', '#15803D', '#14532D');
  } else if (scene === 'ipas-space') {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FEF08A';
    [
      [66, 50], [210, 38], [345, 78], [525, 42], [690, 60], [875, 48], [795, 276],
    ].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.strokeStyle = '#64748B';
    ctx.setLineDash([7, 6]);
    ctx.lineWidth = 2;
    [172, 290, 425].forEach((rx, i) => {
      ctx.beginPath();
      ctx.ellipse(215 + i * 65, 172, rx, 92 + i * 30, 0, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(144, 172, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(144, 172, 46, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0284C7';
    ctx.beginPath();
    ctx.arc(534, 216, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#22C55E';
    ctx.beginPath();
    ctx.arc(528, 212, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(780, 144, 68, 16, -0.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#FDBA74';
    ctx.beginPath();
    ctx.arc(780, 144, 32, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#BAE6FD';
    ctx.font = '800 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Bumi & Bulan', 534, 282);
    ctx.fillStyle = '#FEF08A';
    ctx.fillText('Saturnus', 780, 212);
  } else if (scene === 'ipas-ecosystem') {
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#22C55E';
    ctx.fillRect(0, 260, W, 85);

    const nodes = [
      { x: 60, t: '1. Produsen', bg: '#DCFCE7', st: '#15803D', c: '#16A34A' },
      { x: 288, t: '2. Konsumen I', bg: '#FEF9C3', st: '#CA8A04', c: '#EAB308' },
      { x: 516, t: '3. Konsumen II', bg: '#FFEDD5', st: '#EA580C', c: '#F97316' },
      { x: 744, t: '4. Pengurai', bg: '#E0F2FE', st: '#0284C7', c: '#0284C7' },
    ];
    nodes.forEach((n, idx) => {
      roundRect(ctx, n.x, 108, 176, 138, 18);
      ctx.fillStyle = n.bg;
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = n.st;
      ctx.stroke();

      ctx.fillStyle = n.c;
      ctx.beginPath();
      ctx.arc(n.x + 88, 158, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(String(idx + 1), n.x + 88, 166);
      ctx.fillStyle = '#0F172A';
      ctx.font = '800 17px sans-serif';
      ctx.fillText(n.t, n.x + 88, 216);

      if (idx < 3) drawArrow(ctx, n.x + 180, 176, n.x + 224, 176, '#0F172A');
    });
  } else if (scene === 'ipas-experiment') {
    ctx.fillStyle = '#EFF6FF';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(0, 264, W, 81);
    ctx.fillStyle = '#64748B';
    ctx.fillRect(0, 258, W, 10);

    ctx.fillStyle = '#BAE6FD';
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(180, 96);
    ctx.lineTo(226, 96);
    ctx.lineTo(268, 242);
    ctx.lineTo(138, 242);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    roundRect(ctx, 342, 132, 114, 114, 10);
    ctx.fillStyle = '#DCFCE7';
    ctx.fill();
    ctx.strokeStyle = '#16A34A';
    ctx.stroke();
    ctx.fillStyle = '#22C55E';
    ctx.fillRect(346, 184, 106, 58);

    ctx.fillStyle = '#FEF9C3';
    ctx.strokeStyle = '#EA580C';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(578, 144, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#7C2D12';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(614, 180);
    ctx.lineTo(664, 230);
    ctx.stroke();

    roundRect(ctx, 770, 68, 28, 144, 14);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(784, 222, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(778, 114, 12, 102);

    drawBadgeText(ctx, 96, 280, 768, 44, 'Amati Fenomena · Catat Data Pengukuran · Simpulkan Hasil Uji', '#FFFFFF', primaryHex, primaryHex);
  } else if (scene === 'mtk-geometry') {
    ctx.fillStyle = '#EFF6FF';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#DBEAFE';
    ctx.lineWidth = 1.5;
    for (let x = 0; x < W; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y < H; y += 58) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }

    // Cube
    ctx.strokeStyle = '#C2410C';
    ctx.lineWidth = 3.5;
    ctx.fillStyle = '#FDBA74';
    ctx.beginPath();
    ctx.moveTo(156, 102);
    ctx.lineTo(246, 66);
    ctx.lineTo(336, 102);
    ctx.lineTo(246, 138);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FB923C';
    ctx.beginPath();
    ctx.moveTo(156, 102);
    ctx.lineTo(246, 138);
    ctx.lineTo(246, 246);
    ctx.lineTo(156, 210);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#EA580C';
    ctx.beginPath();
    ctx.moveTo(336, 102);
    ctx.lineTo(246, 138);
    ctx.lineTo(246, 246);
    ctx.lineTo(336, 210);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#9A3412';
    ctx.font = '800 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Kubus (6 Sisi · 12 Rusuk)', 246, 288);

    // Triangle
    ctx.fillStyle = '#4ADE80';
    ctx.strokeStyle = '#15803D';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(522, 72);
    ctx.lineTo(424, 236);
    ctx.lineTo(620, 236);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#DC2626';
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.moveTo(522, 58);
    ctx.lineTo(522, 254);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#14532D';
    ctx.fillText('Segitiga & Simetri', 522, 288);

    // Net
    const netSquares = [
      [748, 78, '#60A5FA'],
      [698, 128, '#93C5FD'],
      [748, 128, '#3B82F6'],
      [798, 128, '#93C5FD'],
      [748, 178, '#60A5FA'],
      [748, 228, '#BFDBFE'],
    ] as const;
    netSquares.forEach(([sx, sy, col]) => {
      ctx.fillStyle = col;
      ctx.fillRect(sx, sy, 50, 50);
      ctx.strokeStyle = '#1D4ED8';
      ctx.lineWidth = 3;
      ctx.strokeRect(sx, sy, 50, 50);
    });
    ctx.fillStyle = '#1E3A8A';
    ctx.fillText('Jaring-Jaring 3D', 773, 308);
  } else if (scene === 'mtk-measure') {
    ctx.fillStyle = '#FFFBEB';
    ctx.fillRect(0, 0, W, H);
    roundRect(ctx, 54, 64, 428, 66, 8);
    ctx.fillStyle = '#FACC15';
    ctx.fill();
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0284C7';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.arc(266, 248, 62, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(266, 248);
    ctx.lineTo(266, 206);
    ctx.stroke();
    ctx.strokeStyle = '#EA580C';
    ctx.beginPath();
    ctx.moveTo(266, 248);
    ctx.lineTo(304, 248);
    ctx.stroke();

    ctx.fillStyle = '#BAE6FD';
    ctx.strokeStyle = '#0369A1';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(716, 264, 166, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0369A1';
    ctx.font = '800 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Penggaris · Jam · Busur Derajat (0°–180°)', 480, 326);
  } else if (scene === 'mtk-data') {
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(84, 56);
    ctx.lineTo(84, 266);
    ctx.lineTo(492, 266);
    ctx.stroke();
    [
      [118, 108, '#0284C7'],
      [204, 176, '#16A34A'],
      [290, 140, '#F59E0B'],
      [376, 195, '#EC4899'],
    ].forEach(([bx, bh, col]) => {
      roundRect(ctx, Number(bx), 266 - Number(bh), 56, Number(bh), 7);
      ctx.fillStyle = String(col);
      ctx.fill();
    });

    ctx.fillStyle = '#38BDF8';
    ctx.beginPath();
    ctx.arc(645, 168, 76, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.moveTo(645, 168);
    ctx.arc(645, 168, 76, -Math.PI / 2, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#22C55E';
    ctx.beginPath();
    ctx.moveTo(645, 168);
    ctx.arc(645, 168, 76, 0, (Math.PI * 2) / 3);
    ctx.closePath();
    ctx.fill();

    roundRect(ctx, 782, 110, 100, 100, 18);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#6D28D9';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    [
      [810, 138], [854, 138], [832, 160], [810, 182], [854, 182],
    ].forEach(([dx, dy]) => {
      ctx.fillStyle = '#6D28D9';
      ctx.beginPath();
      ctx.arc(dx, dy, 8, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.fillStyle = '#1E3A8A';
    ctx.font = '800 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Diagram Batang · Diagram Lingkaran · Peluang', 480, 314);
  } else if (scene === 'mtk-number' || scene === 'mtk-algebra') {
    ctx.fillStyle = '#EFF6FF';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#1D4ED8';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(172, 138, 68, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3B82F6';
    ctx.beginPath();
    ctx.moveTo(172, 138);
    ctx.arc(172, 138, 68, -Math.PI / 2, Math.PI / 2);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#EA580C';
    ctx.beginPath();
    ctx.arc(382, 138, 68, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.moveTo(382, 138);
    ctx.arc(382, 138, 68, -Math.PI / 2, Math.PI);
    ctx.closePath();
    ctx.fill();

    drawBadgeText(ctx, 526, 66, 118, 134, '100', '#DCFCE7', '#15803D', '#15803D', '900 32px sans-serif');
    drawBadgeText(ctx, 664, 88, 102, 112, '10', '#FEF9C3', '#CA8A04', '#B45309', '900 28px sans-serif');
    drawBadgeText(ctx, 786, 112, 98, 88, '1', '#FFEDD5', '#EA580C', '#C2410C', '900 26px sans-serif');

    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(72, 294);
    ctx.lineTo(888, 294);
    ctx.stroke();
    for (let i = 0; i <= 5; i++) {
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.arc(114 + i * 144, 294, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (scene === 'bindo-listen-speak' || scene === 'bindo-read-write') {
    ctx.fillStyle = '#FFFBEB';
    ctx.fillRect(0, 0, W, H);
    roundRect(ctx, 132, 74, 332, 198, 14);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#7C2D12';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    roundRect(ctx, 464, 74, 332, 198, 14);
    ctx.fillStyle = '#FEFCE8';
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FDE047';
    ctx.fillRect(168, 114, 248, 22);
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 6;
    [162, 190, 218].forEach((ly) => {
      ctx.beginPath();
      ctx.moveTo(168, ly);
      ctx.lineTo(410, ly);
      ctx.stroke();
    });
    drawBadgeText(ctx, 504, 134, 250, 56, 'Ide Pokok & EYD V', '#CCFBF1', '#0F766E', '#115E59');
    drawBadgeText(ctx, 504, 202, 250, 44, '5W + 1H · Bicara Santun', '#FFF7ED', '#EA580C', '#9A3412');
  } else if (scene === 'pkn-garuda' || scene === 'pkn-rights' || scene === 'pkn-diversity') {
    ctx.fillStyle = scene === 'pkn-diversity' ? skyGrad : '#FEF2F2';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#991B1B';
    ctx.fillRect(0, 0, W, 84);
    ctx.fillStyle = '#FEF08A';
    ctx.font = '900 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      scene === 'pkn-rights'
        ? 'KESEIMBANGAN HAK, KEWAJIBAN & NORMA'
        : scene === 'pkn-diversity'
          ? 'BHINNEKA TUNGGAL IKA · NEGARA KESATUAN RI'
          : '5 SILA PANCASILA & GOTONG ROYONG',
      W / 2,
      50
    );

    const medals = [
      ['1', 'Ketuhanan', '#FACC15', '#0F172A'],
      ['2', 'Kemanusiaan', '#DC2626', '#FFFFFF'],
      ['3', 'Persatuan', '#16A34A', '#FFFFFF'],
      ['4', 'Musyawarah', '#EA580C', '#FFFFFF'],
      ['5', 'Keadilan', '#1D4ED8', '#FFFFFF'],
    ] as const;
    medals.forEach(([num, lbl, bg, fg], idx) => {
      const cx = 124 + idx * 178;
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(cx, 186, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = fg;
      ctx.font = '900 26px sans-serif';
      ctx.fillText(num, cx, 195);
      drawBadgeText(ctx, cx - 68, 258, 136, 40, lbl, '#FFFFFF', bg, '#0F172A', '800 16px sans-serif');
    });
  } else if (scene === 'seni-visual' || scene === 'seni-music-dance') {
    ctx.fillStyle = '#FAF5FF';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#FDE68A';
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.ellipse(246, 174, 168, 110, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    [
      [170, 122, '#EF4444'],
      [246, 102, '#FACC15'],
      [324, 126, '#2563EB'],
      [336, 198, '#16A34A'],
      [258, 232, '#9333EA'],
    ].forEach(([cx, cy, col]) => {
      ctx.fillStyle = String(col);
      ctx.beginPath();
      ctx.arc(Number(cx), Number(cy), 24, 0, Math.PI * 2);
      ctx.fill();
    });

    roundRect(ctx, 504, 52, 384, 240, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#6D28D9';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.fillStyle = '#FBCFE8';
    ctx.beginPath();
    ctx.arc(696, 158, 68, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8B5CF6';
    ctx.beginPath();
    ctx.arc(696, 158, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#6D28D9';
    ctx.font = '800 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Kreativitas Warna, Batik, Musik & Tari', 696, 266);
  } else {
    // PJOK & fallback social
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#16A34A';
    ctx.fillRect(0, 206, W, 139);
    ctx.fillStyle = '#EA580C';
    ctx.fillRect(0, 272, W, 73);
    ctx.strokeStyle = '#FFFFFF';
    ctx.setLineDash([14, 12]);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 308);
    ctx.lineTo(W, 308);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(696, 182, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    drawBadgeText(
      ctx,
      62,
      54,
      440,
      54,
      docData.lkpd.visualTitle.slice(0, 42),
      '#FFFFFF',
      secondaryHex,
      primaryHex,
      '800 17px sans-serif'
    );
  }

  return canvas;
}
