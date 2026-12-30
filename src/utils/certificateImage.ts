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
  ctx.shadowColor = 'rgba(19, 26, 46, 0.25)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;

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

  const grad = ctx.createRadialGradient(-outerR * 0.28, -outerR * 0.3, 8, 0, 0, outerR);
  grad.addColorStop(0, '#FFF0A6');
  grad.addColorStop(0.45, '#E6B83A');
  grad.addColorStop(0.78, '#C49017');
  grad.addColorStop(1, '#8F6507');
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#6E4D04';
  ctx.stroke();

  // Inner rings
  ctx.beginPath();
  ctx.arc(0, 0, innerR - 12, 0, Math.PI * 2);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#5E4003';
  ctx.stroke();

  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.arc(0, 0, innerR - 20, 0, Math.PI * 2);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#5E4003';
  ctx.stroke();
  ctx.setLineDash([]);

  // Text inside seal
  const serif = '"Playfair Display", Georgia, serif';
  const mono = '"Space Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#4A3202';
  ctx.font = `700 13px ${mono}`;
  ctx.fillText('★ OFFICIAL ★', 0, -48);

  ctx.fillStyle = '#2D1E01';
  ctx.font = `700 16px ${serif}`;
  ctx.fillText('100% Unbothered.', 0, -8);

  ctx.beginPath();
  ctx.moveTo(-56, 4);
  ctx.lineTo(56, 4);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#5E4003';
  ctx.stroke();

  ctx.fillText('0% Texted Back.', 0, 28);

  ctx.fillStyle = '#4A3202';
  ctx.font = `700 12px ${mono}`;
  ctx.fillText('EST. 2026', 0, 62);

  ctx.restore();
}

