import { describe, expect, it } from 'vitest';
import { normalizePreferences } from '../src/storage';
import { defaults } from '../src/types';
describe('preferences', () => {
  it('uses defaults for missing or invalid settings', () => expect(normalizePreferences(null)).toEqual(defaults));
  it('preserves supported settings', () => expect(normalizePreferences({ ...defaults, ratio: 'square', size: 100 })).toEqual({ ...defaults, ratio: 'square', size: 100 }));
  it('rejects unsupported fonts, colors and ratios', () => expect(normalizePreferences({ font: 'invalid', background: 'red', ratio: 'invalid' })).toEqual(defaults));
  it('preserves gradient preference and defaults older settings to off', () => {
    expect(normalizePreferences({ gradient: true }).gradient).toBe(true);
    expect(normalizePreferences({ gradient: false }).gradient).toBe(false);
    expect(normalizePreferences({}).gradient).toBe(false);
    expect(normalizePreferences({ gradient: 'true' }).gradient).toBe(false);
  });
  it('clamps the text size', () => expect(normalizePreferences({ size: 900 }).size).toBe(140));
  it('does not keep quote text or attribution', () => expect(normalizePreferences({ ...defaults, quote: 'private', author: 'private' })).toEqual(defaults));
});
