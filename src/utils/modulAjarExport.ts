import { jsPDF } from 'jspdf';
import {
  AlignmentType,
  BorderStyle,
  Document,
  HeadingLevel,
  ImageRun,
  Packer,
  PageBreak,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { GeneratedModulAjar } from './modulAjarGenerator';
import { renderLkpdIllustrationToCanvas } from './lkpdIllustrations';
import { renderFlashCardSheetToCanvas, renderLkpdPosterToCanvas } from './posterCanvasRenderer';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Gagal memuat gambar latar cover.'));
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapCanvasLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [text];
}

export async function renderModulCoverToCanvas(
  docData: GeneratedModulAjar,
  backdropSrc: string
): Promise<HTMLCanvasElement> {
  const W = 900;
  const H = 1272; // Exact A4 portrait ratio (210:297)
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D tidak tersedia.');

  const { input, subject, faseLabel, gradeAndFaseText } = docData;

  // 1. Background illustration (cover fit)
  const bg = await loadImage(backdropSrc);
  const scale = Math.max(W / bg.width, H / bg.height);
  const drawW = bg.width * scale;
  const drawH = bg.height * scale;
  ctx.drawImage(bg, (W - drawW) / 2, (H - drawH) / 2, drawW, drawH);

  // Top readability veil over sky so title stands out crisply
  const topScrim = ctx.createLinearGradient(0, 0, 0, 420);
  topScrim.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  topScrim.addColorStop(0.65, 'rgba(255, 255, 255, 0.38)');
  topScrim.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = topScrim;
  ctx.fillRect(0, 0, W, 420);

  // 2. Top-right Motto Corner Card
  ctx.save();
  drawRoundedRect(ctx, W - 210, 18, 186, 126, 16);
  ctx.fillStyle = 'rgba(255, 251, 235, 0.94)';
  ctx.shadowColor = 'rgba(15, 23, 42, 0.18)';
  ctx.shadowBlur = 12;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 2;
  ctx.strokeStyle = subject.palette.accentHex;
  ctx.stroke();

  // Mini circular badge at top of corner card with custom subject graphic
  ctx.beginPath();
  ctx.arc(W - 117, 50, 22, 0, Math.PI * 2);
  ctx.fillStyle = subject.palette.secondaryHex;
  ctx.fill();
  ctx.save();
  ctx.translate(W - 117, 50);
  ctx.strokeStyle = '#FFFFFF';
  ctx.fillStyle = '#FFFFFF';
  ctx.lineWidth = 2;
  if (input.subjectId === 'ipas') {
    ctx.beginPath();
    ctx.arc(0, 0, 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, 5, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (input.subjectId === 'matematika') {
    ctx.beginPath();
    ctx.moveTo(-9, 9);
    ctx.lineTo(-9, -9);
    ctx.lineTo(9, 9);
    ctx.closePath();
    ctx.stroke();
  } else if (input.subjectId === 'bahasa-indonesia') {
    ctx.beginPath();
    ctx.moveTo(-10, -7);
    ctx.lineTo(0, -4);
    ctx.lineTo(10, -7);
    ctx.lineTo(10, 7);
    ctx.lineTo(0, 10);
    ctx.lineTo(-10, 7);
    ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(0, 10);
    ctx.stroke();
  } else if (input.subjectId === 'pancasila') {
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.lineTo(10, -6);
    ctx.lineTo(8, 5);
    ctx.lineTo(0, 12);
    ctx.lineTo(-8, 5);
    ctx.lineTo(-10, -6);
    ctx.closePath();
    ctx.stroke();
  } else if (input.subjectId === 'seni-budaya') {
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0.3, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-4, -3, 2, 0, Math.PI * 2);
    ctx.arc(3, -4, 2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, 10, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-6, -4);
    ctx.lineTo(6, 4);
    ctx.moveTo(6, -4);
    ctx.lineTo(-6, 4);
    ctx.stroke();
  }
  ctx.restore();

  ctx.fillStyle = '#1E293B';
  ctx.font = '700 13px sans-serif';
  subject.mottoLines.forEach((line, i) => {
    ctx.fillText(line, W - 117, 92 + i * 18);
  });
  ctx.restore();

  // 3. Top Pill Badge ("PERANGKAT AJAR" / "MODUL AJAR")
  ctx.save();
  drawRoundedRect(ctx, W / 2 - 150, 48, 300, 48, 24);
  ctx.fillStyle = subject.palette.primaryHex;
  ctx.shadowColor = 'rgba(0,0,0,0.22)';
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(docData.formatMeta.coverTopPill, W / 2, 80);
  ctx.restore();

  // 4. Giant Dual-Color Headline (RPP Merdeka / Kurikulum Merdeka / Deep Learning)
  ctx.save();
  const hFirst = docData.formatMeta.headlineFirst;
  const hSecond = docData.formatMeta.headlineSecond;
  const headlineFontSize = (hFirst + hSecond).length > 15 ? 64 : 76;
  ctx.font = `900 ${headlineFontSize}px sans-serif`;
  const deepW = ctx.measureText(hFirst).width;
  const learnW = ctx.measureText(hSecond).width;
  const totalTitleW = deepW + learnW;
  const startX = W / 2 - totalTitleW / 2;

  ctx.lineJoin = 'round';
  ctx.lineWidth = 13;
  ctx.strokeStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(15, 23, 42, 0.25)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;

  ctx.textAlign = 'left';
  ctx.strokeText(hFirst, startX, 172);
  ctx.strokeText(hSecond, startX + deepW, 172);
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;

  ctx.fillStyle = subject.palette.primaryHex;
  ctx.fillText(hFirst, startX, 172);
  ctx.fillStyle = subject.palette.headlineSecondHex;
  ctx.fillText(hSecond, startX + deepW, 172);
  ctx.restore();

  // 5. Tri-Badges dynamically per format
  const pillItems = docData.formatMeta.coverPills;
  const pillWidths = pillItems.map((p) => Math.max(128, p.label.length * 11 + 42));
  const totalPillSpan = pillWidths.reduce((acc, w) => acc + w, 0) + 28;
  let pillCursorX = W / 2 - totalPillSpan / 2;
  pillItems.forEach((pill, i) => {
    const pw = pillWidths[i];
    ctx.save();
    drawRoundedRect(ctx, pillCursorX, 196, pw, 38, 19);
    ctx.fillStyle = pill.colorHex;
    ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = '#FFFFFF';
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 17px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(pill.label, pillCursorX + pw / 2, 221);
    ctx.restore();
    pillCursorX += pw + 14;
  });

  // 6. Subject Ribbon Banner
  ctx.save();
  const ribbonY = 252;
  const ribbonH = 92;
  const ribbonW = 680;
  const rx = W / 2 - ribbonW / 2;

  // Ribbon side tails
  ctx.fillStyle = '#072247';
  ctx.beginPath();
  ctx.moveTo(rx - 32, ribbonY + 14);
  ctx.lineTo(rx + 18, ribbonY + 14);
  ctx.lineTo(rx + 18, ribbonY + ribbonH - 8);
  ctx.lineTo(rx - 32, ribbonY + ribbonH - 8);
  ctx.lineTo(rx - 14, ribbonY + ribbonH / 2 + 3);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(rx + ribbonW + 32, ribbonY + 14);
  ctx.lineTo(rx + ribbonW - 18, ribbonY + 14);
  ctx.lineTo(rx + ribbonW - 18, ribbonY + ribbonH - 8);
  ctx.lineTo(rx + ribbonW + 32, ribbonY + ribbonH - 8);
  ctx.lineTo(rx + ribbonW + 14, ribbonY + ribbonH / 2 + 3);
  ctx.closePath();
  ctx.fill();

  drawRoundedRect(ctx, rx, ribbonY, ribbonW, ribbonH, 18);
  ctx.fillStyle = subject.palette.ribbonHex;
  ctx.shadowColor = 'rgba(0,0,0,0.28)';
  ctx.shadowBlur = 12;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();

  const bannerLines = subject.bannerTitle.split('\n');
  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = '800 22px sans-serif';
  ctx.fillText(bannerLines[0], W / 2, ribbonY + 38);
  ctx.fillStyle = '#FEF08A';
  ctx.font = '900 28px sans-serif';
  ctx.fillText(bannerLines[1] ?? '', W / 2, ribbonY + 74);
  ctx.restore();

  // 7. Topic / Materi Warm Parchment Plaque
  ctx.save();
  ctx.font = '800 22px sans-serif';
  const topicLines = wrapCanvasLines(ctx, input.topic, 470).slice(0, 2);
  const plaqueH = topicLines.length > 1 ? 94 : 74;
  const plaqueY = 362;
  drawRoundedRect(ctx, W / 2 - 268, plaqueY, 536, plaqueH, 16);
  ctx.fillStyle = 'rgba(254, 249, 195, 0.96)';
  ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
  ctx.shadowBlur = 10;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#CA8A04';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#0F172A';
  ctx.font = '800 17px sans-serif';
  ctx.fillText('Materi:', W / 2, plaqueY + 25);
  ctx.font = '900 23px sans-serif';
  topicLines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, plaqueY + 53 + idx * 27);
  });
  ctx.restore();

  // 8. Bottom-Left Frosted Cream Identity Card
  const cardX = 36;
  const cardY = 890;
  const cardW = 632;
  const cardH = 342;
  ctx.save();
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 24);
  ctx.fillStyle = 'rgba(255, 253, 245, 0.94)';
  ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
  ctx.shadowBlur = 18;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 3;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.stroke();

  const identityRows: Array<{ label: string; value: string; dotColor: string }> = [
    { label: 'Penyusun', value: input.penyusun, dotColor: '#0284C7' },
    { label: 'Sekolah', value: input.sekolah, dotColor: '#16A34A' },
    { label: 'Tahun Pelajaran', value: input.tahunPelajaran, dotColor: '#EA580C' },
    { label: 'Semester', value: input.semester, dotColor: '#7C3AED' },
    { label: 'Mata Pelajaran', value: subject.name, dotColor: '#0D9488' },
    { label: 'Kelas / Fase Capaian', value: gradeAndFaseText, dotColor: '#CA8A04' },
    { label: 'Materi / Elemen', value: input.topic, dotColor: '#15803D' },
    { label: 'Alokasi Waktu', value: input.alokasiWaktu, dotColor: '#1D4ED8' },
  ];

  identityRows.forEach((row, idx) => {
    const ry = cardY + 34 + idx * 38;
    // Colored icon circle
    ctx.beginPath();
    ctx.arc(cardX + 34, ry - 5, 11, 0, Math.PI * 2);
    ctx.fillStyle = row.dotColor;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(String(idx + 1), cardX + 34, ry - 1);

    // Label & colon
    ctx.textAlign = 'left';
    ctx.fillStyle = '#334155';
    ctx.font = '700 15.5px sans-serif';
    ctx.fillText(row.label, cardX + 58, ry);
    ctx.fillText(':', cardX + 228, ry);

    // Value clipped cleanly
    ctx.fillStyle = '#0F172A';
    ctx.font = '800 15.5px sans-serif';
    let val = row.value;
    while (ctx.measureText(val).width > 368 && val.length > 5) {
      val = `${val.slice(0, -4)}...`;
    }
    ctx.fillText(val, cardX + 244, ry);

    // Hairline row separator
    if (idx < identityRows.length - 1) {
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cardX + 58, ry + 13);
      ctx.lineTo(cardX + cardW - 22, ry + 13);
      ctx.stroke();
    }
  });
  ctx.restore();

  // 9. Bottom-Right Circular Kelas & Fase Seal
  const sealCx = 768;
  const sealCy = 948;
  ctx.save();
  ctx.beginPath();
  ctx.arc(sealCx, sealCy, 84, 0, Math.PI * 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.shadowColor = 'rgba(15, 23, 42, 0.28)';
  ctx.shadowBlur = 14;
  ctx.fill();
  ctx.shadowBlur = 0;

  ctx.beginPath();
  ctx.arc(sealCx, sealCy, 76, 0, Math.PI * 2);
  ctx.fillStyle = subject.palette.primaryHex;
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.font = '800 19px sans-serif';
  ctx.fillText('KELAS', sealCx, sealCy - 30);
  ctx.font = '900 54px sans-serif';
  ctx.fillText(input.grade, sealCx, sealCy + 24);

  // Golden Fase ribbon across bottom of seal
  drawRoundedRect(ctx, sealCx - 74, sealCy + 34, 148, 34, 10);
  ctx.fillStyle = '#FACC15';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#FFFFFF';
  ctx.stroke();
  ctx.fillStyle = '#0F172A';
  ctx.font = '900 18px sans-serif';
  ctx.fillText(faseLabel.toUpperCase(), sealCx, sealCy + 57);
  ctx.restore();

  // 10. Bottom-Right Tilted Motivational Stamp
  ctx.save();
  ctx.translate(772, 1146);
  ctx.rotate(-0.07);
  drawRoundedRect(ctx, -108, -54, 216, 108, 18);
  ctx.fillStyle = subject.palette.primaryHex;
  ctx.shadowColor = 'rgba(0,0,0,0.32)';
  ctx.shadowBlur = 12;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.lineWidth = 2.5;
  ctx.setLineDash([7, 5]);
  ctx.strokeStyle = '#86EFAC';
  ctx.stroke();
  ctx.setLineDash([]);

  const stampLines = subject.motivationalStamp.split('\n');
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 20px sans-serif';
  ctx.fillText(stampLines[0] ?? '', 0, -14);
  ctx.fillStyle = '#FDE047';
  ctx.font = '900 22px sans-serif';
  ctx.fillText(stampLines[1] ?? '', 0, 22);
  ctx.restore();

  return canvas;
}

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function makeSafeFilename(docData: GeneratedModulAjar, ext: string): string {
  const slug = docData.input.topic
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 36);
  return `${docData.formatMeta.filePrefix}_${docData.subject.shortName.replace(/\s+/g, '')}_Kelas${docData.input.grade}_${slug}.${ext}`;
}