export async function renderCertificatePng(
  name: string,
  award: SingleAward,
  forecast: string,
  serial: string,
): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;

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

  // Outer card hard shadow
  ctx.fillStyle = '#131A2E';
  ctx.fillRect(68, 72, W - 120, H - 180);

  // Parchment sheet
  ctx.fillStyle = '#FDFBF4';
  ctx.fillRect(54, 58, W - 120, H - 180);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#131A2E';
  ctx.strokeRect(54, 58, W - 120, H - 180);

  // Engraved gold border
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#B8860B';
  ctx.strokeRect(76, 80, W - 164, H - 224);

  // Inner navy hairline
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#131A2E';
  ctx.strokeRect(90, 94, W - 192, H - 252);

  // Top crest shield
  const cx = W / 2 - 6;
  ctx.save();
  ctx.translate(cx, 174);
  ctx.beginPath();
  ctx.moveTo(-28, -32);
  ctx.lineTo(28, -32);
  ctx.lineTo(28, 6);
  ctx.quadraticCurveTo(28, 28, 0, 42);
  ctx.quadraticCurveTo(-28, 28, -28, 6);
  ctx.closePath();
  ctx.fillStyle = '#131A2E';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#B8860B';
  ctx.stroke();

  // Star inside shield
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 18 : 7.5;
    const angle = (Math.PI * i) / 5 - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r + 2;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = '#F0C74B';
  ctx.fill();
  ctx.restore();

  // Kicker
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8A6508';
  ctx.font = `700 18px ${mono}`;
  ctx.fillText('OFFICIAL SOVEREIGN DECREE  ·  2026', cx, 258);

  // Ministry Name
  ctx.fillStyle = '#131A2E';
  ctx.font = `800 54px ${serif}`;
  ctx.fillText(OFFICIAL_MINISTRY_NAME, cx, 326);

  // Divider with diamond
  ctx.beginPath();
  ctx.moveTo(cx - 240, 356);
  ctx.lineTo(cx - 18, 356);
  ctx.moveTo(cx + 18, 356);
  ctx.lineTo(cx + 240, 356);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#B8860B';
  ctx.stroke();
  ctx.save();
  ctx.translate(cx, 356);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#B8860B';
  ctx.fillRect(-6, -6, 12, 12);
  ctx.restore();

  // File serial
  ctx.fillStyle = '#4C5266';
  ctx.font = `400 18px ${mono}`;
  ctx.fillText(`File No. ${serial}  ·  Official Record`, cx, 396);

  // Subtitle
  ctx.fillStyle = '#131A2E';
  ctx.font = `700 32px ${serif}`;
  ctx.fillText('Certificate of Single Survival', cx, 456);

  // Recipient name
  const safeName = name.trim() || 'Solo Legend';
  const nameSize = safeName.length > 22 ? 48 : safeName.length > 15 ? 58 : 66;
  ctx.font = `800 ${nameSize}px ${serif}`;
  ctx.fillText(safeName.slice(0, 30), cx, 534);
  const nameW = Math.min(Math.max(ctx.measureText(safeName.slice(0, 30)).width + 44, 280), 700);
  ctx.fillStyle = '#B8860B';
  ctx.fillRect(cx - nameW / 2, 548, nameW, 4);

  // Exact Certification Body Text
  const certText = getCertificationText(safeName);
  ctx.fillStyle = '#1D243B';
  ctx.font = `500 26px ${serif}`;
  const certLines = wrapLines(ctx, certText, 780);
  let y = 610;
  certLines.forEach((ln) => {
    ctx.fillText(ln, cx, y);
    y += 40;
  });

  // Official Award Plaque
  const plaqueY = Math.max(y + 18, 760);
  ctx.fillStyle = '#F5EFE0';
  ctx.fillRect(140, plaqueY, W - 292, 128);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#B8860B';
  ctx.strokeRect(140, plaqueY, W - 292, 128);

  ctx.fillStyle = '#8A6508';
  ctx.font = `700 16px ${mono}`;
  ctx.fillText('OFFICIAL TITLE CONFERRED', cx, plaqueY + 38);

  ctx.fillStyle = '#131A2E';
  ctx.font = `700 30px ${serif}`;
  const awardLines = wrapLines(ctx, award.title, W - 340);
  awardLines.slice(0, 2).forEach((ln, i) => {
    ctx.fillText(ln, cx, plaqueY + 80 + i * 34);
  });

  // 2027 Forecast
  const forecastY = plaqueY + 178;
  ctx.fillStyle = '#4C5266';
  ctx.font = `700 16px ${mono}`;
  ctx.fillText('OFFICIAL 2027 FORECAST', cx, forecastY);

  ctx.fillStyle = '#252D47';
  ctx.font = `italic 25px ${serif}`;
  const forecastLines = wrapLines(ctx, `“${forecast}”`, 720);
  forecastLines.slice(0, 2).forEach((ln, i) => {
    ctx.fillText(ln, cx, forecastY + 40 + i * 34);
  });

  // Bottom signature line (left) + gold seal (right)
  ctx.beginPath();
  ctx.moveTo(136, 1072);
  ctx.lineTo(W - 148, 1072);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#D8CEB2';
  ctx.stroke();

  // Signature flourish
  ctx.save();
  ctx.translate(152, 1094);
  ctx.beginPath();
  ctx.moveTo(8, 34);
  ctx.bezierCurveTo(22, 8, 36, 6, 30, 28);
  ctx.bezierCurveTo(28, 38, 16, 44, 10, 40);
  ctx.moveTo(36, 26);
  ctx.bezierCurveTo(50, 14, 58, 34, 70, 24);
  ctx.bezierCurveTo(84, 14, 90, 36, 104, 24);
  ctx.bezierCurveTo(118, 16, 134, 34, 152, 22);
  ctx.bezierCurveTo(166, 14, 182, 28, 198, 22);
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = '#131A2E';
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#131A2E';
  ctx.fillRect(150, 1146, 340, 2.5);
  ctx.font = `700 24px ${serif}`;
  ctx.fillText(OFFICIAL_SIGNER_NAME, 150, 1178);
  ctx.fillStyle = '#4C5266';
  ctx.font = `500 18px ${body}`;
  ctx.fillText(OFFICIAL_SIGNER_TITLE, 150, 1206);

  // Stamped gold seal
  drawScallopedSeal(ctx, W - 266, 1160, 104, 92, 28);

  // Footer credit
  ctx.textAlign = 'center';
  ctx.fillStyle = '#131A2E';
  ctx.font = `700 22px ${body}`;
  ctx.fillText('Developed by John Hoth Ngor', W / 2, H - 50);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}
