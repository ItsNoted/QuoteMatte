import { describe, expect, it } from 'vitest';
import { fitText, wrapText } from '../src/typography';
import { defaults, dimensions } from '../src/types';
const measure = (text: string) => text.length;
describe('wrapText', () => {
  it('wraps at word boundaries', () => expect(wrapText('one two three', 7, measure)).toEqual(['one two', 'three']));
  it('preserves blank paragraphs', () => expect(wrapText('one\n\ntwo', 10, measure)).toEqual(['one', '', 'two']));
  it('splits unbroken words', () => expect(wrapText('abcdefgh', 3, measure)).toEqual(['abc', 'def', 'gh']));
  it('handles empty text', () => expect(wrapText('', 3, measure)).toEqual(['']));
});
describe('fitText', () => {
  const design = { ...defaults, quote: 'A short quote', author: '' };
  const metric = (text: string, font: string) => text.length * Number(font.match(/(\d+)px/)?.[1] ?? 0) * .5;
  it('keeps the requested size for short quotes', () => expect(fitText(design, 1920, 1080, metric).size).toBe(76));
  it('shrinks long quotes to fit', () => {
    const result = fitText({ ...design, quote: 'Long words repeated. '.repeat(65), size: 140 }, 1080, 1080, metric);
    expect(result.size).toBeLessThan(140);
    expect(result.total).toBeLessThanOrEqual(910);
  });
  it('omits the attribution and mark when disabled', () => {
    const result = fitText({ ...design, marks: false }, 1080, 1080, metric);
    expect(result.markHeight).toBe(0);
    expect(result.authorLines).toEqual([]);
  });
  it('provides both export dimensions', () => {
    expect(dimensions('wide')).toEqual({ width: 1920, height: 1080 });
    expect(dimensions('square')).toEqual({ width: 1080, height: 1080 });
  });
});
