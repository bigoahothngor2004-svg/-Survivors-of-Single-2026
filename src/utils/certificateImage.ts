import {
  getCertificationText,
  OFFICIAL_MINISTRY_NAME,
  OFFICIAL_SIGNER_NAME,
  OFFICIAL_SIGNER_TITLE,
  type SingleAward,
} from '../data/awards';

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let line = '';

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawCornerFlourish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rotation: number,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.moveTo(0, 28);
  ctx.lineTo(0, 0);
  ctx.lineTo(28, 0);
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#B8860B';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(7, 22);
  ctx.lineTo(7, 7);
  ctx.lineTo(22, 7);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#131A2E';
  ctx.stroke();

  ctx.fillStyle = '#B8860B';
  ctx.fillRect(2, 2, 4, 4);
  ctx.restore();
}

function drawMinistryCrest(ctx: CanvasRenderingContext2D, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);

  // Subtle left & right laurel arcs
  ctx.strokeStyle = '#B8860B';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(-24, 34);
  ctx.quadraticCurveTo(-48, 22, -42, -16);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-40, 18);
  ctx.lineTo(-50, 14);
  ctx.moveTo(-44, 4);
  ctx.lineTo(-54, -2);
  ctx.moveTo(-42, -10);
  ctx.lineTo(-50, -18);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(24, 34);
  ctx.quadraticCurveTo(48, 22, 42, -16);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(40, 18);
  ctx.lineTo(50, 14);
  ctx.moveTo(44, 4);
  ctx.lineTo(54, -2);
  ctx.moveTo(42, -10);
  ctx.lineTo(50, -18);
  ctx.stroke();

  // Crown bar
  ctx.beginPath();
  ctx.moveTo(-12, -36);
  ctx.lineTo(12, -36);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, -42, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = '#B8860B';
  ctx.fill();

  // Center sovereign shield
  ctx.beginPath();
  ctx.moveTo(-26, -28);
  ctx.lineTo(26, -28);
  ctx.lineTo(26, 6);
  ctx.quadraticCurveTo(26, 26, 0, 38);
  ctx.quadraticCurveTo(-26, 26, -26, 6);
  ctx.closePath();
  ctx.fillStyle = '#131A2E';
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#B8860B';
  ctx.stroke();

  // Lone star
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 16 : 6.8;
    const angle = (Math.PI * i) / 5 - Math.PI / 2;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r + 2;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = '#F0C74B';
  ctx.fill();

  ctx.restore();
}

function drawSignature(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1.18, 1.18);
  ctx.strokeStyle = '#131A2E';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  try {
    const path = new Path2D(
      'M14 34C24 12 36 8 33 25C31 35 20 44 12 42M31 28C37 22 44 23 44 29C44 35 52 33 56 26C58 21 55 11 58 26C60 34 65 24 68 27C71 30 76 29 79 25M92 14C89 24 85 37 84 40M86 27C93 27 101 25 106 21M106 13C103 23 101 34 103 36C106 39 114 25 119 26C124 27 121 35 127 33C133 31 138 14 140 11C137 22 135 33 139 34C144 35 148 25 153 26C158 27 156 36 164 33C172 30 183 27 196 28',
    );
    ctx.stroke(path);
  } catch {
    ctx.beginPath();
    ctx.moveTo(14, 34);
    ctx.bezierCurveTo(24, 12, 36, 8, 33, 25);
    ctx.bezierCurveTo(31, 35, 20, 44, 12, 42);
    ctx.moveTo(36, 26);
    ctx.bezierCurveTo(54, 12, 64, 36, 80, 24);
    ctx.bezierCurveTo(96, 14, 108, 36, 126, 24);
    ctx.bezierCurveTo(146, 14, 166, 32, 194, 26);
    ctx.stroke();
  }
  ctx.restore();
}

function drawScallopedSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  points: number,
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((-7 * Math.PI) / 180);

  // Drop shadow
  ctx.shadowColor = 'rgba(19, 26, 46, 0.24)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;

  // Outer scalloped path
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI * i) / points - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();

  const grad = ctx.createRadialGradient(-outerR * 0.28, -outerR * 0.3, 6, 0, 0, outerR);
  grad.addColorStop(0, '#FFF0A6');
  grad.addColorStop(0.45, '#E6B83A');
  grad.addColorStop(0.78, '#C49017');
  grad.addColorStop(1, '#8F6507');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#6E4D04';
  ctx.stroke();

  // Inner concentric rings
  const ringR = innerR - 9;
  ctx.beginPath();
  ctx.arc(0, 0, ringR, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#5E4003';
  ctx.stroke();

  ctx.setLineDash([4, 3.5]);
  ctx.beginPath();
  ctx.arc(0, 0, ringR - 6, 0, Math.PI * 2);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = '#5E4003';
  ctx.stroke();
  ctx.setLineDash([]);

  // Crisp text strictly inside dashed ring
  const serif = '"Playfair Display", Georgia, serif';
  const mono = '"Space Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';

  ctx.fillStyle = '#4A3202';
  ctx.font = `700 9.5px ${mono}`;
  ctx.fillText('★ OFFICIAL ★', 0, -34);

  ctx.fillStyle = '#2D1E01';
  ctx.font = `700 11.5px ${serif}`;
  ctx.fillText('100% Unbothered.', 0, -7);

  ctx.beginPath();
  ctx.moveTo(-42, 2);
  ctx.lineTo(42, 2);
  ctx.lineWidth = 1.2;
  ctx.strokeStyle = '#5E4003';
  ctx.stroke();

  ctx.fillText('0% Texted Back.', 0, 21);

  ctx.fillStyle = '#4A3202';
  ctx.font = `700 8.5px ${mono}`;
  ctx.fillText('EST. 2026', 0, 44);

  ctx.restore();
}

export function getCertificateFilename(name: string): string {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `ministry-of-single-affairs-2026-${slug || 'certificate'}.png`;
}

export function isMobileOrInAppBrowser(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isMobileUa =
    /iPhone|iPad|iPod|Android|FBAN|FBAV|Messenger|Instagram|Line\/|MicroMessenger|WebView/i.test(
      ua,
    );
  const isIpadOs =
    navigator.platform === 'MacIntel' && typeof navigator.maxTouchPoints === 'number' && navigator.maxTouchPoints > 1;
  return isMobileUa || isIpadOs;
}

export function needsDownloadPreviewSheet(): boolean {
  if (typeof window === 'undefined') return false;
  let inIframe = false;
  try {
    inIframe = window.self !== window.top;
  } catch {
    inIframe = true;
  }
  return inIframe || isMobileOrInAppBrowser();
}

export interface CertificateAsset {
  blob: Blob | null;
  dataUrl: string;
  objectUrl: string;
  filename: string;
}

export function triggerBlobDownload(blob: Blob, filename: string): string {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  // Keep blob URL alive long enough for mobile download managers
  window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  return url;
}

export function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read certificate image'));
    reader.readAsDataURL(blob);
  });
}

async function waitForFontsBriefly(): Promise<void> {
  if (typeof document === 'undefined' || !document.fonts?.ready) return;
  try {
    await Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => window.setTimeout(resolve, 450)),
    ]);
  } catch {
    // Proceed cleanly with fallback fonts
  }
}

