import './styles/base.css';
import './styles/editor.css';
import './styles/responsive.css';
import { bindControls, element } from './controls';
import { renderCanvas } from './canvas';
import { copyPNG, savePNG } from './export';
import { loadPreferences, savePreferences } from './storage';
import { dimensions } from './types';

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

element<HTMLButtonElement>('save').addEventListener('click', async () => {
  try { await savePNG(canvas); status.textContent = 'PNG saved.'; }
  catch { status.textContent = 'Export failed. Please try again.'; }
});
element<HTMLButtonElement>('copy').addEventListener('click', async () => {
  try { await copyPNG(canvas); status.textContent = 'Image copied to clipboard.'; }
  catch { status.textContent = 'Clipboard unavailable or permission denied. Use Save PNG instead.'; }
});
