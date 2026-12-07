import { defaults, fonts, type Preferences, type Font } from './types';
const key = 'quotematte.preferences.v1';
const isColor = (value: unknown): value is string => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

export function normalizePreferences(input: unknown): Preferences {
  if (typeof input !== 'object' || input === null) return { ...defaults };
  const v = input as Record<string, unknown>;
  return {
    ratio: v.ratio === 'square' ? 'square' : 'wide',
    font: fonts.includes(v.font as Font) ? v.font as Font : defaults.font,
    size: typeof v.size === 'number' && Number.isFinite(v.size) ? Math.min(140, Math.max(28, Math.round(v.size / 2) * 2)) : defaults.size,
    marks: typeof v.marks === 'boolean' ? v.marks : defaults.marks,
    gradient: typeof v.gradient === 'boolean' ? v.gradient : defaults.gradient,
    background: isColor(v.background) ? v.background : defaults.background,
    foreground: isColor(v.foreground) ? v.foreground : defaults.foreground,
    accent: isColor(v.accent) ? v.accent : defaults.accent
  };
}

export function loadPreferences(): Preferences {
  try { return normalizePreferences(JSON.parse(localStorage.getItem(key) ?? 'null')); }
  catch { return { ...defaults }; }
}

// Store appearance only; quote text and attribution are not persisted.
export function savePreferences(preferences: Preferences): void {
  try { localStorage.setItem(key, JSON.stringify(normalizePreferences(preferences))); }
  catch { /* Storage may be disabled or full. Editing remains available. */ }
}