export async function renderCertificatePng(
  name: string,
  award: SingleAward,
  forecast: string,
  serial: string,
): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;

  await waitForFontsBriefly();

  const canvas = document.createElement('canvas');
  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const serif = '"Playfair Display", Georgia, "Times New Roman", serif';
  const body = '"DM Sans", system-ui, sans-serif';
  const mono = '"Space Mono", ui-monospace, monospace';

  // Backdrop
  ctx.fillStyle = '#EDE9DD';
  ctx.fillRect(0, 0, W, H);

  // Outer card coordinates (symmetric with hard drop shadow)
  const cardX = 53;
  const cardY = 52;
  const cardW = 960;
  const cardH = 1188;
  const cx = cardX + cardW / 2;

  // Hard shadow
  ctx.fillStyle = '#131A2E';
  ctx.fillRect(cardX + 14, cardY + 14, cardW, cardH);

  // Parchment sheet
  ctx.fillStyle = '#FDFBF4';
  ctx.fillRect(cardX, cardY, cardW, cardH);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#131A2E';
  ctx.strokeRect(cardX, cardY, cardW, cardH);

  // Engraved gold border
  const goldX = cardX + 22;
  const goldY = cardY + 22;
  const goldW = cardW - 44;
  const goldH = cardH - 44;
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#B8860B';
  ctx.strokeRect(goldX, goldY, goldW, goldH);

  // Inner navy border
  const innerX = cardX + 36;
  const innerY = cardY + 36;
  const innerW = cardW - 72;
  const innerH = cardH - 72;
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#131A2E';
  ctx.strokeRect(innerX, innerY, innerW, innerH);

  // Four ornate corner flourishes inside inner border
  drawCornerFlourish(ctx, innerX + 14, innerY + 14, 0);
  drawCornerFlourish(ctx, innerX + innerW - 14, innerY + 14, Math.PI / 2);
  drawCornerFlourish(ctx, innerX + innerW - 14, innerY + innerH - 14, Math.PI);
  drawCornerFlourish(ctx, innerX + 14, innerY + innerH - 14, -Math.PI / 2);

  // Top crest
  drawMinistryCrest(ctx, cx, 168);

  // Kicker
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8A6508';
  ctx.font = `700 18px ${mono}`;
  ctx.fillText('OFFICIAL SOVEREIGN DECREE  ·  2026', cx, 246);

  // Ministry Name
  ctx.fillStyle = '#131A2E';
  ctx.font = `800 54px ${serif}`;
  ctx.fillText(OFFICIAL_MINISTRY_NAME, cx, 310);

  // Divider with diamond
  ctx.beginPath();
  ctx.moveTo(cx - 240, 340);
  ctx.lineTo(cx - 18, 340);
  ctx.moveTo(cx + 18, 340);
  ctx.lineTo(cx + 240, 340);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#B8860B';
  ctx.stroke();
  ctx.save();
  ctx.translate(cx, 340);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#B8860B';
  ctx.fillRect(-6, -6, 12, 12);
  ctx.restore();

  // File serial
  ctx.fillStyle = '#4C5266';
  ctx.font = `400 18px ${mono}`;
  ctx.fillText(`File No. ${serial}  ·  Official Record`, cx, 380);

  // Subtitle
  ctx.fillStyle = '#131A2E';
  ctx.font = `700 32px ${serif}`;
  ctx.fillText('Certificate of Single Survival', cx, 440);

  // Recipient name
  const safeName = name.trim() || 'Solo Legend';
  const nameSize = safeName.length > 22 ? 48 : safeName.length > 15 ? 58 : 66;
  ctx.font = `800 ${nameSize}px ${serif}`;
  ctx.fillText(safeName.slice(0, 30), cx, 518);
  const nameW = Math.min(Math.max(ctx.measureText(safeName.slice(0, 30)).width + 44, 280), 700);
  ctx.fillStyle = '#B8860B';
  ctx.fillRect(cx - nameW / 2, 534, nameW, 4);

  // Exact Certification Body Text
  const certText = getCertificationText(safeName);
  ctx.fillStyle = '#1D243B';
  ctx.font = `500 25px ${serif}`;
  const certLines = wrapLines(ctx, certText, 790);
  let y = 582;
  certLines.slice(0, 4).forEach((ln) => {
    ctx.fillText(ln, cx, y);
    y += 35;
  });

  // Official Award Plaque
  const plaqueW = 788;
  const plaqueX = cx - plaqueW / 2;
  ctx.font = `700 29px ${serif}`;
  const awardLines = wrapLines(ctx, award.title, plaqueW - 56).slice(0, 2);
  const plaqueH = awardLines.length > 1 ? 136 : 114;
  const plaqueY = Math.max(y + 14, 698);

  ctx.fillStyle = '#F5EFE0';
  ctx.fillRect(plaqueX, plaqueY, plaqueW, plaqueH);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#B8860B';
  ctx.strokeRect(plaqueX, plaqueY, plaqueW, plaqueH);

  ctx.fillStyle = '#8A6508';
  ctx.font = `700 15.5px ${mono}`;
  ctx.fillText('OFFICIAL TITLE CONFERRED', cx, plaqueY + 35);

  ctx.fillStyle = '#131A2E';
  ctx.font = `700 29px ${serif}`;
  const awardStartY = awardLines.length > 1 ? plaqueY + 74 : plaqueY + 80;
  awardLines.forEach((ln, i) => {
    ctx.fillText(ln, cx, awardStartY + i * 34);
  });

  // 2027 Forecast (strictly clear above bottom divider at y=984)
  const forecastLabelY = Math.min(plaqueY + plaqueH + 34, 900);
  ctx.fillStyle = '#4C5266';
  ctx.font = `700 15.5px ${mono}`;
  ctx.fillText('OFFICIAL 2027 FORECAST', cx, forecastLabelY);

  ctx.fillStyle = '#252D47';
  ctx.font = `italic 23px ${serif}`;
  const forecastLines = wrapLines(ctx, `“${forecast}”`, 770).slice(0, 2);
  forecastLines.forEach((ln, i) => {
    ctx.fillText(ln, cx, forecastLabelY + 33 + i * 29);
  });

  // Horizontal divider strictly clear above signature and gold seal
  const dividerY = 984;
  ctx.beginPath();
  ctx.moveTo(innerX + 46, dividerY);
  ctx.lineTo(innerX + innerW - 46, dividerY);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#D8CEB2';
  ctx.stroke();

  // Signature block (comfortably inside inner border y=1204)
  const sigX = innerX + 54;
  drawSignature(ctx, sigX - 8, 1018);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#131A2E';
  ctx.fillRect(sigX, 1082, 360, 2.5);

  ctx.font = `700 24px ${serif}`;
  ctx.fillText(OFFICIAL_SIGNER_NAME, sigX, 1116);

  ctx.fillStyle = '#4C5266';
  ctx.font = `500 17.5px ${body}`;
  ctx.fillText(OFFICIAL_SIGNER_TITLE, sigX, 1144);

  // Embossed gold seal (fully inside inner navy border x<=978, y<=1204)
  drawScallopedSeal(ctx, innerX + innerW - 146, 1086, 82, 72, 28);

  // Footer credit centered below card shadow
  ctx.textAlign = 'center';
  ctx.fillStyle = '#131A2E';
  ctx.font = `700 22px ${body}`;
  ctx.fillText('Developed by John Hoth Ngor', cx, 1300);

  return new Promise((resolve) => {
    const fallbackFromDataUrl = () => {
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const parts = dataUrl.split(',');
        if (parts.length < 2) {
          resolve(null);
          return;
        }
        const binary = atob(parts[1]);
        const bytes = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i++) {
          bytes[i] = binary.charCodeAt(i);
        }
        resolve(new Blob([bytes], {type: 'image/png'}));
      } catch {
        resolve(null);
      }
    };

    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else fallbackFromDataUrl();
      }, 'image/png');
    } else {
      fallbackFromDataUrl();
    }
  });
}

export async function renderCertificateAsset(
  name: string,
  award: SingleAward,
  forecast: string,
  serial: string,
): Promise<CertificateAsset | null> {
  const blob = await renderCertificatePng(name, award, forecast, serial);
  if (!blob) return null;
  const filename = getCertificateFilename(name);
  const dataUrl = await blobToDataUrl(blob);
  const objectUrl = URL.createObjectURL(blob);
  return {blob, dataUrl, objectUrl, filename};
}
