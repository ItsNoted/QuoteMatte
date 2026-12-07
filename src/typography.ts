import type { Design } from './types';

export type Measure = (text: string, font: string) => number;

// Preserve paragraph breaks and split long unbroken words when needed.
export function wrapText(text: string, width: number, measure: (text: string) => number): string[] {
  const result: string[] = [];
  for (const paragraph of text.split(/\r?\n/)) {
    let line = '';
    for (const word of paragraph.trim().split(/\s+/)) {
      if (!word) continue;
      const next = line ? line + ' ' + word : word;
      if (measure(next) <= width) { line = next; continue; }
      if (line) { result.push(line); line = ''; }
      if (measure(word) <= width) { line = word; continue; }
      for (const char of Array.from(word)) {
        if (line && measure(line + char) > width) { result.push(line); line = ''; }
        line += char;
      }
    }
    result.push(line);
  }
  return result;
}

export function fitText(design: Design, width: number, height: number, measure: Measure) {
  const maxWidth = width * .78;
  const maxHeight = height - 170;
  const quote = design.quote.trim();
  const author = design.author.trim();
  const layout = (size: number) => {
    const font = size + 'px "' + design.font + '"';
    const lines = wrapText(quote, maxWidth, text => measure(text, font));
    const lineHeight = size * 1.3;
    const markHeight = design.marks ? Math.min(size * 1.35, 125) : 0;
    const authorSize = Math.max(18, Math.min(30, size * .42));
    const authorFont = '600 ' + authorSize + 'px Arial';
    const authorLines = author ? wrapText(author, maxWidth, text => measure(text, authorFont)) : [];
    const authorHeight = author ? 30 + authorLines.length * authorSize * 1.4 : 0;
    const total = markHeight + lines.length * lineHeight + authorHeight;
    return { size, font, lines, lineHeight, markHeight, authorSize, authorFont, authorLines, total };
  };
  let result = layout(design.size);
  while (result.total > maxHeight && result.size > 8) {
    result = layout(Math.max(8, result.size - 2));
  }
  return result;
}
