import './styles/base.css';
import './styles/editor.css';
import './styles/responsive.css';
import { bindControls, element } from './controls';
import { renderCanvas } from './canvas';
import { copyPNG, savePNG, pngFile } from './export';
import { shouldOfferShare, shareImage } from './share';
import { loadPreferences, savePreferences } from './storage';
import { dimensions } from './types';
import { bindResponsiveLayout } from './layout';

bindResponsiveLayout();

const canvas = element<HTMLCanvasElement>('canvas');
const status = element<HTMLDivElement>('status');
const sizeValue = element<HTMLOutputElement>('sizeValue');
const dimensionLabel = element<HTMLSpanElement>('dimensions');

bindControls(loadPreferences(), design => {
  const { width, height } = dimensions(design.ratio);
  sizeValue.textContent = design.size + ' px';
  dimensionLabel.textContent = width + ' × ' + height + ' · PNG';
  status.textContent = renderCanvas(canvas, design);
  savePreferences(design);
});

const exportButton = element<HTMLButtonElement>('save');
let useShare = shouldOfferShare(navigator);
function updateExportLabel() {
  exportButton.textContent = useShare ? 'Share' : 'Save PNG';
}
updateExportLabel();
exportButton.addEventListener('click', async () => {
  exportButton.disabled = true;
  try {
    if (useShare) {
      const result = await shareImage(pngFile(canvas), navigator);
      if (result === 'shared') { status.textContent = 'Image shared.'; return; }
      if (result === 'cancelled') { status.textContent = ''; return; }
      useShare = false;
      updateExportLabel();
    }
    await savePNG(canvas);
    status.textContent = 'PNG saved.';
  } catch {
    if (useShare) {
      useShare = false;
      updateExportLabel();
      status.textContent = 'Sharing unavailable. Tap Save PNG to download instead.';
    } else {
      status.textContent = 'Export failed. Please try again.';
    }
  } finally {
    exportButton.disabled = false;
  }
});
element<HTMLButtonElement>('copy').addEventListener('click', async () => {
  try { await copyPNG(canvas); status.textContent = 'Image copied to clipboard.'; }
  catch { status.textContent = 'Clipboard unavailable or permission denied. Use ' + (useShare ? 'Share' : 'Save PNG') + ' instead.'; }
});