export async function exportModulCoverPng(docData: GeneratedModulAjar, backdropSrc: string) {
  const canvas = await renderModulCoverToCanvas(docData, backdropSrc);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal membuat PNG cover.'))), 'image/png');
  });
  triggerDownload(blob, makeSafeFilename(docData, 'png'));
}

export async function exportModulAjarPdf(docData: GeneratedModulAjar, backdropSrc: string) {
  const coverCanvas = await renderModulCoverToCanvas(docData, backdropSrc);
  const coverDataUrl = coverCanvas.toDataURL('image/jpeg', 0.92);

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const W = 210;
  const H = 297;

  // PAGE 1: Full-Bleed Full-Color Cover
  pdf.addImage(coverDataUrl, 'JPEG', 0, 0, W, H, undefined, 'FAST');

  const [pr, pg, pb] = hexToRgb(docData.subject.palette.primaryHex);
  const [sr, sg, sb] = hexToRgb(docData.subject.palette.secondaryHex);
  const [ar, ag, ab] = hexToRgb(docData.subject.palette.accentHex);

  const drawInteriorHeader = (pageNumber: number) => {
    // Decorative pastel border & foliage accent dots
    pdf.setDrawColor(pr, pg, pb);
    pdf.setLineWidth(0.5);
    pdf.rect(8, 8, W - 16, H - 16);

    // Top running strip matching user's interior page reference
    pdf.setFillColor(240, 249, 255);
    pdf.rect(8.5, 8.5, W - 17, 10, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.5);
    pdf.setTextColor(pr, pg, pb);
    const runHeader = `${docData.formatMeta.runningHeaderPrefix} ${docData.subject.shortName.toUpperCase()} – ${docData.input.topic.toUpperCase()} | Kelas ${docData.input.grade} SD – ${docData.faseLabel}`;
    pdf.text(runHeader.slice(0, 105), 12, 14.8);

    // Bottom footer page stamp
    pdf.setFillColor(pr, pg, pb);
    pdf.rect(8.5, H - 15.5, W - 17, 7, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(7.5);
    pdf.text(
      `Mr. T Official Apps · ${docData.formatMeta.label} · Halaman ${pageNumber}`,
      W / 2,
      H - 10.8,
      { align: 'center' }
    );
  };

  // PAGE 2: IDENTITAS & CAPAIAN
  pdf.addPage();
  drawInteriorHeader(2);
  let y = 24;

  // Full-color Hero Title Banner inside Page 2
  pdf.setFillColor(pr, pg, pb);
  pdf.roundedRect(14, y, W - 28, 22, 3, 3, 'F');
  pdf.setFillColor(ar, ag, ab);
  pdf.rect(14, y + 19.5, W - 28, 2.5, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(12);
  pdf.text(docData.formatMeta.interiorHeroTitle, W / 2, y + 8.5, { align: 'center' });
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(254, 240, 138);
  pdf.text(docData.formatMeta.interiorHeroSubtitle, W / 2, y + 15, { align: 'center' });
  y += 28;

  const drawSectionBar = (title: string, r: number, g: number, b: number) => {
    if (y > H - 40) {
      pdf.addPage();
      drawInteriorHeader(pdf.getNumberOfPages());
      y = 24;
    }
    pdf.setFillColor(r, g, b);
    pdf.roundedRect(14, y, W - 28, 8.5, 2, 2, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.5);
    pdf.text(title, 18, y + 5.7);
    y += 11.5;
  };

  drawSectionBar(docData.formatMeta.sectionHeadings.identitas, pr, pg, pb);
  const idRows: Array<[string, string]> = [
    ['Penyusun / Guru', docData.input.penyusun],
    ['Satuan Pendidikan', docData.input.sekolah],
    ['Tahun Pelajaran / Semester', `${docData.input.tahunPelajaran} · Semester ${docData.input.semester}`],
    ['Mata Pelajaran', docData.subject.name],
    ['Kelas / Fase Capaian', docData.gradeAndFaseText],
    ['Elemen Kurikulum', docData.input.elemen ?? '-'],
    ['Materi Pokok', docData.input.topic],
    ['Alokasi Waktu', `${docData.input.alokasiWaktu} · ${docData.input.modelPembelajaran}`],
  ];

  idRows.forEach(([k, v], idx) => {
    if (idx % 2 === 0) {
      pdf.setFillColor(239, 246, 255);
    } else {
      pdf.setFillColor(248, 250, 252);
    }
    pdf.rect(14, y, W - 28, 7.2, 'F');
    pdf.setDrawColor(203, 213, 225);
    pdf.setLineWidth(0.2);
    pdf.rect(14, y, W - 28, 7.2);
    pdf.setTextColor(15, 23, 42);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.5);
    pdf.text(k, 17, y + 4.8);
    pdf.setFont('helvetica', 'normal');
    pdf.text(`: ${v.slice(0, 74)}`, 68, y + 4.8);
    y += 7.2;
  });
  y += 6;

  drawSectionBar(docData.formatMeta.sectionHeadings.capaianTujuan, sr, sg, sb);
  const drawColorBox = (heading: string, lines: string[], tint: [number, number, number], barColor: [number, number, number]) => {
    const wrapped: string[] = [];
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    lines.forEach((l) => {
      const split = pdf.splitTextToSize(l, W - 38) as string[];
      wrapped.push(...split);
    });
    const boxH = 10 + wrapped.length * 4.4;
    if (y + boxH > H - 22) {
      pdf.addPage();
      drawInteriorHeader(pdf.getNumberOfPages());
      y = 24;
    }
    pdf.setFillColor(tint[0], tint[1], tint[2]);
    pdf.roundedRect(14, y, W - 28, boxH, 2, 2, 'F');
    pdf.setFillColor(barColor[0], barColor[1], barColor[2]);
    pdf.roundedRect(14, y, 2.5, boxH, 1, 1, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9);
    pdf.setTextColor(barColor[0], barColor[1], barColor[2]);
    pdf.text(heading, 20, y + 5.5);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    pdf.setTextColor(30, 41, 59);
    wrapped.forEach((wl, idx) => {
      pdf.text(wl, 20, y + 10.5 + idx * 4.4);
    });
    y += boxH + 4;
  };

  drawColorBox('Capaian Pembelajaran (CP)', [docData.capaianPembelajaran], [236, 253, 245], [21, 128, 61]);
  drawColorBox(
    'Tujuan Pembelajaran (TP)',
    docData.tujuanPembelajaran.map((t, i) => `${i + 1}. ${t}`),
    [239, 246, 255],
    [29, 78, 216]
  );
  drawColorBox(
    'Pemahaman Bermakna & Dimensi Profil Pelajar Pancasila',
    [
      docData.pemahamanBermakna,
      `Dimensi Profil Pelajar Pancasila Terpilih: ${
        docData.profilPancasila.length > 0
          ? docData.profilPancasila.join(' · ')
          : 'Belum ada dimensi yang dicentang'
      }`,
    ],
    [254, 249, 195],
    [180, 83, 9]
  );
  drawColorBox(
    'Media Pembelajaran & Sarana Prasarana',
    docData.saranaPrasarana.map((m, i) => `${i + 1}. ${m}`),
    [224, 242, 254],
    [2, 132, 199]
  );
  drawColorBox(
    'Pertanyaan Pemantik',
    docData.pertanyaanPemantik.map((q, i) => `${i + 1}. ${q}`),
    [243, 232, 255],
    [109, 40, 217]
  );

  // PAGE 3: SKENARIO PEMBELAJARAN & ASESMEN
  drawSectionBar(docData.formatMeta.sectionHeadings.skenario, pr, pg, pb);
  for (const step of docData.steps) {
    const [tr, tg, tb] = hexToRgb(step.bgTintHex);
    const [br, bgc, bb] = hexToRgb(step.badgeColorHex);
    drawColorBox(
      `${step.phase} (${step.duration})`,
      step.activities.map((a) => `• ${a}`),
      [tr, tg, tb],
      [br, bgc, bb]
    );
  }

  drawSectionBar(docData.formatMeta.sectionHeadings.asesmen, sr, sg, sb);
  drawColorBox(
    'Rancangan Asesmen',
    [
      `• Diagnostik: ${docData.asesmen.diagnostik}`,
      `• Formatif: ${docData.asesmen.formatif}`,
      `• Sumatif: ${docData.asesmen.sumatif}`,
    ],
    [240, 253, 250],
    [15, 118, 110]
  );

  drawColorBox(
    'Refleksi Guru & Peserta Didik',
    [
      ...docData.refleksiGuru.map((r) => `Guru: ${r}`),
      ...docData.refleksiSiswa.map((r) => `Siswa: ${r}`),
    ],
    [248, 250, 252],
    [pr, pg, pb]
  );

  // TABEL RUBRIK PENILAIAN 4 LEVEL
  const drawRubricTablePdf = () => {
    const tableW = W - 28;
    const colWidths = [34, 37, 37, 37, 37];
    if (y + 52 > H - 22) {
      pdf.addPage();
      drawInteriorHeader(pdf.getNumberOfPages());
      y = 24;
    }
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9);
    pdf.setTextColor(pr, pg, pb);
    pdf.text('Rubrik Penilaian 4 Level (Ketercapaian Tujuan)', 14, y + 4);
    y += 6.5;

    const headLabels = ['Aspek', 'Perlu Bimbingan', 'Cukup', 'Baik', 'Sangat Baik'];
    const headColors: Array<[number, number, number]> = [
      [15, 23, 42],
      [190, 18, 60],
      [217, 119, 6],
      [3, 105, 161],
      [4, 120, 87],
    ];
    let cx = 14;
    headLabels.forEach((lbl, idx) => {
      const [hr, hg, hb] = headColors[idx];
      pdf.setFillColor(hr, hg, hb);
      pdf.rect(cx, y, colWidths[idx], 7.5, 'F');
      pdf.setTextColor(255, 255, 255);
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(7.4);
      pdf.text(lbl, cx + 2, y + 5);
      cx += colWidths[idx];
    });
    y += 7.5;

    docData.rubrik.forEach((row, rIdx) => {
      const cells = [row.aspek, row.perluBimbingan, row.cukup, row.baik, row.sangatBaik];
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(7.1);
      const wrappedCells = cells.map((c, idx) => pdf.splitTextToSize(c, colWidths[idx] - 3) as string[]);
      const maxLines = Math.max(2, ...wrappedCells.map((wc) => Math.min(4, wc.length)));
      const rowH = 3.5 + maxLines * 3.6;

      if (y + rowH > H - 20) {
        pdf.addPage();
        drawInteriorHeader(pdf.getNumberOfPages());
        y = 24;
      }

      let cellX = 14;
      cells.forEach((_, idx) => {
        pdf.setFillColor(rIdx % 2 === 0 ? 255 : 248, rIdx % 2 === 0 ? 255 : 250, rIdx % 2 === 0 ? 255 : 252);
        pdf.setDrawColor(203, 213, 225);
        pdf.rect(cellX, y, colWidths[idx], rowH, 'FD');
        pdf.setFont('helvetica', idx === 0 ? 'bold' : 'normal');
        pdf.setTextColor(idx === 0 ? 15 : 51, idx === 0 ? 23 : 65, idx === 0 ? 42 : 85);
        wrappedCells[idx].slice(0, 4).forEach((line, li) => {
          pdf.text(line, cellX + 1.5, y + 4.3 + li * 3.6);
        });
        cellX += colWidths[idx];
      });
      y += rowH;
    });
    y += 5;
  };
  drawRubricTablePdf();

  drawColorBox(
    'Program Pengayaan & Remedial',
    [
      `• Pengayaan: ${docData.pengayaanRemedial.pengayaan}`,
      `• Remedial: ${docData.pengayaanRemedial.remedial}`,
    ],
    [254, 243, 199],
    [180, 83, 9]
  );

  // LAMPIRAN 1: BAHAN AJAR, GLOSARIUM & DAFTAR PUSTAKA
  drawSectionBar('E. LAMPIRAN 1: BAHAN BACAAN GURU/SISWA, GLOSARIUM & DAFTAR PUSTAKA', pr, pg, pb);
  drawColorBox(
    docData.bahanAjar.ringkasanJudul,
    [
      ...docData.bahanAjar.paragrafInti,
      ...docData.bahanAjar.poinKunci.map((pt, idx) => `${idx + 1}. ${pt}`),
    ],
    [239, 246, 255],
    [29, 78, 216]
  );
  drawColorBox(
    'Glosarium Istilah Penting',
    docData.glosarium.map((g) => `• ${g.istilah}: ${g.arti}`),
    [240, 253, 244],
    [21, 128, 61]
  );
  drawColorBox(
    'Daftar Pustaka Resmi (Kurikulum Merdeka & PGSD UT)',
    docData.daftarPustaka.map((dp, idx) => `${idx + 1}. ${dp}`),
    [248, 250, 252],
    [71, 85, 105]
  );

  // DEDICATED FULL-COLOR POSTER LKPD PAGE
  await renderLkpdPdfPages(pdf, docData);

  // DEDICATED FULL-COLOR 8-CARD FLASH CARD SHEET PAGE
  try {
    const fcCanvas = await renderFlashCardSheetToCanvas(docData);
    const fcDataUrl = fcCanvas.toDataURL('image/jpeg', 0.92);
    pdf.addPage();
    pdf.addImage(fcDataUrl, 'JPEG', 0, 0, W, H, undefined, 'FAST');
  } catch {
    // Fallback skipped if Canvas 2D unavailable
  }

  pdf.save(makeSafeFilename(docData, 'pdf'));
}

