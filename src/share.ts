type ShareNavigator = Pick<Navigator, 'share' | 'canShare'>;
type DeviceInfo = Pick<Navigator, 'userAgent' | 'maxTouchPoints'>;

export function isMobileDevice(device: DeviceInfo): boolean {
  return /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(device.userAgent) ||
    (/Macintosh/i.test(device.userAgent) && device.maxTouchPoints > 1);
}

export function supportsImageShare(device: ShareNavigator, file: File): boolean {
  try {
    return typeof device.share === 'function' &&
      typeof device.canShare === 'function' && device.canShare({ files: [file] });
  } catch {
    return false;
  }
}

export function shouldOfferShare(device: DeviceInfo & ShareNavigator): boolean {
  return isMobileDevice(device) && typeof File !== 'undefined' &&
    supportsImageShare(device, new File([new Uint8Array([137, 80, 78, 71])], 'quotematte.png', { type: 'image/png' }));
}

export async function shareImage(file: File, device: ShareNavigator): Promise<'shared' | 'cancelled' | 'unsupported'> {
  if (!supportsImageShare(device, file)) return 'unsupported';
  try {
    await device.share({ files: [file] });
    return 'shared';
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') return 'cancelled';
    throw error;
  }
}
