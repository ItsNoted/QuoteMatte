type RGB = [number, number, number];

function rgb(hex: string): RGB {
  return [1, 3, 5].map(offset => parseInt(hex.slice(offset, offset + 2), 16)) as RGB;
}

function blend(from: string, to: string, amount: number): string {
  const a = rgb(from), b = rgb(to);
  return '#' + a.map((value, i) => Math.round(value + (b[i] - value) * amount).toString(16).padStart(2, '0')).join('');
}

function luminance(hex: string): number {
  const [r, g, b] = rgb(hex).map(channel => {
    const c = channel / 255;
    return c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4;
  });
  return .2126 * r + .7152 * g + .0722 * b;
}

export function contrastRatio(a: string, b: string): number {
  const l1 = luminance(a), l2 = luminance(b);
  return (Math.max(l1, l2) + .05) / (Math.min(l1, l2) + .05);
}

// Blend toward the palette accent, limiting the tint to retain text contrast.
export function gradientColors(background: string, foreground: string, accent: string): [string, string] {
  const target = Math.min(4.5, contrastRatio(background, foreground));
  let amount = .45;
  let end = blend(background, accent, amount);
  while (amount > .001 && contrastRatio(end, foreground) < target) {
    amount /= 2;
    end = blend(background, accent, amount);
  }
  if (contrastRatio(end, foreground) < target) end = background;
  return [background, end];
}

export function gradientCSS(background: string, foreground: string, accent: string): string {
  const [start, end] = gradientColors(background, foreground, accent);
  return 'linear-gradient(to bottom right, ' + start + ', ' + end + ')';
}
