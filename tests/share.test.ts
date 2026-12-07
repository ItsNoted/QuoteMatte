import { describe, expect, it, vi } from 'vitest';
import { isMobileDevice, shouldOfferShare, shareImage } from '../src/share';

const phone = { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)', maxTouchPoints: 5 };
const desktop = { userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)', maxTouchPoints: 0 };
const file = new File(['image'], 'quotematte-1080x1080.png', { type: 'image/png' });

describe('mobile share', () => {
  it('recognizes Android and iPhone devices', () => {
    expect(isMobileDevice(phone)).toBe(true);
    expect(isMobileDevice({ userAgent: 'Android', maxTouchPoints: 5 })).toBe(true);
  });
  it('recognizes iPad desktop-mode browsers', () => {
    expect(isMobileDevice({ userAgent: 'Macintosh', maxTouchPoints: 5 })).toBe(true);
    expect(isMobileDevice({ userAgent: 'Macintosh', maxTouchPoints: 0 })).toBe(false);
  });
  it('keeps desktop downloads even when sharing is supported', () => {
    expect(shouldOfferShare({ ...desktop, share: vi.fn(), canShare: () => true })).toBe(false);
  });
  it('offers share only for supported mobile file sharing', () => {
    expect(shouldOfferShare({ ...phone, share: vi.fn(), canShare: () => true })).toBe(true);
    expect(shouldOfferShare({ ...phone, share: vi.fn(), canShare: () => false })).toBe(false);
  });
  it('shares the PNG file rather than a link', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    expect(await shareImage(file, { share, canShare: () => true })).toBe('shared');
    expect(share).toHaveBeenCalledWith({ files: [file] });
  });
  it('does not trigger a download when the share sheet is cancelled', async () => {
    const share = vi.fn().mockRejectedValue(new DOMException('Cancelled', 'AbortError'));
    expect(await shareImage(file, { share, canShare: () => true })).toBe('cancelled');
  });
  it('reports unsupported file sharing for download fallback', async () => {
    const share = vi.fn();
    expect(await shareImage(file, { share, canShare: () => false })).toBe('unsupported');
    expect(share).not.toHaveBeenCalled();
  });
  it('surfaces unexpected share failures', async () => {
    const share = vi.fn().mockRejectedValue(new Error('Permission denied'));
    await expect(shareImage(file, { share, canShare: () => true })).rejects.toThrow('Permission denied');
  });
});