async function renderLkpdPdfPages(pdf: jsPDF, docData: GeneratedModulAjar, startOnCurrentPage = false) {
  const W = 210;
  const H = 297;
  const [pr, pg, pb] = hexToRgb(docData.subject.palette.primaryHex);
  const [sr, sg, sb] = hexToRgb(docData.subject.palette.secondaryHex);
  const [ar, ag, ab] = hexToRgb(docData.subject.palette.accentHex);

  if (!startOnCurrentPage) {
    pdf.addPage();
  }

  // Primary Full-Bleed Full-Color Poster LKPD
  try {
    const posterCanvas = await renderLkpdPosterToCanvas(docData);
    const posterDataUrl = posterCanvas.toDataURL('image/jpeg', 0.93);
    pdf.addImage(posterDataUrl, 'JPEG', 0, 0, W, H, undefined, 'FAST');
    return;
  } catch {
    // Fallback below if headless environment lacks 2D Canvas
  }

  const drawLkpdFrame = (pageNum: number) => {
    pdf.setDrawColor(sr, sg, sb);
    pdf.setLineWidth(0.7);
    pdf.rect(8, 8, W - 16, H - 16);

    pdf.setFillColor(255, 247, 237);
    pdf.rect(8.5, 8.5, W - 17, 10, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.5);
    pdf.setTextColor(pr, pg, pb);
    pdf.text(
      `LKPD OTOMATIS · ${docData.subject.shortName.toUpperCase()} · ELEMEN: ${(docData.input.elemen ?? '').toUpperCase()}`.slice(0, 100),
      12,
      14.8
    );

    pdf.setFillColor(sr, sg, sb);
    pdf.rect(8.5, H - 15.5, W - 17, 7, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(7.5);
    pdf.text(
      `Lembar Kerja Peserta Didik · Kelas ${docData.input.grade} (${docData.faseLabel}) · Hal ${pageNum}`,
      W / 2,
      H - 10.8,
      { align: 'center' }
    );
  };

  drawLkpdFrame(pdf.getNumberOfPages());
  let y = 23;

  // LKPD Header Banner
  pdf.setFillColor(pr, pg, pb);
  pdf.roundedRect(14, y, W - 28, 20, 3, 3, 'F');
  pdf.setFillColor(ar, ag, ab);
  pdf.rect(14, y + 17.5, W - 28, 2.5, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(11.5);
  pdf.text(docData.lkpd.judul, W / 2, y + 7.8, { align: 'center' });
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8.5);
  pdf.setTextColor(254, 240, 138);
  pdf.text(docData.lkpd.subjudul.slice(0, 88), W / 2, y + 14, { align: 'center' });
  y += 24;

  // Student Identity Box
  pdf.setFillColor(239, 246, 255);
  pdf.setDrawColor(147, 197, 253);
  pdf.setLineWidth(0.35);
  pdf.roundedRect(14, y, W - 28, 22, 2, 2, 'FD');
  pdf.setTextColor(15, 23, 42);
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8.2);
  pdf.text('Nama Siswa / Kelompok : ..........................................................', 18, y + 6.5);
  pdf.text(`Kelas / Fase  : ${docData.gradeAndFaseText}`, 124, y + 6.5);
  pdf.text(`Mata Pelajaran         : ${docData.subject.shortName}`, 18, y + 12.5);
  pdf.text(`Semester      : ${docData.input.semester}`, 124, y + 12.5);
  pdf.text(`Elemen / Materi        : ${(docData.input.elemen ?? '')} — ${docData.input.topic}`.slice(0, 88), 18, y + 18.5);
  y += 25;

  // Full-Color Adaptive LKPD Visual Illustration
  try {
    const lkpdCanvas = renderLkpdIllustrationToCanvas(docData);
    const lkpdImgData = lkpdCanvas.toDataURL('image/jpeg', 0.92);
    const boxW = W - 28;
    const innerImgW = boxW - 4;
    const innerImgH = innerImgW * (345 / 960);
    const visualBoxH = 8 + innerImgH + 12;

    if (y + visualBoxH > H - 22) {
      pdf.addPage();
      drawLkpdFrame(pdf.getNumberOfPages());
      y = 23;
    }

    pdf.setFillColor(240, 249, 255);
    pdf.setDrawColor(sr, sg, sb);
    pdf.setLineWidth(0.45);
    pdf.roundedRect(14, y, boxW, visualBoxH, 2.5, 2.5, 'FD');

    pdf.setFillColor(pr, pg, pb);
    pdf.roundedRect(14, y, boxW, 7.5, 2, 2, 'F');
    pdf.setTextColor(255, 255, 255);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7.8);
    pdf.text(`GAMBAR MATERI: ${docData.lkpd.visualTitle}`.slice(0, 86), 17, y + 5);

    pdf.addImage(lkpdImgData, 'JPEG', 16, y + 8.5, innerImgW, innerImgH, undefined, 'FAST');

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(7.1);
    pdf.setTextColor(30, 41, 59);
    pdf.text(docData.lkpd.visualCaption.slice(0, 102), 16.5, y + 8.5 + innerImgH + 4.3);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(pr, pg, pb);
    pdf.text(
      `Poin Visual: ${docData.lkpd.visualLabels.join(' · ')}`.slice(0, 96),
      16.5,
      y + 8.5 + innerImgH + 8.8
    );
    y += visualBoxH + 3.5;
  } catch {
    // Skip embedded canvas fallback if headless environment lacks 2D context
  }

  const drawLkpdBox = (title: string, lines: string[], tint: [number, number, number], bar: [number, number, number]) => {
    const wrapped: string[] = [];
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.3);
    lines.forEach((l) => {
      wrapped.push(...(pdf.splitTextToSize(l, W - 38) as string[]));
    });
    const boxH = 9.5 + wrapped.length * 4.3;
    if (y + boxH > H - 22) {
      pdf.addPage();
      drawLkpdFrame(pdf.getNumberOfPages());
      y = 23;
    }
    pdf.setFillColor(tint[0], tint[1], tint[2]);
    pdf.roundedRect(14, y, W - 28, boxH, 2, 2, 'F');
    pdf.setFillColor(bar[0], bar[1], bar[2]);
    pdf.roundedRect(14, y, 2.5, boxH, 1, 1, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(8.8);
    pdf.setTextColor(bar[0], bar[1], bar[2]);
    pdf.text(title, 20, y + 5.4);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.3);
    pdf.setTextColor(30, 41, 59);
    wrapped.forEach((wl, idx) => {
      pdf.text(wl, 20, y + 10 + idx * 4.3);
    });
    y += boxH + 3.5;
  };

  drawLkpdBox('Tujuan Kegiatan & Media Belajar', [
    docData.lkpd.tujuanKegiatan,
    `Alat / Media Belajar: ${docData.lkpd.alatDanBahan.join('; ')}`,
  ], [236, 253, 245], [21, 128, 61]);

  drawLkpdBox(
    'Petunjuk Pengerjaan LKPD',
    docData.lkpd.petunjuk.map((p, i) => `${i + 1}. ${p}`),
    [254, 249, 195],
    [180, 83, 9]
  );

  // Activity Table
  const cols = docData.lkpd.tableHeaders.length;
  const tableW = W - 28;
  const colW = tableW / Math.max(1, cols);
  const tableNeedH = 16 + docData.lkpd.tableSampleRows.length * 11;
  if (y + tableNeedH > H - 22) {
    pdf.addPage();
    drawLkpdFrame(pdf.getNumberOfPages());
    y = 23;
  }

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(pr, pg, pb);
  pdf.text(docData.lkpd.tableTitle, 14, y + 4);
  y += 6.5;

  // Table header row
  pdf.setFillColor(pr, pg, pb);
  pdf.rect(14, y, tableW, 8, 'F');
  pdf.setTextColor(255, 255, 255);
  pdf.setFontSize(7.6);
  docData.lkpd.tableHeaders.forEach((h, ci) => {
    pdf.text(h.slice(0, 26), 16 + ci * colW, y + 5.2);
  });
  y += 8;

  // Table body rows
  docData.lkpd.tableSampleRows.forEach((row, ri) => {
    pdf.setFillColor(ri % 2 === 0 ? 255 : 248, ri % 2 === 0 ? 255 : 250, ri % 2 === 0 ? 255 : 252);
    pdf.setDrawColor(203, 213, 225);
    pdf.rect(14, y, tableW, 10, 'FD');
    pdf.setTextColor(30, 41, 59);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(7.4);
    row.forEach((cell, ci) => {
      if (ci > 0) {
        pdf.line(14 + ci * colW, y, 14 + ci * colW, y + 10);
      }
      const wrappedCell = pdf.splitTextToSize(cell, colW - 4) as string[];
      pdf.text((wrappedCell[0] ?? '').slice(0, 32), 16 + ci * colW, y + 4.8);
      if (wrappedCell[1]) {
        pdf.text(wrappedCell[1].slice(0, 32), 16 + ci * colW, y + 8.4);
      }
    });
    y += 10;
  });
  y += 4;

  drawLkpdBox('Langkah Aktivitas Kelompok', docData.lkpd.tugasSiswa, [255, 247, 237], [234, 88, 12]);
  drawLkpdBox('Latihan Pemahaman Siswa', docData.lkpd.soalLatihan, [239, 246, 255], [29, 78, 216]);

  if (y + 18 > H - 20) {
    pdf.addPage();
    drawLkpdFrame(pdf.getNumberOfPages());
    y = 23;
  }
  pdf.setFillColor(248, 250, 252);
  pdf.setDrawColor(148, 163, 184);
  pdf.roundedRect(14, y, W - 28, 16, 2, 2, 'FD');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(8);
  pdf.setTextColor(15, 23, 42);
  pdf.text(`Nilai : ..........     Catatan: ${docData.lkpd.catatanGuru.slice(0, 62)}`, 18, y + 6.5);
  pdf.text(`Paraf Guru (${docData.input.penyusun.slice(0, 22)}) : ...................    Paraf Orang Tua: ...................`, 18, y + 12.5);
}

