export function pngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => canvas.toBlob(
    blob => blob ? resolve(blob) : reject(new Error('Could not encode image')), 'image/png'
  ));
}
export async function savePNG(canvas: HTMLCanvasElement): Promise<void> {
  const filename = 'quotematte-' + canvas.width + 'x' + canvas.height + '.png';
  const url = URL.createObjectURL(await pngBlob(canvas));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export async function copyPNG(canvas: HTMLCanvasElement): Promise<void> {
  if (!navigator.clipboard?.write || typeof ClipboardItem === 'undefined') {
    throw new Error('Image clipboard unavailable');
  }
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': pngBlob(canvas) })]);
}
