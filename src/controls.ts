import { palettes } from './palettes';
import { gradientCSS } from './gradients';
import type { Design, Font, Preferences, Ratio } from './types';

export function element<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error('Missing editor control: ' + id);
  return node as T;
}
export function bindControls(initial: Preferences, onChange: (design: Design) => void) {
  const quote = element<HTMLTextAreaElement>('quote');
  const author = element<HTMLInputElement>('author');
  const font = element<HTMLSelectElement>('font');
  const size = element<HTMLInputElement>('size');
  const marks = element<HTMLInputElement>('marks');
  const gradient = element<HTMLInputElement>('gradient');
  const colors = {
    background: element<HTMLInputElement>('background'),
    foreground: element<HTMLInputElement>('foreground'),
    accent: element<HTMLInputElement>('accent')
  };
  const ratioButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-ratio]'));
  const palettePanel = element<HTMLDivElement>('palette');
  let ratio: Ratio = initial.ratio;
  font.value = initial.font;
  size.value = String(initial.size);
  marks.checked = initial.marks;
  gradient.checked = initial.gradient;
  colors.background.value = initial.background;
  colors.foreground.value = initial.foreground;
  colors.accent.value = initial.accent;

  const paletteButtons = palettes.map((p, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'swatch';
    button.title = p[0];
    button.setAttribute('aria-label', p[0] + ' palette');
    button.style.background = p[1];
    button.style.color = p[2];
    button.textContent = 'Aa';
    button.addEventListener('click', () => {
      colors.background.value = palettes[i][1];
      colors.foreground.value = palettes[i][2];
      colors.accent.value = palettes[i][3];
      emit();
    });
    palettePanel.append(button);
    return button;
  });

  function emit() {
    ratioButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.ratio === ratio)));
    paletteButtons.forEach((b, i) => {
      const p = palettes[i];
      b.style.background = gradient.checked ? gradientCSS(p[1], p[2], p[3]) : p[1];
      b.setAttribute('aria-pressed', String(p[1] === colors.background.value && p[2] === colors.foreground.value && p[3] === colors.accent.value));
    });
    onChange({
      ratio, quote: quote.value, author: author.value, font: font.value as Font,
      size: Number(size.value), marks: marks.checked, gradient: gradient.checked,
      background: colors.background.value, foreground: colors.foreground.value, accent: colors.accent.value
    });
  }
  ratioButtons.forEach(b => b.addEventListener('click', () => {
    ratio = b.dataset.ratio === 'square' ? 'square' : 'wide';
    emit();
  }));
  [quote, author, font, size, marks, gradient, ...Object.values(colors)].forEach(input => input.addEventListener('input', emit));
  emit();
}