export async function exportLkpdPdf(docData: GeneratedModulAjar) {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  await renderLkpdPdfPages(pdf, docData, true);
  const slug = docData.input.topic
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
  pdf.save(`LKPD_${docData.subject.shortName.replace(/\s+/g, '')}_Kelas${docData.input.grade}_${slug}.pdf`);
}

export async function exportFlashCardPdf(docData: GeneratedModulAjar) {
  const canvas = await renderFlashCardSheetToCanvas(docData);
  const dataUrl = canvas.toDataURL('image/jpeg', 0.93);
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  pdf.addImage(dataUrl, 'JPEG', 0, 0, 210, 297, undefined, 'FAST');
  const slug = docData.input.topic
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
  pdf.save(`FlashCard_${docData.subject.shortName.replace(/\s+/g, '')}_Kelas${docData.input.grade}_${slug}.pdf`);
}

export async function exportFlashCardPng(docData: GeneratedModulAjar) {
  const canvas = await renderFlashCardSheetToCanvas(docData);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal membuat PNG Flash Card.'))), 'image/png');
  });
  const slug = docData.input.topic
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
  triggerDownload(blob, `FlashCard_${docData.subject.shortName.replace(/\s+/g, '')}_Kelas${docData.input.grade}_${slug}.png`);
}

