import { describe, expect, it } from 'vitest';
import { gradientColors, contrastRatio, gradientCSS } from '../src/gradients';
import { palettes } from '../src/palettes';

describe('palette gradients', () => {
  it.each(palettes)('preserves readable quote text and generates a distinct gradient for %s', (_name, bg, fg, accent) => {
    const [start, end] = gradientColors(bg, fg, accent);
    expect(start).toBe(bg);
    expect(end).not.toBe(start);
    expect(end).toMatch(/^#[0-9a-f]{6}$/);
    expect(contrastRatio(end, fg)).toBeGreaterThanOrEqual(Math.min(4.5, contrastRatio(bg, fg)));
  });
  it('supports custom colors', () => {
    expect(gradientColors('#000000', '#ffffff', '#ff0000')).toEqual(['#000000', '#730000']);
  });
  it('uses the same color endpoints in palette previews', () => {
    const [start, end] = gradientColors('#000000', '#ffffff', '#ff0000');
    expect(gradientCSS('#000000', '#ffffff', '#ff0000')).toBe('linear-gradient(to bottom right, ' + start + ', ' + end + ')');
  });
});
