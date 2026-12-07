export type Ratio = 'wide' | 'square';
export const fonts = ['Georgia', 'Arial', 'Verdana', 'Times New Roman', 'Courier New'] as const;
export type Font = typeof fonts[number];

export interface Preferences {
  ratio: Ratio;
  font: Font;
  size: number;
  marks: boolean;
  gradient: boolean;
  background: string;
  foreground: string;
  accent: string;
}
export interface Design extends Preferences {
  quote: string;
  author: string;
}
export const defaults: Preferences = {
  ratio: 'wide', font: 'Georgia', size: 76, marks: true, gradient: false,
  background: '#efe8dc', foreground: '#28241e', accent: '#9b7953'
};
export function dimensions(ratio: Ratio): { width: number; height: number } {
  return { width: ratio === 'wide' ? 1920 : 1080, height: 1080 };
}