export async function exportModulAjarDocx(docData: GeneratedModulAjar, backdropSrc: string) {
  const coverCanvas = await renderModulCoverToCanvas(docData, backdropSrc);
  const coverBlob = await new Promise<Blob>((resolve, reject) => {
    coverCanvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal merender cover JPEG.'))), 'image/jpeg', 0.92);
  });
  const coverBytes = new Uint8Array(await coverBlob.arrayBuffer());
  const lkpdPosterCanvas = await renderLkpdPosterToCanvas(docData);
  const lkpdBlob = await new Promise<Blob>((resolve, reject) => {
    lkpdPosterCanvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal merender poster LKPD JPEG.'))), 'image/jpeg', 0.92);
  });
  const lkpdBytes = new Uint8Array(await lkpdBlob.arrayBuffer());
  const flashCardCanvas = await renderFlashCardSheetToCanvas(docData);
  const fcBlob = await new Promise<Blob>((resolve, reject) => {
    flashCardCanvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal merender Flash Card JPEG.'))), 'image/jpeg', 0.92);
  });
  const flashCardBytes = new Uint8Array(await fcBlob.arrayBuffer());
  const primaryHex = docData.subject.palette.primaryHex.replace('#', '');
  const secondaryHex = docData.subject.palette.secondaryHex.replace('#', '');

  const makeBannerParagraph = (text: string, fillHex: string) =>
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: fillHex },
              margins: { top: 120, bottom: 120, left: 180, right: 180 },
              borders: {
                top: { style: BorderStyle.NONE, size: 0, color: fillHex },
                bottom: { style: BorderStyle.NONE, size: 0, color: fillHex },
                left: { style: BorderStyle.NONE, size: 0, color: fillHex },
                right: { style: BorderStyle.NONE, size: 0, color: fillHex },
              },
              children: [
                new Paragraph({
                  alignment: AlignmentType.LEFT,
                  children: [
                    new TextRun({
                      text,
                      bold: true,
                      color: 'FFFFFF',
                      size: 24,
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    });

  const makeShadedBox = (heading: string, lines: string[], bgFillHex: string, titleHex: string) =>
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              shading: { type: ShadingType.CLEAR, color: 'auto', fill: bgFillHex },
              margins: { top: 120, bottom: 120, left: 180, right: 180 },
              borders: {
                top: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
                bottom: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
                left: { style: BorderStyle.SINGLE, size: 18, color: titleHex },
                right: { style: BorderStyle.SINGLE, size: 4, color: 'CBD5E1' },
              },
              children: [
                new Paragraph({
                  spacing: { after: 80 },
                  children: [new TextRun({ text: heading, bold: true, color: titleHex, size: 22 })],
                }),
                ...lines.map(
                  (line) =>
                    new Paragraph({
                      spacing: { after: 60 },
                      children: [new TextRun({ text: line, color: '1E293B', size: 20 })],
                    })
                ),
              ],
            }),
          ],
        }),
      ],
    });

  const idRowsData: Array<[string, string]> = [
    ['Penyusun', docData.input.penyusun],
    ['Sekolah', docData.input.sekolah],
    ['Tahun Pelajaran / Semester', `${docData.input.tahunPelajaran} · ${docData.input.semester}`],
    ['Mata Pelajaran', docData.subject.name],
    ['Kelas / Fase Capaian', docData.gradeAndFaseText],
    ['Materi / Elemen', `${docData.input.topic} (${docData.input.elemen ?? ''})`],
    ['Model Pembelajaran', docData.input.modelPembelajaran],
    ['Alokasi Waktu', docData.input.alokasiWaktu],
  ];

  const identityTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: idRowsData.map(([k, v], i) => {
      const fill = i % 2 === 0 ? 'EFF6FF' : 'F8FAFC';
      return new TableRow({
        children: [
          new TableCell({
            width: { size: 34, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, color: 'auto', fill },
            margins: { top: 80, bottom: 80, left: 140, right: 140 },
            children: [new Paragraph({ children: [new TextRun({ text: k, bold: true, size: 20, color: '0F172A' })] })],
          }),
          new TableCell({
            width: { size: 66, type: WidthType.PERCENTAGE },
            shading: { type: ShadingType.CLEAR, color: 'auto', fill },
            margins: { top: 80, bottom: 80, left: 140, right: 140 },
            children: [new Paragraph({ children: [new TextRun({ text: v, size: 20, color: '1E293B' })] })],
          }),
        ],
      });
    }),
  });

  const doc = new Document({
    title: `${docData.formatMeta.label} ${docData.subject.shortName} - ${docData.input.topic}`,
    creator: docData.input.penyusun,
    sections: [
      {
        properties: {},
        children: [
          // Page 1: Embedded Full-Color Illustrated Cover
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 0 },
            children: [
              new ImageRun({
                type: 'jpg',
                data: coverBytes,
                transformation: { width: 540, height: 763 },
              }),
            ],
          }),
          new Paragraph({ children: [new PageBreak()] }),
          new Paragraph({
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: docData.formatMeta.interiorHeroTitle,
                bold: true,
                color: primaryHex,
                size: 28,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: `${docData.formatMeta.interiorHeroSubtitle} · ${docData.subject.name} · ${docData.gradeAndFaseText}`,
                color: '475569',
                size: 20,
              }),
            ],
          }),
          makeBannerParagraph(docData.formatMeta.sectionHeadings.identitas, primaryHex),
          new Paragraph({ spacing: { after: 80 } }),
          identityTable,
          new Paragraph({ spacing: { after: 160 } }),
          makeBannerParagraph(docData.formatMeta.sectionHeadings.capaianTujuan, secondaryHex),
          new Paragraph({ spacing: { after: 80 } }),
          makeShadedBox('Capaian Pembelajaran (CP)', [docData.capaianPembelajaran], 'ECFDF5', '15803D'),
          new Paragraph({ spacing: { after: 100 } }),
          makeShadedBox(
            'Tujuan Pembelajaran (TP)',
            docData.tujuanPembelajaran.map((t, i) => `${i + 1}. ${t}`),
            'EFF6FF',
            '1D4ED8'
          ),
          new Paragraph({ spacing: { after: 100 } }),
          makeShadedBox(
            'Pemahaman Bermakna & Dimensi Profil Pelajar Pancasila',
            [
              docData.pemahamanBermakna,
              `Dimensi Profil Pelajar Pancasila: ${
                docData.profilPancasila.length > 0
                  ? docData.profilPancasila.join(' · ')
                  : 'Belum ada dimensi yang dipilih'
              }`,
            ],
            'FEF9C3',
            'B45309'
          ),
          new Paragraph({ spacing: { after: 100 } }),
          makeShadedBox(
            'Media Pembelajaran & Sarana Prasarana',
            docData.saranaPrasarana.map((m, i) => `${i + 1}. ${m}`),
            'E0F2FE',
            '0284C7'
          ),
          new Paragraph({ spacing: { after: 100 } }),
          makeShadedBox(
            'Pertanyaan Pemantik',
            docData.pertanyaanPemantik.map((q, i) => `${i + 1}. ${q}`),
            'F3E8FF',
            '6D28D9'
          ),
          new Paragraph({ spacing: { after: 160 } }),
          makeBannerParagraph(docData.formatMeta.sectionHeadings.skenario, primaryHex),
          ...docData.steps.flatMap((step) => [
            new Paragraph({ spacing: { after: 80 } }),
            makeShadedBox(
              `${step.phase} (${step.duration})`,
              step.activities.map((a) => `• ${a}`),
              step.bgTintHex.replace('#', ''),
              step.badgeColorHex.replace('#', '')
            ),
          ]),
          new Paragraph({ spacing: { after: 160 } }),
          makeBannerParagraph(docData.formatMeta.sectionHeadings.asesmen, secondaryHex),
          new Paragraph({ spacing: { after: 80 } }),
          makeShadedBox(
            'Rancangan Asesmen',
            [
              `• Diagnostik: ${docData.asesmen.diagnostik}`,
              `• Formatif: ${docData.asesmen.formatif}`,
              `• Sumatif: ${docData.asesmen.sumatif}`,
            ],
            'F0FDFA',
            '0F766E'
          ),
          new Paragraph({ spacing: { after: 100 } }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: ['Aspek', 'Perlu Bimbingan', 'Cukup', 'Baik', 'Sangat Baik'].map(
                  (hdr, idx) =>
                    new TableCell({
                      width: { size: 20, type: WidthType.PERCENTAGE },
                      shading: {
                        type: ShadingType.CLEAR,
                        color: 'auto',
                        fill: ['0F172A', 'BE123C', 'D97706', '0369A1', '047857'][idx],
                      },
                      margins: { top: 80, bottom: 80, left: 100, right: 100 },
                      children: [
                        new Paragraph({
                          children: [new TextRun({ text: hdr, bold: true, color: 'FFFFFF', size: 18 })],
                        }),
                      ],
                    })
                ),
              }),
              ...docData.rubrik.map(
                (r, rIdx) =>
                  new TableRow({
                    children: [r.aspek, r.perluBimbingan, r.cukup, r.baik, r.sangatBaik].map(
                      (cell, cIdx) =>
                        new TableCell({
                          width: { size: 20, type: WidthType.PERCENTAGE },
                          shading: {
                            type: ShadingType.CLEAR,
                            color: 'auto',
                            fill: rIdx % 2 === 0 ? 'FFFFFF' : 'F8FAFC',
                          },
                          margins: { top: 70, bottom: 70, left: 100, right: 100 },
                          children: [
                            new Paragraph({
                              children: [
                                new TextRun({
                                  text: cell,
                                  bold: cIdx === 0,
                                  color: cIdx === 0 ? '0F172A' : '334155',
                                  size: 17,
                                }),
                              ],
                            }),
                          ],
                        })
                    ),
                  })
              ),
            ],
          }),
          new Paragraph({ spacing: { after: 100 } }),
          makeShadedBox(
            'Refleksi Guru & Peserta Didik',
            [
              ...docData.refleksiGuru.map((r) => `Guru: ${r}`),
              ...docData.refleksiSiswa.map((r) => `Siswa: ${r}`),
            ],
            'F8FAFC',
            primaryHex
          ),
          new Paragraph({ spacing: { after: 100 } }),
          makeShadedBox(
            'Program Pengayaan & Remedial',
            [
              `• Pengayaan: ${docData.pengayaanRemedial.pengayaan}`,
              `• Remedial: ${docData.pengayaanRemedial.remedial}`,
            ],
            'FEF3C7',
            'B45309'
          ),
          new Paragraph({ spacing: { after: 160 } }),
          makeBannerParagraph('E. LAMPIRAN 1: BAHAN AJAR, GLOSARIUM & DAFTAR PUSTAKA', primaryHex),
          new Paragraph({ spacing: { after: 80 } }),
          makeShadedBox(
            docData.bahanAjar.ringkasanJudul,
            [
              ...docData.bahanAjar.paragrafInti,
              ...docData.bahanAjar.poinKunci.map((pt, idx) => `${idx + 1}. ${pt}`),
            ],
            'EFF6FF',
            '1D4ED8'
          ),
          new Paragraph({ spacing: { after: 100 } }),
          makeShadedBox(
            'Glosarium Istilah Penting',
            docData.glosarium.map((g) => `• ${g.istilah}: ${g.arti}`),
            'F0FDF4',
            '15803D'
          ),
          new Paragraph({ spacing: { after: 100 } }),
          makeShadedBox(
            'Daftar Pustaka Resmi',
            docData.daftarPustaka.map((dp, idx) => `${idx + 1}. ${dp}`),
            'F8FAFC',
            '475569'
          ),
          new Paragraph({ children: [new PageBreak()] }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 0 },
            children: [
              new ImageRun({
                type: 'jpg',
                data: lkpdBytes,
                transformation: { width: 540, height: 763 },
              }),
            ],
          }),
          new Paragraph({ children: [new PageBreak()] }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 0 },
            children: [
              new ImageRun({
                type: 'jpg',
                data: flashCardBytes,
                transformation: { width: 540, height: 763 },
              }),
            ],
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toArrayBuffer(doc);
  triggerDownload(
    new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }),
    makeSafeFilename(docData, 'docx')
  );
}
