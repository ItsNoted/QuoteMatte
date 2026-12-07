import { dimensions, type Design } from './types';
import { fitText } from './typography';
import { gradientColors } from './gradients';

export function renderCanvas(canvas: HTMLCanvasElement, design: Design): string {
  const { width: w, height: h } = dimensions(design.ratio);
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return 'Canvas rendering is unavailable in this browser.';
  const { background, foreground, accent, marks } = design;
  if (design.gradient) {
    const gradient = ctx.createLinearGradient(0, 0, w, h);
    const [start, end] = gradientColors(background, foreground, accent);
    gradient.addColorStop(0, start);
    gradient.addColorStop(1, end);
    ctx.fillStyle = gradient;
  } else {
    ctx.fillStyle = background;
  }
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, w - 64, h - 64);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const layout = fitText(design, w, h, (text, font) => {
    ctx.font = font;
    return ctx.measureText(text).width;
  });
  const { size, font, lines, lineHeight, markHeight, authorSize, authorFont, authorLines, total } = layout;
  let y = (h - total) / 2;
  if (marks) {
    ctx.font = 'bold ' + Math.min(size * 2.1, 160) + 'px Georgia';
    ctx.fillStyle = accent;
    ctx.fillText('“', w / 2, y + markHeight * .48);
    y += markHeight;
  }
  ctx.fillStyle = foreground;
  ctx.font = font;
  for (const line of lines) {
    ctx.fillText(line, w / 2, y + lineHeight / 2);
    y += lineHeight;
  }
  if (authorLines.length) {
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w / 2 - 30, y + 8);
    ctx.lineTo(w / 2 + 30, y + 8);
    ctx.stroke();
    y += 30;
    ctx.fillStyle = foreground;
    ctx.font = authorFont;
    for (const line of authorLines) {
      ctx.fillText(line, w / 2, y + authorSize * .7);
      y += authorSize * 1.4;
    }
  }
  if (total > h - 170) return 'This quote is too long to fit comfortably. Shorten it for best results.';
  return size < design.size ? 'Text automatically fitted to ' + size + ' px.' : '';
}
